import SectionHeader from "../../components/SectionHeader.jsx";
import TrainerGrid from "./TrainerGrid.jsx";

const headerText =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt iusto.";

export default function Trainers() {
  return (
    <section id="trainers" className="trainers">
      <SectionHeader title="OUR BEST TRAINERS" description={headerText} />
      <TrainerGrid />
    </section>
  );
}
