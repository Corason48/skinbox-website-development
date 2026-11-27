'use client'

import { useEffect, useRef, useState } from 'react'
import { Eye, X } from 'lucide-react'
import type { SkinStoryAnswers } from '@/lib/db/schema'

type Story = {
  id: string
  number: number
  sharedAt: string
  answers: SkinStoryAnswers
  preferredBox: string
}

const publicDetails = [
  { label: 'Skin type', index: 1 },
  { label: 'Main concern', index: 3 },
  { label: 'Routine', index: 5 },
  { label: 'Monthly budget', index: 14 },
  { label: 'Preferred box', index: 16 },
]

function answerText(answers: SkinStoryAnswers, index: number) {
  const answer = answers[String(index)]
  const choices = Array.isArray(answer) ? answer : answer ? [answer] : []
  return choices.filter((choice) => choice !== 'Other').join(', ') || '—'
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
        <caption className="sr-only">Anonymous skin stories shared by participants who opted in</caption>
        <thead><tr><th scope="col">Story</th><th scope="col">Preferred box</th><th scope="col">Full story</th></tr></thead>
        <tbody>{stories.map((story) => <tr key={story.id}>
          <th scope="row">#{String(story.number).padStart(3, '0')}<small>Shared {story.sharedAt}</small></th>
          <td>{story.preferredBox}</td>
          <td><button className="story-view-button" type="button" onClick={() => setSelectedStory(story)} aria-label={`View full public story ${story.number}`}><Eye size={15} /> View story</button></td>
        </tr>)}</tbody>
      </table>
    </div>
    {selectedStory && <dialog ref={dialogRef} className="story-dialog" aria-labelledby="story-dialog-title" onClose={() => setSelectedStory(null)}>
      <div className="story-dialog-head"><div><span className="eyebrow">SHARED WITH CARE</span><h2 id="story-dialog-title">Story #{String(selectedStory.number).padStart(3, '0')}</h2><p>Shared {selectedStory.sharedAt}</p></div><button type="button" className="story-dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close story"><X size={19} /></button></div>
      <div className="story-dialog-content">{publicDetails.map(({ label, index }) => <section key={index}><h3>{label}</h3><p>{answerText(selectedStory.answers, index)}</p></section>)}</div>
      <p className="story-dialog-privacy">This public view includes only the anonymous summary participants agreed to share. Contact details and sensitive answers remain private.</p>
    </dialog>}
  </>
}
