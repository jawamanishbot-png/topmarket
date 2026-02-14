import './PromoBanner.css';

export default function PromoBanner() {
  return (
    <section className="promo" id="promo">
      <div className="promo__inner">
        <div className="promo__content">
          <span className="promo__tag">Limited Time</span>
          <h2 className="promo__title">Valentine's Day Special</h2>
          <p className="promo__text">
            Get up to <strong>50% off</strong> on selected items. Use code <strong>LOVE50</strong> at checkout.
          </p>
          <a href="#" className="promo__cta">Shop the Sale →</a>
        </div>
        <div className="promo__visual">
          <span className="promo__emoji">💝</span>
        </div>
      </div>
    </section>
  );
}