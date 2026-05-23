/* ── DevEnglish App ──────────────────────────── */

class App {
  constructor() {
    this.state = {
      screen: 'home',
      levelId: null,
      lessonId: null,
      exerciseIndex: 0,
      exercises: [],
      correct: 0,
      answered: false
    };
    this.$app = document.getElementById('app');
    this.render();
    this.registerSW();
  }

  // ── Routing ──────────────────────────────────

  go(screen, extra = {}) {
    Speech.synth.cancel();
    this.state = { ...this.state, screen, answered: false, ...extra };
    this.render();
  }

  render() {
    const map = {
      home: () => this.renderHome(),
      level: () => this.renderLevel(),
      exercise: () => this.renderExercise(),
      results: () => this.renderResults()
    };
    this.$app.innerHTML = (map[this.state.screen] || map.home)();
    this.bind();
  }

  // ── Home Screen ──────────────────────────────

  renderHome() {
    const d = Storage.getData();
    const { xp, streak } = d;

    // find first uncompleted lesson
    let continueLevel = null, continueLesson = null;
    outer:
    for (const lv of CURRICULUM.levels) {
      if (!Storage.isLevelUnlocked(lv.id)) break;
      for (const ls of lv.lessons) {
        if (!Storage.isLessonDone(ls.id)) {
          continueLevel = lv;
          continueLesson = ls;
          break outer;
        }
      }
    }

    const levelCards = CURRICULUM.levels.map(lv => {
      const unlocked = Storage.isLevelUnlocked(lv.id);
      const progress = Storage.getLevelProgress(lv.id);
      const pct = Math.round(progress * 100);
      const done = pct === 100;
      const cls = !unlocked ? 'locked' : done ? '' : 'active';
      return `
        <div class="level-card ${cls}" data-level="${lv.id}">
          <div class="level-card-top">
            <div class="level-badge">
              <span class="level-icon">${lv.icon}</span>
              <div class="level-info">
                <div class="level-code">${lv.code}</div>
                <div class="level-name">${lv.name}</div>
              </div>
            </div>
            ${!unlocked ? '<span class="level-lock">🔒</span>' : done ? '<span class="level-check">✅</span>' : ''}
          </div>
          <div class="level-progress">
            <div class="progress-bar">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="progress-label">${pct}% concluído · ${lv.lessons.length} lições</div>
          </div>
        </div>`;
    }).join('');

    const continueTxt = continueLesson
      ? `Continuar — ${continueLesson.title}`
      : '🎉 Curso concluído! Revisar do início';

    return `
      <div class="screen">
        <div class="header">
          <div class="header-logo">⚡ DevEnglish</div>
          <div class="header-stats">
            <div class="stat-badge streak">🔥 ${streak}</div>
            <div class="stat-badge xp">⭐ ${xp} XP</div>
          </div>
        </div>
        <div class="body">
          <div class="home-greeting">
            <h2>Bom estudo! 👋</h2>
            <p>Inglês para devs — do básico ao fluente.</p>
          </div>
          <button class="continue-btn" id="btn-continue">
            <span>${continueTxt}</span>
            <span class="arrow">→</span>
          </button>
          <div class="section-title">Todos os Níveis</div>
          <div class="levels">${levelCards}</div>
        </div>
      </div>`;
  }

  // ── Level Screen ─────────────────────────────

  renderLevel() {
    const lv = CURRICULUM.levels.find(l => l.id === this.state.levelId);
    const lessons = lv.lessons.map((ls, i) => {
      const done = Storage.isLessonDone(ls.id);
      const unlocked = Storage.isLessonUnlocked(lv.id, i);
      const cls = done ? 'done' : !unlocked ? 'locked' : '';
      const num = done ? '✓' : i + 1;
      return `
        <div class="lesson-card ${cls}" data-lesson="${ls.id}">
          <div class="lesson-num">${num}</div>
          <div class="lesson-meta">
            <div class="lesson-title">${ls.title}</div>
            <div class="lesson-sub">${ls.sub}</div>
          </div>
          <span class="lesson-arrow">${!unlocked ? '🔒' : '›'}</span>
        </div>`;
    }).join('');

    return `
      <div class="screen">
        <div class="header">
          <div class="header-logo">⚡ DevEnglish</div>
          <div class="header-stats">
            <div class="stat-badge streak">🔥 ${Storage.getData().streak}</div>
            <div class="stat-badge xp">⭐ ${Storage.getData().xp} XP</div>
          </div>
        </div>
        <div class="body">
          <div class="lesson-header">
            <button class="back-btn" id="btn-back">←</button>
            <div class="lesson-header-info">
              <h2>${lv.icon} ${lv.code} — ${lv.name}</h2>
              <p>${lv.lessons.length} lições · inglês para devs</p>
            </div>
          </div>
          <div class="section-title">Lições</div>
          <div class="lessons">${lessons}</div>
        </div>
      </div>`;
  }

  // ── Exercise Screen ──────────────────────────

  renderExercise() {
    const { exercises, exerciseIndex } = this.state;
    const ex = exercises[exerciseIndex];
    const total = exercises.length;
    const pct = Math.round((exerciseIndex / total) * 100);

    const typeLabel = {
      grammar: '📖 Dica de Gramática',
      flashcard: '🃏 Vocabulário',
      listen: '🎧 Listening',
      speak: '🎤 Pronúncia',
      quiz: '❓ Quiz'
    }[ex.type] || ex.type;

    return `
      <div class="screen">
        <div class="ex-header">
          <button class="ex-close" id="btn-ex-close">✕</button>
          <div class="ex-progress">
            <div class="ex-progress-bar">
              <div class="ex-progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="ex-count">${exerciseIndex + 1} de ${total}</div>
          </div>
        </div>
        <div class="ex-body anim-slide" id="ex-body">
          <div class="ex-type-tag">${typeLabel}</div>
          ${this.renderExerciseBody(ex)}
        </div>
        <div class="feedback-bar" id="feedback-bar">
          ${this.renderFeedbackBar(ex)}
        </div>
      </div>`;
  }

  renderExerciseBody(ex) {
    switch (ex.type) {
      case 'grammar':  return this.renderGrammar(ex);
      case 'flashcard': return this.renderFlashcard(ex);
      case 'listen':   return this.renderListen(ex);
      case 'speak':    return this.renderSpeak(ex);
      case 'quiz':     return this.renderQuiz(ex);
      default:         return '';
    }
  }

  renderGrammar(ex) {
    const examples = ex.examples.map(e => `
      <div class="grammar-example">
        <p class="en">${e.en}</p>
        <p class="pt">${e.pt}</p>
      </div>`).join('');
    const body = ex.body.replace(/\n/g, '<br>');
    return `
      <div class="grammar-card">
        <div class="grammar-title">${ex.title}</div>
        <div class="grammar-body">${body}</div>
        ${examples}
      </div>`;
  }

  renderFlashcard(ex) {
    const highlighted = ex.example.replace(/\{([^}]+)\}/, '<span>$1</span>');
    return `
      <div class="flashcard">
        <div class="flashcard-word">${ex.word}</div>
        <div class="flashcard-phonetic">${ex.phonetic}</div>
        <div class="flashcard-translation">${ex.translation}</div>
        <div class="flashcard-example">${highlighted}</div>
        ${ex.tip ? `<div style="margin-top:14px;font-size:13px;color:var(--muted);line-height:1.5;">${ex.tip}</div>` : ''}
      </div>
      <div class="btn-row">
        <button class="btn btn-listen" id="btn-hear">🔊 Ouvir</button>
        <button class="btn btn-listen" id="btn-hear-slow">🐢 Devagar</button>
      </div>`;
  }

  renderListen(ex) {
    return `
      <div class="listen-card">
        <div class="listen-icon">🎧</div>
        <p style="color:var(--muted);font-size:15px;">Ouça e escreva o que ouvir</p>
        <div class="listen-hint">${ex.hint}</div>
      </div>
      <div class="btn-row">
        <button class="btn btn-listen" id="btn-play">▶ Ouvir</button>
        <button class="btn btn-listen" id="btn-play-slow">🐢 Devagar</button>
      </div>
      <input class="listen-input" id="listen-input" type="text"
        placeholder="Digite o que ouviu em inglês..." autocomplete="off"
        autocorrect="off" autocapitalize="off" spellcheck="false">`;
  }

  renderSpeak(ex) {
    const sttOk = Speech.isSttSupported();
    return `
      <div class="speak-card">
        <div class="speak-sentence">${ex.sentence}</div>
        <div class="speak-translation">${ex.translation}</div>
        ${ex.tip ? `<div style="font-size:13px;color:var(--muted);margin-top:8px;line-height:1.5;">${ex.tip}</div>` : ''}
        <div class="speak-result" id="speak-result"></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-listen" id="btn-hear-speak">🔊 Ouvir</button>
        ${sttOk
          ? `<button class="btn btn-speak" id="btn-record">🎤 Falar</button>`
          : `<button class="btn btn-secondary" disabled style="flex:1;">🎤 Microfone indisponível<br><small>Requer HTTPS</small></button>`}
      </div>`;
  }

  renderQuiz(ex) {
    const opts = ex.options.map((o, i) => `
      <button class="quiz-opt" data-idx="${i}">${o}</button>`).join('');
    return `
      <div class="quiz-question">${ex.question}</div>
      ${ex.context ? `<div class="quiz-context">💡 ${ex.context}</div>` : ''}
      <div class="quiz-options" id="quiz-opts">${opts}</div>`;
  }

  renderFeedbackBar(ex) {
    const isGrammar = ex.type === 'grammar';
    const isFlashcard = ex.type === 'flashcard';
    const isSpeak = ex.type === 'speak';
    const isListen = ex.type === 'listen';
    const isQuiz = ex.type === 'quiz';

    if (isGrammar || isFlashcard) {
      return `<button class="btn btn-primary btn-lg" id="btn-next">Entendi →</button>`;
    }
    if (isListen) {
      return `<button class="btn btn-primary btn-lg" id="btn-check-listen" ${this.state.answered ? '' : ''}>Verificar</button>`;
    }
    if (isSpeak) {
      return `<button class="btn btn-primary btn-lg" id="btn-next-speak">${this.state.answered ? 'Continuar →' : 'Pular →'}</button>`;
    }
    if (isQuiz) {
      return this.state.answered
        ? `<button class="btn btn-primary btn-lg" id="btn-next">Continuar →</button>`
        : `<div style="color:var(--muted);text-align:center;font-size:14px;padding:8px;">Selecione uma opção</div>`;
    }
    return '';
  }

  // ── Results Screen ────────────────────────────

  renderResults() {
    const { correct, exercises, lessonId } = this.state;
    const total = exercises.filter(e => ['quiz','listen'].includes(e.type)).length || exercises.length;
    const acc = total ? Math.round((correct / total) * 100) : 100;
    const xpEarned = 10 + correct * 5;
    const data = Storage.markLessonComplete(lessonId, xpEarned);

    const trophy = acc >= 80 ? '🏆' : acc >= 50 ? '🎉' : '💪';
    const msg = acc >= 80 ? 'Excelente trabalho!' : acc >= 50 ? 'Bom progresso!' : 'Continue praticando!';

    return `
      <div class="screen">
        <div class="results">
          <div class="results-trophy">${trophy}</div>
          <div class="results-title">${msg}</div>
          <div class="results-sub">Lição concluída!</div>
          <div class="results-xp">
            <div class="results-stat">
              <span class="results-stat-label">XP ganho</span>
              <span class="results-stat-val xp">+${xpEarned} ⭐</span>
            </div>
            <div class="results-stat">
              <span class="results-stat-label">XP total</span>
              <span class="results-stat-val xp">${data.xp} ⭐</span>
            </div>
            <div class="results-stat">
              <span class="results-stat-label">Sequência</span>
              <span class="results-stat-val streak">${data.streak} dias 🔥</span>
            </div>
            <div class="results-stat">
              <span class="results-stat-label">Acertos</span>
              <span class="results-stat-val acc">${acc}%</span>
            </div>
          </div>
          <button class="btn btn-primary btn-lg" id="btn-home">Voltar ao Início</button>
        </div>
      </div>`;
  }

  // ── Event Binding ────────────────────────────

  bind() {
    const on = (id, ev, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(ev, fn);
    };
    const onAll = (sel, ev, fn) => {
      document.querySelectorAll(sel).forEach(el => el.addEventListener(ev, fn));
    };

    const { screen } = this.state;

    if (screen === 'home') {
      on('btn-continue', 'click', () => this.handleContinue());
      onAll('.level-card:not(.locked)', 'click', e => {
        const id = +e.currentTarget.dataset.level;
        this.go('level', { levelId: id });
      });
    }

    if (screen === 'level') {
      on('btn-back', 'click', () => this.go('home'));
      onAll('.lesson-card:not(.locked)', 'click', e => {
        const id = +e.currentTarget.dataset.lesson;
        this.startLesson(id);
      });
    }

    if (screen === 'exercise') {
      on('btn-ex-close', 'click', () => this.go('home'));
      this.bindExercise();
    }

    if (screen === 'results') {
      on('btn-home', 'click', () => this.go('home'));
    }
  }

  bindExercise() {
    const on = (id, ev, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(ev, fn);
    };
    const ex = this.state.exercises[this.state.exerciseIndex];

    // Universal next
    on('btn-next', 'click', () => this.advance());
    on('btn-home', 'click', () => this.go('home'));

    // Flashcard
    on('btn-hear', 'click', () => Speech.speak(ex.word));
    on('btn-hear-slow', 'click', () => Speech.speakSlow(ex.word + '. ' + ex.example.replace(/\{([^}]+)\}/, '$1')));

    // Listen
    on('btn-play', 'click', () => Speech.speak(ex.sentence));
    on('btn-play-slow', 'click', () => Speech.speakSlow(ex.sentence));
    on('btn-check-listen', 'click', () => this.checkListen());
    const inp = document.getElementById('listen-input');
    if (inp) {
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') this.checkListen(); });
    }

    // Speak
    on('btn-hear-speak', 'click', () => Speech.speak(ex.sentence));
    on('btn-record', 'click', () => this.handleRecord());
    on('btn-next-speak', 'click', () => this.advance());

    // Quiz
    document.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', e => this.checkQuiz(+e.currentTarget.dataset.idx));
    });
  }

  // ── Lesson Flow ──────────────────────────────

  startLesson(lessonId) {
    let lesson = null;
    for (const lv of CURRICULUM.levels) {
      lesson = lv.lessons.find(l => l.id === lessonId);
      if (lesson) break;
    }
    if (!lesson) return;
    this.go('exercise', {
      lessonId,
      exercises: lesson.exercises,
      exerciseIndex: 0,
      correct: 0,
      answered: false
    });
  }

  advance() {
    const { exerciseIndex, exercises } = this.state;
    if (exerciseIndex + 1 >= exercises.length) {
      this.go('results');
    } else {
      this.state.exerciseIndex = exerciseIndex + 1;
      this.state.answered = false;
      this.render();
    }
  }

  handleContinue() {
    for (const lv of CURRICULUM.levels) {
      if (!Storage.isLevelUnlocked(lv.id)) break;
      for (const ls of lv.lessons) {
        if (!Storage.isLessonDone(ls.id)) {
          this.startLesson(ls.id);
          return;
        }
      }
    }
    // all done — restart first lesson
    this.startLesson(CURRICULUM.levels[0].lessons[0].id);
  }

  // ── Exercise Handlers ─────────────────────────

  checkListen() {
    const inp = document.getElementById('listen-input');
    if (!inp || !inp.value.trim()) return;

    const ex = this.state.exercises[this.state.exerciseIndex];
    const score = Speech._similarity(ex.sentence, inp.value);
    const correct = score >= 60;

    inp.classList.add(correct ? 'correct' : 'wrong');
    inp.disabled = true;

    if (correct) this.state.correct++;
    this.state.answered = true;

    const bar = document.getElementById('feedback-bar');
    if (bar) {
      bar.innerHTML = correct
        ? `<div class="feedback-correct">✅ Correto! (${score}% de acerto)</div>
           <button class="btn btn-primary btn-lg" id="btn-next">Continuar →</button>`
        : `<div class="feedback-wrong">❌ Quase lá!</div>
           <div class="feedback-answer">Correto: <em>${ex.sentence}</em></div>
           <button class="btn btn-primary btn-lg" id="btn-next">Continuar →</button>`;
      document.getElementById('btn-next')?.addEventListener('click', () => this.advance());
    }
  }

  checkQuiz(idx) {
    if (this.state.answered) return;
    const ex = this.state.exercises[this.state.exerciseIndex];
    const correct = idx === ex.correct;

    document.querySelectorAll('.quiz-opt').forEach((btn, i) => {
      btn.classList.add('disabled');
      if (i === ex.correct) btn.classList.add('correct');
      else if (i === idx) btn.classList.add('wrong');
    });

    if (correct) this.state.correct++;
    this.state.answered = true;

    const bar = document.getElementById('feedback-bar');
    if (bar) {
      bar.innerHTML = correct
        ? `<div class="feedback-correct">✅ Correto!</div>
           ${ex.explanation ? `<div class="feedback-answer">${ex.explanation}</div>` : ''}
           <button class="btn btn-primary btn-lg" id="btn-next">Continuar →</button>`
        : `<div class="feedback-wrong">❌ Não desta vez!</div>
           <div class="feedback-answer">${ex.explanation || 'Resposta: ' + ex.options[ex.correct]}</div>
           <button class="btn btn-primary btn-lg" id="btn-next">Continuar →</button>`;
      document.getElementById('btn-next')?.addEventListener('click', () => this.advance());
    }
  }

  async handleRecord() {
    const btn = document.getElementById('btn-record');
    const ex = this.state.exercises[this.state.exerciseIndex];
    if (!btn) return;

    btn.textContent = '⏺ Gravando...';
    btn.classList.add('recording');

    try {
      const { transcript, score } = await Speech.recognize(ex.sentence);
      btn.classList.remove('recording');
      btn.textContent = '🎤 Tentar novamente';

      const result = document.getElementById('speak-result');
      if (result) {
        let cls, label;
        if (score >= 75) { cls = 'great'; label = `Excelente! 🎉`; }
        else if (score >= 45) { cls = 'ok'; label = `Bom! Continue praticando.`; }
        else { cls = 'try-again'; label = `Tente novamente!`; }

        result.className = `speak-result show ${cls}`;
        result.innerHTML = `
          <div class="speak-score">${score}%</div>
          <div class="speak-heard">Você disse: "${transcript}"</div>
          <div>${label}</div>`;
      }

      if (score >= 60) this.state.correct++;
      this.state.answered = true;

      const bar = document.getElementById('feedback-bar');
      if (bar) {
        bar.innerHTML = `<button class="btn btn-primary btn-lg" id="btn-next-speak">Continuar →</button>`;
        document.getElementById('btn-next-speak')?.addEventListener('click', () => this.advance());
      }
    } catch (err) {
      btn.classList.remove('recording');
      btn.textContent = '🎤 Falar';
      const result = document.getElementById('speak-result');
      if (result) {
        result.className = 'speak-result show try-again';
        if (err.message === 'permission_denied') {
          result.innerHTML = '<div>Permissão de microfone negada.<br>Habilite nas configurações do navegador.</div>';
        } else if (err.message === 'not_supported') {
          result.innerHTML = '<div>Reconhecimento de voz requer HTTPS.<br>Veja as instruções no README.</div>';
        } else {
          result.innerHTML = '<div>Não consegui ouvir. Tente novamente.</div>';
        }
      }
    }
  }

  // ── PWA ─────────────────────────────────────

  registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }
}

window.addEventListener('DOMContentLoaded', () => new App());
