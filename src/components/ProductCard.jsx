import './ProductCard.css';

function StarRating({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={`star${i <= Math.round(rating) ? ' star--filled' : ''}`}>★</span>
    );
  }
  return <div className="product-card__stars">{stars}</div>;
}

export default function ProductCard({ product }) {
  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__rating">
          <StarRating rating={product.rating} />
          <span className="product-card__reviews">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="product-card__pricing">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="product-card__original">${product.originalPrice.toFixed(2)}</span>
          )}
          {discount && <span className="product-card__discount">-{discount}%</span>}
        </div>
        <button className="product-card__add" aria-label={`Add ${product.name} to cart`}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}