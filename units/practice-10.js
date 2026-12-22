(function () {
  'use strict';

  function svgPuzzleTop(kind) {
    // Complementary puzzle top edge shapes matching 圖二
    var d = {
      a1: 'M14,20 L66,20 L74,48 L40,68 L6,48 Z',
      a2: 'M14,20 L66,20 L74,56 Q56,30 40,56 Q24,78 6,56 Z',
      a3: 'M14,20 L66,20 L74,56 L52,48 L40,68 L28,48 L6,56 Z',
      a4: 'M14,20 L66,20 L74,58 L54,40 L40,58 L26,40 L6,58 Z',
      a5: 'M14,20 L66,20 L74,58 L56,58 Q40,24 24,58 L6,58 Z'
    }[kind];
    return '<svg viewBox="0 0 80 76" xmlns="http://www.w3.org/2000/svg"><path d="' + d + '" fill="#fed7aa" stroke="#9a3412" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  }

  function svgPuzzleBot(kind) {
    var d = {
      b1: 'M6,26 L28,36 L40,14 L52,36 L74,26 L66,64 L14,64 Z',
      b2: 'M6,20 L40,46 L74,20 L66,64 L14,64 Z',
      b3: 'M6,22 Q24,48 40,22 Q56,0 74,22 L66,64 L14,64 Z',
      b4: 'M6,24 L24,24 Q40,58 56,24 L74,24 L66,64 L14,64 Z',
      b5: 'M6,22 L26,40 L40,22 L54,40 L74,22 L66,64 L14,64 Z'
    }[kind];
    return '<svg viewBox="0 0 80 76" xmlns="http://www.w3.org/2000/svg"><path d="' + d + '" fill="#bae6fd" stroke="#0369a1" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  }

  function svgSlantGridScene() {
    return '<svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="408" height="128" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
      // Piece 1: ♥ (T/bump shape)
      '<g transform="translate(26,18)"><path d="M20,0 L46,0 L46,26 L72,26 L72,52 L46,52 L46,78 L20,78 L20,52 L0,52 L0,26 L20,26 Z" fill="#fecaca" stroke="#991b1b" stroke-width="3" opacity="0.9"/><text x="36" y="47" text-anchor="middle" font-size="22">♥</text></g>' +
      // Piece 2: ● (Cross)
      '<g transform="translate(122,18)"><path d="M24,0 L50,0 L50,24 L74,24 L74,50 L50,50 L50,74 L24,74 L24,50 L0,50 L0,24 L24,24 Z" fill="#dbeafe" stroke="#1e40af" stroke-width="3"/><text x="37" y="46" text-anchor="middle" font-size="24" fill="#1e3a8a">●</text></g>' +
      // Piece 3: ▲ (Zigzag/step)
      '<g transform="translate(218,28)"><path d="M0,26 L26,26 L26,0 L78,0 L78,26 L52,26 L52,52 L0,52 Z" fill="#dcfce7" stroke="#166534" stroke-width="3"/><text x="39" y="34" text-anchor="middle" font-size="20" fill="#14532d">▲</text></g>' +
      // Piece 4: ★ (Bent M)
      '<g transform="translate(314,26)"><path d="M0,24 L22,0 L44,24 L66,0 L88,24 L66,48 L44,24 L22,48 Z" fill="#fef08a" stroke="#854d0e" stroke-width="3"/><text x="44" y="31" text-anchor="middle" font-size="20" fill="#854d0e">★</text></g>' +
      '</svg>';
  }

  function svgFlatPiece(kind) {
    var d = {
      s1: '<path d="M20,6 L42,6 L42,24 L62,24 L62,42 L42,42 L42,58 L20,58 L20,42 L4,42 L4,24 L20,24 Z" fill="#fecaca" stroke="#991b1b" stroke-width="3"/>',
      s2: '<path d="M4,34 L20,12 L36,34 L52,12 L68,34 L52,54 L36,34 L20,54 Z" fill="#fef08a" stroke="#854d0e" stroke-width="3"/>',
      s3: '<path d="M24,6 L46,6 L46,24 L64,24 L64,44 L46,44 L46,60 L24,60 L24,44 L6,44 L6,24 L24,24 Z" fill="#dbeafe" stroke="#1e40af" stroke-width="3"/>',
      s4: '<path d="M4,34 L26,34 L26,12 L66,12 L66,34 L44,34 L44,54 L4,54 Z" fill="#dcfce7" stroke="#166534" stroke-width="3"/>'
    }[kind];
    return '<svg viewBox="0 0 72 64" xmlns="http://www.w3.org/2000/svg">' + d + '</svg>';
  }

  function svg3DBlock(kind) {
    if (kind === 'prism') {
      // Triangular prism with grey heart side face
      return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="208" height="128" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
        '<polygon points="48,108 76,56 104,108" fill="#ffffff" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="76,56 164,34 190,86 104,108" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
        '<text x="132" y="78" text-anchor="middle" font-size="26" fill="#1f2937">♥</text>' +
        '<polygon points="76,98 66,98 76,78 86,98" fill="none" stroke="#1f2937" stroke-width="2"/>' +
        '</svg>';
    }
    if (kind === 'step') {
      // Stepped block with grey front ┻ face
      return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="208" height="128" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
        '<polygon points="48,108 48,72 74,72 74,48 118,48 118,72 144,72 144,108" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="144,72 178,52 178,88 144,108" fill="#e5e7eb" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="118,48 152,28 178,52 144,72" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="74,48 108,28 152,28 118,48" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
        '</svg>';
    }
    // Right-trapezoid prism with shaded slanted side + hole
    return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="208" height="128" rx="18" fill="#fffaf0" stroke="#e6d5b8" stroke-width="3"/>' +
      '<polygon points="48,108 48,54 98,54 128,108" fill="#e5e7eb" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="98,54 148,34 178,88 128,108" fill="#9ca3af" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="138" cy="72" r="11" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<polygon points="48,54 98,34 148,34 98,54" fill="#ffffff" stroke="#1f2937" stroke-width="3.5" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function svgFaceOpt(kind) {
    if (kind === 'rectH') return '<svg viewBox="0 0 110 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="90" height="40" fill="#9ca3af" stroke="#1f2937" stroke-width="4"/><text x="55" y="45" text-anchor="middle" font-size="24" fill="#1f2937">♥</text></svg>';
    if (kind === 'rectHW') return '<svg viewBox="0 0 110 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="90" height="40" fill="#ffffff" stroke="#1f2937" stroke-width="4"/><text x="55" y="45" text-anchor="middle" font-size="24" fill="#1f2937">♥</text></svg>';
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

  function svgCupSil(kind, color) {
    var f = color || '#111827';
    if (kind === 'ok') return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg"><ellipse cx="44" cy="58" rx="34" ry="8" fill="' + f + '"/><path d="M22,26 L66,26 Q66,58 44,58 Q22,58 22,26 Z" fill="' + f + '"/><path d="M64,30 Q80,30 80,42 Q80,50 62,50" fill="none" stroke="' + f + '" stroke-width="7"/></svg>';
    if (kind === 'tall') return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg"><ellipse cx="44" cy="60" rx="34" ry="8" fill="' + f + '"/><rect x="28" y="14" width="32" height="46" rx="4" fill="' + f + '"/><path d="M58,24 Q74,24 74,38 Q74,48 58,48" fill="none" stroke="' + f + '" stroke-width="7"/></svg>';
    if (kind === 'twoH') return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="58" rx="34" ry="8" fill="' + f + '"/><path d="M26,26 L70,26 Q70,58 48,58 Q26,58 26,26 Z" fill="' + f + '"/><path d="M68,30 Q82,30 82,42 Q82,50 66,50" fill="none" stroke="' + f + '" stroke-width="7"/><path d="M28,30 Q14,30 14,42 Q14,50 30,50" fill="none" stroke="' + f + '" stroke-width="7"/></svg>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg"><path d="M22,26 L66,26 Q66,58 44,58 Q22,58 22,26 Z" fill="' + f + '"/><path d="M64,30 Q80,30 80,42 Q80,50 62,50" fill="none" stroke="' + f + '" stroke-width="7"/></svg>';
  }

  function svgGirlSil(kind, isTarget) {
    var f = isTarget ? '#fde68a' : '#111827';
    var st = isTarget ? 'stroke="#78350f" stroke-width="3"' : '';
    var buns = '';
    if (kind === 'ok') buns = '<circle cx="18" cy="52" r="10" fill="' + f + '" ' + st + '/><circle cx="78" cy="52" r="10" fill="' + f + '" ' + st + '/>';
    else if (kind === 'high') buns = '<circle cx="22" cy="24" r="10" fill="' + f + '"/><circle cx="74" cy="24" r="10" fill="' + f + '"/>';
    else if (kind === 'tails') buns = '<polygon points="22,56 10,72 28,68" fill="' + f + '"/><polygon points="74,56 86,72 68,68" fill="' + f + '"/>';
    else buns = '<path d="M22,52 L14,68 L28,64" stroke="' + f + '" stroke-width="7" stroke-linecap="round"/><path d="M74,52 L82,68 L68,64" stroke="' + f + '" stroke-width="7" stroke-linecap="round"/>';
    var face = isTarget ? '<circle cx="38" cy="46" r="3" fill="#3c3228"/><circle cx="58" cy="46" r="3" fill="#3c3228"/><path d="M40 58 Q48 64 56 58" fill="none" stroke="#3c3228" stroke-width="2.5" stroke-linecap="round"/>' : '';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' + buns + '<circle cx="48" cy="46" r="24" fill="' + f + '" ' + st + '/>' + face + '</svg>';
  }

  function svgFoxSil(kind, isTarget) {
    var f = isTarget ? '#fdba74' : '#111827';
    var st = isTarget ? 'stroke="#9a3412" stroke-width="2.5"' : '';
    var tail = '';
    if (kind === 'ok') tail = '<path d="M62,56 Q84,52 80,26 Q66,34 62,56 Z" fill="' + f + '" ' + st + '/>';
    else if (kind === 'down') tail = '<path d="M62,56 Q86,62 84,74 Q66,70 62,56 Z" fill="' + f + '"/>';
    else if (kind === 'none') tail = '';
    else tail = '<path d="M62,54 Q88,42 84,18 Q64,28 62,54 Z" fill="' + f + '"/>';
    var ears = kind === 'flop'
      ? '<ellipse cx="22" cy="24" rx="10" ry="6" transform="rotate(-35 22 24)" fill="' + f + '"/><polygon points="36,24 44,10 50,26" fill="' + f + '"/>'
      : '<polygon points="20,26 26,8 36,22" fill="' + f + '" ' + st + '/><polygon points="36,22 46,8 48,26" fill="' + f + '" ' + st + '/>';
    var eye = isTarget ? '<circle cx="30" cy="30" r="2.5" fill="#431407"/>' : '';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' + tail + ears +
      '<ellipse cx="34" cy="32" rx="16" ry="13" fill="' + f + '" ' + st + '/>' +
      '<rect x="34" y="42" width="30" height="20" rx="8" fill="' + f + '" ' + st + '/>' +
      '<rect x="36" y="60" width="7" height="14" rx="3" fill="' + f + '" ' + st + '/>' +
      '<rect x="54" y="60" width="7" height="14" rx="3" fill="' + f + '" ' + st + '/>' +
      eye + '</svg>';
  }

  function svgTurtle(variant) {
    var headUp = variant === 'up';
    var flip = variant === 'flip' ? ' transform="translate(96,0) scale(-1,1)"' : '';
    var shell = variant === 'stripe' ? '#93c5fd' : '#4ade80';
    var hx = headUp ? 20 : 18;
    var hy = headUp ? 30 : 44;
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg"><g' + flip + '>' +
      '<rect x="32" y="54" width="12" height="16" rx="4" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
      '<rect x="58" y="54" width="12" height="16" rx="4" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
      '<path d="M26,56 A26,26 0 0 1 78,56 Z" fill="' + shell + '" stroke="#166534" stroke-width="3"/>' +
      '<circle cx="' + hx + '" cy="' + hy + '" r="12" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
      '<circle cx="' + (hx - 4) + '" cy="' + (hy - 3) + '" r="2.2" fill="#14532d"/>' +
      '</g></svg>';
  }

  function svgBee(variant) {
    var flip = variant === 'flip' ? ' transform="translate(96,0) scale(-1,1)"' : '';
    var stripes = variant === 'one' ? '<rect x="44" y="28" width="9" height="36" fill="#1f2937"/>' : '<rect x="38" y="29" width="8" height="34" fill="#1f2937"/><rect x="54" y="29" width="8" height="34" fill="#1f2937"/>';
    var wing = variant === 'down' ? '<ellipse cx="52" cy="64" rx="14" ry="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' : '<ellipse cx="52" cy="20" rx="16" ry="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg"><g' + flip + '>' +
      wing +
      '<ellipse cx="48" cy="46" rx="26" ry="19" fill="#fde047" stroke="#854d0e" stroke-width="3"/>' +
      stripes +
      '<circle cx="28" cy="42" r="3" fill="#1f2937"/>' +
      '</g></svg>';
  }

  function svgCrab(variant) {
    var lUp = variant === 'ok' || variant === 'lUpOnly';
    var rUp = variant === 'ok' || variant === 'rUpOnly';
    var lClaw = lUp ? '<circle cx="18" cy="24" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>' : '<circle cx="16" cy="58" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>';
    var rClaw = rUp ? '<circle cx="78" cy="24" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>' : '<circle cx="80" cy="58" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>';
    var eyes = variant === 'wink' ? '<circle cx="40" cy="30" r="4" fill="#fff" stroke="#1f2937" stroke-width="2"/><line x1="52" y1="30" x2="60" y2="30" stroke="#1f2937" stroke-width="3"/>' : '<circle cx="40" cy="30" r="4" fill="#fff" stroke="#1f2937" stroke-width="2"/><circle cx="56" cy="30" r="4" fill="#fff" stroke="#1f2937" stroke-width="2"/>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' +
      lClaw + rClaw +
      '<ellipse cx="48" cy="50" rx="24" ry="18" fill="#f87171" stroke="#7f1d1d" stroke-width="3"/>' +
      eyes +
      '<path d="M40 54 Q48 61 56 54" fill="none" stroke="#7f1d1d" stroke-width="2.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function svgChicken(variant) {
    var flip = variant === 'flip' ? ' transform="translate(96,0) scale(-1,1)"' : '';
    var comb = variant === 'rooster' ? '<circle cx="34" cy="18" r="6" fill="#ef4444"/><circle cx="44" cy="16" r="6" fill="#ef4444"/>' : '';
    var wing = variant === 'wing' ? '<ellipse cx="56" cy="36" rx="14" ry="8" transform="rotate(-30 56 36)" fill="#fbbf24" stroke="#78350f" stroke-width="2.5"/>' : '<ellipse cx="54" cy="50" rx="12" ry="8" fill="#fde68a" stroke="#78350f" stroke-width="2.5"/>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg"><g' + flip + '>' +
      '<line x1="42" y1="62" x2="40" y2="74" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="56" y1="62" x2="58" y2="74" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
      comb +
      '<ellipse cx="50" cy="48" rx="22" ry="18" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      '<circle cx="34" cy="34" r="14" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      '<polygon points="20,34 10,38 20,42" fill="#f97316"/>' +
      '<circle cx="31" cy="32" r="2.5" fill="#1f2937"/>' +
      wing +
      '</g></svg>';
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
            exampleSvg: '<svg viewBox="0 0 180 76" xmlns="http://www.w3.org/2000/svg"><g transform="translate(8,0)">' + svgPuzzleTop('a1').replace(/<\/?svg[^>]*>/g, '') + '</g><text x="90" y="46" text-anchor="middle" font-size="24" font-weight="900">＝</text><g transform="translate(96,0)">' + svgPuzzleBot('b2').replace(/<\/?svg[^>]*>/g, '') + '</g></svg>',
            guideText: '👇 先點下面的藍拼圖，再點上面橘拼圖！',
            targets: [
              { id: 'A2', label: '', svg: svgPuzzleTop('a2'), accept: 'b3' },
              { id: 'A3', label: '', svg: svgPuzzleTop('a3'), accept: 'b1' },
              { id: 'A4', label: '', svg: svgPuzzleTop('a4'), accept: 'b5' },
              { id: 'A5', label: '', svg: svgPuzzleTop('a5'), accept: 'b4' }
            ],
            items: [
              { id: 'b1', label: '', svg: svgPuzzleBot('b1') },
              { id: 'b3', label: '', svg: svgPuzzleBot('b3') },
              { id: 'b4', label: '', svg: svgPuzzleBot('b4') },
              { id: 'b5', label: '', svg: svgPuzzleBot('b5') }
            ]
          },
          {
            id: 'p1-q2', type: 'drag-match',
            prompt: '♥ ● ▲ ★ 各是什麼形狀？配配看！',
            speakText: '看看每一個符號所在的格子是什麼形狀，幫它配對。',
            sceneSvg: svgSlantGridScene(),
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
            prompt: '塗灰色的那一面是哪一個？打 ✓',
            speakText: '看積木塗灰色的側面，長得像哪一個？',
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
            prompt: '哪個黑色影子一模一樣？打 ✓',
            speakText: '找出和茶杯一模一樣的黑色影子。',
            sceneSvg: svgCupSil('ok', '#60a5fa'),
            answer: 'c1',
            options: [
              { id: 'c1', svg: svgCupSil('ok') },
              { id: 'c2', svg: svgCupSil('tall') },
              { id: 'c3', svg: svgCupSil('twoH') },
              { id: 'c4', svg: svgCupSil('noPlate') }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '哪個黑色影子一模一樣？打 ✓',
            speakText: '找出和小女孩一模一樣的黑色影子。',
            sceneSvg: svgGirlSil('ok', true),
            answer: 'g1',
            options: [
              { id: 'g1', svg: svgGirlSil('ok', false) },
              { id: 'g2', svg: svgGirlSil('high', false) },
              { id: 'g3', svg: svgGirlSil('tails', false) },
              { id: 'g4', svg: svgGirlSil('pigtail', false) }
            ]
          },
          {
            id: 'p2-q3', type: 'choice', mark: '✓',
            prompt: '哪個黑色影子一模一樣？打 ✓',
            speakText: '找出和小狐狸一模一樣的黑色影子。',
            sceneSvg: svgFoxSil('ok', true),
            answer: 'f3',
            options: [
              { id: 'f1', svg: svgFoxSil('down', false) },
              { id: 'f2', svg: svgFoxSil('none', false) },
              { id: 'f3', svg: svgFoxSil('ok', false) },
              { id: 'f4', svg: svgFoxSil('flop', false) }
            ]
          },
          {
            id: 'p2-q4', type: 'choice', mark: '✓',
            prompt: '找出 2 隻一模一樣的烏龜！',
            speakText: '這五隻烏龜裡，有兩隻長得一模一樣，請把它們都點出來！',
            answers: ['t2', 't4'],
            options: [
              { id: 't1', svg: svgTurtle('up') },
              { id: 't2', svg: svgTurtle('ok') },
              { id: 't3', svg: svgTurtle('flip') },
              { id: 't4', svg: svgTurtle('ok') },
              { id: 't5', svg: svgTurtle('stripe') }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '找出 2 隻一模一樣的蜜蜂！',
            speakText: '這五隻蜜蜂裡，有兩隻長得一模一樣，請把它們都點出來！',
            answers: ['b1', 'b4'],
            options: [
              { id: 'b1', svg: svgBee('ok') },
              { id: 'b2', svg: svgBee('one') },
              { id: 'b3', svg: svgBee('flip') },
              { id: 'b4', svg: svgBee('ok') },
              { id: 'b5', svg: svgBee('down') }
            ]
          },
          {
            id: 'p2-q6', type: 'choice', mark: '✓',
            prompt: '找出 2 隻一模一樣的螃蟹！',
            speakText: '這五隻螃蟹裡，有兩隻長得一模一樣，請把它們都點出來！',
            answers: ['c1', 'c4'],
            options: [
              { id: 'c1', svg: svgCrab('ok') },
              { id: 'c2', svg: svgCrab('lUpOnly') },
              { id: 'c3', svg: svgCrab('wink') },
              { id: 'c4', svg: svgCrab('ok') },
              { id: 'c5', svg: svgCrab('rUpOnly') }
            ]
          },
          {
            id: 'p2-q7', type: 'choice', mark: '✓',
            prompt: '找出 2 隻一模一樣的小雞！',
            speakText: '這五隻小雞裡，有兩隻長得一模一樣，請把它們都點出來！',
            answers: ['h1', 'h4'],
            options: [
              { id: 'h1', svg: svgChicken('ok') },
              { id: 'h2', svg: svgChicken('rooster') },
              { id: 'h3', svg: svgChicken('flip') },
              { id: 'h4', svg: svgChicken('ok') },
              { id: 'h5', svg: svgChicken('wing') }
            ]
          }
        ]
      }
    ]
  });
})();
