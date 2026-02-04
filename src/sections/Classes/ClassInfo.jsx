import ClassText from "./ClassText.jsx";
import ClassImage from "./ClassImage.jsx";

export default function ClassInfo({ classData }) {
  return (
    <div className="class-info-grid">
      <ClassText
        title={classData.title}
        description={classData.description}
        schedule={classData.schedule}
      />
      <ClassImage src={classData.image} alt={classData.label} />
    </div>
  );
}
