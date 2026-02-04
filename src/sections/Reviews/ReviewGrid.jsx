import ReviewCard from "./ReviewCard.jsx";

const reviews = [
  {
    image: "/assets/images/client1.jpg",
    title: "Diet Expert",
    role: "CFO",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam, odio!",
  },
  {
    image: "/assets/images/client2.jpg",
    title: "Cardio Trainer",
    role: "CEO",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam, eius?",
  },
];

export default function ReviewGrid() {
  return (
    <div className="container review-grid">
      {reviews.map((review) => (
        <ReviewCard key={review.image} {...review} />
      ))}
    </div>
  );
}
