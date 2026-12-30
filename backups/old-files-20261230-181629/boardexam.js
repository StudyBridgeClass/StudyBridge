(function () {
  const params = new URLSearchParams(window.location.search);
  const file = params.get('file');
  const key = params.get('key');
  if (!file || !key) {
    document.getElementById('bx-questions').innerHTML =
      '<div class="board-qcard"><p>Missing URL parameters. Use: boardexam.html?file=data/class10/board-maths.js&amp;key=class10BoardMaths</p></div>';
    return;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  function getPaper() {
    const p = window[key];
    if (!p) return null;
    // Support both { title, durationMinutes, sections:[...] } and { questions:[...] }
    if (Array.isArray(p.sections)) return p;
    return { title: p.title || key, durationMinutes: p.durationMinutes || 180, sections: [{ name: 'Questions', questions: p.questions || [] }] };
  }

  function flattenQuestions(paper) {
    const list = [];
    paper.sections.forEach((sec, si) => {
      (sec.questions || []).forEach((q, qi) => {
        const id = (si + 1) + '_' + (qi + 1);
        list.push({
          uid: id,
          secIndex: si,
          secName: sec.name || String.fromCharCode(65 + si),
          ...q
        });
      });
    });
    return list;
  }

  function loadState() {
    try { return JSON.parse(localStorage.getItem('sb_board_' + key) || '{}'); }
    catch { return {}; }
  }
  function saveState(st) {
    try { localStorage.setItem('sb_board_' + key, JSON.stringify(st)); } catch {}
  }

  loadScript(file).then(() => {
    const paper = getPaper();
    if (!paper) throw new Error('Paper object window.' + key + ' not found after loading ' + file);

    const questions = flattenQuestions(paper);
    let state = loadState(); // { answers: {uid: {selected, text, selfMarks, revealed, graded}}, timeLeft, paused }

    const totalMarks = questions.reduce((s, q) => s + (Number(q.marks) || 1), 0);
    const durationMin = Number(paper.durationMinutes) || 180;
    let timeLeft = typeof state.timeLeft === 'number' ? state.timeLeft : durationMin * 60;
    let paused = !!state.paused;

    document.title = 'StudyBridge — ' + (paper.title || key);
    document.getElementById('bx-title').textContent = paper.title || key;
    document.getElementById('bx-meta').textContent =
      'Total Marks: ' + totalMarks + ' • Time: ' + durationMin + ' min • Sections: ' + paper.sections.length;

    // Mobile sidebar toggle
    const sbToggle = document.getElementById('bx-sb-toggle');
    const sbEl = document.getElementById('bx-sidebar');
    if (sbToggle && sbEl) {
      sbToggle.addEventListener('click', () => sbEl.classList.toggle('open'));
    }

    // Tabs (top bar)
    const tabsEl = document.getElementById('bx-tabs');
    const tabs = paper.sections.map((sec, i) => ({
      index: i,
      label: (sec.name || ('Section ' + String.fromCharCode(65 + i))),
      shortLabel: 'Sec ' + String.fromCharCode(65 + i),
      marks: (sec.questions || []).reduce((s, q) => s + (Number(q.marks) || 1), 0)
    }));
    tabsEl.innerHTML = tabs.map(t =>
      `<button type="button" class="board-sec-tab" data-sec="${t.index}">${t.label} (${t.marks}M)</button>`
    ).join('');

    const questionsEl = document.getElementById('bx-questions');
    let activeSec = 0;

    function renderQuestions() {
      questionsEl.innerHTML = '';
      questions.filter(q => q.secIndex === activeSec).forEach(q => {
        const qState = (state.answers && state.answers[q.uid]) || {};
        const isMCQ = Array.isArray(q.options) && q.options.length > 0;
        const card = document.createElement('div');
        card.className = 'board-qcard';
        card.dataset.uid = q.uid;

        let bodyHtml = `<div class="board-qhead">
          <span class="board-qnum">Q ${q.uid.replace('_', '.')}</span>
          <span class="board-marks">${q.marks || 1} Mark${(q.marks || 1) > 1 ? 's' : ''}</span>
        </div>
        <div class="board-qtext">${escapeHtmlText(q.question || '')}</div>`;

        if (q.svg) bodyHtml += `<div class="board-svg">${q.svg}</div>`;

        if (isMCQ) {
          const correctIdx = Number(q.answer);
          bodyHtml += `<div class="board-opts">` + q.options.map((opt, oi) => {
            let cls = 'board-opt';
            if (qState.selected !== undefined) {
              if (oi === correctIdx) cls += ' correct';
              else if (oi === qState.selected) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-oi="${oi}" ${qState.selected !== undefined ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${escapeHtmlText(opt)}</button>`;
          }).join('') + `</div>`;
        } else {
          bodyHtml += `<div class="board-subj">
            <textarea placeholder="Write your answer here (saved automatically offline)...">${escapeHtmlText(qState.text || '')}</textarea>
            <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="board-btn secondary bx-reveal">Show Model Answer &amp; Marking Rubric</button>
            </div>
            <div class="board-rubric-box"></div>
            <div class="board-selfeval">
              <span style="color:#a8b8ae; font-size:0.88rem;">Self-evaluate marks:</span>
            </div>
          </div>`;
        }
        card.innerHTML = bodyHtml;
        questionsEl.appendChild(card);

        if (isMCQ) {
          card.querySelectorAll('.board-opt').forEach(btn => {
            btn.addEventListener('click', () => {
              if (qState.selected !== undefined) return;
              const oi = Number(btn.dataset.oi);
              const correctIdx = Number(q.answer);
              const earned = oi === correctIdx ? (Number(q.marks) || 1) : 0;
              card.querySelectorAll('.board-opt').forEach(b => {
                b.disabled = true;
                const bi = Number(b.dataset.oi);
                if (bi === correctIdx) b.classList.add('correct');
                else if (bi === oi) b.classList.add('wrong');
              });
              state.answers = state.answers || {};
              state.answers[q.uid] = { selected: oi, earned };
              saveState(state);
              updateProgress();
            });
          });
        } else {
          const ta = card.querySelector('textarea');
          const revealBtn = card.querySelector('.bx-reveal');
          const rubricBox = card.querySelector('.board-rubric-box');
          const selfEval = card.querySelector('.board-selfeval');

          ta.addEventListener('input', () => {
            state.answers = state.answers || {};
            state.answers[q.uid] = state.answers[q.uid] || {};
            state.answers[q.uid].text = ta.value;
            saveState(state);
            if (!qState.revealed && ta.value.trim().length >= 25) {
              revealBtn.disabled = false;
              revealBtn.style.opacity = '1';
            } else if (!qState.revealed) {
              revealBtn.disabled = true;
              revealBtn.style.opacity = '0.5';
            }
          });
          if (!qState.revealed) {
            revealBtn.disabled = true;
            revealBtn.style.opacity = '0.5';
            revealBtn.title = 'Write at least 25 characters first';
          }

          const rubricHtml =
            (q.modelAnswer ? '✅ Model Answer:\n' + q.modelAnswer : '') +
            (q.rubric ? '\n\n📋 Marking Rubric:\n' + (Array.isArray(q.rubric) ? q.rubric.join('\n') : q.rubric) : '');

          if (qState.revealed) {
            rubricBox.style.display = 'block';
            rubricBox.textContent = rubricHtml || 'No rubric provided.';
            selfEval.style.display = 'flex';
            revealBtn.disabled = true;
            revealBtn.textContent = 'Model Answer Shown';
          }

          revealBtn.addEventListener('click', () => {
            if (ta.value.trim().length < 25) return;
            rubricBox.style.display = 'block';
            rubricBox.textContent = rubricHtml || 'No rubric provided.';
            selfEval.style.display = 'flex';
            revealBtn.disabled = true;
            revealBtn.textContent = 'Model Answer Shown';
            state.answers = state.answers || {};
            state.answers[q.uid] = state.answers[q.uid] || {};
            state.answers[q.uid].revealed = true;
            saveState(state);
          });

          const maxM = Number(q.marks) || 1;
          const step = maxM >= 5 ? 1 : 0.5;
          for (let m = 0; m <= maxM; m += step) {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = m + '/' + maxM;
            if (qState.selfMarks === m) b.classList.add('chosen');
            b.addEventListener('click', () => {
              selfEval.querySelectorAll('button').forEach(x => x.classList.remove('chosen'));
              b.classList.add('chosen');
              state.answers = state.answers || {};
              state.answers[q.uid] = state.answers[q.uid] || {};
              state.answers[q.uid].selfMarks = m;
              state.answers[q.uid].earned = m;
              saveState(state);
              updateProgress();
            });
            selfEval.appendChild(b);
          }
        }
      });

      tabsEl.querySelectorAll('.board-sec-tab').forEach(tb => {
        tb.classList.toggle('active', Number(tb.dataset.sec) === activeSec);
        tb.onclick = () => { activeSec = Number(tb.dataset.sec); renderQuestions(); renderSidebar(); };
      });

      // Delegate question palette / section jump inside sidebar
      renderSidebar();
    }

    function renderSidebar() {
      const sbSec = document.getElementById('bx-sb-sections');
      const sbGrid = document.getElementById('bx-sb-qgrid');
      const sbProg = document.getElementById('bx-sb-progress');
      const sbFill = document.getElementById('bx-sb-fill');
      if (!sbSec || !sbGrid) return;

      const totalQ = questions.length;
      const attempted = questions.filter(q => {
        const a = (state.answers || {})[q.uid];
        return a && (a.selected !== undefined || typeof a.selfMarks === 'number' || (a.text && a.text.trim().length > 0));
      }).length;
      if (sbProg) sbProg.textContent = attempted + ' / ' + totalQ + ' attempted (' + (totalQ ? Math.round(attempted / totalQ * 100) : 0) + '%)';
      if (sbFill) sbFill.style.width = totalQ ? (attempted / totalQ * 100) + '%' : '0%';

      sbSec.innerHTML = tabs.map(t => {
        const secQs = questions.filter(q => q.secIndex === t.index);
        const secDone = secQs.filter(q => {
          const a = (state.answers || {})[q.uid];
          return a && (a.selected !== undefined || typeof a.selfMarks === 'number' || (a.text && a.text.trim().length > 0));
        }).length;
        return '<button type="button" class="bx-sb-sec' + (t.index === activeSec ? ' active' : '') + '" data-sec="' + t.index + '">' +
          '<span>' + t.shortLabel + ' <small>(' + secDone + '/' + secQs.length + ')</small></span>' +
          '<small>' + t.marks + 'M</small></button>';
      }).join('');

      sbSec.querySelectorAll('.bx-sb-sec').forEach(btn => {
        btn.onclick = () => {
          activeSec = Number(btn.dataset.sec);
          renderQuestions();
          const el = document.getElementById('bx-questions');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });

      const curQs = questions.filter(q => q.secIndex === activeSec);
      sbGrid.innerHTML = curQs.map(q => {
        const a = (state.answers || {})[q.uid] || {};
        const done = (a.selected !== undefined) || (typeof a.selfMarks === 'number') || (a.text && a.text.trim().length > 0);
        return '<button type="button" class="bx-qbtn' + (done ? ' done' : '') + '" data-uid="' + q.uid + '">' + q.uid.replace('_', '.') + '</button>';
      }).join('');

      sbGrid.querySelectorAll('.bx-qbtn').forEach(b => {
        b.onclick = () => {
          const card = document.querySelector('.board-qcard[data-uid="' + b.dataset.uid + '"]');
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };
      });
    }

    function escapeHtmlText(s) {
      const d = document.createElement('div');
      d.textContent = String(s);
      return d.innerHTML;
    }

    function updateProgress() {
      const ans = Object.values(state.answers || {});
      const done = ans.filter(a => (a.selected !== undefined) || (a.selfMarks !== undefined) || (a.text && a.text.trim().length > 0)).length;
      document.getElementById('bx-progress-text').textContent = done + ' / ' + questions.length + ' attempted';
      if (typeof renderSidebar === 'function') renderSidebar();
    }

    // Timer
    const timerEl = document.getElementById('bx-timer');
    const pauseBtn = document.getElementById('bx-pause');
    function fmt(t) {
      const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
      return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    function updateTimerUI() {
      timerEl.textContent = fmt(Math.max(0, timeLeft));
      timerEl.classList.toggle('warn', timeLeft <= 900 && timeLeft > 300);
      timerEl.classList.toggle('danger', timeLeft <= 300);
    }
    pauseBtn.onclick = () => {
      paused = !paused;
      pauseBtn.textContent = paused ? 'Resume' : 'Pause';
      state.paused = paused;
      saveState(state);
    };
    if (paused) pauseBtn.textContent = 'Resume';
    updateTimerUI();

    function flushTimer() {
      state.timeLeft = timeLeft;
      saveState(state);
    }
    window.addEventListener('beforeunload', flushTimer);
    document.addEventListener('visibilitychange', () => { if (document.hidden) flushTimer(); });

    setInterval(() => {
      if (paused) return;
      if (timeLeft > 0) {
        timeLeft--;
        state.timeLeft = timeLeft;
        if (timeLeft % 10 === 0) saveState(state);
        updateTimerUI();
      } else {
        if (!document.getElementById('bx-result').dataset.submitted) {
          submitPaper();
        }
      }
    }, 1000);

    function submitPaper() {
      const resEl = document.getElementById('bx-result');
      resEl.dataset.submitted = '1';
      paused = true;
      let totalEarned = 0;
      const secStats = paper.sections.map((sec, si) => {
        const qs = questions.filter(q => q.secIndex === si);
        const max = qs.reduce((s, q) => s + (Number(q.marks) || 1), 0);
        let earned = 0;
        qs.forEach(q => {
          const st = (state.answers || {})[q.uid] || {};
          if (Array.isArray(q.options) && q.options.length) {
            if (st.selected !== undefined && st.selected === Number(q.answer)) earned += (Number(q.marks) || 1);
          } else {
            if (typeof st.selfMarks === 'number') earned += st.selfMarks;
          }
        });
        totalEarned += earned;
        return { name: sec.name || ('Section ' + String.fromCharCode(65 + si)), earned, max };
      });
      const pct = totalMarks ? ((totalEarned / totalMarks) * 100).toFixed(1) : '0.0';
      resEl.style.display = 'block';
      resEl.innerHTML = `<h2 style="margin:0 0 6px; color:#4fd37a;">Board Paper Result</h2>
        <div class="board-score-big">${totalEarned} / ${totalMarks} <span style="font-size:1rem; color:#a8b8ae;">(${pct}%)</span></div>
        <table class="board-table">
          <thead><tr><th>Section</th><th>Marks Obtained</th><th>Max Marks</th></tr></thead>
          <tbody>${secStats.map(s => `<tr><td>${escapeHtmlText(s.name)}</td><td>${s.earned}</td><td>${s.max}</td></tr>`).join('')}</tbody>
        </table>
        <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="board-btn" id="bx-save-report">Save to Board Report Card</button>
          <button type="button" class="board-btn secondary" onclick="window.location.href='index.html'">Back to Dashboard</button>
        </div>`;
      resEl.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('bx-save-report').onclick = () => {
        let scores = {};
        try { scores = JSON.parse(localStorage.getItem('sb_board_scores') || '{}'); } catch {}
        scores[key] = { title: paper.title || key, earned: totalEarned, max: totalMarks, pct: Number(pct), date: new Date().toISOString() };
        try { localStorage.setItem('sb_board_scores', JSON.stringify(scores)); } catch {}
        alert('Saved to Report Card! Total: ' + totalEarned + '/' + totalMarks);
      };

      // Weak-section breakdown sorted by % lost
      const weak = secStats.slice().sort((a, b) => (a.max ? a.earned / a.max : 0) - (b.max ? b.earned / b.max : 0));
      const reviewBtn = document.createElement('button');
      reviewBtn.type = 'button';
      reviewBtn.className = 'board-btn secondary';
      reviewBtn.textContent = '🔍 Review Answers & Weak Areas';
      reviewBtn.style.marginTop = '12px';
      resEl.appendChild(reviewBtn);

      let reviewBox = null;
      reviewBtn.onclick = () => {
        if (reviewBox) { reviewBox.remove(); reviewBox = null; return; }
        reviewBox = document.createElement('div');
        reviewBox.className = 'board-qcard';
        reviewBox.style.marginTop = '16px';
        let html = '<h3 style="color:#4fd37a;margin-top:0;">Weak Section Priority</h3><ul style="color:#cfe3d6;">';
        weak.forEach(s => {
          const pctSec = s.max ? ((s.earned / s.max) * 100).toFixed(0) : 0;
          html += '<li>' + escapeHtmlText(s.name) + ' — ' + s.earned + '/' + s.max + ' (' + pctSec + '%)</li>';
        });
        html += '</ul><h3 style="color:#4fd37a;">Question-by-Question Review</h3>';
        questions.forEach(q => {
          const st = (state.answers || {})[q.uid] || {};
          const isMCQ = Array.isArray(q.options) && q.options.length;
          const correctIdx = Number(q.answer);
          let status = 'Not attempted';
          if (isMCQ && st.selected !== undefined) {
            status = st.selected === correctIdx ? '✅ Correct' : '❌ Wrong (you chose ' + String.fromCharCode(65 + st.selected) + ', correct ' + String.fromCharCode(65 + correctIdx) + ')';
          } else if (!isMCQ && typeof st.selfMarks === 'number') {
            status = 'Self-evaluated: ' + st.selfMarks + '/' + (q.marks || 1);
          }
          html += '<div style="border-top:1px solid #28362e;padding:10px 0;">' +
            '<div style="font-weight:700;color:#4fd37a;">Q ' + q.uid.replace('_', '.') + ' [' + (q.marks || 1) + 'M] — ' + status + '</div>' +
            '<div style="white-space:pre-line;margin:6px 0;">' + escapeHtmlText(q.question || '') + '</div>';
          if (isMCQ) {
            html += '<div style="color:#cfe3d6;">Correct answer: <b>' + String.fromCharCode(65 + correctIdx) + '. ' + escapeHtmlText(q.options[correctIdx]) + '</b></div>';
            if (q.explanation) html += '<div style="color:#a8b8ae;margin-top:4px;">Explanation: ' + escapeHtmlText(q.explanation) + '</div>';
          } else {
            if (q.modelAnswer) html += '<div style="white-space:pre-line;color:#cfe3d6;margin-top:6px;"><b>Model Answer:</b>\n' + escapeHtmlText(q.modelAnswer) + '</div>';
            if (q.rubric) html += '<div style="white-space:pre-line;color:#a8b8ae;margin-top:4px;"><b>Rubric:</b>\n' + escapeHtmlText(Array.isArray(q.rubric) ? q.rubric.join('\n') : q.rubric) + '</div>';
          }
          html += '</div>';
        });
        reviewBox.innerHTML = html;
        resEl.appendChild(reviewBox);
      };
    }

    document.getElementById('bx-submit').onclick = () => {
      if (confirm('Submit board paper now and calculate your score?')) submitPaper();
    };
    document.getElementById('bx-reset').onclick = () => {
      if (confirm('Reset all answers and timer for this paper?')) {
        localStorage.removeItem('sb_board_' + key);
        window.location.reload();
      }
    };

    renderQuestions();
    updateProgress();
  }).catch(err => {
    document.getElementById('bx-questions').innerHTML =
      `<div class="board-qcard"><p style="color:#ff8a8a;">Error loading board paper: ${err.message}</p></div>`;
  });
})();
