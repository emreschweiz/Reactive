export default function BmiInputs({ height, weight, onHeight, onWeight }) {
  return (
    <div className="inputs">
      <div className="input-group">
        <input
          type="number"
          placeholder="Boy (cm)"
          value={height}
          onChange={(event) => onHeight(event.target.value)}
        />
        <span>cm</span>
      </div>
      <div className="input-group">
        <input
          type="number"
          placeholder="Kilo (kg)"
          value={weight}
          onChange={(event) => onWeight(event.target.value)}
        />
        <span>kg</span>
      </div>
    </div>
  );
}
