import NavItem from "./NavItem.jsx";

const links = [
  { href: "#home", label: "Home" },
  { href: "#classes", label: "Classes" },
  { href: "#trainers", label: "Trainers" },
  { href: "#reviews", label: "Review" },
  { href: "#contact", label: "Contact" },
];

export default function NavLinks() {
  return (
    <ul className="nav-links">
      {links.map((link) => (
        <NavItem key={link.href} href={link.href} label={link.label} />
      ))}
      <li>
        <a href="#" className="btn-join">
          JOIN US
        </a>
      </li>
    </ul>
  );
}
