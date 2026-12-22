(function () {
  'use strict';

  function miniBox(x, y, text, color) {
    var fill = color || '#ffffff';
    var txtColor = color ? '#ffffff' : '#3c3228';
    return '<rect x="' + x + '" y="' + y + '" width="30" height="30" rx="7" fill="' + fill + '" stroke="#3c3228" stroke-width="3"/>' +
      '<text x="' + (x + 15) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="20" font-weight="900" fill="' + txtColor + '">' + text + '</text>';
  }

  function svgBarLegend(n) {
    var colors = ['#ff5c5c', '#ff9f1c', '#2ea44f', '#3b82f6', '#8b5cf6'];
    var barW = n >= 5 ? 15 : 18;
    var gap = 5;
    var totalW = n * barW + (n - 1) * gap;
    var startX = 140 - totalW / 2;
    var html = '<svg viewBox="0 0 280 96" xmlns="http://www.w3.org/2000/svg">';
    html += '<line x1="' + (startX - 14) + '" y1="68" x2="' + (startX + totalW + 14) + '" y2="68" stroke="#4e4234" stroke-width="4" stroke-linecap="round"/>';
    for (var i = 0; i < n; i++) {
      var rank = i + 1;
      var h = 54 - i * Math.floor(38 / Math.max(1, n - 1));
      var x = startX + i * (barW + gap);
      var y = 68 - h;
      html += '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + h + '" rx="4" fill="' + colors[i % colors.length] + '" stroke="#3c3228" stroke-width="2.2"/>';
      html += '<text x="' + (x + barW / 2) + '" y="90" text-anchor="middle" font-size="18" font-weight="900" fill="' + colors[i % colors.length] + '">' + rank + '</text>';
    }
    html += '<text x="' + (startX - 24) + '" y="46" text-anchor="end" font-size="16" font-weight="900" fill="#ff5c5c">高/長</text>';
    html += '<text x="' + (startX + totalW + 24) + '" y="56" text-anchor="start" font-size="16" font-weight="900" fill="#6e5c49">矮/短</text>';
    html += '</svg>';
    return html;
  }

  function svgBroomExample() {
    return '<svg viewBox="0 0 280 96" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="88" y1="8" x2="88" y2="88" stroke="#4e4234" stroke-width="4"/>' +
      miniBox(38, 12, '1', '#ff5c5c') +
      '<line x1="88" y1="27" x2="214" y2="27" stroke="#8b5e34" stroke-width="6" stroke-linecap="round"/>' +
      '<polygon points="214,27 238,14 238,40" fill="#ffd43b" stroke="#664500" stroke-width="2.5" stroke-linejoin="round"/>' +
      miniBox(38, 52, '2', '#ff9f1c') +
      '<line x1="88" y1="67" x2="154" y2="67" stroke="#8b5e34" stroke-width="6" stroke-linecap="round"/>' +
      '<polygon points="154,67 178,54 178,80" fill="#ffd43b" stroke="#664500" stroke-width="2.5" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function svgAnimalHeightExample() {
    return '<svg viewBox="0 0 280 96" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="40" y1="64" x2="240" y2="64" stroke="#4e4234" stroke-width="4" stroke-linecap="round"/>' +
      // Tall rabbit
      '<ellipse cx="86" cy="18" rx="6" ry="13" fill="#ffffff" stroke="#3c3228" stroke-width="2.5"/>' +
      '<ellipse cx="102" cy="18" rx="6" ry="13" fill="#ffffff" stroke="#3c3228" stroke-width="2.5"/>' +
      '<circle cx="94" cy="40" r="14" fill="#ffffff" stroke="#3c3228" stroke-width="2.5"/>' +
      '<circle cx="89" cy="39" r="2" fill="#3c3228"/><circle cx="99" cy="39" r="2" fill="#3c3228"/>' +
      '<rect x="82" y="52" width="24" height="12" rx="6" fill="#ff8a8a" stroke="#3c3228" stroke-width="2.5"/>' +
      miniBox(79, 66, '1', '#ff5c5c') +
      // Short mouse
      '<circle cx="176" cy="42" r="6" fill="#a8a29e" stroke="#3c3228" stroke-width="2"/>' +
      '<circle cx="196" cy="42" r="6" fill="#a8a29e" stroke="#3c3228" stroke-width="2"/>' +
      '<circle cx="186" cy="52" r="11" fill="#d6d3d1" stroke="#3c3228" stroke-width="2.5"/>' +
      '<circle cx="182" cy="51" r="1.8" fill="#3c3228"/><circle cx="190" cy="51" r="1.8" fill="#3c3228"/>' +
      miniBox(171, 66, '2', '#ff9f1c') +
      '</svg>';
  }

  function svgSpoolExample() {
    return '<svg viewBox="0 0 280 96" xmlns="http://www.w3.org/2000/svg">' +
      // 3 wraps (1)
      '<rect x="52" y="18" width="84" height="36" rx="8" fill="#f5deb3" stroke="#5c3410" stroke-width="3"/>' +
      '<path d="M70 18 L70 54 M94 18 L94 54 M118 18 L118 54" stroke="#ff5c5c" stroke-width="6" stroke-linecap="round"/>' +
      miniBox(79, 62, '1', '#ff5c5c') +
      // 2 wraps (2)
      '<rect x="158" y="18" width="84" height="36" rx="8" fill="#f5deb3" stroke="#5c3410" stroke-width="3"/>' +
      '<path d="M184 18 L184 54 M216 18 L216 54" stroke="#ff9f1c" stroke-width="6" stroke-linecap="round"/>' +
      miniBox(185, 62, '2', '#ff9f1c') +
      '</svg>';
  }

  function svgSpringLoops(cx, topY, bottomY, coils, width, color) {
    var d = 'M ' + cx + ' ' + topY + ' ';
    var seg = (bottomY - topY) / coils;
    for (var i = 0; i < coils; i++) {
      var y0 = topY + i * seg;
      var yMid = y0 + seg / 2;
      var y1 = y0 + seg;
      d += 'C ' + (cx + width) + ' ' + y0 + ', ' + (cx + width) + ' ' + (yMid + seg * 0.25) + ', ' + cx + ' ' + yMid + ' ';
      d += 'C ' + (cx - width) + ' ' + (yMid - seg * 0.25) + ', ' + (cx - width) + ' ' + y1 + ', ' + cx + ' ' + y1 + ' ';
    }
    return '<path d="' + d + '" fill="none" stroke="' + (color || '#3c3228') + '" stroke-width="4.5" stroke-linecap="round"/>';
  }

  function svgJackInBox(coils, hatColor) {
    return '<svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="110" cy="186" rx="70" ry="8" fill="#efe4cf"/>' +
      // Spring between box (y=138) and head (y=74)
      svgSpringLoops(110, 74, 138, coils, 28, '#4f6d8a') +
      // Box body
      '<polygon points="62,134 158,134 148,182 72,182" fill="#ffd43b" stroke="#5c3b00" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="62,134 44,120 76,120 94,134" fill="#ffe885" stroke="#5c3b00" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="158,134 176,120 144,120 126,134" fill="#ffe885" stroke="#5c3b00" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="94,158 110,144 126,158 110,172" fill="#ff6b6b" stroke="#7a1b1b" stroke-width="2.5" stroke-linejoin="round"/>' +
      // Clown head
      '<circle cx="80" cy="54" r="11" fill="#ff9f1c" stroke="#5c3410" stroke-width="2.5"/>' +
      '<circle cx="140" cy="54" r="11" fill="#ff9f1c" stroke="#5c3410" stroke-width="2.5"/>' +
      '<path d="M84 44 Q110 10 136 44 Z" fill="' + hatColor + '" stroke="#3c3228" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="110" cy="18" r="7" fill="#ffd43b" stroke="#5c3b00" stroke-width="2.5"/>' +
      '<circle cx="110" cy="56" r="24" fill="#fff5e6" stroke="#3c3228" stroke-width="3"/>' +
      '<circle cx="101" cy="52" r="3" fill="#3c3228"/><circle cx="119" cy="52" r="3" fill="#3c3228"/>' +
      '<circle cx="110" cy="60" r="5.5" fill="#ff5c5c"/>' +
      '<path d="M98 66 Q110 76 122 66" fill="none" stroke="#3c3228" stroke-width="2.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function svgSnailOnTree(snailY, shellColor) {
    return '<svg viewBox="0 0 160 210" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="10" y1="196" x2="150" y2="196" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
      // Bare tree trunk & branches
      '<path d="M68 196 L72 64 L52 38 M72 64 L66 26 M88 64 L94 26 M88 64 L108 38 M92 196 L88 64" fill="none" stroke="#8b5e34" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="72" y="64" width="16" height="132" fill="#a87344" stroke="#4f2f14" stroke-width="3"/>' +
      '<path d="M72 64 L52 38 M74 52 L44 48 M78 60 L66 24 M84 60 L96 24 M88 52 L118 48 M88 64 L108 38" fill="none" stroke="#4f2f14" stroke-width="4" stroke-linecap="round"/>' +
      // Little leaves/twigs
      '<circle cx="50" cy="36" r="5" fill="#51cf66"/>' +
      '<circle cx="110" cy="36" r="5" fill="#51cf66"/>' +
      '<circle cx="66" cy="22" r="5" fill="#51cf66"/>' +
      '<circle cx="96" cy="22" r="5" fill="#51cf66"/>' +
      // Guide dash to snail height
      '<line x1="20" y1="' + snailY + '" x2="72" y2="' + snailY + '" stroke="#ff9f1c" stroke-width="2.5" stroke-dasharray="5 5"/>' +
      // Cute snail climbing on left side of trunk
      '<g transform="translate(58,' + snailY + ')">' +
        '<ellipse cx="6" cy="8" rx="18" ry="8" transform="rotate(-90 6 8)" fill="#ffe4b5" stroke="#5c3b00" stroke-width="2.5"/>' +
        '<line x1="2" y1="-8" x2="-4" y2="-16" stroke="#5c3b00" stroke-width="2.5" stroke-linecap="round"/>' +
        '<line x1="10" y1="-8" x2="10" y2="-17" stroke="#5c3b00" stroke-width="2.5" stroke-linecap="round"/>' +
        '<circle cx="-4" cy="-16" r="2.2" fill="#3c3228"/>' +
        '<circle cx="10" cy="-17" r="2.2" fill="#3c3228"/>' +
        '<circle cx="-12" cy="10" r="14" fill="' + shellColor + '" stroke="#3c3228" stroke-width="3"/>' +
        '<path d="M-12 10 m-6 0 a6 6 0 1 0 12 0 a4 4 0 1 0 -8 0" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>' +
      '</g>' +
      '</svg>';
  }

  function svgStairPerson(cfg) {
    var groundY = 212;
    var stepTop = groundY - cfg.stepH;
    var feetY = stepTop;
    var headTop = feetY - cfg.bodyH;
    var headR = cfg.headR || 20;
    var headCy = headTop + headR;
    var neckY = headCy + headR - 2;
    var torsoH = Math.max(18, (feetY - neckY) * 0.56);
    var legTop = neckY + torsoH;
    var torsoW = cfg.torsoW || 34;

    var hairHtml = '';
    if (cfg.kind === 'pigtails') {
      hairHtml = '<circle cx="52" cy="' + (headCy - 2) + '" r="9" fill="#3c281e"/>' +
        '<circle cx="98" cy="' + (headCy - 2) + '" r="9" fill="#3c281e"/>' +
        '<path d="M55 ' + (headCy - 4) + ' Q75 ' + (headTop - 4) + ' 95 ' + (headCy - 4) + '" fill="#3c281e"/>';
    } else if (cfg.kind === 'hat') {
      hairHtml = '<path d="M56 ' + (headCy - 8) + ' Q75 ' + (headTop - 10) + ' 94 ' + (headCy - 8) + ' Z" fill="#4dabf7" stroke="#1c4b75" stroke-width="2.5"/>' +
        '<rect x="52" y="' + (headCy - 10) + '" width="46" height="6" rx="3" fill="#ff922b" stroke="#5c2d08" stroke-width="2"/>';
    } else if (cfg.kind === 'dad') {
      hairHtml = '<path d="M56 ' + (headCy - 6) + ' Q75 ' + (headTop - 6) + ' 94 ' + (headCy - 6) + ' L94 ' + (headCy + 2) + ' Q75 ' + (headCy - 10) + ' 56 ' + (headCy + 2) + ' Z" fill="#2c241e"/>';
    } else if (cfg.kind === 'toddler') {
      hairHtml = '<path d="M62 ' + (headTop + 6) + ' Q75 ' + (headTop - 4) + ' 88 ' + (headTop + 6) + '" fill="#3c281e" stroke="#3c281e" stroke-width="5" stroke-linecap="round"/>';
    } else {
      hairHtml = '<path d="M55 ' + (headCy + 4) + ' Q56 ' + (headTop - 4) + ' 75 ' + (headTop - 2) + ' Q94 ' + (headTop - 4) + ' 95 ' + (headCy + 4) + ' L90 ' + (headCy - 6) + ' Q75 ' + (headTop + 8) + ' 60 ' + (headCy - 6) + ' Z" fill="#5c3317"/>';
    }

    var glassesHtml = cfg.glasses
      ? '<circle cx="68" cy="' + headCy + '" r="6" fill="none" stroke="#3c3228" stroke-width="2"/>' +
        '<circle cx="82" cy="' + headCy + '" r="6" fill="none" stroke="#3c3228" stroke-width="2"/>' +
        '<line x1="74" y1="' + headCy + '" x2="76" y2="' + headCy + '" stroke="#3c3228" stroke-width="2"/>'
      : '';

    var bottomHtml = cfg.skirt
      ? '<polygon points="' + (75 - torsoW / 2) + ',' + legTop + ' ' + (75 + torsoW / 2) + ',' + legTop + ' ' + (75 + torsoW / 2 + 8) + ',' + (legTop + (feetY - legTop) * 0.55) + ' ' + (75 - torsoW / 2 - 8) + ',' + (legTop + (feetY - legTop) * 0.55) + '" fill="' + cfg.pantsColor + '" stroke="#3c3228" stroke-width="2.5"/>' +
        '<line x1="67" y1="' + (legTop + (feetY - legTop) * 0.55) + '" x2="67" y2="' + feetY + '" stroke="#ffdcb8" stroke-width="7" stroke-linecap="round"/>' +
        '<line x1="83" y1="' + (legTop + (feetY - legTop) * 0.55) + '" x2="83" y2="' + feetY + '" stroke="#ffdcb8" stroke-width="7" stroke-linecap="round"/>'
      : '<rect x="' + (75 - torsoW / 2 + 2) + '" y="' + legTop + '" width="' + (torsoW / 2 - 4) + '" height="' + (feetY - legTop) + '" rx="4" fill="' + cfg.pantsColor + '" stroke="#3c3228" stroke-width="2.5"/>' +
        '<rect x="' + (75 + 2) + '" y="' + legTop + '" width="' + (torsoW / 2 - 4) + '" height="' + (feetY - legTop) + '" rx="4" fill="' + cfg.pantsColor + '" stroke="#3c3228" stroke-width="2.5"/>';

    return '<svg viewBox="0 0 150 220" xmlns="http://www.w3.org/2000/svg">' +
      // Stair block
      '<rect x="0" y="' + stepTop + '" width="150" height="' + cfg.stepH + '" fill="#cfc8bc" stroke="#5e5447" stroke-width="3"/>' +
      '<line x1="0" y1="' + stepTop + '" x2="150" y2="' + stepTop + '" stroke="#4e4234" stroke-width="4"/>' +
      // Ground line
      '<line x1="0" y1="' + groundY + '" x2="150" y2="' + groundY + '" stroke="#3c3228" stroke-width="4"/>' +
      // Person arms
      '<line x1="' + (75 - torsoW / 2) + '" y1="' + (neckY + 6) + '" x2="' + (75 - torsoW / 2 - 12) + '" y2="' + (neckY + torsoH * 0.72) + '" stroke="#ffdcb8" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="' + (75 + torsoW / 2) + '" y1="' + (neckY + 6) + '" x2="' + (75 + torsoW / 2 + 12) + '" y2="' + (neckY + torsoH * 0.72) + '" stroke="#ffdcb8" stroke-width="8" stroke-linecap="round"/>' +
      // Legs / skirt
      bottomHtml +
      // Torso
      '<rect x="' + (75 - torsoW / 2) + '" y="' + neckY + '" width="' + torsoW + '" height="' + torsoH + '" rx="10" fill="' + cfg.shirtColor + '" stroke="#3c3228" stroke-width="2.8"/>' +
      // Head
      '<circle cx="75" cy="' + headCy + '" r="' + headR + '" fill="#ffe2c6" stroke="#3c3228" stroke-width="3"/>' +
      hairHtml +
      '<circle cx="68" cy="' + headCy + '" r="2.6" fill="#3c3228"/>' +
      '<circle cx="82" cy="' + headCy + '" r="2.6" fill="#3c3228"/>' +
      glassesHtml +
      '<path d="M69 ' + (headCy + 8) + ' Q75 ' + (headCy + 13) + ' 81 ' + (headCy + 8) + '" fill="none" stroke="#3c3228" stroke-width="2.2" stroke-linecap="round"/>' +
      '</svg>';
  }

  function svgGiraffe() {
    return '<svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="20" y1="186" x2="200" y2="186" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
      // Legs
      '<rect x="76" y="138" width="12" height="48" rx="4" fill="#ffd43b" stroke="#664500" stroke-width="3"/>' +
      '<rect x="118" y="138" width="12" height="48" rx="4" fill="#ffd43b" stroke="#664500" stroke-width="3"/>' +
      // Tail
      '<path d="M70 124 Q52 132 56 150" fill="none" stroke="#664500" stroke-width="3.5" stroke-linecap="round"/>' +
      // Body
      '<ellipse cx="102" cy="128" rx="34" ry="22" fill="#ffd43b" stroke="#664500" stroke-width="3.5"/>' +
      // Long neck
      '<path d="M116 116 L132 36 L148 38 L134 120 Z" fill="#ffd43b" stroke="#664500" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Spots
      '<circle cx="92" cy="124" r="6" fill="#c97100"/>' +
      '<circle cx="110" cy="134" r="5" fill="#c97100"/>' +
      '<circle cx="132" cy="76" r="5" fill="#c97100"/>' +
      '<circle cx="128" cy="98" r="4.5" fill="#c97100"/>' +
      '<circle cx="138" cy="56" r="4" fill="#c97100"/>' +
      // Ossicones & ears
      '<line x1="136" y1="24" x2="134" y2="10" stroke="#664500" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="134" cy="10" r="4" fill="#c97100"/>' +
      '<line x1="146" y1="24" x2="150" y2="10" stroke="#664500" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="150" cy="10" r="4" fill="#c97100"/>' +
      '<ellipse cx="126" cy="30" rx="9" ry="5" transform="rotate(-24 126 30)" fill="#ffd43b" stroke="#664500" stroke-width="2.5"/>' +
      // Head
      '<ellipse cx="148" cy="32" rx="22" ry="13" fill="#ffd43b" stroke="#664500" stroke-width="3.5"/>' +
      '<circle cx="145" cy="28" r="3" fill="#3c3228"/>' +
      '<circle cx="164" cy="31" r="2.2" fill="#664500"/>' +
      '</svg>';
  }

  function svgDuck() {
    return '<svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="20" y1="186" x2="200" y2="186" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
      // Feet
      '<path d="M98 176 L94 185 L108 185" fill="none" stroke="#ff922b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M122 176 L118 185 L132 185" fill="none" stroke="#ff922b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      // Duck body
      '<path d="M74 152 C74 134, 134 134, 144 158 C138 178, 86 182, 74 152 Z" fill="#fff3bf" stroke="#664500" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="108" cy="158" rx="16" ry="9" fill="#ffe066" stroke="#664500" stroke-width="2.5"/>' +
      // Duck head
      '<circle cx="132" cy="134" r="18" fill="#ffe066" stroke="#664500" stroke-width="3.5"/>' +
      '<polygon points="148,132 164,136 148,142" fill="#ff922b" stroke="#664500" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="137" cy="130" r="2.8" fill="#3c3228"/>' +
      '<circle cx="130" cy="137" r="4" fill="#ffb3b3" opacity="0.75"/>' +
      '</svg>';
  }

  function svgHangingVine(loops) {
    var pathD = '';
    var leaves = '';
    if (loops === 0) {
      pathD = 'M 90 22 C 96 68, 84 128, 90 176';
      leaves = '<ellipse cx="76" cy="64" rx="12" ry="6" transform="rotate(-24 76 64)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>' +
        '<ellipse cx="104" cy="108" rx="12" ry="6" transform="rotate(24 104 108)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>' +
        '<ellipse cx="76" cy="150" rx="12" ry="6" transform="rotate(-20 76 150)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>';
    } else if (loops === 2) {
      pathD = 'M 90 22 C 90 48, 128 48, 124 68 C 120 88, 56 88, 60 68 C 64 52, 92 64, 90 96 C 90 120, 128 122, 124 140 C 120 158, 56 158, 60 140 C 64 124, 92 138, 90 176';
      leaves = '<ellipse cx="128" cy="46" rx="11" ry="6" transform="rotate(-15 128 46)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>' +
        '<ellipse cx="52" cy="112" rx="11" ry="6" transform="rotate(20 52 112)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>' +
        '<ellipse cx="118" cy="166" rx="11" ry="6" transform="rotate(-25 118 166)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>';
    } else {
      // 4 tight loops
      pathD = 'M 90 22 ';
      var step = 36;
      for (var i = 0; i < 4; i++) {
        var y0 = 26 + i * step;
        var yM = y0 + 18;
        var y1 = y0 + step;
        pathD += 'C 138 ' + y0 + ', 138 ' + y1 + ', 90 ' + yM + ' ';
        pathD += 'C 42 ' + y0 + ', 42 ' + y1 + ', 90 ' + y1 + ' ';
      }
      leaves = '<ellipse cx="136" cy="44" rx="10" ry="5" transform="rotate(-18 136 44)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>' +
        '<ellipse cx="44" cy="96" rx="10" ry="5" transform="rotate(22 44 96)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>' +
        '<ellipse cx="136" cy="148" rx="10" ry="5" transform="rotate(-18 136 148)" fill="#51cf66" stroke="#1f7a38" stroke-width="2.5"/>';
    }
    return '<svg viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="20" y1="22" x2="160" y2="22" stroke="#6e5c49" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="' + pathD + '" fill="none" stroke="#2b8a3e" stroke-width="5.5" stroke-linecap="round"/>' +
      leaves +
      '</svg>';
  }

  function svgHeadphoneIcon(cx, cy, color) {
    return '<g transform="translate(' + cx + ',' + cy + ')">' +
      '<path d="M-16 0 A16 18 0 0 1 16 0" fill="none" stroke="#3c3228" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-22" y="-2" width="11" height="20" rx="5" fill="' + color + '" stroke="#3c3228" stroke-width="2.8"/>' +
      '<rect x="11" y="-2" width="11" height="20" rx="5" fill="' + color + '" stroke="#3c3228" stroke-width="2.8"/>' +
      '</g>';
  }

  function svgUmbrella(isLong) {
    var topY = 20;
    var tipY = isLong ? 182 : 124;
    var canopyMid = isLong ? 142 : 96;
    var canopyW = isLong ? 30 : 24;
    var color = isLong ? '#4dabf7' : '#ff8787';
    var stroke = isLong ? '#1c4b75' : '#7a1b1b';
    return '<svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="26" y1="' + topY + '" x2="194" y2="' + topY + '" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
      // Handle hook
      '<path d="M110 ' + topY + ' L110 42 M110 22 A10 10 0 1 0 92 28" fill="none" stroke="#5c3410" stroke-width="6" stroke-linecap="round"/>' +
      // Closed umbrella cone
      '<polygon points="110,' + tipY + ' ' + (110 - canopyW) + ',42 ' + (110 + canopyW) + ',42" fill="' + color + '" stroke="' + stroke + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<line x1="110" y1="42" x2="110" y2="' + (tipY + 8) + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<rect x="' + (110 - canopyW * 0.52) + '" y="' + canopyMid + '" width="' + (canopyW * 1.04) + '" height="7" rx="3" fill="#ffd43b" stroke="#664500" stroke-width="2"/>' +
      '</svg>';
  }

  function svgStandingSpring(coils, height, color) {
    var bottomY = 180;
    var topY = bottomY - height;
    return '<svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="24" y1="' + bottomY + '" x2="196" y2="' + bottomY + '" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
      svgSpringLoops(110, topY, bottomY, coils, 34, color) +
      '<circle cx="110" cy="' + topY + '" r="8" fill="' + color + '" stroke="#3c3228" stroke-width="2.5"/>' +
      '</svg>';
  }

  function svgBalloon(loops, color) {
    var pathD = '';
    if (loops === 0) {
      pathD = 'M 90 88 L 90 156';
    } else if (loops === 1) {
      pathD = 'M 90 88 C 90 110, 126 110, 122 126 C 118 142, 62 142, 64 126 C 66 110, 90 120, 90 156';
    } else {
      pathD = 'M 90 88 C 90 104, 124 102, 122 114 C 120 126, 62 126, 62 114 C 62 102, 92 108, 90 126 C 90 140, 124 138, 122 148 C 120 158, 62 158, 62 146 C 62 134, 92 142, 90 156';
    }
    return '<svg viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg">' +
      // Wooden anchor block
      '<polygon points="62,162 118,162 126,154 70,154" fill="#e6be8a" stroke="#5c3410" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="62" y="162" width="56" height="18" rx="3" fill="#d9a066" stroke="#5c3410" stroke-width="3"/>' +
      // String
      '<path d="' + pathD + '" fill="none" stroke="#3c3228" stroke-width="4" stroke-linecap="round"/>' +
      // Balloon
      '<ellipse cx="90" cy="48" rx="32" ry="38" fill="' + color + '" stroke="#3c3228" stroke-width="3.5"/>' +
      '<polygon points="84,84 96,84 90,94" fill="' + color + '" stroke="#3c3228" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="78" cy="34" rx="7" ry="12" transform="rotate(-18 78 34)" fill="#ffffff" opacity="0.55"/>' +
      '</svg>';
  }

  function svgKite(mode) {
    // Diamond kite: top (90,22), right (148,86), bottom (90,174), left (32,86)
    var redLine = '';
    if (mode === 'short') {
      redLine = '<path d="M72 146 L108 146" fill="none" stroke="#ff2b2b" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="72" cy="146" r="5" fill="#c92a2a"/><circle cx="108" cy="146" r="5" fill="#c92a2a"/>';
    } else if (mode === 'medium') {
      redLine = '<path d="M49 114 L131 114" fill="none" stroke="#ff2b2b" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="49" cy="114" r="5" fill="#c92a2a"/><circle cx="131" cy="114" r="5" fill="#c92a2a"/>';
    } else {
      // Longest: wraps around the entire widest outer perimeter of the kite!
      redLine = '<polygon points="90,22 148,86 90,174 32,86" fill="none" stroke="#ff2b2b" stroke-width="9" stroke-linejoin="round"/>';
    }
    return '<svg viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="90,22 148,86 90,174 32,86" fill="#fff3bf" stroke="#5c4200" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="90,22 148,86 90,86" fill="#74c0fc" opacity="0.7"/>' +
      '<polygon points="32,86 90,86 90,174" fill="#ffc078" opacity="0.7"/>' +
      '<line x1="90" y1="22" x2="90" y2="174" stroke="#5c4200" stroke-width="3"/>' +
      '<line x1="32" y1="86" x2="148" y2="86" stroke="#5c4200" stroke-width="3"/>' +
      redLine +
      '</svg>';
  }

  function svgBlockStack(layers) {
    var colors = ['#74c0fc', '#ffd43b', '#ff8787', '#69db7c'];
    var blockH = 30;
    var baseY = 176;
    var topY = baseY - layers * blockH;
    var html = '<svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">';
    html += '<ellipse cx="80" cy="182" rx="64" ry="8" fill="#efe4cf"/>';
    for (var i = 0; i < layers; i++) {
      var y = baseY - (i + 1) * blockH;
      var col = colors[i % colors.length];
      html += '<rect x="26" y="' + y + '" width="108" height="' + blockH + '" rx="5" fill="' + col + '" stroke="#3c3228" stroke-width="3"/>';
      html += '<line x1="80" y1="' + y + '" x2="80" y2="' + (y + blockH) + '" stroke="#3c3228" stroke-width="2" opacity="0.3"/>';
    }
    // Bright red vertical ribbon wrapping the whole stack
    html += '<rect x="73" y="' + (topY - 3) + '" width="14" height="' + (layers * blockH + 6) + '" rx="3" fill="#ff3b3b" stroke="#8a1212" stroke-width="2.5"/>';
    // Bow on top
    html += '<path d="M80 ' + (topY - 3) + ' C60 ' + (topY - 24) + ', 52 ' + (topY - 4) + ', 80 ' + (topY - 3) + ' C108 ' + (topY - 4) + ', 100 ' + (topY - 24) + ', 80 ' + (topY - 3) + ' Z" fill="#ff3b3b" stroke="#8a1212" stroke-width="2.5" stroke-linejoin="round"/>';
    html += '<circle cx="80" cy="' + (topY - 4) + '" r="5" fill="#ffd43b" stroke="#8a1212" stroke-width="2"/>';
    html += '</svg>';
    return html;
  }

  window.MPM.registerUnit({
    id: 'practice-02',
    category: 'practice',
    number: 2,
    title: '比長短與高矮',
    subtitle: '排排看 1、2、3',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#e6fbf9"/>' +
        '<rect x="20" y="22" width="16" height="58" rx="5" fill="#ff5c5c" stroke="#3c3228" stroke-width="3"/>' +
        '<rect x="42" y="38" width="16" height="42" rx="5" fill="#ff9f1c" stroke="#3c3228" stroke-width="3"/>' +
        '<rect x="64" y="54" width="16" height="26" rx="5" fill="#2ea44f" stroke="#3c3228" stroke-width="3"/>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          {
            id: 'p1-q1',
            type: 'rank-order',
            layout: 'rows',
            firstHint: '最長',
            prompt: '哪條緞帶最長？依序點 1、2、3',
            speakText: '哪條緞帶最長？請從最長到最短，依序點 1、2、3。',
            exampleSvg: svgBroomExample(),
            answers: { top: 3, mid: 2, bot: 1 },
            options: [
              {
                id: 'top',
                label: '上面的緞帶',
                svg:
                  '<svg viewBox="0 0 560 76" xmlns="http://www.w3.org/2000/svg">' +
                    '<line x1="20" y1="6" x2="20" y2="70" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
                    '<line x1="20" y1="38" x2="530" y2="38" stroke="#3c3228" stroke-width="18" stroke-linecap="round"/>' +
                    '<line x1="20" y1="38" x2="530" y2="38" stroke="#ffd43b" stroke-width="12" stroke-linecap="round"/>' +
                    '<line x1="36" y1="38" x2="514" y2="38" stroke="#ff9f1c" stroke-width="4" stroke-dasharray="10 14"/>' +
                  '</svg>'
              },
              {
                id: 'mid',
                label: '中間的緞帶',
                svg:
                  '<svg viewBox="0 0 560 76" xmlns="http://www.w3.org/2000/svg">' +
                    '<line x1="20" y1="6" x2="20" y2="70" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
                    '<path d="M20 38 C120 4, 200 72, 290 38 C380 4, 460 72, 530 38" fill="none" stroke="#3c3228" stroke-width="18" stroke-linecap="round"/>' +
                    '<path d="M20 38 C120 4, 200 72, 290 38 C380 4, 460 72, 530 38" fill="none" stroke="#4dabf7" stroke-width="12" stroke-linecap="round"/>' +
                  '</svg>'
              },
              {
                id: 'bot',
                label: '下面的緞帶',
                svg:
                  '<svg viewBox="0 0 560 76" xmlns="http://www.w3.org/2000/svg">' +
                    '<line x1="20" y1="6" x2="20" y2="70" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
                    '<path d="M20 38 Q52 2, 84 38 T148 38 T212 38 T276 38 T340 38 T404 38 T468 38 T530 38" fill="none" stroke="#3c3228" stroke-width="18" stroke-linecap="round"/>' +
                    '<path d="M20 38 Q52 2, 84 38 T148 38 T212 38 T276 38 T340 38 T404 38 T468 38 T530 38" fill="none" stroke="#ff6b6b" stroke-width="12" stroke-linecap="round"/>' +
                  '</svg>'
              }
            ]
          },
          {
            id: 'p1-q2',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最長',
            prompt: '哪個彈簧比較長？依序點 1、2',
            speakText: '哪個小丑的彈簧比較長？請從長到短，依序點 1、2。',
            exampleSvg: svgBroomExample(),
            answers: { left: 2, right: 1 },
            options: [
              { id: 'left', label: '左邊小丑', svg: svgJackInBox(3, '#4dabf7') },
              { id: 'right', label: '右邊小丑', svg: svgJackInBox(6, '#ff6b6b') }
            ]
          },
          {
            id: 'p1-q3',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最高',
            prompt: '哪隻蝸牛爬最高？依序點 1、2、3、4',
            speakText: '哪隻蝸牛爬最高？請從最高到最矮，依序點 1、2、3、4。',
            exampleSvg: svgBarLegend(4),
            answers: { t1: 2, t2: 3, t3: 1, t4: 4 },
            options: [
              { id: 't1', label: '第 1 棵樹', svg: svgSnailOnTree(86, '#ff9f1c') },
              { id: 't2', label: '第 2 棵樹', svg: svgSnailOnTree(120, '#2ea44f') },
              { id: 't3', label: '第 3 棵樹', svg: svgSnailOnTree(54, '#ff5c5c') },
              { id: 't4', label: '第 4 棵樹', svg: svgSnailOnTree(156, '#4dabf7') }
            ]
          },
          {
            id: 'p1-q4',
            type: 'rank-order',
            layout: 'cols',
            seamless: true,
            firstHint: '最高',
            prompt: '誰的身高最高？小心樓梯！依序點 1～5',
            speakText: '誰的身高最高？要小心樓梯的高度喔！請從最高到最矮，依序點 1 到 5。',
            wrongHint: '小心！站在樓梯上要看身體的長度喔！',
            exampleSvg: svgBarLegend(5),
            answers: { c1: 3, c2: 2, c3: 1, c4: 5, c5: 4 },
            options: [
              {
                id: 'c1',
                label: '妹妹',
                svg: svgStairPerson({ kind: 'pigtails', stepH: 52, bodyH: 92, headR: 18, torsoW: 32, shirtColor: '#ff8787', pantsColor: '#3b82f6', skirt: true, glasses: true })
              },
              {
                id: 'c2',
                label: '哥哥',
                svg: svgStairPerson({ kind: 'hat', stepH: 30, bodyH: 114, headR: 20, torsoW: 36, shirtColor: '#ffd43b', pantsColor: '#2c3e50', glasses: true })
              },
              {
                id: 'c3',
                label: '爸爸',
                svg: svgStairPerson({ kind: 'dad', stepH: 8, bodyH: 140, headR: 21, torsoW: 40, shirtColor: '#2c3e50', pantsColor: '#5c4738' })
              },
              {
                id: 'c4',
                label: '小弟',
                svg: svgStairPerson({ kind: 'toddler', stepH: 74, bodyH: 52, headR: 16, torsoW: 26, shirtColor: '#69db7c', pantsColor: '#ff922b' })
              },
              {
                id: 'c5',
                label: '姐姐',
                svg: svgStairPerson({ kind: 'bob', stepH: 96, bodyH: 72, headR: 17, torsoW: 28, shirtColor: '#cc5de8', pantsColor: '#f783ac', skirt: true })
              }
            ]
          }
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          {
            id: 'p2-q1',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最高',
            prompt: '誰比較高？依序點 1、2',
            speakText: '誰比較高？請從高到矮，依序點 1、2。',
            exampleSvg: svgAnimalHeightExample(),
            answers: { left: 1, right: 2 },
            options: [
              { id: 'left', label: '長頸鹿', svg: svgGiraffe() },
              { id: 'right', label: '小鴨子', svg: svgDuck() }
            ]
          },
          {
            id: 'p2-q2',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最長',
            prompt: '哪條藤蔓最長？依序點 1、2、3',
            speakText: '哪條藤蔓最長？請從最長到最短，依序點 1、2、3。',
            exampleSvg: svgBarLegend(3),
            answers: { v1: 2, v2: 3, v3: 1 },
            options: [
              { id: 'v1', label: '藤蔓 A', svg: svgHangingVine(2) },
              { id: 'v2', label: '藤蔓 B', svg: svgHangingVine(0) },
              { id: 'v3', label: '藤蔓 C', svg: svgHangingVine(4) }
            ]
          },
          {
            id: 'p2-q3',
            type: 'rank-order',
            layout: 'rows',
            firstHint: '最長',
            prompt: '哪條耳機線最長？依序點 1、2、3',
            speakText: '哪條耳機線最長？請從最長到最短，依序點 1、2、3。',
            exampleSvg: svgBarLegend(3),
            answers: { h1: 2, h2: 3, h3: 1 },
            options: [
              {
                id: 'h1',
                label: '耳機 A',
                svg:
                  '<svg viewBox="0 0 560 80" xmlns="http://www.w3.org/2000/svg">' +
                    '<line x1="20" y1="8" x2="20" y2="72" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
                    '<path d="M20 42 L190 42 C240 42, 240 4, 210 4 C180 4, 180 72, 220 72 L260 42 L412 42" fill="none" stroke="#3c3228" stroke-width="5" stroke-linecap="round"/>' +
                    svgHeadphoneIcon(428, 38, '#ff9f1c') +
                  '</svg>'
              },
              {
                id: 'h2',
                label: '耳機 B',
                svg:
                  '<svg viewBox="0 0 560 80" xmlns="http://www.w3.org/2000/svg">' +
                    '<line x1="20" y1="8" x2="20" y2="72" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
                    '<line x1="20" y1="42" x2="412" y2="42" stroke="#3c3228" stroke-width="5" stroke-linecap="round"/>' +
                    svgHeadphoneIcon(428, 38, '#4dabf7') +
                  '</svg>'
              },
              {
                id: 'h3',
                label: '耳機 C',
                svg:
                  '<svg viewBox="0 0 560 80" xmlns="http://www.w3.org/2000/svg">' +
                    '<line x1="20" y1="8" x2="20" y2="72" stroke="#6e5c49" stroke-width="5" stroke-linecap="round"/>' +
                    '<path d="M20 56 L510 56 C546 56, 546 16, 504 16 L186 16" fill="none" stroke="#3c3228" stroke-width="5" stroke-linecap="round"/>' +
                    svgHeadphoneIcon(164, 34, '#ff6b6b') +
                  '</svg>'
              }
            ]
          },
          {
            id: 'p2-q4',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最長',
            prompt: '哪把雨傘比較長？依序點 1、2',
            speakText: '哪把雨傘比較長？請從長到短，依序點 1、2。',
            exampleSvg: svgBarLegend(2),
            answers: { left: 1, right: 2 },
            options: [
              { id: 'left', label: '長雨傘', svg: svgUmbrella(true) },
              { id: 'right', label: '短雨傘', svg: svgUmbrella(false) }
            ]
          },
          {
            id: 'p2-q5',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最長',
            prompt: '哪個彈簧比較長？依序點 1、2',
            speakText: '哪個彈簧比較長？請從長到短，依序點 1、2。',
            exampleSvg: svgBarLegend(2),
            answers: { left: 1, right: 2 },
            options: [
              { id: 'left', label: '彈簧 A', svg: svgStandingSpring(11, 152, '#ff5c5c') },
              { id: 'right', label: '彈簧 B', svg: svgStandingSpring(6, 94, '#4dabf7') }
            ]
          },
          {
            id: 'p2-q6',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最長',
            prompt: '哪條氣球線最長？依序點 1、2、3',
            speakText: '哪條氣球線最長？請從最長到最短，依序點 1、2、3。',
            exampleSvg: svgSpoolExample(),
            answers: { b1: 1, b2: 2, b3: 3 },
            options: [
              { id: 'b1', label: '氣球 A', svg: svgBalloon(2, '#ff6b6b') },
              { id: 'b2', label: '氣球 B', svg: svgBalloon(1, '#ffd43b') },
              { id: 'b3', label: '氣球 C', svg: svgBalloon(0, '#4dabf7') }
            ]
          },
          {
            id: 'p2-q7',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最長',
            prompt: '哪條風箏繩子最長？依序點 1、2、3',
            speakText: '哪條風箏的紅繩子最長？請從最長到最短，依序點 1、2、3。',
            exampleSvg: svgSpoolExample(),
            answers: { k1: 3, k2: 1, k3: 2 },
            options: [
              { id: 'k1', label: '風箏 A', svg: svgKite('short') },
              { id: 'k2', label: '風箏 B', svg: svgKite('long') },
              { id: 'k3', label: '風箏 C', svg: svgKite('medium') }
            ]
          },
          {
            id: 'p2-q8',
            type: 'rank-order',
            layout: 'cols',
            firstHint: '最長',
            prompt: '哪疊積木的繩子最長？依序點 1～4',
            speakText: '哪疊積木的紅繩子最長？請從最長到最短，依序點 1 到 4。',
            exampleSvg: svgBarLegend(4),
            answers: { s1: 3, s2: 4, s3: 2, s4: 1 },
            options: [
              { id: 's1', label: '2 層', svg: svgBlockStack(2) },
              { id: 's2', label: '1 層', svg: svgBlockStack(1) },
              { id: 's3', label: '3 層', svg: svgBlockStack(3) },
              { id: 's4', label: '4 層', svg: svgBlockStack(4) }
            ]
          }
        ]
      }
    ]
  });
})();
