(function () {
  'use strict';

  function img11(file, alt, cls) {
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="assets/day11/' + file + '" alt="' + alt + '" draggable="false" />';
  }

  function svgFlatShape(kind) {
    if (kind === 'sector') {
      return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><path d="M45,68 L14,24 A50,50 0 0 1 76,24 Z" fill="#fef9c3" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/></svg>';
    }
    if (kind === 'tri') {
      return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><polygon points="45,12 78,68 12,68" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/></svg>';
    }
    if (kind === 'rtTri') {
      return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><polygon points="22,12 22,68 74,68" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/></svg>';
    }
    if (kind === 'sq') {
      return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="14" width="54" height="52" fill="#ffffff" stroke="#1f2937" stroke-width="3.5"/></svg>';
    }
    if (kind === 'rect') {
      return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="24" width="70" height="34" fill="#ffffff" stroke="#1f2937" stroke-width="3.5"/></svg>';
    }
    if (kind === 'tallRect') {
      return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><rect x="28" y="8" width="34" height="64" fill="#ffffff" stroke="#1f2937" stroke-width="3.5"/></svg>';
    }
    if (kind === 'cir') {
      return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><circle cx="45" cy="40" r="28" fill="#ffffff" stroke="#1f2937" stroke-width="3.5"/></svg>';
    }
    return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><polygon points="30,14 60,14 78,40 60,66 30,66 12,40" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  }

  function buildNoFaceEx() {
    // Example: cone -> sector, circle, rectangle (✗)
    return '<div class="day11-example-wrap">' +
      img11('solid-cone.png', '圓錐例題') +
      '<span class="day11-ex-arrow">→</span>' +
      '<span class="day11-ex-flat">' + svgFlatShape('sector') + '</span>' +
      '<span class="day11-ex-flat">' + svgFlatShape('cir') + '</span>' +
      '<span class="day11-ex-mark is-cross">' +
        '<span class="day11-ex-flat">' + svgFlatShape('rect') + '</span>' +
        '<span class="day11-ex-badge">✗</span>' +
      '</span>' +
    '</div>';
  }

  function buildTigerExample() {
    var html = '<div class="day11-example-wrap">';
    for (var i = 1; i <= 5; i++) {
      var isOdd = i === 3;
      html += '<span class="day11-ex-strip-item' + (isOdd ? ' is-ok' : '') + '">' +
        img11(isOdd ? 'odd-tiger-diff.png' : 'odd-tiger-norm.png', '老虎' + i) +
        (isOdd ? '<span class="day11-ex-badge">✓</span>' : '') +
      '</span>';
    }
    html += '</div>';
    return html;
  }

  function svgGeoEx(odd) {
    // Bottom example: circle with inscribed square + X diagonals (odd = vertical center line + / diagonal)
    var inner = odd
      ? '<line x1="45" y1="21" x2="45" y2="69" stroke="#1f2937" stroke-width="2.6"/><line x1="21" y1="69" x2="69" y2="21" stroke="#1f2937" stroke-width="2.6"/>'
      : '<line x1="21" y1="21" x2="69" y2="69" stroke="#1f2937" stroke-width="2.6"/><line x1="69" y1="21" x2="21" y2="69" stroke="#1f2937" stroke-width="2.6"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="45" cy="45" r="34" fill="#ffffff" stroke="#1f2937" stroke-width="3.2"/>' +
      '<rect x="21" y="21" width="48" height="48" fill="none" stroke="#1f2937" stroke-width="2.6"/>' +
      inner + '</svg>';
  }

  function buildGeoExample() {
    var html = '<div class="day11-example-wrap">';
    for (var i = 1; i <= 4; i++) {
      var isOdd = i === 3;
      html += '<span class="day11-ex-flat' + (isOdd ? ' day11-ex-mark' : '') + '">' +
        svgGeoEx(isOdd) +
        (isOdd ? '<span class="day11-ex-badge">✓</span>' : '') +
      '</span>';
    }
    html += '</div>';
    return html;
  }

  function svgGeoBowtie(odd) {
    // p2-q6 (右上・蝴蝶結圓點): #1-3 have solid black center dot, #4 (odd) is empty ring
    var dot = odd ? '' : '<circle cx="45" cy="45" r="5" fill="#1f2937"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="14" width="70" height="62" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<polygon points="10,14 45,45 10,76" fill="none" stroke="#1f2937" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<polygon points="80,14 45,45 80,76" fill="none" stroke="#1f2937" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<circle cx="45" cy="45" r="15" fill="#ffffff" stroke="#1f2937" stroke-width="2.8"/>' +
      dot + '</svg>';
  }

  function svgGeoFourCir(odd) {
    // p2-q7 (左中・四圓花朵): #1-3 have small center dash, #4 (odd) has clean empty center
    var dash = odd ? '' : '<line x1="38" y1="45" x2="52" y2="45" stroke="#1f2937" stroke-width="3"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="70" height="70" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<circle cx="45" cy="24" r="12" fill="#ffffff" stroke="#1f2937" stroke-width="2.6"/>' +
      '<circle cx="45" cy="66" r="12" fill="#ffffff" stroke="#1f2937" stroke-width="2.6"/>' +
      '<circle cx="24" cy="45" r="12" fill="#ffffff" stroke="#1f2937" stroke-width="2.6"/>' +
      '<circle cx="66" cy="45" r="12" fill="#ffffff" stroke="#1f2937" stroke-width="2.6"/>' +
      '<circle cx="45" cy="45" r="11" fill="#ffffff" stroke="#1f2937" stroke-width="2.6"/>' +
      dash + '</svg>';
  }

  function svgGeoZigzag(odd) {
    // p2-q8 (右中・圓內閃電斜線): #1,3,4 have 2 ticks, #2 (odd) has 3 ticks
    var ticks = odd
      ? '<line x1="34" y1="53" x2="50" y2="39" stroke="#1f2937" stroke-width="2.8"/>' +
        '<line x1="40" y1="60" x2="56" y2="46" stroke="#1f2937" stroke-width="2.8"/>' +
        '<line x1="46" y1="67" x2="62" y2="53" stroke="#1f2937" stroke-width="2.8"/>'
      : '<line x1="36" y1="54" x2="52" y2="40" stroke="#1f2937" stroke-width="2.8"/>' +
        '<line x1="43" y1="63" x2="59" y2="49" stroke="#1f2937" stroke-width="2.8"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="45" cy="45" r="34" fill="#ffffff" stroke="#1f2937" stroke-width="3.2"/>' +
      '<path d="M22,26 L38,38 L32,48 L50,60 L48,74" fill="none" stroke="#1f2937" stroke-width="2.8" stroke-linecap="round"/>' +
      ticks + '</svg>';
  }

  function svgGeoSlantGrid(odd) {
    // p2-q9 (左下・方格斜線黑點): #1,2,4 dot in top-right cell, #3 (odd) dot in middle-right cell
    var dot = odd
      ? '<circle cx="66" cy="44" r="5.5" fill="#1f2937"/>'
      : '<circle cx="58" cy="24" r="5.5" fill="#1f2937"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="70" height="70" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<line x1="28" y1="10" x2="18" y2="80" stroke="#1f2937" stroke-width="2.4"/>' +
      '<line x1="48" y1="10" x2="38" y2="80" stroke="#1f2937" stroke-width="2.4"/>' +
      '<line x1="10" y1="40" x2="80" y2="28" stroke="#1f2937" stroke-width="2.4"/>' +
      '<line x1="10" y1="60" x2="80" y2="48" stroke="#1f2937" stroke-width="2.4"/>' +
      dot + '</svg>';
  }

  function svgGeoHatch(odd) {
    // p2-q10 (右下・方框斜紋小三角): #1 (odd) hatching '\', #2-4 hatching '/'
    var hatch = odd
      ? '<line x1="30" y1="30" x2="60" y2="60" stroke="#1f2937" stroke-width="2.4"/>' +
        '<line x1="30" y1="42" x2="48" y2="60" stroke="#1f2937" stroke-width="2.4"/>' +
        '<line x1="42" y1="30" x2="60" y2="48" stroke="#1f2937" stroke-width="2.4"/>'
      : '<line x1="30" y1="60" x2="60" y2="30" stroke="#1f2937" stroke-width="2.4"/>' +
        '<line x1="30" y1="48" x2="48" y2="30" stroke="#1f2937" stroke-width="2.4"/>' +
        '<line x1="42" y1="60" x2="60" y2="42" stroke="#1f2937" stroke-width="2.4"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="66" height="66" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<line x1="12" y1="12" x2="78" y2="78" stroke="#1f2937" stroke-width="2"/>' +
      '<line x1="78" y1="12" x2="12" y2="78" stroke="#1f2937" stroke-width="2"/>' +
      '<rect x="30" y="30" width="30" height="30" fill="#ffffff" stroke="#1f2937" stroke-width="2.6"/>' +
      hatch +
      '<polygon points="64,45 73,39 73,51" fill="#1f2937"/>' +
      '</svg>';
  }

  window.MPM.registerUnit({
    id: 'practice-11',
    category: 'practice',
    number: 11,
    title: '立體拆解與找碴',
    subtitle: '圓形拼塊、立體面與找不同',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#e0e7ff"/>' +
        '<text x="50" y="64" text-anchor="middle" font-size="48">🔍</text>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1', type: 'drag-match',
            prompt: '碎塊能拼成哪個圓？配配看！',
            speakText: '看一看每組碎塊可以拼成哪一個切割好的圓形？',
            exampleSvg: '<div class="day11-example-wrap">' + img11('cut-top-1.png', '藍十字碎塊', 'day11-cut-img') + '<span class="day11-ex-arrow">→</span>' + img11('cut-bot-1.png', '藍十字圓形', 'day11-cut-img') + '</div>',
            guideText: '👇 先點下面的圓形，再點上面的碎塊！',
            targets: [
              { id: 'P2', label: '', svg: img11('cut-top-2.png', '綠Z字碎塊', 'day11-cut-img'), accept: 'c2' },
              { id: 'P3', label: '', svg: img11('cut-top-3.png', '橘X字右切碎塊', 'day11-cut-img'), accept: 'c3' },
              { id: 'P4', label: '', svg: img11('cut-top-4.png', '紫左半右三片碎塊', 'day11-cut-img'), accept: 'c4' }
            ],
            items: [
              { id: 'c3', label: '', svg: img11('cut-bot-3.png', 'X字圓形', 'day11-cut-img') },
              { id: 'c4', label: '', svg: img11('cut-bot-4.png', '左半右三片圓形', 'day11-cut-img') },
              { id: 'c2', label: '', svg: img11('cut-bot-2.png', 'Z字圓形', 'day11-cut-img') }
            ]
          },
          {
            id: 'p1-q2', type: 'choice', mark: '✗',
            prompt: '「不屬於」這個立體圖形的面？打 ✗',
            speakText: '屋子五角柱沒有哪一個形狀的面？請打叉。',
            exampleSvg: buildNoFaceEx(),
            sceneSvg: img11('solid-house.png', '屋子五角柱', 'day11-solid-target'),
            answer: 'sector',
            options: [
              { id: 'sector', svg: svgFlatShape('sector') },
              { id: 'tri', svg: svgFlatShape('tri') },
              { id: 'sq', svg: svgFlatShape('sq') }
            ]
          },
          {
            id: 'p1-q3', type: 'choice', mark: '✗',
            prompt: '「不屬於」這個立體圖形的面？打 ✗',
            speakText: '長方體沒有哪一個形狀的面？請打叉。',
            sceneSvg: img11('solid-box.png', '長方體', 'day11-solid-target'),
            answer: 'cir',
            options: [
              { id: 'tallRect', svg: svgFlatShape('tallRect') },
              { id: 'cir', svg: svgFlatShape('cir') },
              { id: 'rect', svg: svgFlatShape('rect') }
            ]
          },
          {
            id: 'p1-q4', type: 'choice', mark: '✗',
            prompt: '「不屬於」這個立體圖形的面？打 ✗',
            speakText: '三角錐沒有哪一個形狀的面？請打叉。',
            sceneSvg: img11('solid-tripyr.png', '三角錐', 'day11-solid-target'),
            answer: 'sq',
            options: [
              { id: 'sq', svg: svgFlatShape('sq') },
              { id: 'rtTri', svg: svgFlatShape('rtTri') },
              { id: 'rect', svg: svgFlatShape('rect') }
            ]
          },
          {
            id: 'p1-q5', type: 'choice', mark: '✗',
            prompt: '「不屬於」這個立體圖形的面？打 ✗',
            speakText: '六角柱沒有哪一個形狀的面？請打叉。',
            sceneSvg: img11('solid-hex.png', '六角柱', 'day11-solid-target'),
            answer: 'cir',
            options: [
              { id: 'cir', svg: svgFlatShape('cir') },
              { id: 'hex', svg: svgFlatShape('hex') },
              { id: 'tallRect', svg: svgFlatShape('tallRect') }
            ]
          },
          {
            id: 'p1-q6', type: 'choice', mark: '✗',
            prompt: '「不屬於」這個立體圖形的面？打 ✗',
            speakText: '圓柱沒有哪一個形狀的面？請打叉。',
            sceneSvg: img11('solid-cyl.png', '圓柱', 'day11-solid-target'),
            answer: 'tri',
            options: [
              { id: 'rect', svg: svgFlatShape('rect') },
              { id: 'tri', svg: svgFlatShape('tri') },
              { id: 'cir', svg: svgFlatShape('cir') }
            ]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1', type: 'choice', mark: '✓',
            exampleSvg: buildTigerExample(),
            prompt: '🔍 找出唯一不同的 1 隻雞！打 ✓',
            speakText: '這五隻雞裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o5',
            options: [
              { id: 'o1', svg: img11('odd-chicken-norm.png', '公雞1') },
              { id: 'o2', svg: img11('odd-chicken-norm.png', '公雞2') },
              { id: 'o3', svg: img11('odd-chicken-norm.png', '公雞3') },
              { id: 'o4', svg: img11('odd-chicken-norm.png', '公雞4') },
              { id: 'o5', svg: img11('odd-chicken-diff.png', '小雞5') }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻烏龜！打 ✓',
            speakText: '這五隻烏龜裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o2',
            options: [
              { id: 'o1', svg: img11('odd-turtle-norm.png', '烏龜1') },
              { id: 'o2', svg: img11('odd-turtle-diff.png', '烏龜2') },
              { id: 'o3', svg: img11('odd-turtle-norm.png', '烏龜3') },
              { id: 'o4', svg: img11('odd-turtle-norm.png', '烏龜4') },
              { id: 'o5', svg: img11('odd-turtle-norm.png', '烏龜5') }
            ]
          },
          {
            id: 'p2-q3', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻蜜蜂！打 ✓',
            speakText: '這五隻蜜蜂裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o1',
            options: [
              { id: 'o1', svg: img11('odd-bee-diff.png', '蜜蜂1') },
              { id: 'o2', svg: img11('odd-bee-norm.png', '蜜蜂2') },
              { id: 'o3', svg: img11('odd-bee-norm.png', '蜜蜂3') },
              { id: 'o4', svg: img11('odd-bee-norm.png', '蜜蜂4') },
              { id: 'o5', svg: img11('odd-bee-norm.png', '蜜蜂5') }
            ]
          },
          {
            id: 'p2-q4', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻寄居蟹！打 ✓',
            speakText: '這五隻寄居蟹裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o4',
            options: [
              { id: 'o1', svg: img11('odd-crab-norm.png', '寄居蟹1') },
              { id: 'o2', svg: img11('odd-crab-norm.png', '寄居蟹2') },
              { id: 'o3', svg: img11('odd-crab-norm.png', '寄居蟹3') },
              { id: 'o4', svg: img11('odd-crab-diff.png', '寄居蟹4') },
              { id: 'o5', svg: img11('odd-crab-norm.png', '寄居蟹5') }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻狐狸！打 ✓',
            speakText: '這五隻狐狸裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o3',
            options: [
              { id: 'o1', svg: img11('odd-fox-norm.png', '狐狸1') },
              { id: 'o2', svg: img11('odd-fox-norm.png', '狐狸2') },
              { id: 'o3', svg: img11('odd-fox-diff.png', '狐狸3') },
              { id: 'o4', svg: img11('odd-fox-norm.png', '狐狸4') },
              { id: 'o5', svg: img11('odd-fox-norm.png', '狐狸5') }
            ]
          },
          {
            id: 'p2-q6', type: 'choice', mark: '✓',
            exampleSvg: buildGeoExample(),
            prompt: '🔍 找出唯一不同的 1 個圖形！打 ✓',
            speakText: '看中間的小黑點，找出不一樣的圖形。',
            answer: 'o4',
            options: [
              { id: 'o1', svg: svgGeoBowtie(false) },
              { id: 'o2', svg: svgGeoBowtie(false) },
              { id: 'o3', svg: svgGeoBowtie(false) },
              { id: 'o4', svg: svgGeoBowtie(true) }
            ]
          },
          {
            id: 'p2-q7', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！打 ✓',
            speakText: '看中間圓圈裡的小短線，找出不一樣的圖形。',
            answer: 'o4',
            options: [
              { id: 'o1', svg: svgGeoFourCir(false) },
              { id: 'o2', svg: svgGeoFourCir(false) },
              { id: 'o3', svg: svgGeoFourCir(false) },
              { id: 'o4', svg: svgGeoFourCir(true) }
            ]
          },
          {
            id: 'p2-q8', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！打 ✓',
            speakText: '數一數閃電斜線上的小短線數量，找出不一樣的圖形。',
            answer: 'o2',
            options: [
              { id: 'o1', svg: svgGeoZigzag(false) },
              { id: 'o2', svg: svgGeoZigzag(true) },
              { id: 'o3', svg: svgGeoZigzag(false) },
              { id: 'o4', svg: svgGeoZigzag(false) }
            ]
          },
          {
            id: 'p2-q9', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！打 ✓',
            speakText: '看小黑點在哪一格，找出不一樣的圖形。',
            answer: 'o3',
            options: [
              { id: 'o1', svg: svgGeoSlantGrid(false) },
              { id: 'o2', svg: svgGeoSlantGrid(false) },
              { id: 'o3', svg: svgGeoSlantGrid(true) },
              { id: 'o4', svg: svgGeoSlantGrid(false) }
            ]
          },
          {
            id: 'p2-q10', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！打 ✓',
            speakText: '看中間小方框裡的斜線方向，找出不一樣的圖形。',
            answer: 'o1',
            options: [
              { id: 'o1', svg: svgGeoHatch(true) },
              { id: 'o2', svg: svgGeoHatch(false) },
              { id: 'o3', svg: svgGeoHatch(false) },
              { id: 'o4', svg: svgGeoHatch(false) }
            ]
          }
        ]
      }
    ]
  });
})();
