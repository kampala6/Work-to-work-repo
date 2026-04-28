export function ReviewSection({ reviews }) {
  return (
    <div id="reviews">
      <div className="section-label">Testimonials</div>
      <div className="section-title">What People Say</div>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <div className="review-card" key={`${review.author}-${review.for}`}>
            <div className="review-stars">
              {Array.from({ length: 5 }, (_, i) => (
                <span className={`star${i >= review.stars ? ' empty' : ''}`} key={`${review.author}-star-${i}`}>
                  {i < review.stars ? '\u2605' : '\u2606'}
                </span>
              ))}
            </div>
            <p className="review-text">{review.text}</p>
            <div className="review-author">
              <div className="review-avatar">{review.initial}</div>
              <div>
                <div className="review-name">{review.author}</div>
                <div className="review-event">{review.event}</div>
              </div>
              <div className="review-for">{review.for}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


