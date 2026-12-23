(function () {
  'use strict';

  var IMG = 'assets/day12/';

  function imgTag(file, cls, alt) {
    return '<img src="' + IMG + file + '" class="' + cls + '" alt="' + (alt || '') + '" draggable="false">';
  }

  // Generate an exact square jigsaw piece SVG path centered at (0, 0) with half-size s.
  // edges = [top, right, bottom, left], each +1 (outward tab) or -1 (inward blank) or 0 (flat).
  function jigsawPath(s, edges) {
    var knobR = s * 0.27;
    var neck = s * 0.26;
    function side(x1, y1, x2, y2, nx, ny, kind) {
      if (!kind) return ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      var dx = x2 - x1;
      var dy = y2 - y1;
      var mx = (x1 + x2) / 2;
      var my = (y1 + y2) / 2;
      var ax = mx - (dx / (2 * s)) * neck;
      var ay = my - (dy / (2 * s)) * neck;
      var bx = mx + (dx / (2 * s)) * neck;
      var by = my + (dy / (2 * s)) * neck;
      var tx = mx + nx * kind * knobR * 1.65;
      var ty = my + ny * kind * knobR * 1.65;
      var c1x = ax + nx * kind * knobR * 0.25 - (dx / (2 * s)) * (knobR * 0.72);
      var c1y = ay + ny * kind * knobR * 0.25 - (dy / (2 * s)) * (knobR * 0.72);
      var c2x = tx - (dx / (2 * s)) * (knobR * 1.25);
      var c2y = ty - (dy / (2 * s)) * (knobR * 1.25);
      var c3x = tx + (dx / (2 * s)) * (knobR * 1.25);
      var c3y = ty + (dy / (2 * s)) * (knobR * 1.25);
      var c4x = bx + nx * kind * knobR * 0.25 + (dx / (2 * s)) * (knobR * 0.72);
      var c4y = by + ny * kind * knobR * 0.25 + (dy / (2 * s)) * (knobR * 0.72);
      return ' L ' + ax.toFixed(1) + ' ' + ay.toFixed(1) +
        ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + tx.toFixed(1) + ' ' + ty.toFixed(1) +
        ' C ' + c3x.toFixed(1) + ' ' + c3y.toFixed(1) + ', ' + c4x.toFixed(1) + ' ' + c4y.toFixed(1) + ', ' + bx.toFixed(1) + ' ' + by.toFixed(1) +
        ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    }
    return 'M ' + (-s) + ' ' + (-s) +
      side(-s, -s, s, -s, 0, -1, edges[0]) +
      side(s, -s, s, s, 1, 0, edges[1]) +
      side(s, s, -s, s, 0, 1, edges[2]) +
      side(-s, s, -s, -s, -1, 0, edges[3]) +
      ' Z';
  }

  // Unique [T, R, B, L] signatures for pieces 1..7 (+1 tab out, -1 blank in).
  // Rotated +45° clockwise in the diamond board:
  //   Center (5): [-1, +1, -1, +1]
  //   TL (6) touches 5's left:  6.R = -1 = opposite(5.L)
  //   TR (1) touches 5's top:   1.B = +1 = opposite(5.T)
  //   BL (3) touches 5's bot:   3.T = +1 = opposite(5.B)
  //   BR (2) touches 5's right: 2.L = -1 = opposite(5.R)
  var JIGSAW_PIECES = {
    1: { edges: [1, 1, 1, 1], fill: '#ffb366', stroke: '#9a4f00' },
    2: { edges: [-1, 1, 1, -1], fill: '#ffe57f', stroke: '#946c00' },
    3: { edges: [1, -1, -1, 1], fill: '#7fd49a', stroke: '#1f6a39' },
    4: { edges: [-1, -1, -1, -1], fill: '#ffadc6', stroke: '#993254' },
    5: { edges: [-1, 1, -1, 1], fill: '#8ad8f0', stroke: '#14627a' },
    6: { edges: [1, -1, 1, 1], fill: '#c8a8ea', stroke: '#553282' },
    7: { edges: [1, 1, -1, -1], fill: '#c4e879', stroke: '#4d6c11' }
  };

  function buildJigsawSceneSvg() {
    var s = 27;
    var boardS = 35;
    var d = boardS * Math.SQRT2;
    var cx = 486;
    var cy = 128;

    var bankPositions = [
      { id: 1, x: 64, y: 60 },
      { id: 2, x: 152, y: 60 },
      { id: 3, x: 240, y: 60 },
      { id: 4, x: 108, y: 132 },
      { id: 5, x: 196, y: 132 },
      { id: 6, x: 108, y: 204 },
      { id: 7, x: 196, y: 204 }
    ];

    var svg = '<svg class="day12-jigsaw-svg" viewBox="0 0 650 258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1到7號拼圖配對">';
    // Bank frame
    svg += '<rect x="12" y="10" width="280" height="238" rx="20" fill="#fff5f2" stroke="#e2b8ad" stroke-width="3" stroke-dasharray="8 6"/>';

    bankPositions.forEach(function (bp) {
      var p = JIGSAW_PIECES[bp.id];
      svg += '<g transform="translate(' + bp.x + ',' + bp.y + ')">';
      svg += '<path d="' + jigsawPath(s, p.edges) + '" fill="' + p.fill + '" stroke="' + p.stroke + '" stroke-width="2.6" stroke-linejoin="round"/>';
      svg += '<text x="0" y="9" text-anchor="middle" font-size="24" font-weight="900" fill="#2c241b">' + bp.id + '</text>';
      svg += '</g>';
    });

    // Arrow hint between bank and rotated diamond board
    svg += '<g transform="translate(318,128)">';
    svg += '<text x="0" y="-12" text-anchor="middle" font-size="26" font-weight="900" fill="#d97706">↻</text>';
    svg += '<text x="0" y="20" text-anchor="middle" font-size="28" font-weight="900" fill="#d97706">→</text>';
    svg += '</g>';

    // Right 5-slot rotated diamond board (every piece rotated +45°)
    // Top-Left (6)
    svg += '<g transform="translate(' + (cx - d).toFixed(1) + ',' + (cy - d).toFixed(1) + ') rotate(45)">';
    svg += '<path d="' + jigsawPath(boardS, JIGSAW_PIECES[6].edges) + '" fill="#f3f4f6" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>';
    svg += '</g>';
    svg += '<text x="' + (cx - d).toFixed(1) + '" y="' + (cy - d + 6).toFixed(1) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#475569">左上</text>';

    // Top-Right (1)
    svg += '<g transform="translate(' + (cx + d).toFixed(1) + ',' + (cy - d).toFixed(1) + ') rotate(45)">';
    svg += '<path d="' + jigsawPath(boardS, JIGSAW_PIECES[1].edges) + '" fill="#f3f4f6" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>';
    svg += '</g>';
    svg += '<text x="' + (cx + d).toFixed(1) + '" y="' + (cy - d + 6).toFixed(1) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#475569">右上</text>';

    // Bottom-Left (3)
    svg += '<g transform="translate(' + (cx - d).toFixed(1) + ',' + (cy + d).toFixed(1) + ') rotate(45)">';
    svg += '<path d="' + jigsawPath(boardS, JIGSAW_PIECES[3].edges) + '" fill="#f3f4f6" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>';
    svg += '</g>';
    svg += '<text x="' + (cx - d).toFixed(1) + '" y="' + (cy + d + 6).toFixed(1) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#475569">左下</text>';

    // Bottom-Right (2)
    svg += '<g transform="translate(' + (cx + d).toFixed(1) + ',' + (cy + d).toFixed(1) + ') rotate(45)">';
    svg += '<path d="' + jigsawPath(boardS, JIGSAW_PIECES[2].edges) + '" fill="#f3f4f6" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>';
    svg += '</g>';
    svg += '<text x="' + (cx + d).toFixed(1) + '" y="' + (cy + d + 6).toFixed(1) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#475569">右下</text>';

    // Center example (5) - cyan filled!
    svg += '<g transform="translate(' + cx + ',' + cy + ') rotate(45)">';
    svg += '<path d="' + jigsawPath(boardS, JIGSAW_PIECES[5].edges) + '" fill="' + JIGSAW_PIECES[5].fill + '" stroke="' + JIGSAW_PIECES[5].stroke + '" stroke-width="3.2" stroke-linejoin="round"/>';
    svg += '</g>';
    svg += '<text x="' + cx + '" y="' + (cy + 9) + '" text-anchor="middle" font-size="25" font-weight="900" fill="#0f172a">5</text>';

    svg += '</svg>';
    return svg;
  }

  function buildExCrabSvg() {
    return '<div class="day10-ex-strip">' +
      imgTag('crab-ex-board.png', 'day12-piece-img', '螃蟹拼圖例題') +
      '<span class="day10-ex-arrow">→</span>' +
      '<span class="day10-ex-strip-item">' + imgTag('crab-ex-p1.png', 'day12-piece-img', '錯') + '</span>' +
      '<span class="day10-ex-strip-item is-ok">' + imgTag('crab-ex-p2.png', 'day12-piece-img', '對') + '<span class="day10-ex-badge">✓</span></span>' +
      '</div>';
  }

  function buildExHermitSvg() {
    return '<div class="day10-ex-strip">' +
      imgTag('ex-hermit.png', 'day12-piece-img', '寄居蟹例題') +
      '<span class="day10-ex-arrow">→</span>' +
      '<span class="day10-ex-strip-item is-ok">' + imgTag('ex-hermit-o1.png', 'day12-piece-img', '對') + '<span class="day10-ex-badge">✓</span></span>' +
      '<span class="day10-ex-strip-item">' + imgTag('ex-hermit-o2.png', 'day12-piece-img', '錯') + '</span>' +
      '</div>';
  }

  function buildExScarecrowSvg() {
    return '<div class="day10-ex-strip">' +
      imgTag('scarecrow-1.png', 'day12-scarecrow-tile', '例題圖塊') +
      '<span class="day10-ex-arrow">→</span>' +
      '<span class="mark-chip check" style="font-size:28px;padding:2px 12px;">○</span>' +
      '</div>';
  }

  function buildQuadScene(srcFile, cutFile, label) {
    return '<div class="day10-ex-strip" style="gap:14px;">' +
      imgTag(srcFile, 'day12-animal-img', label) +
      '<span class="day10-ex-arrow">→</span>' +
      imgTag(cutFile, 'day12-animal-img', label + '缺塊') +
      '</div>';
  }

  function buildExHamburgerSvg() {
    return '<div class="day10-ex-strip">' +
      imgTag('q2-ex-src.png', 'day12-scarecrow-tile', '漢堡') +
      imgTag('q2-ex-cut.png', 'day12-scarecrow-tile', '漢堡缺塊') +
      '<span class="day10-ex-arrow">→</span>' +
      '<span class="day10-ex-strip-item">' + imgTag('q2-ex-o1.png', 'day12-scarecrow-tile', '1') + '</span>' +
      '<span class="day10-ex-strip-item is-ok">' + imgTag('q2-ex-o2.png', 'day12-scarecrow-tile', '2') + '<span class="day10-ex-badge">✓</span></span>' +
      '<span class="day10-ex-strip-item">' + imgTag('q2-ex-o3.png', 'day12-scarecrow-tile', '3') + '</span>' +
      '<span class="day10-ex-strip-item">' + imgTag('q2-ex-o4.png', 'day12-scarecrow-tile', '4') + '</span>' +
      '</div>';
  }

  function buildExLadybugSvg() {
    return '<div class="day10-ex-strip">' +
      imgTag('q3-ex-src.png', 'day12-scarecrow-tile', '瓢蟲') +
      imgTag('q3-ex-cut.png', 'day12-scarecrow-tile', '瓢蟲缺塊') +
      '<span class="day10-ex-arrow">→</span>' +
      '<span class="day10-ex-strip-item is-ok">' + imgTag('q3-ex-o1.png', 'day12-scarecrow-tile', '1') + '<span class="day10-ex-badge">✓</span></span>' +
      '<span class="day10-ex-strip-item">' + imgTag('q3-ex-o2.png', 'day12-scarecrow-tile', '2') + '</span>' +
      '</div>';
  }

  window.MPM.registerUnit({
    id: 'practice-12',
    category: 'practice',
    number: 12,
    title: '拼圖配對與缺塊觀察',
    subtitle: '第 1 頁：拼圖卡榫｜第 2 頁：局部與缺塊',
    iconSvg: '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
      '<g transform="translate(40,40)">' +
      '<path d="' + jigsawPath(22, [1, -1, 1, 1]) + '" fill="#c8a8ea" stroke="#553282" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="-7" cy="-4" r="3" fill="#2c241b"/>' +
      '<circle cx="7" cy="-4" r="3" fill="#2c241b"/>' +
      '<path d="M-8,6 Q0,13 8,6" fill="none" stroke="#2c241b" stroke-width="3" stroke-linecap="round"/>' +
      '</g></svg>',
    pages: [
      {
        title: '第 1 頁：找缺塊・凹凸卡榫・動物局部',
        questions: [
          {
            id: 'p1-q1',
            type: 'choice',
            cols: 3,
            mark: '✓',
            prompt: '麋鹿拼圖少了哪 2 塊？點出來打 ✓',
            speakText: '麋鹿拼圖少了兩塊，請點出正確的兩塊拼圖喔',
            multiInfoText: '找到 1 塊了！再找另外缺的那 1 塊喔！',
            wrongText: '看看黑色洞的邊緣形狀與麋鹿身體喔！',
            exampleSvg: buildExCrabSvg(),
            sceneSvg: '<div class="day10-ex-strip">' + imgTag('deer-board.png', 'day12-puzzle-board', '麋鹿3x3缺2塊拼圖') + '</div>',
            options: [
              { id: 'p1', svg: imgTag('deer-p1.png', 'day12-piece-img', '第1塊'), label: '左上' },
              { id: 'p2', svg: imgTag('deer-p2.png', 'day12-piece-img', '第2塊'), label: '右上' },
              { id: 'p3', svg: imgTag('deer-p3.png', 'day12-piece-img', '第3塊'), label: '左中' },
              { id: 'p4', svg: imgTag('deer-p4.png', 'day12-piece-img', '第4塊'), label: '右中' },
              { id: 'p5', svg: imgTag('deer-p5.png', 'day12-piece-img', '第5塊'), label: '左下' },
              { id: 'p6', svg: imgTag('deer-p6.png', 'day12-piece-img', '第6塊'), label: '右下' }
            ],
            answers: ['p2', 'p3'],
            wrongHint: '答案是右上（第 2 塊，後腳）與左中（第 3 塊，眼睛耳朵）'
          },
          {
            id: 'p1-q2',
            type: 'seq-fill',
            prompt: '轉一轉拼圖，填進對應的號碼（5 是例題）',
            speakText: '看清楚凸出來和凹進去的形狀，把拼圖號碼填進格子裡',
            sceneSvg: buildJigsawSceneSvg(),
            keypad: ['1', '2', '3', '4', '5', '6', '7'],
            items: [
              { text: '5', label: '中間', accent: true },
              { blankId: 'tl', label: '左上', answer: '6' },
              { blankId: 'tr', label: '右上', answer: '1' },
              { blankId: 'bl', label: '左下', answer: '3' },
              { blankId: 'br', label: '右下', answer: '2' }
            ],
            wrongHint: '中間 5 的四邊分別卡上：左上=6、右上=1、左下=3、右下=2'
          },
          {
            id: 'p1-q3',
            type: 'choice',
            mark: '✓',
            prompt: '哪一塊是這隻蜜蜂的？打 ✓',
            speakText: '看看哪一塊拼圖跟蜜蜂的方向完全一樣',
            exampleSvg: buildExHermitSvg(),
            sceneSvg: '<div class="day10-ex-strip">' + imgTag('bee-src.png', 'day12-animal-img', '蜜蜂') + '</div>',
            options: [
              { id: 'o1', svg: imgTag('bee-o1.png', 'day12-piece-img', '左邊拼圖'), label: '左邊' },
              { id: 'o2', svg: imgTag('bee-o2.png', 'day12-piece-img', '右邊拼圖'), label: '右邊' }
            ],
            answer: 'o2',
            wrongHint: '注意看蜜蜂透明翅膀在右邊喔！答案是右邊'
          },
          {
            id: 'p1-q4',
            type: 'choice',
            mark: '✓',
            prompt: '哪一塊是這隻麋鹿的？打 ✓',
            speakText: '看看哪一塊拼圖跟麋鹿的方向完全一樣',
            sceneSvg: '<div class="day10-ex-strip">' + imgTag('deer-src.png', 'day12-animal-img', '麋鹿') + '</div>',
            options: [
              { id: 'o1', svg: imgTag('deer-o1.png', 'day12-piece-img', '左邊拼圖'), label: '左邊' },
              { id: 'o2', svg: imgTag('deer-o2.png', 'day12-piece-img', '右邊拼圖'), label: '右邊' }
            ],
            answer: 'o1',
            wrongHint: '比對麋鹿臉部與紅鼻子方向，答案是左邊'
          },
          {
            id: 'p1-q5',
            type: 'choice',
            mark: '✓',
            prompt: '哪一塊是這隻青蛙的？打 ✓',
            speakText: '看看哪一塊拼圖跟青蛙一模一樣',
            sceneSvg: '<div class="day10-ex-strip">' + imgTag('frog-src.png', 'day12-animal-img', '青蛙') + '</div>',
            options: [
              { id: 'o1', svg: imgTag('frog-o1.png', 'day12-piece-img', '左邊拼圖'), label: '左邊' },
              { id: 'o2', svg: imgTag('frog-o2.png', 'day12-piece-img', '右邊拼圖'), label: '右邊' }
            ],
            answer: 'o1',
            wrongHint: '仔細看眼睛和手指方向，答案是左邊'
          }
        ]
      },
      {
        title: '第 2 頁：2×2 裁切 ○/✗・缺 1/4 格・圓形缺塊',
        questions: [
          {
            id: 'p2-q1',
            type: 'dual-mark',
            prompt: '上排小圖跟稻草人小鳥一樣嗎？（○ 有 / ✗ 沒有）',
            speakText: '對照左邊切成四格的稻草人小鳥，有一模一樣的打圈，不一樣的打叉',
            marks: {
              yes: '○',
              no: '✗',
              yesLabel: '○ 有',
              noLabel: '✗ 沒有',
              wrongMsg: '再對照稻草人小鳥的四格看看喔！'
            },
            exampleSvg: buildExScarecrowSvg(),
            sceneSvg: '<div class="day10-ex-strip">' + imgTag('scarecrow-full.png', 'day12-scarecrow-full', '稻草人小鳥2x2') + '</div>',
            options: [
              { id: 't2', svg: imgTag('scarecrow-2.png', 'day12-scarecrow-tile', '上排第2張'), label: '第 2 張' },
              { id: 't3', svg: imgTag('scarecrow-3.png', 'day12-scarecrow-tile', '上排第3張'), label: '第 3 張' },
              { id: 't4', svg: imgTag('scarecrow-4.png', 'day12-scarecrow-tile', '上排第4張'), label: '第 4 張' }
            ],
            answers: { t2: '✗', t3: '○', t4: '✗' },
            wrongHint: '上排左起：例題 ○、第 2 張 ✗、第 3 張 ○、第 4 張 ✗'
          },
          {
            id: 'p2-q2',
            type: 'dual-mark',
            prompt: '下排小圖跟稻草人小鳥一樣嗎？（○ 有 / ✗ 沒有）',
            speakText: '繼續對照稻草人小鳥的四格，一樣的打圈，不一樣的打叉',
            marks: {
              yes: '○',
              no: '✗',
              yesLabel: '○ 有',
              noLabel: '✗ 沒有',
              wrongMsg: '再仔細看格子邊線切到的地方喔！'
            },
            sceneSvg: '<div class="day10-ex-strip">' + imgTag('scarecrow-full.png', 'day12-scarecrow-full', '稻草人小鳥2x2') + '</div>',
            options: [
              { id: 't5', svg: imgTag('scarecrow-5.png', 'day12-scarecrow-tile', '下排第1張'), label: '第 1 張' },
              { id: 't6', svg: imgTag('scarecrow-6.png', 'day12-scarecrow-tile', '下排第2張'), label: '第 2 張' },
              { id: 't7', svg: imgTag('scarecrow-7.png', 'day12-scarecrow-tile', '下排第3張'), label: '第 3 張' },
              { id: 't8', svg: imgTag('scarecrow-8.png', 'day12-scarecrow-tile', '下排第4張'), label: '第 4 張' }
            ],
            answers: { t5: '○', t6: '✗', t7: '✗', t8: '○' },
            wrongHint: '下排左起：第 1 張 ○、第 2 張 ✗、第 3 張 ✗、第 4 張 ○'
          },
          {
            id: 'p2-q3',
            type: 'choice',
            mark: '✓',
            prompt: '草帽小鳥少了哪一塊？打 ✓',
            speakText: '看看草帽小鳥右下角少了哪一塊',
            exampleSvg: buildExHamburgerSvg(),
            sceneSvg: buildQuadScene('q2-bird1-src.png', 'q2-bird1-cut.png', '草帽小鳥'),
            options: [
              { id: 'o1', svg: imgTag('q2-bird1-o1.png', 'day12-quad-img', '第1個') },
              { id: 'o2', svg: imgTag('q2-bird1-o2.png', 'day12-quad-img', '第2個') },
              { id: 'o3', svg: imgTag('q2-bird1-o3.png', 'day12-quad-img', '第3個') },
              { id: 'o4', svg: imgTag('q2-bird1-o4.png', 'day12-quad-img', '第4個') }
            ],
            answer: 'o1',
            wrongHint: '右下角缺的是小鳥左半側身體與腳，答案是第 1 個'
          },
          {
            id: 'p2-q4',
            type: 'choice',
            mark: '✓',
            prompt: '黑白鳥少了哪一塊？打 ✓',
            speakText: '看看黑白鳥左上角少了哪一塊',
            sceneSvg: buildQuadScene('q2-bird2-src.png', 'q2-bird2-cut.png', '黑白鳥'),
            options: [
              { id: 'o1', svg: imgTag('q2-bird2-o1.png', 'day12-quad-img', '第1個') },
              { id: 'o2', svg: imgTag('q2-bird2-o2.png', 'day12-quad-img', '第2個') },
              { id: 'o3', svg: imgTag('q2-bird2-o3.png', 'day12-quad-img', '第3個') },
              { id: 'o4', svg: imgTag('q2-bird2-o4.png', 'day12-quad-img', '第4個') }
            ],
            answer: 'o4',
            wrongHint: '左上角缺的是黃嘴巴朝左的小鳥頭，答案是第 4 個'
          },
          {
            id: 'p2-q5',
            type: 'choice',
            mark: '✓',
            prompt: '紅汽車少了哪一塊？打 ✓',
            speakText: '看看紅色小汽車左下角少了哪一塊',
            sceneSvg: buildQuadScene('q2-car-src.png', 'q2-car-cut.png', '紅汽車'),
            options: [
              { id: 'o1', svg: imgTag('q2-car-o1.png', 'day12-quad-img', '第1個') },
              { id: 'o2', svg: imgTag('q2-car-o2.png', 'day12-quad-img', '第2個') },
              { id: 'o3', svg: imgTag('q2-car-o3.png', 'day12-quad-img', '第3個') },
              { id: 'o4', svg: imgTag('q2-car-o4.png', 'day12-quad-img', '第4個') }
            ],
            answer: 'o3',
            wrongHint: '左下角缺的是車頭底下的輪子，答案是第 3 個'
          },
          {
            id: 'p2-q6',
            type: 'choice',
            mark: '✓',
            prompt: '公雞的圓洞要補哪一塊？打 ✓',
            speakText: '看看公雞中間圓洞要補哪一塊',
            exampleSvg: buildExLadybugSvg(),
            sceneSvg: buildQuadScene('q3-rooster-src.png', 'q3-rooster-cut.png', '公雞'),
            options: [
              { id: 'o1', svg: imgTag('q3-rooster-o1.png', 'day12-quad-img', '第1個'), label: '第 1 個' },
              { id: 'o2', svg: imgTag('q3-rooster-o2.png', 'day12-quad-img', '第2個'), label: '第 2 個' }
            ],
            answer: 'o1',
            wrongHint: '答案是第 1 個（藍綠身體和黃翅膀）'
          },
          {
            id: 'p2-q7',
            type: 'choice',
            mark: '✓',
            prompt: '螃蟹的圓洞要補哪一塊？打 ✓',
            speakText: '看看螃蟹左邊圓洞要補哪一塊',
            sceneSvg: buildQuadScene('q3-crab-src.png', 'q3-crab-cut.png', '螃蟹'),
            options: [
              { id: 'o1', svg: imgTag('q3-crab-o1.png', 'day12-quad-img', '第1個'), label: '第 1 個' },
              { id: 'o2', svg: imgTag('q3-crab-o2.png', 'day12-quad-img', '第2個'), label: '第 2 個' }
            ],
            answer: 'o1',
            wrongHint: '答案是第 1 個（左邊鉗子）'
          },
          {
            id: 'p2-q8',
            type: 'choice',
            mark: '✓',
            prompt: '小熊的圓洞要補哪一塊？打 ✓',
            speakText: '看看小熊圓洞要補哪一塊',
            sceneSvg: buildQuadScene('q3-bear-src.png', 'q3-bear-cut.png', '小熊'),
            options: [
              { id: 'o1', svg: imgTag('q3-bear-o1.png', 'day12-quad-img', '第1個'), label: '第 1 個' },
              { id: 'o2', svg: imgTag('q3-bear-o2.png', 'day12-quad-img', '第 2 個'), label: '第 2 個' },
              { id: 'o3', svg: imgTag('q3-bear-o3.png', 'day12-quad-img', '第 3 個'), label: '第 3 個' }
            ],
            answer: 'o3',
            wrongHint: '答案是第 3 個（肚子和背面小尾巴）'
          }
        ]
      }
    ]
  });
})();
