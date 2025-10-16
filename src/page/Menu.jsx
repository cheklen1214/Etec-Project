import ProductCard from '../components/ProductCard'

export default function Menu() {
  const menuItems = [
    {
      id: 1,
      name: 'Brown Coffee',
      description: 'Juicy beef patty with fresh lettuce and tomato',
      price: 12.99,
      image: 'https://images.deliveryhero.io/image/fd-kh/Products/3697924.jpg?width=%s'
    },
    {
      id: 2,
      name: 'Brown Coffee',
      description: 'Traditional Italian pizza with mozzarella and basil',
      price: 14.99,
      image: 'https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/zu96/product/4358161/bcda3421-4ae6-4766-8fa3-4d8a74a5a99c.jpg?width=%s'
    },
    {
      id: 3,
      name: 'Brown Coffee',
      description: 'Fresh romaine lettuce with parmesan and croutons',
      price: 9.99,
      image: 'https://images.deliveryhero.io/image/fd-kh/Products/3697929.jpg?width=%s'
    },
    {
      id: 4,
      name: 'Brown Coffee',
      description: 'Fresh salmon fillet with seasonal vegetables',
      price: 18.99,
      image: 'https://images.deliveryhero.io/image/fd-kh/Products/3697657.jpg?width=%s'
    },
    {
      id: 5,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 13.99,
      image: 'https://images.deliveryhero.io/image/fd-kh/Products/3697923.jpg?width=%s'
    },
    {
      id: 6,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 13.99,
      image: 'https://images.deliveryhero.io/image/fd-kh/Products/3698111.jpg?width=%s'
    },
    {
      id: 7,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 13.99,
      image: 'https://images.deliveryhero.io/image/fd-kh/Products/3728009.jpg?width=%s'
    },
    {
      id: 8,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 13.99,
      image: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Pasta'
    },
    {
      id: 9,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 13.99,
      image: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Pasta'
    },
    {
      id: 10,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 13.99,
      image: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Pasta'
    },
    {
      id: 11,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 13.99,
      image: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Pasta'
    },
    {
      id: 12,
      name: 'Chocolate Cake',
      description: 'Rich chocolate cake with ganache frosting',
      price: 7.99,
      image: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Cake'
    }
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Our Menu</h1>
        <p className="text-center text-gray-600 mb-12">
          Discover our delicious selection of dishes
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <ProductCard
              key={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </div>
  )
}