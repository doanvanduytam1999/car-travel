import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ZALO_LINK } from '@/lib/constants';
import { ArrowDown, MessageCircle, Info } from 'lucide-react';

export default function HeroHome() {
  return (
    <section className="relative bg-cyan-50/50 py-20 md:py-32">
       <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/hero/1920/1080')] bg-cover bg-center opacity-10" data-ai-hint="phu quoc beach"></div>
       <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight">
          Dịch vụ đưa đón sân bay &amp; thuê xe riêng tại Phú Quốc
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 mb-6">
          Xe riêng, tài xế địa phương – đưa đón sân bay, khách sạn, resort và tour riêng theo yêu cầu.
        </p>
        <p className="max-w-3xl mx-auto text-md text-foreground/70 mb-8">
          Anh Nhân – tài xế Grab, đối tác công ty vận tải tại Phú Quốc, rành đường và chỗ ăn chơi địa phương.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg">
            <Link href="#booking-form">
              <ArrowDown />
              Gọi đặt xe ngay
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-background/80 shadow-lg">
            <a href={ZALO_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Nhắn Zalo
            </a>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link href="/services">
              <Info />
              Xem dịch vụ
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
