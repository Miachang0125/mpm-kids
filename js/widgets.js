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
    var countClass = q.cols === 3 ? ' cols-3' : q.options.length === 6 ? ' cols-3' : q.options.length === 5 ? ' cols-5' : q.options.length === 4 ? ' cols-4' : q.options.length === 3 ? ' cols-3' : '';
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
            callbacks.onInfo(q.multiInfoText || ('答對 ' + doneCount + ' 個！再找另一個一樣的喔！'));
          }
        } else {
          btn.classList.remove('is-wrong');
          void btn.offsetWidth;
          btn.classList.add('is-wrong');
          callbacks.onWrong(q.wrongText || (isMulti ? '再仔細看看哪兩個一樣喔！' : '再試試看喔！'));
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
    var marks = q.marks || {};
    var yesSym = marks.yes || '✓';
    var noSym = marks.no || '✗';
    var yesLabel = marks.yesLabel || '✓ 大';
    var noLabel = marks.noLabel || '✗ 小';
    var wrongMsg = marks.wrongMsg || '再想一下哪個大、哪個小喔！';
    var keepCorrectOnWrong = q.options.length > 2;

    if (q.sceneSvg) {
      var scene = document.createElement('div');
      scene.className = 'scene-svg-box';
      scene.innerHTML = q.sceneSvg;
      container.appendChild(scene);
    }

    var grid = document.createElement('div');
    grid.className = 'options-grid' + (q.options.length === 3 ? ' cols-3' : '');

    function updateVisual(optId) {
      var sel = selections[optId] || null;
      var box = boxes[optId];
      box.className = 'worksheet-box';
      if (sel === yesSym) {
        box.textContent = yesSym;
        box.classList.add('stamped-check');
      } else if (sel === noSym) {
        box.textContent = noSym;
        box.classList.add('stamped-cross');
      } else {
        box.textContent = '';
      }
      var pair = markButtons[optId];
      pair.check.classList.toggle('selected', sel === yesSym);
      pair.cross.classList.toggle('selected', sel === noSym);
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
      callbacks.onWrong(sameValues ? ('一個打 ' + yesSym + '，一個打 ' + noSym + ' 喔！') : wrongMsg);

      setTimeout(function () {
        if (solved) return;
        ids.forEach(function (id) {
          var isRight = selections[id] === q.answers[id];
          cards[id].classList.remove('is-wrong');
          if (!keepCorrectOnWrong || !isRight) {
            selections[id] = null;
            updateVisual(id);
          } else {
            cards[id].classList.add('is-correct');
          }
        });
        evaluating = false;
      }, 720);
    }

    q.options.forEach(function (opt) {
      var card = document.createElement('div');
      card.className = 'dual-card' + (q.options.length > 2 ? ' compact' : '');
      card.setAttribute('data-option-id', opt.id);
      cards[opt.id] = card;

      var svgBox = document.createElement('div');
      svgBox.className = 'option-svg-box' + (q.options.length > 2 ? ' compact' : '');
      svgBox.innerHTML = opt.svg || '';
      card.appendChild(svgBox);

      if (opt.label) {
        var lbl = document.createElement('div');
        lbl.className = 'option-label';
        lbl.textContent = opt.label;
        card.appendChild(lbl);
      }

      var box = document.createElement('div');
      box.className = 'worksheet-box';
      boxes[opt.id] = box;
      card.appendChild(box);

      var row = document.createElement('div');
      row.className = 'dual-btn-row' + (q.options.length > 2 ? ' compact' : '');

      var checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'mark-btn check-btn';
      checkBtn.setAttribute('aria-label', (opt.label || opt.id) + ' ' + yesLabel);
      checkBtn.textContent = yesLabel;

      var crossBtn = document.createElement('button');
      crossBtn.type = 'button';
      crossBtn.className = 'mark-btn cross-btn';
      crossBtn.setAttribute('aria-label', (opt.label || opt.id) + ' ' + noLabel);
      crossBtn.textContent = noLabel;

      markButtons[opt.id] = { check: checkBtn, cross: crossBtn };

      checkBtn.addEventListener('click', function () {
        if (solved || evaluating) return;
        window.MPMAudio.playTap();
        selections[opt.id] = yesSym;
        cards[opt.id].classList.remove('is-correct');
        updateVisual(opt.id);
        maybeEvaluate();
      });

      crossBtn.addEventListener('click', function () {
        if (solved || evaluating) return;
        window.MPMAudio.playTap();
        selections[opt.id] = noSym;
        cards[opt.id].classList.remove('is-correct');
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

  function gcdInt(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function canonicalEdge(a, b) {
    return a < b ? (a + '-' + b) : (b + '-' + a);
  }

  function decomposeEdge(size, a, b) {
    if (a === b) return [];
    var ra = Math.floor(a / size);
    var ca = a % size;
    var rb = Math.floor(b / size);
    var cb = b % size;
    var dr = rb - ra;
    var dc = cb - ca;
    var g = gcdInt(dr, dc);
    var sr = dr / g;
    var sc = dc / g;
    var out = [];
    for (var k = 0; k < g; k++) {
      var p1 = (ra + k * sr) * size + (ca + k * sc);
      var p2 = (ra + (k + 1) * sr) * size + (ca + (k + 1) * sc);
      out.push(canonicalEdge(p1, p2));
    }
    return out;
  }

  function normalizeEdgeList(size, edges) {
    var set = {};
    (edges || []).forEach(function (e) {
      var parts = String(e).split('-');
      if (parts.length !== 2) return;
      var a = parseInt(parts[0], 10);
      var b = parseInt(parts[1], 10);
      if (isNaN(a) || isNaN(b) || a === b) return;
      decomposeEdge(size, a, b).forEach(function (seg) {
        set[seg] = true;
      });
    });
    return Object.keys(set).sort();
  }

  function dotCoords(size, viewSize, pad) {
    var step = size > 1 ? (viewSize - pad * 2) / (size - 1) : 0;
    var pts = [];
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        pts.push({
          idx: r * size + c,
          x: pad + c * step,
          y: pad + r * step
        });
      }
    }
    return pts;
  }

  function buildDotGridSvg(size, edges, opts) {
    opts = opts || {};
    var viewSize = opts.viewSize || 160;
    var pad = opts.pad != null ? opts.pad : (size === 4 ? 22 : size === 3 ? 28 : 38);
    var bg = opts.bg || '#ffffff';
    var border = opts.border || '#cbd5e1';
    var lineColor = opts.lineColor || '#1e293b';
    var strokeW = opts.strokeWidth || 6;
    var dotR = opts.dotR || (size === 4 ? 4.5 : 5.5);
    var guideColor = opts.guideColor || 'rgba(148,163,184,0.28)';
    var pts = dotCoords(size, viewSize, pad);
    var norm = normalizeEdgeList(size, edges);

    var svg = '<svg viewBox="0 0 ' + viewSize + ' ' + viewSize + '" xmlns="http://www.w3.org/2000/svg" role="img">';
    svg += '<rect x="3" y="3" width="' + (viewSize - 6) + '" height="' + (viewSize - 6) + '" rx="16" fill="' + bg + '" stroke="' + border + '" stroke-width="3.5"/>';

    if (opts.showGuides !== false) {
      for (var r = 0; r < size; r++) {
        var rowStart = pts[r * size];
        var rowEnd = pts[r * size + size - 1];
        svg += '<line x1="' + rowStart.x + '" y1="' + rowStart.y + '" x2="' + rowEnd.x + '" y2="' + rowEnd.y + '" stroke="' + guideColor + '" stroke-width="1.5" stroke-dasharray="4 4"/>';
      }
      for (var c = 0; c < size; c++) {
        var colStart = pts[c];
        var colEnd = pts[(size - 1) * size + c];
        svg += '<line x1="' + colStart.x + '" y1="' + colStart.y + '" x2="' + colEnd.x + '" y2="' + colEnd.y + '" stroke="' + guideColor + '" stroke-width="1.5" stroke-dasharray="4 4"/>';
      }
    }

    norm.forEach(function (edge) {
      var parts = edge.split('-');
      var p1 = pts[parseInt(parts[0], 10)];
      var p2 = pts[parseInt(parts[1], 10)];
      if (!p1 || !p2) return;
      svg += '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p2.x + '" y2="' + p2.y + '" stroke="' + lineColor + '" stroke-width="' + strokeW + '" stroke-linecap="round"/>';
    });

    pts.forEach(function (p) {
      svg += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + dotR + '" fill="#1e293b"/>';
    });

    svg += '</svg>';
    return svg;
  }

  function renderDotGrid(container, q, callbacks) {
    var size = q.size || 3;
    var viewSize = 300;
    var pad = size === 4 ? 38 : size === 3 ? 48 : 66;
    var pts = dotCoords(size, viewSize, pad);
    var targetEdges = normalizeEdgeList(size, q.answerEdges || []);
    var drawn = {};
    var selectedDot = null;
    var solved = false;

    var layout = document.createElement('div');
    layout.className = 'dot-grid-layout' + ((q.referenceGrids && q.referenceGrids.length > 1) ? ' is-combine' : '');

    // Reference side (1 grid for copy, 2 grids with '+' for combine)
    var refWrap = document.createElement('div');
    refWrap.className = 'dot-grid-ref-group';

    (q.referenceGrids || []).forEach(function (ref, idx) {
      if (idx > 0) {
        var plus = document.createElement('div');
        plus.className = 'dot-grid-op';
        plus.textContent = '+';
        refWrap.appendChild(plus);
      }
      var refCard = document.createElement('div');
      refCard.className = 'dot-grid-ref-card';
      refCard.innerHTML = buildDotGridSvg(size, ref.edges || [], {
        viewSize: 180,
        pad: size === 4 ? 24 : size === 3 ? 30 : 42,
        bg: ref.bg || q.canvasBg || '#fffdf7',
        border: ref.border || q.canvasBorder || '#64748b',
        lineColor: ref.color || q.lineColor || '#2563eb',
        strokeWidth: size === 4 ? 6 : 7,
        dotR: size === 4 ? 4.8 : 5.8
      });
      refWrap.appendChild(refCard);
    });

    layout.appendChild(refWrap);

    var eq = document.createElement('div');
    eq.className = 'dot-grid-op is-arrow';
    eq.textContent = (q.referenceGrids && q.referenceGrids.length > 1) ? '=' : '→';
    layout.appendChild(eq);

    // Interactive drawing side
    var drawWrap = document.createElement('div');
    drawWrap.className = 'dot-grid-canvas-wrap';

    var svgNS = 'http://www.w3.org/2000/svg';
    var svgEl = document.createElementNS(svgNS, 'svg');
    svgEl.setAttribute('viewBox', '0 0 ' + viewSize + ' ' + viewSize);
    svgEl.setAttribute('class', 'dot-grid-svg');
    svgEl.setAttribute('role', 'group');
    svgEl.setAttribute('aria-label', '點陣連線畫板');

    var edgeLayer = document.createElementNS(svgNS, 'g');
    var dotLayer = document.createElementNS(svgNS, 'g');

    function redrawSvg(statusMode) {
      while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);
      while (edgeLayer.firstChild) edgeLayer.removeChild(edgeLayer.firstChild);
      while (dotLayer.firstChild) dotLayer.removeChild(dotLayer.firstChild);

      var rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', '4');
      rect.setAttribute('y', '4');
      rect.setAttribute('width', String(viewSize - 8));
      rect.setAttribute('height', String(viewSize - 8));
      rect.setAttribute('rx', '22');
      rect.setAttribute('fill', statusMode === 'correct' ? '#eefcf2' : '#ffffff');
      rect.setAttribute('stroke', statusMode === 'correct' ? '#2ea44f' : statusMode === 'wrong' ? '#e5484d' : (q.canvasBorder || '#334155'));
      rect.setAttribute('stroke-width', '5');
      svgEl.appendChild(rect);

      // Subtle helper grid lines
      for (var r = 0; r < size; r++) {
        var r1 = pts[r * size];
        var r2 = pts[r * size + size - 1];
        var hLine = document.createElementNS(svgNS, 'line');
        hLine.setAttribute('x1', r1.x); hLine.setAttribute('y1', r1.y);
        hLine.setAttribute('x2', r2.x); hLine.setAttribute('y2', r2.y);
        hLine.setAttribute('stroke', 'rgba(148,163,184,0.32)');
        hLine.setAttribute('stroke-width', '2');
        hLine.setAttribute('stroke-dasharray', '6 6');
        svgEl.appendChild(hLine);
      }
      for (var c = 0; c < size; c++) {
        var c1 = pts[c];
        var c2 = pts[(size - 1) * size + c];
        var vLine = document.createElementNS(svgNS, 'line');
        vLine.setAttribute('x1', c1.x); vLine.setAttribute('y1', c1.y);
        vLine.setAttribute('x2', c2.x); vLine.setAttribute('y2', c2.y);
        vLine.setAttribute('stroke', 'rgba(148,163,184,0.32)');
        vLine.setAttribute('stroke-width', '2');
        vLine.setAttribute('stroke-dasharray', '6 6');
        svgEl.appendChild(vLine);
      }

      var lineColor = statusMode === 'correct' ? '#1f9d4c' : (q.lineColor || '#2563eb');
      Object.keys(drawn).sort().forEach(function (edge) {
        var parts = edge.split('-');
        var p1 = pts[parseInt(parts[0], 10)];
        var p2 = pts[parseInt(parts[1], 10)];
        if (!p1 || !p2) return;

        var visLine = document.createElementNS(svgNS, 'line');
        visLine.setAttribute('x1', p1.x); visLine.setAttribute('y1', p1.y);
        visLine.setAttribute('x2', p2.x); visLine.setAttribute('y2', p2.y);
        visLine.setAttribute('stroke', lineColor);
        visLine.setAttribute('stroke-width', size === 4 ? '9' : '10');
        visLine.setAttribute('stroke-linecap', 'round');
        edgeLayer.appendChild(visLine);

        // Wide transparent tap target to erase a segment with one tap
        var hitLine = document.createElementNS(svgNS, 'line');
        hitLine.setAttribute('x1', p1.x); hitLine.setAttribute('y1', p1.y);
        hitLine.setAttribute('x2', p2.x); hitLine.setAttribute('y2', p2.y);
        hitLine.setAttribute('stroke', 'transparent');
        hitLine.setAttribute('stroke-width', '24');
        hitLine.setAttribute('stroke-linecap', 'round');
        hitLine.style.cursor = 'pointer';
        hitLine.addEventListener('click', function (ev) {
          if (solved) return;
          ev.stopPropagation();
          window.MPMAudio.playTap();
          delete drawn[edge];
          selectedDot = null;
          redrawSvg();
        });
        edgeLayer.appendChild(hitLine);
      });

      var hitR = size === 4 ? 27 : 31;
      pts.forEach(function (p) {
        var g = document.createElementNS(svgNS, 'g');
        g.setAttribute('data-dot-idx', String(p.idx));
        g.style.cursor = 'pointer';

        if (selectedDot === p.idx) {
          var ring = document.createElementNS(svgNS, 'circle');
          ring.setAttribute('cx', p.x); ring.setAttribute('cy', p.y);
          ring.setAttribute('r', String(size === 4 ? 19 : 22));
          ring.setAttribute('fill', 'rgba(255,152,0,0.22)');
          ring.setAttribute('stroke', '#f97316');
          ring.setAttribute('stroke-width', '4');
          g.appendChild(ring);
        }

        var dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
        dot.setAttribute('r', String(selectedDot === p.idx ? (size === 4 ? 10 : 12) : (size === 4 ? 8 : 9.5)));
        dot.setAttribute('fill', selectedDot === p.idx ? '#f97316' : '#1e293b');
        g.appendChild(dot);

        var hit = document.createElementNS(svgNS, 'circle');
        hit.setAttribute('cx', p.x); hit.setAttribute('cy', p.y);
        hit.setAttribute('r', String(hitR));
        hit.setAttribute('fill', 'rgba(0,0,0,0)');
        g.appendChild(hit);

        g.addEventListener('click', function () {
          if (solved) return;
          window.MPMAudio.playTap();
          if (selectedDot === null) {
            selectedDot = p.idx;
          } else if (selectedDot === p.idx) {
            selectedDot = null;
          } else {
            var segs = decomposeEdge(size, selectedDot, p.idx);
            var allDrawn = segs.length > 0 && segs.every(function (s) { return Boolean(drawn[s]); });
            if (allDrawn) {
              segs.forEach(function (s) { delete drawn[s]; });
            } else {
              segs.forEach(function (s) { drawn[s] = true; });
            }
            selectedDot = null;
          }
          redrawSvg();
        });

        dotLayer.appendChild(g);
      });

      svgEl.appendChild(edgeLayer);
      svgEl.appendChild(dotLayer);
    }

    redrawSvg();
    drawWrap.appendChild(svgEl);

    var actions = document.createElement('div');
    actions.className = 'dot-grid-actions';

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'dot-grid-btn is-reset';
    resetBtn.textContent = '🔄 重畫';
    resetBtn.addEventListener('click', function () {
      if (solved) return;
      window.MPMAudio.playTap();
      drawn = {};
      selectedDot = null;
      svgEl.classList.remove('is-wrong');
      redrawSvg();
    });

    var okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'dot-grid-btn is-ok';
    okBtn.textContent = '✓ 好！';
    okBtn.addEventListener('click', function () {
      if (solved) return;
      var currentEdges = Object.keys(drawn).sort();
      var exact = currentEdges.length === targetEdges.length &&
        currentEdges.every(function (e, i) { return e === targetEdges[i]; });

      if (exact) {
        solved = true;
        selectedDot = null;
        svgEl.classList.remove('is-wrong');
        redrawSvg('correct');
        callbacks.onCorrect();
      } else {
        svgEl.classList.remove('is-wrong');
        void svgEl.offsetWidth;
        svgEl.classList.add('is-wrong');
        redrawSvg('wrong');
        callbacks.onWrong(q.wrongHint || '再對照左邊看看喔！');
        setTimeout(function () {
          if (!solved) {
            svgEl.classList.remove('is-wrong');
            redrawSvg();
          }
        }, 650);
      }
    });

    actions.appendChild(resetBtn);
    actions.appendChild(okBtn);
    drawWrap.appendChild(actions);

    layout.appendChild(drawWrap);
    container.appendChild(layout);
  }

  window.MPMWidgets = {
    buildDotGridSvg: buildDotGridSvg,
    normalizeEdgeList: normalizeEdgeList,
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
      } else if (type === 'dot-grid') {
        renderDotGrid(container, question, callbacks);
      } else {
        renderChoice(container, question, callbacks);
      }
    }
  };
})();
