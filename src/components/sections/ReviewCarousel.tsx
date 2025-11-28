import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { SectionTitle } from '../common/SectionTitle';
import { Star } from 'lucide-react';
import type { Review } from '@/lib/types';

const reviews: Review[] = [
  {
    quote: 'Gia đình mình đi Phú Quốc 3 ngày, anh Nhân vừa chở đi chơi vừa giới thiệu quán ăn ngon. Rất nhiệt tình và đúng giờ.',
    author: 'Anh T.',
    location: 'Hà Nội',
  },
  {
    quote: 'Thuê xe riêng cả ngày đi Nam Đảo, lịch trình linh hoạt, không bị ghé mua sắm linh tinh. Giá hợp lý.',
    author: 'Chị H.',
    location: 'TP.HCM',
  },
  {
    quote: 'Xe sạch sẽ, anh tài xế vui tính. Đón sân bay rất đúng giờ dù chuyến bay của mình bị delay.',
    author: 'Bạn M.',
    location: 'Đà Nẵng',
  },
  {
    quote: 'Dịch vụ rất tốt. Anh Nhân còn giúp gia đình mình chụp được nhiều ảnh đẹp. Sẽ giới thiệu cho bạn bè.',
    author: 'Gia đình chị L.',
    location: 'Cần Thơ',
  },
];

export default function ReviewCarousel() {
  return (
    <section className="py-16 md:py-24 bg-cyan-50/50">
      <div className="container mx-auto px-4">
        <SectionTitle title="Khách hàng nói gì?" />
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col justify-between shadow-md">
                    <CardContent className="flex flex-col items-center text-center p-6">
                      <div className="flex text-yellow-500 mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
                      </div>
                      <p className="italic text-muted-foreground">"{review.quote}"</p>
                      <p className="font-bold mt-4">{review.author}</p>
                      <p className="text-sm text-muted-foreground">{review.location}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
