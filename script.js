(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);

  const strip = $('#strip');
  const slots = $('#slots');
  const btnResult = $('#btn-result');

  const MODES = {
    tarot: { deck: () => window.TAROT, need: 3, back: 'back-tarot', title: '마음 가는 카드 3장을 골라주세요' },
    astro: { deck: () => window.ASTRO, need: 1, back: 'back-astro', title: '별님이 전해줄 조언 카드<br>1장을 골라주세요' }
  };
  const POSITIONS = [
    { label: '① 지금의 나', lead: n => `지금 내담자님 마음에는 '${n}' 카드가 와 있어요.` },
    { label: '② 다가올 흐름', lead: n => `앞으로는 '${n}'의 기운이 다가오고 있어요.` },
    { label: '③ 애엄마의 한마디', lead: n => `애엄마가 '${n}' 카드로 꼭 전하고 싶은 말이에요.` }
  ];
  const CLOSING = '오늘 카드가 어떤 이야기를 해줬든, 내담자님은 이미 충분히 잘하고 계세요. 따뜻한 밥 꼭 챙겨 드시고, 오늘도 토닥토닥 💗';
  const CLOSING_ASTRO = '별님은 늘 같은 자리에서 내담자님을 비춰주고 있어요. 오늘 받은 조언 하나만 마음에 쏙 넣어두고, 편안한 하루 보내세요 🌙';

  const state = { mode: null, deck: [], picks: [], combo: false };   // combo: 타로 결과에 이어서 조언 카드를 뽑는 중

  /* ---------- 공통 ---------- */
  function show(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 프로필 사진이 없으면 캐릭터로 대체
  const img = $('#profile-img');
  const fallback = $('#profile-fallback');
  const useFallback = () => { img.hidden = true; fallback.removeAttribute('hidden'); };
  img.addEventListener('error', useFallback);
  if (img.complete && img.naturalWidth === 0) useFallback();

  /* ---------- 카드 고르기 ---------- */
  function startPick(mode, combo = false) {
    const m = MODES[mode];
    state.mode = mode;
    state.combo = combo;
    state.deck = shuffle(m.deck());   // 카드 내용은 메모리에만 — 화면에는 뒷면만 그림
    state.picks = [];

    $('#pick-title').innerHTML = combo ? '타로에 더해 별님 조언 카드<br>1장을 골라주세요' : m.title;
    $('#pick-back').textContent = combo ? '← 타로 결과로 돌아가기' : '← 처음으로';
    strip.className = 'strip deck-' + mode;
    btnResult.classList.toggle('astro', mode === 'astro');
    const frag = document.createDocumentFragment();
    state.deck.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pick-card ' + m.back;
      b.dataset.i = i;
      b.setAttribute('role', 'option');
      b.setAttribute('aria-label', `${i + 1}번째 카드`);
      b.setAttribute('aria-selected', 'false');
      frag.appendChild(b);
    });
    strip.replaceChildren(frag);

    slots.innerHTML = Array.from({ length: m.need }, (_, i) => `<div class="slot ${mode}">${i + 1}</div>`).join('');
    updatePickUI();
    show('screen-pick');
    requestAnimationFrame(() => {
      strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) / 2;
    });
  }

  function updatePickUI() {
    const need = MODES[state.mode].need;
    const n = state.picks.length;
    $('#pick-count').textContent = `${n} / ${need}`;
    strip.classList.toggle('full', n >= need);
    btnResult.hidden = n < need;
    strip.querySelectorAll('.pick-card').forEach(c => {
      const pos = state.picks.indexOf(+c.dataset.i);
      const on = pos >= 0;
      c.classList.toggle('selected', on);
      c.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) c.dataset.n = pos + 1; else delete c.dataset.n;
    });
    slots.querySelectorAll('.slot').forEach((s, i) => s.classList.toggle('filled', i < n));
  }

  function togglePick(card) {
    const i = +card.dataset.i;
    const pos = state.picks.indexOf(i);
    if (pos >= 0) {
      state.picks.splice(pos, 1);
    } else if (state.picks.length < MODES[state.mode].need) {
      state.picks.push(i);
    } else {
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
      return;
    }
    updatePickUI();
  }

  // 마우스 드래그로 넘기기 (터치는 기본 스크롤 사용)
  let drag = null;
  let moved = false;
  strip.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: strip.scrollLeft };
    moved = false;
  });
  window.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) > 6) { moved = true; strip.classList.add('dragging'); }
    if (moved) strip.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    drag = null;
    strip.classList.remove('dragging');
  });
  strip.addEventListener('click', e => {
    if (moved) { moved = false; return; }
    const card = e.target.closest('.pick-card');
    if (card) togglePick(card);
  });
  // 마우스 휠을 가로 스크롤로
  strip.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      strip.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });
  $$('[data-scroll]').forEach(b => b.addEventListener('click', () => {
    strip.scrollBy({ left: +b.dataset.scroll * strip.clientWidth * 0.6, behavior: 'smooth' });
  }));

  /* ---------- 결과 ---------- */
  const flipHTML = (backClass, cardSvg, big) =>
    `<div class="flip${big ? ' big' : ''}"><div class="flip-inner"><div class="face back ${backClass}"></div><div class="face front">${cardSvg}</div></div></div>`;

  function showTarot() {
    const cards = state.picks.map(i => state.deck[i]);
    $('#tarot-results').innerHTML = cards.map((c, k) => `
      <article class="result-card">
        ${flipHTML('back-tarot', c.svg())}
        <div class="rc-text">
          <span class="badge">${POSITIONS[k].label}</span>
          <h3>${c.name}</h3>
          <p class="lead">${POSITIONS[k].lead(c.name)}</p>
          <p class="reading">${c.reading}</p>
        </div>
      </article>`).join('');
    const closing = $('#tarot-closing');
    const offer = $('#advice-offer');
    closing.classList.remove('show');
    closing.innerHTML = `${CLOSING}<span class="sign">— 애엄마 드림</span>`;
    offer.hidden = true;
    $('#tarot-advice').hidden = true;
    $('#tarot-advice-body').innerHTML = '';
    show('screen-tarot');

    const items = $$('#tarot-results .result-card');
    items.forEach((el, k) => {
      setTimeout(() => {
        el.querySelector('.flip').classList.add('flipped');
        el.classList.add('revealed');
      }, 600 + k * 900);
    });
    setTimeout(() => { offer.hidden = false; closing.classList.add('show'); }, 600 + items.length * 900 + 300);
  }

  const astroHTML = c => `
      ${flipHTML('back-astro', c.svg(), true)}
      <div class="astro-info">
        <h3 class="astro-name">${c.name} <span class="gl">${c.glyph}&#xFE0E;</span></h3>
        <div class="chips">${c.keywords.map(k => `<span class="chip">${k}</span>`).join('')}</div>
        <div class="box"><h3>💌 애엄마의 조언</h3><p>${c.advice}</p></div>
        <div class="box action"><h3>🌱 오늘의 작은 실천</h3><p>${c.action}</p></div>
      </div>`;

  function revealAstro(box, delay) {
    setTimeout(() => {
      box.querySelector('.flip').classList.add('flipped');
      box.classList.add('revealed');
    }, delay);
  }

  // 타로 결과 아래에 조언 카드를 이어 붙이기
  function showComboAdvice() {
    const c = state.deck[state.picks[0]];
    const box = $('#tarot-advice-body');
    box.classList.remove('revealed');
    box.innerHTML = astroHTML(c);
    $('#advice-offer').hidden = true;
    const wrap = $('#tarot-advice');
    wrap.hidden = false;
    show('screen-tarot');
    requestAnimationFrame(() => wrap.scrollIntoView({ block: 'start' }));
    revealAstro(box, 700);
    state.combo = false;
  }

  function showAstro() {
    if (state.combo) { showComboAdvice(); return; }
    const c = state.deck[state.picks[0]];
    const box = $('#astro-result');
    box.classList.remove('revealed');
    box.innerHTML = astroHTML(c);
    const closing = $('#astro-closing');
    closing.classList.remove('show');
    closing.innerHTML = `${CLOSING_ASTRO}<span class="sign">— 애엄마 드림</span>`;
    show('screen-astro');
    revealAstro(box, 700);
    setTimeout(() => closing.classList.add('show'), 1900);
  }

  /* ---------- 버튼 연결 ---------- */
  $$('[data-start]').forEach(b => b.addEventListener('click', () => startPick(b.dataset.start)));
  $$('[data-home]').forEach(b => b.addEventListener('click', () => show('screen-intro')));
  $('#pick-back').addEventListener('click', () => {
    if (state.combo) {
      state.combo = false;
      show('screen-tarot');
      requestAnimationFrame(() => $('#advice-offer').scrollIntoView({ block: 'center' }));
    } else {
      show('screen-intro');
    }
  });
  $('#btn-add-advice').addEventListener('click', () => startPick('astro', true));
  btnResult.addEventListener('click', () => {
    if (state.picks.length < MODES[state.mode].need) return;
    if (state.mode === 'tarot') showTarot(); else showAstro();
  });
})();
