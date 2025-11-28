import type { Metadata } from 'next';
import Image from 'next/image';
import { SectionTitle } from '@/components/common/SectionTitle';
import { CheckCircle2, Heart, Award, Users } from 'lucide-react';
import { SITE_NAME, OWNER_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Giới thiệu về ${OWNER_NAME} và Dịch vụ xe riêng`,
  description: `Tìm hiểu về ${OWNER_NAME}, tài xế địa phương với nhiều năm kinh nghiệm tại Phú Quốc, cùng những cam kết về chất lượng dịch vụ xe riêng và tour du lịch.`,
  openGraph: {
    title: `Giới thiệu | ${SITE_NAME}`,
    description: `Câu chuyện về ${OWNER_NAME} và giá trị cốt lõi của dịch vụ.`,
  },
};

const commitments = [
  { icon: <Award className="h-6 w-6 text-primary" />, text: 'Đúng giờ, rõ ràng, không phát sinh chi phí bất ngờ.'},
  { icon: <Heart className="h-6 w-6 text-primary" />, text: 'Tư vấn lịch trình tận tâm theo đúng nhu cầu và sở thích của từng gia đình.'},
  { icon: <Users className="h-6 w-6 text-primary" />, text: 'Tôn trọng sự riêng tư và trải nghiệm cá nhân của khách hàng.'},
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title={`Giới thiệu về ${OWNER_NAME} và dịch vụ xe`}
        subtitle="Người bạn đồng hành trên mọi nẻo đường Phú Quốc"
      />
      
      <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
        <div className="relative w-full h-80 md:h-96 rounded-lg shadow-xl overflow-hidden">
          <Image 
            src="https://picsum.photos/seed/driver/800/1000" 
            alt={`Tài xế ${OWNER_NAME} tại Phú Quốc`}
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            data-ai-hint="vietnamese man portrait"
          />
        </div>
        <div className="prose max-w-full">
          <p className="lead">
            Xin chào, tôi là <strong>{OWNER_NAME}</strong>, một người con của Kiên Giang đã gắn bó với mảnh đất Phú Quốc này hơn 10 năm.
          </p>
          <p>
            Bắt đầu từ việc chạy xe Grab, tôi nhận ra rằng nhiều du khách đến đây không chỉ cần một người chở đi từ điểm A đến điểm B, mà còn cần một người bạn địa phương có thể chia sẻ những góc khuất, những quán ăn ngon, những bãi biển đẹp mà chỉ người bản địa mới biết.
          </p>
          <p>
            Với kinh nghiệm hợp tác cùng các công ty vận tải lớn, tôi hiểu rõ tiêu chuẩn phục vụ chuyên nghiệp. Kết hợp với sự am hiểu địa phương, tôi quyết định xây dựng dịch vụ xe riêng này với mong muốn mang lại cho du khách những trải nghiệm chân thật và thoải mái nhất khi đến với Đảo Ngọc.
          </p>
          <p>
            Phong cách phục vụ của tôi luôn là: đúng giờ, thân thiện, rõ ràng về chi phí, và đặc biệt là luôn sẵn lòng chia sẻ kinh nghiệm để chuyến đi của bạn thêm phần trọn vẹn.
          </p>
        </div>
      </div>

      <div className="mt-24">
        <SectionTitle title="Giá trị & Cam kết" />
        <div className="max-w-3xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {commitments.map((item) => (
                <div key={item.text} className="text-center p-4">
                    <div className="flex justify-center mb-3">{item.icon}</div>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
