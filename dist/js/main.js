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
    'FIELD APPLICATION / LUXURY RETAIL': 'APPLICATION TERRAIN / COMMERCE DE LUXE',
    'LUXURY FLAGSHIP / FIFTH AVENUE, NEW YORK': 'MAGASIN PHARE DE LUXE / CINQUIÈME AVENUE, NEW YORK',
    'Store intelligence for a luxury flagship.': 'L’intelligence en magasin pour un magasin phare de luxe.',
    'For a luxury maison’s Fifth Avenue flagship, we engineered an edge AI platform that turns in-store activity into live operational insight: visitors, conversion and dwell time, processed on site without streaming video to the cloud.': 'Pour le magasin phare d’une maison de luxe sur la Cinquième Avenue, nous avons conçu une plateforme d’IA en périphérie qui transforme l’activité en magasin en information opérationnelle en temps réel : visiteurs, conversion et temps de visite, traités sur place sans transmettre de vidéo vers le nuage.',
    'USE CASES': 'CAS D’USAGE',
    'Delivered directly and alongside global telecom and consulting partners.': 'Réalisés directement et aux côtés de partenaires mondiaux en télécommunications et en services-conseils.',
    'Custom internal app': 'Application interne sur mesure',
    'One app instead of three subscriptions.': 'Une application au lieu de trois abonnements.',
    'Quotes, orders and invoices in a single internal app built around how the team already sells, replacing costly tools that never quite fit.': 'Soumissions, commandes et factures dans une seule application interne, conçue selon la façon dont l’équipe vend déjà, en remplacement d’outils coûteux qui ne convenaient jamais tout à fait.',
    'Invoices matched before anyone looks.': 'Des factures rapprochées avant même qu’on les regarde.',
    'Incoming invoices are read, matched to purchase orders and routed for approval. Only the exceptions reach a person.': 'Les factures reçues sont lues, rapprochées des bons de commande et acheminées pour approbation. Seules les exceptions sont confiées à une personne.',
    'A finance team that uses AI well.': 'Une équipe des finances qui utilise bien l’IA.',
    'Hands-on sessions on the right tools for month-end, reporting and analysis, with clear rules on which data goes where.': 'Des ateliers pratiques sur les bons outils pour la fin de mois, les rapports et l’analyse, avec des règles claires sur les données qui peuvent être utilisées et où.',
    '05 / SECURITY & PRIVACY': '05 / SÉCURITÉ ET CONFIDENTIALITÉ',
    'Security your IT team can': 'Une sécurité que votre équipe TI peut',
    'sign off on.': 'approuver.',
    'SOC 2 Type II is an independent audit of how a company protects customer data, tested over months rather than on a single day. Our SOC 2 Type II audit is in progress. We build to GDPR requirements for companies with customers or staff in Europe.': 'SOC 2 Type II est un audit indépendant de la façon dont une entreprise protège les données de ses clients, vérifié sur plusieurs mois plutôt qu’en une seule journée. Notre audit SOC 2 Type II est en cours. Nous bâtissons selon les exigences du RGPD pour les entreprises qui ont des clients ou des employés en Europe.',
    'Privacy by design': 'Confidentialité dès la conception',
    'GDPR, CCPA, PIPEDA and Quebec Law 25.': 'RGPD, CCPA, LPRPDE et Loi 25 du Québec.',
    'Hosting where you need it': 'Hébergement selon vos besoins',
    'Canada, the United States or the EU.': 'Au Canada, aux États-Unis ou dans l’UE.',
    'Your data stays yours': 'Vos données vous appartiennent',
    'Never used to train AI models.': 'Jamais utilisées pour entraîner des modèles d’IA.',
    '06 / START A CONVERSATION': '06 / DISCUTONS-EN',
    'Insights': 'Analyses',
    'Privacy': 'Confidentialité',
    'Terms': 'Conditions',
    'Custom applications': 'Applications sur mesure',
    'AI-powered tools built for your business': 'Des outils propulsés par l’IA, conçus pour votre entreprise',
    'Automate and optimize operations': 'Automatiser et optimiser vos opérations',
    'From edge to enterprise': 'De la périphérie à l’entreprise'
  };
  const ATTR = {
    'SOC 2 Type II audit in progress': 'Audit SOC 2 Type II en cours',
    'GDPR aligned': 'Conforme aux principes du RGPD',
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
  const frLinks = Array.from(document.querySelectorAll('a[data-href-fr]')).map(el => ({ el, en: el.getAttribute('href'), fr: el.getAttribute('data-href-fr') }));
  const canon = document.querySelector('link[rel="canonical"]');
  const canonEn = canon && canon.getAttribute('href');
  const mailEn = mail && mail.getAttribute('href');
  const btn = document.getElementById('lang-toggle');

  function setLang(lang) {
    const fr = lang === 'fr';
    textNodes.forEach(t => { t.n.nodeValue = fr ? t.fr : t.en; });
    attrs.forEach(t => t.el.setAttribute(t.a, fr ? t.fr : t.en));
    document.documentElement.lang = fr ? 'fr' : 'en';
    document.title = fr ? FR_TITLE : EN_TITLE;
    frLinks.forEach(l => l.el.setAttribute('href', fr ? l.fr : l.en));
    if (canon && urlLang) canon.setAttribute('href', urlLang === 'fr' ? canonEn + '?lang=fr' : canonEn);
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
  // ?lang=fr / ?lang=en (the hreflang URLs) win over the saved choice and the browser language.
  const urlLang = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
  const initial = (urlLang === 'fr' || urlLang === 'en') ? urlLang : (saved || (browserFr ? 'fr' : 'en'));
  if (initial === 'fr') setLang('fr');
  if (btn) btn.addEventListener('click', () => {
    const next = document.documentElement.lang === 'fr' ? 'en' : 'fr';
    setLang(next);
    try { localStorage.setItem('lang', next); } catch (e) {}
  });
})();
