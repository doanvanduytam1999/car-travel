import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionTitle } from '@/components/common/SectionTitle';
import { BookingForm } from '@/components/forms/BookingForm';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Lightbulb } from 'lucide-react';
import { ItineraryPreview } from '@/components/sections/ItineraryPreview';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Tour Riêng Phú Quốc Theo Yêu Cầu',
  description: 'Trải nghiệm Phú Quốc theo cách riêng của bạn với tour du lịch riêng. Lịch trình linh hoạt, khám phá các điểm đến độc đáo cùng tài xế địa phương.',
  openGraph: {
    title: `Tour Riêng Phú Quốc Theo Yêu Cầu | ${SITE_NAME}`,
    description: 'Không đi theo tour ghép, không mua sắm bắt buộc. Tự do khám phá Phú Quốc.',
  },
};

export default function PrivateTourPage() {
  return (
    <div>
      <div className="container mx-auto px-4 py-16">
        <SectionTitle
          title="Tour Riêng Phú Quốc Theo Yêu Cầu"
          subtitle="Trải nghiệm đích thực, lịch trình của bạn"
        />
        
        <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
          <div className="prose max-w-full">
            <p className="lead">
              Thay vì đi theo các tour ghép đông đúc và gò bó, hãy chọn tour riêng để có một trải nghiệm Phú Quốc trọn vẹn và đáng nhớ nhất. Anh Nhân không chỉ là tài xế, mà còn là người bạn đồng hành, người hướng dẫn viên địa phương nhiệt tình.
            </p>
            <h3 className="font-bold font-headline">Tại sao nên chọn tour riêng?</h3>
            <div className="my-4 space-y-3">
              {[
                'Lịch trình hoàn toàn linh hoạt, thay đổi theo ý muốn.',
                'Không ghép khách, không gian hoàn toàn riêng tư.',
                'Không bị ép ghé các điểm mua sắm không mong muốn.',
                'Khám phá những quán ăn, địa điểm chỉ người dân địa phương biết.',
                'Tự do quyết định thời gian ở mỗi điểm tham quan.',
              ].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600 h-5 w-5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-accent/10 rounded-lg border border-accent/30 text-accent-foreground">
                <div className="flex items-start gap-4">
                    <Lightbulb className="h-8 w-8 text-accent flex-shrink-0" />
                    <div>
                        <h4 className="font-bold font-headline text-lg">Tư vấn lịch trình miễn phí</h4>
                        <p className="text-sm mt-1">
                        Bạn chưa biết đi đâu, chơi gì? Hãy chia sẻ sở thích của bạn (tắm biển, khám phá lịch sử, ăn uống, check-in...), Anh Nhân sẽ gợi ý một lịch trình phù hợp nhất.
                        </p>
                        <Button asChild size="sm" className="mt-4">
                            <Link href="/itinerary-planner">
                                Dùng công cụ tư vấn AI
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
             <p className="text-sm text-muted-foreground mt-4">*Lưu ý: Giá tour riêng chỉ bao gồm chi phí xe và tài xế. Vé tham quan, ăn uống và các chi phí cá nhân khác không bao gồm.</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4 text-center">Gửi yêu cầu Tour riêng</h3>
            <BookingForm defaultService="Tour riêng" />
          </div>
        </div>
      </div>
      <ItineraryPreview />
    </div>
  );
}
