async function loadContent() {
  const response = await fetch('data/content.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('content.json not found');
  return response.json();
}

function setHero(hero) {
  document.getElementById('hero-kicker').textContent = hero.kicker;
  document.getElementById('hero-title').textContent = hero.title;
  document.getElementById('hero-subtitle').textContent = hero.subtitle;
  document.getElementById('hero-speakers').textContent = hero.speakers;

  const chips = document.getElementById('hero-chips');
  hero.chips.forEach((chip) => {
    const span = document.createElement('span');
    span.className = 'chip';
    span.textContent = chip;
    chips.appendChild(span);
  });
}

function createBarRows(items, accent = '--blue') {
  const wrap = document.createElement('div');
  wrap.className = 'bar-stack';
  const max = Math.max(...items.map((item) => item.value), 1);
  items.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `
      <div class="bar-row__head">
        <span>${item.label}</span>
        <strong>${item.display}</strong>
      </div>
      <div class="bar-row__track"><div class="bar-row__fill" style="width:${(item.value / max) * 100}%"></div></div>
    `;
    wrap.appendChild(row);
  });
  return wrap;
}

function illustrationSVG(type) {
  const baseStart = '<svg viewBox="0 0 84 84" class="illustration-svg" role="presentation">';
  const end = '</svg>';
  const map = {
    expectations: `${baseStart}<rect class="wash" x="6" y="12" width="34" height="28" rx="8"></rect><rect class="wash" x="34" y="34" width="34" height="26" rx="8" style="--wash: rgba(232,199,104,.22)"></rect><path d="M58 16c8 2 14 8 16 16"></path><path d="M20 56c6 7 13 10 23 10"></path><line x1="15" y1="22" x2="31" y2="22"></line><line x1="15" y1="30" x2="27" y2="30"></line><line x1="42" y1="44" x2="58" y2="44"></line><line x1="42" y1="52" x2="53" y2="52"></line>${end}`,
    onehealth: `${baseStart}<path class="wash" d="M8 55c16 2 30-4 40-20 7-12 17-18 30-17-7 5-12 11-14 18 8 3 12 8 14 16-10-4-21-4-32 0-16 6-28 8-38 3z"></path><path d="M9 55c16 2 30-4 40-20 7-12 17-18 30-17-7 5-12 11-14 18 8 3 12 8 14 16-10-4-21-4-32 0-16 6-28 8-38 3z"></path><line x1="14" y1="64" x2="68" y2="64"></line><circle cx="56" cy="28" r="2.5"></circle>${end}`,
    aiusage: `${baseStart}<path class="wash" d="M12 8l18 38 9-14 15 19 11-8-15-19 16-5z"></path><path d="M12 8l18 38 9-14 15 19 11-8-15-19 16-5z"></path><line x1="16" y1="70" x2="30" y2="56"></line><line x1="24" y1="70" x2="38" y2="56"></line>${end}`,
    bottlenecks: `${baseStart}<path class="wash" d="M18 10h34c9 0 16 7 16 16v32c0 9-7 16-16 16H30c-12 0-22-10-22-22V20c0-6 4-10 10-10z"></path><path d="M18 10h34c9 0 16 7 16 16v32c0 9-7 16-16 16H30c-12 0-22-10-22-22V20c0-6 4-10 10-10z"></path><line x1="20" y1="24" x2="56" y2="24"></line><line x1="20" y1="36" x2="56" y2="36"></line><line x1="20" y1="48" x2="50" y2="48"></line><line x1="20" y1="60" x2="42" y2="60"></line>${end}`,
    airisk: `${baseStart}<circle class="wash" cx="34" cy="32" r="22"></circle><circle cx="34" cy="32" r="22"></circle><line x1="49" y1="48" x2="72" y2="71"></line><line x1="22" y1="27" x2="46" y2="27"></line><line x1="22" y1="37" x2="40" y2="37"></line><line x1="22" y1="47" x2="34" y2="47"></line>${end}`,
    finance: `${baseStart}<circle class="wash" cx="22" cy="42" r="16"></circle><circle cx="22" cy="42" r="16"></circle><path d="M18 34h8"></path><path d="M18 42h9"></path><path d="M18 50h7"></path><rect x="42" y="16" width="26" height="38" rx="6"></rect><line x1="48" y1="28" x2="62" y2="28"></line><line x1="48" y1="38" x2="60" y2="38"></line><line x1="34" y1="42" x2="42" y2="34"></line>${end}`,
  };
  return map[type] || '';
}

function vizForCard(card) {
  const wrap = document.createElement('div');
  switch (card.type) {
    case 'expectations': {
      wrap.className = 'sticker-wall';
      card.viz.stickers.forEach((text) => {
        const item = document.createElement('div');
        item.className = 'sticker';
        item.innerHTML = `<span class="quote-mark">“</span>${text}<span class="quote-mark">”</span>`;
        wrap.appendChild(item);
      });
      return wrap;
    }
    case 'bars': {
  wrap.appendChild(createBarRows(card.viz.bars));
  if (card.viz.quote) {
    const quote = document.createElement('div');
    quote.className = 'feature-quote';
    quote.textContent = card.viz.quote;
    wrap.appendChild(quote);
  }
  return wrap;
}
    case 'ladder': {
      const ladder = document.createElement('div');
      ladder.className = 'ladder';
      const max = Math.max(...card.viz.steps.map((step) => step.value), 1);
      card.viz.steps.forEach((step) => {
        const item = document.createElement('div');
        item.className = 'step';
        item.innerHTML = `
          <span class="step__badge">${step.display}</span>
          <div class="step__line"><div class="step__fill" style="width:${(step.value / max) * 100}%"></div></div>
          <span class="mini-meta">${step.label}</span>
        `;
        ladder.appendChild(item);
      });
      return ladder;
    }
    case 'rank': {
      const list = document.createElement('div');
      list.className = 'rank-list';
      card.viz.items.forEach((text, index) => {
        const item = document.createElement('div');
        item.className = 'rank-item';
        item.innerHTML = `<div class="rank-item__num">${index + 1}</div><div>${text}</div>`;
        list.appendChild(item);
      });
      return list;
    }
    case 'risk': {
      const cloud = document.createElement('div');
      cloud.className = 'risk-cloud';
      const main = document.createElement('div');
      main.className = 'pill pill--main';
      main.textContent = card.viz.main;
      cloud.appendChild(main);
      card.viz.others.forEach((text) => {
        const item = document.createElement('div');
        item.className = 'pill';
        item.textContent = text;
        cloud.appendChild(item);
      });
      return cloud;
    }
    case 'schema': {
      wrap.className = 'schema';
      const top = document.createElement('div');
      top.className = 'schema__capsules';
      card.viz.capsules.forEach((text) => {
        const item = document.createElement('div');
        item.className = 'capsule';
        item.textContent = text;
        top.appendChild(item);
      });
      const bottom = document.createElement('div');
      bottom.className = 'schema__limits';
      card.viz.limits.forEach((text) => {
        const item = document.createElement('div');
        item.className = 'limit';
        item.textContent = text;
        bottom.appendChild(item);
      });
      wrap.append(top, bottom);
      const note = document.createElement('div');
      note.className = 'viz-note';
      note.textContent = card.viz.note;
      wrap.appendChild(note);
      return wrap;
    }
    default:
      return wrap;
  }
}

function renderCards(cards) {
  const host = document.getElementById('cards');
  const template = document.getElementById('card-template');

  cards.forEach((card, index) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.style.setProperty('--card-accent', card.accent);
    node.querySelector('.dash-card__number').textContent = index + 1;
    node.querySelector('.dash-card__mini').textContent = card.mini;
    node.querySelector('.dash-card__title').textContent = card.title;
    node.querySelector('.dash-card__action').textContent = card.action;
    node.querySelector('.dash-card__result').innerHTML = card.result;
    node.querySelector('.dash-card__meaning').textContent = card.meaning;
    node.querySelector('.dash-card__illustration').innerHTML = illustrationSVG(card.illustration);
    node.querySelector('.dash-card__viz').appendChild(vizForCard(card));
    host.appendChild(node);
  });
}

function setSummary(summary) {
  document.getElementById('summary-title').textContent = summary.title;
  document.getElementById('summary-text').textContent = summary.text;
  document.getElementById('summary-tail').textContent = summary.tail;
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  items.forEach((item) => observer.observe(item));
}

async function init() {
  try {
    const content = await loadContent();
    setHero(content.hero);
    renderCards(content.cards);
    setSummary(content.summary);
    setupReveal();
  } catch (error) {
    console.error(error);
    document.body.innerHTML = '<main class="wrap section"><h1>Не удалось загрузить дашборд</h1><p>Проверь наличие файла data/content.json.</p></main>';
  }
}

init();
