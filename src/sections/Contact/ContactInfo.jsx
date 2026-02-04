import InfoItem from "./InfoItem.jsx";

export default function ContactInfo() {
  return (
    <div className="contact-info">
      <div className="info-details">
        <InfoItem title="Mobile Number" value="+135 773 321 4442" />
        <InfoItem title="Email Address" value="demo@demo.com" />
      </div>
      <div className="appointment-form">
        <h3>Make An Appointment</h3>
        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message" rows="5"></textarea>
        </form>
      </div>
    </div>
  );
}
