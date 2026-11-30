import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

type Testimonial = {
  id: string;
  label: string;
  title: string;
  description: string;
  offerLink: string;
  video?: string;
};

const testimonials: Testimonial[] = [
  {
    id: 'codir',
    label: 'CODIR multisite',
    title: 'Faire évoluer la façon dont un CODIR travaille ensemble.',
    description: 'Amaury de Bonnaventure, directeur EDF Hydro – Vallée de la Dordogne, revient sur l’accompagnement du CODIR du GEH Dordogne.',
    offerLink: '/offres/organisations-multisites',
    video: '/video/retour-experience-codir-geh.mp4',
  },
  {
    id: 'leadership',
    label: 'Femmes & leadership',
    title: 'Des parcours pour faire grandir le leadership des femmes.',
    description: 'Découvrez notre accompagnement des femmes dans leurs responsabilités et leurs pratiques managériales.',
    offerLink: '/offres/femmes-manageuses',
  },
  {
    id: 'ia',
    label: 'Intelligence artificielle',
    title: 'Explorer ensemble les usages concrets de l’IA.',
    description: 'Découvrez comment nous associons intelligence collective et expertise technique pour explorer les usages de l’IA.',
    offerLink: '/offres/intelligence-artificielle',
  },
];

const projects = [
  { category: 'Collectif de direction', title: 'EDF Hydro — CODIR GEH Dordogne', text: 'Accompagnement du comité de direction autour de ses modes de fonctionnement, de la cohésion et de la prise de décision collective.', activity: '7176219897121693699', link: 'https://fr.linkedin.com/posts/elena-chilova-piron-pcc_notre-collectif-du-comit%C3%A9-de-direction-activity-7176219897121693699-f9Jr' },
  { category: 'Leadership des femmes', title: 'Direction Femmes — Maroc', text: 'Un programme de développement du leadership de 100 femmes cadres, associant coaching collectif et individuel.', activity: '7020640153299791872', link: 'https://fr.linkedin.com/posts/elena-chilova-piron-pcc_directionfemmes-leadership-maroc-activity-7020640153299791872-0_RK' },
  { category: 'Intelligence collective', title: 'EDF Hydro — Rencontres SMB', text: 'Conception et animation d’un séminaire multi-équipes pour faire émerger des solutions face aux enjeux opérationnels.', activity: '7304876779402354691', link: 'https://www.linkedin.com/posts/elena-chilova-piron-pcc_engagement-collaboration-leadership-activity-7304876779402354691-i8-L' },
  { category: 'Vision stratégique', title: 'EDF Hydro — Business Unit', text: 'Conception et animation de séminaires stratégiques autour de la vision 2030 pour le CODIR et le CODIR élargi.', activity: '7122831661288812544', link: 'https://fr.linkedin.com/posts/elena-chilova-piron-pcc_xavier-mourrat-directeur-du-gmh-alpes-activity-7122831661288812544-0b65' },
  { category: 'Gestion des conflits', title: 'Chicanrie', text: 'Ateliers de découverte et de formation pour appréhender les conflits interpersonnels et collectifs.', activity: '7111960029385175040', link: 'https://fr.linkedin.com/posts/elena-chilova-piron-pcc_la-chicanrie-venue-du-canada-propose-activity-7111960029385175040-B7Ro' },
  { category: 'Développement managérial', title: 'EDF Hydro — Encadrants', text: 'Conception et déploiement d’un cursus de professionnalisation des encadrants.', activity: '7001445299030233088', link: 'https://fr.linkedin.com/posts/elena-chilova-piron-pcc_les-collactifs-apr%C3%A8s-un-an-de-parcours-activity-7001445299030233088-cV0r' },
  { category: 'Management', title: 'Ville de Bezons', text: 'Un programme de développement des compétences managériales, avec des ateliers et des temps de co-développement.', activity: '7186014898139611137', link: 'https://fr.linkedin.com/posts/elena-chilova-piron-pcc_intellegencecollective-villedebezons-cr%C3%A9ativit%C3%A9-activity-7186014898139611137-LQ8j' },
];

export default function References() {
  const [activeId, setActiveId] = useState(testimonials[0].id);
  const selected = testimonials.find(item => item.id === activeId) ?? testimonials[0];

  return (
    <div className="new-site inner-page info-page references-page">
      <SEO title="Références | Eveyens" description="Découvrez les accompagnements et retours d’expérience Eveyens." />
      <section className="page-intro references-intro wrap">
        <Link className="back-link" to="/">Accueil / Références</Link>
        <div className="references-intro-grid">
          <div className="references-intro-copy">
            <h1>Nos références,<br /><em>leurs témoignages.</em></h1>
            <div className="references-heading-rule" aria-hidden="true" />
            <p>Découvrez les personnes et les organisations qui ont fait confiance à Eveyens, à travers leurs témoignages et les missions menées ensemble.</p>
            <div className="references-intro-actions"><a className="button button-dark" href="#temoignages">Voir les témoignages <ArrowUpRight size={17} /></a><a className="text-link" href="#missions">Explorer les missions <ArrowUpRight size={17} /></a></div>
          </div>
          <figure className="references-intro-visual"><img src="/image/references-linkedin/7304876779402354691.webp" alt="Moments d’échanges lors des Rencontres Savoie Mont Blanc d’EDF Hydro" /><figcaption>Rencontres Savoie Mont Blanc · EDF Hydro</figcaption></figure>
        </div>
      </section>

      <section className="references-testimonials wrap" id="temoignages" aria-labelledby="testimonials-title">
        <div className="references-testimonials-heading">
          <div><h2 id="testimonials-title">Ils partagent<br /><em>leur expérience.</em></h2><p>Découvrez les retours d’expérience liés à nos accompagnements.</p></div>
          <div className="testimonials-selector" aria-label="Choisir un accompagnement">
            {testimonials.map(item => <button key={item.id} type="button" className={`testimonial-button testimonial-button--${item.id}`} aria-pressed={selected.id === item.id} onClick={() => setActiveId(item.id)}>{item.label}</button>)}
          </div>
        </div>
        <div className={`testimonial-feature testimonial-feature--${selected.id}`}>
          <div className="testimonial-copy"><h3>{selected.title}</h3><p>{selected.description}</p><Link className="text-link" to={selected.offerLink}>Découvrir l’offre <ArrowUpRight size={18} /></Link></div>
          <div className="testimonial-media" key={selected.id}>
            {selected.video ? <video controls playsInline preload="metadata" aria-label="Retour d’expérience d’Amaury de Bonnaventure sur le CODIR du GEH Dordogne"><source src={selected.video} type="video/mp4" />Votre navigateur ne permet pas la lecture de cette vidéo.</video> : <div className="testimonial-awaiting"><span className="testimonial-awaiting-icon" aria-hidden="true"><Play size={24} /></span><p>Témoignage vidéo à venir</p></div>}
          </div>
        </div>
      </section>

      <section className="wrap references-projects" id="missions" aria-labelledby="projects-title">
        <div className="references-projects-heading"><h2 id="projects-title">Des missions,<br /><em>des expériences partagées.</em></h2><p>Retrouvez quelques accompagnements Eveyens et les publications LinkedIn qui les racontent.</p></div>
        <div className="references-project-grid">
          {projects.map(project => <article className="reference-project" id={`mission-${project.activity}`} key={project.activity}>
            <div className="reference-project-copy"><span>{project.category}</span><h3>{project.title}</h3><p>{project.text}</p></div>
            <div className="linkedin-post">
              <a className="linkedin-post-media" href={project.link} target="_blank" rel="noreferrer" aria-label={`Voir la publication LinkedIn : ${project.title}`}>
                <img src={`/image/references-linkedin/${project.activity}.webp`} alt="" loading="lazy" />
              </a>
              <iframe src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${project.activity}`} title={`Publication LinkedIn : ${project.title}`} loading="lazy" allowFullScreen />
            </div>
            <a className="reference-post-link" href={project.link} target="_blank" rel="noreferrer">Voir la publication sur LinkedIn <ArrowUpRight size={16} /></a>
          </article>)}
        </div>
      </section>
      <Footer />
    </div>
  );
}
