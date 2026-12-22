(function () {
  'use strict';

  function svgNumPattern(seq) {
    var len = seq.length;
    var boxW = len >= 14 ? 32 : 36;
    var gap = 4;
    var pad = 16;
    var totalW = len * boxW + (len - 1) * gap;
    var viewW = Math.max(480, totalW + pad * 2);
    var startX = (viewW - totalW) / 2;
    var html = '<svg viewBox="0 0 ' + viewW + ' 76" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="6" width="' + (viewW - 8) + '" height="64" rx="16" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    for (var i = 0; i < len; i++) {
      var x = startX + i * (boxW + gap);
      var isQ = seq[i] === '?';
      html += '<rect x="' + x + '" y="16" width="' + boxW + '" height="44" rx="8" fill="' + (isQ ? '#ffebc7' : '#ffffff') + '" stroke="' + (isQ ? '#d97b00' : '#cbb89b') + '" stroke-width="' + (isQ ? 3 : 2.5) + '" ' + (isQ ? 'stroke-dasharray="5 3"' : '') + '/>';
      html += '<text x="' + (x + boxW / 2) + '" y="46" text-anchor="middle" font-size="20" font-weight="900" fill="' + (isQ ? '#d97b00' : '#34291d') + '">' + seq[i] + '</text>';
    }
    html += '</svg>';
    return html;
  }

  function svgAnimalFace(kind) {
    if (kind === 'f1') {
      // Pointy cat ears smiling
      return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="18,34 26,12 40,28" fill="#fed7aa" stroke="#9a3412" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="72,34 64,12 50,28" fill="#fed7aa" stroke="#9a3412" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<circle cx="45" cy="48" r="28" fill="#ffedd5" stroke="#9a3412" stroke-width="4"/>' +
        '<circle cx="35" cy="44" r="3.5" fill="#431407"/><circle cx="55" cy="44" r="3.5" fill="#431407"/>' +
        '<path d="M35 58 Q45 66 55 58" fill="none" stroke="#431407" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (kind === 'f2') {
      // Round bear ears happy
      return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="24" cy="24" r="11" fill="#fde68a" stroke="#854d0e" stroke-width="3.5"/>' +
        '<circle cx="66" cy="24" r="11" fill="#fde68a" stroke="#854d0e" stroke-width="3.5"/>' +
        '<circle cx="45" cy="48" r="28" fill="#fef3c7" stroke="#854d0e" stroke-width="4"/>' +
        '<circle cx="35" cy="44" r="4" fill="#422006"/><circle cx="55" cy="44" r="4" fill="#422006"/>' +
        '<ellipse cx="45" cy="57" rx="10" ry="7" fill="#ffffff"/>' +
        '<circle cx="45" cy="54" r="3.5" fill="#422006"/>' +
        '</svg>';
    }
    if (kind === 'f3') {
      // Bunny long ears wink
      return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
        '<ellipse cx="32" cy="18" rx="7" ry="15" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>' +
        '<ellipse cx="58" cy="18" rx="7" ry="15" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>' +
        '<circle cx="45" cy="50" r="26" fill="#fce7f3" stroke="#9d174d" stroke-width="4"/>' +
        '<circle cx="35" cy="47" r="3.5" fill="#500724"/>' +
        '<path d="M51 47 L59 47" stroke="#500724" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M38 60 Q45 66 52 60" fill="none" stroke="#500724" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>';
    }
    // f4: Round frog eyes
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="28" cy="28" r="10" fill="#bbf7d0" stroke="#166534" stroke-width="3.5"/>' +
      '<circle cx="62" cy="28" r="10" fill="#bbf7d0" stroke="#166534" stroke-width="3.5"/>' +
      '<circle cx="28" cy="28" r="4" fill="#14532d"/><circle cx="62" cy="28" r="4" fill="#14532d"/>' +
      '<ellipse cx="45" cy="52" rx="30" ry="24" fill="#dcfce7" stroke="#166534" stroke-width="4"/>' +
      '<path d="M32 54 Q45 66 58 54" fill="none" stroke="#14532d" stroke-width="3.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function svgMoodFace(kind) {
    if (kind === 'happy') {
      return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="45" cy="45" r="30" fill="#fef08a" stroke="#854d0e" stroke-width="4"/>' +
        '<circle cx="34" cy="39" r="4" fill="#422006"/><circle cx="56" cy="39" r="4" fill="#422006"/>' +
        '<path d="M30 52 Q45 68 60 52" fill="none" stroke="#422006" stroke-width="4" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (kind === 'sad') {
      return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="45" cy="45" r="30" fill="#bae6fd" stroke="#075985" stroke-width="4"/>' +
        '<circle cx="34" cy="39" r="4" fill="#082f49"/><circle cx="56" cy="39" r="4" fill="#082f49"/>' +
        '<path d="M30 62 Q45 48 60 62" fill="none" stroke="#082f49" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="30" cy="49" r="3.5" fill="#0284c7"/>' +
        '</svg>';
    }
    if (kind === 'flower') {
      return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="45" cy="45" r="30" fill="#fbcfe8" stroke="#9d174d" stroke-width="4"/>' +
        '<circle cx="64" cy="22" r="9" fill="#facc15" stroke="#9d174d" stroke-width="2.5"/>' +
        '<circle cx="34" cy="40" r="4" fill="#500724"/><circle cx="56" cy="40" r="4" fill="#500724"/>' +
        '<rect x="33" y="54" width="24" height="10" rx="5" fill="#ffffff" stroke="#500724" stroke-width="2.5"/>' +
        '</svg>';
    }
    // surprise
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="45" cy="45" r="30" fill="#e9d5ff" stroke="#6b21a8" stroke-width="4"/>' +
      '<circle cx="34" cy="38" r="4" fill="#3b0764"/><circle cx="56" cy="38" r="4" fill="#3b0764"/>' +
      '<circle cx="45" cy="58" r="8" fill="#ffffff" stroke="#3b0764" stroke-width="3"/>' +
      '</svg>';
  }

  function svgIconSeq(fn, seq) {
    var step = 54;
    var pad = 18;
    var viewW = Math.max(460, seq.length * step + pad * 2);
    var startX = (viewW - seq.length * step) / 2;
    var html = '<svg viewBox="0 0 ' + viewW + ' 82" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="' + (viewW - 12) + '" height="70" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    for (var i = 0; i < seq.length; i++) {
      var x = startX + i * step;
      if (seq[i] === '?') {
        html += '<rect x="' + (x + 4) + '" y="18" width="46" height="46" rx="12" fill="#ffebc7" stroke="#d97b00" stroke-width="3.5" stroke-dasharray="5 3"/>';
        html += '<text x="' + (x + 27) + '" y="50" text-anchor="middle" font-size="28" font-weight="900" fill="#d97b00">?</text>';
      } else {
        html += '<g transform="translate(' + (x + 2) + ',16) scale(0.55)">' + fn(seq[i]).replace(/<\/?svg[^>]*>/g, '') + '</g>';
      }
    }
    html += '</svg>';
    return html;
  }

  function svgSushiLegend() {
    var items = [
      { n: '1', label: '玉子燒', color: '#fde047', stripe: '#3c3228' },
      { n: '2', label: '鮭魚', color: '#fb923c', stripe: '#fff7ed' },
      { n: '3', label: '鮪魚', color: '#f87171', stripe: '#fecaca' },
      { n: '4', label: '鮮蝦', color: '#fda4af', stripe: '#dc2626' },
      { n: '5', label: '海苔捲', color: '#1f2937', stripe: '#fb923c' }
    ];
    var html = '<svg viewBox="0 0 540 165" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="528" height="153" rx="20" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    // Top row: Legend 1-5
    for (var i = 0; i < items.length; i++) {
      var x = 22 + i * 102;
      html += '<rect x="' + x + '" y="16" width="90" height="62" rx="14" fill="#ffffff" stroke="#d9cbb1" stroke-width="2.5"/>';
      html += '<rect x="' + (x + 8) + '" y="24" width="26" height="26" rx="7" fill="#1f2937"/>';
      html += '<text x="' + (x + 21) + '" y="44" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff">' + items[i].n + '</text>';
      html += '<ellipse cx="' + (x + 62) + '" cy="38" rx="18" ry="11" fill="#ffffff" stroke="#6b7280" stroke-width="2"/>';
      html += '<ellipse cx="' + (x + 62) + '" cy="34" rx="16" ry="8" fill="' + items[i].color + '" stroke="#3c3228" stroke-width="1.8"/>';
      html += '<text x="' + (x + 45) + '" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#574838">' + items[i].label + '</text>';
    }
    // Bottom conveyor strip matching verified order A=5, B=1, C=2, D=4, E=3
    html += '<rect x="18" y="92" width="504" height="54" rx="27" fill="#e5e7eb" stroke="#9ca3af" stroke-width="3"/>';
    var belt = [
      { t: '5', lbl: 'A=5', hi: '#dcfce7', bd: '#2ea44f' },
      { t: '1', lbl: 'B=?', hi: '#fef08a', bd: '#ea580c' },
      { t: '2', lbl: 'C=?', hi: '#fef08a', bd: '#ea580c' },
      { t: '3', lbl: 'E=?', hi: '#fef08a', bd: '#ea580c' },
      { t: '4', lbl: 'D=?', hi: '#fef08a', bd: '#ea580c' }
    ];
    for (var j = 0; j < belt.length; j++) {
      var bx = 38 + j * 98;
      html += '<rect x="' + bx + '" y="102" width="76" height="34" rx="10" fill="' + belt[j].hi + '" stroke="' + belt[j].bd + '" stroke-width="3"/>';
      html += '<text x="' + (bx + 38) + '" y="125" text-anchor="middle" font-size="18" font-weight="900" fill="#1f2937">' + belt[j].lbl + '</text>';
      if (j < belt.length - 1) {
        html += '<text x="' + (bx + 87) + '" y="126" text-anchor="middle" font-size="18" font-weight="900" fill="#4b5563">→</text>';
      }
    }
    html += '</svg>';
    return html;
  }

  function svgFruitLine(target) {
    var seq = ['🍎', '🍌', '🍍', '🍎', '🍎', '🍌', '🍍', '🍎', '🍎', 'A', '🍍', '🍎', 'B', '🍌', '🍍', '🍎', 'C', '🍌', '🍍'];
    var step = 28;
    var viewW = 560;
    var startX = (viewW - seq.length * step) / 2;
    var html = '<svg viewBox="0 0 ' + viewW + ' 92" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="8" width="' + (viewW - 12) + '" height="76" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    for (var i = 0; i < seq.length; i++) {
      var x = startX + i * step + step / 2;
      var ch = seq[i];
      if (ch === 'A' || ch === 'B' || ch === 'C') {
        var isTarget = ch === target;
        html += '<circle cx="' + x + '" cy="46" r="14" fill="' + (isTarget ? '#fef08a' : '#e0f2fe') + '" stroke="' + (isTarget ? '#ea580c' : '#2563eb') + '" stroke-width="3"/>';
        html += '<text x="' + x + '" y="52" text-anchor="middle" font-size="16" font-weight="900" fill="#1f2937">' + ch + '</text>';
      } else {
        html += '<text x="' + x + '" y="54" text-anchor="middle" font-size="22">' + ch + '</text>';
      }
    }
    html += '<text x="280" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#6e5c49">A ＝ 🍌  ｜  ' + target + ' ＝ ?</text>';
    html += '</svg>';
    return html;
  }

  window.MPM.registerUnit({
    id: 'practice-07',
    category: 'practice',
    number: 7,
    title: '規律接龍與迴轉壽司',
    subtitle: '數字與圖案循環',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#fee2e2"/>' +
        '<text x="50" y="64" text-anchor="middle" font-size="48">🍣</text>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1', type: 'choice', mark: '✓',
            prompt: '找出規律：最後 3 個數字是？',
            speakText: '2、4、7、9 一直重複，問號裡是哪三個數字？',
            sceneSvg: svgNumPattern(['2', '4', '7', '9', '2', '4', '7', '9', '2', '4', '?', '?', '?']),
            answer: '7,9,2',
            options: [
              { id: '2,4,7', text: '2, 4, 7' },
              { id: '7,9,2', text: '7, 9, 2' },
              { id: '4,7,9', text: '4, 7, 9' },
              { id: '9,2,4', text: '9, 2, 4' }
            ]
          },
          {
            id: 'p1-q2', type: 'choice', mark: '✓',
            prompt: '找出規律：最後 3 個數字是？',
            speakText: '5、3、9、5 一直重複，問號裡是哪三個數字？',
            sceneSvg: svgNumPattern(['5', '3', '9', '5', '5', '3', '9', '5', '5', '3', '?', '?', '?']),
            answer: '9,5,5',
            options: [
              { id: '9,5,5', text: '9, 5, 5' },
              { id: '3,9,5', text: '3, 9, 5' },
              { id: '5,3,9', text: '5, 3, 9' },
              { id: '3,5,9', text: '3, 5, 9' }
            ]
          },
          {
            id: 'p1-q3', type: 'choice', mark: '✓',
            prompt: '找出規律：最後 3 個數字是？',
            speakText: '3、6、3、8 一直重複，問號裡是哪三個數字？',
            sceneSvg: svgNumPattern(['3', '6', '3', '8', '3', '6', '3', '8', '3', '6', '?', '?', '?']),
            answer: '3,8,3',
            options: [
              { id: '6,3,8', text: '6, 3, 8' },
              { id: '6,8,3', text: '6, 8, 3' },
              { id: '3,8,3', text: '3, 8, 3' },
              { id: '3,6,3', text: '3, 6, 3' }
            ]
          },
          {
            id: 'p1-q4', type: 'choice', mark: '✓',
            prompt: '找出規律：最後 3 個數字是？',
            speakText: '7、4、4、9 一直重複，問號裡是哪三個數字？',
            sceneSvg: svgNumPattern(['7', '4', '4', '9', '7', '4', '4', '9', '7', '4', '?', '?', '?']),
            answer: '4,9,7',
            options: [
              { id: '4,9,4', text: '4, 9, 4' },
              { id: '4,4,9', text: '4, 4, 9' },
              { id: '7,4,4', text: '7, 4, 4' },
              { id: '4,9,7', text: '4, 9, 7' }
            ]
          },
          {
            id: 'p1-q5', type: 'choice', mark: '✓',
            prompt: '找出規律：最後 3 個數字是？',
            speakText: '6、9、3、9 一直重複，問號裡是哪三個數字？',
            sceneSvg: svgNumPattern(['6', '9', '3', '9', '6', '9', '3', '9', '6', '9', '?', '?', '?']),
            answer: '3,9,6',
            options: [
              { id: '6,9,3', text: '6, 9, 3' },
              { id: '3,9,6', text: '3, 9, 6' },
              { id: '9,3,9', text: '9, 3, 9' },
              { id: '9,6,9', text: '9, 6, 9' }
            ]
          },
          {
            id: 'p1-q6', type: 'choice', mark: '✓',
            prompt: '中間 2 個空格是？',
            speakText: '2、6、7、5 一直重複，中間兩個問號是誰？',
            sceneSvg: svgNumPattern(['2', '6', '7', '5', '2', '6', '7', '5', '2', '6', '7', '?', '?', '6', '7']),
            answer: '5,2',
            options: [
              { id: '2,6', text: '2, 6' },
              { id: '5,2', text: '5, 2' },
              { id: '7,5', text: '7, 5' },
              { id: '6,7', text: '6, 7' }
            ]
          },
          {
            id: 'p1-q7', type: 'choice', mark: '✓',
            prompt: '中間 2 個空格是？',
            speakText: '3、1、6、4 一直重複，中間兩個問號是誰？',
            sceneSvg: svgNumPattern(['3', '1', '6', '4', '3', '1', '6', '4', '?', '?', '6', '4', '3', '1', '6']),
            answer: '3,1',
            options: [
              { id: '4,3', text: '4, 3' },
              { id: '1,6', text: '1, 6' },
              { id: '3,1', text: '3, 1' },
              { id: '6,4', text: '6, 4' }
            ]
          },
          {
            id: 'p1-q8', type: 'choice', mark: '✓',
            prompt: '中間 3 個空格是？',
            speakText: '1、6、7、5、4 一直重複，問號裡是哪三個數字？',
            sceneSvg: svgNumPattern(['1', '6', '7', '5', '4', '?', '?', '?', '5', '4', '1', '6', '7', '5', '4', '1']),
            answer: '1,6,7',
            options: [
              { id: '7,4,5', text: '7, 4, 5' },
              { id: '4,1,6', text: '4, 1, 6' },
              { id: '1,6,7', text: '1, 6, 7' },
              { id: '5,4,1', text: '5, 4, 1' }
            ]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1', type: 'choice', mark: '✓',
            prompt: '? 是哪隻可愛動物？打 ✓',
            speakText: '看動物臉的重複順序，問號是哪一隻？',
            sceneSvg: svgIconSeq(svgAnimalFace, ['f1', 'f2', 'f3', 'f4', 'f1', '?', 'f3', 'f4']),
            answer: 'f2',
            options: [
              { id: 'f1', svg: svgAnimalFace('f1') },
              { id: 'f2', svg: svgAnimalFace('f2') },
              { id: 'f3', svg: svgAnimalFace('f3') },
              { id: 'f4', svg: svgAnimalFace('f4') }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '? 是哪個表情？打 ✓',
            speakText: '看開心、哭臉、小花臉的順序，問號是哪一個？',
            sceneSvg: svgIconSeq(svgMoodFace, ['happy', 'sad', 'flower', 'happy', 'sad', 'flower', 'happy', '?', 'flower']),
            answer: 'sad',
            options: [
              { id: 'happy', svg: svgMoodFace('happy') },
              { id: 'sad', svg: svgMoodFace('sad') },
              { id: 'flower', svg: svgMoodFace('flower') },
              { id: 'surprise', svg: svgMoodFace('surprise') }
            ]
          },
          {
            id: 'p2-q3', type: 'seq-fill',
            prompt: '🍣 迴轉壽司：A＝5，填好 B、C、D、E！',
            speakText: '看壽司編號 1 到 5，填上 B、C、D、E 是幾號壽司。',
            sceneSvg: svgSushiLegend(),
            keypad: ['1', '2', '3', '4', '5'],
            items: [
              { text: 'A=5', accent: true },
              { blankId: 'B', answer: '1', label: 'B' },
              { blankId: 'C', answer: '2', label: 'C' },
              { blankId: 'D', answer: '4', label: 'D' },
              { blankId: 'E', answer: '3', label: 'E' }
            ]
          },
          {
            id: 'p2-q4', type: 'choice', mark: '✓',
            prompt: '水果排隊：B 是哪個？打 ✓',
            speakText: '看水果循環的順序，B 是什麼水果？',
            sceneSvg: svgFruitLine('B'),
            answer: 'apple',
            options: [
              { id: 'apple', text: '🍎', label: '蘋果' },
              { id: 'banana', text: '🍌', label: '香蕉' },
              { id: 'pineapple', text: '🍍', label: '鳳梨' }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '水果排隊：C 是哪個？打 ✓',
            speakText: '再看一次水果循環的順序，C 是什麼水果？',
            sceneSvg: svgFruitLine('C'),
            answer: 'apple',
            options: [
              { id: 'banana', text: '🍌', label: '香蕉' },
              { id: 'apple', text: '🍎', label: '蘋果' },
              { id: 'pineapple', text: '🍍', label: '鳳梨' }
            ]
          }
        ]
      }
    ]
  });
})();
