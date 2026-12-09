const VERSAO = 'aventura-pirata-v11';
// Ao alterar arquivos já cacheados, aumente VERSAO; arquivos novos entram em ARQUIVOS.
const ARQUIVOS = [
  './index.html',
  './manifest.json',
  'usopp_armadilha.png',
  'luffy_base.png',
  'luffy_gear2.png',
  'luffy_gear3.png',
  'luffy_gear4.png',
  'luffy_gear5.png',
  'armadura_franky.png',
  'barril.png.png',
  'brook_atacar.png.png',
  'brook_morrer.png',
  'caesar_andar.png',
  'caesar_bater.png',
  'caesar_morrer.png',
  'canhao_emergencia.png',
  'carne_dourada.png',
  'carne_item.png.png',
  'cenario_fase1.png',
  'cenario_fase2.png',
  'cenario_fase3.png',
  'cenario_fase4.png',
  'cenario_fase5.png',
  'chefe_andar.png.png',
  'chefe_bater.png.png',
  'chefe_morrer.png.png',
  'chopper_atacar.png.png',
  'chopper_morrer.png.png',
  'chopper_produzir.png.png',
  'chopper_retrato.png',
  'cortador.png.png',
  'espantalho.png.png',
  'fazendeiro_lv1.png.png',
  'fazendeiro_lv2.png.png',
  'fazendeiro_lv3.png.png',
  'fazendeiro_lv4.png.png',
  'fazendeiro_lv5.png.png',
  'franky_construir.png',
  'franky_morrer.png',
  'girassol.png.png',
  'icon-512.png',
  'koby_voador_andar.png',
  'koby_voador_bater.png',
  'koby_voador_morrer.png',
  'marinheiro_escudo_andar.png.png',
  'marinheiro_escudo_bater.png.png',
  'marinheiro_escudo_morrer.png',
  'marinheiro1_andar.png.png',
  'marinheiro1_bater.png.png',
  'marinheiro1_morrer.png.png',
  'marinheiro2_andar.png.png',
  'marinheiro2_bater.png.png',
  'marinheiro2_morrer.png.png',
  'marinheiro3_andar.png.png',
  'marinheiro3_bater.png.png',
  'marinheiro3_morrer.png.png',
  'milho_item.png.png',
  'navio_sunny.png.png',
  'nami_choque.png',
  'obstaculo_caixote.png',
  'pacote_carta_vitoria.png',
  'projetil_bola_pelo.png.png',
  'projetil_facas.png.png',
  'projetil_fogo.png.png',
  'projetil_grao.png.png',
  'projetil_nota_gelo.png',
  'projetil_peixe.png.png',
  'sanji_atacar.png',
  'sanji_morrer.png',
  'smoker_andar.png',
  'smoker_bater.png',
  'smoker_morrer.png',
  'trator.png.png',
  'usopp_morrer.png',
  'zoro_especial.png.png',
  'chefe_andar_01.png',
  'chefe_andar_02.png',
  'chefe_andar_03.png',
  'chefe_andar_04.png',
  'chefe_andar_05.png',
  'chefe_andar_06.png',
  'chefe_andar_07.png',
  'chefe_andar_08.png',
  'chefe_andar_09.png',
  'chefe_andar_10.png',
  'chefe_bater_01.png',
  'chefe_bater_02.png',
  'chefe_bater_03.png',
  'chefe_bater_04.png',
  'chefe_bater_05.png',
  'chefe_bater_06.png',
  'chefe_bater_07.png',
  'chefe_bater_08.png',
  'chefe_bater_09.png',
  'chefe_bater_10.png',
  'chefe_morrer_01.png',
  'chefe_morrer_02.png',
  'chefe_morrer_03.png',
  'chefe_morrer_04.png',
  'chefe_morrer_05.png',
  'chefe_morrer_06.png',
  'chefe_morrer_07.png',
  'chefe_morrer_08.png',
  'chefe_morrer_09.png',
  'chefe_morrer_10.png',
  'marinheiro1_andar_01.png',
  'marinheiro1_andar_02.png',
  'marinheiro1_andar_03.png',
  'marinheiro1_andar_04.png',
  'marinheiro1_andar_05.png',
  'marinheiro1_andar_06.png',
  'marinheiro1_andar_07.png',
  'marinheiro1_andar_08.png',
  'marinheiro1_andar_09.png',
  'marinheiro1_bater_01.png',
  'marinheiro1_bater_02.png',
  'marinheiro1_bater_03.png',
  'marinheiro1_bater_04.png',
  'marinheiro1_bater_05.png',
  'marinheiro1_bater_06.png',
  'marinheiro1_bater_07.png',
  'marinheiro1_bater_08.png',
  'marinheiro1_bater_09.png',
  'marinheiro1_morrer_01.png',
  'marinheiro1_morrer_02.png',
  'marinheiro1_morrer_03.png',
  'marinheiro1_morrer_04.png',
  'marinheiro1_morrer_05.png',
  'marinheiro1_morrer_06.png',
  'marinheiro1_morrer_07.png',
  'marinheiro1_morrer_08.png',
  'marinheiro1_morrer_09.png',
  'marinheiro2_andar_01.png',
  'marinheiro2_andar_02.png',
  'marinheiro2_andar_03.png',
  'marinheiro2_andar_04.png',
  'marinheiro2_andar_05.png',
  'marinheiro2_andar_06.png',
  'marinheiro2_andar_07.png',
  'marinheiro2_andar_08.png',
  'marinheiro2_andar_09.png',
  'marinheiro2_andar_10.png',
  'marinheiro2_bater_01.png',
  'marinheiro2_bater_02.png',
  'marinheiro2_bater_03.png',
  'marinheiro2_bater_04.png',
  'marinheiro2_bater_05.png',
  'marinheiro2_bater_06.png',
  'marinheiro2_bater_07.png',
  'marinheiro2_bater_08.png',
  'marinheiro2_bater_09.png',
  'marinheiro2_bater_10.png',
  'marinheiro2_morrer_01.png',
  'marinheiro2_morrer_02.png',
  'marinheiro2_morrer_03.png',
  'marinheiro2_morrer_04.png',
  'marinheiro2_morrer_05.png',
  'marinheiro2_morrer_06.png',
  'marinheiro2_morrer_07.png',
  'marinheiro2_morrer_08.png',
  'marinheiro2_morrer_09.png',
  'marinheiro2_morrer_10.png',
  'marinheiro2_morrer_11.png',
  'marinheiro3_andar_01.png',
  'marinheiro3_andar_02.png',
  'marinheiro3_andar_03.png',
  'marinheiro3_andar_04.png',
  'marinheiro3_andar_05.png',
  'marinheiro3_andar_06.png',
  'marinheiro3_andar_07.png',
  'marinheiro3_andar_08.png',
  'marinheiro3_andar_09.png',
  'marinheiro3_andar_10.png',
  'marinheiro3_bater_01.png',
  'marinheiro3_bater_02.png',
  'marinheiro3_bater_03.png',
  'marinheiro3_bater_04.png',
  'marinheiro3_bater_05.png',
  'marinheiro3_bater_06.png',
  'marinheiro3_bater_07.png',
  'marinheiro3_bater_08.png',
  'marinheiro3_bater_09.png',
  'marinheiro3_bater_10.png',
  'marinheiro3_morrer_01.png',
  'marinheiro3_morrer_02.png',
  'marinheiro3_morrer_03.png',
  'marinheiro3_morrer_04.png',
  'marinheiro3_morrer_05.png',
  'marinheiro3_morrer_06.png',
  'marinheiro3_morrer_07.png',
  'marinheiro3_morrer_08.png',
  'marinheiro3_morrer_09.png',
  'marinheiro3_morrer_10.png',
  'marinheiro3_morrer_11.png',
  'projetil_facas_01.png',
  'projetil_facas_02.png',
  'projetil_facas_03.png',
  'projetil_facas_04.png',
  'projetil_peixe_01.png',
  'projetil_peixe_02.png',
  'projetil_peixe_03.png',
  'projetil_peixe_04.png'
];

self.addEventListener('install', evento => {
  evento.waitUntil((async () => {
    const cache = await caches.open(VERSAO);
    await Promise.allSettled(ARQUIVOS.map(async arquivo => {
      const resposta = await fetch(arquivo, { cache: 'reload' });
      if (resposta.ok) await cache.put(arquivo, resposta);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', evento => {
  evento.waitUntil((async () => {
    for (const nome of await caches.keys()) if (nome !== VERSAO) await caches.delete(nome);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', evento => {
  const pedido = evento.request;
  const url = new URL(pedido.url);
  if (pedido.method !== 'GET' || url.origin !== self.location.origin) return;
  if (/\.(html|json)$/.test(url.pathname) || url.pathname.endsWith('/')) evento.respondWith(redeNaPrimeiro(pedido));
  else if (/\.(png|jpe?g|mp3)$/.test(url.pathname)) evento.respondWith(midiaDoCache(pedido));
});

async function redeNaPrimeiro(pedido) {
  const cache = await caches.open(VERSAO);
  const url = new URL(pedido.url), raiz = new URL(self.registration.scope), inicio = new URL('index.html', raiz);
  const chave = url.pathname === raiz.pathname || url.pathname === inicio.pathname ? inicio.href : pedido.url;
  try {
    const resposta = await fetch(pedido);
    if (resposta.ok) await cache.put(chave, resposta.clone());
    return resposta;
  } catch (erro) {
    const salva = await cache.match(chave, { ignoreSearch: true });
    if (salva) return salva;
    if (pedido.mode === 'navigate') return cache.match('./index.html');
    throw erro;
  }
}

// Safari exige respostas 206 para tocar áudio: os trechos (Range) são recortados do cache.
async function midiaDoCache(pedido) {
  const cache = await caches.open(VERSAO);
  let completa = await cache.match(pedido.url);
  if (!completa) {
    completa = await fetch(pedido.url);
    if (!completa.ok) return completa;
    cache.put(pedido.url, completa.clone());
  }
  const faixa = pedido.headers.get('range');
  return faixa ? recortar(completa, faixa) : completa;
}

async function recortar(resposta, cabecalho) {
  const corpo = await resposta.arrayBuffer();
  const total = corpo.byteLength;
  const partes = /bytes=(\d*)-(\d*)/.exec(cabecalho);
  if (!partes || (!partes[1] && !partes[2])) return new Response(corpo, { status: resposta.status, headers: resposta.headers });
  const inicio = partes[1] ? Number(partes[1]) : Math.max(0, total - Number(partes[2]));
  const fim = partes[1] && partes[2] ? Math.min(Number(partes[2]), total - 1) : total - 1;
  if (inicio > fim) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  const cabecalhos = new Headers(resposta.headers);
  cabecalhos.set('Content-Range', `bytes ${inicio}-${fim}/${total}`);
  cabecalhos.set('Content-Length', String(fim - inicio + 1));
  cabecalhos.set('Accept-Ranges', 'bytes');
  return new Response(corpo.slice(inicio, fim + 1), { status: 206, headers: cabecalhos });
}
