import { testimonials } from '../data/homeData';
import TestimonialCard from './TestimonialCard';
import './Testimonials.css';

export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">Trusted by thousands of happy shoppers</p>
        <div className="testimonials__grid">
          {testimonials.map(t => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}