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

  function imgTag(file, alt) {
    return '<img src="assets/day07/' + file + '" alt="' + alt + '" draggable="false" />';
  }

  function buildPigSeq(seq) {
    var map = {
      'left-patch': { file: 'pig-left-patch.png', alt: '左眼罩小豬' },
      'white-eyes': { file: 'pig-white-eyes.png', alt: '白眼小豬' },
      'normal': { file: 'pig-normal.png', alt: '黑眼小豬' },
      'right-patch': { file: 'pig-right-patch.png', alt: '右眼罩小豬' }
    };
    var html = '<div class="day07-seq-strip is-pink">';
    for (var i = 0; i < seq.length; i++) {
      var k = seq[i];
      if (k === '?') {
        html += '<div class="day07-seq-item"><span class="day07-q-badge">?</span></div>';
      } else {
        html += '<div class="day07-seq-item">' + imgTag(map[k].file, map[k].alt) + '</div>';
      }
    }
    html += '<span class="day07-dots">⋯</span></div>';
    return html;
  }

  function buildFaceSeq(seq) {
    var map = {
      'sad': { file: 'face-sad.png', alt: '難過臉' },
      'bow': { file: 'face-bow.png', alt: '蝴蝶結笑臉' },
      'flower': { file: 'face-flower.png', alt: '小花笑臉' },
      'smile': { file: 'face-smile.png', alt: '微笑臉' }
    };
    var html = '<div class="day07-seq-strip is-yellow is-dense">';
    for (var i = 0; i < seq.length; i++) {
      var k = seq[i];
      if (k === '?') {
        html += '<div class="day07-seq-item"><span class="day07-q-badge">?</span></div>';
      } else {
        html += '<div class="day07-seq-item">' + imgTag(map[k].file, map[k].alt) + '</div>';
      }
    }
    html += '<span class="day07-dots">⋯</span></div>';
    return html;
  }

  function buildSushiScene() {
    var rows = [
      { n: '4', file: 'sushi-4.png', alt: '鮮蝦壽司' },
      { n: '1', file: 'sushi-1.png', alt: '鮭魚壽司' },
      { n: '5', file: 'sushi-5.png', alt: '白身魚壽司' },
      { n: '2', file: 'sushi-2.png', alt: '炙燒壽司' },
      { n: '3', file: 'sushi-3.png', alt: '玉子燒壽司' }
    ];
    var html = '<div class="day07-sushi-scene">';
    html += '<img class="day07-sushi-belt" src="assets/day07/sushi-belt.png" alt="迴轉壽司輸送帶" draggable="false" />';
    html += '<div class="day07-sushi-legend">';
    for (var i = 0; i < rows.length; i++) {
      html += '<div class="day07-sushi-row">' +
        '<span class="day07-sushi-num">' + rows[i].n + '</span>' +
        imgTag(rows[i].file, rows[i].alt) +
        '</div>';
    }
    html += '</div></div>';
    return html;
  }

  function buildFruitLine(target) {
    var seq = [
      'apple', 'banana', 'pineapple',
      'apple', 'apple', 'banana', 'pineapple',
      'apple', 'apple', 'A', 'pineapple',
      'apple', 'B', 'banana', 'pineapple',
      'apple', 'C', 'banana', 'pineapple'
    ];
    var map = {
      'apple': { file: 'fruit-apple.png', alt: '蘋果' },
      'banana': { file: 'fruit-banana.png', alt: '香蕉' },
      'pineapple': { file: 'fruit-pineapple.png', alt: '鳳梨' }
    };
    var html = '<div class="day07-fruit-scene">';
    html += '<div class="day07-seq-strip is-fruit">';
    for (var i = 0; i < seq.length; i++) {
      var k = seq[i];
      if (k === 'A' || k === 'B' || k === 'C') {
        var cls = 'day07-fruit-badge' + (k === target ? ' is-target' : '');
        html += '<div class="day07-seq-item"><span class="' + cls + '">' + k + '</span></div>';
      } else {
        html += '<div class="day07-seq-item">' + imgTag(map[k].file, map[k].alt) + '</div>';
      }
    }
    html += '<span class="day07-dots">⋯</span></div>';
    html += '<div class="day07-fruit-example">' +
      '<span>A ＝</span>' + imgTag('fruit-banana.png', '香蕉') +
      '<span class="day07-fruit-sep">｜</span>' +
      '<span>' + target + ' ＝ ？</span>' +
      '</div>';
    html += '</div>';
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
            prompt: '？ 是哪隻小豬？打 ✓',
            speakText: '看小豬排隊的順序，問號是哪一隻小豬？',
            sceneSvg: buildPigSeq(['left-patch', 'white-eyes', 'normal', 'left-patch', 'white-eyes', 'normal', '?', 'white-eyes', 'normal', 'left-patch']),
            answer: 'left-patch',
            options: [
              { id: 'normal', svg: imgTag('pig-normal.png', '黑眼小豬') },
              { id: 'white-eyes', svg: imgTag('pig-white-eyes.png', '白眼小豬') },
              { id: 'left-patch', svg: imgTag('pig-left-patch.png', '左眼罩小豬') },
              { id: 'right-patch', svg: imgTag('pig-right-patch.png', '右眼罩小豬') }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '？ 是哪個笑臉？打 ✓',
            speakText: '看笑臉排隊的順序，問號是哪一個？',
            sceneSvg: buildFaceSeq(['sad', 'bow', 'flower', 'smile', 'sad', 'bow', 'flower', 'smile', 'sad', '?', 'flower', 'smile', 'sad', 'bow']),
            answer: 'bow',
            options: [
              { id: 'sad', svg: imgTag('face-sad.png', '難過臉') },
              { id: 'bow', svg: imgTag('face-bow.png', '蝴蝶結笑臉') },
              { id: 'flower', svg: imgTag('face-flower.png', '小花笑臉') },
              { id: 'smile', svg: imgTag('face-smile.png', '微笑臉') }
            ]
          },
          {
            id: 'p2-q3', type: 'seq-fill',
            prompt: '迴轉壽司：A＝5，填上 B、C、D、E',
            speakText: '看迴轉壽司輸送帶和旁邊的編號 1 到 5，填好 B、C、D、E 是幾號壽司。',
            sceneSvg: buildSushiScene(),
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
            prompt: '水果排隊：B 是哪一個？打 ✓',
            speakText: '看水果排隊的規律，A 是香蕉，請問 B 是什麼水果？',
            sceneSvg: buildFruitLine('B'),
            answer: 'apple',
            options: [
              { id: 'apple', svg: imgTag('fruit-apple.png', '蘋果') },
              { id: 'pineapple', svg: imgTag('fruit-pineapple.png', '鳳梨') },
              { id: 'banana', svg: imgTag('fruit-banana.png', '香蕉') }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '水果排隊：C 是哪一個？打 ✓',
            speakText: '再看一次水果排隊的規律，請問 C 是什麼水果？',
            sceneSvg: buildFruitLine('C'),
            answer: 'apple',
            options: [
              { id: 'banana', svg: imgTag('fruit-banana.png', '香蕉') },
              { id: 'apple', svg: imgTag('fruit-apple.png', '蘋果') },
              { id: 'pineapple', svg: imgTag('fruit-pineapple.png', '鳳梨') }
            ]
          }
        ]
      }
    ]
  });
})();
