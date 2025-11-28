import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionTitle } from '../common/SectionTitle';
import { Check } from 'lucide-react';
import type { ItineraryItem } from '@/lib/types';

const itineraries: ItineraryItem[] = [
  {
    title: 'Tour Nam Đảo riêng 1 ngày',
    time: '08:00 – 17:00',
    spots: ['Nhà tù Phú Quốc', 'Chùa Hộ Quốc', 'Bãi Sao', 'Sunset Town & Cầu Hôn'],
  },
  {
    title: 'Tour Đông Đảo & Thành phố',
    time: '4-5 tiếng',
    spots: ['Làng chài Hàm Ninh', 'Vườn tiêu', 'Nhà thùng nước mắm', 'Dinh Cậu'],
  },
  {
    title: 'Bắc Đảo & ăn hải sản',
    time: 'Cả ngày',
    spots: ['Grand World & VinWonders', 'Mũi Gành Dầu', 'Ăn hải sản tại làng chài Rạch Vẹm', 'Ngắm sao biển'],
  },
];

export default function ItineraryPreview() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionTitle title="Gợi ý một số lịch trình" subtitle="Tham khảo & tùy chỉnh theo ý muốn" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {itineraries.map((itinerary, index) => (
            <Card key={index} className="flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-xl text-primary">{itinerary.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{itinerary.time}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2">
                  {itinerary.spots.map((spot, spotIndex) => (
                    <li key={spotIndex} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>{spot}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <div className="p-6 pt-0">
                <Button asChild variant="outline" className="w-full">
                  <Link href="/itinerary-planner">Tư vấn lịch trình</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
