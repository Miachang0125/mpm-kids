(function () {
  'use strict';

  var audioCtx = null;

  function isEnabled() {
    if (!window.MPMStorage) return true;
    return window.MPMStorage.getSettings().soundEnabled !== false;
  }

  function getCtx() {
    if (!isEnabled()) return null;
    try {
      if (!audioCtx) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function tone(freq, startOffset, duration, type, volume) {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + (startOffset || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {
      // Ignore audio errors on restricted devices
    }
  }

  window.MPMAudio = {
    isEnabled: isEnabled,

    playTap: function () {
      tone(520, 0, 0.07, 'triangle', 0.09);
    },

    playCorrect: function () {
      tone(523.25, 0, 0.13, 'triangle', 0.16);
      tone(659.25, 0.09, 0.15, 'triangle', 0.16);
      tone(783.99, 0.18, 0.28, 'triangle', 0.18);
    },

    playWrong: function () {
      tone(290, 0, 0.14, 'sine', 0.14);
      tone(235, 0.12, 0.2, 'sine', 0.13);
    },

    playPageClear: function () {
      tone(523.25, 0, 0.12, 'triangle', 0.16);
      tone(659.25, 0.1, 0.12, 'triangle', 0.16);
      tone(783.99, 0.2, 0.14, 'triangle', 0.16);
      tone(1046.5, 0.3, 0.35, 'triangle', 0.18);
    },

    playFanfare: function () {
      var notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
      var offsets = [0, 0.1, 0.2, 0.32, 0.42];
      var durs = [0.12, 0.12, 0.12, 0.12, 0.48];
      for (var i = 0; i < notes.length; i++) {
        tone(notes[i], offsets[i], durs[i], 'triangle', 0.17);
      }
    },

    speak: function (text) {
      if (!isEnabled() || !text) return;
      try {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        var clean = String(text).replace(/[✓✗]/g, function (m) {
          return m === '✓' ? '打勾' : '打叉';
        });
        var utter = new SpeechSynthesisUtterance(clean);
        utter.lang = 'zh-TW';
        utter.rate = 0.92;
        utter.pitch = 1.08;
        window.speechSynthesis.speak(utter);
      } catch (e) {
        // Speech synthesis optional
      }
    },

    stopSpeak: function () {
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
    }
  };
})();
