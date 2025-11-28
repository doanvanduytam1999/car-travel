import { Car, MapPin, Plane, Smile } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SectionTitle } from '../common/SectionTitle';

const features = [
  {
    icon: <MapPin className="w-8 h-8 text-primary" />,
    title: 'Tài xế địa phương, rành Phú Quốc',
    description: 'Sinh sống và chạy xe tại Phú Quốc nhiều năm, biết rõ đường đi, giờ kẹt, điểm đẹp và chỗ ăn ngon giá hợp lý.',
  },
  {
    icon: <Plane className="w-8 h-8 text-primary" />,
    title: 'Đưa đón sân bay đúng giờ',
    description: 'Theo dõi giờ hạ cánh, chờ khách tại cổng, hỗ trợ hành lý, không lo lạc hay bị ép giá.',
  },
  {
    icon: <Car className="w-8 h-8 text-primary" />,
    title: 'Xe riêng sạch sẽ, máy lạnh mát',
    description: '2 xe riêng (4 và 7 chỗ), ghế ngồi thoải mái, cốp rộng để hành lý, vệ sinh thường xuyên.',
  },
  {
    icon: <Smile className="w-8 h-8 text-primary" />,
    title: 'Có thể làm tour guide riêng',
    description: 'Nếu bạn thuê xe cả ngày, anh Nhân có thể gợi ý lịch trình, giới thiệu địa điểm, chụp hình giúp và dẫn đi ăn đúng chỗ ngon.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionTitle title="Vì sao chọn dịch vụ của Anh Nhân?" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <CardTitle className="text-lg font-bold">{feature.title}</CardTitle>
                <CardDescription className="mt-2 text-sm">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
