import SectionHeader from "../../components/SectionHeader.jsx";
import ReviewGrid from "./ReviewGrid.jsx";

const headerText =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt iusto.";

export default function Reviews() {
  return (
    <section id="reviews" className="reviews">
      <SectionHeader title="REVIEW CLIENT" description={headerText} />
      <ReviewGrid />
    </section>
  );
}
