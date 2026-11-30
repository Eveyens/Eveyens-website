import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Network, Sparkles, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';

const panels = [
  {
    id: 'codir',
    name: 'CODIR multisite',
    title: 'Faites de votre CODIR une véritable équipe.',
    description: 'Un accompagnement de six mois pour construire une responsabilité collective et faire vivre vos décisions au-delà des réunions.',
    benefits: ['Dépasser les silos entre sites', 'Partager les responsabilités', 'Transformer les décisions en actions'],
    link: '/offres/organisations-multisites',
    image: '/image/group-session.webp',
    imageAlt: 'Une séance collective animée par Eveyens',
    imageCaption: 'Une séance collective animée par Eveyens',
    icon: Network,
  },
  {
    id: 'leadership',
    name: 'Femmes & leadership',
    title: 'Femmes managers, affirmez votre leadership.',
    description: 'Des espaces de coaching et de partage pour faire grandir les femmes dans leurs responsabilités et leurs pratiques managériales.',
    benefits: ['Affirmer sa posture de manager', 'Avancer avec un groupe de pairs', 'Agir sur ses situations concrètes'],
    link: '/offres/femmes-manageuses',
    image: '/image/redesign/leadership-collectif.webp',
    imageAlt: 'Illustration de femmes échangeant autour d’une table',
    imageCaption: 'Illustration — avancer avec un groupe de pairs',
    icon: UsersRound,
  },
  {
    id: 'ia',
    name: 'Intelligence artificielle',
    title: 'Une IA adaptée à vos équipes et à vos besoins.',
    description: 'Audit offert, formation ou solutions sur mesure : adoptez l’IA à votre rythme et découvrez Evyia, notre environnement de coaching digital.',
    benefits: ['Identifier vos besoins avec un audit offert', 'Former vos équipes ou créer une solution adaptée', 'Développer votre leadership avec Evyia'],
    link: '/offres/intelligence-artificielle',
    icon: Sparkles,
  },
];

export default function OfferAccordion() {
  const [active, setActive] = useState(0);
  const [showCue, setShowCue] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTimer = useRef<number | undefined>();

  useEffect(() => () => window.clearTimeout(scrollTimer.current), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShowCue(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function selectPanel(index: number) {
    if (index === active) return;
    setActive(index);
    window.clearTimeout(scrollTimer.current);
    if (!window.matchMedia('(max-width: 1024px)').matches) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTimer.current = window.setTimeout(() => {
      const panel = panelRefs.current[index];
      if (!panel) return;
      const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 70;
      const top = window.scrollY + panel.getBoundingClientRect().top - headerHeight - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'instant' : 'smooth' });
    }, reducedMotion ? 0 : 440);
  }

  return (
    <section className="offers-accordion-section" id="offres" aria-labelledby="offers-accordion-title" ref={sectionRef}>
      <div className="wrap">
        <div className="offers-accordion-heading">
          <div><h2 id="offers-accordion-title">Trois enjeux.<br/><em>Un élan commun.</em></h2></div>
          <p>Choisissez l’accompagnement qui répond aux enjeux de votre organisation.</p>
        </div>
        <div className={`offers-picker ${showCue ? 'offers-picker--visible' : ''}`} aria-label="Choisir un accompagnement">
          <p className="offers-picker-hint">Explorez nos 3 accompagnements <ArrowDownRight size={16} aria-hidden="true"/></p>
          <div className="offers-picker-options">
            {panels.map((panel, index) => {
              const Icon = panel.icon;
              return <button key={panel.id} type="button" className={`offers-picker-button offers-picker-button--${panel.id} ${active === index ? 'is-active' : ''}`} aria-pressed={active === index} aria-controls={`panel-${panel.id}`} onClick={() => selectPanel(index)}><span className="offers-picker-icon"><Icon size={18} strokeWidth={1.8}/></span><span>{panel.name}</span><ArrowDownRight className="offers-picker-arrow" size={16} aria-hidden="true"/></button>;
            })}
          </div>
        </div>
        <div className="offers-accordion">
          {panels.map((panel, index) => {
            const open = active === index;
            const Icon = panel.icon;
            return (
              <article className={`accordion-panel accordion-panel--${panel.id} ${open ? 'is-open' : ''}`} key={panel.id} ref={element => { panelRefs.current[index] = element; }}>
                <h3 className="accordion-panel-heading">
                  <button className="accordion-rail" type="button" aria-expanded={open} aria-disabled={open} aria-controls={`panel-${panel.id}`} id={`trigger-${panel.id}`} onClick={() => selectPanel(index)}>
                    <span className="accordion-rail-icon"><Icon size={22} strokeWidth={1.7}/></span>
                    <span className="accordion-rail-name">{panel.name}</span>
                    <span className="accordion-rail-arrow"><ArrowDownRight size={19}/></span>
                  </button>
                </h3>
                <div className="accordion-panel-viewport" id={`panel-${panel.id}`} role="region" aria-labelledby={`trigger-${panel.id}`} aria-hidden={!open}>
                  {open && <div className="accordion-panel-body">
                    <div className="accordion-copy"><h4>{panel.title}</h4><p>{panel.description}</p><ul>{panel.benefits.map(benefit => <li key={benefit}><span className="accordion-check"><Check size={14} strokeWidth={2.3}/></span>{benefit}</li>)}</ul><Link to={panel.link} className="accordion-link">Découvrir l’offre <ArrowUpRight size={17}/></Link></div>
                    <div className="accordion-visual">{panel.id === 'ia' ? <div className="ai-journey" aria-label="Deux volets : l’IA sur mesure et Evyia"><span className="ai-journey-label">Deux approches pour avancer</span><div className="ai-journey-path"><span>Votre IA sur mesure</span><i/><span>Evyia · coaching digital</span></div><div className="ai-journey-orbit orbit-a"/><div className="ai-journey-orbit orbit-b"/></div> : <figure><img src={panel.image} alt={panel.imageAlt} loading="lazy"/><figcaption>{panel.imageCaption}</figcaption></figure>}</div>
                  </div>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
