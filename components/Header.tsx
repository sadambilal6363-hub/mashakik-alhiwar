import { orderLink } from '../lib/site';
import { Brand } from './Brand';
export function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Brand />
        <nav aria-label="التنقل الرئيسي">
          <a href="/menu/">القائمة</a>
          <a href="/">الرئيسية</a>
          <a href="/about/">حكايتنا</a>
          <a href="/contact/">تواصل وموقعنا</a>
        </nav>
        <a className="button small" href={orderLink()} target="_blank" rel="noopener noreferrer">
          اطلب الآن <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
