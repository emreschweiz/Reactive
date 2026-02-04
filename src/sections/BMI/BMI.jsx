import { useMemo, useState } from "react";
import BmiInputs from "./BmiInputs.jsx";
import BmiScore from "./BmiScore.jsx";
import BmiChart from "./BmiChart.jsx";

const headerText =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt iusto.";

function getBmiStatus(value) {
  if (value === 0) return "Normal";
  if (value < 18.5) return "Under";
  if (value < 25) return "Normal";
  if (value < 30) return "Over";
  if (value < 35) return "Obese";
  return "Extreme";
}

function getIndicatorLeft(value) {
  if (value === 0) return "26%";
  if (value < 18.5) return "8%";
  if (value < 25) return "26%";
  if (value < 30) return "46%";
  if (value < 35) return "66%";
  return "86%";
}

export default function BMI() {
  const [height, setHeight] = useState("180");
  const [weight, setWeight] = useState("75");

  const bmiValue = useMemo(() => {
    const h = Number(height);
    const w = Number(weight);
    if (!h || !w) return 0;
    const bmi = w / Math.pow(h / 100, 2);
    return Math.round(bmi * 100) / 100;
  }, [height, weight]);

  const status = getBmiStatus(bmiValue);
  const indicatorLeft = getIndicatorLeft(bmiValue);

  return (
    <section className="bmi">
      <div className="container bmi-grid">
        <div className="bmi-form">
          <h2>BMI Calculator</h2>
          <p>{headerText}</p>
          <p>{headerText}</p>
          <BmiInputs
            height={height}
            weight={weight}
            onHeight={setHeight}
            onWeight={setWeight}
          />
        </div>
        <div className="bmi-display">
          <BmiScore value={bmiValue.toFixed(2)} status={status} />
          <BmiChart indicatorLeft={indicatorLeft} />
        </div>
      </div>
    </section>
  );
}
