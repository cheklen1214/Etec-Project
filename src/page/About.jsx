export default function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">About Us</h1>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-100 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to our restaurant, where passion for food meets exceptional service. 
              Since our founding, we've been dedicated to creating memorable dining experiences 
              for our guests using only the finest, locally-sourced ingredients.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our team of talented chefs brings years of culinary expertise to every dish, 
              combining traditional techniques with innovative flavors to create a menu that 
              delights and surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-primary">Our Mission</h3>
              <p className="text-gray-700">
                To provide an exceptional dining experience that brings people together 
                through delicious food, warm hospitality, and a welcoming atmosphere.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-primary">Our Values</h3>
              <ul className="text-gray-700 space-y-2">
                <li>✓ Quality ingredients</li>
                <li>✓ Exceptional service</li>
                <li>✓ Community focus</li>
                <li>✓ Sustainability</li>
              </ul>
            </div>
          </div>

          <div className="bg-primary text-white rounded-lg p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4">Join Us Today</h3>
            <p className="mb-6">
              Experience the difference that passion and quality make. 
              We look forward to serving you!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}