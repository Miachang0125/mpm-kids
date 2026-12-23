(function () {
  'use strict';

  function miniDot(size, edges, bg, border, color) {
    if (window.MPMWidgets && window.MPMWidgets.buildDotGridSvg) {
      return window.MPMWidgets.buildDotGridSvg(size, edges, {
        viewSize: 96,
        pad: size === 4 ? 14 : size === 3 ? 18 : 26,
        bg: bg || '#fffdf7',
        border: border || '#94a3b8',
        lineColor: color || '#1e293b',
        strokeWidth: 4.5,
        dotR: 3.6
      });
    }
    return '';
  }

  function exCopy(size, edges, bg, border, color) {
    return '<div class="day10-ex-strip">' +
      '<div style="width:68px;">' + miniDot(size, edges, bg, border, color) + '</div>' +
      '<span class="day10-ex-arrow">→</span>' +
      '<div style="width:68px;">' + miniDot(size, edges, '#eefcf2', '#2ea44f', '#1f9d4c') + '</div>' +
      '</div>';
  }

  function exCombine(size, e1, e2, ans, color1, color2) {
    return '<div class="day10-ex-strip">' +
      '<div style="width:62px;">' + miniDot(size, e1, '#fffdf7', '#94a3b8', color1 || '#2563eb') + '</div>' +
      '<span class="day10-ex-arrow">+</span>' +
      '<div style="width:62px;">' + miniDot(size, e2, '#fffdf7', '#94a3b8', color2 || '#9333ea') + '</div>' +
      '<span class="day10-ex-arrow">=</span>' +
      '<div style="width:62px;">' + miniDot(size, ans, '#eefcf2', '#2ea44f', '#1f9d4c') + '</div>' +
      '</div>';
  }

  window.MPM.registerUnit({
    id: 'practice-13',
    category: 'practice',
    number: 13,
    title: '點陣連線與圖形合成',
    subtitle: '第 1 頁：3×3 照著連｜第 2 頁：兩圖疊起來',
    iconSvg: '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="8" width="64" height="64" rx="14" fill="#eef6ff" stroke="#3b82f6" stroke-width="4"/>' +
      '<line x1="22" y1="22" x2="58" y2="22" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="58" y1="22" x2="22" y2="58" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="22" y1="58" x2="58" y2="58" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="22" cy="22" r="4.5" fill="#1e293b"/><circle cx="40" cy="22" r="4.5" fill="#1e293b"/><circle cx="58" cy="22" r="4.5" fill="#1e293b"/>' +
      '<circle cx="22" cy="40" r="4.5" fill="#1e293b"/><circle cx="40" cy="40" r="4.5" fill="#1e293b"/><circle cx="58" cy="40" r="4.5" fill="#1e293b"/>' +
      '<circle cx="22" cy="58" r="4.5" fill="#1e293b"/><circle cx="40" cy="58" r="4.5" fill="#1e293b"/><circle cx="58" cy="58" r="4.5" fill="#1e293b"/>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁：3×3 點陣照畫',
        questions: [
          {
            id: 'p1-q1',
            type: 'dot-grid',
            size: 3,
            prompt: '點黑點連起來，照著左邊藍框畫',
            speakText: '點一個黑點，再點另一個黑點就能畫線，照著左邊畫完按好',
            exampleSvg: exCopy(3, ['0-1', '0-3', '3-4', '4-7', '7-8'], '#f5f0ff', '#a78bfa', '#6d28d9'),
            canvasBg: '#eff6ff',
            canvasBorder: '#3b82f6',
            lineColor: '#1d4ed8',
            referenceGrids: [
              { edges: ['0-1', '0-3', '1-4', '3-4', '4-8', '5-8', '7-8'], bg: '#eff6ff', border: '#3b82f6', color: '#1d4ed8' }
            ],
            answerEdges: ['0-1', '0-3', '1-4', '3-4', '4-8', '5-8', '7-8'],
            wrongHint: '左上一個小方格，再往右下畫箭頭喔！'
          },
          {
            id: 'p1-q2',
            type: 'dot-grid',
            size: 3,
            prompt: '點黑點連起來，照著左邊綠框畫',
            speakText: '照著左邊綠色圖案把黑點連起來',
            canvasBg: '#f0fdf4',
            canvasBorder: '#22c55e',
            lineColor: '#15803d',
            referenceGrids: [
              { edges: ['1-3', '1-4', '2-4', '3-7', '4-5', '4-7', '4-8'], bg: '#f0fdf4', border: '#22c55e', color: '#15803d' }
            ],
            answerEdges: ['1-3', '1-4', '2-4', '3-7', '4-5', '4-7', '4-8'],
            wrongHint: '左邊三角形，中間黑點往右上、右、右下連 3 條線'
          },
          {
            id: 'p1-q3',
            type: 'dot-grid',
            size: 3,
            prompt: '點黑點連起來，照著左邊紫框畫',
            speakText: '照著左邊紫色圖案把黑點連起來',
            exampleSvg: exCopy(3, ['0-4', '1-4', '2-4', '4-7'], '#fff7ed', '#fb923c', '#c2410c'),
            canvasBg: '#faf5ff',
            canvasBorder: '#a855f7',
            lineColor: '#7e22ce',
            referenceGrids: [
              { edges: ['0-1', '1-3', '3-7', '4-5', '5-7'], bg: '#faf5ff', border: '#a855f7', color: '#7e22ce' }
            ],
            answerEdges: ['0-1', '1-3', '3-7', '4-5', '5-7'],
            wrongHint: '從左上往右到中上，繞左中、下中、右中到正中央喔'
          },
          {
            id: 'p1-q4',
            type: 'dot-grid',
            size: 3,
            prompt: '點黑點連起來，照著左邊橘框畫',
            speakText: '照著左邊橘色圖案把黑點連起來',
            canvasBg: '#fff7ed',
            canvasBorder: '#f97316',
            lineColor: '#c2410c',
            referenceGrids: [
              { edges: ['1-2', '2-3', '3-7', '5-6', '5-8', '6-7'], bg: '#fff7ed', border: '#f97316', color: '#c2410c' }
            ],
            answerEdges: ['1-2', '2-3', '3-7', '5-6', '5-8', '6-7'],
            wrongHint: '上面一條、斜到左中、斜到下中、底邊左中，再斜到右中向下喔'
          },
          {
            id: 'p1-q5',
            type: 'dot-grid',
            size: 3,
            prompt: '點黑點連起來，照著左邊藍框畫',
            speakText: '照著左邊藍色圖案畫出 E 字形',
            exampleSvg: exCopy(3, ['1-6', '1-8', '6-7', '7-8'], '#f1f5f9', '#64748b', '#334155'),
            canvasBg: '#eff6ff',
            canvasBorder: '#3b82f6',
            lineColor: '#1d4ed8',
            referenceGrids: [
              { edges: ['0-1', '0-3', '1-2', '3-4', '3-6', '6-7', '7-8'], bg: '#eff6ff', border: '#3b82f6', color: '#1d4ed8' }
            ],
            answerEdges: ['0-1', '0-3', '1-2', '3-4', '3-6', '6-7', '7-8'],
            wrongHint: '左邊一條直的，上與下兩格連到底，中間只連到正中央黑點'
          },
          {
            id: 'p1-q6',
            type: 'dot-grid',
            size: 3,
            prompt: '點黑點連起來，照著左邊粉框畫',
            speakText: '照著左邊粉橘色圖案連出兩個交叉喔',
            canvasBg: '#fff1f2',
            canvasBorder: '#fb7185',
            lineColor: '#be123c',
            referenceGrids: [
              { edges: ['0-3', '0-7', '1-4', '1-6', '1-8', '2-5', '2-7', '3-6', '4-7', '5-8'], bg: '#fff1f2', border: '#fb7185', color: '#be123c' }
            ],
            answerEdges: ['0-3', '0-7', '1-4', '1-6', '1-8', '2-5', '2-7', '3-6', '4-7', '5-8'],
            wrongHint: '三條直線連起來，再補左邊大 X 和右邊大 X'
          }
        ]
      },
      {
        title: '第 2 頁：照著畫＋兩張疊起來',
        questions: [
          {
            id: 'p2-q1',
            type: 'dot-grid',
            size: 2,
            prompt: '點黑點連起來，照著左邊 2×2 畫',
            speakText: '照著左邊四個黑點的圖案連起來',
            exampleSvg: exCopy(2, ['0-2', '0-3', '1-3'], '#fffdf7', '#64748b', '#334155'),
            canvasBg: '#eff6ff',
            canvasBorder: '#3b82f6',
            lineColor: '#1d4ed8',
            referenceGrids: [
              { edges: ['0-1', '0-2', '1-2', '2-3'], bg: '#eff6ff', border: '#3b82f6', color: '#1d4ed8' }
            ],
            answerEdges: ['0-1', '0-2', '1-2', '2-3'],
            wrongHint: '左直、上橫、下橫，再連右上到左下的斜線'
          },
          {
            id: 'p2-q2',
            type: 'dot-grid',
            size: 3,
            prompt: '點黑點連起來，照著左邊 3×3 畫',
            speakText: '照著左邊圖案把黑點連起來',
            canvasBg: '#f0fdf4',
            canvasBorder: '#22c55e',
            lineColor: '#15803d',
            referenceGrids: [
              { edges: ['0-4', '3-6', '3-7', '4-5', '5-7'], bg: '#f0fdf4', border: '#22c55e', color: '#15803d' }
            ],
            answerEdges: ['0-4', '3-6', '3-7', '4-5', '5-7'],
            wrongHint: '左上連中間、中間連右中；下面連出三角形與左邊小直線'
          },
          {
            id: 'p2-q3',
            type: 'dot-grid',
            size: 3,
            prompt: '把兩張圖「疊在一起」畫出來！',
            speakText: '把上面和下面的線全部疊在同一張格子裡',
            exampleSvg: exCombine(2, ['0-1', '1-2', '2-3'], ['0-2', '0-3', '1-3'], ['0-1', '0-2', '0-3', '1-2', '1-3', '2-3'], '#2563eb', '#9333ea'),
            canvasBg: '#fffdf7',
            canvasBorder: '#0ea5e9',
            lineColor: '#0f766e',
            referenceGrids: [
              { edges: ['0-1', '1-3', '3-7', '5-7'], bg: '#eff6ff', border: '#60a5fa', color: '#2563eb' },
              { edges: ['2-4', '4-7', '6-7'], bg: '#faf5ff', border: '#c084fc', color: '#9333ea' }
            ],
            answerEdges: ['0-1', '1-3', '2-4', '3-7', '4-7', '5-7', '6-7'],
            wrongHint: '先畫藍色那 4 條，再加上紫色那 3 條喔！'
          },
          {
            id: 'p2-q4',
            type: 'dot-grid',
            size: 4,
            prompt: '大挑戰！把兩張 4×4 圖「疊在一起」畫出來！',
            speakText: '把兩張圖的所有線都疊進右邊的大點點格子裡',
            exampleSvg: exCombine(2, ['0-3', '1-2'], ['0-1', '0-2', '1-3'], ['0-1', '0-2', '0-3', '1-2', '1-3'], '#2563eb', '#9333ea'),
            canvasBg: '#fffdf7',
            canvasBorder: '#6366f1',
            lineColor: '#4338ca',
            referenceGrids: [
              { edges: ['0-1', '1-2', '2-3', '0-5', '5-10', '10-15', '3-6', '6-9', '9-12'], bg: '#eff6ff', border: '#60a5fa', color: '#2563eb' },
              { edges: ['4-8', '8-12', '4-9', '9-14', '7-10', '10-13', '12-13', '14-15'], bg: '#faf5ff', border: '#c084fc', color: '#9333ea' }
            ],
            answerEdges: ['0-1', '0-5', '1-2', '2-3', '3-6', '4-8', '4-9', '5-10', '6-9', '7-10', '8-12', '9-12', '9-14', '10-13', '10-15', '12-13', '14-15'],
            wrongHint: '小技巧：先畫藍色的上邊與大 X，再加紫色左邊、底邊兩小段和兩條斜線！'
          }
        ]
      }
    ]
  });
})();
