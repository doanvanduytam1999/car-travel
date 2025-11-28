import { Phone, MessageCircle } from 'lucide-react';
import { PHONE_NUMBER, ZALO_LINK } from '@/lib/constants';
import { Button } from '@/components/ui/button';

export default function StickyContactButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 md:hidden">
      <Button asChild size="lg" className="rounded-full shadow-lg !p-4 h-auto bg-green-500 hover:bg-green-600">
        <a href={ZALO_LINK} target="_blank" rel="noopener noreferrer" aria-label="Nhắn tin Zalo">
          <MessageCircle className="h-8 w-8" />
        </a>
      </Button>
      <Button asChild size="lg" className="rounded-full shadow-lg !p-4 h-auto bg-accent hover:bg-accent/90">
        <a href={`tel:${PHONE_NUMBER}`} aria-label="Gọi ngay">
          <Phone className="h-8 w-8" />
        </a>
      </Button>
    </div>
  );
}
