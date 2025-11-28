import type { Metadata } from 'next';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { SITE_NAME } from '@/lib/constants';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Bảng Giá Dịch Vụ Xe Riêng Phú Quốc',
  description: 'Tham khảo bảng giá dịch vụ đưa đón sân bay, thuê xe riêng theo giờ/ngày và các combo tiết kiệm tại Phú Quốc.',
  openGraph: {
    title: `Bảng Giá Dịch Vụ | ${SITE_NAME}`,
    description: 'Bảng giá tham khảo cho các dịch vụ vận chuyển chuyên nghiệp tại Phú Quốc.',
  },
};

const airportPricing = [
  { area: 'Sân bay ↔ Dương Đông', price4: '200.000đ', price7: '250.000đ' },
  { area: 'Sân bay ↔ Ông Lang', price4: '300.000đ', price7: '350.000đ' },
  { area: 'Sân bay ↔ An Thới / Sunset Town', price4: '250.000đ', price7: '300.000đ' },
  { area: 'Sân bay ↔ Vinpearl / Grand World', price4: '450.000đ', price7: '500.000đ' },
  { area: 'Sân bay ↔ Bãi Khem / JW Marriott', price4: '300.000đ', price7: '350.000đ' },
];

const privateCarPricing = [
  { duration: 'Gói 4 giờ', price4: '600.000đ', price7: '800.000đ' },
  { duration: 'Gói 8 giờ (Cả ngày)', price4: '1.000.000đ', price7: '1.200.000đ' },
  { duration: 'Phụ trội mỗi giờ', price4: '100.000đ/giờ', price7: '150.000đ/giờ' },
];

const combos = [
    { name: 'Combo 1: Đón sân bay + Tour Nam Đảo', description: 'Bao gồm xe đón từ sân bay về khách sạn và một tour riêng đi Nam Đảo 8 tiếng vào ngày hôm sau.' },
    { name: 'Combo 2: Thuê xe 2 ngày + đưa sân bay', description: 'Bao gồm 2 ngày thuê xe riêng 8 tiếng/ngày và xe tiễn ra sân bay vào ngày cuối cùng.'},
]

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title="Bảng giá tham khảo"
        subtitle="Minh bạch, rõ ràng"
      />
      <div className="max-w-4xl mx-auto mt-4 text-center">
        <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 border border-yellow-300 rounded-lg p-3 text-sm">
            <AlertCircle className="h-5 w-5"/>
            <span>Giá có thể thay đổi theo mùa, lễ Tết. Anh Nhân sẽ xác nhận giá chính xác khi bạn liên hệ.</span>
        </div>
      </div>
      
      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-start">
        <Card>
          <CardHeader>
            <CardTitle>1. Đưa đón sân bay</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tuyến đường</TableHead>
                  <TableHead>4 chỗ</TableHead>
                  <TableHead>7 chỗ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {airportPricing.map((item) => (
                  <TableRow key={item.area}>
                    <TableCell>{item.area}</TableCell>
                    <TableCell>{item.price4}</TableCell>
                    <TableCell>{item.price7}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Thuê xe riêng theo giờ / theo ngày</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Thời gian</TableHead>
                  <TableHead>4 chỗ</TableHead>
                  <TableHead>7 chỗ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {privateCarPricing.map((item) => (
                  <TableRow key={item.duration}>
                    <TableCell>{item.duration}</TableCell>
                    <TableCell>{item.price4}</TableCell>
                    <TableCell>{item.price7}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12">
        <Card className="w-full">
            <CardHeader>
                 <CardTitle>3. Combo gợi ý (tiết kiệm hơn)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {combos.map(combo => (
                        <div key={combo.name} className="p-4 border rounded-lg">
                            <h4 className="font-semibold">{combo.name}</h4>
                            <p className="text-sm text-muted-foreground">{combo.description}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>

       <div className="text-center mt-12">
          <p className="text-lg">Sẵn sàng cho chuyến đi của bạn?</p>
          <Button asChild size="lg" className="mt-4">
            <Link href="/contact">Liên hệ để nhận báo giá chính xác</Link>
          </Button>
      </div>
    </div>
  );
}
