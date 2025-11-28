import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { guides } from '@/lib/content/guides';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SITE_NAME, PHONE_NUMBER_DISPLAY, ZALO_LINK } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, MessageCircle } from 'lucide-react';
import Link from 'next/link';

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const guide = guides.find((p) => p.slug === params.slug);

  if (!guide) {
    return {};
  }

  return {
    title: guide.title,
    description: guide.excerpt,
    openGraph: {
      title: `${guide.title} | ${SITE_NAME}`,
      description: guide.excerpt,
      type: 'article',
    },
  };
}

export default function GuidePostPage({ params }: Props) {
  const guide = guides.find((p) => p.slug === params.slug);

  if (!guide) {
    notFound();
  }
  
  const placeholder = PlaceHolderImages.find(p => p.id === guide.imagePlaceholderId);

  return (
    <article className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{guide.title}</h1>
        <p className="text-lg text-muted-foreground mb-8">{guide.excerpt}</p>
        
        {placeholder && (
          <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden mb-8 shadow-lg">
            <Image src={placeholder.imageUrl} alt={guide.title} fill style={{ objectFit: 'cover' }} data-ai-hint={placeholder.imageHint} priority/>
          </div>
        )}

        <div
          className="prose lg:prose-xl max-w-none prose-h2:font-headline prose-h2:text-primary prose-h3:font-headline"
          dangerouslySetInnerHTML={{ __html: guide.content }}
        />

        <Card className="mt-12 bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <p className="text-center">
              Nếu bạn cần xe đưa đón hoặc thuê xe riêng có tài xế đi các địa điểm trên, bạn có thể liên hệ anh Nhân qua nút Gọi/Zalo ở góc màn hình hoặc thông tin bên dưới nhé.
            </p>
            <div className="flex justify-center gap-4 mt-4">
                <a href={`tel:${PHONE_NUMBER_DISPLAY}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Phone size={16} />
                  <span>Gọi {PHONE_NUMBER_DISPLAY}</span>
                </a>
                <a href={ZALO_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <MessageCircle size={16} />
                  <span>Nhắn Zalo</span>
                </a>
            </div>
            <div className="text-center mt-4">
                 <Link href="/contact" className="text-sm text-primary hover:underline">Hoặc điền form đặt xe</Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </article>
  );
}
