import SectionHeader from "../../components/SectionHeader.jsx";
import ContactInfo from "./ContactInfo.jsx";
import ContactMap from "./ContactMap.jsx";

const headerText =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt iusto.";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <SectionHeader title="CONTACT US" description={headerText} />
      <div className="container contact-grid">
        <ContactInfo />
        <ContactMap />
      </div>
    </section>
  );
}
