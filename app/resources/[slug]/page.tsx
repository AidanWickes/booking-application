import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getResource } from '@/lib/data'

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
    const { slug } = await params;
    const resource = await getResource(slug);
    return { title: resource?.name }
}

export default async function ResourcePage(props: PageProps<'/resources/[slug]'>) {
  const { slug } = await props.params;
  const resource = await getResource(slug);
  if (!resource) notFound();

  return (
    <article
     data-type={resource.type}
     className="space-y-4 rounded-md bg-(--block) p-6 text-(--on-block) sm:p-8"
     >
      <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">{resource.name}</h1>
      <p className="border-t border-current/25 pt-4 text-xl font-semibold tabular-nums">Up to {resource.capacity} people</p>
      <p>In the {resource.building.name}</p>
    </article>
  );
}
