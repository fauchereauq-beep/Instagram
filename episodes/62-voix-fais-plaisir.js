// Les 5 voix 2/5 — « Fais plaisir ». On ose : dire non pour son projet.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '62-voix-fais-plaisir', series: 'Les 5 voix · 2/5', sign: 'FAIS PLAISIR', bg: '#7A2E5B', envoie: 'l’ami qui dit oui à tout le monde', enregistre: 'pour ton prochain «&nbsp;oui&nbsp;» de trop',
  slides: [
    { type: 'hook', text: `Tu dis oui à tous. ${fl('Sauf à ton projet.')}`, size: 80, rays: ['#E86AA6', '#F08BBB'], c: `Il comprendra, lui.`, cta: 'Ta semaine →' },
    { type: 'doc', title: 'Ma semaine', lines: ['Lundi : aider un pote à déménager', 'Mardi : un apéro (pas envie)', 'Mercredi : remplacer un collègue', 'Jeudi : écouter tata deux heures', 'Vendredi : mon projet ? …complet'], lineSize: 40, c: `Créneau projet${nb}: <b>vendredi, 23${nb}h${nb}50.</b>`, cta: 'Et si je disais non ? →' },
    { type: 'talk', first: 'q', q: `Et si je disais non, une seule fois${nb}?`, c: `Ils vont <b>moins t’aimer</b>. Tous. Pour toujours.`, cta: 'Sa règle →' },
    { type: 'low', c: `Fais plaisir. <b>Sinon tu finiras seul.</b>`, q: `J’ai dit oui. Encore.`, cta: 'Un petit non →' },
    { type: 'turn', text: 'Alors j’ai essayé un non. Un petit.', cap: `Mardi, l’apéro sans envie${nb}: «${nb}Pas ce soir, je bosse sur mon projet.${nb}» Personne n’est mort.`, sign: 'NON (POLI)', cta: 'Ce que j’ai compris →' },
    { type: 'insight', text: `Chaque oui aux autres est un ${fl('non à ton projet.')}`, size: 68, c: `Je tiens les comptes. <b>C’est vertigineux.</b>`, cta: 'La morale →' },
    { type: 'morale', text: `Tu peux faire plaisir. ${fl('Mais pas en premier.')}`, size: 76, c: `Je garde tata, quand même.`, cta: 'Et toi ? →' },
    { type: 'fin', question: `À qui tu dis non cette semaine, pour ton projet${nb}?`, teaser: `Demain${nb}: la voix qui te fait snober ton vrai talent.` },
  ],
});
