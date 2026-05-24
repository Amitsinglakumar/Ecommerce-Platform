import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../config/axios';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { const { data } = await api.post('/auth/login', form); login(data); navigate('/dashboard'); }
    catch (err: any) { setError(err.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Welcome Back</h1>
        {error && <div className="bg-red-50 border border-red-300 text-red-600 px-4 py-3 rounded-lg mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-gray-600 text-sm mb-1">Email</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required className="w-full border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:outline-none focus:border-purple-500 transition-colors" /></div>
          <div><label className="block text-gray-600 text-sm mb-1">Password</label>
            <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required className="w-full border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:outline-none focus:border-purple-500 transition-colors" /></div>
          <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <p className="text-gray-500 text-center mt-4">Don't have an account? <Link to="/register" className="text-purple-600 hover:underline">Register</Link></p>
      </div>
    </div>
  );
}
