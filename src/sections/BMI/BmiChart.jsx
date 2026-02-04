export default function BmiChart({ indicatorLeft }) {
  return (
    <div className="bmi-chart-wrapper">
      <img
        src="/assets/images/bmi-index.jpg"
        alt="BMI Info"
        className="bmi-img"
      />
      <div className="indicator" style={{ left: indicatorLeft }}></div>
    </div>
  );
}
