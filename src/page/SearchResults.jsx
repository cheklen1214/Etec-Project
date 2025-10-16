// src/pages/SearchResults.jsx
import { useLocation, Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function SearchResults() {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q") || "";

  // ✅ Your existing menu items list
  const menuItems = [
    { id: 1, name: "Classic Burger", description: "Juicy beef patty...", price: 12.99, image: "https://via.placeholder.com/400x300/f59e0b/ffffff?text=Burger" },
    { id: 2, name: "Margherita Pizza", description: "Italian pizza...", price: 14.99, image: "https://via.placeholder.com/400x300/f59e0b/ffffff?text=Pizza" },
    { id: 3, name: "Caesar Salad", description: "Fresh salad...", price: 9.99, image: "https://via.placeholder.com/400x300/f59e0b/ffffff?text=Salad" },
    // ...add the rest from Menu.jsx
  ];

  // ✅ Filter items based on query
  const filtered = menuItems.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <Link to="/menu" className="text-amber-500 hover:underline mb-6 inline-block">
          ← Back to Menu
        </Link>
        <h1 className="text-3xl font-bold mb-4">
          Search Results for: <span className="text-primary">{query}</span>
        </h1>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 mt-8 text-lg">No results found.</p>
        )}
      </div>
    </div>
  );
}
