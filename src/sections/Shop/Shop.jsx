import SectionHeader from "../../components/SectionHeader.jsx";
import ProductGrid from "./ProductGrid.jsx";

const headerText =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt iusto.";

export default function Shop() {
  return (
    <section className="shop">
      <SectionHeader title="PURCHASE FROM US" description={headerText} />
      <ProductGrid />
    </section>
  );
}
