(function () {
  'use strict';

  function svgCircleCut(kind, asPieces) {
    if (kind === 'cross') {
      if (asPieces) {
        return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M36,36 L36,8 A28,28 0 0 0 8,36 Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/>' +
          '<path d="M44,36 L72,36 A28,28 0 0 0 44,8 Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/>' +
          '<path d="M36,44 L8,44 A28,28 0 0 0 36,72 Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/>' +
          '<path d="M44,44 L44,72 A28,28 0 0 0 72,44 Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/>' +
          '</svg>';
      }
      return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="40" cy="40" r="30" fill="#fee2e2" stroke="#991b1b" stroke-width="3.5"/>' +
        '<line x1="40" y1="10" x2="40" y2="70" stroke="#991b1b" stroke-width="3"/>' +
        '<line x1="10" y1="40" x2="70" y2="40" stroke="#991b1b" stroke-width="3"/>' +
        '</svg>';
    }
    if (kind === 'z') {
      if (asPieces) {
        return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M12,24 L62,24 A26,26 0 0 0 12,24 Z" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
          '<polygon points="14,32 52,32 22,52" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
          '<polygon points="66,30 28,50 60,50" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
          '<path d="M18,58 L62,58 A24,24 0 0 1 18,58 Z" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
          '</svg>';
      }
      return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="40" cy="40" r="30" fill="#fef3c7" stroke="#92400e" stroke-width="3.5"/>' +
        '<path d="M14,26 L66,26 L14,54 L66,54" fill="none" stroke="#92400e" stroke-width="3"/>' +
        '</svg>';
    }
    if (kind === 'x') {
      if (asPieces) {
        return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M40,26 L16,12 A28,28 0 0 1 64,12 Z" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.5"/>' +
          '<path d="M28,40 L10,22 A28,28 0 0 0 10,58 Z" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.5"/>' +
          '<path d="M52,40 L70,22 A28,28 0 0 1 70,58 Z" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.5"/>' +
          '<path d="M40,54 L16,68 A28,28 0 0 0 64,68 Z" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.5"/>' +
          '</svg>';
      }
      return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="40" cy="40" r="30" fill="#dbeafe" stroke="#1e40af" stroke-width="3.5"/>' +
        '<line x1="18" y1="18" x2="62" y2="62" stroke="#1e40af" stroke-width="3"/>' +
        '<line x1="62" y1="18" x2="18" y2="62" stroke="#1e40af" stroke-width="3"/>' +
        '</svg>';
    }
    // half-and-tri
    if (asPieces) {
      return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M12,16 L12,64 A28,28 0 0 1 12,16 Z" fill="#bbf7d0" stroke="#166534" stroke-width="2.5"/>' +
        '<path d="M40,12 L68,36 L40,36 Z" fill="#bbf7d0" stroke="#166534" stroke-width="2.5"/>' +
        '<path d="M40,42 L68,42 L60,64 L40,64 Z" fill="#bbf7d0" stroke="#166534" stroke-width="2.5"/>' +
        '<rect x="24" y="28" width="12" height="24" rx="2" fill="#bbf7d0" stroke="#166534" stroke-width="2.5"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="40" cy="40" r="30" fill="#dcfce7" stroke="#166534" stroke-width="3.5"/>' +
      '<line x1="40" y1="10" x2="40" y2="70" stroke="#166534" stroke-width="3"/>' +
      '<line x1="40" y1="40" x2="70" y2="40" stroke="#166534" stroke-width="3"/>' +
      '<line x1="40" y1="40" x2="62" y2="18" stroke="#166534" stroke-width="2.5"/>' +
      '</svg>';
  }

  function svgSolid(kind) {
    if (kind === 'triPrism') {
      return '<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="28,90 58,28 88,90" fill="#fed7aa" stroke="#9a3412" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="58,28 118,22 146,82 88,90" fill="#ffedd5" stroke="#9a3412" stroke-width="4" stroke-linejoin="round"/>' +
        '</svg>';
    }
    if (kind === 'cube') {
      return '<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="34" y="36" width="60" height="58" fill="#dbeafe" stroke="#1e40af" stroke-width="4"/>' +
        '<polygon points="34,36 66,14 126,14 94,36" fill="#eff6ff" stroke="#1e40af" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="94,36 126,14 126,72 94,94" fill="#93c5fd" stroke="#1e40af" stroke-width="4" stroke-linejoin="round"/>' +
        '</svg>';
    }
    if (kind === 'pyramid') {
      return '<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="80,14 30,84 88,96" fill="#fce7f3" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="80,14 88,96 132,76" fill="#fbcfe8" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>' +
        '</svg>';
    }
    if (kind === 'hexPrism') {
      return '<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="62,16 98,16 116,32 98,48 62,48 44,32" fill="#dcfce7" stroke="#166534" stroke-width="4" stroke-linejoin="round"/>' +
        '<polygon points="44,32 62,48 62,94 44,78" fill="#bbf7d0" stroke="#166534" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<rect x="62" y="48" width="36" height="46" fill="#86efac" stroke="#166534" stroke-width="3.5"/>' +
        '<polygon points="98,48 116,32 116,78 98,94" fill="#bbf7d0" stroke="#166534" stroke-width="3.5" stroke-linejoin="round"/>' +
        '</svg>';
    }
    // cylinder
    return '<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M44,28 L44,82 A36,14 0 0 0 116,82 L116,28 Z" fill="#e9d5ff" stroke="#6b21a8" stroke-width="4"/>' +
      '<ellipse cx="80" cy="28" rx="36" ry="14" fill="#f3e8ff" stroke="#6b21a8" stroke-width="4"/>' +
      '</svg>';
  }

  function svgFlatShape(kind) {
    if (kind === 'sector') return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><path d="M45,68 L14,22 A52,52 0 0 1 76,22 Z" fill="#fef3c7" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/></svg>';
    if (kind === 'tri') return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><polygon points="45,12 78,68 12,68" fill="#fed7aa" stroke="#9a3412" stroke-width="4" stroke-linejoin="round"/></svg>';
    if (kind === 'sq') return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="14" width="54" height="52" fill="#dbeafe" stroke="#1e40af" stroke-width="4"/></svg>';
    if (kind === 'rect') return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="22" width="66" height="36" fill="#dbeafe" stroke="#1e40af" stroke-width="4"/></svg>';
    if (kind === 'srect') return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="24" width="42" height="32" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/></svg>';
    if (kind === 'cir') return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><circle cx="45" cy="40" r="28" fill="#f3e8ff" stroke="#6b21a8" stroke-width="4"/></svg>';
    return '<svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg"><polygon points="30,14 60,14 78,40 60,66 30,66 12,40" fill="#dcfce7" stroke="#166534" stroke-width="4" stroke-linejoin="round"/></svg>';
  }

  function svgNoFaceEx() {
    return '<svg viewBox="0 0 280 86" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="18,68 46,16 74,68" fill="#fef3c7" stroke="#92400e" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<text x="98" y="50" text-anchor="middle" font-size="22" font-weight="900">→</text>' +
      '<g transform="translate(114,8) scale(0.76)">' + svgFlatShape('tri').replace(/<\/?svg[^>]*>/g, '') + '</g>' +
      '<g transform="translate(186,8) scale(0.76)">' + svgFlatShape('sq').replace(/<\/?svg[^>]*>/g, '') + '</g>' +
      '<text x="220" y="54" text-anchor="middle" font-size="38" font-weight="900" fill="#dc2626">✗</text>' +
      '</svg>';
  }

  function svgOddChicken(odd) {
    var comb = odd ? '' : '<circle cx="34" cy="18" r="6" fill="#ef4444"/><circle cx="44" cy="16" r="6" fill="#ef4444"/>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="42" y1="62" x2="40" y2="74" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="56" y1="62" x2="58" y2="74" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
      comb +
      '<ellipse cx="50" cy="48" rx="22" ry="18" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      '<circle cx="34" cy="34" r="14" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      '<polygon points="20,34 10,38 20,42" fill="#f97316"/>' +
      '<circle cx="31" cy="32" r="2.5" fill="#1f2937"/>' +
      '</svg>';
  }

  function svgOddTurtle(odd) {
    var hy = odd ? 24 : 44;
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="32" y="54" width="12" height="16" rx="4" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
      '<rect x="58" y="54" width="12" height="16" rx="4" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
      '<path d="M26,56 A26,26 0 0 1 78,56 Z" fill="#4ade80" stroke="#166534" stroke-width="3"/>' +
      '<circle cx="20" cy="' + hy + '" r="12" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
      '<circle cx="16" cy="' + (hy - 3) + '" r="2.2" fill="#14532d"/>' +
      '</svg>';
  }

  function svgOddBee(odd) {
    var wing = odd ? '<ellipse cx="52" cy="64" rx="14" ry="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' : '<ellipse cx="52" cy="20" rx="16" ry="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' + wing +
      '<ellipse cx="48" cy="46" rx="26" ry="19" fill="#fde047" stroke="#854d0e" stroke-width="3"/>' +
      '<rect x="38" y="29" width="8" height="34" fill="#1f2937"/><rect x="54" y="29" width="8" height="34" fill="#1f2937"/>' +
      '<circle cx="28" cy="42" r="3" fill="#1f2937"/></svg>';
  }

  function svgOddCrab(odd) {
    var rClaw = odd ? '<circle cx="78" cy="22" r="11" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>' : '<circle cx="80" cy="58" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="16" cy="58" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>' + rClaw +
      '<ellipse cx="48" cy="50" rx="24" ry="18" fill="#f87171" stroke="#7f1d1d" stroke-width="3"/>' +
      '<circle cx="40" cy="30" r="4" fill="#fff" stroke="#1f2937" stroke-width="2"/><circle cx="56" cy="30" r="4" fill="#fff" stroke="#1f2937" stroke-width="2"/>' +
      '<path d="M40 54 Q48 61 56 54" fill="none" stroke="#7f1d1d" stroke-width="2.5" stroke-linecap="round"/></svg>';
  }

  function svgOddFox(odd) {
    var tail = odd ? '' : '<path d="M62,56 Q84,52 80,24 Q64,34 62,56 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>';
    return '<svg viewBox="0 0 96 80" xmlns="http://www.w3.org/2000/svg">' + tail +
      '<polygon points="20,26 26,8 36,22" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>' +
      '<polygon points="36,22 46,8 48,26" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>' +
      '<ellipse cx="34" cy="32" rx="16" ry="13" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>' +
      '<rect x="34" y="42" width="30" height="20" rx="8" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>' +
      '<rect x="36" y="60" width="7" height="14" rx="3" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>' +
      '<rect x="54" y="60" width="7" height="14" rx="3" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>' +
      '<circle cx="30" cy="30" r="2.5" fill="#431407"/></svg>';
  }

  function svgGeoFourCir(odd) {
    var dash = odd ? '' : '<line x1="40" y1="45" x2="50" y2="45" stroke="#1f2937" stroke-width="3.5"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="70" height="70" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<circle cx="45" cy="24" r="11" fill="#e0f2fe" stroke="#1f2937" stroke-width="2.5"/>' +
      '<circle cx="45" cy="66" r="11" fill="#e0f2fe" stroke="#1f2937" stroke-width="2.5"/>' +
      '<circle cx="24" cy="45" r="11" fill="#e0f2fe" stroke="#1f2937" stroke-width="2.5"/>' +
      '<circle cx="66" cy="45" r="11" fill="#e0f2fe" stroke="#1f2937" stroke-width="2.5"/>' +
      '<circle cx="45" cy="45" r="10" fill="#ffffff" stroke="#1f2937" stroke-width="2.5"/>' + dash + '</svg>';
  }

  function svgGeoSlantGrid(odd) {
    var dot = odd ? '<circle cx="62" cy="42" r="6" fill="#1f2937"/>' : '<circle cx="56" cy="24" r="6" fill="#1f2937"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="70" height="70" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<line x1="28" y1="10" x2="18" y2="80" stroke="#1f2937" stroke-width="2.5"/>' +
      '<line x1="48" y1="10" x2="38" y2="80" stroke="#1f2937" stroke-width="2.5"/>' +
      '<line x1="10" y1="42" x2="80" y2="30" stroke="#1f2937" stroke-width="2.5"/>' +
      '<line x1="10" y1="62" x2="80" y2="50" stroke="#1f2937" stroke-width="2.5"/>' +
      dot + '</svg>';
  }

  function svgGeoHourglass(odd) {
    var dot = odd ? '<circle cx="52" cy="54" r="5" fill="#1f2937"/>' : '<circle cx="38" cy="36" r="5" fill="#1f2937"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="70" height="70" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<polygon points="18,18 72,72 72,18 18,72" fill="none" stroke="#1f2937" stroke-width="3"/>' +
      '<circle cx="45" cy="45" r="18" fill="#fef3c7" stroke="#1f2937" stroke-width="2.5"/>' +
      dot + '</svg>';
  }

  function svgGeoZigzag(odd) {
    var ticks = odd
      ? '<line x1="34" y1="54" x2="48" y2="42" stroke="#1f2937" stroke-width="3"/><line x1="40" y1="60" x2="54" y2="48" stroke="#1f2937" stroke-width="3"/><line x1="46" y1="66" x2="60" y2="54" stroke="#1f2937" stroke-width="3"/>'
      : '<line x1="40" y1="60" x2="54" y2="48" stroke="#1f2937" stroke-width="3"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="45" cy="45" r="34" fill="#ffffff" stroke="#1f2937" stroke-width="3.5"/>' +
      '<path d="M22,26 L36,36 L30,48 L48,58 L46,72" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>' +
      ticks + '</svg>';
  }

  function svgGeoHatch(odd) {
    var hatch = odd
      ? '<line x1="34" y1="32" x2="56" y2="54" stroke="#1f2937" stroke-width="3"/><line x1="34" y1="44" x2="46" y2="56" stroke="#1f2937" stroke-width="3"/><line x1="44" y1="32" x2="56" y2="44" stroke="#1f2937" stroke-width="3"/>'
      : '<line x1="34" y1="54" x2="56" y2="32" stroke="#1f2937" stroke-width="3"/><line x1="34" y1="42" x2="44" y2="32" stroke="#1f2937" stroke-width="3"/><line x1="46" y1="56" x2="56" y2="44" stroke="#1f2937" stroke-width="3"/>';
    return '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="66" height="66" fill="#ffffff" stroke="#1f2937" stroke-width="3"/>' +
      '<line x1="12" y1="12" x2="78" y2="78" stroke="#1f2937" stroke-width="2.5"/>' +
      '<line x1="78" y1="12" x2="12" y2="78" stroke="#1f2937" stroke-width="2.5"/>' +
      '<rect x="30" y="30" width="30" height="30" fill="#e5e7eb" stroke="#1f2937" stroke-width="2.5"/>' +
      hatch + '</svg>';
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
            guideText: '👇 先點下面的圓形，再點上面的碎塊！',
            targets: [
              { id: 'P1', label: '', svg: svgCircleCut('cross', true), accept: 'c1' },
              { id: 'P2', label: '', svg: svgCircleCut('z', true), accept: 'c2' },
              { id: 'P3', label: '', svg: svgCircleCut('x', true), accept: 'c3' },
              { id: 'P4', label: '', svg: svgCircleCut('half', true), accept: 'c4' }
            ],
            items: [
              { id: 'c2', label: '', svg: svgCircleCut('z', false) },
              { id: 'c4', label: '', svg: svgCircleCut('half', false) },
              { id: 'c1', label: '', svg: svgCircleCut('cross', false) },
              { id: 'c3', label: '', svg: svgCircleCut('x', false) }
            ]
          },
          {
            id: 'p1-q2', type: 'choice', mark: '✗',
            prompt: '「沒有」哪一個面？打 ✗',
            speakText: '三角柱沒有哪一個形狀的面？請打叉。',
            exampleSvg: svgNoFaceEx(),
            sceneSvg: svgSolid('triPrism'),
            answer: 'sector',
            options: [
              { id: 'sector', svg: svgFlatShape('sector') },
              { id: 'tri', svg: svgFlatShape('tri') },
              { id: 'sq', svg: svgFlatShape('sq') }
            ]
          },
          {
            id: 'p1-q3', type: 'choice', mark: '✗',
            prompt: '「沒有」哪一個面？打 ✗',
            speakText: '長方體沒有哪一個形狀的面？請打叉。',
            exampleSvg: svgNoFaceEx(),
            sceneSvg: svgSolid('cube'),
            answer: 'cir',
            options: [
              { id: 'rect', svg: svgFlatShape('rect') },
              { id: 'cir', svg: svgFlatShape('cir') },
              { id: 'srect', svg: svgFlatShape('srect') }
            ]
          },
          {
            id: 'p1-q4', type: 'choice', mark: '✗',
            prompt: '「沒有」哪一個面？打 ✗',
            speakText: '四角錐沒有哪一個形狀的面？請打叉。',
            exampleSvg: svgNoFaceEx(),
            sceneSvg: svgSolid('pyramid'),
            answer: 'rect',
            options: [
              { id: 'sq', svg: svgFlatShape('sq') },
              { id: 'tri', svg: svgFlatShape('tri') },
              { id: 'rect', svg: svgFlatShape('rect') }
            ]
          },
          {
            id: 'p1-q5', type: 'choice', mark: '✗',
            prompt: '「沒有」哪一個面？打 ✗',
            speakText: '六角柱沒有哪一個形狀的面？請打叉。',
            exampleSvg: svgNoFaceEx(),
            sceneSvg: svgSolid('hexPrism'),
            answer: 'cir',
            options: [
              { id: 'cir', svg: svgFlatShape('cir') },
              { id: 'hex', svg: svgFlatShape('hex') },
              { id: 'rect', svg: svgFlatShape('rect') }
            ]
          },
          {
            id: 'p1-q6', type: 'choice', mark: '✗',
            prompt: '「沒有」哪一個面？打 ✗',
            speakText: '圓柱沒有哪一個形狀的面？請打叉。',
            exampleSvg: svgNoFaceEx(),
            sceneSvg: svgSolid('cylinder'),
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
            prompt: '🔍 找出唯一不同的 1 隻雞！',
            speakText: '這五隻雞裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o5',
            options: [
              { id: 'o1', svg: svgOddChicken(false) },
              { id: 'o2', svg: svgOddChicken(false) },
              { id: 'o3', svg: svgOddChicken(false) },
              { id: 'o4', svg: svgOddChicken(false) },
              { id: 'o5', svg: svgOddChicken(true) }
            ]
          },
          {
            id: 'p2-q2', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻烏龜！',
            speakText: '這五隻烏龜裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o3',
            options: [
              { id: 'o1', svg: svgOddTurtle(false) },
              { id: 'o2', svg: svgOddTurtle(false) },
              { id: 'o3', svg: svgOddTurtle(true) },
              { id: 'o4', svg: svgOddTurtle(false) },
              { id: 'o5', svg: svgOddTurtle(false) }
            ]
          },
          {
            id: 'p2-q3', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻蜜蜂！',
            speakText: '這五隻蜜蜂裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o3',
            options: [
              { id: 'o1', svg: svgOddBee(false) },
              { id: 'o2', svg: svgOddBee(false) },
              { id: 'o3', svg: svgOddBee(true) },
              { id: 'o4', svg: svgOddBee(false) },
              { id: 'o5', svg: svgOddBee(false) }
            ]
          },
          {
            id: 'p2-q4', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻螃蟹！',
            speakText: '這五隻螃蟹裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o4',
            options: [
              { id: 'o1', svg: svgOddCrab(false) },
              { id: 'o2', svg: svgOddCrab(false) },
              { id: 'o3', svg: svgOddCrab(false) },
              { id: 'o4', svg: svgOddCrab(true) },
              { id: 'o5', svg: svgOddCrab(false) }
            ]
          },
          {
            id: 'p2-q5', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 隻狐狸！',
            speakText: '這五隻狐狸裡面，有一隻跟別人不一樣，請點出來。',
            answer: 'o3',
            options: [
              { id: 'o1', svg: svgOddFox(false) },
              { id: 'o2', svg: svgOddFox(false) },
              { id: 'o3', svg: svgOddFox(true) },
              { id: 'o4', svg: svgOddFox(false) },
              { id: 'o5', svg: svgOddFox(false) }
            ]
          },
          {
            id: 'p2-q6', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！',
            speakText: '看中間的小短線，找出不一樣的圖形。',
            answer: 'o4',
            options: [
              { id: 'o1', svg: svgGeoFourCir(false) },
              { id: 'o2', svg: svgGeoFourCir(false) },
              { id: 'o3', svg: svgGeoFourCir(false) },
              { id: 'o4', svg: svgGeoFourCir(true) }
            ]
          },
          {
            id: 'p2-q7', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！',
            speakText: '看小黑點的位置，找出不一樣的圖形。',
            answer: 'o3',
            options: [
              { id: 'o1', svg: svgGeoSlantGrid(false) },
              { id: 'o2', svg: svgGeoSlantGrid(false) },
              { id: 'o3', svg: svgGeoSlantGrid(true) },
              { id: 'o4', svg: svgGeoSlantGrid(false) }
            ]
          },
          {
            id: 'p2-q8', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！',
            speakText: '看圓圈裡的小黑點，找出不一樣的圖形。',
            answer: 'o4',
            options: [
              { id: 'o1', svg: svgGeoHourglass(false) },
              { id: 'o2', svg: svgGeoHourglass(false) },
              { id: 'o3', svg: svgGeoHourglass(false) },
              { id: 'o4', svg: svgGeoHourglass(true) }
            ]
          },
          {
            id: 'p2-q9', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！',
            speakText: '看斜線上的小叉線數量，找出不一樣的圖形。',
            answer: 'o2',
            options: [
              { id: 'o1', svg: svgGeoZigzag(false) },
              { id: 'o2', svg: svgGeoZigzag(true) },
              { id: 'o3', svg: svgGeoZigzag(false) },
              { id: 'o4', svg: svgGeoZigzag(false) }
            ]
          },
          {
            id: 'p2-q10', type: 'choice', mark: '✓',
            prompt: '🔍 找出唯一不同的 1 個圖形！',
            speakText: '看中間正方形裡的斜線方向，找出不一樣的圖形。',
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
