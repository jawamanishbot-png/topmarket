import { useRef, useState, useCallback } from 'react';
import { featuredProducts } from '../data/homeData';
import ProductCard from './ProductCard';
import './FeaturedProducts.css';

export default function FeaturedProducts() {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  const onMouseDown = useCallback((e) => {
    setIsDragging(true);
    dragState.current.startX = e.pageX - scrollRef.current.offsetLeft;
    dragState.current.scrollLeft = scrollRef.current.scrollLeft;
  }, []);

  const onMouseMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.5;
    scrollRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  }, [isDragging]);

  const stopDrag = useCallback(() => setIsDragging(false), []);

  if (!featuredProducts.length) {
    return (
      <section className="featured" id="featured">
        <div className="featured__container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">No products available right now.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="featured" id="featured">
      <div className="featured__container">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">Handpicked just for you</p>
        <div
          className={`featured__scroll${isDragging ? ' featured__scroll--dragging' : ''}`}
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}