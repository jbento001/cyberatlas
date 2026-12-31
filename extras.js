/* AttackAware — extras: verificador de palavras-passe, jogo "Detetar a burla" e estatísticas de visitas. */
(function () {
  'use strict';

  /* ---------- Textos ---------- */
  var TX = {
    en: {
      pwTitle: 'Has my password been leaked?',
      pwIntro: 'Type a password to see if it appears in known data breaches. It never leaves your device: only the first 5 characters of a scrambled code (hash) are sent to Have I Been Pwned.',
      pwLabel: 'Password', pwShow: 'Show', pwHide: 'Hide', pwBtn: 'Check',
      pwBad: function (n) { return 'Found in ' + n.toLocaleString('en') + ' leaks. Stop using this password everywhere and change it now.'; },
      pwGood: 'Not found in known leaks. That does not make it strong: use a long, unique password for each site.',
      pwErr: 'Could not check right now. Try again later.',
      pwEmpty: 'Type a password first.',
      quizTitle: 'Spot the scam', quizIntro: '10 real-world style messages. Scam or legit? Takes 2 minutes.',
      quizStart: 'Start', quizAgain: 'Play again', quizShare: 'Share the game',
      scam: 'Scam', legit: 'Legit', next: 'Next', finish: 'See result',
      right: 'Correct!', wrong: 'Not quite.', of: function (i, n) { return i + ' of ' + n; },
      score: function (s, n) { return 'You got ' + s + ' out of ' + n + '.'; },
      verdict: function (s) { return s >= 9 ? 'Excellent: scammers will have a hard time with you.' : s >= 7 ? 'Good, but a couple slipped through. Review the tips.' : 'Scammers count on this. Read the scam signs in Help.'; },
      shareText: function (s, n) { return 'I scored ' + s + '/' + n + ' on the AttackAware scam test. Can you spot the scams?'; },
      from: 'From', channels: { sms: 'SMS', email: 'Email', wa: 'WhatsApp', call: 'Phone call', app: 'App notification' }
    },
    pt: {
      pwTitle: 'A minha palavra-passe já foi roubada?',
      pwIntro: 'Escreva uma palavra-passe para ver se aparece em fugas de dados conhecidas. Ela nunca sai do seu dispositivo: só são enviados ao Have I Been Pwned os primeiros 5 caracteres de um código baralhado (hash).',
      pwLabel: 'Palavra-passe', pwShow: 'Mostrar', pwHide: 'Esconder', pwBtn: 'Verificar',
      pwBad: function (n) { return 'Encontrada em ' + n.toLocaleString('pt-PT') + ' fugas. Deixe de a usar em todo o lado e mude-a já.'; },
      pwGood: 'Não aparece em fugas conhecidas. Isso não quer dizer que seja forte: use uma palavra-passe longa e diferente em cada site.',
      pwErr: 'Não foi possível verificar agora. Tente mais tarde.',
      pwEmpty: 'Escreva primeiro uma palavra-passe.',
      quizTitle: 'Detetar a burla', quizIntro: '10 mensagens parecidas com as reais. Burla ou verdadeira? Demora 2 minutos.',
      quizStart: 'Começar', quizAgain: 'Jogar outra vez', quizShare: 'Partilhar o jogo',
      scam: 'Burla', legit: 'Verdadeira', next: 'Seguinte', finish: 'Ver resultado',
      right: 'Certo!', wrong: 'Não é bem assim.', of: function (i, n) { return i + ' de ' + n; },
      score: function (s, n) { return 'Acertou ' + s + ' em ' + n + '.'; },
      verdict: function (s) { return s >= 9 ? 'Excelente: os burlões vão ter dificuldade consigo.' : s >= 7 ? 'Bem, mas escaparam algumas. Reveja as dicas.' : 'É com isto que os burlões contam. Leia os sinais de burla na Ajuda.'; },
      shareText: function (s, n) { return 'Acertei ' + s + '/' + n + ' no teste de burlas do AttackAware. Consegue detetar as burlas?'; },
      from: 'De', channels: { sms: 'SMS', email: 'Email', wa: 'WhatsApp', call: 'Chamada', app: 'Notificação da app' }
    },
    fr: {
      pwTitle: 'Mon mot de passe a-t-il fuité ?',
      pwIntro: 'Saisissez un mot de passe pour savoir s\u2019il apparaît dans des fuites connues. Il ne quitte jamais votre appareil : seuls les 5 premiers caractères d\u2019un code brouillé (hash) sont envoyés à Have I Been Pwned.',
      pwLabel: 'Mot de passe', pwShow: 'Afficher', pwHide: 'Masquer', pwBtn: 'Vérifier',
      pwBad: function (n) { return 'Trouvé dans ' + n.toLocaleString('fr') + ' fuites. Arrêtez de l\u2019utiliser partout et changez-le maintenant.'; },
      pwGood: 'Absent des fuites connues. Cela ne veut pas dire qu\u2019il est solide : utilisez un mot de passe long et unique par site.',
      pwErr: 'Vérification impossible pour le moment. Réessayez plus tard.',
      pwEmpty: 'Saisissez d\u2019abord un mot de passe.',
      quizTitle: 'Repérer l\u2019arnaque', quizIntro: '10 messages proches de la réalité. Arnaque ou vrai ? 2 minutes.',
      quizStart: 'Commencer', quizAgain: 'Rejouer', quizShare: 'Partager le jeu',
      scam: 'Arnaque', legit: 'Vrai', next: 'Suivant', finish: 'Voir le résultat',
      right: 'Bravo !', wrong: 'Pas tout à fait.', of: function (i, n) { return i + ' sur ' + n; },
      score: function (s, n) { return 'Vous avez ' + s + ' sur ' + n + '.'; },
      verdict: function (s) { return s >= 9 ? 'Excellent : les arnaqueurs auront du mal avec vous.' : s >= 7 ? 'Bien, mais quelques-unes sont passées. Relisez les conseils.' : 'C\u2019est sur cela que comptent les arnaqueurs. Lisez les signes d\u2019arnaque dans Aide.'; },
      shareText: function (s, n) { return 'J\u2019ai eu ' + s + '/' + n + ' au test d\u2019arnaques d\u2019AttackAware. Saurez-vous les repérer ?'; },
      from: 'De', channels: { sms: 'SMS', email: 'E-mail', wa: 'WhatsApp', call: 'Appel', app: 'Notification d\u2019app' }
    }
  };

  /* ---------- Perguntas (marcas genéricas, sem empresas reais) ---------- */
  // a: true = burla
  var Q = [
    { ch: 'sms', a: true,
      from: { en: 'PARCEL', pt: 'ENCOMENDA', fr: 'COLIS' },
      msg: { en: 'Your parcel is held at customs. Pay the 1.99 EUR fee within 24h or it will be returned: parcel-release-eu.top/pay',
        pt: 'A sua encomenda está retida na alfândega. Pague a taxa de 1,99 EUR em 24 h ou será devolvida: libertar-encomenda.top/pagar',
        fr: 'Votre colis est bloqué en douane. Payez 1,99 EUR sous 24 h sinon il sera renvoyé : liberer-colis.top/payer' },
      why: { en: 'Small fee, urgency and an odd link. Delivery companies do not ask for card payments by SMS link.',
        pt: 'Taxa pequena, urgência e um link estranho. As transportadoras não pedem pagamentos com cartão por link em SMS.',
        fr: 'Petits frais, urgence et lien bizarre. Les transporteurs ne demandent pas de paiement par carte via un lien SMS.' } },
    { ch: 'app', a: false,
      from: { en: 'Your bank app', pt: 'App do seu banco', fr: 'App de votre banque' },
      msg: { en: 'Card payment of 23.40 EUR at a supermarket was approved. Not you? Open the app to block the card.',
        pt: 'Foi aprovado um pagamento com cartão de 23,40 EUR num supermercado. Não foi você? Abra a app para bloquear o cartão.',
        fr: 'Paiement par carte de 23,40 EUR dans un supermarché accepté. Ce n\u2019est pas vous ? Ouvrez l\u2019app pour bloquer la carte.' },
      why: { en: 'It comes inside the official app, has no link and only asks you to open the app yourself. That is normal.',
        pt: 'Chega dentro da app oficial, não tem links e só pede que abra a app por si. É normal.',
        fr: 'Elle arrive dans l\u2019app officielle, sans lien, et vous demande seulement d\u2019ouvrir l\u2019app vous-même. C\u2019est normal.' } },
    { ch: 'wa', a: true,
      from: { en: 'Unknown number', pt: 'Número desconhecido', fr: 'Numéro inconnu' },
      msg: { en: 'Hi Mum, I dropped my phone, this is my new number. I need to pay a bill urgently, can you send 380 EUR? I\u2019ll pay you back tomorrow.',
        pt: 'Olá mãe, o meu telemóvel caiu, este é o meu número novo. Preciso de pagar uma conta urgente, podes transferir 380 EUR? Amanhã devolvo.',
        fr: 'Coucou maman, j\u2019ai cassé mon téléphone, voici mon nouveau numéro. Je dois payer une facture urgente, tu peux m\u2019envoyer 380 EUR ? Je te rembourse demain.' },
      why: { en: 'The "Hi Mum" scam. New number plus urgent money request. Call the old number or ask your family code word.',
        pt: 'A burla do "Olá mãe". Número novo e pedido urgente de dinheiro. Ligue para o número antigo ou pergunte a palavra-código da família.',
        fr: 'L\u2019arnaque « Coucou maman ». Nouveau numéro et demande d\u2019argent urgente. Appelez l\u2019ancien numéro ou demandez le mot de code familial.' } },
    { ch: 'sms', a: false,
      from: { en: 'Login code', pt: 'Código', fr: 'Code' },
      msg: { en: 'Your sign-in code is 482913. Do not share it with anyone, including our staff.',
        pt: 'O seu código de acesso é 482913. Não o partilhe com ninguém, nem com os nossos funcionários.',
        fr: 'Votre code de connexion est 482913. Ne le communiquez à personne, pas même à notre personnel.' },
      why: { en: 'Legit, if you just tried to sign in. If you did not, someone has your password: change it. Never read the code to anyone.',
        pt: 'Verdadeira, se acabou de tentar entrar. Se não foi você, alguém tem a sua palavra-passe: mude-a. Nunca diga o código a ninguém.',
        fr: 'Vrai, si vous venez d\u2019essayer de vous connecter. Sinon, quelqu\u2019un a votre mot de passe : changez-le. Ne dites jamais le code à personne.' } },
    { ch: 'call', a: true,
      from: { en: '"Bank security team"', pt: '"Segurança do banco"', fr: '« Service sécurité de la banque »' },
      msg: { en: 'We detected fraud on your account. To cancel it, read me the code you are about to receive by SMS.',
        pt: 'Detetámos uma fraude na sua conta. Para a cancelar, diga-me o código que vai receber agora por SMS.',
        fr: 'Nous avons détecté une fraude sur votre compte. Pour l\u2019annuler, lisez-moi le code que vous allez recevoir par SMS.' },
      why: { en: 'No bank asks you to read out a code. That code approves a payment or a new device. Hang up and call the number on your card.',
        pt: 'Nenhum banco pede que diga um código. Esse código aprova um pagamento ou um novo dispositivo. Desligue e ligue para o número do seu cartão.',
        fr: 'Aucune banque ne demande de lire un code. Ce code valide un paiement ou un nouvel appareil. Raccrochez et appelez le numéro au dos de votre carte.' } },
    { ch: 'email', a: true,
      from: { en: 'support@mail-account-verify.com', pt: 'suporte@verificar-conta-mail.com', fr: 'support@verifier-compte-mail.com' },
      msg: { en: 'Your mailbox is 99% full and will be deleted today. Sign in here to keep your messages.',
        pt: 'A sua caixa de correio está 99% cheia e será apagada hoje. Entre aqui para manter as mensagens.',
        fr: 'Votre boîte mail est pleine à 99 % et sera supprimée aujourd\u2019hui. Connectez-vous ici pour garder vos messages.' },
      why: { en: 'Fake sender domain, threat and deadline. It wants your email password. Check storage in your email settings instead.',
        pt: 'Domínio do remetente falso, ameaça e prazo. Quer a sua palavra-passe do email. Veja o espaço nas definições do email.',
        fr: 'Faux domaine d\u2019expéditeur, menace et délai. On veut votre mot de passe. Vérifiez l\u2019espace dans les réglages de votre messagerie.' } },
    { ch: 'email', a: false,
      from: { en: 'Your email provider (security alert)', pt: 'O seu fornecedor de email (alerta de segurança)', fr: 'Votre messagerie (alerte de sécurité)' },
      msg: { en: 'New sign-in on a Windows computer. If this was you, you don\u2019t need to do anything. If not, check your account activity.',
        pt: 'Novo início de sessão num computador Windows. Se foi você, não precisa de fazer nada. Se não foi, verifique a atividade da conta.',
        fr: 'Nouvelle connexion sur un ordinateur Windows. Si c\u2019était vous, rien à faire. Sinon, vérifiez l\u2019activité du compte.' },
      why: { en: 'Normal alert: no pressure, no request for data. To be safe, open your account yourself rather than clicking.',
        pt: 'Alerta normal: sem pressão e sem pedir dados. Por segurança, entre na conta por si em vez de clicar.',
        fr: 'Alerte normale : sans pression ni demande de données. Par prudence, ouvrez votre compte vous-même plutôt que de cliquer.' } },
    { ch: 'sms', a: true,
      from: { en: 'TAX-OFFICE', pt: 'FINANCAS', fr: 'IMPOTS' },
      msg: { en: 'You are entitled to a tax refund of 248.60 EUR. Confirm your card details to receive it: refund-portal.info',
        pt: 'Tem direito a um reembolso de IRS de 248,60 EUR. Confirme os dados do cartão para o receber: reembolso-portal.info',
        fr: 'Vous avez droit à un remboursement d\u2019impôt de 248,60 EUR. Confirmez votre carte pour le recevoir : remboursement-portail.info' },
      why: { en: 'Tax refunds go to your registered bank account. They never ask for card details by SMS. The sender name can be faked.',
        pt: 'Os reembolsos vão para o IBAN registado. Nunca pedem dados do cartão por SMS. O nome do remetente pode ser falsificado.',
        fr: 'Les remboursements vont sur votre compte enregistré. On ne demande jamais la carte par SMS. Le nom d\u2019expéditeur peut être falsifié.' } },
    { ch: 'wa', a: true,
      from: { en: '"Recruiter"', pt: '"Recrutadora"', fr: '« Recruteuse »' },
      msg: { en: 'Remote job: earn 300 EUR a day liking videos. No experience needed. Reply YES to start.',
        pt: 'Trabalho remoto: ganhe 300 EUR por dia a dar gostos em vídeos. Não precisa de experiência. Responda SIM para começar.',
        fr: 'Travail à distance : gagnez 300 EUR par jour en likant des vidéos. Sans expérience. Répondez OUI pour commencer.' },
      why: { en: 'Too good to be true. These "task" scams later ask you to deposit money to unlock earnings.',
        pt: 'Bom demais para ser verdade. Estas burlas de "tarefas" acabam por pedir depósitos para desbloquear os ganhos.',
        fr: 'Trop beau pour être vrai. Ces arnaques aux « tâches » demandent ensuite de déposer de l\u2019argent pour débloquer les gains.' } },
    { ch: 'email', a: true,
      from: { en: 'CEO (personal address)', pt: 'Administrador (endereço pessoal)', fr: 'PDG (adresse personnelle)' },
      msg: { en: 'I\u2019m in a meeting and can\u2019t talk. I need you to buy 5 gift cards of 100 EUR for a client and send me the codes. Keep it between us.',
        pt: 'Estou em reunião e não posso falar. Preciso que compre 5 cartões-oferta de 100 EUR para um cliente e me envie os códigos. Fica entre nós.',
        fr: 'Je suis en réunion et ne peux pas parler. Achetez 5 cartes cadeaux de 100 EUR pour un client et envoyez-moi les codes. Restons discrets.' },
      why: { en: 'Classic "boss" scam: urgency, secrecy, gift cards and no way to call. Confirm through another channel.',
        pt: 'A clássica burla do "chefe": urgência, segredo, cartões-oferta e sem poder ligar. Confirme por outro canal.',
        fr: 'Arnaque classique « au président » : urgence, secret, cartes cadeaux et impossible d\u2019appeler. Vérifiez par un autre canal.' } }
  ];

  /* ---------- Verificador de palavras-passe (k-anonimato) ---------- */
  function sha1Hex(text) {
    return crypto.subtle.digest('SHA-1', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('').toUpperCase();
    });
  }
  function pwnedCount(pw) {
    return sha1Hex(pw).then(function (h) {
      var pre = h.slice(0, 5), suf = h.slice(5);
      return fetch('https://api.pwnedpasswords.com/range/' + pre, { headers: { 'Add-Padding': 'true' }, credentials: 'omit', cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then(function (txt) {
          var lines = txt.split('\n');
          for (var i = 0; i < lines.length; i++) {
            var p = lines[i].trim().split(':');
            if (p[0] === suf) return parseInt(p[1], 10) || 0;
          }
          return 0;
        });
    });
  }

  window.AAExtras = function (h) {
    function L() { return TX[h.lang()] || TX.en; }

    function pwCard() {
      var X = L();
      if (!(window.crypto && crypto.subtle && window.TextEncoder)) return null;
      var input = h.el('input', { type: 'password', id: 'pw-check', class: 'inp', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-describedby': 'pw-out' });
      var out = h.el('p', { id: 'pw-out', class: 'pw-out', role: 'status', 'aria-live': 'polite' });
      var toggle = h.el('button', { type: 'button', class: 'btn', text: X.pwShow, 'aria-controls': 'pw-check', on: { click: function () {
        var show = input.type === 'password'; input.type = show ? 'text' : 'password'; toggle.textContent = show ? X.pwHide : X.pwShow;
      } } });
      var go = h.el('button', { type: 'submit', class: 'btn primary', text: X.pwBtn });
      var form = h.el('form', { class: 'pw-form', on: { submit: function (e) {
        e.preventDefault();
        var pw = input.value;
        out.className = 'pw-out';
        if (!pw) { out.textContent = X.pwEmpty; return; }
        go.disabled = true; out.textContent = '\u2026';
        pwnedCount(pw).then(function (n) {
          out.className = 'pw-out ' + (n ? 'bad' : 'good');
          out.textContent = n ? X.pwBad(n) : X.pwGood;
        }).catch(function () { out.textContent = X.pwErr; })
          .then(function () { go.disabled = false; input.value = ''; input.type = 'password'; toggle.textContent = X.pwShow; });
      } } }, [
        h.el('label', { for: 'pw-check', class: 'lbl', text: X.pwLabel }),
        h.el('div', { class: 'pw-row' }, [input, toggle]),
        go
      ]);
      return h.el('section', { class: 'card', id: 'pw' }, [h.el('h2', { text: X.pwTitle }), h.el('p', { text: X.pwIntro }), form, out]);
    }

    function quizCard() {
      var X = L();
      return h.el('section', { class: 'card quiz-card', id: 'quiz' }, [
        h.el('h2', { text: X.quizTitle }), h.el('p', { text: X.quizIntro }),
        h.el('button', { type: 'button', class: 'btn primary', text: X.quizStart, on: { click: openQuiz } })
      ]);
    }

    function openQuiz() {
      var dlg = document.getElementById('quiz-dlg');
      if (!dlg) {
        dlg = h.el('dialog', { id: 'quiz-dlg', class: 'sheet quiz', 'aria-labelledby': 'quiz-title' }); document.body.appendChild(dlg);
        dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      }
      var order = Q.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; });
      var idx = 0, score = 0;
      function head(X) {
        return h.el('div', { class: 'sheet-head' }, [h.el('h2', { id: 'quiz-title', text: X.quizTitle }),
          h.el('button', { type: 'button', class: 'close', 'aria-label': 'Close', text: '\u00D7', on: { click: function () { dlg.close(); } } })]);
      }
      function step() {
        var X = L(), lg = h.lang(), q = Q[order[idx]];
        dlg.textContent = '';
        var fb = h.el('div', { class: 'quiz-fb', role: 'status', 'aria-live': 'polite' });
        var bScam = h.el('button', { type: 'button', class: 'btn quiz-a', text: X.scam });
        var bLegit = h.el('button', { type: 'button', class: 'btn quiz-a', text: X.legit });
        function answer(isScam) {
          bScam.disabled = bLegit.disabled = true;
          var ok = isScam === q.a; if (ok) score++;
          (q.a ? bScam : bLegit).classList.add('is-right');
          if (!ok) (isScam ? bScam : bLegit).classList.add('is-wrong');
          fb.className = 'quiz-fb ' + (ok ? 'good' : 'bad');
          fb.appendChild(h.el('strong', { text: (ok ? X.right : X.wrong) + ' ' + (q.a ? X.scam : X.legit) + '.' }));
          fb.appendChild(h.el('p', { text: q.why[lg] }));
          var last = idx === order.length - 1;
          var nx = h.el('button', { type: 'button', class: 'btn primary', text: last ? X.finish : X.next, on: { click: function () { idx++; if (last) result(); else step(); } } });
          fb.appendChild(nx); nx.focus();
        }
        bScam.addEventListener('click', function () { answer(true); });
        bLegit.addEventListener('click', function () { answer(false); });
        dlg.appendChild(h.el('div', { class: 'sheet-in' }, [
          head(X),
          h.el('p', { class: 'quiz-step', text: X.of(idx + 1, order.length) }),
          h.el('div', { class: 'quiz-msg ch-' + q.ch }, [
            h.el('p', { class: 'quiz-meta', text: X.channels[q.ch] + ' \u00B7 ' + X.from + ': ' + q.from[lg] }),
            h.el('p', { class: 'quiz-text', text: q.msg[lg] })
          ]),
          h.el('div', { class: 'quiz-btns' }, [bScam, bLegit]),
          fb
        ]));
        if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
        bScam.focus();
      }
      function result() {
        var X = L(), n = order.length;
        dlg.textContent = '';
        var url = location.origin + location.pathname + '#quiz';
        dlg.appendChild(h.el('div', { class: 'sheet-in' }, [
          head(X),
          h.el('p', { class: 'quiz-score', text: score + '/' + n }),
          h.el('p', { text: X.score(score, n) + ' ' + X.verdict(score) }),
          h.el('div', { class: 'quiz-btns' }, [
            h.el('button', { type: 'button', class: 'btn', text: X.quizAgain, on: { click: function () { order.sort(function () { return Math.random() - 0.5; }); idx = 0; score = 0; step(); } } }),
            h.el('button', { type: 'button', class: 'btn primary', text: X.quizShare, on: { click: function () {
              var txt = X.shareText(score, n);
              if (navigator.share) navigator.share({ title: X.quizTitle, text: txt, url: url }).catch(function () { /* cancelado */ });
              else if (navigator.clipboard) navigator.clipboard.writeText(txt + ' ' + url).then(function () { h.toast(h.copied()); });
            } } })
          ])
        ]));
      }
      step();
    }

    return { pwCard: pwCard, quizCard: quizCard, openQuiz: openQuiz };
  };

  /* ---------- Estatísticas de visitas (Cloudflare Web Analytics, sem cookies) ---------- */
  (function () {
    var tok = String(window.ATTACKAWARE_CF_ANALYTICS_TOKEN || '').trim();
    if (!tok || location.hostname !== 'attackaware.app') return;
    var s = document.createElement('script');
    s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: tok, spa: false }));
    document.head.appendChild(s);
  })();
})();
