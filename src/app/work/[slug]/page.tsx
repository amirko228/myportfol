import { notFound } from 'next/navigation';
import { projects, getProject } from '@/data/projects';
import { CaseStudy } from '@/components/CaseStudy';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: `${p.title} · ${p.client}`,
    description: p.description,
    openGraph: {
      title: p.title,
      description: p.description,
      images: [{ url: '/og.jpg' }],
    },
  };
}

export default function WorkPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
