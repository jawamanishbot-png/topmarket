import './TestimonialCard.css';

export default function TestimonialCard({ testimonial }) {
  if (!testimonial) return null;

  return (
    <article className="testimonial-card">
      <div className="testimonial-card__stars">
        {'★'.repeat(testimonial.rating)}
        {'★'.repeat(5 - testimonial.rating).split('').map((s, i) => (
          <span key={i} className="testimonial-card__star-empty">★</span>
        ))}
      </div>
      <blockquote className="testimonial-card__quote">
        "{testimonial.quote}"
      </blockquote>
      <div className="testimonial-card__author">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="testimonial-card__avatar"
          loading="lazy"
        />
        <span className="testimonial-card__name">{testimonial.name}</span>
      </div>
    </article>
  );
}