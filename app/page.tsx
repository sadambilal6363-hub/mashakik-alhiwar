import { FoodCard } from '../components/FoodCard';
import { SectionTitle } from '../components/SectionTitle';
import { categories, items, directions, orderLink, restaurant } from '../lib/site';
export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <img
          className="hero-image"
          src="/images/hero.webp"
          srcSet="/images/hero-800.webp 800w, /images/hero.webp 1920w"
          sizes="100vw"
          alt="مشاكيك اللحم والدجاج على الفحم"
          width="1920"
          height="1080"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="wrap hero-content">
          <p className="eyebrow light">من الجمر… إلى خاطرك</p>
          <h1>
            مشاكيك
            <br />
            <span>الحوار</span>
          </h1>
          <p className="hero-line">
            للجمر نكهة.
            <br />
            وللّمة مشاكيك.
          </p>
          <div className="hero-actions">
            <a className="button" href="/menu/">
              انظر المنيو <span>←</span>
            </a>
            <a
              className="button outline"
              href={orderLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              اطلب الآن ↗
            </a>
          </div>
          <a className="hero-location" href={directions} target="_blank" rel="noopener noreferrer">
            ⌖ {restaurant.address} <span>الاتجاهات ↗</span>
          </a>
        </div>
        <div className="hero-bottom">
          <span>مشاكيك · مشاوي · لَمّة</span>
          <span lang="en">THE ART OF CHARCOAL</span>
        </div>
      </section>
      <section className="section wrap">
        <SectionTitle eyebrow="على مزاجك" title="شو في خاطرك" />
        <div className="category-grid category-grid-main">
          {categories.slice(0, 2).map((c, i) => (
            <a className="category" href={'/menu/#' + c.id} key={c.id}>
              <img
                src={'/images/' + c.image + '-480.webp'}
                alt=""
                width="480"
                height="480"
                loading="lazy"
              />
              <div>
                <span className="category-number">0{i + 1}</span>
                <h3>{c.name}</h3>
                <p lang="en">{c.en}</p>
                <span className="category-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>
        <section className="fire-story category-story">
          <img
            src="/images/embers.webp"
            alt="جمر متوهج وتفاصيل الشواء"
            width="1920"
            height="900"
            loading="lazy"
          />
          <div className="story-content">
            <span className="eyebrow light">حكاية نكهة</span>
            <h2>
              على الجمر…
              <br />
              <em>تبدأ الحكاية</em>
            </h2>
            <a className="text-link light-link" href="/about/">
              تعرّف علينا ←
            </a>
          </div>
        </section>
      </section>
      <section className="section wrap featured">
        <SectionTitle eyebrow="نكهة الحوار" title="من مشاوينا" link />
        <div className="food-grid">
          {items.slice(0, 3).map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>
      <section className="section wrap">
        <SectionTitle eyebrow="كمّل اللمّة" title="شي على جنب… وشي يبرّد" link />
        <div className="food-grid">
          {items
            .filter((i) => ['fries', 'corn', 'hibiscus'].includes(i.id))
            .map((item) => (
              <FoodCard item={item} key={item.id} />
            ))}
        </div>
      </section>
      <section className="visit">
        <div className="wrap visit-inner">
          <div>
            <span className="eyebrow">قريبين منك</span>
            <h2>حيّاكم في الحوار.</h2>
            <p>{restaurant.address}</p>
          </div>
          <div className="visit-actions">
            <a href={directions} target="_blank" rel="noopener noreferrer" className="button">
              خذني للمطعم ↗
            </a>
            <a href={'tel:' + restaurant.phone} className="text-link" dir="ltr">
              {restaurant.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
