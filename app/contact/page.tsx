import type { Metadata } from 'next';
import { restaurant, directions, mapEmbed, orderLabel, orderLink } from '../../lib/site';
export const metadata: Metadata = {
  title: 'التواصل والموقع',
  alternates: { canonical: '/contact/' },
};
export default function Contact() {
  return (
    <main id="main" className="wrap section">
      <div className="page-heading compact">
        <span className="eyebrow">حيّاكم في الحوار</span>
        <h1>للنكهة عنوان.</h1>
        <p>خذ طريقك إلينا، أو تواصل معنا لطلبك.</p>
      </div>
      <section className="contact-grid">
        <div className="contact-details">
          <div>
            <span className="eyebrow">موقعنا</span>
            <h2>{restaurant.address}</h2>
            <p dir="ltr" className="pluscode">
              {restaurant.plusCode}
            </p>
            <a className="button" href={directions} target="_blank" rel="noopener noreferrer">
              خذني للمطعم ↗
            </a>
          </div>
          <div>
            <h3>للطلب والاستفسار</h3>
            <a className="phone" href={'tel:' + restaurant.phone} dir="ltr">
              {restaurant.phoneDisplay}
            </a>
            <a className="text-link" href={orderLink()} target="_blank" rel="noopener noreferrer">
              {orderLabel} ↗
            </a>
          </div>
          <div>
            <h3>ساعات العمل</h3>
            <p>{restaurant.hours || 'اتصل بنا للتأكد من مواعيد العمل قبل زيارتك.'}</p>
          </div>
        </div>
        <div className="map">
          <iframe
            title="خريطة موقع مشاكيك الحوار حسب العنوان ورمز الموقع"
            src={mapEmbed}
            width="700"
            height="650"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer">
            افتح رابط المكان في Google Maps ↗
          </a>
        </div>
      </section>
    </main>
  );
}
