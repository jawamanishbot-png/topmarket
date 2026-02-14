import { categories } from '../data/homeData';
import './CategoryGrid.css';

export default function CategoryGrid() {
  if (!categories.length) return null;

  return (
    <section className="categories" id="categories">
      <div className="categories__container">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">Find exactly what you're looking for</p>
        <div className="categories__grid">
          {categories.map(cat => (
            <a key={cat.id} href="#" className="categories__card" style={{ '--cat-color': cat.color }}>
              <span className="categories__icon">{cat.icon}</span>
              <span className="categories__name">{cat.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}