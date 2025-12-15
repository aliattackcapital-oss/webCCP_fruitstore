import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6">
            Fresh Fruits
            <span className="block text-green-600 mt-2">Delivered Daily</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Discover the finest selection of fresh, organic fruits. 
            Quality you can taste, delivered to your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🍎</div>
            <h3 className="text-xl font-bold mb-2">Fresh & Organic</h3>
            <p className="text-gray-600">
              Hand-picked fruits from trusted farms, ensuring the highest quality and freshness.
            </p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Quick and reliable delivery service to get your fruits to you as fresh as possible.
            </p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Best Prices</h3>
            <p className="text-gray-600">
              Competitive pricing with regular discounts and special offers for our customers.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of happy customers enjoying fresh fruits every day.
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Create Your Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

