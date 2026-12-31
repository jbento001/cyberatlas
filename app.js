/* CyberAtlas — app. Sem contas, sem rastreio: preferências guardadas só neste dispositivo. */
(function () {
  'use strict';

  var T = {
    pt: {
      tabs: ['Mapa', 'Alertas', 'Fugas', 'Ajuda'],
      subs: ['Incidentes no mundo', 'Falhas e avisos oficiais', 'Dados expostos recentemente', 'Fui atacado, e agora?'],
      themeToDark: 'Escuro', themeToLight: 'Claro', themeLabelDark: 'Mudar para tema escuro', themeLabelLight: 'Mudar para tema claro',
      langBtn: 'EN', langLabel: 'Switch to English',
      mineQ: 'Afeta-me? Escolha o que usa', mineHint: 'O que o afeta aparece primeiro. As escolhas ficam só neste dispositivo.',
      chips: { email: 'Email', sms: 'SMS', browser: 'Navegador', router: 'Router', net: 'Internet em casa', phone: 'Telemóvel', computer: 'Computador' },
      types: { ransom: 'Ransomware', phish: 'Burla / phishing', breach: 'Fuga de dados', outage: 'Indisponibilidade', router: 'Router', patch: 'Falha de segurança', other: 'Incidente' },
      exploited: 'A ser explorada', affects: 'Afeta-te', todo: 'O que fazer agora', read: 'Ler na fonte',
      autoTr: 'tradução automática', mapHint: 'Toque num país. Mostra onde está a vítima, quando a notícia o indica.',
      noPlace: function (n) { return n === 1 ? '1 notícia não indica o país.' : n + ' notícias não indicam o país.'; },
      pinLabel: function (c, n) { return c + ': ' + n + (n === 1 ? ' incidente' : ' incidentes'); },
      showAll: 'Ver todos os países', countries: 'Países com incidentes', onlyCountry: function (c) { return 'A mostrar só: ' + c; },
      empty: 'Sem itens nos últimos dias.', updated: 'Atualizado', sample: 'Dados de exemplo: a recolha automática ainda não está ligada.',
      stale: 'Os dados podem estar desatualizados.', offline: 'Sem ligação: a mostrar os últimos dados guardados.', loadFail: 'Não foi possível carregar os dados. Tente mais tarde.',
      people: function (n) { return n.toLocaleString('pt-PT') + ' contas afetadas'; },
      exposed: 'Dados expostos: ', breachDate: 'Data da fuga: ', checkEmail: 'Verificar o meu email', hibpNote: 'Abre o site Have I Been Pwned. O CyberAtlas não vê o seu email.',
      hibpCredit: 'Dados de fugas: Have I Been Pwned (CC BY 4.0).',
      helpSteps: [
        ['Proteja o email primeiro', 'A partir de um dispositivo seguro, mude a palavra-passe, termine as outras sessões e ative a verificação em dois passos. O email permite recuperar as outras contas.'],
        ['Contacte o banco, se houver dinheiro ou cartões em causa', 'Ligue para o número oficial que está no cartão. Não use contactos recebidos por mensagem.'],
        ['Mude palavras-passe repetidas', 'Onde usava a mesma palavra-passe, mude-a. Um gestor de palavras-passe ajuda.'],
        ['Guarde provas e denuncie', 'Faça capturas de ecrã das mensagens e apresente queixa. Em Portugal: Polícia Judiciária ou PSP/GNR; incidentes também podem ser reportados ao CERT.PT.']
      ],
      scamsTitle: 'Sinais de burla', scams: ['Urgência ("a sua conta será bloqueada hoje")', 'Pedido de códigos, palavras-passe ou dados do cartão', 'Ligações encurtadas ou endereços parecidos com os oficiais', 'Pagamentos pequenos para "desbloquear" uma encomenda', 'Alguém conhecido a pedir dinheiro por um número novo'],
      installTitle: 'Instalar a app', installBtn: 'Instalar o CyberAtlas',
      installIos: 'No iPhone: toque em Partilhar e depois em "Adicionar ao ecrã principal".',
      installOther: 'No Android: menu do navegador e "Instalar app" ou "Adicionar ao ecrã principal".',
      aboutTitle: 'Fontes e privacidade',
      about: 'O CyberAtlas resume automaticamente notícias e alertas públicos e liga sempre à fonte original. As ações sugeridas são conselhos gerais, iguais para cada tipo de incidente. Não há contas, publicidade nem rastreio; o tema, o idioma e as suas escolhas ficam só neste dispositivo.',
      sourcesLabel: 'Fontes: ',
      skip: 'Saltar para o conteúdo'
    },
    en: {
      tabs: ['Map', 'Alerts', 'Breaches', 'Help'],
      subs: ['Incidents worldwide', 'Flaws and official warnings', 'Recently exposed data', 'I was attacked. What now?'],
      themeToDark: 'Dark', themeToLight: 'Light', themeLabelDark: 'Switch to dark theme', themeLabelLight: 'Switch to light theme',
      langBtn: 'PT', langLabel: 'Mudar para português',
      mineQ: 'Does it affect me? Pick what you use', mineHint: 'What affects you comes first. Choices stay on this device only.',
      chips: { email: 'Email', sms: 'Text messages', browser: 'Web browser', router: 'Router', net: 'Home internet', phone: 'Phone', computer: 'Computer' },
      types: { ransom: 'Ransomware', phish: 'Scam / phishing', breach: 'Data breach', outage: 'Outage', router: 'Router', patch: 'Security flaw', other: 'Incident' },
      exploited: 'Being exploited', affects: 'Affects you', todo: 'What to do now', read: 'Read at source',
      autoTr: 'machine translation', mapHint: 'Tap a country. It shows where the victim is, when the story says so.',
      noPlace: function (n) { return n === 1 ? '1 story does not name a country.' : n + ' stories do not name a country.'; },
      pinLabel: function (c, n) { return c + ': ' + n + (n === 1 ? ' incident' : ' incidents'); },
      showAll: 'Show all countries', countries: 'Countries with incidents', onlyCountry: function (c) { return 'Showing only: ' + c; },
      empty: 'Nothing in the last few days.', updated: 'Updated', sample: 'Sample data: automatic collection is not connected yet.',
      stale: 'Data may be out of date.', offline: 'Offline: showing the last saved data.', loadFail: 'Could not load data. Please try again later.',
      people: function (n) { return n.toLocaleString('en-GB') + ' accounts affected'; },
      exposed: 'Exposed data: ', breachDate: 'Breach date: ', checkEmail: 'Check my email', hibpNote: 'Opens the Have I Been Pwned website. CyberAtlas never sees your email.',
      hibpCredit: 'Breach data: Have I Been Pwned (CC BY 4.0).',
      helpSteps: [
        ['Secure your email first', 'From a safe device, change the password, sign out other sessions and turn on two-step verification. Your email can reset your other accounts.'],
        ['Call your bank if money or cards are involved', 'Use the official number on your card. Never use contacts sent to you in a message.'],
        ['Change reused passwords', 'Wherever you used the same password, change it. A password manager helps.'],
        ['Keep evidence and report it', 'Take screenshots of the messages and report it to the police in your country.']
      ],
      scamsTitle: 'Signs of a scam', scams: ['Urgency ("your account will be blocked today")', 'Requests for codes, passwords or card details', 'Short links or addresses that look like the official ones', 'Small payments to "release" a parcel', 'Someone you know asking for money from a new number'],
      installTitle: 'Install the app', installBtn: 'Install CyberAtlas',
      installIos: 'On iPhone: tap Share, then "Add to Home Screen".',
      installOther: 'On Android: open the browser menu and tap "Install app" or "Add to Home screen".',
      aboutTitle: 'Sources and privacy',
      about: 'CyberAtlas automatically summarises public news and alerts and always links to the original source. Suggested actions are general advice, the same for each type of incident. There are no accounts, ads or tracking; theme, language and your choices stay on this device.',
      sourcesLabel: 'Sources: ',
      skip: 'Skip to content'
    }
  };

  var DO = {
    ransom: { pt: ['Guarde cópias dos ficheiros importantes fora do computador.', 'Se é cliente do serviço afetado, desconfie de contactos a pedir dados.'], en: ['Keep copies of important files off your computer.', 'If you use the affected service, distrust contacts asking for your details.'] },
    phish: { pt: ['Não abra ligações de mensagens inesperadas.', 'Confirme sempre no site ou na app oficial.'], en: ['Do not open links in unexpected messages.', 'Always check on the official website or app.'] },
    breach: { pt: ['Mude a palavra-passe desse serviço e onde usar a mesma.', 'Ative a verificação em dois passos.'], en: ['Change that password and anywhere you reuse it.', 'Turn on two-step verification.'] },
    outage: { pt: ['Siga a informação do serviço nos canais oficiais.', 'Desconfie de mensagens a oferecer compensações.'], en: ['Follow updates on the service\u2019s official channels.', 'Distrust messages offering compensation.'] },
    patch: { pt: ['Instale a atualização assim que estiver disponível.', 'Ative as atualizações automáticas.'], en: ['Install the update as soon as it is available.', 'Turn on automatic updates.'] },
    router: { pt: ['Atualize o software do router.', 'Mude a palavra-passe de origem do router.'], en: ['Update the router software.', 'Change the router\u2019s default password.'] },
    other: { pt: ['Mantenha o sistema e as apps atualizados.', 'Use palavras-passe diferentes e verificação em dois passos.'], en: ['Keep your system and apps up to date.', 'Use different passwords and two-step verification.'] }
  };
  var MONEY = { pt: 'Vigie os movimentos da conta e do cartão.', en: 'Watch your bank and card statements.' };
  var TONE = { ransom: 'red', phish: 'amber', breach: 'blue', outage: 'red', router: 'amber', patch: 'amber', other: 'grey' };
  var PIN = { ransom: 'red', outage: 'red', phish: 'amber', router: 'amber', patch: 'amber', breach: 'blue', other: 'blue' };
  var CHIP_IDS = ['email', 'sms', 'browser', 'router', 'net', 'phone', 'computer'];

  /* ---------- estado ---------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }

  var S = {
    lang: load('ca-lang', /^pt/i.test(navigator.language || '') ? 'pt' : 'en'),
    theme: document.documentElement.dataset.theme || 'light',
    tab: 0,
    mine: load('ca-mine', []),
    country: null,
    data: null,
    status: 'loading', // loading | live | cached | sample | fail
    installEvt: null
  };

  /* ---------- utilitários ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'text') n.textContent = v;
      else if (k === 'on') Object.keys(v).forEach(function (ev) { n.addEventListener(ev, v[ev]); });
      else if (k === 'class') n.className = v;
      else n.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function svgEl(tag, attrs, kids) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function safeUrl(u) { return typeof u === 'string' && /^https?:\/\//i.test(u) ? u : null; }
  function t() { return T[S.lang]; }
  function countryName(code) {
    try { return new Intl.DisplayNames([S.lang === 'pt' ? 'pt-PT' : 'en-GB'], { type: 'region' }).of(code); } catch (e) { return code; }
  }
  function ago(iso) {
    var d = new Date(iso); if (isNaN(d)) return '';
    var s = (d.getTime() - Date.now()) / 1000;
    var rtf; try { rtf = new Intl.RelativeTimeFormat(S.lang === 'pt' ? 'pt-PT' : 'en-GB', { numeric: 'auto' }); } catch (e) { return d.toLocaleDateString(); }
    var a = Math.abs(s);
    if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
    if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
    return rtf.format(Math.round(s / 86400), 'day');
  }
  function titleOf(it) {
    var tt = it.title || {};
    var txt = tt[S.lang] || tt[it.lang] || '';
    return { text: txt, translated: !!tt[S.lang] && it.lang !== S.lang };
  }
  function isMine(it) { return (it.svc || []).some(function (s) { return S.mine.indexOf(s) >= 0; }); }
  function mineFirst(list) { return list.filter(isMine).concat(list.filter(function (x) { return !isMine(x); })); }

  /* ---------- dados ---------- */
  function fetchJson(url, ms) {
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
    return fetch(url, { cache: 'no-store', signal: ctl ? ctl.signal : undefined, credentials: 'omit' })
      .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function valid(d) { return d && d.v === 1 && Array.isArray(d.news) && Array.isArray(d.alerts) && Array.isArray(d.breaches); }

  function loadData() {
    var url = (window.CYBERATLAS_DATA_URL || '').trim();
    var cached = load('ca-data', null);
    if (!url) {
      return fetchJson('data.sample.json', 10000).then(function (d) { S.data = d; S.status = 'sample'; render(); })
        .catch(function () { S.status = 'fail'; render(); });
    }
    if (valid(cached)) { S.data = cached; S.status = 'cached'; render(); }
    return fetchJson(url, 20000).then(function (d) {
      if (!valid(d)) throw new Error('invalid');
      S.data = d; S.status = 'live'; save('ca-data', d); render();
    }).catch(function () {
      if (!valid(cached)) S.status = 'fail';
      else S.status = 'cached';
      render();
    });
  }

  /* ---------- componentes ---------- */
  function check() {
    return svgEl('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
      [svgEl('path', { d: 'M3 8.5l3 3 7-7', fill: 'none', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
  }
  function todoBlock(type, extra) {
    var list = (DO[type] || DO.other)[S.lang].slice();
    if (extra) list.push(extra);
    return el('div', { class: 'todo' }, [el('strong', { text: t().todo })].concat(list.map(function (x) {
      return el('div', { class: 'todo-item' }, [check(), el('span', { text: x })]);
    })));
  }
  function metaRow(it, translated) {
    var bits = [it.srcName, ago(it.date)];
    if (it.country && it.country.code) bits.push(countryName(it.country.code));
    if (translated) bits.push(t().autoTr);
    var link = safeUrl(it.url);
    return el('div', { class: 'meta' }, [
      el('p', { class: 'muted', text: bits.filter(Boolean).join(' · ') }),
      link ? el('a', { href: link, target: '_blank', rel: 'noopener noreferrer', text: t().read }) : null
    ]);
  }
  function itemCard(it) {
    var tl = titleOf(it);
    var tags = [el('span', { class: 'tag ' + (TONE[it.type] || 'grey'), text: t().types[it.type] || t().types.other })];
    if (it.exploited) tags.push(el('span', { class: 'tag red', text: t().exploited }));
    if (isMine(it)) tags.push(el('span', { class: 'tag mine', text: t().affects }));
    return el('article', { class: 'card' }, [
      el('div', { class: 'tags' }, tags),
      el('h2', { text: tl.text }),
      todoBlock(it.type),
      metaRow(it, tl.translated)
    ]);
  }
  function breachCard(b) {
    var tags = [el('span', { class: 'tag blue', text: t().types.breach })];
    if (isMine(b)) tags.push(el('span', { class: 'tag mine', text: t().affects }));
    var cls = (b.classes && (b.classes[S.lang] || b.classes.en)) || [];
    var info = [];
    if (b.count) info.push(t().people(b.count));
    if (b.breachDate) info.push(t().breachDate + new Date(b.breachDate).toLocaleDateString(S.lang === 'pt' ? 'pt-PT' : 'en-GB'));
    return el('article', { class: 'card' }, [
      el('div', { class: 'tags' }, tags),
      el('h2', { text: b.name + (b.domain ? ' (' + b.domain + ')' : '') }),
      info.length ? el('p', { text: info.join(' · ') }) : null,
      cls.length ? el('p', { text: t().exposed + cls.slice(0, 8).join(', ') }) : null,
      todoBlock('breach', b.money ? MONEY[S.lang] : null),
      metaRow(b, false)
    ]);
  }
  function chipsBlock() {
    return el('section', { class: 'card', 'aria-labelledby': 'mine-q' }, [
      el('h2', { id: 'mine-q', class: 'section-title', text: t().mineQ }),
      el('div', { class: 'chips' }, CHIP_IDS.map(function (id) {
        var on = S.mine.indexOf(id) >= 0;
        return el('button', {
          type: 'button', class: 'chip', 'aria-pressed': on ? 'true' : 'false', text: t().chips[id],
          on: { click: function () {
            S.mine = on ? S.mine.filter(function (x) { return x !== id; }) : S.mine.concat(id);
            save('ca-mine', S.mine); render(true);
          } }
        });
      })),
      el('p', { class: 'hint', text: t().mineHint })
    ]);
  }
  function emptyBox() { return el('p', { class: 'empty', text: t().empty }); }

  /* ---------- ecrãs ---------- */
  function mapScreen(main) {
    var news = S.data.news || [];
    var groups = {};
    news.forEach(function (it) {
      if (!it.country || typeof it.country.lat !== 'number') return;
      var g = groups[it.country.code] || (groups[it.country.code] = { code: it.country.code, lat: it.country.lat, lon: it.country.lon, n: 0, worst: 'blue' });
      g.n++;
      var p = PIN[it.type] || 'blue';
      if (p === 'red' || (p === 'amber' && g.worst === 'blue')) g.worst = p;
    });
    var noPlace = news.filter(function (it) { return !it.country; }).length;

    var map = el('div', { class: 'map' });
    var svg = svgEl('svg', { viewBox: '0 0 358 144', 'aria-hidden': 'true', preserveAspectRatio: 'none' }, [svgEl('path', { d: window.CA_LAND || '' })]);
    map.appendChild(svg);
    Object.keys(groups).forEach(function (k) {
      var g = groups[k];
      var x = ((g.lon + 180) / 360) * 100;
      var y = (((85 - g.lat) / 360) * 358 / 144) * 100;
      var size = Math.min(26, 12 + g.n * 3);
      var on = S.country === g.code;
      var b = el('button', {
        type: 'button', class: 'pin', style: 'left:' + x.toFixed(2) + '%;top:' + y.toFixed(2) + '%',
        'aria-pressed': on ? 'true' : 'false', 'aria-label': t().pinLabel(countryName(g.code), g.n),
        on: { click: function () { S.country = on ? null : g.code; render(true); } }
      }, [el('span', { style: 'width:' + size + 'px;height:' + size + 'px;background:var(--pin-' + g.worst + ')' })]);
      map.appendChild(b);
    });
    main.appendChild(map);
    main.appendChild(el('p', { class: 'hint', text: t().mapHint + (noPlace ? ' ' + t().noPlace(noPlace) : '') }));
    var ranked = Object.keys(groups).map(function (k) { return groups[k]; })
      .sort(function (a, b) { return b.n - a.n || countryName(a.code).localeCompare(countryName(b.code)); }).slice(0, 15);
    if (ranked.length) {
      main.appendChild(el('div', { class: 'chips', role: 'group', 'aria-label': t().countries }, ranked.map(function (g) {
        var on = S.country === g.code;
        return el('button', {
          type: 'button', class: 'chip', 'aria-pressed': on ? 'true' : 'false', text: countryName(g.code) + ' (' + g.n + ')',
          on: { click: function () { S.country = on ? null : g.code; render(true); } }
        });
      })));
    }
    if (S.country) {
      main.appendChild(el('p', { class: 'section-title', text: t().onlyCountry(countryName(S.country)) }));
      main.appendChild(el('button', { type: 'button', class: 'row-btn', text: t().showAll, on: { click: function () { S.country = null; render(true); } } }));
    }
    main.appendChild(chipsBlock());
    var list = S.country ? news.filter(function (it) { return it.country && it.country.code === S.country; }) : mineFirst(news);
    if (!list.length) main.appendChild(emptyBox());
    list.forEach(function (it) { main.appendChild(itemCard(it)); });
  }

  function alertsScreen(main) {
    main.appendChild(chipsBlock());
    var list = mineFirst(S.data.alerts || []);
    if (!list.length) main.appendChild(emptyBox());
    list.forEach(function (it) { main.appendChild(itemCard(it)); });
  }

  function breachesScreen(main) {
    main.appendChild(el('a', { class: 'primary', href: 'https://haveibeenpwned.com/', target: '_blank', rel: 'noopener noreferrer', text: t().checkEmail }));
    main.appendChild(el('p', { class: 'hint', text: t().hibpNote }));
    var list = S.data.breaches || [];
    if (!list.length) main.appendChild(emptyBox());
    list.forEach(function (b) { main.appendChild(breachCard(b)); });
    main.appendChild(el('p', { class: 'foot', text: t().hibpCredit }));
  }

  function helpScreen(main) {
    main.appendChild(el('article', { class: 'card' }, [
      el('h2', { text: t().subs[3] }),
      el('ol', { class: 'steps' }, t().helpSteps.map(function (s) {
        return el('li', {}, [el('strong', { text: s[0] + '. ' }), s[1]]);
      }))
    ]));
    main.appendChild(el('article', { class: 'card' }, [
      el('h2', { text: t().scamsTitle }),
      el('ul', { class: 'steps' }, t().scams.map(function (s) { return el('li', { text: s }); }))
    ]));
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (!standalone) {
      main.appendChild(el('article', { class: 'card' }, [
        el('h2', { text: t().installTitle }),
        S.installEvt ? el('button', { type: 'button', class: 'primary', text: t().installBtn, on: { click: function () {
          var e = S.installEvt; S.installEvt = null; e.prompt(); e.userChoice.then(function () { render(true); });
        } } }) : el('p', { text: ios ? t().installIos : t().installOther })
      ]));
    }
    var names = (S.data && S.data.sources ? S.data.sources : []).map(function (s) { return s.name; }).join(', ');
    main.appendChild(el('article', { class: 'card' }, [
      el('h2', { text: t().aboutTitle }),
      el('p', { text: t().about }),
      names ? el('p', { class: 'muted', text: t().sourcesLabel + names + '.' }) : null,
      el('p', { class: 'muted', text: t().hibpCredit })
    ]));
  }

  /* ---------- render ---------- */
  function banner() {
    var b = document.getElementById('banner');
    var msg = null;
    if (S.status === 'sample') msg = t().sample;
    else if (S.status === 'fail') msg = t().loadFail;
    else if (S.status === 'cached' && !navigator.onLine) msg = t().offline;
    else if (S.data && S.data.updatedAt && Date.now() - new Date(S.data.updatedAt).getTime() > 6 * 3600 * 1000) msg = t().stale;
    b.hidden = !msg; b.textContent = msg || '';
  }

  function render(keepScroll) {
    var L = t();
    document.documentElement.lang = S.lang === 'pt' ? 'pt-PT' : 'en';
    document.querySelector('.skip').textContent = L.skip;
    document.getElementById('title').textContent = L.tabs[S.tab];
    var sub = L.subs[S.tab];
    if (S.data && S.data.updatedAt && S.tab < 3) sub += ' · ' + L.updated + ' ' + ago(S.data.updatedAt);
    document.getElementById('subtitle').textContent = sub;

    var bt = document.getElementById('btn-theme');
    bt.textContent = S.theme === 'dark' ? L.themeToLight : L.themeToDark;
    bt.setAttribute('aria-label', S.theme === 'dark' ? L.themeLabelLight : L.themeLabelDark);
    var bl = document.getElementById('btn-lang');
    bl.textContent = L.langBtn; bl.setAttribute('aria-label', L.langLabel);

    var nav = document.getElementById('tabs');
    nav.textContent = '';
    L.tabs.forEach(function (name, i) {
      nav.appendChild(el('button', {
        type: 'button', class: 'tab', text: name, 'aria-current': i === S.tab ? 'page' : null,
        on: { click: function () { S.tab = i; S.country = null; render(); document.getElementById('main').focus({ preventScroll: true }); } }
      }));
    });

    banner();
    var main = document.getElementById('main');
    var top = main.scrollTop;
    main.textContent = '';
    if (!S.data) {
      main.appendChild(el('p', { class: 'empty', text: S.status === 'fail' ? L.loadFail : '…' }));
    } else {
      [mapScreen, alertsScreen, breachesScreen, helpScreen][S.tab](main);
    }
    main.scrollTop = keepScroll ? top : 0;
  }

  /* ---------- arranque ---------- */
  document.getElementById('btn-theme').addEventListener('click', function () {
    S.theme = S.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = S.theme;
    try { localStorage.setItem('ca-theme', S.theme); } catch (e) { /* ignorar */ }
    render(true);
  });
  document.getElementById('btn-lang').addEventListener('click', function () {
    S.lang = S.lang === 'pt' ? 'en' : 'pt'; save('ca-lang', S.lang); render(true);
  });
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); S.installEvt = e; if (S.tab === 3) render(true); });
  window.addEventListener('online', function () { loadData(); });
  window.addEventListener('offline', function () { banner(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && S.data && S.data.updatedAt && Date.now() - new Date(S.data.updatedAt).getTime() > 30 * 60 * 1000) loadData();
  });

  render();
  loadData();
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () { /* a app funciona sem modo offline */ });
  }
})();
