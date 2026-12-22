(function () {
  'use strict';

  function svgEmojiRow(emojis, dirMode, highlightIdx) {
    var count = emojis.length;
    var step = Math.min(62, Math.floor(372 / Math.max(1, count)));
    var startX = 200 - ((count - 1) * step) / 2;
    var isRight = dirMode === 'right';
    var targetEmoji = highlightIdx >= 0 ? emojis[highlightIdx] : '';

    var html = '<svg viewBox="0 0 490 124" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="388" height="112" rx="20" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    if (isRight) {
      html += '<text x="376" y="34" text-anchor="end" font-size="19" font-weight="900" fill="#2563eb">… 3, 2, 1  ←</text>';
    } else {
      html += '<text x="24" y="34" text-anchor="start" font-size="19" font-weight="900" fill="#ea580c">→  1, 2, 3 …</text>';
    }
    for (var i = 0; i < count; i++) {
      var x = startX + i * step;
      if (highlightIdx === i) {
        html += '<circle cx="' + x + '" cy="78" r="25" fill="#fef08a" stroke="' + (isRight ? '#2563eb' : '#ea580c') + '" stroke-width="3.5"/>';
      }
      html += '<text x="' + x + '" y="88" text-anchor="middle" font-size="30">' + emojis[i] + '</text>';
    }
    // Right target badge
    if (targetEmoji) {
      html += '<rect x="404" y="14" width="80" height="96" rx="18" fill="#fef08a" stroke="' + (isRight ? '#2563eb' : '#ea580c') + '" stroke-width="3.5"/>';
      html += '<text x="444" y="58" text-anchor="middle" font-size="32">' + targetEmoji + '</text>';
      html += '<text x="444" y="94" text-anchor="middle" font-size="22" font-weight="900" fill="' + (isRight ? '#2563eb' : '#ea580c') + '">' + (isRight ? '← ?' : '→ ?') + '</text>';
    }
    html += '</svg>';
    return html;
  }

  function svgBiDirRow(emojis, highlightIdx) {
    var count = emojis.length;
    var step = Math.min(64, Math.floor(380 / Math.max(1, count)));
    var startX = 210 - ((count - 1) * step) / 2;
    var html = '<svg viewBox="0 0 420 148" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="408" height="136" rx="20" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    // Top orange arrow starting from left
    html += '<rect x="18" y="14" width="166" height="28" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>';
    html += '<text x="101" y="34" text-anchor="middle" font-size="18" font-weight="900" fill="#ea580c">→  1, 2, 3 …</text>';
    for (var i = 0; i < count; i++) {
      var x = startX + i * step;
      if (highlightIdx === i) {
        html += '<circle cx="' + x + '" cy="76" r="25" fill="#fef08a" stroke="#ea580c" stroke-width="3.5"/>';
      }
      html += '<text x="' + x + '" y="86" text-anchor="middle" font-size="30">' + emojis[i] + '</text>';
    }
    // Bottom blue arrow starting from right
    html += '<rect x="236" y="106" width="166" height="28" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>';
    html += '<text x="319" y="126" text-anchor="middle" font-size="18" font-weight="900" fill="#2563eb">… 3, 2, 1  ←</text>';
    html += '</svg>';
    return html;
  }

  function svgArrowStrip(startLabel, arrows) {
    // NO extra ➔ arrow! Pure step arrows followed by ＝ [?]
    var boxW = Math.max(250, 128 + arrows.length * 42);
    var startX = 200 - boxW / 2;
    var cx = startX + 36;
    var html = '<g transform="translate(0, 146)">';
    html += '<rect x="' + startX + '" y="0" width="' + boxW + '" height="46" rx="14" fill="#fff4dd" stroke="#f5b852" stroke-width="3"/>';
    html += '<text x="' + cx + '" y="32" text-anchor="middle" font-size="26" font-weight="900" fill="#1f2937">' + startLabel + '</text>';
    cx += 38;
    for (var i = 0; i < arrows.length; i++) {
      html += '<rect x="' + (cx - 14) + '" y="9" width="28" height="28" rx="7" fill="#ffffff" stroke="#e5c898" stroke-width="2"/>';
      html += '<text x="' + cx + '" y="31" text-anchor="middle" font-size="20" font-weight="900" fill="#1f2937">' + arrows[i] + '</text>';
      cx += 40;
    }
    html += '<text x="' + (cx - 4) + '" y="32" text-anchor="middle" font-size="24" font-weight="900" fill="#6e5c49">＝</text>';
    html += '<rect x="' + (cx + 14) + '" y="7" width="32" height="32" rx="8" fill="#ffffff" stroke="#ea580c" stroke-width="3"/>';
    html += '<text x="' + (cx + 30) + '" y="31" text-anchor="middle" font-size="22" font-weight="900" fill="#ea580c">?</text>';
    html += '</g>';
    return html;
  }

  function svgShelfMaze(startR, startC, arrows) {
    var grid = [
      ['🍍', '🍌', '🦁', '🐓'],
      ['🐧', '🦉', '🍎', '🍇']
    ];
    var html = '<svg viewBox="0 0 400 202" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="52" y="10" width="296" height="126" rx="14" fill="#e9d5be" stroke="#7c5332" stroke-width="4"/>';
    for (var r = 0; r < 2; r++) {
      for (var c = 0; c < 4; c++) {
        var x = 60 + c * 71;
        var y = 18 + r * 58;
        var isStart = r === startR && c === startC;
        html += '<rect x="' + x + '" y="' + y + '" width="66" height="52" rx="10" fill="' + (isStart ? '#fef08a' : '#fffdf7') + '" stroke="' + (isStart ? '#ea580c' : '#b89b78') + '" stroke-width="' + (isStart ? 4 : 2.5) + '"/>';
        html += '<text x="' + (x + 33) + '" y="' + (y + 37) + '" text-anchor="middle" font-size="30">' + grid[r][c] + '</text>';
      }
    }
    html += svgArrowStrip(grid[startR][startC], arrows);
    html += '</svg>';
    return html;
  }

  function svgTowerMaze(startIdx, arrows) {
    var floors = ['●', 'C', '◆', '▲', 'A', 'B'];
    var colors = ['#e0f2fe', '#dbeafe', '#fce7f3', '#dcfce7', '#ffedd5', '#f3e8ff'];
    var html = '<svg viewBox="0 0 400 202" xmlns="http://www.w3.org/2000/svg">';
    // Roof
    html += '<polygon points="146,16 200,2 254,16" fill="#ff7b7b" stroke="#7a1b1b" stroke-width="3" stroke-linejoin="round"/>';
    for (var i = 0; i < floors.length; i++) {
      var y = 16 + i * 20;
      var isStart = i === startIdx;
      // Start floor uses yellow highlight + orange border + pointer arrow; symbol ALWAYS stays solid BLACK #1f2937!
      html += '<rect x="156" y="' + y + '" width="88" height="20" fill="' + (isStart ? '#fef08a' : colors[i]) + '" stroke="' + (isStart ? '#ea580c' : '#3c3228') + '" stroke-width="' + (isStart ? 3.5 : 2) + '"/>';
      if (isStart) {
        html += '<polygon points="138,' + (y + 4) + ' 150,' + (y + 10) + ' 138,' + (y + 16) + '" fill="#ea580c"/>';
      }
      html += '<text x="200" y="' + (y + 15) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#1f2937">' + floors[i] + '</text>';
    }
    html += svgArrowStrip(floors[startIdx], arrows);
    html += '</svg>';
    return html;
  }

  function svgFruitMaze(startR, startC, arrows) {
    var grid = [
      ['🍈', '🍎', '🍆'],
      ['🍉', '🍇', '🍓'],
      ['🍅', '🥕', '🍊']
    ];
    var html = '<svg viewBox="0 0 400 202" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="108" y="8" width="184" height="130" rx="14" fill="#fffaf0" stroke="#a68a64" stroke-width="4"/>';
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) {
        var x = 116 + c * 58;
        var y = 14 + r * 40;
        var isStart = r === startR && c === startC;
        html += '<rect x="' + x + '" y="' + y + '" width="52" height="36" rx="8" fill="' + (isStart ? '#fef08a' : '#ffffff') + '" stroke="' + (isStart ? '#ea580c' : '#cbb697') + '" stroke-width="' + (isStart ? 3.5 : 2) + '"/>';
        html += '<text x="' + (x + 26) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="24">' + grid[r][c] + '</text>';
      }
    }
    html += svgArrowStrip(grid[startR][startC], arrows);
    html += '</svg>';
    return html;
  }

  function emojiOpt(id, emoji, label) {
    return { id: id, label: label, text: emoji };
  }

  window.MPM.registerUnit({
    id: 'practice-05',
    category: 'practice',
    number: 5,
    title: '第幾個與走迷宮',
    subtitle: '左右順序與方向箭頭',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#f3e8ff"/>' +
        '<text x="50" y="64" text-anchor="middle" font-size="48">🧭</text>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1',
            type: 'numpad',
            maxDigits: 1,
            prompt: '→ 🧽 第幾個？',
            speakText: '從左邊開始數，橡皮擦排在第幾個？',
            svg: svgEmojiRow(['🧽', '🧁', '🧁', '🧁'], 'left', 0),
            answer: '1'
          },
          {
            id: 'p1-q2',
            type: 'numpad',
            maxDigits: 1,
            prompt: '← 🐢 第幾個？',
            speakText: '小心喔！從右邊開始數，烏龜排在第幾個？',
            svg: svgEmojiRow(['🦆', '🐢', '🦆', '🦆', '🦆'], 'right', 1),
            answer: '4'
          },
          {
            id: 'p1-q3',
            type: 'numpad',
            maxDigits: 1,
            prompt: '→ 🐢 第幾個？',
            speakText: '從左邊開始數，烏龜排在第幾個？',
            svg: svgEmojiRow(['🐥', '🐥', '🐥', '🐢', '🐥'], 'left', 3),
            answer: '4'
          },
          {
            id: 'p1-q4',
            type: 'numpad',
            maxDigits: 1,
            prompt: '← 🦋 第幾個？',
            speakText: '從右邊開始數，蝴蝶排在第幾個？',
            svg: svgEmojiRow(['🍌', '🍌', '🦋', '🍌', '🍌'], 'right', 2),
            answer: '3'
          },
          {
            id: 'p1-q5',
            type: 'seq-fill',
            prompt: '❤️ → ? ／ ❤️ ← ?',
            speakText: '愛心從左邊數是第幾個？從右邊數又是第幾個？',
            sceneSvg: svgBiDirRow(['🟨', '❤️', '⭐', '🟢', '🔺', '☀️'], 1),
            keypad: ['1', '2', '3', '4', '5', '6'],
            items: [
              { text: '❤️ →', accent: true },
              { blankId: 'l', answer: '2' },
              { sep: '／' },
              { text: '❤️ ←', accent: true },
              { blankId: 'r', answer: '5' }
            ]
          },
          {
            id: 'p1-q6',
            type: 'seq-fill',
            prompt: '🔺 → ? ／ 🔺 ← ?',
            speakText: '三角形從左邊數是第幾個？從右邊數又是第幾個？',
            sceneSvg: svgBiDirRow(['🟨', '❤️', '⭐', '🟢', '🔺', '☀️'], 4),
            keypad: ['1', '2', '3', '4', '5', '6'],
            items: [
              { text: '🔺 →', accent: true },
              { blankId: 'l', answer: '5' },
              { sep: '／' },
              { text: '🔺 ←', accent: true },
              { blankId: 'r', answer: '2' }
            ]
          },
          {
            id: 'p1-q7',
            type: 'numpad',
            maxDigits: 1,
            prompt: '→ 🍐 第幾個？',
            speakText: '從左邊開始數，梨子排在第幾個？',
            svg: svgEmojiRow(['🍎', '🍎', '🍎', '🍎', '🍐', '🍎', '🍎'], 'left', 4),
            answer: '5'
          },
          {
            id: 'p1-q8',
            type: 'numpad',
            maxDigits: 1,
            prompt: '← 🌰 第幾個？',
            speakText: '從右邊開始數，栗子排在第幾個？',
            svg: svgEmojiRow(['🍁', '🍁', '🌰', '🍁', '🍁'], 'right', 2),
            answer: '3'
          },
          {
            id: 'p1-q9',
            type: 'seq-fill',
            prompt: '→ 🦴、🐟、🏆 各第幾個？',
            speakText: '從左邊數，骨頭、小魚和獎盃各排在第幾個？',
            sceneSvg: svgEmojiRow(['🍎', '🍎', '🦴', '🍎', '🍎', '🍎', '🐟', '🍎', '🏆'], 'left', -1),
            keypad: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
            items: [
              { text: '🦴', accent: true },
              { blankId: 'a', answer: '3' },
              { text: '🐟', accent: true },
              { blankId: 'b', answer: '7' },
              { text: '🏆', accent: true },
              { blankId: 'c', answer: '9' }
            ]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1',
            type: 'choice',
            mark: '✓',
            prompt: '🍇 ← ↑ → ＝ ?',
            speakText: '從葡萄出發，往左、往上、再往右，會走到哪裡？',
            sceneSvg: svgShelfMaze(1, 3, ['←', '↑', '→']),
            answer: 'rooster',
            options: [
              emojiOpt('owl', '🦉', '貓頭鷹'),
              emojiOpt('rooster', '🐓', '公雞')
            ]
          },
          {
            id: 'p2-q2',
            type: 'choice',
            mark: '✓',
            prompt: '🦁 ↓ ← ↑ ← ＝ ?',
            speakText: '從獅子出發，往下、往左、往上、再往左，會走到哪裡？',
            sceneSvg: svgShelfMaze(0, 2, ['↓', '←', '↑', '←']),
            answer: 'pineapple',
            options: [
              emojiOpt('penguin', '🐧', '企鵝'),
              emojiOpt('pineapple', '🍍', '鳳梨'),
              emojiOpt('banana', '🍌', '香蕉')
            ]
          },
          {
            id: 'p2-q3',
            type: 'choice',
            mark: '✓',
            prompt: '🦉 ↑ → → ↓ ＝ ?',
            speakText: '從貓頭鷹出發，往上、往右、往右、再往下，會走到哪裡？',
            sceneSvg: svgShelfMaze(1, 1, ['↑', '→', '→', '↓']),
            answer: 'grape',
            options: [
              emojiOpt('apple', '🍎', '蘋果'),
              emojiOpt('grape', '🍇', '葡萄'),
              emojiOpt('rooster', '🐓', '公雞')
            ]
          },
          {
            id: 'p2-q4',
            type: 'choice',
            mark: '✓',
            prompt: 'A ↑ ↑ ↑ ＝ ?',
            speakText: '從 A 出發，往上三層，會到哪一層？',
            sceneSvg: svgTowerMaze(4, ['↑', '↑', '↑']),
            answer: 'C',
            options: [
              emojiOpt('B', 'B', ''),
              emojiOpt('C', 'C', ''),
              emojiOpt('dot', '●', ''),
              emojiOpt('tri', '▲', '')
            ]
          },
          {
            id: 'p2-q5',
            type: 'choice',
            mark: '✓',
            prompt: '● ↓ ↓ ↑ ↓ ＝ ?',
            speakText: '從黑色圓圈出發，下下上下，會到哪一層？',
            sceneSvg: svgTowerMaze(0, ['↓', '↓', '↑', '↓']),
            answer: 'dia',
            options: [
              emojiOpt('tri', '▲', ''),
              emojiOpt('dia', '◆', ''),
              emojiOpt('C', 'C', ''),
              emojiOpt('A', 'A', '')
            ]
          },
          {
            id: 'p2-q6',
            type: 'choice',
            mark: '✓',
            prompt: 'B ↑ ↑ ↓ ↓ ＝ ?',
            speakText: '從 B 出發，上上下下，會到哪一層？',
            sceneSvg: svgTowerMaze(5, ['↑', '↑', '↓', '↓']),
            answer: 'B',
            options: [
              emojiOpt('A', 'A', ''),
              emojiOpt('dot', '●', ''),
              emojiOpt('dia', '◆', ''),
              emojiOpt('B', 'B', '')
            ]
          },
          {
            id: 'p2-q7',
            type: 'choice',
            mark: '✓',
            prompt: '🍉 → → ＝ ?',
            speakText: '從西瓜出發，往右兩步，會到哪裡？',
            sceneSvg: svgFruitMaze(1, 0, ['→', '→']),
            answer: 'strawberry',
            options: [
              emojiOpt('strawberry', '🍓', '草莓'),
              emojiOpt('apple', '🍎', '蘋果')
            ]
          },
          {
            id: 'p2-q8',
            type: 'choice',
            mark: '✓',
            prompt: '🍎 ↓ ← ↑ ＝ ?',
            speakText: '從蘋果出發，往下、往左、往上，會到哪裡？',
            sceneSvg: svgFruitMaze(0, 1, ['↓', '←', '↑']),
            answer: 'melon',
            options: [
              emojiOpt('melon', '🍈', '哈密瓜'),
              emojiOpt('eggplant', '🍆', '茄子'),
              emojiOpt('grape', '🍇', '葡萄')
            ]
          },
          {
            id: 'p2-q9',
            type: 'choice',
            mark: '✓',
            prompt: '🍈 ↓ ↓ → ↑ → ＝ ?',
            speakText: '從哈密瓜出發，下下右上右，會到哪裡？',
            sceneSvg: svgFruitMaze(0, 0, ['↓', '↓', '→', '↑', '→']),
            answer: 'strawberry',
            options: [
              emojiOpt('carrot', '🥕', '紅蘿蔔'),
              emojiOpt('strawberry', '🍓', '草莓'),
              emojiOpt('orange', '🍊', '橘子')
            ]
          },
          {
            id: 'p2-q10',
            type: 'choice',
            mark: '✓',
            prompt: '🍅 → → ↑ ← ← ＝ ?',
            speakText: '從番茄出發，右右上左左，會到哪裡？',
            sceneSvg: svgFruitMaze(2, 0, ['→', '→', '↑', '←', '←']),
            answer: 'watermelon',
            options: [
              emojiOpt('grape', '🍇', '葡萄'),
              emojiOpt('strawberry', '🍓', '草莓'),
              emojiOpt('watermelon', '🍉', '西瓜'),
              emojiOpt('eggplant', '🍆', '茄子')
            ]
          }
        ]
      }
    ]
  });
})();
