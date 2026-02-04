import FooterBrand from "./FooterBrand.jsx";
import FooterLinks from "./FooterLinks.jsx";

const infoLinks = ["About Us", "Classes", "Blog", "Contact"];
const helpLinks = ["Services", "Supports", "Terms & Conditions"];

export default function FooterGrid() {
  return (
    <div className="container footer-grid">
      <FooterBrand />
      <FooterLinks title="Information" links={infoLinks} />
      <FooterLinks title="Helpful Links" links={helpLinks} />
    </div>
  );
}
