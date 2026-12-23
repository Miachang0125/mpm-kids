(function () {
  'use strict';

  function img10(file, alt, cls) {
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="assets/day10/' + file + '" alt="' + alt + '" draggable="false" />';
  }

  function svgFlatPiece(kind) {
    // Clean grid-lined polyominoes matching 單元10.1解答.webp row 2 bottom:
    // s1 (下1, ♥), s2 (下2 W-shape, ★), s3 (下3 cross, ●), s4 (下4 step, ▲)
    if (kind === 's1') {
      return '<svg viewBox="0 0 84 78" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="12" y="8" width="22" height="22" fill="#fee2e2" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="12" y="30" width="22" height="22" fill="#fee2e2" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="34" y="30" width="22" height="22" fill="#fee2e2" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="56" y="30" width="22" height="22" fill="#fee2e2" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="34" y="52" width="22" height="22" fill="#fee2e2" stroke="#1f2937" stroke-width="2.5"/>' +
        '</svg>';
    }
    if (kind === 's2') {
      return '<svg viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="8,36 28,16 48,36 68,16 88,36 68,56 48,36 28,56" fill="#fef9c3" stroke="#1f2937" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<line x1="28" y1="16" x2="28" y2="56" stroke="#1f2937" stroke-width="1.6"/>' +
        '<line x1="48" y1="36" x2="48" y2="36" stroke="#1f2937" stroke-width="1.6"/>' +
        '<line x1="68" y1="16" x2="68" y2="56" stroke="#1f2937" stroke-width="1.6"/>' +
        '<line x1="18" y1="26" x2="38" y2="46" stroke="#1f2937" stroke-width="1.6"/>' +
        '<line x1="58" y1="26" x2="78" y2="46" stroke="#1f2937" stroke-width="1.6"/>' +
        '</svg>';
    }
    if (kind === 's3') {
      return '<svg viewBox="0 0 80 78" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="29" y="6" width="22" height="22" fill="#dbeafe" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="7" y="28" width="22" height="22" fill="#dbeafe" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="29" y="28" width="22" height="22" fill="#dbeafe" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="51" y="28" width="22" height="22" fill="#dbeafe" stroke="#1f2937" stroke-width="2.5"/>' +
        '<rect x="29" y="50" width="22" height="22" fill="#dbeafe" stroke="#1f2937" stroke-width="2.5"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 92 70" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="34" width="24" height="24" fill="#dcfce7" stroke="#1f2937" stroke-width="2.5"/>' +
      '<rect x="32" y="34" width="24" height="24" fill="#dcfce7" stroke="#1f2937" stroke-width="2.5"/>' +
      '<rect x="32" y="10" width="24" height="24" fill="#dcfce7" stroke="#1f2937" stroke-width="2.5"/>' +
      '<rect x="56" y="10" width="24" height="24" fill="#dcfce7" stroke="#1f2937" stroke-width="2.5"/>' +
      '</svg>';
  }

  function svg3DExample() {
    // Row 3 example: rectangular prism -> 2nd narrow gray rectangle ✓
    return '<div class="day10-example-wrap">' +
      '<svg viewBox="0 0 78 68" style="height:60px;width:auto" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="14" y="22" width="28" height="38" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
        '<polygon points="14,22 36,8 64,8 42,22" fill="#ffffff" stroke="#1f2937" stroke-width="3" stroke-linejoin="round"/>' +
        '<polygon points="42,22 64,8 64,46 42,60" fill="#9ca3af" stroke="#1f2937" stroke-width="3" stroke-linejoin="round"/>' +
      '</svg>' +
      '<span class="day10-ex-arrow">→</span>' +
      '<span class="day10-ex-mark">' +
        '<svg viewBox="0 0 42 52" style="height:46px;width:auto" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="10" y="6" width="22" height="40" fill="#9ca3af" stroke="#1f2937" stroke-width="3"/>' +
        '</svg>' +
        '<span class="day10-ex-badge">✓</span>' +
      '</span>' +
    '</div>';
  }

  function svg3DBlock(kind) {
    if (kind === 'prism') {
      return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="208" height="128" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
        '<polygon points="48,108 76,56 104,108" fill="#ffffff" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="76,56 164,34 190,86 104,108" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
        '<text x="132" y="79" text-anchor="middle" font-size="26" fill="#ffffff" stroke="#1f2937" stroke-width="1.2">♥</text>' +
        '<polygon points="76,99 66,99 76,78 86,99" fill="none" stroke="#1f2937" stroke-width="2.2"/>' +
        '</svg>';
    }
    if (kind === 'step') {
      return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="208" height="128" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
        '<polygon points="48,108 48,72 74,72 74,48 118,48 118,72 144,72 144,108" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="144,72 178,52 178,88 144,108" fill="#e5e7eb" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="118,48 152,28 178,52 144,72" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="74,48 108,28 152,28 118,48" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="208" height="128" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
      '<polygon points="48,108 48,54 98,54 128,108" fill="#e5e7eb" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="98,54 148,34 178,88 128,108" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="138" cy="72" r="11" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<polygon points="48,54 98,34 148,34 98,54" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function svgFaceOpt(kind) {
    if (kind === 'rectH') return '<svg viewBox="0 0 110 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="90" height="40" fill="#9ca3af" stroke="#1f2937" stroke-width="4"/><text x="55" y="45" text-anchor="middle" font-size="24" fill="#ffffff" stroke="#1f2937" stroke-width="1">♥</text></svg>';
    if (kind === 'rectHW') return '<svg viewBox="0 0 110 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="90" height="40" fill="#ffffff" stroke="#1f2937" stroke-width="4"/><text x="55" y="45" text-anchor="middle" font-size="24" fill="#9ca3af" stroke="#1f2937" stroke-width="1">♥</text></svg>';
    if (kind === 'rectG') return '<svg viewBox="0 0 110 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="90" height="40" fill="#9ca3af" stroke="#1f2937" stroke-width="4"/></svg>';
    if (kind === 'rectT') return '<svg viewBox="0 0 110 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="90" height="40" fill="#ffffff" stroke="#1f2937" stroke-width="4"/><polygon points="55,24 68,46 42,46" fill="none" stroke="#1f2937" stroke-width="3"/></svg>';
    if (kind === 'L') return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><path d="M22,12 L48,12 L48,44 L80,44 L80,68 L22,68 Z" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/></svg>';
    if (kind === 'sqG') return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="18" width="64" height="44" fill="#9ca3af" stroke="#1f2937" stroke-width="4"/></svg>';
    if (kind === 'sideT') return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><path d="M36,10 L62,10 L62,30 L80,30 L80,50 L62,50 L62,70 L36,70 Z" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/></svg>';
    if (kind === 'upT') return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><path d="M12,68 L12,38 L32,38 L32,14 L68,14 L68,38 L88,38 L88,68 Z" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/></svg>';
    if (kind === 'trapHole') return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><polygon points="28,16 72,16 86,66 14,66" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="42" r="10" fill="#fff" stroke="#1f2937" stroke-width="3"/></svg>';
    if (kind === 'rectHole') return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="14" width="52" height="52" fill="#9ca3af" stroke="#1f2937" stroke-width="4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#1f2937" stroke-width="3"/></svg>';
    if (kind === 'paraHole') return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><polygon points="20,16 66,16 84,64 38,64" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/><circle cx="52" cy="40" r="9" fill="#fff" stroke="#1f2937" stroke-width="3"/></svg>';
    return '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><polygon points="18,16 62,16 82,66 18,66" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/><circle cx="46" cy="42" r="9" fill="#fff" stroke="#1f2937" stroke-width="3"/></svg>';
  }

  function buildSilExample() {
    return '<div class="day10-example-wrap">' +
      img10('sil-ex-bee.png', '蜜蜂例題') +
      '<span class="day10-ex-arrow">→</span>' +
      '<span class="day10-ex-mark">' +
        img10('sil-ex-bee-ok.png', '蜜蜂正確剪影') +
        '<span class="day10-ex-badge">✓</span>' +
      '</span>' +
    '</div>';
  }

  function buildSunflowerExample() {
    var items = [
      { file: 'pair-sun-ok.png', ok: true },
      { file: 'pair-sun-2.png', ok: false },
      { file: 'pair-sun-2.png', ok: false },
      { file: 'pair-sun-ok.png', ok: true },
      { file: 'pair-sun-2.png', ok: false }
    ];
    var html = '<div class="day10-example-wrap">';
    for (var i = 0; i < items.length; i++) {
      html += '<span class="day10-ex-strip-item' + (items[i].ok ? ' is-ok' : '') + '">' +
        img10(items[i].file, '向日葵') +
        (items[i].ok ? '<span class="day10-ex-badge">✓</span>' : '') +
      '</span>';
    }
    html += '</div>';
    return html;
  }

  window.MPM.registerUnit({
    id: 'practice-10',
    category: 'practice',
    number: 10,
    title: '形狀拼圖與找影子',
    subtitle: '拼圖配對、立體面與觀察力',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#fef9c3"/>' +
        '<text x="50" y="64" text-anchor="middle" font-size="48">🧩</text>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1', type: 'drag-match',
            prompt: '🧩 上下拼起來：找出剛好的另一半！',
            speakText: '看哪兩塊拼圖的凹凹凸凸剛好可以拼在一起？',
            exampleSvg: '<div class="day10-example-wrap">' + img10('puz-t1.png', '藍上1', 'day10-puz-img') + '<span class="day10-ex-arrow">＝</span>' + img10('puz-b2.png', '藍下2', 'day10-puz-img') + '</div>',
            guideText: '👇 先點下面拼圖，再點上面拼圖配對！',
            targets: [
              { id: 'A2', label: '', svg: img10('puz-t2.png', '粉上2', 'day10-puz-img'), accept: 'b3' },
              { id: 'A3', label: '', svg: img10('puz-t3.png', '綠上3', 'day10-puz-img'), accept: 'b1' },
              { id: 'A4', label: '', svg: img10('puz-t4.png', '黃上4', 'day10-puz-img'), accept: 'b5' },
              { id: 'A5', label: '', svg: img10('puz-t5.png', '紫上5', 'day10-puz-img'), accept: 'b4' }
            ],
            items: [
              { id: 'b1', label: '', svg: img10('puz-b1.png', '綠下1', 'day10-puz-img') },
              { id: 'b3', label: '', svg: img10('puz-b3.png', '粉下3', 'day10-puz-img') },
              { id: 'b4', label: '', svg: img10('puz-b4.png', '紫下4', 'day10-puz-img') },
              { id: 'b5', label: '', svg: img10('puz-b5.png', '黃下5', 'day10-puz-img') }
            ]
          },
          {
            id: 'p1-q2', type: 'drag-match',
            prompt: '♥ ● ▲ ★ 各是什麼形狀？配配看！',
            speakText: '看看每一個符號所在的格子是什麼形狀，幫它配對。',
            sceneSvg: img10('slant-grid.png', '斜格旋轉題圖', 'day10-slant-grid'),
            guideText: '👇 先點下面的形狀，再點上面的符號！',
            targets: [
              { id: 'heart', label: '♥', accept: 's1' },
              { id: 'dot', label: '●', accept: 's3' },
              { id: 'tri', label: '▲', accept: 's4' },
              { id: 'star', label: '★', accept: 's2' }
            ],
            items: [
              { id: 's1', label: '', svg: svgFlatPiece('s1') },
              { id: 's2', label: '', svg: svgFlatPiece('s2') },
              { id: 's3', label: '', svg: svgFlatPiece('s3') },
              { id: 's4', label: '', svg: svgFlatPiece('s4') }
            ]
          },
          {
            id: 'p1-q3', type: 'choice', mark: '✓',
            exampleSvg: svg3DExample(),
            prompt: '塗灰色的那一面是哪一個？打 ✓',
            speakText: '看三角柱塗灰色的側面，長得像哪一個？',
            sceneSvg: svg3DBlock('prism'),
            answer: 'o1',
            options: [
              { id: 'o1', svg: svgFaceOpt('rectH') },
              { id: 'o2', svg: svgFaceOpt('rectHW') },
              { id: 'o3', svg: svgFaceOpt('rectG') },
              { id: 'o4', svg: svgFaceOpt('rectT') }
            ]
          },
          {
            id: 'p1-q4', type: 'choice', mark: '✓',
            prompt: '塗灰色的那一面是哪一個？打 ✓',
            speakText: '看凸字積木塗灰色的前面，長得像哪一個？',
            sceneSvg: svg3DBlock('step'),
            answer: 'o4',
            options: [
              { id: 'o1', svg: svgFaceOpt('L') },
              { id: 'o2', svg: svgFaceOpt('sqG') },
              { id: 'o3', svg: svgFaceOpt('sideT') },
              { id: 'o4', svg: svgFaceOpt('upT') }
            ]
          },
          {
            id: 'p1-q5', type: 'choice', mark: '✓',
            prompt: '塗灰色的那一面是哪一個？打 ✓',
            speakText: '看斜斜的灰色面，正著看長得像哪一個？',
            sceneSvg: svg3DBlock('trap'),
            answer: 'o2',
            options: [
              { id: 'o1', svg: svgFaceOpt('trapHole') },
              { id: 'o2', svg: svgFaceOpt('rectHole') },
              { id: 'o3', svg: svgFaceOpt('paraHole') },
              { id: 'o4', svg: svgFaceOpt('rtTrapHole') }
            ]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1', type: 'choice', mark: '✓',
            exampleSvg: buildSilExample(),
            prompt: '哪個黑色影子一模一樣？打 ✓',
            speakText: '找出和咖啡杯一模一樣的黑色影子。',
            sceneSvg: img10('sil-cup-src.png', '咖啡杯', 'day10-sil-target'),
            answer: 'c1',
            options: [
              { id: 'c1', svg: img10('sil-cup-1.png', '咖啡杯影子1') },
              { id: 'c2', svg: img10('sil-cup-2.png', '咖啡杯影子2') },
              { id: 'c3', svg: img10('sil-cup-3.png', '咖啡杯影子3') },
              { id: 'c4', svg: img10('sil-cup-4.png', '咖啡杯影子4') }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '哪個黑色影子一模一樣？打 ✓',
            speakText: '找出和小女孩一模一樣的黑色影子。',
            sceneSvg: img10('sil-girl-src.png', '女孩', 'day10-sil-target'),
            answer: 'g3',
            options: [
              { id: 'g1', svg: img10('sil-girl-1.png', '女孩影子1') },
              { id: 'g2', svg: img10('sil-girl-2.png', '女孩影子2') },
              { id: 'g3', svg: img10('sil-girl-3.png', '女孩影子3') },
              { id: 'g4', svg: img10('sil-girl-4.png', '女孩影子4') }
            ]
          },
          {
            id: 'p2-q3', type: 'choice', mark: '✓',
            prompt: '哪個黑色影子一模一樣？打 ✓',
            speakText: '找出和小狐狸一模一樣的黑色影子。',
            sceneSvg: img10('sil-fox-src.png', '狐狸', 'day10-sil-target'),
            answer: 'f3',
            options: [
              { id: 'f1', svg: img10('sil-fox-1.png', '狐狸影子1') },
              { id: 'f2', svg: img10('sil-fox-2.png', '狐狸影子2') },
              { id: 'f3', svg: img10('sil-fox-3.png', '狐狸影子3') },
              { id: 'f4', svg: img10('sil-fox-4.png', '狐狸影子4') }
            ]
          },
          {
            id: 'p2-q4', type: 'choice', mark: '✓',
            exampleSvg: buildSunflowerExample(),
            prompt: '找出 2 隻一模一樣的烏龜！',
            speakText: '這五隻烏龜裡，有兩隻長得一模一樣，請把它們都點出來！',
            answers: ['t1', 't3'],
            options: [
              { id: 't1', svg: img10('pair-turtle-ok.png', '烏龜1') },
              { id: 't2', svg: img10('pair-turtle-2.png', '烏龜2') },
              { id: 't3', svg: img10('pair-turtle-ok.png', '烏龜3') },
              { id: 't4', svg: img10('pair-turtle-4.png', '烏龜4') },
              { id: 't5', svg: img10('pair-turtle-5.png', '烏龜5') }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '找出 2 隻一模一樣的蜜蜂！',
            speakText: '這五隻蜜蜂裡，有兩隻長得一模一樣，請把它們都點出來！',
            answers: ['b3', 'b4'],
            options: [
              { id: 'b1', svg: img10('pair-bee-1.png', '蜜蜂1') },
              { id: 'b2', svg: img10('pair-bee-2.png', '蜜蜂2') },
              { id: 'b3', svg: img10('pair-bee-ok.png', '蜜蜂3') },
              { id: 'b4', svg: img10('pair-bee-ok.png', '蜜蜂4') },
              { id: 'b5', svg: img10('pair-bee-5.png', '蜜蜂5') }
            ]
          },
          {
            id: 'p2-q6', type: 'choice', mark: '✓',
            prompt: '找出 2 隻一模一樣的螃蟹！',
            speakText: '這五隻螃蟹裡，有兩隻長得一模一樣，請把它們都點出來！',
            answers: ['c1', 'c2'],
            options: [
              { id: 'c1', svg: img10('pair-crab-ok.png', '螃蟹1') },
              { id: 'c2', svg: img10('pair-crab-ok.png', '螃蟹2') },
              { id: 'c3', svg: img10('pair-crab-3.png', '螃蟹3') },
              { id: 'c4', svg: img10('pair-crab-4.png', '螃蟹4') },
              { id: 'c5', svg: img10('pair-crab-5.png', '螃蟹5') }
            ]
          },
          {
            id: 'p2-q7', type: 'choice', mark: '✓',
            prompt: '找出 2 隻一模一樣的母雞！',
            speakText: '這五隻雞裡，有兩隻母雞長得一模一樣，請把它們都點出來！',
            answers: ['h3', 'h4'],
            options: [
              { id: 'h1', svg: img10('pair-hen-1.png', '母雞1') },
              { id: 'h2', svg: img10('pair-hen-2.png', '公雞2') },
              { id: 'h3', svg: img10('pair-hen-ok.png', '母雞3') },
              { id: 'h4', svg: img10('pair-hen-ok.png', '母雞4') },
              { id: 'h5', svg: img10('pair-hen-5.png', '母雞5') }
            ]
          }
        ]
      }
    ]
  });
})();
