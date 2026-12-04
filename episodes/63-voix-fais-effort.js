// Les 5 voix 3/5 — « Fais des efforts ». On ose : prendre au sérieux ce qui vient facilement.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '63-voix-fais-effort', series: 'Les 5 voix · 3/5', sign: 'FAIS DES EFFORTS', bg: '#175E47', envoie: 'l’ami qui croit que son talent «&nbsp;ne compte pas&nbsp;»', enregistre: 'pour le jour où tu doutes de ton talent',
  slides: [
    { type: 'hook', text: `Ce qui te vient tout seul, ${fl('tu le snobes.')}`, size: 84, rays: ['#3FB58A', '#5CC79C'], c: `Plus ça fait mal, plus c’est vrai.`, cta: 'Ses règles →' },
    { type: 'doc', title: 'Les règles de Brutus', lines: ['✓ Se lever à 5 h', '✓ Une formation de deux ans', '✓ Souffrir un peu', '✗ Ce qui m’amuse', '✗ Ce qui me vient tout seul'], lineSize: 42, c: `Le plaisir${nb}? <b>Suspect.</b>`, cta: 'Mon truc facile →' },
    { type: 'talk', first: 'q', q: `Raconter des histoires, ça me vient tout seul.`, c: `Donc <b>ce n’est pas un vrai talent.</b>`, qm: 'smile', cta: 'Sa consigne →' },
    { type: 'low', c: `Essaie encore. <b>Plus fort. Sans jamais finir.</b>`, q: `J’essaie. Je ne finis jamais.`, cta: 'Le truc facile →' },
    { type: 'turn', text: 'Alors j’ai raconté une histoire. Sans préparer.', cap: `En pleine balade sur le Salève. Les gens sont repartis plus légers. Moi aussi.`, sign: 'TROP FACILE', cta: 'Ce que j’ai compris →' },
    { type: 'insight', text: `«${nb}Fais des efforts${nb}» ne veut pas que tu réussisses. Il veut que tu ${fl('essaies pour toujours.')}`, size: 58, c: `C’est un abonnement.`, cta: 'La morale →' },
    { type: 'morale', text: `Ce qui te vient facilement, c’est ${fl('ton talent.')} Pas une triche.`, size: 70, c: `…Je trouve ça trop facile.`, cta: 'Et toi ? →' },
    { type: 'fin', question: `Le truc qui te vient tout seul, et que tu ne prends pas au sérieux${nb}?`, teaser: `Demain${nb}: la voix qui t’interdit de demander de l’aide.` },
  ],
});
