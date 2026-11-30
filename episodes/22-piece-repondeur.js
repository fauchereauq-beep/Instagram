// Pièces à conviction 2/5 — Le répondeur. On ose : effacer les phrases des autres.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '22-piece-repondeur', series: 'Pièces à conviction · 2/5', sign: 'RÉPONDEUR', bg: '#175E47',
  slides: [
    { type: 'hook', text: `«${nb}Tu rêves trop.${nb}» Tu l’entends encore ${fl('à 3&nbsp;h du matin&nbsp;?')}`, size: 80, rays: ['#3FB58A', '#5CC79C'], c: `Je les garde tous.`, arms: 'think', cta: 'Écouter →' },
    { type: 'doc', title: 'Vous avez 9 anciens messages', lines: ['«&nbsp;Tu rêves trop.&nbsp;»', '«&nbsp;Tu t’éparpilles.&nbsp;»', '«&nbsp;Tu ne vas pas au bout.&nbsp;»', '«&nbsp;Tu n’as pas les diplômes.&nbsp;»', '«&nbsp;Tu n’as pas l’expérience.&nbsp;»', '«&nbsp;Tu changes trop d’idées.&nbsp;»', '«&nbsp;Tu n’as pas confiance.&nbsp;»', '«&nbsp;C’est nouveau, ça ne marchera pas.&nbsp;»'], lineSize: 40, c: `Je les repasse à 3${nb}heures du matin.`, cta: 'De qui ? →' },
    { type: 'talk', first: 'q', q: `Le «${nb}tu rêves trop${nb}», il date de quand${nb}?`, c: `Quelqu’un. T’étais gamin. <b>Qualité audio excellente.</b>`, cta: 'Le dernier →' },
    { type: 'low', c: `Message 9${nb}: «${nb}T'es pas parfait, <b>donc tu peux pas</b>.${nb}»`, q: `Celui-là… c'est ma voix.`, cta: 'Silence →' },
    { type: 'turn', text: 'Alors j’ai appuyé sur «&nbsp;enregistrer&nbsp;».', cap: `«${nb}Tu rêves trop${nb}» devient${nb}: «${nb}Tu rêves, donc tu commences.${nb}»`, sign: 'NOUVEAU MESSAGE', cta: 'Ce que j’ai compris →' },
    { type: 'insight', text: `Ces phrases venaient de ${fl('leurs peurs.')} Moi, je les ai juste gardées.`, size: 64, c: `Moi, je garde les originaux.`, cta: 'La morale →' },
    { type: 'morale', text: `Tu ne peux pas effacer un vieux message. Tu peux ${fl('réenregistrer.')}`, size: 64, c: `Nouveau message enregistré. <b>…J’ai gardé l’ancien.</b>`, sign: 'BOÎTE VIDE', cta: 'Et toi ? →' },
    { type: 'fin', question: `La phrase que tu te repasses encore${nb}?`, teaser: `Demain, pièce n°${nb}3${nb}: tout ce que je dois faire avant de commencer.` },
  ],
});
