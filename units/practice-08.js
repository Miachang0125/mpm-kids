(function () {
  'use strict';

  function imgTag(file, alt) {
    return '<img src="assets/day08/' + file + '" alt="' + alt + '" draggable="false" />';
  }

  function buildFruitBeltScene() {
    return '<div class="day08-belt-scene">' +
      '<img class="day08-fruit-belt" src="assets/day08/fruit-belt.png" alt="水果輸送帶" draggable="false" />' +
      '<div class="day08-belt-example">' +
        '<span class="day08-ex-tag">例題</span>' +
        '<div class="day08-ex-pair">' +
          '<span class="day08-ex-letter">A</span>' +
          '<span>→</span>' +
          imgTag('fruit-orange.png', '橘子') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function svgNumPattern(seq, theme) {
    var palette = {
      yellow: { fill: '#fffbd6', stroke: '#d6cc9e' },
      blue:   { fill: '#d7eefb', stroke: '#a6d5f2' },
      orange: { fill: '#fde8d6', stroke: '#f2c6a0' },
      green:  { fill: '#daf0df', stroke: '#a7d8b3' }
    };
    var pal = palette[theme] || palette.blue;
    var len = seq.length;
    var step = len >= 20 ? 30 : len >= 16 ? 34 : 38;
    var padX = 24;
    var dotsW = 36;
    var viewW = Math.max(520, padX * 2 + len * step + dotsW);
    var startX = (viewW - (len * step + dotsW)) / 2;
    var fontSize = len >= 20 ? 22 : 26;
    var html = '<svg viewBox="0 0 ' + viewW + ' 78" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="6" width="' + (viewW - 8) + '" height="66" rx="18" fill="' + pal.fill + '" stroke="' + pal.stroke + '" stroke-width="3"/>';
    for (var i = 0; i < len; i++) {
      var cx = startX + i * step + step / 2;
      if (seq[i] === '?') {
        var bw = len >= 20 ? 28 : 34;
        var bh = len >= 20 ? 36 : 42;
        html += '<rect x="' + (cx - bw / 2) + '" y="' + (39 - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="6" fill="#ffffff" stroke="#3c3228" stroke-width="3"/>';
        html += '<text x="' + cx + '" y="' + (39 + fontSize * 0.36) + '" text-anchor="middle" font-size="' + fontSize + '" font-weight="900" fill="#1f2937">?</text>';
      } else {
        html += '<text x="' + cx + '" y="' + (39 + fontSize * 0.35) + '" text-anchor="middle" font-size="' + fontSize + '" font-weight="800" fill="#1f2937">' + seq[i] + '</text>';
      }
      if (i < len - 1) {
        html += '<text x="' + (cx + step / 2) + '" y="' + (39 + fontSize * 0.38) + '" text-anchor="middle" font-size="' + Math.max(16, fontSize - 4) + '" font-weight="800" fill="#4b5563">,</text>';
      }
    }
    html += '<text x="' + (startX + len * step + 18) + '" y="' + (39 + fontSize * 0.28) + '" text-anchor="middle" font-size="22" font-weight="900" fill="#4b5563">……</text>';
    html += '</svg>';
    return html;
  }

  function svgNumExample() {
    var seq = ['3', '5', '8', '3', '5', '8', '3', '?', '8', '3'];
    var viewW = 660;
    var step = 35;
    var startX = 24;
    var html = '<svg viewBox="0 0 ' + viewW + ' 82" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="4" y="6" width="' + (viewW - 8) + '" height="70" rx="18" fill="#fffbd6" stroke="#d6cc9e" stroke-width="3"/>';
    for (var i = 0; i < seq.length; i++) {
      var cx = startX + i * step + step / 2;
      if (seq[i] === '?') {
        html += '<rect x="' + (cx - 15) + '" y="22" width="30" height="38" rx="6" fill="#ffffff" stroke="#3c3228" stroke-width="2.5"/>';
        html += '<text x="' + cx + '" y="49" text-anchor="middle" font-size="24" font-weight="900" fill="#1f2937">?</text>';
      } else {
        html += '<text x="' + cx + '" y="49" text-anchor="middle" font-size="24" font-weight="800" fill="#1f2937">' + seq[i] + '</text>';
      }
      if (i < seq.length - 1) {
        html += '<text x="' + (cx + step / 2) + '" y="50" text-anchor="middle" font-size="20" font-weight="800" fill="#4b5563">,</text>';
      }
    }
    html += '<text x="394" y="47" font-size="20" font-weight="900" fill="#4b5563">……</text>';
    html += '<line x1="436" y1="18" x2="436" y2="64" stroke="#d6cc9e" stroke-width="2.5"/>';
    var opts = [
      { x: 478, n: '3', ok: false },
      { x: 546, n: '5', ok: true },
      { x: 614, n: '8', ok: false }
    ];
    for (var j = 0; j < opts.length; j++) {
      html += '<text x="' + opts[j].x + '" y="34" text-anchor="middle" font-size="22" font-weight="900" fill="#1f2937">' + opts[j].n + '</text>';
      html += '<text x="' + opts[j].x + '" y="62" text-anchor="middle" font-size="20" font-weight="800" fill="#4b5563">(   )</text>';
      if (opts[j].ok) {
        html += '<text x="' + opts[j].x + '" y="63" text-anchor="middle" font-size="26" font-weight="900" fill="#1b7a36">✓</text>';
      }
    }
    html += '</svg>';
    return html;
  }

  function buildIconStrip(theme, map, seq, dense) {
    var html = '<div class="day08-seq-strip is-' + theme + (dense ? ' is-dense' : '') + '">';
    for (var i = 0; i < seq.length; i++) {
      var k = seq[i];
      if (k === '?') {
        html += '<div class="day08-seq-item"><span class="day08-q-badge">?</span></div>';
      } else {
        html += '<div class="day08-seq-item">' + imgTag(map[k].file, map[k].alt) + '</div>';
      }
    }
    html += '<span class="day08-dots">⋯</span></div>';
    return html;
  }

  var FACE_MAP = {
    'flat':        { file: 'face-flat.png', alt: '平臉' },
    'angry-teeth': { file: 'face-angry-teeth.png', alt: '生氣露齒臉' },
    'frown':       { file: 'face-frown.png', alt: '皺眉臉' },
    'worried':     { file: 'face-worried.png', alt: '擔心臉' }
  };

  var RABBIT_MAP = {
    'left-bow':   { file: 'rabbit-left-bow.png', alt: '左耳蝴蝶結睜眼兔' },
    'plain':      { file: 'rabbit-plain.png', alt: '無蝴蝶結小兔' },
    'right-wink': { file: 'rabbit-right-wink.png', alt: '右耳蝴蝶結眨眼兔' },
    'right-bow':  { file: 'rabbit-right-bow.png', alt: '右耳蝴蝶結睜眼兔' }
  };

  var TREE_MAP = {
    'plain': { file: 'tree-plain.png', alt: '普通無頂飾綠樹' },
    'ball':  { file: 'tree-ball.png', alt: '藍球聖誕樹' },
    'heart': { file: 'tree-heart.png', alt: '紅愛心樹' },
    'star':  { file: 'tree-star.png', alt: '黃星星樹' }
  };

  var GEO_MAP = {
    'tri-dot': { file: 'geo-tri-dot.png', alt: '有黑點綠三角' },
    'sq':      { file: 'geo-sq.png', alt: '無點藍方塊' },
    'cir-dot': { file: 'geo-cir-dot.png', alt: '有黑點橘圓' },
    'tri':     { file: 'geo-tri.png', alt: '無點綠三角' },
    'sq-dot':  { file: 'geo-sq-dot.png', alt: '有黑點藍方塊' },
    'cir':     { file: 'geo-cir.png', alt: '無點橘圓' }
  };

  function buildFaceExample() {
    var seq = ['flat', 'angry-teeth', 'frown', 'flat', 'angry-teeth', 'frown', 'flat', '?', 'frown', 'flat'];
    return '<div class="day08-example-wrap">' +
      buildIconStrip('yellow', FACE_MAP, seq, false) +
      '<span class="day08-example-arrow">→</span>' +
      '<span class="day08-example-ans">' +
        imgTag('face-angry-teeth.png', '生氣露齒臉') +
        '<span class="day08-example-check">✓</span>' +
      '</span>' +
    '</div>';
  }

  function buildHouseBanner() {
    return '<img class="day08-house-row" src="assets/day08/house-row.png" alt="1到12號房子規律" draggable="false" />';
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
            prompt: '水果循環配對（A＝橘子）：配對 B、C、D、F！',
            speakText: '看輸送帶上水果的循環順序，A 是橘子，幫 B、C、D、F 配對正確的水果。',
            sceneSvg: buildFruitBeltScene(),
            guideText: '👇 先點下面水果，再點 B、C、D、F 配對！',
            targets: [
              { id: 'B', label: 'B', accept: 'persimmon' },
              { id: 'C', label: 'C', accept: 'banana' },
              { id: 'D', label: 'D', accept: 'strawberry' },
              { id: 'F', label: 'F', accept: 'apple' }
            ],
            items: [
              { id: 'apple', label: '蘋果', svg: imgTag('fruit-apple.png', '蘋果') },
              { id: 'banana', label: '香蕉', svg: imgTag('fruit-banana.png', '香蕉') },
              { id: 'persimmon', label: '柿子', svg: imgTag('fruit-persimmon.png', '柿子') },
              { id: 'strawberry', label: '草莓', svg: imgTag('fruit-strawberry.png', '草莓') }
            ]
          },
          {
            id: 'p1-q2', type: 'choice', mark: '✓',
            exampleSvg: svgNumExample(),
            prompt: '找規律：？ 是哪個數字？打 ✓',
            speakText: '1、0、6、4 一直重複，問號是哪一個數字？',
            sceneSvg: svgNumPattern(['1', '0', '6', '4', '1', '0', '6', '4', '1', '?', '6', '4', '1', '0'], 'blue'),
            answer: '0',
            options: [{ id: '4', text: '4' }, { id: '6', text: '6' }, { id: '0', text: '0' }, { id: '1', text: '1' }]
          },
          {
            id: 'p1-q3', type: 'choice', mark: '✓',
            prompt: '找規律：？ 是哪個數字？打 ✓',
            speakText: '5、7、7、2、4 一直重複，問號是哪一個數字？',
            sceneSvg: svgNumPattern(['5', '7', '7', '2', '4', '5', '7', '7', '2', '4', '5', '7', '7', '?', '4', '5'], 'orange'),
            answer: '2',
            options: [{ id: '7', text: '7' }, { id: '2', text: '2' }, { id: '4', text: '4' }, { id: '5', text: '5' }]
          },
          {
            id: 'p1-q4', type: 'choice', mark: '✓',
            prompt: '找規律：？ 是哪個數字？打 ✓',
            speakText: '3、1、9、3、6、1 一直重複，問號是哪一個數字？',
            sceneSvg: svgNumPattern(['3', '1', '9', '3', '6', '1', '3', '1', '9', '3', '6', '1', '3', '1', '9', '3', '?', '1', '3', '1', '9', '3'], 'green'),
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
            exampleSvg: buildFaceExample(),
            prompt: '？ 是哪隻小兔子？打 ✓',
            speakText: '看小兔子排隊的順序，問號是哪一隻？',
            sceneSvg: buildIconStrip('pink', RABBIT_MAP, ['left-bow', 'plain', 'right-wink', 'left-bow', 'plain', 'right-wink', '?', 'plain', 'right-wink', 'left-bow'], false),
            answer: 'left-bow',
            options: [
              { id: 'right-wink', svg: imgTag('rabbit-right-wink.png', '右耳蝴蝶結眨眼兔') },
              { id: 'left-bow', svg: imgTag('rabbit-left-bow.png', '左耳蝴蝶結睜眼兔') },
              { id: 'plain', svg: imgTag('rabbit-plain.png', '無蝴蝶結小兔') },
              { id: 'right-bow', svg: imgTag('rabbit-right-bow.png', '右耳蝴蝶結睜眼兔') }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '？ 是哪棵聖誕樹？打 ✓',
            speakText: '看普通樹、黃星星樹、紅愛心樹的循環順序，問號是哪一棵？',
            sceneSvg: buildIconStrip('green', TREE_MAP, ['plain', 'star', 'heart', 'plain', 'star', 'heart', '?', 'star', 'heart', 'plain', 'star', 'heart'], false),
            answer: 'plain',
            options: [
              { id: 'plain', svg: imgTag('tree-plain.png', '普通無頂飾綠樹') },
              { id: 'ball', svg: imgTag('tree-ball.png', '藍球聖誕樹') },
              { id: 'heart', svg: imgTag('tree-heart.png', '紅愛心樹') },
              { id: 'star', svg: imgTag('tree-star.png', '黃星星樹') }
            ]
          },
          {
            id: 'p2-q3', type: 'choice', mark: '✓',
            prompt: '？ 是哪個圖形？打 ✓',
            speakText: '看形狀和黑點交錯出現的規律，問號是哪一個圖形？',
            sceneSvg: buildIconStrip('blue', GEO_MAP, ['tri-dot', 'sq', 'cir-dot', 'tri', 'sq-dot', 'cir', 'tri-dot', 'sq', 'cir-dot', 'tri', 'sq-dot', 'cir', 'tri-dot', '?', 'cir-dot'], true),
            answer: 'sq',
            options: [
              { id: 'tri', svg: imgTag('geo-tri.png', '無點綠三角') },
              { id: 'sq-dot', svg: imgTag('geo-sq-dot.png', '有黑點藍方塊') },
              { id: 'cir-dot', svg: imgTag('geo-cir-dot.png', '有黑點橘圓') },
              { id: 'sq', svg: imgTag('geo-sq.png', '無點藍方塊') }
            ]
          },
          {
            id: 'p2-q4', type: 'seq-fill',
            prompt: '→ 房子排在第幾個？（例：第 2 號）',
            speakText: '照箭頭方向從 1 數過去，下面兩棟房子各排在第幾個？',
            sceneSvg: buildHouseBanner(),
            keypad: ['1', '2', '3', '4', '5', '6', '7', '8'],
            items: [
              { text: '→', accent: true },
              { badgeSvg: imgTag('house-bTri-bCir.png', '藍尖三角加藍圓形'), text: '2' },
              { blankId: 'h5', answer: '5', badgeSvg: imgTag('house-bTri-wSq.png', '藍尖三角加白方塊'), label: '藍尖三角加白方塊' },
              { blankId: 'h6', answer: '6', badgeSvg: imgTag('house-wTrap-bCir.png', '白梯形加藍圓形'), label: '白梯形加藍圓形' }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '→ 第 9 號 ？ 是哪棟房子？打 ✓',
            speakText: '看屋頂和下面形狀的規律，第 9 號問號是哪一棟房子？',
            sceneSvg: buildHouseBanner(),
            answer: 'wTrap_wSq',
            options: [
              { id: 'wTrap_bCir', svg: imgTag('house-wTrap-bCir.png', '白梯形加藍圓形') },
              { id: 'bTri_bSq', svg: imgTag('house-bTri-bSq.png', '藍尖三角加藍方塊') },
              { id: 'wTrap_wSq', svg: imgTag('house-wTrap-wSq.png', '白梯形加白方塊') }
            ]
          },
          {
            id: 'p2-q6', type: 'choice', mark: '✓',
            prompt: '→ 第 11 號 ？ 是哪棟房子？打 ✓',
            speakText: '再看一次房子規律，第 11 號問號是哪一棟房子？',
            sceneSvg: buildHouseBanner(),
            answer: 'bTri_bSq',
            options: [
              { id: 'wTrap_bCir', svg: imgTag('house-wTrap-bCir.png', '白梯形加藍圓形') },
              { id: 'bTri_bSq', svg: imgTag('house-bTri-bSq.png', '藍尖三角加藍方塊') },
              { id: 'wTrap_wSq', svg: imgTag('house-wTrap-wSq.png', '白梯形加白方塊') }
            ]
          }
        ]
      }
    ]
  });
})();
