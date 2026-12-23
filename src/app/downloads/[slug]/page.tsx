import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { downloads, getDownload } from "@/lib/content/downloads";
import { withBasePath } from "@/lib/paths";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return downloads.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getDownload(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default async function DownloadDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getDownload(slug);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm text-muted">
        <Link href="/downloads">Downloads</Link> / {item.title}
      </p>
      <h1 className="mt-3 text-3xl font-semibold">{item.title}</h1>
      <p className="mt-3 text-muted">{item.description}</p>
      <a
        href={withBasePath(item.file)}
        className="mt-8 inline-flex rounded-full bg-steel px-5 py-2.5 text-sm font-semibold text-white"
      >
        Download {item.format}
      </a>
      <p className="mt-4 text-sm text-muted">
        These files are working templates. Adapt hold points and acceptance criteria to the project.
      </p>
    </div>
  );
}
