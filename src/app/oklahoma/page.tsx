import { Metadata } from 'next';
import Image from 'next/image';
import Container from '@/components/Container';
import PageHeader from '@/components/PageHeader';
import ImageGrid from '@/components/ImageGrid';
import { getImagesByCategory } from '@/lib/data';
import { getCategoryBySlug } from '@/data/categories';

const category = getCategoryBySlug('oklahoma')!;

export const metadata: Metadata = {
  title: category.pluralTitle,
  description: category.description,
};

export const revalidate = 3600;

/**
 * Oklahoma Observatory Gallery Page
 * Images taken remotely from the TAS dark site in Caddo, Oklahoma.
 */
export default async function OklahomaPage() {
  const images = await getImagesByCategory('oklahoma');

  return (
    <Container className="py-8">
      <PageHeader
        title={category.pluralTitle}
        description={category.description}
        breadcrumbs={[{ label: category.pluralTitle }]}
      />

      <figure className="mt-4 max-w-4xl">
        <div className="relative aspect-[2000/934] overflow-hidden rounded-xl border border-space-700/50">
          <Image
            src="/images/observatories/20261025_145029.jpg"
            alt="Ken Levin beside the telescope in the Oklahoma observatory"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>
        <figcaption className="mt-2 text-sm text-space-400">
          Ken with the telescope at the Texas Astronomical Society dark site, Caddo, Oklahoma (October 2026).
        </figcaption>
      </figure>

      <section className="py-8">
        <ImageGrid images={images} columns={3} />
      </section>
    </Container>
  );
}
