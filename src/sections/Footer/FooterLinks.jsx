export default function FooterLinks({ title, links }) {
  return (
    <div className="footer-links">
      <h4>{title}</h4>
      {links.map((link) => (
        <a key={link} href="#">
          {link}
        </a>
      ))}
    </div>
  );
}
