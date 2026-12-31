// AttackAware — endereço dos dados.
// Cole entre as plicas o URL da aplicação Web do Apps Script (termina em /exec).
// Enquanto estiver vazio, a app mostra dados de exemplo.
window.CYBERATLAS_DATA_URL = 'https://script.google.com/macros/s/AKfycbxTFWWb_K-bgRKBqOuAplRnsGu1EVCjLDvmSkmKAsTZXDItNDkgZ5GGvm4ESXTrff4/exec';

// Alertas no telemóvel: cole entre as plicas o "OneSignal App ID" (não é secreto).
// Enquanto estiver vazio, a opção de alertas não aparece na app.
window.ATTACKAWARE_ONESIGNAL_APP_ID = 'd66d556b-7abe-49d4-bb57-0117e6132600';

// Cache rápida dos dados (Cloudflare Worker em data.attackaware.app). Protege o Apps Script em picos de visitas.
// Se não responder, a app vai buscar os dados diretamente ao Apps Script.
window.ATTACKAWARE_DATA_CACHE_URL = 'https://data.attackaware.app/';

// Estatísticas de visitas (Cloudflare Web Analytics, sem cookies). Cole o token entre as plicas.
// Enquanto estiver vazio, não é recolhida nenhuma estatística.
window.ATTACKAWARE_CF_ANALYTICS_TOKEN = '2e2248af6e544b5b91ccfab870db3884';
