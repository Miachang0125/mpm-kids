(function () {
  'use strict';

  function miniCheckBox(x, y, mark) {
    var inner = '';
    if (mark === '✓') {
      inner = '<path d="M' + (x + 6) + ' ' + (y + 15) + ' L' + (x + 12) + ' ' + (y + 22) + ' L' + (x + 24) + ' ' + (y + 7) + '" fill="none" stroke="#1f7a38" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return '<rect x="' + x + '" y="' + y + '" width="30" height="30" rx="7" fill="#ffffff" stroke="#3c3228" stroke-width="3"/>' + inner;
  }

  function svgDotSymbol(cx, cy, inside, r) {
    var rad = r || 16;
    if (inside) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="#dcfce7" stroke="#2ea44f" stroke-width="3.5"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.round(rad * 0.34) + '" fill="#ef4444"/>';
    }
    return '<circle cx="' + (cx - 4) + '" cy="' + cy + '" r="' + Math.round(rad * 0.88) + '" fill="#fff7ed" stroke="#ea580c" stroke-width="3.5"/>' +
      '<circle cx="' + (cx + rad + 2) + '" cy="' + (cy - Math.round(rad * 0.55)) + '" r="' + Math.round(rad * 0.32) + '" fill="#ef4444"/>';
  }

  function svgBadgeInside() {
    return '<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="60" cy="45" r="32" fill="#dcfce7" stroke="#2ea44f" stroke-width="5"/>' +
      '<circle cx="60" cy="45" r="10" fill="#ef4444"/>' +
      '</svg>';
  }

  function svgBadgeOutside() {
    return '<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="50" cy="45" r="28" fill="#fff7ed" stroke="#ea580c" stroke-width="5"/>' +
      '<circle cx="92" cy="24" r="10" fill="#ef4444"/>' +
      '</svg>';
  }

  function svgBadgeVenn(mode) {
    var triFill = '#ffffff';
    var cirFill = '#ffffff';
    var dot = '';
    if (mode === 'tri') {
      triFill = '#ffedd5';
      dot = '<circle cx="38" cy="48" r="8" fill="#ef4444"/>';
    } else if (mode === 'cir') {
      cirFill = '#dbeafe';
      dot = '<circle cx="92" cy="46" r="8" fill="#ef4444"/>';
    } else if (mode === 'both') {
      triFill = '#ffedd5';
      cirFill = '#dbeafe';
      dot = '<circle cx="64" cy="48" r="9" fill="#ef4444"/>';
    } else if (mode === 'out-tri-in-cir') {
      cirFill = '#dbeafe';
      dot = '<circle cx="98" cy="46" r="9" fill="#ef4444"/>';
    } else {
      dot = '<circle cx="114" cy="18" r="8" fill="#ef4444"/>';
    }
    return '<svg viewBox="0 0 132 90" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="10,74 52,14 90,74" fill="' + triFill + '" stroke="#d97b00" stroke-width="4" stroke-linejoin="round" opacity="0.9"/>' +
      '<circle cx="82" cy="46" r="28" fill="' + cirFill + '" stroke="#2563eb" stroke-width="4" opacity="0.82"/>' +
      '<polygon points="10,74 52,14 90,74" fill="none" stroke="#d97b00" stroke-width="4" stroke-linejoin="round"/>' +
      dot +
      '</svg>';
  }

  function svgPondExample() {
    return '<svg viewBox="0 0 300 90" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="58" cy="45" rx="34" ry="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="3.5"/>' +
      '<text x="102" y="34" text-anchor="middle" font-size="26">🍉</text>' +
      '<text x="134" y="52" text-anchor="middle" font-size="22" font-weight="900" fill="#6e5c49">→</text>' +
      svgDotSymbol(176, 32, true, 13) +
      miniCheckBox(161, 56, '') +
      svgDotSymbol(236, 32, false, 13) +
      miniCheckBox(221, 56, '✓') +
      '</svg>';
  }

  function svgCandyExample() {
    return '<svg viewBox="0 0 300 90" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="58" cy="45" rx="36" ry="24" fill="#dcfce7" stroke="#2ea44f" stroke-width="3.5"/>' +
      '<circle cx="48" cy="45" r="7" fill="#ff6b6b"/><circle cx="68" cy="45" r="7" fill="#ffd43b"/>' +
      '<circle cx="106" cy="24" r="6" fill="#4dabf7"/><circle cx="116" cy="45" r="6" fill="#ff922b"/><circle cx="106" cy="66" r="6" fill="#51cf66"/>' +
      '<line x1="140" y1="12" x2="140" y2="78" stroke="#cbb89b" stroke-width="3"/>' +
      svgDotSymbol(178, 28, true, 13) +
      '<rect x="163" y="52" width="30" height="30" rx="7" fill="#dcfce7" stroke="#2ea44f" stroke-width="3"/>' +
      '<text x="178" y="74" text-anchor="middle" font-size="20" font-weight="900" fill="#1f7a38">2</text>' +
      svgDotSymbol(242, 28, false, 13) +
      '<rect x="227" y="52" width="30" height="30" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/>' +
      '<text x="242" y="74" text-anchor="middle" font-size="20" font-weight="900" fill="#c2410c">3</text>' +
      '</svg>';
  }

  function svgVennExample() {
    return '<svg viewBox="0 0 300 90" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="18,74 52,16 86,74" fill="#ffedd5" stroke="#d97b00" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<text x="52" y="60" text-anchor="middle" font-size="24">🍌</text>' +
      '<text x="116" y="52" text-anchor="middle" font-size="22" font-weight="900" fill="#6e5c49">→</text>' +
      '<g transform="translate(136,4) scale(0.62)">' + svgBadgeVenn('tri').replace(/<\/?svg[^>]*>/g, '') + '</g>' +
      miniCheckBox(162, 56, '✓') +
      '<g transform="translate(210,4) scale(0.62)">' + svgBadgeVenn('cir').replace(/<\/?svg[^>]*>/g, '') + '</g>' +
      miniCheckBox(236, 56, '') +
      '</svg>';
  }

  function svgPondScene(highlight) {
    var pGlow = highlight === 'penguin' ? '<circle cx="150" cy="86" r="34" fill="#ffe066" opacity="0.72" stroke="#ea580c" stroke-width="4"/>' : '';
    var bGlow = highlight === 'bear' ? '<circle cx="316" cy="84" r="34" fill="#ffe066" opacity="0.72" stroke="#ea580c" stroke-width="4"/>' : '';
    var targetEmoji = highlight === 'penguin' ? '🐧' : '🐻';
    return '<svg viewBox="0 0 490 175" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="376" height="167" rx="22" fill="#ecfdf5" stroke="#86efac" stroke-width="3"/>' +
      '<ellipse cx="186" cy="94" rx="92" ry="52" fill="#7dd3fc" stroke="#0369a1" stroke-width="5"/>' +
      '<ellipse cx="186" cy="94" rx="82" ry="44" fill="#bae6fd" opacity="0.6"/>' +
      pGlow + bGlow +
      // Penguin inside
      '<g transform="translate(150,86)">' +
        '<ellipse cx="0" cy="4" rx="18" ry="22" fill="#334155" stroke="#1e293b" stroke-width="2.5"/>' +
        '<ellipse cx="0" cy="7" rx="11" ry="15" fill="#fff"/>' +
        '<circle cx="-5" cy="-7" r="2.6" fill="#1e293b"/><circle cx="5" cy="-7" r="2.6" fill="#1e293b"/>' +
        '<polygon points="-5,-2 5,-2 0,5" fill="#ff9f1c"/>' +
      '</g>' +
      // Cat inside
      '<g transform="translate(226,100)">' +
        '<polygon points="-14,-10 -8,-24 0,-12" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>' +
        '<polygon points="14,-10 8,-24 0,-12" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>' +
        '<circle cx="0" cy="0" r="16" fill="#fde68a" stroke="#78350f" stroke-width="2.5"/>' +
        '<circle cx="-5" cy="-2" r="2.2" fill="#3c3228"/><circle cx="5" cy="-2" r="2.2" fill="#3c3228"/>' +
        '<path d="M-4 5 Q0 9 4 5" fill="none" stroke="#3c3228" stroke-width="2" stroke-linecap="round"/>' +
      '</g>' +
      // Tiger outside left
      '<g transform="translate(56,86)">' +
        '<circle cx="-11" cy="-14" r="6" fill="#fb923c" stroke="#7c2d12" stroke-width="2"/>' +
        '<circle cx="11" cy="-14" r="6" fill="#fb923c" stroke="#7c2d12" stroke-width="2"/>' +
        '<circle cx="0" cy="0" r="18" fill="#fdba74" stroke="#7c2d12" stroke-width="2.5"/>' +
        '<path d="M-6 -14 L-3 -6 M0 -16 L0 -7 M6 -14 L3 -6" stroke="#7c2d12" stroke-width="2.2"/>' +
        '<circle cx="-6" cy="-1" r="2.2" fill="#3c3228"/><circle cx="6" cy="-1" r="2.2" fill="#3c3228"/>' +
      '</g>' +
      // Bear outside right
      '<g transform="translate(316,84)">' +
        '<circle cx="-12" cy="-15" r="7" fill="#a16207" stroke="#451a03" stroke-width="2.5"/>' +
        '<circle cx="12" cy="-15" r="7" fill="#a16207" stroke="#451a03" stroke-width="2.5"/>' +
        '<circle cx="0" cy="0" r="20" fill="#d99b66" stroke="#451a03" stroke-width="2.8"/>' +
        '<ellipse cx="0" cy="5" rx="8" ry="6" fill="#fff7ed"/>' +
        '<circle cx="-6" cy="-3" r="2.5" fill="#3c3228"/><circle cx="6" cy="-3" r="2.5" fill="#3c3228"/>' +
        '<circle cx="0" cy="3" r="3" fill="#451a03"/>' +
      '</g>' +
      // Target badge on right
      '<rect x="392" y="28" width="90" height="120" rx="20" fill="#fef08a" stroke="#ea580c" stroke-width="4"/>' +
      '<text x="437" y="84" text-anchor="middle" font-size="44">' + targetEmoji + '</text>' +
      '<text x="437" y="128" text-anchor="middle" font-size="28" font-weight="900" fill="#ea580c">?</text>' +
      '</svg>';
  }

  function svgCandy(cx, cy, color) {
    return '<g transform="translate(' + cx + ',' + cy + ')">' +
      '<polygon points="-16,0 -24,-7 -24,7" fill="' + color + '" stroke="#4a2511" stroke-width="1.8"/>' +
      '<polygon points="16,0 24,-7 24,7" fill="' + color + '" stroke="#4a2511" stroke-width="1.8"/>' +
      '<ellipse cx="0" cy="0" rx="14" ry="9" fill="' + color + '" stroke="#4a2511" stroke-width="2"/>' +
      '<path d="M-5 -6 Q0 0 -5 6 M5 -6 Q0 0 5 6" fill="none" stroke="#fff" stroke-width="2" opacity="0.7"/>' +
      '</g>';
  }

  function svgCandyTable(mode) {
    var isInside = mode === 'inside';
    var tableFill = isInside ? '#f3ece0' : '#fef3c7';
    var tableStroke = isInside ? '#b8a082' : '#ea580c';
    var plateFill = isInside ? '#dcfce7' : '#ffffff';
    var plateStroke = isInside ? '#2ea44f' : '#6b7280';

    var inside = [
      [164, 76, '#ff6b6b'], [220, 76, '#ffd43b'],
      [164, 110, '#4dabf7'], [220, 110, '#ff922b']
    ];
    var outside = [
      [54, 58, '#cc5de8'], [104, 46, '#51cf66'], [64, 114, '#ff6b6b'], [110, 146, '#ffd43b'],
      [310, 56, '#4dabf7'], [326, 108, '#ff922b'], [296, 148, '#51cf66']
    ];

    var html = '<svg viewBox="0 0 520 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="8" y="14" width="368" height="158" rx="22" fill="' + tableFill + '" stroke="' + tableStroke + '" stroke-width="5"/>';
    html += '<ellipse cx="192" cy="93" rx="78" ry="52" fill="' + plateFill + '" stroke="' + plateStroke + '" stroke-width="5"/>';
    inside.forEach(function (c) { html += svgCandy(c[0], c[1], c[2]); });
    outside.forEach(function (c) { html += svgCandy(c[0], c[1], c[2]); });

    // Big unmistakable visual cue card on right
    var cardBg = isInside ? '#dcfce7' : '#fff7ed';
    var cardBorder = isInside ? '#2ea44f' : '#ea580c';
    html += '<rect x="392" y="18" width="118" height="150" rx="22" fill="' + cardBg + '" stroke="' + cardBorder + '" stroke-width="4.5"/>';
    html += '<text x="451" y="54" text-anchor="middle" font-size="30">🍬</text>';
    html += svgDotSymbol(449, 86, isInside, 16);
    html += '<rect x="421" y="118" width="60" height="38" rx="10" fill="#ffffff" stroke="' + cardBorder + '" stroke-width="3.5"/>';
    html += '<text x="451" y="146" text-anchor="middle" font-size="28" font-weight="900" fill="' + cardBorder + '">?</text>';
    html += '</svg>';
    return html;
  }

  function svgVennFruitScene(highlight) {
    var targetEmoji = highlight === 'cherry' ? '🍒' : highlight === 'strawberry' ? '🍓' : '🍍';
    var h = {
      cherry: highlight === 'cherry' ? '<circle cx="268" cy="70" r="24" fill="#fef08a" stroke="#ea580c" stroke-width="3.5"/>' : '',
      strawberry: highlight === 'strawberry' ? '<circle cx="196" cy="100" r="24" fill="#fef08a" stroke="#ea580c" stroke-width="3.5"/>' : '',
      pineapple: highlight === 'pineapple' ? '<circle cx="268" cy="126" r="25" fill="#fef08a" stroke="#ea580c" stroke-width="3.5"/>' : ''
    };
    return '<svg viewBox="0 0 490 185" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="374" height="177" rx="22" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
      // Wider overlapping Triangle + Circle so strawberry sits cleanly INSIDE the overlap!
      '<polygon points="56,162 152,14 252,162" fill="#ffedd5" stroke="#d97b00" stroke-width="5" stroke-linejoin="round" opacity="0.86"/>' +
      '<circle cx="242" cy="96" r="72" fill="#dbeafe" stroke="#2563eb" stroke-width="5" opacity="0.72"/>' +
      '<polygon points="56,162 152,14 252,162" fill="none" stroke="#d97b00" stroke-width="5" stroke-linejoin="round"/>' +
      h.cherry + h.strawberry + h.pineapple +
      '<text x="128" y="138" text-anchor="middle" font-size="28">🍌</text>' +
      '<text x="196" y="109" text-anchor="middle" font-size="28">🍓</text>' +
      '<text x="268" y="79" text-anchor="middle" font-size="28">🍒</text>' +
      '<text x="268" y="135" text-anchor="middle" font-size="28">🍍</text>' +
      '<text x="36" y="88" text-anchor="middle" font-size="26">🍎</text>' +
      '<text x="346" y="132" text-anchor="middle" font-size="26">🍊</text>' +
      // Right badge showing exact fruit to locate
      '<rect x="392" y="26" width="90" height="132" rx="20" fill="#fef08a" stroke="#ea580c" stroke-width="4"/>' +
      '<text x="437" y="86" text-anchor="middle" font-size="44">' + targetEmoji + '</text>' +
      '<text x="437" y="134" text-anchor="middle" font-size="28" font-weight="900" fill="#ea580c">?</text>' +
      '</svg>';
  }

  function svgStarShape(cx, cy, r, fill, stroke) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.46;
      pts.push((cx + rad * Math.cos(ang)).toFixed(1) + ',' + (cy + rad * Math.sin(ang)).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + fill + '" stroke="' + (stroke || '#2d241c') + '" stroke-width="2" stroke-linejoin="round"/>';
  }

  function svgHeartShape(cx, cy, s, fill, stroke) {
    return '<path transform="translate(' + cx + ',' + cy + ') scale(' + s + ')" d="M0 10 C-14 0, -14 -12, -5 -12 C-1 -12, 0 -8, 0 -6 C0 -8, 1 -12, 5 -12 C14 -12, 14 0, 0 10 Z" fill="' + fill + '" stroke="' + (stroke || '#2d241c') + '" stroke-width="2.2"/>';
  }

  function svgCueCard(x, iconSvg, isInside) {
    var bg = isInside ? '#dcfce7' : '#fff7ed';
    var bd = isInside ? '#2ea44f' : '#ea580c';
    return '<path d="M ' + (x - 16) + ' 92 Q ' + (x - 8) + ' 82 ' + x + ' 92" fill="none" stroke="' + bd + '" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="' + x + '" y="20" width="112" height="145" rx="20" fill="' + bg + '" stroke="' + bd + '" stroke-width="4.5"/>' +
      svgDotSymbol(x + 54, 50, isInside, 15) +
      '<g transform="translate(' + (x + 56) + ',90)">' + iconSvg + '</g>' +
      '<rect x="' + (x + 26) + '" y="116" width="60" height="36" rx="10" fill="#ffffff" stroke="' + bd + '" stroke-width="3.5"/>' +
      '<text x="' + (x + 56) + '" y="143" text-anchor="middle" font-size="26" font-weight="900" fill="' + bd + '">?</text>';
  }

  function svgLoopStars() {
    var inside = [[145, 76], [196, 68], [234, 96], [166, 118], [208, 128]];
    var outside = [[62, 62], [76, 134], [316, 62], [302, 136]];
    var html = '<svg viewBox="0 0 510 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="8" y="10" width="366" height="165" rx="22" fill="#f3f4f6" stroke="#d1d5db" stroke-width="3"/>';
    html += '<path d="M122 58 Q160 28 210 42 Q268 46 264 96 Q262 152 202 154 Q128 158 114 108 Q106 74 122 58 Z" fill="#dcfce7" stroke="#2ea44f" stroke-width="5"/>';
    inside.forEach(function (p) { html += svgStarShape(p[0], p[1], 14, '#1f2937', '#111827'); });
    outside.forEach(function (p) { html += svgStarShape(p[0], p[1], 13, '#ffffff', '#374151'); });
    html += svgCueCard(390, svgStarShape(0, 0, 14, '#1f2937', '#111827'), true);
    html += '</svg>';
    return html;
  }

  function svgLoopWhiteShapes() {
    var html = '<svg viewBox="0 0 510 185" xmlns="http://www.w3.org/2000/svg">';
    html += '<rect x="8" y="10" width="366" height="165" rx="22" fill="#f3f4f6" stroke="#d1d5db" stroke-width="3"/>';
    html += '<path d="M116 52 Q176 24 242 44 Q276 74 266 122 Q246 162 182 158 Q118 156 106 108 Q102 70 116 52 Z" fill="#dcfce7" stroke="#2ea44f" stroke-width="5"/>';
    var circles = [[144, 72], [188, 66], [228, 86], [158, 118], [210, 128]];
    circles.forEach(function (p) { html += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>'; });
    html += '<rect x="172" y="90" width="22" height="22" rx="3" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>';
    html += '<rect x="224" y="110" width="20" height="20" rx="3" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>';
    html += '<rect x="44" y="54" width="20" height="20" rx="3" fill="#1f2937"/>';
    html += '<rect x="308" y="116" width="20" height="20" rx="3" fill="#1f2937"/>';
    html += '<circle cx="60" cy="134" r="11" fill="#1f2937"/>';
    html += '<circle cx="318" cy="60" r="11" fill="#1f2937"/>';
    html += svgCueCard(390, '<circle cx="-14" cy="0" r="10" fill="#fff" stroke="#1f2937" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-size="16" font-weight="900">+</text><rect x="6" y="-9" width="18" height="18" rx="3" fill="#fff" stroke="#1f2937" stroke-width="2.5"/>', true);
    html += '</svg>';
    return html;
  }

  function svgCircleCount(itemsInside, itemsOutside, targetIconSvg) {
    return '<svg viewBox="0 0 510 185" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="10" width="366" height="165" rx="22" fill="#e5e7eb" stroke="#9ca3af" stroke-width="3"/>' +
      '<circle cx="191" cy="92" r="66" fill="#dcfce7" stroke="#2ea44f" stroke-width="5"/>' +
      itemsInside + itemsOutside +
      svgCueCard(390, targetIconSvg, true) +
      '</svg>';
  }

  function svgHeartsOutsideQuestion() {
    var inside = svgHeartShape(172, 78, 1.05, '#ffccd5', '#b91c1c') + svgHeartShape(210, 108, 1.05, '#ffccd5', '#b91c1c');
    var outside = svgHeartShape(68, 62, 1.08, '#ffccd5', '#b91c1c') + svgHeartShape(74, 126, 1.08, '#ffccd5', '#b91c1c') +
      svgHeartShape(306, 62, 1.08, '#ffccd5', '#b91c1c') + svgHeartShape(302, 126, 1.08, '#ffccd5', '#b91c1c');
    return '<svg viewBox="0 0 510 185" xmlns="http://www.w3.org/2000/svg">' +
      // Warm highlighted OUTSIDE region so 5yo knows instantly to count outside!
      '<rect x="8" y="10" width="366" height="165" rx="22" fill="#fef3c7" stroke="#ea580c" stroke-width="5"/>' +
      '<circle cx="191" cy="92" r="64" fill="#ffffff" stroke="#6b7280" stroke-width="4.5"/>' +
      inside + outside +
      // MPM two-row visual table on right matching IMG_7406 2.jpeg!
      '<rect x="388" y="14" width="114" height="156" rx="18" fill="#ffffff" stroke="#ea580c" stroke-width="4"/>' +
      '<g transform="translate(445,42)">' + svgHeartShape(0, 0, 1.1, '#ffccd5', '#b91c1c') + '</g>' +
      '<line x1="388" y1="64" x2="502" y2="64" stroke="#e5d5bc" stroke-width="2.5"/>' +
      // Row 1: Inside = 2 (already filled, grey)
      svgDotSymbol(418, 92, true, 12) +
      '<rect x="448" y="76" width="40" height="32" rx="8" fill="#f3f4f6" stroke="#9ca3af" stroke-width="2.5"/>' +
      '<text x="468" y="99" text-anchor="middle" font-size="22" font-weight="900" fill="#6b7280">2</text>' +
      '<line x1="388" y1="114" x2="502" y2="114" stroke="#e5d5bc" stroke-width="2.5"/>' +
      // Row 2: Outside = ? (highlighted orange!)
      '<rect x="392" y="118" width="106" height="48" rx="12" fill="#fff7ed"/>' +
      svgDotSymbol(416, 142, false, 12) +
      '<rect x="448" y="125" width="40" height="34" rx="8" fill="#fef08a" stroke="#ea580c" stroke-width="3.5"/>' +
      '<text x="468" y="150" text-anchor="middle" font-size="24" font-weight="900" fill="#ea580c">?</text>' +
      '</svg>';
  }

  window.MPM.registerUnit({
    id: 'practice-03',
    category: 'practice',
    number: 3,
    title: '裡和外・數一數',
    subtitle: '裡面外面與點數',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#e0f2fe"/>' +
        '<circle cx="50" cy="52" r="28" fill="#ffffff" stroke="#0284c7" stroke-width="5"/>' +
        '<circle cx="50" cy="52" r="9" fill="#ff5c5c"/>' +
        '<circle cx="80" cy="24" r="7" fill="#ff9f1c"/>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1',
            type: 'choice',
            mark: '✓',
            prompt: '🐧 在哪裡？打 ✓',
            speakText: '企鵝在池塘的裡面還是外面？請打勾。',
            exampleSvg: svgPondExample(),
            sceneSvg: svgPondScene('penguin'),
            answer: 'inside',
            options: [
              { id: 'inside', label: '裡面', svg: svgBadgeInside() },
              { id: 'outside', label: '外面', svg: svgBadgeOutside() }
            ]
          },
          {
            id: 'p1-q2',
            type: 'choice',
            mark: '✓',
            prompt: '🐻 在哪裡？打 ✓',
            speakText: '小熊在池塘的裡面還是外面？請打勾。',
            exampleSvg: svgPondExample(),
            sceneSvg: svgPondScene('bear'),
            answer: 'outside',
            options: [
              { id: 'inside', label: '裡面', svg: svgBadgeInside() },
              { id: 'outside', label: '外面', svg: svgBadgeOutside() }
            ]
          },
          {
            id: 'p1-q3',
            type: 'numpad',
            maxDigits: 2,
            prompt: '🍬 盤子裡面 ⊙ 有幾顆？',
            speakText: '盤子裡面有幾顆糖果？請數綠色的盤子裡面再按數字。',
            exampleSvg: svgCandyExample(),
            svg: svgCandyTable('inside'),
            answer: '4'
          },
          {
            id: 'p1-q4',
            type: 'numpad',
            maxDigits: 2,
            prompt: '🍬 盤子外面 ○· 有幾顆？',
            speakText: '盤子外面有幾顆糖果？請數黃色桌子外面再按數字。',
            exampleSvg: svgCandyExample(),
            svg: svgCandyTable('outside'),
            answer: '7'
          },
          {
            id: 'p1-q5',
            type: 'choice',
            mark: '✓',
            prompt: '🍒 在哪裡？打 ✓',
            speakText: '櫻桃在三角形裡面，還是圓圈裡面？',
            exampleSvg: svgVennExample(),
            sceneSvg: svgVennFruitScene('cherry'),
            answer: 'cir',
            options: [
              { id: 'tri', label: '三角形裡', svg: svgBadgeVenn('tri') },
              { id: 'cir', label: '圓圈裡', svg: svgBadgeVenn('cir') }
            ]
          },
          {
            id: 'p1-q6',
            type: 'choice',
            mark: '✓',
            prompt: '🍓 在哪裡？打 ✓',
            speakText: '草莓在哪裡？請選正確的位置打勾。',
            exampleSvg: svgVennExample(),
            sceneSvg: svgVennFruitScene('strawberry'),
            answer: 'both',
            options: [
              { id: 'tri', label: '三角形裡', svg: svgBadgeVenn('tri') },
              { id: 'cir', label: '圓圈裡', svg: svgBadgeVenn('cir') },
              { id: 'both', label: '兩個裡面', svg: svgBadgeVenn('both') }
            ]
          },
          {
            id: 'p1-q7',
            type: 'choice',
            mark: '✓',
            prompt: '🍍 在哪裡？打 ✓',
            speakText: '鳳梨在哪裡？三角形外面、圓圈裡面！',
            exampleSvg: svgVennExample(),
            sceneSvg: svgVennFruitScene('pineapple'),
            answer: 'out-tri-in-cir',
            options: [
              { id: 'in-both', label: '△ 裡・○ 裡', svg: svgBadgeVenn('both') },
              { id: 'out-tri-in-cir', label: '△ 外・○ 裡', svg: svgBadgeVenn('out-tri-in-cir') },
              { id: 'out-both', label: '△ 外・○ 外', svg: svgBadgeVenn('out-both') }
            ]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1',
            type: 'numpad',
            maxDigits: 2,
            prompt: '⊙ 裡面有幾顆 ★ ？',
            speakText: '綠色圈圈裡面有幾顆黑星星？',
            svg: svgLoopStars(),
            answer: '5'
          },
          {
            id: 'p2-q2',
            type: 'numpad',
            maxDigits: 2,
            prompt: '⊙ 裡面有幾個 ○ 和 □ ？',
            speakText: '綠色圈圈裡面一共有幾個白色圓形和正方形？',
            svg: svgLoopWhiteShapes(),
            answer: '7'
          },
          {
            id: 'p2-q3',
            type: 'numpad',
            maxDigits: 2,
            prompt: '○· 外面有幾顆 ♡ ？',
            speakText: '圓圈裡面有 2 顆，請數圓圈外面黃色的地方有幾顆愛心？',
            svg: svgHeartsOutsideQuestion(),
            answer: '4'
          },
          {
            id: 'p2-q4',
            type: 'numpad',
            maxDigits: 2,
            prompt: '⊙ 裡面有幾顆 ★ ？',
            speakText: '綠色圓圈裡面有幾顆黑星星？',
            svg: svgCircleCount(
              svgStarShape(163, 66, 12, '#1f2937') + svgStarShape(217, 66, 12, '#1f2937') +
              svgStarShape(155, 96, 12, '#1f2937') + svgStarShape(191, 92, 12, '#1f2937') +
              svgStarShape(227, 98, 12, '#1f2937') + svgStarShape(189, 128, 12, '#1f2937'),
              svgStarShape(66, 56, 11, '#1f2937') + svgStarShape(78, 130, 11, '#1f2937') +
              svgStarShape(314, 62, 11, '#1f2937') + svgStarShape(302, 128, 11, '#1f2937'),
              svgStarShape(0, 0, 14, '#1f2937')
            ),
            answer: '6'
          },
          {
            id: 'p2-q5',
            type: 'numpad',
            maxDigits: 2,
            prompt: '⊙ 裡面有幾顆 ♥ ？',
            speakText: '綠色圓圈裡面有幾顆黑愛心？',
            svg: svgCircleCount(
              svgHeartShape(167, 76, 1.1, '#1f2937') + svgHeartShape(215, 78, 1.1, '#1f2937') + svgHeartShape(191, 118, 1.1, '#1f2937'),
              svgHeartShape(60, 56, 1.0, '#1f2937') + svgHeartShape(82, 102, 1.0, '#1f2937') + svgHeartShape(54, 136, 1.0, '#1f2937') +
              svgHeartShape(308, 56, 1.0, '#1f2937') + svgHeartShape(324, 100, 1.0, '#1f2937') + svgHeartShape(298, 138, 1.0, '#1f2937'),
              svgHeartShape(0, 2, 1.25, '#1f2937')
            ),
            answer: '3'
          },
          {
            id: 'p2-q6',
            type: 'numpad',
            maxDigits: 2,
            prompt: '⊙ 裡面有幾個 ■ ？',
            speakText: '綠色圓圈裡面有幾個黑色正方形？',
            svg: svgCircleCount(
              '<rect x="155" y="60" width="22" height="22" rx="3" fill="#1f2937"/>' +
              '<rect x="205" y="60" width="22" height="22" rx="3" fill="#1f2937"/>' +
              '<rect x="155" y="108" width="22" height="22" rx="3" fill="#1f2937"/>' +
              '<rect x="205" y="108" width="22" height="22" rx="3" fill="#1f2937"/>',
              '<rect x="54" y="54" width="20" height="20" rx="3" fill="#1f2937"/>' +
              '<rect x="68" y="124" width="20" height="20" rx="3" fill="#1f2937"/>' +
              '<rect x="308" y="84" width="20" height="20" rx="3" fill="#1f2937"/>',
              '<rect x="-12" y="-12" width="24" height="24" rx="4" fill="#1f2937"/>'
            ),
            answer: '4'
          },
          {
            id: 'p2-q7',
            type: 'numpad',
            maxDigits: 2,
            prompt: '⊙ 裡面有幾個 ● ？',
            speakText: '綠色圓圈裡面有幾個黑圓點？',
            svg: svgCircleCount(
              '<circle cx="165" cy="70" r="12" fill="#1f2937"/>' +
              '<circle cx="217" cy="70" r="12" fill="#1f2937"/>' +
              '<circle cx="165" cy="116" r="12" fill="#1f2937"/>' +
              '<circle cx="217" cy="116" r="12" fill="#1f2937"/>',
              '<rect x="46" y="52" width="26" height="8" rx="3" fill="#1f2937"/>' +
              '<rect x="52" y="92" width="26" height="8" rx="3" fill="#1f2937"/>' +
              '<rect x="46" y="132" width="26" height="8" rx="3" fill="#1f2937"/>' +
              '<rect x="302" y="52" width="26" height="8" rx="3" fill="#1f2937"/>' +
              '<rect x="310" y="92" width="26" height="8" rx="3" fill="#1f2937"/>' +
              '<rect x="302" y="132" width="26" height="8" rx="3" fill="#1f2937"/>',
              '<circle cx="0" cy="0" r="13" fill="#1f2937"/>'
            ),
            answer: '4'
          },
          {
            id: 'p2-q8',
            type: 'numpad',
            maxDigits: 2,
            prompt: '⊙ 裡面有幾個 ▲ ？',
            speakText: '綠色圓圈裡面有幾個黑色三角形？',
            svg: svgCircleCount(
              '<polygon points="163,56 151,78 175,78" fill="#1f2937"/>' +
              '<polygon points="213,56 201,78 225,78" fill="#1f2937"/>' +
              '<polygon points="155,90 143,112 167,112" fill="#1f2937"/>' +
              '<polygon points="191,82 179,104 203,104" fill="#1f2937"/>' +
              '<polygon points="225,92 213,114 237,114" fill="#1f2937"/>' +
              '<polygon points="191,118 179,140 203,140" fill="#1f2937"/>',
              '<polygon points="68,56 54,80 82,80" fill="#ffffff" stroke="#1f2937" stroke-width="2.8"/>' +
              '<polygon points="312,58 298,82 326,82" fill="#ffffff" stroke="#1f2937" stroke-width="2.8"/>' +
              '<polygon points="306,120 292,144 320,144" fill="#ffffff" stroke="#1f2937" stroke-width="2.8"/>',
              '<polygon points="0,-13 -14,12 14,12" fill="#1f2937"/>'
            ),
            answer: '6'
          }
        ]
      }
    ]
  });
})();
