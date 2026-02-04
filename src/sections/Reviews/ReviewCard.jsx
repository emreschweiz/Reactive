import ReviewUser from "./ReviewUser.jsx";
import ReviewContent from "./ReviewContent.jsx";

export default function ReviewCard({ image, title, role, text }) {
  return (
    <div className="review-card">
      <ReviewUser image={image} title={title} role={role} />
      <ReviewContent text={text} />
    </div>
  );
}
