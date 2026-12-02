(function () {
  var fr = {
    skip: 'Aller au contenu',
    nav1: 'Approche', nav2: 'Expertises', nav3: 'Réalisations', nav4: 'Contact',
    heroEyebrow: "Partenaire indépendant d'implantation de l'IA",
    heroTitle: 'Nous bâtissons ce que l’IA rend possible<span class="dot">.</span>',
    heroLede: "Nous concevons, développons et intégrons des systèmes d'IA qui améliorent la façon dont les entreprises travaillent.",
    heroCta: 'Discutons', heroLink: 'Voir nos réalisations',
    dsTitle: 'Achalandage magasin', dsRange: '30 derniers jours', k1: 'Visiteurs', k2: 'Conversion', k3: 'Temps de visite', dsFoot: 'Achalandage (par heure)', dsHeat: 'Carte de chaleur',
    p1t: 'Applications sur mesure', p1s: 'Des outils propulsés par l’IA, bâtis pour votre entreprise',
    p2t: 'Flux de travail intelligents', p2s: 'Automatiser et simplifier les opérations',
    p3t: 'Systèmes d’IA et intégration', p3s: 'Des appareils en périphérie aux systèmes d’entreprise',
    capEyebrow: 'Expertises', capTitle: "Trop spécifique pour un logiciel standard. Trop petit pour un intégrateur mondial.",
    c1t: 'Applications d’affaires sur mesure', c1p: "L'outil que votre équipe réclame : un portail client, un tableau de bord des opérations, un assistant qui connaît vos documents. Bâti sur vos données, utilisé par vos gens.",
    c2t: 'Flux de travail intelligents', c2p: "Factures, réception des demandes, rapports, intégration, conciliations. L'IA lit, vérifie et achemine le travail. Votre équipe révise et approuve.",
    c3t: 'Systèmes d’IA et intégration', c3p: "L'IA branchée sur les systèmes que vous utilisez déjà, conçue pour respecter les règles de vie privée comme la Loi 25, puis hébergée, surveillée et améliorée chaque mois.",
    demoEyebrow: 'À quoi ça ressemble', demoTitle: 'Le travail avance. Vos gens gardent le contrôle.',
    demoP: "Un exemple de flux d'approbation que nous bâtissons pour les équipes financières et les cabinets comptables : l'IA lit chaque facture et la compare au bon de commande. Tout ce qui sort de l'ordinaire va à une personne.",
    appTitle: 'Comptes fournisseurs', appTag: 'Bâti pour vous', appLabel: 'Factures cette semaine', appSaved: 'Heures économisées ce mois-ci',
    flag: "<b>Signalée pour révision.</b> La facture de Northshore dépasse le bon de commande de 240 $. Envoyée à Marie pour approbation.",
    workEyebrow: 'Réalisations', workTitle: "Une plateforme d'IA en service dans une boutique phare de luxe sur la Cinquième Avenue.",
    workP: "Notre fondateur a bâti une plateforme d'analytique vidéo en périphérie pour le commerce de détail : des appareils en magasin, des modèles d'IA déployés à distance, des données en direct pour le siège social. De l'idée à une boutique phare de luxe, avec un fondateur et l'IA à l'ingénierie. C'est ainsi que nous bâtissons pour vous.",
    st1d: "pays servis par l'entreprise d'analytique du fondateur", st2: 'Semaines', st2d: 'du premier appel à un système qui fonctionne',
    apEyebrow: 'Approche', apTitle: 'Petite portée. Prix fixe. Et nous restons.',
    a1t: 'Trouver', a1p: 'Une séance de travail pour voir où va le temps et choisir la première chose à bâtir. Vous repartez avec une portée et un prix fixe.',
    a2t: 'Bâtir', a2p: 'De deux à six semaines. Du logiciel fonctionnel chaque semaine, sur vos vraies données, testé par votre équipe.',
    a3t: 'Opérer', a3p: "Nous l'hébergeons, le surveillons et l'améliorons chaque mois, et choisissons ensemble la prochaine occasion.",
    faqEyebrow: 'Questions',
    q1: 'Nous ne sommes pas une entreprise techno. Est-ce pour nous?', q1a: "Oui. C'est exactement pour vous que nous bâtissons. Vous connaissez votre entreprise; nous apportons la technologie.",
    q2: 'Faites-vous notre comptabilité ou notre travail juridique?', q2a: 'Non. Nous automatisons les processus autour de ce travail, pour les cabinets et les équipes internes. Le jugement professionnel reste à vos gens.',
    q3: 'Où vont nos données?', q3a: 'Nous concevons en fonction de vos obligations en vie privée dès le départ, y compris la Loi 25, et gardons les données au Canada quand elles doivent y rester.',
    q4: 'Combien ça coûte?', q4a: "Un prix fixe pour le développement, convenu avant de commencer, puis un forfait mensuel pour l'opérer et l'améliorer. Aucune facturation à l'heure.",
    ctEyebrow: 'Contact', ctTitle: 'Parlez-nous du processus qui vous coûte le plus de temps.',
    ctP: "Une conversation de 30 minutes, sans présentation. Nous vous dirons honnêtement si l'IA peut le régler et ce que ça prendrait.",
    fName: 'Nom', fCompany: 'Entreprise', fMsg: "Qu'aimeriez-vous automatiser ou bâtir?", fSend: 'Discutons',
    foot: "Partenaire indépendant d'implantation de l'IA. Québec, Canada."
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


  // Hero tablet: footfall bars rise and breathe.
  var barsEl = document.getElementById('bars');
  var base = [18, 26, 34, 48, 62, 78, 92, 84, 70, 58, 44, 30];
  var bars = base.map(function () { var b = document.createElement('span'); barsEl.appendChild(b); return b; });
  function setBars(jitter) { bars.forEach(function (b, i) { b.style.height = Math.max(8, Math.min(100, base[i] + (jitter ? (Math.random() - .5) * 14 : 0))) + '%'; }); }
  var reduceM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(function () { setBars(false); }, 300);
  var visEl = document.getElementById('k-visitors'), vis = 38421;
  if (!reduceM) setInterval(function () { setBars(true); vis += Math.floor(Math.random() * 3); visEl.textContent = vis.toLocaleString('en-US'); }, 2200);

  // Hero light streams: copper fibres flowing toward the tablet.
  var cv = document.getElementById('streams');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var lines = [];
    function resize() {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lines = [];
      for (var i = 0; i < 40; i++) lines.push({ o: (i - 20) / 20, a: .18 + Math.random() * .5, ph: Math.random() * 6.28, sp: .15 + Math.random() * .25, dots: [Math.random(), Math.random(), Math.random()] });
    }
    function pt(l, t, time) {
      var mobile = W < 1020;
      var P0 = [-60, H * (mobile ? .62 : .78)], P1 = [W * (mobile ? .4 : .32), H * (mobile ? .62 : .86)],
          P2 = [W * (mobile ? .6 : .46), H * (mobile ? .6 : .52)], P3 = [W * (mobile ? .95 : .64), H * (mobile ? .55 : .4)];
      var u = 1 - t;
      var x = u*u*u*P0[0] + 3*u*u*t*P1[0] + 3*u*t*t*P2[0] + t*t*t*P3[0];
      var y = u*u*u*P0[1] + 3*u*u*t*P1[1] + 3*u*t*t*P2[1] + t*t*t*P3[1];
      var spread = (mobile ? 30 : 46) * (1 - t * .85) + 5;
      y += l.o * spread + Math.sin(t * 6 + time * l.sp + l.ph) * 10 * (1 - t);
      return [x, y];
    }
    function draw(time) {
      time = time / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      lines.forEach(function (l) {
        ctx.beginPath();
        for (var t = 0; t <= 1.0001; t += .02) { var p = pt(l, t, time); t === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); }
        ctx.strokeStyle = 'rgba(226, 126, 66,' + l.a + ')'; ctx.lineWidth = 1.1; ctx.shadowColor = 'rgba(232, 120, 60, .9)'; ctx.shadowBlur = 6; ctx.stroke(); ctx.shadowBlur = 0;
        l.dots.forEach(function (d, k) {
          var t = (d + time * (.05 + k * .02)) % 1, p = pt(l, t, time);
          ctx.beginPath(); ctx.arc(p[0], p[1], 2, 0, 6.28);
          ctx.fillStyle = 'rgba(255, 214, 180,' + (.9 * Math.sin(t * 3.14)) + ')'; ctx.fill();
        });
      });
      ctx.globalCompositeOperation = 'source-over';
      if (!reduceM) requestAnimationFrame(draw);
    }
    resize(); window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  var form = document.getElementById('contact-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), company = form.company.value.trim(), msg = form.msg.value.trim();
    var subject = 'Sorell | ' + company;
    var body = msg + '\n\n' + name + '\n' + company;
    window.location.href = 'mailto:hello@sorellpartners.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
