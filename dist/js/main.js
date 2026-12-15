(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Hero is above the fold: show it right away instead of waiting on the observer.
  document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
  const revealItems = document.querySelectorAll('.reveal:not(.hero .reveal)');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }
})();

// EN/FR toggle: swaps text nodes and a few attributes, remembers the choice.
(() => {
  const FR = {
    'Approach': 'Approche',
    'Capabilities': 'Expertises',
    'Selected work': 'Réalisations',
    'INDEPENDENT AI IMPLEMENTATION PARTNER': 'PARTENAIRE INDÉPENDANT EN IMPLANTATION IA',
    'We build what AI makes': 'Nous bâtissons ce que l’IA rend',
    'We design, build and integrate AI systems that improve how businesses work.': 'Nous concevons, bâtissons et intégrons des systèmes d’IA qui améliorent le fonctionnement des entreprises.',
    'Start a conversation': 'Discutons-en',
    'Explore our work': 'Voir nos réalisations',
    'From opportunity to production.': 'De l’occasion à la production.',
    'APPLIED AI': 'IA APPLIQUÉE',
    'BUILT FOR REAL OPERATIONS': 'CONÇUE POUR DE VRAIES OPÉRATIONS',
    'Custom business applications': 'Applications d’affaires sur mesure',
    'Intelligent workflows': 'Flux de travail intelligents',
    'AI systems & integration': 'Systèmes d’IA et intégration',
    '01 / THE PARTNERSHIP': '01 / LE PARTENARIAT',
    'Technology should move your business': 'La technologie doit faire',
    'forward.': 'avancer votre entreprise.',
    'We work alongside ambitious businesses to turn emerging technology into practical tools, intelligent systems and measurable operational improvements.': 'Nous travaillons aux côtés d’entreprises ambitieuses pour transformer les technologies émergentes en outils concrets, en systèmes intelligents et en gains opérationnels mesurables.',
    'We bring business understanding and hands-on engineering together. From the first opportunity to a live deployment, our focus stays on building something your team can use.': 'Nous réunissons la compréhension des affaires et l’ingénierie concrète. De la première occasion au déploiement, notre priorité reste de bâtir un outil que votre équipe utilisera vraiment.',
    'Talk to our team': 'Parler à notre équipe',
    '02 / WHAT WE DO': '02 / CE QUE NOUS FAISONS',
    'From idea to': 'De l’idée à',
    'implementation.': 'la mise en œuvre.',
    'Focused expertise across the systems, software and workflows shaping modern business.': 'Une expertise ciblée sur les systèmes, les logiciels et les processus qui façonnent l’entreprise moderne.',
    'Applied AI': 'IA appliquée',
    'Custom internal applications, intelligent assistants, knowledge systems and business tools designed around the way your company works.': 'Applications internes sur mesure, assistants intelligents, systèmes de connaissances et outils d’affaires conçus selon la façon dont votre entreprise travaille.',
    'Custom apps': 'Applications sur mesure',
    'AI assistants': 'Assistants IA',
    'Knowledge systems': 'Systèmes de connaissances',
    'Intelligent operations': 'Opérations intelligentes',
    'Automate repetitive work, connect disconnected processes and give teams more time for decisions that matter.': 'Automatisez les tâches répétitives, reliez les processus isolés et donnez à vos équipes plus de temps pour les décisions qui comptent.',
    'Workflow automation': 'Automatisation des processus',
    'Document processing': 'Traitement de documents',
    'Operations': 'Opérations',
    'AI engineering': 'Ingénierie IA',
    'Production-grade AI systems, enterprise integrations, computer vision and edge deployments built for real-world environments.': 'Systèmes d’IA prêts pour la production, intégrations d’entreprise, vision par ordinateur et déploiements en périphérie conçus pour le monde réel.',
    'AI integration': 'Intégration IA',
    'Computer vision': 'Vision par ordinateur',
    'Edge AI': 'IA en périphérie',
    'BUILT AROUND YOUR BUSINESS': 'CONÇU AUTOUR DE VOTRE ENTREPRISE',
    'Less theatre.': 'Moins de mise en scène.',
    'More working technology.': 'Plus de technologie qui fonctionne.',
    '03 / SELECTED WORK': '03 / RÉALISATIONS',
    'Built for the': 'Conçu pour',
    'real world.': 'le monde réel.',
    'We work where software meets operations. In stores, across teams and inside the systems businesses rely on every day.': 'Nous travaillons là où le logiciel rencontre les opérations. En magasin, dans les équipes et au cœur des systèmes sur lesquels les entreprises comptent chaque jour.',
    'FIELD APPLICATION / RETAIL': 'APPLICATION TERRAIN / COMMERCE DE DÉTAIL',
    'ENTERPRISE RETAIL': 'COMMERCE DE DÉTAIL',
    'Bringing intelligence to physical spaces.': 'L’intelligence au cœur des espaces physiques.',
    'We engineered an edge-based retail analytics solution that turns in-store activity into actionable operational insight, without relying on continuous video transfer.': 'Nous avons conçu une solution d’analytique de commerce de détail en périphérie qui transforme l’activité en magasin en information opérationnelle exploitable, sans transfert vidéo continu.',
    'Retail analytics': 'Analytique de détail',
    'Discuss an implementation': 'Discuter d’un projet',
    'Client references and detailed project information are available subject to permission and confidentiality.': 'Les références clients et le détail des projets sont disponibles sous réserve d’autorisation et de confidentialité.',
    '04 / HOW WE WORK': '04 / NOTRE MÉTHODE',
    'Small teams.': 'Petites équipes.',
    'Serious execution.': 'Exécution rigoureuse.',
    'Work directly with experienced people who understand the business problem and know how to build the technology behind the solution.': 'Travaillez directement avec des gens d’expérience qui comprennent l’enjeu d’affaires et savent bâtir la technologie derrière la solution.',
    'Understand': 'Comprendre',
    'Find the friction, opportunity and outcome worth pursuing.': 'Cerner les irritants, les occasions et le résultat qui en vaut la peine.',
    'Design': 'Concevoir',
    'Shape the right solution, architecture and implementation plan.': 'Définir la bonne solution, l’architecture et le plan de mise en œuvre.',
    'Build': 'Bâtir',
    'Develop, integrate and test against real business needs.': 'Développer, intégrer et tester selon les vrais besoins d’affaires.',
    'Deploy': 'Déployer',
    'Put the solution into production and support adoption.': 'Mettre la solution en production et accompagner l’adoption.',
    '05 / START A CONVERSATION': '05 / DISCUTONS-EN',
    'Have a business challenge worth': 'Un défi d’affaires qui mérite d’être',
    'solving?': 'relevé ?',
    'Tell us what you want to improve, automate or build. We\'ll help you work out what makes sense and how to put it into practice.': 'Dites-nous ce que vous voulez améliorer, automatiser ou bâtir. Nous vous aiderons à déterminer ce qui a du sens et comment le mettre en pratique.',
    'We build what AI makes possible.': 'Nous bâtissons ce que l’IA rend possible.',
    'Back to top ↑': 'Haut de page ↑',
    'Custom internal apps': 'Applications internes sur mesure',
    'Replace software that doesn’t fit': 'Remplacez les logiciels mal adaptés',
    'Dozens of hours saved per employee': 'Des dizaines d’heures sauvées par employé',
    'AI training & adoption': 'Formation et adoption de l’IA',
    'The best tools, used the right way': 'Les meilleurs outils, bien utilisés',
    'Replace expensive software that was never built for you with an app shaped around how your team actually works. You own it, and you stop paying for seats and features you don’t use.': 'Remplacez des logiciels coûteux qui n’ont jamais été pensés pour vous par une application conçue selon la façon dont votre équipe travaille vraiment. Elle vous appartient, et vous cessez de payer pour des licences et des fonctions inutilisées.',
    'Replace costly software': 'Remplacer les logiciels coûteux',
    'Internal tools': 'Outils internes',
    'Built on your data': 'Bâtie sur vos données',
    'Workflow automation': 'Automatisation des processus',
    'Automate the repetitive work that eats your team’s week: data entry, document handling, approvals and reporting. Each employee gets dozens of hours back every month.': 'Automatisez le travail répétitif qui gruge la semaine de votre équipe : saisie de données, traitement de documents, approbations et rapports. Chaque employé récupère des dizaines d’heures par mois.',
    'Approvals': 'Approbations',
    'Reporting': 'Rapports',
    'AI training': 'Formation IA',
    'Teach your team the best AI tools and how to use them well. Hands-on sessions, practical playbooks and best practices for quality, security and privacy.': 'Formez votre équipe aux meilleurs outils d’IA et à leur bon usage. Ateliers pratiques, guides concrets et meilleures pratiques en qualité, sécurité et confidentialité.',
    'Hands-on sessions': 'Ateliers pratiques',
    'Playbooks': 'Guides pratiques',
    'Best practices': 'Meilleures pratiques',
    'Privacy': 'Confidentialité',
    'Terms': 'Conditions',
    'Custom applications': 'Applications sur mesure',
    'AI-powered tools built for your business': 'Des outils propulsés par l’IA, conçus pour votre entreprise',
    'Automate and optimize operations': 'Automatiser et optimiser vos opérations',
    'From edge to enterprise': 'De la périphérie à l’entreprise'
  };
  const ATTR = {
    'Retail professional reviewing store analytics on a tablet': 'Professionnelle du commerce de détail consultant les données de son magasin sur une tablette',
    'Retail professional reviewing analytics on a tablet in a modern store': 'Professionnelle du commerce de détail consultant des données analytiques sur une tablette en magasin',
    'Retail analytics dashboard being used in a store': 'Tableau de bord analytique utilisé en magasin',
    'SORELL is an independent AI implementation partner. We design, build and integrate AI systems that improve how businesses work.': 'SORELL est un partenaire indépendant en implantation IA. Nous concevons, bâtissons et intégrons des systèmes d’IA qui améliorent le fonctionnement des entreprises.',
    'Open navigation': 'Ouvrir le menu',
    'Main navigation': 'Navigation principale'
  };
  const EN_TITLE = document.title, FR_TITLE = 'SORELL | Nous bâtissons ce que l’IA rend possible';
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode, key = n.nodeValue.trim();
    if (FR[key]) textNodes.push({ n, en: n.nodeValue, fr: n.nodeValue.replace(key, FR[key]) });
  }
  const attrs = [];
  document.querySelectorAll('[alt],[aria-label],meta[name="description"]').forEach(el => {
    ['alt', 'aria-label', 'content'].forEach(a => {
      const v = el.getAttribute(a);
      if (v && ATTR[v]) attrs.push({ el, a, en: v, fr: ATTR[v] });
    });
  });
  const mail = document.querySelector('a[href^="mailto:"]');
  const mailEn = mail && mail.getAttribute('href');
  const btn = document.getElementById('lang-toggle');

  function setLang(lang) {
    const fr = lang === 'fr';
    textNodes.forEach(t => { t.n.nodeValue = fr ? t.fr : t.en; });
    attrs.forEach(t => t.el.setAttribute(t.a, fr ? t.fr : t.en));
    document.documentElement.lang = fr ? 'fr' : 'en';
    document.title = fr ? FR_TITLE : EN_TITLE;
    if (mail) mail.setAttribute('href', fr ? mailEn.replace(/subject=.*/, 'subject=Parlons%20d%E2%80%99IA') : mailEn);
    if (btn) {
      btn.textContent = fr ? 'EN' : 'FR';
      btn.setAttribute('lang', fr ? 'en' : 'fr');
      btn.setAttribute('aria-label', fr ? 'Read in English' : 'Lire en français');
    }
  }

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const browserFr = (navigator.languages || [navigator.language || '']).slice(0, 1).some(l => (l || '').toLowerCase().startsWith('fr'));
  const initial = saved || (browserFr ? 'fr' : 'en');
  if (initial === 'fr') setLang('fr');
  if (btn) btn.addEventListener('click', () => {
    const next = document.documentElement.lang === 'fr' ? 'en' : 'fr';
    setLang(next);
    try { localStorage.setItem('lang', next); } catch (e) {}
  });
})();
