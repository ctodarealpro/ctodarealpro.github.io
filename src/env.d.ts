interface ImportMetaEnv {
  /** URL do webhook do n8n do "Pergunte ao CTO". Sem ela, o formulário fica desligado. */
  readonly PUBLIC_ASK_CTO_ENDPOINT?: string;
  /** Site key do Cloudflare Turnstile (pública). */
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
