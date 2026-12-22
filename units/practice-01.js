(function () {
  'use strict';

  function miniCheckBox(x, y, mark) {
    var inner = '';
    if (mark === '✓') {
      inner = '<path d="M' + (x + 7) + ' ' + (y + 18) + ' L' + (x + 15) + ' ' + (y + 26) + ' L' + (x + 28) + ' ' + (y + 9) + '" fill="none" stroke="#1f7a38" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (mark === '✗') {
      inner = '<path d="M' + (x + 9) + ' ' + (y + 9) + ' L' + (x + 25) + ' ' + (y + 25) + ' M' + (x + 25) + ' ' + (y + 9) + ' L' + (x + 9) + ' ' + (y + 25) + '" fill="none" stroke="#c93838" stroke-width="5" stroke-linecap="round"/>';
    }
    return '<rect x="' + x + '" y="' + y + '" width="34" height="34" rx="8" fill="#ffffff" stroke="#3c3228" stroke-width="3.5"/>' + inner;
  }

  function svgFish(cx, cy, dir, bodyColor) {
    var flip = dir < 0 ? ' transform="translate(' + (cx * 2) + ',0) scale(-1,1)"' : '';
    return '<g' + flip + '>' +
      '<polygon points="' + (cx - 12) + ',' + cy + ' ' + (cx - 24) + ',' + (cy - 9) + ' ' + (cx - 24) + ',' + (cy + 9) + '" fill="' + bodyColor + '" stroke="#5c3317" stroke-width="2" stroke-linejoin="round"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="14" ry="9" fill="' + bodyColor + '" stroke="#5c3317" stroke-width="2"/>' +
      '<circle cx="' + (cx + 6) + '" cy="' + (cy - 2) + '" r="2.2" fill="#2d1f14"/>' +
      '<path d="M' + (cx + 11) + ' ' + (cy + 2) + ' Q' + (cx + 7) + ' ' + (cy + 5) + ' ' + (cx + 4) + ' ' + (cy + 3) + '" fill="none" stroke="#5c3317" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g>';
  }

  function svgFlower(cx, cy, petalColor, scale) {
    var s = scale || 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' +
      '<circle cx="0" cy="-11" r="7" fill="' + petalColor + '"/>' +
      '<circle cx="10.5" cy="-3.5" r="7" fill="' + petalColor + '"/>' +
      '<circle cx="6.5" cy="9" r="7" fill="' + petalColor + '"/>' +
      '<circle cx="-6.5" cy="9" r="7" fill="' + petalColor + '"/>' +
      '<circle cx="-10.5" cy="-3.5" r="7" fill="' + petalColor + '"/>' +
      '<circle cx="0" cy="0" r="6" fill="#ffd43b" stroke="#996b00" stroke-width="1.5"/>' +
      '</g>';
  }

  function svgPencil(x, topY, bottomY, angle, color) {
    return '<g transform="rotate(' + angle + ' ' + x + ' ' + bottomY + ')">' +
      '<rect x="' + (x - 6) + '" y="' + (topY + 14) + '" width="12" height="' + (bottomY - topY - 14) + '" rx="2" fill="' + color + '" stroke="#3c3228" stroke-width="2.2"/>' +
      '<polygon points="' + (x - 6) + ',' + (topY + 14) + ' ' + (x + 6) + ',' + (topY + 14) + ' ' + x + ',' + topY + '" fill="#ffe4b5" stroke="#3c3228" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="' + (x - 2.5) + ',' + (topY + 6) + ' ' + (x + 2.5) + ',' + (topY + 6) + ' ' + x + ',' + topY + '" fill="#3c3228"/>' +
      '<rect x="' + (x - 3) + '" y="' + (topY + 18) + '" width="2.5" height="' + Math.max(12, bottomY - topY - 30) + '" fill="rgba(255,255,255,0.4)"/>' +
      '</g>';
  }

  function svgCookieStack(count) {
    var html = '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">';
    html += '<ellipse cx="110" cy="166" rx="88" ry="12" fill="#f1e4c9"/>';
    // Milk bottle on right
    html += '<g transform="translate(138, 66)">' +
      '<rect x="6" y="18" width="42" height="80" rx="10" fill="#eef6ff" stroke="#3c3228" stroke-width="3.5"/>' +
      '<rect x="9" y="34" width="36" height="60" rx="6" fill="#ffffff"/>' +
      '<rect x="13" y="4" width="28" height="16" rx="4" fill="#eef6ff" stroke="#3c3228" stroke-width="3.5"/>' +
      '<rect x="11" y="0" width="32" height="8" rx="4" fill="#ff7b7b" stroke="#3c3228" stroke-width="3"/>' +
      '<path d="M16 58 Q27 65 38 58" fill="none" stroke="#68a0e6" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
    // Stacked sesame cookies / burger buns
    var baseY = 152;
    var step = 22;
    for (var i = 0; i < count; i++) {
      var y = baseY - i * step;
      html += '<g>';
      html += '<rect x="34" y="' + (y - 6) + '" width="92" height="18" rx="9" fill="#e8a45c" stroke="#5c3410" stroke-width="3"/>';
      html += '<ellipse cx="80" cy="' + (y - 5) + '" rx="46" ry="12" fill="#f5c07a" stroke="#5c3410" stroke-width="3"/>';
      // Sesame dots
      html += '<circle cx="62" cy="' + (y - 8) + '" r="2.2" fill="#5c3410"/>';
      html += '<circle cx="80" cy="' + (y - 10) + '" r="2.2" fill="#5c3410"/>';
      html += '<circle cx="98" cy="' + (y - 7) + '" r="2.2" fill="#5c3410"/>';
      html += '<circle cx="71" cy="' + (y - 3) + '" r="2" fill="#5c3410"/>';
      html += '<circle cx="90" cy="' + (y - 2) + '" r="2" fill="#5c3410"/>';
      html += '</g>';
    }
    html += '</svg>';
    return html;
  }

  function svgPenguinWithBall(ballRadius) {
    var big = ballRadius > 32;
    var ballX = big ? 132 : 126;
    var ballY = big ? 118 : 126;
    return '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="105" cy="170" rx="68" ry="10" fill="#efe4cf"/>' +
      // Feet
      '<ellipse cx="72" cy="164" rx="14" ry="7" fill="#ff9f1c" stroke="#5c3410" stroke-width="3"/>' +
      '<ellipse cx="108" cy="164" rx="14" ry="7" fill="#ff9f1c" stroke="#5c3410" stroke-width="3"/>' +
      // Hair tufts
      '<path d="M84 36 Q78 22 72 28" fill="none" stroke="#3c3228" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M96 34 Q98 18 106 24" fill="none" stroke="#3c3228" stroke-width="3.5" stroke-linecap="round"/>' +
      // Body
      '<ellipse cx="90" cy="116" rx="44" ry="48" fill="#4f6d8a" stroke="#2c3e50" stroke-width="3.5"/>' +
      '<ellipse cx="92" cy="122" rx="30" ry="36" fill="#fffdf8"/>' +
      // Head
      '<circle cx="90" cy="64" r="32" fill="#4f6d8a" stroke="#2c3e50" stroke-width="3.5"/>' +
      '<ellipse cx="95" cy="68" rx="22" ry="20" fill="#fffdf8"/>' +
      // Eyes & beak
      '<circle cx="88" cy="63" r="4" fill="#2c3e50"/>' +
      '<circle cx="104" cy="63" r="4" fill="#2c3e50"/>' +
      '<circle cx="89" cy="61.5" r="1.4" fill="#fff"/>' +
      '<circle cx="105" cy="61.5" r="1.4" fill="#fff"/>' +
      '<polygon points="91,70 103,70 97,79" fill="#ff9f1c" stroke="#5c3410" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="79" cy="72" r="4.5" fill="#ffb3b3" opacity="0.8"/>' +
      '<circle cx="111" cy="72" r="4.5" fill="#ffb3b3" opacity="0.8"/>' +
      // Back flipper
      '<ellipse cx="52" cy="114" rx="11" ry="22" transform="rotate(24 52 114)" fill="#4f6d8a" stroke="#2c3e50" stroke-width="3"/>' +
      // Basketball
      '<circle cx="' + ballX + '" cy="' + ballY + '" r="' + ballRadius + '" fill="#ff7f2a" stroke="#5c2d08" stroke-width="3.5"/>' +
      '<path d="M' + (ballX - ballRadius) + ' ' + ballY + ' Q' + ballX + ' ' + (ballY - 8) + ' ' + (ballX + ballRadius) + ' ' + ballY + '" fill="none" stroke="#5c2d08" stroke-width="2.5"/>' +
      '<path d="M' + ballX + ' ' + (ballY - ballRadius) + ' L' + ballX + ' ' + (ballY + ballRadius) + '" fill="none" stroke="#5c2d08" stroke-width="2.5"/>' +
      '<path d="M' + (ballX - ballRadius * 0.65) + ' ' + (ballY - ballRadius * 0.72) + ' Q' + (ballX - ballRadius * 0.25) + ' ' + ballY + ' ' + (ballX - ballRadius * 0.65) + ' ' + (ballY + ballRadius * 0.72) + '" fill="none" stroke="#5c2d08" stroke-width="2.2"/>' +
      '<path d="M' + (ballX + ballRadius * 0.65) + ' ' + (ballY - ballRadius * 0.72) + ' Q' + (ballX + ballRadius * 0.25) + ' ' + ballY + ' ' + (ballX + ballRadius * 0.65) + ' ' + (ballY + ballRadius * 0.72) + '" fill="none" stroke="#5c2d08" stroke-width="2.2"/>' +
      // Front flipper hugging ball
      '<ellipse cx="105" cy="118" rx="10" ry="20" transform="rotate(-38 105 118)" fill="#4f6d8a" stroke="#2c3e50" stroke-width="3"/>' +
      '</svg>';
  }

  function svgTableWithTeapot(scale) {
    return '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="110" cy="168" rx="' + (76 * scale) + '" ry="10" fill="#efe4cf"/>' +
      '<g transform="translate(110,164) scale(' + scale + ') translate(-110,-164)">' +
      // Table legs
      '<path d="M52 104 L42 164 L58 164 L68 104 Z" fill="#a86d3f" stroke="#4a2e16" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M168 104 L178 164 L162 164 L152 104 Z" fill="#a86d3f" stroke="#4a2e16" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<rect x="52" y="132" width="116" height="12" rx="4" fill="#c78752" stroke="#4a2e16" stroke-width="3"/>' +
      // Table top
      '<ellipse cx="110" cy="100" rx="74" ry="18" fill="#d99b66" stroke="#4a2e16" stroke-width="3.5"/>' +
      '<ellipse cx="110" cy="96" rx="70" ry="14" fill="#eab37f" stroke="#4a2e16" stroke-width="2"/>' +
      // Cute teapot on top
      '<path d="M84 72 Q70 72 72 82 Q75 88 86 86" fill="none" stroke="#3c3228" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M134 72 Q146 64 148 74" fill="none" stroke="#ff7b7b" stroke-width="7" stroke-linecap="round"/>' +
      '<ellipse cx="110" cy="74" rx="26" ry="20" fill="#ff7b7b" stroke="#5c2020" stroke-width="3.5"/>' +
      '<ellipse cx="110" cy="56" rx="14" ry="5" fill="#ffd1d1" stroke="#5c2020" stroke-width="3"/>' +
      '<circle cx="110" cy="48" r="5" fill="#ff5c5c" stroke="#5c2020" stroke-width="2.5"/>' +
      '</g></svg>';
  }

  function svgFishBowl(count, scale, fishPositions) {
    var s = scale || 1;
    var fishHtml = '';
    for (var i = 0; i < fishPositions.length; i++) {
      var fp = fishPositions[i];
      fishHtml += svgFish(fp[0], fp[1], fp[2], fp[3] || '#ff922b');
    }
    return '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="110" cy="170" rx="' + (68 * s) + '" ry="9" fill="#efe4cf"/>' +
      '<g transform="translate(110,166) scale(' + s + ') translate(-110,-166)">' +
      // Bowl body
      '<path d="M50 56 C24 98, 34 158, 72 166 L148 166 C186 158, 196 98, 170 56 Z" fill="#e0f7ff" stroke="#367591" stroke-width="4" stroke-linejoin="round"/>' +
      // Water
      '<path d="M40 86 C32 122, 42 156, 74 163 L146 163 C178 156, 188 122, 180 86 Q145 78 110 86 Q75 94 40 86 Z" fill="#89d6fb"/>' +
      // Rim
      '<ellipse cx="110" cy="56" rx="60" ry="12" fill="#f3fcff" stroke="#367591" stroke-width="4"/>' +
      // Water surface
      '<ellipse cx="110" cy="86" rx="67" ry="10" fill="#b8ebff" opacity="0.75"/>' +
      // Plants
      '<path d="M62 158 Q56 138 66 124" fill="none" stroke="#2ea44f" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M158 158 Q166 138 156 122" fill="none" stroke="#2ea44f" stroke-width="5" stroke-linecap="round"/>' +
      // Fish
      fishHtml +
      // Gloss
      '<path d="M56 96 Q48 124 62 146" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.65"/>' +
      '</g></svg>';
  }

  function svgPencilCup(count) {
    var configs5 = [
      { x: 74, topY: 30, angle: -18, color: '#ff6b6b' },
      { x: 92, topY: 22, angle: -9, color: '#ffd43b' },
      { x: 110, topY: 18, angle: 0, color: '#51cf66' },
      { x: 128, topY: 22, angle: 9, color: '#4dabf7' },
      { x: 146, topY: 30, angle: 18, color: '#cc5de8' }
    ];
    var configs3 = [
      { x: 84, topY: 26, angle: -14, color: '#ff6b6b' },
      { x: 110, topY: 18, angle: 0, color: '#ffd43b' },
      { x: 136, topY: 26, angle: 14, color: '#4dabf7' }
    ];
    var list = count === 5 ? configs5 : configs3;
    var pencils = list.map(function (p) {
      return svgPencil(p.x, p.topY, 108, p.angle, p.color);
    }).join('');
    return '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="110" cy="170" rx="64" ry="9" fill="#efe4cf"/>' +
      pencils +
      // Cup body
      '<path d="M62 86 L72 164 C73 169 147 169 148 164 L158 86 Z" fill="#5c4738" stroke="#302218" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="110" cy="86" rx="48" ry="10" fill="#7c6350" stroke="#302218" stroke-width="3.5"/>' +
      // Cute bear badge
      '<circle cx="110" cy="128" r="24" fill="#fff5e6" stroke="#302218" stroke-width="3"/>' +
      '<circle cx="96" cy="116" r="6" fill="#d99b66" stroke="#302218" stroke-width="2.5"/>' +
      '<circle cx="124" cy="116" r="6" fill="#d99b66" stroke="#302218" stroke-width="2.5"/>' +
      '<circle cx="110" cy="129" r="14" fill="#d99b66" stroke="#302218" stroke-width="2.5"/>' +
      '<circle cx="105" cy="127" r="2.2" fill="#302218"/>' +
      '<circle cx="115" cy="127" r="2.2" fill="#302218"/>' +
      '<ellipse cx="110" cy="133" rx="4.5" ry="3.2" fill="#fff5e6"/>' +
      '<circle cx="110" cy="132" r="1.8" fill="#302218"/>' +
      '</svg>';
  }

  function svgPudding(scale) {
    return '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="110" cy="164" rx="' + (76 * scale) + '" ry="11" fill="#efe4cf"/>' +
      '<g transform="translate(110,156) scale(' + scale + ') translate(-110,-156)">' +
      // Plate
      '<ellipse cx="110" cy="144" rx="76" ry="20" fill="#ffffff" stroke="#4f6d8a" stroke-width="4"/>' +
      '<ellipse cx="110" cy="140" rx="56" ry="12" fill="#eef6ff"/>' +
      // Pudding body
      '<path d="M58 138 L74 78 Q110 68 146 78 L162 138 Q110 152 58 138 Z" fill="#ffe066" stroke="#664500" stroke-width="4" stroke-linejoin="round"/>' +
      // Caramel sauce
      '<path d="M74 78 Q110 68 146 78 L149 92 Q138 102 128 91 Q116 108 104 93 Q90 106 78 92 L72 86 Z" fill="#9c4a1a" stroke="#5c2808" stroke-width="3" stroke-linejoin="round"/>' +
      // Shine
      '<path d="M84 106 L80 128" fill="none" stroke="#fff7bf" stroke-width="6" stroke-linecap="round"/>' +
      '</g></svg>';
  }

  function svgVaseWithFlowers(scale) {
    return '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="110" cy="170" rx="' + (48 * scale) + '" ry="8" fill="#efe4cf"/>' +
      '<g transform="translate(110,166) scale(' + scale + ') translate(-110,-166)">' +
      // Stems
      '<path d="M104 90 Q94 64 82 44" fill="none" stroke="#2ea44f" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M116 90 Q124 62 138 38" fill="none" stroke="#2ea44f" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="86" cy="70" rx="10" ry="5" transform="rotate(35 86 70)" fill="#51cf66" stroke="#1f7a38" stroke-width="2"/>' +
      // Flowers
      svgFlower(82, 44, '#ff6b6b', 0.95) +
      svgFlower(138, 38, '#ffa94d', 1.05) +
      // Vase
      '<path d="M88 86 L132 86 L124 104 C150 116, 150 156, 126 164 L94 164 C70 156, 70 116, 96 104 Z" fill="#a288e3" stroke="#3f2c6b" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="110" cy="86" rx="22" ry="6" fill="#cbbdf2" stroke="#3f2c6b" stroke-width="3.5"/>' +
      '<path d="M90 120 Q82 138 92 152" fill="none" stroke="#e4dcfa" stroke-width="5" stroke-linecap="round"/>' +
      '</g></svg>';
  }

  function svgBookshelf(scale) {
    return '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="110" cy="170" rx="' + (68 * scale) + '" ry="9" fill="#efe4cf"/>' +
      '<g transform="translate(110,166) scale(' + scale + ') translate(-110,-166)">' +
      // Cute alarm clock / ball on top
      '<circle cx="110" cy="36" r="14" fill="#ff922b" stroke="#5c2d08" stroke-width="3"/>' +
      '<circle cx="110" cy="36" r="9" fill="#fff7e6"/>' +
      '<path d="M110 36 L110 30 M110 36 L115 38" stroke="#3c3228" stroke-width="2.2" stroke-linecap="round"/>' +
      // Shelf outer frame
      '<rect x="52" y="50" width="116" height="114" rx="8" fill="#c98a55" stroke="#4f2f14" stroke-width="4"/>' +
      // Shelf inner compartments
      '<rect x="64" y="62" width="42" height="42" rx="4" fill="#fff4e3" stroke="#4f2f14" stroke-width="3"/>' +
      '<rect x="114" y="62" width="42" height="42" rx="4" fill="#fff4e3" stroke="#4f2f14" stroke-width="3"/>' +
      '<rect x="64" y="112" width="42" height="42" rx="4" fill="#fff4e3" stroke="#4f2f14" stroke-width="3"/>' +
      '<rect x="114" y="112" width="42" height="42" rx="4" fill="#fff4e3" stroke="#4f2f14" stroke-width="3"/>' +
      // Books
      '<rect x="70" y="72" width="10" height="30" rx="2" fill="#ff6b6b" stroke="#4f2f14" stroke-width="2"/>' +
      '<rect x="82" y="76" width="10" height="26" rx="2" fill="#ffd43b" stroke="#4f2f14" stroke-width="2"/>' +
      '<rect x="122" y="122" width="10" height="30" rx="2" fill="#4dabf7" stroke="#4f2f14" stroke-width="2"/>' +
      '<rect x="134" y="118" width="10" height="34" rx="2" fill="#51cf66" stroke="#4f2f14" stroke-width="2"/>' +
      '</g></svg>';
  }

  window.MPM.registerUnit({
    id: 'practice-01',
    category: 'practice',
    number: 1,
    title: '比一比',
    subtitle: '大與小・多與少',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#fff4dd"/>' +
        '<circle cx="36" cy="54" r="24" fill="#ff9f1c" stroke="#5c3410" stroke-width="4"/>' +
        '<circle cx="72" cy="64" r="14" fill="#2ea44f" stroke="#1b4d29" stroke-width="4"/>' +
        '<path d="M26 52 L34 60 L48 44" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1',
            type: 'choice',
            mark: '✓',
            prompt: '哪片葉子比較大？打 ✓',
            speakText: '哪片葉子比較大？請打勾。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<circle cx="62" cy="40" r="18" fill="#ffffff" stroke="#3c3228" stroke-width="3"/>' +
                '<path d="M54 32 L62 27 L70 32 L67 42 L57 42 Z" fill="#3c3228"/>' +
                miniCheckBox(45, 66, '') +
                '<circle cx="192" cy="36" r="28" fill="#2b2623" stroke="#1a1715" stroke-width="3"/>' +
                miniCheckBox(175, 66, '✓') +
                '<text x="126" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#8b7964">VS</text>' +
              '</svg>',
            answer: 'left',
            options: [
              {
                id: 'left',
                label: '大葉子',
                svg:
                  '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
                    '<path d="M110 174 L110 144" stroke="#4f3318" stroke-width="6" stroke-linecap="round"/>' +
                    '<path d="M110 22 C178 46, 186 122, 110 156 C34 122, 42 46, 110 22 Z" fill="#47b85f" stroke="#1d592a" stroke-width="4.5" stroke-linejoin="round"/>' +
                    '<path d="M110 36 L110 146 M110 66 L142 52 M110 66 L78 52 M110 96 L152 80 M110 96 L68 80 M110 124 L142 112 M110 124 L78 112" fill="none" stroke="#246e34" stroke-width="3.5" stroke-linecap="round"/>' +
                    '<circle cx="110" cy="96" r="18" fill="#ffe066" stroke="#5c3b00" stroke-width="3"/>' +
                    '<circle cx="104" cy="93" r="2.8" fill="#3c3228"/>' +
                    '<circle cx="116" cy="93" r="2.8" fill="#3c3228"/>' +
                    '<path d="M104 101 Q110 107 116 101" fill="none" stroke="#3c3228" stroke-width="2.5" stroke-linecap="round"/>' +
                  '</svg>'
              },
              {
                id: 'right',
                label: '小葉子',
                svg:
                  '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
                    '<path d="M110 150 L110 126" stroke="#4f3318" stroke-width="5" stroke-linecap="round"/>' +
                    '<path d="M110 58 L122 82 L148 76 L132 98 L148 118 L122 116 L110 132 L98 116 L72 118 L88 98 L72 76 L98 82 Z" fill="#ff8a4c" stroke="#7a2c0c" stroke-width="4" stroke-linejoin="round"/>' +
                    '<circle cx="110" cy="98" r="13" fill="#ffe066" stroke="#5c3b00" stroke-width="2.8"/>' +
                    '<circle cx="105.5" cy="96" r="2.2" fill="#3c3228"/>' +
                    '<circle cx="114.5" cy="96" r="2.2" fill="#3c3228"/>' +
                    '<path d="M105.5 102 Q110 106 114.5 102" fill="none" stroke="#3c3228" stroke-width="2.2" stroke-linecap="round"/>' +
                  '</svg>'
              }
            ]
          },
          {
            id: 'p1-q2',
            type: 'choice',
            mark: '✓',
            prompt: '哪邊餅乾比較多？打 ✓',
            speakText: '哪邊餅乾比較多？請打勾。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<circle cx="62" cy="40" r="18" fill="#ffffff" stroke="#3c3228" stroke-width="3"/>' +
                '<path d="M54 32 L62 27 L70 32 L67 42 L57 42 Z" fill="#3c3228"/>' +
                miniCheckBox(45, 66, '') +
                '<circle cx="192" cy="36" r="28" fill="#2b2623" stroke="#1a1715" stroke-width="3"/>' +
                miniCheckBox(175, 66, '✓') +
                '<text x="126" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#8b7964">VS</text>' +
              '</svg>',
            answer: 'right',
            options: [
              { id: 'left', label: '餅乾', svg: svgCookieStack(2) },
              { id: 'right', label: '餅乾', svg: svgCookieStack(5) }
            ]
          },
          {
            id: 'p1-q3',
            type: 'choice',
            mark: '✓',
            prompt: '哪顆籃球比較大？打 ✓',
            speakText: '哪顆籃球比較大？請打勾。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<g transform="translate(64,36)">' +
                  '<path d="M0 -18 C-4 -26, 4 -30, 8 -22" fill="none" stroke="#5c3410" stroke-width="3"/>' +
                  '<circle cx="0" cy="0" r="24" fill="#ff5c5c" stroke="#7a1b1b" stroke-width="3"/>' +
                  '<ellipse cx="-8" cy="-8" rx="6" ry="9" fill="#ff9e9e" opacity="0.6"/>' +
                '</g>' +
                miniCheckBox(47, 66, '✓') +
                '<g transform="translate(194,42)">' +
                  '<path d="M0 -12 C-2 -18, 3 -20, 6 -15" fill="none" stroke="#5c3410" stroke-width="2.5"/>' +
                  '<circle cx="0" cy="0" r="14" fill="#ff5c5c" stroke="#7a1b1b" stroke-width="3"/>' +
                '</g>' +
                miniCheckBox(177, 66, '') +
              '</svg>',
            answer: 'right',
            options: [
              { id: 'left', label: '籃球', svg: svgPenguinWithBall(21) },
              { id: 'right', label: '籃球', svg: svgPenguinWithBall(42) }
            ]
          },
          {
            id: 'p1-q4',
            type: 'choice',
            mark: '✓',
            prompt: '哪張桌子比較大？打 ✓',
            speakText: '哪張桌子比較大？請打勾。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<g transform="translate(64,36)">' +
                  '<path d="M0 -18 C-4 -26, 4 -30, 8 -22" fill="none" stroke="#5c3410" stroke-width="3"/>' +
                  '<circle cx="0" cy="0" r="24" fill="#ff5c5c" stroke="#7a1b1b" stroke-width="3"/>' +
                  '<ellipse cx="-8" cy="-8" rx="6" ry="9" fill="#ff9e9e" opacity="0.6"/>' +
                '</g>' +
                miniCheckBox(47, 66, '✓') +
                '<g transform="translate(194,42)">' +
                  '<path d="M0 -12 C-2 -18, 3 -20, 6 -15" fill="none" stroke="#5c3410" stroke-width="2.5"/>' +
                  '<circle cx="0" cy="0" r="14" fill="#ff5c5c" stroke="#7a1b1b" stroke-width="3"/>' +
                '</g>' +
                miniCheckBox(177, 66, '') +
              '</svg>',
            answer: 'left',
            options: [
              { id: 'left', label: '桌子', svg: svgTableWithTeapot(1.06) },
              { id: 'right', label: '桌子', svg: svgTableWithTeapot(0.62) }
            ]
          },
          {
            id: 'p1-q5',
            type: 'choice',
            mark: '✗',
            prompt: '哪缸小魚比較少？打 ✗',
            speakText: '哪缸小魚比較少？請打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<ellipse cx="64" cy="56" rx="28" ry="8" fill="#8b6342" stroke="#3c2614" stroke-width="2.5"/>' +
                svgFlower(52, 36, '#ff6b6b', 0.65) +
                svgFlower(76, 36, '#ffa94d', 0.65) +
                miniCheckBox(47, 66, '✗') +
                '<ellipse cx="196" cy="56" rx="38" ry="8" fill="#8b6342" stroke="#3c2614" stroke-width="2.5"/>' +
                svgFlower(174, 38, '#ff6b6b', 0.6) +
                svgFlower(196, 28, '#ffa94d', 0.6) +
                svgFlower(218, 38, '#ff6b6b', 0.6) +
                svgFlower(196, 48, '#cc5de8', 0.58) +
                miniCheckBox(179, 66, '') +
              '</svg>',
            answer: 'left',
            options: [
              {
                id: 'left',
                label: '魚缸',
                svg: svgFishBowl(2, 1, [
                  [84, 118, 1, '#ff922b'],
                  [138, 140, -1, '#ff6b6b']
                ])
              },
              {
                id: 'right',
                label: '魚缸',
                svg: svgFishBowl(4, 1, [
                  [80, 108, 1, '#ff922b'],
                  [140, 108, -1, '#ffd43b'],
                  [88, 144, 1, '#ff6b6b'],
                  [136, 144, -1, '#ff922b']
                ])
              }
            ]
          },
          {
            id: 'p1-q6',
            type: 'choice',
            mark: '✗',
            prompt: '哪筒鉛筆比較少？打 ✗',
            speakText: '哪筒鉛筆比較少？請打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<ellipse cx="64" cy="56" rx="28" ry="8" fill="#8b6342" stroke="#3c2614" stroke-width="2.5"/>' +
                svgFlower(52, 36, '#ff6b6b', 0.65) +
                svgFlower(76, 36, '#ffa94d', 0.65) +
                miniCheckBox(47, 66, '✗') +
                '<ellipse cx="196" cy="56" rx="38" ry="8" fill="#8b6342" stroke="#3c2614" stroke-width="2.5"/>' +
                svgFlower(174, 38, '#ff6b6b', 0.6) +
                svgFlower(196, 28, '#ffa94d', 0.6) +
                svgFlower(218, 38, '#ff6b6b', 0.6) +
                svgFlower(196, 48, '#cc5de8', 0.58) +
                miniCheckBox(179, 66, '') +
              '</svg>',
            answer: 'right',
            options: [
              { id: 'left', label: '筆筒', svg: svgPencilCup(5) },
              { id: 'right', label: '筆筒', svg: svgPencilCup(3) }
            ]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1',
            type: 'choice',
            mark: '✗',
            prompt: '哪個布丁比較小？打 ✗',
            speakText: '哪個布丁比較小？請打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<g transform="translate(64,38)">' +
                  '<path d="M-16 -10 Q0 -34 16 -10" fill="none" stroke="#3c3228" stroke-width="4" stroke-linecap="round"/>' +
                  '<ellipse cx="0" cy="4" rx="26" ry="20" fill="#7c563a" stroke="#3c2614" stroke-width="3"/>' +
                  '<circle cx="0" cy="-16" r="4" fill="#3c3228"/>' +
                '</g>' +
                miniCheckBox(47, 66, '') +
                '<g transform="translate(194,44)">' +
                  '<path d="M-10 -6 Q0 -22 10 -6" fill="none" stroke="#3c3228" stroke-width="3" stroke-linecap="round"/>' +
                  '<ellipse cx="0" cy="3" rx="16" ry="12" fill="#7c563a" stroke="#3c2614" stroke-width="3"/>' +
                '</g>' +
                miniCheckBox(177, 66, '✗') +
              '</svg>',
            answer: 'right',
            options: [
              { id: 'left', label: '布丁', svg: svgPudding(1.06) },
              { id: 'right', label: '布丁', svg: svgPudding(0.6) }
            ]
          },
          {
            id: 'p2-q2',
            type: 'choice',
            mark: '✗',
            prompt: '哪個魚缸比較小？打 ✗',
            speakText: '哪個魚缸比較小？請打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<g transform="translate(64,38)">' +
                  '<path d="M-16 -10 Q0 -34 16 -10" fill="none" stroke="#3c3228" stroke-width="4" stroke-linecap="round"/>' +
                  '<ellipse cx="0" cy="4" rx="26" ry="20" fill="#7c563a" stroke="#3c2614" stroke-width="3"/>' +
                  '<circle cx="0" cy="-16" r="4" fill="#3c3228"/>' +
                '</g>' +
                miniCheckBox(47, 66, '') +
                '<g transform="translate(194,44)">' +
                  '<path d="M-10 -6 Q0 -22 10 -6" fill="none" stroke="#3c3228" stroke-width="3" stroke-linecap="round"/>' +
                  '<ellipse cx="0" cy="3" rx="16" ry="12" fill="#7c563a" stroke="#3c2614" stroke-width="3"/>' +
                '</g>' +
                miniCheckBox(177, 66, '✗') +
              '</svg>',
            answer: 'left',
            options: [
              { id: 'left', label: '魚缸', svg: svgFishBowl(1, 0.58, [[110, 126, 1, '#ff922b']]) },
              { id: 'right', label: '魚缸', svg: svgFishBowl(1, 1.05, [[110, 126, 1, '#ff922b']]) }
            ]
          },
          {
            id: 'p2-q3',
            type: 'choice',
            mark: '✗',
            prompt: '哪個花瓶比較小？打 ✗',
            speakText: '哪個花瓶比較小？請打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<g transform="translate(64,46) scale(0.75)">' +
                  '<rect x="-26" y="-8" width="52" height="18" rx="6" fill="#ff7b7b" stroke="#5c2020" stroke-width="3"/>' +
                  '<path d="M-16 -8 L-8 -22 L12 -22 L20 -8 Z" fill="#ffd1d1" stroke="#5c2020" stroke-width="3"/>' +
                  '<circle cx="-14" cy="11" r="7" fill="#3c3228"/><circle cx="14" cy="11" r="7" fill="#3c3228"/>' +
                '</g>' +
                miniCheckBox(47, 66, '✗') +
                '<g transform="translate(196,40) scale(1.18)">' +
                  '<rect x="-26" y="-8" width="52" height="18" rx="6" fill="#ff7b7b" stroke="#5c2020" stroke-width="3"/>' +
                  '<path d="M-16 -8 L-8 -22 L12 -22 L20 -8 Z" fill="#ffd1d1" stroke="#5c2020" stroke-width="3"/>' +
                  '<circle cx="-14" cy="11" r="7" fill="#3c3228"/><circle cx="14" cy="11" r="7" fill="#3c3228"/>' +
                '</g>' +
                miniCheckBox(179, 66, '') +
              '</svg>',
            answer: 'left',
            options: [
              { id: 'left', label: '花瓶', svg: svgVaseWithFlowers(0.6) },
              { id: 'right', label: '花瓶', svg: svgVaseWithFlowers(1.06) }
            ]
          },
          {
            id: 'p2-q4',
            type: 'choice',
            mark: '✗',
            prompt: '哪個書櫃比較小？打 ✗',
            speakText: '哪個書櫃比較小？請打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<g transform="translate(64,46) scale(0.75)">' +
                  '<rect x="-26" y="-8" width="52" height="18" rx="6" fill="#ff7b7b" stroke="#5c2020" stroke-width="3"/>' +
                  '<path d="M-16 -8 L-8 -22 L12 -22 L20 -8 Z" fill="#ffd1d1" stroke="#5c2020" stroke-width="3"/>' +
                  '<circle cx="-14" cy="11" r="7" fill="#3c3228"/><circle cx="14" cy="11" r="7" fill="#3c3228"/>' +
                '</g>' +
                miniCheckBox(47, 66, '✗') +
                '<g transform="translate(196,40) scale(1.18)">' +
                  '<rect x="-26" y="-8" width="52" height="18" rx="6" fill="#ff7b7b" stroke="#5c2020" stroke-width="3"/>' +
                  '<path d="M-16 -8 L-8 -22 L12 -22 L20 -8 Z" fill="#ffd1d1" stroke="#5c2020" stroke-width="3"/>' +
                  '<circle cx="-14" cy="11" r="7" fill="#3c3228"/><circle cx="14" cy="11" r="7" fill="#3c3228"/>' +
                '</g>' +
                miniCheckBox(179, 66, '') +
              '</svg>',
            answer: 'right',
            options: [
              { id: 'left', label: '書櫃', svg: svgBookshelf(1.06) },
              { id: 'right', label: '書櫃', svg: svgBookshelf(0.6) }
            ]
          },
          {
            id: 'p2-q5',
            type: 'dual-mark',
            prompt: '大的打 ✓，小的打 ✗',
            speakText: '大的打勾，小的打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<rect x="57" y="42" width="14" height="22" fill="#8b5e34" stroke="#422a14" stroke-width="2.5"/>' +
                '<circle cx="64" cy="28" r="22" fill="#47b85f" stroke="#1d592a" stroke-width="3"/>' +
                miniCheckBox(47, 66, '✓') +
                '<path d="M196 60 L196 42" stroke="#2ea44f" stroke-width="4"/>' +
                '<path d="M188 44 Q196 28 204 44 Z" fill="#ff6b6b" stroke="#7a1b1b" stroke-width="2.5"/>' +
                miniCheckBox(179, 66, '✗') +
              '</svg>',
            answers: { left: '✓', right: '✗' },
            options: [
              {
                id: 'left',
                label: '大黑熊',
                svg:
                  '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
                    '<ellipse cx="110" cy="172" rx="70" ry="9" fill="#efe4cf"/>' +
                    // Ears
                    '<circle cx="76" cy="34" r="16" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    '<circle cx="144" cy="34" r="16" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    '<circle cx="76" cy="34" r="7" fill="#6b5e54"/>' +
                    '<circle cx="144" cy="34" r="7" fill="#6b5e54"/>' +
                    // Arms
                    '<ellipse cx="52" cy="108" rx="18" ry="30" transform="rotate(28 52 108)" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    '<ellipse cx="168" cy="108" rx="18" ry="30" transform="rotate(-28 168 108)" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    // Legs
                    '<ellipse cx="86" cy="154" rx="18" ry="20" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    '<ellipse cx="134" cy="154" rx="18" ry="20" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    // Body
                    '<ellipse cx="110" cy="116" rx="52" ry="44" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    '<path d="M84 98 Q110 116 136 98" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>' +
                    // Head
                    '<ellipse cx="110" cy="60" rx="42" ry="34" fill="#3a332e" stroke="#1a1613" stroke-width="4"/>' +
                    '<circle cx="94" cy="54" r="5" fill="#ffffff"/><circle cx="94" cy="54" r="2.5" fill="#1a1613"/>' +
                    '<circle cx="126" cy="54" r="5" fill="#ffffff"/><circle cx="126" cy="54" r="2.5" fill="#1a1613"/>' +
                    '<ellipse cx="110" cy="70" rx="15" ry="11" fill="#e8d4be"/>' +
                    '<ellipse cx="110" cy="66" rx="6" ry="4" fill="#1a1613"/>' +
                    '<path d="M102 74 Q110 80 118 74" fill="none" stroke="#1a1613" stroke-width="2.5" stroke-linecap="round"/>' +
                  '</svg>'
              },
              {
                id: 'right',
                label: '小松鼠',
                svg:
                  '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
                    '<ellipse cx="110" cy="166" rx="42" ry="7" fill="#efe4cf"/>' +
                    // Fluffy tail
                    '<path d="M126 142 C164 142, 168 92, 138 92 C126 92, 126 112, 138 112" fill="#d98236" stroke="#5c2f0c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
                    // Body
                    '<ellipse cx="106" cy="138" rx="22" ry="25" fill="#d98236" stroke="#5c2f0c" stroke-width="3.5"/>' +
                    '<ellipse cx="98" cy="142" rx="11" ry="16" fill="#ffebd2"/>' +
                    // Ears
                    '<ellipse cx="96" cy="96" rx="6" ry="10" transform="rotate(-14 96 96)" fill="#d98236" stroke="#5c2f0c" stroke-width="3"/>' +
                    '<ellipse cx="114" cy="96" rx="6" ry="10" transform="rotate(14 114 96)" fill="#d98236" stroke="#5c2f0c" stroke-width="3"/>' +
                    // Head
                    '<circle cx="104" cy="112" r="20" fill="#d98236" stroke="#5c2f0c" stroke-width="3.5"/>' +
                    '<circle cx="96" cy="110" r="3" fill="#2d1a0a"/>' +
                    '<circle cx="110" cy="110" r="3" fill="#2d1a0a"/>' +
                    '<circle cx="103" cy="117" r="2.6" fill="#5c2f0c"/>' +
                    '<circle cx="89" cy="116" r="4" fill="#ffb3b3" opacity="0.7"/>' +
                    // Feet
                    '<ellipse cx="98" cy="162" rx="10" ry="5" fill="#d98236" stroke="#5c2f0c" stroke-width="3"/>' +
                  '</svg>'
              }
            ]
          },
          {
            id: 'p2-q6',
            type: 'dual-mark',
            prompt: '大的打 ✓，小的打 ✗',
            speakText: '大的打勾，小的打叉。',
            exampleSvg:
              '<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg">' +
                '<rect x="57" y="42" width="14" height="22" fill="#8b5e34" stroke="#422a14" stroke-width="2.5"/>' +
                '<circle cx="64" cy="28" r="22" fill="#47b85f" stroke="#1d592a" stroke-width="3"/>' +
                miniCheckBox(47, 66, '✓') +
                '<path d="M196 60 L196 42" stroke="#2ea44f" stroke-width="4"/>' +
                '<path d="M188 44 Q196 28 204 44 Z" fill="#ff6b6b" stroke="#7a1b1b" stroke-width="2.5"/>' +
                miniCheckBox(179, 66, '✗') +
              '</svg>',
            answers: { left: '✗', right: '✓' },
            options: [
              {
                id: 'left',
                label: '小海豚',
                svg:
                  '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
                    '<ellipse cx="110" cy="166" rx="48" ry="7" fill="#dceeff"/>' +
                    // Little ball
                    '<circle cx="68" cy="122" r="10" fill="#ffd43b" stroke="#7a5700" stroke-width="2.5"/>' +
                    // Small dolphin
                    '<path d="M150 132 C136 108, 92 104, 72 132 C94 146, 134 148, 150 132 Z" fill="#74c0fc" stroke="#1c4b75" stroke-width="3.5" stroke-linejoin="round"/>' +
                    '<polygon points="150,132 166,122 164,142" fill="#74c0fc" stroke="#1c4b75" stroke-width="3" stroke-linejoin="round"/>' +
                    '<polygon points="116,112 128,96 130,114" fill="#74c0fc" stroke="#1c4b75" stroke-width="3" stroke-linejoin="round"/>' +
                    '<circle cx="88" cy="128" r="3" fill="#1c4b75"/>' +
                    '<path d="M74 134 Q82 140 90 136" fill="none" stroke="#1c4b75" stroke-width="2" stroke-linecap="round"/>' +
                  '</svg>'
              },
              {
                id: 'right',
                label: '大鯨魚',
                svg:
                  '<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">' +
                    '<ellipse cx="110" cy="170" rx="82" ry="9" fill="#dceeff"/>' +
                    // Water spray
                    '<path d="M78 58 Q74 30 56 32" fill="none" stroke="#4dabf7" stroke-width="5" stroke-linecap="round"/>' +
                    '<path d="M78 58 Q82 26 100 28" fill="none" stroke="#4dabf7" stroke-width="5" stroke-linecap="round"/>' +
                    '<circle cx="52" cy="40" r="3.5" fill="#4dabf7"/>' +
                    '<circle cx="104" cy="36" r="3.5" fill="#4dabf7"/>' +
                    // Big whale body
                    '<path d="M28 118 C28 60, 126 52, 168 106 C174 88, 192 78, 200 92 C196 108, 186 116, 178 120 C192 128, 198 142, 188 152 C172 152, 160 138, 152 128 C126 164, 34 166, 28 118 Z" fill="#3b82c4" stroke="#183f63" stroke-width="4.5" stroke-linejoin="round"/>' +
                    // Belly
                    '<path d="M36 128 C58 154, 114 156, 144 132 C108 134, 62 126, 36 128 Z" fill="#d9efff"/>' +
                    // Eye & smile
                    '<circle cx="62" cy="112" r="5" fill="#183f63"/>' +
                    '<circle cx="63.5" cy="110.5" r="1.8" fill="#ffffff"/>' +
                    '<path d="M34 128 Q52 138 72 132" fill="none" stroke="#183f63" stroke-width="3" stroke-linecap="round"/>' +
                  '</svg>'
              }
            ]
          }
        ]
      }
    ]
  });
})();
