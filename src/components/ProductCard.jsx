export default function ProductCard({ name, description, price, image }) {
  return (
    <div className="bg-white rounded-lg  w-[450px] h-[400px] shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <div className="h-55 bg-gray-200 overflow-hidden">
        <img
          src={image || ''}
          alt={name}
          className="w-full h-full object-cover hover:scale-110 transition duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">${price}</span>
          <button  className="  cursor-pointer bg-primary hover:bg-amber-600  text-black font-bold  bg-amber-300 px-4 py-2 rounded-lg transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}