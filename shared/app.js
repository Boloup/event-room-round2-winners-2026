(function () {
  const cfg = window.WINNERS_CONFIG;
  const app = document.querySelector('.app');
  const A = '../shared/assets/';

  const FLAGS = {
    nepal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 2 L19 10.5 L10 10.5 L20 21.5 L4 21.5 Z" fill="#DC143C" stroke="#003893" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.6" cy="8.2" r="1.5" fill="#fff"/><circle cx="9.2" cy="16.8" r="2.2" fill="#fff"/></svg>`,
    nigeria: `<svg width="16" height="11" viewBox="0 0 24 16"><rect width="24" height="16" rx="3" fill="#fff"/><rect width="8" height="16" rx="2" fill="#008751"/><rect x="16" width="8" height="16" rx="2" fill="#008751"/></svg>`,
    others: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#ffd86b" stroke-width="1.8" fill="rgba(56,189,248,0.18)"/><ellipse cx="12" cy="12" rx="4.6" ry="9.5" stroke="#7dd3fc" stroke-width="1.5"/><path d="M2.8 9h18.4M2.8 15h18.4" stroke="#7dd3fc" stroke-width="1.4"/></svg>`
  };

  const CROWN_MINI = `<svg width="9" height="7" viewBox="0 0 16 12" fill="none" style="vertical-align:-0.5px;margin-right:1px"><path d="M1 10 L2.5 3 L6 6.5 L8 1.5 L10 6.5 L13.5 3 L15 10 Z" fill="#ffd94a" stroke="#fff4b8" stroke-width="0.9" stroke-linejoin="round"/></svg>`;

  const masthead = () => `
    <div class="mast">
      <div class="brand">
        <span>BoloUp</span>
        <span class="brand-go">Go
          <svg viewBox="0 0 66 12" fill="none"><path d="M3 8.5 Q34 1.5 63 5.5" stroke="#ffc63b" stroke-width="4" stroke-linecap="round"/></svg>
        </span>
      </div>
      <div class="mast-right">
        <div class="region-chip"><span class="flag-icon">${FLAGS[cfg.key]}</span><span>${cfg.label}</span></div>
        <div class="r2-badge">ROUND 2</div>
      </div>
    </div>`;

  const swipeNext = (label, target) => `
    <div class="swipe-wrap">
      <button class="swipe-btn" type="button" data-go="${target}">
        <span>${label}</span>
        <span class="swipe-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M5 12 H19 M13 6 L19 12 L13 18" stroke="#041428" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>
    </div>`;

  const onTopMini = () => `
    <div class="ontop-mini">
      <div class="ontop-hdr"><span>${cfg.key === 'others' ? 'REGION' : cfg.label}</span><span style="opacity:.7">▼</span></div>
      <div class="ontop-row1"><span>${CROWN_MINI}#1</span><span class="ontop-bars"><i></i><i></i></span></div>
      <svg class="ontop-arrow" viewBox="0 0 24 34" fill="none">
        <defs><linearGradient id="ua-w-${cfg.key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff07c"/><stop offset="55%" stop-color="#ffaa1d"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
        <path d="M12 2 L22 14 H16 V32 H8 V14 H2 Z" fill="url(#ua-w-${cfg.key})" stroke="#fff7cc" stroke-width="1"/>
      </svg>
    </div>`;

  const rewardTile = (stageHtml, l1, l2) => `
    <div class="r-tile">
      <div class="r-stage">${stageHtml}</div>
      <div class="r-cap"><b>${l1}</b><span>${l2}</span></div>
    </div>`;

  const rewardGridForRank = (rank, coinsK) => {
    if (rank === 1) {
      return `
        <div class="rw-grid-wrap">
          <div class="rewards-3">
            ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, coinsK + 'K COINS', 'TO ROOM OWNER')}
            ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
            ${rewardTile(`<div class="car-box"><img src="${A}car.png" alt="Luxury Car"></div>`, 'LUXURY CAR', '7 DAYS')}
          </div>
          <div class="rewards-2">
            ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
            ${rewardTile(onTopMini(), 'ON TOP PIN', '48 HOURS')}
          </div>
        </div>`;
    }
    if (rank === 2 || rank === 3) {
      return `
        <div class="rw-grid-wrap">
          <div class="rewards-3">
            ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, coinsK + 'K COINS', 'TO ROOM OWNER')}
            ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
            ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
          </div>
        </div>`;
    }
    return `
      <div class="r45-reward-bar">
        <img src="${A}coins-3d.png" alt="${coinsK}K Coins">
        <div>
          <b>${coinsK}K COINS</b>
          <span>Sent directly to the Room Owner</span>
        </div>
      </div>`;
  };

  const rankLabels = {
    1: '★ 1ST PLACE · CHAMPION',
    2: '2ND PLACE · RUNNER-UP',
    3: '3RD PLACE · BRONZE',
    4: '4TH PLACE ROOM',
    5: '5TH PLACE ROOM'
  };

  const top3 = cfg.winners.slice(0, 3);
  const rank45 = cfg.winners.slice(3, 5);
  const maxUsd = Math.round(cfg.winners[0].coinsK / 10);

  /* -------- SLIDE 1: COVER -------- */
  const slide1 = `
    <section class="slide" data-slide="0">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 8 – DEC 13, 2026 · OFFICIAL RESULTS</div>
          <h1>EVENT ROOM <span class="gold-line">ROUND 2 WINNERS</span></h1>
          <p class="hero-sub">Congratulations to the Top Rooms of ${cfg.regionTitle}!</p>
        </header>

        <div class="cover-stage">
          <img src="${A}r2-hero.jpg" alt="Round 2 Event Room">
        </div>

        <div class="stat-grid">
          <div class="stat-card gold">
            <div class="stat-val">MAX $${maxUsd}</div>
            <div class="stat-lbl">TOP PRIZE</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">NO NEED</div>
            <div class="stat-lbl">REVIEW</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">5 ROOMS</div>
            <div class="stat-lbl">WINNER</div>
          </div>
        </div>

        <div class="cover-note">
          Swipe to see <b>Top ${cfg.winners.length} Room Winners</b>, itemized <b>User &amp; Lucky Gift Points</b>, and full <b>Coin &amp; Item Rewards</b>.
        </div>

        ${swipeNext('SWIPE RIGHT · TOP 3 CHAMPIONS', 1)}
      </div>
    </section>`;

  /* -------- SLIDE 2: TOP 1–3 CHAMPIONS -------- */
  const renderTop3Card = w => `
    <article class="w-card r${w.rank}">
      <div class="w-top">
        <div class="w-id-wrap">
          <img class="w-emblem" src="${A}emblem-${w.rank}.png" alt="#${w.rank}">
          <div>
            <div class="w-rank-tag">${rankLabels[w.rank]}</div>
            <div class="w-room-id">Room ID: ${w.roomId}</div>
          </div>
        </div>
        <div class="w-total">
          <b>${w.totalPts}</b>
          <span>TOTAL PTS</span>
        </div>
      </div>
      <div class="score-row">
        <div class="sc-pill"><span>User Points</span><b>${w.userPts}</b></div>
        <div class="sc-pill gift"><span>Lucky Gift Points</span><b>${w.giftPts}</b></div>
      </div>
      ${rewardGridForRank(w.rank, w.coinsK)}
    </article>`;

  const slide2 = `
    <section class="slide" data-slide="1">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">${cfg.label} · TOP 3 CHAMPIONS</div>
          <h1>TOP 3 <span class="gold-line">ROOM WINNERS</span></h1>
          <p class="hero-sub">Total Score = User Points + Lucky Gift Points (Max 2 Events)</p>
        </header>

        <section class="winners-stack">
          ${top3.map(renderTop3Card).join('')}
        </section>

        ${swipeNext('SWIPE RIGHT · RANK 4–5 & REWARDS', 2)}
      </div>
    </section>`;

  /* -------- SLIDE 3: RANK 4–5 & REWARD INFO -------- */
  const renderRank45Card = w => `
    <article class="w-card r45">
      <div class="w-top">
        <div class="w-id-wrap">
          <div class="rank-badge-num">#${w.rank}</div>
          <div>
            <div class="w-rank-tag" style="color:#7ceeff">${rankLabels[w.rank]}</div>
            <div class="w-room-id">Room ID: ${w.roomId}</div>
          </div>
        </div>
        <div class="w-total">
          <b>${w.totalPts}</b>
          <span>TOTAL PTS</span>
        </div>
      </div>
      <div class="score-row">
        <div class="sc-pill"><span>User Points</span><b>${w.userPts}</b></div>
        <div class="sc-pill gift"><span>Lucky Gift Points</span><b>${w.giftPts}</b></div>
      </div>
      ${rewardGridForRank(w.rank, w.coinsK)}
    </article>`;

  const emptyRank5Card = cfg.winners.length < 5 ? `
    <article class="w-card r45 empty-slot">
      <div class="w-top">
        <div class="w-id-wrap">
          <div class="rank-badge-num">#5</div>
          <div>
            <div class="w-rank-tag" style="color:#9ec0dc">5TH PLACE ROOM</div>
            <div class="w-room-id" style="color:#b8d4ec">No Winner This Round</div>
            <div class="empty-desc">No other room reached the 10-point minimum in Round 2.</div>
          </div>
        </div>
      </div>
    </article>` : '';

  const slide3 = `
    <section class="slide" data-slide="2">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">${cfg.label} · RANK 4–5 &amp; PAYOUT</div>
          <h1>RANK 4–5 <span class="cyan-line">&amp; REWARDS</span></h1>
          <p class="hero-sub">Rooms with at least 10 total points win Round 2 rewards.</p>
        </header>

        <section class="r45-stack">
          ${rank45.map(renderRank45Card).join('')}
          ${emptyRank5Card}
        </section>

        <section class="info-box">
          <div class="info-title">★ REWARD DELIVERY &amp; SCORE RECAP</div>
          <ul class="info-list">
            <li><b>Direct Payout:</b> All Coins &amp; exclusive items will be sent directly to each winning Room Owner.</li>
            <li><b>User Points:</b> 1 user staying 10+ min in a row = 1 pt (No limit).</li>
            <li><b>Lucky Gift Points:</b> Every 10,000 Lucky Gift coins from other users = 1 pt (Max 10 pts / event).</li>
          </ul>
        </section>

        <div class="thanks-banner">
          Thank you for lighting up <b>BoloUp Go</b> in Round 2 — see you in <b>Round 3</b>!
        </div>

        <div class="swipe-wrap">
          <button class="swipe-btn back" type="button" data-go="0">
            <span class="swipe-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M19 12 H5 M11 6 L5 12 L11 18" stroke="#022026" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span>BACK TO COVER</span>
          </button>
        </div>
      </div>
    </section>`;

  app.innerHTML = `
    <div class="carousel" id="carousel">${slide1}${slide2}${slide3}</div>
    <nav class="pager" aria-label="Slide Navigation">
      <button type="button" class="active" data-go="0" aria-label="Cover"></button>
      <button type="button" data-go="1" aria-label="Top 3 Champions"></button>
      <button type="button" data-go="2" aria-label="Rank 4-5 & Rewards"></button>
    </nav>`;

  const carousel = document.getElementById('carousel');
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.pager button')];

  const go = idx => {
    const t = Math.max(0, Math.min(slides.length - 1, idx));
    carousel.scrollTo({ left: t * carousel.clientWidth, behavior: 'smooth' });
    slides[t].scrollTop = 0;
  };

  document.querySelectorAll('[data-go]').forEach(el => {
    el.addEventListener('click', () => go(Number(el.dataset.go)));
  });

  let raf = 0;
  carousel.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const idx = Math.round(carousel.scrollLeft / Math.max(1, carousel.clientWidth));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    const idx = dots.findIndex(d => d.classList.contains('active'));
    carousel.scrollLeft = Math.max(0, idx) * carousel.clientWidth;
  });

  requestAnimationFrame(() => {
    carousel.scrollLeft = 0;
    slides.forEach(s => { s.scrollTop = 0; });
  });
})();
