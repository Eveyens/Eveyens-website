import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

type Choice = { label: string; insight: string; action: string };
type Question = { prompt: string; choices: Choice[] };
type Journey = { title: string; description: string; resource: string; note: string; questions: Question[] };

const journeys: Record<string, Journey> = {
  'organisations-multisites': {
    title: 'Pouvez-vous vraiment vous appuyer sur votre CODIR ?',
    description: 'Prenez quelques minutes pour repérer une piste de progression dans le fonctionnement de votre équipe de direction.',
    resource: 'Votre fiche pour faire avancer un sujet en CODIR',
    note: 'Votre regard est un point de départ pour la discussion, pas une évaluation de toute l’équipe.',
    questions: [
      { prompt: 'Lorsque le CODIR traite un enjeu commun à plusieurs sites, que constatez-vous ?', choices: [
        { label: 'Les membres cherchent ensemble une réponse pour l’ensemble de l’organisation.', insight: 'Les sujets transversaux trouvent déjà leur place dans les échanges.', action: 'Choisissez un sujet transversal à préserver et clarifiez ensemble le résultat attendu.' },
        { label: 'Chacun défend surtout les priorités de son site ou de son périmètre.', insight: 'Le décloisonnement entre périmètres pourrait être un premier sujet à explorer.', action: 'Demandez à chaque membre ce que le sujet change pour son site et pour l’ensemble de l’organisation.' },
        { label: 'Ces sujets remontent surtout au dirigeant.', insight: 'Les sujets transversaux semblent encore beaucoup reposer sur le dirigeant.', action: 'Confiez à deux membres de périmètres différents la préparation d’une proposition commune.' },
      ]},
      { prompt: 'Après une décision prise en CODIR, que se passe-t-il le plus souvent ?', choices: [
        { label: 'Un responsable et un point de suivi sont clairement définis.', insight: 'Le suivi des décisions dispose déjà de repères explicites.', action: 'Vérifiez régulièrement si les engagements et leur échéance restent clairs pour tous.' },
        { label: 'Les décisions avancent, mais demandent parfois des relances.', insight: 'Le suivi des décisions pourrait gagner en clarté.', action: 'Terminez une réunion en nommant pour chaque décision un responsable, une échéance et un point de suivi.' },
        { label: 'Certains sujets reviennent sans que l’on sache où ils en sont.', insight: 'La continuité entre les réunions mérite d’être examinée.', action: 'Réservez les premières minutes du prochain CODIR au suivi de deux décisions importantes.' },
      ]},
      { prompt: 'Comment les membres contribuent-ils aux décisions collectives ?', choices: [
        { label: 'Ils portent les décisions ensemble, même hors de leur périmètre.', insight: 'La coresponsabilité est déjà présente dans certaines pratiques.', action: 'Identifiez une décision récente et les pratiques qui ont facilité son appropriation collective.' },
        { label: 'Cela dépend des sujets et des personnes.', insight: 'L’engagement collectif varie selon les situations.', action: 'Sur un sujet prioritaire, demandez à chacun quelle contribution il peut prendre en charge.' },
        { label: 'Le dirigeant doit souvent mobiliser et arbitrer seul.', insight: 'Le partage de responsabilité pourrait alléger la charge portée par le dirigeant.', action: 'Invitez le collectif à formuler une proposition et à désigner qui en portera les suites.' },
      ]},
      { prompt: 'À quoi sert principalement le temps passé en CODIR ?', choices: [
        { label: 'À débattre, arbitrer et avancer sur les priorités communes.', insight: 'Le temps collectif est déjà orienté vers les enjeux communs.', action: 'Gardez un temps explicite pour vérifier que les sujets prioritaires reçoivent l’attention nécessaire.' },
        { label: 'À partager des informations, avec peu de temps pour décider.', insight: 'Le temps consacré aux échanges et aux décisions pourrait être protégé.', action: 'Avant la prochaine réunion, distinguez les informations à lire des décisions à prendre ensemble.' },
        { label: 'À reprendre des sujets qui reviennent régulièrement.', insight: 'Certains sujets pourraient nécessiter une clarification de leur objectif.', action: 'Pour un sujet récurrent, formulez la question précise à résoudre et le résultat attendu en fin de réunion.' },
      ]},
    ],
  },
  'femmes-manageuses': {
    title: 'Quelle situation de management aimeriez-vous faire évoluer ?',
    description: 'Choisissez une situation, prenez du recul et repartez avec une première piste à explorer.',
    resource: 'Votre carnet de réflexion et votre premier pas',
    note: 'Ce parcours est un support de réflexion personnelle : il ne définit ni votre personnalité ni votre valeur professionnelle.',
    questions: [
      { prompt: 'Quelle situation souhaitez-vous explorer en priorité ?', choices: [
        { label: 'Faire entendre mon point de vue dans une réunion ou une décision.', insight: 'Vous souhaitez donner davantage de place à votre point de vue.', action: 'Avant la prochaine réunion, notez l’idée que vous voulez transmettre et le moment où vous souhaitez intervenir.' },
        { label: 'Préparer une conversation ou poser une limite.', insight: 'Vous souhaitez préparer une conversation importante.', action: 'Décrivez les faits observables, l’effet qu’ils ont sur votre travail et la demande que vous voulez formuler.' },
        { label: 'Trouver ma posture dans mes responsabilités de management.', insight: 'Vous souhaitez clarifier votre posture dans vos responsabilités.', action: 'Choisissez une situation récente et notez ce qui dépend de vous, ce qui demande un échange et ce qui reste à clarifier.' },
      ]},
      { prompt: 'Dans cette situation, qu’aimeriez-vous voir évoluer ?', choices: [
        { label: 'Clarifier ce que je veux et ce qui est important pour moi.', insight: 'Clarifier votre intention peut être un bon point de départ.', action: 'Écrivez en une phrase ce que vous aimeriez avoir rendu possible après cette situation.' },
        { label: 'Exprimer plus clairement mon point de vue ou ma demande.', insight: 'Formuler votre demande est une piste concrète à explorer.', action: 'Préparez une phrase courte qui exprime à la fois votre observation et votre demande.' },
        { label: 'Trouver du soutien et ne pas rester seule face au sujet.', insight: 'Vous souhaitez mobiliser davantage de soutien.', action: 'Identifiez une personne de confiance avec qui partager la situation et préparer la suite.' },
      ]},
      { prompt: 'Sur quoi pouvez-vous déjà vous appuyer ?', choices: [
        { label: 'Une expérience ou une compétence que je connais bien.', insight: 'Vos expériences constituent une ressource pour avancer.', action: 'Repensez à une situation où cette compétence vous a aidée et notez ce que vous pourriez réutiliser.' },
        { label: 'Une personne ou un réseau avec qui échanger.', insight: 'Un échange avec une personne de confiance peut vous aider à prendre du recul.', action: 'Proposez un échange court et formulez ce que vous attendez de cette personne.' },
        { label: 'Je ne sais pas encore ; j’ai besoin de prendre du recul.', insight: 'Prendre un temps de recul est déjà une première étape.', action: 'Notez ce que vous avez déjà essayé et ce que vous aimeriez faire différemment.' },
      ]},
      { prompt: 'Quel premier pas vous semble le plus accessible ?', choices: [
        { label: 'Préparer ce que je souhaite dire ou demander.', insight: 'Vous avez choisi de préparer votre expression.', action: 'Réservez dix minutes pour écrire votre message et le relire à voix haute.' },
        { label: 'En parler avec une personne de confiance.', insight: 'Vous avez choisi de vous appuyer sur un échange.', action: 'Choisissez la personne et proposez-lui un moment précis pour échanger.' },
        { label: 'Observer une prochaine situation avant de décider.', insight: 'Vous avez choisi d’observer avant d’agir.', action: 'Lors de la prochaine situation, notez les faits et ce que vous souhaitez comprendre.' },
      ]},
    ],
  },
  'intelligence-artificielle': {
    title: 'Quel premier usage de l’IA explorer avec votre équipe ?',
    description: 'Partez d’une activité de travail concrète pour construire une première piste à discuter ensemble.',
    resource: 'Votre fiche de cadrage d’un cas d’usage IA',
    note: 'Cette exploration ne garantit ni la faisabilité ni la sécurité d’une solution. Ne saisissez pas de données confidentielles.',
    questions: [
      { prompt: 'Quelle activité aimeriez-vous améliorer ?', choices: [
        { label: 'Retrouver ou synthétiser de l’information.', insight: 'L’accès à l’information est une piste à explorer.', action: 'Identifiez les documents utiles et les personnes qui vérifient leur fiabilité.' },
        { label: 'Préparer, rédiger ou classer des contenus répétitifs.', insight: 'La préparation de contenus est une piste à explorer.', action: 'Choisissez un exemple non confidentiel et décrivez le résultat attendu.' },
        { label: 'Analyser des données ou soutenir une décision.', insight: 'L’analyse et l’aide à la décision sont des pistes à explorer.', action: 'Définissez la décision à éclairer et le rôle de la personne qui validera les résultats.' },
      ]},
      { prompt: 'Qui rencontre aujourd’hui cette difficulté ?', choices: [
        { label: 'Une personne ou une petite équipe.', insight: 'Un périmètre restreint peut servir de point de départ.', action: 'Demandez aux personnes concernées de décrire une situation récente et son résultat attendu.' },
        { label: 'Plusieurs équipes ou plusieurs sites.', insight: 'Plusieurs équipes sont concernées par le besoin.', action: 'Comparez les pratiques de deux équipes avant de choisir un cas à expérimenter.' },
        { label: 'Ce n’est pas encore clair.', insight: 'Les personnes concernées restent à identifier.', action: 'Repérez qui réalise l’activité, qui utilise son résultat et qui en est responsable.' },
      ]},
      { prompt: 'Quel résultat serait le plus utile ?', choices: [
        { label: 'Gagner du temps sur une tâche répétitive.', insight: 'Le temps consacré à la tâche est un résultat à observer.', action: 'Estimez le temps actuel sur quelques exemples et définissez ce que vous souhaitez comparer.' },
        { label: 'Faciliter l’accès à une information fiable.', insight: 'La fiabilité et l’accès à l’information sont à préciser.', action: 'Listez les sources utilisables et la manière de vérifier une réponse.' },
        { label: 'Améliorer la qualité ou la cohérence d’un résultat.', insight: 'La qualité du résultat est au cœur de votre idée.', action: 'Définissez avec les utilisateurs ce qui caractérise un résultat utile et correct.' },
      ]},
      { prompt: 'Que savez-vous des informations nécessaires ?', choices: [
        { label: 'Nous savons où elles sont et qui peut les utiliser.', insight: 'Les sources semblent identifiées ; leur usage reste à valider.', action: 'Vérifiez les droits d’accès, la qualité des sources et les règles internes avant toute expérimentation.' },
        { label: 'Elles existent, mais sont dispersées ou à vérifier.', insight: 'La disponibilité et la qualité des informations sont à clarifier.', action: 'Identifiez une source, son responsable et les vérifications nécessaires.' },
        { label: 'Nous ne savons pas encore.', insight: 'Les informations nécessaires restent à identifier.', action: 'Décrivez d’abord les informations dont une personne aurait besoin pour réaliser la tâche.' },
      ]},
    ],
  },
};

export function LeadMagnet({ slug }: { slug: string }) {
  const journey = journeys[slug];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [useCase, setUseCase] = useState('');
  const [previewResource, setPreviewResource] = useState(false);
  if (!journey) return null;
  const selected = answers.map((answer, index) => journey.questions[index].choices[answer]);
  const first = selected[0];
  const resourceSteps: Record<string, string> = {
    'organisations-multisites': 'EXERCICE POUR VOTRE PROCHAIN CODIR — 20 MINUTES\n5 min : choisissez un sujet commun et clarifiez la décision attendue.\n5 min : chaque membre précise ce que le sujet implique pour son périmètre et pour l’ensemble.\n5 min : formulez une décision et désignez son responsable.\n5 min : fixez une échéance et un moment de suivi.',
    'femmes-manageuses': 'VOTRE CARNET DE RÉFLEXION\n1. Que souhaitez-vous rendre possible dans cette situation ?\n2. Sur quelles ressources ou personnes pouvez-vous vous appuyer ?\n3. Quelle action précise pouvez-vous essayer ?\nPréparez votre prochaine conversation : faits observables, effet sur votre travail, demande formulée et prochain pas.',
    'intelligence-artificielle': 'FICHE DE CADRAGE À COMPLÉTER EN ÉQUIPE\nActivité et personnes concernées : précisez le travail actuel et les utilisateurs.\nRésultat attendu : définissez ce qui serait utile et comment l’observer.\nInformations : identifiez les sources, leurs responsables et les droits d’usage.\nContrôle humain : désignez qui vérifie le résultat avant utilisation.\nProchaine étape : choisissez un exemple fictif et les questions à étudier avant un démonstrateur.',
  };
  const resource = `${journey.resource}\n\n${journey.note}\n\n${selected.map((choice, index) => `${index + 1}. ${journey.questions[index].prompt}\nVotre réponse : ${choice.label}\nPiste : ${choice.action}`).join('\n\n')}${slug === 'intelligence-artificielle' && useCase.trim() ? `\n\nActivité décrite : ${useCase.trim()}` : ''}\n\n${resourceSteps[slug]}`;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewResource(true);
  }
  return <section className="fit-section lead-section" id="est-ce-pour-vous" aria-labelledby="lead-title"><div className="wrap lead-grid">
    <div className="lead-intro"><span className="lead-kicker">Une première étape pour avancer</span><h2 id="lead-title">{journey.title}</h2><div className="offer-heading-rule" aria-hidden="true"/><p>{journey.description}</p><div className="lead-resource"><strong>À recevoir</strong><span>{journey.resource}</span><small>4 questions · quelques minutes</small></div></div>
    <div className="lead-card" key={slug}>
      {!showResult ? <><div className="lead-progress"><span>Question {step + 1} sur {journey.questions.length}</span><span aria-hidden="true">{step + 1} / {journey.questions.length}</span></div><div className="lead-progress-track" aria-hidden="true"><span style={{ width: `${((step + 1) / journey.questions.length) * 100}%` }}/></div><fieldset className="lead-questions"><legend>{journey.questions[step].prompt}</legend>{journey.questions[step].choices.map((choice, index) => <label className="lead-choice" key={choice.label}><input type="radio" name={`question-${step}`} checked={answers[step] === index} onChange={() => setAnswers(current => { const next = current.slice(0, step); next[step] = index; return next; })}/><span>{choice.label}</span></label>)}</fieldset>{slug === 'intelligence-artificielle' && step === 0 && <label className="lead-use-case">Décrivez brièvement l’activité <span>(facultatif, sans information confidentielle)</span><textarea rows={3} maxLength={400} value={useCase} onChange={event => setUseCase(event.target.value)} /></label>}<div className="lead-actions">{step > 0 && <button className="lead-back" type="button" onClick={() => setStep(step - 1)}><ArrowLeft size={17}/> Retour</button>}<button className="button offer-primary-button" type="button" disabled={answers[step] === undefined} onClick={() => step + 1 === journey.questions.length ? setShowResult(true) : setStep(step + 1)}>{step + 1 === journey.questions.length ? 'Voir ma première piste' : 'Continuer'} <ArrowRight size={17}/></button></div><p className="lead-note">{journey.note}</p></> : <div className="lead-result"><div className="lead-result-heading"><CheckCircle2 size={25}/><span>Votre première piste</span></div><h3>{first.insight}</h3><p>{first.action}</p><p className="lead-note">{journey.note}</p><button type="button" className="lead-back" onClick={() => {setShowResult(false);setStep(0);setPreviewResource(false);}}>Modifier mes réponses</button>
      {previewResource ? <div className="lead-success" role="status"><strong>Aperçu de votre fiche personnalisée</strong><p>Version de démonstration : aucun e-mail n’a été envoyé et vos données n’ont pas été enregistrées.</p><div className="lead-resource-preview">{resource}</div><button type="button" className="lead-back" onClick={() => setPreviewResource(false)}>Retour au formulaire</button></div> : <form className="lead-contact" onSubmit={submit}><h3>Recevoir votre fiche</h3><p>Retrouvez vos réponses et des pistes adaptées à votre situation dans une fiche personnalisée.</p><p className="lead-notice">Prototype : ce formulaire sert à tester le parcours. Aucune donnée n’est envoyée ou enregistrée et aucun e-mail n’est expédié.</p><div className="lead-name-grid"><label>Prénom<input name="firstName" autoComplete="given-name" required maxLength={80}/></label><label>Nom<input name="lastName" autoComplete="family-name" required maxLength={80}/></label></div><label>Adresse e-mail<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Organisation <span>(facultatif)</span><input name="organization" autoComplete="organization" maxLength={120}/></label><button className="button offer-primary-button" type="submit">Prévisualiser ma fiche <ArrowRight size={17}/></button></form>}</div>}
    </div>
  </div></section>;
}
