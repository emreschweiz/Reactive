export default function ReviewUser({ image, title, role }) {
  return (
    <div className="review-user">
      <img src={image} alt={title} />
      <div className="user-meta">
        <h4>{title}</h4>
        <p>{role}</p>
      </div>
    </div>
  );
}
