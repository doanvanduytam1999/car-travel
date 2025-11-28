import type { Metadata } from 'next';
import { SectionTitle } from '@/components/common/SectionTitle';
import { BookingForm } from '@/components/forms/BookingForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { PHONE_NUMBER, ZALO_LINK, EMAIL_ADDRESS, PHONE_NUMBER_DISPLAY, SITE_NAME } from '@/lib/constants';
import { JsonLd } from '@/components/common/JsonLd';

export const metadata: Metadata = {
  title: 'Liên Hệ & Đặt Xe',
  description: 'Liên hệ với Anh Nhân để đặt xe riêng, xe đưa đón sân bay hoặc yêu cầu tour riêng tại Phú Quốc. Hỗ trợ qua điện thoại, Zalo và email.',
  openGraph: {
    title: `Liên Hệ & Đặt Xe | ${SITE_NAME}`,
    description: 'Đặt xe nhanh chóng và nhận tư vấn lịch trình miễn phí.',
  },
};

const contactMethods = [
  { icon: <Phone />, label: 'Gọi trực tiếp', value: PHONE_NUMBER_DISPLAY, href: `tel:${PHONE_NUMBER}`},
  { icon: <MessageCircle />, label: 'Nhắn tin Zalo', value: 'Nhắn tin ngay', href: ZALO_LINK, target: '_blank'},
  { icon: <Mail />, label: 'Gửi Email', value: EMAIL_ADDRESS, href: `mailto:${EMAIL_ADDRESS}`},
]

export default function ContactPage() {
    const jsonLdData = {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: SITE_NAME,
        description: 'Dịch vụ taxi, xe riêng và tour du lịch tại Phú Quốc',
        provider: {
            '@type': 'Person',
            name: 'Anh Nhân'
        },
        areaServed: {
            '@type': 'Place',
            name: 'Phu Quoc'
        },
        telephone: PHONE_NUMBER,
        email: EMAIL_ADDRESS,
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`
    }
  return (
    <>
    <JsonLd data={jsonLdData} />
    <div className="container mx-auto px-4 py-16">
      <SectionTitle
        title="Liên hệ & Đặt xe"
        subtitle="Chúng tôi sẵn sàng phục vụ"
      />
      
      <div className="grid md:grid-cols-2 gap-12 mt-12 items-start">
        <div>
          <h3 className="text-2xl font-bold mb-4">Các cách liên hệ</h3>
          <p className="text-muted-foreground mb-6">
            Bạn có thể liên hệ trực tiếp với Anh Nhân qua các kênh dưới đây để được tư vấn nhanh nhất, hoặc điền vào form bên cạnh để gửi yêu cầu chi tiết.
          </p>
          <div className="space-y-4">
            {contactMethods.map(method => (
                <Card key={method.label}>
                    <CardContent className="p-4">
                        <a href={method.href} target={method.target} rel="noopener noreferrer" className="flex items-center gap-4 group">
                           <div className="bg-primary/10 p-3 rounded-full text-primary">
                             {method.icon}
                           </div>
                           <div>
                            <p className="font-semibold">{method.label}</p>
                            <p className="text-primary group-hover:underline">{method.value}</p>
                           </div>
                        </a>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4">Form gửi yêu cầu chi tiết</h3>
          <BookingForm variant="full" />
        </div>
      </div>
    </div>
    </>
  );
}
