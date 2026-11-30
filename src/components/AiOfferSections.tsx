import { ArrowUpRight, Compass, GraduationCap, Layers3, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AiOfferSections() {
  return <>
    <section className="ai-offer-section" id="ia-sur-mesure" aria-labelledby="ai-custom-title">
      <div className="wrap ai-offer-layout">
        <div className="ai-offer-intro"><h2 id="ai-custom-title">Une IA qui s’adapte à votre organisation.</h2><div className="offer-heading-rule" aria-hidden="true"/><p>Nous partons de vos métiers, de vos outils et de vos équipes pour construire un accompagnement adapté à vos besoins.</p><Link to="/contact?offre=Intelligence%20artificielle&demande=audit" className="button offer-primary-button">Demander mon audit offert <ArrowUpRight size={18}/></Link></div>
        <div className="ai-offer-paths">
          <article><span className="ai-offer-icon"><Compass size={23}/></span><div><h3>Un audit offert pour commencer</h3><p>Échangeons sur votre contexte et vos besoins pour identifier les pistes d’utilisation de l’IA adaptées à votre organisation.</p></div></article>
          <article><span className="ai-offer-icon"><GraduationCap size={23}/></span><div><h3>Une formation adaptée à vos équipes</h3><p>Découvrez et prenez en main des outils comme ChatGPT, Claude ou Gemini, à partir de situations concrètes de votre quotidien.</p></div></article>
          <article><span className="ai-offer-icon"><Layers3 size={23}/></span><div><h3>Des solutions et une plateforme sur mesure</h3><p>Selon vos besoins, imaginons et mettons en place des assistants, automatisations ou une plateforme adaptée à vos usages. Le périmètre et l’intégration sont définis avec vous.</p></div></article>
          <article><span className="ai-offer-icon"><MessageCircle size={23}/></span><div><h3>Un séminaire pour imaginer ensemble</h3><p>Faites émerger les idées de vos équipes et explorez des démonstrateurs pour éclairer les prochaines étapes.</p></div></article>
        </div>
      </div>
    </section>
    <section className="ai-evyia-section" id="evyia" aria-labelledby="ai-evyia-title">
      <div className="wrap ai-evyia-layout"><div className="ai-evyia-copy"><span className="ai-evyia-label">EVYIA · COACHING DIGITAL</span><h2 id="ai-evyia-title">Un espace pour prendre du recul et faire évoluer son leadership.</h2><div className="offer-heading-rule" aria-hidden="true"/><p>Evyia est un environnement digital qui aide les managers et les dirigeants à clarifier leurs situations, explorer leur posture et ouvrir de nouvelles perspectives.</p><a className="button ai-evyia-link" href="https://evyia.fr" target="_blank" rel="noreferrer">Découvrir Evyia <ArrowUpRight size={18}/></a></div>
        <div className="ai-evyia-modules" aria-label="Les trois modules Evyia"><div className="ai-evyia-modules-title"><Sparkles size={20}/><strong>Trois façons d’avancer</strong></div><article><h3>Gate</h3><p>Clarifier la situation et formuler l’enjeu.</p></article><article><h3>Coach</h3><p>Explorer sa posture à travers un dialogue structuré.</p></article><article><h3>Perspectives</h3><p>Élargir sa réflexion avec de nouveaux points de vue.</p></article></div>
      </div>
    </section>
  </>;
}
