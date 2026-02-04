import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";
import NavLinks from "./NavLinks.jsx";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav id="navbar" className={scrolled ? "scrolled" : ""}>
      <div className="container nav-wrapper">
        <Logo />
        <NavLinks />
      </div>
    </nav>
  );
}
