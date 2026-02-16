import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Shield, Truck, RefreshCw, Award } from 'lucide-react';
import { getFeaturedProducts, getProducts, getCategories } from '../redux/slices/productSlice';
import ProductGrid from '../components/ui/ProductGrid';
import CategoryGrid from '../components/ui/CategoryGrid';

// Feature icons for the features bar
const features = [
  { icon: Shield, title: 'Secure Payments', desc: '100% secure payment processing', color: 'bg-emerald-100 text-emerald-600' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Quick and reliable shipping', color: 'bg-blue-100 text-blue-600' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy', color: 'bg-orange-100 text-orange-600' },
  { icon: Award, title: 'Quality Products', desc: 'Verified sellers only', color: 'bg-purple-100 text-purple-600' },
];

const topBrands = [
  { _id: '1', name: 'Samsung', logo: 'https://placehold.co/120x60/1a1a2e/white?text=Samsung' },
  { _id: '2', name: 'Apple', logo: 'https://placehold.co/120x60/1a1a2e/white?text=Apple' },
  { _id: '3', name: 'Nike', logo: 'https://placehold.co/120x60/1a1a2e/white?text=Nike' },
  { _id: '4', name: 'Adidas', logo: 'https://placehold.co/120x60/1a1a2e/white?text=Adidas' },
  { _id: '5', name: 'Sony', logo: 'https://placehold.co/120x60/1a1a2e/white?text=Sony' },
  { _id: '6', name: 'LG', logo: 'https://placehold.co/120x60/1a1a2e/white?text=LG' },
];

export default function Home() {
  const dispatch = useDispatch();
  const { featuredProducts, products, categories, loading, pagination } = useSelector((state) => state.products);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    dispatch(getFeaturedProducts());
    dispatch(getProducts({ limit: 100 })); // Fetch more products for accurate counts
    dispatch(getCategories());
  }, [dispatch]);

  // Calculate product count per category
  const categoryCounts = categories.reduce((acc, category) => {
    const count = products.filter(p => p.category?._id === category._id || p.category === category._id).length;
    acc[category._id] = count;
    return acc;
  }, {});

  // Get all products for "all" view
  const allProducts = products;

  return (
    <div>
      {/* Features Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-3 p-3">
                <div className={`p-2 rounded-lg ${feature.color}`}>
                  <feature.icon size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">{feature.title}</p>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              All Products ({pagination.total || allProducts.length})
            </button>
            {categories.map((category) => (
              <button
                key={category._id}
                onClick={() => setSelectedCategory(category._id)}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                  selectedCategory === category._id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category.name} ({categoryCounts[category._id] || 0})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <Link to="/products" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          {/* Calculate category counts and add to categories */}
          {(() => {
            const categoryImages = {
              'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80',
              'Fashion': 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80',
              'Home & Living': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
              'Home and Living': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
              'Beauty': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
              'Sports': 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&q=80',
              'Books': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',
              'Toys': 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&q=80',
              'Automotive': 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80',
              'default': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80'
            };
            
            const categoriesWithCounts = categories.map(category => ({
              ...category,
              count: categoryCounts[category._id] || 0,
              image: category.image || categoryImages[category.name] || categoryImages['default']
            }));
            return <CategoryGrid categories={categories.length > 0 ? categoriesWithCounts : undefined} columns={4} />;
          })()}
        </div>
      </section>

      {/* Banner */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden h-64 md:h-80">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80"
              alt="Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
              <div className="p-8 md:p-12 max-w-lg">
                <span className="text-emerald-400 font-medium mb-2 block">New Arrivals</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Discover Amazing Products
                </h2>
                <p className="text-gray-200 mb-6">
                  Shop the latest trends with free shipping on orders over Rs. 5,000.
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Brands */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Top Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {topBrands.map((brand) => (
              <div
                key={brand._id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center hover:shadow-md transition-shadow cursor-pointer"
              >
                <img src={brand.logo} alt={brand.name} className="h-8 object-contain grayscale hover:grayscale-0 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-500 text-sm">Handpicked for you</p>
            </div>
            <Link to="/products" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <ProductGrid products={featuredProducts.length > 0 ? featuredProducts : []} loading={loading} columns={4} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start Selling Today
          </h2>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
            Reach thousands of customers and grow your business. Join our marketplace and start selling in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register?seller=true"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-emerald-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Create Seller Account
            </Link>
            <Link
              to="/sell"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-4">
                Download Our App
              </h2>
              <p className="text-gray-400 mb-6">
                Get the best shopping experience with our mobile app. notifications, order tracking, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg transition-colors">
                  <img src="https://placehold.co/24x24/000000/white?text=%F0%9F%93%8A" alt="App Store" className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-xs text-gray-400">Download on the</p>
                    <p className="text-white font-medium">App Store</p>
                  </div>
                </button>
                <button className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg transition-colors">
                  <img src="https://placehold.co/24x24/000000/white?text=%F0%9F%93%9E" alt="Play Store" className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-xs text-gray-400">Get it on</p>
                    <p className="text-white font-medium">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80"
                alt="Mobile App"
                className="rounded-2xl shadow-2xl max-w-xs md:max-w-sm"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
