(function () {
  'use strict';

  var KEYS_10 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

  function banner(emoji, text, bg) {
    return '<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="348" height="60" rx="20" fill="' + (bg || '#fff4dd') + '" stroke="#e6d2b0" stroke-width="3"/>' +
      '<text x="180" y="45" text-anchor="middle" font-size="26" font-weight="900" fill="#34291d">' + emoji + '  ' + text + '</text>' +
      '</svg>';
  }

  function chain(nums, blanks, arrow, themeEmoji, label, bg) {
    var items = [];
    for (var i = 0; i < nums.length; i++) {
      var n = nums[i];
      if (blanks.indexOf(n) >= 0) {
        items.push({ blankId: 'b' + i, answer: String(n) });
      } else {
        items.push({ text: String(n), accent: i === 0 });
      }
      if (arrow && i < nums.length - 1) {
        items.push({ arrow: arrow });
      }
    }
    return {
      sceneSvg: banner(themeEmoji, label, bg),
      keypad: KEYS_10,
      items: items
    };
  }

  function makeQ(id, prompt, speakText, cfg) {
    return Object.assign({
      id: id,
      type: 'seq-fill',
      prompt: prompt,
      speakText: speakText
    }, cfg);
  }

  window.MPM.registerUnit({
    id: 'practice-04',
    category: 'practice',
    number: 4,
    title: '數字接龍',
    subtitle: '順數與倒數 1～10',
    iconSvg:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="6" y="6" width="88" height="88" rx="22" fill="#fff4dd"/>' +
        '<rect x="14" y="34" width="24" height="32" rx="7" fill="#ff9f1c" stroke="#3c3228" stroke-width="3"/>' +
        '<rect x="38" y="34" width="24" height="32" rx="7" fill="#ff5c5c" stroke="#3c3228" stroke-width="3"/>' +
        '<rect x="62" y="34" width="24" height="32" rx="7" fill="#2ea44f" stroke="#3c3228" stroke-width="3"/>' +
        '<text x="26" y="57" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">1</text>' +
        '<text x="50" y="57" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">2</text>' +
        '<text x="74" y="57" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">3</text>' +
      '</svg>',
    pages: [
      {
        title: '第 1 頁',
        questions: [
          makeQ('p1-q1', '幫小火車填上數字（往大數）', '幫小火車填上缺少的數字，4、5、接著是誰呢？', chain([4, 5, 6, 7, 8, 9, 10], [6, 8, 9, 10], '→', '🚂', '小火車往大數', '#ffedd5')),
          makeQ('p1-q2', '幫白蘿蔔填上數字（往大數）', '幫白蘿蔔填上缺少的數字，從小到大喔！', chain([2, 3, 4, 5, 6, 7, 8, 9], [2, 4, 5, 6, 7], '→', '🥕', '白蘿蔔往大數', '#ecfdf5')),
          makeQ('p1-q3', '幫衣服填上數字（往小數）', '幫晾衣服填上缺少的數字，7、6、往下數喔！', chain([7, 6, 5, 4, 3, 2, 1], [5, 4, 2, 1], '⇨', '👕', '晾衣服往小數', '#e0f2fe')),
          makeQ('p1-q4', '幫白雲填上數字（往小數）', '幫飛機白雲填上缺少的數字，從 10 往下數！', chain([10, 9, 8, 7, 6, 5, 4, 3], [10, 8, 5, 4, 3], '⇨', '✈️', '飛機白雲往小數', '#e0f2fe')),
          makeQ('p1-q5', '幫毛毛蟲填上數字（往小數）', '幫毛毛蟲填上缺少的數字，8、7、6、往下數！', chain([8, 7, 6, 5, 4, 3, 2, 1], [5, 4, 2], '⇨', '🐛', '毛毛蟲往小數', '#ecfdf5')),
          makeQ('p1-q6', '幫菱形串填上數字（往大數）', '幫菱形串填上缺少的數字，從小到大喔！', chain([3, 4, 5, 6, 7, 8, 9, 10], [3, 7, 9, 10], '→', '🔶', '菱形串往大數', '#fff4dd')),
          makeQ('p1-q7', '方塊接龍（往大數）', '填上方塊裡缺少的數字，2、3、接著是誰呢？', chain([2, 3, 4, 5, 6, 7, 8], [4, 6, 7], '→', '🟧', '方塊往大數', '#ffedd5')),
          makeQ('p1-q8', '方塊接龍（往大數）', '填上方塊裡缺少的數字，從小到大喔！', chain([3, 4, 5, 6, 7, 8, 9, 10], [3, 5, 6, 8, 9, 10], '→', '🟨', '方塊往大數', '#fef9c3')),
          makeQ('p1-q9', '圓圈接龍（往小數）', '填上圓圈裡缺少的數字，8、7、往下數！', chain([8, 7, 6, 5, 4, 3], [6, 5, 3], '⇨', '🔵', '圓圈往小數', '#dbeafe')),
          makeQ('p1-q10', '圓圈接龍（往小數）', '填上圓圈裡缺少的數字，從 9 往下數！', chain([9, 8, 7, 6, 5, 4], [9, 8, 6, 5], '⇨', '🟣', '圓圈往小數', '#f3e8ff'))
        ]
      },
      {
        title: '第 2 頁',
        questions: [
          makeQ('p2-q1', '黑箭頭 ＋1：紅番茄接龍', '紅番茄黑箭頭往大數，請依序填上缺少的數字。', chain([2, 3, 4, 5, 6, 7, 8], [4, 5, 6, 8], '→', '🍅', '黑箭頭 ＋1 往大數', '#fee2e2')),
          makeQ('p2-q2', '白箭頭 －1：小豬撲滿接龍', '小豬撲滿白箭頭往小數，從 10 往下數喔！', chain([10, 9, 8, 7, 6, 5, 4], [9, 7, 6, 5], '⇨', '🐷', '白箭頭 －1 往小數', '#fce7f3')),
          makeQ('p2-q3', '黑箭頭 ＋1：填填看', '黑箭頭往大數，3、接著是誰呢？', chain([3, 4, 5, 6, 7], [4, 6, 7], '→', '⚫', '黑箭頭 ＋1', '#f3f4f6')),
          makeQ('p2-q4', '黑箭頭 ＋1：填填看', '黑箭頭往大數，從 4 數到 10！', chain([4, 5, 6, 7, 8, 9, 10], [4, 6, 7, 9, 10], '→', '⚫', '黑箭頭 ＋1', '#f3f4f6')),
          makeQ('p2-q5', '白箭頭 －1：填填看', '白箭頭往小數，9、8、往下數！', chain([9, 8, 7, 6, 5, 4], [7, 6, 5], '⇨', '⚪', '白箭頭 －1', '#e0f2fe')),
          makeQ('p2-q6', '白箭頭 －1：填填看', '白箭頭往小數，從 7 往下數到 1！', chain([7, 6, 5, 4, 3, 2, 1], [7, 6, 5, 2, 1], '⇨', '⚪', '白箭頭 －1', '#e0f2fe')),
          makeQ('p2-q7', '黑箭頭 ＋1：填填看', '黑箭頭往大數，1、2、接著是誰呢？', chain([1, 2, 3, 4, 5, 6], [3, 4, 6], '→', '⚫', '黑箭頭 ＋1', '#f3f4f6')),
          makeQ('p2-q8', '黑箭頭 ＋1：填填看', '黑箭頭往大數，從 4 數到 9！', chain([4, 5, 6, 7, 8, 9], [4, 7, 8], '→', '⚫', '黑箭頭 ＋1', '#f3f4f6')),
          makeQ('p2-q9', '白箭頭 －1：填填看', '白箭頭往小數，10、9、往下數！', chain([10, 9, 8, 7, 6, 5], [8, 7, 5], '⇨', '⚪', '白箭頭 －1', '#e0f2fe')),
          makeQ('p2-q10', '白箭頭 －1：填填看', '白箭頭往小數，從 8 往下數到 3！', chain([8, 7, 6, 5, 4, 3], [8, 6, 5], '⇨', '⚪', '白箭頭 －1', '#e0f2fe'))
        ]
      }
    ]
  });
})();
