import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { guides } from '@/lib/content/guides';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Khám Phá Phú Quốc - Cẩm Nang Du Lịch',
  description: 'Những bài viết chia sẻ kinh nghiệm du lịch Phú Quốc từ tài xế địa phương: địa điểm ăn uống, lịch trình gợi ý, các mẹo hữu ích.',
  openGraph: {
    title: `Khám Phá Phú Quốc - Cẩm Nang Du Lịch | ${SITE_NAME}`,
    description: 'Kinh nghiệm du lịch Phú Quốc từ người bản địa.',
  },
};

export default function GuidesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title="Khám phá Phú Quốc"
        subtitle="Cẩm nang du lịch từ tài xế địa phương"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {guides.map((guide) => {
          const placeholder = PlaceHolderImages.find(p => p.id === guide.imagePlaceholderId);
          return (
            <Card key={guide.slug} className="overflow-hidden flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300">
              {placeholder && (
                <div className="relative h-52 w-full">
                  <Image src={placeholder.imageUrl} alt={guide.title} fill style={{ objectFit: 'cover' }} data-ai-hint={placeholder.imageHint} />
                </div>
              )}
              <CardHeader>
                <CardTitle>{guide.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{guide.excerpt}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/guides/${guide.slug}`}>Xem chi tiết</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
