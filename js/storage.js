// LocalStorage wrapper for progress, XP and streak
const Storage = {
  KEY: 'devenglish',

  load() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || this.defaults();
    } catch {
      return this.defaults();
    }
  },

  save(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  },

  defaults() {
    return {
      xp: 0,
      streak: 0,
      lastStudied: null,
      completedLessons: [],   // lesson IDs completed
      completedExercises: {}  // { lessonId: [exerciseIndexes] }
    };
  },

  getData() {
    return this.load();
  },

  markLessonComplete(lessonId, xpEarned) {
    const d = this.load();
    if (!d.completedLessons.includes(lessonId)) {
      d.completedLessons.push(lessonId);
    }
    d.xp += xpEarned;

    // streak logic
    const today = new Date().toDateString();
    const last = d.lastStudied;
    if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      d.streak = last === yesterday ? d.streak + 1 : 1;
      d.lastStudied = today;
    }
    this.save(d);
    return d;
  },

  isLessonDone(lessonId) {
    return this.load().completedLessons.includes(lessonId);
  },

  getLevelProgress(levelId) {
    const d = this.load();
    const level = CURRICULUM.levels.find(l => l.id === levelId);
    if (!level) return 0;
    const done = level.lessons.filter(l => d.completedLessons.includes(l.id)).length;
    return done / level.lessons.length;
  },

  isLevelUnlocked(levelId) {
    if (levelId === 1) return true;
    const prevLevel = CURRICULUM.levels.find(l => l.id === levelId - 1);
    if (!prevLevel) return false;
    const d = this.load();
    return prevLevel.lessons.every(l => d.completedLessons.includes(l.id));
  },

  isLessonUnlocked(levelId, lessonIndex) {
    if (!this.isLevelUnlocked(levelId)) return false;
    if (lessonIndex === 0) return true;
    const level = CURRICULUM.levels.find(l => l.id === levelId);
    const prevLesson = level.lessons[lessonIndex - 1];
    return this.isLessonDone(prevLesson.id);
  }
};
