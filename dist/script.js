(function () {
  var fr = {
    skip: 'Aller au contenu',
    nav1: 'Ce que nous faisons', nav2: 'Nos réalisations', nav3: 'Notre méthode',
    cta: 'Discutons',
    heroEyebrow: "Intégration de l'IA pour entreprises établies",
    heroTitle: 'Une IA bâtie selon la façon dont votre entreprise <em>travaille vraiment.</em>',
    heroLede: "Nous créons les applications internes que vous auriez aimé avoir et automatisons les processus qui ralentissent votre équipe. En production en quelques semaines, pas en quelques trimestres. Ensuite, nous l'opérons et l'améliorons.",
    heroCta: 'Réserver un appel de 30 minutes', heroLink: 'Voir ce que nous avons bâti',
    appTitle: 'Comptes fournisseurs', appTag: 'Bâti pour vous', appLabel: 'Factures cette semaine', appSaved: 'Heures économisées ce mois-ci',
    flag: "<b>Signalée pour révision.</b> La facture de Northshore dépasse le bon de commande de 240 $. Envoyée à Marie pour approbation.",
    band: "Trop spécifique pour un logiciel standard. Trop petit pour un intégrateur mondial. C'est notre terrain.",
    svcEyebrow: 'Ce que nous faisons', svcTitle: "Quatre façons de mettre l'IA au travail.",
    s1t: 'Applications internes', s1p: "L'outil que votre équipe réclame : un portail client, un tableau de bord des opérations, un assistant qui connaît vos documents. Bâti sur vos données, utilisé par vos gens.",
    s2t: 'Automatisation des processus', s2p: "Factures, réception des demandes, rapports, intégration, conciliations. L'IA lit, vérifie et achemine le travail. Votre équipe révise et approuve.",
    s3t: 'Conformité en vie privée', s3p: "Une IA qui respecte vos obligations en vertu de la Loi 25 du Québec et des règles semblables : inventaire des données, consentement, demandes d'accès et les registres pour le prouver.",
    s4t: 'Opération et amélioration', s4p: "Nous ne livrons pas un projet pour ensuite disparaître. Nous hébergeons, surveillons et améliorons ce que nous bâtissons, pour un forfait mensuel fixe.",
    whoEyebrow: 'Avec qui nous travaillons', whoTitle: 'Des entreprises établies, de 30 à 1 000 personnes.',
    w1t: 'Cabinets comptables', w1p: 'Automatisez la réception des clients, la collecte de documents et la préparation répétitive. Vos comptables gardent le jugement professionnel.',
    w2t: 'Fabrication et distribution', w2p: 'Commandes, soumissions, inventaire et paperasse fournisseurs qui circulent encore par courriel et tableur.',
    w3t: 'Commerce de détail et opérations', w3p: 'Vision par ordinateur et analytique qui transforment caméras et capteurs en décisions.',
    w4t: 'Services professionnels', w4p: 'Assistants de connaissances, flux de propositions et de rapports, portails clients.',
    proofEyebrow: 'Des preuves, pas un discours',
    proofTitle: "Nous avons bâti une plateforme d'IA qui roule aujourd'hui dans une boutique phare de luxe sur la Cinquième Avenue.",
    proofP: "Avant Sextant &amp; Co., notre fondateur a bâti une plateforme d'analytique vidéo en périphérie pour le commerce de détail : des appareils en magasin, des modèles d'IA déployés à distance, des données en direct pour le siège social. De l'idée à une boutique phare de luxe avec une équipe d'un fondateur et de l'IA. C'est ainsi que nous bâtissons pour vous.",
    st1: '30+', st1d: "pays servis par l'entreprise d'analytique du fondateur",
    st2: 'Semaines', st2d: "du premier appel à un système qui fonctionne",
    st3: '1', st3d: "bâtisseur senior par client, appuyé par l'IA",
    apEyebrow: 'Notre méthode', apTitle: 'Petite portée. Prix fixe. Et nous restons.',
    a1t: 'Trouver', a1p: 'Une séance de travail pour voir où va le temps et choisir la première chose à bâtir. Vous repartez avec une portée et un prix fixe.',
    a2t: 'Bâtir', a2p: 'De deux à six semaines. Vous voyez du logiciel fonctionnel chaque semaine, sur vos vraies données, testé par votre équipe.',
    a3t: 'Opérer', a3p: "Nous l'hébergeons, le surveillons et l'améliorons chaque mois, et choisissons ensemble la prochaine occasion.",
    faqEyebrow: 'Bonnes questions',
    q1: "Nous ne sommes pas une entreprise techno. Est-ce pour nous?", q1a: "Oui. C'est exactement pour vous que nous bâtissons. Vous connaissez votre entreprise; nous apportons la technologie.",
    q2: 'Faites-vous notre comptabilité ou notre travail juridique?', q2a: "Non. Nous automatisons les processus autour de ce travail, pour les cabinets et les équipes internes. Le jugement professionnel reste à vos gens.",
    q3: 'Où vont nos données?', q3a: 'Nous concevons en fonction de vos obligations en vie privée dès le départ, y compris la Loi 25, et gardons les données au Canada quand elles doivent y rester.',
    q4: 'Combien ça coûte?', q4a: "Un prix fixe pour le développement, convenu avant de commencer, puis un forfait mensuel pour l'opérer et l'améliorer. Aucune facturation à l'heure.",
    ctEyebrow: 'Commencez ici', ctTitle: 'Parlez-nous du processus qui vous fait perdre le plus de temps.',
    ctP: "Un appel de 30 minutes, sans présentation. Nous vous dirons honnêtement si l'IA peut le régler et ce que ça prendrait.",
    fName: 'Nom', fCompany: 'Entreprise', fMsg: "Qu'aimeriez-vous automatiser ou bâtir?", fSend: 'Envoyer',
    fNote: 'Ouvre un courriel à hello@sextantandco.com avec vos informations.',
    foot: "Une IA bâtie selon la façon dont votre entreprise travaille. Québec, Canada."
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var en = {};
  nodes.forEach(function (n) { en[n.getAttribute('data-i18n')] = n.innerHTML; });

  function setLang(lang) {
    var dict = lang === 'fr' ? fr : en;
    nodes.forEach(function (n) { var k = n.getAttribute('data-i18n'); if (dict[k]) n.innerHTML = dict[k]; });
    document.documentElement.lang = lang;
    var t = document.getElementById('lang-toggle');
    t.textContent = lang === 'fr' ? 'EN' : 'FR';
    t.setAttribute('aria-label', lang === 'fr' ? 'English' : 'Français');
    try { localStorage.setItem('lang', lang); } catch (e) {}
    if (rows) paint();
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var initial = saved || ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  if (initial === 'fr') setLang('fr');
  document.getElementById('lang-toggle').addEventListener('click', function () {
    setLang(document.documentElement.lang === 'fr' ? 'en' : 'fr');
  });


  // Hero demo: invoices move through the automated flow; one gets flagged for a human.
  var labels = {
    en: { read: 'Reading', check: 'Checking vs PO', ready: 'Ready to approve', done: 'Approved', flag: 'Needs review' },
    fr: { read: 'Lecture', check: 'Vérif. vs BC', ready: 'Prête à approuver', done: 'Approuvée', flag: 'À réviser' }
  };
  var paths = [['read','check','ready','done'], ['read','check','ready','done'], ['read','check','ready','done'], ['read','check','flag']];
  var rows = document.querySelectorAll('#rows li');
  var flagEl = document.querySelector('.flag');
  var hoursEl = document.getElementById('hours');
  var tick = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function state(i, t) {
    var p = paths[i], k = t - i * 2;
    if (k < 0) return null;
    return p[Math.min(k, p.length - 1)];
  }
  function paint() {
    var L = labels[document.documentElement.lang === 'fr' ? 'fr' : 'en'];
    var flagged = false;
    rows.forEach(function (row, i) {
      var st = reduce ? paths[i][paths[i].length - 1] : state(i, tick);
      var pill = row.querySelector('.pill');
      pill.className = 'pill' + (st ? ' s-' + st : '');
      pill.textContent = st ? L[st] : '';
      row.classList.toggle('active', !!st && st !== 'done' && st !== 'flag');
      if (st === 'flag') flagged = true;
    });
    flagEl.classList.toggle('show', flagged);
  }
  paint();
  if (!reduce) {
    setInterval(function () {
      tick = (tick + 1) % 14;
      if (tick === 9) hoursEl.textContent = '127';
      if (tick === 0) hoursEl.textContent = '126';
      paint();
    }, 900);
  }

  var form = document.getElementById('contact-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), company = form.company.value.trim(), msg = form.msg.value.trim();
    var subject = 'Sextant & Co. | ' + company;
    var body = msg + '\n\n' + name + '\n' + company;
    window.location.href = 'mailto:hello@sextantandco.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
