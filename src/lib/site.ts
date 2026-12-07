export const SITE = {
  name: 'CTO da Real.PRO',
  author: 'Marco Aurélio Cevey',
  url: 'https://ctodareal.pro',
  description:
    'Marco Aurélio Cevey ajuda startups e empresas em crescimento a tomar decisões de tecnologia que fazem sentido para o caixa, o time e o cliente.',
  email: 'marco.cevey@ctodareal.pro',
  phone: '+55 (49) 9 9957 3676',
  phoneHref: 'tel:+5549999573676',
  linkedin: 'https://www.linkedin.com/in/marco-aurelio-cevey',
  youtube: 'https://www.youtube.com/@ctodareal',
  instagram: 'https://www.instagram.com/marco.ctodareal',
  spotify: 'https://open.spotify.com/show/6T0zxnILMPg3F0Q5ARYKog',
  bio: 'Cofundador da YouDeserve, conselheiro no ecossistema de inovação de Lages e criador do podcast A Real Missão do CTO.',
} as const;

/** Mensagem que já vem escrita quando a pessoa abre o WhatsApp pelo site. */
const SCHEDULE_MESSAGE = 'Olá, Marco! Vim pelo site do CTO da Real.PRO e gostaria de marcar um momento para conversarmos.';

/** "Agendar uma conversa": abre o WhatsApp do Marco com a mensagem acima. */
export const SCHEDULE_HREF = `https://wa.me/5549999573676?text=${encodeURIComponent(SCHEDULE_MESSAGE)}`;
