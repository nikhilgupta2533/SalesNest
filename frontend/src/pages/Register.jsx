import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import api from '../services/api';
import Swal from 'sweetalert2';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Salesperson' });
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', formData);
      // Auto-login upon successful registration
      login(data, data.token);
      
      if (data.role === 'Salesperson') {
         navigate('/orders');
      } else {
         navigate('/dashboard');
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: error.response?.data?.message || 'Check your details'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000&auto=format&fit=crop')" }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]"></div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <h2 className="mt-6 text-center text-4xl font-extrabold text-white tracking-tight drop-shadow-md">
          Join SalesNest
        </h2>
        <p className="mt-2 text-center text-sm text-white/90 font-medium">
          Create your account to start managing sales
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="glass py-8 px-6 shadow-2xl rounded-3xl sm:px-10 border border-white/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <form className="space-y-5" onSubmit={handleRegister}>
            <div>
              <label className="block text-sm font-semibold text-gray-700">Full Name</label>
              <div className="mt-1">
                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-2xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">Email address</label>
              <div className="mt-1">
                <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-2xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="john@salesnest.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">Password</label>
              <div className="mt-1">
                <input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-2xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">Role</label>
              <div className="mt-1">
                <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-2xl shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                  <option value="Salesperson">Salesperson</option>
                  <option value="Manager">Manager</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button type="submit" disabled={loading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-2xl shadow-md text-sm font-bold text-white bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-300 disabled:opacity-50">
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </div>
            
            <div className="text-center mt-4">
               <p className="text-sm text-gray-600 font-medium">
                 Already have an account?{' '}
                 <Link to="/login" className="text-primary hover:text-secondary font-bold transition-colors">
                   Sign in instead
                 </Link>
               </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
