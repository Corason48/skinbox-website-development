import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BoxDetail } from '../box-detail'
import { boxRecommendations, type BoxSlug } from '../recommendations'

export function generateStaticParams() {
  return Object.keys(boxRecommendations).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const box = boxRecommendations[slug as BoxSlug]
  return box ? { title: `${box.title} | SkinBox`, description: box.description } : { title: 'SkinBox' }
}

export default async function BoxPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const box = boxRecommendations[slug as BoxSlug]
  if (!box) notFound()
  return <BoxDetail box={box} />
}
