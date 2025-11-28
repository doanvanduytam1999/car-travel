import Link from 'next/link';
import { Phone, MessageCircle } from 'lucide-react';
import { SITE_NAME, PHONE_NUMBER, ZALO_LINK, PHONE_NUMBER_DISPLAY } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-bold font-headline">{SITE_NAME}</h3>
            <p className="mt-2 text-sm opacity-80">
              Dịch vụ xe riêng, đưa đón sân bay và tour du lịch cá nhân tại Phú Quốc.
            </p>
          </div>
          <div>
            <h4 className="font-semibold font-headline">Liên hệ nhanh</h4>
            <ul className="mt-2 space-y-2">
              <li>
                <a href={`tel:${PHONE_NUMBER}`} className="flex items-center justify-center md:justify-start gap-2 hover:text-accent transition-colors">
                  <Phone size={16} />
                  <span>{PHONE_NUMBER_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={ZALO_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 hover:text-accent transition-colors">
                  <MessageCircle size={16} />
                  <span>Nhắn tin Zalo</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold font-headline">Khám phá</h4>
            <ul className="mt-2 space-y-2">
              <li><Link href="/services" className="hover:text-accent transition-colors">Dịch vụ</Link></li>
              <li><Link href="/pricing" className="hover:text-accent transition-colors">Bảng giá</Link></li>
              <li><Link href="/guides" className="hover:text-accent transition-colors">Cẩm nang du lịch</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-70">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
