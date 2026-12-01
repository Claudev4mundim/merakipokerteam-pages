// pages.merakipokerteam.com.br/maestria/ → projeto meraki-poker na Vercel (repositório Claudev4mundim/meraki-poker-lps, a V3)
// Diferente das outras LPs, a Maestria também vive em /maestria/ no projeto de origem (lá a raiz é a V1), então o
// caminho segue inteiro, sem tirar o prefixo: /maestria/assets/... → https://meraki-poker-eight.vercel.app/maestria/assets/...
import { encaminhar } from '../../lib/encaminhar.js';

const repassar = encaminhar('', 'https://meraki-poker-eight.vercel.app');

export const onRequest = (contexto) => {
  const url = new URL(contexto.request.url);
  // /maestria → /maestria/ (mantém ?utm_...), para os endereços relativos da página ficarem dentro da subpasta
  if (url.pathname === '/maestria') {
    return new Response(null, { status: 308, headers: { Location: '/maestria/' + url.search } });
  }
  return repassar(contexto);
};
