import type { Metadata } from 'next';
import { SectionTitle } from '@/components/common/SectionTitle';
import { BookingForm } from '@/components/forms/BookingForm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2 } from 'lucide-react';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Dịch Vụ Đưa Đón Sân Bay Phú Quốc',
  description: 'Dịch vụ đưa đón sân bay Phú Quốc 2 chiều tới khách sạn, resort. Tài xế chờ sẵn, hỗ trợ hành lý, giá cả minh bạch.',
  openGraph: {
    title: `Dịch Vụ Đưa Đón Sân Bay Phú Quốc | ${SITE_NAME}`,
    description: 'An tâm di chuyển từ sân bay về nơi ở và ngược lại với dịch vụ chuyên nghiệp.',
  },
};

const pricing = [
  { area: 'Sân bay ↔ Dương Đông', price4: '200.000đ', price7: '250.000đ' },
  { area: 'Sân bay ↔ Ông Lang', price4: '300.000đ', price7: '350.000đ' },
  { area: 'Sân bay ↔ An Thới / Sunset Town', price4: '250.000đ', price7: '300.000đ' },
  { area: 'Sân bay ↔ Vinpearl / Grand World', price4: '450.000đ', price7: '500.000đ' },
];

const faqs = [
    {
        question: 'Nếu chuyến bay của tôi bị trễ thì sao?',
        answer: 'Anh Nhân sẽ theo dõi mã chuyến bay của bạn. Dù bay đến sớm hay muộn, tài xế vẫn sẽ chờ bạn ở cổng ra mà không tính thêm phí.'
    },
    {
        question: 'Có phụ thu nếu chờ lâu không?',
        answer: 'Chúng tôi không tính phí phụ thu chờ đợi do chuyến bay delay. Với các lý do khác, thời gian chờ miễn phí là 60 phút kể từ lúc máy bay hạ cánh.'
    },
    {
        question: 'Làm sao để nhận ra tài xế?',
        answer: 'Tài xế sẽ cầm bảng có ghi tên của bạn và đứng chờ ở sảnh đến của sân bay, ngay sau khu vực nhận hành lý.'
    }
]

export default function AirportTransferPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title="Dịch Vụ Đưa Đón Sân Bay Phú Quốc"
        subtitle="An toàn - Đúng giờ - Giá minh bạch"
      />
      
      <div className="grid md:grid-cols-2 gap-12 mt-12 items-start">
        <div className="prose max-w-full">
          <p className="lead">
            Bắt đầu kỳ nghỉ của bạn tại Phú Quốc một cách suôn sẻ và thoải mái nhất. Dịch vụ đưa đón sân bay của Anh Nhân đảm bảo bạn không phải lo lắng về việc tìm xe, mặc cả hay lạc đường.
          </p>
          <ul>
            {[
              'Tài xế chờ sẵn tại sảnh đến với bảng tên.',
              'Theo dõi lịch bay, tự động điều chỉnh giờ đón.',
              'Hỗ trợ mang vác hành lý lên xe.',
              'Xe riêng sạch sẽ, đời mới, máy lạnh mát mẻ.',
              'Giá niêm yết, không phụ thu bất ngờ.'
            ].map(item => (
              <li key={item} className="flex items-center gap-2 my-2">
                <CheckCircle2 className="text-green-600 h-5 w-5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8">Bảng giá tham khảo</h3>
           <p className="text-sm text-muted-foreground">Giá có thể thay đổi nhẹ tùy vào vị trí chính xác và thời điểm. Vui lòng liên hệ để có báo giá cuối cùng.</p>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tuyến đường</TableHead>
                <TableHead>Xe 4 chỗ</TableHead>
                <TableHead>Xe 7 chỗ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricing.map((item) => (
                <TableRow key={item.area}>
                  <TableCell>{item.area}</TableCell>
                  <TableCell>{item.price4}</TableCell>
                  <TableCell>{item.price7}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <h3 className="mt-8">Câu hỏi thường gặp</h3>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map(faq => (
                 <AccordionItem value={faq.question} key={faq.question}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div>
          <BookingForm defaultService="Đưa đón sân bay" />
        </div>
      </div>
    </div>
  );
}
