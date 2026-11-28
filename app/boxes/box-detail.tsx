'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Droplets, Heart, Leaf, ShieldCheck, Sparkles, Sun } from 'lucide-react'
import type { ComponentType } from 'react'
import type { BoxRecommendation, ProductIcon } from './recommendations'
import './box-detail.css'

const productIcons: Record<ProductIcon, ComponentType<{ size?: number; 'aria-hidden'?: boolean }>> = {
  cleanser: Droplets,
  moisturizer: Heart,
  serum: Sparkles,
  sunscreen: Sun,
  treatment: ShieldCheck,
}

export function BoxDetail({ box }: { box: BoxRecommendation }) {
  return (
    <main className="box-detail-page">
      <header className="quiz-header box-detail-header">
        <Link className="brand" href="/" aria-label="SkinBox home"><span className="brand-mark"><Leaf size={27} /></span><span><strong>SkinBox</strong><small>Your Skin, Your Needs, Your Box.</small></span></Link>
        <Link className="quiz-back-home" href="/#boxes">All skin boxes</Link>
      </header>

      <section className="box-detail-hero">
        <div className="box-detail-copy">
          <Link className="box-detail-back" href="/#boxes"><ArrowLeft size={15} /> Back to all boxes</Link>
          <span className="eyebrow"><Sparkles size={14} /> CURATED FOR {box.skinType.toUpperCase()}</span>
          <h1>{box.title}</h1>
          <p>{box.description}</p>
          <div className="box-fit-note"><span><Check size={16} /></span><p><strong>A thoughtful place to start</strong><small>{box.bestFor}</small></p></div>
          <Link className="button button-primary" href="/questionnaire">Find my personal fit <ArrowRight size={16} /></Link>
        </div>
        <div className="box-detail-image-wrap"><img src="/skincare-edit.png" alt="A curated selection of gentle skincare bottles and jars" /><span className="box-image-caption">A FEW THOUGHTFUL ESSENTIALS</span></div>
      </section>

      <section className="box-products" aria-labelledby="box-products-heading">
        <div className="box-section-heading"><span className="eyebrow">EXAMPLE PRODUCT PICKS</span><h2 id="box-products-heading">A routine, made <em>simple.</em></h2><p>These are product types to explore for this skin profile. Choose formulas that suit your skin and budget.</p></div>
        <div className="box-product-grid">
          {box.products.map((product, index) => {
            const Icon = productIcons[product.icon]
            return <article className="box-product-card" key={product.name}>
              <div className={`box-product-art product-tone-${index + 1}`}><span className="box-product-number">0{index + 1}</span><span className="box-product-icon"><Icon size={25} aria-hidden /></span><span className="box-product-art-label">SKINBOX · DAILY CARE</span></div>
              <div className="box-product-copy"><span className="box-product-category">{product.category}</span><h3>{product.name}</h3><p>{product.benefit}</p></div>
            </article>
          })}
        </div>
      </section>

      <section className="box-routine" aria-labelledby="routine-heading">
        <div className="box-section-heading"><span className="eyebrow">YOUR DAILY RHYTHM</span><h2 id="routine-heading">Keep it <em>gentle.</em></h2><p>Start with the essentials and introduce new products one at a time.</p></div>
        <div className="routine-grid">{box.routine.map((routine) => <article className="routine-card" key={routine.time}><span className="routine-time">{routine.time}</span><ol>{routine.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol></article>)}</div>
        <p className="box-safety-note">Patch test new products, check ingredient lists for known allergies, and seek professional advice for persistent skin concerns. Recommendations are general guidance, not medical advice.</p>
      </section>

      <section className="box-detail-cta"><div><span className="eyebrow">READY FOR YOUR ROUTINE?</span><h2>Your skin is one of a kind.</h2><p>Take the skin analysis to get a more personal recommendation.</p></div><Link className="button button-light" href="/questionnaire">Start skin analysis <ArrowRight size={16} /></Link></section>
      <footer className="box-detail-footer"><Link href="/">SkinBox</Link><span>Thoughtful skincare, made personal.</span><Link href="/questionnaire">Build your box</Link></footer>
    </main>
  )
}
