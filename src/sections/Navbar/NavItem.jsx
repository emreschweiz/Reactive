export default function NavItem({ href, label }) {
  return (
    <li>
      <a href={href}>{label}</a>
    </li>
  );
}
