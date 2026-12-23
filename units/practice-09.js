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

  function imgTag(file, alt, cls) {
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="assets/day09/' + file + '" alt="' + alt + '" draggable="false" />';
  }

  function buildBalloonsExample() {
    return '<div class="day09-example-wrap">' +
      '<span class="day09-example-range">1～5?</span>' +
      imgTag('balloons-example.png', '氣球例題 3, 1, 5, 4, ?') +
      '<span class="day09-example-arrow">→</span>' +
      '<span class="day09-example-ans">？ ＝ 2</span>' +
    '</div>';
  }

  function buildHotAirExample() {
    return '<div class="day09-example-wrap">' +
      '<span class="day09-example-range">1～5?</span>' +
      imgTag('balloon-example.png', '熱氣球例題 1, 3, 2, 5 籃子 4') +
      '<span class="day09-example-arrow">→</span>' +
      '<span class="day09-example-ans">籃子 ＝ 4</span>' +
    '</div>';
  }

  function buildGridExample() {
    return '<div class="day09-grid-example">' +
      '<span class="day09-example-range">1～10?</span>' +
      imgTag('grid-yellow.png', '黃色九宮格 1,2,7,9,3,6,5,4,10', 'day09-grid-img') +
      '<span class="day09-example-arrow">→</span>' +
      imgTag('fingers-8.png', '8根手指', 'day09-finger-img') +
      '<span class="day09-example-ans">缺 8</span>' +
    '</div>';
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
            exampleSvg: buildBalloonsExample(),
            prompt: '1～8：摩天輪少了哪個數字？',
            speakText: '摩天輪上有 1 到 8，問號少了哪一個數字？',
            svg: imgTag('ferris-wheel.png', '1到8摩天輪找缺數'),
            answer: '5'
          },
          {
            id: 'p2-q2', type: 'numpad', maxDigits: 2,
            prompt: '1～10：書架少了哪個數字？',
            speakText: '彩色書架排了 1 到 10，問號是幾號書？',
            svg: imgTag('bookshelf.png', '1到10彩色書架找缺數'),
            answer: '7'
          },
          {
            id: 'p2-q3', type: 'numpad', maxDigits: 1,
            exampleSvg: buildHotAirExample(),
            prompt: '4～9：熱氣球少了哪個數字？',
            speakText: '熱氣球上有 4 到 9，籃子裡少了哪一個數字？',
            svg: imgTag('balloon-4to9.png', '4到9熱氣球找缺數'),
            answer: '6'
          },
          {
            id: 'p2-q4', type: 'seq-fill',
            prompt: '1～10：瓢蟲少了哪 4 個？（由小到大）',
            speakText: '瓢蟲上有 1 到 10，少了四個數字，請從小到大填進四個格子裡！',
            sceneSvg: imgTag('ladybugs.png', '1到10瓢蟲找缺數', 'day09-ladybug-img'),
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
            prompt: '1～10：九宮格少了哪個數字？配對手指！',
            speakText: '看每個九宮格少了 1 到 10 的哪一個數字，黃色格子缺 8 連到 8 根手指，幫藍色、綠色、粉紅格子配對正確的手指！',
            sceneSvg: buildGridExample(),
            guideText: '👇 先點下面手指圖，再點上面九宮格配對！',
            targets: [
              { id: 'blue', label: '藍格', svg: imgTag('grid-blue.png', '藍色九宮格', 'day09-grid-img'), accept: 'n3' },
              { id: 'green', label: '綠格', svg: imgTag('grid-green.png', '綠色九宮格', 'day09-grid-img'), accept: 'n4' },
              { id: 'pink', label: '粉格', svg: imgTag('grid-pink.png', '粉紅九宮格', 'day09-grid-img'), accept: 'n7' }
            ],
            items: [
              { id: 'n4', label: '4 根手指', svg: imgTag('fingers-4.png', '4根手指', 'day09-finger-img') },
              { id: 'n3', label: '3 根手指', svg: imgTag('fingers-3.png', '3根手指', 'day09-finger-img') },
              { id: 'n7', label: '7 根手指', svg: imgTag('fingers-7.png', '7根手指', 'day09-finger-img') }
            ]
          }
        ]
      }
    ]
  });
})();
