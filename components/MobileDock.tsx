import { directions, orderLink } from '../lib/site';
export function MobileDock() {
  return (
    <nav className="mobile-dock" aria-label="الوصول السريع">
      <a className="dock-menu" href="/">
        <span aria-hidden="true">⌂</span>الرئيسية
      </a>
      <a className="dock-whatsapp" href={orderLink()} target="_blank" rel="noopener noreferrer">
        <span aria-hidden="true">↗</span>واتساب
      </a>
      <a className="dock-directions" href={directions} target="_blank" rel="noopener noreferrer">
        <span aria-hidden="true">⌖</span>الاتجاهات
      </a>
      <a className="dock-qr" href="/menu/#menu-qr-title">
        <span aria-hidden="true">▦</span>QR
      </a>
    </nav>
  );
}
