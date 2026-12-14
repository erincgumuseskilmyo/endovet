(() => {
  "use strict";

  // =========================================================
  // SES MOTORU (Duolingo Tarzı Web Audio Efektleri)
  // =========================================================
  const SoundFX = {
    enabled: localStorage.getItem("endovet_sound") !== "off",
    ctx: null,
    init() {
      if (!this.ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) this.ctx = new Ctx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    },
    tone(freq, dur, type = "sine", vol = 0.09, delay = 0) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
    },
    tap() { this.tone(520, 0.06, "sine", 0.06); },
    correct() {
      this.tone(587.33, 0.11, "triangle", 0.1, 0);
      this.tone(880, 0.18, "triangle", 0.1, 0.09);
    },
    wrong() {
      this.tone(220, 0.15, "sawtooth", 0.06, 0);
      this.tone(165, 0.2, "sawtooth", 0.06, 0.11);
    },
    fanfare() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.tone(f, 0.22, "triangle", 0.1, i * 0.09);
      });
    },
    aferin() {
      // 8-bit chiptune "Aferin!" kutlama melodisi
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
      notes.forEach((f, i) => {
        this.tone(f, 0.13, "square", 0.06, i * 0.075);
      });
    }
  };

  // =========================================================
  // SABİTLER & DURUM
  // =========================================================
  const DIM_META = {
    synthesis: { label: "Sentezlendiği Yer", badge: "🏭 Sentez Organı", question: "hangi organda sentezlenir?" },
    target: { label: "Etkilediği Organ", badge: "🎯 Hedef Organ", question: "hangi organı/dokuyu etkiler?" },
    function: { label: "Temel Görevi", badge: "⚙️ Görevi", question: "temel görevi nedir?" },
    disorderSummary: { label: "Azlığı / Fazlalığı", badge: "🩺 Azlık / Fazlalık", question: "azlığı veya fazlalığında ne görülür?" }
  };

  const state = {
    view: "learn",
    xp: Number(localStorage.getItem("endovet_xp") || 0),
    dailyXp: Number(localStorage.getItem("endovet_dailyXp") || 0),
    streak: Number(localStorage.getItem("endovet_streak") || 1),
    hearts: 5,
    completedLessons: new Set(JSON.parse(localStorage.getItem("endovet_lessons") || "[]")),
    mastered: new Set(JSON.parse(localStorage.getItem("endovet_mastered") || "[]")),

    // Aktif Duolingo Dersi
    activeLesson: null,
    exercises: [],
    exIndex: 0,
    lessonCorrect: 0,
    lessonAttempts: 0,
    lessonHearts: 5,
    phase: "answering",
    selectedOptionIdx: null,

    // Çift Eşleştirme (Ders içi)
    pairLeft: null,
    pairRight: null,
    pairRemaining: 0,

    // Hızlı Eşleştirme Arenası
    pScore: 0,
    pCombo: 1,
    pMatched: 0,
    pTotal: 0,
    pSelectedLeft: null,
    pSelectedRight: null,

    // 5 Peş Peşe Doğru ("Aferin!" Animasyonu) Sayacı
    consecutiveCorrect: 0,
    aferinTimer: null,

    // Atlas
    atlasCat: "all",
    atlasQuery: ""
  };

  const $ = (id) => document.getElementById(id);

  // =========================================================
  // YARDIMCILAR
  // =========================================================
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getHormone(id) {
    return HORMONES_DATA.find((h) => h.id === id);
  }

  function updateSpotlight(hormone) {
    if (!hormone) return;
    $("spotImg").src = hormone.hormoneImg;
    $("spotImg").alt = hormone.shortName;
    $("spotName").textContent = hormone.shortName;
    $("spotStruct").textContent = hormone.structure;
    $("spotSynthesis").textContent = `🏭 ${hormone.synthesis}`;
    $("spotTarget").textContent = `🎯 ${hormone.target}`;
  }

  function saveState() {
    localStorage.setItem("endovet_xp", String(state.xp));
    localStorage.setItem("endovet_dailyXp", String(state.dailyXp));
    localStorage.setItem("endovet_streak", String(state.streak));
    localStorage.setItem("endovet_lessons", JSON.stringify([...state.completedLessons]));
    localStorage.setItem("endovet_mastered", JSON.stringify([...state.mastered]));
    renderStats();
  }

  function addXp(amount, hormoneId) {
    state.xp += amount;
    state.dailyXp += amount;
    if (hormoneId) state.mastered.add(hormoneId);
    saveState();
  }

  function renderStats() {
    $("streakVal").textContent = String(state.streak);
    $("xpVal").textContent = String(state.xp);
    $("heartsVal").textContent = String(state.hearts);
    $("mStreakVal").textContent = String(state.streak);
    $("mXpVal").textContent = String(state.xp);
    $("mHeartsVal").textContent = String(state.hearts);

    const goal = 150;
    const pct = Math.min(100, Math.round((state.dailyXp / goal) * 100));
    $("dailyGoalText").textContent = `${state.dailyXp} / ${goal} XP`;
    $("dailyGoalBar").style.width = `${pct}%`;
    $("masteryVal").textContent = `${state.mastered.size} / ${HORMONES_DATA.length}`;

    $("soundIcon").textContent = SoundFX.enabled ? "🔊" : "🔇";
    $("soundLabel").textContent = SoundFX.enabled ? "Ses Açık" : "Ses Kapalı";
    updateStreakIndicators();
  }

  function updateStreakIndicators() {
    const mod = state.consecutiveCorrect % 5;
    const shown = state.consecutiveCorrect > 0 && mod === 0 ? 5 : mod;
    const text = `🔥 ${shown}/5`;
    if ($("lessonStreakPill")) $("lessonStreakPill").textContent = text;
    if ($("pStreakFiveVal")) $("pStreakFiveVal").textContent = text;
  }

  function recordCorrectAnswer() {
    state.consecutiveCorrect += 1;
    updateStreakIndicators();
    if (state.consecutiveCorrect > 0 && state.consecutiveCorrect % 5 === 0) {
      triggerAferinCelebration(state.consecutiveCorrect);
    }
  }

  function resetConsecutiveCorrect() {
    state.consecutiveCorrect = 0;
    updateStreakIndicators();
  }

  function triggerAferinCelebration(count) {
    SoundFX.aferin();
    const overlay = $("aferinOverlay");
    const sub = $("aferinSubText");
    const confettiWrap = $("aferinConfetti");

    sub.textContent = `🔥 ${count} PEŞ PEŞE DOĞRU!`;
    confettiWrap.innerHTML = "";

    const colors = ["#58cc02", "#ffc800", "#1cb0f6", "#ff4b4b", "#ce82ff", "#ff9600"];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement("div");
      piece.className = "px-confetti";
      piece.style.background = colors[i % colors.length];
      piece.style.left = "50%";
      piece.style.top = "50%";
      const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.25;
      const dist = 140 + Math.random() * 240;
      piece.style.setProperty("--tx", `${Math.round(Math.cos(angle) * dist)}px`);
      piece.style.setProperty("--ty", `${Math.round(Math.sin(angle) * dist)}px`);
      confettiWrap.appendChild(piece);
    }

    overlay.classList.remove("hidden");
    if (state.aferinTimer) clearTimeout(state.aferinTimer);
    state.aferinTimer = setTimeout(() => {
      overlay.classList.add("hidden");
    }, 2600);
  }

  // Aynı metne sahip seçeneklerin tekilleştirilmesi (örn. birden fazla hormonun "Ön hipofiz" olması)
  function pickUniqueDistractors(targetHormone, dim, count = 3) {
    const seen = new Set([targetHormone[dim]]);
    const result = [];
    for (const h of shuffle(HORMONES_DATA)) {
      if (!seen.has(h[dim])) {
        seen.add(h[dim]);
        result.push(h);
        if (result.length >= count) break;
      }
    }
    return result;
  }

  // Çift eşleştirmede mümkün olduğunca benzersiz sağ sütun metinleri seç
  function pickDistinctPairs(pool, dim, maxCount) {
    const shuffled = shuffle(pool);
    const chosen = [];
    const seenTexts = new Set();

    for (const h of shuffled) {
      if (!seenTexts.has(h[dim])) {
        seenTexts.add(h[dim]);
        chosen.push(h);
        if (chosen.length >= maxCount) break;
      }
    }
    // Yeterli benzersiz yoksa diğer hormon havuzundan tamamla
    if (chosen.length < maxCount) {
      for (const h of shuffle(HORMONES_DATA)) {
        if (!seenTexts.has(h[dim])) {
          seenTexts.add(h[dim]);
          chosen.push(h);
          if (chosen.length >= maxCount) break;
        }
      }
    }
    return chosen;
  }

  // =========================================================
  // GÖRÜNÜM 1: DUOLINGO ÖĞRENME YOLU
  // =========================================================
  function renderLearningPath() {
    const container = $("learningPath");
    container.innerHTML = "";

    const offsets = ["", "offset-left", "offset-right"];

    DUO_UNITS.forEach((unit) => {
      const unitEl = document.createElement("div");
      unitEl.className = "unit-block";

      const banner = document.createElement("div");
      banner.className = "unit-banner";
      banner.style.background = unit.color;
      banner.innerHTML = `
        <div>
          <h3>${unit.title}</h3>
          <p>${unit.subtitle}</p>
        </div>
        <img src="${unit.img}" alt="${unit.title}" class="unit-banner-img" />
      `;
      unitEl.appendChild(banner);

      const nodesWrap = document.createElement("div");
      nodesWrap.className = "unit-nodes";

      unit.lessons.forEach((lesson, idx) => {
        const isDone = state.completedLessons.has(lesson.id);
        const wrap = document.createElement("div");
        wrap.className = `lesson-node-wrap ${offsets[idx % offsets.length]}`;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `lesson-node ${isDone ? "completed" : ""}`;
        btn.style.background = unit.color;
        btn.style.boxShadow = `0 7px 0 ${unit.shadow}`;
        btn.innerHTML = `
          <span>${lesson.icon}</span>
          ${isDone ? `<span class="node-crown">👑</span>` : ""}
        `;
        btn.addEventListener("click", () => {
          SoundFX.tap();
          startLesson(lesson, unit);
        });
        btn.addEventListener("mouseenter", () => {
          const sample = getHormone(lesson.hormoneIds[0]);
          if (sample) updateSpotlight(sample);
        });

        const lbl = document.createElement("div");
        lbl.className = "lesson-node-label";
        lbl.textContent = lesson.title;

        wrap.appendChild(btn);
        wrap.appendChild(lbl);
        nodesWrap.appendChild(wrap);
      });

      unitEl.appendChild(nodesWrap);
      container.appendChild(unitEl);
    });
  }

  // =========================================================
  // DUOLINGO DERS MOTORU
  // =========================================================
  function buildLessonExercises(lesson) {
    const pool = lesson.hormoneIds.map(getHormone).filter(Boolean);
    const exercises = [];

    if (lesson.type === "clinical_drill") {
      const allCases = [];
      pool.forEach((h) => {
        (h.clinicalCases || []).forEach((c) => {
          allCases.push({ hormone: h, ...c });
        });
      });

      const chosenCases = shuffle(allCases).slice(0, 4);
      chosenCases.forEach((c) => {
        const distractors = [];
        const seenLabels = new Set([c.label]);
        const otherCases = shuffle(
          HORMONES_DATA.flatMap((h) => (h.clinicalCases || []).map((x) => ({ hormone: h, ...x })))
        );
        for (const oc of otherCases) {
          if (!seenLabels.has(oc.label)) {
            seenLabels.add(oc.label);
            distractors.push(oc);
            if (distractors.length >= 3) break;
          }
        }

        const options = shuffle([
          { text: c.label, isCorrect: true, img: c.hormone.hormoneImg },
          ...distractors.map((d) => ({ text: d.label, isCorrect: false, img: d.hormone.hormoneImg }))
        ]);

        exercises.push({
          kind: "mc",
          badge: "🩺 KLİNİK TANI",
          title: "Bu klinik tablo hangi hormon bozukluğunda görülür?",
          promptTitle: c.condition,
          promptSub: c.type === "az" ? "İpucu: Hormon yetersizliği / azlığı" : "İpucu: Hormon aşırılığı / fazlalığı",
          promptImg: c.hormone.hormoneImg,
          hormone: c.hormone,
          options,
          correctAnswerText: c.label
        });
      });

      const uniqueCases = [];
      const seen = new Set();
      shuffle(allCases).forEach((c) => {
        if (!seen.has(c.label) && uniqueCases.length < 4) {
          seen.add(c.label);
          uniqueCases.push(c);
        }
      });
      if (uniqueCases.length >= 2) {
        exercises.push({
          kind: "pairs",
          badge: "⚡ KLİNİK EŞLEŞTİRME",
          title: "Klinik tabloları hormon durumlarıyla eşleştir",
          hormone: uniqueCases[0].hormone,
          pairs: uniqueCases.map((c, idx) => ({
            id: `clin-${idx}`,
            hormone: c.hormone,
            leftTitle: c.label,
            leftImg: c.hormone.hormoneImg,
            rightText: c.condition,
            rightImg: c.hormone.targetImg
          }))
        });
      }
      return exercises;
    }

    // Standart karma ders (mixed_drill)
    const dims = [lesson.primaryDim || "synthesis", "target", "function", "disorderSummary"];
    const picked = shuffle(pool);

    for (let i = 0; i < Math.min(3, picked.length); i++) {
      const h = picked[i];
      const dim = dims[i % dims.length];
      const distractors = pickUniqueDistractors(h, dim, 3);
      const options = shuffle([
        { text: h[dim], isCorrect: true, img: dim === "synthesis" ? h.organImg : h.targetImg },
        ...distractors.map((d) => ({ text: d[dim], isCorrect: false, img: dim === "synthesis" ? d.organImg : d.targetImg }))
      ]);

      exercises.push({
        kind: "mc",
        badge: DIM_META[dim].badge,
        title: `${h.shortName} ${DIM_META[dim].question}`,
        promptTitle: h.name,
        promptSub: `Yapı: ${h.structure}`,
        promptImg: h.hormoneImg,
        hormone: h,
        options,
        correctAnswerText: h[dim]
      });
    }

    // Çift Eşleştirme 1
    const pDim1 = lesson.primaryDim || "synthesis";
    const pairSubset1 = pickDistinctPairs(pool, pDim1, 4);
    exercises.splice(1, 0, {
      kind: "pairs",
      badge: `⚡ EŞLEŞTİR • ${DIM_META[pDim1].label.toUpperCase()}`,
      title: `Hormonları "${DIM_META[pDim1].label}" ile eşleştir`,
      hormone: pairSubset1[0],
      pairs: pairSubset1.map((h) => ({
        id: h.id,
        hormone: h,
        leftTitle: h.shortName,
        leftImg: h.hormoneImg,
        rightText: h[pDim1],
        rightImg: pDim1 === "synthesis" ? h.organImg : h.targetImg
      }))
    });

    // Final Eşleştirme
    const altDim = pDim1 === "function" ? "disorderSummary" : "function";
    const pairSubset2 = pickDistinctPairs(pool, altDim, 4);
    exercises.push({
      kind: "pairs",
      badge: `🏆 FİNAL EŞLEŞTİRME • ${DIM_META[altDim].label.toUpperCase()}`,
      title: `Hormonları "${DIM_META[altDim].label}" ile eşleştir`,
      hormone: pairSubset2[0],
      pairs: pairSubset2.map((h) => ({
        id: h.id,
        hormone: h,
        leftTitle: h.shortName,
        leftImg: h.hormoneImg,
        rightText: h[altDim],
        rightImg: h.targetImg
      }))
    });

    return exercises;
  }

  function startLesson(lesson, unit) {
    state.activeLesson = { lesson, unit };
    state.exercises = buildLessonExercises(lesson);
    state.exIndex = 0;
    state.lessonCorrect = 0;
    state.lessonAttempts = 0;
    state.lessonHearts = 5;

    $("lessonOverlay").classList.remove("hidden");
    renderExercise();
  }

  function updateLessonTopbar() {
    const pct = Math.round((state.exIndex / state.exercises.length) * 100);
    $("lessonProgressFill").style.width = `${pct}%`;
    $("lessonHeartsDisplay").textContent = `❤️ ${state.lessonHearts}`;
  }

  function setFooterState(mode, title, detail, btnText, btnClass, disabled = false) {
    const footer = $("lessonFooter");
    footer.className = "lesson-footer";
    if (mode === "correct") footer.classList.add("is-correct");
    if (mode === "wrong") footer.classList.add("is-wrong");

    const fMascot = $("footerMascot");
    if (fMascot) {
      fMascot.src = mode === "correct" ? ORGAN_IMAGES.mascotAferin : ORGAN_IMAGES.mascot;
    }

    $("footerTitle").textContent = title;
    $("footerDetail").textContent = detail;

    const btn = $("lessonActionBtn");
    btn.textContent = btnText;
    btn.className = `duo-btn ${btnClass}`;
    btn.disabled = disabled;
  }

  function renderExercise() {
    updateLessonTopbar();
    const ex = state.exercises[state.exIndex];
    const area = $("lessonQuestionArea");
    state.phase = "answering";
    state.selectedOptionIdx = null;
    state.pairLeft = null;
    state.pairRight = null;

    if (ex.kind === "mc") {
      area.innerHTML = `
        <span class="q-badge">${ex.badge}</span>
        <h2 class="q-title">${ex.title}</h2>
        <div class="q-prompt-card">
          <img src="${ex.promptImg}" alt="${ex.hormone ? ex.hormone.shortName : "Hormon"}" class="q-prompt-img" />
          <div class="q-prompt-text">
            <strong>${ex.promptTitle}</strong>
            <span>${ex.promptSub}</span>
          </div>
        </div>
        <div class="mc-options" id="mcOptions"></div>
      `;

      const optsWrap = $("mcOptions");
      ex.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mc-opt";
        btn.innerHTML = `
          <img src="${opt.img}" alt="" class="tap-thumb" />
          <span>${opt.text}</span>
        `;
        btn.addEventListener("click", () => {
          if (state.phase !== "answering") return;
          SoundFX.tap();
          state.selectedOptionIdx = idx;
          optsWrap.querySelectorAll(".mc-opt").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          $("lessonActionBtn").disabled = false;
        });
        optsWrap.appendChild(btn);
      });

      setFooterState("neutral", "Seçimini yap!", "Doğru cevabı işaretleyip kontrol et.", "KONTROL ET", "duo-btn-green", true);
    } else if (ex.kind === "pairs") {
      state.pairRemaining = ex.pairs.length;
      area.innerHTML = `
        <span class="q-badge">${ex.badge}</span>
        <h2 class="q-title">${ex.title}</h2>
        <div class="match-grid">
          <div class="match-col" id="lessonPairLeft"></div>
          <div class="match-col" id="lessonPairRight"></div>
        </div>
      `;

      const leftCol = $("lessonPairLeft");
      const rightCol = $("lessonPairRight");

      ex.pairs.forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tap-card";
        btn.innerHTML = `
          <img src="${p.leftImg}" alt="${p.leftTitle}" class="tap-thumb" />
          <span class="tap-title">${p.leftTitle}</span>
        `;
        btn.addEventListener("click", () => handleLessonPair("left", btn, p));
        leftCol.appendChild(btn);
      });

      shuffle(ex.pairs).forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tap-card";
        btn.innerHTML = `
          <img src="${p.rightImg}" alt="" class="tap-thumb" />
          <span class="tap-text">${p.rightText}</span>
        `;
        btn.addEventListener("click", () => handleLessonPair("right", btn, p));
        rightCol.appendChild(btn);
      });

      setFooterState("neutral", "Çiftleri Eşleştir!", "Soldan ve sağdan eşleşen kartlara dokun.", "DEVAM ET", "duo-btn-green", true);
    }
  }

  function handleLessonPair(side, btnEl, pairObj) {
    if (btnEl.classList.contains("matched") || state.phase === "checked") return;
    SoundFX.tap();

    if (side === "left") {
      if (state.pairLeft) state.pairLeft.el.classList.remove("selected");
      state.pairLeft = { el: btnEl, pair: pairObj };
      btnEl.classList.add("selected");
    } else {
      if (state.pairRight) state.pairRight.el.classList.remove("selected");
      state.pairRight = { el: btnEl, pair: pairObj };
      btnEl.classList.add("selected");
    }

    if (state.pairLeft && state.pairRight) {
      const L = state.pairLeft;
      const R = state.pairRight;
      state.lessonAttempts += 1;

      if (L.pair.id === R.pair.id || L.pair.rightText === R.pair.rightText) {
        SoundFX.correct();
        state.lessonCorrect += 1;
        state.pairRemaining -= 1;
        L.el.classList.remove("selected");
        R.el.classList.remove("selected");
        L.el.classList.add("matched");
        R.el.classList.add("matched");
        if (L.pair.hormone) state.mastered.add(L.pair.hormone.id);
        recordCorrectAnswer();

        state.pairLeft = null;
        state.pairRight = null;

        if (state.pairRemaining === 0) {
          state.phase = "checked";
          setFooterState("correct", "Harika Eşleştirme! 🌟", "Tüm çiftleri başarıyla buldun.", "DEVAM ET", "duo-btn-green", false);
        }
      } else {
        SoundFX.wrong();
        resetConsecutiveCorrect();
        state.lessonHearts = Math.max(0, state.lessonHearts - 1);
        updateLessonTopbar();
        L.el.classList.add("wrong");
        R.el.classList.add("wrong");

        const lEl = L.el;
        const rEl = R.el;
        state.pairLeft = null;
        state.pairRight = null;

        setTimeout(() => {
          lEl.classList.remove("wrong", "selected");
          rEl.classList.remove("wrong", "selected");
        }, 420);

        if (state.lessonHearts === 0) {
          state.phase = "out_of_hearts";
          setFooterState("wrong", "Canların tükendi! ❤️", "Endişelenme, bu dersi hemen tekrar deneyebilirsin.", "TEKRAR DENE", "duo-btn-red", false);
        }
      }
    }
  }

  function handleLessonActionClick() {
    if (state.phase === "out_of_hearts") {
      startLesson(state.activeLesson.lesson, state.activeLesson.unit);
      return;
    }

    const ex = state.exercises[state.exIndex];

    if (state.phase === "answering" && ex.kind === "mc") {
      if (state.selectedOptionIdx === null) return;
      state.phase = "checked";
      state.lessonAttempts += 1;

      const opt = ex.options[state.selectedOptionIdx];
      const btns = document.querySelectorAll("#mcOptions .mc-opt");

      if (opt.isCorrect) {
        SoundFX.correct();
        state.lessonCorrect += 1;
        btns[state.selectedOptionIdx].classList.add("correct");
        if (ex.hormone) state.mastered.add(ex.hormone.id);
        recordCorrectAnswer();
        setFooterState("correct", "Mükemmel! 🎉", `${ex.hormone.shortName} bilgisini doğru bildin.`, "DEVAM ET", "duo-btn-green", false);
      } else {
        SoundFX.wrong();
        resetConsecutiveCorrect();
        state.lessonHearts = Math.max(0, state.lessonHearts - 1);
        updateLessonTopbar();
        btns[state.selectedOptionIdx].classList.add("wrong");
        ex.options.forEach((o, i) => {
          if (o.isCorrect) btns[i].classList.add("correct");
        });

        if (state.lessonHearts === 0) {
          state.phase = "out_of_hearts";
          setFooterState("wrong", "Canların tükendi! ❤️", `Doğru cevap: ${ex.correctAnswerText}`, "TEKRAR DENE", "duo-btn-red", false);
        } else {
          setFooterState("wrong", "Doğru Cevap:", ex.correctAnswerText, "ANLADIM", "duo-btn-red", false);
        }
      }
      return;
    }

    if (state.phase === "checked") {
      state.exIndex += 1;
      if (state.exIndex >= state.exercises.length) {
        finishLesson();
      } else {
        renderExercise();
      }
    }
  }

  function finishLesson() {
    $("lessonProgressFill").style.width = "100%";
    const earnedXp = 40 + state.lessonCorrect * 5;
    const acc = state.lessonAttempts === 0 ? 100 : Math.round((state.lessonCorrect / state.lessonAttempts) * 100);

    state.completedLessons.add(state.activeLesson.lesson.id);
    addXp(earnedXp);
    SoundFX.fanfare();

    $("celebrateTitle").textContent = `${state.activeLesson.lesson.title} Tamamlandı! 🎉`;
    $("celebrateSub").textContent = "Harika gidiyorsun, endokrin ustalığın artıyor!";
    $("celebrateXp").textContent = `+${earnedXp} XP`;
    $("celebrateAcc").textContent = `%${acc}`;

    $("lessonOverlay").classList.add("hidden");
    $("celebrateModal").classList.remove("hidden");
    renderLearningPath();
  }

  // =========================================================
  // GÖRÜNÜM 2: HIZLI EŞLEŞTİRME ARENASI
  // =========================================================
  function startPracticeArena() {
    const dim = $("practiceDimSelect").value;
    const cat = $("practiceCatSelect").value;
    const pool = cat === "all" ? HORMONES_DATA : HORMONES_DATA.filter((h) => h.category === cat);
    const dimKeys = ["synthesis", "target", "function", "disorderSummary"];

    const picked = dim === "mixed"
      ? shuffle(pool).slice(0, Math.min(6, pool.length))
      : pickDistinctPairs(pool, dim, Math.min(6, pool.length));

    const pairs = picked.map((h) => {
      const d = dim === "mixed" ? dimKeys[Math.floor(Math.random() * dimKeys.length)] : dim;
      return { hormone: h, dim: d, text: h[d] };
    });

    state.pScore = 0;
    state.pCombo = 1;
    state.pMatched = 0;
    state.pTotal = pairs.length;
    state.pSelectedLeft = null;
    state.pSelectedRight = null;
    updatePracticeHud();
    setPracticeFeedback("Soldan bir hormon, sağdan ona ait özelliği seçerek eşleştir!");

    const leftCol = $("practiceLeftCol");
    const rightCol = $("practiceRightCol");
    leftCol.innerHTML = "";
    rightCol.innerHTML = "";

    pairs.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tap-card";
      btn.innerHTML = `
        <img src="${p.hormone.hormoneImg}" alt="${p.hormone.shortName}" class="tap-thumb" />
        <div>
          <span class="tap-title">${p.hormone.shortName}</span>
          <span class="tap-pill">${p.hormone.structure}</span>
        </div>
      `;
      btn.addEventListener("click", () => handlePracticeTap("left", btn, p));
      leftCol.appendChild(btn);
    });

    shuffle(pairs).forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tap-card";
      const rightImg = p.dim === "synthesis" ? p.hormone.organImg : p.hormone.targetImg;
      btn.innerHTML = `
        <img src="${rightImg}" alt="" class="tap-thumb" />
        <div>
          <span class="tap-text">${p.text}</span>
          ${dim === "mixed" ? `<span class="tap-pill">${DIM_META[p.dim].badge}</span>` : ""}
        </div>
      `;
      btn.addEventListener("click", () => handlePracticeTap("right", btn, p));
      rightCol.appendChild(btn);
    });
  }

  function updatePracticeHud() {
    $("pScoreVal").textContent = String(state.pScore);
    $("pComboVal").textContent = `x${state.pCombo}`;
    $("pProgressVal").textContent = `${state.pMatched} / ${state.pTotal}`;
  }

  function setPracticeFeedback(msg, cls = "") {
    const fb = $("practiceFeedback");
    fb.className = `practice-feedback ${cls}`;
    fb.textContent = msg;
  }

  function handlePracticeTap(side, btnEl, pairObj) {
    if (btnEl.classList.contains("matched")) return;
    SoundFX.tap();

    if (pairObj.hormone) updateSpotlight(pairObj.hormone);

    if (side === "left") {
      if (state.pSelectedLeft) state.pSelectedLeft.el.classList.remove("selected");
      state.pSelectedLeft = { el: btnEl, pair: pairObj };
      btnEl.classList.add("selected");
    } else {
      if (state.pSelectedRight) state.pSelectedRight.el.classList.remove("selected");
      state.pSelectedRight = { el: btnEl, pair: pairObj };
      btnEl.classList.add("selected");
    }

    if (state.pSelectedLeft && state.pSelectedRight) {
      const L = state.pSelectedLeft;
      const R = state.pSelectedRight;

      const isMatch =
        L.pair.hormone.id === R.pair.hormone.id ||
        (L.pair.dim === R.pair.dim && L.pair.text === R.pair.text);

      if (isMatch) {
        SoundFX.correct();
        state.pMatched += 1;
        state.pScore += 20 * state.pCombo;
        state.pCombo = Math.min(state.pCombo + 1, 5);

        L.el.classList.remove("selected");
        R.el.classList.remove("selected");
        L.el.classList.add("matched");
        R.el.classList.add("matched");

        addXp(10, L.pair.hormone.id);
        recordCorrectAnswer();
        setPracticeFeedback(`Harika! ${L.pair.hormone.shortName} eşleşti (+10 XP)`, "ok");

        state.pSelectedLeft = null;
        state.pSelectedRight = null;
        updatePracticeHud();

        if (state.pMatched === state.pTotal) {
          SoundFX.fanfare();
          setPracticeFeedback("🎉 Tüm çiftleri tamamladın! Yeni tur başlatabilirsin.", "ok");
        }
      } else {
        SoundFX.wrong();
        resetConsecutiveCorrect();
        state.pCombo = 1;
        L.el.classList.add("wrong");
        R.el.classList.add("wrong");
        setPracticeFeedback("Eşleşme hatalı! Tekrar dene.", "err");

        const lEl = L.el;
        const rEl = R.el;
        state.pSelectedLeft = null;
        state.pSelectedRight = null;
        updatePracticeHud();

        setTimeout(() => {
          lEl.classList.remove("wrong", "selected");
          rEl.classList.remove("wrong", "selected");
        }, 420);
      }
    }
  }

  // =========================================================
  // GÖRÜNÜM 3: HORMON & ORGAN ATLASI
  // =========================================================
  function renderAtlasChips() {
    const wrap = $("atlasChips");
    wrap.innerHTML = "";
    HORMONE_CATEGORIES.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip-btn ${state.atlasCat === c.id ? "active" : ""}`;
      btn.textContent = `${c.icon} ${c.label}`;
      btn.addEventListener("click", () => {
        state.atlasCat = c.id;
        renderAtlasChips();
        renderAtlasGrid();
      });
      wrap.appendChild(btn);
    });
  }

  function renderAtlasGrid() {
    const q = state.atlasQuery.trim().toLocaleLowerCase("tr-TR");
    const items = HORMONES_DATA.filter((h) => {
      if (state.atlasCat !== "all" && h.category !== state.atlasCat) return false;
      if (!q) return true;
      const hay = `${h.name} ${h.structure} ${h.synthesis} ${h.target} ${h.function} ${h.disorder}`.toLocaleLowerCase("tr-TR");
      return hay.includes(q);
    });

    const grid = $("atlasGrid");
    if (items.length === 0) {
      grid.innerHTML = `<p style="color:var(--text-muted);font-weight:700;">Aramanızla eşleşen hormon bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = "";
    items.forEach((h) => {
      const card = document.createElement("article");
      card.className = "atlas-card";
      card.innerHTML = `
        <div class="atlas-card-head">
          <img src="${h.hormoneImg}" alt="${h.shortName}" class="atlas-img" />
          <div>
            <h3>${h.name}</h3>
            <div class="atlas-sub">${h.structure} ${state.mastered.has(h.id) ? "• 👑 Ustalaşıldı" : ""}</div>
          </div>
        </div>
        <div class="a-row a-syn"><strong>🏭 Sentezlendiği Yer</strong>${h.synthesis}</div>
        <div class="a-row a-tar"><strong>🎯 Etkilediği Organ</strong>${h.target}</div>
        <div class="a-row a-fun"><strong>⚙️ Görevleri</strong>${h.function}</div>
        <div class="a-row a-dis"><strong>🩺 Azlığı / Fazlalığı</strong>${h.disorder}</div>
      `;
      card.addEventListener("mouseenter", () => updateSpotlight(h));
      grid.appendChild(card);
    });
  }

  // =========================================================
  // GEZİNTİ & BAŞLATMA
  // =========================================================
  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll(".duo-nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    document.querySelectorAll(".page-view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });

    if (viewName === "learn") renderLearningPath();
    else if (viewName === "practice") startPracticeArena();
    else if (viewName === "atlas") {
      renderAtlasChips();
      renderAtlasGrid();
    }
  }

  function init() {
    $("practiceCatSelect").innerHTML = HORMONE_CATEGORIES.map(
      (c) => `<option value="${c.id}">${c.icon} ${c.label}</option>`
    ).join("");

    renderStats();
    renderLearningPath();
    updateSpotlight(HORMONES_DATA[1]); // Büyüme Hormonu varsayılan önizleme

    document.querySelectorAll(".duo-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        SoundFX.tap();
        switchView(btn.dataset.view);
      });
    });

    $("soundToggleBtn").addEventListener("click", () => {
      SoundFX.enabled = !SoundFX.enabled;
      localStorage.setItem("endovet_sound", SoundFX.enabled ? "on" : "off");
      renderStats();
      if (SoundFX.enabled) SoundFX.tap();
    });

    $("closeLessonBtn").addEventListener("click", () => {
      $("lessonOverlay").classList.add("hidden");
    });
    $("lessonActionBtn").addEventListener("click", handleLessonActionClick);
    $("celebrateContinueBtn").addEventListener("click", () => {
      $("celebrateModal").classList.add("hidden");
    });

    $("aferinOverlay").addEventListener("click", () => {
      $("aferinOverlay").classList.add("hidden");
      if (state.aferinTimer) clearTimeout(state.aferinTimer);
    });

    $("practiceDimSelect").addEventListener("change", startPracticeArena);
    $("practiceCatSelect").addEventListener("change", startPracticeArena);
    $("practiceRestartBtn").addEventListener("click", startPracticeArena);

    $("atlasSearchInput").addEventListener("input", (e) => {
      state.atlasQuery = e.target.value;
      renderAtlasGrid();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
