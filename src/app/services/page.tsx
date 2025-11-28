import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Service } from '@/lib/types';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Dịch Vụ Xe Riêng & Tour Phú Quốc',
  description: 'Khám phá các dịch vụ xe riêng, đưa đón sân bay, thuê xe theo giờ và tour du lịch riêng tại Phú Quốc được cung cấp bởi tài xế địa phương Anh Nhân.',
  openGraph: {
    title: `Dịch Vụ Xe Riêng & Tour Phú Quốc | ${SITE_NAME}`,
    description: 'Các dịch vụ vận chuyển và tour du lịch chuyên nghiệp, linh hoạt tại Phú Quốc.',
  },
};

const services: Service[] = [
  {
    id: 'airport-transfer',
    title: 'Đưa đón sân bay Phú Quốc',
    description: 'Dịch vụ đưa đón 2 chiều từ sân bay Phú Quốc về khách sạn, resort và ngược lại. Đúng giờ, an toàn và không lo về giá.',
    href: '/services/airport-transfer',
    imagePlaceholderId: 'airport-transfer-service'
  },
  {
    id: 'private-car',
    title: 'Thuê xe riêng có tài xế',
    description: 'Thuê xe 4 hoặc 7 chỗ theo giờ, nửa ngày hoặc cả ngày để tự do khám phá Phú Quốc theo lịch trình của riêng bạn.',
    href: '/services/private-car',
    imagePlaceholderId: 'private-car-service'
  },
  {
    id: 'private-tour',
    title: 'Tour riêng theo yêu cầu',
    description: 'Tài xế sẽ là hướng dẫn viên địa phương, tư vấn và đưa bạn đi những điểm độc đáo, không theo lối mòn du lịch thông thường.',
    href: '/services/private-tour',
    imagePlaceholderId: 'private-tour-service'
  },
    {
    id: 'dining-transport',
    title: 'Đưa đón đi ăn uống/vui chơi',
    description: 'Cần xe đi ăn hải sản ở làng chài, ghé quán cafe view đẹp hay đi bar buổi tối? Anh Nhân sẵn sàng phục vụ các cuốc xe ngắn.',
    href: '/contact',
    imagePlaceholderId: 'dining-transport-service'
  },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title="Dịch vụ của chúng tôi"
        subtitle="Linh hoạt, chuyên nghiệp và am hiểu địa phương"
      />
      <p className="mt-4 max-w-3xl mx-auto text-center text-muted-foreground">
        Dù bạn cần đưa đón sân bay, thuê xe đi công tác, hay một tour khám phá Phú Quốc trọn vẹn, chúng tôi đều có giải pháp phù hợp.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {services.map((service) => {
          const placeholder = PlaceHolderImages.find(p => p.id === service.imagePlaceholderId);
          return (
             <Card key={service.id} className="overflow-hidden flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300">
                {placeholder && (
                  <div className="relative h-60 w-full">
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
                    <Link href={service.href}>{service.href === '/contact' ? 'Liên hệ ngay' : 'Xem chi tiết'}</Link>
                  </Button>
                </CardFooter>
              </Card>
          )
        })}
      </div>
    </div>
  );
}
