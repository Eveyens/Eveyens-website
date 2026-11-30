import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

const principles = [
  ['Écouter le terrain', 'Comprendre les situations, les aspirations et les points de vue de celles et ceux qui vivent le changement.'],
  ['Faire émerger le collectif', 'Créer les conditions de confiance et de dialogue pour que chacun puisse contribuer.'],
  ['Expérimenter ensemble', 'Travailler sur des sujets réels et transformer les idées en pratiques concrètes.'],
  ['Ancrer dans la durée', 'Faire vivre les apprentissages au quotidien et renforcer l’autonomie des équipes.'],
];
const methods = [
  ['Coaching professionnel', 'Accompagner les dirigeants, les managers et les équipes dans leurs enjeux et leur développement.'],
  ['Facilitation et intelligence collective', 'Concevoir et animer des temps collectifs pour partager les points de vue et faire émerger des solutions.'],
  ['Régulation et médiation', 'Accompagner les situations de tension et remettre le dialogue au service de la coopération.'],
  ['Outils de management', 'Selon les besoins : Fresque du Management, DISC Force Motrice, Vision Visioning Visionnaire et diagnostic partagé.'],
];

export default function About() {
  return <div className="new-site inner-page info-page about-surface">
    <SEO title="À propos | Eveyens" description="Découvrez Elena Chilova Piron, son approche et les expertises d’Eveyens."/>
    <section className="wrap about-page"><div><Link className="back-link" to="/#a-propos">Accueil / À propos</Link><h1>La conviction que tout commence <em>par une rencontre.</em></h1><div className="about-heading-rule underline-shine" aria-hidden="true"/><p className="about-lead">Coach professionnelle et facilitatrice en intelligence collective, Elena Chilova Piron accompagne les personnes et les organisations dans leurs transformations.</p><Link className="button info-primary-button" to="/about#approche">Découvrir notre approche <ArrowUpRight size={18}/></Link></div><div className="about-page-photo"><img src="/image/elena-portrait-accueil-2.png" alt="Portrait d’Elena Chilova Piron"/></div></section>
    <section className="wrap bio-grid"><div><span className="small-label">Elena Chilova Piron</span><h2>Faire émerger<br/><em>ce qui est possible.</em></h2></div><div className="about-bio-copy"><p>Créer les conditions d’un dialogue profond, permettre aux collectifs de trouver leurs propres solutions et redécouvrir le plaisir de travailler ensemble : c’est ce qui anime Elena dans ses accompagnements.</p><p>Elle intervient auprès de grands groupes industriels, de petites structures, d’organisations publiques et de réseaux de femmes. Son approche associe écoute, pragmatisme et intelligence collective.</p><div className="bio-facts"><span>Ingénieure ENSIEG</span><span>MBA EM Lyon</span><span>Professional Certified Coach · ICF</span><span>Basée à Marseille</span></div><Link className="text-link" to="/contact">Faire connaissance <ArrowUpRight size={18}/></Link></div></section>
    <section className="approach-band" id="approche"><div className="wrap approach-band-grid"><h2>Du dialogue<br/><em>à l’action.</em></h2><p>Chaque organisation a son histoire, ses personnes et ses défis. Nos accompagnements partent de votre réalité, puis se construisent avec vous, au rythme de vos enjeux.</p></div></section>
    <section className="wrap principles"><h2>Notre manière d’avancer.</h2><div className="principles-heading-rule underline-shine" aria-hidden="true"/><div className="about-principles-grid">{principles.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="about-expertise" id="expertises"><div className="wrap"><h2>Nos expertises <em>au service de vos enjeux.</em></h2><div className="about-method-list">{methods.map(([title,description])=><article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
    <section className="evyia-block" id="evyia"><div className="wrap evyia-grid"><div><span className="small-label">Un prolongement digital</span><h2>Et si la réflexion continuait <em>entre les séances ?</em></h2></div><div><p>Evyia est un environnement digital pensé pour aider les managers et les leaders à prendre du recul et poursuivre leur réflexion entre les temps d’accompagnement.</p><a className="text-link" href="https://evyia.fr" target="_blank" rel="noreferrer">Découvrir Evyia <ArrowUpRight size={19}/></a></div></div></section>
    <Footer/>
  </div>;
}
