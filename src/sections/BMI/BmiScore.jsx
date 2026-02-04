export default function BmiScore({ value, status }) {
  return (
    <div className="bmi-score">
      <span>{value}</span>
      <p>{status}</p>
    </div>
  );
}
