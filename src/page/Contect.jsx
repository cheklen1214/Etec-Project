import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Contact Us</h1>
        <p className="text-center text-gray-600 mb-12">
          We'd love to hear from you. Send us a message!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
            <ContactForm />
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6">Visit Us</h2>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-lg mb-3 text-primary">Address</h3>
              <p className="text-gray-700">
                123 Food Street<br />
                City, State 12345<br />
                United States
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-lg mb-3 text-primary">Contact Info</h3>
              <p className="text-gray-700 mb-2">
                <strong>Phone:</strong> (555) 123-4567
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> info@restaurant.com
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-3 text-primary">Opening Hours</h3>
              <div className="text-gray-700 space-y-2">
                <p><strong>Monday - Friday:</strong> 11:00 AM - 10:00 PM</p>
                <p><strong>Saturday - Sunday:</strong> 10:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}