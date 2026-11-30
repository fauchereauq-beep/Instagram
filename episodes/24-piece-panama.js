// Pièces à conviction 4/5 — Le Panama. On ose : retenter après s'être planté.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '24-piece-panama', series: 'Pièces à conviction · 4/5', sign: 'ARCHIVES DES ÉCHECS', bg: '#7A2E12', envoie: 'l’ami qui n’ose plus depuis son dernier échec',
  slides: [
    { type: 'hook', text: `Ton vieil échec, tu le ressors ${fl('à chaque fois&nbsp;?')}`, rays: ['#E86AA6', '#F08BBB'], size: 84, c: `Le nôtre${nb}? <b>Le Panama.</b>`, cta: 'Il la ressort →' },
    { type: 'talk', c: `À chaque idée, je la ressors. <b>Ça calme tout le monde.</b>`, q: `Surtout moi.`, cta: 'Les faits →' },
    { type: 'talk', first: 'q', q: `Je promène la responsable Asie d’une <b>grosse agence</b>.`, c: `Et ta voiture lâche… <b>dans un quartier chaud.</b>`, qm: 'small', cta: 'Sa conclusion →' },
    { type: 'low', c: `Conclusion${nb}: ne tente <b>plus jamais rien</b>. Reste assis.`, q: `Tu plaides ça à chaque fois.`, cta: 'Contre-enquête →' },
    { type: 'turn', text: 'Alors j’ai rouvert le dossier moi-même.', cap: `Ce qui a raté${nb}: la voiture. Et le plan. Ce qui a marché${nb}: j’ai osé partir.`, sign: 'CONTRE-ENQUÊTE', cta: 'Ce que j’ai compris →' },
    { type: 'insight', text: `Mon chimpanzé avait rangé «${nb}partir${nb}» avec «${nb}rater${nb}». Ce sont ${fl('deux dossiers.')}`, c: `…Ils étaient agrafés.`, cta: 'La morale →' },
    { type: 'morale', text: `Un échec ne dit pas «${nb}ne tente plus${nb}». Il dit ${fl('«' + nb + 'pars avec un plan d’une page' + nb + '».')}`, size: 64, c: `Je garde les photos, par contre.`, cta: 'Et toi ? →' },
    { type: 'fin', question: `Quel vieil échec ton Brutus ressort pour que tu restes assis${nb}?`, teaser: `Demain, dernière pièce${nb}: le cabinet avec la plante verte.` },
  ],
});
