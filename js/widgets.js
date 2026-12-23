(function () {
  'use strict';

  function renderChoice(container, q, callbacks) {
    var mark = q.mark === '✗' ? '✗' : '✓';
    var isCross = mark === '✗';
    var isMulti = Array.isArray(q.answers) && q.answers.length > 0;
    var requiredIds = isMulti ? q.answers.slice() : [q.answer];
    var foundIds = {};
    var solved = false;

    if (q.sceneSvg) {
      var scene = document.createElement('div');
      scene.className = 'scene-svg-box';
      scene.innerHTML = q.sceneSvg;
      container.appendChild(scene);
    }

    var grid = document.createElement('div');
    var countClass = q.options.length === 5 ? ' cols-5' : q.options.length === 4 ? ' cols-4' : q.options.length === 3 ? ' cols-3' : '';
    grid.className = 'options-grid' + countClass;

    q.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';
      btn.setAttribute('data-option-id', opt.id);
      btn.setAttribute('aria-label', opt.label || opt.text || opt.id);

      if (opt.svg) {
        var svgBox = document.createElement('div');
        svgBox.className = 'option-svg-box' + (q.sceneSvg ? ' compact' : '');
        svgBox.innerHTML = opt.svg;
        btn.appendChild(svgBox);
      } else if (opt.text) {
        var txtBadge = document.createElement('div');
        txtBadge.className = 'option-text-badge';
        txtBadge.textContent = opt.text;
        btn.appendChild(txtBadge);
      }

      if (opt.label) {
        var lbl = document.createElement('div');
        lbl.className = 'option-label';
        lbl.textContent = opt.label;
        btn.appendChild(lbl);
      }

      var box = document.createElement('div');
      box.className = 'worksheet-box';
      btn.appendChild(box);

      btn.addEventListener('click', function () {
        if (solved || foundIds[opt.id]) return;
        window.MPMAudio.playTap();
        if (requiredIds.indexOf(opt.id) >= 0) {
          foundIds[opt.id] = true;
          btn.classList.add(isCross ? 'is-correct-cross' : 'is-correct');
          box.textContent = mark;
          box.classList.add(isCross ? 'stamped-cross' : 'stamped-check');
          var doneCount = Object.keys(foundIds).length;
          if (doneCount >= requiredIds.length) {
            solved = true;
            callbacks.onCorrect();
          } else {
            callbacks.onInfo('答對 ' + doneCount + ' 個！再找另一個一樣的喔！');
          }
        } else {
          btn.classList.remove('is-wrong');
          void btn.offsetWidth;
          btn.classList.add('is-wrong');
          callbacks.onWrong(isMulti ? '再仔細看看哪兩個一樣喔！' : '再試試看喔！');
        }
      });

      grid.appendChild(btn);
    });

    container.appendChild(grid);
  }

  function renderDualMark(container, q, callbacks) {
    var solved = false;
    var evaluating = false;
    var selections = {};
    var cards = {};
    var boxes = {};
    var markButtons = {};

    var grid = document.createElement('div');
    grid.className = 'options-grid';

    function updateVisual(optId) {
      var sel = selections[optId] || null;
      var box = boxes[optId];
      box.className = 'worksheet-box';
      if (sel === '✓') {
        box.textContent = '✓';
        box.classList.add('stamped-check');
      } else if (sel === '✗') {
        box.textContent = '✗';
        box.classList.add('stamped-cross');
      } else {
        box.textContent = '';
      }
      var pair = markButtons[optId];
      pair.check.classList.toggle('selected', sel === '✓');
      pair.cross.classList.toggle('selected', sel === '✗');
    }

    function maybeEvaluate() {
      var ids = q.options.map(function (o) { return o.id; });
      var allPicked = ids.every(function (id) { return Boolean(selections[id]); });
      if (!allPicked) return;

      var allCorrect = ids.every(function (id) {
        return selections[id] === q.answers[id];
      });

      if (allCorrect) {
        solved = true;
        ids.forEach(function (id) {
          cards[id].classList.add('is-correct');
        });
        callbacks.onCorrect();
        return;
      }

      evaluating = true;
      ids.forEach(function (id) {
        if (selections[id] !== q.answers[id]) {
          cards[id].classList.remove('is-wrong');
          void cards[id].offsetWidth;
          cards[id].classList.add('is-wrong');
        }
      });

      var sameValues = ids.length === 2 && selections[ids[0]] === selections[ids[1]];
      callbacks.onWrong(sameValues ? '一個打 ✓，一個打 ✗ 喔！' : '再想一下哪個大、哪個小喔！');

      setTimeout(function () {
        if (solved) return;
        ids.forEach(function (id) {
          cards[id].classList.remove('is-wrong');
          selections[id] = null;
          updateVisual(id);
        });
        evaluating = false;
      }, 720);
    }

    q.options.forEach(function (opt) {
      var card = document.createElement('div');
      card.className = 'dual-card';
      card.setAttribute('data-option-id', opt.id);
      cards[opt.id] = card;

      var svgBox = document.createElement('div');
      svgBox.className = 'option-svg-box';
      svgBox.innerHTML = opt.svg || '';
      card.appendChild(svgBox);

      var box = document.createElement('div');
      box.className = 'worksheet-box';
      boxes[opt.id] = box;
      card.appendChild(box);

      var row = document.createElement('div');
      row.className = 'dual-btn-row';

      var checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'mark-btn check-btn';
      checkBtn.setAttribute('aria-label', (opt.label || opt.id) + ' 打勾');
      checkBtn.textContent = '✓ 大';

      var crossBtn = document.createElement('button');
      crossBtn.type = 'button';
      crossBtn.className = 'mark-btn cross-btn';
      crossBtn.setAttribute('aria-label', (opt.label || opt.id) + ' 打叉');
      crossBtn.textContent = '✗ 小';

      markButtons[opt.id] = { check: checkBtn, cross: crossBtn };

      checkBtn.addEventListener('click', function () {
        if (solved || evaluating) return;
        window.MPMAudio.playTap();
        selections[opt.id] = '✓';
        updateVisual(opt.id);
        maybeEvaluate();
      });

      crossBtn.addEventListener('click', function () {
        if (solved || evaluating) return;
        window.MPMAudio.playTap();
        selections[opt.id] = '✗';
        updateVisual(opt.id);
        maybeEvaluate();
      });

      row.appendChild(checkBtn);
      row.appendChild(crossBtn);
      card.appendChild(row);
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  function renderNumpad(container, q, callbacks) {
    var value = '';
    var solved = false;
    var maxLen = q.maxDigits || 2;

    var wrap = document.createElement('div');
    wrap.className = 'numpad-layout';

    if (q.svg) {
      var fig = document.createElement('div');
      fig.className = 'numpad-figure';
      fig.innerHTML = q.svg;
      wrap.appendChild(fig);
    }

    var display = document.createElement('div');
    display.className = 'numpad-display';
    display.textContent = '?';
    wrap.appendChild(display);

    var grid = document.createElement('div');
    grid.className = 'numpad-grid';

    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '好！'];
    keys.forEach(function (label) {
      var key = document.createElement('button');
      key.type = 'button';
      key.className = 'numpad-key';
      if (label === '⌫') key.classList.add('key-back');
      if (label === '好！') key.classList.add('key-ok');
      key.textContent = label;

      key.addEventListener('click', function () {
        if (solved) return;
        window.MPMAudio.playTap();
        if (label === '⌫') {
          value = value.slice(0, -1);
          display.textContent = value || '?';
          display.classList.remove('is-wrong');
          return;
        }
        if (label === '好！') {
          if (!value) {
            callbacks.onInfo('先按數字喔！');
            return;
          }
          if (String(value) === String(q.answer)) {
            solved = true;
            display.classList.remove('is-wrong');
            display.classList.add('is-correct');
            callbacks.onCorrect();
          } else {
            display.classList.remove('is-wrong');
            void display.offsetWidth;
            display.classList.add('is-wrong');
            callbacks.onWrong('再數一次喔！');
            value = '';
            setTimeout(function () {
              if (!solved) display.textContent = '?';
            }, 500);
          }
          return;
        }
        if (value.length < maxLen) {
          value += label;
          display.textContent = value;
          display.classList.remove('is-wrong');
        }
      });

      grid.appendChild(key);
    });

    wrap.appendChild(grid);
    container.appendChild(wrap);
  }

  function renderDragMatch(container, q, callbacks) {
    var selectedChipId = null;
    var placements = {};
    var solved = false;
    var chipEls = {};
    var slotEls = {};

    var wrap = document.createElement('div');
    wrap.className = 'drag-layout';

    if (q.sceneSvg) {
      var scene = document.createElement('div');
      scene.className = 'scene-svg-box';
      scene.innerHTML = q.sceneSvg;
      wrap.appendChild(scene);
    }

    var guide = document.createElement('div');
    guide.className = 'rank-guide-pill';
    guide.textContent = q.guideText || '👇 先點下面的圖，再點上面格子配對！';
    wrap.appendChild(guide);

    var slotRow = document.createElement('div');
    slotRow.className = 'drag-row';

    var chipRow = document.createElement('div');
    chipRow.className = 'drag-row';

    function checkDone() {
      var allFilled = q.targets.every(function (t) { return Boolean(placements[t.id]); });
      if (!allFilled) return;
      var allRight = q.targets.every(function (t) { return placements[t.id] === t.accept; });
      if (allRight) {
        solved = true;
        guide.textContent = '🎉 全部配對成功！';
        guide.classList.add('done');
        q.targets.forEach(function (t) {
          slotEls[t.id].classList.add('is-correct');
        });
        callbacks.onCorrect();
      } else {
        callbacks.onWrong('再配配看喔！');
        q.targets.forEach(function (t) {
          if (placements[t.id] !== t.accept) {
            slotEls[t.id].classList.add('is-wrong');
          }
        });
        setTimeout(function () {
          if (solved) return;
          placements = {};
          q.targets.forEach(function (t) {
            slotEls[t.id].classList.remove('filled', 'is-wrong');
            var badge = slotEls[t.id].querySelector('.slot-val');
            if (badge) badge.innerHTML = '?';
          });
          q.items.forEach(function (item) {
            chipEls[item.id].style.opacity = '1';
          });
        }, 680);
      }
    }

    function place(chipId, targetId) {
      if (solved || !chipId || !targetId) return;
      var item = q.items.find(function (i) { return i.id === chipId; });
      if (!item) return;
      placements[targetId] = chipId;
      var slot = slotEls[targetId];
      slot.classList.add('filled');
      var val = slot.querySelector('.slot-val');
      if (val) {
        if (item.svg) {
          val.innerHTML = item.svg + (item.label ? '<span>' + item.label + '</span>' : '');
        } else {
          val.textContent = item.label || item.id;
        }
      }
      selectedChipId = null;
      Object.keys(chipEls).forEach(function (id) {
        chipEls[id].classList.remove('selected');
        var isUsed = Object.keys(placements).some(function (tid) { return placements[tid] === id; });
        chipEls[id].style.opacity = isUsed ? '0.45' : '1';
      });
      Object.keys(slotEls).forEach(function (id) {
        slotEls[id].classList.remove('ready');
      });
      checkDone();
    }

    (q.targets || []).forEach(function (t) {
      var slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'drag-slot';
      slot.setAttribute('data-target-id', t.id);
      slot.innerHTML = (t.svg || '') + (t.label ? '<div class="slot-label">' + t.label + '</div>' : '') + '<div class="slot-val">?</div>';
      slot.addEventListener('click', function () {
        if (selectedChipId) {
          window.MPMAudio.playTap();
          place(selectedChipId, t.id);
        }
      });
      slotEls[t.id] = slot;
      slotRow.appendChild(slot);
    });

    (q.items || []).forEach(function (item) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'drag-chip' + (item.svg ? ' has-svg' : '');
      if (item.svg) {
        chip.innerHTML = item.svg + (item.label ? '<span>' + item.label + '</span>' : '');
      } else {
        chip.textContent = item.label || item.id;
      }

      chip.addEventListener('click', function () {
        if (solved) return;
        window.MPMAudio.playTap();
        selectedChipId = item.id;
        Object.keys(chipEls).forEach(function (id) {
          chipEls[id].classList.toggle('selected', id === item.id);
        });
        Object.keys(slotEls).forEach(function (id) {
          slotEls[id].classList.add('ready');
        });
      });

      chip.addEventListener('pointerup', function (ev) {
        if (solved) return;
        var el = document.elementFromPoint(ev.clientX, ev.clientY);
        var slotEl = el && el.closest ? el.closest('.drag-slot') : null;
        if (slotEl) {
          place(item.id, slotEl.getAttribute('data-target-id'));
        }
      });

      chipEls[item.id] = chip;
      chipRow.appendChild(chip);
    });

    wrap.appendChild(slotRow);
    wrap.appendChild(chipRow);
    container.appendChild(wrap);
  }

  function renderDpad(container, q, callbacks) {
    var pos = { x: q.start.x, y: q.start.y };
    var solved = false;
    var wrap = document.createElement('div');
    wrap.className = 'dpad-layout';

    var grid = document.createElement('div');
    grid.className = 'dpad-grid';

    var status = document.createElement('div');
    status.className = 'feedback-pill info';
    status.textContent = '位置：(' + pos.x + ', ' + pos.y + ')';

    function move(dx, dy) {
      if (solved) return;
      window.MPMAudio.playTap();
      pos.x = Math.max(0, Math.min((q.cols || 4) - 1, pos.x + dx));
      pos.y = Math.max(0, Math.min((q.rows || 4) - 1, pos.y + dy));
      status.textContent = '位置：(' + pos.x + ', ' + pos.y + ')';
    }

    function submit() {
      if (solved) return;
      window.MPMAudio.playTap();
      if (pos.x === q.goal.x && pos.y === q.goal.y) {
        solved = true;
        callbacks.onCorrect();
      } else {
        callbacks.onWrong('再走走看喔！');
      }
    }

    var layout = [
      null, { label: '↑', fn: function () { move(0, -1); } }, null,
      { label: '←', fn: function () { move(-1, 0); } }, { label: '好！', ok: true, fn: submit }, { label: '→', fn: function () { move(1, 0); } },
      null, { label: '↓', fn: function () { move(0, 1); } }, null
    ];

    layout.forEach(function (cell) {
      if (!cell) {
        grid.appendChild(document.createElement('div'));
        return;
      }
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dpad-btn' + (cell.ok ? ' ok' : '');
      btn.textContent = cell.label;
      btn.addEventListener('click', cell.fn);
      grid.appendChild(btn);
    });

    wrap.appendChild(status);
    wrap.appendChild(grid);
    container.appendChild(wrap);
  }

  function renderRankOrder(container, q, callbacks) {
    var options = q.options || [];
    var total = options.length;
    var assigned = {}; // optId -> rank (1..total)
    var cards = {};
    var boxes = {};
    var solved = false;
    var evaluating = false;
    var isRows = q.layout === 'rows';
    var firstHint = q.firstHint || '最長／最高';

    var wrap = document.createElement('div');
    wrap.className = 'rank-layout';

    var toolbar = document.createElement('div');
    toolbar.className = 'rank-toolbar';

    var guide = document.createElement('div');
    guide.className = 'rank-guide-pill';

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn rank-reset-btn';
    resetBtn.textContent = '↩ 重排';

    toolbar.appendChild(guide);
    toolbar.appendChild(resetBtn);
    wrap.appendChild(toolbar);

    function nextAvailableRank() {
      var used = {};
      Object.keys(assigned).forEach(function (id) {
        if (assigned[id]) used[assigned[id]] = true;
      });
      for (var r = 1; r <= total; r++) {
        if (!used[r]) return r;
      }
      return null;
    }

    function updateGuide() {
      var next = nextAvailableRank();
      if (solved) {
        guide.textContent = '🎉 排對囉！';
        guide.classList.add('done');
      } else if (next === null) {
        guide.textContent = '✨ 檢查中⋯';
        guide.classList.remove('done');
      } else if (next === 1) {
        guide.textContent = '👉 請點第 1 個（' + firstHint + '）';
        guide.classList.remove('done');
      } else {
        guide.textContent = '👉 請點第 ' + next + ' 個';
        guide.classList.remove('done');
      }
    }

    function updateCardVisual(optId) {
      var rank = assigned[optId] || null;
      var box = boxes[optId];
      var card = cards[optId];
      box.className = 'worksheet-box';
      card.classList.remove('is-ranked');
      if (rank) {
        box.textContent = String(rank);
        box.classList.add('stamped-rank', 'rank-' + Math.min(rank, 5));
        card.classList.add('is-ranked');
      } else {
        box.textContent = '';
      }
    }

    function clearAll() {
      assigned = {};
      options.forEach(function (opt) {
        cards[opt.id].classList.remove('is-wrong');
        updateCardVisual(opt.id);
      });
      updateGuide();
    }

    resetBtn.addEventListener('click', function () {
      if (solved || evaluating) return;
      window.MPMAudio.playTap();
      clearAll();
    });

    function evaluate() {
      var allMatch = options.every(function (opt) {
        return Number(assigned[opt.id]) === Number(q.answers[opt.id]);
      });

      if (allMatch) {
        solved = true;
        resetBtn.disabled = true;
        options.forEach(function (opt) {
          cards[opt.id].classList.add('is-correct');
        });
        updateGuide();
        callbacks.onCorrect();
        return;
      }

      options.forEach(function (opt) {
        if (Number(assigned[opt.id]) !== Number(q.answers[opt.id])) {
          cards[opt.id].classList.remove('is-wrong');
          void cards[opt.id].offsetWidth;
          cards[opt.id].classList.add('is-wrong');
        }
      });
      callbacks.onWrong(q.wrongHint || '再比比看順序喔！');

      setTimeout(function () {
        if (solved) return;
        clearAll();
        evaluating = false;
      }, 750);
    }

    var board = document.createElement('div');
    if (isRows) {
      board.className = 'rank-rows';
    } else {
      board.className = 'rank-grid cols-' + total + (q.seamless ? ' seamless' : '');
    }

    options.forEach(function (opt) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = isRows ? 'rank-row-card' : 'rank-card';
      card.setAttribute('data-option-id', opt.id);
      card.setAttribute('aria-label', opt.label || opt.id);
      cards[opt.id] = card;

      var box = document.createElement('div');
      box.className = 'worksheet-box';
      boxes[opt.id] = box;

      var svgBox = document.createElement('div');
      svgBox.className = isRows ? 'rank-row-svg' : 'option-svg-box';
      svgBox.innerHTML = opt.svg || '';

      if (isRows) {
        card.appendChild(box);
        card.appendChild(svgBox);
      } else {
        card.appendChild(svgBox);
        if (opt.label) {
          var lbl = document.createElement('div');
          lbl.className = 'rank-label';
          lbl.textContent = opt.label;
          card.appendChild(lbl);
        }
        card.appendChild(box);
      }

      card.addEventListener('click', function () {
        if (solved || evaluating) return;
        window.MPMAudio.playTap();
        if (assigned[opt.id]) {
          delete assigned[opt.id];
          updateCardVisual(opt.id);
          updateGuide();
          return;
        }
        var next = nextAvailableRank();
        if (next === null) return;
        assigned[opt.id] = next;
        updateCardVisual(opt.id);
        if (nextAvailableRank() === null) {
          evaluating = true;
          updateGuide();
          setTimeout(evaluate, 280);
        } else {
          updateGuide();
        }
      });

      board.appendChild(card);
    });

    wrap.appendChild(board);
    updateGuide();
    container.appendChild(wrap);
  }

  function renderSeqFill(container, q, callbacks) {
    var items = q.items || [];
    var blanks = [];
    var blankEls = {};
    var filled = {};
    var activeBlankId = null;
    var solved = false;

    var wrap = document.createElement('div');
    wrap.className = 'seq-layout';

    if (q.sceneSvg || q.svg) {
      var scene = document.createElement('div');
      scene.className = 'scene-svg-box';
      scene.innerHTML = q.sceneSvg || q.svg;
      wrap.appendChild(scene);
    }

    var strip = document.createElement('div');
    strip.className = 'seq-strip';

    function updateActiveVisual() {
      blanks.forEach(function (b) {
        var el = blankEls[b.blankId];
        if (!el) return;
        el.classList.toggle('is-active', !solved && b.blankId === activeBlankId && !filled[b.blankId]);
        el.classList.toggle('is-filled', Boolean(filled[b.blankId]));
      });
    }

    function nextUnfilledBlankId() {
      for (var i = 0; i < blanks.length; i++) {
        if (!filled[blanks[i].blankId]) return blanks[i].blankId;
      }
      return null;
    }

    items.forEach(function (item) {
      if (item.arrow) {
        var arr = document.createElement('span');
        arr.className = 'seq-arrow' + (item.arrow === '⇨' ? ' hollow' : '');
        arr.textContent = item.arrow;
        strip.appendChild(arr);
        return;
      }
      if (item.sep) {
        var sep = document.createElement('span');
        sep.className = 'seq-sep';
        sep.textContent = item.sep;
        strip.appendChild(sep);
        return;
      }
      if (item.blankId) {
        blanks.push(item);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'seq-node blank';
        btn.setAttribute('data-blank-id', item.blankId);
        btn.setAttribute('aria-label', item.label || ('空格 ' + item.blankId));
        if (item.badgeSvg) {
          btn.innerHTML = '<span class="seq-node-svg">' + item.badgeSvg + '</span><span class="seq-node-val">?</span>';
        } else if (item.label) {
          btn.innerHTML = '<span class="seq-node-label">' + item.label + '</span><span class="seq-node-val">?</span>';
        } else {
          btn.innerHTML = '<span class="seq-node-val">?</span>';
        }
        btn.addEventListener('click', function () {
          if (solved || filled[item.blankId]) return;
          window.MPMAudio.playTap();
          activeBlankId = item.blankId;
          updateActiveVisual();
        });
        blankEls[item.blankId] = btn;
        strip.appendChild(btn);
        return;
      }
      var fixed = document.createElement('div');
      fixed.className = 'seq-node fixed' + (item.accent ? ' accent' : '');
      if (item.badgeSvg) {
        fixed.innerHTML = '<span class="seq-node-svg">' + item.badgeSvg + '</span>' + (item.text ? '<span>' + item.text + '</span>' : '');
      } else {
        fixed.textContent = item.text || '';
      }
      strip.appendChild(fixed);
    });

    wrap.appendChild(strip);

    activeBlankId = nextUnfilledBlankId();
    updateActiveVisual();

    var keypad = document.createElement('div');
    var keys = q.keypad || ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
    keypad.className = 'seq-keypad' + (keys.length <= 6 ? ' compact' : '');

    keys.forEach(function (val) {
      var keyBtn = document.createElement('button');
      keyBtn.type = 'button';
      keyBtn.className = 'seq-key';
      keyBtn.textContent = String(val);
      keyBtn.addEventListener('click', function () {
        if (solved) return;
        if (!activeBlankId) activeBlankId = nextUnfilledBlankId();
        if (!activeBlankId) return;
        var target = blanks.find(function (b) { return b.blankId === activeBlankId; });
        if (!target) return;
        var el = blankEls[activeBlankId];
        if (String(val) === String(target.answer)) {
          filled[activeBlankId] = String(val);
          var valEl = el.querySelector('.seq-node-val');
          if (valEl) valEl.textContent = String(val);
          el.classList.remove('is-wrong');
          var nextId = nextUnfilledBlankId();
          activeBlankId = nextId;
          if (!nextId) {
            solved = true;
            updateActiveVisual();
            callbacks.onCorrect();
          } else {
            window.MPMAudio.playTap();
            updateActiveVisual();
          }
        } else {
          el.classList.remove('is-wrong');
          void el.offsetWidth;
          el.classList.add('is-wrong');
          callbacks.onWrong('再想想看喔！');
        }
      });
      keypad.appendChild(keyBtn);
    });

    wrap.appendChild(keypad);
    container.appendChild(wrap);
  }

  window.MPMWidgets = {
    render: function (container, question, callbacks) {
      container.innerHTML = '';
      var type = question.type || 'choice';
      if (type === 'dual-mark') {
        renderDualMark(container, question, callbacks);
      } else if (type === 'rank-order') {
        renderRankOrder(container, question, callbacks);
      } else if (type === 'seq-fill') {
        renderSeqFill(container, question, callbacks);
      } else if (type === 'numpad') {
        renderNumpad(container, question, callbacks);
      } else if (type === 'drag-match') {
        renderDragMatch(container, question, callbacks);
      } else if (type === 'dpad') {
        renderDpad(container, question, callbacks);
      } else {
        renderChoice(container, question, callbacks);
      }
    }
  };
})();
