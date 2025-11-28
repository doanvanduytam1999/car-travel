import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionTitle } from '../common/SectionTitle';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Service } from '@/lib/types';

const services: Service[] = [
  {
    id: 'airport-transfer',
    title: 'Đưa đón sân bay Phú Quốc',
    description: 'Dịch vụ đưa đón 2 chiều từ sân bay Phú Quốc về khách sạn, resort và ngược lại. Đúng giờ, an toàn.',
    href: '/services/airport-transfer',
    imagePlaceholderId: 'airport-transfer-service'
  },
  {
    id: 'private-car',
    title: 'Thuê xe riêng có tài xế',
    description: 'Thuê xe 4 hoặc 7 chỗ theo giờ, nửa ngày hoặc cả ngày để tự do khám phá Phú Quốc theo lịch trình của bạn.',
    href: '/services/private-car',
    imagePlaceholderId: 'private-car-service'
  },
  {
    id: 'private-tour',
    title: 'Tour riêng theo yêu cầu',
    description: 'Tài xế sẽ là hướng dẫn viên địa phương, tư vấn và đưa bạn đi những điểm độc đáo, không theo lối mòn.',
    href: '/services/private-tour',
    imagePlaceholderId: 'private-tour-service'
  },
];

export default function HomeServicesPreview() {
  return (
    <section className="py-16 md:py-24 bg-cyan-50/50">
      <div className="container mx-auto px-4">
        <SectionTitle title="Các dịch vụ chính" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service) => {
            const placeholder = PlaceHolderImages.find(p => p.id === service.imagePlaceholderId);
            return (
              <Card key={service.id} className="overflow-hidden flex flex-col shadow-lg hover:scale-105 transition-transform duration-300">
                {placeholder && (
                  <div className="relative h-48 w-full">
                    <Image src={placeholder.imageUrl} alt={service.title} fill style={{ objectFit: 'cover' }} data-ai-hint={placeholder.imageHint} />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={service.href}>Xem chi tiết</Link>
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
