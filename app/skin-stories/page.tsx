import Link from 'next/link'
import { desc, eq } from 'drizzle-orm'
import { ArrowLeft, ArrowRight, Leaf, Sparkles } from 'lucide-react'
import { db } from '@/lib/db'
import { skinStories, type SkinStoryAnswers } from '@/lib/db/schema'
import { StoriesTable } from './stories-table'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Story Admin | SkinBox',
  description: 'Review SkinBox submissions, participant contact details, and complete questionnaire responses.',
}

function publicAnswer(answers: SkinStoryAnswers, index: number) {
  const answer = answers[String(index)]
  const choices = Array.isArray(answer) ? answer : answer ? [answer] : []
  return choices.filter((choice) => choice !== 'Other').join(', ') || '—'
}

export default async function SkinStoriesPage() {
  const stories = await db
    .select({ id: skinStories.id, createdAt: skinStories.createdAt, answers: skinStories.answers, fullName: skinStories.fullName, email: skinStories.email, phone: skinStories.phone })
    .from(skinStories)
    .where(eq(skinStories.sharePublicStory, true))
    .orderBy(desc(skinStories.createdAt))
    .limit(250)

  return <main className="skin-stories-page">
    <header className="quiz-header"><Link className="brand" href="/"><span className="brand-mark"><Leaf size={27}/></span><span><strong>SkinBox</strong><small>Your Skin, Your Needs, Your Box.</small></span></Link><Link className="quiz-back-home" href="/">Back to home</Link></header>
    <section className="stories-hero"><Link className="stories-back" href="/"><ArrowLeft size={15}/> SkinBox</Link><span className="eyebrow"><Sparkles size={14}/> STORY ADMIN</span><h1>Every story,<br/><em>all in one place.</em></h1><p>Review each participant’s contact details and complete questionnaire to understand their needs and prepare a suitable SkinBox.</p><div className="stories-count"><strong>{stories.length}</strong><span>{stories.length === 1 ? 'submission' : 'submissions'}</span></div></section>
    <section className="stories-content" aria-labelledby="stories-heading"><div className="stories-heading"><div><span className="eyebrow">COMMUNITY SNAPSHOT</span><h2 id="stories-heading">SkinBox skin stories</h2></div><Link className="button button-primary" href="/questionnaire">Share your story <ArrowRight size={16}/></Link></div>
      {stories.length ? <StoriesTable stories={stories.map((story, index) => ({ id: story.id, number: stories.length - index, sharedAt: new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(story.createdAt), answers: story.answers, fullName: story.fullName, email: story.email, phone: story.phone, preferredBox: publicAnswer(story.answers, 16) }))} /> : <div className="stories-empty"><span className="stories-empty-mark"><Leaf size={24}/></span><h3>Your story could be the first.</h3><p>No submissions have been received yet. New questionnaire responses will appear here for review.</p><Link className="button button-primary" href="/questionnaire">Start the questionnaire <ArrowRight size={16}/></Link></div>}
    </section>
    <footer className="stories-footer"><span>SKINBOX · YOUR SKIN, YOUR NEEDS, YOUR BOX</span><span>Every story shown here was shared with permission.</span></footer>
  </main>
}
