(function() {
  const paper = window[window._FULLMOCK_KEY || 'class10ScienceFullMock1'] || window.class10ScienceFullMock1 || {};
  const sections = paper.sections || [];
  const root = document.getElementById('fullmock-root');
  if (!root) return;

  root.innerHTML = '<h1>' + (paper.title || 'Full Mock Paper') + '</h1>'
    + '<p><em>' + (paper.disclaimer || '') + '</em></p>'
    + '<p><strong>Total Marks:</strong> ' + (paper.totalMarks || 80) + ' | <strong>Time:</strong> ' + (paper.durationMinutes || 180) + ' minutes</p>'
    + '<button type="button" id="fm_start" style="padding:10px 18px;font-size:16px;cursor:pointer;">Start Paper</button>'
    + '<div id="fm_timer" style="font-weight:bold;margin:10px 0;"></div>'
    + '<div id="fm_body"></div>';

  const startBtn = document.getElementById('fm_start');
  const timerEl = document.getElementById('fm_timer');
  const bodyEl = document.getElementById('fm_body');
  let timeLeft = (paper.durationMinutes || 180) * 60;
  let timerId = null;

  function renderPaper() {
    let html = '';
    sections.forEach(function(sec) {
      html += '<div class="section-card" style="margin-bottom:24px;">';
      html += '<h2>' + sec.name + '</h2>';
      sec.questions.forEach(function(q, i) {
        const n = i + 1;
        if (q.type === 'mcq' || q.type === 'assertionReason') {
          const qText = q.type === 'assertionReason'
            ? ('<strong>Assertion (A):</strong> ' + q.assertion + '<br><strong>Reason (R):</strong> ' + q.reason)
            : q.question;
          html += '<div class="quiz-item" data-type="' + q.type + '" data-sec="' + sec.id + '" data-qi="' + i + '">';
          html += '<p class="question"><strong>' + n + '.</strong> ' + qText + ' <em>(' + q.marks + ' mark)</em></p>';
          if (q.diagramSvg) html += '<div class="diagram-wrap" style="margin:10px 0;">' + q.diagramSvg + '</div>';
          html += '<div class="quiz-options">';
          q.options.forEach(function(opt, oi) {
            html += '<button type="button" class="mcq-option" data-index="' + oi + '">' + opt + '</button>';
          });
          html += '</div><div class="fill-result"></div></div>';
        } else if (q.type === 'caseBased') {
          html += '<div class="quiz-item">';
          html += '<p class="question"><strong>' + n + '.</strong> Case Study <em>(' + q.marks + ' marks)</em></p>';
          html += '<p><strong>Passage:</strong> ' + q.passage + '</p>';
          if (q.diagramSvg) html += '<div class="diagram-wrap" style="margin:10px 0;">' + q.diagramSvg + '</div>';
          q.questions.forEach(function(sq, si) {
            html += '<p>' + (si + 1) + ') ' + sq + '</p>';
          });
          html += '<div class="model-ans" style="display:none;white-space:pre-line;margin-top:8px;border-top:1px solid #333;padding-top:8px;"></div>';
          html += '<input type="hidden" class="q-answer" value="' + (q.answer||'').replace(/"/g,'&quot;') + '"></div>';
        } else {
          html += '<div class="quiz-item">';
          html += '<p class="question"><strong>' + n + '.</strong> ' + q.question + ' <em>(' + q.marks + ' marks)</em></p>';
          if (q.diagramSvg) html += '<div class="diagram-wrap" style="margin:10px 0;">' + q.diagramSvg + '</div>';
          html += '<div class="model-ans" style="display:none;white-space:pre-line;margin-top:8px;border-top:1px solid #333;padding-top:8px;"></div>';
          html += '<input type="hidden" class="q-answer" value="' + (q.answer||'').replace(/"/g,'&quot;') + '"></div>';
        }
      });
      html += '</div>';
    });
    html += '<button type="button" id="fm_submit" style="padding:10px 18px;font-size:16px;cursor:pointer;">Submit Paper</button>';
    bodyEl.innerHTML = html;

    // model answers revealed on submit only

    bodyEl.querySelectorAll('.mcq-option').forEach(function(btn) {
      btn.addEventListener('click', function() {
        const item = btn.closest('.quiz-item');
        item.querySelectorAll('.mcq-option').forEach(function(b){ b.classList.remove('selected'); });
        btn.classList.add('selected');
      });
    });

    document.getElementById('fm_submit').addEventListener('click', function() {
      if (timerId) clearInterval(timerId);
      let autoScore = 0;
      bodyEl.querySelectorAll('.quiz-item[data-type]').forEach(function(item) {
        const secId = item.dataset.sec;
        const qi = parseInt(item.dataset.qi, 10);
        const sec = sections.find(function(s){ return s.id === secId; });
        const q = sec.questions[qi];
        const selBtn = item.querySelector('.mcq-option.selected');
        const selIdx = selBtn ? parseInt(selBtn.dataset.index, 10) : -1;
        item.querySelectorAll('.mcq-option').forEach(function(b) {
          const oi = parseInt(b.dataset.index, 10);
          if (oi === q.correct) b.classList.add('correct');
          else if (oi === selIdx) b.classList.add('wrong');
          b.disabled = true;
        });
        const fb = item.querySelector('.fill-result');
        if (selIdx === q.correct) { autoScore += q.marks; fb.className='fill-result correct'; fb.textContent='✅ Correct! ' + (q.explanation||''); }
        else { fb.className='fill-result wrong'; fb.textContent='❌ Wrong. ' + (q.explanation||''); }
      });
      // reveal subjective model answers
      bodyEl.querySelectorAll('.model-ans').forEach(function(box) {
        const hidden = box.nextElementSibling;
        if (hidden && hidden.classList.contains('q-answer')) {
          box.innerHTML = '<strong style="color:#4fd37a;">Model Answer:</strong><br>' + (hidden.value || '').replace(/\n/g, '<br>');
        }
        box.style.display = 'block';
        box.style.background = 'rgba(79,211,122,0.12)';
        box.style.borderLeft = '4px solid #4fd37a';
        box.style.padding = '10px 12px';
        box.style.borderRadius = '6px';
        box.style.marginTop = '8px';
        box.style.color = '#e6e6e6';
      });
      timerEl.textContent = 'Auto-scored (MCQ + AR) marks: ' + autoScore + ' (check subjective answers with model answers)';
    });
  }

  startBtn.addEventListener('click', function() {
    startBtn.style.display = 'none';
    timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0');
    timerId = setInterval(function() {
      timeLeft--;
      timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0');
      if (timeLeft <= 0) clearInterval(timerId);
    }, 1000);
    renderPaper();
  });
})();
