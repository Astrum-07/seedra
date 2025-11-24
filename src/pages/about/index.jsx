import React from 'react';

const About = () => {
  return (
    <main className="bg-white">

      <section className="relative bg-cover bg-center py-28" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1466692496734-937ac5353086?q=80&w=2070&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold">Our Seeds, Your Story</h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            At Seedra, we believe that a single seed holds a world of potential, connecting you to the joy of growing.
          </p>
        </div>
      </section>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-gray-700">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Mission: Freshness & Quality</h2>
              <p className="mb-4 leading-relaxed">
                Our mission is to provide every gardener with the highest quality, Non-GMO, and Heirloom seeds. We believe gardening is more than a hobby—it's a path to a healthier lifestyle and a deeper connection with the earth.
              </p>
              <p className="leading-relaxed">
                That's why we stand behind every seed packet we sell, ensuring the best germination rates to make your growing experience a success. Your easy growing experience is our guarantee.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2070&auto=format&fit=crop" 
                alt="Gardening tools and soil ready for planting" 
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </section>
      </div>


      <section className="py-16 md:py-24 bg-lime-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">Why People Choose Seedra</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg transition-transform transform hover:-translate-y-2">
              <div className="text-5xl mb-4 text-green-600">🌱</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600">We source only the freshest batches of seeds each season, tested for high germination rates to ensure your success.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg transition-transform transform hover:-translate-y-2">
              <div className="text-5xl mb-4 text-green-600">🌿</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">100% Natural & Non-GMO</h3>
              <p className="text-gray-600">Our entire collection consists of Non-GMO and Heirloom seeds, free from harmful chemicals, for a truly natural harvest.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg transition-transform transform hover:-translate-y-2">
              <div className="text-5xl mb-4 text-green-600">🤝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">A Grower's Guarantee</h3>
              <p className="text-gray-600">Your gardening success is our mission. We are here to support you at every step, from planting your first seed to your harvest.</p>
            </div>
          </div>
        </div>
      </section>
      

      <section className="bg-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Garden?</h2>
          <p className="text-green-100 max-w-2xl mx-auto mb-8">
            Join the Seedra community today and begin your own gardening adventure. Explore our collection and find the perfect seeds for your home.
          </p>
          <a 
            href="/products" 
            className="inline-block bg-white text-green-700 font-bold py-3 px-8 rounded-full text-lg hover:bg-lime-100 transition-colors duration-300"
          >
            Explore Our Products
          </a>
        </div>
      </section>
    </main>
  );
};

export default About;