(function () {
  'use strict';

  var KEYS_1_9 = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  function svgShapeLine(kind, mode) {
    if (kind === 'circle') {
      var line = '';
      if (mode === 'h') line = '<line x1="20" y1="50" x2="80" y2="50" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      else if (mode === 'v') line = '<line x1="50" y1="20" x2="50" y2="80" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      else if (mode === 's1') line = '<line x1="28" y1="28" x2="72" y2="72" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      else line = '<line x1="72" y1="28" x2="28" y2="72" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="50" cy="50" r="32" fill="#e0f2fe" stroke="#0369a1" stroke-width="5"/>' + line + '</svg>';
    }
    if (kind === 'hex') {
      var hline = '';
      if (mode === 'h') hline = '<line x1="22" y1="50" x2="78" y2="50" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      else if (mode === 's1') hline = '<line x1="30" y1="26" x2="70" y2="74" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      else if (mode === 's2') hline = '<line x1="70" y1="26" x2="30" y2="74" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      else hline = '<line x1="50" y1="20" x2="50" y2="80" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>';
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="50,16 80,33 80,67 50,84 20,67 20,33" fill="#ffedd5" stroke="#c2410c" stroke-width="5" stroke-linejoin="round"/>' + hline + '</svg>';
    }
    // 3-square L-shape rotating 90 deg CW: bl (└), tl (┌), tr (┐), br (┘)
    var squares = {
      bl: [[22, 22], [22, 52], [52, 52]],
      tl: [[22, 22], [52, 22], [22, 52]],
      tr: [[22, 22], [52, 22], [52, 52]],
      br: [[52, 22], [22, 52], [52, 52]]
    }[mode];
    var rects = squares.map(function (p) {
      return '<rect x="' + p[0] + '" y="' + p[1] + '" width="28" height="28" rx="4" fill="#c4b5fd" stroke="#4c1d95" stroke-width="4"/>';
    }).join('');
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + rects + '</svg>';
  }

  function svgPatternRow(kind, seq) {
    var step = 62;
    var pad = 22;
    var viewW = Math.max(460, seq.length * step + pad * 2);
    var startX = (viewW - seq.length * step) / 2;
    var html = '<svg viewBox="0 0 ' + viewW + ' 88" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="6" y="6" width="' + (viewW - 12) + '" height="76" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    for (var i = 0; i < seq.length; i++) {
      var x = startX + i * step;
      if (seq[i] === '?') {
        html += '<rect x="' + (x + 6) + '" y="19" width="50" height="50" rx="12" fill="#ffebc7" stroke="#d97b00" stroke-width="3.5" stroke-dasharray="6 4"/>';
        html += '<text x="' + (x + 31) + '" y="53" text-anchor="middle" font-size="30" font-weight="900" fill="#d97b00">?</text>';
      } else {
        html += '<g transform="translate(' + (x + 3) + ',16) scale(0.56)">' + svgShapeLine(kind, seq[i]).replace(/<\/?svg[^>]*>/g, '') + '</g>';
      }
    }
    html += '</svg>';
    return html;
  }

  function svgNumPattern(seq) {
    var len = seq.length;
    var boxW = len >= 12 ? 34 : 42;
    var gap = len >= 12 ? 4 : 6;
    var pad = 16;
    var totalW = len * boxW + (len - 1) * gap;
    var viewW = Math.max(480, totalW + pad * 2);
    var startX = (viewW - totalW) / 2;
    var html = '<svg viewBox="0 0 ' + viewW + ' 76" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="6" width="' + (viewW - 8) + '" height="64" rx="16" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>';
    for (var i = 0; i < len; i++) {
      var x = startX + i * (boxW + gap);
      var isQ = seq[i] === '?';
      html += '<rect x="' + x + '" y="16" width="' + boxW + '" height="44" rx="8" fill="' + (isQ ? '#ffebc7' : '#ffffff') + '" stroke="' + (isQ ? '#d97b00' : '#cbb89b') + '" stroke-width="2.5"/>';
      html += '<text x="' + (x + boxW / 2) + '" y="46" text-anchor="middle" font-size="' + (len >= 12 ? 19 : 22) + '" font-weight="900" fill="' + (isQ ? '#d97b00' : '#34291d') + '">' + seq[i] + '</text>';
    }
    html += '</svg>';
    return html;
  }

  function seqItems(arr, blankMap) {
    return arr.map(function (v, idx) {
      if (blankMap && blankMap[idx] !== undefined) {
        return { blankId: 'b' + idx, answer: String(blankMap[idx]) };
      }
      return { text: String(v) };
    });
  }

  window.MPM.registerUnit({
    id: 'practice-06',
    category: 'practice',
    number: 6,
    title: '找規律大挑戰',
    subtitle: '圖形與數字規律',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#dcfce7"/>' +
        '<circle cx="34" cy="36" r="14" fill="#ff9f1c" stroke="#3c3228" stroke-width="3"/>' +
        '<rect x="54" y="22" width="26" height="26" rx="6" fill="#4dabf7" stroke="#3c3228" stroke-width="3"/>' +
        '<rect x="20" y="54" width="26" height="26" rx="6" fill="#4dabf7" stroke="#3c3228" stroke-width="3"/>' +
        '<circle cx="67" cy="67" r="14" fill="#ff9f1c" stroke="#3c3228" stroke-width="3"/>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1',
            type: 'choice',
            mark: '✓',
            prompt: '下一個圓圈應該是哪一個？打 ✓',
            speakText: '看一看線的方向規律，問號裡面是哪一個？',
            sceneSvg: svgPatternRow('circle', ['h', 'v', 'h', 'v', 'h', '?']),
            answer: 'v',
            options: [
              { id: 'h', label: '', svg: svgShapeLine('circle', 'h') },
              { id: 's1', label: '', svg: svgShapeLine('circle', 's1') },
              { id: 's2', label: '', svg: svgShapeLine('circle', 's2') },
              { id: 'v', label: '', svg: svgShapeLine('circle', 'v') }
            ]
          },
          {
            id: 'p1-q2',
            type: 'choice',
            mark: '✓',
            prompt: '下一個六邊形應該是哪一個？打 ✓',
            speakText: '看六邊形裡的線怎麼轉，問號裡面是哪一個？',
            sceneSvg: svgPatternRow('hex', ['s2', 'h', 's1', 's2', 'h', 's1', '?']),
            answer: 's2',
            options: [
              { id: 's2', label: '', svg: svgShapeLine('hex', 's2') },
              { id: 'h', label: '', svg: svgShapeLine('hex', 'h') },
              { id: 's1', label: '', svg: svgShapeLine('hex', 's1') },
              { id: 'v', label: '', svg: svgShapeLine('hex', 'v') }
            ]
          },
          {
            id: 'p1-q3',
            type: 'choice',
            mark: '✓',
            prompt: '下一個積木轉到哪裡？打 ✓',
            speakText: '看積木怎麼順時針旋轉，問號裡面是哪一個？',
            sceneSvg: svgPatternRow('lshape', ['bl', 'tl', 'tr', 'br', 'bl', 'tl', 'tr', '?']),
            answer: 'br',
            options: [
              { id: 'bl', label: '', svg: svgShapeLine('lshape', 'bl') },
              { id: 'tl', label: '', svg: svgShapeLine('lshape', 'tl') },
              { id: 'tr', label: '', svg: svgShapeLine('lshape', 'tr') },
              { id: 'br', label: '', svg: svgShapeLine('lshape', 'br') }
            ]
          },
          {
            id: 'p1-q4',
            type: 'numpad',
            maxDigits: 2,
            prompt: '每次＋2：空格裡要填什麼？',
            speakText: '5、7、9、11，空格裡要填什麼數字呢？',
            svg: svgNumPattern(['5', '7', '9', '11', '?', '15', '17']),
            answer: '13'
          },
          {
            id: 'p1-q5',
            type: 'seq-fill',
            prompt: '每次＋3：把空格填好！',
            speakText: '2、5、8，接著每次加三，請填上兩個空格。',
            keypad: ['9', '10', '11', '12', '13', '14', '15', '16'],
            items: seqItems([2, 5, 8, '?', '?', 17, 20, 23], { 3: 11, 4: 14 })
          },
          {
            id: 'p1-q6',
            type: 'seq-fill',
            prompt: '＋2、＋1 輪流：把空格填好！',
            speakText: '1、3、4、6、7、9、10，請填上兩個空格。',
            keypad: ['11', '12', '13', '14', '15', '16'],
            items: seqItems([1, 3, 4, 6, 7, 9, 10, '?', 13, '?', 16], { 7: 12, 9: 15 })
          },
          {
            id: 'p1-q7',
            type: 'numpad',
            maxDigits: 1,
            prompt: '2、8、3 一直重複，問號是誰？',
            speakText: '2、8、3 一直重複，問號裡是幾？',
            svg: svgNumPattern(['2', '8', '3', '2', '8', '3', '2', '8', '3', '2', '?', '3', '2']),
            answer: '8'
          },
          {
            id: 'p1-q8',
            type: 'seq-fill',
            prompt: '6、9、1、2 一直重複：填空格！',
            speakText: '6、9、1、2 一直重複，請填上兩個空格。',
            keypad: KEYS_1_9,
            items: seqItems([6, 9, 1, 2, 6, 9, 1, 2, '?', 9, 1, '?', 6, 9, 1], { 8: 6, 11: 2 })
          },
          {
            id: 'p1-q9',
            type: 'seq-fill',
            prompt: '4、3、3、8、7 重複：填空格！',
            speakText: '看後面的 4、3、3、8、7，把前面的空格填好。',
            keypad: KEYS_1_9,
            items: seqItems([4, 3, '?', 8, '?', 4, 3, 3, 8, 7, 4], { 2: 3, 4: 7 })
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
            prompt: '找規律：最後兩個數字是？',
            speakText: '1、2、3、4 一直重複，最後兩個數字是誰？',
            sceneSvg: svgNumPattern(['1', '2', '3', '4', '1', '2', '3', '4', '1', '2', '3', '4', '?', '?']),
            answer: '1,2',
            options: [
              { id: '2,4', text: '2, 4', label: '' },
              { id: '1,2', text: '1, 2', label: '' },
              { id: '3,4', text: '3, 4', label: '' },
              { id: '2,3', text: '2, 3', label: '' }
            ]
          },
          {
            id: 'p2-q2',
            type: 'choice',
            mark: '✓',
            prompt: '找規律：最後兩個數字是？',
            speakText: '1、2、1、2、3 一直重複，最後兩個數字是誰？',
            sceneSvg: svgNumPattern(['1', '2', '1', '2', '3', '1', '2', '1', '2', '3', '1', '2', '?', '?']),
            answer: '1,2',
            options: [
              { id: '1,2', text: '1, 2', label: '' },
              { id: '2,1', text: '2, 1', label: '' },
              { id: '3,1', text: '3, 1', label: '' },
              { id: '3,2', text: '3, 2', label: '' }
            ]
          },
          {
            id: 'p2-q3',
            type: 'choice',
            mark: '✓',
            prompt: '找規律：最後兩個數字是？',
            speakText: '1、2、3、4、4 一直重複，最後兩個數字是誰？',
            sceneSvg: svgNumPattern(['1', '2', '3', '4', '4', '1', '2', '3', '4', '4', '1', '2', '?', '?']),
            answer: '3,4',
            options: [
              { id: '4,3', text: '4, 3', label: '' },
              { id: '4,1', text: '4, 1', label: '' },
              { id: '1,4', text: '1, 4', label: '' },
              { id: '3,4', text: '3, 4', label: '' }
            ]
          },
          {
            id: 'p2-q4',
            type: 'choice',
            mark: '✓',
            prompt: '找規律：最後兩個數字是？',
            speakText: '1、2、1、3、2 一直重複，最後兩個數字是誰？',
            sceneSvg: svgNumPattern(['1', '2', '1', '3', '2', '1', '2', '1', '3', '2', '1', '2', '?', '?']),
            answer: '1,3',
            options: [
              { id: '2,1', text: '2, 1', label: '' },
              { id: '3,1', text: '3, 1', label: '' },
              { id: '1,3', text: '1, 3', label: '' },
              { id: '2,3', text: '2, 3', label: '' }
            ]
          },
          {
            id: 'p2-q5',
            type: 'choice',
            mark: '✓',
            prompt: '找規律：最後兩個數字是？',
            speakText: '3、1、2 一直重複，最後兩個數字是誰？',
            sceneSvg: svgNumPattern(['3', '1', '2', '3', '1', '2', '3', '1', '2', '3', '1', '2', '?', '?']),
            answer: '3,1',
            options: [
              { id: '2,3', text: '2, 3', label: '' },
              { id: '3,1', text: '3, 1', label: '' },
              { id: '1,3', text: '1, 3', label: '' },
              { id: '2,1', text: '2, 1', label: '' }
            ]
          },
          {
            id: 'p2-q6',
            type: 'numpad',
            maxDigits: 1,
            prompt: '1、5、2 一直重複，問號是誰？',
            speakText: '1、5、2 一直重複，問號裡面是幾？',
            svg: svgNumPattern(['1', '5', '2', '1', '5', '2', '1', '5', '2', '1', '?', '2']),
            answer: '5'
          },
          {
            id: 'p2-q7',
            type: 'seq-fill',
            prompt: '4、8、3、1 重複：填好兩個空格！',
            speakText: '4、8、3、1 一直重複，請填上最後兩個空格。',
            keypad: KEYS_1_9,
            items: seqItems([4, 8, 3, 1, 4, 8, 3, 1, 4, 8, '?', '?'], { 10: 3, 11: 1 })
          },
          {
            id: 'p2-q8',
            type: 'seq-fill',
            prompt: '6、5、2、1 重複：填好兩個空格！',
            speakText: '6、5、2、1 一直重複，請填上兩個空格。',
            keypad: KEYS_1_9,
            items: seqItems([6, 5, 2, 1, 6, 5, 2, 1, 6, 5, '?', 1, 6, '?', 2, 1], { 10: 2, 13: 5 })
          }
        ]
      }
    ]
  });
})();
