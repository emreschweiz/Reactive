export default function SectionHeader({ title, description }) {
  return (
    <div className="container section-header">
      <h2>{title}</h2>
      <div className="line"></div>
      <p>{description}</p>
    </div>
  );
}
