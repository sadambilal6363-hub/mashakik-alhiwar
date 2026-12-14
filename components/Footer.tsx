import { directions, restaurant } from '../lib/site';
import { Brand } from './Brand';
import { MobileDock } from './MobileDock';
export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Brand />
            <p>جمر هادئ. نكهة لها حضور.</p>
          </div>
          <div>
            <h3>حيّاكم عندنا</h3>
            <p>{restaurant.address}</p>
            <p>{restaurant.hours}</p>
            <a href={directions} target="_blank" rel="noopener noreferrer">
              خذني للمطعم ↗
            </a>
          </div>
          <div>
            <h3>على تواصل</h3>
            <a href={'tel:' + restaurant.phone} dir="ltr">
              {restaurant.phoneDisplay}
            </a>
            <a href="/menu/">انظر المنيو</a>
            <a href="/contact/">الموقع والتواصل</a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} مشاكيك الحوار</span>
          <span>الشارقة · الإمارات العربية المتحدة</span>
        </div>
      </footer>
      <MobileDock />
    </>
  );
}
