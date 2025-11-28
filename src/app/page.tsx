import HeroHome from '@/components/sections/HeroHome';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import HomeServicesPreview from '@/components/sections/HomeServicesPreview';
import ItineraryPreview from '@/components/sections/ItineraryPreview';
import ReviewCarousel from '@/components/sections/ReviewCarousel';
import { BookingForm } from '@/components/forms/BookingForm';
import { SectionTitle } from '@/components/common/SectionTitle';
import { JsonLd } from '@/components/common/JsonLd';
import { SITE_NAME, SITE_URL, PHONE_NUMBER, EMAIL_ADDRESS } from '@/lib/constants';

export default function Home() {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    image: `${SITE_URL}/og-image.jpg`,
    '@id': SITE_URL,
    url: SITE_URL,
    telephone: PHONE_NUMBER,
    email: EMAIL_ADDRESS,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Phu Quoc',
      addressCountry: 'VN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 10.2244, // Approximate coordinates for Phu Quoc
      longitude: 103.9572,
    },
    description: 'Dịch vụ đưa đón sân bay và thuê xe riêng có tài xế tại Phú Quốc. Tour du lịch riêng theo yêu cầu, khám phá địa phương.',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: {
      '@type': 'Place',
      name: 'Phu Quoc',
    },
  };

  return (
    <>
      <JsonLd data={jsonLdData} />
      <HeroHome />
      <WhyChooseUs />
      <HomeServicesPreview />
      <ItineraryPreview />
      <ReviewCarousel />
      <section id="booking-form" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Để lại thông tin, anh Nhân sẽ liên hệ lại"
            subtitle="Gửi yêu cầu đặt xe hoặc tư vấn lịch trình"
          />
          <div className="max-w-2xl mx-auto mt-8">
            <BookingForm variant="simple" />
          </div>
        </div>
      </section>
    </>
  );
}
