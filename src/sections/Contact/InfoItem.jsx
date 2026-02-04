export default function InfoItem({ title, value }) {
  return (
    <div className="info-item">
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}
