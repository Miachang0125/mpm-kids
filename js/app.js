(function () {
  'use strict';

  var appEl = document.getElementById('app');

  var state = {
    view: 'home', // home | play | page-clear | unit-done | mistakes
    activeTab: 'practice', // practice | exam
    mode: 'unit', // unit | retry | bank-retry
    unitId: null,
    pageIndex: 0,
    qIndex: 0,
    queue: [], // array of { unit, pageIndex, question }
    sessionMistakes: [], // array of { unitId, pageIndex, questionId }
    currentWrongFlag: false,
    results: [], // 'done' | 'wrong' per question in current page/queue
    advanceTimer: null,
    lastUnitId: null
  };

  function clearAdvanceTimer() {
    if (state.advanceTimer) {
      clearTimeout(state.advanceTimer);
      state.advanceTimer = null;
    }
  }

  function findUnit(unitId) {
    var list = (window.MPM && window.MPM.units) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === unitId) return list[i];
    }
    return null;
  }

  function findQuestion(unitId, questionId) {
    var unit = findUnit(unitId);
    if (!unit || !unit.pages) return null;
    for (var p = 0; p < unit.pages.length; p++) {
      var qs = unit.pages[p].questions || [];
      for (var i = 0; i < qs.length; i++) {
        if (qs[i].id === questionId) {
          return { unit: unit, pageIndex: p, question: qs[i] };
        }
      }
    }
    return null;
  }

  function loadRegistryScripts(done) {
    var registry = window.MPM_UNIT_REGISTRY || [];
    var idx = 0;

    function next() {
      if (idx >= registry.length) {
        done();
        return;
      }
      var entry = registry[idx++];
      if (!entry || !entry.file) {
        next();
        return;
      }
      var s = document.createElement('script');
      s.src = entry.file;
      s.async = false;
      s.onload = next;
      s.onerror = next;
      document.body.appendChild(s);
    }

    next();
  }

  function burstConfetti() {
    var old = document.querySelector('.confetti-layer');
    if (old) old.remove();
    var layer = document.createElement('div');
    layer.className = 'confetti-layer';
    var icons = ['⭐', '🌟', '🎉', '✨', '💛', '🎈'];
    for (var i = 0; i < 18; i++) {
      var piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.textContent = icons[i % icons.length];
      piece.style.left = (4 + Math.random() * 92) + '%';
      piece.style.animationDelay = (Math.random() * 0.25) + 's';
      piece.style.animationDuration = (1.05 + Math.random() * 0.6) + 's';
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 1900);
  }

  function soundToggleButton() {
    var enabled = window.MPMAudio.isEnabled();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-btn';
    btn.setAttribute('aria-label', enabled ? '關閉聲音' : '開啟聲音');
    btn.textContent = enabled ? '🔊' : '🔇';
    btn.addEventListener('click', function () {
      var next = !window.MPMAudio.isEnabled();
      window.MPMStorage.setSoundEnabled(next);
      if (next) {
        window.MPMAudio.playTap();
      } else {
        window.MPMAudio.stopSpeak();
      }
      btn.textContent = next ? '🔊' : '🔇';
      btn.setAttribute('aria-label', next ? '關閉聲音' : '開啟聲音');
    });
    return btn;
  }

  function formatPromptHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/✓/g, '<span class="mark-chip check">✓</span>')
      .replace(/✗/g, '<span class="mark-chip cross">✗</span>');
  }

  function renderStars(count) {
    var out = '';
    for (var i = 0; i < 3; i++) {
      out += i < count ? '⭐' : '☆';
    }
    return out;
  }

  function startUnit(unitId) {
    clearAdvanceTimer();
    var unit = findUnit(unitId);
    if (!unit) return;
    window.MPMStorage.setLastUnitId(unit.id);
    state.mode = 'unit';
    state.unitId = unit.id;
    state.lastUnitId = unit.id;
    state.pageIndex = 0;
    state.qIndex = 0;
    state.sessionMistakes = [];
    state.queue = unit.pages[0].questions.map(function (q) {
      return { unit: unit, pageIndex: 0, question: q };
    });
    state.results = state.queue.map(function () { return 'pending'; });
    state.currentWrongFlag = false;
    state.view = 'play';
    render();
  }

  function jumpToPage(targetPageIndex) {
    clearAdvanceTimer();
    window.MPMAudio.stopSpeak();
    var unit = findUnit(state.unitId);
    if (!unit || !unit.pages || !unit.pages[targetPageIndex]) {
      goHome();
      return;
    }
    state.pageIndex = targetPageIndex;
    state.qIndex = 0;
    state.queue = unit.pages[targetPageIndex].questions.map(function (q) {
      return { unit: unit, pageIndex: targetPageIndex, question: q };
    });
    state.results = state.queue.map(function () { return 'pending'; });
    state.currentWrongFlag = false;
    state.view = 'play';
    render();
  }

  function startNextPage() {
    jumpToPage(1);
  }

  function startRetry(items, modeName, unitId) {
    clearAdvanceTimer();
    var resolved = [];
    items.forEach(function (m) {
      var found = findQuestion(m.unitId, m.questionId);
      if (found) resolved.push(found);
    });
    if (!resolved.length) {
      goHome();
      return;
    }
    state.mode = modeName || 'retry';
    state.unitId = unitId || null;
    state.queue = resolved;
    state.qIndex = 0;
    state.sessionMistakes = [];
    state.results = resolved.map(function () { return 'pending'; });
    state.currentWrongFlag = false;
    state.view = 'play';
    render();
  }

  function goHome() {
    clearAdvanceTimer();
    window.MPMAudio.stopSpeak();
    state.view = 'home';
    render();
  }

  function goMistakes() {
    clearAdvanceTimer();
    window.MPMAudio.stopSpeak();
    state.view = 'mistakes';
    render();
  }

  function addSessionMistake(entry) {
    var exists = state.sessionMistakes.some(function (m) {
      return m.unitId === entry.unit.id && m.questionId === entry.question.id;
    });
    if (!exists) {
      state.sessionMistakes.push({
        unitId: entry.unit.id,
        pageIndex: entry.pageIndex,
        questionId: entry.question.id
      });
    }
  }

  function advanceQuestion() {
    clearAdvanceTimer();
    window.MPMAudio.stopSpeak();
    if (state.qIndex + 1 < state.queue.length) {
      state.qIndex += 1;
      state.currentWrongFlag = false;
      render();
      return;
    }

    if (state.mode === 'unit') {
      if (state.pageIndex === 0) {
        window.MPMAudio.playPageClear();
        burstConfetti();
        state.view = 'page-clear';
        render();
        return;
      }
      // Finished page 2
      window.MPMStorage.recordUnitComplete(state.unitId, state.sessionMistakes.length > 0);
      window.MPMAudio.playFanfare();
      burstConfetti();
      state.view = 'unit-done';
      render();
      return;
    }

    // Finished retry / bank-retry
    window.MPMAudio.playFanfare();
    burstConfetti();
    state.view = 'retry-done';
    render();
  }

  function renderHome() {
    var allUnits = (window.MPM && window.MPM.units) || [];
    var practiceUnits = allUnits.filter(function (u) { return u.category === 'practice'; });
    var examUnits = allUnits.filter(function (u) { return u.category === 'exam'; });
    var shownUnits = state.activeTab === 'exam' ? examUnits : practiceUnits;
    var mistakes = window.MPMStorage.getMistakes();
    var lastUnitId = window.MPMStorage.getLastUnitId();
    var replayUnit = (lastUnitId && findUnit(lastUnitId)) || allUnits[0] || null;

    var wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '14px';

    // Header
    var header = document.createElement('header');
    header.className = 'home-header';
    header.innerHTML =
      '<div class="brand">' +
        '<div class="brand-mascot">🌈</div>' +
        '<div>' +
          '<h1 class="brand-title">MPM 數學遊樂園</h1>' +
          '<div class="brand-sub">每天玩一單元，越來越聰明！</div>' +
        '</div>' +
      '</div>';
    header.appendChild(soundToggleButton());
    wrap.appendChild(header);

    // Quick Action Bar: 錯題本 & 回去再玩
    var quickBar = document.createElement('div');
    quickBar.className = 'quick-bar';

    var mistakeBtn = document.createElement('button');
    mistakeBtn.type = 'button';
    mistakeBtn.className = 'btn btn-danger quick-btn';
    mistakeBtn.innerHTML = '<span>📓 錯題本</span><span class="badge-count' + (mistakes.length === 0 ? ' zero' : '') + '">' + mistakes.length + '</span>';
    mistakeBtn.addEventListener('click', function () {
      window.MPMAudio.playTap();
      goMistakes();
    });

    var replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'btn btn-teal quick-btn';
    replayBtn.innerHTML = '🔄 回去再玩' + (replayUnit ? '：' + replayUnit.title : '');
    if (!replayUnit) {
      replayBtn.classList.add('btn-disabled');
    } else {
      replayBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        startUnit(replayUnit.id);
      });
    }

    quickBar.appendChild(mistakeBtn);
    quickBar.appendChild(replayBtn);
    wrap.appendChild(quickBar);

    // Tabs: 練習卷 / 試卷
    var tabBar = document.createElement('div');
    tabBar.className = 'tab-bar';
    tabBar.setAttribute('role', 'tablist');

    var pTab = document.createElement('button');
    pTab.type = 'button';
    pTab.role = 'tab';
    pTab.className = 'tab-btn practice' + (state.activeTab === 'practice' ? ' active' : '');
    pTab.setAttribute('aria-selected', state.activeTab === 'practice' ? 'true' : 'false');
    pTab.innerHTML = '📝 練習卷 <span class="tab-pill">' + practiceUnits.length + '</span>';
    pTab.addEventListener('click', function () {
      window.MPMAudio.playTap();
      state.activeTab = 'practice';
      render();
    });

    var eTab = document.createElement('button');
    eTab.type = 'button';
    eTab.role = 'tab';
    eTab.className = 'tab-btn exam' + (state.activeTab === 'exam' ? ' active' : '');
    eTab.setAttribute('aria-selected', state.activeTab === 'exam' ? 'true' : 'false');
    eTab.innerHTML = '🏆 試卷 <span class="tab-pill">' + examUnits.length + '</span>';
    eTab.addEventListener('click', function () {
      window.MPMAudio.playTap();
      state.activeTab = 'exam';
      render();
    });

    tabBar.appendChild(pTab);
    tabBar.appendChild(eTab);
    wrap.appendChild(tabBar);

    // Unit Grid
    var grid = document.createElement('div');
    grid.className = 'unit-grid';

    if (!shownUnits.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-card';
      empty.innerHTML =
        '<div class="empty-emoji">🌟</div>' +
        '<h2 class="empty-title">' + (state.activeTab === 'exam' ? '試卷準備中喔！' : '練習卷準備中喔！') + '</h2>' +
        '<p class="empty-sub">先去練習卷玩玩看吧！</p>';
      grid.appendChild(empty);
    } else {
      shownUnits.forEach(function (unit) {
        var prog = window.MPMStorage.getUnitProgress(unit.id);
        var unitMistakes = window.MPMStorage.getMistakesByUnit(unit.id);
        var isExam = unit.category === 'exam';

        var card = document.createElement('article');
        card.className = 'unit-card' + (isExam ? ' exam-card' : '');

        var top = document.createElement('div');
        top.className = 'unit-card-top';
        top.innerHTML =
          '<div class="unit-icon-wrap">' + (unit.iconSvg || '') + '</div>' +
          '<div class="unit-meta">' +
            '<div class="unit-chip">' + (isExam ? '試卷 ' : '單元 ') + unit.number + '・2 頁</div>' +
            '<h2 class="unit-title">' + unit.title + '</h2>' +
            '<div class="unit-sub">' + (unit.subtitle || '') + '</div>' +
          '</div>';
        card.appendChild(top);

        var starsRow = document.createElement('div');
        starsRow.className = 'unit-stars';
        starsRow.innerHTML =
          '<span>' + (prog ? '玩過 ' + prog.completedCount + ' 次' : '還沒玩過') + '</span>' +
          '<span class="star-icons">' + renderStars(prog ? prog.bestStars : 0) + '</span>';
        card.appendChild(starsRow);

        var actions = document.createElement('div');
        actions.className = 'unit-actions';

        var playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'btn unit-action-btn ' + (isExam ? 'btn-exam' : 'btn-primary');
        playBtn.textContent = prog ? '🔄 回去再玩' : '▶ 開始玩';
        playBtn.addEventListener('click', function () {
          window.MPMAudio.playTap();
          startUnit(unit.id);
        });
        actions.appendChild(playBtn);

        if (unitMistakes.length > 0) {
          var fixBtn = document.createElement('button');
          fixBtn.type = 'button';
          fixBtn.className = 'btn btn-danger unit-action-btn';
          fixBtn.textContent = '💪 錯題 ' + unitMistakes.length;
          fixBtn.addEventListener('click', function () {
            window.MPMAudio.playTap();
            startRetry(unitMistakes, 'bank-retry', unit.id);
          });
          actions.appendChild(fixBtn);
        }

        card.appendChild(actions);
        grid.appendChild(card);
      });
    }

    wrap.appendChild(grid);
    appEl.innerHTML = '';
    appEl.appendChild(wrap);
  }

  function renderPlay() {
    var entry = state.queue[state.qIndex];
    if (!entry) {
      goHome();
      return;
    }
    var q = entry.question;
    var isRetry = state.mode !== 'unit';
    var isExam = entry.unit.category === 'exam';

    var wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '14px';

    // Top bar
    var topbar = document.createElement('div');
    topbar.className = 'play-topbar';

    var homeBtn = document.createElement('button');
    homeBtn.type = 'button';
    homeBtn.className = 'icon-btn wide';
    homeBtn.textContent = '🏠 首頁';
    homeBtn.addEventListener('click', function () {
      window.MPMAudio.playTap();
      goHome();
    });

    var status = document.createElement('div');
    status.className = 'play-status';
    if (isRetry) {
      var pill = document.createElement('span');
      pill.className = 'page-pill retry';
      pill.textContent = '💪 錯題重練 ' + (state.qIndex + 1) + '/' + state.queue.length;
      status.appendChild(pill);
    } else {
      var switcher = document.createElement('div');
      switcher.className = 'page-switch-group';
      [0, 1].forEach(function (pIdx) {
        var pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'page-switch-btn' + (state.pageIndex === pIdx ? ' active' : '') + (isExam ? ' exam' : '');
        pBtn.textContent = '第 ' + (pIdx + 1) + ' 頁';
        pBtn.setAttribute('aria-pressed', state.pageIndex === pIdx ? 'true' : 'false');
        pBtn.addEventListener('click', function () {
          if (state.pageIndex === pIdx && state.qIndex === 0) return;
          window.MPMAudio.playTap();
          jumpToPage(pIdx);
        });
        switcher.appendChild(pBtn);
      });
      status.appendChild(switcher);
    }

    var dots = document.createElement('div');
    dots.className = 'progress-dots';
    state.queue.forEach(function (_, idx) {
      var dot = document.createElement('span');
      dot.className = 'progress-dot';
      if (idx === state.qIndex) {
        dot.classList.add('current');
      } else if (state.results[idx] === 'wrong') {
        dot.classList.add('wrong');
      } else if (state.results[idx] === 'done') {
        dot.classList.add('done');
      }
      dots.appendChild(dot);
    });
    status.appendChild(dots);

    var readBtn = document.createElement('button');
    readBtn.type = 'button';
    readBtn.className = 'icon-btn';
    readBtn.setAttribute('aria-label', '念題目');
    readBtn.textContent = '🔊';
    readBtn.addEventListener('click', function () {
      window.MPMAudio.playTap();
      window.MPMAudio.speak(q.speakText || q.prompt);
    });

    topbar.appendChild(homeBtn);
    topbar.appendChild(status);
    topbar.appendChild(readBtn);
    wrap.appendChild(topbar);

    // Stage Card
    var stage = document.createElement('section');
    stage.className = 'stage-card' + (isRetry ? ' retry-mode' : '');

    if (q.exampleSvg) {
      var ex = document.createElement('div');
      ex.className = 'example-banner';
      ex.innerHTML =
        '<div class="example-tag">例題</div>' +
        '<div class="example-svg-wrap">' + q.exampleSvg + '</div>';
      stage.appendChild(ex);
    }

    var promptRow = document.createElement('div');
    promptRow.className = 'prompt-row';
    var promptEl = document.createElement('h2');
    promptEl.className = 'prompt-text';
    promptEl.innerHTML = formatPromptHtml(q.prompt);
    promptRow.appendChild(promptEl);
    stage.appendChild(promptRow);

    var feedbackSlot = document.createElement('div');
    feedbackSlot.className = 'feedback-slot';
    stage.appendChild(feedbackSlot);

    var widgetBox = document.createElement('div');
    stage.appendChild(widgetBox);

    var nextRow = document.createElement('div');
    nextRow.className = 'next-row';
    stage.appendChild(nextRow);

    function showFeedback(text, kind) {
      feedbackSlot.innerHTML = '<div class="feedback-pill ' + kind + '">' + text + '</div>';
    }

    window.MPMWidgets.render(widgetBox, q, {
      onInfo: function (msg) {
        showFeedback('💡 ' + msg, 'info');
      },
      onWrong: function (msg) {
        window.MPMAudio.playWrong();
        state.currentWrongFlag = true;
        state.results[state.qIndex] = 'wrong';
        addSessionMistake(entry);
        window.MPMStorage.addMistake(entry.unit.id, entry.pageIndex, q.id);
        showFeedback('💪 ' + (msg || '再試試看喔！'), 'try');
      },
      onCorrect: function () {
        window.MPMAudio.playCorrect();
        if (!state.currentWrongFlag) {
          state.results[state.qIndex] = 'done';
          if (isRetry) {
            window.MPMStorage.resolveMistake(entry.unit.id, q.id);
          }
        }
        showFeedback('🎉 太棒了！答對囉！', 'good');

        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn btn-success btn-lg';
        var isLast = state.qIndex + 1 >= state.queue.length;
        nextBtn.textContent = isLast ? '完成囉！➔' : '下一題 ➔';
        nextBtn.addEventListener('click', function () {
          window.MPMAudio.playTap();
          advanceQuestion();
        });
        nextRow.innerHTML = '';
        nextRow.appendChild(nextBtn);

        clearAdvanceTimer();
        state.advanceTimer = setTimeout(function () {
          advanceQuestion();
        }, 1250);
      }
    });

    wrap.appendChild(stage);
    appEl.innerHTML = '';
    appEl.appendChild(wrap);
  }

  function renderPageClear() {
    var card = document.createElement('section');
    card.className = 'celebrate-card';
    card.innerHTML =
      '<div class="celebrate-emoji">🎉</div>' +
      '<h2 class="celebrate-title">第 1 頁完成！</h2>' +
      '<p class="celebrate-sub">你好棒！繼續挑戰第 2 頁吧！</p>';

    var actions = document.createElement('div');
    actions.className = 'celebrate-actions';

    var goBtn = document.createElement('button');
    goBtn.type = 'button';
    goBtn.className = 'btn btn-primary btn-lg';
    goBtn.textContent = '前往第 2 頁 ➔';
    goBtn.addEventListener('click', function () {
      window.MPMAudio.playTap();
      startNextPage();
    });

    var homeBtn = document.createElement('button');
    homeBtn.type = 'button';
    homeBtn.className = 'btn btn-lg';
    homeBtn.textContent = '🏠 回首頁';
    homeBtn.addEventListener('click', function () {
      window.MPMAudio.playTap();
      goHome();
    });

    actions.appendChild(goBtn);
    actions.appendChild(homeBtn);
    card.appendChild(actions);

    appEl.innerHTML = '';
    appEl.appendChild(card);
  }

  function renderUnitDone() {
    var count = state.sessionMistakes.length;
    var unit = findUnit(state.unitId);
    var card = document.createElement('section');
    card.className = 'celebrate-card';

    if (count > 0) {
      card.innerHTML =
        '<div class="celebrate-emoji">🌟</div>' +
        '<div class="celebrate-stars">⭐⭐☆</div>' +
        '<h2 class="celebrate-title">2 頁都完成囉！</h2>' +
        '<p class="celebrate-sub">我們來挑戰「錯題重練關」（' + count + ' 題）！</p>';

      var actions = document.createElement('div');
      actions.className = 'celebrate-actions';

      var retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'btn btn-danger btn-lg';
      retryBtn.textContent = '💪 開始錯題重練';
      retryBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        startRetry(state.sessionMistakes.slice(), 'retry', state.unitId);
      });

      var homeBtn = document.createElement('button');
      homeBtn.type = 'button';
      homeBtn.className = 'btn btn-lg';
      homeBtn.textContent = '🏠 回首頁';
      homeBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        goHome();
      });

      actions.appendChild(retryBtn);
      actions.appendChild(homeBtn);
      card.appendChild(actions);
    } else {
      card.innerHTML =
        '<div class="celebrate-emoji">🏆</div>' +
        '<div class="celebrate-stars">⭐⭐⭐</div>' +
        '<h2 class="celebrate-title">太厲害了！全部答對！</h2>' +
        '<p class="celebrate-sub">' + (unit ? unit.title : '') + ' 滿分過關！</p>';

      var actionsOk = document.createElement('div');
      actionsOk.className = 'celebrate-actions';

      var replayBtn = document.createElement('button');
      replayBtn.type = 'button';
      replayBtn.className = 'btn btn-teal btn-lg';
      replayBtn.textContent = '🔄 回去再玩';
      replayBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        startUnit(state.unitId);
      });

      var homeBtnOk = document.createElement('button');
      homeBtnOk.type = 'button';
      homeBtnOk.className = 'btn btn-primary btn-lg';
      homeBtnOk.textContent = '🏠 回首頁';
      homeBtnOk.addEventListener('click', function () {
        window.MPMAudio.playTap();
        goHome();
      });

      actionsOk.appendChild(replayBtn);
      actionsOk.appendChild(homeBtnOk);
      card.appendChild(actionsOk);
    }

    appEl.innerHTML = '';
    appEl.appendChild(card);
  }

  function renderRetryDone() {
    var remaining = state.sessionMistakes.length;
    var card = document.createElement('section');
    card.className = 'celebrate-card';
    var actions = document.createElement('div');
    actions.className = 'celebrate-actions';

    if (remaining > 0) {
      card.innerHTML =
        '<div class="celebrate-emoji">💪</div>' +
        '<h2 class="celebrate-title">還有 ' + remaining + ' 題再挑戰一次！</h2>' +
        '<p class="celebrate-sub">再試一次一定會更棒喔！</p>';

      var againBtn = document.createElement('button');
      againBtn.type = 'button';
      againBtn.className = 'btn btn-danger btn-lg';
      againBtn.textContent = '💪 再挑戰這 ' + remaining + ' 題';
      againBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        startRetry(state.sessionMistakes.slice(), state.mode, state.unitId);
      });
      actions.appendChild(againBtn);
    } else {
      card.innerHTML =
        '<div class="celebrate-emoji">🏆</div>' +
        '<div class="celebrate-stars">⭐⭐⭐</div>' +
        '<h2 class="celebrate-title">錯題全部打敗了！</h2>' +
        '<p class="celebrate-sub">你超級厲害！</p>';

      if (state.unitId) {
        var replayBtn = document.createElement('button');
        replayBtn.type = 'button';
        replayBtn.className = 'btn btn-teal btn-lg';
        replayBtn.textContent = '🔄 回去再玩';
        replayBtn.addEventListener('click', function () {
          window.MPMAudio.playTap();
          startUnit(state.unitId);
        });
        actions.appendChild(replayBtn);
      }
    }

    var homeBtn = document.createElement('button');
    homeBtn.type = 'button';
    homeBtn.className = 'btn btn-primary btn-lg';
    homeBtn.textContent = '🏠 回首頁';
    homeBtn.addEventListener('click', function () {
      window.MPMAudio.playTap();
      goHome();
    });
    actions.appendChild(homeBtn);
    card.appendChild(actions);

    appEl.innerHTML = '';
    appEl.appendChild(card);
  }

  function renderMistakes() {
    var list = window.MPMStorage.getMistakes().filter(function (m) {
      return Boolean(findQuestion(m.unitId, m.questionId));
    });

    var wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '14px';

    var header = document.createElement('div');
    header.className = 'mistake-header';

    var homeBtn = document.createElement('button');
    homeBtn.type = 'button';
    homeBtn.className = 'icon-btn wide';
    homeBtn.textContent = '🏠 首頁';
    homeBtn.addEventListener('click', function () {
      window.MPMAudio.playTap();
      goHome();
    });

    var title = document.createElement('h1');
    title.className = 'mistake-title';
    title.textContent = '📓 我的錯題本（' + list.length + ' 題）';

    header.appendChild(homeBtn);
    header.appendChild(title);

    if (list.length > 0) {
      var retryAllBtn = document.createElement('button');
      retryAllBtn.type = 'button';
      retryAllBtn.className = 'btn btn-danger';
      retryAllBtn.textContent = '💪 全部重練';
      retryAllBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        startRetry(list, 'bank-retry', null);
      });
      header.appendChild(retryAllBtn);
    }

    wrap.appendChild(header);

    if (!list.length) {
      var empty = document.createElement('section');
      empty.className = 'celebrate-card';
      empty.innerHTML =
        '<div class="celebrate-emoji">🎉</div>' +
        '<h2 class="celebrate-title">目前沒有錯題喔！</h2>' +
        '<p class="celebrate-sub">超棒的！去玩新單元吧！</p>';
      var backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'btn btn-primary btn-lg';
      backBtn.textContent = '🏠 回首頁玩遊戲';
      backBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        goHome();
      });
      empty.appendChild(backBtn);
      wrap.appendChild(empty);
      appEl.innerHTML = '';
      appEl.appendChild(wrap);
      return;
    }

    // Group by unit
    var groups = {};
    list.forEach(function (m) {
      if (!groups[m.unitId]) groups[m.unitId] = [];
      groups[m.unitId].push(m);
    });

    Object.keys(groups).forEach(function (unitId) {
      var unit = findUnit(unitId);
      var items = groups[unitId];
      if (!unit) return;

      var groupCard = document.createElement('section');
      groupCard.className = 'mistake-group';

      var gHead = document.createElement('div');
      gHead.className = 'mistake-group-head';
      gHead.innerHTML = '<div class="mistake-group-name">' + (unit.category === 'exam' ? '🏆 試卷 ' : '📝 單元 ') + unit.number + '：' + unit.title + '（' + items.length + ' 題）</div>';

      var gBtn = document.createElement('button');
      gBtn.type = 'button';
      gBtn.className = 'btn btn-danger';
      gBtn.textContent = '💪 重練這一關';
      gBtn.addEventListener('click', function () {
        window.MPMAudio.playTap();
        startRetry(items, 'bank-retry', unitId);
      });
      gHead.appendChild(gBtn);
      groupCard.appendChild(gHead);

      var mList = document.createElement('div');
      mList.className = 'mistake-list';
      items.forEach(function (m) {
        var found = findQuestion(m.unitId, m.questionId);
        if (!found) return;
        var itemCard = document.createElement('div');
        itemCard.className = 'mistake-item';
        var miniSvgs = '';
        if (found.question.options && found.question.options.some(function (o) { return Boolean(o.svg); })) {
          miniSvgs = '<div class="mistake-mini-svgs">' +
            found.question.options.slice(0, 4).map(function (o) { return o.svg || ''; }).join('') +
          '</div>';
        } else if (found.question.sceneSvg || found.question.svg) {
          miniSvgs = '<div class="mistake-mini-svgs">' + (found.question.sceneSvg || found.question.svg) + '</div>';
        }
        itemCard.innerHTML =
          '<div class="mistake-item-meta">' +
            '<span>第 ' + (m.pageIndex + 1) + ' 頁</span>' +
            '<span>錯過 ' + (m.wrongCount || 1) + ' 次</span>' +
          '</div>' +
          '<div class="mistake-item-prompt">' + found.question.prompt + '</div>' +
          miniSvgs;
        mList.appendChild(itemCard);
      });
      groupCard.appendChild(mList);
      wrap.appendChild(groupCard);
    });

    appEl.innerHTML = '';
    appEl.appendChild(wrap);
  }

  function render() {
    if (state.view === 'home') {
      renderHome();
    } else if (state.view === 'play') {
      renderPlay();
    } else if (state.view === 'page-clear') {
      renderPageClear();
    } else if (state.view === 'unit-done') {
      renderUnitDone();
    } else if (state.view === 'retry-done') {
      renderRetryDone();
    } else if (state.view === 'mistakes') {
      renderMistakes();
    } else {
      renderHome();
    }
  }

  loadRegistryScripts(function () {
    render();
  });
})();
