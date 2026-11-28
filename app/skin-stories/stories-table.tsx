'use client'

import { useEffect, useRef, useState } from 'react'
import { Eye, X } from 'lucide-react'
import type { SkinStoryAnswers } from '@/lib/db/schema'

type Story = {
  id: string
  number: number
  sharedAt: string
  answers: SkinStoryAnswers
  fullName: string
  email: string
  phone: string
  preferredBox: string
}

const questions = [
  'What is your age?',
  'What is your skin type?',
  'How would you describe your skin?',
  'What is your main skin concern?',
  'Do you have more than one skin concern?',
  'Do you use skincare products regularly?',
  'How many skincare products do you usually use?',
  'Which skincare products do you currently use?',
  'What is the most important product in your routine?',
  'Where do you usually buy your skincare products?',
  'Which skincare brands do you know or use?',
  'Which brand do you prefer?',
  'Do you prefer French pharmacy skincare products?',
  'What matters most when choosing a skincare brand?',
  'How much do you usually spend on skincare products per month?',
  'How much would you be willing to pay for a personalised SkinBox?',
  'What type of box would you prefer?',
  'Do you have any allergies or sensitivities to skincare ingredients?',
  'Would you be interested in buying a personalised skincare box containing original French pharmacy products?',
  'What would encourage you to buy SkinBox?',
]

function answerText(answers: SkinStoryAnswers, index: number) {
  const answer = answers[String(index)]
  const choices = Array.isArray(answer) ? answer : answer ? [answer] : []
  const visibleChoices = choices.filter((choice) => choice !== 'Other')
  const otherAnswer = answers[`${index}-other`]
  const other = typeof otherAnswer === 'string' ? otherAnswer.trim() : ''
  if (choices.includes('Other')) visibleChoices.push(other ? `Other: ${other}` : 'Other')
  const followUpAnswer = answers[`${index}-followup`]
  const followUp = typeof followUpAnswer === 'string' ? followUpAnswer.trim() : ''
  return [visibleChoices.join(', '), followUp].filter(Boolean).join(' — ') || 'Not answered'
}

export function StoriesTable({ stories }: { stories: Story[] }) {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (selectedStory) dialogRef.current?.showModal()
  }, [selectedStory])

  return <>
    <div className="stories-table-wrap">
      <table className="stories-table">
        <caption className="sr-only">Skin story submissions with contact details and questionnaire responses</caption>
        <thead><tr><th scope="col">Story</th><th scope="col">Full name</th><th scope="col">Email</th><th scope="col">Phone</th><th scope="col">Preferred box</th><th scope="col">Full story</th></tr></thead>
        <tbody>{stories.map((story) => <tr key={story.id}>
          <th scope="row">#{String(story.number).padStart(3, '0')}<small>Shared {story.sharedAt}</small></th>
          <td>{story.fullName}</td><td>{story.email}</td><td>{story.phone}</td>
          <td>{story.preferredBox}</td>
          <td><button className="story-view-button" type="button" onClick={() => setSelectedStory(story)} aria-label={`View full story ${story.number}`}><Eye size={15} /> View story</button></td>
        </tr>)}</tbody>
      </table>
    </div>
    {selectedStory && <dialog ref={dialogRef} className="story-dialog" aria-labelledby="story-dialog-title" onClose={() => setSelectedStory(null)}>
      <div className="story-dialog-head"><div><span className="eyebrow">SHARED WITH CARE</span><h2 id="story-dialog-title">Story #{String(selectedStory.number).padStart(3, '0')}</h2><p>Shared {selectedStory.sharedAt}</p></div><button type="button" className="story-dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close story"><X size={19} /></button></div>
      <section className="story-dialog-contact"><h3>Contact details</h3><p><strong>Full name:</strong> {selectedStory.fullName}</p><p><strong>Email:</strong> {selectedStory.email}</p><p><strong>Phone:</strong> {selectedStory.phone}</p></section>
      <div className="story-dialog-content">{questions.map((question, index) => <section key={index}><h3>{question}</h3><p>{answerText(selectedStory.answers, index)}</p></section>)}</div>
    </dialog>}
  </>
}
