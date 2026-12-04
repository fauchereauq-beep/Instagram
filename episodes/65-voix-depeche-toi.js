// Les 5 voix 5/5 — « Dépêche-toi ». On ose : finir une chose.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '65-voix-depeche-toi', series: 'Les 5 voix · 5/5', sign: 'DÉPÊCHE-TOI', bg: '#7A2E12', envoie: 'l’ami qui a dix projets commencés', enregistre: 'pour choisir ta voix, le jour où elles crient toutes',
  slides: [
    { type: 'hook', text: `Tu commences tout. ${fl('Tu ne finis rien.')}`, size: 84, rays: ['#FF9A3D', '#FFB25E'], c: `Vite, une autre idée${nb}!`, cta: 'Mes projets →' },
    { type: 'doc', title: 'Projets lancés', lines: ['Podcast (abandonné)', 'Week-ends bien-être (0 date)', 'Cabinet (fermé)', 'Site (version 12)', 'Nouvelle idée (lancée ce matin)'], lineSize: 44, c: `Finir${nb}? <b>On n’a pas le temps.</b>`, cta: 'Et si je finissais ? →' },
    { type: 'talk', first: 'q', q: `Et si je finissais <b>un seul</b> projet${nb}?`, c: `Pas le temps. <b>Y a une idée plus neuve.</b>`, cta: 'Sa course →' },
    { type: 'low', c: `Dépêche-toi. <b>Tout de suite. Toujours.</b>`, q: `Je cours. Je ne sais plus vers quoi.`, cta: 'Ralentir →' },
    { type: 'turn', text: 'Alors j’ai ralenti. Sur le Salève.', cap: `Une heure trente sans courir. Et le soir, j’ai fini un projet${nb}: cette série.`, sign: '…RALENTIS', cta: 'Les 5 voix →' },
    { type: 'insight', tag: 'Les 5 voix', text: `Parfait, plaisir, efforts, fort, vite${nb}: elles parlent toutes ${fl('avant toi.')}`, size: 60, c: `On est une chorale. <b>On répète beaucoup.</b>`, cta: 'La morale →' },
    { type: 'morale', text: `Tu ne fais pas taire tes voix. Tu ${fl('choisis la tienne.')}`, size: 72, c: `Je garde le solo. <b>Fortissimo.</b>`, sign: 'FIN DE SÉRIE', cta: 'Et toi ? →' },
    { type: 'fin', question: `Laquelle parle le plus fort chez toi${nb}? Donne son chiffre.`, teaser: `1 Parfait · 2 Plaisir · 3 Efforts · 4 Fort · 5 Vite` },
  ],
});
