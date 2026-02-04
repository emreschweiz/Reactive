import Badge from "./Badge.jsx";
import HeroButtons from "./HeroButtons.jsx";

export default function HeroContent() {
  return (
    <div className="hero-content">
      <Badge text="POWERFULL" />
      <h1>Group Practice With Trainer</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque
        consequatur eius culpa beatae deserunt consectetur doloribus ipsum
        sequi. Perspiciatis voluptatem distinctio, eos veniam nam fuga ab modi
        obcaecati sint cumque.
      </p>
      <HeroButtons />
    </div>
  );
}
