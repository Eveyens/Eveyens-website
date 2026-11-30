import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { LeadMagnet } from '../components/LeadMagnet';
import { AiOfferSections } from '../components/AiOfferSections';

const offers = [
 {slug:'organisations-multisites',label:'CODIR multisite',title:'Un CODIR sur lequel vous pouvez vraiment vous appuyer.',intro:'En six mois, faites évoluer votre comité de direction vers une équipe qui partage les responsabilités, dépasse les silos et porte les décisions collectivement.',audience:'Dirigeants et comités de direction de PME, ETI, business units ou entités, notamment dans des organisations réparties sur plusieurs sites.',challenge:'Quand chacun porte les priorités de son périmètre, les sujets communs peuvent rester à la charge du dirigeant. Comment construire une responsabilité vraiment partagée et transformer les réunions en décisions suivies d’effets ?',approach:'Pendant six mois, Eveyens accompagne votre CODIR avec l’Agenda Agile, une méthode pour expérimenter de nouvelles pratiques sur vos sujets réels. Entre les interventions, le collectif progresse dans ses réunions habituelles et gagne en autonomie.',actions:['Cadrer et sécuriser : entretiens, état des lieux et validation des conditions de réussite.','Installer une nouvelle dynamique : un séminaire pour expérimenter l’Agenda Agile sur vos enjeux.','Observer et ajuster : une réunion réelle, du feedback et des ajustements.','Approfondir et pérenniser : un temps de bilan pour consolider les pratiques et préparer la suite.'],proof:'Découvrez le retour d’expérience du CODIR du GEH Dordogne, accompagné par Eveyens.', image:'/image/codir-geh.webp',imageAlt:'Collectif de direction en séance de travail'},
 {slug:'femmes-manageuses',label:'Femmes & leadership',title:'Prendre sa place. Faire grandir son leadership.',intro:'Accompagner les femmes dans leurs responsabilités de management et créer des espaces pour apprendre, partager et avancer ensemble.',audience:'Femmes managers, dirigeantes et réseaux qui souhaitent développer le leadership et les pratiques managériales.',challenge:'Prendre des responsabilités, trouver sa posture et agir dans des environnements complexes demandent des espaces de recul, de pratique et de soutien entre pairs.',approach:'Les parcours associent coaching et intelligence collective pour permettre à chacune d’explorer sa posture, de s’appuyer sur ses ressources et de progresser à partir de situations professionnelles concrètes.',actions:['Prendre du recul sur sa posture et ses situations de management.','Apprendre avec un groupe de pairs et partager les expériences.','Transformer les prises de conscience en actions dans son environnement professionnel.'],proof:'Le programme « Direction Femmes » au Maroc a accompagné 100 femmes cadres par le coaching collectif et individuel.',image:'/image/miepeec-maroc.webp',imageAlt:'Participantes au programme Direction Femmes'},
 {slug:'intelligence-artificielle',label:'Intelligence artificielle',title:'Une intelligence artificielle qui s’adapte à vos besoins.',intro:'De l’audit offert à la formation ou à la mise en place de solutions sur mesure : avancez avec l’IA à votre rythme. Découvrez aussi Evyia, notre environnement de coaching digital.',audience:'Directions, équipes métier et organisations qui souhaitent comprendre l’IA et explorer ses applications concrètes.',challenge:'Entre curiosité, questions et multiplication des outils, comment identifier les usages qui répondent vraiment aux besoins de vos équipes et leur donner une forme concrète ?',approach:'La facilitation et l’expertise IA se complètent : les équipes explorent leurs besoins, cadrent des cas d’usage et découvrent des démonstrateurs pour éclairer leurs choix. Une réalisation peut ensuite être étudiée selon le contexte et les besoins.',actions:['Comprendre ensemble les possibilités et les limites de l’IA dans votre contexte.','Faire émerger et cadrer des cas d’usage à partir des besoins métier.','Rendre les idées visibles avec des démonstrateurs, puis étudier leur réalisation et leur intégration.'],proof:'Des idées rendues visibles pour éclairer vos choix, puis une réalisation étudiée selon votre contexte.',image:'/image/facilitation-intelligence.webp',imageAlt:'Participants travaillant ensemble lors d’un atelier'}
];

type ProspectContent = {
  questions: string[];
  firstStep: string;
  proofTitle: string;
  proofText: string;
  proofKind: 'video' | 'image' | 'facilitation';
  contactPrompt: string;
  contactSubject: string;
};

const prospectContent: Record<string, ProspectContent> = {
  'organisations-multisites': {
    questions: [
      'Les membres de votre CODIR portent surtout les priorités de leur site ou de leur périmètre.',
      'Des décisions prises ensemble demandent encore beaucoup de relances pour se concrétiser.',
      'Vous souhaitez que votre équipe de direction prenne davantage en charge les enjeux transversaux.',
    ],
    firstStep: 'Choisissez un sujet transversal qui revient régulièrement en CODIR. Demandez à chacun ce qui doit être décidé, qui en est responsable et comment l’avancement sera suivi.',
    proofTitle: 'Faire évoluer la façon dont un CODIR travaille ensemble.',
    proofText: 'Amaury de Bonnaventure, directeur EDF Hydro – Vallée de la Dordogne, partage son retour sur l’accompagnement du CODIR du GEH Dordogne par Eveyens.',
    proofKind: 'video',
    contactPrompt: 'Parlons de votre CODIR et des sujets que vous souhaitez faire avancer ensemble.',
    contactSubject: 'CODIR multisite',
  },
  'femmes-manageuses': {
    questions: [
      'Vous souhaitez accompagner des femmes dans leur prise de responsabilités ou leur posture de management.',
      'Un espace de partage entre pairs serait utile pour prendre du recul sur des situations vécues.',
      'Vous cherchez à relier développement du leadership et mise en pratique dans le quotidien professionnel.',
    ],
    firstStep: 'Invitez les participantes à identifier une situation managériale concrète qu’elles souhaitent faire évoluer. Ce point de départ peut aider à construire un parcours adapté à leurs besoins.',
    proofTitle: 'Direction Femmes : un parcours de leadership au Maroc.',
    proofText: 'Le programme « Direction Femmes » a accompagné 100 femmes cadres au Maroc, en associant coaching collectif et individuel.',
    proofKind: 'image',
    contactPrompt: 'Échangeons sur les participantes, leurs enjeux et le parcours que vous souhaitez construire.',
    contactSubject: 'Femmes & leadership',
  },
  'intelligence-artificielle': {
    questions: [
      'Votre équipe souhaite mieux comprendre les possibilités et les limites de l’intelligence artificielle.',
      'Vous avez des idées ou des irritants métier, mais les usages prioritaires restent à clarifier.',
      'Vous aimeriez rendre des idées concrètes avant de décider d’une éventuelle mise en œuvre.',
    ],
    firstStep: 'Réunissez quelques situations de travail récurrentes : pour chacune, notez qui est concerné, ce qui prend du temps et le résultat attendu. Ces situations peuvent nourrir une première exploration collective.',
    proofTitle: 'Une expérience de la facilitation au service de l’exploration collective.',
    proofText: 'Eveyens a conçu et animé les Rencontres SMB d’EDF Hydro, un séminaire multi-équipes consacré à la recherche collective de solutions opérationnelles. Cette référence porte sur la facilitation, pas sur un déploiement d’IA.',
    proofKind: 'facilitation',
    contactPrompt: 'Parlons de vos besoins et des possibilités pour vos équipes. Votre premier audit est offert.',
    contactSubject: 'Intelligence artificielle',
  },
};

function OfferHeroVisual({ slug }: { slug: string }) {
  if (slug === 'intelligence-artificielle') {
    return <div className="offer-hero-journey" aria-label="Deux volets : accompagnement IA sur mesure et Evyia coaching digital">
      <span className="offer-journey-heading">Deux façons d’avancer avec l’IA</span>
      <ol><li><span>1</span><div><strong>Votre IA sur mesure</strong><p>Audit offert, formation et solutions adaptées</p></div></li><li><span>2</span><div><strong>Evyia</strong><p>Un espace de coaching digital pour les managers</p></div></li></ol>
      <p className="offer-journey-note">Des approches qui partent de vos besoins.</p>
    </div>;
  }
  const women = slug === 'femmes-manageuses';
  return <figure className="offer-hero-figure"><img src={women ? '/image/redesign/leadership-collectif.webp' : '/image/group-session.webp'} alt={women ? 'Illustration de femmes échangeant autour d’une table' : 'Séance collective animée par Eveyens'} /><figcaption>{women ? 'Illustration — avancer avec un groupe de pairs' : 'Une séance collective animée par Eveyens'}</figcaption></figure>;
}

export function OfferDetail() {
  const { slug } = useParams();
  const offer = offers.find(item => item.slug === slug);
  if (!offer || !slug) return <div className="new-site inner-page"><section className="page-intro wrap"><h1>Cette page est introuvable.</h1><Link className="text-link" to="/#offres">Voir nos offres <ArrowRight size={18}/></Link></section><Footer/></div>;
  const content = prospectContent[slug];
  const contactUrl = `/contact?offre=${encodeURIComponent(content.contactSubject)}`;
  const theme = slug === 'organisations-multisites' ? 'codir' : slug === 'femmes-manageuses' ? 'leadership' : 'ia';

  return <div className={`new-site inner-page offer-page offer-theme--${theme}`}>
    <SEO title={`${offer.label} | Eveyens`} description={offer.intro}/>
    <section className="detail-hero">
      <div className="wrap"><Link className="back-link" to="/#offres">← Toutes nos offres</Link>
        <div className="detail-grid"><div className="offer-hero-copy"><span className="detail-label">{offer.label}</span><h1>{offer.title}</h1><div className="offer-heading-rule" aria-hidden="true"/><p>{offer.intro}</p><div className="offer-hero-actions">{slug === 'intelligence-artificielle' ? <Link className="button offer-primary-button" to={`${contactUrl}&demande=audit`}>Demander mon audit offert <ArrowRight size={18}/></Link> : <a className="button offer-primary-button" href="#est-ce-pour-vous">Commencer l’expérience <ArrowRight size={18}/></a>}<a className="hero-contact-link" href="#contact-offre">Parlons de votre projet <ArrowUpRight size={17}/></a></div></div>
          <OfferHeroVisual slug={slug}/>
        </div>
      </div>
    </section>

    {slug === 'intelligence-artificielle' ? <AiOfferSections/> : <LeadMagnet key={slug} slug={slug} />}

    {slug !== 'intelligence-artificielle' && <section className="offer-description" aria-labelledby="offer-description-title"><div className="wrap detail-body">
      <div className="detail-story"><h2 id="offer-description-title">Votre enjeu, <em>notre point de rencontre.</em></h2><div className="offer-heading-rule" aria-hidden="true"/><p>{offer.challenge}</p><h3>Une approche qui met en mouvement.</h3><p>{offer.approach}</p><p className="offer-audience"><strong>Pour qui ?</strong> {offer.audience}</p></div>
      <div className="detail-steps"><h2>Ensemble,<br/><em>concrètement.</em></h2>{offer.actions.map((action,i)=><div className="detail-step" key={action}><span>{i+1}</span><p>{action}</p></div>)}</div>
    </div></section>}

    {slug === 'intelligence-artificielle' && <LeadMagnet key={slug} slug={slug} />}

    <section className="prospect-proof wrap" aria-labelledby="prospect-proof-title">
      <div className="prospect-proof-copy"><h2 id="prospect-proof-title">{content.proofTitle}</h2><div className="offer-heading-rule" aria-hidden="true"/><p>{content.proofText}</p><Link className="text-link" to="/references">Découvrir nos références <ArrowUpRight size={18}/></Link></div>
      <div className="prospect-proof-media">{content.proofKind === 'video' ? <video controls playsInline preload="metadata" aria-label="Retour d’expérience du CODIR du GEH Dordogne"><source src="/video/retour-experience-codir-geh.mp4" type="video/mp4"/>Votre navigateur ne permet pas la lecture de cette vidéo.</video> : <figure><img src={content.proofKind === 'image' ? '/image/miepeec-maroc.webp' : '/image/edf-smb.webp'} alt={content.proofKind === 'image' ? 'Illustration du programme Direction Femmes' : 'Photos des Rencontres SMB d’EDF Hydro'} loading="lazy"/>{content.proofKind === 'image' && <figcaption>Illustration du programme Direction Femmes</figcaption>}</figure>}</div>
    </section>

    <section className="offer-contact" id="contact-offre" aria-labelledby="offer-contact-title"><div className="wrap offer-contact-grid"><div><h2 id="offer-contact-title">Et si nous faisions<br/><em>le premier pas ensemble ?</em></h2><p>{content.contactPrompt}</p></div><div className="offer-contact-actions"><Link className="button offer-primary-button" to={contactUrl}>Écrire à Eveyens <ArrowUpRight size={18}/></Link><a className="text-link" href="https://calendly.com/eveyens/rdv_mieux-vous-comprendre" target="_blank" rel="noreferrer">Prendre rendez-vous <ArrowUpRight size={18}/></a></div></div></section>
    <Footer/>
  </div>;
}
