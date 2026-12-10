/**
 * NPNN Broadcast Audio Engine (Recorded MP3 + Lock-Screen Media Session + Live Soundboard SFX)
 * Plays pre-recorded studio MP3 broadcasts with consistent character voices that continue
 * playing smoothly when a phone screen locks, synchronized with live script timestamps.
 */

class NPNNBroadcastEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = 'metadata';
    this.audio.playsInline = true;

    this.ctx = null;
    this.currentEpisode = null;
    this.currentDay = null;
    this.currentSegmentIndex = 0;
    this.playbackRate = 1.0;
    this.sfxEnabled = true;
    this.playedSeconds = 0;
    this.lastTimeSample = 0;

    this.callbacks = {
      onStateChange: () => {},
      onTimeUpdate: () => {},
      onSegmentChange: () => {},
      onComplete: () => {},
      onError: () => {}
    };

    this._bindAudioEvents();
  }

  _bindAudioEvents() {
    this.audio.addEventListener('play', () => {
      this.lastTimeSample = this.audio.currentTime || 0;
      this._updateMediaSessionPlayback('playing');
      this.callbacks.onStateChange(this.getState());
    });

    this.audio.addEventListener('pause', () => {
      this._updateMediaSessionPlayback('paused');
      this.callbacks.onStateChange(this.getState());
    });

    this.audio.addEventListener('loadedmetadata', () => {
      this._updatePositionState();
      this.callbacks.onTimeUpdate(this.getTimeInfo());
    });

    this.audio.addEventListener('timeupdate', () => {
      const nowTime = this.audio.currentTime || 0;
      if (!this.audio.paused) {
        const delta = nowTime - this.lastTimeSample;
        // Count only continuous forward playback, not manual slider jumps
        if (delta > 0 && delta <= 1.5) {
          this.playedSeconds += delta;
        }
      }
      this.lastTimeSample = nowTime;

      const idx = this._computeSegmentIndex(nowTime);
      if (idx !== this.currentSegmentIndex) {
        this.currentSegmentIndex = idx;
        this.callbacks.onSegmentChange(idx);
      }
      this.callbacks.onTimeUpdate(this.getTimeInfo());
    });

    this.audio.addEventListener('ended', () => {
      this._updateMediaSessionPlayback('none');
      this.callbacks.onStateChange(this.getState());
      if (this.currentEpisode) {
        const { duration } = this.getTimeInfo();
        const substantiallyPlayed = duration > 0 && this.playedSeconds >= duration * 0.7;
        this.callbacks.onComplete(this.currentEpisode, {
          substantiallyPlayed,
          playedSeconds: this.playedSeconds,
          duration
        });
      }
    });

    this.audio.addEventListener('error', () => {
      this._updateMediaSessionPlayback('none');
      this.callbacks.onStateChange(this.getState());
      const offlineMsg = !navigator.onLine
        ? 'This episode needs internet until saved offline (tap Settings → Save All 25 MP3s Offline).'
        : 'Could not load this episode audio. Check your internet connection or save episodes offline in Settings.';
      this.callbacks.onError(offlineMsg);
    });
  }

  _getManifestEntry(day) {
    const manifest = window.NPNN_AUDIO_MANIFEST || {};
    return manifest[String(day)] || manifest[day] || null;
  }

  _computeSegmentIndex(currentTime) {
    const entry = this._getManifestEntry(this.currentDay);
    if (!entry || !Array.isArray(entry.segmentStarts) || !entry.segmentStarts.length) {
      return 0;
    }
    const starts = entry.segmentStarts;
    let active = 0;
    for (let i = 0; i < starts.length; i++) {
      if (currentTime + 0.15 >= starts[i]) {
        active = i;
      }
    }
    return active;
  }

  getState() {
    const hasSrc = Boolean(this.audio.src && this.currentDay);
    return {
      isPlaying: hasSrc && !this.audio.paused && !this.audio.ended,
      isPaused: hasSrc && this.audio.paused && this.audio.currentTime > 0 && !this.audio.ended,
      day: this.currentDay,
      segmentIndex: this.currentSegmentIndex
    };
  }

  getTimeInfo() {
    const entry = this._getManifestEntry(this.currentDay);
    const duration =
      Number.isFinite(this.audio.duration) && this.audio.duration > 0
        ? this.audio.duration
        : entry
        ? entry.duration
        : 0;
    return {
      currentTime: this.audio.currentTime || 0,
      duration,
      progress: duration > 0 ? Math.min(1, (this.audio.currentTime || 0) / duration) : 0
    };
  }

  setPlaybackRate(rate) {
    this.playbackRate = rate;
    this.audio.playbackRate = rate;
    this._updatePositionState();
  }

  loadEpisode(episode, safeTitle) {
    if (!episode) return;
    const entry = this._getManifestEntry(episode.day);
    const src = entry ? entry.src : `./audio/day-${String(episode.day).padStart(2, '0')}.mp3`;
    if (this.currentDay !== episode.day) {
      this.audio.pause();
      this.currentEpisode = episode;
      this.currentDay = episode.day;
      this.currentSegmentIndex = 0;
      this.playedSeconds = 0;
      this.lastTimeSample = 0;
      this.audio.src = src;
      this.audio.playbackRate = this.playbackRate;
      this.audio.load();
      this._setupMediaSession(episode, safeTitle);
      this.callbacks.onStateChange(this.getState());
      this.callbacks.onTimeUpdate(this.getTimeInfo());
    }
  }

  playEpisode(episode, startSegmentIndex = null, safeTitle = null) {
    const switchedDay = this.currentDay !== episode.day;
    this.loadEpisode(episode, safeTitle);
    this.audio.playbackRate = this.playbackRate;

    if (switchedDay || startSegmentIndex === 0) {
      this.playedSeconds = 0;
    }

    let targetTime = null;
    if (startSegmentIndex !== null) {
      const entry = this._getManifestEntry(episode.day);
      targetTime =
        startSegmentIndex === 0
          ? 0
          : entry && entry.segmentStarts && entry.segmentStarts[startSegmentIndex] !== undefined
          ? entry.segmentStarts[startSegmentIndex]
          : 0;
      this.currentSegmentIndex = startSegmentIndex;
      this.callbacks.onSegmentChange(startSegmentIndex);
    }

    // Call audio.play() directly inside the user tap gesture (before any await) for iOS Safari
    const playPromise = this.audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (targetTime !== null) {
            try {
              this.audio.currentTime = Math.max(0, targetTime);
              this.lastTimeSample = this.audio.currentTime;
            } catch {}
          }
          this._setupMediaSession(episode, safeTitle);
          this._updatePositionState();
        })
        .catch(() => {
          if (!navigator.onLine) {
            this.callbacks.onError('This episode needs internet until saved offline (tap Settings → Save All 25 MP3s Offline).');
          } else {
            this.callbacks.onError('Tap Play again to start the broadcast.');
          }
        });
    } else if (targetTime !== null) {
      try {
        this.audio.currentTime = Math.max(0, targetTime);
        this.lastTimeSample = this.audio.currentTime;
      } catch {}
    }
  }

  pause() {
    this.audio.pause();
  }

  resume() {
    const p = this.audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (!navigator.onLine) {
          this.callbacks.onError('This episode needs internet until saved offline.');
        }
      });
    }
  }

  stop() {
    this.audio.pause();
    try {
      this.audio.currentTime = 0;
    } catch {}
    this.currentSegmentIndex = 0;
    this.playedSeconds = 0;
    this.lastTimeSample = 0;
    this.callbacks.onStateChange(this.getState());
    this.callbacks.onTimeUpdate(this.getTimeInfo());
  }

  seekToFraction(fraction) {
    const { duration } = this.getTimeInfo();
    if (!duration) return;
    const target = Math.max(0, Math.min(duration - 0.1, fraction * duration));
    try {
      this.audio.currentTime = target;
      this.lastTimeSample = target;
      this._updatePositionState();
      this.callbacks.onTimeUpdate(this.getTimeInfo());
    } catch {}
  }

  jumpSegment(delta, safeTitle = null) {
    if (!this.currentEpisode) return;
    const maxIdx = this.currentEpisode.segments.length - 1;
    const targetIdx = Math.max(0, Math.min(maxIdx, this.currentSegmentIndex + delta));
    this.playEpisode(this.currentEpisode, targetIdx, safeTitle);
  }

  // --- Lock-Screen Media Session API ---

  _setupMediaSession(episode, customTitle) {
    if (!('mediaSession' in navigator) || !episode) return;
    try {
      const iconUrl = new URL('./assets/icon-512.png', window.location.href).href;
      const safeTitle = customTitle || episode.unheardTitle || episode.title;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `Dec ${episode.day}: ${safeTitle}`,
        artist: 'Pippin Jingleton · NPNN 12.25 FM',
        album: window.NPNN_CASE_NAME || 'The Great Gingerbread Vanishing',
        artwork: [
          { src: iconUrl, sizes: '512x512', type: 'image/png' }
        ]
      });

      navigator.mediaSession.setActionHandler('play', () => this.resume());
      navigator.mediaSession.setActionHandler('pause', () => this.pause());
      navigator.mediaSession.setActionHandler('previoustrack', () => this.jumpSegment(-1));
      navigator.mediaSession.setActionHandler('nexttrack', () => this.jumpSegment(1));
      navigator.mediaSession.setActionHandler('seekbackward', (d) => {
        this.audio.currentTime = Math.max(0, this.audio.currentTime - (d.seekOffset || 10));
        this._updatePositionState();
      });
      navigator.mediaSession.setActionHandler('seekforward', (d) => {
        const { duration } = this.getTimeInfo();
        this.audio.currentTime = Math.min(duration, this.audio.currentTime + (d.seekOffset || 10));
        this._updatePositionState();
      });
      navigator.mediaSession.setActionHandler('seekto', (d) => {
        if (typeof d.seekTime === 'number') {
          this.audio.currentTime = d.seekTime;
          this._updatePositionState();
        }
      });
    } catch {
      // Ignore partial MediaSession support
    }
  }

  _updateMediaSessionPlayback(state) {
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.playbackState = state;
      } catch {}
    }
  }

  _updatePositionState() {
    if ('mediaSession' in navigator && typeof navigator.mediaSession.setPositionState === 'function') {
      const { duration, currentTime } = this.getTimeInfo();
      if (duration > 0 && Number.isFinite(duration)) {
        try {
          navigator.mediaSession.setPositionState({
            duration,
            playbackRate: this.audio.playbackRate || 1.0,
            position: Math.min(duration, Math.max(0, currentTime))
          });
        } catch {}
      }
    }
  }

  // --- Live Interactive Studio Soundboard (Web Audio API) ---

  _ensureAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playSfx(type) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'introJingle') {
      const notes = [
        { f: 523.25, t: 0.0, d: 0.13 },
        { f: 659.25, t: 0.12, d: 0.13 },
        { f: 783.99, t: 0.24, d: 0.13 },
        { f: 1046.5, t: 0.38, d: 0.28 },
        { f: 880.0, t: 0.64, d: 0.14 },
        { f: 1046.5, t: 0.78, d: 0.45 }
      ];
      notes.forEach((n) => this._tone(ctx, n.f, now + n.t, n.d, 'triangle', 0.18));
      this._sleighShimmer(ctx, now + 0.35, 0.75, 0.09);
    } else if (type === 'sleighBells') {
      this._sleighShimmer(ctx, now, 0.85, 0.13);
    } else if (type === 'clueReveal') {
      [
        { f: 392.0, t: 0.0, d: 0.22 },
        { f: 466.16, t: 0.14, d: 0.22 },
        { f: 554.37, t: 0.28, d: 0.25 },
        { f: 659.25, t: 0.44, d: 0.52 }
      ].forEach((n) => this._tone(ctx, n.f, now + n.t, n.d, 'sine', 0.16));
    } else if (type === 'rimshot') {
      this._drumHit(ctx, now, 180, 0.12, 0.25);
      this._drumHit(ctx, now + 0.16, 130, 0.15, 0.28);
      this._cymbal(ctx, now + 0.34, 0.45, 0.12);
    }
  }

  _tone(ctx, freq, startTime, duration, type, peakGain) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  _sleighShimmer(ctx, startTime, duration, gainLevel) {
    const bellFreqs = [2637, 3136, 3520, 4186, 4698];
    for (let i = 0; i < 5; i++) {
      const t = startTime + i * (duration / 5);
      bellFreqs.forEach((f, idx) => {
        this._tone(ctx, f + idx * 17, t + idx * 0.008, 0.16, 'sine', gainLevel * 0.38);
      });
    }
  }

  _drumHit(ctx, startTime, startFreq, duration, peakGain) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(48, startTime + duration);
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  _cymbal(ctx, startTime, duration, peakGain) {
    const sampleRate = ctx.sampleRate;
    const bufferSize = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.15));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(5500, startTime);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(startTime);
  }
}

window.NPNNBroadcastEngine = NPNNBroadcastEngine;
