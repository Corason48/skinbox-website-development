import Link from 'next/link'
import { ArrowRight, BadgeCheck, Droplets, Gem, Headset, Leaf, Menu, ShieldCheck, Sparkles, Truck } from 'lucide-react'

const boxes = [
  { icon: Droplets, title: 'Dry skin', text: 'Deep hydration & nourishment', slug: 'dry-skin' },
  { icon: Sparkles, title: 'Oily skin', text: 'Oil control & a fresh feel', slug: 'oily-skin' },
  { icon: Leaf, title: 'Combination', text: 'Balance for every zone', slug: 'combination' },
  { icon: ShieldCheck, title: 'Sensitive skin', text: 'Gentle care, thoughtfully chosen', slug: 'sensitive-skin' },
  { icon: Gem, title: 'Glow & care', text: 'A routine made for your goals', slug: 'glow-care' },
]

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="SkinBox home"><span className="brand-mark"><Leaf size={30} /></span><span><strong>SkinBox</strong><small>Your Skin, Your Needs, Your Box.</small></span></Link>
        <nav aria-label="Main navigation"><a href="#about">About us</a><a href="#boxes">Our boxes</a><Link href="/questionnaire">Skin analysis</Link><Link href="/skin-stories">Skin stories</Link></nav>
        <Link className="header-cta" href="/questionnaire">Build your box <ArrowRight size={16} /></Link>
        <details className="mobile-nav"><summary aria-label="Open navigation"><Menu /></summary><div><a href="#about">About us</a><a href="#boxes">Our boxes</a><Link href="/questionnaire">Skin analysis</Link><Link href="/skin-stories">Skin stories</Link></div></details>
      </header>

      <section className="hero" id="about">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={15} /> SKINCARE, MADE PERSONAL</span>
          <h1>Your skin deserves care that feels <em>like you.</em></h1>
          <p>Tell us what your skin needs. We’ll curate a thoughtful skincare box and a simple routine, just for you.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/questionnaire">Discover your skin <ArrowRight size={17} /></Link><span className="micro-note">A thoughtful 5-minute skin check-in</span></div>
          <div className="hero-proof"><span className="proof-icon"><BadgeCheck size={17} /></span><span>Personalised for women in Algeria<br /><b>Original products · DZD-friendly options</b></span></div>
        </div>
        <div className="hero-image-wrap"><img className="hero-image" src="/skinbox-hero.png" alt="A woman enjoying a gentle skincare ritual" /><div className="image-note"><span>YOUR ROUTINE,</span><strong>reimagined.</strong><small>SkinBox · Algeria</small></div><span className="image-sparkle sparkle-one">✳</span><span className="image-sparkle sparkle-two">✧</span></div>
        <div className="hero-bottom"><span>01 / YOUR SKIN</span><span className="hero-line"/><span>PERSONALISED CARE, WITH HEART</span></div>
      </section>

      <section className="trust-strip" aria-label="SkinBox benefits"><div><Gem /><span><b>Made for you</b><small>Personalised skincare</small></span></div><div><Truck /><span><b>Across Algeria</b><small>Delivery to your door</small></span></div><div><ShieldCheck /><span><b>Brands you trust</b><small>Carefully selected</small></span></div><div><Headset /><span><b>Here to help</b><small>Support, always</small></span></div></section>

      <section className="boxes-section" id="boxes"><div className="section-heading"><span className="eyebrow">A BOX THAT GETS YOU</span><h2>Skincare should feel <em>simple.</em></h2><p>Whether you’re starting fresh or fine-tuning your routine, your box begins with your needs.</p></div><div className="box-grid">{boxes.map(({ icon: Icon, title, text, slug }, index) => <article className="skin-card" key={title}><span className="card-number">0{index + 1}</span><span className="card-icon"><Icon /></span><h3>{title}</h3><p>{text}</p><Link href={`/boxes/${slug}`} aria-label={`Find your ${title} SkinBox`}>Find your fit <ArrowRight size={15} /></Link></article>)}</div></section>

      <section className="how-section"><div className="how-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="how-seal"><Leaf size={38}/><span>SKINBOX</span><small>CARE, CURATED</small></div><span className="how-star">✳</span></div><div className="how-copy"><span className="eyebrow">YOUR SKIN, YOUR NEEDS, YOUR BOX</span><h2>A little insight.<br/><em>A lot more confidence.</em></h2><p>Share your skin type, what matters to you, and the budget that feels right. We’ll use your answers to shape a considered product selection and a routine guide that’s easy to follow.</p><div className="steps"><div><span>01</span><p><b>Tell us about you</b><small>Your skin, habits & preferences</small></p></div><div><span>02</span><p><b>We curate your box</b><small>Chosen around your answers</small></p></div><div><span>03</span><p><b>Feel good in your routine</b><small>Simple guidance, made personal</small></p></div></div><Link className="button button-primary" href="/questionnaire">Start your skin analysis <ArrowRight size={17}/></Link></div></section>

      <section className="closing-cta"><span className="closing-flower">✿</span><div><span className="eyebrow">YOUR NEXT CHAPTER IN SKINCARE</span><h2>Ready to meet your SkinBox?</h2><p>Your answers are a first step toward a routine that feels right for you.</p></div><Link className="button button-light" href="/questionnaire">Build my SkinBox <ArrowRight size={17}/></Link></section>
      <footer className="footer"><Link className="footer-brand" href="/">SkinBox<span>®</span></Link><p>Your Skin, Your Needs, Your Box.</p><span>Made with care for women in Algeria · <Link href="/skin-stories">Skin stories</Link> · <a href="mailto:hello@skinbox.dz">Say hello</a></span><small>SkinBox is a personalised skincare service. Product recommendations are not medical advice.</small></footer>
    </main>
  )
}
