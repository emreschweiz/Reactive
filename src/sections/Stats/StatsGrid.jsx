import StatItem from "./StatItem.jsx";

const stats = [
  { value: "325", label: "Course" },
  { value: "405", label: "Workout" },
  { value: "305", label: "Working Hour" },
  { value: "705", label: "Happy Client" },
];

export default function StatsGrid() {
  return (
    <div className="container stats-grid">
      {stats.map((stat) => (
        <StatItem key={stat.label} value={stat.value} label={stat.label} />
      ))}
    </div>
  );
}
