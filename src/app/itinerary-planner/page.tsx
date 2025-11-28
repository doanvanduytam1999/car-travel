import type { Metadata } from 'next';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ItineraryPlannerForm } from '@/components/forms/ItineraryPlannerForm';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Tư Vấn Lịch Trình Tour Riêng Phú Quốc',
  description: 'Sử dụng công cụ AI để nhận ngay gợi ý lịch trình tour riêng tại Phú Quốc dựa trên sở thích, thời gian và mùa du lịch của bạn.',
  openGraph: {
    title: `Tư Vấn Lịch Trình AI | ${SITE_NAME}`,
    description: 'Nhận ngay một lịch trình tour riêng được cá nhân hóa cho chuyến đi Phú Quốc của bạn.',
  },
};

export default function ItineraryPlannerPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title="Tư Vấn Lịch Trình Bằng AI"
        subtitle="Nhận ngay gợi ý cho chuyến đi hoàn hảo"
      />
      <p className="mt-4 max-w-3xl mx-auto text-center text-muted-foreground">
        Chỉ cần cho chúng tôi biết sở thích của bạn, công cụ trí tuệ nhân tạo sẽ phác thảo một lịch trình tour riêng thú vị. Bạn có thể dùng nó làm cơ sở để trao đổi thêm với Anh Nhân.
      </p>
      
      <div className="max-w-3xl mx-auto mt-12">
        <ItineraryPlannerForm />
      </div>
    </div>
  );
}
