(function () {
  'use strict';

  var appEl = document.getElementById('review-app');
  var toastEl = document.getElementById('copy-toast');
  var toastTimer = null;

  // 只讀對照表：嚴禁修改既有單元檔，因此於審題頁維護對應原圖路徑
  var SOURCE_PHOTO_MAP = {
    'practice-01': ['練習卷/IMG_7401 2.jpeg', '練習卷/IMG_7402 2.jpeg'],
    'practice-02': ['練習卷/IMG_7403.jpeg', '練習卷/IMG_7404.jpeg'],
    'practice-03': ['練習卷/IMG_7405 2.jpeg', '練習卷/IMG_7406 2.jpeg'],
    'practice-04': ['練習卷/IMG_7407 2.jpeg', '練習卷/IMG_7408 2.jpeg'],
    'practice-05': ['練習卷/IMG_7409 2.jpeg', '練習卷/IMG_7410 2.jpeg'],
    'practice-06': ['練習卷/IMG_7412 2.jpeg', '練習卷/IMG_7413 2.jpeg'],
    'practice-07': ['練習卷/單元7.1.jpeg', '練習卷/單元7.2.jpeg'],
    'practice-08': ['練習卷/單元8.1.jpeg', '練習卷/單元8.2.jpeg'],
    'practice-09': ['練習卷/單元9.1.jpeg', '練習卷/單元9.2.jpeg'],
    'practice-10': ['練習卷/單元10.1.jpeg', '練習卷/單元10.2.jpeg'],
    'practice-11': ['練習卷/單元11.1.jpeg', '練習卷/單元11.2.peg.jpeg'],
    'practice-12': ['練習卷/單元12.1.jpeg', '練習卷/單元12.2jpeg.jpeg'],
    'practice-13': ['練習卷/單元13.1.jpeg', '練習卷/單元13.2.jpeg']
  };

  var TYPE_LABELS = {
    'choice': '單選打標',
    'dual-mark': '雙圖各打 ✓/✗',
    'rank-order': '排序 1..N',
    'numpad': '數字鍵盤',
    'seq-fill': '數列填空',
    'drag-match': '拖曳配對',
    'dpad': '方向鍵',
    'dot-grid': '點陣連線'
  };

  var viewState = {
    category: 'all', // all | practice | exam
    unitId: 'all',   // all | <unit.id>
    openPhotos: {},  // `${unitId}::p${pageIndex}` -> boolean
    rotations: {}    // `${unitId}::p${pageIndex}` -> 0 | 90 | 180 | 270
  };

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

  function unitCode(unit) {
    return (unit.category === 'exam' ? 'E' : 'D') + unit.number;
  }

  function questionCode(unit, pageIndex, qIndex) {
    return unitCode(unit) + '-P' + (pageIndex + 1) + '-Q' + (qIndex + 1);
  }

  function getSourcePhoto(unit, pageIndex) {
    var page = unit.pages && unit.pages[pageIndex];
    if (page && page.sourcePhoto) return page.sourcePhoto;
    if (unit.sourcePhotos && unit.sourcePhotos[pageIndex]) return unit.sourcePhotos[pageIndex];
    var mapped = SOURCE_PHOTO_MAP[unit.id];
    if (mapped && mapped[pageIndex]) return mapped[pageIndex];
    return null;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 1800);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyQuestionCode(code, btn) {
    function onSuccess() {
      btn.classList.add('copied');
      btn.textContent = '✓ 已複製';
      showToast('已複製題號：' + code);
      setTimeout(function () {
        btn.classList.remove('copied');
        btn.textContent = '📋 複製題號';
      }, 1500);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).then(onSuccess).catch(function () {
        if (fallbackCopy(code)) {
          onSuccess();
        } else {
          showToast('請手動選取：' + code);
        }
      });
    } else if (fallbackCopy(code)) {
      onSuccess();
    } else {
      showToast('請手動選取：' + code);
    }
  }

  function layoutRotatedImage(stage, img, viewport, angle) {
    if (!img.naturalWidth || !img.naturalHeight) return;
    var availW = Math.max(220, (viewport.clientWidth || 320) - 24);
    var rotated = angle % 180 !== 0;
    var natW = img.naturalWidth;
    var natH = img.naturalHeight;
    var dispW = rotated ? natH : natW;
    var dispH = rotated ? natW : natH;
    var maxH = 680;
    var scale = Math.min(availW / dispW, maxH / dispH, 1);
    var imgW = Math.round(natW * scale);
    var imgH = Math.round(natH * scale);
    var boxW = Math.round(dispW * scale);
    var boxH = Math.round(dispH * scale);

    stage.style.width = boxW + 'px';
    stage.style.height = boxH + 'px';
    img.style.width = imgW + 'px';
    img.style.height = imgH + 'px';
    img.style.transform = 'translate(-50%, -50%) rotate(' + angle + 'deg)';
  }

  function buildMiniBox(label, svgHtml, extraClass) {
    var box = document.createElement('div');
    box.className = 'mini-box' + (extraClass ? ' ' + extraClass : '');
    var lbl = document.createElement('div');
    lbl.className = 'mini-box-label';
    lbl.textContent = label;
    var wrap = document.createElement('div');
    wrap.className = 'mini-svg-wrap';
    wrap.innerHTML = svgHtml;
    box.appendChild(lbl);
    box.appendChild(wrap);
    return box;
  }

  function renderQuestionBody(card, q) {
    var type = q.type || 'choice';

    // Example & Scene SVG previews
    var hasPreview = Boolean(q.exampleSvg || q.sceneSvg || (q.svg && (type === 'numpad' || type === 'seq-fill')));
    if (hasPreview) {
      var previewRow = document.createElement('div');
      previewRow.className = 'preview-row';
      if (q.exampleSvg) {
        previewRow.appendChild(buildMiniBox('例題圖', q.exampleSvg, 'is-example'));
      }
      if (q.sceneSvg) {
        previewRow.appendChild(buildMiniBox('題目圖景', q.sceneSvg, ''));
      } else if (q.svg && (type === 'numpad' || type === 'seq-fill')) {
        previewRow.appendChild(buildMiniBox('題目圖形', q.svg, ''));
      }
      card.appendChild(previewRow);
    }

    if (type === 'choice') {
      var mark = q.mark === '✗' ? '✗' : '✓';
      var ansSet = Array.isArray(q.answers) ? q.answers : [q.answer];
      var grid = document.createElement('div');
      grid.className = 'opt-grid';
      (q.options || []).forEach(function (opt) {
        var isAns = ansSet.indexOf(opt.id) >= 0;
        var optEl = document.createElement('div');
        optEl.className = 'opt-card' + (isAns ? ' is-answer' : '');
        if (opt.svg) {
          var s = document.createElement('div');
          s.className = 'opt-svg';
          s.innerHTML = opt.svg;
          optEl.appendChild(s);
        } else if (opt.text) {
          var t = document.createElement('div');
          t.className = 'opt-text';
          t.textContent = opt.text;
          optEl.appendChild(t);
        }
        if (opt.label) {
          var l = document.createElement('div');
          l.className = 'opt-label';
          l.textContent = opt.label;
          optEl.appendChild(l);
        }
        if (isAns) {
          var pill = document.createElement('span');
          pill.className = 'ans-pill' + (mark === '✗' ? ' cross' : '');
          pill.textContent = mark + ' 標準答案';
          optEl.appendChild(pill);
        }
        grid.appendChild(optEl);
      });
      card.appendChild(grid);
      return;
    }

    if (type === 'dual-mark') {
      var dGrid = document.createElement('div');
      dGrid.className = 'opt-grid';
      (q.options || []).forEach(function (opt) {
        var ansMark = (q.answers && q.answers[opt.id]) || '';
        var optEl = document.createElement('div');
        optEl.className = 'opt-card is-answer';
        if (opt.svg) {
          var s = document.createElement('div');
          s.className = 'opt-svg';
          s.innerHTML = opt.svg;
          optEl.appendChild(s);
        }
        if (opt.label) {
          var l = document.createElement('div');
          l.className = 'opt-label';
          l.textContent = opt.label;
          optEl.appendChild(l);
        }
        var pill = document.createElement('span');
        pill.className = 'ans-pill' + (ansMark === '✗' ? ' cross' : '');
        pill.textContent = '標準答案：' + ansMark;
        optEl.appendChild(pill);
        dGrid.appendChild(optEl);
      });
      card.appendChild(dGrid);
      return;
    }

    if (type === 'rank-order') {
      var rGrid = document.createElement('div');
      rGrid.className = 'opt-grid' + (q.layout === 'rows' ? ' is-rows' : '');
      (q.options || []).forEach(function (opt) {
        var rank = q.answers ? q.answers[opt.id] : '';
        var optEl = document.createElement('div');
        optEl.className = 'opt-card is-answer';
        if (opt.svg) {
          var s = document.createElement('div');
          s.className = 'opt-svg';
          s.innerHTML = opt.svg;
          optEl.appendChild(s);
        }
        var metaWrap = document.createElement('div');
        metaWrap.style.display = 'flex';
        metaWrap.style.flexDirection = 'column';
        metaWrap.style.alignItems = 'center';
        metaWrap.style.gap = '4px';
        if (opt.label) {
          var l = document.createElement('div');
          l.className = 'opt-label';
          l.textContent = opt.label;
          metaWrap.appendChild(l);
        }
        var pill = document.createElement('span');
        pill.className = 'ans-pill';
        pill.textContent = '第 ' + rank;
        metaWrap.appendChild(pill);
        optEl.appendChild(metaWrap);
        rGrid.appendChild(optEl);
      });
      card.appendChild(rGrid);
      return;
    }

    if (type === 'numpad') {
      var ansBar = document.createElement('div');
      ansBar.className = 'ans-banner';
      ansBar.innerHTML = '<span>✓ 標準答案</span><span class="ans-banner-val">' + String(q.answer) + '</span>';
      card.appendChild(ansBar);
      return;
    }

    if (type === 'seq-fill') {
      var seqWrap = document.createElement('div');
      seqWrap.className = 'seq-preview';
      (q.items || []).forEach(function (item) {
        if (item.arrow || item.sep) {
          var arr = document.createElement('span');
          arr.className = 'seq-arrow-mini';
          arr.textContent = item.arrow || item.sep;
          seqWrap.appendChild(arr);
          return;
        }
        var chip = document.createElement('span');
        if (item.blankId) {
          chip.className = 'seq-chip is-blank-ans';
          chip.innerHTML =
            (item.badgeSvg ? '<span class="seq-chip-svg">' + item.badgeSvg + '</span>' : (item.label ? '<span class="seq-chip-lbl">' + item.label + '</span>' : '')) +
            '<span>' + String(item.answer) + '</span>';
        } else {
          chip.className = 'seq-chip';
          if (item.badgeSvg) {
            chip.innerHTML = '<span class="seq-chip-svg">' + item.badgeSvg + '</span><span>' + (item.text || '') + '</span>';
          } else {
            chip.textContent = item.text || '';
          }
        }
        seqWrap.appendChild(chip);
      });
      card.appendChild(seqWrap);

      if (q.keypad && q.keypad.length) {
        var kp = document.createElement('div');
        kp.className = 'keypad-meta';
        kp.textContent = '內建鍵盤：' + q.keypad.join('、');
        card.appendChild(kp);
      }
      return;
    }

    if (type === 'drag-match') {
      var dMatchGrid = document.createElement('div');
      dMatchGrid.className = 'opt-grid';
      (q.targets || []).forEach(function (t) {
        var found = (q.items || []).find(function (i) { return i.id === t.accept; });
        var optEl = document.createElement('div');
        optEl.className = 'opt-card is-answer';
        if (t.svg) {
          var ts = document.createElement('div');
          ts.className = 'opt-svg';
          ts.innerHTML = t.svg;
          optEl.appendChild(ts);
        }
        if (t.label) {
          var tl = document.createElement('div');
          tl.className = 'opt-label';
          tl.textContent = t.label;
          optEl.appendChild(tl);
        }
        var pill = document.createElement('span');
        pill.className = 'ans-pill';
        pill.textContent = '→ ' + (found ? (found.label || found.id) : t.accept);
        optEl.appendChild(pill);
        if (found && found.svg) {
          var fs = document.createElement('div');
          fs.className = 'opt-svg';
          fs.innerHTML = found.svg;
          optEl.appendChild(fs);
        }
        dMatchGrid.appendChild(optEl);
      });
      card.appendChild(dMatchGrid);
      return;
    }

    if (type === 'dpad') {
      var dBar = document.createElement('div');
      dBar.className = 'ans-banner';
      dBar.textContent = '✓ 起點 (' + (q.start ? q.start.x + ',' + q.start.y : '') + ') → 終點 (' + (q.goal ? q.goal.x + ',' + q.goal.y : '') + ')';
      card.appendChild(dBar);
      return;
    }

    if (type === 'dot-grid') {
      var row = document.createElement('div');
      row.className = 'dot-review-row';
      var size = q.size || 3;
      (q.referenceGrids || []).forEach(function (ref, idx) {
        if (idx > 0) {
          var opPlus = document.createElement('span');
          opPlus.className = 'dot-review-op';
          opPlus.textContent = '+';
          row.appendChild(opPlus);
        }
        var refBox = document.createElement('div');
        refBox.className = 'dot-review-box';
        refBox.innerHTML = window.MPMWidgets && window.MPMWidgets.buildDotGridSvg
          ? window.MPMWidgets.buildDotGridSvg(size, ref.edges || [], {
              viewSize: 150,
              pad: size === 4 ? 20 : size === 3 ? 26 : 36,
              bg: ref.bg || q.canvasBg || '#fffdf7',
              border: ref.border || q.canvasBorder || '#64748b',
              lineColor: ref.color || q.lineColor || '#2563eb',
              strokeWidth: 5.5,
              dotR: 4.5
            })
          : '';
        row.appendChild(refBox);
      });
      var opEq = document.createElement('span');
      opEq.className = 'dot-review-op';
      opEq.textContent = (q.referenceGrids && q.referenceGrids.length > 1) ? '=' : '→';
      row.appendChild(opEq);

      var ansBox = document.createElement('div');
      ansBox.className = 'dot-review-box is-answer';
      ansBox.innerHTML = window.MPMWidgets && window.MPMWidgets.buildDotGridSvg
        ? window.MPMWidgets.buildDotGridSvg(size, q.answerEdges || [], {
            viewSize: 150,
            pad: size === 4 ? 20 : size === 3 ? 26 : 36,
            bg: '#eefcf2',
            border: '#2ea44f',
            lineColor: '#1f9d4c',
            strokeWidth: 6,
            dotR: 4.5
          })
        : '';
      row.appendChild(ansBox);
      card.appendChild(row);

      var meta = document.createElement('div');
      meta.className = 'keypad-meta';
      meta.textContent = size + '×' + size + ' 點陣｜標準答案共 ' + (q.answerEdges || []).length + ' 條原子線段：' + (q.answerEdges || []).join(', ');
      card.appendChild(meta);
    }
  }

  function renderQuestionCard(unit, pageIndex, qIndex, q) {
    var code = questionCode(unit, pageIndex, qIndex);
    var card = document.createElement('article');
    card.className = 'q-card';
    card.id = code;

    // Header
    var head = document.createElement('div');
    head.className = 'q-card-head';

    var idGroup = document.createElement('div');
    idGroup.className = 'q-id-group';
    var idBadge = document.createElement('span');
    idBadge.className = 'q-id-badge';
    idBadge.textContent = code;
    var typeBadge = document.createElement('span');
    typeBadge.className = 'q-type-badge';
    typeBadge.textContent = TYPE_LABELS[q.type || 'choice'] || (q.type || 'choice');
    idGroup.appendChild(idBadge);
    idGroup.appendChild(typeBadge);

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-id-btn';
    copyBtn.textContent = '📋 複製題號';
    copyBtn.addEventListener('click', function () {
      copyQuestionCode(code, copyBtn);
    });

    head.appendChild(idGroup);
    head.appendChild(copyBtn);
    card.appendChild(head);

    // Prompt
    var promptEl = document.createElement('h4');
    promptEl.className = 'q-prompt';
    promptEl.textContent = q.prompt || '';
    card.appendChild(promptEl);

    // Body (previews + options + green answers)
    renderQuestionBody(card, q);

    // Hint metadata
    var hints = [];
    if (q.speakText) {
      hints.push({ cls: '', label: '語音提示：', text: q.speakText });
    }
    if (q.firstHint) {
      hints.push({ cls: '', label: '排序提示：', text: '第 1 個選「' + q.firstHint + '」' });
    }
    if (q.wrongHint) {
      hints.push({ cls: 'warn', label: '答錯提示：', text: q.wrongHint });
    }
    if (hints.length) {
      var hBox = document.createElement('div');
      hBox.className = 'q-hints';
      hints.forEach(function (h) {
        var line = document.createElement('div');
        line.className = 'q-hint-line' + (h.cls ? ' ' + h.cls : '');
        line.innerHTML = '<b>' + h.label + '</b>';
        line.appendChild(document.createTextNode(h.text));
        hBox.appendChild(line);
      });
      card.appendChild(hBox);
    }

    return card;
  }

  function renderPhotoDrawer(photoKey, photoPath) {
    var drawer = document.createElement('div');
    drawer.className = 'photo-drawer';

    var bar = document.createElement('div');
    bar.className = 'photo-drawer-bar';

    var pathLbl = document.createElement('span');
    pathLbl.className = 'photo-path-label';
    pathLbl.textContent = '原圖：' + photoPath;

    var rotateBtn = document.createElement('button');
    rotateBtn.type = 'button';
    rotateBtn.className = 'photo-rotate-btn';

    bar.appendChild(pathLbl);
    bar.appendChild(rotateBtn);
    drawer.appendChild(bar);

    var viewport = document.createElement('div');
    viewport.className = 'photo-viewport';

    var stage = document.createElement('div');
    stage.className = 'photo-stage';

    var img = document.createElement('img');
    img.alt = '原始考卷照片：' + photoPath;

    function getAngle() {
      return typeof viewState.rotations[photoKey] === 'number' ? viewState.rotations[photoKey] : 90;
    }

    function updateRotateLabel() {
      rotateBtn.textContent = '↻ 旋轉 90°（目前 ' + getAngle() + '°）';
    }

    updateRotateLabel();

    img.addEventListener('load', function () {
      layoutRotatedImage(stage, img, viewport, getAngle());
    });

    img.addEventListener('error', function () {
      viewport.innerHTML = '<div class="photo-missing">僅本機預覽可對照原圖（公開網站已隱藏原始照片）</div>';
      rotateBtn.style.display = 'none';
    });

    rotateBtn.addEventListener('click', function () {
      var next = (getAngle() + 90) % 360;
      viewState.rotations[photoKey] = next;
      updateRotateLabel();
      layoutRotatedImage(stage, img, viewport, next);
    });

    stage.appendChild(img);
    viewport.appendChild(stage);
    drawer.appendChild(viewport);

    img.src = encodeURI(photoPath);

    return drawer;
  }

  function render() {
    var allUnits = (window.MPM && window.MPM.units) || [];
    var practiceUnits = allUnits.filter(function (u) { return u.category === 'practice'; });
    var examUnits = allUnits.filter(function (u) { return u.category === 'exam'; });

    var catFiltered = allUnits.filter(function (u) {
      if (viewState.category === 'all') return true;
      return u.category === viewState.category;
    });

    var shownUnits = catFiltered.filter(function (u) {
      if (viewState.unitId === 'all') return true;
      return u.id === viewState.unitId;
    });

    var totalPages = 0;
    var totalQuestions = 0;
    allUnits.forEach(function (u) {
      (u.pages || []).forEach(function (p) {
        totalPages += 1;
        totalQuestions += (p.questions || []).length;
      });
    });

    var frag = document.createDocumentFragment();

    // Sticky Top Bar
    var topbar = document.createElement('header');
    topbar.className = 'review-topbar';

    var headRow = document.createElement('div');
    headRow.className = 'review-head-row';

    var titleGroup = document.createElement('div');
    titleGroup.className = 'review-title-group';
    var h1 = document.createElement('h1');
    h1.className = 'review-title';
    h1.textContent = '📋 家長審題總覽';
    var stats = document.createElement('div');
    stats.className = 'review-stats';
    stats.textContent = '共 ' + allUnits.length + ' 單元・' + totalPages + ' 頁・' + totalQuestions + ' 題（唯讀模式，不影響遊戲進度）';
    titleGroup.appendChild(h1);
    titleGroup.appendChild(stats);

    var backLink = document.createElement('a');
    backLink.className = 'back-game-link';
    backLink.href = 'index.html';
    backLink.textContent = '🎮 回到遊戲';

    headRow.appendChild(titleGroup);
    headRow.appendChild(backLink);
    topbar.appendChild(headRow);

    // Category Filter Row
    var catRow = document.createElement('div');
    catRow.className = 'filter-row';
    [
      { id: 'all', label: '全部 (' + allUnits.length + ')', cls: '' },
      { id: 'practice', label: '📝 練習卷 (' + practiceUnits.length + ')', cls: 'practice' },
      { id: 'exam', label: '🏆 試卷 (' + examUnits.length + ')', cls: 'exam' }
    ].forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill' + (c.cls ? ' ' + c.cls : '') + (viewState.category === c.id ? ' active' : '');
      btn.textContent = c.label;
      btn.addEventListener('click', function () {
        viewState.category = c.id;
        viewState.unitId = 'all';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      catRow.appendChild(btn);
    });
    topbar.appendChild(catRow);

    // Unit Quick Filter Row
    if (catFiltered.length > 0) {
      var unitRow = document.createElement('div');
      unitRow.className = 'filter-row';

      var allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'unit-pill' + (viewState.unitId === 'all' ? ' active' : '');
      allBtn.textContent = '全部單元';
      allBtn.addEventListener('click', function () {
        viewState.unitId = 'all';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      unitRow.appendChild(allBtn);

      catFiltered.forEach(function (u) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'unit-pill' + (viewState.unitId === u.id ? ' active' : '');
        btn.textContent = unitCode(u) + ' ' + u.title;
        btn.addEventListener('click', function () {
          viewState.unitId = u.id;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        unitRow.appendChild(btn);
      });
      topbar.appendChild(unitRow);
    }

    frag.appendChild(topbar);

    // Units List
    var stack = document.createElement('main');
    stack.className = 'units-stack';

    if (!shownUnits.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-review';
      empty.textContent = viewState.category === 'exam' ? '目前尚未新增試卷單元。' : '目前沒有符合條件的單元。';
      stack.appendChild(empty);
    } else {
      shownUnits.forEach(function (unit) {
        var isExam = unit.category === 'exam';
        var sec = document.createElement('section');
        sec.className = 'unit-section' + (isExam ? ' is-exam' : '');
        sec.id = 'unit-' + unit.id;

        var uHead = document.createElement('div');
        uHead.className = 'unit-section-head';
        var uLeft = document.createElement('div');
        uLeft.className = 'unit-head-left';
        uLeft.innerHTML =
          '<span class="unit-code-badge">' + unitCode(unit) + '</span>' +
          '<div>' +
            '<h2 class="unit-section-title">' + unit.title + '</h2>' +
            '<div class="unit-section-sub">' + (unit.subtitle || '') + '・' + (isExam ? '試卷' : '練習卷') + '</div>' +
          '</div>';
        uHead.appendChild(uLeft);
        sec.appendChild(uHead);

        (unit.pages || []).forEach(function (page, pIdx) {
          var pBlock = document.createElement('div');
          pBlock.className = 'page-block';

          var pHead = document.createElement('div');
          pHead.className = 'page-block-head';

          var qs = page.questions || [];
          var pTitle = document.createElement('h3');
          pTitle.className = 'page-block-title';
          pTitle.innerHTML = (page.title || ('第 ' + (pIdx + 1) + ' 頁')) + '<span class="page-count-tag">' + qs.length + ' 題</span>';
          pHead.appendChild(pTitle);

          var photoPath = getSourcePhoto(unit, pIdx);
          var photoKey = unit.id + '::p' + pIdx;
          var isOpen = Boolean(viewState.openPhotos[photoKey]);

          if (photoPath) {
            var toggleBtn = document.createElement('button');
            toggleBtn.type = 'button';
            toggleBtn.className = 'photo-toggle-btn' + (isOpen ? ' open' : '');
            toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            toggleBtn.textContent = isOpen ? '🙈 收合原圖' : '🖼️ 展開對照原圖';
            toggleBtn.addEventListener('click', function () {
              viewState.openPhotos[photoKey] = !viewState.openPhotos[photoKey];
              render();
            });
            pHead.appendChild(toggleBtn);
          }

          pBlock.appendChild(pHead);

          if (photoPath && isOpen) {
            pBlock.appendChild(renderPhotoDrawer(photoKey, photoPath));
          }

          var qGrid = document.createElement('div');
          qGrid.className = 'questions-grid';
          qs.forEach(function (q, qIdx) {
            qGrid.appendChild(renderQuestionCard(unit, pIdx, qIdx, q));
          });
          pBlock.appendChild(qGrid);
          sec.appendChild(pBlock);
        });

        stack.appendChild(sec);
      });
    }

    frag.appendChild(stack);
    appEl.innerHTML = '';
    appEl.appendChild(frag);
  }

  window.addEventListener('resize', function () {
    var stages = document.querySelectorAll('.photo-stage');
    stages.forEach(function (stage) {
      var img = stage.querySelector('img');
      var viewport = stage.parentElement;
      if (!img || !viewport || !img.naturalWidth) return;
      var m = (img.style.transform || '').match(/rotate\((\d+)deg\)/);
      var angle = m ? Number(m[1]) : 90;
      layoutRotatedImage(stage, img, viewport, angle);
    });
  });

  loadRegistryScripts(function () {
    render();
  });
})();
