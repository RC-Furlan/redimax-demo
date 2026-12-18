(() => {
  const body = document.body;
  const assetBase = body.dataset.themeUri || '';
  const menuButton = document.querySelector('button[aria-controls="menu-mobile"]');
  const menu = document.getElementById('menu-mobile');
  const menuIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
  const closeIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  const setMenu = (open) => {
    if (!menuButton || !menu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuButton.innerHTML = open ? closeIcon : menuIcon;
    menu.classList.toggle('hidden', !open);
    menu.classList.toggle('block', open);
    menu.classList.toggle('py-5', open);
  };

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  const solutions = {
    'off-grid': {
      number: '01',
      title: 'Sistemas off grid',
      eyebrow: 'Independência energética',
      description: 'Projetos fotovoltaicos para levar energia confiável a residências, negócios e estruturas em áreas isoladas, com instalação e manutenção especializadas.',
      image: 'hero-panels.webp',
      alt: 'Sistema de painéis solares off grid instalado pela Redimax',
      details: ['Projeto sob medida', 'Instalação especializada', 'Manutenção'],
    },
    mobilidade: {
      number: '02',
      title: 'Mobilidade elétrica',
      eyebrow: 'Recarga movida pelo sol',
      description: 'Soluções como o Solar Wings criam pontos de recarga para patinetes, scooters, bicicletas e motos elétricas usando energia solar.',
      image: 'solar-wings.jpg',
      alt: 'Totem Solar Wings para recarga de veículos elétricos',
      details: ['Solar Wings', 'Pontos de recarga', 'Energia limpa'],
    },
    bombeamento: {
      number: '03',
      title: 'Bombeamento solar',
      eyebrow: 'Eficiência em qualquer lugar',
      description: 'A energia do sol aplicada ao bombeamento de água, com soluções dimensionadas para as necessidades de cada instalação.',
      image: 'case-aerial.jpg',
      alt: 'Vista aérea de área atendida por projeto de energia solar',
      details: ['Uso remoto', 'Dimensionamento', 'Autonomia'],
    },
    especiais: {
      number: '04',
      title: 'Projetos especiais',
      eyebrow: 'Tecnologia com design',
      description: 'Desenvolvimento criativo de dispositivos fotovoltaicos, quiosques, postes e geradores que unem funcionalidade, inovação e identidade.',
      image: 'special-solutions.jpg',
      alt: 'Quiosque de energia solar Redimax desenvolvido para eventos',
      details: ['Quiosques', 'Postes solares', 'Geradores'],
    },
  };

  const solutionImage = document.querySelector('[data-solution-image]');
  const solutionTitle = document.querySelector('[data-solution-title]');
  const solutionEyebrow = document.querySelector('[data-solution-eyebrow]');
  const solutionDescription = document.querySelector('[data-solution-description]');
  const solutionDetails = document.querySelector('[data-solution-details]');
  const solutionLabel = document.querySelector('[data-solution-label]');
  const checkIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 text-primary" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  document.querySelectorAll('[data-solution]').forEach((button) => {
    button.addEventListener('click', () => {
      const solution = solutions[button.dataset.solution];
      if (!solution) return;
      document.querySelectorAll('[data-solution]').forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      solutionTitle.textContent = solution.title;
      solutionEyebrow.textContent = solution.eyebrow;
      solutionDescription.textContent = solution.description;
      solutionLabel.textContent = `Solução ${solution.number}`;
      solutionDetails.innerHTML = solution.details.map((detail) => `<li class="flex items-center gap-3 text-sm text-ink-foreground">${checkIcon}${detail}</li>`).join('');
      solutionImage.classList.remove('solution-image');
      solutionImage.src = `${assetBase}assets/images/${solution.image}`;
      solutionImage.alt = solution.alt;
      void solutionImage.offsetWidth;
      solutionImage.classList.add('solution-image');
    });
  });

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('#produtos article[data-category]').forEach((article) => {
        article.hidden = category !== 'Todos' && article.dataset.category !== category;
      });
    });
  });

  const revealElements = document.querySelectorAll('[data-reveal]');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
  }
})();
