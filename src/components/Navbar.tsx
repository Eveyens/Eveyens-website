import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navigation = [
  { name: 'Nos offres', hash: '#offres' },
  { name: 'Références', hash: '#references' },
  { name: 'À propos', hash: '#a-propos' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();
  return <header className="site-header"><nav className="nav-inner wrap" aria-label="Navigation principale">
    <Link to="/" className="brand" onClick={() => setIsOpen(false)} aria-label="Eveyens, accueil">eveyens<span>.</span></Link>
    <div className="nav-links">{navigation.map((item) => <Link key={item.hash} to={`/${item.hash}`} className={pathname === '/' && hash === item.hash ? 'active' : ''}>{item.name}</Link>)}</div>
    <Link to="/contact" className="nav-cta">Parlons de votre projet <ArrowUpRight size={16} /></Link>
    <button className="menu-toggle" aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X /> : <Menu />}</button>
  </nav>{isOpen && <div className="mobile-menu" id="mobile-menu">{navigation.map((item) => <Link key={item.hash} to={`/${item.hash}`} onClick={() => setIsOpen(false)}>{item.name}<ArrowUpRight size={18}/></Link>)}<Link to="/contact" onClick={() => setIsOpen(false)}>Parlons de votre projet <ArrowUpRight size={18}/></Link></div>}</header>;
}
