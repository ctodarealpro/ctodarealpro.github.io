interface ImportMetaEnv {
  /** URL do webhook do n8n do "Pergunte ao CTO". Sem ela, o formulário fica desligado. */
  readonly PUBLIC_ASK_CTO_ENDPOINT?: string;
  /** Site key do Cloudflare Turnstile (pública). */
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
  /** ID de medição do Google Analytics 4 (G-XXXXXXXXXX). Sem ele, o Analytics fica desligado. */
  readonly PUBLIC_GA_ID?: string;
  /** ID do contêiner do Google Tag Manager (GTM-XXXXXXX). Quando existe, o GTM assume a medição. */
  readonly PUBLIC_GTM_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
