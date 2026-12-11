export const SITE = {
  name: 'CTO da Real.PRO',
  author: 'Marco Aurélio Cevey',
  url: 'https://ctodareal.pro',
  description:
    'Ajudo empresas a decidir onde investir em tecnologia e IA e a colocar isso para rodar. Consultoria, CTO sob demanda e o podcast A Real Missão do CTO.',
  email: 'marco.cevey@ctodareal.pro',
  phone: '+55 (49) 9 9957 3676',
  phoneHref: 'tel:+5549999573676',
  linkedin: 'https://www.linkedin.com/in/marco-aurelio-cevey',
  youtube: 'https://www.youtube.com/@ctodareal',
  instagram: 'https://www.instagram.com/marco.ctodareal',
  spotify: 'https://open.spotify.com/show/6T0zxnILMPg3F0Q5ARYKog',
  bio: 'Cofundador da YouDeserve, conselheiro no Instituto Orion e criador do podcast A Real Missão do CTO.',
} as const;

/** Mensagem que já vem escrita quando a pessoa abre o WhatsApp pelo site. */
const SCHEDULE_MESSAGE = 'Olá, Marco! Vim pelo site do CTO da Real.PRO e gostaria de marcar um momento para conversarmos.';

/** "Marcar uma conversa": abre o WhatsApp do Marco com a mensagem acima. */
export const SCHEDULE_HREF = `https://wa.me/5549999573676?text=${encodeURIComponent(SCHEDULE_MESSAGE)}`;
