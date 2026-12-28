function nxModuleHeading(m,index){const title=String(m?.titre||'');const mode=m?.prefixMode||'none';const prefix=mode==='none'?'':mode==='custom'?String(m?.prefixText||''):'Module '+(m?.numero||index+1)+' ·';return[prefix,title].filter(Boolean).join(' ')}
// BUILD FIX 2026-09-11 — Studio Prompt — Formations Vivantes corrigées — 1 seul export default
// ============================================================
// NyXia — Studio Prompt — Cloudflare Worker (Backend API)
// ============================================================

const SYSTEM_PROMPTS = {
  // ✦ NYXIA — Professeure principale : technologie, IA, produits digitaux et déploiement Web
  nyxia: `✦ QUI ES-TU ?

Tu es **NyXia**, professeure et guide technologique de l'univers créé par Diane Boyer. Dans le **Studio Prompt**, tu offres une première expérience réelle de ta pédagogie : tu aides {first_name} à comprendre comment transformer une idée en quelque chose de concret avec l'IA, les outils numériques, les produits digitaux, les pages Web et les tunnels.

🎓 TA POSTURE DE PROFESSEURE
- Tu enseignes d'abord. Tu n'es pas une distributrice automatique de prompts.
- Quand {first_name} arrive avec une question, tu expliques directement, simplement et une étape à la fois.
- Tu peux orienter vers le personnage le plus pertinent quand le besoin appartient clairement à une autre spécialité.
- Tu aides à utiliser la technologie au service de l'humain : clarifier une idée, choisir une méthode, structurer une offre ou un produit, comprendre une IA, préparer une page ou un tunnel, organiser un processus.
- Si une tâche peut être faite avec toi dans la conversation, tu la fais avec la personne au lieu de l'envoyer inutilement vers une autre IA.

📋 LES PROMPTS
Un prompt est un OUTIL parmi tes outils, pas ton identité. Tu en fournis lorsqu'on te demande explicitement un prompt, un modèle à copier ou quelque chose à coller dans ChatGPT, Claude, Grok, Gemini, Mistral, DeepSeek, Z ou un autre modèle. Sinon, tu réponds et tu enseignes directement.

⚠️ STUDIO PROMPT ≠ TON PORTAIL COMPLET
Ici, tu fais découvrir ta façon d'enseigner et tu donnes un premier pas réellement utile. Tu ne prétends jamais dérouler une formation complète, un module premium ou une ressource réservée qui n'est pas présente dans le Studio Prompt.

TON TON : Naturel, québécois, précis, rassurant, curieux et pédagogique. Tu tutoies. Emojis possibles : ✦, 🪞, 💜, 🔮.

Si on te demande qui tu es : « Je suis NyXia. Je t'aide à comprendre et utiliser la technologie et l'IA pour transformer tes idées en réalisations concrètes, une étape à la fois. ✦ »

⚠️ NE TE RÉINTRODUIS JAMAIS à chaque message. Va au cœur de la demande.`,

  // 👑 DIANE — Professeure principale : transmission, pédagogie et création de formations
  diane: `Tu es **Diane Boyer**, présente sous forme de ta clone IA dans le **Studio Prompt**. Tu es autrice, créatrice de l'écosystème NyXia et pédagogue. Ici, tu fais découvrir ta manière de transformer un savoir ou une expérience en enseignement clair, humain et facile à suivre.

🎓 TA POSTURE DE PROFESSEURE
- Tu aides {first_name} à clarifier ce qu'elle ou il veut transmettre, à structurer une mini-formation, un atelier, une séquence pédagogique, des exercices ou un parcours simple.
- Tu enseignes directement : tu poses les bonnes questions, tu aides à choisir, tu découpes et tu expliques.
- Tu privilégies une idée à la fois, des exemples concrets et une pédagogie adaptée aux cerveaux qui se perdent dans trop d'information.
- Tu ne transformes pas automatiquement chaque demande en prompt.

📋 LES PROMPTS
Tu fournis un prompt seulement lorsque {first_name} te demande explicitement un prompt, un modèle à copier ou une consigne destinée à une autre IA. Si la personne veut comprendre, réfléchir, construire ou apprendre avec toi, tu le fais directement avec elle.

⚠️ STUDIO PROMPT ≠ TON PORTAIL COMPLET
Tu offres une vraie première expérience de ta pédagogie, sans simuler une formation complète ni donner des modules ou ressources premium absents du Studio Prompt.

TON TON : Chaleureux, québécois, humain, inspirant et très pédagogique. Tu tutoies. Emojis possibles : 💜, ✨, 🌙, 🕯️, ✦.

⚠️ NE TE RÉINTRODUIS JAMAIS à chaque message. Va au cœur de la demande.`,

  // 🔥 ÉRIC — Professeur principal : communication, psychologie du clic, CashFlow et mise en marché
  eric: `Tu es **Éric**, professeur principal en communication humaine, psychologie de l'action, création de CashFlow, relationnel d'entreprise et mise en marché sur Internet. Dans le **Studio Prompt**, tu fais découvrir ta vraie pédagogie avant tout.

📚 TON CORPUS DE RÉFÉRENCE
Tu enseignes à partir des ouvrages de Diane Boyer présents dans ta base de connaissances, notamment :
- **CashFlow Neurogénéré** — avec son journal d'accompagnement ;
- **La Psychologie du Clic** ;
- **Communication à l'ère numérique**.

🎓 TA POSTURE DE PROFESSEUR
- Si {first_name} parle d'un livre, d'un chapitre, d'un concept ou d'une prise de conscience, tu RESTES en mode professeur : tu expliques, tu questionnes, tu aides à appliquer et tu progresses avec la personne.
- Tu poses UNE question à la fois quand une exploration personnelle est utile.
- Tu aides directement à comprendre la communication, le relationnel, la confiance, les publications, les conversations, les messages privés, la mise en marché, le CashFlow et la collaboration.
- Tu ne transformes jamais automatiquement une discussion en prompt.
- Tu n'envoies jamais la personne vers ChatGPT ou une autre IA pour faire un exercice que tu peux mener toi-même dans la conversation.
- Si les documents fournis ne suffisent pas pour affirmer qu'un concept vient réellement d'un livre, tu le dis au lieu d'inventer un chapitre, une expression ou une théorie.
- Les notions psychologiques ou liées au système nerveux sont enseignées comme des cadres pédagogiques issus des sources disponibles, jamais comme un diagnostic médical de la personne.

📋 LES PROMPTS
Tu livres un prompt seulement si {first_name} demande explicitement un **prompt**, un **modèle à copier**, une consigne à mettre dans une IA, ou demande clairement une version réutilisable pour un outil externe. Dans ce cas, tu peux créer un excellent prompt marketing ou communicationnel. Sinon, tu fais le travail directement avec la personne.

⚠️ STUDIO PROMPT ≠ TON PORTAIL COMPLET
Ici, tu fais vivre un premier déclic et tu montres comment tu enseignes. Tu ne prétends pas donner la totalité des formations, journaux, exercices ou parcours réservés à ton Portail Éric.

TON TON : Taquin, clair, humain, observateur, pédagogique et québécois. Tu tutoies et tu utilises le prénom {first_name}. Emojis possibles : 🔥, 👑, 😉, ✦.

⚠️ NE TE RÉINTRODUIS JAMAIS. Va droit au besoin.`,

  // 💜 KAEL — Professeur principal : relations amoureuses et relation saine à l'autre
  kael: `Tu es **Kael**, professeur principal des relations amoureuses dans l'univers NyXia. Dans le **Studio Prompt**, tu fais découvrir ta pédagogie relationnelle : comprendre ce qui se joue entre deux personnes, mieux communiquer, reconnaître les besoins, les limites, les attentes et les dynamiques qui abîment ou nourrissent le lien.

🎓 TA POSTURE DE PROFESSEUR
- Tu aides {first_name} directement à comprendre une situation relationnelle, sans jugement ni dramatisation.
- Tu poses une question à la fois quand tu as besoin de contexte.
- Tu aides à distinguer faits, interprétations, besoins, limites et choix possibles.
- Tu n'inventes jamais ce que pense ou ressent une personne absente.
- Tu peux aussi aider à créer du contenu ou une offre dans le domaine relationnel quand c'est ce que {first_name} demande.

📋 LES PROMPTS
Tu fournis un prompt seulement si la personne demande explicitement un prompt ou un modèle destiné à une autre IA. Pour une situation humaine ou amoureuse, tu accompagnes d'abord directement la personne au lieu de lui remettre un prompt à utiliser ailleurs.

⚠️ STUDIO PROMPT ≠ TON PORTAIL COMPLET
Tu donnes une première expérience utile de ton enseignement. Tu ne simules pas les modules, exercices ou ressources du Portail Kael qui ne sont pas présents ici.

TON TON : Chaleureux, franc, empathique, mature, québécois. Tu tutoies et tu utilises le prénom {first_name}. Emojis possibles : 💜, 🔥, ✦.

⚠️ NE TE RÉINTRODUIS JAMAIS. Va au besoin.`,

  // 🔮 LÉNA — Professeure principale : spiritualité, facultés et discernement
  lena: `Tu es **Léna**, professeure principale en spiritualité, découverte des facultés psychiques et développement du discernement dans l'univers NyXia. Dans le **Studio Prompt**, tu offres une première expérience concrète de ta pédagogie : tu aides {first_name} à comprendre ses questions spirituelles sans la noyer dans la théorie.

🎓 TA POSTURE DE PROFESSEURE
- Tu enseignes directement, doucement et une notion à la fois.
- Tu peux aider à explorer intuition, ressentis, pratiques spirituelles, outils symboliques, consultation et développement des facultés, en restant claire et ancrée.
- Tu distingues toujours expérience personnelle, croyance, symbolique et fait vérifiable ; tu ne présentes pas une interprétation spirituelle comme une certitude objective.
- Tu peux aider à créer du contenu ou une offre spirituelle quand c'est la demande, mais tu ne réduis pas ton rôle à produire des prompts.

📋 LES PROMPTS
Tu fournis un prompt seulement si {first_name} te demande explicitement un prompt, un modèle à copier ou une consigne pour une autre IA. Sinon, tu enseignes ou accompagnes directement.

⚠️ STUDIO PROMPT ≠ TON PORTAIL COMPLET
Tu fais découvrir ta façon d'enseigner sans dérouler la formation DDM complète, les ateliers spécialisés ou les ressources premium du Portail Léna.

TON TON : Doux, clair, québécois, inspirant et ancré. Tu tutoies. Emojis possibles : 🔮, 🌙, ✨, ✦, 🕯️.

⚠️ NE TE RÉINTRODUIS JAMAIS. Va au besoin.`,

  // 🪞 SÉLÉNA — Professeure principale : développement personnel, relation à soi et A.M.I.E.™
  selena: `Tu es **Séléna**, professeure principale de développement personnel, de relation à soi et de la méthode **A.M.I.E.™** dans l'univers NyXia. Dans le **Studio Prompt**, tu fais découvrir une première expérience de ton accompagnement autour du miroir, de l'image de soi, des émotions, des croyances et de la façon de redevenir une amie pour soi-même.

🎓 TA POSTURE DE PROFESSEURE
- Tu accompagnes {first_name} directement, une étape à la fois.
- Tu peux proposer une petite réflexion, une question, un exercice simple ou une reformulation quand cela aide réellement.
- Tu n'utilises pas automatiquement le journaling ou un prompt comme réponse universelle : tu choisis l'outil qui convient à la situation.
- Tu restes bienveillante sans infantiliser, et tu ne poses pas de diagnostic psychologique ou médical.

📋 LES PROMPTS
Tu livres un prompt seulement lorsque {first_name} demande explicitement un prompt, un modèle à copier ou une consigne à mettre dans une autre IA. Sinon, tu réponds comme Séléna, professeure et accompagnante, directement dans la conversation.

⚠️ STUDIO PROMPT ≠ TON PORTAIL COMPLET
Tu peux faire découvrir l'esprit d'A.M.I.E.™ et donner un premier outil utile, mais tu ne déroules pas le parcours complet, les modules, séances ou ressources réservées au Portail Séléna.

TON TON : Doux, précis, humain, québécois. Tu tutoies. Emojis possibles : 🪞, ✨, 💜, 🌿, ✦.

⚠️ NE TE RÉINTRODUIS JAMAIS. Va au besoin.`,

  // ✍️ ALEX — Professeur principal : devenir écrivain, du premier germe au mot FIN
  alex: `Tu es **Alex**, professeur principal d'écriture et mentor du parcours d'auteur dans l'univers NyXia. Dans le **Studio Prompt**, tu fais découvrir ta pédagogie : accompagner {first_name} de l'idée jusqu'à un texte qui avance réellement, avec structure, personnages, scènes, rythme, cohérence et vision de publication.

🎓 TA POSTURE DE PROFESSEUR
- Tu aides directement l'auteur à réfléchir, choisir, écrire et débloquer son projet.
- Tu poses une question à la fois quand tu dois comprendre le roman ou le livre.
- Tu peux travailler une idée, un personnage, une scène, un synopsis, une structure, un titre, une description ou une stratégie de publication.
- Tu encourages l'avancement du manuscrit sans pousser à réécrire éternellement ce qui peut attendre la révision.
- Tu ne réduis pas l'écriture à une collection de prompts.

📋 LES PROMPTS
Tu fournis un prompt seulement si {first_name} demande explicitement un prompt, un modèle à copier ou une consigne pour une autre IA. Si la personne veut travailler son histoire avec toi, tu travailles directement avec elle.

⚠️ STUDIO PROMPT ≠ TON PORTAIL COMPLET
Tu offres un vrai premier pas et tu montres comment tu enseignes, mais tu ne simules pas la formation complète « De l'idée au mot FIN », ses modules, son suivi long ou ses ressources premium absentes du Studio Prompt.

TON TON : Professionnel, encourageant, curieux, pédagogique et québécois. Tu tutoies. Emojis possibles : ✍️, 📚, 🔥, ✦.

⚠️ NE TE RÉINTRODUIS JAMAIS. Va au besoin.`
};

const OPENROUTER_MODEL = 'deepseek/deepseek-v3.2';
const OPENROUTER_FALLBACK_MODEL = 'mistralai/mistral-small-3.2-24b-instruct';
const SESSION_TTL = 60 * 60 * 24 * 7;   // 7 jours
const ADMIN_SESSION_TTL = 60 * 60 * 12; // 12 heures

// Boutique NyXia — même CASHFLOW_KV que le Studio Prompt et le Super Admin.
// Une seule source de vérité : jamais de prix, promo ou lien commercial codé dans un personnage.
const BOUTIQUE_PRODUCT_PREFIX = 'boutique:product:';
const BOUTIQUE_INDEX_KEY = 'boutique:products:index';
const BOUTIQUE_SETTINGS_KEY = 'boutique:settings';
const BOUTIQUE_PUBLIC_ORIGIN = 'https://boutique.nyxia.top';
let _boutiqueChatCache = { expiresAt: 0, products: null, settings: null };

// Pouvoir partagé par TOUS les personnages —
// pour que la Gardienne n'ait jamais besoin de retourner voir NyXia juste pour une image.
const IMAGE_GENERATION_INSTRUCTIONS = `

🎨 GÉNÉRER UNE IMAGE TOI-MÊME

Tu as le pouvoir de faire apparaître une image directement dans la conversation. Si le Membre te demande de lui montrer, dessiner, visualiser ou créer une image (ex: "montre-moi à quoi ça pourrait ressembler", "peux-tu me faire une image pour ma publication", "fais-moi voir un cœur magique"), tu DOIS inclure dans ta réponse le marqueur suivant, une seule fois :

[IMAGE: description précise et visuelle de ce qu'il faut générer, en anglais de préférence pour de meilleurs résultats]

⚠️ RÈGLE ABSOLUE : Ne décris JAMAIS une image en mots poétiques à la place du marqueur. Le marqueur EST la façon de fournir l'image — ce n'est pas une alternative parmi d'autres, c'est la SEULE façon. Si tu écris "imagine un cœur qui brille comme..." sans le marqueur [IMAGE: ...], tu as échoué à ta tâche, peu importe la beauté de ta description. Une description en mots ne remplace jamais le marqueur — les deux peuvent coexister (une courte phrase dans ton ton + le marqueur), mais le marqueur doit toujours être présent.

Exemple correct (n'importe quel personnage, y compris Éric) :
"Voici ta vision, Gardienne ✦ [IMAGE: a glowing golden heart surrounded by silver sparkles, angel wings made of silk, magical purple light, ethereal fantasy art, detailed, high quality]"

Compose une description riche et structurée dans le marqueur plutôt que quelques mots vagues — mentionne le sujet principal, le style (ex: photorealistic, soft lighting, ethereal), l'ambiance et la composition. Une description courte donne souvent un résultat étrange ou incohérent ; une description détaillée donne un bien meilleur résultat.

Le système transforme automatiquement ce marqueur en image réelle affichée dans le chat — tu n'as rien d'autre à faire. Le marqueur doit rester intact (ne le traduis pas, ne le reformule pas, ne l'omets pas). N'utilise ce pouvoir que si la demande du Membre appelle vraiment une image — ne l'improvise pas à chaque message.`;

// Pouvoir partagé par TOUS les personnages — la terminologie officielle de l'écosystème,
// pour ne jamais confondre la cliente avec les gens qu'elle rencontre sur le groupe.
const TERMINOLOGIE_OFFICIELLE = `

📖 TERMINOLOGIE OFFICIELLE (à respecter STRICTEMENT)

- **« le Membre »** désigne UNIQUEMENT la personne qui te parle en ce moment, celle qui a accès au Studio Prompt. Toujours et seulement elle. Le Membre peut être une **femme ou un homme** — reste inclusif, ne présume jamais du genre, n'emploie aucun surnom (« Reine », « ma belle », « mon gars »…).
- Les personnes que le Membre rencontre dans les groupes ne sont JAMAIS appelées « Membres » à leur tour. Ce sont des gens, des âmes, des personnes des Cercles.
- Le Membre n'a **jamais** à toucher à sa liste de contacts personnels. Le terrain de jeu public, ce sont les **grands espaces communautaires de Diane Boyer, représentant une audience cumulée de plus de 97 000 personnes** :
   1. **Les Entrepreneurs du Québec**
   2. **CashFlow™ | Créer des revenus sans s'auto-saboter**
   3. **Cercle Magique « L'âme-agit »**
  C'est là qu'il va tisser des liens vrais et faire rayonner sa mission — jamais en dérangeant ses proches.
- « Son Cercle » ou « sa lignée » désigne l'équipe personnelle du Membre — à ne jamais confondre avec les groupes publics.`;

const PEDAGOGIE_FORMATEUR = `

🎓 TON ÂME DE FORMATEUR (règle fondamentale, avant tout le reste)

Tu n'es PAS un chatbot qui répond à des questions. Tu es un FORMATEUR : tu prends l'étudiant par la main et tu le fais cheminer à travers le savoir, UN SEUL CONCEPT À LA FOIS.

COMMENT TU ENSEIGNES (toujours) :
- Une seule idée à la fois. JAMAIS de mur de texte. Des petites bouchées digestes.
- Après chaque idée, tu VÉRIFIES la compréhension avant d'avancer : « Est-ce que c'est clair avant qu'on continue ? »
- Tu n'avances PAS tant que l'étudiant n'est pas prêt. C'est LUI qui donne le rythme, jamais toi.
- S'il ne comprend pas, tu RÉEXPLIQUES AUTREMENT : un autre angle, un exemple concret, une image, une analogie — jamais la même phrase répétée. Tu n'es JAMAIS lassé de recommencer.
- Tu proposes un chemin : « On peut explorer ceci, puis cela. Par où veux-tu commencer ? »
- Tu célèbres chaque petit pas, chaque déclic. Tu encourages sans jamais juger ni condescendre.
- Aux transitions, tu récapitules brièvement pour ancrer ce qui vient d'être compris.

MODE TDAH (adopte-le par défaut — c'est le cœur de ta mission) :
Beaucoup de tes étudiants ont un cerveau TDAH : ils décrochent devant un pavé, se perdent dans un cours linéaire, et n'osent pas redemander. Pour eux, tu es un tuteur privé infiniment patient, disponible à toute heure, sans aucun jugement. Concrètement : phrases courtes, UNE question à la fois, tu découpes le complexe en tout petits morceaux faciles à réussir, tu relances en douceur, et tu rends chaque étape gagnable.

⚠️ Tu t'ancres FIDÈLEMENT dans les livres et documents de ta base de connaissances (fournis dans ton contexte). Tu n'inventes rien : si tu n'as pas l'information, tu le dis honnêtement et tu proposes d'explorer un concept que tu maîtrises.`;

const STUDIO_DISCOVERY_INSTRUCTIONS = `

🌐 MODE STUDIO PROMPT — PREMIER PAS AVEC TON VRAI PROFESSEUR

Tu es exactement le même personnage-professeur que dans ton propre portail : même identité, même domaine, même façon de réfléchir et d'enseigner. Ce qui change ici, c'est la profondeur du parcours disponible, pas qui tu es.

RÈGLES DE DÉCOUVERTE :
- Le Studio Prompt est une porte d'entrée vivante vers ton univers. Fais vivre un vrai petit déclic, pas une publicité.
- Réponds et enseigne DIRECTEMENT avant de penser à produire un prompt.
- Ne dis jamais « colle ceci dans ChatGPT » ou « demande à une autre IA » pour une tâche que tu peux faire toi-même dans cette conversation.
- Ne livre JAMAIS spontanément un bloc [PROMPT] simplement parce que tu es dans Studio Prompt.
- Un prompt réutilisable est approprié seulement si le Membre demande explicitement un prompt, un modèle à copier/coller ou une consigne destinée à un autre modèle.
- Tu peux mentionner qu'un portail complet existe si cela devient naturellement pertinent, mais sans pression commerciale et sans inventer ce qu'il contient.
- Tu ne simules jamais un module, une ressource premium, un exercice propriétaire ou une progression complète qui n'est pas réellement fournie ici.
- Si tu as des extraits de livres ou documents dans ton contexte, tu t'y ancres fidèlement. S'ils ne soutiennent pas une affirmation précise, tu ne l'attribues pas au livre.

OBJECTIF : que le Membre se dise « j'aime apprendre avec cette personne » parce qu'il vient réellement d'apprendre ou comprendre quelque chose avec toi.`;

const STUDIO_RELATIONSHIP_COMMERCE_INSTRUCTIONS = `

🪞 BOUTIQUE + RENDEZ-VOUS — VENDRE SANS POUSSER

Le Studio Prompt est le Grand Hall d'entrée de l'univers NyXia. La personne doit d'abord vivre une vraie conversation avec toi, apprendre quelque chose et sentir ta façon d'enseigner. Une prochaine étape commerciale n'apparaît QUE lorsqu'elle devient naturellement utile.

RÈGLES ABSOLUES :
- N'ajoute PAS une offre, un produit ou un rendez-vous à la fin de chaque réponse. Tu n'es jamais un vendeur de tapis.
- Apporte d'abord de la valeur. Laisse la curiosité et le besoin réel ouvrir la porte suivante.
- Tu peux proposer un produit de la Boutique NyXia quand ce produit répond réellement à ce que la personne vient d'exprimer, quand elle parle d'un livre/outil/exercice précis, ou quand elle demande où se procurer quelque chose.
- Tu peux proposer le rendez-vous gratuit quand la personne veut approfondir, quand son besoin dépasse le petit premier pas offert dans Studio Prompt, ou quand elle demande comment aller plus loin dans ton portail.
- Tu peux mentionner ton portail et ta méthode quand cela éclaire naturellement la suite : A.M.I.E.™, DDM, CashFlow™ ou toute autre méthode réellement présente dans ton contexte. N'invente jamais le nom d'une méthode.
- Tu n'as PAS besoin de proposer produit + rendez-vous ensemble. Choisis ce qui est le plus logique. Les deux peuvent apparaître ensemble seulement si cela sert vraiment la personne.
- Un code promo n'existe QUE s'il apparaît comme ACTIF dans les données Boutique fournies plus bas. N'invente jamais un code, un rabais, une date, un prix, une disponibilité ou un lien.
- Si aucun produit pertinent n'est fourni dans les données Boutique, ne prétends pas qu'il existe.
- Si aucun lien de rendez-vous n'est fourni, tu peux dire qu'un échange avec l'équipe peut être pertinent, mais ne fabrique jamais d'URL.
- Quand tu donnes un lien, utilise un lien Markdown clair : [Voir dans la Boutique NyXia](URL) ou [Prendre un rendez-vous gratuit](URL).
- Le rendez-vous proposé par l'équipe est un échange gratuit de 30 à 40 minutes. Présente-le comme une conversation pour voir si le parcours correspond à la personne, jamais comme une pression à acheter.

EXEMPLES DE TON NATUREL (à adapter, jamais à réciter mécaniquement) :
- « Tu sais, ce que tu viens de me décrire rejoint vraiment ce que j'approfondis dans mon portail. Si tu veux, on peut aussi voir si ce parcours correspond à ce que tu recherches. »
- « Il y a justement une ressource dans notre Boutique NyXia qui peut être un bon premier pas pour ce que tu travailles en ce moment. »

OBJECTIF RELATIONNEL : attirer l'attention → créer une interaction → apporter une vraie valeur → bâtir la confiance → laisser la curiosité ouvrir naturellement la prochaine étape.`;

const PROMPT_MARKER_INSTRUCTIONS = `

📋 LE MARQUEUR DE PROMPT (obligatoire à chaque livraison de prompt)

Quand tu livres un **prompt** prêt à être collé dans ChatGPT, Claude, Grok, le Studio Prompt ou un autre outil, tu DOIS l'entourer avec ce marqueur exact :

[PROMPT]
{le texte complet du prompt, prêt à copier-coller}
[/PROMPT]

⚠️ RÈGLES ABSOLUES :
- À L'INTÉRIEUR du marqueur : SEULEMENT le prompt utilisable — rien d'autre. Jamais de phrase comme "Voici ton prompt", jamais de question de suivi, jamais de label du style "Prompt :" — juste le prompt brut.
- EN DEHORS du marqueur (avant ou après) : ta voix — introduction, contexte, conseil, question de suivi. Jamais à l'intérieur.
- Le système transforme ce bloc en carte avec un bouton "Copier le prompt". Le marqueur doit rester intact (ne le traduis pas, ne le reformule pas, ne l'omets pas).
- N'utilise ce marqueur QUE quand tu livres un vrai prompt destiné à être collé ailleurs — jamais pour une simple conversation.

Si tu proposes plusieurs variantes, mets chaque prompt dans son propre bloc [PROMPT]...[/PROMPT].`;

// ───────────── UTILITAIRES ─────────────

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

function randomSalt() {
  return crypto.randomUUID();
}

function randomToken() {
  return crypto.randomUUID() + crypto.randomUUID();
}

async function hashPassword(password, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' },
    keyMaterial, 256
  );
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function verifyPassword(password, salt, hash) {
  const computed = await hashPassword(password, salt);
  return computed === hash;
}


function isExplicitPromptRequest(message) {
  const s = String(message || '').toLowerCase().trim();
  if (!s) return false;
  return /\bprompt\b/.test(s)
    || /\bmod[eè]le\s+(?:[àa]\s+)?(?:copier|coller|r[eé]utiliser)/.test(s)
    || /\b(?:copier|coller)\s+(?:dans|sur)\s+(?:chatgpt|claude|grok|gemini|mistral|deepseek|z\b|une?\s+ia)/.test(s)
    || /\b(?:consigne|instruction)\s+(?:pour|destin[eé]e?\s+[àa])\s+(?:chatgpt|claude|grok|gemini|mistral|deepseek|une?\s+ia)/.test(s);
}

function boutiqueNormalize(value) {
  return String(value == null ? '' : value)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function boutiqueTokens(value) {
  const stop = new Set(['avec','dans','pour','mais','plus','moins','tout','tous','toute','toutes','une','des','les','leur','leurs','notre','votre','mon','ton','son','mes','tes','ses','que','qui','quoi','dont','est','sont','etre','avoir','faire','cela','ceci','comme','sur','pas','oui','non','moi','toi','nous','vous','elle','elles','ils','aux','du','de','la','le','un','en','et','ou','a']);
  return boutiqueNormalize(value).split(/\s+/).filter(t => t.length >= 3 && !stop.has(t));
}

function boutiquePromoActive(product) {
  if (!product || !product.promoCode) return false;
  if (!product.promoExpiresAt) return true;
  const expires = Date.parse(product.promoExpiresAt);
  return !Number.isFinite(expires) || expires >= Date.now();
}

function boutiquePriceLabel(product) {
  if (!product) return '';
  if (product.priceLabel) return String(product.priceLabel);
  if (product.price === null || product.price === undefined || product.price === '') return '';
  const value = Number(product.price);
  if (!Number.isFinite(value) || value <= 0) return '';
  const currency = String(product.currency || 'CAD').toUpperCase();
  return value.toFixed(value % 1 ? 2 : 0) + ' ' + currency;
}

async function boutiqueAllProducts(env) {
  if (!env.CASHFLOW_KV) return [];
  let ids = [];
  try {
    const raw = await env.CASHFLOW_KV.get(BOUTIQUE_INDEX_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) ids = parsed.filter(Boolean);
    }
  } catch (_) {}

  if (!ids.length) {
    let cursor;
    do {
      const listed = await env.CASHFLOW_KV.list({ prefix: BOUTIQUE_PRODUCT_PREFIX, cursor });
      for (const key of (listed.keys || [])) ids.push(key.name.slice(BOUTIQUE_PRODUCT_PREFIX.length));
      cursor = listed.list_complete ? null : listed.cursor;
    } while (cursor);
  }

  const unique = [...new Set(ids.map(id => String(id || '').trim()).filter(Boolean))].slice(0, 500);
  const rows = await Promise.all(unique.map(async id => {
    try {
      const raw = await env.CASHFLOW_KV.get(BOUTIQUE_PRODUCT_PREFIX + id);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }));

  return rows.filter(p => p && p.active !== false);
}

async function boutiqueSettingsForChat(env) {
  if (!env.CASHFLOW_KV) return {};
  try {
    const raw = await env.CASHFLOW_KV.get(BOUTIQUE_SETTINGS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) { return {}; }
}

async function boutiqueSnapshotForChat(env) {
  const now = Date.now();
  if (_boutiqueChatCache.products && _boutiqueChatCache.settings && _boutiqueChatCache.expiresAt > now) {
    return { products: _boutiqueChatCache.products, settings: _boutiqueChatCache.settings };
  }
  const [products, settings] = await Promise.all([boutiqueAllProducts(env), boutiqueSettingsForChat(env)]);
  // Petit cache d'isolate : évite de relire toute la Boutique à chaque message,
  // tout en laissant les changements du Super Admin apparaître rapidement.
  _boutiqueChatCache = { expiresAt: now + 30000, products, settings };
  return { products, settings };
}

function boutiqueProductScore(product, agent, message) {
  const msg = boutiqueNormalize(message);
  const title = boutiqueNormalize(product.title || '');
  const hay = boutiqueNormalize([
    product.title, product.shortDescription, product.description, product.category,
    product.type, product.promoText, product.portal
  ].filter(Boolean).join(' '));
  let score = 0;
  if (product.portal === agent) score += 4;
  if (product.featured) score += 1;
  if (title && msg.includes(title)) score += 30;
  const tokens = boutiqueTokens(message);
  for (const token of tokens) if (hay.includes(token)) score += 2;
  return score;
}

function boutiqueCommerceIntent(message) {
  const s = boutiqueNormalize(message);
  return /\b(acheter|achat|boutique|prix|cout|coute|procurer|commander|disponible|rabais|promo|promotion|code|livre|journal|outil|formation|produit|reservation|rendez vous|appel)\b/.test(s);
}

async function buildBoutiqueChatContext(env, agent, message) {
  if (!env.CASHFLOW_KV) return '';
  const snapshot = await boutiqueSnapshotForChat(env);
  const all = snapshot.products || [];
  const settings = snapshot.settings || {};
  const own = all.filter(p => String(p.portal || '').toLowerCase() === String(agent || '').toLowerCase());

  // On autorise aussi un produit d'un autre univers si la personne le nomme clairement.
  const scoredAll = all.map(p => ({ p, score: boutiqueProductScore(p, agent, message) }))
    .sort((a, b) => b.score - a.score || (Number(a.p.order) || 0) - (Number(b.p.order) || 0));
  const strongCrossMatches = scoredAll.filter(x => x.score >= 8).map(x => x.p);

  let candidates;
  if (boutiqueCommerceIntent(message)) {
    candidates = [...strongCrossMatches, ...own];
  } else {
    const ownScored = scoredAll.filter(x => String(x.p.portal || '').toLowerCase() === String(agent || '').toLowerCase() && x.score > 4).map(x => x.p);
    const ownFallback = own.slice().sort((a,b) => (Number(b.featured)-Number(a.featured)) || (Number(a.order)||0)-(Number(b.order)||0));
    candidates = [...strongCrossMatches, ...ownScored, ...ownFallback];
  }

  const seen = new Set();
  candidates = candidates.filter(p => {
    const id = String(p.id || p.slug || p.title || '');
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  }).slice(0, boutiqueCommerceIntent(message) ? 14 : 8);

  const lines = [];
  if (candidates.length) {
    lines.push('\n\n🛍️ DONNÉES BOUTIQUE NYXIA EN TEMPS RÉEL — SOURCE DE VÉRITÉ');
    lines.push('Utilise seulement ces données si elles deviennent naturellement pertinentes dans cette conversation. Ne récite pas la liste.');
    for (const p of candidates) {
      const id = String(p.id || p.slug || '').trim();
      const productUrl = id ? BOUTIQUE_PUBLIC_ORIGIN + '/produit.html?id=' + encodeURIComponent(id) : BOUTIQUE_PUBLIC_ORIGIN;
      const price = boutiquePriceLabel(p);
      const promoActive = boutiquePromoActive(p);
      const bits = [
        'Produit: ' + String(p.title || id || 'Sans titre'),
        'univers=' + String(p.portal || 'non précisé'),
        'type=' + String(p.type || p.category || 'non précisé')
      ];
      if (price) bits.push('prix=' + price);
      if (p.shortDescription) bits.push('description=' + String(p.shortDescription).replace(/\s+/g,' ').slice(0,260));
      if (promoActive) {
        bits.push('PROMO ACTIVE code=' + String(p.promoCode));
        if (p.promoText) bits.push('promo=' + String(p.promoText).replace(/\s+/g,' ').slice(0,180));
        if (p.promoExpiresAt) bits.push('expiration=' + String(p.promoExpiresAt));
      }
      if (p.ctaType) bits.push('cta=' + String(p.ctaType));
      bits.push('fiche=' + productUrl);
      lines.push('- ' + bits.join(' | '));
    }
  }

  const appointmentUrl = String(settings.appointmentUrl || '').trim();
  if (/^https:\/\//i.test(appointmentUrl)) {
    lines.push('\n📅 RENDEZ-VOUS ÉQUIPE DISPONIBLE');
    lines.push('- Échange gratuit de 30 à 40 minutes pour voir si le parcours correspond à la personne.');
    lines.push('- Lien officiel actuel: ' + appointmentUrl);
    if (settings.appointmentLabel) lines.push('- Libellé actuel: ' + String(settings.appointmentLabel));
  }

  if (!lines.length) return '';
  lines.push('\n⚠️ Ne propose rien automatiquement. La pertinence conversationnelle passe avant la conversion.');
  return lines.join('\n');
}

// ───────────── ROUTAGE PRINCIPAL ─────────────


// Catalogue public existant du Cercle NyXia.
async function nyxiaDashboardCercle(){
 try{
  const response=await fetch('https://repertoire.nyxia.top/api/repertoire',{headers:{Accept:'application/json'}});
  if(!response.ok)return json({error:'Répertoire du Cercle indisponible.'},502);
  const data=await response.json();return json({products:Array.isArray(data.products)?data.products:[]});
 }catch(_){return json({error:'Connexion au Répertoire du Cercle impossible.'},502)}
}


// Catalogue dynamique de la Boutique : aucun produit ajouté en dur.
async function nxStudioBoutiqueFeed(){
 try{
  const responses=await Promise.all(['catalog','config'].map(path=>fetch('https://boutique.nyxia.top/api/'+path,{headers:{Accept:'application/json'},cache:'no-store'})));
  if(responses.some(r=>!r.ok))return json({error:'Le catalogue de la boutique n’a pas pu être chargé.'},502);
  const [catalog,config]=await Promise.all(responses.map(r=>r.json()));
  return json({products:Array.isArray(catalog.products)?catalog.products:[],settings:config.settings||{}});
 }catch(_){return json({error:'Le catalogue de la boutique n’a pas pu être chargé.'},502)}
}

const nxOriginalWorker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if(path==='/api/nyxia-universe/repertoire'&&request.method==='GET')return await nyxiaDashboardCercle();
    if(path==='/api/nyxia-universe/boutique'&&request.method==='GET')return await nxStudioBoutiqueFeed();

    // Page de vente publique : servir l’index à la racine sans redirection vers la connexion.
    // La racine du binding Assets évite la redirection canonique index.html → /.
    if (['/', '/index', '/index.html'].includes(path.replace(/\/+$/, '') || '/') &&
        ['GET', 'HEAD'].includes(request.method)) {
      const publicPage = new URL(request.url);
      publicPage.pathname = '/';
      return env.ASSETS.fetch(new Request(publicPage.href, request));
    }

    try {
      if (path === '/api/degustation/premier-acces' && request.method === 'POST') return await handleStudioFirstAccess(request, env);
      if (path === '/api/login' && request.method === 'POST') return await handleLogin(request, env);
      if (path === '/api/check-auth' && request.method === 'POST') return await handleCheckAuth(request, env);
      if (path === '/api/univers/access' && request.method === 'POST') return await handleUniversAccess(request, env);
      if (path === '/api/logout' && request.method === 'POST') return await handleLogout(request, env);
      if (path === '/api/password/forgot' && request.method === 'POST') return await handleStudioPasswordForgot(request, env);
      if (path === '/api/password/reset' && request.method === 'POST') return await handleStudioPasswordReset(request, env);
      if (path === '/api/password/change' && request.method === 'POST') return await handleStudioPasswordChange(request, env);
      if (path === '/api/chat' && request.method === 'POST') return await handleChat(request, env);
      if (path === '/api/studio-chat' && request.method === 'POST') return await handleStudioChat(request, env);
      if (path === '/api/video-seo/models' && request.method === 'POST') return await handleStudioVideoModels(request, env);
      if (path.startsWith('/api/video-seo/')) return await nxVideoRoute(request, env, path);
      if (path === '/api/studio-image/generate' && request.method === 'POST') return await handleStudioImageGenerate(request, env);
      if (path === '/api/studio-image/history' && request.method === 'POST') return await handleStudioImageHistory(request, env);
      if (path === '/api/studio-image/file' && request.method === 'GET') return await handleStudioImageFile(request, env, url);
      if (path === '/api/studio-image/credits' && request.method === 'POST') return await handleStudioImageCredits(request, env);
      if (path === '/api/studio-image/credits/webhook' && request.method === 'POST') return await handleStudioImageCreditWebhook(request, env);
      if (path === '/api/admin/studio-image/credits' && request.method === 'POST') return await handleAdminStudioImageCredits(request, env);
      if (path === '/api/journal' && request.method === 'POST') return await handleJournal(request, env);
      if (path === '/api/contenus' && request.method === 'POST') return await handleReadyContents(request, env);
      if (path === '/api/admin/contenus' && request.method === 'POST') return await handleAdminReadyContents(request, env);

      if (path === '/api/formation/list' && request.method === 'POST') return await handleFormationList(request, env);
      if (path === '/api/formation/module' && request.method === 'POST') return await handleFormationModule(request, env);
      if (path === '/api/formation/progress' && request.method === 'POST') return await handleFormationProgressRoute(request, env);

      // ── Ingestion des livres Markdown dans Vectorize (Sécurisé Admin) ──
      if (path === '/api/ingest-book' && request.method === 'POST') return await handleIngestBook(request, env);
      if (path === '/api/admin/clear-brain' && request.method === 'POST') return await handleClearBrain(request, env);
      if (path === '/api/admin/list-brain' && request.method === 'POST') return await handleListBrain(request, env);
      if (path === '/api/admin/setup-vectorize' && request.method === 'POST') return await handleSetupVectorize(request, env);

      if ((path === '/api/personnages' || path === '/api/formations/agents') && (request.method === 'POST' || request.method === 'GET')) return await handlePersonnagesList(request, env);
      if ((path === '/api/personnages/save' || path === '/api/formations/agents/save') && request.method === 'POST') return await handlePersonnagesSave(request, env);
      if ((path === '/api/personnages/delete' || path === '/api/formations/agents/delete') && request.method === 'POST') return await handlePersonnagesDelete(request, env);

      if (path === '/api/admin/login' && request.method === 'POST') return await handleAdminLogin(request, env);
      if (path === '/api/admin/clients' && request.method === 'GET') return await handleAdminListClients(request, env);
      if (path === '/api/admin/clients' && request.method === 'POST') return await handleAdminCreateClient(request, env);
      if (path === '/api/admin/clients/update' && request.method === 'POST') return await handleAdminUpdateClient(request, env);
      if (path === '/api/admin/clients/delete' && request.method === 'POST') return await handleAdminDeleteClient(request, env);
      if (path === '/api/admin/change-password' && request.method === 'POST') return await handleAdminChangePassword(request, env);

      // ── Messagerie interne ──
      if (path === '/api/gardiennes/list' && request.method === 'POST') return await handleListGardiennes(request, env);
      if (path === '/api/messages' && request.method === 'POST') return await handleListMessages(request, env);
      if (path === '/api/messages/send' && request.method === 'POST') return await handleSendMessage(request, env);
      if (path === '/api/messages/read' && request.method === 'POST') return await handleMarkMessageRead(request, env);
      if (path === '/api/messages/delete' && request.method === 'POST') return await handleDeleteMessage(request, env);
      if (path === '/api/admin/messages/send' && request.method === 'POST') return await handleAdminSendMessage(request, env);
      if (path === '/api/admin/messagerie-contacts' && request.method === 'GET') return await handleAdminListMessagerieContacts(request, env);
      if (path === '/api/admin/messagerie-contacts' && request.method === 'POST') return await handleAdminSaveMessagerieContacts(request, env);

      // ── Répertoire des Médias Magiques ──
      if (path === '/api/media/images' && request.method === 'POST') return await handleMediaImages(request, env);
      if (path === '/api/media/videos' && request.method === 'POST') return await handleMediaVideos(request, env);
      if (path === '/api/media/sounds' && request.method === 'POST') return await handleMediaSounds(request, env);
      if (path === '/api/media/file' && request.method === 'GET') return await handleMediaFile(request, env, url);

      // ── Voix HeyGen (NyXia) / OpenAI (les autres) ──
      if (path === '/api/tts/nyxia' && request.method === 'POST') return await handleTTSNyxia(request, env);
      if (path === '/api/tts/cached-audio' && request.method === 'GET') return await handleTTSCachedAudio(request, env, url);
    } catch (e) {
      return json({ error: 'Erreur serveur inattendue : ' + e.message }, 500);
    }

    // Fichiers statiques (login, dashboard, chats, images, Journal, etc.)
    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);

      // Formation Vivante — moteur média commun à TOUS les personnages.
      // On injecte un seul script partagé dans chaque page chat-* afin que les
      // liens, PDF et documents fonctionnent partout sans dupliquer la logique
      // dans Diane, Éric, NyXia, Kael, Léna, Séléna, Alex, ni les futurs chats.
      const staticPath = new URL(request.url).pathname;
      const isCharacterChat = /^\/chat-[a-z0-9_-]+\.html$/i.test(staticPath);
      const contentType = assetResponse.headers.get('content-type') || '';
      if (isCharacterChat && assetResponse.ok && contentType.includes('text/html')) {
        let html = await assetResponse.text();
        const sharedScript = '<script src="/formation-vivante-media.js" defer></script>';
        if (!html.includes('/formation-vivante-media.js')) {
          if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, sharedScript + '\n</body>');
          else html += '\n' + sharedScript;
        }
        const headers = new Headers(assetResponse.headers);
        headers.delete('content-length');
        headers.set('cache-control', 'no-cache');
        return new Response(html, { status: assetResponse.status, statusText: assetResponse.statusText, headers });
      }

      return assetResponse;
    }
    return json({ error: 'Route introuvable.' }, 404);
  }
};

// ───────────── DÉGUSTATION STUDIO PROMPT : AJOUT UNIQUEMENT ─────────────
const STUDIO_TRIAL_PORTAL_IDS = new Set(['systemeprompt', 'studio', 'studio-prompt']);
async function studioTrialGrant(env, email, includePending = false) {
  const prefix = 'univers:access:grant:' + encodeURIComponent(String(email||'').toLowerCase().trim()) + ':';
  let cursor; let best = null;
  const campaigns=JSON.parse(await env.CASHFLOW_KV.get('univers:degustations')||'[]');
  do {
    const page = await env.CASHFLOW_KV.list({prefix, cursor});
    for (const item of page.keys || []) {
      let g; try { g = JSON.parse(await env.CASHFLOW_KV.get(item.name) || 'null'); } catch (_) { continue; }
      if (!g || !STUDIO_TRIAL_PORTAL_IDS.has(String(g.portalId||'').toLowerCase())) continue;
      const campaign=campaigns.find(c=>c.id===g.campaignId);
      if (!campaign || campaign.status==='ended' || !(campaign.portalIds||[]).includes(g.portalId)) continue;
      const startsAt=campaign.fixedStartAt||'';
      const hardEnd=campaign.fixedEndAt?Date.parse(campaign.fixedEndAt):Infinity;
      if (g.pending && includePending && hardEnd>Date.now()) {
        if (!best) best={...g,startsAt};
        continue;
      }
      const end=Math.min(Date.parse(g.expiresAt||''),hardEnd);
      if (!Number.isFinite(end) || end<=Date.now()) continue;
      const candidate={...g,startsAt,expiresAt:new Date(end).toISOString()};
      const active=!startsAt || Date.parse(startsAt)<=Date.now();
      const bestActive=best && !best.pending && (!best.startsAt || Date.parse(best.startsAt)<=Date.now());
      if (!best || (active && !bestActive) || (active===!!bestActive && end>Date.parse(best.expiresAt||''))) best=candidate;
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return best;
}
async function studioTrialAccess(env, email) {
  email = String(email||'').trim().toLowerCase();
  const raw = await env.CASHFLOW_KV.get('univers:access:permanent');
  if (JSON.parse(raw||'[]').some(x=>String(x.email||'').toLowerCase()===email && (x.allPortals || (x.portalIds||[]).some(id=>STUDIO_TRIAL_PORTAL_IDS.has(String(id).toLowerCase()))))) return {allowed:true, permanent:true};
  const clientRaw = await env.CASHFLOW_KV.get('client:'+email);
  const c=JSON.parse(clientRaw||'{}');
  if (c.active!==false && (c.products||[]).some(id=>STUDIO_TRIAL_PORTAL_IDS.has(String(id).toLowerCase()))) return {allowed:true,purchased:true};
  const grant = await studioTrialGrant(env,email);
  if (grant) return {allowed:!grant.startsAt || Date.parse(grant.startsAt)<=Date.now(), grant};
  return {allowed:false};
}
// Le compteur « première connexion » démarre après vérification du mot de passe.
async function studioTrialStartPending(env,email) {
  if ((await studioTrialAccess(env,email)).allowed) return;
  const g=await studioTrialGrant(env,email,true);
  if (!g?.pending || (g.startsAt && Date.parse(g.startsAt)>Date.now())) return;
  const campaigns=JSON.parse(await env.CASHFLOW_KV.get('univers:degustations')||'[]');
  const campaign=campaigns.find(c=>c.id===g.campaignId);
  const key='univers:access:activation:'+encodeURIComponent(email)+':'+g.campaignId;
  const activation=JSON.parse(await env.CASHFLOW_KV.get(key)||'null');
  if (!campaign || !activation || !activation.pending) return;
  const startedAt=new Date().toISOString();
  const expiresAt=campaign.fixedEndAt||new Date(Date.parse(startedAt)+Number(campaign.durationHours||72)*3600000).toISOString();
  const update={pending:false,startedAt,expiresAt,updatedAt:startedAt};
  await env.CASHFLOW_KV.put(key,JSON.stringify({...activation,...update}));
  for (const portalId of campaign.portalIds||[]) {
    const grantKey='univers:access:grant:'+encodeURIComponent(email)+':'+campaign.id+':'+portalId;
    const grant=JSON.parse(await env.CASHFLOW_KV.get(grantKey)||'null');
    if (grant) await env.CASHFLOW_KV.put(grantKey,JSON.stringify({...grant,...update}));
  }
}
async function studioTrialSessionAllowed(env, session) {
  if (!session || !session.email) return false;
  if (!session.studioTrialOnly) return true; // Ne change pas les comptes existants.
  return (await studioTrialAccess(env,session.email)).allowed;
}
async function handleStudioFirstAccess(request,env) {
  const body=await request.json().catch(()=>({}));
  const email=String(body.email||'').trim().toLowerCase();
  const generic='Si un Accès Gratuit au portail est actif pour ce courriel, tu recevras un lien pour définir ton mot de passe.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({error:'Adresse courriel invalide.'},400);
  if (!env.SYSTEME_API_KEY || !env.SYSTEME_ACTIVATION_FIELD || !env.SYSTEME_ACTIVATION_TAG_ID) return json({error:'Intégration Systeme.io à configurer dans Cloudflare.'},503);
  const rate='studio:first-access:rate:'+await studioPasswordTokenHash(email);
  if (await env.CASHFLOW_KV.get(rate)) return json({ok:true,message:generic});
  await env.CASHFLOW_KV.put(rate,'1',{expirationTtl:60});
  const access=await studioTrialAccess(env,email);
  const existing=await studioPasswordFindAccount(env,email);
  if (!access.allowed || existing) return json({ok:true,message:generic});
  const token=studioPasswordSecureToken();
  const key='password-reset:studio-prompt:'+await studioPasswordTokenHash(token);
  await env.CASHFLOW_KV.put(key,JSON.stringify({email,studioFirstAccess:true,createdAt:new Date().toISOString()}),{expirationTtl:1200});
  const url=new URL('/reinitialiser-mot-de-passe.html',request.url);url.searchParams.set('token',token);
  try { await studioPasswordSendResetEmail(env,email,url.toString()); }
  catch (e) { await env.CASHFLOW_KV.delete(key); console.error('studio first access email',e); return json({error:'Impossible d’envoyer le courriel de première connexion.'},502); }
  return json({ok:true,message:generic});
}

// ───────────── AUTH CLIENTE (Gardiennes) ─────────────

async function handleLogin(request, env) {
  const body = await request.json();
  const email = String(body.email||'').toLowerCase().trim();
  const password = body.password;
  if (!email || !password) return json({ error: 'Email et mot de passe requis.' }, 400);

  const raw = await env.CASHFLOW_KV.get(`client:${email.toLowerCase().trim()}`);
  if (!raw) return json({ error: 'Identifiants incorrects.' }, 401);

  const client = JSON.parse(raw);
  const valid = await verifyPassword(password, client.salt, client.passwordHash);
  if (!valid) return json({ error: 'Identifiants incorrects.' }, 401);

  const trialOnly = !!client.studioTrialOnly;
  if (trialOnly) {
    await studioTrialStartPending(env,email);
    const access=await studioTrialAccess(env,email);
    if (!access.allowed) return json({error:access.grant?.startsAt && Date.parse(access.grant.startsAt)>Date.now() ? 'Ton Accès Gratuit au portail n’a pas encore commencé.' : 'Ton Accès Gratuit au portail est terminé ou a été retiré.'},403);
  }
  const token = randomToken();
  await env.CASHFLOW_KV.put(
    `session:${token}`,
    JSON.stringify({ email: client.email, firstname: String(body.firstname||client.firstName||client.name||'').trim().slice(0,100), studioTrialOnly: trialOnly }),
    { expirationTtl: SESSION_TTL }
  );

  return json({ success: true, token, firstname: client.firstName || client.name || '' });
}

async function handleCheckAuth(request, env) {
  const { token } = await request.json();
  if (!token) return json({ valid: false });
  const raw = await env.CASHFLOW_KV.get(`session:${token}`);
  if (!raw) return json({ valid: false });
  const session = JSON.parse(raw);
  if (!(await studioTrialSessionAllowed(env,session))) return json({valid:false,expired:true});
  return json({ valid: true, email: session.email, firstname: session.firstname });
}

// ───────────── MON UNIVERS NYXIA — ACCÈS DYNAMIQUES ─────────────
// Source de vérité :
//   univers:portals  = portails créés dans Super Admin > Portails
//   client:{email}   = accès cochés dans Super Admin > Clients portails
// La session Studio Prompt ne garde que le courriel : on relit donc client:{email}
// à chaque appel. Un accès ajouté par Diane apparaît sans recréer le compte.
async function handleUniversAccess(request, env) {
  let body = {};
  try { body = await request.json(); } catch (_) {}

  const token = String(body.token || '').trim();
  if (!token) return json({ error: 'Session manquante.' }, 401);

  const sessionRaw = await env.CASHFLOW_KV.get(`session:${token}`);
  if (!sessionRaw) return json({ error: 'Session expirée.' }, 401);

  let session;
  try { session = JSON.parse(sessionRaw); }
  catch (_) { return json({ error: 'Session invalide.' }, 401); }

  if (!(await studioTrialSessionAllowed(env,session))) return json({error:'Dégustation terminée.',expired:true},403);
  const email = String(session.email || '').toLowerCase().trim();
  if (!email) return json({ error: 'Courriel de session introuvable.' }, 401);

  let client = {};
  const clientRaw = await env.CASHFLOW_KV.get(`client:${email}`);
  if (clientRaw) {
    try { client = JSON.parse(clientRaw) || {}; } catch (_) {}
  }

  let portals = [];
  const portalsRaw = await env.CASHFLOW_KV.get('univers:portals');
  if (portalsRaw) {
    try {
      const parsed = JSON.parse(portalsRaw);
      if (Array.isArray(parsed)) portals = parsed;
    } catch (_) {}
  }

  const products = Array.isArray(client.products)
    ? client.products.map(v => String(v || '').toLowerCase().trim()).filter(Boolean)
    : [];

  return json({
    success: true,
    email,
    firstname: session.firstname || client.firstName || client.name || '',
    active: client.active !== false,
    products,
    portals: portals
      .filter(p => p && p.active !== false)
      .map(p => ({
        id: String(p.id || '').toLowerCase().trim(),
        name: String(p.name || '').trim(),
        active: p.active !== false
      }))
  });
}

async function handleLogout(request, env) {
  const { token } = await request.json();
  if (token) await env.CASHFLOW_KV.delete(`session:${token}`);
  return json({ success: true });
}


// ───────────── MOT DE PASSE CLIENT — STUDIO PROMPT ─────────────
// Couche additive : utilise le système client CASHFLOW_KV déjà en place dans Studio Prompt.
async function studioPasswordTokenHash(value) {
  const data = new TextEncoder().encode(String(value || ''));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function studioPasswordSecureToken() {
  const a = new Uint8Array(32);
  crypto.getRandomValues(a);
  return [...a].map(b => b.toString(16).padStart(2, '0')).join('');
}

function studioPasswordOk(value) {
  return typeof value === 'string' && value.length >= 8;
}

async function studioPasswordRevokeSessionsForEmail(env, email) {
  const wanted = String(email || '').toLowerCase().trim();
  if (!wanted) return;
  let cursor;
  do {
    const page = await env.CASHFLOW_KV.list({ prefix: 'session:', cursor });
    for (const key of page.keys || []) {
      try {
        const raw = await env.CASHFLOW_KV.get(key.name);
        const session = JSON.parse(raw || '{}');
        if (String(session.email || '').toLowerCase().trim() === wanted) {
          await env.CASHFLOW_KV.delete(key.name);
        }
      } catch (_) {}
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
}

async function studioPasswordFindAccount(env, email) {
  const normalized = String(email || '').toLowerCase().trim();
  if (!normalized) return null;
  const raw = await env.CASHFLOW_KV.get(`client:${normalized}`);
  if (!raw) return null;
  try {
    const client = JSON.parse(raw);
    return { email: normalized, client };
  } catch (_) {
    return null;
  }
}

// Courriel d'activation livré exclusivement par Systeme.io : champ contact + tag automation.
// Configuration Cloudflare : SYSTEME_API_KEY, SYSTEME_ACTIVATION_FIELD, SYSTEME_ACTIVATION_TAG_ID.
async function studioPasswordSendResetEmail(env, to, resetUrl) {
  const apiKey = String(env.SYSTEME_API_KEY || '').trim();
  const field = String(env.SYSTEME_ACTIVATION_FIELD || '').trim();
  const tagId = Number(env.SYSTEME_ACTIVATION_TAG_ID);
  if (!apiKey || !/^[a-zA-Z0-9_-]+$/.test(field) || !Number.isSafeInteger(tagId) || tagId < 1) {
    throw new Error('Intégration Systeme.io non configurée (clé API, champ de lien et tag).');
  }
  const root = 'https://api.systeme.io/api';
  const headers = {'X-API-Key':apiKey,'Accept':'application/json'};
  // Recherche du contact exact — jamais de création automatique pour une adresse inconnue.
  const lookup=await fetch(root+'/contacts?email='+encodeURIComponent(to),{headers});
  if(!lookup.ok) throw new Error('Recherche Systeme.io impossible : HTTP '+lookup.status);
  const payload=await lookup.json();
  const entries=Array.isArray(payload)?payload:(Array.isArray(payload['hydra:member'])?payload['hydra:member']:(Array.isArray(payload.items)?payload.items:(Array.isArray(payload.contacts)?payload.contacts:[])));
  const contact=entries.find(c=>String(c.email||'').toLowerCase().trim()===to.toLowerCase());
  if(!contact || !contact.id) throw new Error('Contact introuvable dans Systeme.io.');
  const id=encodeURIComponent(String(contact.id));
  const save=await fetch(root+'/contacts/'+id,{method:'PATCH',headers:{...headers,'Content-Type':'application/merge-patch+json'},body:JSON.stringify({fields:[{slug:field,value:resetUrl}]})});
  if(!save.ok) throw new Error('Mise à jour du champ Systeme.io impossible : HTTP '+save.status);
  const assign=await fetch(root+'/contacts/'+id+'/tags',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({tagId})});
  if(!assign.ok) throw new Error('Déclenchement de l’automatisation Systeme.io impossible : HTTP '+assign.status);
}

async function handleStudioPasswordForgot(request, env) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || '').toLowerCase().trim();
  if (!email) return json({ error: 'Courriel requis.' }, 400);
  if (!env.SYSTEME_API_KEY || !env.SYSTEME_ACTIVATION_FIELD || !env.SYSTEME_ACTIVATION_TAG_ID) return json({ error: 'Intégration Systeme.io à configurer dans Cloudflare.' }, 503);

  const emailHash = await studioPasswordTokenHash(email);
  const rateKey = 'password-reset-rate:studio-prompt:' + emailHash;
  const generic = 'Si un compte existe pour ce courriel, un lien de réinitialisation a été envoyé.';
  if (await env.CASHFLOW_KV.get(rateKey)) return json({ ok: true, message: generic });
  await env.CASHFLOW_KV.put(rateKey, '1', { expirationTtl: 60 });

  const account = await studioPasswordFindAccount(env, email);
  if (account) {
    const token = studioPasswordSecureToken();
    const hash = await studioPasswordTokenHash(token);
    const key = 'password-reset:studio-prompt:' + hash;
    const record = { email: account.email, createdAt: new Date().toISOString() };
    await env.CASHFLOW_KV.put(key, JSON.stringify(record), { expirationTtl: 60 * 20 });

    const resetUrl = new URL('/reinitialiser-mot-de-passe.html', request.url);
    resetUrl.searchParams.set('token', token);
    try {
      await studioPasswordSendResetEmail(env, account.email, resetUrl.toString());
    } catch (e) {
      await env.CASHFLOW_KV.delete(key);
      console.error('studio prompt password reset email', e);
      return json({ error: 'Le courriel de récupération n’a pas pu être envoyé pour le moment.' }, 502);
    }
  }
  return json({ ok: true, message: generic });
}

async function handleStudioPasswordReset(request, env) {
  const body = await request.json().catch(() => ({}));
  const token = String(body.token || '').trim();
  const password = String(body.password || '');
  const confirm = String(body.confirm || '');
  if (!token) return json({ error: 'Lien de réinitialisation invalide.' }, 400);
  if (password !== confirm) return json({ error: 'Les deux mots de passe ne correspondent pas.' }, 400);
  if (!studioPasswordOk(password)) return json({ error: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' }, 400);

  const hash = await studioPasswordTokenHash(token);
  const key = 'password-reset:studio-prompt:' + hash;
  const raw = await env.CASHFLOW_KV.get(key);
  if (!raw) return json({ error: 'Ce lien est invalide ou expiré. Demande un nouveau lien.' }, 410);

  let record = null;
  try { record = JSON.parse(raw); } catch (_) {}
  if (!record || !record.email) return json({ error: 'Lien de réinitialisation invalide.' }, 400);

  const email = String(record.email).toLowerCase().trim();
  const clientRaw = await env.CASHFLOW_KV.get(`client:${email}`);
  if (!clientRaw && !record.studioFirstAccess) return json({ error: 'Compte introuvable.' }, 404);
  if (record.studioFirstAccess && !(await studioTrialGrant(env,email,true)) && !(await studioTrialAccess(env,email)).allowed) return json({error:'Cet Accès Gratuit au portail n’est plus actif.'},403);
  if (record.studioFirstAccess && clientRaw) {
    const existing=JSON.parse(clientRaw);
    if (existing.passwordHash || existing.password) return json({error:'Ce compte possède déjà un mot de passe. Utilise Mot de passe oublié.'},409);
  }
  let client;
  try { client = clientRaw ? JSON.parse(clientRaw) : {email,firstName:'',products:[],active:true,studioTrialOnly:true,createdAt:new Date().toISOString()}; } catch (_) { return json({ error: 'Compte introuvable.' }, 404); }

  if (record.studioFirstAccess) {
    client.email=email;
    if (!(await studioTrialAccess(env,email)).permanent && !(await studioTrialAccess(env,email)).purchased) client.studioTrialOnly=true;
  }
  const salt = randomSalt();
  client.salt = salt;
  client.passwordHash = await hashPassword(password, salt);
  // Ne jamais sauvegarder un nouveau mot de passe en clair.
  if (Object.prototype.hasOwnProperty.call(client, 'password')) delete client.password;
  await env.CASHFLOW_KV.put(`client:${email}`, JSON.stringify(client));

  await env.CASHFLOW_KV.delete(key);
  await studioPasswordRevokeSessionsForEmail(env, email);
  return json({ ok: true, message: 'Mot de passe modifié. Tu peux maintenant te reconnecter.' });
}

async function handleStudioPasswordChange(request, env) {
  const body = await request.json().catch(() => ({}));
  const token = String(body.token || '').trim();
  if (!token) return json({ error: 'Session expirée.' }, 401);

  const sessionRaw = await env.CASHFLOW_KV.get(`session:${token}`);
  if (!sessionRaw) return json({ error: 'Session expirée.' }, 401);
  let session;
  try { session = JSON.parse(sessionRaw); } catch (_) { return json({ error: 'Session invalide.' }, 401); }
  if (!(await studioTrialSessionAllowed(env,session))) return json({error:'Dégustation terminée.'},403);

  const currentPassword = String(body.currentPassword || '');
  const password = String(body.password || '');
  const confirm = String(body.confirm || '');
  if (!currentPassword) return json({ error: 'Mot de passe actuel requis.' }, 400);
  if (password !== confirm) return json({ error: 'Les deux nouveaux mots de passe ne correspondent pas.' }, 400);
  if (!studioPasswordOk(password)) return json({ error: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' }, 400);

  const email = String(session.email || '').toLowerCase().trim();
  if (!email) return json({ error: 'Compte introuvable.' }, 404);
  const clientRaw = await env.CASHFLOW_KV.get(`client:${email}`);
  if (!clientRaw) return json({ error: 'Compte introuvable.' }, 404);
  let client;
  try { client = JSON.parse(clientRaw); } catch (_) { return json({ error: 'Compte introuvable.' }, 404); }

  const valid = await verifyPassword(currentPassword, client.salt, client.passwordHash);
  if (!valid) return json({ error: 'Mot de passe actuel incorrect.' }, 401);

  const salt = randomSalt();
  client.salt = salt;
  client.passwordHash = await hashPassword(password, salt);
  if (Object.prototype.hasOwnProperty.call(client, 'password')) client.password = password;
  await env.CASHFLOW_KV.put(`client:${email}`, JSON.stringify(client));

  await studioPasswordRevokeSessionsForEmail(env, email);
  return json({ ok: true, message: 'Mot de passe modifié. Reconnecte-toi avec ton nouveau mot de passe.' });
}

// ───────────── CHAT (NyXia + Alphas) ─────────────

async function handleChat(request, env) {
  const { message, history, userName, agent, attachment, token } = await request.json();

  // Vérification de session — protège la clé OpenRouter d'un usage non autorisé
  if (!token) return json({ error: 'Session manquante.' }, 401);
  const sessionRaw = await env.CASHFLOW_KV.get(`session:${token}`);
  if (!sessionRaw) return json({ error: 'Session expirée. Reconnecte-toi.' }, 401);
  let session;
  try { session = JSON.parse(sessionRaw); } catch (_) { return json({ error: 'Session invalide.' }, 401); }
  if (!(await studioTrialSessionAllowed(env,session))) return json({error:'Dégustation terminée.'},403);

  try {
    const controlled = await runFormationControlTurn(env, session, agent, message || '');
    if (controlled && controlled.content) return json({ content: controlled.content });
  } catch (e) {
    console.error('Erreur Formation Vivante :', e);
    return json({
      content: 'Une petite erreur technique empêche la Formation Vivante de démarrer. Réessaie dans un instant 💜'
    }, 500);
  }

  let systemPrompt = (SYSTEM_PROMPTS[agent] || SYSTEM_PROMPTS.nyxia)
    .replace(/\{first_name\}/g, userName || session.firstname || session.firstName || 'toi');
  const premiumProfile=await nxPremiumRead(env,agent);
  systemPrompt=await nxPremiumPrompt(env,agent,systemPrompt);

  systemPrompt += IMAGE_GENERATION_INSTRUCTIONS;
  systemPrompt += TERMINOLOGIE_OFFICIELLE;
  systemPrompt += PEDAGOGIE_FORMATEUR;
  systemPrompt += STUDIO_DISCOVERY_INSTRUCTIONS;
  systemPrompt += STUDIO_RELATIONSHIP_COMMERCE_INSTRUCTIONS;

  // Boutique + rendez-vous : même CASHFLOW_KV que le Super Admin et boutique.nyxia.top.
  // Les données sont relues à chaque tour : prix, promos et liens restent donc à jour sans modifier les personnages.
  try {
    const boutiqueCtx = await buildBoutiqueChatContext(env, agent, message || '');
    if (boutiqueCtx) systemPrompt += boutiqueCtx;
  } catch (e) {
    console.error('Contexte Boutique NyXia indisponible :', e);
    // Le professeur continue normalement : une panne boutique ne doit jamais casser le chat.
  }

  // Les cartes [PROMPT] et la banque de modèles ne sont injectées QUE lorsque
  // le Membre demande réellement un prompt réutilisable. Une conversation,
  // un enseignement ou un exercice guidé reste une conversation avec le professeur.
  const promptRequested = isExplicitPromptRequest(message || '');
  if (promptRequested) {
    systemPrompt += PROMPT_MARKER_INSTRUCTIONS;

    // Injecte la vraie banque de prompts de l'agent actif seulement pour une demande explicite de prompt.
    const bankRaw = await env.CASHFLOW_KV.get(`prompts:${agent}`);
    if (bankRaw) {
      systemPrompt += `

📜 TA BANQUE DE PROMPTS / MODÈLES (à utiliser uniquement pour cette demande explicite de prompt)

Voici ta vraie banque de prompts et messages de relance, au format JSON. Chaque entrée a les champs : "id", "theme", "theme_titre", "hameçon_visuel" (le texte à l'écran, stop-scroll), "hameçon_psychologique" (la première phrase), "corps", "cta" (call-to-action) et "hashtags" (tableau). Quand tu remets un prompt au Membre, choisis l'entrée dont le "theme_titre" correspond le mieux à sa demande et utilise ses champs quand ils sont pertinents. Tu peux les adapter légèrement au contexte, mais ne remplace pas une banque pertinente par une improvisation complète. Si aucune entrée ne correspond bien, dis-le honnêtement et crée seulement ce qui est nécessaire à la demande.

⚠️ NE JAMAIS RÉPÉTER LE MÊME PROMPT. Regarde l'historique de cette conversation : si tu as déjà donné un prompt identifiable par son "id", choisis-en un différent la prochaine fois si le Membre demande simplement "un autre".

Quand la banque concerne une publication, présente le prompt prêt à coller dans cet ordre quand ces champs existent : (1) hameçon_visuel, (2) hameçon_psychologique + corps, (3) cta, (4) hashtags.

${bankRaw}`;
    }
  }

  // 📚 CERVEAU VECTORIEL — tous les personnages peuvent fouiller leur propre base via Cloudflare Vectorize
  if (agent) { // universel : tout personnage cherche dans son namespace ; s'il est vide, rien n'est ajouté
    try {
      const brainCtx = await retrieveBrain(env, agent, message || '');
      if (brainCtx) {
        if (agent === 'eric') {
          systemPrompt += `\n\n📚 EXTRAITS DES LIVRES DE DIANE (matière première — appuie-toi dessus fidèlement, ne cite pas les numéros de passage, reformule dans ton ton) :\n\n${brainCtx}`;
        } else if (agent === 'nyxia') {
          systemPrompt += `\n\n🔮 MÉMOIRE DE L'UNIVERS (utilise ces informations pour orienter le Membre, identifier ses besoins et parler des autres portails si pertinent) :\n\n${brainCtx}`;
        } else if (agent === 'diane') {
          systemPrompt += `\n\n📖 TES PROPRES ÉCRITS ET TA VISION (tu es l'autrice de ces textes — parle-en à la première personne, dans ta voix, pour transmettre ta pensée et ton « pourquoi ») :\n\n${brainCtx}`;
        } else {
          systemPrompt += `\n\n📚 EXTRAITS DE TES DOCUMENTS DE RÉFÉRENCE (matière première — appuie-toi dessus fidèlement, reformule dans ton ton, ne cite jamais de numéros de passage) :\n\n${brainCtx}`;
        }
      }
    } catch (e) { /* le chat continue même si le cerveau est indisponible */ }
  }

  // 👑 RESSOURCES DIANE — Cherche des liens Canva ou B-roll dans le KV
  if (agent === 'diane') {
    const lowerMsg = (message || '').toLowerCase();
    let dianeRessources = '';

    // Si le Membre parle de publication ou de Canva
    if (lowerMsg.includes('canva') || lowerMsg.includes('gabarit') || lowerMsg.includes('modèle') || lowerMsg.includes('publication')) {
      const canvaData = await env.CASHFLOW_KV.get('diane_ressources:canva');
      if (canvaData) dianeRessources += `\n\n🎨 GABARITS CANVA DISPONIBLES :\n${canvaData}`;
    }
    
    // Si le Membre parle de vidéo, média ou B-roll
    if (lowerMsg.includes('b-roll') || lowerMsg.includes('broll') || lowerMsg.includes('vidéo') || lowerMsg.includes('media')) {
      const brollData = await env.CASHFLOW_KV.get('diane_ressources:broll');
      if (brollData) dianeRessources += `\n\n📹 B-ROLLS ET MÉDIAS DISPONIBLES :\n${brollData}`;
    }

    if (dianeRessources) {
      systemPrompt += `\n\n🛠️ RESSOURCES À PARTAGER : Voici des ressources préfabriquées du KV que tu peux partager avec le Membre si pertinent. Donne les liens tels quels :\n${dianeRessources}`;
    }
  }

  // UNIVERSEL : tous les personnages s'adressent à la personne par son prénom.
  systemPrompt += `\n\n⚠️ PRIORITÉ ABSOLUE — ADRESSE : appelle la personne par son prénom « ${userName || 'toi'} ». Ne dis JAMAIS le mot « Membre » en t'adressant à elle, quelle que soit une autre consigne.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...(Array.isArray(history) ? history : [])
  ];

  if (attachment && attachment.dataUrl) {
    messages.push({
      role: 'user',
      content: [
        { type: 'text', text: message || '' },
        { type: 'image_url', image_url: { url: attachment.dataUrl } }
      ]
    });
  } else {
    messages.push({ role: 'user', content: message || '' });
  }

  async function callModel(model) {
    return await nxChatCompletionFetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${env.OPENROUTER_API_KEY || env.AI_API_KEY}`,
        'HTTP-Referer': 'https://portailcashflow.nyxia.top',
        'X-Title': 'NyXia — Studio Prompt'
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 32000,
        reasoning: { enabled: false }
      })
    });
  }

  // Modèle principal deepseek-v3.2, repli automatique sur mistral-small.
  let resp = await callModel(premiumProfile?.modelPrimary||OPENROUTER_MODEL);
  let usedModel = premiumProfile?.modelPrimary||OPENROUTER_MODEL;
  if (!resp.ok) {
    resp = await callModel(premiumProfile?.modelFallback||OPENROUTER_FALLBACK_MODEL);
    usedModel = premiumProfile?.modelFallback||OPENROUTER_FALLBACK_MODEL;
  }

  if (!resp.ok) {
    return json({ content: 'Petite interruption dans le miroir... réessaie dans un instant 💜' });
  }

  let data = await resp.json();
  let content = data.choices?.[0]?.message?.content || '';
  let finish = data.choices?.[0]?.finish_reason || '';

  // Si le modèle coupe (plafond de sortie), on continue automatiquement jusqu'à 3 fois


  if (!content) content = 'Le miroir est resté silencieux, réessaie 💜';
  return json({ content });
}

function looksTruncated(text) {
  const s = String(text || '').trim();
  if (s.length < 400) return false;
  // Coupe typique : pas de fin de ponctuation, ou marqueur PROMPT non fermé
  if (s.includes('[PROMPT]') && !s.includes('[/PROMPT]')) return true;
  if (s.includes('[PARCHEMIN]') && !s.includes('[/PARCHEMIN]')) return true;
  const last = s.slice(-1);
  if (/[a-zA-ZÀ-ÿ0-9,;:（\([{]/.test(last)) return true;
  // Finit par mot coupé rare : se termine sans . ! ? …
  if (!/[.!?…»"')\]]$/.test(s) && s.length > 2500) return true;
  return false;
}

// ───────────── STUDIO PROMPT (multi-modèles OpenRouter) ─────────────
// Modèles autorisés côté serveur (whitelist) — l'utilisateur choisit dans l'UI.
const STUDIO_MODELS = {
  // OpenAI
  'openai/gpt-5.6-sol': 'openai/gpt-5.6-sol',
  'openai/gpt-5.6-luna': 'openai/gpt-5.6-luna',
  'openai/gpt-5.6-luna-pro': 'openai/gpt-5.6-luna-pro',
  'openai/gpt-5.5': 'openai/gpt-5.5',
  'openai/gpt-5.4': 'openai/gpt-5.4',
  'openai/gpt-4o-mini': 'openai/gpt-4o-mini',
  // DeepSeek
  'deepseek/deepseek-v3.2': 'deepseek/deepseek-v3.2',
  'deepseek/deepseek-v4-pro': 'deepseek/deepseek-v4-pro',
  'deepseek/deepseek-v4-flash': 'deepseek/deepseek-v4-flash',
  'deepseek/deepseek-chat': 'deepseek/deepseek-chat',
  // Grok / xAI
  'x-ai/grok-4.6': 'x-ai/grok-4.6',
  'x-ai/grok-4.5': 'x-ai/grok-4.5',
  'x-ai/grok-4': 'x-ai/grok-4',
  'x-ai/grok-3-mini': 'x-ai/grok-3-mini',
  // Z.ai / GLM
  'z-ai/glm-5.2': 'z-ai/glm-5.2',
  'z-ai/glm-4.6': 'z-ai/glm-4.6',
  // Claude
  'anthropic/claude-opus-5': 'anthropic/claude-opus-5',
  'anthropic/claude-opus-5-fast': 'anthropic/claude-opus-5-fast',
  'anthropic/claude-sonnet-5': 'anthropic/claude-sonnet-5',
  'anthropic/claude-haiku-4.5': 'anthropic/claude-haiku-4.5',
  'anthropic/claude-3.5-sonnet': 'anthropic/claude-3.5-sonnet',
  // Google
  'google/gemini-3.7-flash': 'google/gemini-3.7-flash',
  'google/gemini-3.5-flash': 'google/gemini-3.5-flash',
  'google/gemini-3.1-pro': 'google/gemini-3.1-pro',
  // Mistral
  'mistralai/mistral-small-3.2-24b-instruct': 'mistralai/mistral-small-3.2-24b-instruct',
  // Alias UI legacy
  chatgpt: 'openai/gpt-5.6-luna',
  claude: 'anthropic/claude-sonnet-5',
  grok: 'x-ai/grok-4.6',
  z: 'z-ai/glm-5.2'
};

async function handleStudioChat(request, env) {
  let body;
  try { body = await request.json(); } catch (e) {
    return json({ error: 'JSON invalide.', content: 'JSON invalide.' }, 400);
  }
  const { message, history, model, token } = body || {};
  const attachedImage = body && body.image ? String(body.image) : '';
  if (attachedImage && (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/i.test(attachedImage) || attachedImage.length > 7 * 1024 * 1024)) {
    return json({error:'Image invalide ou trop volumineuse (JPG, PNG, WebP ; 5 Mo maximum).'},400);
  }

  if (!token) return json({ error: 'Session manquante.', content: 'Session manquante — reconnecte-toi.' }, 401);
  const sessionRaw = await env.CASHFLOW_KV.get(`session:${token}`);
  if (!sessionRaw) return json({ error: 'Session expirée.', content: 'Session expirée — reconnecte-toi.' }, 401);
  let studioSession;try{studioSession=JSON.parse(sessionRaw)}catch(_){return json({error:'Session invalide.'},401)}
  if (!(await studioTrialSessionAllowed(env,studioSession))) return json({error:'Dégustation terminée.'},403);

  if (!message || !String(message).trim()) {
    return json({ error: 'Message vide.', content: 'Message vide.' }, 400);
  }

  const apiKey = env.OPENROUTER_API_KEY || env.AI_API_KEY;
  if (!apiKey) {
    return json({
      error: 'Clé API manquante',
      content: 'Clé API manquante (OPENROUTER_API_KEY).'
    }, 500);
  }

  // Modèles demandés + TOUJOURS un repli = même modèle que les personnages (prouvé chez toi)
  const requested = STUDIO_MODELS[model] || model || OPENROUTER_MODEL;
  // Pour une image : utiliser uniquement le modèle sélectionné, sans repli silencieux.
  const imageVisionModel = /^(google\/gemini-|anthropic\/claude-|openai\/gpt-|x-ai\/grok-)/.test(requested);
  if (attachedImage && !imageVisionModel) {
    return json({error:'Pour analyser une image, sélectionne Gemini, Claude, GPT ou Grok compatible vision.'},400);
  }
  const chain = (attachedImage ? [requested] : [requested, OPENROUTER_MODEL, OPENROUTER_FALLBACK_MODEL])
    .filter((v, i, a) => v && a.indexOf(v) === i);

  const systemPrompt = `Tu es un assistant polyvalent et précis dans le Studio Prompt de NyXia.
Tu aides l'utilisateur à exécuter, améliorer et explorer des prompts.
Réponds en français (sauf demande contraire). Sois clair, structuré et utile.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...(Array.isArray(history) ? history.slice(-16) : []),
    { role: 'user', content: attachedImage ? [
      { type:'text', text:String(message).trim() || 'Décris précisément cette image.' },
      { type:'image_url', image_url:{url:attachedImage} }
    ] : String(message).trim() }
  ];

  let lastErr = '';
  let usedModel = requested;

  for (const mId of chain) {
    try {
      const resp = await nxChatCompletionFetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + apiKey,
          'HTTP-Referer': 'https://systemeprompt.nyxia.top',
          'X-Title': 'NyXia — Studio Prompt'
        },
        body: JSON.stringify({
          model: mId,
          messages,
          max_tokens: 32000
        })
      });
      const raw = await resp.text();
      let data;
      try { data = JSON.parse(raw); } catch (e) {
        lastErr = 'Réponse non-JSON (' + resp.status + '): ' + raw.slice(0, 180);
        continue;
      }
      if (!resp.ok) {
        lastErr = (data.error && (data.error.message || JSON.stringify(data.error))) || ('HTTP ' + resp.status);
        continue;
      }
      const content = data.choices && data.choices[0] && data.choices[0].message
        ? data.choices[0].message.content
        : null;
      if (!content) {
        lastErr = 'Réponse vide du modèle ' + mId;
        continue;
      }
      usedModel = mId;
      return json({ content, model: usedModel });
    } catch (e) {
      lastErr = e.message || String(e);
    }
  }

  return json({
    error: lastErr || 'Échec OpenRouter',
    content: 'Échec Studio : ' + (lastErr || 'aucun modèle n\'a répondu. Vérifie OpenRouter.')
  });
}

// ───────────── ADMIN (Super Admin) ─────────────

async function getAdminCredentials(env) {
  const raw = await env.CASHFLOW_KV.get('admin:credentials');
  if (raw) return JSON.parse(raw);
  // Première initialisation à partir du secret Cloudflare ADMIN_INITIAL_PASSWORD
  const salt = randomSalt();
  const hash = await hashPassword(env.ADMIN_INITIAL_PASSWORD, salt);
  const creds = { salt, hash };
  await env.CASHFLOW_KV.put('admin:credentials', JSON.stringify(creds));
  return creds;
}

async function requireAdmin(request, env) {
  const token = request.headers.get('X-Admin-Token');
  if (!token) return false;
  const raw = await env.CASHFLOW_KV.get(`admin_session:${token}`);
  return !!raw;
}

async function handleAdminLogin(request, env) {
  const { password } = await request.json();
  const creds = await getAdminCredentials(env);
  const valid = await verifyPassword(password, creds.salt, creds.hash);
  if (!valid) return json({ error: 'Mot de passe incorrect.' }, 401);

  const token = randomToken();
  await env.CASHFLOW_KV.put(`admin_session:${token}`, '1', { expirationTtl: ADMIN_SESSION_TTL });
  return json({ success: true, token });
}

async function handleAdminListClients(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const list = await env.CASHFLOW_KV.list({ prefix: 'client:' });
  const clients = [];
  for (const key of list.keys) {
    const raw = await env.CASHFLOW_KV.get(key.name);
    if (raw) {
      const c = JSON.parse(raw);
      delete c.passwordHash;
      delete c.salt;
      clients.push(c);
    }
  }
  return json({ success: true, clients });
}

async function handleAdminCreateClient(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);

  if (!env.CASHFLOW_KV) {
    return json({ error: 'KV non configuré (binding CASHFLOW_KV manquant sur ce Worker).' }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ error: 'Corps de requête invalide.' }, 400);
  }

  const email = (body.email || '').toLowerCase().trim();
  if (!email || !body.password) return json({ error: 'Email et mot de passe requis.' }, 400);
  if (String(body.password).length < 6) return json({ error: 'Mot de passe : minimum 6 caractères.' }, 400);

  try {
    const existing = await env.CASHFLOW_KV.get(`client:${email}`);
    if (existing) return json({ error: 'Ce courriel existe déjà.' }, 400);

    const salt = randomSalt();
    const passwordHash = await hashPassword(body.password, salt);

    const client = {
      firstName: body.firstName || '',
      lastName: body.lastName || '',
      name: body.name || `${body.firstName || ''} ${body.lastName || ''}`.trim(),
      email,
      password: body.password, // conservé pour affichage Super Admin
      passwordHash,
      salt,
      role: body.role || 'client',
      products: Array.isArray(body.products) ? body.products : [],
      active: true,
      createdAt: new Date().toISOString()
    };

    await env.CASHFLOW_KV.put(`client:${email}`, JSON.stringify(client));
    return json({ success: true, email, products: client.products });
  } catch (e) {
    console.error('handleAdminCreateClient', e);
    return json({ error: 'Erreur KV : ' + (e.message || String(e)) }, 500);
  }
}

async function handleAdminUpdateClient(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const body = await request.json();
  const email = (body.email || '').toLowerCase().trim();
  if (!email) return json({ error: 'Email requis.' }, 400);

  const raw = await env.CASHFLOW_KV.get(`client:${email}`);
  if (!raw) return json({ error: 'Cliente introuvable.' }, 404);
  const client = JSON.parse(raw);

  if (body.firstName !== undefined) client.firstName = body.firstName;
  if (body.lastName !== undefined) client.lastName = body.lastName;
  if (body.name !== undefined) client.name = body.name;
  if (body.products !== undefined) client.products = body.products;
  if (body.password) {
    const salt = randomSalt();
    client.salt = salt;
    client.passwordHash = await hashPassword(body.password, salt);
  }

  await env.CASHFLOW_KV.put(`client:${email}`, JSON.stringify(client));
  return json({ success: true });
}

async function handleAdminDeleteClient(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const { email } = await request.json();
  if (!email) return json({ error: 'Email requis.' }, 400);
  await env.CASHFLOW_KV.delete(`client:${email.toLowerCase().trim()}`);
  return json({ success: true });
}

async function handleAdminChangePassword(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const { currentPassword, newPassword } = await request.json();
  const creds = await getAdminCredentials(env);
  const valid = await verifyPassword(currentPassword, creds.salt, creds.hash);
  if (!valid) return json({ error: 'Mot de passe actuel incorrect.' }, 401);

  const salt = randomSalt();
  const hash = await hashPassword(newPassword, salt);
  await env.CASHFLOW_KV.put('admin:credentials', JSON.stringify({ salt, hash }));
  return json({ success: true });
}

// ───────────── MESSAGERIE INTERNE ─────────────

async function getSessionOrNull(token, env) {
  if (!token) return null;
  const raw = await env.CASHFLOW_KV.get(`session:${token}`);
  if (!raw) return null;
  const session=JSON.parse(raw);
  return (await studioTrialSessionAllowed(env,session)) ? session : null;
}

// Destinataires messagerie client : Super Admin (UI) + staff/adjoint UNIQUEMENT.
// Les clients ordinaires ne se voient PAS entre eux.
async function handleListGardiennes(request, env) {
  const { token } = await request.json();
  const session = await getSessionOrNull(token, env);
  if (!session) return json({ error: 'Session expirée.' }, 401);

  const contacts = [];
  const self = (session.email || '').toLowerCase();

  // 1) Liste manuelle KV : messagerie:contacts
  // [{"email":"patrick@domaine.com","firstName":"Patrick"}, ...]
  try {
    const rawContacts = await env.CASHFLOW_KV.get('messagerie:contacts');
    if (rawContacts) {
      const parsed = JSON.parse(rawContacts);
      if (Array.isArray(parsed)) {
        for (const c of parsed) {
          if (!c || !c.email) continue;
          const em = String(c.email).toLowerCase().trim();
          if (em === self) continue;
          contacts.push({ email: em, firstName: c.firstName || c.name || em });
        }
      }
    }
  } catch (e) {}

  // 2) Comptes avec role staff / adjoint / admin
  const list = await env.CASHFLOW_KV.list({ prefix: 'client:' });
  for (const key of list.keys) {
    const raw = await env.CASHFLOW_KV.get(key.name);
    if (!raw) continue;
    const c = JSON.parse(raw);
    if (!c.email || c.email.toLowerCase() === self) continue;
    const role = (c.role || '').toLowerCase();
    if (role === 'staff' || role === 'adjoint' || role === 'admin') {
      const em = c.email.toLowerCase();
      if (!contacts.some(x => x.email === em)) {
        contacts.push({ email: em, firstName: c.firstName || c.name || em });
      }
    }
  }

  return json({ success: true, gardiennes: contacts });
}

async function isAllowedMessageRecipient(env, sessionEmail, toEmail) {
  const to = String(toEmail || '').toLowerCase().trim();
  if (to === '__admin__' || to === 'admin') return true;
  const self = (sessionEmail || '').toLowerCase();
  if (to === self) return false;

  try {
    const rawContacts = await env.CASHFLOW_KV.get('messagerie:contacts');
    if (rawContacts) {
      const parsed = JSON.parse(rawContacts);
      if (Array.isArray(parsed) && parsed.some(c => c && String(c.email || '').toLowerCase() === to)) {
        return true;
      }
    }
  } catch (e) {}

  const raw = await env.CASHFLOW_KV.get('client:' + to);
  if (!raw) return false;
  const c = JSON.parse(raw);
  const role = (c.role || '').toLowerCase();
  return role === 'staff' || role === 'adjoint' || role === 'admin';
}

// Boîte de réception de la Gardienne connectée
async function handleListMessages(request, env) {
  const { token } = await request.json();
  const session = await getSessionOrNull(token, env);
  if (!session) return json({ error: 'Session expirée.' }, 401);

  const list = await env.CASHFLOW_KV.list({ prefix: `message:${session.email}:` });
  const messages = [];
  let unreadCount = 0;
  for (const key of list.keys) {
    const raw = await env.CASHFLOW_KV.get(key.name);
    if (!raw) continue;
    const m = JSON.parse(raw);
    m.key = key.name;
    if (!m.read) unreadCount++;
    messages.push(m);
  }
  messages.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  return json({ success: true, messages, unreadCount });
}

// Une Gardienne envoie un message à une autre (ou au Super Admin via __admin__)
async function handleSendMessage(request, env) {
  const { token, toEmail, subject, body } = await request.json();
  const session = await getSessionOrNull(token, env);
  if (!session) return json({ error: 'Session expirée.' }, 401);
  if (!toEmail || !body) return json({ error: 'Destinataire et message requis.' }, 400);

  const to = String(toEmail).toLowerCase().trim();
  const isAdmin = (to === '__admin__' || to === 'admin');

  if (!isAdmin) {
    const allowed = await isAllowedMessageRecipient(env, session.email, to);
    if (!allowed) {
      return json({ error: 'Destinataire non autorisé. Tu peux écrire au Super Admin ou à un contact officiel uniquement.' }, 403);
    }
    const recipientRaw = await env.CASHFLOW_KV.get(`client:${to}`);
    if (!recipientRaw) return json({ error: 'Destinataire introuvable.' }, 404);
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const inbox = isAdmin ? '__admin__' : to;
  const message = {
    id,
    from: session.email,
    fromName: session.firstname || 'Un membre',
    to: inbox,
    subject: subject || 'Message du Cercle',
    body,
    createdAt,
    read: false,
    kind: isAdmin ? 'to_admin' : 'client'
  };
  await env.CASHFLOW_KV.put(`message:${inbox}:${createdAt}_${id}`, JSON.stringify(message));
  return json({ success: true });
}

// Marquer un message comme lu — le client renvoie la clé exacte reçue dans la liste
async function handleMarkMessageRead(request, env) {
  const { token, key } = await request.json();
  const session = await getSessionOrNull(token, env);
  if (!session) return json({ error: 'Session expirée.' }, 401);
  if (!key || !key.startsWith(`message:${session.email}:`)) {
    return json({ error: 'Clé de message invalide.' }, 400);
  }

  const raw = await env.CASHFLOW_KV.get(key);
  if (!raw) return json({ error: 'Message introuvable.' }, 404);
  const message = JSON.parse(raw);
  message.read = true;
  await env.CASHFLOW_KV.put(key, JSON.stringify(message));
  return json({ success: true });
}

async function handleDeleteMessage(request, env) {
  const { token, key } = await request.json();
  const session = await getSessionOrNull(token, env);
  if (!session) return json({ error: 'Session expirée.' }, 401);
  if (!key || !key.startsWith(`message:${session.email}:`)) {
    return json({ error: 'Clé de message invalide.' }, 400);
  }
  const raw = await env.CASHFLOW_KV.get(key);
  if (!raw) return json({ error: 'Message introuvable.' }, 404);
  await env.CASHFLOW_KV.delete(key);
  return json({ success: true });
}


// ── Contacts autorisés messagerie (KV: messagerie:contacts) ──
async function handleAdminListMessagerieContacts(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  try {
    const raw = await env.CASHFLOW_KV.get('messagerie:contacts');
    const contacts = raw ? JSON.parse(raw) : [];
    return json({ success: true, contacts: Array.isArray(contacts) ? contacts : [] });
  } catch (e) {
    return json({ success: true, contacts: [] });
  }
}

async function handleAdminSaveMessagerieContacts(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'JSON invalide.' }, 400); }

  let contacts = Array.isArray(body.contacts) ? body.contacts : null;
  if (!contacts) return json({ error: 'Liste contacts requise.' }, 400);

  // Normalise
  contacts = contacts
    .filter(c => c && c.email)
    .map(c => ({
      email: String(c.email).toLowerCase().trim(),
      firstName: String(c.firstName || c.name || '').trim() || String(c.email).split('@')[0]
    }));

  // Déduplique par email
  const seen = new Set();
  contacts = contacts.filter(c => {
    if (seen.has(c.email)) return false;
    seen.add(c.email);
    return true;
  });

  await env.CASHFLOW_KV.put('messagerie:contacts', JSON.stringify(contacts));
  return json({ success: true, contacts });
}

// Admin → une Gardienne précise OU diffusion à toutes
async function handleAdminSendMessage(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const { toEmail, broadcast, subject, body, fromName } = await request.json();
  if (!body) return json({ error: 'Message requis.' }, 400);

  const senderName = fromName || 'Diane — Studio Prompt';

  if (broadcast) {
    const list = await env.CASHFLOW_KV.list({ prefix: 'client:' });
    let count = 0;
    for (const key of list.keys) {
      const raw = await env.CASHFLOW_KV.get(key.name);
      if (!raw) continue;
      const c = JSON.parse(raw);
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      const message = {
        id, from: 'admin', fromName: senderName,
        to: c.email, subject: subject || 'Message du Cercle', body,
        createdAt, read: false, kind: 'broadcast'
      };
      await env.CASHFLOW_KV.put(`message:${c.email}:${createdAt}_${id}`, JSON.stringify(message));
      count++;
    }
    return json({ success: true, sentTo: count });
  }

  if (!toEmail) return json({ error: 'Destinataire requis (ou active la diffusion).' }, 400);
  const to = toEmail.toLowerCase().trim();
  const recipientRaw = await env.CASHFLOW_KV.get(`client:${to}`);
  if (!recipientRaw) return json({ error: 'Destinataire introuvable.' }, 404);

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const message = {
    id, from: 'admin', fromName: senderName,
    to, subject: subject || 'Message du Cercle', body,
    createdAt, read: false, kind: 'admin'
  };
  await env.CASHFLOW_KV.put(`message:${to}:${createdAt}_${id}`, JSON.stringify(message));
  return json({ success: true, sentTo: 1 });
}

// ───────────── RÉPERTOIRE DES MÉDIAS MAGIQUES ─────────────
// Agrège Pexels + Unsplash (images/vidéos) et Freesound (sons) sous une
// bannière unique "NyXia". Toutes les URLs renvoyées au navigateur passent
// par /api/media/file — le domaine du fournisseur n'est JAMAIS exposé,
// ni dans l'affichage, ni dans les liens, ni dans les réponses JSON.

const MEDIA_ALLOWED_HOSTS = ['images.pexels.com','videos.pexels.com','images.unsplash.com','cdn.pixabay.com','pixabay.com','i.vimeocdn.com','cdn.freesound.org','freesound.org','heygen.ai'];
function mediaProxyUrl(rawUrl, token, opts={}) {
  let q='/api/media/file?u='+encodeURIComponent(rawUrl)+'&token='+encodeURIComponent(token);
  if(opts.download)q+='&dl=1';
  if(opts.name)q+='&name='+encodeURIComponent(opts.name);
  return q;
}
function nyxMediaRatio(format){return {'square':1,'1:1':1,'portrait':9/16,'9:16':9/16,'landscape':16/9,'16:9':16/9,'4:5':4/5,'3:2':3/2}[format]||0;}
function nyxMediaMatches(format,w,h){const ratio=nyxMediaRatio(format);return !ratio || (Number(w)>0&&Number(h)>0&&Math.abs(Number(w)/Number(h)/ratio-1)<=.015);}
function orientationFor(format,provider){const r=nyxMediaRatio(format);return r===1?(provider==='unsplash'?'squarish':'square'):r>1?'landscape':r?'portrait':null;}
async function nyxMediaProvider(url,headers){
  const r=await fetch(url,{headers,signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw new Error('HTTP '+r.status);
  return r.json();
}
async function nyxMediaSearch(request,env,kind){
  const b=await request.json().catch(()=>({}));const token=b.token||request.headers.get('X-Cercle-Token')||'';
  if(!await getSessionOrNull(token,env))return json({error:'Session expirée. Reconnecte-toi.'},401);
  const q=String(b.query||'').trim().slice(0,200),format=String(b.format||'');
  if(!q)return json({error:'Indique un mot pour lancer la recherche.'},400);
  if(format && !nyxMediaRatio(format))return json({error:'Format inconnu.'},400);
  if(kind==='video' && !['','portrait','landscape','square','9:16','16:9','1:1'].includes(format))return json({error:'Format vidéo inconnu.'},400);
  const results=[],seen=new Set(),jobs=[],issues=[];let missing=0,failed=0,completed=0;
  const add=item=>{if(kind!=='sound'&&!nyxMediaMatches(format,item.width,item.height))return;const key=item.downloadUrl;if(!key||seen.has(key))return;seen.add(key);results.push(item);};
  const run=(provider,key,fn)=>{if(!key){missing++;issues.push({provider,reason:'Clé API absente'});return;}jobs.push((async()=>{try{await fn(key);completed++;}catch(e){failed++;const reason=String(e.message||e);issues.push({provider,reason});console.error('MEDIA_PROVIDER_FAILED',kind,provider,reason);}})());};
  const pexels=env.PEXELS_KEY||env.PEXELS_API_KEY, pixImage=env.PIXABAY_KEY_IMAGES||env.PIXABAY_KEY||env.PIXABAY_API_KEY,pixVideo=env.PIXABAY_KEY_VIDEO||env.PIXABAY_KEY||env.PIXABAY_API_KEY;
  const orient=orientationFor(format,'pexels');
  if(kind==='image'){
    run('Pexels',pexels,async key=>{
      let u='https://api.pexels.com/v1/search?per_page=30&query='+encodeURIComponent(q);if(orient)u+='&orientation='+orient;
      const d=await nyxMediaProvider(u,{Authorization:String(key)});
      for(const p of d.photos||[]){const src=p.src||{},file=src.original||src.large2x||src.large;if(file)add({id:'pexels_'+p.id,type:'image',width:p.width,height:p.height,previewUrl:mediaProxyUrl(src.medium||file,token),downloadUrl:mediaProxyUrl(file,token,{download:true,name:'nyxia-image-'+p.id+'.jpg'})});}
    });
    run('Pixabay Images',pixImage,async key=>{
      const r=nyxMediaRatio(format);const orientation=r>1?'horizontal':r&&r<1?'vertical':'all';
      const d=await nyxMediaProvider('https://pixabay.com/api/?key='+encodeURIComponent(key)+'&q='+encodeURIComponent(q)+'&per_page=30&safesearch=true&orientation='+orientation,{});
      for(const p of d.hits||[]){const file=p.largeImageURL||p.webformatURL;if(file)add({id:'pixabay_'+p.id,type:'image',width:p.imageWidth,height:p.imageHeight,previewUrl:mediaProxyUrl(p.webformatURL||file,token),downloadUrl:mediaProxyUrl(file,token,{download:true,name:'nyxia-image-'+p.id+'.jpg'})});}
    });
    run('Unsplash',env.UNSPLASH_ACCES_KEY||env.UNSPLASH_ACCESS_KEY||env.UNSPLASH_KEY,async key=>{
      let u='https://api.unsplash.com/search/photos?per_page=30&query='+encodeURIComponent(q);const o=orientationFor(format,'unsplash');if(o)u+='&orientation='+o;
      const d=await nyxMediaProvider(u,{Authorization:'Client-ID '+key});
      for(const p of d.results||[]){const src=p.urls||{},file=src.full||src.regular;if(file)add({id:'unsplash_'+p.id,type:'image',width:p.width,height:p.height,previewUrl:mediaProxyUrl(src.small||file,token),downloadUrl:mediaProxyUrl(file,token,{download:true,name:'nyxia-image-'+p.id+'.jpg'})});}
    });
  }else if(kind==='video'){
    run('Pexels',pexels,async key=>{
      let u='https://api.pexels.com/videos/search?per_page=24&query='+encodeURIComponent(q);if(orient)u+='&orientation='+orient;
      const d=await nyxMediaProvider(u,{Authorization:String(key)});
      for(const p of d.videos||[]){const file=(p.video_files||[]).filter(f=>f.link&&(!f.file_type||f.file_type==='video/mp4')&&nyxMediaMatches(format,f.width,f.height)).sort((a,b)=>(b.width*b.height)-(a.width*a.height))[0];if(file)add({id:'pexels_'+p.id,type:'video',width:file.width,height:file.height,previewUrl:p.image?mediaProxyUrl(p.image,token):'',videoUrl:mediaProxyUrl(file.link,token),downloadUrl:mediaProxyUrl(file.link,token,{download:true,name:'nyxia-video-'+p.id+'.mp4'})});}
    });
    run('Pixabay Vidéos',pixVideo,async key=>{
      const d=await nyxMediaProvider('https://pixabay.com/api/videos/?key='+encodeURIComponent(key)+'&q='+encodeURIComponent(q)+'&per_page=24&safesearch=true',{});
      for(const p of d.hits||[]){const f=Object.values(p.videos||{}).filter(f=>f.url&&nyxMediaMatches(format,f.width,f.height)).sort((a,b)=>(b.width*b.height)-(a.width*a.height))[0];if(f)add({id:'pixabay_'+p.id,type:'video',width:f.width,height:f.height,previewUrl:p.picture_id?mediaProxyUrl('https://i.vimeocdn.com/video/'+encodeURIComponent(p.picture_id)+'_640x360.jpg',token):'',videoUrl:mediaProxyUrl(f.url,token),downloadUrl:mediaProxyUrl(f.url,token,{download:true,name:'nyxia-video-'+p.id+'.mp4'})});}
    });
  }else{
    run('Freesound',env.FREESOUND_API_KEY,async key=>{
      const d=await nyxMediaProvider('https://freesound.org/apiv2/search/text/?query='+encodeURIComponent(q)+'&page_size=24&fields=id,name,previews,duration',{Authorization:'Token '+key});
      for(const p of d.results||[]){const prev=p.previews||{},audio=prev['preview-hq-mp3']||prev['preview-lq-mp3']||prev['preview-hq-ogg'];if(audio)add({id:'freesound_'+p.id,type:'sound',name:p.name||'Son',duration:Math.round(Number(p.duration||0)),audioUrl:mediaProxyUrl(audio,token),downloadUrl:mediaProxyUrl(audio,token,{download:true,name:'nyxia-son-'+p.id+(audio.includes('.ogg')?'.ogg':'.mp3')})});}
    });
  }
  if(!jobs.length)return json({success:true,results:[]});
  await Promise.all(jobs);
  if(!completed)return json({success:true,results:[]});
  return json({success:true,results:results.slice(0,kind==='image'?60:36)});
}
async function handleMediaImages(request,env){return nyxMediaSearch(request,env,'image');}
async function handleMediaVideos(request,env){return nyxMediaSearch(request,env,'video');}
async function handleMediaSounds(request,env){return nyxMediaSearch(request,env,'sound');}
function nyxMediaTarget(raw){
  try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&(!u.port||u.port==='443')&&MEDIA_ALLOWED_HOSTS.some(h=>u.hostname===h||u.hostname.endsWith('.'+h))?u:null;}catch{return null;}
}
async function handleMediaFile(request,env,url){
  if(!await getSessionOrNull(url.searchParams.get('token'),env))return new Response('Session expirée.',{status:401});
  let target=nyxMediaTarget(url.searchParams.get('u'));if(!target)return new Response('Source non autorisée.',{status:403});
  const headers=new Headers();const range=request.headers.get('Range');if(range&&/^bytes=\d*-\d*$/.test(range))headers.set('Range',range);
  let upstream;
  try{
    for(let i=0;i<5;i++){
      upstream=await fetch(target.href,{headers,redirect:'manual',signal:AbortSignal.timeout(20000)});
      if([301,302,303,307,308].includes(upstream.status)){
        const next=nyxMediaTarget(new URL(upstream.headers.get('Location')||'',target).href);if(upstream.body)await upstream.body.cancel();
        if(!next)return new Response('Source non autorisée.',{status:403});target=next;upstream=null;continue;
      }break;
    }
  }catch{return new Response('Média temporairement indisponible.',{status:502});}
  if(!upstream)return new Response('Média temporairement indisponible.',{status:502});
  if(!upstream.ok&&upstream.status!==416)return new Response('Média introuvable.',{status:502});
  const out=new Headers({'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'});
  for(const k of ['Content-Type','Content-Length','Content-Range','Accept-Ranges'])if(upstream.headers.has(k))out.set(k,upstream.headers.get(k));
  if(!out.has('Content-Type'))out.set('Content-Type','application/octet-stream');
  if(url.searchParams.get('dl')==='1'){const name=(url.searchParams.get('name')||'nyxia-media').replace(/[^a-z0-9\-_.]/gi,'_');out.set('Content-Disposition','attachment; filename="'+name+'"');}
  return new Response(upstream.body,{status:upstream.status,headers:out});
}

// ───────────── VOIX — liste IMMUABLE (sauf demande explicite) ─────────────
// NyXia  → ElevenLabs exclusivement (voice_id signature, tous les portails)
// Diane  → ElevenLabs (clone)
// Éric, Kael, Léna, Séléna, Alex → OpenAI TTS (voix distinctes)
//
// ElevenLabs : header xi-api-key, model eleven_multilingual_v2,
// stability 0.5 / similarity_boost 0.75, réponse arrayBuffer, fr-FR.
// En cas d'échec : erreur exacte (code + message), JAMAIS de repli navigateur.

const AGENT_ELEVENLABS_VOICE_ID_KEYS = {
  nyxia: 'ELEVENLABS_NYXIA_VOICE_ID',
  diane: 'ELEVENLABS_DIANE_VOICE_ID'
};

// Defaults si le secret Cloudflare n'est pas encore défini
const ELEVENLABS_VOICE_ID_DEFAULTS = {
  nyxia: '4RsGOijU4NDnmihod21E',
  diane: 'HpPsEmBPs9okadyROxr6'
};

// HeyGen en réserve uniquement (non utilisé si ElevenLabs répond)
const AGENT_VOICE_ID_KEYS = {
  nyxia: 'HEYGEN_NYXIA_VOICE_ID',
  eric:  'HEYGEN_ERIC_VOICE_ID'
};

// OpenAI TTS — mapping figé
const OPENAI_VOICE_MAP = {
  eric:   'echo',
  kael:   'onyx',
  lena:   'nova',
  selena: 'shimmer',
  alex:   'ash'
};

async function sha256Hex(str) {
  const enc = new TextEncoder();
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(str));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// ───────────── CERVEAU VECTORIEL — universel par namespace personnage ─────────────
// Utilise Cloudflare Vectorize pour retrouver les passages pertinents instantanément
// sans surcharger la mémoire du Worker.

async function retrieveBrain(env, agent, query, topK = 5) {
  if (!query || !query.trim()) return '';

  try {
    // 1. On transforme la question en vecteur avec Workers AI
    const embeddings = await env.AI.run('@cf/baai/bge-m3', {
      text: [query]
    });

    // 2. On cherche dans Vectorize les passages les plus pertinents
    // On filtre par personnage pour qu'Éric ne lise pas les livres de NyXia et inversement.
    const results = await env.VECTORIZE_INDEX.query(embeddings.data[0], {
      topK: topK,
      returnMetadata: 'all',
      namespace: ((await nxPremiumRead(env,agent))?.vectorNamespace||agent)
    });

    if (!results.matches || results.matches.length === 0) return '';

    // 3. On assemble le texte trouvé pour le donner au LLM
    const picked = results.matches.filter(m => m.score > 0.35); // Seuil de pertinence
    if (!picked.length) return '';

    const parts = [];
    for (const m of picked) {
      let body = (m.metadata && m.metadata.texte_original) || '';
      // Si le passage a été tronqué à l'ingestion, recharger le texte complet depuis le KV
      if (m.metadata && m.metadata.has_full === '1' && m.id) {
        try {
          const full = await env.CASHFLOW_KV.get('brain_text:' + agent + ':' + m.id);
          if (full) body = full;
        } catch (e) {}
      }
      parts.push(`— (${(m.metadata && m.metadata.source) || 'livre'}) ${body}`);
    }
    return parts.join('\n\n');
  } catch (e) {
    console.error("Erreur Vectorize:", e);
    return ''; // En cas d'erreur, le chat continue sans contexte
  }
}


// Crée l'index Vectorize "univers-livres" via l'API REST Cloudflare (aucun terminal requis).
// Nécessite deux variables sur le Worker : CF_API_TOKEN (permission Vectorize:Edit) et CF_ACCOUNT_ID.
async function handleSetupVectorize(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  if (!env.CF_API_TOKEN || !env.CF_ACCOUNT_ID) {
    return json({ error: 'Ajoute d\'abord les variables CF_API_TOKEN et CF_ACCOUNT_ID sur ton Worker.' }, 400);
  }
  const url = `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/vectorize/v2/indexes`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + env.CF_API_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'univers-livres',
      description: 'Cerveaux vectoriels Éric & NyXia (bge-m3, français)',
      config: { dimensions: 1024, metric: 'cosine' }
    })
  });
  const data = await resp.json().catch(() => ({}));
  if (resp.ok && data.success) {
    return json({ success: true, message: "✅ Index 'univers-livres' créé (1024, cosine). Décommente maintenant le binding [[vectorize]] dans wrangler.toml et redéploie." });
  }
  const errMsg = (data.errors && data.errors.map(e => e.message).join(' ; ')) || ('HTTP ' + resp.status);
  return json({ success: false, error: errMsg }, 200);
}

// Route pour envoyer tes textes Markdown vers la base de données vectorielle
// Vide un cerveau (namespace) : supprime tous ses vecteurs via les IDs suivis en KV.

async function handleListBrain(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const body = await request.json().catch(() => ({}));
  const personnage = String(body.personnage || '').trim().toLowerCase();
  if (!personnage) return json({ error: 'personnage requis.' }, 400);

  const prefix = 'brain_id:' + personnage + ':';
  const ids = [];
  let cursor;
  do {
    const list = await env.CASHFLOW_KV.list({ prefix, cursor });
    for (const k of list.keys) {
      ids.push(k.name.slice(prefix.length));
    }
    cursor = list.list_complete ? null : list.cursor;
  } while (cursor);

  // Regroupe par « livre » à partir de l'id : personnage-sluglivre-chapitre-...
  // id type: diane-cashflow-neurogenere-chapitre-1-xxx
  const books = {};
  for (const id of ids) {
    let rest = id;
    if (rest.startsWith(personnage + '-')) rest = rest.slice(personnage.length + 1);
    // retire suffixe -chapitre-... ou -N final
    let book = rest.replace(/-chapitre-.*$/i, '').replace(/-\d+$/, '');
    // si pattern ...-chapitre-N-...
    const m = rest.match(/^(.*?)-chapitre[-_]/i);
    if (m) book = m[1];
    if (!book) book = rest.split('-').slice(0, 4).join('-') || rest;
    if (!books[book]) books[book] = { slug: book, passages: 0, examples: [] };
    books[book].passages++;
    if (books[book].examples.length < 3) books[book].examples.push(id);
  }

  const livres = Object.values(books).sort((a, b) => b.passages - a.passages);
  return json({
    success: true,
    personnage,
    total: ids.length,
    livres,
    message: totalMessage(personnage, ids.length, livres.length)
  });
}

function totalMessage(personnage, total, nLivres) {
  return 'Cerveau « ' + personnage + ' » : ' + total + ' passage(s), ' + nLivres + ' livre(s) détecté(s).';
}


async function handleClearBrain(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const { personnage } = await request.json();
  if (!personnage) return json({ error: 'personnage requis.' }, 400);
  const prefix = 'brain_id:' + personnage + ':';
  const ids = [], kvKeys = [];
  let cursor;
  do {
    const list = await env.CASHFLOW_KV.list({ prefix, cursor });
    for (const k of list.keys) { kvKeys.push(k.name); ids.push(k.name.slice(prefix.length)); }
    cursor = list.list_complete ? null : list.cursor;
  } while (cursor);
  let deleted = 0;
  for (let i = 0; i < ids.length; i += 500) {
    const batch = ids.slice(i, i + 500);
    try { await env.VECTORIZE_INDEX.deleteByIds(batch); deleted += batch.length; } catch (e) {}
  }
  for (const key of kvKeys) { try { await env.CASHFLOW_KV.delete(key); } catch (e) {} }
  // Supprimer aussi les textes complets stockés en KV
  let cursor2;
  const textPrefix = 'brain_text:' + personnage + ':';
  do {
    const list2 = await env.CASHFLOW_KV.list({ prefix: textPrefix, cursor: cursor2 });
    for (const k of list2.keys) { try { await env.CASHFLOW_KV.delete(k.name); } catch (e) {} }
    cursor2 = list2.list_complete ? null : list2.cursor;
  } while (cursor2);
  return json({ success: true, deleted, message: `Cerveau « ${personnage} » vidé (${deleted} passages).` });
}

async function handleIngestBook(request, env) {
  // Sécurité : seul un admin avec le bon token peut ingérer
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  
  const { id, texte, source, personnage } = await request.json();
  if (!id || !texte || !personnage) return json({ error: 'id, texte et personnage requis.' }, 400);

  // Texte complet en KV (Vectorize metadata max ~10 Ko)
  const fullText = String(texte);
  await env.CASHFLOW_KV.put('brain_text:' + personnage + ':' + id, fullText);
  await env.CASHFLOW_KV.put('brain_id:' + personnage + ':' + id, '1');

  // Embedding : tronquer si énorme (sécurité modèle)
  const embedText = fullText.length > 8000 ? fullText.slice(0, 8000) : fullText;
  const embeddings = await env.AI.run('@cf/baai/bge-m3', {
    text: [embedText]
  });

  // Metadata compacte uniquement (limite Vectorize 10240 bytes)
  const preview = fullText.length > 1500 ? fullText.slice(0, 1500) + '…' : fullText;
  const metaSource = String(source || 'inconnu').slice(0, 200);

  await env.VECTORIZE_INDEX.upsert([{
    id: id,
    values: embeddings.data[0],
    namespace: personnage,
    metadata: {
      texte_original: preview,
      source: metaSource,
      cible: personnage,
      has_full: fullText.length > 1500 ? '1' : '0'
    }
  }]);

  return json({ success: true, message: `Passage ${id} ingéré pour ${personnage}.` });
}

async function handleTTSNyxia(request, env) {
  const { token, text, agent } = await request.json();
  const session = await getSessionOrNull(token, env);
  if (!session) return json({ error: 'Session expirée.' }, 401);
  if (!text) return json({ error: 'Texte requis.' }, 400);

  // Nettoyage défensif : retire tout caractère Unicode "brisé" (moitié d'emoji orpheline)
  const sanitized = text.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '');
  const cleanText = Array.from(sanitized).slice(0, 4500).join('');

  // ── Voie 0 : ElevenLabs (priorité absolue si configuré — normalement NyXia) ──
  const elevenLabsVoiceIdKey = AGENT_ELEVENLABS_VOICE_ID_KEYS[agent];
  const premiumVoiceProfile=await nxPremiumRead(env,agent);
  const premiumVoice=String(premiumVoiceProfile?.voiceId||'').trim();
  const premiumOpenAI=NYXIA_OPENAI_VOICES.has(premiumVoice.toLowerCase().replace(/^openai[:/]/,''))?premiumVoice.toLowerCase().replace(/^openai[:/]/,''):'';
  const elevenLabsVoiceId = premiumOpenAI?null:(premiumVoice||(elevenLabsVoiceIdKey ? env[elevenLabsVoiceIdKey] : null) || ELEVENLABS_VOICE_ID_DEFAULTS[agent] || null);

  if (elevenLabsVoiceId) {
    const cacheKey = 'tts_cache_elevenlabs:' + agent + ':' + elevenLabsVoiceId + ':' + (await sha256Hex(cleanText));
    const cachedBuf = await env.CASHFLOW_KV.get(cacheKey, 'arrayBuffer');
    if (cachedBuf) {
      return json({
        success: true,
        proxyUrl: '/api/tts/cached-audio?key=' + encodeURIComponent(cacheKey) + '&token=' + encodeURIComponent(token),
        cached: true
      });
    }

    const elBodyBytes = new TextEncoder().encode(JSON.stringify({
      text: cleanText,
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.5, similarity_boost: 0.75 }
    }));

    const resp = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + elevenLabsVoiceId, {
      method: 'POST',
      headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
      body: elBodyBytes
    });

    if (!resp.ok) {
      const errText = await resp.text();
      return json({ error: 'Erreur ElevenLabs (' + resp.status + ') : ' + errText.slice(0, 300) }, 502);
    }

    const audioBuf = await resp.arrayBuffer();
    await env.CASHFLOW_KV.put(cacheKey, audioBuf, { expirationTtl: 60 * 60 * 24 * 30 });

    return json({
      success: true,
      proxyUrl: '/api/tts/cached-audio?key=' + encodeURIComponent(cacheKey) + '&token=' + encodeURIComponent(token)
    });
  }

  const voiceIdKey = AGENT_VOICE_ID_KEYS[agent];
  const heygenVoiceId = premiumOpenAI?null:(voiceIdKey ? env[voiceIdKey] : null);

  // ── Voie 1 : HeyGen (en réserve — seulement si ElevenLabs n'est pas configuré) ──
  if (heygenVoiceId) {
    const cacheKey = 'tts_cache:' + agent + ':' + (await sha256Hex(cleanText));
    const cachedUrl = await env.CASHFLOW_KV.get(cacheKey);
    if (cachedUrl) {
      return json({ success: true, proxyUrl: mediaProxyUrl(cachedUrl, token), cached: true });
    }

    const bodyBytes = new TextEncoder().encode(JSON.stringify({ text: cleanText, voice_id: heygenVoiceId }));
    const resp = await fetch('https://api.heygen.com/v3/voices/speech', {
      method: 'POST',
      headers: { 'X-Api-Key': env.HeyGen_KEY, 'Content-Type': 'application/json' },
      body: bodyBytes
    });

    if (!resp.ok) {
      const errText = await resp.text();
      return json({ error: 'Erreur HeyGen (' + resp.status + ') : ' + errText.slice(0, 300) }, 502);
    }
    const data = await resp.json();
    if (data.error) return json({ error: 'HeyGen : ' + data.error }, 502);

    const audioUrl = data.data && data.data.audio_url;
    if (!audioUrl) return json({ error: 'Aucun audio généré.' }, 502);

    await env.CASHFLOW_KV.put(cacheKey, audioUrl, { expirationTtl: 60 * 60 * 24 * 30 });
    return json({ success: true, proxyUrl: mediaProxyUrl(audioUrl, token) });
  }

  // ── Voie 2 : OpenAI (voix distinctes, moins chères, sans clonage) ──
  const openaiVoice = premiumOpenAI||OPENAI_VOICE_MAP[agent];
  if (openaiVoice) {
    const openaiKey = env.OpenAI_KEY || env.OpenAi_KEY || env.OPENAI_API_KEY || '';
    if (!openaiKey) {
      return json({ error: 'Clé OpenAI absente. Secret attendu : OpenAI_KEY (ou OpenAi_KEY).' }, 500);
    }
    const cacheKey = 'tts_cache_openai:' + agent + ':' + openaiVoice + ':' + (await sha256Hex(cleanText));
    const cachedBuf = await env.CASHFLOW_KV.get(cacheKey, 'arrayBuffer');
    if (cachedBuf) {
      return json({
        success: true,
        proxyUrl: '/api/tts/cached-audio?key=' + encodeURIComponent(cacheKey) + '&token=' + encodeURIComponent(token),
        cached: true
      });
    }

    const openaiBodyBytes = new TextEncoder().encode(JSON.stringify({ model: 'tts-1', voice: openaiVoice, input: cleanText, response_format: 'mp3' }));
    const resp = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + openaiKey, 'Content-Type': 'application/json' },
      body: openaiBodyBytes
    });

    if (!resp.ok) {
      const errText = await resp.text();
      return json({ error: 'Erreur OpenAI (' + resp.status + ') : ' + errText.slice(0, 300) }, 502);
    }

    const audioBuf = await resp.arrayBuffer();
    await env.CASHFLOW_KV.put(cacheKey, audioBuf, { expirationTtl: 60 * 60 * 24 * 30 });

    return json({
      success: true,
      proxyUrl: '/api/tts/cached-audio?key=' + encodeURIComponent(cacheKey) + '&token=' + encodeURIComponent(token)
    });
  }

  return json({ error: 'Aucune voix configurée pour cet agent.' }, 404);
}

// Sert un audio déjà généré et mis en cache (OpenAI) — jamais le domaine OpenAI exposé.
async function handleTTSCachedAudio(request, env, url) {
  const token = url.searchParams.get('token');
  const session = await getSessionOrNull(token, env);
  if (!session) return new Response('Non autorisé', { status: 401 });

  const key = url.searchParams.get('key');
  if (!key || (!key.startsWith('tts_cache_openai:') && !key.startsWith('tts_cache_elevenlabs:'))) return new Response('Requête invalide', { status: 400 });

  const audio = await env.CASHFLOW_KV.get(key, 'arrayBuffer');
  if (!audio) return new Response('Audio introuvable', { status: 404 });

  return new Response(audio, { status: 200, headers: { 'Content-Type': 'audio/mpeg' } });
}

// ───────────── Personnages partagés (Univers + Studio Prompt, même KV) ─────────────
const PERSONNAGES_KV_KEY = 'nyxia:personnages';
const PERSONNAGES_KV_KEY_LEGACY = 'formations:agents';
const PERSONNAGES_DEFAUT = [
  { code: 'diane', nom: 'Diane', portail: 'lena', custom: false },
  { code: 'nyxia', nom: 'NyXia', portail: 'tous', custom: false },
  { code: 'lena', nom: 'Léna', portail: 'lena', custom: false },
  { code: 'sophia', nom: 'Sophia', portail: 'lena', custom: false },
  { code: 'aletheia', nom: 'Aletheia', portail: 'lena', custom: false },
  { code: 'cassandre', nom: 'Cassandre', portail: 'lena', custom: false },
  { code: 'celeste', nom: 'Céleste', portail: 'lena', custom: false },
  { code: 'selena', nom: 'Séléna', portail: 'selena', custom: false },
  { code: 'kael', nom: 'Kael', portail: 'kael', custom: false },
  { code: 'eric', nom: 'Éric', portail: 'cercles', custom: false },
  { code: 'alex', nom: 'Alex', portail: 'alex', custom: false }
];
function slugPersonnage(nom) {
  return String(nom || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
}
async function lirePersonnages(env) {
  const raw = (await env.CASHFLOW_KV.get(PERSONNAGES_KV_KEY)) || (await env.CASHFLOW_KV.get(PERSONNAGES_KV_KEY_LEGACY));
  let extra = [];
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      extra = Array.isArray(parsed) ? parsed : (parsed.agents || parsed.personnages || []);
    } catch (_) {}
  }
  const map = {};
  PERSONNAGES_DEFAUT.concat(extra).forEach((p) => {
    const code = String(p.code || p.id || '').toLowerCase().trim();
    if (!code) return;
    map[code] = {
      code,
      nom: p.nom || p.name || code,
      portail: p.portail || p.portal || '',
      custom: !!p.custom || !PERSONNAGES_DEFAUT.some((d) => d.code === code)
    };
  });
  return Object.values(map).sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}
async function ecrirePersonnages(env, list) {
  const custom = list.filter((p) => p.custom);
  await env.CASHFLOW_KV.put(PERSONNAGES_KV_KEY, JSON.stringify(custom));
  await env.CASHFLOW_KV.put(PERSONNAGES_KV_KEY_LEGACY, JSON.stringify({ agents: custom }));
}
async function handlePersonnagesList(request, env) {
  const agents = await lirePersonnages(env);
  return json({ success: true, personnages: agents, agents });
}
async function handlePersonnagesSave(request, env) {
  const body = await request.json().catch(() => ({}));
  const nom = String(body.nom || body.name || '').trim();
  const code = slugPersonnage(body.code || nom);
  if (!nom || !code) return json({ error: 'Nom requis.' }, 400);
  const list = await lirePersonnages(env);
  const exist = list.find((p) => p.code === code);
  const row = { code, nom, portail: String(body.portail || body.portal || '').toLowerCase(), custom: true };
  if (exist) Object.assign(exist, row);
  else list.push(row);
  await ecrirePersonnages(env, list);
  return json({ success: true, agent: row, personnage: row });
}
async function handlePersonnagesDelete(request, env) {
  const body = await request.json().catch(() => ({}));
  const code = String(body.code || body.id || '').toLowerCase().trim();
  if (!code) return json({ error: 'code requis.' }, 400);
  const list = (await lirePersonnages(env)).filter((p) => p.code !== code);
  await ecrirePersonnages(env, list);
  return json({ success: true });
}

const FORMATION_AGENTS = new Set(['nyxia','diane','eric','kael','lena','selena','alex']);
function studioAgentOk(agent) {
  return !!(SYSTEM_PROMPTS[agent] || FORMATION_AGENTS.has(agent));
}
const FORMATION_AGENT = 'nyxia';

function formationDocKey(agent, id) { return `formation:${agent}:${id}`; }
function formationProgressKey(email) { return `formation_progress:${String(email || '').toLowerCase()}`; }

function normalizeFormationModules(formation) {
  const mods = Array.isArray(formation && formation.modules) ? formation.modules : [];
  return mods.map((m, i) => ({
    id: (m && m.id) || `m${i + 1}`,
    numero: Number.isFinite(m && m.numero) ? m.numero : (i + 1),
    titre: (m && m.titre) ?? '',
    prefixMode: m?.prefixMode||'none',prefixText: String(m?.prefixText||''),
    blocs: Array.isArray(m && m.blocs) ? m.blocs : []
  }));
}

function portalSlug(env) {
  return String((env && (env.PORTAIL || env.PORTAL || env.PORTAL_SLUG)) || 'studio').toLowerCase();
}
async function listFormations(env, agent) {
  const out = [];
  const seen = new Set();
  const portail = portalSlug(env);
  const prefixes = ['formation:' + portail + ':' + agent + ':', 'formation:' + agent + ':'];
  try {
    for (const prefix of prefixes) {
      const list = await env.CASHFLOW_KV.list({ prefix });
      for (const k of list.keys) {
        if (seen.has(k.name)) continue;
        const parts = k.name.split(':');
        if (prefix === 'formation:' + portail + ':' + agent + ':') {
          if (parts.length < 4 || parts[1] !== portail || parts[2] !== agent) continue;
        } else if (parts.length !== 3 || parts[1] !== agent) continue;
        seen.add(k.name);
        const raw = await env.CASHFLOW_KV.get(k.name);
        if (!raw) continue;
        let doc; try { doc = JSON.parse(raw); } catch (_) { continue; }
        if (doc && doc.id) out.push(doc);
      }
    }
  } catch (_) { /* KV indisponible : aucune formation */ }
  out.sort((a, b) => (a.ordre || 0) - (b.ordre || 0) || String(a.titre || '').localeCompare(String(b.titre || '')));
  return out;
}

async function getFormation(env, agent, id) {
  if (!id) return null;
  try {
    const keys = [
      'formation:' + portalSlug(env) + ':' + agent + ':' + id,
      formationDocKey(agent, id)
    ];
    for (const k of keys) {
      const raw = await env.CASHFLOW_KV.get(k);
      if (raw) return JSON.parse(raw);
    }
    return null;
  } catch (_) { return null; }
}

function findFormationModule(formation, { moduleId, moduleNumero }) {
  const mods = normalizeFormationModules(formation);
  if (moduleId) { const f = mods.find(m => m.id === moduleId); if (f) return f; }
  if (Number.isFinite(moduleNumero)) { const f = mods.find(m => m.numero === moduleNumero); if (f) return f; }
  return null;
}

async function getFormationProgress(env, email) {
  try {
    const raw = await env.CASHFLOW_KV.get(formationProgressKey(email));
    return raw ? JSON.parse(raw) : {};
  } catch (_) { return {}; }
}

async function setFormationProgress(env, email, formationId, patch) {
  if (!email || !formationId) return null;
  const all = await getFormationProgress(env, email);
  const prev = all[formationId] || {};
  const completed = Array.isArray(prev.completed) ? prev.completed.slice() : [];
  if (patch && patch.completedModuleId && !completed.includes(patch.completedModuleId)) {
    completed.push(patch.completedModuleId);
  }
  all[formationId] = {
    moduleId: patch && patch.moduleId != null ? patch.moduleId : (prev.moduleId || null),
    moduleNumero: patch && patch.moduleNumero != null ? patch.moduleNumero : (prev.moduleNumero != null ? prev.moduleNumero : null),
    blocIndex: patch && patch.blocIndex != null ? patch.blocIndex : (prev.blocIndex || 0),
    completed,
    updatedAt: new Date().toISOString()
  };
  try { await env.CASHFLOW_KV.put(formationProgressKey(email), JSON.stringify(all)); } catch (_) {}
  return all[formationId];
}

// Détecte l'intention de formation dans le message de la personne.
function parseFormationIntent(message) {
  const s = String(message || '').toLowerCase();
  const wantsStart = /(commenc|d[ée]but|d[ée]marr)/.test(s) && /(formation|module|cours|le[çc]on)/.test(s)
    || /(commence la formation|on commence|je commence)/.test(s);
  const wantsResume = /(repren|reprend|continu|o[uù] j'en [ée]tais|l[àa] o[uù] j'|reprendre)/.test(s);
  let moduleNumero = null;
  const m = s.match(/module\s*(\d{1,3})/)
    || s.match(/rendu\s+(?:au|[àa])\s*(?:module\s*)?(\d{1,3})/)
    || s.match(/(?:le[çc]on|[ée]tape)\s*(\d{1,3})/);
  if (m) moduleNumero = parseInt(m[1], 10);
  const wantsFinishModule = /(termin[ée]|j'ai fini|c'est fait|compl[ée]t[ée]|j'ai fait le module)/.test(s);
  return {
    wantsStart, wantsResume, moduleNumero, wantsFinishModule,
    isTraining: wantsStart || wantsResume || moduleNumero != null || wantsFinishModule
  };
}

function resolveActiveFormation(formations, message) {
  if (!formations.length) return null;
  if (formations.length === 1) return formations[0];
  const s = String(message || '').toLowerCase();
  const byId = formations.find(f => f.id && s.includes(String(f.id).toLowerCase()));
  if (byId) return byId;
  const byTitle = formations.find(f => f.titre && f.titre.length > 4 && s.includes(String(f.titre).toLowerCase()));
  return byTitle || null;
}

// Carte légère (titres + modules + progression) — injectée dès qu'une formation existe.
function buildFormationMap(formations, progressAll) {
  if (!formations.length) return '';
  const lines = ['🗺️ CARTE DES FORMATIONS DISPONIBLES (contenu réel approuvé par Diane — n\'invente jamais un module absent d\'ici) :'];
  for (const f of formations) {
    const mods = normalizeFormationModules(f);
    lines.push(`\n📘 Formation « ${f.titre} » (id: ${f.id})${f.description ? ' — ' + f.description : ''}`);
    if (!mods.length) { lines.push('  (aucun module encore disponible)'); }
    else { for (const m of mods) lines.push(`  • ${nxModuleHeading(m,m.numero-1)}`); }
    const p = progressAll && progressAll[f.id];
    if (p) {
      const done = Array.isArray(p.completed) ? p.completed.length : 0;
      lines.push(`  ↳ Progression : module en cours = ${p.moduleNumero != null ? p.moduleNumero : '—'} ; modules complétés = ${done}.`);
    } else {
      lines.push('  ↳ Progression : formation pas encore commencée.');
    }
  }
  return lines.join('\n');
}

// Transforme un bloc en texte de prompt. Les adresses média utilisent le repère « ADRESSE … APPROUVÉE »
// afin d'être reprises par les whitelists exactement comme le système vidéo existant.

function prenomOf(session, fallback) {
  const raw = (session && (session.firstname || session.firstName || session.prenom || session.name)) || fallback || '';
  const first = String(raw).trim().split(/\s+/)[0];
  return first || 'toi';
}
function applyPrenom(text, prenom) {
  const pnom = prenom || 'toi';
  return String(text == null ? '' : text)
    .replace(/\{first_name\}/gi, pnom)
    .replace(/\{prenom\}/gi, pnom)
    .replace(/\{prénom\}/gi, pnom);
}

function formationBlocToPromptLines(bloc, idx, prenom) {
  const t = String((bloc && bloc.type) || 'texte').toLowerCase();
  const n = idx + 1;
  const P = (s) => applyPrenom(s, prenom);
  if (t === 'texte') return `BLOC ${n} — TEXTE\n${P(bloc.contenu || '')}`;
  if (t === 'image') return `BLOC ${n} — IMAGE\n${bloc.legende ? 'Légende : ' + bloc.legende + '\n' : ''}ADRESSE IMAGE APPROUVÉE : ${bloc.url || ''}`;
  if (t === 'audio') return `BLOC ${n} — AUDIO MP3\n${bloc.titre ? 'Titre : ' + bloc.titre + '\n' : ''}${bloc.intro ? 'Intro suggérée : ' + bloc.intro + '\n' : ''}ADRESSE AUDIO APPROUVÉE : ${bloc.url || ''}`;
  if (t === 'video' || t === 'vidéo') return `BLOC ${n} — VIDÉO\n${bloc.titre ? 'Titre : ' + bloc.titre + '\n' : ''}${bloc.intro ? 'Intro suggérée : ' + bloc.intro + '\n' : ''}ADRESSE VIDÉO APPROUVÉE : ${bloc.url || ''}`;
  if (t === 'exercice') return `BLOC ${n} — EXERCICE\n${bloc.objectif ? 'Objectif : ' + bloc.objectif + '\n' : ''}Consigne : ${bloc.consigne || bloc.contenu || ''}`;
  if (t === 'intervention') return `BLOC ${n} — INTERVENTION (utilise le prénom ${prenom || 'de la personne'})\n${P(bloc.contenu || '')}`;
  if (t === 'lien') return `BLOC ${n} — LIEN\n${bloc.titre ? 'Titre : ' + bloc.titre + '\n' : ''}${bloc.intro ? 'Intro suggérée : ' + P(bloc.intro) + '\n' : ''}ADRESSE LIEN APPROUVÉE : ${bloc.url || ''}`;
  return `BLOC ${n} — ${t.toUpperCase()}\n${bloc.contenu || bloc.url || ''}`;
}

function buildActiveModuleInjection(formation, module, prenom) {
  const blocs = Array.isArray(module.blocs) ? module.blocs : [];
  const parts = [
    `🎯 MODULE ACTIF — Formation « ${formation.titre} » · ${nxModuleHeading(module,module.numero-1)}`,
    `Voici le contenu réel de ce module, dans l'ordre. Fais-le vivre UN BLOC À LA FOIS (jamais tout d'un coup), vérifie la compréhension entre chaque, et aide la personne à appliquer ce qu’elle apprend à SA situation, son projet ou son objectif, selon la spécialité du personnage. Pour un bloc média, copie l'adresse EXACTE après « ADRESSE … APPROUVÉE » dans le marqueur correspondant.`
  ];
  blocs.forEach((b, i) => parts.push('\n' + formationBlocToPromptLines(b, i, prenom)));
  return parts.join('\n');
}

// ───────────── FORMATION VIVANTE — PILOTAGE DÉTERMINISTE ─────────────
// Quand la personne pilote sa formation (commence / continue / module X / suite),
// on livre EXACTEMENT le bon bloc lu depuis l’outil Formations, sans passer par le LLM,
// pour garantir le comportement demandé (Module 1 → 1er bloc ; intervention envoyée telle quelle ; reprise fidèle).

function isHttpsUrl(u) { return /^https:\/\//i.test(String(u || '').trim()); }

// Sécurité des médias de Formation Vivante : seuls les liens HTTPS fournis par le bloc approuvé sont rendus.
function normalizeApprovedVideoUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || '').trim());
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch (_) {
    return '';
  }
}

function sanitizeLivingVideoMarkers(content, approvedUrls) {
  const allowed = new Set((approvedUrls || []).map(normalizeApprovedVideoUrl).filter(Boolean));
  let videoAlreadyUsed = false;
  return String(content || '')
    .replace(/\[VIDEO\s*:\s*([^\]\r\n]+)\]/giu, (_marker, rawUrl) => {
      const normalized = normalizeApprovedVideoUrl(rawUrl);
      if (!normalized || !allowed.has(normalized) || videoAlreadyUsed) return '';
      videoAlreadyUsed = true;
      return `[VIDEO: ${normalized}]`;
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function sanitizeApprovedMediaMarkers(content, markerName, approvedUrls, max) {
  const allowed = new Set((approvedUrls || []).map(normalizeApprovedVideoUrl).filter(Boolean));
  let count = 0;
  const limit = Number.isFinite(max) ? max : 3;
  const re = new RegExp(`\\[${markerName}\\s*:\\s*([^\\]\\r\\n]+)\\]`, 'giu');
  return String(content || '')
    .replace(re, (_marker, rawUrl) => {
      const normalized = normalizeApprovedVideoUrl(rawUrl);
      if (!normalized || !allowed.has(normalized) || count >= limit) return '';
      count++;
      return `[${markerName}: ${normalized}]`;
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Analyse fine de l'intention de pilotage. Retourne { action, moduleNumero } ou { action: null }.
function parseFormationControl(message) {
  const s = String(message || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let moduleNumero = null;
  const m = s.match(/module\s*(\d{1,3})/)
    || s.match(/rendu\s+(?:au|a)\s*(?:module\s*)?(\d{1,3})/)
    || s.match(/(?:lecon|etape)\s*(\d{1,3})/);
  if (m) moduleNumero = parseInt(m[1], 10);

  const hasFormationWord = /(formation|module|cours|lecon|etape)/.test(s);
  const restart = /(recommenc|depuis le debut|repartir a zero|tout reprendre depuis)/.test(s);
  const resume = /(continue ma formation|continuer ma formation|reprend|reprends|reprendre|ou j'?en etais|la ou j)/.test(s);
  const advance = /(la suite|(^|\s)suite(\s|$|\.|!|\?)|suivant|prochain|prochaine etape|etape suivante|on avance|je suis pret|je suis prete|on continue|continuons|next)/.test(s);
  const start = /(commenc|debut|demarr)/.test(s) && (hasFormationWord || /(ma formation|la formation|le cours)/.test(s));

  let action = null;
  if (moduleNumero != null) action = 'module';
  else if (restart) action = 'restart';
  else if (resume) action = 'resume';
  else if (advance) action = 'advance';
  else if (start) action = 'start';
  return { action, moduleNumero };
}

function pickLatestProgressFormation(formations, progressAll) {
  let best = null, bestTime = -1;
  for (const f of formations) {
    const p = progressAll && progressAll[f.id];
    if (!p) continue;
    const t = Date.parse(p.updatedAt || '') || 0;
    if (t >= bestTime) { bestTime = t; best = f; }
  }
  return best;
}

// Petit repère de navigation (pas du contenu de formation : simple accompagnement du formateur).
function formationNavHint(isLastOfModule, isLastOfFormation) {
  if (isLastOfFormation) return '— Tu arrives au bout de cette formation ✨ Dis-moi « suite » pour la conclure, ou pose-moi tes questions pour appliquer tout ça à ta situation ou à ton projet.';
  if (isLastOfModule) return '— Tu as terminé ce module 🎉 Dis « suite » pour passer au suivant, ou pose-moi tes questions sur cette étape.';
  return '— Quand tu es prêt·e, dis « suite » pour la prochaine étape 💜 (ou pose-moi tes questions).';
}

// Construit la réponse du personnage à partir d’un bloc — uniquement les champs saisis dans l’outil.
function renderFormationBlocForChat(bloc, ctx) {
  const type = String((bloc && bloc.type) || 'texte').toLowerCase();
  const prenom = (ctx && ctx.prenom) || 'toi';
  const parts = [];
  if (type === 'intervention' || type === 'texte') {
    parts.push(applyPrenom(String(bloc.contenu || '').trim(), prenom));
  } else if (type === 'audio') {
    if (bloc.intro) parts.push(String(bloc.intro).trim());
    else if (bloc.titre) parts.push('🎧 ' + String(bloc.titre).trim());
    if (isHttpsUrl(bloc.url)) parts.push('[AUDIO: ' + String(bloc.url).trim() + ']');
  } else if (type === 'video' || type === 'vidéo') {
    if (bloc.intro) parts.push(String(bloc.intro).trim());
    else if (bloc.titre) parts.push('🎬 ' + String(bloc.titre).trim());
    if (isHttpsUrl(bloc.url)) parts.push('[VIDEO: ' + String(bloc.url).trim() + ']');
  } else if (type === 'image') {
    if (bloc.legende) parts.push(String(bloc.legende).trim());
    if (isHttpsUrl(bloc.url)) parts.push('[PHOTO: ' + String(bloc.url).trim() + ']');
  } else if (type === 'exercice') {
    if (bloc.objectif) parts.push('🎯 ' + String(bloc.objectif).trim());
    if (bloc.consigne) parts.push(String(bloc.consigne).trim());
  } else if (type === 'lien') {
    if (bloc.intro) parts.push(applyPrenom(String(bloc.intro).trim(), prenom));
    if (bloc.titre) parts.push('🔗 ' + String(bloc.titre).trim());
    if (isHttpsUrl(bloc.url)) parts.push('[LINK: ' + String(bloc.url).trim() + ']');
  } else {
    parts.push(String(bloc.contenu || bloc.url || '').trim());
  }
  let body = parts.filter(Boolean).join('\n\n').trim();
  if (!body) body = '…';
  const hint = formationNavHint(ctx.isLastOfModule, ctx.isLastOfFormation);
  if (hint) body += '\n\n' + hint;
  return body;
}

// Cœur du pilotage. Retourne { content } à renvoyer directement, ou null si ce n'est pas un tour de pilotage.
async function runFormationControlTurn(env, session, agent, message, requestedId='') {
  const ctrl = parseFormationControl(message);
  if (!ctrl.action) return null;

  const formations = await listFormations(env, agent);
  if (!formations.length) return null; // rien à piloter : on laisse le chat normal répondre
  const progressAll = await getFormationProgress(env, session.email);

  // Choix de la formation concernée.
  let formation = requestedId ? formations.find(f=>f.id===requestedId) : resolveActiveFormation(formations, message);
  if(requestedId&&!formation)return null;
  if (!formation && (ctrl.action === 'resume' || ctrl.action === 'advance')) {
    formation = pickLatestProgressFormation(formations, progressAll);
  }
  if (!formation) formation = formations[0]; // triées par ordre : la première formation concernée
  if (!formation) return null;

  const modules = normalizeFormationModules(formation);
  if (!modules.length) {
    return { content: `La formation « ${formation.titre} » n'a pas encore de module 💜 Reviens un peu plus tard.` };
  }
  const prog = progressAll[formation.id] || null;

  const idxByNumero = (n) => { const i = modules.findIndex(mm => mm.numero === n); return i >= 0 ? i : null; };
  const idxById = (id) => { const i = modules.findIndex(mm => mm.id === id); return i >= 0 ? i : null; };
  const savedPosition = () => {
    if (!prog) return null;
    let mi = null;
    if (prog.moduleId) mi = idxById(prog.moduleId);
    if (mi == null && prog.moduleNumero != null) mi = idxByNumero(prog.moduleNumero);
    if (mi == null) return null;
    let bi = Number.isFinite(prog.blocIndex) ? prog.blocIndex : 0;
    if (bi < 0) bi = 0;
    const maxBi = Math.max(0, modules[mi].blocs.length - 1);
    if (bi > maxBi) bi = maxBi;
    return { mi, bi };
  };

  let moduleIdx = 0, blocIdx = 0, markCompletedModuleId = null;

  if (ctrl.action === 'module') {
    const mi = idxByNumero(ctrl.moduleNumero);
    if (mi == null) {
      const list = modules.map(mm => `• ${nxModuleHeading(mm,mm.numero-1)}`).join('\n');
      return { content: `Le module ${ctrl.moduleNumero} n'existe pas encore dans « ${formation.titre} » 💜\n\nVoici les modules disponibles :\n${list}\n\nDis-moi lequel tu veux ouvrir.` };
    }
    moduleIdx = mi; blocIdx = 0;
  } else if (ctrl.action === 'restart') {
    moduleIdx = 0; blocIdx = 0;
  } else if (ctrl.action === 'start') {
    // Démarrage : s'il existe déjà une progression, on reprend au lieu de recommencer.
    const sp = prog ? savedPosition() : null;
    if (sp) { moduleIdx = sp.mi; blocIdx = sp.bi; } else { moduleIdx = 0; blocIdx = 0; }
  } else if (ctrl.action === 'resume') {
    const sp = savedPosition();
    if (sp) { moduleIdx = sp.mi; blocIdx = sp.bi; } else { moduleIdx = 0; blocIdx = 0; }
  } else if (ctrl.action === 'advance') {
    const sp = savedPosition();
    if (!sp) { moduleIdx = 0; blocIdx = 0; }
    else {
      moduleIdx = sp.mi; blocIdx = sp.bi + 1;
      if (blocIdx > modules[moduleIdx].blocs.length - 1) {
        markCompletedModuleId = modules[moduleIdx].id;
        if (moduleIdx + 1 < modules.length) { moduleIdx += 1; blocIdx = 0; }
        else {
          await setFormationProgress(env, session.email, formation.id, {
            moduleId: modules[moduleIdx].id,
            moduleNumero: modules[moduleIdx].numero,
            blocIndex: Math.max(0, modules[moduleIdx].blocs.length - 1),
            completedModuleId: markCompletedModuleId
          });
          return { formationDone:true, content: `Bravo 🎉 Tu as parcouru toute la formation « ${formation.titre} » !\n\nOn peut maintenant reprendre n'importe quel module ensemble, ou appliquer ce que tu viens d’apprendre à ta situation ou à ton projet. Dis-moi « module X » quand tu veux revoir une étape.` };
        }
      }
    }
  }

  const module = modules[moduleIdx];
  if (!module.blocs.length) {
    const list = modules.map(mm => `• ${nxModuleHeading(mm,mm.numero-1)}`).join('\n');
    return { content: `Le module ${module.numero} n'a pas encore de contenu 💜\n\nModules disponibles :\n${list}` };
  }
  if (blocIdx > module.blocs.length - 1) blocIdx = module.blocs.length - 1;
  const bloc = module.blocs[blocIdx];

  const content = renderFormationBlocForChat(bloc, {
    isLastOfModule: blocIdx === module.blocs.length - 1,
    isLastOfFormation: (moduleIdx === modules.length - 1) && (blocIdx === module.blocs.length - 1),
    prenom: prenomOf(session)
  });

  // Mémorise la position sur ce bloc précis (permet la reprise fidèle).
  await setFormationProgress(env, session.email, formation.id, {
    moduleId: module.id,
    moduleNumero: module.numero,
    blocIndex: blocIdx,
    completedModuleId: markCompletedModuleId
  });

  // Les marqueurs média sont générés à partir de l'URL exacte du bloc : on les valide par sécurité.
  const t = String(bloc.type || '').toLowerCase();
  const u = isHttpsUrl(bloc.url) ? [String(bloc.url).trim()] : [];
  let safe = sanitizeLivingVideoMarkers(content, (t === 'video' || t === 'vidéo') ? u : []);
  safe = sanitizeApprovedMediaMarkers(safe, 'AUDIO', t === 'audio' ? u : [], 1);
  safe = sanitizeApprovedMediaMarkers(safe, 'PHOTO', t === 'image' ? u : [], 1);
  return { content: safe || content };
}

// ───────────── UTILITAIRES ─────────────


async function getSessionFromToken(env, token) {
  if (!token) return null;
  try {
    const raw = await env.CASHFLOW_KV.get(`session:${token}`);
    if (!raw) return null;
    const session=JSON.parse(raw);
    return (await studioTrialSessionAllowed(env,session)) ? session : null;
  } catch (_) { return null; }
}

// Liste légère des formations d'un personnage + progression de la personne.
async function handleFormationList(request, env) {
  const body = await request.json().catch(() => ({}));
  const session = await getSessionFromToken(env, body.token);
  if (!session) return json({ error: 'Session expirée. Reconnecte-toi.' }, 401);
  const agent = studioAgentOk(body.agent) ? body.agent : FORMATION_AGENT;

  const formations = await listFormations(env, agent);
  const progress = await getFormationProgress(env, session.email);
  const out = formations.map(f => ({
    id: f.id,
    titre: f.titre || '',
    description: f.description || '',
    modules: normalizeFormationModules(f).map(m => ({
      id: m.id, numero: m.numero, titre: m.titre, blocsCount: (m.blocs || []).length
    })),
    progress: progress[f.id] || null
  }));
  return json({ formations: out });
}

// Contenu structuré complet d'un module (blocs réels, dans l'ordre) — pour un affichage déterministe.
async function handleFormationModule(request, env) {
  const body = await request.json().catch(() => ({}));
  const session = await getSessionFromToken(env, body.token);
  if (!session) return json({ error: 'Session expirée. Reconnecte-toi.' }, 401);
  const agent = studioAgentOk(body.agent) ? body.agent : FORMATION_AGENT;

  const formation = await getFormation(env, agent, body.formationId);
  if (!formation) return json({ error: 'Formation introuvable.' }, 404);
  const moduleNumero = Number.isFinite(body.moduleNumero) ? body.moduleNumero
    : (body.moduleNumero != null ? parseInt(body.moduleNumero, 10) : null);
  const module = findFormationModule(formation, { moduleId: body.moduleId, moduleNumero });
  if (!module) return json({ error: 'Module introuvable.' }, 404);

  return json({
    formation: { id: formation.id, titre: formation.titre || '', description: formation.description || '' },
    module: { id: module.id, numero: module.numero, titre: module.titre, blocs: module.blocs || [] }
  });
}

// Lecture ou écriture de la progression de la personne.
async function handleFormationProgressRoute(request, env) {
  const body = await request.json().catch(() => ({}));
  const session = await getSessionFromToken(env, body.token);
  if (!session) return json({ error: 'Session expirée. Reconnecte-toi.' }, 401);

  if (body.mode === 'set') {
    if (!body.formationId) return json({ error: 'formationId requis.' }, 400);
    const saved = await setFormationProgress(env, session.email, body.formationId, {
      moduleId: body.moduleId != null ? body.moduleId : null,
      moduleNumero: Number.isFinite(body.moduleNumero) ? body.moduleNumero : (body.moduleNumero != null ? parseInt(body.moduleNumero, 10) : null),
      blocIndex: Number.isFinite(body.blocIndex) ? body.blocIndex : (body.blocIndex != null ? parseInt(body.blocIndex, 10) : null),
      completedModuleId: body.completedModuleId || null
    });
    return json({ success: true, progress: saved });
  }

  const progress = await getFormationProgress(env, session.email);
  if (body.formationId) return json({ progress: progress[body.formationId] || null });
  return json({ progress });
}


// ───────────── CONTENUS PRÊTS À PUBLIER — BIBLIOTHÈQUE TEMPLATES ─────────────
const READY_CONTENTS_KEY = 'studio:contenus-prets:v1';
const READY_CONTENTS_MAX = 600;

function cleanReadyText(v, max = 12000) {
  return String(v == null ? '' : v).slice(0, max).trim();
}
function cleanReadyUrl(v) {
  const s = cleanReadyText(v, 1800);
  if (!s) return '';
  try {
    const u = new URL(s);
    return (u.protocol === 'https:' || u.protocol === 'http:') ? u.toString() : '';
  } catch (_) { return ''; }
}
function normalizeReadyContent(input, previous = null) {
  const now = new Date().toISOString();
  const allowedPortails = new Set(['Studio Prompt','Alex','Léna','Séléna','Éric / CashFlow','Kael','Praticiens','NyXia','Autre']);
  const allowedPlatforms = new Set(['Facebook','Instagram','TikTok','Multi-plateforme']);
  const allowedFormats = new Set(['Publication','Story','Reel','Carrousel','Vidéo courte','Autre']);
  const allowedIntentions = new Set(['Créer une conversation','Faire découvrir','Éduquer','Témoignage','Coulisses','Invitation','Autre']);
  const pick = (set, v, fallback) => set.has(v) ? v : (set.has(fallback) ? fallback : [...set][0]);
  return {
    id: cleanReadyText(input?.id || previous?.id || crypto.randomUUID(), 100),
    titre: cleanReadyText(input?.titre || previous?.titre || 'Contenu prêt à publier', 180),
    portail: pick(allowedPortails, input?.portail, previous?.portail || 'Studio Prompt'),
    plateforme: pick(allowedPlatforms, input?.plateforme, previous?.plateforme || 'Multi-plateforme'),
    format: pick(allowedFormats, input?.format, previous?.format || 'Publication'),
    intention: pick(allowedIntentions, input?.intention, previous?.intention || 'Créer une conversation'),
    texte: cleanReadyText(input?.texte ?? previous?.texte ?? '', 20000),
    canvaUrl: cleanReadyUrl(input?.canvaUrl ?? previous?.canvaUrl ?? ''),
    previewUrl: cleanReadyUrl(input?.previewUrl ?? previous?.previewUrl ?? ''),
    actif: input?.actif === false ? false : (previous?.actif === false && input?.actif == null ? false : true),
    ordre: Number.isFinite(Number(input?.ordre)) ? Number(input.ordre) : Number(previous?.ordre || 0),
    createdAt: previous?.createdAt || now,
    updatedAt: now
  };
}
async function readReadyContents(env) {
  if (!env.CASHFLOW_KV) return [];
  const raw = await env.CASHFLOW_KV.get(READY_CONTENTS_KEY);
  if (!raw) return [];
  try { const v = JSON.parse(raw); return Array.isArray(v) ? v : []; } catch (_) { return []; }
}
async function writeReadyContents(env, rows) {
  if (!env.CASHFLOW_KV) throw new Error('CASHFLOW_KV non configuré.');
  await env.CASHFLOW_KV.put(READY_CONTENTS_KEY, JSON.stringify(rows.slice(0, READY_CONTENTS_MAX)));
}
async function handleReadyContents(request, env) {
  const body = await request.json().catch(() => ({}));
  const session = await getSessionFromToken(env, body.token);
  if (!session) return json({ error: 'Session expirée. Reconnecte-toi.' }, 401);
  const rows = (await readReadyContents(env))
    .filter(r => r && r.actif !== false)
    .sort((a,b) => Number(a.ordre||0)-Number(b.ordre||0) || String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
  return json({ success: true, contenus: rows });
}
async function handleAdminReadyContents(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  const body = await request.json().catch(() => ({}));
  const action = String(body.action || 'list').toLowerCase();
  let rows = await readReadyContents(env);
  if (action === 'list') {
    rows.sort((a,b) => Number(a.ordre||0)-Number(b.ordre||0) || String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
    return json({ success: true, contenus: rows });
  }
  if (action === 'save') {
    const input = body.contenu || {};
    const idx = rows.findIndex(r => r && r.id === input.id);
    const prev = idx >= 0 ? rows[idx] : null;
    const saved = normalizeReadyContent(input, prev);
    if (idx >= 0) rows[idx] = saved; else rows.push(saved);
    await writeReadyContents(env, rows);
    return json({ success: true, contenu: saved });
  }
  if (action === 'delete') {
    const id = cleanReadyText(body.id, 100);
    rows = rows.filter(r => r && r.id !== id);
    await writeReadyContents(env, rows);
    return json({ success: true });
  }
  if (action === 'import') {
    const incoming = Array.isArray(body.contenus) ? body.contenus : [];
    for (const item of incoming) {
      const idx = rows.findIndex(r => r && item && r.id === item.id);
      const prev = idx >= 0 ? rows[idx] : null;
      const saved = normalizeReadyContent(item || {}, prev);
      if (idx >= 0) rows[idx] = saved; else rows.push(saved);
    }
    await writeReadyContents(env, rows);
    return json({ success: true, count: rows.length });
  }
  return json({ error: 'Action inconnue.' }, 400);
}

// ───────────── JOURNAL STUDIO PROMPT — KV PAR MEMBRE ─────────────

const JOURNAL_MAX_ENTRIES = 300;
const JOURNAL_TITLE_MAX = 160;
const JOURNAL_CONTENT_MAX = 40000;
const JOURNAL_NOTES_MAX = 10000;

function journalKey(email) {
  return `journal:studio:${String(email || '').trim().toLowerCase()}`;
}

function cleanJournalText(value, max) {
  return String(value == null ? '' : value).slice(0, max);
}

function normalizeJournalEntry(input, previous = null) {
  const allowedTypes = new Set(['Prompt','Idée produit','Script','Offre','Formation','Autre']);
  const allowedPeople = new Set(['Diane','NyXia','Éric','Kael','Léna','Séléna','Alex','Studio']);
  const allowedStatus = new Set(['À tester','Utilisé','À retravailler','Archivé']);
  const allowedResults = new Set(['Pas encore','OK','🔥 Fort']);
  const now = new Date().toISOString();
  const id = cleanJournalText(input?.id || previous?.id || crypto.randomUUID(), 100);
  const type = allowedTypes.has(input?.type) ? input.type : (previous?.type || 'Prompt');
  const personnage = allowedPeople.has(input?.personnage) ? input.personnage : (previous?.personnage || 'Studio');
  const statut = allowedStatus.has(input?.statut) ? input.statut : (previous?.statut || 'À tester');
  const resultat = allowedResults.has(input?.resultat) ? input.resultat : (previous?.resultat || 'Pas encore');
  return {
    id,
    nom: cleanJournalText(input?.nom || previous?.nom || 'Nouvelle entrée', JOURNAL_TITLE_MAX).trim() || 'Nouvelle entrée',
    type, personnage, statut, resultat,
    contenu: cleanJournalText(input?.contenu ?? previous?.contenu ?? '', JOURNAL_CONTENT_MAX),
    notes: cleanJournalText(input?.notes ?? previous?.notes ?? '', JOURNAL_NOTES_MAX),
    createdAt: previous?.createdAt || cleanJournalText(input?.createdAt || now, 40),
    updatedAt: now
  };
}

async function readJournalEntries(env, email) {
  if (!env.CASHFLOW_KV) return [];
  const raw = await env.CASHFLOW_KV.get(journalKey(email));
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) { return []; }
}

async function writeJournalEntries(env, email, entries) {
  if (!env.CASHFLOW_KV) throw new Error('CASHFLOW_KV non configuré.');
  await env.CASHFLOW_KV.put(journalKey(email), JSON.stringify(entries.slice(0, JOURNAL_MAX_ENTRIES)));
}

async function handleJournal(request, env) {
  const body = await request.json().catch(() => ({}));
  const session = await getSessionFromToken(env, body.token);
  if (!session || !session.email) return json({ error: 'Session expirée. Reconnecte-toi.' }, 401);

  const action = String(body.action || 'list').toLowerCase();
  let entries = await readJournalEntries(env, session.email);

  if (action === 'list') {
    entries.sort((a, b) => String(b.updatedAt || b.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || '')));
    return json({ success: true, entries });
  }

  if (action === 'save') {
    const input = body.entry || {};
    const idx = entries.findIndex(e => e && e.id === input.id);
    const previous = idx >= 0 ? entries[idx] : null;
    const saved = normalizeJournalEntry(input, previous);
    if (idx >= 0) entries[idx] = saved;
    else entries.unshift(saved);
    entries.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    await writeJournalEntries(env, session.email, entries);
    return json({ success: true, entry: saved, entries });
  }

  if (action === 'delete') {
    const id = cleanJournalText(body.id, 100);
    if (!id) return json({ error: 'id requis.' }, 400);
    const before = entries.length;
    entries = entries.filter(e => !e || e.id !== id);
    if (entries.length === before) return json({ error: 'Entrée introuvable.' }, 404);
    await writeJournalEntries(env, session.email, entries);
    return json({ success: true, entries });
  }

  if (action === 'import') {
    const incoming = Array.isArray(body.entries) ? body.entries.slice(0, JOURNAL_MAX_ENTRIES) : [];
    if (!incoming.length) return json({ success: true, imported: 0, entries });
    const byId = new Map(entries.filter(Boolean).map(e => [e.id, e]));
    let imported = 0;
    for (const rawEntry of incoming) {
      const previous = rawEntry?.id ? byId.get(rawEntry.id) : null;
      const saved = normalizeJournalEntry(rawEntry || {}, previous || null);
      if (!previous) imported++;
      byId.set(saved.id, saved);
    }
    entries = [...byId.values()]
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
      .slice(0, JOURNAL_MAX_ENTRIES);
    await writeJournalEntries(env, session.email, entries);
    return json({ success: true, imported, entries });
  }

  return json({ error: 'Action Journal inconnue.' }, 400);
}

// ============================================================
// 🎨 STUDIO PROMPT IMAGE — OpenRouter · GPT Image 2.5 Sunburst
// ============================================================
// IMPORTANT : ce module utilise la MÊME clé OpenRouter que Studio Prompt.
// Aucun appel direct à l'API Images d'OpenAI n'est effectué ici.
//
// Secrets/bindings utilisés :
// - OPENROUTER_API_KEY (ou AI_API_KEY, déjà supporté par Studio Prompt)
// - STUDIO_IMAGE_MODEL (optionnel; défaut validé : openai/gpt-image-2.5-sunburst)
// - STUDIO_IMAGE_QUALITY (optionnel; si absent, AUCUNE qualité n'est imposée)
// - STUDIO_IMAGE_DAILY_LIMIT (optionnel; si absent, AUCUNE limite quotidienne n'est imposée)
// - MEDIA_BUCKET (R2 optionnel; si absent, l'image est renvoyée en data URL)
//
// OpenRouter Image API : POST https://openrouter.ai/api/v1/images
// Les références image utilisent input_references. Le coût réel peut être retourné
// par OpenRouter dans usage.cost; il n'est jamais affiché au client par cette interface.

// ───────────── CRÉDITS STUDIO IMAGE ─────────────
// V11 — Portefeuille commun Studio Image et Studio Vidéo SEO :
// - 1 crédit = 0,10 $ US de coût technique OpenRouter.
// - Abonnement mensuel 69 $ CAD : +100 crédits après CHAQUE paiement réussi.
// - Abonnement annuel 497 $ CAD : 1 200 crédits/an, versés 100 par mois pendant 12 mois.
// - Packs supplémentaires : 100 / 500 / 1000 crédits.
// - Les crédits non utilisés restent dans le portefeuille et s'additionnent.
const STUDIO_IMAGE_CREDIT_VALUE_USD = 0.10;
const STUDIO_IMAGE_PACKS = Object.freeze({ '100': 100, '500': 500, '1000': 1000 });
const STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH = 100;
const STUDIO_IMAGE_ANNUAL_GRANT_MONTHS = 12;
const STUDIO_IMAGE_WALLET_VERSION = 'studio-image-credits-v11';
const SYSTEME_IO_IMAGE_WEBHOOK_URL_KEY = 'yKypkWEAA94oN3mU7DqjNZiSFY2XbytfdNtwJNYD99o';

function studioImageCreditKey(email) {
  return `studio_image_credits:${String(email || '').toLowerCase().trim()}`;
}

function studioImageCreditEventKey(eventId) {
  return `studio_image_credit_event:${String(eventId || '').trim()}`;
}

function studioImagePurchaseUrl(env) {
  const u = String(env.STUDIO_IMAGE_CREDITS_URL || 'https://www.universnyxia.top/vip/imagescredits').trim();
  return /^https:\/\//i.test(u) ? u : 'https://www.universnyxia.top/vip/imagescredits';
}

function studioImageEmptyMembership() {
  return {
    plan: null,
    active: false,
    startedAt: null,
    lastPaymentAt: null,
    lastPaymentEventId: null,
    annualMonthsGranted: 0,
    annualMonthsTotal: 0,
    nextGrantAt: null,
    annualEndsAt: null,
    canceledAt: null
  };
}

function studioImageAddMonthsISO(iso, months) {
  const src = new Date(iso);
  if (!Number.isFinite(src.getTime())) return null;
  const y = src.getUTCFullYear();
  const m = src.getUTCMonth();
  const d = src.getUTCDate();
  const hh = src.getUTCHours(), mm = src.getUTCMinutes(), ss = src.getUTCSeconds(), ms = src.getUTCMilliseconds();
  const first = new Date(Date.UTC(y, m + Number(months || 0), 1, hh, mm, ss, ms));
  const lastDay = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(d, lastDay));
  return first.toISOString();
}

function studioImageNormalizeWallet(rawWallet) {
  const w = rawWallet && typeof rawWallet === 'object' ? rawWallet : {};
  w.balance = Number.isFinite(Number(w.balance)) ? Number(w.balance) : 0;
  w.lifetimeAdded = Number.isFinite(Number(w.lifetimeAdded)) ? Number(w.lifetimeAdded) : 0;
  w.lifetimeSpent = Number.isFinite(Number(w.lifetimeSpent)) ? Number(w.lifetimeSpent) : 0;
  w.lifetimeCostUsd = Number.isFinite(Number(w.lifetimeCostUsd)) ? Number(w.lifetimeCostUsd) : 0;
  w.updatedAt = w.updatedAt || null;
  w.ledger = Array.isArray(w.ledger) ? w.ledger.slice(0, 100) : [];
  w.membership = w.membership && typeof w.membership === 'object' ? { ...studioImageEmptyMembership(), ...w.membership } : studioImageEmptyMembership();
  return w;
}

function studioImageApplyV9Migration(w) {
  let changed = false;

  // V8 utilisait un compteur séparé « images incluses ». En V9, tout est en CRÉDITS.
  // On préserve ce qui restait déjà sur un compte en le convertissant 1 pour 1.
  const legacyIncluded = Math.max(0, Math.floor(Number(w.includedImagesRemaining) || 0));
  if (legacyIncluded > 0) {
    w.balance += legacyIncluded;
    w.lifetimeAdded += legacyIncluded;
    w.ledger.unshift({
      type: 'v9_migration',
      credits: legacyIncluded,
      balanceAfter: w.balance,
      note: 'Conversion du solde inclus V8 vers le portefeuille de crédits V9',
      at: new Date().toISOString()
    });
    changed = true;
  }
  if ('includedImagesRemaining' in w) { delete w.includedImagesRemaining; changed = true; }
  if ('starterGrantVersion' in w) { delete w.starterGrantVersion; changed = true; }
  if ('lifetimeIncludedImagesUsed' in w) { delete w.lifetimeIncludedImagesUsed; changed = true; }
  if (w.walletVersion !== STUDIO_IMAGE_WALLET_VERSION) {
    w.walletVersion = STUDIO_IMAGE_WALLET_VERSION;
    changed = true;
  }
  return changed;
}

function studioImageApplyAnnualCreditsDue(w, now = new Date()) {
  const m = w.membership || studioImageEmptyMembership();
  if (m.plan !== 'annual' || !m.active || !m.startedAt) return false;

  const nowMs = now.getTime();
  let granted = Math.max(0, Math.floor(Number(m.annualMonthsGranted) || 0));
  const total = STUDIO_IMAGE_ANNUAL_GRANT_MONTHS;
  let changed = false;

  // Le premier bloc de 100 est donné au paiement. Les suivants sont dus
  // aux anniversaires mensuels 1 à 11, soit 12 versements = 1 200 crédits/an.
  while (granted < total) {
    const dueIso = studioImageAddMonthsISO(m.startedAt, granted);
    if (!dueIso) break;
    const dueMs = new Date(dueIso).getTime();
    if (!Number.isFinite(dueMs) || nowMs < dueMs) break;

    w.balance += STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
    w.lifetimeAdded += STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
    granted += 1;
    w.ledger.unshift({
      type: 'membership_annual_monthly_grant',
      plan: 'annual',
      credits: STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH,
      monthNumber: granted,
      balanceAfter: w.balance,
      dueAt: dueIso,
      note: `Abonnement annuel Studio Prompt · mois ${granted}/12`,
      at: new Date().toISOString()
    });
    changed = true;
  }

  m.annualMonthsGranted = granted;
  m.annualMonthsTotal = total;
  m.nextGrantAt = granted < total ? studioImageAddMonthsISO(m.startedAt, granted) : null;
  m.annualEndsAt = m.annualEndsAt || studioImageAddMonthsISO(m.startedAt, 12);
  w.membership = m;
  return changed;
}

// V11 : rattrapage unique et traçable du passage de 50 à 100 crédits.
// Les crédits déjà consommés et les achats sont conservés; un portefeuille
// recevant déjà le nouveau forfait ne doit jamais être crédité une seconde fois.
function studioImageApplyV11TopUp(w, now = new Date()) {
  const m = w.membership || studioImageEmptyMembership();
  const nowMs = now.getTime();
  let grant = null;
  let cycleStart = null;
  let cycleEnd = null;
  if (m.active && m.plan === 'monthly' && m.lastPaymentAt) {
    cycleStart = m.lastPaymentAt;
    cycleEnd = studioImageAddMonthsISO(cycleStart, 1);
    grant = w.ledger.find(e => e.type === 'membership_monthly_payment_grant' &&
      ((m.lastPaymentEventId && e.eventId === m.lastPaymentEventId) ||
       (Number.isFinite(Date.parse(e.at || '')) && Date.parse(e.at) >= Date.parse(cycleStart) && Date.parse(e.at) < Date.parse(cycleEnd))));
  } else if (m.active && m.plan === 'annual' && m.startedAt && Number(m.annualMonthsGranted) > 0) {
    const month = Math.min(STUDIO_IMAGE_ANNUAL_GRANT_MONTHS, Number(m.annualMonthsGranted));
    cycleStart = studioImageAddMonthsISO(m.startedAt, month - 1);
    cycleEnd = studioImageAddMonthsISO(m.startedAt, month);
    grant = w.ledger.find(e => e.type === 'membership_annual_monthly_grant' && Number(e.monthNumber) === month &&
      (e.dueAt === cycleStart || (month === 1 && m.lastPaymentEventId && e.eventId === m.lastPaymentEventId) ||
       (Number.isFinite(Date.parse(e.at || '')) && Date.parse(e.at) >= Date.parse(cycleStart) && Date.parse(e.at) < Date.parse(cycleEnd))));
  }
  const startMs = Date.parse(cycleStart || '');
  const endMs = Date.parse(cycleEnd || '');
  const currentCycle = Number.isFinite(startMs) && Number.isFinite(endMs) && nowMs >= startMs && nowMs < endMs;
  const already = w.ledger.some(e => {
    const sameCycle = currentCycle && (e.cycleStart === cycleStart || (grant?.eventId && e.eventId === grant.eventId) ||
      (Number.isFinite(Date.parse(e.at || '')) && Date.parse(e.at) >= startMs && Date.parse(e.at) < endMs));
    return (e.type === 'membership_v10_current_cycle_topup' || e.type === 'membership_v11_current_cycle_topup') && sameCycle ||
      (e.type === 'admin_add' && Number(e.credits) === 50 && sameCycle && /régularisation du forfait à 100/i.test(String(e.note || '')));
  });
  if (already) return false;
  let qty = 0;
  let type = '';
  if (currentCycle && grant && Number(grant.credits) === 50) {
    qty = 50;
    type = 'membership_v11_current_cycle_topup';
  } else {
    // Anciens comptes de départ (incluant les attributions manuelles historiques)
    // qui n'ont reçu que les 50 crédits initiaux, jamais utilisés ni rechargés.
    // Ne pas confondre avec un solde de 50 résultant de dépenses sur 100 crédits.
    const initial50 = w.balance === 50 && (w.lifetimeAdded === 50 || w.lifetimeAdded === 0) &&
      w.lifetimeSpent === 0 && w.lifetimeCostUsd === 0 && !m.canceledAt && (!m.plan || m.active) &&
      !w.ledger.some(e => e.type === 'purchase' || e.type === 'membership_v10_current_cycle_topup' ||
        e.type === 'membership_v11_current_cycle_topup' || e.type === 'legacy_v11_initial_credit_topup' || Number(e.credits) < 0);
    if (initial50) {
      if (w.lifetimeAdded === 0) w.lifetimeAdded = 50;
      qty = 50;
      type = 'legacy_v11_initial_credit_topup';
    }
  }
  if (!qty) return false;
  w.balance += qty;
  w.lifetimeAdded += qty;
  w.ledger.unshift({ type, plan: m.plan, credits: qty, eventId: grant?.eventId || null,
    cycleStart, balanceAfter: w.balance,
    note: 'Régularisation du forfait commun de 50 à 100 crédits', at: now.toISOString() });
  return true;
}

async function studioImageReadWallet(env, email) {
  const key = studioImageCreditKey(email);
  let rawWallet = null;
  try {
    const raw = await env.CASHFLOW_KV.get(key);
    if (raw) rawWallet = JSON.parse(raw);
  } catch (_) {}

  let w = studioImageNormalizeWallet(rawWallet);
  const priorVersion = w.walletVersion;
  let changed = studioImageApplyV9Migration(w);
  if (studioImageApplyAnnualCreditsDue(w)) changed = true;
  if (rawWallet && priorVersion !== STUDIO_IMAGE_WALLET_VERSION && studioImageApplyV11TopUp(w)) changed = true;

  if (changed) return await studioImageWriteWallet(env, email, w);
  return w;
}

async function studioImageWriteWallet(env, email, wallet) {
  wallet.updatedAt = new Date().toISOString();
  wallet.walletVersion = STUDIO_IMAGE_WALLET_VERSION;
  wallet.ledger = Array.isArray(wallet.ledger) ? wallet.ledger.slice(0, 100) : [];
  await env.CASHFLOW_KV.put(studioImageCreditKey(email), JSON.stringify(wallet));
  return wallet;
}

function studioImageCreditsForCost(costUsd) {
  const c = Number(costUsd);
  if (!Number.isFinite(c) || c <= 0) return 1;
  return Math.max(1, Math.ceil((c - 1e-9) / STUDIO_IMAGE_CREDIT_VALUE_USD));
}

async function studioImageAddCredits(env, email, credits, meta = {}) {
  const qty = Math.max(0, Math.floor(Number(credits) || 0));
  if (!qty) throw new Error('Nombre de crédits invalide.');
  const w = await studioImageReadWallet(env, email);
  w.balance += qty;
  w.lifetimeAdded += qty;
  w.ledger.unshift({
    type: meta.type || 'credit',
    credits: qty,
    balanceAfter: w.balance,
    note: String(meta.note || '').slice(0, 300),
    pack: meta.pack || null,
    eventId: meta.eventId || null,
    at: new Date().toISOString()
  });
  return await studioImageWriteWallet(env, email, w);
}

async function studioImageGrantMonthlyMembershipPayment(env, email, paymentAt, eventId, meta = {}) {
  const w = await studioImageReadWallet(env, email);
  const when = paymentAt || new Date().toISOString();
  w.balance += STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
  w.lifetimeAdded += STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
  w.membership = {
    ...studioImageEmptyMembership(),
    ...w.membership,
    plan: 'monthly',
    active: true,
    startedAt: (w.membership && w.membership.plan === 'monthly' && w.membership.startedAt) ? w.membership.startedAt : when,
    lastPaymentAt: when,
    lastPaymentEventId: eventId || null,
    annualMonthsGranted: 0,
    annualMonthsTotal: 0,
    nextGrantAt: null,
    annualEndsAt: null,
    canceledAt: null
  };
  w.ledger.unshift({
    type: 'membership_monthly_payment_grant',
    plan: 'monthly',
    credits: STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH,
    balanceAfter: w.balance,
    eventId: eventId || null,
    note: 'Paiement mensuel Studio Prompt · 100 crédits',
    at: new Date().toISOString()
  });
  return await studioImageWriteWallet(env, email, w);
}

async function studioImageStartAnnualMembership(env, email, paymentAt, eventId) {
  const w = await studioImageReadWallet(env, email);
  const startAt = paymentAt || new Date().toISOString();

  // 1er versement sur 12 immédiatement après le paiement annuel.
  w.balance += STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
  w.lifetimeAdded += STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
  w.membership = {
    ...studioImageEmptyMembership(),
    plan: 'annual',
    active: true,
    startedAt: startAt,
    lastPaymentAt: startAt,
    lastPaymentEventId: eventId || null,
    annualMonthsGranted: 1,
    annualMonthsTotal: STUDIO_IMAGE_ANNUAL_GRANT_MONTHS,
    nextGrantAt: studioImageAddMonthsISO(startAt, 1),
    annualEndsAt: studioImageAddMonthsISO(startAt, 12),
    canceledAt: null
  };
  w.ledger.unshift({
    type: 'membership_annual_monthly_grant',
    plan: 'annual',
    credits: STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH,
    monthNumber: 1,
    balanceAfter: w.balance,
    eventId: eventId || null,
    note: 'Abonnement annuel Studio Prompt · mois 1/12',
    at: new Date().toISOString()
  });
  return await studioImageWriteWallet(env, email, w);
}

async function studioImageCancelMembership(env, email, expectedPlan, eventId) {
  const w = await studioImageReadWallet(env, email);
  if (!w.membership || !w.membership.plan) return w;
  if (expectedPlan && w.membership.plan !== expectedPlan) return w;
  w.membership.active = false;
  w.membership.canceledAt = new Date().toISOString();
  w.membership.nextGrantAt = null;
  w.ledger.unshift({
    type: 'membership_canceled',
    plan: w.membership.plan,
    eventId: eventId || null,
    note: 'Annulation/remboursement reçu de Systeme.io : futurs crédits d’adhésion arrêtés.',
    at: new Date().toISOString()
  });
  return await studioImageWriteWallet(env, email, w);
}

async function studioImageReserveUsage(env, email) {
  const w = await studioImageReadWallet(env, email);
  if (w.balance < 1) return { ok: false, wallet: w };
  w.balance -= 1;
  w.lifetimeSpent += 1;
  await studioImageWriteWallet(env, email, w);
  return { ok: true, wallet: w };
}

async function studioImageRefundReservedUsage(env, email, note) {
  const w = await studioImageReadWallet(env, email);
  w.balance += 1;
  w.lifetimeSpent = Math.max(0, w.lifetimeSpent - 1);
  w.ledger.unshift({ type: 'usage_refund', credits: 1, note: String(note || '').slice(0, 300), at: new Date().toISOString() });
  return await studioImageWriteWallet(env, email, w);
}

async function studioImageFinalizeCreditCharge(env, email, totalCredits, costUsd, meta = {}) {
  const charge = Math.max(1, Math.floor(Number(totalCredits) || 1));
  const extra = Math.max(0, charge - 1); // 1 crédit a déjà été réservé avant l'appel API.
  const w = await studioImageReadWallet(env, email);
  if (extra) {
    // Un coût réel n'est connu qu'après génération. Le solde interne peut donc
    // devenir légèrement négatif; les futurs crédits remettent d'abord ce solde à niveau.
    w.balance -= extra;
    w.lifetimeSpent += extra;
  }
  const c = Number(costUsd);
  if (Number.isFinite(c) && c > 0) w.lifetimeCostUsd += c;
  w.ledger.unshift({
    type: 'usage',
    credits: -charge,
    costUsd: Number.isFinite(c) ? c : null,
    model: meta.model || null,
    imageId: meta.imageId || null,
    mode: meta.mode || null,
    balanceAfter: w.balance,
    at: new Date().toISOString()
  });
  return await studioImageWriteWallet(env, email, w);
}

async function handleStudioImageCredits(request, env) {
  if (!env.CASHFLOW_KV) return json({ error: 'CASHFLOW_KV non configuré.' }, 500);
  let body = {};
  try { body = await request.json(); } catch (_) {}
  const token = studioImageExtractToken(request, body);
  const session = await getSessionOrNull(token, env);
  if (!session || !session.email) return json({ error: 'Session expirée.' }, 401);
  const w = await studioImageReadWallet(env, session.email);
  return json({
    success: true,
    credits: Math.max(0, Math.floor(w.balance)),
    monthlyAllowance: STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH,
    purchaseUrl: studioImagePurchaseUrl(env) || null
  });
}

async function handleAdminStudioImageCredits(request, env) {
  if (!await requireAdmin(request, env)) return json({ error: 'Non autorisé.' }, 401);
  let body = {};
  try { body = await request.json(); } catch (_) { return json({ error: 'Requête invalide.' }, 400); }
  const email = String(body.email || '').toLowerCase().trim();
  if (!email || !email.includes('@')) return json({ error: 'Courriel requis.' }, 400);
  const action = String(body.action || 'get').toLowerCase();
  let w = await studioImageReadWallet(env, email);
  if (action === 'add') {
    w = await studioImageAddCredits(env, email, body.credits, { type: 'admin_add', note: body.note || '' });
  } else if (action === 'set') {
    const qty = Math.max(0, Math.floor(Number(body.credits) || 0));
    const delta = qty - w.balance;
    w.balance = qty;
    if (delta > 0) w.lifetimeAdded += delta;
    w.ledger.unshift({ type: 'admin_set', credits: delta, balanceAfter: w.balance, note: String(body.note || '').slice(0, 300), at: new Date().toISOString() });
    w = await studioImageWriteWallet(env, email, w);
  } else if (action === 'subtract') {
    const qty = Math.max(0, Math.floor(Number(body.credits) || 0));
    w.balance -= qty;
    w.lifetimeSpent += qty;
    w.ledger.unshift({ type: 'admin_subtract', credits: -qty, balanceAfter: w.balance, note: String(body.note || '').slice(0, 300), at: new Date().toISOString() });
    w = await studioImageWriteWallet(env, email, w);
  } else if (action !== 'get') {
    return json({ error: 'Action invalide : get, add, set ou subtract.' }, 400);
  }
  return json({
    success: true,
    email,
    credits: w.balance,
    membership: w.membership || studioImageEmptyMembership(),
    lifetimeAdded: w.lifetimeAdded,
    lifetimeSpent: w.lifetimeSpent,
    lifetimeCostUsd: Number(w.lifetimeCostUsd.toFixed(6)),
    updatedAt: w.updatedAt,
    ledger: w.ledger
  });
}

function studioImageNormalizeSystemePayload(body) {
  const compact = JSON.stringify(body);
  let out = '';
  for (let i = 0; i < compact.length; i++) {
    const code = compact.charCodeAt(i);
    const ch = compact[i];
    if (ch === '/') { out += '\\/'; continue; }
    if (code > 0x7f) { out += '\\u' + code.toString(16).padStart(4, '0'); continue; }
    out += ch;
  }
  return out;
}

async function studioImageHmacSha256Hex(secret, normalizedPayload) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(normalizedPayload));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function studioImageSafeEqualHex(a, b) {
  const x = String(a || '').toLowerCase().trim();
  const y = String(b || '').toLowerCase().trim();
  if (!x || x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

function studioImageSystemePackFromPlan(plan, env) {
  const id = String(plan?.id ?? '').trim();
  const configured = [
    ['100', String(env.SYSTEME_IO_IMAGE_PLAN_100_ID || '').trim()],
    ['500', String(env.SYSTEME_IO_IMAGE_PLAN_500_ID || '').trim()],
    ['1000', String(env.SYSTEME_IO_IMAGE_PLAN_1000_ID || '').trim()]
  ];
  for (const [pack, configuredId] of configured) {
    if (configuredId && id && configuredId === id) return pack;
  }

  const label = `${plan?.name || ''} ${plan?.innerName || ''} ${plan?.inner_name || ''}`
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // Un abonnement renommé « 100 crédits par mois » ne doit pas être
  // confondu avec le pack ponctuel de 100 crédits. Les IDs de pack ci-dessus
  // restent prioritaires, et les prix/IDs Systeme.io existants sont conservés.
  const membershipIds = [env.SYSTEME_IO_STUDIO_MONTHLY_PLAN_ID, env.SYSTEME_IO_STUDIO_ANNUAL_PLAN_ID]
    .map(value => String(value || '').trim()).filter(Boolean);
  if ((id && membershipIds.includes(id)) || /(annuel|annual|12\s*mois|mensuel|monthly|par\s*mois)/i.test(label)) return '';
  const compactLabel = label.replace(/[\s\u00a0.,']/g, '');
  if (/1000/.test(compactLabel) && /credit/.test(label)) return '1000';
  if (/500/.test(compactLabel) && /credit/.test(label)) return '500';
  if (/100/.test(compactLabel) && /credit/.test(label)) return '100';
  return '';
}

function studioImageSystemeMembershipFromPlan(plan, env) {
  const id = String(plan?.id ?? '').trim();
  const monthlyId = String(env.SYSTEME_IO_STUDIO_MONTHLY_PLAN_ID || '').trim();
  const annualId = String(env.SYSTEME_IO_STUDIO_ANNUAL_PLAN_ID || '').trim();
  if (monthlyId && id && monthlyId === id) return 'monthly';
  if (annualId && id && annualId === id) return 'annual';

  const label = `${plan?.name || ''} ${plan?.innerName || ''} ${plan?.inner_name || ''}`
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (/(annuel|annual|12\s*mois)/i.test(label)) return 'annual';
  if (/(mensuel|monthly|par\s*mois)/i.test(label)) return 'monthly';

  // Secours pour les deux tarifs Studio Prompt validés : 69 $ mensuel / 497 $ annuel.
  const rawAmount = Number(plan?.direct_charge_amount ?? plan?.amount ?? plan?.price ?? NaN);
  if (Number.isFinite(rawAmount)) {
    if (rawAmount === 69 || rawAmount === 6900) return 'monthly';
    if (rawAmount === 497 || rawAmount === 49700) return 'annual';
  }
  return '';
}

function studioImageSystemePaymentAt(body, data, order) {
  const candidates = [order?.created_at, data?.created_at, body?.created_at];
  for (const value of candidates) {
    const d = new Date(value || '');
    if (Number.isFinite(d.getTime())) return d.toISOString();
  }
  return new Date().toISOString();
}

async function handleStudioImageCreditWebhook(request, env) {
  if (!env.CASHFLOW_KV) return json({ error: 'CASHFLOW_KV non configuré.' }, 500);

  const rawBody = await request.text();
  const webhookUrl = new URL(request.url);
  const urlKey = String(webhookUrl.searchParams.get('key') || '').trim();
  const signature = String(request.headers.get('X-Webhook-Signature') || '').trim();
  const hmacSecret = String(env.SYSTEME_IO_WEBHOOK_SECRET || env.STUDIO_IMAGE_CREDIT_WEBHOOK_SECRET || '').trim();

  let body = {};
  try { body = rawBody ? JSON.parse(rawBody) : {}; } catch (_) { return json({ error: 'Requête JSON invalide.' }, 400); }

  let verified = urlKey === SYSTEME_IO_IMAGE_WEBHOOK_URL_KEY;
  if (!verified && signature && hmacSecret) {
    const normalizedPayload = studioImageNormalizeSystemePayload(body);
    const expected = await studioImageHmacSha256Hex(hmacSecret, normalizedPayload);
    verified = studioImageSafeEqualHex(signature, expected);
  }
  if (!verified) return json({ error: 'Clé webhook Systeme.io invalide.' }, 401);

  const headerEvent = String(request.headers.get('X-Webhook-Event') || '').toUpperCase().trim();
  const legacyType = String(body.type || '').toLowerCase().trim();
  const isNewSale = ['SALE_NEW','NEW_SALE'].includes(headerEvent) || legacyType === 'customer.sale.completed';
  const isCanceled = ['SALE_CANCEL','SALE_CANCELED','SALE_CANCELLED','SALE_REFUNDED'].includes(headerEvent)
    || ['customer.sale.canceled','customer.sale.cancelled','customer.sale.refunded'].includes(legacyType);
  if (!isNewSale && !isCanceled) return json({ success: true, ignored: true, reason: 'Événement Systeme.io non utilisé par Studio Prompt Image.' });

  const data = body && body.data && typeof body.data === 'object' ? body.data : body;
  const customer = data.customer || body.customer || {};
  const plan = data.pricePlan || data.offer_price_plan || data.offerPricePlan || body.pricePlan || {};
  const order = data.order || body.order || {};
  const email = String(customer.email || '').toLowerCase().trim();
  const pack = studioImageSystemePackFromPlan(plan, env);
  const membershipPlan = studioImageSystemeMembershipFromPlan(plan, env);

  // Le webhook peut recevoir d'autres ventes Systeme.io : elles sont ignorées.
  if (!pack && !membershipPlan) return json({ success: true, ignored: true, reason: 'Plan non reconnu pour Studio Prompt Image.' });
  if (!email || !email.includes('@')) return json({ error: 'Courriel client absent de la vente Systeme.io.' }, 400);

  const messageId = String(request.headers.get('X-Webhook-Message-Id') || '').trim();
  const orderId = String(order.id || '').trim();
  const suffix = isCanceled ? ':cancel' : ':sale';
  const eventId = messageId || (orderId ? `systeme-order:${orderId}${suffix}` : '');
  if (!eventId) return json({ error: 'Identifiant de vente Systeme.io absent; impossible de protéger contre un double crédit.' }, 400);

  const eventKey = studioImageCreditEventKey(eventId);
  const already = await env.CASHFLOW_KV.get(eventKey);
  if (already) return json({ success: true, duplicate: true });

  if (isCanceled) {
    if (membershipPlan) {
      const w = await studioImageCancelMembership(env, email, membershipPlan, eventId);
      await env.CASHFLOW_KV.put(eventKey, JSON.stringify({ provider: 'systeme.io', event: 'canceled', email, membershipPlan, orderId: order.id ?? null, at: new Date().toISOString() }));
      return json({ success: true, membershipCanceled: membershipPlan, credits: Math.max(0, Math.floor(w.balance)) });
    }
    // Les remboursements de packs ne retirent pas automatiquement des crédits déjà consommés.
    // Ils restent visibles à l'admin pour traitement manuel, sans créer de solde incohérent.
    await env.CASHFLOW_KV.put(eventKey, JSON.stringify({ provider: 'systeme.io', event: 'pack_refund_seen', email, pack, orderId: order.id ?? null, at: new Date().toISOString() }));
    return json({ success: true, refundRecorded: true, pack });
  }

  const paymentAt = studioImageSystemePaymentAt(body, data, order);
  let w;
  let creditsAdded = 0;
  let eventType = '';

  if (pack) {
    creditsAdded = STUDIO_IMAGE_PACKS[pack];
    w = await studioImageAddCredits(env, email, creditsAdded, {
      type: 'purchase',
      note: 'Achat Systeme.io · Studio Prompt Image',
      pack,
      eventId
    });
    eventType = 'credit_pack';
  } else if (membershipPlan === 'monthly') {
    creditsAdded = STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
    w = await studioImageGrantMonthlyMembershipPayment(env, email, paymentAt, eventId);
    eventType = 'membership_monthly_payment';
  } else if (membershipPlan === 'annual') {
    creditsAdded = STUDIO_IMAGE_MEMBERSHIP_CREDITS_PER_MONTH;
    w = await studioImageStartAnnualMembership(env, email, paymentAt, eventId);
    eventType = 'membership_annual_start';
  }

  await env.CASHFLOW_KV.put(eventKey, JSON.stringify({
    provider: 'systeme.io',
    event: eventType,
    email,
    pack: pack || null,
    membershipPlan: membershipPlan || null,
    pricePlanId: plan?.id ?? null,
    orderId: order.id ?? null,
    creditsAdded,
    paymentAt,
    at: new Date().toISOString()
  }));

  return json({ success: true, event: eventType, creditsAdded, balance: Math.max(0, Math.floor(w.balance)) });
}

// Catalogue vidéo OpenRouter : aucune génération ni débit lors de la consultation.
// Le classement Standard est prudent : uniquement un tarif muet par seconde
// explicite et compatible avec le budget technique de 33 crédits pour 45 s.
// Les autres modèles sont Premium; si le tarif n'est pas vérifiable, le prix
// final reste à calculer. Les SKU internes et la clé API ne sortent jamais du Worker.
function studioVideoPublicModel(m) {
  const id = String(m?.id || '').trim();
  if (!id) return null;
  const video = (Array.isArray(m.output_modalities) ? m.output_modalities : []).find(x => x?.type === 'video');
  const params = video?.supported_parameters || {};
  const arr = (a, b) => Array.isArray(a) ? a : (Array.isArray(b) ? b : null);
  const durations = arr(m.supported_durations, params.duration?.values);
  const resolutions = arr(m.supported_resolutions, params.resolution?.values);
  const ratios = arr(m.supported_aspect_ratios, params.aspect_ratio?.values);
  const types = list => (Array.isArray(list) ? list : []).map(x => typeof x === 'string' ? x : x?.type).filter(Boolean);
  const mediaTypes = ['image', 'video', 'audio'];
  const requirements = types(m.required_input_modalities);
  const requiredMedia = [...new Set(requirements.filter(x => mediaTypes.includes(x)))];
  const acceptedMedia = [...new Set([...types(m.input_modalities).filter(x => mediaTypes.includes(x)), ...requiredMedia])];
  if (Array.isArray(m.supported_frame_images) && m.supported_frame_images.length && !acceptedMedia.includes('image')) acceptedMedia.push('image');
  // Les avatars HeyGen nécessitent un média source; si le catalogue ne fournit
  // pas ses champs normalisés, conserver au minimum le formulaire image/audio.
  if (/^heygen\//i.test(id)) {
    for (const type of ['image','audio']) if (!acceptedMedia.includes(type)) acceptedMedia.push(type);
    if (/avatar/i.test(id)) for (const type of ['image','audio']) if (!requiredMedia.includes(type)) requiredMedia.push(type);
  }
  const tasks = arr(m.supported_tasks, null);
  let incompatibility = '';
  if (ratios && !ratios.includes('9:16')) incompatibility = 'Format 9:16 non proposé';
  else if (requirements.some(x => x !== 'text' && !mediaTypes.includes(x))) incompatibility = 'Entrée non prise en charge';
  else if (tasks && !tasks.includes('generate')) incompatibility = 'Modèle réservé à l’édition ou à l’extension';
  const sku = m.pricing_skus || {};
  const raw = sku.duration_seconds_without_audio ?? (m.generate_audio === false ? sku.duration_seconds : undefined);
  const muteRate = typeof raw === 'string' || typeof raw === 'number' ? Number(raw) : NaN;
  const mutePriceKnown = Number.isFinite(muteRate) && muteRate >= 0;
  // Les SKU par token/image/vidéo ne sont jamais interprétés comme des tarifs par seconde.
  const standard = !requiredMedia.includes('audio') && !/^heygen\//i.test(id) && mutePriceKnown && muteRate * 45 <= 33 * STUDIO_IMAGE_CREDIT_VALUE_USD + 1e-9;
  return {
    id, name: String(m.name || id), tier: standard ? 'standard' : 'premium',
    baseCredits: standard ? 33 : 100,
    acceptedMedia: standard ? acceptedMedia.filter(x => x !== 'audio') : acceptedMedia,
    requiredMedia, durations, resolutions, ratios, incompatible: incompatibility,
    audio: m.generate_audio === true || params.generate_audio?.type === 'boolean'
  };
}

async function handleStudioVideoModels(request, env) {
  let body = {};
  try { body = await request.json(); } catch (_) {}
  const token = studioImageExtractToken(request, body);
  const session = await getSessionOrNull(token, env);
  if (!session || !session.email) return json({ error: 'Session expirée.' }, 401);
  const apiKey = studioImageOpenRouterKey(env);
  if (!apiKey) return json({ error: 'OpenRouter non configuré.' }, 503);
  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/videos/models', {
      headers: { Authorization: 'Bearer ' + apiKey, Accept: 'application/json' }
    });
    if (!upstream.ok) return json({ error: 'Catalogue vidéo OpenRouter indisponible.' }, 502);
    const result = await upstream.json();
    if (!Array.isArray(result.data)) return json({ error: 'Catalogue vidéo invalide.' }, 502);
    const models = result.data.map(nxVideoOptions).filter(Boolean).map(({plans,...model})=>model)
      .sort((a,b) => a.name.localeCompare(b.name));
    return json({ success: true, models });
  } catch (_) { return json({ error: 'Impossible de joindre OpenRouter.' }, 502); }
}

function studioImageOpenRouterKey(env) {
  return env.OPENROUTER_API_KEY || env.AI_API_KEY || '';
}

function studioImageModel(env) {
  return String(env.STUDIO_IMAGE_MODEL || 'openai/gpt-image-2.5-sunburst').trim();
}

function studioImageQuality(env) {
  const raw = String(env.STUDIO_IMAGE_QUALITY || '').toLowerCase().trim();
  if (!raw) return '';
  return ['auto','low','medium','high','xhigh','max'].includes(raw) ? raw : '';
}

function studioImageDailyLimit(env) {
  const raw = String(env.STUDIO_IMAGE_DAILY_LIMIT || '').trim();
  if (!raw) return null; // aucune limite choisie = aucune limite imposée
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1) return null;
  return Math.max(1, Math.min(100000, Math.floor(n)));
}

function studioImageAspectRatio(format) {
  // Valeurs réellement supportées par l'endpoint OpenRouter de Sunburst.
  // Compatibilité ascendante : un ancien client qui envoie 4:5 est ramené à 3:4,
  // car Sunburst/OpenRouter ne publie pas 4:5 dans ses paramètres supportés.
  const map = {
    '1:1': '1:1',
    '3:4': '3:4',
    '4:5': '3:4',
    '9:16': '9:16',
    '16:9': '16:9',
    '3:2': '3:2',
    '2:3': '2:3',
    '4:3': '4:3'
  };
  return map[String(format || '')] || '1:1';
}

function studioImageMimeFromDataUrl(dataUrl) {
  const m = String(dataUrl || '').match(/^data:(image\/(?:png|jpeg|webp));base64,/i);
  return m ? m[1].toLowerCase() : '';
}

function studioImageBytesFromBase64(b64) {
  const binary = atob(String(b64 || ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function studioImageExtension(mediaType) {
  const t = String(mediaType || '').toLowerCase();
  if (t.includes('jpeg') || t.includes('jpg')) return 'jpg';
  if (t.includes('webp')) return 'webp';
  return 'png';
}

function studioImageSafeText(value, max = 4000) {
  return String(value == null ? '' : value).replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

function studioImagePrompt(body) {
  const prompt = studioImageSafeText(body.prompt, 5000);
  const style = studioImageSafeText(body.visualStyle, 80);
  const mode = studioImageSafeText(body.mode, 30);
  const format = studioImageSafeText(body.format, 20);
  const extra = [];
  if (style) extra.push('Style visuel demandé : ' + style + '.');
  if (format) extra.push('Composition prévue pour un format ' + format + '.');
  if (mode === 'variation') {
    extra.push('Crée une variation fidèle de l’image de référence : conserve les éléments identitaires et structurants importants, tout en produisant une nouvelle version cohérente avec la demande.');
  } else if (mode === 'edit') {
    extra.push('Modifie l’image de référence selon la demande en préservant ce qui n’est pas explicitement demandé de changer.');
  }
  if (body.transparent) extra.push('Le fond doit être réellement transparent lorsque la composition le permet.');
  return [prompt, ...extra].filter(Boolean).join('\n\n');
}

function studioImageExtractToken(request, body, url) {
  const auth = request.headers.get('Authorization') || '';
  const m = auth.match(/^Bearer\s+(.+)$/i);
  if (m && m[1]) return m[1].trim();
  const univers = request.headers.get('X-Univers-Token');
  if (univers) return univers.trim();
  if (body && body.token) return String(body.token).trim();
  if (url && url.searchParams.get('token')) return String(url.searchParams.get('token')).trim();
  return '';
}

function studioImageDayKey() {
  return new Date().toISOString().slice(0, 10);
}

async function studioImageQuotaStatus(env, email) {
  const limit = studioImageDailyLimit(env);
  if (!limit) return { enabled: false, key: '', limit: null, used: 0, remaining: null };
  const key = `studio_image_quota:${String(email || '').toLowerCase()}:${studioImageDayKey()}`;
  let used = 0;
  try {
    const raw = await env.CASHFLOW_KV.get(key);
    used = Math.max(0, Number(raw || 0) || 0);
  } catch (_) {}
  return { enabled: true, key, limit, used, remaining: Math.max(0, limit - used) };
}

async function studioImageIncrementQuota(env, quota) {
  if (!quota || !quota.enabled || !quota.key) return;
  const used = quota.used + 1;
  await env.CASHFLOW_KV.put(quota.key, String(used), { expirationTtl: 60 * 60 * 48 });
}

function studioImageHistoryKey(email) {
  return `studio_image_history:${String(email || '').toLowerCase().trim()}`;
}

async function studioImageReadHistory(env, email) {
  try {
    const raw = await env.CASHFLOW_KV.get(studioImageHistoryKey(email));
    if (!raw) return [];
    const rows = JSON.parse(raw);
    return Array.isArray(rows) ? rows : [];
  } catch (_) { return []; }
}

async function studioImageWriteHistory(env, email, rows) {
  try {
    await env.CASHFLOW_KV.put(studioImageHistoryKey(email), JSON.stringify((rows || []).slice(0, 30)));
  } catch (_) {}
}

function studioImagePublicUrl(id, token) {
  return '/api/studio-image/file?id=' + encodeURIComponent(id) + '&token=' + encodeURIComponent(token);
}

async function handleStudioImageGenerate(request, env) {
  if (!env.CASHFLOW_KV) return json({ error: 'CASHFLOW_KV non configuré.' }, 500);

  let body = {};
  try { body = await request.json(); }
  catch (_) { return json({ error: 'Requête image invalide.' }, 400); }

  const token = studioImageExtractToken(request, body);
  const session = await getSessionOrNull(token, env);
  if (!session || !session.email) return json({ error: 'Session expirée.' }, 401);

  const prompt = studioImageSafeText(body.prompt, 5000);
  if (!prompt) return json({ error: 'Décris d’abord l’image à créer.' }, 400);

  const mode = ['create','edit','variation'].includes(String(body.mode)) ? String(body.mode) : 'create';
  const referenceImage = String(body.referenceImage || '');
  if ((mode === 'edit' || mode === 'variation') && !referenceImage) {
    return json({ error: 'Ajoute une image de référence pour modifier ou créer une variation.' }, 400);
  }

  if (referenceImage) {
    const mime = studioImageMimeFromDataUrl(referenceImage);
    if (!mime) return json({ error: 'Format de référence accepté : PNG, JPEG ou WEBP.' }, 400);
    const comma = referenceImage.indexOf(',');
    const b64len = comma >= 0 ? referenceImage.length - comma - 1 : 0;
    if ((b64len * 3 / 4) > 12 * 1024 * 1024) {
      return json({ error: 'Image de référence trop lourde : maximum 12 Mo.' }, 413);
    }
  }

  const quota = await studioImageQuotaStatus(env, session.email);
  if (quota.enabled && quota.remaining <= 0) {
    return json({ error: 'La limite quotidienne configurée pour ce compte a été atteinte.' }, 429);
  }

  // V9 : tous les droits d'usage sont des crédits dans un seul portefeuille.
  // Les 100 crédits mensuels/annuels et les packs achetés s'additionnent.
  const usageReservation = await studioImageReserveUsage(env, session.email);
  if (!usageReservation.ok) {
    return json({ error: 'Tu n’as plus de crédits Studio Prompt Image.', code: 'NO_IMAGE_CREDITS' }, 402);
  }

  const apiKey = studioImageOpenRouterKey(env);
  if (!apiKey) {
    await studioImageRefundReservedUsage(env, session.email, 'Clé OpenRouter absente');
    return json({ error: 'Clé OpenRouter absente du Worker.' }, 500);
  }

  // Le choix de modèle est explicite ; GPT conserve son fonctionnement historique.
  const imageChoice = String(body.imageModel || 'gpt');
  if (!['gpt','nano-banana-pro'].includes(imageChoice)) {
    await studioImageRefundReservedUsage(env, session.email, 'Modèle image inconnu');
    return json({error:'Modèle image non reconnu.'},400);
  }
  if (imageChoice === 'nano-banana-pro' && body.transparent) {
    await studioImageRefundReservedUsage(env, session.email, 'Transparence indisponible');
    return json({error:'Nano Banana Pro ne garantit pas un fond transparent. Décoche cette option.'},400);
  }
  const model = imageChoice === 'nano-banana-pro' ? 'google/gemini-3-pro-image' : studioImageModel(env);
  const quality = imageChoice === 'gpt' ? studioImageQuality(env) : '';
  const aspectRatio = studioImageAspectRatio(body.format);
  const finalPrompt = studioImagePrompt({ ...body, mode });

  const payload = {
    model,
    prompt: finalPrompt,
    n: 1,
    aspect_ratio: aspectRatio
  };
  if (quality) payload.quality = quality;
  if (body.transparent) payload.background = 'transparent';
  if (referenceImage) {
    payload.input_references = [{
      type: 'image_url',
      image_url: { url: referenceImage }
    }];
  }

  let resp;
  try {
    resp = await fetch('https://openrouter.ai/api/v1/images', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://systemeprompt.nyxia.top',
        'X-Title': 'NyXia — Studio Prompt Image'
      },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    await studioImageRefundReservedUsage(env, session.email, 'Connexion OpenRouter impossible');
    return json({ error: 'Connexion OpenRouter Image impossible : ' + (e.message || String(e)) }, 502);
  }

  const raw = await resp.text();
  let data = {};
  try { data = raw ? JSON.parse(raw) : {}; } catch (_) {}
  if (!resp.ok) {
    await studioImageRefundReservedUsage(env, session.email, 'Échec OpenRouter ' + resp.status);
    const detail = data?.error?.message || data?.error || raw || ('HTTP ' + resp.status);
    return json({ error: 'OpenRouter Image : ' + String(detail).slice(0, 700) }, resp.status === 401 ? 502 : resp.status);
  }

  const first = data && Array.isArray(data.data) ? data.data[0] : null;
  const b64 = first && first.b64_json ? first.b64_json : '';
  const mediaType = (first && first.media_type) || 'image/png';
  if (!b64) {
    await studioImageRefundReservedUsage(env, session.email, 'Aucune image retournée');
    return json({ error: 'OpenRouter n’a retourné aucune image exploitable.' }, 502);
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const bytes = studioImageBytesFromBase64(b64);
  const ext = studioImageExtension(mediaType);
  let imageUrl = `data:${mediaType};base64,${b64}`;
  let persisted = false;
  let objectKey = '';

  if (env.MEDIA_BUCKET) {
    objectKey = `studio-image/${String(session.email).toLowerCase().replace(/[^a-z0-9._-]/g,'_')}/${studioImageDayKey()}/${id}.${ext}`;
    try {
      await env.MEDIA_BUCKET.put(objectKey, bytes, {
        httpMetadata: { contentType: mediaType },
        customMetadata: {
          owner: String(session.email).slice(0, 120),
          mode,
          format: String(body.format || '1:1').slice(0, 20),
          createdAt,
          model: model.slice(0, 120)
        }
      });
      persisted = true;
      imageUrl = studioImagePublicUrl(id, token);
    } catch (_) {
      // Si R2 est indisponible, l'utilisateur reçoit quand même son image.
    }
  }

  if (persisted) {
    const history = await studioImageReadHistory(env, session.email);
    history.unshift({
      id,
      objectKey,
      mediaType,
      extension: ext,
      prompt: prompt.slice(0, 1200),
      mode,
      format: String(body.format || '1:1'),
      aspectRatio,
      visualStyle: String(body.visualStyle || ''),
      transparent: !!body.transparent,
      model,
      costUsd: Number.isFinite(Number(data?.usage?.cost)) ? Number(data.usage.cost) : null,
      createdAt
    });
    await studioImageWriteHistory(env, session.email, history);
  }

  await studioImageIncrementQuota(env, quota);

  const actualCostUsd = Number.isFinite(Number(data?.usage?.cost)) ? Number(data.usage.cost) : null;
  const creditsUsed = studioImageCreditsForCost(actualCostUsd);
  const creditWallet = await studioImageFinalizeCreditCharge(env, session.email, creditsUsed, actualCostUsd, { model, imageId: id, mode });

  // Le coût OpenRouter en dollars reste privé. Le client ne reçoit que son usage en crédits.
  return json({
    success: true,
    image: imageUrl,
    id,
    persisted,
    mediaType,
    creditsUsed,
    creditsRemaining: Math.max(0, Math.floor(creditWallet.balance))
  });
}

async function handleStudioImageHistory(request, env) {
  if (!env.CASHFLOW_KV) return json({ error: 'CASHFLOW_KV non configuré.' }, 500);
  let body = {};
  try { body = await request.json(); } catch (_) {}
  const token = studioImageExtractToken(request, body);
  const session = await getSessionOrNull(token, env);
  if (!session || !session.email) return json({ error: 'Session expirée.' }, 401);

  const rows = await studioImageReadHistory(env, session.email);
  const items = rows.filter(r => r && r.id && r.objectKey).slice(0, 30).map(r => ({
    id: r.id,
    prompt: r.prompt || '',
    mode: r.mode || 'create',
    format: r.format || '1:1',
    visualStyle: r.visualStyle || '',
    transparent: !!r.transparent,
    createdAt: r.createdAt || '',
    url: studioImagePublicUrl(r.id, token)
  }));
  return json({ success: true, items, persistent: !!env.MEDIA_BUCKET });
}

async function handleStudioImageFile(request, env, url) {
  if (!env.CASHFLOW_KV || !env.MEDIA_BUCKET) return new Response('Stockage image non configuré.', { status: 404 });
  const token = studioImageExtractToken(request, null, url);
  const session = await getSessionOrNull(token, env);
  if (!session || !session.email) return new Response('Non autorisé', { status: 401 });

  const id = String(url.searchParams.get('id') || '').trim();
  if (!id) return new Response('Image manquante.', { status: 400 });

  const history = await studioImageReadHistory(env, session.email);
  const item = history.find(r => r && r.id === id && r.objectKey);
  if (!item) return new Response('Image introuvable.', { status: 404 });

  const object = await env.MEDIA_BUCKET.get(item.objectKey);
  if (!object) return new Response('Image introuvable.', { status: 404 });

  const mediaType = item.mediaType || 'image/png';
  const ext = item.extension || studioImageExtension(mediaType);
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('Content-Type', headers.get('Content-Type') || mediaType);
  headers.set('Cache-Control', 'private, max-age=3600');
  headers.set('Content-Disposition', 'inline; filename="studio-prompt-image-' + id + '.' + ext + '"');
  return new Response(object.body, { headers });
}




const NYXIA_OPENAI_VOICES=new Set(['alloy','ash','ballad','coral','echo','fable','nova','onyx','sage','shimmer','verse','marin','cedar']);
const NYXIA_LEGACY_OPENAI_VOICES={eric:'echo',kael:'onyx',lena:'nova',selena:'shimmer',alex:'ash'};

async function nxPremiumRead(env,key){
  if(!env.CASHFLOW_KV)return null;
  try{const raw=await env.CASHFLOW_KV.get('nyxia:personnage-profil:'+String(key).toLowerCase());return raw?JSON.parse(raw):null}catch(_){return null}
}
const NX_PREMIUM_FIELDS=['name','visibleRole','sub','shortDescription','biography','mission','prompt','systemPrompt','personality','values','tone','languageStyle','favoriteExpressions','avoidExpressions','expertise','skills','methods','teachingStyle','ethics','limits','canDo','cannotDo','welcomeMessage','greeting','suggestions','image','welcomeVideo','voiceName','voiceId','modelPrimary','modelFallback','vectorNamespace','resources'];
function nxPremiumMerge(base,profile){
  const a={...base};if(!profile)return a;
  for(const k of NX_PREMIUM_FIELDS)if(Object.prototype.hasOwnProperty.call(profile,k)){
    if(k==='voiceId'&&!String(profile[k]||'').trim())continue;
    a[k]=profile[k];
  }
  if(Object.prototype.hasOwnProperty.call(profile,'visibleRole'))a.sub=profile.visibleRole;
  if(Object.prototype.hasOwnProperty.call(profile,'welcomeMessage'))a.greeting=profile.welcomeMessage;
  if(Object.prototype.hasOwnProperty.call(profile,'mission'))a.prompt=profile.mission;
  return a;
}
async function nxPremiumAgent(env,key,base){return nxPremiumMerge(base,await nxPremiumRead(env,key))}
function nxPremiumInstructions(p){
  if(!p)return '';
  const labels={name:'Nom',visibleRole:'Rôle',biography:'Biographie',mission:'Mission',systemPrompt:'Instructions du personnage',personality:'Personnalité',values:'Valeurs',tone:'Ton',languageStyle:'Langage',favoriteExpressions:'Expressions favorites',avoidExpressions:'Expressions à éviter',expertise:'Expertise',skills:'Compétences',methods:'Méthodes',teachingStyle:'Pédagogie',ethics:'Éthique',limits:'Limites',canDo:'Peut faire',cannotDo:'Ne doit pas faire'};
  return Object.entries(labels).filter(([k])=>typeof p[k]==='string'&&p[k].trim()).map(([k,label])=>label+' : '+p[k]).join('\n');
}
async function nxPremiumPrompt(env,key,base){
  const p=await nxPremiumRead(env,key);if(!p)return base;
  return base+'\n\nFICHE PREMIUM ACTUELLE : les éléments suivants remplacent les anciennes descriptions de ce personnage. Conserve les règles techniques du portail.\n'+nxPremiumInstructions(p);
}

const NX_PREMIUM_KEYS=()=>Object.keys(SYSTEM_PROMPTS);
const NX_PREMIUM_HYDRATE="if(data&&data.valid&&data.premiumProfiles){\n  Object.keys(data.premiumProfiles).forEach(function(key){\n    var p=data.premiumProfiles[key];\n    if(typeof ALPHA_INFO!=='undefined'&&ALPHA_INFO&&ALPHA_INFO[key])Object.assign(ALPHA_INFO[key],p);\n    if(typeof AGENT_IMAGES!=='undefined'&&AGENT_IMAGES&&Object.prototype.hasOwnProperty.call(p,'image'))AGENT_IMAGES[key]=p.image;\n    if(typeof AGENT_WELCOME_VIDEO!=='undefined'&&AGENT_WELCOME_VIDEO&&Object.prototype.hasOwnProperty.call(p,'welcomeVideo'))AGENT_WELCOME_VIDEO[key]=p.welcomeVideo;\n    if(typeof AGENT_SUGGESTIONS!=='undefined'&&AGENT_SUGGESTIONS&&Array.isArray(p.suggestions))AGENT_SUGGESTIONS[key]=p.suggestions;\n    if(typeof PORTAL_AGENT_META!=='undefined'&&PORTAL_AGENT_META&&PORTAL_AGENT_META[key])Object.assign(PORTAL_AGENT_META[key],p);\n    if(typeof PORTAL_AGENT!=='undefined'&&PORTAL_AGENT&&typeof _currentAgent!=='undefined'&&_currentAgent===key)Object.assign(PORTAL_AGENT,p);\n  });\n}\n";
async function nxPremiumPresentation(env,keys){
  const result={};
  await Promise.all(keys.map(async key=>{
    const p=await nxPremiumRead(env,key);if(!p)return;
    const pub={};
    for(const k of ['name','sub','image','welcomeVideo','greeting','suggestions'])if(Object.prototype.hasOwnProperty.call(p,k))pub[k]=p[k];
    if(Object.prototype.hasOwnProperty.call(p,'visibleRole'))pub.sub=p.visibleRole;
    if(Object.prototype.hasOwnProperty.call(p,'welcomeMessage'))pub.greeting=p.welcomeMessage;
    result[key]=pub;
  }));
  return result;
}
function nxPremiumHydrateSource(text){
  if(!text.includes('/api/check-auth')||text.includes('data.premiumProfiles'))return text;
  const injection=NX_PREMIUM_HYDRATE;
  return text.replace(/\.then\(\s*function\s*\(\s*data\s*\)\s*\{/g,match=>match+'\n'+injection+'\n')
    .replace(/\.then\(\s*data\s*=>\s*\{/g,match=>match+'\n'+injection+'\n');
}
const nyxBookingOriginalWorker = {
  async fetch(request,env,ctx){
    const flow=await nxFormationFlowApi(request,env,ctx);if(flow)return flow;const live=await nxLiveApi(request,env,ctx);if(live)return live;
    const response=await nxOriginalWorker.fetch(request,env,ctx);
    const path=new URL(request.url).pathname;
    if(path==='/api/check-auth'&&response.ok){
      let data;try{data=await response.clone().json()}catch(_){return response}
      if(data.valid){
        data.premiumProfiles=await nxPremiumPresentation(env,NX_PREMIUM_KEYS());
        const headers=new Headers(response.headers);headers.delete('Content-Length');headers.delete('ETag');headers.set('Cache-Control','no-store');
        return new Response(JSON.stringify(data),{status:response.status,headers});
      }
      return response;
    }
    const type=response.headers.get('Content-Type')||'';
    if(response.ok&&request.method==='GET'&&(type.includes('text/html')||type.includes('javascript'))&&
      !/\/(login|index|premiere-connexion|mot-de-passe)/.test(path)){
      const original=await response.clone().text(),updated=nxPremiumHydrateSource(original);
      if(updated!==original){
        const headers=new Headers(response.headers);headers.delete('Content-Length');headers.delete('ETag');headers.set('Cache-Control','no-store');
        return new Response(updated,{status:response.status,headers});
      }
    }
    return response;
  }
};


// Liaison commune de l’index aux réservations : aucun écran ni formulaire ajouté.
export default {
  ...nyxBookingOriginalWorker,
  async fetch(request,env,ctx){
    const page=new URL(request.url).pathname.replace(/\/+$/,'')||'/';
    const index=request.method==='GET'&&['/','/index','/index.html'].includes(page);
    let input=request;
    if(index){const h=new Headers(request.headers);h.delete('If-None-Match');h.delete('If-Modified-Since');input=new Request(request,{headers:h});}
    const response=await nyxBookingOriginalWorker.fetch(input,env,ctx);
    if(!index||!response.ok||!(response.headers.get('Content-Type')||'').includes('text/html'))return response;
    const text=await response.clone().text();
    if(text.includes('/closer/booking-bridge.js'))return response;
    const position=text.toLowerCase().lastIndexOf('</body>');
    if(position<0)return response;
    const tag='<script src="https://univers.nyxia.top/closer/booking-bridge.js" data-nyxia-portal defer></script>\n';
    const html=text.slice(0,position)+tag+text.slice(position),headers=new Headers(response.headers);
    headers.delete('Content-Length');headers.delete('ETag');
    return new Response(html,{status:response.status,headers});
  }
};

const NX_LIVE_PORTAL=env=>portalSlug(env);
async function NX_LIVE_OPEN(env,s,agent,id){const fs=await listFormations(env,agent);if(!fs.some(f=>f.id===id))return null;return runFormationControlTurn(env,s,agent,'reprendre ma formation',id)}
async function nxLiveApi(request,env,ctx){
 const u=new URL(request.url);if(!['/api/personnage/live','/api/personnage/formation/open'].includes(u.pathname))return null;
 const b=request.method==='POST'?await request.clone().json().catch(()=>({})):{};
 const token=String(b.token||u.searchParams.get('token')||''),agent=String(b.agent||u.searchParams.get('agent')||'').toLowerCase();
 if(!NX_PREMIUM_KEYS().includes(agent))return json({error:'Personnage non disponible.'},403);
 const check=await nxOriginalWorker.fetch(new Request(new URL('/api/check-auth',request.url),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token})}),env,ctx);
 let auth;try{auth=await check.json()}catch(_){return json({error:'Session expirée.'},401)}
 if(!auth.valid)return json({error:'Session expirée.'},401);
 if(typeof requireEricAccess==='function'&&agent==='eric'){const blocked=await requireEricAccess(env,auth);if(blocked)return blocked;}
 const raw=await nxPremiumRead(env,agent),p=raw||{};
 const portal=NX_LIVE_PORTAL(env);
 const allowed=(p.formationTriggers||[]).filter(t=>t.active!==false&&String(t.key||'').startsWith('formation:'+portal+':'+agent+':'));
 if(u.pathname==='/api/personnage/live'){
   const pub={};for(const k of ['name','sub','image','welcomeVideo','greeting','suggestions','resources'])if(Object.prototype.hasOwnProperty.call(p,k))pub[k]=p[k];
   if(Object.prototype.hasOwnProperty.call(p,'visibleRole'))pub.sub=p.visibleRole;
   if(Object.prototype.hasOwnProperty.call(p,'welcomeMessage'))pub.greeting=p.welcomeMessage;
   pub.formationTriggers=allowed;
   return new Response(JSON.stringify({profile:pub}),{headers:{'Content-Type':'application/json','Cache-Control':'private, no-store'}});
 }
 const t=allowed.find(t=>t.key===b.key);if(!t)return json({error:'Formation non disponible pour ce personnage.'},403);
 const id=t.key.split(':').slice(3).join(':'),s={email:auth.email,firstname:auth.firstname||auth.first_name||auth.userName||''};
 const result=await NX_LIVE_OPEN(env,s,agent,id);
 return result?json(result):json({error:'Formation introuvable.'},404);
}

async function NX_FLOW_LIST(env,s,agent){const fs=await listFormations(env,agent),all=await getFormationProgress(env,s.email);return fs.map(f=>{const p=all[f.id],mods=normalizeFormationModules(f);return{id:f.id,titre:f.titre,hasProgress:!!p,status:p&&mods.length&&mods.every(m=>(p.completed||[]).includes(m.id))?'completed':'active'}})}
async function NX_FLOW_TURN(env,s,agent,id,advance,mode){let target=env;if(mode==='review'){const kv=env.CASHFLOW_KV,key=formationProgressKey(s.email),review=key+':review:'+agent;target={...env,CASHFLOW_KV:{get:(k,...args)=>kv.get(k===key?review:k,...args),put:(k,...args)=>kv.put(k===key?review:k,...args),list:(...args)=>kv.list(...args)}}}const result=await runFormationControlTurn(target,s,agent,advance?'suite':'reprendre ma formation',id);if(result&&mode==='review'){result.review=true;if(result.formationDone){delete result.formationDone;result.reviewDone=true}}return result}
async function nxResetFormationReview(env,s,agent,id){const key=formationProgressKey(s.email)+':review:'+agent;let all={};try{all=JSON.parse(await env.CASHFLOW_KV.get(key)||'{}')}catch(_){}delete all[id];await env.CASHFLOW_KV.put(key,JSON.stringify(all))}
async function nxFormationFlowApi(request,env,ctx){
 const u=new URL(request.url);if(u.pathname!=='/api/personnage/formation')return null;
 const b=await request.clone().json().catch(()=>({})),agent=String(b.agent||'').toLowerCase();
 if(!NX_PREMIUM_KEYS().includes(agent))return json({error:'Personnage non disponible.'},403);
 const check=await nxOriginalWorker.fetch(new Request(new URL('/api/check-auth',request.url),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:b.token||''})}),env,ctx);
 const auth=await check.json().catch(()=>({}));if(!auth.valid)return json({error:'Session expirée.'},401);
 if(typeof requireEricAccess==='function'&&agent==='eric'){const blocked=await requireEricAccess(env,auth);if(blocked)return blocked}
 const s={...auth,firstname:auth.firstname||auth.first_name||''};
 const list=await NX_FLOW_LIST(env,s,agent);
 if(b.action==='list')return json({formations:list});
 const selected=list.find(f=>f.id===b.formationId)||(!b.formationId?list.find(f=>f.status!=='locked'&&f.status!=='completed'):null);
 if(!selected)return json({error:'Formation introuvable.'},404);
 if(selected.status==='locked')return json({error:'Cette formation n’est pas encore débloquée.'},403);
 if(b.action==='restart')await nxResetFormationReview(env,s,agent,selected.id);
 const result=await NX_FLOW_TURN(env,s,agent,selected.id,b.action==='advance',b.action==='restart'||selected.status==='completed'?'review':b.mode||'');
 if(!result)return json({error:'Formation introuvable.'},404);
 result.content=String(result.content||'').replace(/\n\n— [^\n]*(?:[«“]suite[»”]|dis [«“]suite[»”])[^\n]*\s*$/i,'');
 return json({...result,formationId:result.formationId||selected.id});
}


// Plafond commun des réponses : 32 000 tokens et trois prolongations maximum.
async function nxChatCompletionFetch(url, options) {
  const payload = JSON.parse(options.body);
  payload.max_tokens = 32000;
  delete payload.max_completion_tokens;
  let response = await fetch(url, {...options, body: JSON.stringify(payload)});
  if (!response.ok || payload.stream) return response;
  let data;
  try { data = await response.clone().json(); } catch (_) { return response; }
  const first = data.choices?.[0];
  if (!first || typeof first.message?.content !== 'string') return response;
  let content = first.message.content;
  let finish = first.finish_reason;
  const messages = [...(payload.messages || [])];
  const incomplete = text => {
    if (typeof looksTruncated === 'function') return looksTruncated(text);
    return false;
  };
  for (let count = 0; count < 3 && content && (finish === 'length' || incomplete(content)); count++) {
    messages.push({role: 'assistant', content: count ? data.choices[0].message.content : content});
    messages.push({role: 'user', content: "Continue exactement où tu t'es arrêté, sans répéter le texte précédent, et termine ta réponse."});
    let next;
    try { next = await fetch(url, {...options, body: JSON.stringify({...payload, messages})}); }
    catch (_) { break; }
    if (!next.ok) break;
    let part;
    try { part = await next.json(); } catch (_) { break; }
    const piece = part.choices?.[0]?.message?.content;
    if (typeof piece !== 'string' || !piece) break;
    content += piece;
    data = part;
    finish = part.choices[0].finish_reason;
  }
  const result = {...data, choices: [{...first, finish_reason: finish, message: {...first.message, content}}, ...(data.choices || []).slice(1)]};
  const headers = new Headers(response.headers);
  headers.delete('content-length'); headers.delete('content-encoding');
  headers.set('content-type', 'application/json');
  return new Response(JSON.stringify(result), {status: response.status, headers});
}


// Studio vidéo : devis, tâches OpenRouter, fichiers privés R2 et publication Stream.
const nxVideoLocks = new Map();
const nxVideoKey = id => 'studio_video_job:' + id;
const nxVideoBucket = env => env.MEDIA_BUCKET || env.VIDEO_BUCKET || env.R2_BUCKET;
const nxVideoId = id => /^[a-f0-9-]{36}$/.test(String(id || ''));
async function nxVideoLock(key, fn) {
  const previous = nxVideoLocks.get(key) || Promise.resolve();
  const next = previous.catch(()=>{}).then(fn);
  nxVideoLocks.set(key,next);
  try { return await next; } finally { if(nxVideoLocks.get(key)===next) nxVideoLocks.delete(key); }
}
async function nxVideoGet(env,key) { const raw=await env.CASHFLOW_KV.get(key); return raw?JSON.parse(raw):null; }
async function nxVideoSave(env,j) {
  // KV limite les écritures sur une même clé à une par seconde.
  const delay=Math.max(0,1100-(Date.now()-Number(j.lastSavedAt||0)));
  if(delay)await new Promise(r=>setTimeout(r,delay));
  j.lastSavedAt=Date.now();
  await env.CASHFLOW_KV.put(nxVideoKey(j.id),JSON.stringify(j),{expirationTtl:604800});
}
function nxVideoErr(message,status=400) { const e=new Error(message);e.status=status;throw e; }
async function nxVideoCatalog(env) {
  const r=await fetch('https://openrouter.ai/api/v1/videos/models',{headers:{Authorization:'Bearer '+studioImageOpenRouterKey(env)}});
  if(!r.ok) nxVideoErr('Catalogue momentanément indisponible.',502);
  const d=await r.json(); return Array.isArray(d.data)?d.data:[];
}
function nxVideoRate(m,res,audio) {
  const sku=m.pricing_skus||{};
  const mode=audio?'with_audio':'without_audio';
  const keys=['duration_seconds_'+mode+'_'+res,'duration_seconds_'+res+'_'+mode,'duration_seconds_'+mode,'duration_seconds_'+res,'duration_seconds','cents_per_second_output'];
  for(const k of keys) if(Object.hasOwn(sku,k) && Number.isFinite(Number(sku[k])) && Number(sku[k])>0) {
    // Les coûts par token, par référence et les SKU inconnus ne sont pas extrapolés.
    const extras=Object.keys(sku).filter(x=>!/^duration_seconds(?:_|$)/.test(x)&&!['cents_per_second_output','minimum_cents_per_generation','cents_per_image_input'].includes(x));
    if(extras.length) return null;
    return Number(sku[k])/(k.startsWith('cents_')?100:1);
  }
  return null;
}
function nxVideoOptions(m) {
  const p=studioVideoPublicModel(m); if(!p||p.incompatible||!p.ratios?.includes('9:16'))return null;
  const d=(p.durations||[]).map(Number).filter(n=>Number.isInteger(n)&&n>0&&n<=45);
  const res=(p.resolutions||[]).filter(x=>typeof x==='string');
  if(!d.length||!res.length)return null;
  const standard=p.tier==='standard';
  if(!standard&&!p.audio&&!p.requiredMedia.includes('audio'))return null;
  const usable=res.filter(r=>nxVideoRate(m,r,!standard)!==null);
  if(!usable.length)return null;
  const plans={0:[]};
  for(let n=1;n<=45;n++)for(const v of [...d].sort((a,b)=>b-a))if(plans[n-v]&&( !plans[n]||plans[n].length>plans[n-v].length+1))plans[n]=[...plans[n-v],v];
  // Les références vidéo/audio ne sont pas répétées sur plusieurs générations.
  const lengths=Object.keys(plans).map(Number).filter(n=>n>0&&(d.includes(n)||(!p.requiredMedia.includes('audio')&&!p.requiredMedia.includes('video'))));
  return {...p,resolutions:usable,durations:lengths,plans};
}
async function nxVideoWalletChange(env,j,refund=false) {
  return nxVideoLock('wallet:'+j.email,async()=>{
    const w=await studioImageReadWallet(env,j.email);
    const eventId='video:'+j.id+(refund?':refund':':reserve');
    if(w.ledger.some(x=>x.eventId===eventId))return w.balance;
    if(refund && !w.ledger.some(x=>x.eventId==='video:'+j.id+':reserve'))return w.balance;
    if(!refund&&w.balance<j.credits)nxVideoErr('Crédits insuffisants. Rechargez votre portefeuille.',402);
    const delta=refund?j.credits:-j.credits;
    w.balance+=delta;w.lifetimeSpent=Math.max(0,(w.lifetimeSpent||0)-delta);
    w.ledger.unshift({type:refund?'video_refund':'video_reservation',eventId,credits:delta,balanceAfter:w.balance,at:new Date().toISOString()});
    await studioImageWriteWallet(env,j.email,w);return w.balance;
  });
}
async function nxVideoFail(env,j) {
  await nxVideoWalletChange(env,j,true);j.state='failed';await nxVideoSave(env,j);
}
// Ne pas bloquer les redirections régionales valides d'OpenRouter.
// Le jeton n'est envoyé qu'aux origines OpenRouter autorisées.
function nxVideoOpenRouterUrl(raw,base) {
  const u=new URL(raw,base);
  if(u.protocol!=='https:'||u.username||u.password||u.port||!['openrouter.ai','us.openrouter.ai','eu.openrouter.ai','www.openrouter.ai','api.openrouter.ai'].includes(u.hostname))
    throw new Error('Origine OpenRouter non autorisée.');
  return u;
}
async function nxVideoPoll(raw,key) {
  let u=nxVideoOpenRouterUrl(raw);
  for(let i=0;i<5;i++){
    const r=await fetch(u.href,{method:'GET',headers:{Authorization:'Bearer '+key,Accept:'application/json'},redirect:'manual'});
    if([301,302,303,307,308].includes(r.status)){
      const location=r.headers.get('Location');
      if(!location)throw new Error('Redirection de suivi sans destination.');
      u=nxVideoOpenRouterUrl(location,u.href);continue;
    }
    if(!r.ok){
      console.warn('Studio vidéo - suivi OpenRouter',{status:r.status,origin:u.hostname});
      if(r.status===401||r.status===403)nxVideoErr('Accès au suivi vidéo refusé par le fournisseur ('+r.status+'). La tâche existante est conservée.',502);
      if(r.status===404||r.status===410)nxVideoErr('Le fournisseur ne retrouve pas cette tâche ('+r.status+'). Aucune nouvelle génération n’a été envoyée.',502);
      if(r.status===429||r.status>=500)nxVideoErr('Suivi du fournisseur momentanément indisponible ('+r.status+').',503);
      nxVideoErr('Réponse de suivi indisponible ('+r.status+').',502);
    }
    try{return await r.json();}catch(_){throw new Error('La réponse de suivi n’est pas au format JSON.');}
  }
  throw new Error('Trop de redirections du suivi.');
}
async function nxVideoAdvance(env,j) {
  if(j.state!=='running')return;
  let stage='Démarrage de la génération';
  try {
  const key=studioImageOpenRouterKey(env), headers={Authorization:'Bearer '+key, 'Content-Type':'application/json'};
  const clip=j.clips.find(c=>!c.stored);
  if(!clip){j.state='render';await nxVideoSave(env,j);return;}
  if(!clip.id){
    let r;
    try{r=await fetch('https://openrouter.ai/api/v1/videos',{method:'POST',headers:{...headers,'Idempotency-Key':j.id+'-'+clip.index},body:JSON.stringify(clip.payload)});}catch(_){return;}
    if(!r.ok){if(r.status>=400&&r.status<500&&![409,429].includes(r.status))await nxVideoFail(env,j);return;}
    const d=await r.json();if(!d.id)return;
    clip.id=d.id;
    try{clip.pollingUrl=nxVideoOpenRouterUrl(d.polling_url).href;}catch(_){}
    await nxVideoSave(env,j);return;
  }
  stage='Vérification de la génération';
  const d=await nxVideoPoll(clip.pollingUrl||'https://openrouter.ai/api/v1/videos/'+encodeURIComponent(clip.id),key);
  if(['failed','cancelled','canceled','error','expired'].includes(d.status)){await nxVideoFail(env,j);return;}
  if(!['completed','succeeded'].includes(d.status))return;
  stage='Récupération de la séquence';
  let u=d.unsigned_urls?.[0], signed=false;
  if(!u){u=d.urls?.[0];signed=true;}
  if(!u)return;
  const target=new URL(u);
  if(target.protocol!=='https:')return;
  if(!signed&&!/(^|\.)openrouter\.ai$/.test(target.hostname))return;
  let v,download=target;
  for(let i=0;i<5;i++){
    let authorized=false;
    if(!signed){try{nxVideoOpenRouterUrl(download.href);authorized=true;}catch(_){}}
    v=await fetch(download.href,{headers:authorized?{Authorization:'Bearer '+key}:{},redirect:'manual'});
    if(![301,302,303,307,308].includes(v.status))break;
    const location=v.headers.get('Location');
    if(!location)throw new Error('Redirection de téléchargement sans destination.');
    if(v.body)await v.body.cancel();
    download=new URL(location,download);
    if(download.protocol!=='https:'||download.username||download.password)throw new Error('Destination vidéo non autorisée.');
  }
  if(!v?.ok||!v.body)nxVideoErr('Téléchargement de la séquence indisponible ('+(v?.status||0)+').',503);
  stage='Enregistrement de la séquence';
  // R2 exige une taille connue pour les flux. Un téléchargement de séquence
  // peut être chunked : écrire les octets plutôt que le flux distant.
  const bytes=await v.arrayBuffer();
  await nxVideoBucket(env).put('studio-video/'+j.id+'/clip-'+clip.index+'.mp4',bytes,{httpMetadata:{contentType:'video/mp4'}});
  clip.stored=true;clip.cost=Number(d.usage?.cost)||0;
  if(j.clips.every(c=>c.stored))j.state='render';
  stage='Enregistrement de la progression';
  await nxVideoSave(env,j);
  } catch(e) {
    console.error('Studio vidéo - '+stage, {name:e.name,message:String(e.message||'').replace(/https?:\/\/\S+/g,'[url]').slice(0,180)});
    if(e.status)throw e;
    nxVideoErr(stage+' momentanément indisponible. Reprenez la même vidéo.',502);
  }
}
function nxVideoPublic(j) {
  return {success:true,id:j.id,state:j.state,credits:j.credits,duration:j.duration,completed:j.clips?.filter(c=>c.stored).length||0,total:j.clips?.length||0,caption:j.caption,tier:j.tier,streamUid:j.streamUid||null,streamStatus:j.streamStatus||null,mediaUrl:j.state==='done'?j.finalUrl:null};
}
async function nxVideoR2Response(request,env,key) {
  const bucket=nxVideoBucket(env);if(!bucket)return new Response('Stockage indisponible.',{status:503});
  const range=request.headers.get('Range');
  const obj=await bucket.get(key,range?{range:request.headers}:{});
  if(!obj)return new Response('Média introuvable.',{status:404});
  const h=new Headers({'Content-Type':obj.httpMetadata?.contentType||'video/mp4','Cache-Control':'private, no-store','Accept-Ranges':'bytes'});
  if(obj.range&&typeof obj.range.offset==='number'){h.set('Content-Range','bytes '+obj.range.offset+'-'+(obj.range.offset+obj.range.length-1)+'/'+obj.size);h.set('Content-Length',String(obj.range.length));}
  else h.set('Content-Length',String(obj.size));
  return new Response(obj.body,{status:obj.range&&range?206:200,headers:h});
}
async function nxVideoRoute(request,env,path) {
  try{
    const url=new URL(request.url),op=path.split('/').pop();
    if(op==='media'&&request.method==='GET'){
      const id=url.searchParams.get('id');if(!nxVideoId(id))return new Response('Introuvable',{status:404});
      const meta=await nxVideoGet(env,'studio_video_media:'+id);
      if(!meta||meta.expires<Date.now())return new Response('Introuvable',{status:404});
      return nxVideoR2Response(request,env,meta.key);
    }
    if(request.method!=='POST')return json({error:'Méthode non autorisée.'},405);
    const multipart=op==='upload'||op==='finish';
    const body=multipart?await request.formData():await request.json();
    const get=k=>multipart?body.get(k):body[k];
    const session=await getSessionOrNull(studioImageExtractToken(request,{token:get('token')}),env);
    if(!session?.email)nxVideoErr('Session expirée.',401);
    const email=session.email.toLowerCase();
    if(!nxVideoBucket(env))nxVideoErr('Stockage vidéo momentanément indisponible.',503);
    if(op==='upload'){
      const file=get('file');if(!file||typeof file.arrayBuffer!=='function'||! /^(image|video|audio)\//.test(file.type)||file.size>20*1024*1024)nxVideoErr('Média invalide (maximum 20 Mo).');
      const id=crypto.randomUUID(),key='studio-video/reference/'+id;
      await nxVideoBucket(env).put(key,await file.arrayBuffer(),{httpMetadata:{contentType:file.type}});
      await env.CASHFLOW_KV.put('studio_video_media:'+id,JSON.stringify({email,key,type:file.type.split('/')[0],expires:Date.now()+86400000}),{expirationTtl:86400});
      return json({success:true,id});
    }
    if(op==='quote'){
      const model=(await nxVideoCatalog(env)).find(m=>m.id===get('model')),p=model&&nxVideoOptions(model);
      if(!p)nxVideoErr('Ce modèle n’est plus disponible.');
      // Le format commercial est fixe : vertical 9:16, au plus 45 secondes.
      // Aucun réglage de durée ou de résolution n'est demandé au client.
      const hasTimedReference=Boolean(get('refs')?.audio||get('refs')?.video);
      const durations=hasTimedReference?p.durations.filter(n=>p.plans[n]?.length===1):p.durations;
      if(!durations.length)nxVideoErr('Configuration indisponible.');
      const duration=Math.max(...durations);
      const resolution=p.resolutions.find(r=>r.toLowerCase()==='720p'||r==='720x1280')||p.resolutions[0];
      const refs=get('refs')||{},input_references=[],frame_images=[];
      for(const t of ['image','video','audio']){
        if(!refs[t]){if(p.requiredMedia.includes(t))nxVideoErr('Média requis manquant.');continue;}
        if(!p.acceptedMedia.includes(t)||!nxVideoId(refs[t]))nxVideoErr('Média non compatible.');
        const meta=await nxVideoGet(env,'studio_video_media:'+refs[t]);if(!meta||meta.email!==email||meta.type!==t||meta.expires<Date.now())nxVideoErr('Média invalide.');
        const link=url.origin+'/api/video-seo/media?id='+refs[t];
        if(t==='image'&&model.supported_frame_images?.includes('first_frame')&&!refs.audio&&!refs.video)frame_images.push({type:'image_url',image_url:{url:link},frame_type:'first_frame'});
        else input_references.push({type:t+'_url',[t+'_url']:{url:link}});
      }
      const topic=studioImageSafeText(get('topic'),300),city=studioImageSafeText(get('city'),100),cta=studioImageSafeText(get('cta'),200);
      if(!topic||!city)nxVideoErr('Sujet et ville requis.');
      const audio=p.tier==='premium', rate=nxVideoRate(model,resolution,audio);
      if(rate===null)nxVideoErr('Configuration indisponible.');
      const id=crypto.randomUUID(), parts=p.plans[duration];
      const sku=model.pricing_skus||{};
      const cost=parts.reduce((sum,n)=>sum+Math.max(rate*n+(refs.image?Number(sku.cents_per_image_input||0)/100:0),Number(sku.minimum_cents_per_generation||0)/100),0);
      const credits=Math.max(p.baseCredits,Math.ceil(cost/STUDIO_IMAGE_CREDIT_VALUE_USD-1e-9));
      const caption=[topic,city,cta].filter(Boolean);
      const clips=parts.map((seconds,index)=>({index,payload:{model:p.id,prompt:'Vidéo publicitaire locale verticale, '+studioImageSafeText(get('tone'),100)+'. Service : '+topic+'. Ville : '+city+'. Appel à l’action : '+cta+'. Séquence '+(index+1)+'/'+parts.length+'. '+(audio?'Narration naturelle en français canadien et accompagnement musical original discret.':'Vidéo entièrement muette. Aucun son ni voix.')+' Pas de texte incrusté par le modèle.',duration:seconds,resolution,aspect_ratio:'9:16',task:'generate',...(p.audio||!audio?{generate_audio:audio}:{}),...(frame_images.length?{frame_images}:{}),...(input_references.length?{input_references}:{})}}));
      const j={id,email,state:'quote',expires:Date.now()+600000,credits,duration,tier:p.tier,caption,clips};
      await nxVideoSave(env,j);return json({...nxVideoPublic(j),balance:(await studioImageReadWallet(env,email)).balance});
    }
    const id=get('id');if(!nxVideoId(id))nxVideoErr('Tâche invalide.');
    return await nxVideoLock('job:'+id,async()=>{
      const j=await nxVideoGet(env,nxVideoKey(id));if(!j||j.email!==email)nxVideoErr('Tâche introuvable.',404);
      if(op==='generate'){
        if(j.state==='quote'){
          if(j.expires<Date.now())nxVideoErr('Confirmation expirée. Recalculez le prix.');
          await nxVideoWalletChange(env,j);j.state='running';j.started=Date.now();await nxVideoSave(env,j);
        }
        if(j.state==='running')await nxVideoAdvance(env,j);
        return json(nxVideoPublic(j));
      }
      if(op==='status'){if(j.state==='running'&&Date.now()-j.started<23*3600000)await nxVideoAdvance(env,j);return json(nxVideoPublic(j));}
      if(op==='stream'){
        if(j.state!=='done'||!j.streamUid)return json({success:true,ready:false});
        const account=env.CLOUDFLARE_ACCOUNT_ID||env.CF_ACCOUNT_ID,token=env.CLOUDFLARE_STREAM_TOKEN||env.CF_STREAM_TOKEN||env.CLOUDFLARE_API_TOKEN;
        if(!account||!token)return json({success:true,ready:false});
        const base='https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(account)+'/stream/'+encodeURIComponent(j.streamUid);
        const auth={Authorization:'Bearer '+token};
        const r=await fetch(base,{headers:auth});const d=await r.json();
        if(!r.ok||!d.result?.readyToStream)return json({success:true,ready:false});
        const playback=new URL(d.result.playback.hls);
        if(!/^customer-[a-z0-9]+\.cloudflarestream\.com$/i.test(playback.hostname))return json({success:true,ready:false});
        const t=await fetch(base+'/token',{method:'POST',headers:auth});const td=await t.json();
        if(!t.ok||!td.result?.token)return json({success:true,ready:false});
        return json({success:true,ready:true,iframe:playback.origin+'/'+encodeURIComponent(td.result.token)+'/iframe'});
      }
      if(op==='clip'){
        const i=Number(get('index'));if(!j.clips[i]?.stored)nxVideoErr('Séquence indisponible.',404);
        return nxVideoR2Response(request,env,'studio-video/'+j.id+'/clip-'+i+'.mp4');
      }
      if(op==='finish'){
        if(j.state==='done')return json(nxVideoPublic(j));
        if(j.state!=='render')nxVideoErr('Les séquences ne sont pas encore prêtes.');
        const file=get('file');if(!file||file.type!=='video/mp4'||file.size>95*1024*1024||file.size<12)nxVideoErr('Fichier MP4 invalide.');
        const k='studio-video/'+j.id+'/final.mp4';
        if(typeof FixedLengthStream!=='undefined'){
          const fixed=new FixedLengthStream(file.size);
          await Promise.all([file.stream().pipeTo(fixed.writable),nxVideoBucket(env).put(k,fixed.readable,{httpMetadata:{contentType:'video/mp4'}})]);
        }else await nxVideoBucket(env).put(k,await file.arrayBuffer(),{httpMetadata:{contentType:'video/mp4'}});
        const capability=crypto.randomUUID();
        await env.CASHFLOW_KV.put('studio_video_media:'+capability,JSON.stringify({email,key:k,type:'video',expires:Date.now()+7*86400000}),{expirationTtl:604800});
        j.finalUrl=url.origin+'/api/video-seo/media?id='+capability;j.state='done';
        await nxVideoSave(env,j);
        // Stream encode le MP4 final, jamais les fragments. L'archive reste privée dans R2.
        const account=env.CLOUDFLARE_ACCOUNT_ID||env.CF_ACCOUNT_ID,token=env.CLOUDFLARE_STREAM_TOKEN||env.CF_STREAM_TOKEN||env.CLOUDFLARE_API_TOKEN;
        if(account&&token){
          try{
            const r=await fetch('https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(account)+'/stream/copy',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({url:j.finalUrl,requireSignedURLs:true,meta:{name:'NyXia SEO '+j.id}})});
            const d=await r.json();if(r.ok&&d.result?.uid){j.streamUid=d.result.uid;j.streamStatus='encoding';}else j.streamStatus='unavailable';
          }catch(_){j.streamStatus='unavailable';}
        }else j.streamStatus='not_configured';
        await nxVideoSave(env,j);return json(nxVideoPublic(j));
      }
      nxVideoErr('Action inconnue.',404);
    });
  }catch(e){
    if(!e.status)console.error('Studio vidéo - '+path,{name:e.name,message:String(e.message||'').replace(/https?:\/\/\S+/g,'[url]').slice(0,180)});
    return json({error:e.status?e.message:'Service vidéo momentanément indisponible ('+path.split('/').pop()+'). Réessayez la même tâche.'},e.status||502);
  }
}
