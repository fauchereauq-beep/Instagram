// Les 5 voix 4/5 — « Sois fort ». On ose : demander de l'aide.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '64-voix-sois-fort', series: 'Les 5 voix · 4/5', sign: 'SOIS FORT', bg: '#5B5675', envoie: 'l’ami qui ne demande jamais d’aide', enregistre: 'pour le jour où tu bloques seul',
  slides: [
    { type: 'hook', text: `Tu préfères bloquer seul ${fl('que demander de l’aide&nbsp;?')}`, size: 80, rays: ['#9C8FE0', '#B2A7EE'], c: `On ne demande pas. <b>Jamais.</b>`, cta: 'Ses interdits →' },
    { type: 'doc', title: 'Phrases interdites', lines: ['«&nbsp;Je ne sais pas.&nbsp;»', '«&nbsp;Tu peux m’aider&nbsp;?&nbsp;»', '«&nbsp;J’ai peur.&nbsp;»', '«&nbsp;C’est trop pour moi.&nbsp;»'], lineSize: 46, c: `Prononcées${nb}: <b>zéro fois depuis 1991.</b>`, cta: 'Le Panama →' },
    { type: 'talk', first: 'q', q: `Au Panama, j’aurais dû faire vérifier la voiture.`, c: `Par un mécano${nb}? <b>Et passer pour un faible${nb}?</b>`, cta: 'Résultat →' },
    { type: 'low', c: `Sois fort. <b>Seul. En silence.</b>`, q: `…Et en panne, du coup.`, cta: 'Un message →' },
    { type: 'turn', text: 'Alors j’ai envoyé un message.', cap: `«${nb}Je bloque. Tu as dix minutes${nb}?${nb}» Réponse avant la fin de la panique de Brutus.`, sign: 'AU SECOURS (POLI)', cta: 'Ce que j’ai compris →' },
    { type: 'insight', text: `Demander de l’aide, ce n’est pas être faible. C’est ${fl('avancer à deux.')}`, size: 64, c: `J’ai noté. <b>Je conteste.</b>`, cta: 'La morale →' },
    { type: 'morale', text: `Être fort, c’est aussi oser dire ${fl('«' + nb + 'aide-moi' + nb + '».')}`, size: 72, c: `Aide-moi… <b>mais tu le dis à personne.</b>`, cta: 'Et toi ? →' },
    { type: 'fin', question: `À qui tu pourrais demander dix minutes cette semaine${nb}?`, teaser: `Demain, la dernière${nb}: la voix qui te fait tout commencer, et rien finir.` },
  ],
});
