(function () {
  'use strict';

  var units = [];

  window.MPM = window.MPM || {};
  window.MPM.units = units;
  window.MPM.registerUnit = function (unit) {
    if (!unit || !unit.id) return;
    var existingIndex = -1;
    for (var i = 0; i < units.length; i++) {
      if (units[i].id === unit.id) {
        existingIndex = i;
        break;
      }
    }
    if (existingIndex >= 0) {
      units[existingIndex] = unit;
    } else {
      units.push(unit);
    }
  };

  // 只增不減：每天追加新單元時，請在陣列尾端新增，嚴禁刪除或覆蓋既有項目
  window.MPM_UNIT_REGISTRY = [
    {
      id: 'practice-01',
      category: 'practice',
      file: 'units/practice-01.js'
    },
    {
      id: 'practice-02',
      category: 'practice',
      file: 'units/practice-02.js'
    },
    {
      id: 'practice-03',
      category: 'practice',
      file: 'units/practice-03.js'
    },
    {
      id: 'practice-04',
      category: 'practice',
      file: 'units/practice-04.js'
    },
    {
      id: 'practice-05',
      category: 'practice',
      file: 'units/practice-05.js'
    },
    {
      id: 'practice-06',
      category: 'practice',
      file: 'units/practice-06.js'
    },
    {
      id: 'practice-07',
      category: 'practice',
      file: 'units/practice-07.js'
    },
    {
      id: 'practice-08',
      category: 'practice',
      file: 'units/practice-08.js'
    },
    {
      id: 'practice-09',
      category: 'practice',
      file: 'units/practice-09.js'
    },
    {
      id: 'practice-10',
      category: 'practice',
      file: 'units/practice-10.js'
    },
    {
      id: 'practice-11',
      category: 'practice',
      file: 'units/practice-11.js'
    },
    {
      id: 'practice-12',
      category: 'practice',
      file: 'units/practice-12.js'
    },
    {
      id: 'practice-13',
      category: 'practice',
      file: 'units/practice-13.js'
    }
  ];
})();
