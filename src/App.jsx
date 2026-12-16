import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Instagram, Youtube, Menu, X, Sparkles, MoveUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import Avatar from './Avatar.jsx';

const links = [
  ['Home', '#home'], ['About', '#about'], ['Mindset', '#mindset'], ['Connect', '#connect']
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', { y: 28, opacity: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' });
      gsap.utils.toArray('.reveal').forEach(el => {
        gsap.fromTo(el, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
    });
    return () => ctx.revert();
  }, []);

  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home">AJAY<span>MAAX</span><i>.</i></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#connect">Let’s connect <ArrowUpRight size={16}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot"/> PERSONAL BRAND · INDIA</div>
          <h1>Become the<br/><em>next version</em><br/>of yourself.</h1>
          <p className="hero-lede">A space for motivation, stronger mindset and the small daily actions that create a bigger life.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#mindset">Explore the mindset <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#about">Discover AJAY <ArrowDown size={15}/></a>
          </div>
          <div className="hero-note"><span>01 / 04</span><i/> YOUR NEXT LEVEL STARTS WITH YOU.</div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"/>
          <div className="visual-grid"/>
          <div className="floating-tag tag-top"><Sparkles size={14}/> BUILT ON DISCIPLINE</div>
          <Avatar/>
          <div className="floating-tag tag-bottom"><span className="tag-dot"/> THE AJAY EXPERIENCE</div>
          <div className="visual-index">A<span>.</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="intro-section section-pad" id="about">
        <div className="section-label reveal"><span>01</span> / THE IDEA</div>
        <div className="intro-grid">
          <h2 className="reveal">Your growth<br/>is <em>your story.</em></h2>
          <div className="intro-copy reveal"><p>AJAYMAAX is about choosing progress over excuses. Real self-improvement is not one big moment — it is the work you repeat when nobody is watching.</p><p className="muted">No fake overnight-success stories. Just mindset, consistency and meaningful action.</p><a className="arrow-link" href="#mindset">The principles <MoveUpRight size={17}/></a></div>
        </div>
      </section>

      <section className="mindset-section section-pad" id="mindset">
        <div className="section-label reveal"><span>02</span> / THE MINDSET</div>
        <div className="section-heading reveal"><h2>Small actions.<br/><em>Different outcomes.</em></h2><p>Three foundations to keep moving forward.</p></div>
        <div className="principle-grid">
          <article className="principle-card reveal"><span className="card-number">01</span><div className="card-symbol">01</div><h3>Discipline</h3><p>Show up even when motivation is nowhere to be found.</p><span className="card-foot">CONSISTENCY OVER INTENSITY</span></article>
          <article className="principle-card featured reveal"><span className="card-number">02</span><div className="card-symbol">✳</div><h3>Mindset</h3><p>Change the way you think, and you change the choices you make.</p><span className="card-foot">THINK WITH INTENTION</span></article>
          <article className="principle-card reveal"><span className="card-number">03</span><div className="card-symbol">↗</div><h3>Growth</h3><p>Make learning, reflection and improvement part of every day.</p><span className="card-foot">PROGRESS IS A PRACTICE</span></article>
        </div>
      </section>

      <section className="quote-section"><div className="quote-mark">“</div><p className="reveal">You don't need a perfect start.<br/><em>You need to start, then stay consistent.</em></p><span>THE AJAYMAAX MINDSET</span></section>

      <section className="connect-section section-pad" id="connect">
        <div className="section-label reveal"><span>03</span> / STAY CONNECTED</div>
        <div className="connect-panel reveal"><div><div className="eyebrow"><span className="pulse-dot"/> FOLLOW THE JOURNEY</div><h2>Let’s grow<br/><em>together.</em></h2><p>Motivation and self-improvement, one post at a time.</p></div><div className="social-links"><a href="https://instagram.com/ajaymaax" target="_blank" rel="noreferrer"><Instagram/> Instagram <ArrowUpRight/></a><a href="#connect" aria-label="YouTube channel link to be added"><Youtube/> YouTube <ArrowUpRight/></a><a href="mailto:imajayupadhyay9@gmail.com"><MoveUpRight/> Email <ArrowUpRight/></a></div></div>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home">AJAY<span>MAAX</span><i>.</i></a><span>© {new Date().getFullYear()} AJAYMAAX. BUILT FOR THE NEXT LEVEL.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}