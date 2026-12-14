import type { Metadata } from 'next';
import { categories, items, origin, orderLink, orderLabel } from '../../lib/site';
import styles from './qr.module.css';
import { Brand } from '../../components/Brand';
import { FoodCard } from '../../components/FoodCard';
export const metadata: Metadata = {
  title: 'القائمة',
  description: 'قائمة مشاكيك الحوار: المشاوي والمشاكيك والبرجر والسندويشات والمقبلات والمشروبات.',
  alternates: { canonical: '/menu/' },
};
export default function Menu() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: 'قائمة مشاكيك الحوار',
    url: origin + '/menu/',
    inLanguage: 'ar',
    hasMenuSection: categories.map((c) => ({
      '@type': 'MenuSection',
      name: c.name,
      hasMenuItem: items
        .filter((i) => i.category === c.id)
        .map((i) => ({
          '@type': 'MenuItem',
          name: i.name,
          image: origin + '/images/' + i.image + '.webp',
          ...(i.price !== null
            ? { offers: { '@type': 'Offer', price: i.price, priceCurrency: 'AED' } }
            : {}),
        })),
    })),
  };
  return (
    <main id="main">
      <div className="page-heading wrap">
        <span className="eyebrow">مشاكيك الحوار</span>
        <h1>على خاطرك.</h1>
        <p>اختَر نكهتك، وخلّ الباقي علينا.</p>
        <p className="menu-note">
          الأسعار بالدرهم الإماراتي. للأصناف غير المسعّرة والتوفّر، تواصل مع المطعم.
        </p>
      </div>
      <nav className="category-tabs" aria-label="فئات القائمة">
        <div className="wrap">
          {categories.map((c) => (
            <a href={'#' + c.id} key={c.id}>
              {c.name}
            </a>
          ))}
        </div>
      </nav>
      <div className="wrap">
        {categories.map((c) => (
          <section className="menu-section" id={c.id} key={c.id}>
            <div className="menu-section-heading">
              <h2>{c.name}</h2>
              <span lang="en">{c.en}</span>
            </div>
            <div className="food-grid">
              {items
                .filter((i) => i.category === c.id)
                .map((item) => (
                  <FoodCard item={item} key={item.id} />
                ))}
            </div>
          </section>
        ))}
        <aside className="menu-contact">
          <h2>اخترت طلبك؟</h2>
          <a className="button" href={orderLink()} target="_blank" rel="noopener noreferrer">
            {orderLabel} ↗
          </a>
          <p>الصور تصوّر الأصناف؛ قد يختلف التقديم الفعلي. اسألنا عن المكوّنات ومسبّبات الحساسية.</p>
        </aside>
        <section className={styles.card} aria-labelledby="menu-qr-title">
          <div>
            <Brand />
            <h2 id="menu-qr-title">امسح وانظر المنيو</h2>
            <p>قائمة الحوار بين يديك. حمّل البطاقة للطباعة أو شاركها مع أصحابك.</p>
            <a
              className={styles.download}
              href="/downloads/Mashakik-Menu-QR.png"
              download="Mashakik-Menu-QR.png"
            >
              تحميل QR <span className="sr-only"> — بطاقة القائمة</span>
            </a>
          </div>
          <img
            className={styles.image}
            src="/downloads/Mashakik-Menu-QR.png"
            alt="بطاقة مشاكيك الحوار ورمز QR لفتح القائمة"
            width="1400"
            height="1850"
            loading="lazy"
          />
        </section>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </main>
  );
}
