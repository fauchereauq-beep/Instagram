// Les 5 voix 1/5 — « Sois parfait ». On ose : publier à 80 %.
const { vrai, nb, fl } = require('../src/vrai.js');
module.exports = vrai({
  slug: '61-voix-sois-parfait', series: 'Les 5 voix · 1/5', sign: 'SOIS PARFAIT', bg: '#2A3A6B', envoie: 'l’ami qui a un brouillon «&nbsp;presque prêt&nbsp;» depuis un an', enregistre: 'pour ton prochain brouillon n°&nbsp;47',
  slides: [
    { type: 'hook', text: `Tu n’as rien publié. ${fl('C’était pas parfait.')}`, size: 84, rays: ['#5B8DEF', '#7AA3F2'], c: `Version 47. <b>Presque.</b>`, cta: 'Les brouillons →' },
    { type: 'doc', title: 'Mes brouillons parfaits', lines: ['site_v12_FINAL.pdf', 'site_v12_FINAL_vraiment.pdf', 'podcast_intro_v8.mp3', 'texte_balade_v9.docx', 'post_instagram_v31.png'], lineSize: 42, c: `Zéro publié. <b>Zéro défaut.</b>`, cta: 'Et celui-là ? →' },
    { type: 'talk', first: 'q', q: `Et si je publiais celui-là${nb}?`, c: `Il y a une virgule. <b>Ils vont la voir.</b>`, qm: 'smile', arms: 'point', cta: 'Sa phrase →' },
    { type: 'low', c: `T’es pas parfait, <b>donc tu peux pas</b>.`, q: `Celle-là, je la connais par cœur.`, cta: 'D’où ça vient →' },
    { type: 'turn', text: 'Alors j’ai cherché d’où venait la voix.', cap: `Ça a un nom${nb}: un «${nb}message contraignant${nb}». Le mien s’appelle «${nb}Sois parfait${nb}».`, sign: 'ENQUÊTE', cta: 'Ce que j’ai compris →', source: 'Kahler & Capers, « The Miniscript », Transactional Analysis Journal, 1974.' },
    { type: 'insight', text: `«${nb}Sois parfait${nb}» ne te protège pas des critiques. Il te protège ${fl('d’essayer.')}`, size: 60, c: `C’est mon meilleur service.`, cta: 'La morale →' },
    { type: 'morale', text: `Publie à 80${nb}%. Les 20${nb}% viennent ${fl('en publiant.')}`, size: 72, c: `80${nb}%${nb}? <b>Je fais un malaise.</b>`, sign: 'ASSEZ BIEN', cta: 'Et toi ? →' },
    { type: 'fin', question: `Ton brouillon «${nb}presque parfait${nb}» dort depuis combien de temps${nb}?`, teaser: `Demain${nb}: la voix qui te fait dire oui à l’apéro que tu détestes.` },
  ],
});
