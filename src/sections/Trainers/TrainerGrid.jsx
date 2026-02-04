import TrainerCard from "./TrainerCard.jsx";

const trainers = [
  { src: "/assets/images/trainer1.jpg", alt: "Trainer 1" },
  { src: "/assets/images/trainer2.jpg", alt: "Trainer 2" },
  { src: "/assets/images/trainer3.jpg", alt: "Trainer 3" },
];

export default function TrainerGrid() {
  return (
    <div className="container trainers-grid">
      {trainers.map((trainer) => (
        <TrainerCard key={trainer.src} src={trainer.src} alt={trainer.alt} />
      ))}
    </div>
  );
}
