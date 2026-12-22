(function () {
  'use strict';

  var KEYS = {
    progress: 'mpm_kids_v1_progress',
    mistakes: 'mpm_kids_v1_mistakes',
    settings: 'mpm_kids_v1_settings'
  };

  function safeRead(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function readProgressState() {
    var data = safeRead(KEYS.progress, { units: {}, lastUnitId: null });
    if (!data.units || typeof data.units !== 'object') {
      data.units = {};
    }
    return data;
  }

  function readMistakesMap() {
    return safeRead(KEYS.mistakes, {});
  }

  function readSettings() {
    var data = safeRead(KEYS.settings, { soundEnabled: true });
    if (typeof data.soundEnabled !== 'boolean') {
      data.soundEnabled = true;
    }
    return data;
  }

  window.MPMStorage = {
    KEYS: KEYS,

    getProgress: function () {
      return readProgressState();
    },

    getUnitProgress: function (unitId) {
      var state = readProgressState();
      return state.units[unitId] || null;
    },

    getLastUnitId: function () {
      return readProgressState().lastUnitId || null;
    },

    setLastUnitId: function (unitId) {
      var state = readProgressState();
      state.lastUnitId = unitId;
      safeWrite(KEYS.progress, state);
    },

    recordUnitComplete: function (unitId, hadMistakes) {
      var state = readProgressState();
      var prev = state.units[unitId] || {
        completedCount: 0,
        bestStars: 0,
        lastPlayedAt: null,
        firstTryPerfect: false
      };
      var stars = hadMistakes ? 2 : 3;
      state.units[unitId] = {
        completedCount: (prev.completedCount || 0) + 1,
        bestStars: Math.max(prev.bestStars || 0, stars),
        lastPlayedAt: new Date().toISOString(),
        firstTryPerfect: Boolean(prev.firstTryPerfect || !hadMistakes)
      };
      state.lastUnitId = unitId;
      safeWrite(KEYS.progress, state);
      return state.units[unitId];
    },

    getMistakes: function () {
      var map = readMistakesMap();
      return Object.keys(map)
        .map(function (k) { return map[k]; })
        .filter(Boolean)
        .sort(function (a, b) {
          return String(b.lastWrongAt || '').localeCompare(String(a.lastWrongAt || ''));
        });
    },

    getMistakesByUnit: function (unitId) {
      return this.getMistakes().filter(function (item) {
        return item.unitId === unitId;
      });
    },

    addMistake: function (unitId, pageIndex, questionId) {
      var map = readMistakesMap();
      var key = unitId + '::' + questionId;
      var prev = map[key];
      map[key] = {
        key: key,
        unitId: unitId,
        pageIndex: pageIndex,
        questionId: questionId,
        wrongCount: prev ? (prev.wrongCount || 1) + 1 : 1,
        lastWrongAt: new Date().toISOString()
      };
      safeWrite(KEYS.mistakes, map);
      return map[key];
    },

    resolveMistake: function (unitId, questionId) {
      var map = readMistakesMap();
      var key = unitId + '::' + questionId;
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        delete map[key];
        safeWrite(KEYS.mistakes, map);
      }
    },

    getSettings: function () {
      return readSettings();
    },

    setSoundEnabled: function (enabled) {
      var settings = readSettings();
      settings.soundEnabled = Boolean(enabled);
      safeWrite(KEYS.settings, settings);
      return settings.soundEnabled;
    }
  };
})();
