(() => {
  'use strict';
  const content = document.querySelector('#content');
  const title = document.querySelector('#hero-title');
  const explore = document.querySelector('#explore');
  const galaxy = document.querySelector('.galaxy');
  const toolbar = document.querySelector('.toolbar');
  const language = document.querySelector('#language');
  const nodes = [...document.querySelectorAll('[data-section]')];
  const state = { language: 'en', section: null };
  const copy = () => window.ASPEC_CONTENT[state.language];
  const make = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  };

  function objectiveIcon(index) {
    const paths = [
      'M4 6h6v6H4z M14 6h6v6h-6z M7 12v6h10v-6',
      'M5 4h14v16H5z M8 12l3 3 5-6',
      'M4 7h16 M4 12h16 M4 17h16 M8 4v6 M16 9v6 M10 14v6',
      'M4 19V5 M4 19h16 M8 15l4-5 4 2 4-7',
      'M4 5h16v14H4z M8 15v-4 M12 15V8 M16 15v-6',
      'M12 3a7 7 0 0 0-4 13v3h8v-3a7 7 0 0 0-4-13 M9 22h6'
    ];
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('class', 'objective-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', paths[index]);
    icon.append(path);
    return icon;
  }

  function renderCards(block) {
    const grid = make('ul', undefined, `content-cards cards-${block.variant}`);
    block.items.forEach(item => {
      const card = make('li', undefined, 'content-card');
      if (item.icon !== undefined) card.append(objectiveIcon(item.icon));
      if (item.initial) {
        const initial = make('span', item.initial, 'team-initial');
        initial.setAttribute('aria-hidden', 'true');
        card.append(initial);
      }
      if (item.kicker) card.append(make('p', item.kicker, 'card-kicker'));
      card.append(make(block.variant === 'documents' ? 'h4' : 'h3', item.title));
      if (item.text) card.append(make('p', item.text));
      grid.append(card);
    });
    return grid;
  }

  function renderFlow(block) {
    const figure = make('figure', undefined, `content-flow ${block.variant || ''}`);
    figure.setAttribute('aria-label', block.label);
    const steps = make('ol', undefined, 'flow-steps');
    block.steps.forEach(step => {
      const item = make('li', undefined, 'flow-step');
      if (step.sources) {
        const sources = make('ul', undefined, 'flow-sources');
        step.sources.forEach(source => sources.append(make('li', source)));
        item.append(sources);
      } else item.append(make('strong', step.label));
      steps.append(item);
    });
    figure.append(steps);
    const annotations = block.steps.filter(step => step.annotation);
    if (annotations.length) {
      const notes = make('ul', undefined, 'architecture-notes');
      annotations.forEach(step => {
        const note = make('li');
        note.append(make('p', step.label, 'card-kicker'),
          make('h4', step.annotation.title), make('p', step.annotation.text));
        notes.append(note);
      });
      figure.append(notes);
    }
    return figure;
  }

  function renderCycle(block) {
    const figure = make('figure', undefined, 'improvement-cycle');
    figure.setAttribute('aria-label', block.label);
    const center = make('strong', 'A-Spec', 'cycle-center');
    const steps = make('ol', undefined, 'cycle-steps');
    block.steps.forEach(text => steps.append(make('li', text)));
    figure.append(center, steps);
    return figure;
  }

  // Content describes its own blocks; navigation only needs each section's key.
  function renderBlock(block) {
    const wrapper = make('section', undefined, 'content-block');
    switch (block.type) {
      case 'heading':
        wrapper.append(make('h3', block.text));
        break;
      case 'paragraph':
        wrapper.append(make('p', block.text));
        break;
      case 'closing':
        wrapper.classList.add('closing-statement');
        wrapper.append(make('p', block.text));
        break;
      case 'cards':
        wrapper.append(renderCards(block));
        break;
      case 'flow':
        wrapper.append(renderFlow(block));
        break;
      case 'cycle':
        wrapper.append(renderCycle(block));
        break;
      case 'list': {
        const list = make('ul');
        block.items.forEach(item => list.append(make('li', item)));
        wrapper.append(list);
        break;
      }
      case 'image':
      case 'diagram': {
        const figure = make('figure');
        const image = make('img');
        image.src = block.src;
        image.alt = block.alt;
        image.width = 800;
        image.height = 320;
        figure.append(image);
        if (block.caption) figure.append(make('figcaption', block.caption));
        wrapper.append(figure);
        break;
      }
      case 'table': {
        wrapper.classList.add('table-wrap');
        const table = make('table');
        table.append(make('caption', block.caption));
        const head = make('thead');
        const header = make('tr');
        block.headers.forEach(text => {
          const cell = make('th', text);
          cell.scope = 'col';
          header.append(cell);
        });
        head.append(header);
        const body = make('tbody');
        block.rows.forEach(row => {
          const tr = make('tr');
          row.forEach(text => tr.append(make('td', text)));
          body.append(tr);
        });
        table.append(head, body);
        wrapper.append(table);
        break;
      }
      default: throw new Error(`Unsupported content block: ${block.type}`);
    }
    return wrapper;
  }

  function renderContent() {
    const section = copy().sections[state.section];
    const heading = make('h2', section.title);
    heading.id = 'content-title';
    heading.tabIndex = -1;
    content.dataset.layout = section.layout;
    content.replaceChildren(
      make('p', section.number, 'section-number'), heading,
      ...section.blocks.map(renderBlock)
    );
    content.hidden = false;
    content.classList.remove('content-enter');
    // Restart just the content fade. Selection never waits for an animation.
    void content.offsetWidth;
    content.classList.add('content-enter');
  }

  function syncMeasurements() {
    document.documentElement.style.setProperty('--toolbar', `${toolbar.offsetHeight}px`);
    document.documentElement.style.setProperty('--navigation-height', `${galaxy.offsetHeight}px`);
  }

  function selectSection(key) {
    state.section = key;
    document.body.classList.add('reading');
    nodes.forEach(node => node.setAttribute('aria-pressed', String(node.dataset.section === key)));
    renderContent();
    syncMeasurements();
    document.querySelector('#content-title').focus({ preventScroll: true });
    // Align the menu below the toolbar and the beginning of the content below it.
    const top = explore.getBoundingClientRect().top + window.scrollY - toolbar.offsetHeight;
    window.scrollTo({ top, behavior: motionBehavior() });
  }

  function motionBehavior() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  }

  function translate() {
    document.documentElement.lang = state.language;
    document.querySelectorAll('[data-text]').forEach(element => {
      const text = copy().ui[element.dataset.text];
      if (element.dataset.text === 'slogan') {
        // Keep the approved slogan intact while displaying its two sentences on two lines.
        const sentences = text.match(/.+?[.!?](?:\s+|$)/g) || [text];
        const lines = sentences.map(sentence => make('span', sentence.trim(), 'slogan-line'));
        element.replaceChildren(...lines.flatMap((line, index) => index ? [' ', line] : [line]));
      } else element.textContent = text;
    });
    document.querySelectorAll('[data-label]').forEach(element => {
      element.setAttribute('aria-label', copy().ui[element.dataset.label]);
    });
    document.querySelectorAll('[data-node]').forEach(element => {
      element.textContent = copy().sections[element.dataset.node].label;
      if (state.language === 'en' && element.dataset.node === 'development') {
        // Preserve the existing narrow-node line break without changing the label's text.
        element.replaceChildren('Devel', make('wbr'), 'opment');
      }
    });
    document.title = `A-Spec — ${copy().ui.slogan}`;
    document.querySelector('meta[name="description"]').content = copy().ui.description;
    if (state.section) renderContent();
    syncMeasurements();
  }

  const demo = document.querySelector('#demo-modal');
  const demoPlayer = document.querySelector('#demo-player');
  document.querySelector('#watch-demo').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    demo.showModal();
    document.body.classList.add('demo-open');
    const player = make('iframe');
    player.src = 'https://www.youtube.com/embed/hiYef2VjGIQ?autoplay=1&rel=0';
    player.title = copy().ui.demoTitle;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    demoPlayer.replaceChildren(player);
  });
  document.querySelector('#close-demo').addEventListener('click', () => demo.close());
  // Native dialog handles Escape, focus trapping, and restoring the opener's focus.
  demo.addEventListener('close', () => {
    demoPlayer.replaceChildren();
    document.body.classList.remove('demo-open');
  });

  nodes.forEach(node => node.addEventListener('click', () => selectSection(node.dataset.section)));
  language.addEventListener('change', () => {
    state.language = language.value;
    translate();
  });
  document.querySelector('#home').addEventListener('click', () => {
    state.section = null;
    document.body.classList.remove('reading');
    nodes.forEach(node => node.setAttribute('aria-pressed', 'false'));
    content.hidden = true;
    content.replaceChildren();
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    syncMeasurements();
    window.scrollTo({ top: 0, behavior: motionBehavior() });
  });
  new ResizeObserver(syncMeasurements).observe(toolbar);
  new ResizeObserver(syncMeasurements).observe(galaxy);
  translate();
})();
