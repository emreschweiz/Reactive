import ProductCard from "./ProductCard.jsx";

const products = [
  {
    image: "/assets/images/purchase1.jpg",
    title: "Kettlebell / 5kg",
    price: "$89,99",
    sale: "$59,99",
  },
  {
    image: "/assets/images/purchase2.jpg",
    title: "Kettlebell / 10kg",
    price: "$109,99",
    sale: "$79,99",
  },
  {
    image: "/assets/images/purchase3.jpg",
    title: "Kettlebell / 15kg",
    price: "$129,99",
    sale: "$99,99",
  },
  {
    image: "/assets/images/purchase4.jpg",
    title: "Kettlebell / 20kg",
    price: "$149,99",
    sale: "$119,99",
  },
];

export default function ProductGrid() {
  return (
    <div className="container product-grid">
      {products.map((product) => (
        <ProductCard key={product.image} {...product} />
      ))}
    </div>
  );
}
