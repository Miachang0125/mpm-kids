(function () {
  'use strict';

  function svgMissingHeader(rangeText, extra) {
    return '<rect x="10" y="10" width="106" height="36" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>' +
      '<text x="63" y="35" text-anchor="middle" font-size="20" font-weight="900" fill="#c2410c">' + rangeText + '</text>' +
      (extra || '');
  }

  function svgNumGrid(rangeText, rows, cols, vals) {
    var cellW = 54;
    var cellH = 48;
    var startX = 200 - (cols * cellW) / 2;
    var startY = 64;
    var html = '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="392" height="177" rx="22" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    html += svgMissingHeader(rangeText);
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var x = startX + c * cellW;
        var y = startY + r * cellH;
        html += '<rect x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" fill="#ffffff" stroke="#3c3228" stroke-width="3"/>';
        html += '<text x="' + (x + cellW / 2) + '" y="' + (y + 32) + '" text-anchor="middle" font-size="24" font-weight="900" fill="#34291d">' + vals[r * cols + c] + '</text>';
      }
    }
    html += '</svg>';
    return html;
  }

  function svgBubbles(rangeText, items) {
    var html = '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="392" height="177" rx="22" fill="#eff6ff" stroke="#bfdbfe" stroke-width="3"/>';
    html += svgMissingHeader(rangeText);
    items.forEach(function (b) {
      var isQ = b.v === '?';
      html += '<circle cx="' + b.x + '" cy="' + b.y + '" r="28" fill="' + (isQ ? '#fef08a' : '#ffffff') + '" stroke="' + (isQ ? '#ea580c' : '#2563eb') + '" stroke-width="' + (isQ ? 4 : 3.5) + '" ' + (isQ ? 'stroke-dasharray="6 4"' : '') + '/>';
      html += '<text x="' + b.x + '" y="' + (b.y + 9) + '" text-anchor="middle" font-size="24" font-weight="900" fill="' + (isQ ? '#ea580c' : '#1e3a8a') + '">' + b.v + '</text>';
    });
    html += '</svg>';
    return html;
  }

  function svgPyramid() {
    var balls = [
      { x: 174, y: 58, v: '3' }, { x: 226, y: 58, v: '4' },
      { x: 148, y: 100, v: '7' }, { x: 200, y: 100, v: '1' }, { x: 252, y: 100, v: '2' },
      { x: 122, y: 142, v: '6' }, { x: 174, y: 142, v: '9' }, { x: 226, y: 142, v: '5' }, { x: 278, y: 142, v: '10' }
    ];
    var html = '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="392" height="177" rx="22" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    html += svgMissingHeader('1～10?');
    html += '<ellipse cx="200" cy="162" rx="112" ry="14" fill="#d6d3d1" stroke="#57534e" stroke-width="3"/>';
    balls.forEach(function (b) {
      html += '<circle cx="' + b.x + '" cy="' + b.y + '" r="23" fill="#ffffff" stroke="#3c3228" stroke-width="3"/>';
      html += '<text x="' + b.x + '" y="' + (b.y + 8) + '" text-anchor="middle" font-size="20" font-weight="900" fill="#1f2937">' + b.v + '</text>';
    });
    html += '</svg>';
    return html;
  }

  function svgGrapes() {
    var balls = [
      { x: 176, y: 66, v: '4' }, { x: 224, y: 66, v: '9' },
      { x: 152, y: 104, v: '3' }, { x: 200, y: 104, v: '7' }, { x: 248, y: 104, v: '1' },
      { x: 176, y: 142, v: '2' }, { x: 224, y: 142, v: '6' }, { x: 272, y: 142, v: '8' }
    ];
    var html = '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="392" height="177" rx="22" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="3"/>';
    html += svgMissingHeader('1～9?');
    html += '<path d="M200 44 L200 20 Q218 14 230 28" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>';
    balls.forEach(function (b) {
      html += '<circle cx="' + b.x + '" cy="' + b.y + '" r="21" fill="#ffffff" stroke="#7e22ce" stroke-width="3"/>';
      html += '<text x="' + b.x + '" y="' + (b.y + 7) + '" text-anchor="middle" font-size="20" font-weight="900" fill="#4c1d95">' + b.v + '</text>';
    });
    html += '</svg>';
    return html;
  }

  function svgFerrisWheel() {
    var vals = ['3', '?', '6', '2', '8', '4', '1', '7'];
    var cx = 212;
    var cy = 96;
    var r = 64;
    var html = '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="392" height="177" rx="22" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/>';
    html += svgMissingHeader('1～8?');
    html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#0284c7" stroke-width="4"/>';
    html += '<path d="M174 176 L212 96 L250 176" fill="none" stroke="#475569" stroke-width="5"/>';
    for (var i = 0; i < 8; i++) {
      var ang = -Math.PI * 0.75 + i * Math.PI / 4;
      var x = cx + r * Math.cos(ang);
      var y = cy + r * Math.sin(ang);
      var isQ = vals[i] === '?';
      html += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke="#0284c7" stroke-width="2.5"/>';
      html += '<circle cx="' + x + '" cy="' + y + '" r="19" fill="' + (isQ ? '#fef08a' : '#ffffff') + '" stroke="' + (isQ ? '#ea580c' : '#0369a1') + '" stroke-width="3"/>';
      html += '<text x="' + x + '" y="' + (y + 7) + '" text-anchor="middle" font-size="18" font-weight="900" fill="' + (isQ ? '#ea580c' : '#0c4a6e') + '">' + vals[i] + '</text>';
    }
    html += '</svg>';
    return html;
  }

  function svgBooks() {
    var vals = ['3', '9', '4', '2', '6', '1', '10', '?', '8', '5'];
    var colors = ['#fca5a5', '#fdba74', '#fde047', '#86efac', '#7dd3fc', '#c4b5fd', '#f9a8d4', '#fef08a', '#93c5fd', '#a7f3d0'];
    var html = '<svg viewBox="0 0 420 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="412" height="177" rx="22" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    html += svgMissingHeader('1～10?');
    for (var i = 0; i < vals.length; i++) {
      var x = 22 + i * 38;
      var isQ = vals[i] === '?';
      html += '<rect x="' + x + '" y="62" width="33" height="100" rx="6" fill="' + colors[i] + '" stroke="' + (isQ ? '#ea580c' : '#3c3228') + '" stroke-width="' + (isQ ? 4 : 2.5) + '"/>';
      html += '<text x="' + (x + 16.5) + '" y="120" text-anchor="middle" font-size="18" font-weight="900" fill="' + (isQ ? '#ea580c' : '#1f2937') + '">' + vals[i] + '</text>';
    }
    html += '</svg>';
    return html;
  }

  function svgBalloon() {
    var vals = ['9', '4', '7', '5', '8'];
    var colors = ['#93c5fd', '#fca5a5', '#fde047', '#86efac', '#c4b5fd'];
    var html = '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="392" height="177" rx="22" fill="#e0f2fe" stroke="#bae6fd" stroke-width="3"/>';
    html += svgMissingHeader('4～9?');
    html += '<rect x="174" y="142" width="52" height="28" rx="6" fill="#d9a066" stroke="#5c3410" stroke-width="3"/>';
    html += '<line x1="184" y1="142" x2="174" y2="122" stroke="#5c3410" stroke-width="2.5"/>';
    html += '<line x1="216" y1="142" x2="226" y2="122" stroke="#5c3410" stroke-width="2.5"/>';
    for (var i = 0; i < vals.length; i++) {
      var x = 138 + i * 31;
      html += '<ellipse cx="' + (x + 14) + '" cy="78" rx="20" ry="52" fill="' + colors[i] + '" stroke="#3c3228" stroke-width="2.5"/>';
      html += '<text x="' + (x + 14) + '" y="86" text-anchor="middle" font-size="22" font-weight="900" fill="#1f2937">' + vals[i] + '</text>';
    }
    html += '</svg>';
    return html;
  }

  function svgLadybugs() {
    var bugs = [
      { x: 112, y: 82, v: '2' }, { x: 204, y: 72, v: '7' }, { x: 296, y: 82, v: '8' },
      { x: 144, y: 138, v: '3' }, { x: 236, y: 138, v: '5' }, { x: 328, y: 138, v: '4' }
    ];
    var html = '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="4" width="392" height="177" rx="22" fill="#ecfdf5" stroke="#86efac" stroke-width="3"/>';
    html += svgMissingHeader('1～10?');
    bugs.forEach(function (b) {
      html += '<circle cx="' + b.x + '" cy="' + (b.y - 22) + '" r="8" fill="#1f2937"/>';
      html += '<ellipse cx="' + b.x + '" cy="' + b.y + '" rx="24" ry="22" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>';
      html += '<circle cx="' + b.x + '" cy="' + b.y + '" r="14" fill="#ffffff"/>';
      html += '<text x="' + b.x + '" y="' + (b.y + 7) + '" text-anchor="middle" font-size="20" font-weight="900" fill="#1f2937">' + b.v + '</text>';
    });
    html += '</svg>';
    return html;
  }

  function svgMini3x3(vals) {
    var html = '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">';
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) {
        var x = 3 + c * 30;
        var y = 3 + r * 30;
        html += '<rect x="' + x + '" y="' + y + '" width="30" height="30" fill="#ffffff" stroke="#3c3228" stroke-width="2.5"/>';
        html += '<text x="' + (x + 15) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#1f2937">' + vals[r * 3 + c] + '</text>';
      }
    }
    html += '</svg>';
    return html;
  }

  function svgFingerChip(n) {
    var dots = '';
    var emoji = n === 3 ? '3️⃣' : n === 4 ? '4️⃣' : n === 7 ? '7️⃣' : '8️⃣';
    var hands = n === 3 ? '✋' : '';
    // Draw crystal clear dots + bold number so 5yo can count easily!
    for (var i = 0; i < n; i++) {
      var col = i % 5;
      var row = Math.floor(i / 5);
      dots += '<circle cx="' + (14 + col * 13) + '" cy="' + (42 + row * 12) + '" r="4.5" fill="#ea580c"/>';
    }
    return '<svg viewBox="0 0 80 62" xmlns="http://www.w3.org/2000/svg">' +
      '<text x="40" y="28" text-anchor="middle" font-size="24" font-weight="900" fill="#1f2937">' + n + '</text>' +
      dots + hands.slice(0, 0) + emoji.slice(0, 0) +
      '</svg>';
  }

  window.MPM.registerUnit({
    id: 'practice-09',
    category: 'practice',
    number: 9,
    title: '少了哪個數字？',
    subtitle: '1～10 缺數偵探',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#dbeafe"/>' +
        '<text x="50" y="66" text-anchor="middle" font-size="48" font-weight="900" fill="#1d4ed8">?</text>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1', type: 'numpad', maxDigits: 2,
            prompt: '5～9：少了哪個數字？',
            speakText: '5 到 9 裡面，少了哪一個數字呢？',
            svg: svgNumGrid('5～9?', 2, 2, ['6', '9', '5', '8']),
            answer: '7'
          },
          {
            id: 'p1-q2', type: 'numpad', maxDigits: 2,
            prompt: '2～10：少了哪個數字？',
            speakText: '2 到 10 裡面，少了哪一個數字呢？',
            svg: svgNumGrid('2～10?', 2, 4, ['2', '5', '8', '10', '9', '4', '3', '7']),
            answer: '6'
          },
          {
            id: 'p1-q3', type: 'numpad', maxDigits: 1,
            prompt: '1～5：少了哪個數字？',
            speakText: '1 到 5 裡面，空泡泡要填誰？',
            svg: svgBubbles('1～5?', [
              { x: 112, y: 120, v: '1' }, { x: 174, y: 74, v: '4' },
              { x: 242, y: 72, v: '?' }, { x: 206, y: 132, v: '3' }, { x: 288, y: 122, v: '5' }
            ]),
            answer: '2'
          },
          {
            id: 'p1-q4', type: 'seq-fill',
            prompt: '3～8：少了哪 2 個？（由小到大）',
            speakText: '3 到 8 裡面少了兩個數字，請從小到大填進去！',
            sceneSvg: svgBubbles('3～8?', [
              { x: 108, y: 84, v: '4' }, { x: 186, y: 70, v: '8' },
              { x: 266, y: 82, v: '5' }, { x: 146, y: 136, v: '?' },
              { x: 214, y: 124, v: '3' }, { x: 288, y: 136, v: '?' }
            ]),
            keypad: ['3', '4', '5', '6', '7', '8'],
            items: [
              { text: '小', accent: true },
              { blankId: 'a', answer: '6' },
              { blankId: 'b', answer: '7' },
              { text: '大', accent: true }
            ]
          },
          {
            id: 'p1-q5', type: 'numpad', maxDigits: 2,
            prompt: '1～10：疊盤少了哪個數字？',
            speakText: '盤子上有 1 到 10，少了哪一個數字？',
            svg: svgPyramid(),
            answer: '8'
          },
          {
            id: 'p1-q6', type: 'numpad', maxDigits: 1,
            prompt: '1～9：葡萄少了哪個數字？',
            speakText: '葡萄上有 1 到 9，少了哪一個數字？',
            svg: svgGrapes(),
            answer: '5'
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1', type: 'numpad', maxDigits: 1,
            prompt: '1～8：摩天輪少了哪個數字？',
            speakText: '摩天輪上有 1 到 8，問號是誰？',
            svg: svgFerrisWheel(),
            answer: '5'
          },
          {
            id: 'p2-q2', type: 'numpad', maxDigits: 2,
            prompt: '1～10：書本少了哪個數字？',
            speakText: '書本排了 1 到 10，問號是幾號？',
            svg: svgBooks(),
            answer: '7'
          },
          {
            id: 'p2-q3', type: 'numpad', maxDigits: 1,
            prompt: '4～9：熱氣球少了哪個數字？',
            speakText: '熱氣球上有 4 到 9，少了哪一個數字？',
            svg: svgBalloon(),
            answer: '6'
          },
          {
            id: 'p2-q4', type: 'seq-fill',
            prompt: '1～10：瓢蟲少了哪 4 個？（由小到大）',
            speakText: '瓢蟲有 1 到 10，少了四個數字，請從小到大填好！',
            sceneSvg: svgLadybugs(),
            keypad: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            items: [
              { blankId: 'a', answer: '1' },
              { blankId: 'b', answer: '6' },
              { blankId: 'c', answer: '9' },
              { blankId: 'd', answer: '10' }
            ]
          },
          {
            id: 'p2-q5', type: 'drag-match',
            prompt: '1～10：找出每個九宮格少的數字！',
            speakText: '找出每個格子裡 1 到 10 少了哪個數字，點數字配對。',
            guideText: '👇 先點數字卡，再點上面缺少的格子！',
            targets: [
              { id: 'g1', label: '少 ?', svg: svgMini3x3(['1', '2', '7', '9', '3', '6', '5', '4', '10']), accept: 'n8' },
              { id: 'g2', label: '少 ?', svg: svgMini3x3(['1', '4', '2', '6', '5', '8', '9', '7', '10']), accept: 'n3' },
              { id: 'g3', label: '少 ?', svg: svgMini3x3(['1', '2', '7', '6', '10', '8', '3', '5', '9']), accept: 'n4' },
              { id: 'g4', label: '少 ?', svg: svgMini3x3(['10', '4', '3', '8', '9', '5', '1', '6', '2']), accept: 'n7' }
            ],
            items: [
              { id: 'n3', label: '3', svg: svgFingerChip(3) },
              { id: 'n4', label: '4', svg: svgFingerChip(4) },
              { id: 'n7', label: '7', svg: svgFingerChip(7) },
              { id: 'n8', label: '8', svg: svgFingerChip(8) }
            ]
          }
        ]
      }
    ]
  });
})();
