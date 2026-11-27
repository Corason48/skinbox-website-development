'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Leaf, RotateCcw, Sparkles } from 'lucide-react'

type Question = { title: string; hint?: string; options?: string[]; multiple?: boolean; other?: boolean; followUp?: string; followUpIf?: string }
type ContactDetails = { fullName: string; phone: string; email: string }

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
]

const allQuestions = sections.flatMap((section) => section.questions)

export default function QuestionnairePage() {
  const [step, setStep] = useState(-1)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [contact, setContact] = useState<ContactDetails>({ fullName: '', phone: '', email: '' })
  const [sharePublicStory, setSharePublicStory] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const questionIndex = Math.min(Math.max(step, 0), allQuestions.length - 1)
  const question = allQuestions[questionIndex]
  const sectionIndex = step < 0 ? 0 : sections.findIndex((section) => section.questions.includes(question))
  const section = sections[sectionIndex]
  const total = allQuestions.length
  const progress = step < 0 ? 0 : Math.round((Math.min(step + 1, total) / total) * 100)
  const answer = answers[questionIndex]
  const selected = Array.isArray(answer) ? answer : answer ? [answer] : []
  const canContinue = selected.length > 0

  const update = (value: string) => setAnswers((current) => {
    const prior = current[questionIndex]
    if (!question.multiple) return { ...current, [questionIndex]: value }
    const values = Array.isArray(prior) ? prior : []
    return { ...current, [questionIndex]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value] }
  })

  const updateContact = (field: keyof ContactDetails, value: string) => setContact((current) => ({ ...current, [field]: value }))
  const next = () => setStep((current) => Math.min(current + 1, total))
  const previous = () => setStep((current) => Math.max(current - 1, -1))

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setContact((current) => ({ fullName: current.fullName.trim(), phone: current.phone.trim(), email: current.email.trim() }))
    setStep(0)
  }

  const submitStory = async () => {
    setIsSaving(true)
    setSubmitError('')
    try {
      const response = await fetch('/api/skin-stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact, answers, sharePublicStory }),
      })
      if (!response.ok) {
        const result = await response.json().catch(() => null)
        throw new Error(result?.error || 'We couldn’t save your story. Please try again.')
      }
      setStep(total + 1)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'We couldn’t save your story. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const answerText = (index: number) => {
    const rawAnswer = answers[index]
    const choices = Array.isArray(rawAnswer) ? rawAnswer : rawAnswer ? [rawAnswer] : []
    const other = typeof answers[`${index}-other`] === 'string' ? (answers[`${index}-other`] as string).trim() : ''
    const visibleChoices = choices.filter((item) => item !== 'Other')
    if (choices.includes('Other') && other) visibleChoices.push(`Other: ${other}`)
    const followUp = typeof answers[`${index}-followup`] === 'string' ? (answers[`${index}-followup`] as string).trim() : ''
    return [visibleChoices.join(', ') || 'Not answered', followUp].filter(Boolean).join(' — ')
  }

  return <main className="questionnaire-page">
    <header className="quiz-header"><Link className="brand" href="/"><span className="brand-mark"><Leaf size={27}/></span><span><strong>SkinBox</strong><small>Your Skin, Your Needs, Your Box.</small></span></Link><Link className="quiz-back-home" href="/">Back to home</Link></header>
    <div className="quiz-shell">
      <aside className="quiz-aside"><span className="eyebrow"><Sparkles size={14}/> A LITTLE TIME FOR YOU</span><h1>Your skin story<br/><em>starts here.</em></h1><p>A few thoughtful questions help us understand your skin, your routine, and what matters to you.</p><div className="quiz-aside-note"><span><Leaf size={19}/></span><p><b>Your details stay private.</b><small>We’ll only publish an anonymous summary if you opt in.</small></p></div><div className="quiz-step-list">{sections.map((item, index) => <div className={index === sectionIndex ? 'quiz-step active' : index < sectionIndex ? 'quiz-step complete' : 'quiz-step'} key={item.title}><span>{index < sectionIndex ? <Check size={15}/> : `0${index + 1}`}</span>{item.title}</div>)}</div></aside>
      <section className="quiz-card" aria-live="polite">
        {step === -1 ? <>
          <div className="quiz-progress-top"><span>BEFORE WE BEGIN</span><span>YOUR DETAILS</span></div><div className="progress-track"><span style={{ width: '0%' }}/></div>
          <div className="quiz-section-label">A QUICK INTRODUCTION</div><h2>How can we reach you?</h2><p className="quiz-hint">Share your contact details so we can follow up about your SkinBox skin story.</p>
          <form className="contact-form" onSubmit={submitContact}>
            <label className="contact-field"><span>Full name</span><input autoComplete="name" maxLength={120} name="fullName" onChange={(event) => updateContact('fullName', event.target.value)} placeholder="Your full name" required value={contact.fullName}/></label>
            <label className="contact-field"><span>Phone number</span><input autoComplete="tel" maxLength={30} name="phone" onChange={(event) => updateContact('phone', event.target.value)} placeholder="+213 …" required type="tel" value={contact.phone}/></label>
            <label className="contact-field"><span>Email address</span><input autoComplete="email" maxLength={254} name="email" onChange={(event) => updateContact('email', event.target.value)} placeholder="you@example.com" required type="email" value={contact.email}/></label>
            <label className="story-consent"><input checked={sharePublicStory} onChange={(event) => setSharePublicStory(event.target.checked)} type="checkbox"/><span><strong>Share an anonymous summary</strong><small>I agree that a short summary of my skin type and routine preferences may appear on the Skin Stories page. My name, contact details, and allergy answers will never be shown.</small></span></label>
            <div className="quiz-controls"><span className="contact-privacy">Your contact details are kept private.</span><button className="button button-primary quiz-next" type="submit">Continue <ArrowRight size={16}/></button></div>
          </form>
        </> : step < total ? <>
          <div className="quiz-progress-top"><span>QUESTION {String(step + 1).padStart(2, '0')} <i>OF {total}</i></span><span>{progress}%</span></div><div className="progress-track"><span style={{ width: `${progress}%` }}/></div>
          <div className="quiz-section-label">SECTION 0{sectionIndex + 1} <span>·</span> {section.title.toUpperCase()}</div>
          <h2>{question.title}</h2><p className="quiz-hint">{question.hint || section.description}</p>
          <div className="answer-grid">{question.options?.map((option) => <button type="button" className={`answer-option ${selected.includes(option) ? 'selected' : ''}`} key={option} onClick={() => update(option)} aria-pressed={selected.includes(option)}><span className="answer-check">{selected.includes(option) && <Check size={14}/>}</span>{option}</button>)}{question.other && <label className={`answer-option other-option ${selected.includes('Other') ? 'selected' : ''}`}><input type={question.multiple ? 'checkbox' : 'radio'} checked={selected.includes('Other')} onChange={() => update('Other')} aria-label="Other"/><span>Other</span><input className="other-input" aria-label="Please specify other answer" placeholder="Please specify" onFocus={() => !selected.includes('Other') && update('Other')} onChange={(event) => setAnswers((current) => ({ ...current, [`${questionIndex}-other`]: event.target.value }))}/></label>}</div>
          {question.followUp && selected.includes(question.followUpIf || '') && <label className="follow-up-field"><span>{question.followUp}</span><textarea rows={3} value={typeof answers[`${questionIndex}-followup`] === 'string' ? answers[`${questionIndex}-followup`] as string : ''} onChange={(event) => setAnswers((current) => ({ ...current, [`${questionIndex}-followup`]: event.target.value }))} placeholder="Share anything you’d like us to know…"/></label>}
          <div className="quiz-controls"><button className="quiz-prev" type="button" onClick={previous}><ArrowLeft size={16}/> Back</button><button className="button button-primary quiz-next" type="button" onClick={next} disabled={!canContinue}>{step === total - 1 ? 'Review your answers' : 'Continue'} <ArrowRight size={16}/></button></div>
        </> : step === total ? <>
          <div className="quiz-progress-top"><span>FINAL CHECK</span><span>{total} ANSWERS</span></div><div className="progress-track"><span style={{ width: '100%' }}/></div>
          <div className="quiz-section-label">YOUR SKIN STORY</div><h2>Review your answers</h2><p className="quiz-hint">Take a moment to check everything. You can go back and make changes before sending.</p>
          <div className="review-contact"><span>CONTACT DETAILS</span><strong>{contact.fullName}</strong><p>{contact.email} · {contact.phone}</p><small>Your contact details are private and won’t appear on the Skin Stories page.</small></div>
          <div className="review-list">{sections.map((item) => <section className="review-section" key={item.title}><h3>{item.title}</h3>{item.questions.map((itemQuestion) => { const index = allQuestions.indexOf(itemQuestion); return <div className="review-answer" key={itemQuestion.title}><strong>{itemQuestion.title}</strong><p>{answerText(index)}</p></div> })}</section>)}</div>
          <p className="review-consent">{sharePublicStory ? 'You opted in to share an anonymous summary of selected skin and routine preferences. Your name, contact information, and allergy answers stay private.' : 'Your story will be saved privately. It won’t appear on the Skin Stories page.'}</p>
          {submitError && <p className="submit-error" role="alert">{submitError}</p>}
          <div className="quiz-controls"><button className="quiz-prev" type="button" onClick={previous} disabled={isSaving}><ArrowLeft size={16}/> Edit answers</button><button className="button button-primary quiz-next" type="button" onClick={submitStory} disabled={isSaving}>{isSaving ? 'Saving…' : 'Submit skin story'} {!isSaving && <ArrowRight size={16}/>}</button></div>
        </> : <div className="quiz-complete"><span className="complete-icon"><Check size={28}/></span><span className="eyebrow">THANK YOU FOR SHARING</span><h2>Your skin story<br/><em>is a little clearer.</em></h2><p>Your answers have been saved securely. {sharePublicStory ? 'Your anonymous summary will be included on the Skin Stories page.' : 'Your story will remain private.'} We appreciate your time.</p><Link className="button button-primary" href="/">Back to SkinBox <ArrowRight size={16}/></Link><button className="restart-button" onClick={() => { setStep(-1); setAnswers({}); setContact({ fullName: '', phone: '', email: '' }); setSharePublicStory(false); setSubmitError('') }}><RotateCcw size={14}/> Start again</button></div>}
      </section>
    </div>
    <footer className="quiz-footer"><span>SKINBOX · YOUR SKIN, YOUR NEEDS, YOUR BOX</span><span>Thank you for your time and honest answers.</span></footer>
  </main>
}
