'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Leaf, RotateCcw, Sparkles } from 'lucide-react'

type Question = { title: string; hint?: string; options?: string[]; multiple?: boolean; other?: boolean; followUp?: string; followUpIf?: string }
const sections: { title: string; description: string; questions: Question[] }[] = [
  { title: 'About your skin', description: 'Let’s get to know your skin.', questions: [
    { title: 'What is your age?', options: ['Under 18', '18–20', '21–23', 'Over 23'] },
    { title: 'What is your skin type?', options: ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive', 'I don’t know'] },
    { title: 'How would you describe your skin?', options: ['Very sensitive', 'Slightly sensitive', 'Not sensitive', 'I don’t know'] },
    { title: 'What is your main skin concern?', options: ['Acne and pimples', 'Dark spots', 'Blackheads', 'Dryness', 'Excess oil', 'Uneven skin tone'], other: true },
    { title: 'Do you have more than one skin concern?', options: ['Yes', 'No'], followUp: 'If yes, please mention them', followUpIf: 'Yes' },
  ] },
  { title: 'Your skincare routine', description: 'There’s no right or wrong routine.', questions: [
    { title: 'Do you use skincare products regularly?', options: ['Every day', 'Sometimes', 'Rarely', 'Never'] },
    { title: 'How many skincare products do you usually use?', options: ['1–2', '3–4', '5 or more', 'None'] },
    { title: 'Which skincare products do you currently use?', hint: 'Choose all that apply.', options: ['Facial cleanser', 'Moisturiser', 'Sunscreen', 'Serum', 'Toner', 'Face mask', 'Exfoliator'], multiple: true },
    { title: 'What is the most important product in your routine?', options: ['Cleanser', 'Moisturiser', 'Sunscreen', 'Serum'], other: true },
    { title: 'Where do you usually buy your skincare products?', options: ['Pharmacy', 'Parapharmacy', 'Cosmetic shops', 'Online stores', 'Social media sellers'], other: true },
  ] },
  { title: 'French skincare brands', description: 'Tell us what you know and love.', questions: [
    { title: 'Which skincare brands do you know or use?', hint: 'Choose all that apply.', options: ['CeraVe', 'La Roche-Posay', 'Bioderma', 'Avène', 'Vichy', 'Garnier'], multiple: true, other: true },
    { title: 'Which brand do you prefer?', options: ['CeraVe', 'La Roche-Posay', 'Bioderma', 'Avène', 'Vichy', 'No preference'] },
    { title: 'Do you prefer French pharmacy skincare products?', options: ['Yes', 'No', 'No preference'] },
    { title: 'What matters most when choosing a skincare brand?', options: ['Quality', 'Affordable price', 'Ingredients', 'Brand reputation'] },
  ] },
  { title: 'Budget & preferences', description: 'A box that fits your life and budget.', questions: [
    { title: 'How much do you usually spend on skincare products per month?', options: ['Less than 1,500 DZD', '1,500–3,000 DZD', '3,000–5,000 DZD', 'More than 5,000 DZD'] },
    { title: 'How much would you be willing to pay for a personalised SkinBox?', options: ['Less than 2,000 DZD', '2,000–3,000 DZD', '3,000–4,000 DZD', 'More than 4,000 DZD'] },
    { title: 'What type of box would you prefer?', options: ['Basic box (essential products)', 'Complete skincare routine', 'Special box for acne', 'Hydration box', 'Glow and skin protection box'] },
  ] },
  { title: 'Safety & what matters', description: 'The details help us make thoughtful choices.', questions: [
    { title: 'Do you have any allergies or sensitivities to skincare ingredients?', options: ['Yes', 'No', 'Not sure'], followUp: 'If yes, which ingredients or products?', followUpIf: 'Yes' },
    { title: 'Would you be interested in buying a personalised skincare box containing original French pharmacy products?', options: ['Yes', 'No', 'Maybe'] },
    { title: 'What would encourage you to buy SkinBox?', hint: 'Choose all that apply.', options: ['Personalised products for my skin type', 'Affordable prices', 'Original French skincare brands', 'Professional product recommendations', 'Convenient delivery', 'Attractive packaging'], multiple: true, other: true },
  ] },
] satisfies { title: string; description: string; questions: Question[] }[]
const allQuestions = sections.flatMap((section) => section.questions)

export default function QuestionnairePage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const question = allQuestions[step]
  const sectionIndex = sections.findIndex((section) => section.questions.includes(question))
  const section = sections[sectionIndex]
  const total = allQuestions.length
  const progress = Math.round(((step + 1) / total) * 100)
  const answer = answers[step]
  const selected = Array.isArray(answer) ? answer : answer ? [answer] : []
  const canContinue = selected.length > 0
  const update = (value: string) => setAnswers((current) => {
    const prior = current[step]
    if (!question.multiple) return { ...current, [step]: value }
    const values = Array.isArray(prior) ? prior : []
    return { ...current, [step]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value] }
  })
  const next = () => setStep((current) => Math.min(current + 1, total))
  const previous = () => setStep((current) => Math.max(current - 1, 0))

  return <main className="questionnaire-page">
    <header className="quiz-header"><Link className="brand" href="/"><span className="brand-mark"><Leaf size={27}/></span><span><strong>SkinBox</strong><small>Your Skin, Your Needs, Your Box.</small></span></Link><Link className="quiz-back-home" href="/">Back to home</Link></header>
    <div className="quiz-shell">
      <aside className="quiz-aside"><span className="eyebrow"><Sparkles size={14}/> A LITTLE TIME FOR YOU</span><h1>Your skin story<br/><em>starts here.</em></h1><p>A few thoughtful questions help us understand your skin, your routine, and what matters to you.</p><div className="quiz-aside-note"><span><Leaf size={19}/></span><p><b>Your answers are anonymous.</b><small>This questionnaire takes about 5 minutes.</small></p></div><div className="quiz-step-list">{sections.map((item, index) => <div className={index === sectionIndex ? 'quiz-step active' : index < sectionIndex ? 'quiz-step complete' : 'quiz-step'} key={item.title}><span>{index < sectionIndex ? <Check size={15}/> : `0${index + 1}`}</span>{item.title}</div>)}</div></aside>
      <section className="quiz-card" aria-live="polite">
        {step < total ? <>
          <div className="quiz-progress-top"><span>QUESTION {String(step + 1).padStart(2, '0')} <i>OF {total}</i></span><span>{progress}%</span></div><div className="progress-track"><span style={{ width: `${progress}%` }}/></div>
          <div className="quiz-section-label">SECTION 0{sectionIndex + 1} <span>·</span> {section.title.toUpperCase()}</div>
          <h2>{question.title}</h2><p className="quiz-hint">{question.hint || section.description}</p>
          <div className="answer-grid">{question.options?.map((option) => <button type="button" className={`answer-option ${selected.includes(option) ? 'selected' : ''}`} key={option} onClick={() => update(option)} aria-pressed={selected.includes(option)}><span className="answer-check">{selected.includes(option) && <Check size={14}/>}</span>{option}</button>)}{question.other && <label className={`answer-option other-option ${selected.includes('Other') ? 'selected' : ''}`}><input type={question.multiple ? 'checkbox' : 'radio'} checked={selected.includes('Other')} onChange={() => update('Other')} aria-label="Other"/><span>Other</span><input className="other-input" aria-label="Please specify other answer" placeholder="Please specify" onFocus={() => !selected.includes('Other') && update('Other')} onChange={(event) => setAnswers((current) => ({ ...current, [`${step}-other`]: event.target.value }))}/></label>}</div>
          {question.followUp && selected.includes(question.followUpIf || '') && <label className="follow-up-field"><span>{question.followUp}</span><textarea rows={3} value={typeof answers[`${step}-followup`] === 'string' ? answers[`${step}-followup`] as string : ''} onChange={(event) => setAnswers((current) => ({ ...current, [`${step}-followup`]: event.target.value }))} placeholder="Share anything you’d like us to know…"/></label>}
          <div className="quiz-controls"><button className="quiz-prev" type="button" onClick={previous} disabled={step === 0}><ArrowLeft size={16}/> Back</button><button className="button button-primary quiz-next" type="button" onClick={next} disabled={!canContinue}>{step === total - 1 ? 'Finish questionnaire' : 'Continue'} <ArrowRight size={16}/></button></div>
        </> : <div className="quiz-complete"><span className="complete-icon"><Check size={28}/></span><span className="eyebrow">THANK YOU FOR SHARING</span><h2>Your skin story<br/><em>is a little clearer.</em></h2><p>Your answers can help shape a more thoughtful SkinBox experience for women in Algeria. We appreciate your time.</p><Link className="button button-primary" href="/">Back to SkinBox <ArrowRight size={16}/></Link><button className="restart-button" onClick={() => { setStep(0); setAnswers({}) }}><RotateCcw size={14}/> Start again</button></div>}
      </section>
    </div>
    <footer className="quiz-footer"><span>SKINBOX · YOUR SKIN, YOUR NEEDS, YOUR BOX</span><span>Thank you for your time and honest answers.</span></footer>
  </main>
}
