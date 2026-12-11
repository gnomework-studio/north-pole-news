/**
 * NPNN — North Pole News Network (12.25 FM)
 * Mobile PWA Controller — Recorded MP3 Broadcasts, Listening-Gated Clues,
 * Permanent Checkpoints, Non-Spoiling Parent Preview, Sticky Mini-Player & Date Rollover
 */

(function () {
  const APP_VERSION = 'v0.1.0';
  const STORAGE_KEY = 'npnn_state_v2';
  const AUDIO_CACHE =
    window.NPNN_AUDIO_CACHE_NAME ||
    `npnn-audio-${window.NPNN_AUDIO_VERSION || '2026-v1'}`;

  const defaultPrefs = {
    unlockAll: false,
    sfxEnabled: true,
    playbackRate: 1.0,
    installDismissed: false
  };

  function getCurrentYearKey(dateObj) {
    return String((dateObj || new Date()).getFullYear());
  }

  function defaultYearProgress() {
    return {
      listenedDays: [],
      suspectTheory: null,
      checkpoints: {} // Permanent once locked: { "3": "comet", "6": "autowrapper", ... }
    };
  }

  function normalizeYearProgress(raw) {
    if (!raw || typeof raw !== 'object') return defaultYearProgress();
    return {
      listenedDays: Array.isArray(raw.listenedDays) ? [...raw.listenedDays] : [],
      suspectTheory: typeof raw.suspectTheory === 'string' ? raw.suspectTheory : null,
      checkpoints:
        raw.checkpoints && typeof raw.checkpoints === 'object' && !Array.isArray(raw.checkpoints)
          ? { ...raw.checkpoints }
          : {}
    };
  }

  let activeYear = getCurrentYearKey();
  let state = loadState();
  let previewHeardDays = new Set(); // Ephemeral only during Parent Preview Mode (never persisted!)
  let selectedDay = 1;
  let lastRealDay = 1;
  let scriptSpoilerExpanded = false;
  let deferredInstallPrompt = null;
  let toastTimer = null;
  let parentGateAnswer = null;
  let isScrubbing = false;
  let lastUserScrollAt = 0;
  let ignoreScrollUntil = 0;

  const engine = new window.NPNNBroadcastEngine();

  function loadState(dateObj) {
    const yearKey = getCurrentYearKey(dateObj);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const yr = defaultYearProgress();
        return { ...defaultPrefs, ...yr, byYear: { [yearKey]: yr } };
      }
      const parsed = JSON.parse(raw);
      const prefs = {
        unlockAll: Boolean(parsed.unlockAll),
        sfxEnabled: parsed.sfxEnabled !== undefined ? Boolean(parsed.sfxEnabled) : true,
        playbackRate: Number(parsed.playbackRate) || 1.0,
        installDismissed: Boolean(parsed.installDismissed)
      };
      const byYear = {};
      if (parsed.byYear && typeof parsed.byYear === 'object' && !Array.isArray(parsed.byYear)) {
        for (const [k, v] of Object.entries(parsed.byYear)) {
          if (/^\d{4}$/.test(k)) {
            byYear[k] = normalizeYearProgress(v);
          }
        }
      } else if (
        Array.isArray(parsed.listenedDays) ||
        parsed.suspectTheory ||
        (parsed.checkpoints && typeof parsed.checkpoints === 'object')
      ) {
        // Migrate legacy flat progress into the current year
        byYear[yearKey] = normalizeYearProgress(parsed);
      }
      if (!byYear[yearKey]) {
        byYear[yearKey] = defaultYearProgress();
      }
      const yr = byYear[yearKey];
      return {
        ...prefs,
        listenedDays: yr.listenedDays,
        suspectTheory: yr.suspectTheory,
        checkpoints: yr.checkpoints,
        byYear
      };
    } catch {
      const yr = defaultYearProgress();
      return { ...defaultPrefs, ...yr, byYear: { [yearKey]: yr } };
    }
  }

  function saveState() {
    try {
      const yearKey = activeYear || getCurrentYearKey();
      const byYear = state.byYear && typeof state.byYear === 'object' ? { ...state.byYear } : {};
      byYear[yearKey] = {
        listenedDays: state.listenedDays,
        suspectTheory: state.suspectTheory,
        checkpoints: state.checkpoints
      };
      state.byYear = byYear;
      const payload = {
        unlockAll: state.unlockAll,
        sfxEnabled: state.sfxEnabled,
        playbackRate: state.playbackRate,
        installDismissed: state.installDismissed,
        byYear
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }

  /**
   * Nov 1–30 (month === 10): all 25 days locked (returns 0).
   * Dec 1–25 (month === 11): unlocks one report per day.
   * After Christmas (Dec 26+, Jan 1–Oct 31): all 25 days stay open.
   */
  function getRealDecemberDay(dateObj) {
    const now = dateObj || new Date();
    const m = now.getMonth();
    if (m === 10) return 0; // November: pre-season countdown, all 25 locked
    if (m === 11) return Math.min(25, Math.max(1, now.getDate()));
    return 25;
  }

  function getMaxUnlockedDay() {
    return state.unlockAll ? 25 : getRealDecemberDay();
  }

  function isDayUnlocked(day) {
    return day <= getMaxUnlockedDay();
  }

  // Real persisted heard state vs ephemeral preview-session heard state
  function hasRealHeardDay(day) {
    return state.listenedDays.includes(day);
  }

  function hasHeardDay(day) {
    if (state.unlockAll) {
      return state.listenedDays.includes(day) || previewHeardDays.has(day);
    }
    return state.listenedDays.includes(day);
  }

  function getEffectiveHeardDays() {
    if (!state.unlockAll || previewHeardDays.size === 0) {
      return [...state.listenedDays];
    }
    return Array.from(new Set([...state.listenedDays, ...previewHeardDays])).sort((a, b) => a - b);
  }

  function getMaxHeardDay() {
    const days = getEffectiveHeardDays();
    return days.length ? Math.max(...days) : 0;
  }

  function getEpisode(day) {
    return window.NPNN_EPISODES.find((ep) => ep.day === day) || window.NPNN_EPISODES[0];
  }

  function getActTitle(actObj) {
    if (!actObj) return '';
    if (actObj.preRevealTitle && !hasHeardDay(18)) return actObj.preRevealTitle;
    return actObj.title;
  }

  function isPostRevealSpoilerDay(day) {
    return day >= 19 && !hasHeardDay(18);
  }

  function getDisplayTitle(ep) {
    if (!isDayUnlocked(ep.day)) return `Unlocks December ${ep.day}`;
    if (isPostRevealSpoilerDay(ep.day)) return `Report #${ep.day} · Finish Dec 18 First!`;
    if (ep.unheardTitle && !hasHeardDay(ep.day)) return ep.unheardTitle;
    return ep.title;
  }

  function getDisplaySubtitle(ep) {
    if (!isDayUnlocked(ep.day)) return `Your North Pole News countdown begins December 1!`;
    if (isPostRevealSpoilerDay(ep.day)) {
      return 'Listen to Dec 18 (The Big Reveal) first so this report does not spoil the ending!';
    }
    if (ep.unheardSubtitle && !hasHeardDay(ep.day)) return ep.unheardSubtitle;
    return ep.subtitle;
  }

  function getSuspect(id) {
    return window.NPNN_SUSPECTS.find((s) => s.id === id) || null;
  }

  function isSuspectIntroduced(suspect) {
    return getEffectiveHeardDays().some((d) => d >= suspect.introducedDay);
  }

  function isSuspectCleared(suspect) {
    return Boolean(suspect && suspect.clearedDay && getEffectiveHeardDays().some((d) => d >= suspect.clearedDay));
  }

  function isSuspectRevealed(suspect) {
    return Boolean(suspect && suspect.revealedDay && hasHeardDay(suspect.revealedDay));
  }

  function getSuspectDisplayCopy(suspect) {
    if (isSuspectRevealed(suspect)) {
      return {
        name: suspect.revealedName || suspect.name,
        tagline: suspect.revealedTagline || suspect.tagline,
        motive: suspect.revealedMotive || suspect.motive
      };
    }
    if (isSuspectCleared(suspect)) {
      return {
        name: suspect.clearedName || suspect.name,
        tagline: suspect.tagline,
        motive: `Cleared on Dec ${suspect.clearedDay}: ${suspect.clearedReason}`
      };
    }
    let tagline = suspect.tagline;
    let motive = suspect.motive;
    if (Array.isArray(suspect.progressiveDetails)) {
      const maxHeard = getMaxHeardDay();
      for (const stage of suspect.progressiveDetails) {
        if (maxHeard >= stage.day) {
          tagline = stage.tagline;
          motive = stage.motive;
        }
      }
    }
    return { name: suspect.name, tagline, motive };
  }

  function markDayListened(day) {
    if (state.unlockAll) {
      // Never spoil or persist listening progress while Parent Preview Mode is ON
      previewHeardDays.add(day);
      return;
    }
    if (!state.listenedDays.includes(day)) {
      state.listenedDays.push(day);
      state.listenedDays.sort((a, b) => a - b);
      saveState();
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  function kidLockedLabel(day) {
    const maxD = getMaxUnlockedDay();
    const diff = day - maxD;
    if (maxD > 0 && diff === 1) return 'Opens tomorrow!';
    return `Unlocks December ${day}`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // --- Date Rollover Check (on init & visibilitychange) ---

  function checkDateRollover(forceJumpToToday) {
    const currentYear = getCurrentYearKey();
    const yearChanged = currentYear !== activeYear;
    if (yearChanged) {
      activeYear = currentYear;
      state = loadState();
      previewHeardDays.clear();
    }
    const todayDay = getRealDecemberDay();
    const targetDay = todayDay > 0 ? todayDay : 1;
    if (forceJumpToToday || yearChanged || todayDay !== lastRealDay) {
      lastRealDay = todayDay;
      if (selectedDay !== targetDay) {
        engine.stop();
        selectedDay = targetDay;
        scriptSpoilerExpanded = false;
      }
      renderOnAir();
      renderEpisodes();
      renderCaseFile();
    }
  }

  // --- Render: "Who Do You Suspect?" & Reveal Theory Timeline ---

  function buildTheoryTimelineHTML(isCompact) {
    const checkpoints = window.NPNN_CHECKPOINTS || [];
    const logged = checkpoints.filter((cp) => state.checkpoints[String(cp.day)]);

    let hits = 0;
    const rowsHtml = checkpoints
      .map((cp) => {
        const pickedId = state.checkpoints[String(cp.day)];
        const suspect = pickedId ? getSuspect(pickedId) : null;
        if (!suspect) {
          return `
            <div class="timeline-row">
              <div>
                <span class="timeline-date">DEC ${cp.day}</span>
                <span style="margin-left:8px;color:var(--ink-muted)">No guess saved</span>
              </div>
              <span>—</span>
            </div>`;
        }
        const isCorrect = suspect.id === 'mystery';
        if (isCorrect) hits++;
        const statusText = isCorrect
          ? '✅ Nailed it!'
          : suspect.clearedDay
          ? `Cleared Dec ${suspect.clearedDay}`
          : 'Plot twist!';
        return `
          <div class="timeline-row${isCorrect ? ' hit' : ''}">
            <div>
              <span class="timeline-date">DEC ${cp.day}</span>
              <strong style="margin-left:8px">${suspect.name}</strong>
            </div>
            <span style="font-size:0.76rem;font-weight:700">${statusText}</span>
          </div>`;
      })
      .join('');

    let rank = 'Honorary North Pole Detective';
    let summary = 'What a twist! Pipsqueak the Arctic Fox and Clank-O-Matic (1984) fooled almost everyone in Tinsel Tower!';
    if (logged.length === 0) {
      summary = 'The culprit is Pipsqueak the Arctic Fox & Clank-O-Matic! Next time, lock in guesses on Dec 3, 6, 11, and 15 to track your theory!';
    } else if (state.checkpoints['15'] === 'mystery' && hits >= 2) {
      rank = '🏆 Master North Pole Sleuth';
      summary = `You spotted the Glittering Stowaway early and kept your cool through ${hits} checkpoints!`;
    } else if (state.checkpoints['15'] === 'mystery') {
      rank = '🔎 Clutch Final-Guess Champion';
      summary = 'You followed the clues, crossed off the false alarms, and nailed the real culprits right before the stakeout!';
    } else {
      rank = '🍪 Plot-Twist Survivor';
      summary = 'Those red herrings were sneaky — Comet, Blitzen, and Bramble had everyone guessing until the big reveal!';
    }

    return `
      <div class="timeline-card">
        <span class="timeline-rank">${rank}</span>
        <h2 style="font-family:var(--font-display);font-size:1.15rem;margin:0 0 4px;">${
          isCompact ? 'How Your Suspect Theory Changed!' : 'Your Detective Theory Timeline'
        }</h2>
        <p style="margin:0;font-size:0.85rem;color:var(--ink-muted);">${summary}</p>
        <div class="timeline-steps">${rowsHtml}</div>
      </div>`;
  }

  function renderMainSuspectPrompt() {
    const container = document.getElementById('suspectPromptContainer');
    const ep = getEpisode(selectedDay);
    const revealHeard = hasHeardDay(18);

    // Once Dec 18 is heard, NO guesses can be added or rewritten on ANY day!
    if (revealHeard) {
      container.innerHTML = buildTheoryTimelineHTML(true);
      return;
    }

    if (!isDayUnlocked(ep.day)) {
      container.innerHTML = '';
      return;
    }

    if (state.unlockAll) {
      container.innerHTML = `
        <div class="suspect-prompt-card">
          <h2>Parent Preview Mode</h2>
          <p class="suspect-prompt-sub">Listening progress and suspect guesses are paused in Preview Mode so the real Case File stays unspoiled.</p>
        </div>`;
      return;
    }

    const visibleSuspects = window.NPNN_SUSPECTS.filter((s) => isSuspectIntroduced(s));
    if (!visibleSuspects.length) {
      container.innerHTML = `
        <div class="suspect-prompt-card">
          <h2>Who do you suspect?</h2>
          <p class="suspect-prompt-sub">Finish listening to your first broadcast to open the Suspect Board for ${window.NPNN_CASE_NAME}!</p>
        </div>`;
      return;
    }

    const pickedSuspect = getSuspect(state.suspectTheory);
    const pickedWasCleared = isSuspectCleared(pickedSuspect);
    const activePickId = pickedWasCleared ? null : state.suspectTheory;

    const exactCp = (window.NPNN_CHECKPOINTS || []).find((c) => c.day === ep.day && hasHeardDay(c.day));
    const unlockedDueCp =
      exactCp ||
      [...(window.NPNN_CHECKPOINTS || [])]
        .reverse()
        .find((c) => hasHeardDay(c.day) && !state.checkpoints[String(c.day)]);
    const nextFutureCp = (window.NPNN_CHECKPOINTS || []).find((c) => c.day > ep.day);

    const activeCp = unlockedDueCp;
    const savedForCp = activeCp ? state.checkpoints[String(activeCp.day)] : null;
    const savedSuspectObj = savedForCp ? getSuspect(savedForCp) : null;

    const clearedNoticeHtml = pickedWasCleared
      ? `<div class="cleared-notice">${pickedSuspect.name} was cleared on Dec ${pickedSuspect.clearedDay}! Pick a new suspect below.</div>`
      : '';

    const suspectBtns = visibleSuspects
      .map((s) => {
        const cleared = isSuspectCleared(s);
        const selected = !cleared && activePickId === s.id;
        const copy = getSuspectDisplayCopy(s);
        return `
          <button type="button" class="quick-suspect-btn${selected ? ' selected' : ''}${cleared ? ' cleared' : ''}" data-pick-suspect="${s.id}" ${cleared ? 'disabled' : ''}>
            <div>
              <span class="quick-suspect-name">${copy.name}</span>
              <span class="quick-suspect-hint">${cleared ? `Cleared on Dec ${s.clearedDay}!` : copy.tagline}</span>
            </div>
            <span class="quick-suspect-mark">${cleared ? '✓ Cleared' : selected ? '★ Prime Suspect' : 'Pick'}</span>
          </button>`;
      })
      .join('');

    const isCheckpointNow = Boolean(activeCp);
    const headerBadge = activeCp
      ? `<div class="checkpoint-banner">★ ${activeCp.label} · ${savedForCp ? 'Permanently Locked!' : 'Lock In Your Guess!'}</div>`
      : '';
    const subCopy = activeCp
      ? savedForCp
        ? `Locked in for Dec ${activeCp.day}: ${savedSuspectObj ? savedSuspectObj.name : ''}. Locked checkpoint guesses are permanent!`
        : activeCp.prompt
      : nextFutureCp
      ? `Tap who you think is behind ${window.NPNN_CASE_NAME}. Next official guess checkpoint: Dec ${nextFutureCp.day}!`
      : `Tap who you think is behind ${window.NPNN_CASE_NAME}!`;

    // Locked guesses are permanent — show Lock button ONLY if this checkpoint is NOT yet locked!
    const lockFooter = activeCp
      ? savedForCp
        ? `<div class="checkpoint-footer">
             <span class="checkpoint-progress-note">✓ Dec ${activeCp.day} guess permanently locked (${Object.keys(state.checkpoints).length}/${window.NPNN_CHECKPOINTS.length} saved)</span>
           </div>`
        : `<div class="checkpoint-footer">
             <button id="lockCheckpointBtn" type="button" class="btn-lock-guess" ${!activePickId ? 'disabled' : ''}>
               Lock In Dec ${activeCp.day} Guess
             </button>
             <span class="checkpoint-progress-note">${Object.keys(state.checkpoints).length} of ${window.NPNN_CHECKPOINTS.length} checkpoints saved</span>
           </div>`
      : '';

    container.innerHTML = `
      <div class="suspect-prompt-card${isCheckpointNow && !savedForCp ? ' checkpoint-active' : ''}">
        ${headerBadge}
        <h2>Who do you suspect?</h2>
        <p class="suspect-prompt-sub">${subCopy}</p>
        ${clearedNoticeHtml}
        <div class="quick-suspect-grid">${suspectBtns}</div>
        ${lockFooter}
      </div>`;

    container.querySelectorAll('[data-pick-suspect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.unlockAll || hasHeardDay(18)) return;
        const id = btn.dataset.pickSuspect;
        state.suspectTheory = id;
        saveState();
        engine.playSfx('clueReveal');
        if (!activeCp || savedForCp) {
          const sp = getSuspect(id);
          showToast(`Prime suspect set: ${sp ? sp.name : ''}!`);
        }
        renderMainSuspectPrompt();
        renderCaseFile();
      });
    });

    const lockBtn = document.getElementById('lockCheckpointBtn');
    if (lockBtn && activeCp && !savedForCp) {
      lockBtn.addEventListener('click', () => {
        if (state.unlockAll || hasHeardDay(18)) return;
        if (state.checkpoints[String(activeCp.day)]) return; // Permanent once locked!
        if (!state.suspectTheory || isSuspectCleared(getSuspect(state.suspectTheory))) return;
        state.checkpoints[String(activeCp.day)] = state.suspectTheory;
        saveState();
        engine.playSfx('clueReveal');
        const sp = getSuspect(state.suspectTheory);
        showToast(`Permanently locked for Dec ${activeCp.day}: ${sp ? sp.name : ''}!`);
        renderMainSuspectPrompt();
        renderCaseFile();
      });
    }
  }

  // --- Render: On Air Episode ---

  function renderOnAir() {
    const ep = getEpisode(selectedDay);
    const unlocked = isDayUnlocked(ep.day);
    const daysLeft = 25 - ep.day;
    const actObj = window.NPNN_ACTS.find((a) => a.act === ep.act);
    const audioMeta = (window.NPNN_AUDIO_MANIFEST || {})[String(ep.day)];
    const heard = hasHeardDay(ep.day);
    const safeTitle = getDisplayTitle(ep);

    if (unlocked) {
      engine.loadEpisode(ep, safeTitle);
    } else {
      engine.stop();
    }

    document.getElementById('epDateChip').textContent = unlocked
      ? `DEC ${ep.day} · REPORT #${String(ep.day).padStart(2, '0')}`
      : 'COMING DECEMBER 1';
    document.getElementById('epCountdownChip').textContent = !unlocked
      ? 'Unlocks December 1'
      : daysLeft === 0
      ? 'Merry Christmas!'
      : daysLeft === 1
      ? '1 sleep to Christmas!'
      : `${daysLeft} sleeps to Christmas!`;
    document.getElementById('epWeather').textContent = unlocked ? ep.weather : 'North Pole studio warming up...';
    document.getElementById('epDuration').textContent = unlocked && audioMeta ? formatTime(audioMeta.duration) : '';
    document.getElementById('epActKicker').textContent = actObj
      ? `${window.NPNN_CASE_NAME} · ${getActTitle(actObj)}`
      : window.NPNN_CASE_NAME;
    document.getElementById('epTitle').textContent = safeTitle;
    document.getElementById('epSubtitle').textContent = getDisplaySubtitle(ep);

    // Disable player controls when locked (e.g. Nov 1–30)
    document.getElementById('playPauseBtn').disabled = !unlocked;
    document.getElementById('prevSegBtn').disabled = !unlocked;
    document.getElementById('nextSegBtn').disabled = !unlocked;
    document.getElementById('audioScrubber').disabled = !unlocked;

    // Prev / Next day buttons
    const prevBtn = document.getElementById('prevDayBtn');
    const nextBtn = document.getElementById('nextDayBtn');
    if (unlocked && ep.day > 1) {
      prevBtn.disabled = false;
      prevBtn.textContent = `← Dec ${ep.day - 1}`;
    } else {
      prevBtn.disabled = true;
      prevBtn.textContent = '← Day 1';
    }

    if (ep.day < 25) {
      const unlockedNext = isDayUnlocked(ep.day + 1);
      nextBtn.disabled = !unlockedNext;
      nextBtn.textContent = unlockedNext ? `Dec ${ep.day + 1} →` : kidLockedLabel(ep.day + 1);
    } else {
      nextBtn.disabled = true;
      nextBtn.textContent = 'Christmas Finale ★';
    }

    document.getElementById('epListenedBadge').textContent = !unlocked
      ? 'Opens Dec 1'
      : state.unlockAll
      ? 'Preview Mode'
      : heard
      ? 'Heard! ★'
      : 'New today!';

    // Today's Clue: unlocks ONLY after broadcast finishes (and never spoils Dec 19-25 before Dec 18!)
    const jokeBox = document.getElementById('epJoke').parentElement;
    const postRevealLocked = isPostRevealSpoilerDay(ep.day);
    if (!unlocked) {
      document.getElementById('clueCode').textContent = 'COMING DECEMBER 1';
      document.getElementById('clueTitle').textContent = 'The first clue arrives December 1!';
      document.getElementById('clueDetail').textContent =
        'Come back on December 1 for Pippin Jingleton’s opening broadcast of The Great Gingerbread Vanishing.';
      jokeBox.classList.add('hidden');
    } else if (postRevealLocked) {
      document.getElementById('clueCode').textContent = `CLUE #${String(ep.day).padStart(2, '0')} · SPOILER PROTECTED`;
      document.getElementById('clueTitle').textContent = 'Listen to Dec 18 first!';
      document.getElementById('clueDetail').textContent =
        'This episode takes place after the Big Reveal. Finish Dec 18 first so nothing gets spoiled!';
      jokeBox.classList.add('hidden');
    } else if (heard) {
      document.getElementById('clueCode').textContent = `TODAY'S CLUE · #${String(ep.day).padStart(2, '0')} (${ep.clue.code})`;
      document.getElementById('clueTitle').textContent = ep.clue.title;
      document.getElementById('clueDetail').textContent = ep.clue.detail;
      document.getElementById('epJoke').textContent = ep.signOffJoke;
      jokeBox.classList.remove('hidden');
    } else {
      document.getElementById('clueCode').textContent = `TODAY'S CLUE · #${String(ep.day).padStart(2, '0')} (LOCKED)`;
      document.getElementById('clueTitle').textContent =
        ep.day === 18 ? 'Finish listening to unlock the Big Reveal!' : `Listen to unlock Clue #${String(ep.day).padStart(2, '0')}!`;
      document.getElementById('clueDetail').textContent =
        'Press Play above — today’s clue and sign-off joke unlock automatically when the broadcast finishes.';
      jokeBox.classList.add('hidden');
    }

    // Who Do You Suspect? Card
    renderMainSuspectPrompt();

    // Read-Along Transcript (shield Dec 18 reveal AND Dec 19-25 until Dec 18 is heard!)
    const listEl = document.getElementById('transcriptList');
    listEl.innerHTML = '';

    if (!unlocked) {
      const lockedNote = document.createElement('div');
      lockedNote.className = 'spoiler-shield';
      lockedNote.textContent = '🎄 Broadcasts open one day at a time starting December 1!';
      listEl.appendChild(lockedNote);
    } else if ((ep.day === 18 && !heard || postRevealLocked) && !scriptSpoilerExpanded) {
      const shield = document.createElement('button');
      shield.type = 'button';
      shield.className = 'spoiler-shield';
      shield.textContent = postRevealLocked
        ? '🤫 Finish Dec 18 first — or tap to show this script (contains reveal spoilers!)'
        : '🤫 Tap to show Read-Along script (contains the Dec 18 Big Reveal!)';
      shield.addEventListener('click', () => {
        scriptSpoilerExpanded = true;
        renderOnAir();
      });
      listEl.appendChild(shield);
    } else {
      ep.segments.forEach((seg, idx) => {
        const speaker = window.NPNN_CAST[seg.speakerId] || window.NPNN_CAST.pippin;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'transcript-card';
        card.innerHTML = `
          <div class="speaker-row">
            <div class="speaker-ident">
              <span class="speaker-badge" style="background:${speaker.accent}">${speaker.initials}</span>
              <div>
                <div class="speaker-name">${speaker.name}</div>
                <div class="speaker-role">${speaker.role}</div>
              </div>
            </div>
            <span class="segment-tag">${seg.segmentLabel}</span>
          </div>
          <p class="transcript-text">${seg.text}</p>
        `;
        card.addEventListener('click', () => {
          engine.playEpisode(ep, idx, safeTitle);
        });
        listEl.appendChild(card);
      });
    }

    syncSoundboardUI();
    renderPlayerState(false);
    renderTimeUI(engine.getTimeInfo());
  }

  function syncSoundboardUI() {
    const card = document.querySelector('.soundboard-card');
    if (!card) return;
    card.classList.toggle('sfx-off', !state.sfxEnabled);
    const sub = card.querySelector('.soundboard-header span');
    if (sub) {
      sub.textContent = state.sfxEnabled
        ? 'Tap for live radio sound effects!'
        : 'Soundboard Effects are off in Settings';
    }
  }

  function updateMiniPlayerVisibility() {
    const mini = document.getElementById('miniPlayer');
    const deck = document.querySelector('.player-deck');
    const st = engine.getState();
    const active = st.isPlaying || st.isPaused;
    const onAirVisible = document.getElementById('tab-onair').classList.contains('active');

    if (!active || !deck) {
      mini.classList.add('hidden');
      return;
    }

    const rect = deck.getBoundingClientRect();
    const deckOffScreen = !onAirVisible || rect.bottom < 72 || rect.top > window.innerHeight;
    mini.classList.toggle('hidden', !deckOffScreen);
  }

  function renderPlayerState(scrollIntoViewIfPlaying) {
    const ep = getEpisode(selectedDay);
    const unlocked = isDayUnlocked(ep.day);
    const st = engine.getState();
    const forThisEp = st.day === ep.day;

    const lamp = document.getElementById('onAirLamp');
    const lampText = document.getElementById('onAirText');
    const eq = document.getElementById('equalizer');
    const playIcon = document.getElementById('playIcon');
    const playLabel = document.getElementById('playLabel');
    const nowLabel = document.getElementById('nowSpeakingLabel');
    const nowName = document.getElementById('nowSpeakingName');

    const playingEp = st.day ? getEpisode(st.day) : ep;
    const playingSeg = playingEp.segments[st.segmentIndex] || playingEp.segments[0];
    const playingSpeaker = window.NPNN_CAST[playingSeg.speakerId] || window.NPNN_CAST.pippin;
    const hideRevealSpeaker =
      playingEp.day >= 18 && !hasHeardDay(18) && playingSeg.speakerId === 'clank';
    const speakerDisplay = hideRevealSpeaker
      ? 'Special Guest — Live Interview'
      : `${playingSpeaker.name} — ${playingSeg.segmentLabel}`;

    if (forThisEp && st.isPlaying) {
      lamp.classList.add('live');
      lampText.textContent = 'On Air!';
      eq.classList.add('active');
      playIcon.textContent = '❚❚';
      playLabel.textContent = 'Pause';
      nowLabel.textContent = `NOW SPEAKING · PART ${st.segmentIndex + 1} OF ${ep.segments.length}`;
      nowName.textContent = speakerDisplay;
    } else if (forThisEp && st.isPaused) {
      lamp.classList.remove('live');
      lampText.textContent = 'Paused';
      eq.classList.remove('active');
      playIcon.textContent = '▶';
      playLabel.textContent = 'Resume';
      nowLabel.textContent = 'PAUSED';
      nowName.textContent = speakerDisplay;
    } else {
      lamp.classList.remove('live');
      lampText.textContent = unlocked ? 'Ready' : 'Soon';
      eq.classList.remove('active');
      playIcon.textContent = '▶';
      playLabel.textContent = unlocked ? 'Play Broadcast' : 'Opens Dec 1';
      nowLabel.textContent = unlocked ? 'READY TO LISTEN' : 'OPENING DECEMBER 1';
      nowName.textContent = unlocked ? `Dec ${ep.day} · Tap Play to Start` : 'Come back on December 1!';
    }

    // Sync Sticky Mini-Player
    document.getElementById('miniPlayPauseBtn').textContent = st.isPlaying ? '❚❚' : '▶';
    document.getElementById('miniSpeaker').textContent = `Dec ${playingEp.day} · ${speakerDisplay}`;
    updateMiniPlayerVisibility();

    // Highlight active script card; only auto-scroll if user hasn't scrolled in the last 4 seconds
    const cards = document.querySelectorAll('#transcriptList .transcript-card');
    const userRecentlyScrolled = Date.now() - lastUserScrollAt < 4000;
    cards.forEach((c, idx) => {
      const isCurrent = forThisEp && (st.isPlaying || st.isPaused) && idx === st.segmentIndex;
      c.classList.toggle('speaking', isCurrent);
      if (isCurrent && scrollIntoViewIfPlaying && st.isPlaying && !userRecentlyScrolled) {
        ignoreScrollUntil = Date.now() + 700;
        c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function renderTimeUI(info) {
    const cur = formatTime(info.currentTime);
    const tot = formatTime(info.duration);
    document.getElementById('timeCurrent').textContent = cur;
    document.getElementById('timeTotal').textContent = tot;
    document.getElementById('miniTime').textContent = `${cur} / ${tot}`;
    if (!isScrubbing) {
      document.getElementById('audioScrubber').value = Math.round((info.progress || 0) * 1000);
    }
  }

  // --- Render: Dec 1–25 Calendar ---

  function renderEpisodes() {
    const maxUnlocked = getMaxUnlockedDay();
    const realToday = getRealDecemberDay();
    const heardCount = state.listenedDays.length;
    const cpDays = new Set((window.NPNN_CHECKPOINTS || []).map((c) => c.day));

    document.getElementById('archiveProgressFill').style.width = `${Math.round((heardCount / 25) * 100)}%`;
    document.getElementById('archiveCountText').textContent = `${heardCount} of 25 heard`;
    document.getElementById('archiveModeLabel').textContent = state.unlockAll
      ? 'Parent Preview: All 25 open'
      : maxUnlocked === 0
      ? 'First report opens Dec 1!'
      : maxUnlocked < 25
      ? 'Next report opens tomorrow!'
      : 'All 25 days are open!';

    const container = document.getElementById('archiveContainer');
    container.innerHTML = '';

    window.NPNN_ACTS.forEach((actObj) => {
      const actEpisodes = window.NPNN_EPISODES.filter((e) => e.act === actObj.act);
      const group = document.createElement('div');
      group.className = 'act-group';

      const header = document.createElement('div');
      header.className = 'act-group-header';
      header.innerHTML = `<h3>${getActTitle(actObj)}</h3><span>${actObj.days}</span>`;
      group.appendChild(header);

      const grid = document.createElement('div');
      grid.className = 'episode-grid';

      actEpisodes.forEach((ep) => {
        const unlocked = isDayUnlocked(ep.day);
        const heard = hasHeardDay(ep.day);
        const isSelected = ep.day === selectedDay;
        const isToday = ep.day === realToday && new Date().getMonth() === 11;
        const isCp = cpDays.has(ep.day);
        const audioMeta = (window.NPNN_AUDIO_MANIFEST || {})[String(ep.day)];

        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = `ep-tile${isSelected ? ' selected' : ''}${!unlocked ? ' locked' : ''}`;

        let statusHtml = '';
        if (!unlocked) {
          statusHtml = `<span class="ep-status locked-tag">${kidLockedLabel(ep.day)}</span>`;
        } else if (heard) {
          statusHtml = `<span class="ep-status done">Heard! ★</span>`;
        } else if (isToday) {
          statusHtml = `<span class="ep-status today">New today!</span>`;
        } else if (isCp) {
          statusHtml = `<span class="ep-status checkpoint">★ Guess Day</span>`;
        } else {
          statusHtml = `<span class="ep-status locked-tag">${audioMeta ? formatTime(audioMeta.duration) : 'Open'}</span>`;
        }

        tile.innerHTML = `
          <div class="ep-tile-top">
            <span class="ep-day-num">DEC ${String(ep.day).padStart(2, '0')}</span>
            ${statusHtml}
          </div>
          <div class="ep-tile-title">${unlocked ? getDisplayTitle(ep) : `Unlocks December ${ep.day}`}</div>
        `;

        tile.addEventListener('click', () => {
          if (!unlocked) {
            showToast(`Unlocks December ${ep.day}`);
            return;
          }
          selectDay(ep.day);
          switchTab('onair');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        grid.appendChild(tile);
      });

      group.appendChild(grid);
      container.appendChild(group);
    });
  }

  // --- Render: Case File (strictly listening-gated & non-spoiling!) ---

  function renderCaseFile() {
    const heardDays = getEffectiveHeardDays().sort((a, b) => b - a);
    const clueCount = heardDays.length;
    const isSolved = hasHeardDay(18);

    document.getElementById('caseFileBadge').textContent = clueCount;
    document.getElementById('clueCountLabel').textContent = `${clueCount} / 25 clues`;

    document.getElementById('caseSummary').textContent = isSolved
      ? 'CASE SOLVED! Pipsqueak the Arctic Fox & Clank-O-Matic (1984) were secretly throwing a surprise party for the night-shift elves!'
      : 'Finish listening to each daily broadcast to unlock its clue and lock in your checkpoint guesses on Dec 3, 6, 11, and 15!';

    // Theory Timeline in Case File
    const tlContainer = document.getElementById('caseTimelineContainer');
    const savedCpCount = Object.keys(state.checkpoints).length;
    if (isSolved) {
      tlContainer.innerHTML = buildTheoryTimelineHTML(false);
    } else if (savedCpCount > 0) {
      const rows = (window.NPNN_CHECKPOINTS || [])
        .map((cp) => {
          const picked = state.checkpoints[String(cp.day)];
          const sp = picked ? getSuspect(picked) : null;
          return `
            <div class="timeline-row">
              <div><span class="timeline-date">DEC ${cp.day}</span><strong style="margin-left:8px">${sp ? sp.name : 'Coming up!'}</strong></div>
              <span style="font-size:0.74rem;color:var(--ink-muted)">${sp ? 'Locked ★' : hasHeardDay(cp.day) ? 'Ready' : `Unlocks December ${cp.day}`}</span>
            </div>`;
        })
        .join('');
      tlContainer.innerHTML = `
        <div class="timeline-card">
          <h2 style="font-family:var(--font-display);font-size:1.08rem;margin:0 0 4px;">Your Saved Checkpoints</h2>
          <p style="margin:0;font-size:0.82rem;color:var(--ink-muted);">See how your suspect theory changes on the road to the Dec 18 reveal!</p>
          <div class="timeline-steps">${rows}</div>
        </div>`;
    } else {
      tlContainer.innerHTML = '';
    }

    // Suspect Board
    const suspectEl = document.getElementById('suspectList');
    suspectEl.innerHTML = '';

    const visibleSuspects = window.NPNN_SUSPECTS.filter((s) => isSuspectIntroduced(s));
    const pickedSuspect = getSuspect(state.suspectTheory);
    const pickedWasCleared = isSuspectCleared(pickedSuspect);
    const canGuess = !isSolved && !state.unlockAll;

    if (pickedWasCleared && canGuess) {
      const notice = document.createElement('div');
      notice.className = 'cleared-notice';
      notice.textContent = `${pickedSuspect.name} was cleared on Dec ${pickedSuspect.clearedDay}! Pick a new Prime Suspect below.`;
      suspectEl.appendChild(notice);
    }

    if (!visibleSuspects.length) {
      const empty = document.createElement('div');
      empty.className = 'suspect-card';
      empty.innerHTML = `<p class="suspect-motive" style="margin:0;color:var(--ink-muted);">No suspects yet! Finish listening to your first broadcast to open the Suspect Board.</p>`;
      suspectEl.appendChild(empty);
    } else {
      visibleSuspects.forEach((s) => {
        const cleared = isSuspectCleared(s);
        const revealed = isSuspectRevealed(s);
        const picked = !cleared && state.suspectTheory === s.id;
        const copy = getSuspectDisplayCopy(s);

        let stampHtml = '<span class="stamp" style="background:var(--cream-deep);color:var(--ink-muted);">Suspect</span>';
        if (picked && !revealed) stampHtml = '<span class="stamp stamp-active">★ Prime Suspect</span>';
        if (cleared) stampHtml = '<span class="stamp stamp-cleared">✓ Cleared</span>';
        if (revealed) stampHtml = '<span class="stamp stamp-solved">★ Unmasked!</span>';

        const card = document.createElement('div');
        card.className = `suspect-card${cleared ? ' cleared' : ''}${picked ? ' picked' : ''}`;
        card.innerHTML = `
          <div class="suspect-top">
            <div>
              <h3 class="suspect-name">${copy.name}</h3>
              <div class="suspect-tagline">${copy.tagline}</div>
            </div>
            ${stampHtml}
          </div>
          <p class="suspect-motive">${copy.motive}</p>
          ${
            canGuess && !cleared && !revealed
              ? `<button type="button" class="btn-theory${picked ? ' active' : ''}">
                   ${picked ? '★ Our Prime Suspect' : 'Pick as Prime Suspect'}
                 </button>`
              : ''
          }
        `;

        const theoryBtn = card.querySelector('.btn-theory');
        if (theoryBtn) {
          theoryBtn.addEventListener('click', () => {
            if (!canGuess) return;
            state.suspectTheory = s.id;
            saveState();
            engine.playSfx('clueReveal');
            showToast(`Prime Suspect updated: ${copy.name}!`);
            renderMainSuspectPrompt();
            renderCaseFile();
          });
        }
        suspectEl.appendChild(card);
      });
    }

    if (isSolved) {
      document.getElementById('theoryStatusLabel').textContent = 'Case Solved!';
    } else if (pickedWasCleared) {
      document.getElementById('theoryStatusLabel').textContent = `${pickedSuspect.name} cleared — pick a new suspect`;
    } else if (pickedSuspect && !isSuspectRevealed(pickedSuspect)) {
      document.getElementById('theoryStatusLabel').textContent = `Prime Suspect: ${pickedSuspect.name}`;
    } else {
      document.getElementById('theoryStatusLabel').textContent = 'Pick who you suspect';
    }

    // Clue Board (only heard days, never showing Dec 19-25 clues before Dec 18!)
    const evidenceEl = document.getElementById('evidenceList');
    evidenceEl.innerHTML = '';
    const visibleClueDays = heardDays.filter((d) => !isPostRevealSpoilerDay(d));
    if (!visibleClueDays.length) {
      const emptyClue = document.createElement('div');
      emptyClue.className = 'evidence-item';
      emptyClue.innerHTML = `<h4>No clues logged yet</h4><p>Finish listening to today’s broadcast to unlock your first clue!</p>`;
      evidenceEl.appendChild(emptyClue);
    } else {
      visibleClueDays.forEach((day) => {
        const ep = getEpisode(day);
        const item = document.createElement('div');
        item.className = 'evidence-item';
        item.innerHTML = `
          <div class="evidence-meta">
            <span>${ep.clue.code}</span>
            <span>DEC ${ep.day}</span>
          </div>
          <h4>${ep.clue.title}</h4>
          <p>${ep.clue.detail}</p>
        `;
        evidenceEl.appendChild(item);
      });
    }
  }

  // --- Navigation ---

  function selectDay(day) {
    engine.stop();
    selectedDay = day;
    scriptSpoilerExpanded = false;
    renderOnAir();
    renderEpisodes();
    renderCaseFile();
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    updateMiniPlayerVisibility();
  }

  // --- Parent Gate (Math Check) ---

  function openParentGate() {
    const a = 6 + Math.floor(Math.random() * 7);
    const b = 4 + Math.floor(Math.random() * 6);
    const c = 3 + Math.floor(Math.random() * 9);
    parentGateAnswer = a * b + c;
    document.getElementById('parentGateQuestion').textContent = `Grown-up check: What is ${a} × ${b} + ${c}?`;
    const input = document.getElementById('parentGateInput');
    input.value = '';
    document.getElementById('parentGateBox').classList.remove('hidden');
    input.focus();
  }

  function closeParentGate() {
    document.getElementById('parentGateBox').classList.add('hidden');
    document.getElementById('toggleUnlockAll').checked = state.unlockAll;
  }

  // --- Offline MP3 Pre-Cache Downloader ---

  function getAudioCacheKey(day) {
    const entry = (window.NPNN_AUDIO_MANIFEST || {})[String(day)];
    const path = (entry && entry.src) || `./audio/day-${String(day).padStart(2, '0')}.mp3`;
    const absUrl = new URL(path, window.location.href);
    return absUrl.origin + absUrl.pathname;
  }

  function isValidAudioResponse(res) {
    if (!res || !res.ok || res.status !== 200 || res.redirected) return false;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    return ct.includes('audio');
  }

  async function downloadAllEpisodesOffline() {
    if (!('caches' in window)) {
      showToast('Offline download needs a modern mobile browser.');
      return;
    }
    const btn = document.getElementById('downloadAllBtn');
    const status = document.getElementById('offlineStatusText');
    const total = 25;
    btn.disabled = true;

    try {
      const cache = await caches.open(AUDIO_CACHE);
      let saved = 0;
      const failedDays = [];

      for (let d = 1; d <= total; d++) {
        const cacheKey = getAudioCacheKey(d);
        try {
          const existing = await cache.match(cacheKey);
          if (existing && isValidAudioResponse(existing)) {
            saved++;
          } else {
            if (existing) {
              await cache.delete(cacheKey);
            }
            const res = await fetch(cacheKey);
            if (isValidAudioResponse(res)) {
              await cache.put(cacheKey, res.clone());
              saved++;
            } else {
              failedDays.push(d);
            }
          }
        } catch {
          failedDays.push(d);
        }
        btn.textContent = `Saving... (${saved} / ${total})`;
      }

      // Verify all 25 episodes exist and are valid audio in Cache Storage
      let verified = 0;
      const missingDays = [];
      for (let d = 1; d <= total; d++) {
        const cacheKey = getAudioCacheKey(d);
        const matched = await cache.match(cacheKey);
        if (matched && isValidAudioResponse(matched)) {
          verified++;
        } else {
          if (matched) {
            await cache.delete(cacheKey).catch(() => {});
          }
          missingDays.push(d);
        }
      }

      if (navigator.storage && typeof navigator.storage.persist === 'function') {
        await navigator.storage.persist().catch(() => {});
      }

      if (verified === total && failedDays.length === 0 && missingDays.length === 0) {
        status.textContent = 'All 25 recorded broadcasts are saved offline on this phone!';
        btn.textContent = '✓ All 25 MP3s Saved Offline';
        showToast('All 25 episodes ready for offline listening!');
      } else {
        const msg = `Saved ${verified}/${total}, tap to retry the missing ones`;
        status.textContent = msg;
        btn.textContent = msg;
        showToast(msg);
      }

      return { saved: verified, total, failedDays, missingDays };
    } catch {
      btn.textContent = 'Retry Offline Download';
      showToast('Download interrupted — check your connection and try again.');
      return { saved: 0, total, failedDays: Array.from({ length: total }, (_, i) => i + 1), missingDays: [] };
    } finally {
      btn.disabled = false;
    }
  }

  // --- Accessible Settings Modal ---

  function openSettings() {
    const modal = document.getElementById('settingsModal');
    document.getElementById('toggleUnlockAll').checked = state.unlockAll;
    document.getElementById('toggleSfx').checked = state.sfxEnabled;
    document.getElementById('parentGateBox').classList.add('hidden');
    document.getElementById('resetConfirmBox').classList.add('hidden');
    document.querySelectorAll('#speedGrid .speed-opt').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.speed) === state.playbackRate);
    });
    modal.hidden = false;
    modal.inert = false;
    requestAnimationFrame(() => modal.classList.add('open'));
    document.getElementById('closeSettingsBtn').focus();
  }

  function closeSettings() {
    const modal = document.getElementById('settingsModal');
    if (modal.hidden) return;
    modal.classList.remove('open');
    modal.inert = true;
    modal.hidden = true;
    document.getElementById('openSettingsBtn').focus();
  }

  // --- PWA Setup ---

  function setupPWA() {
    if (
      'serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIOS =
      (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) &&
      !window.MSStream;
    const banner = document.getElementById('installBanner');
    const hint = document.getElementById('installBannerHint');
    const actionBtn = document.getElementById('installActionBtn');

    if (isStandalone || state.installDismissed) {
      banner.classList.add('hidden');
      return;
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      hint.textContent = 'Install North Pole News for lock-screen & offline listening.';
      actionBtn.textContent = 'Install App';
      banner.classList.remove('hidden');
    });

    if (isIOS) {
      hint.textContent = 'Tap Share → "Add to Home Screen" to run offline.';
      actionBtn.textContent = 'How?';
      banner.classList.remove('hidden');
    }

    actionBtn.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const result = await deferredInstallPrompt.userChoice;
        if (result.outcome === 'accepted') {
          banner.classList.add('hidden');
          showToast('Installing North Pole News!');
        }
        deferredInstallPrompt = null;
      } else {
        openSettings();
      }
    });

    document.getElementById('dismissInstallBtn').addEventListener('click', () => {
      state.installDismissed = true;
      saveState();
      banner.classList.add('hidden');
    });
  }

  // --- Event Listeners ---

  function bindEvents() {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Track manual user scroll so auto-scroll never fights the reader; also toggle sticky mini-player
    window.addEventListener(
      'scroll',
      () => {
        if (Date.now() > ignoreScrollUntil) {
          lastUserScrollAt = Date.now();
        }
        updateMiniPlayerVisibility();
      },
      { passive: true }
    );

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkDateRollover(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSettings();
    });

    // Main Play / Pause
    const toggleMainPlay = () => {
      const ep = getEpisode(selectedDay);
      if (!isDayUnlocked(ep.day)) return;
      const st = engine.getState();
      if (st.day === ep.day && st.isPlaying) {
        engine.pause();
      } else if (st.day === ep.day && st.isPaused) {
        engine.resume();
      } else {
        engine.playEpisode(ep, 0, getDisplayTitle(ep));
      }
    };

    document.getElementById('playPauseBtn').addEventListener('click', toggleMainPlay);

    // Sticky Mini-Player Controls
    document.getElementById('miniPlayPauseBtn').addEventListener('click', () => {
      const st = engine.getState();
      if (st.isPlaying) engine.pause();
      else if (st.isPaused) engine.resume();
    });
    document.getElementById('miniJumpTopBtn').addEventListener('click', () => {
      switchTab('onair');
      ignoreScrollUntil = Date.now() + 700;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('prevSegBtn').addEventListener('click', () => {
      const ep = getEpisode(selectedDay);
      if (!isDayUnlocked(ep.day)) return;
      engine.loadEpisode(ep, getDisplayTitle(ep));
      engine.jumpSegment(-1, getDisplayTitle(ep));
    });

    document.getElementById('nextSegBtn').addEventListener('click', () => {
      const ep = getEpisode(selectedDay);
      if (!isDayUnlocked(ep.day)) return;
      engine.loadEpisode(ep, getDisplayTitle(ep));
      engine.jumpSegment(1, getDisplayTitle(ep));
    });

    // Scrubber
    const scrubber = document.getElementById('audioScrubber');
    scrubber.addEventListener('input', () => {
      isScrubbing = true;
      const { duration } = engine.getTimeInfo();
      document.getElementById('timeCurrent').textContent = formatTime((Number(scrubber.value) / 1000) * duration);
    });
    scrubber.addEventListener('change', () => {
      isScrubbing = false;
      engine.seekToFraction(Number(scrubber.value) / 1000);
    });

    // Soundboard & Joke Rimshot (strictly honors state.sfxEnabled!)
    document.querySelectorAll('.sfx-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!state.sfxEnabled) {
          showToast('Soundboard Effects are off — turn them on in Settings.');
          return;
        }
        engine.playSfx(btn.dataset.sfx);
      });
    });

    document.getElementById('jokeRimshotBtn').addEventListener('click', () => {
      if (!state.sfxEnabled) {
        showToast('Soundboard Effects are off in Settings.');
        return;
      }
      engine.playSfx('rimshot');
    });

    document.getElementById('jumpCaseFileBtn').addEventListener('click', () => {
      switchTab('casefile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Prev / Next Day
    document.getElementById('prevDayBtn').addEventListener('click', () => {
      if (selectedDay > 1 && isDayUnlocked(selectedDay - 1)) selectDay(selectedDay - 1);
    });

    document.getElementById('nextDayBtn').addEventListener('click', () => {
      if (selectedDay < 25 && isDayUnlocked(selectedDay + 1)) {
        selectDay(selectedDay + 1);
      }
    });

    // Settings Modal
    document.getElementById('openSettingsBtn').addEventListener('click', openSettings);
    document.getElementById('closeSettingsBtn').addEventListener('click', closeSettings);
    document.getElementById('settingsModal').addEventListener('click', (e) => {
      if (e.target.id === 'settingsModal') closeSettings();
    });

    document.querySelectorAll('#speedGrid .speed-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.dataset.speed);
        state.playbackRate = rate;
        saveState();
        engine.setPlaybackRate(rate);
        document.querySelectorAll('#speedGrid .speed-opt').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        showToast(`Playback speed set to ${rate}x`);
      });
    });

    document.getElementById('toggleSfx').addEventListener('change', (e) => {
      state.sfxEnabled = e.target.checked;
      saveState();
      engine.sfxEnabled = state.sfxEnabled;
      syncSoundboardUI();
    });

    // Parent Preview Mode with Grown-Up Math Gate (ephemeral — never spoils real Case File!)
    document.getElementById('toggleUnlockAll').addEventListener('change', (e) => {
      if (e.target.checked) {
        e.target.checked = false;
        openParentGate();
      } else {
        engine.stop();
        state.unlockAll = false;
        previewHeardDays.clear();
        saveState();
        const maxD = getMaxUnlockedDay();
        if (selectedDay > maxD) {
          selectedDay = Math.max(1, maxD);
        }
        scriptSpoilerExpanded = false;
        renderOnAir();
        renderEpisodes();
        renderCaseFile();
        showToast('Parent Preview OFF — real progress untouched!');
      }
    });

    const verifyParentGate = () => {
      const val = Number(document.getElementById('parentGateInput').value.trim());
      if (val === parentGateAnswer) {
        state.unlockAll = true;
        previewHeardDays.clear();
        saveState();
        document.getElementById('toggleUnlockAll').checked = true;
        document.getElementById('parentGateBox').classList.add('hidden');
        renderOnAir();
        renderEpisodes();
        renderCaseFile();
        showToast('Parent Preview ON — listening & guesses will not be saved.');
      } else {
        showToast('Not quite! Try that math problem again.');
      }
    };

    document.getElementById('parentGateSubmit').addEventListener('click', verifyParentGate);
    document.getElementById('parentGateInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') verifyParentGate();
    });
    document.getElementById('parentGateCancel').addEventListener('click', closeParentGate);

    document.getElementById('downloadAllBtn').addEventListener('click', downloadAllEpisodesOffline);

    // 2-Step Confirmed Reset
    document.getElementById('resetRequestBtn').addEventListener('click', () => {
      document.getElementById('resetConfirmBox').classList.remove('hidden');
    });
    document.getElementById('resetConfirmNo').addEventListener('click', () => {
      document.getElementById('resetConfirmBox').classList.add('hidden');
    });
    document.getElementById('resetConfirmYes').addEventListener('click', () => {
      engine.stop();
      state.listenedDays = [];
      state.suspectTheory = null;
      state.checkpoints = {};
      previewHeardDays.clear();
      const today = getRealDecemberDay();
      selectedDay = today > 0 ? today : 1;
      scriptSpoilerExpanded = false;
      saveState();
      closeSettings();
      renderOnAir();
      renderEpisodes();
      renderCaseFile();
      showToast('Listening progress and guesses reset!');
    });

    // Audio Engine Callbacks
    engine.callbacks.onStateChange = () => renderPlayerState(false);
    engine.callbacks.onSegmentChange = () => renderPlayerState(true);
    engine.callbacks.onTimeUpdate = (info) => renderTimeUI(info);
    engine.callbacks.onComplete = (ep, meta) => {
      if (meta && !meta.substantiallyPlayed) {
        showToast('Nice try! Listen to the whole broadcast to unlock the clue.');
        return;
      }
      markDayListened(ep.day);
      renderOnAir();
      renderEpisodes();
      renderCaseFile();
      if (state.unlockAll) {
        showToast(`Preview finished Dec ${ep.day} (not saved to real Case File).`);
      } else {
        showToast(
          ep.day === 18
            ? 'Big Reveal unlocked! Check how your suspect guesses changed!'
            : `Dec ${ep.day} complete! Clue #${String(ep.day).padStart(2, '0')} unlocked!`
        );
      }
    };
    engine.callbacks.onError = (msg) => showToast(msg);
  }

  function init() {
    lastRealDay = getRealDecemberDay();
    selectedDay = lastRealDay > 0 ? lastRealDay : 1;
    engine.sfxEnabled = state.sfxEnabled;
    engine.setPlaybackRate(state.playbackRate || 1.0);
    const verEl = document.getElementById('appVersion');
    if (verEl) verEl.textContent = `NPNN 12.25 FM · ${APP_VERSION}`;
    bindEvents();
    setupPWA();
    renderOnAir();
    renderEpisodes();
    renderCaseFile();
  }

  window.__NPNN_TEST__ = {
    APP_VERSION,
    AUDIO_CACHE,
    getRealDecemberDay,
    getCurrentYearKey,
    checkDateRollover,
    downloadAllEpisodesOffline,
    loadState,
    engine,
    getState: () => ({
      ...state,
      activeYear,
      selectedDay,
      lastRealDay,
      previewHeard: Array.from(previewHeardDays)
    })
  };

  init();
})();
