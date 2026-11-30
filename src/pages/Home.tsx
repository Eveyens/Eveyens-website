/* THESIS: Eveyens makes human and technological transformations tangible through collective action.
   WORLD: warm paper, ink, coral and lilac with a sculptural moving ribbon.
   STORY: identify an enjeu, explore the offer, discover evidence, get in touch.
   FIRST VIEWPORT: an oversized statement and a living artwork share one continuous composition.
   FORM: an editorial journey with asymmetric sections and concrete destinations. */
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import OfferAccordion from '../components/OfferAccordion';
import { HeroMotion } from '../components/HeroMotion';

const referencePreviews = [
  { activity: '7176219897121693699', category: 'Collectif de direction', title: 'EDF Hydro — CODIR GEH Dordogne', description: 'Faire évoluer les pratiques et le fonctionnement du comité de direction.' },
  { activity: '7020640153299791872', category: 'Leadership des femmes', title: 'Direction Femmes — Maroc', description: 'Un parcours de coaching collectif et individuel pour des femmes cadres.' },
  { activity: '7304876779402354691', category: 'Intelligence collective', title: 'EDF Hydro — Rencontres Savoie Mont Blanc', description: 'Réunir plusieurs équipes pour travailler ensemble sur leurs enjeux opérationnels.' },
];

export default function Home() {
 return <div className="new-site"><SEO title="Eveyens — Faire grandir les personnes, faire avancer les organisations" description="CODIR multisite, leadership des femmes et intelligence artificielle : Eveyens accompagne les transformations humaines et technologiques." />
  <section className="home-hero"><div className="hero-art" aria-hidden="true"/><div className="hero-grain" aria-hidden="true"/><div className="wrap hero-layout"><div className="hero-content"><div className="hero-intro">Conseil · Coaching · Intelligence collective</div><h1>Faire grandir<br/>les personnes<span>.</span><br/><em>Faire avancer</em><br/>les organisations<span>.</span></h1><div className="hero-bottom"><p>Coaching, facilitation et intelligence collective pour accompagner les dirigeants et leurs équipes dans leurs transformations.</p><Link className="button button-coral" to="/#offres">Explorer nos offres <ArrowUpRight size={18}/></Link></div></div><HeroMotion/></div><a className="hero-scroll" href="#offres" aria-label="Découvrir les offres"><ArrowDown size={17}/></a></section>
  <OfferAccordion/>
  <section className="home-references" id="references" aria-labelledby="home-references-title">
    <div className="wrap">
      <div className="home-preview-heading"><div><h2 id="home-references-title">Des missions, des expériences concrètes.</h2><p>Découvrez quelques accompagnements menés avec des organisations et leurs équipes.</p></div><Link className="text-link" to="/references">Toutes nos références <ArrowUpRight size={19}/></Link></div>
      <div className="home-reference-list">{referencePreviews.map(reference => <article key={reference.activity}><Link className="home-reference-card" to={`/references#mission-${reference.activity}`}><div className="home-reference-image"><img src={`/image/references-linkedin/${reference.activity}.webp`} alt="" loading="lazy" /></div><div className="home-reference-copy"><span>{reference.category}</span><h3>{reference.title}</h3><p>{reference.description}</p><div className="home-reference-more">Voir la mission <ArrowUpRight size={17} aria-hidden="true" /></div></div></Link></article>)}</div>
    </div>
  </section>
  <section className="about-teaser" id="a-propos"><div className="wrap about-teaser-grid"><figure className="about-home-portrait"><div className="portrait-frame"><img src="/image/elena-portrait-accueil-2.png" alt="Portrait d’Elena Chilova Piron" loading="lazy"/></div><figcaption><strong>Elena Chilova Piron</strong><span>Coach professionnelle · Facilitatrice</span></figcaption></figure><div className="about-home-copy"><span className="small-label">À l’origine d’Eveyens</span><h2>Elena Chilova Piron,<br/><em>à vos côtés pour avancer.</em></h2><div className="contact-heading-rule underline-shine" aria-hidden="true"/><p>Coach professionnelle et facilitatrice en intelligence collective, Elena accompagne les dirigeants, les managers et leurs équipes pour créer les conditions du dialogue, faire émerger des solutions et les mettre en action.</p><Link className="text-link" to="/about">Découvrir son parcours <ArrowRight size={19}/></Link></div></div></section>
  <Footer compact/>
 </div>;
}
