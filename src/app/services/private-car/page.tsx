import type { Metadata } from 'next';
import { SectionTitle } from '@/components/common/SectionTitle';
import { BookingForm } from '@/components/forms/BookingForm';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2, Users, Car, Clock } from 'lucide-react';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Thuê Xe Riêng Có Tài Xế Tại Phú Quốc',
  description: 'Dịch vụ cho thuê xe 4 chỗ, 7 chỗ có tài xế riêng tại Phú Quốc theo giờ, theo ngày. Tự do khám phá, lịch trình linh hoạt.',
  openGraph: {
    title: `Thuê Xe Riêng Có Tài Xế Tại Phú Quốc | ${SITE_NAME}`,
    description: 'Tự do khám phá Phú Quốc với dịch vụ thuê xe riêng có tài xế am hiểu địa phương.',
  },
};

const pricing = [
  { duration: '4 giờ', price4: '600.000đ', price7: '800.000đ' },
  { duration: '8 giờ (Cả ngày)', price4: '1.000.000đ', price7: '1.200.000đ' },
  { duration: 'Phụ trội mỗi giờ', price4: '100.000đ/giờ', price7: '150.000đ/giờ' },
];

const useCases = [
    { icon: <Users className="h-6 w-6 text-primary"/>, text: 'Gia đình có trẻ nhỏ hoặc người lớn tuổi cần sự thoải mái, riêng tư.'},
    { icon: <Car className="h-6 w-6 text-primary"/>, text: 'Nhóm bạn muốn khám phá nhiều điểm trong một ngày mà không phụ thuộc tour ghép.'},
    { icon: <Clock className="h-6 w-6 text-primary"/>, text: 'Khách đi công tác cần di chuyển linh hoạt giữa các địa điểm.'}
]

export default function PrivateCarPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title="Thuê Xe Riêng Có Tài Xế"
        subtitle="Tự do khám phá Phú Quốc theo cách của bạn"
      />
      
      <div className="grid md:grid-cols-2 gap-12 mt-12 items-start">
        <div className="prose max-w-full">
          <p className="lead">
            Dịch vụ thuê xe riêng có tài xế là lựa chọn lý tưởng cho những ai yêu thích sự tự do, linh hoạt và riêng tư. Bạn hoàn toàn chủ động về thời gian, lịch trình và các điểm muốn đến.
          </p>
          <div className="my-8 space-y-3">
             <h3 className="font-bold font-headline">Lợi ích khi thuê xe riêng:</h3>
            {[
              'Toàn quyền quyết định lịch trình, thời gian tham quan.',
              'Không gian riêng tư, thoải mái cho gia đình hoặc nhóm bạn.',
              'Tài xế địa phương am hiểu đường sá, có thể gợi ý các điểm đến thú vị.',
              'Tiết kiệm thời gian chờ đợi, tối ưu hóa lịch trình vui chơi.',
              'An toàn và tiện lợi, đặc biệt khi đi cùng trẻ em hoặc người lớn tuổi.',
            ].map(item => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="text-green-600 h-5 w-5 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <h3 className="mt-8 font-bold font-headline">Bảng giá tham khảo</h3>
          <p className="text-sm text-muted-foreground">Giá thuê xe bao gồm tài xế, xăng xe, phí cầu đường. Không bao gồm vé tham quan, ăn uống.</p>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Thời gian</TableHead>
                <TableHead>Xe 4 chỗ</TableHead>
                <TableHead>Xe 7 chỗ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricing.map((item) => (
                <TableRow key={item.duration}>
                  <TableCell>{item.duration}</TableCell>
                  <TableCell>{item.price4}</TableCell>
                  <TableCell>{item.price7}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

            <h3 className="mt-8 font-bold font-headline">Phù hợp cho những ai?</h3>
            <div className="space-y-4 mt-4">
                {useCases.map(item => (
                    <div key={item.text} className="flex items-start gap-4 p-4 bg-cyan-50/50 rounded-lg">
                        {item.icon}
                        <p className="m-0">{item.text}</p>
                    </div>
                ))}
            </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4 text-center">Gửi yêu cầu thuê xe</h3>
          <BookingForm defaultService="Thuê xe riêng" />
        </div>
      </div>
    </div>
  );
}
