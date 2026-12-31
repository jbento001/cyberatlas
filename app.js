/* AttackAware — app. Sem contas, sem rastreio: preferências guardadas só neste dispositivo. */
(function () {
  'use strict';

  /* ================= Textos ================= */
  var T = {
    pt: {
      locale: 'pt-PT',
      tabs: ['Mapa', 'Alertas', 'Fugas', 'Histórico', 'Ajuda'],
      titles: ['Incidentes no mundo', 'Alertas', 'Fugas de dados', 'Histórico', 'Ajuda'],
      subs: ['', 'Falhas a ser exploradas e avisos oficiais', 'Serviços que expuseram dados de clientes', 'Evolução dos incidentes ao longo do tempo', 'O que fazer e como prevenir'],
      push: 'Alertas no telemóvel', pushModes: ['Urgentes', 'Urgentes + resumo', 'Só resumo'],
      pushHint: 'Urgentes: falhas a ser exploradas em produtos comuns (e alertas do CERT.PT, em português). Resumo: um aviso por dia às 19h. Máximo de 4 alertas urgentes por dia.',
      pushEnable: 'Ativar alertas', pushAllow: 'Permitir notificações', pushOff: 'Desativar alertas', pushOn: 'Alertas ativos neste dispositivo.',
      pushLoading: 'A preparar…', pushDenied: 'As notificações estão bloqueadas nas definições do navegador ou do telemóvel.',
      pushNoSupport: 'Este navegador não suporta notificações.', pushIos: 'No iPhone, instale primeiro a app no ecrã principal e abra-a a partir do ícone.',
      pushFail: 'Não foi possível ligar o serviço de alertas. Tente mais tarde.', pushCard: 'Receba um aviso quando surgir uma falha a ser explorada.', pushCardBtn: 'Configurar alertas',
      pushPrivacy: 'Se ativar os alertas, o serviço OneSignal guarda a subscrição deste dispositivo, o idioma e o modo escolhido. Pode desativar a qualquer momento.',
      settings: 'Definições', close: 'Fechar', theme: 'Tema', themes: ['Dispositivo', 'Claro', 'Escuro'], language: 'Idioma',
      updated: function (a) { return 'Atualizado ' + a; },
      stats: ['Incidentes nas últimas 24 h', 'Falhas exploradas (7 dias)', 'Fugas novas (7 dias)'],
      zoomIn: 'Aproximar', zoomOut: 'Afastar', world: 'Mundo', less: 'Menos', more: 'Mais',
      mapHint: 'Toque num país colorido ou escolha-o na lista. O mapa mostra onde está a vítima, quando a notícia o indica.',
      noPlace: function (n) { return n === 1 ? '1 notícia sem país indicado.' : n + ' notícias sem país indicado.'; },
      countries: 'Países com incidentes', all: 'Todos', filterBy: 'Filtrar por tipo', onlyMine: 'O que me afeta',
      inCountry: function (c, n) { return n + (n === 1 ? ' incidente em ' : ' incidentes em ') + c; },
      pinLabel: function (c, n) { return c + ': ' + n + (n === 1 ? ' incidente' : ' incidentes'); },
      mine: 'Os meus serviços', mineNone: 'Escolha o que usa para ver primeiro o que o afeta',
      mineSome: function (n) { return n + (n === 1 ? ' escolhido' : ' escolhidos'); },
      mineHint: 'O que o afeta fica marcado com "Afeta-te" e pode filtrar por "O que me afeta". As escolhas ficam só neste dispositivo.',
      chips: { email: 'Email', sms: 'SMS', browser: 'Navegador', router: 'Router', net: 'Internet em casa', phone: 'Telemóvel', computer: 'Computador' },
      types: { ransom: 'Ransomware', phish: 'Burla', breach: 'Fuga de dados', outage: 'Serviço em baixo', patch: 'Falha de segurança', router: 'Router', other: 'Incidente' },
      groups: { ransom: 'Ransomware', phish: 'Burlas', breach: 'Fugas', flaw: 'Falhas', other: 'Outros' },
      exploited: 'A ser explorada', affects: 'Afeta-te', todo: 'O que fazer agora', read: 'Fonte', share: 'Partilhar',
      copied: 'Ligação copiada', autoTr: 'tradução automática', empty: 'Sem itens para mostrar.',
      sample: 'Dados de exemplo: a recolha automática ainda não está ligada.', stale: 'Os dados podem estar desatualizados.',
      offline: 'Sem ligação: a mostrar os últimos dados guardados.', loadFail: 'Não foi possível carregar os dados. Tente mais tarde.',
      people: function (n) { return n.toLocaleString('pt-PT') + ' contas'; }, exposed: 'Dados expostos: ', breachDate: 'Fuga em ',
      checkEmail: 'Verificar o meu email', hibpNote: 'Abre o site Have I Been Pwned. O AttackAware não vê o seu email.',
      hibpCredit: 'Dados de fugas: Have I Been Pwned (CC BY 4.0).',
      down: 'Um serviço não funciona?', downText: 'Veja se outras pessoas têm o mesmo problema.', downPt: 'Downdetector Portugal', downWorld: 'Outros países',
      ranges: ['30 dias', '90 dias', '12 meses'], totals: ['Notícias', 'Alertas', 'Fugas'],
      chartLabel: function (n, r) { return n + ' registos em ' + r + '.'; }, topCountries: 'Países mais afetados',
      recent: 'Registo dos últimos 60 dias', showMore: 'Mostrar mais', today: 'Hoje', yesterday: 'Ontem',
      historyStart: 'O histórico vai crescendo a cada hora. Volte daqui a uns dias para ver a evolução.',
      checkTitle: 'Proteger-me em 10 minutos', checkDone: function (a, b) { return a + ' de ' + b + ' feitos'; },
      checks: ['Ative a verificação em dois passos no email.', 'Use um gestor de palavras-passe ou, pelo menos, uma palavra-passe diferente em cada site.', 'Ative as atualizações automáticas no telemóvel e no computador.', 'Mude a palavra-passe de origem do router de casa.', 'Verifique o seu email no Have I Been Pwned.', 'Combine com a família uma palavra-código para pedidos de dinheiro.'],
      helpTitle: 'Fui atacado, e agora?',
      helpSteps: [
        ['Proteja o email primeiro', 'A partir de um dispositivo seguro, mude a palavra-passe, termine as outras sessões e ative a verificação em dois passos. O email permite recuperar as outras contas.'],
        ['Contacte o banco, se houver dinheiro ou cartões em causa', 'Ligue para o número oficial que está no cartão. Não use contactos recebidos por mensagem.'],
        ['Mude palavras-passe repetidas', 'Onde usava a mesma palavra-passe, mude-a.'],
        ['Guarde provas e denuncie', 'Faça capturas de ecrã e apresente queixa à Polícia Judiciária, PSP ou GNR. Incidentes também podem ser reportados ao CERT.PT.']
      ],
      scamsTitle: 'Sinais de burla', scams: ['Urgência ("a sua conta será bloqueada hoje")', 'Pedido de códigos, palavras-passe ou dados do cartão', 'Ligações encurtadas ou endereços parecidos com os oficiais', 'Pagamentos pequenos para "libertar" uma encomenda', 'Alguém conhecido a pedir dinheiro a partir de um número novo'],
      installTitle: 'Instalar a app', installBtn: 'Instalar o AttackAware',
      installIos: 'No iPhone: toque em Partilhar e depois em "Adicionar ao ecrã principal".',
      installOther: 'No Android: menu do navegador e "Instalar app" ou "Adicionar ao ecrã principal".',
      privacyLink: 'Política de privacidade', contactLink: 'Contacto',
      aboutTitle: 'Fontes e privacidade',
      about: 'O AttackAware resume automaticamente notícias e alertas públicos e liga sempre à fonte original. As ações sugeridas são conselhos gerais, iguais para cada tipo de incidente. Não há contas, publicidade nem rastreio: as visitas são apenas contadas de forma anónima, sem cookies. Tema, idioma e escolhas ficam só neste dispositivo.',
      sourcesLabel: 'Fontes: ', skip: 'Saltar para o conteúdo'
    },
    en: {
      locale: 'en-GB',
      tabs: ['Map', 'Alerts', 'Breaches', 'History', 'Help'],
      titles: ['Incidents worldwide', 'Alerts', 'Data breaches', 'History', 'Help'],
      subs: ['', 'Flaws being exploited and official warnings', 'Services that exposed customer data', 'How incidents evolve over time', 'What to do and how to prevent it'],
      push: 'Phone alerts', pushModes: ['Urgent', 'Urgent + summary', 'Summary only'],
      pushHint: 'Urgent: flaws being exploited in common products (and CERT.PT alerts, in Portuguese). Summary: one message a day at 7 pm Lisbon time. At most 4 urgent alerts a day.',
      pushEnable: 'Turn on alerts', pushAllow: 'Allow notifications', pushOff: 'Turn off alerts', pushOn: 'Alerts are on for this device.',
      pushLoading: 'Getting ready…', pushDenied: 'Notifications are blocked in your browser or phone settings.',
      pushNoSupport: 'This browser does not support notifications.', pushIos: 'On iPhone, first add the app to your Home Screen and open it from the icon.',
      pushFail: 'Could not reach the alerts service. Please try again later.', pushCard: 'Get notified when a flaw is being exploited.', pushCardBtn: 'Set up alerts',
      pushPrivacy: 'If you turn on alerts, the OneSignal service stores this device\u2019s subscription, language and chosen mode. You can turn them off at any time.',
      settings: 'Settings', close: 'Close', theme: 'Theme', themes: ['Device', 'Light', 'Dark'], language: 'Language',
      updated: function (a) { return 'Updated ' + a; },
      stats: ['Incidents in the last 24 h', 'Exploited flaws (7 days)', 'New breaches (7 days)'],
      zoomIn: 'Zoom in', zoomOut: 'Zoom out', world: 'World', less: 'Fewer', more: 'More',
      mapHint: 'Tap a coloured country or pick it from the list. The map shows where the victim is, when the story says so.',
      noPlace: function (n) { return n === 1 ? '1 story names no country.' : n + ' stories name no country.'; },
      countries: 'Countries with incidents', all: 'All', filterBy: 'Filter by type', onlyMine: 'Affects me',
      inCountry: function (c, n) { return n + (n === 1 ? ' incident in ' : ' incidents in ') + c; },
      pinLabel: function (c, n) { return c + ': ' + n + (n === 1 ? ' incident' : ' incidents'); },
      mine: 'My services', mineNone: 'Pick what you use to see what affects you first',
      mineSome: function (n) { return n + ' selected'; },
      mineHint: 'What affects you is tagged "Affects you" and you can filter by "Affects me". Choices stay on this device only.',
      chips: { email: 'Email', sms: 'Text messages', browser: 'Web browser', router: 'Router', net: 'Home internet', phone: 'Phone', computer: 'Computer' },
      types: { ransom: 'Ransomware', phish: 'Scam', breach: 'Data breach', outage: 'Outage', patch: 'Security flaw', router: 'Router', other: 'Incident' },
      groups: { ransom: 'Ransomware', phish: 'Scams', breach: 'Breaches', flaw: 'Flaws', other: 'Other' },
      exploited: 'Being exploited', affects: 'Affects you', todo: 'What to do now', read: 'Source', share: 'Share',
      copied: 'Link copied', autoTr: 'machine translation', empty: 'Nothing to show.',
      sample: 'Sample data: automatic collection is not connected yet.', stale: 'Data may be out of date.',
      offline: 'Offline: showing the last saved data.', loadFail: 'Could not load data. Please try again later.',
      people: function (n) { return n.toLocaleString('en-GB') + ' accounts'; }, exposed: 'Exposed data: ', breachDate: 'Breached on ',
      checkEmail: 'Check my email', hibpNote: 'Opens the Have I Been Pwned website. AttackAware never sees your email.',
      hibpCredit: 'Breach data: Have I Been Pwned (CC BY 4.0).',
      down: 'Is a service not working?', downText: 'See whether other people have the same problem.', downPt: 'Downdetector Portugal', downWorld: 'Other countries',
      ranges: ['30 days', '90 days', '12 months'], totals: ['News', 'Alerts', 'Breaches'],
      chartLabel: function (n, r) { return n + ' records in ' + r + '.'; }, topCountries: 'Most affected countries',
      recent: 'Log of the last 60 days', showMore: 'Show more', today: 'Today', yesterday: 'Yesterday',
      historyStart: 'History grows every hour. Come back in a few days to see the trend.',
      checkTitle: 'Protect myself in 10 minutes', checkDone: function (a, b) { return a + ' of ' + b + ' done'; },
      checks: ['Turn on two-step verification for your email.', 'Use a password manager, or at least a different password for each site.', 'Turn on automatic updates on your phone and computer.', 'Change the default password of your home router.', 'Check your email on Have I Been Pwned.', 'Agree a code word with your family for money requests.'],
      helpTitle: 'I was attacked. What now?',
      helpSteps: [
        ['Secure your email first', 'From a safe device, change the password, sign out other sessions and turn on two-step verification. Your email can reset your other accounts.'],
        ['Call your bank if money or cards are involved', 'Use the official number on your card. Never use contacts sent to you in a message.'],
        ['Change reused passwords', 'Wherever you used the same password, change it.'],
        ['Keep evidence and report it', 'Take screenshots and report it to the police in your country.']
      ],
      scamsTitle: 'Signs of a scam', scams: ['Urgency ("your account will be blocked today")', 'Requests for codes, passwords or card details', 'Short links or addresses that look like the official ones', 'Small payments to "release" a parcel', 'Someone you know asking for money from a new number'],
      installTitle: 'Install the app', installBtn: 'Install AttackAware',
      installIos: 'On iPhone: tap Share, then "Add to Home Screen".',
      installOther: 'On Android: open the browser menu and tap "Install app" or "Add to Home screen".',
      privacyLink: 'Privacy policy', contactLink: 'Contact',
      aboutTitle: 'Sources and privacy',
      about: 'AttackAware automatically summarises public news and alerts and always links to the original source. Suggested actions are general advice, the same for each type of incident. There are no accounts, ads or tracking: visits are only counted anonymously, without cookies. Theme, language and choices stay on this device.',
      sourcesLabel: 'Sources: ', skip: 'Skip to content'
    },
    fr: {
      locale: 'fr-FR',
      tabs: ['Carte', 'Alertes', 'Fuites', 'Historique', 'Aide'],
      titles: ['Incidents dans le monde', 'Alertes', 'Fuites de données', 'Historique', 'Aide'],
      subs: ['', 'Failles exploitées et avis officiels', 'Services ayant exposé des données de clients', 'Évolution des incidents dans le temps', 'Que faire et comment se protéger'],
      push: 'Alertes sur le téléphone', pushModes: ['Urgentes', 'Urgentes + résumé', 'Résumé seul'],
      pushHint: 'Urgentes : failles exploitées dans des produits courants (et alertes du CERT.PT, en portugais). Résumé : un message par jour à 19 h (heure de Lisbonne). Au plus 4 alertes urgentes par jour.',
      pushEnable: 'Activer les alertes', pushAllow: 'Autoriser les notifications', pushOff: 'Désactiver les alertes', pushOn: 'Alertes activées sur cet appareil.',
      pushLoading: 'Préparation…', pushDenied: 'Les notifications sont bloquées dans les réglages du navigateur ou du téléphone.',
      pushNoSupport: 'Ce navigateur ne prend pas en charge les notifications.', pushIos: 'Sur iPhone, ajoutez d\u2019abord l\u2019app à l\u2019écran d\u2019accueil et ouvrez-la depuis l\u2019icône.',
      pushFail: 'Impossible de joindre le service d\u2019alertes. Réessayez plus tard.', pushCard: 'Soyez prévenu quand une faille est exploitée.', pushCardBtn: 'Configurer les alertes',
      pushPrivacy: 'Si vous activez les alertes, le service OneSignal enregistre l\u2019abonnement de cet appareil, la langue et le mode choisi. Vous pouvez les désactiver à tout moment.',
      settings: 'Réglages', close: 'Fermer', theme: 'Thème', themes: ['Appareil', 'Clair', 'Sombre'], language: 'Langue',
      updated: function (a) { return 'Mis à jour ' + a; },
      stats: ['Incidents des dernières 24 h', 'Failles exploitées (7 jours)', 'Nouvelles fuites (7 jours)'],
      zoomIn: 'Zoomer', zoomOut: 'Dézoomer', world: 'Monde', less: 'Moins', more: 'Plus',
      mapHint: 'Touchez un pays coloré ou choisissez-le dans la liste. La carte montre où se trouve la victime, quand l\u2019article l\u2019indique.',
      noPlace: function (n) { return n === 1 ? '1 article sans pays indiqué.' : n + ' articles sans pays indiqué.'; },
      countries: 'Pays touchés', all: 'Tous', filterBy: 'Filtrer par type', onlyMine: 'Ce qui me concerne',
      inCountry: function (c, n) { return n + (n === 1 ? ' incident : ' : ' incidents : ') + c; },
      pinLabel: function (c, n) { return c + ' : ' + n + (n === 1 ? ' incident' : ' incidents'); },
      mine: 'Mes services', mineNone: 'Choisissez ce que vous utilisez pour repérer ce qui vous concerne',
      mineSome: function (n) { return n + (n === 1 ? ' choisi' : ' choisis'); },
      mineHint: 'Ce qui vous concerne est marqué « Vous concerne ». Vos choix restent sur cet appareil.',
      chips: { email: 'E-mail', sms: 'SMS', browser: 'Navigateur', router: 'Box / routeur', net: 'Internet à la maison', phone: 'Téléphone', computer: 'Ordinateur' },
      types: { ransom: 'Rançongiciel', phish: 'Arnaque', breach: 'Fuite de données', outage: 'Service en panne', patch: 'Faille de sécurité', router: 'Routeur', other: 'Incident' },
      groups: { ransom: 'Rançongiciels', phish: 'Arnaques', breach: 'Fuites', flaw: 'Failles', other: 'Autres' },
      exploited: 'Exploitée', affects: 'Vous concerne', todo: 'Que faire maintenant', read: 'Source', share: 'Partager',
      copied: 'Lien copié', autoTr: 'traduction automatique', empty: 'Rien à afficher.',
      sample: 'Données d\u2019exemple : la collecte automatique n\u2019est pas encore connectée.', stale: 'Les données ne sont peut-être pas à jour.',
      offline: 'Hors ligne : affichage des dernières données enregistrées.', loadFail: 'Impossible de charger les données. Réessayez plus tard.',
      people: function (n) { return n.toLocaleString('fr-FR') + ' comptes'; }, exposed: 'Données exposées : ', breachDate: 'Fuite le ',
      checkEmail: 'Vérifier mon e-mail', hibpNote: 'Ouvre le site Have I Been Pwned. AttackAware ne voit jamais votre e-mail.',
      hibpCredit: 'Données de fuites : Have I Been Pwned (CC BY 4.0).',
      down: 'Un service ne fonctionne pas ?', downText: 'Vérifiez si d\u2019autres personnes ont le même problème.', downPt: 'Downdetector Portugal', downWorld: 'Autres pays',
      ranges: ['30 jours', '90 jours', '12 mois'], totals: ['Actualités', 'Alertes', 'Fuites'],
      chartLabel: function (n, r) { return n + ' entrées sur ' + r + '.'; }, topCountries: 'Pays les plus touchés',
      recent: 'Journal des 60 derniers jours', showMore: 'Afficher plus', today: 'Aujourd\u2019hui', yesterday: 'Hier',
      historyStart: 'L\u2019historique s\u2019enrichit chaque heure. Revenez dans quelques jours pour voir l\u2019évolution.',
      checkTitle: 'Me protéger en 10 minutes', checkDone: function (a, b) { return a + ' sur ' + b + ' faits'; },
      checks: ['Activez la validation en deux étapes pour votre e-mail.', 'Utilisez un gestionnaire de mots de passe, ou au moins un mot de passe différent par site.', 'Activez les mises à jour automatiques sur votre téléphone et votre ordinateur.', 'Changez le mot de passe d\u2019origine de votre box ou routeur.', 'Vérifiez votre e-mail sur Have I Been Pwned.', 'Convenez d\u2019un mot de code en famille pour les demandes d\u2019argent.'],
      helpTitle: 'J\u2019ai été attaqué. Que faire ?',
      helpSteps: [
        ['Sécurisez d\u2019abord votre e-mail', 'Depuis un appareil sûr, changez le mot de passe, déconnectez les autres sessions et activez la validation en deux étapes. Votre e-mail permet de récupérer vos autres comptes.'],
        ['Appelez votre banque si de l\u2019argent ou des cartes sont en jeu', 'Utilisez le numéro officiel au dos de votre carte. N\u2019utilisez jamais un contact reçu par message.'],
        ['Changez les mots de passe réutilisés', 'Partout où vous utilisiez le même mot de passe, changez-le.'],
        ['Gardez des preuves et portez plainte', 'Faites des captures d\u2019écran et signalez-le à la police de votre pays.']
      ],
      scamsTitle: 'Signes d\u2019arnaque', scams: ['L\u2019urgence (« votre compte sera bloqué aujourd\u2019hui »)', 'Une demande de codes, de mots de passe ou de données de carte', 'Des liens raccourcis ou des adresses qui ressemblent aux officielles', 'Un petit paiement pour « débloquer » un colis', 'Un proche qui demande de l\u2019argent depuis un nouveau numéro'],
      installTitle: 'Installer l\u2019app', installBtn: 'Installer AttackAware',
      installIos: 'Sur iPhone : touchez Partager, puis « Sur l\u2019écran d\u2019accueil ».',
      installOther: 'Sur Android : menu du navigateur, puis « Installer l\u2019application » ou « Ajouter à l\u2019écran d\u2019accueil ».',
      privacyLink: 'Politique de confidentialité', contactLink: 'Contact',
      aboutTitle: 'Sources et confidentialité',
      about: 'AttackAware résume automatiquement des actualités et des alertes publiques et renvoie toujours à la source d\u2019origine. Les actions proposées sont des conseils généraux, identiques pour chaque type d\u2019incident. Pas de compte, pas de publicité, pas de suivi : les visites sont seulement comptées de façon anonyme, sans cookies. Thème, langue et choix restent sur cet appareil.',
      sourcesLabel: 'Sources : ', skip: 'Aller au contenu'
    }
  };

  var DO = {
    ransom: { pt: ['Guarde cópias dos ficheiros importantes fora do computador.', 'Se é cliente do serviço afetado, desconfie de contactos a pedir dados.'], en: ['Keep copies of important files off your computer.', 'If you use the affected service, distrust contacts asking for your details.'], fr: ['Gardez une copie de vos fichiers importants hors de l\u2019ordinateur.', 'Si vous êtes client du service touché, méfiez-vous des contacts qui demandent vos données.'] },
    phish: { pt: ['Não abra ligações de mensagens inesperadas.', 'Confirme sempre no site ou na app oficial.'], en: ['Do not open links in unexpected messages.', 'Always check on the official website or app.'], fr: ['N\u2019ouvrez pas les liens des messages inattendus.', 'Vérifiez toujours sur le site ou l\u2019app officiels.'] },
    breach: { pt: ['Mude a palavra-passe desse serviço e onde usar a mesma.', 'Ative a verificação em dois passos.'], en: ['Change that password and anywhere you reuse it.', 'Turn on two-step verification.'], fr: ['Changez ce mot de passe et partout où vous le réutilisez.', 'Activez la validation en deux étapes.'] },
    outage: { pt: ['Siga a informação do serviço nos canais oficiais.', 'Desconfie de mensagens a oferecer compensações.'], en: ['Follow updates on the service\u2019s official channels.', 'Distrust messages offering compensation.'], fr: ['Suivez les informations du service sur ses canaux officiels.', 'Méfiez-vous des messages proposant une compensation.'] },
    patch: { pt: ['Instale a atualização assim que estiver disponível.', 'Ative as atualizações automáticas.'], en: ['Install the update as soon as it is available.', 'Turn on automatic updates.'], fr: ['Installez la mise à jour dès qu\u2019elle est disponible.', 'Activez les mises à jour automatiques.'] },
    router: { pt: ['Atualize o software do router.', 'Mude a palavra-passe de origem do router.'], en: ['Update the router software.', 'Change the router\u2019s default password.'], fr: ['Mettez à jour le logiciel du routeur.', 'Changez le mot de passe d\u2019origine du routeur.'] },
    other: { pt: ['Mantenha o sistema e as apps atualizados.', 'Use palavras-passe diferentes e verificação em dois passos.'], en: ['Keep your system and apps up to date.', 'Use different passwords and two-step verification.'], fr: ['Gardez le système et les apps à jour.', 'Utilisez des mots de passe différents et la validation en deux étapes.'] }
  };
  var MONEY = { pt: 'Vigie os movimentos da conta e do cartão.', en: 'Watch your bank and card statements.', fr: 'Surveillez vos relevés bancaires et de carte.' };
  var TONE = { ransom: 'red', phish: 'amber', breach: 'blue', outage: 'violet', patch: 'violet', router: 'violet', other: 'grey' };
  var GROUP = { ransom: 'ransom', phish: 'phish', breach: 'breach', patch: 'flaw', router: 'flaw', outage: 'other', other: 'other' };
  var GROUP_ORDER = ['ransom', 'phish', 'breach', 'flaw', 'other'];
  var GROUP_COLOR = { ransom: '--red', phish: '--amber', breach: '--blue', flaw: '--violet', other: '--grey' };
  var TYPE_ORDER = ['ransom', 'phish', 'breach', 'patch', 'router', 'outage', 'other'];
  var CHIP_IDS = ['email', 'sms', 'browser', 'router', 'net', 'phone', 'computer'];

  var ICON = {
    ransom: 'M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5zM12 15v2',
    phish: 'M4 6h16v12H4zM4 7l8 6 8-6M17 15l3 3',
    breach: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3M20 6v4M4 12v6c0 1.7 3.6 3 8 3M17 14l4 4M21 14l-4 4',
    outage: 'M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01M3 3l18 18',
    patch: 'M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6zM12 8v5M12 16h.01',
    router: 'M3 14h18v6H3zM7 17h.01M11 17h.01M8 11a6 6 0 0 1 8 0M5.5 8.5a10 10 0 0 1 13 0',
    other: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 11v6M12 7.5h.01',
    share: 'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13',
    ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    check: 'M4 12.5l5 5 11-11',
    chev: 'M6 9l6 6 6-6',
    tab0: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM3.5 9h17M3.5 15h17M12 3c-2.5 2.4-3.6 5.4-3.6 9s1.1 6.6 3.6 9M12 3c2.5 2.4 3.6 5.4 3.6 9s-1.1 6.6-3.6 9',
    tab1: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
    tab2: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    tab3: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    tab4: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01'
  };

  /* ================= Estado ================= */
  function load(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
  function loadRaw(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }

  function detectLang() {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf('pt') === 0) return 'pt';
      if (l.indexOf('fr') === 0) return 'fr';
      if (l.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }
  var MAP = window.CA_MAP || { w: 1000, h: 436, c: {}, rest: '' };
  var S = {
    lang: load('ca-lang', detectLang()),
    theme: loadRaw('ca-theme', 'system'),
    tab: 0, mine: load('ca-mine', []), checks: load('ca-checks', []), push: load('ca-push', null), pushMode: load('ca-push-mode', 'urgent'),
    country: null, type: null, range: 0, recentN: 40,
    vb: [0, 0, MAP.w, MAP.h],
    data: null, status: 'loading', installEvt: null,
    newIds: {}, replay: null
  };
  if (['system', 'light', 'dark'].indexOf(S.theme) < 0) S.theme = 'system';
  if (!T[S.lang]) S.lang = 'en';

  /* ================= Utilitários ================= */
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
    (kids || []).forEach(function (c) { if (c !== null && c !== undefined && c !== false) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function sv(tag, attrs, kids) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function icon(name) { return sv('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [sv('path', { d: ICON[name] })]); }
  function t() { return T[S.lang]; }
  function safeUrl(u) { return typeof u === 'string' && /^https?:\/\//i.test(u) ? u : null; }
  function countryName(code) { try { return new Intl.DisplayNames([t().locale], { type: 'region' }).of(code); } catch (e) { return code; } }
  function ago(iso) {
    var d = new Date(iso); if (isNaN(d)) return '';
    var s = (d.getTime() - Date.now()) / 1000, a = Math.abs(s), rtf;
    try { rtf = new Intl.RelativeTimeFormat(t().locale, { numeric: 'auto' }); } catch (e) { return d.toLocaleDateString(); }
    if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
    if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
    return rtf.format(Math.round(s / 86400), 'day');
  }
  function titleOf(it) {
    var tt = it.title || {};
    return { text: tt[S.lang] || tt.en || tt[it.lang] || it.name || '', translated: !!tt[S.lang] && it.lang !== S.lang };
  }
  function isMine(it) { return (it.svc || []).some(function (x) { return S.mine.indexOf(x) >= 0; }); }
  function byDate(list) { return list.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }); }
  function applyFilters(list) { return byDate(list.filter(function (it) { return (!S.type || it.type === S.type) && (!S.onlyMine || isMine(it)); })); }
  function within(it, ms) { return Date.now() - new Date(it.date).getTime() <= ms; }
  function prefersReduced() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function toast(msg) {
    var n = document.getElementById('toast'); n.textContent = msg; n.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { n.hidden = true; }, 2200);
  }

  /* ================= Tema ================= */
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    var eff = S.theme === 'system' ? (mq && mq.matches ? 'dark' : 'light') : S.theme;
    document.documentElement.dataset.theme = eff;
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', '#0b1b36');
  }
  if (mq) {
    var onMq = function () { if (S.theme === 'system') applyTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  /* ================= Dados ================= */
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
      return fetchJson('data.sample.json', 10000).then(function (d) { S.data = d; S.status = 'sample'; render(true); })
        .catch(function () { S.status = 'fail'; render(true); });
    }
    if (valid(cached) && !S.data) { S.data = cached; S.status = 'cached'; render(true); }
    // Primeiro a cache rápida (Cloudflare); se falhar, o Apps Script diretamente.
    var fast = (window.ATTACKAWARE_DATA_CACHE_URL || '').trim();
    var get = fast
      ? fetchJson(fast, 8000).then(function (d) { if (!valid(d)) throw new Error('invalid'); return d; })
          .catch(function () { return fetchJson(url, 25000); })
      : fetchJson(url, 25000);
    return get.then(function (d) {
      if (!valid(d)) throw new Error('invalid');
      markNew(S.data, d);
      S.data = d; S.status = 'live'; save('ca-data', d); render(true);
    }).catch(function () { S.status = valid(S.data) ? 'cached' : 'fail'; render(true); });
  }

  /* ================= Peças comuns ================= */
  function badge(type) { return el('span', { class: 'ico t-' + (TONE[type] || 'grey') }, [icon(ICON[type] ? type : 'other')]); }
  function todoBlock(type, extra) {
    var list = (DO[type] || DO.other)[S.lang].slice(); if (extra) list.push(extra);
    return el('div', { class: 'todo' }, [el('strong', { text: t().todo })].concat(list.map(function (x) {
      return el('div', { class: 'todo-item' }, [icon('check'), el('span', { text: x })]);
    })));
  }
  function shareBtn(title, url) {
    if (!url) return null;
    return el('button', { type: 'button', class: 'lnk', on: { click: function () {
      if (navigator.share) { navigator.share({ title: title, text: title + ' (AttackAware)', url: url }).catch(function () { /* cancelado */ }); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast(t().copied); });
    } } }, [icon('share'), t().share]);
  }
  function footRow(it, translated, title) {
    var bits = [it.srcName, ago(it.date)];
    if (it.country && it.country.code) bits.push(countryName(it.country.code));
    if (translated) bits.push(t().autoTr);
    var url = safeUrl(it.url);
    return el('div', { class: 'foot' }, [
      el('p', { class: 'meta', text: bits.filter(Boolean).join(' · ') }),
      el('div', { class: 'links' }, [
        url ? el('a', { class: 'lnk', href: url, target: '_blank', rel: 'noopener noreferrer' }, [icon('ext'), t().read]) : null,
        shareBtn(title, url)
      ])
    ]);
  }
  function itemCard(it) {
    var tl = titleOf(it), nw = isNew(it);
    return el('article', { class: 'card' + (nw ? ' is-new' : '') }, [
      el('div', { class: 'head' }, [
        badge(it.type), el('span', { class: 'kind', text: t().types[it.type] || t().types.other }),
        nw ? el('span', { class: 'pill t-new', text: DY[S.lang].newBadge }) : null,
        it.exploited ? el('span', { class: 'pill t-red', text: t().exploited }) : null,
        isMine(it) ? el('span', { class: 'pill t-mine', text: t().affects }) : null
      ]),
      el('h2', { text: tl.text }),
      todoBlock(it.type),
      footRow(it, tl.translated, tl.text)
    ]);
  }
  function breachCard(b) {
    var cls = (b.classes && (b.classes[S.lang] || b.classes.en)) || [];
    var info = [];
    if (b.count) info.push(t().people(b.count));
    if (b.breachDate) info.push(t().breachDate + new Date(b.breachDate).toLocaleDateString(t().locale));
    var title = b.name + (b.domain ? ' · ' + b.domain : '');
    return el('article', { class: 'card' + (isNew(b) ? ' is-new' : '') }, [
      el('div', { class: 'head' }, [badge('breach'), el('span', { class: 'kind', text: t().types.breach }), isNew(b) ? el('span', { class: 'pill t-new', text: DY[S.lang].newBadge }) : null, isMine(b) ? el('span', { class: 'pill t-mine', text: t().affects }) : null]),
      el('h2', { text: title }),
      info.length ? el('p', { text: info.join(' · ') }) : null,
      cls.length ? el('p', { text: t().exposed + cls.slice(0, 8).join(', ') }) : null,
      todoBlock('breach', b.money ? MONEY[S.lang] : null),
      footRow(b, false, title)
    ]);
  }
  function mineBlock() {
    var n = S.mine.length;
    return el('details', { class: 'card', open: S.mineOpen ? true : null, on: { toggle: function (e) { S.mineOpen = e.target.open; } } }, [
      el('summary', {}, [el('span', {}, [t().mine, el('span', { class: 'hint', style: 'display:block;font-weight:500;margin-top:2px', text: n ? t().mineSome(n) : t().mineNone })]), sv('svg', { class: 'chev', viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [sv('path', { d: ICON.chev })])]),
      el('div', { class: 'wrap' }, CHIP_IDS.map(function (id) {
        var on = S.mine.indexOf(id) >= 0;
        return el('button', { type: 'button', class: 'chip', 'aria-pressed': on ? 'true' : 'false', text: t().chips[id], on: { click: function () {
          S.mine = on ? S.mine.filter(function (x) { return x !== id; }) : S.mine.concat(id); save('ca-mine', S.mine); S.mineOpen = true; render(true);
        } } });
      })),
      el('p', { class: 'hint', text: t().mineHint })
    ]);
  }
  function typeFilter(list) {
    var counts = {}; list.forEach(function (it) { counts[it.type] = (counts[it.type] || 0) + 1; });
    var types = TYPE_ORDER.filter(function (k) { return counts[k]; });
    if (types.length < 2 && !S.mine.length) return null;
    var mk = function (k, label, n) {
      var on = S.type === k && (k !== null || !S.onlyMine);
      return el('button', { type: 'button', class: 'chip', 'aria-pressed': on ? 'true' : 'false', on: { click: function () { if (k === null) S.onlyMine = false; S.type = on && k ? null : k; render(true); } } },
        [label, n !== null ? el('span', { class: 'n', text: String(n) }) : null]);
    };
    return el('div', { class: 'row', role: 'group', 'aria-label': t().filterBy },
      [mk(null, t().all, null)].concat(S.mine.length ? [el('button', { type: 'button', class: 'chip', 'aria-pressed': S.onlyMine ? 'true' : 'false', on: { click: function () { S.onlyMine = !S.onlyMine; render(true); } } }, [t().onlyMine])] : [],
        types.map(function (k) { return mk(k, t().types[k], counts[k]); })));
  }
  function listOf(main, list) {
    if (!list.length) { main.appendChild(el('p', { class: 'empty', text: t().empty })); return; }
    var box = el('div', { class: 'cards' });
    list.forEach(function (it) { box.appendChild(it.src === 'hibp' ? breachCard(it) : itemCard(it)); });
    main.appendChild(box);
  }
  function downCard() {
    return el('section', { class: 'card' }, [
      el('div', { class: 'head' }, [badge('outage'), el('h3', { text: t().down })]),
      el('p', { text: t().downText }),
      el('div', { class: 'wrap' }, [
        el('a', { class: 'btn', href: 'https://downdetector.pt/', target: '_blank', rel: 'noopener noreferrer' }, [icon('ext'), t().downPt]),
        el('a', { class: 'btn', href: 'https://downdetector.com/', target: '_blank', rel: 'noopener noreferrer' }, [icon('ext'), t().downWorld])
      ])
    ]);
  }

  /* ================= Mapa ================= */
  function level(n, max) { if (!n) return 0; var r = n / Math.max(1, max); return r > 0.66 ? 4 : r > 0.33 ? 3 : r > 0.12 ? 2 : 1; }
  function clampVb(v) {
    var w = Math.min(MAP.w, Math.max(60, v[2])), h = w * MAP.h / MAP.w;
    var x = Math.min(MAP.w - w, Math.max(0, v[0])), y = Math.min(MAP.h - h, Math.max(0, v[1]));
    return [x, y, w, h];
  }
  function targetFor(code) {
    var c = MAP.c[code]; if (!c) return [0, 0, MAP.w, MAP.h];
    var bb = c.bb || [c.p[0] - 15, c.p[1] - 15, 30, 30];
    var w = Math.max(bb[2] * 1.8, 110), h = w * MAP.h / MAP.w;
    if (bb[3] * 1.8 > h) { h = bb[3] * 1.8; w = h * MAP.w / MAP.h; }
    return clampVb([bb[0] + bb[2] / 2 - w / 2, bb[1] + bb[3] / 2 - h / 2, w, h]);
  }
  function animateTo(svg, target) {
    var from = S.vb.slice(); target = clampVb(target);
    var done = function () { S.vb = target; svg.setAttribute('viewBox', target.join(' ')); var m = svg.parentNode; if (m) m.classList.toggle('zoomed', target[2] < MAP.w - 1); };
    if (prefersReduced()) { done(); return; }
    var t0 = performance.now(), dur = 550;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      var v = from.map(function (a, i) { return a + (target[i] - a) * e; });
      svg.setAttribute('viewBox', v.join(' ')); S.vb = v;
      if (k < 1) requestAnimationFrame(step); else done();
    })(t0);
  }
  function pickCountry(code) {
    S.country = S.country === code ? null : code;
    var prevVb = S.vb.slice();
    render(true);
    var svg = document.querySelector('.map svg');
    if (svg) { S.vb = prevVb; svg.setAttribute('viewBox', prevVb.join(' ')); animateTo(svg, S.country ? targetFor(S.country) : [0, 0, MAP.w, MAP.h]); }
  }
  function mapCard(groups) {
    var max = 0; Object.keys(groups).forEach(function (k) { max = Math.max(max, groups[k]); });
    var live = {}; ((S.data && S.data.news) || []).forEach(function (it) { if (it.country && it.country.code && within(it, 36e5)) live[it.country.code] = 1; });
    var svg = sv('svg', { viewBox: S.vb.join(' '), 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid meet' });
    svg.appendChild(sv('path', { class: 'rest', d: MAP.rest }));
    Object.keys(MAP.c).forEach(function (code) {
      var c = MAP.c[code], n = groups[code] || 0, lv = level(n, max);
      if (c.d) {
        var p = sv('path', { class: 'c' + (lv ? ' l' + lv + ' hit' : '') + (S.country === code ? ' sel' : '') + (live[code] ? ' live' : ''), d: c.d, 'data-code': n ? code : null, 'data-k': code });
        if (n) p.appendChild(sv('title', {}, [document.createTextNode(t().pinLabel(countryName(code), n))]));
        svg.appendChild(p);
      } else if (n && c.p) {
        svg.appendChild(sv('circle', { class: 'c dot l' + lv + ' hit' + (S.country === code ? ' sel' : '') + (live[code] ? ' live' : ''), cx: c.p[0], cy: c.p[1], r: 5, 'data-code': code }));
      }
    });
    var map = el('div', { class: 'map' + (S.vb[2] < MAP.w - 1 ? ' zoomed' : '') }, [svg]);

    // Toque para escolher; arrastar para deslocar quando aproximado
    var drag = null;
    svg.addEventListener('pointerdown', function (e) { if (S.replay) stopReplay(); drag = { x: e.clientX, y: e.clientY, vb: S.vb.slice(), moved: false, id: e.pointerId }; });
    svg.addEventListener('pointermove', function (e) {
      if (!drag || S.vb[2] >= MAP.w - 1) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      if (!drag.moved) { drag.moved = true; try { svg.setPointerCapture(drag.id); } catch (er) { /* ignorar */ } }
      var sc = drag.vb[2] / svg.clientWidth;
      S.vb = clampVb([drag.vb[0] - dx * sc, drag.vb[1] - dy * sc, drag.vb[2], drag.vb[3]]);
      svg.setAttribute('viewBox', S.vb.join(' '));
    });
    svg.addEventListener('pointerup', function (e) {
      var wasDrag = drag && drag.moved; drag = null;
      if (wasDrag) return;
      var code = e.target && e.target.getAttribute && e.target.getAttribute('data-code');
      if (code) pickCountry(code);
    });
    svg.addEventListener('pointercancel', function () { drag = null; });

    var zoomBy = function (f) {
      var v = S.vb, w = v[2] * f, h = w * MAP.h / MAP.w;
      animateTo(svg, [v[0] + v[2] / 2 - w / 2, v[1] + v[3] / 2 - h / 2, w, h]);
    };
    map.appendChild(el('div', { class: 'map-ctrl' }, [
      el('button', { type: 'button', 'aria-label': t().zoomIn, text: '+', on: { click: function () { zoomBy(0.6); } } }),
      el('button', { type: 'button', 'aria-label': t().zoomOut, text: '\u2212', on: { click: function () { zoomBy(1.7); } } }),
      el('button', { type: 'button', class: 'world', text: t().world, on: { click: function () { if (S.country) pickCountry(S.country); else animateTo(svg, [0, 0, MAP.w, MAP.h]); } } })
    ]));
    var legend = el('div', { class: 'legend' }, [
      el('span', { class: 'leg', 'aria-hidden': 'true' }, [t().less, el('i', { style: 'background:var(--h1)' }), el('i', { style: 'background:var(--h2)' }), el('i', { style: 'background:var(--h3)' }), el('i', { style: 'background:var(--h4)' }), t().more]),
      Object.keys(live).length ? el('span', { class: 'live-note' }, [el('b', { class: 'live-dot', 'aria-hidden': 'true' }), DY[S.lang].liveNote]) : null,
      el('span', { class: 'sp' }),
      histDays().length >= 3 ? el('button', { type: 'button', class: 'replay-btn', 'aria-pressed': S.replay ? 'true' : 'false', on: { click: function () { if (S.replay) stopReplay(); else startReplay(svg, map); } } },
        [el('span', { 'aria-hidden': 'true', text: '\u25B6 ' }), DY[S.lang].replay(Math.min(30, histDays().length))]) : null
    ]);
    return el('section', { class: 'map-card' }, [map, legend]);
  }

  /* ================= Ecrãs ================= */
  function screenMap(main) {
    var d = S.data, news = d.news || [];
    var exploited = (d.alerts || []).filter(function (a) { return a.exploited && within(a, 7 * 864e5); }).length;
    var breaches7 = (d.breaches || []).filter(function (b) { return within(b, 7 * 864e5); }).length;
    var day = news.filter(function (n) { return within(n, 864e5); }).length;
    var colL = el('div', { class: 'col-l' }), colR = el('div', { class: 'col-r' });
    main.appendChild(el('div', { class: 'split' }, [colL, colR]));
    colL.appendChild(el('div', { class: 'stats' }, [
      el('div', { class: 'stat red' }, [el('b', { text: String(day) }), el('span', { text: t().stats[0] }), trendBlock('n')]),
      el('div', { class: 'stat amber' }, [el('b', { text: String(exploited) }), el('span', { text: t().stats[1] })]),
      el('div', { class: 'stat blue' }, [el('b', { text: String(breaches7) }), el('span', { text: t().stats[2] }), trendBlock('b')])
    ]));

    var groups = {}; news.forEach(function (it) { if (it.country && it.country.code) groups[it.country.code] = (groups[it.country.code] || 0) + 1; });
    colL.appendChild(mapCard(groups));
    var noPlace = news.filter(function (it) { return !it.country; }).length;
    colL.appendChild(el('p', { class: 'hint', text: t().mapHint + (noPlace ? ' ' + t().noPlace(noPlace) : '') }));

    var ranked = Object.keys(groups).sort(function (a, b) { return groups[b] - groups[a] || countryName(a).localeCompare(countryName(b)); });
    if (ranked.length) {
      colL.appendChild(el('div', { class: 'row', role: 'group', 'aria-label': t().countries }, ranked.map(function (code) {
        var on = S.country === code;
        return el('button', { type: 'button', class: 'chip', 'aria-pressed': on ? 'true' : 'false', on: { click: function () { pickCountry(code); } } },
          [countryName(code), el('span', { class: 'n', text: String(groups[code]) })]);
      })));
    }
    var base = S.country ? news.filter(function (it) { return it.country && it.country.code === S.country; }) : news;
    if (S.country) colR.appendChild(el('h2', { class: 'screen-title', style: 'font-size:19px', text: t().inCountry(countryName(S.country), base.length) }));
    if (!S.country) { var hl = highlights(news); if (hl) colR.appendChild(hl); }
    colR.appendChild(mineBlock());
    var tf = typeFilter(base); if (tf) colR.appendChild(tf);
    listOf(colR, applyFilters(base));
  }

  function screenAlerts(main) {
    var list = S.data.alerts || [];
    var pc = pushCard(); if (pc) main.appendChild(pc);
    main.appendChild(mineBlock());
    var tf = typeFilter(list); if (tf) main.appendChild(tf);
    listOf(main, applyFilters(list));
    main.appendChild(downCard());
  }

  function screenBreaches(main) {
    main.appendChild(el('a', { class: 'btn primary', href: 'https://haveibeenpwned.com/', target: '_blank', rel: 'noopener noreferrer' }, [icon('ext'), t().checkEmail]));
    main.appendChild(el('p', { class: 'hint', text: t().hibpNote }));
    var pw = EX && EX.pwCard(); if (pw) main.appendChild(pw);
    listOf(main, byDate(S.data.breaches || []));
    main.appendChild(el('p', { class: 'fine', text: t().hibpCredit }));
  }

  function dayKey(d) { return d.toISOString().slice(0, 10); }
  function buckets(range) {
    var h = (S.data && S.data.history) || {}, out = [], now = new Date(), i, k;
    var add = function (label, keys) {
      var b = { label: label, total: 0, g: { ransom: 0, phish: 0, breach: 0, flaw: 0, other: 0 }, n: 0, a: 0, bb: 0 };
      keys.forEach(function (key) {
        var d = h[key]; if (!d) return;
        b.n += d.n || 0; b.a += d.a || 0; b.bb += d.b || 0;
        Object.keys(d.t || {}).forEach(function (tp) { var g = GROUP[tp] || 'other'; b.g[g] += d.t[tp]; b.total += d.t[tp]; });
      });
      out.push(b);
    };
    if (range === 0 || range === 1) {
      var days = range === 0 ? 30 : 91, step = range === 0 ? 1 : 7;
      for (i = days - step; i >= 0; i -= step) {
        var keys = [];
        for (k = 0; k < step; k++) { var dd = new Date(now.getTime() - (i + k) * 864e5); keys.push(dayKey(dd)); }
        var first = new Date(now.getTime() - (i + step - 1) * 864e5);
        add(first.toLocaleDateString(t().locale, { day: 'numeric', month: 'short' }), keys);
      }
    } else {
      for (i = 11; i >= 0; i--) {
        var m = new Date(now.getFullYear(), now.getMonth() - i, 1), mk = [];
        var end = new Date(m.getFullYear(), m.getMonth() + 1, 1);
        for (var x = new Date(m); x < end; x = new Date(x.getTime() + 864e5)) mk.push(dayKey(x));
        add(m.toLocaleDateString(t().locale, { month: 'short' }), mk);
      }
    }
    return out;
  }
  function chart(bs) {
    var W = 360, H = 190, pl = 34, pb = 20, pt = 8, max = 1;
    bs.forEach(function (b) { max = Math.max(max, b.total); });
    var nice = Math.ceil(max / 5) * 5 || 5;
    var bw = (W - pl) / bs.length, gap = Math.min(6, bw * 0.25);
    var g = sv('svg', { class: 'chart', viewBox: '0 0 ' + W + ' ' + H, role: 'img' });
    [0, 0.5, 1].forEach(function (f) {
      var y = pt + (H - pb - pt) * (1 - f);
      g.appendChild(sv('line', { class: 'grid', x1: pl, x2: W, y1: y, y2: y }));
      g.appendChild(sv('text', { class: 'ax', x: pl - 6, y: y + 4, 'text-anchor': 'end' }, [document.createTextNode(String(Math.round(nice * f)))]));
    });
    var css = getComputedStyle(document.documentElement);
    bs.forEach(function (b, i) {
      var x = pl + i * bw + gap / 2, y = H - pb;
      GROUP_ORDER.forEach(function (gk) {
        var v = b.g[gk]; if (!v) return;
        var hgt = (H - pb - pt) * v / nice;
        y -= hgt;
        var r = sv('rect', { x: x.toFixed(1), y: y.toFixed(1), width: Math.max(1, bw - gap).toFixed(1), height: hgt.toFixed(1), rx: 2, fill: css.getPropertyValue(GROUP_COLOR[gk]).trim() || '#888' });
        r.appendChild(sv('title', {}, [document.createTextNode(b.label + ' · ' + t().groups[gk] + ': ' + v)]));
        g.appendChild(r);
      });
      var every = Math.ceil(bs.length / 4);
      if (i % every === 0) g.appendChild(sv('text', { class: 'ax', x: (x + (bw - gap) / 2).toFixed(1), y: H - 6, 'text-anchor': 'middle' }, [document.createTextNode(b.label)]));
    });
    return g;
  }
  function screenHistory(main) {
    main.appendChild(el('div', { class: 'seg', role: 'group', 'aria-label': t().titles[3] }, t().ranges.map(function (r, i) {
      return el('button', { type: 'button', 'aria-pressed': S.range === i ? 'true' : 'false', text: r, on: { click: function () { S.range = i; render(true); } } });
    })));
    var bs = buckets(S.range), tot = { n: 0, a: 0, b: 0, all: 0 }, cc = {};
    bs.forEach(function (b) { tot.n += b.n; tot.a += b.a; tot.b += b.bb; tot.all += b.total; });
    var h = (S.data && S.data.history) || {}, days = S.range === 0 ? 30 : S.range === 1 ? 91 : 366;
    for (var i = 0; i < days; i++) {
      var d = h[dayKey(new Date(Date.now() - i * 864e5))];
      if (d && d.c) Object.keys(d.c).forEach(function (k) { cc[k] = (cc[k] || 0) + d.c[k]; });
    }
    main.appendChild(el('div', { class: 'stats' }, [
      el('div', { class: 'stat red' }, [el('b', { text: String(tot.n) }), el('span', { text: t().totals[0] })]),
      el('div', { class: 'stat amber' }, [el('b', { text: String(tot.a) }), el('span', { text: t().totals[1] })]),
      el('div', { class: 'stat blue' }, [el('b', { text: String(tot.b) }), el('span', { text: t().totals[2] })])
    ]));
    var c = chart(bs); c.setAttribute('aria-label', t().chartLabel(tot.all, t().ranges[S.range]));
    var legend = el('div', { class: 'legend', style: 'flex-wrap:wrap;gap:12px' }, GROUP_ORDER.map(function (gk) {
      return el('span', { style: 'display:inline-flex;align-items:center;gap:6px' }, [el('i', { style: 'background:var(' + GROUP_COLOR[gk] + ')' }), t().groups[gk]]);
    }));
    main.appendChild(el('section', { class: 'card' }, [c, legend, Object.keys(h).length < 5 ? el('p', { class: 'hint', text: t().historyStart }) : null]));

    var top = Object.keys(cc).sort(function (a, b) { return cc[b] - cc[a]; }).slice(0, 6);
    if (top.length) {
      var mx = cc[top[0]];
      main.appendChild(el('section', { class: 'card' }, [el('h2', { text: t().topCountries }), el('div', { class: 'bars' }, top.map(function (k) {
        return el('button', { type: 'button', class: 'bar-row', on: { click: function () { S.tab = 0; S.country = null; S.type = null; render(); setTimeout(function () { pickCountry(k); }, 30); } } }, [
          el('span', { text: countryName(k) }), el('span', { class: 'track' }, [el('span', { class: 'fill', style: 'display:block;width:' + Math.max(4, 100 * cc[k] / mx).toFixed(0) + '%' })]), el('b', { text: String(cc[k]) })
        ]);
      }))]));
    }

    var all = (S.data.news || []).concat(S.data.alerts || [], S.data.breaches || []).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var sec = el('section', { class: 'card' }, [el('h2', { text: t().recent })]);
    var lastDay = null, today = dayKey(new Date()), yest = dayKey(new Date(Date.now() - 864e5));
    all.slice(0, S.recentN).forEach(function (it) {
      var dk = String(it.date).slice(0, 10);
      if (dk !== lastDay) {
        lastDay = dk;
        sec.appendChild(el('p', { class: 'day', text: dk === today ? t().today : dk === yest ? t().yesterday : new Date(dk + 'T12:00:00').toLocaleDateString(t().locale, { day: 'numeric', month: 'long' }) }));
      }
      var tl = titleOf(it), url = safeUrl(it.url);
      var type = it.src === 'hibp' ? 'breach' : it.type;
      sec.appendChild(el('div', { class: 'line-item' }, [badge(type), el('div', { class: 'txt' }, [
        url ? el('a', { href: url, target: '_blank', rel: 'noopener noreferrer', text: tl.text }) : el('span', { text: tl.text }),
        el('p', { class: 'meta', text: [t().types[type] || '', it.srcName, it.country && it.country.code ? countryName(it.country.code) : ''].filter(Boolean).join(' · ') })
      ])]));
    });
    if (all.length > S.recentN) sec.appendChild(el('button', { type: 'button', class: 'btn', text: t().showMore, on: { click: function () { S.recentN += 40; render(true); } } }));
    if (!all.length) sec.appendChild(el('p', { class: 'empty', text: t().empty }));
    main.appendChild(sec);
  }

  function screenHelp(main) {
    var L = t(), done = S.checks.filter(function (i) { return i < L.checks.length; }).length;
    main.appendChild(el('section', { class: 'card' }, [
      el('h2', { text: L.checkTitle }),
      el('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(L.checks.length), 'aria-valuenow': String(done), 'aria-label': L.checkDone(done, L.checks.length) },
        [el('i', { style: 'width:' + (100 * done / L.checks.length).toFixed(0) + '%' })]),
      el('p', { class: 'hint', text: L.checkDone(done, L.checks.length) }),
      el('div', {}, L.checks.map(function (txt, i) {
        var on = S.checks.indexOf(i) >= 0, id = 'chk' + i;
        return el('label', { class: 'check', for: id }, [
          el('input', { type: 'checkbox', id: id, checked: on ? true : null, on: { change: function () {
            S.checks = on ? S.checks.filter(function (x) { return x !== i; }) : S.checks.concat(i); save('ca-checks', S.checks); render(true);
          } } }),
          el('span', { text: txt })
        ]);
      }))
    ]));
    if (EX) main.appendChild(EX.quizCard());
    main.appendChild(el('section', { class: 'card' }, [el('h2', { text: L.helpTitle }), el('ol', { class: 'steps' }, L.helpSteps.map(function (s) {
      return el('li', {}, [el('strong', { text: s[0] + '. ' }), s[1]]);
    }))]));
    main.appendChild(el('section', { class: 'card' }, [el('h2', { text: L.scamsTitle }), el('ul', { class: 'steps' }, L.scams.map(function (s) { return el('li', { text: s }); }))]));
    main.appendChild(downCard());
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (!standalone) {
      main.appendChild(el('section', { class: 'card' }, [el('h2', { text: L.installTitle }),
        S.installEvt ? el('button', { type: 'button', class: 'btn primary', text: L.installBtn, on: { click: function () {
          var e = S.installEvt; S.installEvt = null; e.prompt(); e.userChoice.then(function () { render(true); });
        } } }) : el('p', { text: ios ? L.installIos : L.installOther })]));
    }
    var names = (S.data && S.data.sources ? S.data.sources : []).map(function (s) { return s.name; }).join(', ');
    main.appendChild(el('section', { class: 'card' }, [el('h2', { text: L.aboutTitle }), el('p', { text: L.about }),
      PUSH.appId ? el('p', { text: L.pushPrivacy }) : null,
      names ? el('p', { class: 'fine', text: L.sourcesLabel + names + '.' }) : null, el('p', { class: 'fine', text: L.hibpCredit }),
      el('p', { class: 'fine' }, [el('a', { href: 'privacy.html#' + S.lang, text: L.privacyLink }), ' · ', el('a', { href: 'mailto:hello@attackaware.app', text: L.contactLink + ': hello@attackaware.app' })])]));
  }


  /* ================= Alertas (OneSignal) ================= */
  // O SDK do OneSignal só é carregado se a pessoa ativar os alertas.
  var PUSH = { appId: String(window.ATTACKAWARE_ONESIGNAL_APP_ID || '').trim(), os: null, loading: false, failed: false };
  function isIos() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
  function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function pushSupported() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
  function loadOneSignal(done) {
    if (PUSH.os) { done(); return; }
    if (PUSH.loading) return;
    PUSH.loading = true; PUSH.failed = false;
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(function (OS) {
      return OS.init({ appId: PUSH.appId, serviceWorkerPath: 'push/onesignal/OneSignalSDKWorker.js', serviceWorkerParam: { scope: '/push/onesignal/' } })
        .then(function () { PUSH.os = OS; PUSH.loading = false; done(); })
        .catch(function () { PUSH.loading = false; PUSH.failed = true; done(); });
    });
    var sc = document.createElement('script');
    sc.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; sc.defer = true;
    sc.onerror = function () { PUSH.loading = false; PUSH.failed = true; done(); };
    document.head.appendChild(sc);
  }
  function pushSetLang() { try { if (PUSH.os && S.push && PUSH.os.User.setLanguage) PUSH.os.User.setLanguage(S.lang); } catch (e) { /* ignorar */ } }
  function pushSetMode(m) {
    S.pushMode = m; save('ca-push-mode', m);
    if (S.push && PUSH.os) { try { PUSH.os.User.addTags({ mode: m }); S.push = { mode: m }; save('ca-push', S.push); } catch (e) { /* ignorar */ } }
  }
  function pushAllow() {
    var OS = PUSH.os; if (!OS) return;
    Promise.resolve(OS.Notifications.requestPermission()).then(function () {
      if (!OS.Notifications.permission) { toast(t().pushDenied); openSettings(); return; }
      return Promise.resolve(OS.User.PushSubscription.optIn()).then(function () {
        OS.User.addTags({ mode: S.pushMode });
        S.push = { mode: S.pushMode }; save('ca-push', S.push); pushSetLang();
        toast(t().pushOn); openSettings(); render(true);
      });
    }).catch(function () { toast(t().pushFail); openSettings(); });
  }
  function pushOff() {
    var OS = PUSH.os;
    try { if (OS) { OS.User.PushSubscription.optOut(); OS.User.removeTags(['mode']); } } catch (e) { /* ignorar */ }
    S.push = null; save('ca-push', null); openSettings(); render(true);
  }
  function pushSection() {
    var L = t();
    if (!PUSH.appId) return null;
    var kids = [el('p', { class: 'lbl', id: 'lbl-push', text: L.push })];
    if (!pushSupported()) { kids.push(el('p', { class: 'hint', text: L.pushNoSupport })); return kids; }
    if (isIos() && !isStandalone()) { kids.push(el('p', { class: 'hint', text: L.pushIos })); return kids; }
    var modes = ['urgent', 'both', 'digest'];
    kids.push(el('div', { class: 'seg', role: 'group', 'aria-labelledby': 'lbl-push' }, modes.map(function (m, i) {
      return el('button', { type: 'button', 'aria-pressed': S.pushMode === m ? 'true' : 'false', text: L.pushModes[i], on: { click: function () { pushSetMode(m); openSettings(); } } });
    })));
    kids.push(el('p', { class: 'hint', text: L.pushHint }));
    var denied = 'Notification' in window && Notification.permission === 'denied';
    if (denied) kids.push(el('p', { class: 'hint', text: L.pushDenied }));
    else if (S.push) {
      kids.push(el('p', { class: 'hint', style: 'color:var(--ok);font-weight:700', text: L.pushOn }));
      kids.push(el('button', { type: 'button', class: 'btn', text: L.pushOff, on: { click: function () { loadOneSignal(pushOff); } } }));
    } else if (PUSH.failed) {
      kids.push(el('p', { class: 'hint', text: L.pushFail }));
      kids.push(el('button', { type: 'button', class: 'btn', text: L.pushEnable, on: { click: function () { loadOneSignal(openSettings); openSettings(); } } }));
    } else if (PUSH.os) {
      kids.push(el('button', { type: 'button', class: 'btn primary', text: L.pushAllow, on: { click: pushAllow } }));
    } else {
      kids.push(el('button', { type: 'button', class: 'btn primary', text: PUSH.loading ? L.pushLoading : L.pushEnable, disabled: PUSH.loading ? true : null, on: { click: function () { loadOneSignal(openSettings); openSettings(); } } }));
    }
    kids.push(el('p', { class: 'fine', text: L.pushPrivacy }));
    return kids;
  }
  function pushCard() {
    if (!PUSH.appId || S.push || !pushSupported()) return null;
    return el('section', { class: 'card' }, [
      el('div', { class: 'head' }, [badge('patch'), el('h3', { text: t().push })]),
      el('p', { text: t().pushCard }),
      el('button', { type: 'button', class: 'btn primary', text: t().pushCardBtn, on: { click: openSettings } })
    ]);
  }

  /* ================= Definições ================= */
  function openSettings() {
    var dlg = document.getElementById('settings'), L = t();
    dlg.textContent = '';
    var themeKeys = ['system', 'light', 'dark'];
    dlg.appendChild(el('div', { class: 'sheet-in' }, [
      el('div', { class: 'sheet-head' }, [el('h2', { id: 'settings-title', text: L.settings }),
        el('button', { type: 'button', class: 'close', 'aria-label': L.close, text: '\u00D7', on: { click: function () { dlg.close(); } } })]),
      el('p', { class: 'lbl', id: 'lbl-theme', text: L.theme }),
      el('div', { class: 'seg', role: 'group', 'aria-labelledby': 'lbl-theme' }, themeKeys.map(function (k, i) {
        return el('button', { type: 'button', 'aria-pressed': S.theme === k ? 'true' : 'false', text: L.themes[i], on: { click: function () {
          S.theme = k; try { localStorage.setItem('ca-theme', k); } catch (e) { /* ignorar */ } applyTheme(); render(true); openSettings();
        } } });
      })),
      el('p', { class: 'lbl', id: 'lbl-lang', text: L.language }),
      el('div', { class: 'seg', role: 'group', 'aria-labelledby': 'lbl-lang' }, [['en', 'English'], ['pt', 'Português'], ['fr', 'Français']].map(function (o) {
        return el('button', { type: 'button', lang: o[0], 'aria-pressed': S.lang === o[0] ? 'true' : 'false', text: o[1], on: { click: function () {
          S.lang = o[0]; save('ca-lang', S.lang); pushSetLang(); render(true); openSettings();
        } } });
      }))
    ].concat(pushSection() || [])));
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
  }

  /* ================= Render ================= */
  function banner() {
    var b = document.getElementById('banner'), L = t(), msg = null;
    if (S.status === 'sample') msg = L.sample;
    else if (S.status === 'fail') msg = L.loadFail;
    else if (S.status === 'cached' && !navigator.onLine) msg = L.offline;
    else if (S.data && S.data.updatedAt && Date.now() - new Date(S.data.updatedAt).getTime() > 6 * 3600 * 1000) msg = L.stale;
    b.hidden = !msg; b.textContent = msg || '';
  }
  function render(keepScroll) {
    var L = t();
    document.documentElement.lang = L.locale;
    document.querySelector('.skip').textContent = L.skip;
    document.getElementById('btn-settings').setAttribute('aria-label', L.settings);
    document.getElementById('btn-search').setAttribute('aria-label', SX[S.lang].title);
    document.getElementById('updated').textContent = S.data && S.data.updatedAt ? L.updated(ago(S.data.updatedAt)) : '';
    var nav = document.getElementById('tabs'); nav.textContent = ''; nav.setAttribute('aria-label', { pt: 'Secções', en: 'Sections', fr: 'Sections' }[S.lang]);
    L.tabs.forEach(function (name, i) {
      nav.appendChild(el('button', { type: 'button', class: 'tab', 'aria-current': i === S.tab ? 'page' : null, on: { click: function () {
        if (S.tab === i) return; if (S.replay) { clearTimeout(S.replay); S.replay = null; } S.tab = i; S.type = null; S.onlyMine = false; S.recentN = 40; render(); document.getElementById('main').focus({ preventScroll: true });
      } } }, [icon('tab' + i), name]));
    });
    banner();
    var main = document.getElementById('main'), top = main.scrollTop;
    main.textContent = '';
    main.setAttribute('data-tab', String(S.tab));
    main.appendChild(el('h1', { class: 'screen-title', text: L.titles[S.tab] }));
    if (L.subs[S.tab]) main.appendChild(el('p', { class: 'screen-sub', text: L.subs[S.tab] }));
    var nNew = Object.keys(S.newIds).length;
    if (nNew && S.data) main.appendChild(el('button', { type: 'button', class: 'new-pill', on: { click: function () { S.newIds = {}; render(); } } },
      [el('b', { class: 'live-dot', 'aria-hidden': 'true' }), DY[S.lang].newPill(nNew)]));
    if (!S.data) main.appendChild(el('p', { class: 'empty', text: S.status === 'fail' ? L.loadFail : '\u2026' }));
    else [screenMap, screenAlerts, screenBreaches, screenHistory, screenHelp][S.tab](main);
    main.scrollTop = keepScroll ? top : 0;
  }

  /* ================= Dinâmico: novidades, tendências, destaques e replay ================= */
  var DY = {
    pt: { newBadge: 'Novo', newPill: function (n) { return n === 1 ? '1 novidade desde a última visualização' : n + ' novidades desde a última visualização'; },
      liveNote: 'A pulsar: última hora', replay: function (n) { return 'Replay ' + n + ' dias'; }, stop: 'Parar',
      week: function (p) { return (p > 0 ? '\u2191 ' : p < 0 ? '\u2193 ' : '= ') + Math.abs(p) + '% vs. semana anterior'; },
      hlTitle: 'Destaques', topCountry: function (c, n) { return 'País mais atingido esta semana: ' + c + ' (' + n + ')'; },
      rising: function (ty, p) { return ty + ' a subir: +' + p + '% esta semana'; }, common: function (ty, n) { return 'Mais comum esta semana: ' + ty + ' (' + n + ')'; },
      busiest: function (d, n) { return 'Dia mais ativo dos últimos 30 dias: ' + d + ' (' + n + ' notícias)'; },
      replayDay: function (d, n) { return '7 dias até ' + d + ' \u00B7 ' + n + (n === 1 ? ' notícia' : ' notícias'); } },
    en: { newBadge: 'New', newPill: function (n) { return n === 1 ? '1 new item since you last looked' : n + ' new items since you last looked'; },
      liveNote: 'Pulsing: last hour', replay: function (n) { return 'Replay ' + n + ' days'; }, stop: 'Stop',
      week: function (p) { return (p > 0 ? '\u2191 ' : p < 0 ? '\u2193 ' : '= ') + Math.abs(p) + '% vs. previous week'; },
      hlTitle: 'Highlights', topCountry: function (c, n) { return 'Most targeted country this week: ' + c + ' (' + n + ')'; },
      rising: function (ty, p) { return ty + ' rising: +' + p + '% this week'; }, common: function (ty, n) { return 'Most common this week: ' + ty + ' (' + n + ')'; },
      busiest: function (d, n) { return 'Busiest day in the last 30 days: ' + d + ' (' + n + ' stories)'; },
      replayDay: function (d, n) { return '7 days to ' + d + ' \u00B7 ' + n + (n === 1 ? ' story' : ' stories'); } },
    fr: { newBadge: 'Nouveau', newPill: function (n) { return n === 1 ? '1 nouveauté depuis votre dernière visite' : n + ' nouveautés depuis votre dernière visite'; },
      liveNote: 'Clignote : dernière heure', replay: function (n) { return 'Revoir ' + n + ' jours'; }, stop: 'Arrêter',
      week: function (p) { return (p > 0 ? '\u2191 ' : p < 0 ? '\u2193 ' : '= ') + Math.abs(p) + ' % vs semaine précédente'; },
      hlTitle: 'À la une', topCountry: function (c, n) { return 'Pays le plus touché cette semaine : ' + c + ' (' + n + ')'; },
      rising: function (ty, p) { return ty + ' en hausse : +' + p + ' % cette semaine'; }, common: function (ty, n) { return 'Le plus fréquent cette semaine : ' + ty + ' (' + n + ')'; },
      busiest: function (d, n) { return 'Jour le plus actif des 30 derniers jours : ' + d + ' (' + n + ' articles)'; },
      replayDay: function (d, n) { return '7 jours jusqu\u2019au ' + d + ' \u00B7 ' + n + (n === 1 ? ' article' : ' articles'); } }
  };

  function isNew(it) { return !!(it && it.id && S.newIds[it.id]); }
  function allIds(d) {
    var o = {}; if (!d) return o;
    (d.news || []).concat(d.alerts || [], d.breaches || []).forEach(function (it) { if (it.id) o[it.id] = 1; });
    return o;
  }
  function markNew(oldD, newD) {
    if (!valid(oldD)) return;
    var prev = allIds(oldD), add = [];
    (newD.news || []).concat(newD.alerts || [], newD.breaches || []).forEach(function (it) { if (it.id && !prev[it.id]) add.push(it.id); });
    if (!add.length || add.length > 40) return; // muitas de uma vez = cópia muito antiga; não marcar
    add.forEach(function (id) { S.newIds[id] = 1; });
  }

  // Histórico: dias registados (ordenados) e séries diárias desde o primeiro dia
  function histDays() { var h = (S.data && S.data.history) || {}; return Object.keys(h).sort(); }
  function series(field, n) {
    var h = (S.data && S.data.history) || {}, first = histDays()[0], out = [];
    if (!first) return out;
    for (var i = n - 1; i >= 0; i--) {
      var k = dayKey(new Date(Date.now() - i * 864e5));
      if (k < first) continue;
      out.push({ k: k, v: h[k] ? (h[k][field] || 0) : 0, row: h[k] || {} });
    }
    return out;
  }
  function sumBy(rows, fn) { return rows.reduce(function (a, r) { return a + (fn(r) || 0); }, 0); }
  function spark(vals) {
    var w = 80, hgt = 20, mx = Math.max.apply(null, vals.concat(1)), st = vals.length > 1 ? w / (vals.length - 1) : w;
    var pts = vals.map(function (v, i) { return (i * st).toFixed(1) + ',' + (hgt - 2 - (v / mx) * (hgt - 4)).toFixed(1); }).join(' ');
    return sv('svg', { class: 'spark', viewBox: '0 0 ' + w + ' ' + hgt, preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [sv('polyline', { points: pts })]);
  }
  function trendBlock(field) {
    var s14 = series(field, 14);
    if (s14.length < 3) return null;
    var kids = [spark(s14.map(function (r) { return r.v; }))];
    if (s14.length >= 14) {
      var cur = sumBy(s14.slice(7), function (r) { return r.v; }), prev = sumBy(s14.slice(0, 7), function (r) { return r.v; });
      if (prev >= 5) {
        var pct = Math.round((cur - prev) / prev * 100);
        kids.push(el('em', { class: 'trend ' + (pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat'), text: DY[S.lang].week(pct) }));
      }
    }
    return el('div', { class: 'trend-wrap' }, kids);
  }
  function fmtDay(k) { return new Date(k + 'T12:00:00').toLocaleDateString(t().locale, { day: 'numeric', month: 'long' }); }
  function highlights(news) {
    var D = DY[S.lang], items = [];
    var s30 = series('n', 30), last7 = s30.slice(-7), prev7 = s30.length >= 14 ? s30.slice(-14, -7) : null;
    // País mais atingido (7 dias)
    var cc = {};
    if (last7.length >= 3) last7.forEach(function (r) { var c = r.row.c || {}; Object.keys(c).forEach(function (k) { cc[k] = (cc[k] || 0) + c[k]; }); });
    else news.forEach(function (it) { if (it.country && it.country.code && within(it, 7 * 864e5)) cc[it.country.code] = (cc[it.country.code] || 0) + 1; });
    var topC = Object.keys(cc).sort(function (a, b) { return cc[b] - cc[a]; })[0];
    if (topC && cc[topC] >= 2) items.push({ text: D.topCountry(countryName(topC), cc[topC]), act: function () { pickCountry(topC); } });
    // Tipo a subir (precisa de 14 dias) ou mais comum
    var tc = {}, tp = {};
    last7.forEach(function (r) { var x = r.row.t || {}; Object.keys(x).forEach(function (k) { tc[k] = (tc[k] || 0) + x[k]; }); });
    if (prev7) prev7.forEach(function (r) { var x = r.row.t || {}; Object.keys(x).forEach(function (k) { tp[k] = (tp[k] || 0) + x[k]; }); });
    var best = null;
    if (prev7) Object.keys(tc).forEach(function (k) {
      if (k === 'other' || (tp[k] || 0) < 3) return;
      var p = Math.round((tc[k] - tp[k]) / tp[k] * 100);
      if (p >= 30 && (!best || p > best.p)) best = { k: k, p: p };
    });
    if (best) items.push({ text: D.rising(t().types[best.k] || best.k, best.p), act: function () { S.type = best.k; render(true); } });
    else {
      if (!last7.length) news.forEach(function (it) { if (within(it, 7 * 864e5)) tc[it.type] = (tc[it.type] || 0) + 1; });
      var topT = Object.keys(tc).filter(function (k) { return k !== 'other'; }).sort(function (a, b) { return tc[b] - tc[a]; })[0];
      if (topT && tc[topT] >= 2) items.push({ text: D.common(t().types[topT] || topT, tc[topT]), act: function () { S.type = topT; render(true); } });
    }
    // Dia mais ativo (30 dias)
    if (s30.length >= 7) {
      var bd = s30.reduce(function (a, r) { return r.v > a.v ? r : a; }, { v: -1 });
      if (bd.v > 0) items.push({ text: D.busiest(fmtDay(bd.k), bd.v), act: function () { S.tab = 3; render(); } });
    }
    if (!items.length) return null;
    return el('section', { class: 'card hl' }, [el('h2', { text: D.hlTitle }), el('ul', { class: 'hl-list' }, items.map(function (x) {
      return el('li', {}, [el('button', { type: 'button', class: 'hl-item', on: { click: x.act } }, [el('span', { text: x.text }), icon('chev')])]);
    }))]);
  }

  // Replay: anima o mapa dia a dia com os países de cada dia
  function startReplay(svg, map) {
    var days = series('n', 30); if (days.length < 2) return;
    // Cada fotograma mostra a soma dos 7 dias até essa data (o mapa vai-se enchendo, sem piscar)
    var frames = days.map(function (r, i) {
      var c = {}, n = 0;
      days.slice(Math.max(0, i - 6), i + 1).forEach(function (x) { n += x.v; var cc = x.row.c || {}; Object.keys(cc).forEach(function (k) { c[k] = (c[k] || 0) + cc[k]; }); });
      return { k: r.k, c: c, n: n };
    });
    var mx = 1; frames.forEach(function (f) { Object.keys(f.c).forEach(function (k) { mx = Math.max(mx, f.c[k]); }); });
    var paths = svg.querySelectorAll('[data-k]');
    var label = el('div', { class: 'replay-label', role: 'status', 'aria-live': 'polite' });
    var bar = el('div', { class: 'replay-bar' }, [el('i')]);
    map.appendChild(label); map.appendChild(bar); map.classList.add('replaying');
    var btn = map.parentNode.querySelector('.replay-btn');
    if (btn) { btn.setAttribute('aria-pressed', 'true'); btn.lastChild.textContent = DY[S.lang].stop; btn.firstChild.textContent = '\u25A0 '; }
    var i = 0, step = prefersReduced() ? 1100 : 600;
    function frame() {
      var r = frames[i], c = r.c;
      Array.prototype.forEach.call(paths, function (p) {
        var lv = level(c[p.getAttribute('data-k')] || 0, mx);
        p.setAttribute('class', 'c' + (lv ? ' l' + lv : ''));
      });
      label.textContent = DY[S.lang].replayDay(fmtDay(r.k), r.n);
      bar.firstChild.style.width = ((i + 1) / frames.length * 100).toFixed(1) + '%';
      i++;
      S.replay = setTimeout(i < frames.length ? frame : function () { S.replay = setTimeout(stopReplay, 1400); }, step);
    }
    S.replay = -1; frame();
  }
  function stopReplay() {
    if (S.replay && S.replay !== -1) clearTimeout(S.replay);
    S.replay = null; render(true);
  }

  // Atualização automática a cada 5 minutos, com a app aberta e visível
  setInterval(function () {
    if (document.visibilityState === 'visible' && navigator.onLine && !S.replay && S.status !== 'sample') loadData();
  }, 5 * 60 * 1000);

  /* ================= Pesquisa ================= */
  var SX = {
    pt: { title: 'Pesquisar', ph: 'Ex.: ransomware, Portugal, WhatsApp…', hint: 'Pesquisa em notícias, alertas e fugas dos últimos 60 dias, em português, inglês e francês.',
      try: 'Experimente:', none: 'Nada encontrado. Experimente outra palavra ou o nome em inglês.', count: function (n, more) { return (more ? 'Mais de ' : '') + n + (n === 1 ? ' resultado' : ' resultados'); },
      sec: { news: 'Notícia', alerts: 'Alerta', breaches: 'Fuga' }, onMap: 'Ver no mapa', ex: ['ransomware', 'Portugal', 'WhatsApp', 'router', 'burla', 'Microsoft'] },
    en: { title: 'Search', ph: 'E.g. ransomware, Portugal, WhatsApp…', hint: 'Searches news, alerts and breaches from the last 60 days, in English, Portuguese and French.',
      try: 'Try:', none: 'Nothing found. Try another word.', count: function (n, more) { return (more ? 'More than ' : '') + n + (n === 1 ? ' result' : ' results'); },
      sec: { news: 'News', alerts: 'Alert', breaches: 'Breach' }, onMap: 'Show on map', ex: ['ransomware', 'Portugal', 'WhatsApp', 'router', 'scam', 'Microsoft'] },
    fr: { title: 'Rechercher', ph: 'Ex. : rançongiciel, France, WhatsApp…', hint: 'Recherche dans les actualités, alertes et fuites des 60 derniers jours, en français, anglais et portugais.',
      try: 'Essayez :', none: 'Aucun résultat. Essayez un autre mot ou le terme anglais.', count: function (n, more) { return (more ? 'Plus de ' : '') + n + (n === 1 ? ' résultat' : ' résultats'); },
      sec: { news: 'Actualité', alerts: 'Alerte', breaches: 'Fuite' }, onMap: 'Voir sur la carte', ex: ['rançongiciel', 'France', 'WhatsApp', 'routeur', 'arnaque', 'Microsoft'] }
  };
  function norm(x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function regionName(code, loc) { try { return new Intl.DisplayNames([loc], { type: 'region' }).of(code); } catch (e) { return ''; } }
  var SIDX = { data: null, list: [] };
  function searchIndex() {
    if (SIDX.data === S.data) return SIDX.list;
    var out = [], d = S.data || {};
    [['news', d.news || []], ['alerts', d.alerts || []], ['breaches', d.breaches || []]].forEach(function (pair) {
      pair[1].forEach(function (it) {
        var parts = [it.name, it.domain, it.srcName, it.cve];
        Object.keys(it.title || {}).forEach(function (k) { parts.push(it.title[k]); });
        var ty = it.src === 'hibp' ? 'breach' : it.type;
        ['pt', 'en', 'fr'].forEach(function (lg) {
          parts.push(T[lg].types[ty]);
          (it.svc || []).forEach(function (v) { if (T[lg].chips && T[lg].chips[v]) parts.push(T[lg].chips[v]); });
          if (it.country && it.country.code) parts.push(regionName(it.country.code, T[lg].locale));
          if (it.classes && it.classes[lg]) parts.push(it.classes[lg].join(' '));
        });
        if (it.country && it.country.code) parts.push(it.country.code);
        if (it.exploited) parts.push('exploited explorada exploitee zero-day');
        out.push({ it: it, sec: pair[0], ty: ty, txt: norm(parts.filter(Boolean).join(' \u2022 ')) });
      });
    });
    out.sort(function (a, b) { return a.it.date < b.it.date ? 1 : -1; });
    SIDX = { data: S.data, list: out };
    return out;
  }
  function searchRun(q) {
    var words = norm(q).split(/\s+/).filter(function (w) { return w.length >= 2; });
    if (!words.length) return null;
    return searchIndex().filter(function (r) { return words.every(function (w) { return r.txt.indexOf(w) >= 0; }); });
  }
  function highlight(text, q) {
    var words = String(q).trim().split(/\s+/).filter(function (w) { return w.length >= 2; }).map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    if (!words.length) return [text];
    var parts = String(text).split(new RegExp('(' + words.join('|') + ')', 'gi'));
    return parts.map(function (p, i) { return i % 2 ? el('mark', { text: p }) : p; });
  }
  function openSearch(q0) {
    var dlg = document.getElementById('search'), X = SX[S.lang];
    dlg.textContent = '';
    var input = el('input', { type: 'search', id: 'search-q', class: 'inp', placeholder: X.ph, autocomplete: 'off', spellcheck: 'false', 'aria-describedby': 'search-count', enterkeyhint: 'search' });
    var count = el('p', { id: 'search-count', class: 'hint', role: 'status', 'aria-live': 'polite' });
    var results = el('div', { class: 'search-res' });
    var timer = null;
    function show() {
      var q = input.value, res = searchRun(q);
      results.textContent = '';
      if (res === null) {
        count.textContent = X.hint;
        results.appendChild(el('div', { class: 'search-ex' }, [el('span', { class: 'hint', text: X.try })].concat(X.ex.map(function (w) {
          return el('button', { type: 'button', class: 'chip', text: w, on: { click: function () { input.value = w; show(); input.focus(); } } });
        }))));
        return;
      }
      var LIM = 60, shown = res.slice(0, LIM);
      count.textContent = res.length ? X.count(Math.min(res.length, LIM), res.length > LIM) : X.none;
      shown.forEach(function (r) {
        var it = r.it, url = safeUrl(it.url), tl = titleOf(it).text;
        var meta = [X.sec[r.sec], t().types[r.ty] || '', it.srcName, it.country && it.country.code ? countryName(it.country.code) : '', ago(it.date)].filter(Boolean).join(' \u00B7 ');
        var titleEl = url ? el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, highlight(tl, q)) : el('span', { class: 'ttl' }, highlight(tl, q));
        var act = it.country && it.country.code && r.sec === 'news' ? el('button', { type: 'button', class: 'lnk', on: { click: function () {
          dlg.close(); S.tab = 0; S.type = null; S.country = null; render(); var code = it.country.code; setTimeout(function () { pickCountry(code); }, 30);
        } } }, [icon('tab0'), X.onMap]) : null;
        results.appendChild(el('div', { class: 'line-item' + (isNew(it) ? ' is-new' : '') }, [badge(r.ty), el('div', { class: 'txt' }, [titleEl, el('p', { class: 'meta', text: meta }), act])]));
      });
    }
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(show, 120); });
    dlg.appendChild(el('div', { class: 'sheet-in' }, [
      el('div', { class: 'sheet-head' }, [el('h2', { id: 'search-title', text: X.title }),
        el('button', { type: 'button', class: 'close', 'aria-label': t().close, text: '\u00D7', on: { click: function () { dlg.close(); } } })]),
      el('label', { for: 'search-q', class: 'vh', text: X.title }),
      input, count, results
    ]));
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    input.value = q0 || ''; show(); input.focus();
  }

  /* ================= Extras (palavras-passe, jogo, estatísticas) ================= */
  var EX = window.AAExtras ? window.AAExtras({ el: el, toast: toast, lang: function () { return S.lang; }, copied: function () { return t().copied; } }) : null;

  /* ================= Arranque ================= */
  applyTheme();
  document.getElementById('btn-settings').addEventListener('click', openSettings);
  document.getElementById('btn-search').addEventListener('click', function () { openSearch(''); });
  document.getElementById('search').addEventListener('click', function (e) { if (e.target === e.currentTarget) e.currentTarget.close(); });
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if ((e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag)) || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) { e.preventDefault(); openSearch(''); }
  });
  document.getElementById('settings').addEventListener('click', function (e) { if (e.target === e.currentTarget) e.currentTarget.close(); });
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); S.installEvt = e; if (S.tab === 4) render(true); });
  window.addEventListener('online', function () { loadData(); });
  window.addEventListener('offline', function () { banner(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && S.data && S.data.updatedAt && Date.now() - new Date(S.data.updatedAt).getTime() > 30 * 60 * 1000) loadData();
  });
  var HASH_TABS = { '#map': 0, '#alerts': 1, '#breaches': 2, '#history': 3, '#help': 4, '#quiz': 4, '#password': 2 };
  if (HASH_TABS[location.hash] !== undefined) S.tab = HASH_TABS[location.hash];
  render();
  if (location.hash === '#quiz' && EX) setTimeout(EX.openQuiz, 300);
  if (/^#search/.test(location.hash)) setTimeout(function () { openSearch(decodeURIComponent((location.hash.split('=')[1] || '').replace(/\+/g, ' '))); }, 300);
  loadData();
  if (S.push && PUSH.appId && pushSupported()) loadOneSignal(pushSetLang);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { /* funciona sem modo offline */ });
})();
