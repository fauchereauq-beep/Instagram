// Les 5 voix 3/5 — « Fais effort ». On ose : prendre au sérieux ce qui vient facilement.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '63-voix-fais-effort', series: 'Les 5 voix · 3/5', sign: 'FAIS EFFORT', bg: '#175E47', envoie: 'l’ami qui croit que son talent «&nbsp;ne compte pas&nbsp;»', enregistre: 'pour le jour où tu doutes de ton talent',
  slides: [
    { type: 'hook', text: `Si c’est facile pour toi, ${fl('ça ne compte pas&nbsp;?')}`, size: 80, rays: ['#3FB58A', '#5CC79C'], c: `Plus ça fait mal, plus c’est vrai.`, cta: 'Ses règles →' },
    { type: 'doc', title: 'Ce qui compte (selon Brutus)', lines: ['✓ Se lever à 5 h', '✓ Une formation de deux ans', '✓ Souffrir un peu', '✗ Ce qui m’amuse', '✗ Ce qui me vient tout seul'], lineSize: 42, c: `Le plaisir${nb}? <b>Suspect.</b>`, cta: 'Mon truc facile →' },
    { type: 'talk', first: 'q', q: `Raconter des histoires, ça me vient tout seul.`, c: `Donc <b>ce n’est pas un vrai talent.</b>`, qm: 'smile', cta: 'Sa consigne →' },
    { type: 'low', c: `Essaie encore. <b>Plus fort. Sans jamais finir.</b>`, q: `J’essaie depuis dix ans.`, cta: 'Le truc facile →' },
    { type: 'turn', text: 'Alors j’ai fait le truc facile.', cap: `Une balade sur le Salève, avec des gens. Ils sont repartis plus légers. Moi aussi.`, sign: 'TROP FACILE', cta: 'Ce que j’ai compris →' },
    { type: 'insight', text: `«${nb}Fais effort${nb}» ne veut pas que tu réussisses. Il veut que tu ${fl('essaies pour toujours.')}`, size: 58, c: `C’est un abonnement.`, cta: 'La morale →' },
    { type: 'morale', text: `Ce qui te vient facilement, c’est ${fl('ton talent.')} Pas une triche.`, size: 70, c: `…Je trouve ça trop facile.`, cta: 'Et toi ? →' },
    { type: 'fin', question: `Le truc qui te vient tout seul, et que tu ne prends pas au sérieux${nb}?`, teaser: `Demain, voix n°${nb}4${nb}: «${nb}Sois fort${nb}».` },
  ],
});
