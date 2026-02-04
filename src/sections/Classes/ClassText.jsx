export default function ClassText({ title, description, schedule }) {
  return (
    <div className="class-text">
      <h3>{title}</h3>
      <p>{description}</p>
      <h4>When comes Yoga your time?</h4>
      <ul>
        {schedule.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
