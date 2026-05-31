import { Star } from "lucide-react";
import { getReviewsForApp } from "../data/reviews";

type Props = {
  appId: string;
};

/** REQ-13: Display ratings and user reviews. */
export function AppReviews({ appId }: Props) {
  const reviews = getReviewsForApp(appId);

  return (
    <div className="reviews-list">
      {reviews.map((review) => (
        <article key={review.id} className="review-item">
          <div className="review-item-header">
            <span className="review-author">{review.author}</span>
            <span className="review-date">{review.date}</span>
          </div>
          <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < review.rating ? "#fbbf24" : "none"}
                color={i < review.rating ? "#fbbf24" : "#d1d5db"}
              />
            ))}
          </div>
          <p className="review-text">{review.text}</p>
        </article>
      ))}
    </div>
  );
}
