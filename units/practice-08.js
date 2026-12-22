(function () {
  'use strict';

  function svgFruitBelt() {
    var rows = [
      ['🍎', '🍊', '🍅', '🍅', '🍌', '🍌'],
      ['🍌', '🍅', '🍅', '🍊', '🍎', '🍓'],
      ['🍌', '🍓', '🍎', 'A', '🍅', 'B'],
      ['🍊', 'F', 'D', 'C', '🍌']
    ];
    var html = '<svg viewBox="0 0 500 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="488" height="173" rx="20" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    // Curved track guide
    html += '<path d="M40 32 L456 32 Q478 32 478 52 Q478 74 456 74 L48 74 Q26 74 26 96 Q26 116 48 116 L456 116 Q478 116 478 136 Q478 158 456 158 L48 158" fill="none" stroke="#e5e7eb" stroke-width="26" stroke-linecap="round"/>';
    var ys = [32, 74, 116, 158];
    for (var r = 0; r < rows.length; r++) {
      var list = rows[r];
      var count = list.length;
      for (var c = 0; c < count; c++) {
        var x = 58 + c * (count === 5 ? 86 : 74);
        var val = list[c];
        if (val === 'A' || val === 'B' || val === 'C' || val === 'D' || val === 'F') {
          var isA = val === 'A';
          html += '<rect x="' + (x - 19) + '" y="' + (ys[r] - 16) + '" width="38" height="32" rx="9" fill="' + (isA ? '#dcfce7' : '#fef08a') + '" stroke="' + (isA ? '#2ea44f' : '#ea580c') + '" stroke-width="3"/>';
          html += '<text x="' + x + '" y="' + (ys[r] + 7) + '" text-anchor="middle" font-size="' + (isA ? 14 : 18) + '" font-weight="900" fill="#1f2937">' + (isA ? 'A🍊' : val) + '</text>';
        } else {
          html += '<circle cx="' + x + '" cy="' + ys[r] + '" r="15" fill="#ffffff" stroke="#d1d5db" stroke-width="2"/>';
          html += '<text x="' + x + '" y="' + (ys[r] + 8) + '" text-anchor="middle" font-size="22">' + val + '</text>';
        }
      }
    }
    html += '</svg>';
    return html;
  }

  function svgFruitChip(emoji) {
    return '<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="30" cy="30" r="26" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
      '<text x="30" y="40" text-anchor="middle" font-size="32">' + emoji + '</text>' +
      '</svg>';
  }

  function svgNumPattern(seq) {
    var len = seq.length;
    var boxW = len >= 14 ? 28 : 34;
    var gap = 4;
    var pad = 14;
    var totalW = len * boxW + (len - 1) * gap;
    var viewW = Math.max(480, totalW + pad * 2);
    var startX = (viewW - totalW) / 2;
    var html = '<svg viewBox="0 0 ' + viewW + ' 76" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="6" width="' + (viewW - 8) + '" height="64" rx="16" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    for (var i = 0; i < len; i++) {
      var x = startX + i * (boxW + gap);
      var isQ = seq[i] === '?';
      html += '<rect x="' + x + '" y="16" width="' + boxW + '" height="44" rx="7" fill="' + (isQ ? '#ffebc7' : '#ffffff') + '" stroke="' + (isQ ? '#d97b00' : '#cbb89b') + '" stroke-width="' + (isQ ? 3 : 2) + '"/>';
      html += '<text x="' + (x + boxW / 2) + '" y="45" text-anchor="middle" font-size="18" font-weight="900" fill="' + (isQ ? '#d97b00' : '#34291d') + '">' + seq[i] + '</text>';
    }
    html += '</svg>';
    return html;
  }

  function svgRabbit(kind) {
    var earL = kind === 'flop' ? '<ellipse cx="28" cy="28" rx="14" ry="7" transform="rotate(-35 28 28)" fill="#fff" stroke="#6b7280" stroke-width="3.5"/>' : '<ellipse cx="34" cy="22" rx="7" ry="16" fill="#fff" stroke="#6b7280" stroke-width="3.5"/>';
    var bow = '';
    if (kind === 'leftBow') {
      bow = '<circle cx="30" cy="34" r="6" fill="#fb7185" stroke="#9f1239" stroke-width="2"/>';
    } else if (kind === 'blueTie') {
      bow = '<rect x="34" y="68" width="22" height="10" rx="5" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      earL +
      '<ellipse cx="56" cy="22" rx="7" ry="16" fill="#fff" stroke="#6b7280" stroke-width="3.5"/>' +
      '<circle cx="45" cy="52" r="22" fill="#fff" stroke="#6b7280" stroke-width="3.5"/>' +
      '<circle cx="38" cy="49" r="3" fill="#1f2937"/><circle cx="52" cy="49" r="3" fill="#1f2937"/>' +
      '<circle cx="45" cy="56" r="3" fill="#fb7185"/>' +
      bow +
      '</svg>';
  }

  function svgTree(kind) {
    var top = '';
    var body = '<polygon points="45,22 24,52 66,52" fill="#4ade80" stroke="#166534" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="45,38 18,70 72,70" fill="#22c55e" stroke="#166534" stroke-width="3" stroke-linejoin="round"/>';
    if (kind === 'threeTier') {
      body = '<polygon points="45,16 28,38 62,38" fill="#4ade80" stroke="#166534" stroke-width="3"/>' + body;
    } else if (kind === 'starTop') {
      top = '<text x="45" y="24" text-anchor="middle" font-size="22">⭐</text>';
    } else if (kind === 'heartTop') {
      top = '<text x="45" y="24" text-anchor="middle" font-size="20">❤️</text>';
    }
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="39" y="70" width="12" height="14" rx="2" fill="#92400e"/>' +
      body + top +
      '</svg>';
  }

  function svgGeo(kind) {
    var dot = function (cx, cy) { return '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#1f2937"/>'; };
    if (kind === 'triDot') return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><polygon points="45,14 78,74 12,74" fill="#ffedd5" stroke="#c2410c" stroke-width="5" stroke-linejoin="round"/>' + dot(45, 52) + '</svg>';
    if (kind === 'tri') return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><polygon points="45,14 78,74 12,74" fill="#ffedd5" stroke="#c2410c" stroke-width="5" stroke-linejoin="round"/></svg>';
    if (kind === 'sqDot') return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="16" width="58" height="58" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="5"/>' + dot(45, 45) + '</svg>';
    if (kind === 'sq') return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="16" width="58" height="58" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="5"/></svg>';
    if (kind === 'cirDot') return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><circle cx="45" cy="45" r="30" fill="#dbeafe" stroke="#1d4ed8" stroke-width="5"/>' + dot(45, 45) + '</svg>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><circle cx="45" cy="45" r="30" fill="#dbeafe" stroke="#1d4ed8" stroke-width="5"/></svg>';
  }

  function svgHouseIcon(roof, base) {
    // roof: 'wTri' | 'gTri' | 'wTrap'; base: 'wSq' | 'gCir' | 'gSq' | 'wCir'
    var rFill = roof === 'gTri' ? '#9ca3af' : '#ffffff';
    var rSvg = roof === 'wTrap'
      ? '<polygon points="22,14 68,14 80,44 10,44" fill="' + rFill + '" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>'
      : '<polygon points="45,10 80,44 10,44" fill="' + rFill + '" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>';
    var bFill = (base === 'gCir' || base === 'gSq') ? '#9ca3af' : '#ffffff';
    var bSvg = (base === 'gCir' || base === 'wCir')
      ? '<circle cx="45" cy="64" r="19" fill="' + bFill + '" stroke="#1f2937" stroke-width="4"/>'
      : '<rect x="26" y="45" width="38" height="38" rx="4" fill="' + bFill + '" stroke="#1f2937" stroke-width="4"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' + rSvg + bSvg + '</svg>';
  }

  function svgHouseRow(showNumbers) {
    var roofs = ['wTri', 'gTri', 'wTrap'];
    var bases = ['wSq', 'gCir', 'gSq', 'wCir'];
    var html = '<svg viewBox="0 0 540 100" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="528" height="88" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    html += '<text x="18" y="25" font-size="14" font-weight="900" fill="#ea580c">→ 1, 2, 3 …</text>';
    for (var i = 0; i < 12; i++) {
      var x = 14 + i * 43;
      var num = i + 1;
      if (num === 9 || num === 11) {
        html += '<rect x="' + (x + 2) + '" y="32" width="38" height="44" rx="8" fill="#fef08a" stroke="#ea580c" stroke-width="3"/>';
        html += '<text x="' + (x + 21) + '" y="62" text-anchor="middle" font-size="22" font-weight="900" fill="#ea580c">?</text>';
      } else {
        html += '<g transform="translate(' + x + ',32) scale(0.46)">' + svgHouseIcon(roofs[i % 3], bases[i % 4]).replace(/<\/?svg[^>]*>/g, '') + '</g>';
      }
      if (showNumbers) {
        html += '<text x="' + (x + 21) + '" y="88" text-anchor="middle" font-size="12" font-weight="900" fill="' + (num === 9 || num === 11 ? '#ea580c' : '#6e5c49') + '">' + num + '</text>';
      }
    }
    html += '</svg>';
    return html;
  }

  function svgPatternStrip(fn, seq) {
    var step = 42;
    var pad = 16;
    var viewW = Math.max(460, seq.length * step + pad * 2);
    var startX = (viewW - seq.length * step) / 2;
    var html = '<svg viewBox="0 0 ' + viewW + ' 76" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="' + (viewW - 12) + '" height="64" rx="16" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    for (var i = 0; i < seq.length; i++) {
      var x = startX + i * step;
      if (seq[i] === '?') {
        html += '<rect x="' + (x + 2) + '" y="18" width="38" height="40" rx="10" fill="#fef08a" stroke="#ea580c" stroke-width="3"/>';
        html += '<text x="' + (x + 21) + '" y="46" text-anchor="middle" font-size="24" font-weight="900" fill="#ea580c">?</text>';
      } else {
        html += '<g transform="translate(' + (x + 1) + ',18) scale(0.44)">' + fn(seq[i]).replace(/<\/?svg[^>]*>/g, '') + '</g>';
      }
    }
    html += '</svg>';
    return html;
  }

  window.MPM.registerUnit({
    id: 'practice-08',
    category: 'practice',
    number: 8,
    title: '規律配對與小屋秘密',
    subtitle: '循環配對與圖形規律',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#ffedd5"/>' +
        '<text x="50" y="64" text-anchor="middle" font-size="48">🏠</text>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1', type: 'drag-match',
            prompt: '水果循環配對（A＝🍊）：找出 B、C、D、F！',
            speakText: '看輸送帶的水果重複順序，找出 B、C、D、F 各是什麼水果。',
            sceneSvg: svgFruitBelt(),
            guideText: '👇 先點水果，再點 B / C / D / F 配對！',
            targets: [
              { id: 'B', label: 'B', accept: 'tomato' },
              { id: 'C', label: 'C', accept: 'banana' },
              { id: 'D', label: 'D', accept: 'berry' },
              { id: 'F', label: 'F', accept: 'apple' }
            ],
            items: [
              { id: 'apple', label: '蘋果', svg: svgFruitChip('🍎') },
              { id: 'banana', label: '香蕉', svg: svgFruitChip('🍌') },
              { id: 'tomato', label: '番茄', svg: svgFruitChip('🍅') },
              { id: 'berry', label: '草莓', svg: svgFruitChip('🍓') }
            ]
          },
          {
            id: 'p1-q2', type: 'choice', mark: '✓',
            prompt: '找規律：? 是哪個數字？',
            speakText: '1、0、6、4 一直重複，問號是誰？',
            sceneSvg: svgNumPattern(['1', '0', '6', '4', '1', '0', '6', '4', '1', '?', '6', '4', '1', '0']),
            answer: '0',
            options: [{ id: '4', text: '4' }, { id: '6', text: '6' }, { id: '0', text: '0' }, { id: '1', text: '1' }]
          },
          {
            id: 'p1-q3', type: 'choice', mark: '✓',
            prompt: '找規律：? 是哪個數字？',
            speakText: '5、7、7、2、4 一直重複，問號是誰？',
            sceneSvg: svgNumPattern(['5', '7', '7', '2', '4', '5', '7', '7', '2', '4', '5', '7', '7', '?', '4', '5']),
            answer: '2',
            options: [{ id: '7', text: '7' }, { id: '2', text: '2' }, { id: '4', text: '4' }, { id: '5', text: '5' }]
          },
          {
            id: 'p1-q4', type: 'choice', mark: '✓',
            prompt: '找規律：? 是哪個數字？',
            speakText: '3、1、9、3、6、1 一直重複，問號是誰？',
            sceneSvg: svgNumPattern(['3', '1', '9', '3', '6', '1', '3', '1', '9', '3', '?', '1', '3', '1']),
            answer: '6',
            options: [{ id: '1', text: '1' }, { id: '9', text: '9' }, { id: '3', text: '3' }, { id: '6', text: '6' }]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1', type: 'choice', mark: '✓',
            prompt: '🐰 兔子排隊：? 是哪隻？打 ✓',
            speakText: '看蝴蝶結、藍領結、垂耳朵的順序，問號是哪隻兔子？',
            sceneSvg: svgPatternStrip(svgRabbit, ['leftBow', 'blueTie', 'flop', 'leftBow', 'blueTie', 'flop', '?', 'blueTie', 'flop']),
            answer: 'leftBow',
            options: [
              { id: 'blueTie', svg: svgRabbit('blueTie') },
              { id: 'leftBow', svg: svgRabbit('leftBow') },
              { id: 'flop', svg: svgRabbit('flop') },
              { id: 'plain', svg: svgRabbit('plain') }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '🎄 聖誕樹排隊：? 是哪棵？打 ✓',
            speakText: '看聖誕樹的順序，問號是哪一棵？',
            sceneSvg: svgPatternStrip(svgTree, ['twoTier', 'threeTier', 'starTop', 'heartTop', '?', 'threeTier', 'starTop', 'heartTop']),
            answer: 'twoTier',
            options: [
              { id: 'twoTier', svg: svgTree('twoTier') },
              { id: 'threeTier', svg: svgTree('threeTier') },
              { id: 'starTop', svg: svgTree('starTop') },
              { id: 'heartTop', svg: svgTree('heartTop') }
            ]
          },
          {
            id: 'p2-q3', type: 'choice', mark: '✓',
            prompt: '圖形排隊：? 是哪個？打 ✓',
            speakText: '看圖形跟圓點的重複順序，問號是哪一個？',
            sceneSvg: svgPatternStrip(svgGeo, ['triDot', 'sq', 'cirDot', 'tri', 'sqDot', 'cir', 'triDot', '?', 'cirDot', 'tri', 'sqDot', 'cir']),
            answer: 'sq',
            options: [
              { id: 'tri', svg: svgGeo('tri') },
              { id: 'sqDot', svg: svgGeo('sqDot') },
              { id: 'cirDot', svg: svgGeo('cirDot') },
              { id: 'sq', svg: svgGeo('sq') }
            ]
          },
          {
            id: 'p2-q4', type: 'seq-fill',
            prompt: '→ 小屋排第幾個？（灰尖＋灰圓＝2）',
            speakText: '從左邊數，下面兩棟小屋各排在第幾個？',
            sceneSvg: svgHouseRow(false),
            keypad: ['1', '2', '3', '4', '5', '6', '7', '8'],
            items: [
              { text: '→', accent: true },
              { badgeSvg: svgHouseIcon('gTri', 'gCir'), text: '2' },
              { blankId: 'h5', answer: '5', label: '灰尖白方' },
              { blankId: 'h6', answer: '6', label: '白梯灰圓' }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '→ 第 9 棟小屋是哪個？打 ✓',
            speakText: '從左邊數到第 9 棟小屋，應該是哪一個？',
            sceneSvg: svgHouseRow(true),
            answer: 'wTrap_wSq',
            options: [
              { id: 'wTrap_gCir', svg: svgHouseIcon('wTrap', 'gCir') },
              { id: 'gTri_gSq', svg: svgHouseIcon('gTri', 'gSq') },
              { id: 'wTrap_wSq', svg: svgHouseIcon('wTrap', 'wSq') }
            ]
          },
          {
            id: 'p2-q6', type: 'choice', mark: '✓',
            prompt: '→ 第 11 棟小屋是哪個？打 ✓',
            speakText: '從左邊數到第 11 棟小屋，應該是哪一個？',
            sceneSvg: svgHouseRow(true),
            answer: 'gTri_gSq',
            options: [
              { id: 'wTrap_gCir', svg: svgHouseIcon('wTrap', 'gCir') },
              { id: 'gTri_gSq', svg: svgHouseIcon('gTri', 'gSq') },
              { id: 'wTrap_wSq', svg: svgHouseIcon('wTrap', 'wSq') }
            ]
          }
        ]
      }
    ]
  });
})();
