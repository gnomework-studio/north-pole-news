#!/usr/bin/env python3
"""
NPNN — North Pole News Network Studio Audio Producer
Generates all 25 daily broadcast MP3s with consistent neural character voices,
synthesized radio sound effects, broadcast loudness normalization, and exact
segment timestamps for synchronized script playback.
"""

import asyncio
import json
import math
import os
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np
from pydub import AudioSegment

ROOT = Path('/home/antigravity/north-pole-news')
AUDIO_DIR = ROOT / 'audio'
SAMPLE_RATE = 24000

VOICE_CAST = {
    'pippin':     {'voice': 'en-US-RogerNeural',       'rate': '+4%',  'pitch': '+6Hz',  'robot': False},
    'barnaby':    {'voice': 'en-US-ChristopherNeural', 'rate': '-4%',  'pitch': '-6Hz',  'robot': False},
    'trixie':     {'voice': 'en-US-EmmaNeural',        'rate': '+9%',  'pitch': '+8Hz',  'robot': False},
    'maple':      {'voice': 'en-US-GuyNeural',         'rate': '+7%',  'pitch': '+2Hz',  'robot': False},
    'crumbelina': {'voice': 'en-GB-SoniaNeural',       'rate': '+2%',  'pitch': '+5Hz',  'robot': False},
    'clank':      {'voice': 'en-GB-ThomasNeural',      'rate': '-6%',  'pitch': '-6Hz',  'robot': True},
}


# --- Synthesized Studio Radio Sound Effects (24kHz mono PCM) ---

def _envelope(n_samples: int, attack_s: float = 0.015) -> np.ndarray:
    t = np.linspace(0.0, 1.0, n_samples, endpoint=False)
    att = max(1, int(attack_s * SAMPLE_RATE))
    env = np.exp(-4.2 * t)
    if att < n_samples:
        env[:att] *= np.linspace(0.0, 1.0, att)
    return env


def _add_tone(buf: np.ndarray, freq: float, start_s: float, dur_s: float, wave_type: str = 'triangle', amp: float = 0.2):
    start_i = int(start_s * SAMPLE_RATE)
    n = int(dur_s * SAMPLE_RATE)
    if start_i >= len(buf) or n <= 0:
        return
    end_i = min(len(buf), start_i + n)
    actual_n = end_i - start_i
    t = np.arange(actual_n) / SAMPLE_RATE
    phase = 2.0 * math.pi * freq * t
    if wave_type == 'sine':
        sig = np.sin(phase)
    elif wave_type == 'triangle':
        sig = (2.0 / math.pi) * np.arcsin(np.sin(phase))
    else:
        sig = 0.6 * np.sin(phase) + 0.3 * np.sin(2 * phase) + 0.1 * np.sin(3 * phase)
    buf[start_i:end_i] += amp * sig * _envelope(actual_n)


def _add_sleigh_shimmer(buf: np.ndarray, start_s: float, dur_s: float, amp: float = 0.07):
    freqs = [2637.0, 3136.0, 3520.0, 4186.0, 4698.0]
    hits = 5
    for i in range(hits):
        t0 = start_s + i * (dur_s / hits)
        for j, f in enumerate(freqs):
            _add_tone(buf, f + j * 15.0, t0 + j * 0.008, 0.16, 'sine', amp * 0.36)


def make_sfx(kind: str) -> AudioSegment:
    dur_map = {
        'introJingle': 1.35,
        'breaking': 0.78,
        'sleighBells': 0.85,
        'weatherChime': 0.82,
        'clueReveal': 0.98,
        'fanfare': 1.15,
    }
    total_s = dur_map.get(kind, 0.7)
    buf = np.zeros(int(total_s * SAMPLE_RATE), dtype=np.float32)

    if kind == 'introJingle':
        notes = [
            (523.25, 0.00, 0.16), (659.25, 0.12, 0.16), (783.99, 0.24, 0.16),
            (1046.50, 0.38, 0.30), (880.00, 0.64, 0.16), (1046.50, 0.78, 0.50),
        ]
        for f, t0, d in notes:
            _add_tone(buf, f, t0, d, 'triangle', 0.22)
            _add_tone(buf, f / 2, t0, d, 'sine', 0.08)
        _add_sleigh_shimmer(buf, 0.34, 0.80, 0.08)
    elif kind == 'breaking':
        for f, t0, d in [(880, 0.0, 0.09), (880, 0.11, 0.09), (880, 0.22, 0.09), (1174.66, 0.36, 0.36)]:
            _add_tone(buf, f, t0, d, 'bright', 0.16)
            _add_tone(buf, f / 2, t0, d, 'triangle', 0.10)
    elif kind == 'sleighBells':
        _add_sleigh_shimmer(buf, 0.0, 0.76, 0.12)
    elif kind == 'weatherChime':
        for i, f in enumerate([659.25, 783.99, 987.77, 1318.51, 1567.98]):
            _add_tone(buf, f, i * 0.09, 0.38, 'sine', 0.17)
    elif kind == 'clueReveal':
        for f, t0, d in [(392.0, 0.0, 0.26), (466.16, 0.14, 0.26), (554.37, 0.28, 0.28), (659.25, 0.44, 0.50)]:
            _add_tone(buf, f, t0, d, 'sine', 0.19)
    elif kind == 'fanfare':
        for i, f in enumerate([523.25, 659.25, 783.99, 1046.50]):
            _add_tone(buf, f, i * 0.06, 0.72, 'triangle', 0.16)
        _add_sleigh_shimmer(buf, 0.14, 0.85, 0.09)

    buf = np.clip(buf, -0.95, 0.95)
    pcm = (buf * 32767.0).astype(np.int16)
    return AudioSegment(
        data=pcm.tobytes(),
        sample_width=2,
        frame_rate=SAMPLE_RATE,
        channels=1,
    )


def apply_vintage_robot_fx(seg: AudioSegment) -> AudioSegment:
    """Gentle 1984 toy tin-robot shimmer while keeping Clank 100% intelligible."""
    seg = seg.set_frame_rate(SAMPLE_RATE).set_channels(1).set_sample_width(2)
    samples = np.array(seg.get_array_of_samples(), dtype=np.float32) / 32768.0
    t = np.arange(len(samples)) / SAMPLE_RATE
    # Subtle 55Hz ring modulation blended 28% with dry voice for friendly retro toy sheen
    mod = 0.72 * samples + 0.28 * (samples * np.sin(2.0 * math.pi * 55.0 * t))
    mod = np.clip(mod * 1.15, -0.98, 0.98)
    pcm = (mod * 32767.0).astype(np.int16)
    out = AudioSegment(data=pcm.tobytes(), sample_width=2, frame_rate=SAMPLE_RATE, channels=1)
    # Slight telephone/tin-speaker focus
    return out.high_pass_filter(260).low_pass_filter(3800)


def load_episodes() -> list:
    cmd = [
        'node', '-e',
        f"global.window={{}}; require('{ROOT / 'episodes.js'}'); console.log(JSON.stringify(window.NPNN_EPISODES));"
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


async def synth_line(text: str, speaker_id: str, tmp_dir: Path, tag: str) -> AudioSegment:
    cfg = VOICE_CAST.get(speaker_id, VOICE_CAST['pippin'])
    mp3_path = tmp_dir / f'{tag}.mp3'
    for attempt in range(3):
        try:
            comm = edge_tts.Communicate(
                text=text,
                voice=cfg['voice'],
                rate=cfg['rate'],
                pitch=cfg['pitch'],
            )
            await comm.save(str(mp3_path))
            break
        except Exception:
            if attempt == 2:
                raise
            await asyncio.sleep(1.0 + attempt)
    seg = AudioSegment.from_mp3(mp3_path).set_frame_rate(SAMPLE_RATE).set_channels(1)
    if cfg['robot']:
        seg = apply_vintage_robot_fx(seg)
    return seg


def normalize_dbfs(seg: AudioSegment, target_dbfs: float = -16.0) -> AudioSegment:
    if seg.dBFS == float('-inf'):
        return seg
    return seg.apply_gain(target_dbfs - seg.dBFS)


async def produce_episode(ep: dict, sfx_cache: dict, sem: asyncio.Semaphore) -> tuple:
    day = ep['day']
    out_file = AUDIO_DIR / f'day-{day:02d}.mp3'

    async with sem:
        with tempfile.TemporaryDirectory() as td:
            tmp_dir = Path(td)
            # Generate all 4 segments for this episode
            spoken = []
            for idx, seg in enumerate(ep['segments']):
                audio_seg = await synth_line(seg['text'], seg['speakerId'], tmp_dir, f'd{day}_s{idx}')
                spoken.append(normalize_dbfs(audio_seg, -16.5))

            # Assemble broadcast timeline with SFX & record exact segment start seconds
            timeline = AudioSegment.silent(duration=120, frame_rate=SAMPLE_RATE)
            timeline += sfx_cache['introJingle']
            timeline += AudioSegment.silent(duration=180, frame_rate=SAMPLE_RATE)

            segment_starts = []
            for idx, (seg_meta, voice_seg) in enumerate(zip(ep['segments'], spoken)):
                if idx > 0:
                    timeline += AudioSegment.silent(duration=220, frame_rate=SAMPLE_RATE)
                    sfx_key = seg_meta.get('sfxBefore', 'breaking')
                    if sfx_key in sfx_cache:
                        timeline += sfx_cache[sfx_key]
                        timeline += AudioSegment.silent(duration=140, frame_rate=SAMPLE_RATE)
                segment_starts.append(round(len(timeline) / 1000.0, 2))
                timeline += voice_seg

            timeline += AudioSegment.silent(duration=240, frame_rate=SAMPLE_RATE)
            timeline += sfx_cache['fanfare']
            timeline += AudioSegment.silent(duration=200, frame_rate=SAMPLE_RATE)

            timeline.export(
                str(out_file),
                format='mp3',
                bitrate='64k',
                parameters=['-ac', '1', '-ar', str(SAMPLE_RATE)],
            )
            dur_s = round(len(timeline) / 1000.0, 2)
            print(f'Produced Day {day:02d} -> {out_file.name} ({dur_s:.1f}s, {out_file.stat().st_size // 1024} KB)', flush=True)
            return day, {
                'src': f'./audio/day-{day:02d}.mp3',
                'duration': dur_s,
                'segmentStarts': segment_starts,
            }


async def main():
    import sys
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    episodes = load_episodes()
    sfx_cache = {k: make_sfx(k) for k in ['introJingle', 'breaking', 'sleighBells', 'weatherChime', 'clueReveal', 'fanfare']}

    only_days = {int(a) for a in sys.argv[1:] if a.isdigit()}
    target_eps = [ep for ep in episodes if not only_days or ep['day'] in only_days]

    manifest_path = ROOT / 'audio-manifest.js'
    manifest = {}
    if only_days and manifest_path.exists():
        res = subprocess.run(
            ['node', '-e', f"global.window={{}}; require('{manifest_path}'); console.log(JSON.stringify(window.NPNN_AUDIO_MANIFEST));"],
            capture_output=True, text=True, check=True
        )
        manifest = json.loads(res.stdout)

    sem = asyncio.Semaphore(4)
    results = await asyncio.gather(*(produce_episode(ep, sfx_cache, sem) for ep in target_eps))
    for day, info in results:
        manifest[str(day)] = info

    audio_version = '2026-v1'
    ordered = {str(d): manifest[str(d)] for d in sorted(int(k) for k in manifest)}
    manifest_js = (
        '/** Auto-generated MP3 audio manifest & synchronized segment timestamps */\n'
        '(function (root) {\n'
        f"  root.NPNN_AUDIO_VERSION = '{audio_version}';\n"
        '  root.NPNN_AUDIO_CACHE_NAME = `npnn-audio-${root.NPNN_AUDIO_VERSION}`;\n'
        f'  root.NPNN_AUDIO_MANIFEST = {json.dumps(ordered, indent=2)};\n'
        "})(typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : globalThis));\n"
    )
    manifest_path.write_text(manifest_js, encoding='utf-8')
    total_kb = sum((AUDIO_DIR / f'day-{d:02d}.mp3').stat().st_size for d in range(1, 26)) // 1024
    print(f'RE-RECORDED {len(target_eps)} EPISODE(S)! Total 25-MP3 size: {total_kb} KB ({total_kb/1024:.2f} MB)')


if __name__ == '__main__':
    asyncio.run(main())
