import { orderLink, type MenuItem } from '../lib/site';
export function FoodCard({ item, eager = false }: { item: MenuItem; eager?: boolean }) {
  return (
    <article className="food-card">
      <div className="food-photo">
        <img
          src={'/images/' + item.image + '.webp'}
          srcSet={'/images/' + item.image + '-480.webp 480w, /images/' + item.image + '.webp 960w'}
          sizes="(max-width:600px) 90vw, (max-width:1000px) 45vw, 30vw"
          alt={item.name}
          width="960"
          height="960"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        <a
          href={orderLink(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="card-order"
          aria-label={'طلب ' + item.name}
        >
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="food-info">
        <div>
          <h3>{item.name}</h3>
          <p lang="en" dir="ltr">
            {item.en}
          </p>
          {item.description && <p className="dish-description">{item.description}</p>}
        </div>
        <span className={item.price === null ? 'price' : 'price priced'}>
          {item.price === null ? 'السعر عند الطلب' : item.price + ' د.إ'}
        </span>
      </div>
    </article>
  );
}
