import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const categories = [
    { name: 'Electronics', icon: '💻' }, { name: 'Fashion', icon: '👗' }, { name: 'Home & Kitchen', icon: '🏠' },
    { name: 'Sports', icon: '⚽' }, { name: 'Beauty', icon: '💄' }, { name: 'Books', icon: '📚' },
  ];
  return (
    <div>
      <section className="relative bg-gradient-to-br from-purple-900 via-gray-50 to-pink-100 py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
            Shop Smarter, <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Live Better</span>
          </h1>
          <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto">Discover millions of products from trusted sellers. Fast delivery, easy returns, best prices.</p>
          <Link to={user ? '/dashboard' : '/register'} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all transform hover:-translate-y-1">
            {user ? 'Shop Now' : 'Start Shopping'}
          </Link>
        </div>
      </section>
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(c => (
              <div key={c.name} className="bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 rounded-2xl p-6 text-center cursor-pointer transition-all">
                <div className="text-3xl mb-2">{c.icon}</div>
                <div className="text-gray-700 text-sm font-medium">{c.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
