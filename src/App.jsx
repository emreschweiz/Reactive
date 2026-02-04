import Navbar from "./sections/Navbar/Navbar.jsx";
import Hero from "./sections/Hero/Hero.jsx";
import Stats from "./sections/Stats/Stats.jsx";
import Classes from "./sections/Classes/Classes.jsx";
import BMI from "./sections/BMI/BMI.jsx";
import Trainers from "./sections/Trainers/Trainers.jsx";
import Shop from "./sections/Shop/Shop.jsx";
import Reviews from "./sections/Reviews/Reviews.jsx";
import Contact from "./sections/Contact/Contact.jsx";
import Footer from "./sections/Footer/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Classes />
      <BMI />
      <Trainers />
      <Shop />
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}
