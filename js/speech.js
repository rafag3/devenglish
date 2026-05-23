// Web Speech API wrapper — TTS + STT
const Speech = {
  synth: window.speechSynthesis,
  voices: [],
  englishVoice: null,

  init() {
    const load = () => {
      this.voices = this.synth.getVoices();
      this.englishVoice =
        this.voices.find(v => v.lang === 'en-US' && v.name.includes('Samantha')) ||
        this.voices.find(v => v.lang === 'en-US') ||
        this.voices.find(v => v.lang.startsWith('en'));
    };
    load();
    this.synth.onvoiceschanged = load;
  },

  speak(text, rate = 0.85) {
    this.synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    u.pitch = 1;
    if (this.englishVoice) u.voice = this.englishVoice;
    this.synth.speak(u);
    return u;
  },

  speakSlow(text) {
    return this.speak(text, 0.65);
  },

  isSupported() {
    return 'speechSynthesis' in window;
  },

  isSttSupported() {
    return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  },

  // Returns a Promise that resolves with { transcript, score }
  recognize(expectedText) {
    return new Promise((resolve, reject) => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { reject(new Error('not_supported')); return; }

      const rec = new SR();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 3;

      rec.onresult = (e) => {
        const transcripts = Array.from(e.results[0]).map(r => r.transcript);
        const best = transcripts.reduce((best, t) => {
          const s = this._similarity(expectedText, t);
          return s > best.score ? { transcript: t, score: s } : best;
        }, { transcript: transcripts[0], score: 0 });
        resolve(best);
      };

      rec.onerror = (e) => {
        if (e.error === 'not-allowed') reject(new Error('permission_denied'));
        else reject(new Error(e.error));
      };

      rec.onend = () => {};
      rec.start();
    });
  },

  _similarity(expected, got) {
    const norm = s => s.toLowerCase().replace(/[^\w\s]/g, '').trim();
    const wordsA = norm(expected).split(/\s+/);
    const wordsB = norm(got).split(/\s+/);
    const setB = new Set(wordsB);
    const matches = wordsA.filter(w => setB.has(w)).length;
    return Math.round((matches / wordsA.length) * 100);
  }
};

Speech.init();
