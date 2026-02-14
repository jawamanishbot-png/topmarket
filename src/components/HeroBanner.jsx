import './HeroBanner.css';

export default function HeroBanner() {
  return (
    <section className="hero">
      <div className="hero__bg" />
      <div className="hero__content">
        <span className="hero__badge">🔥 Valentine's Day Sale — Up to 50% Off</span>
        <h1 className="hero__title">
          Shop Smarter.<br />
          <span className="hero__title-accent">Live Better.</span>
        </h1>
        <p className="hero__subtitle">
          Discover thousands of products at unbeatable prices. Free shipping on orders over $50.
        </p>
        <div className="hero__actions">
          <a href="#featured" className="hero__cta hero__cta--primary">Shop Now</a>
          <a href="#categories" className="hero__cta hero__cta--secondary">Browse Categories</a>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">50K+</span>
            <span className="hero__stat-label">Products</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-number">100K+</span>
            <span className="hero__stat-label">Happy Customers</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-number">4.9★</span>
            <span className="hero__stat-label">Avg Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}