import React, { useState } from 'react';
import api from '../api/axios';

const Register = () => {
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitHandler = async (e) => {  
    e.preventDefault();
    if (!fullname || !email || !phone || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const response = await api.post('/auth/register', {
        fullname,
        email,
        phone,
        password
      });

      setSuccess('Registration successful!');
      setFullname('');
      setEmail('');
      setPhone('');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      console.error(error);
      const errorMessage = error.response?.data?.message || 'An error occurred during registration';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='flex justify-center items-center min-h-screen pt-24 pb-8 bg-[#EFEBE4]'>
      <div className='flex flex-col w-full max-w-md bg-white border-t-8 border-[#FF1E00] rounded-xl shadow-xl p-8 md:p-10 transition-transform duration-300 hover:scale-[1.01]'>
        <div className="mb-6">
          <h2 className='text-3xl font-extrabold text-gray-900 tracking-tight'>Register</h2>
          <div className="h-1 w-12 bg-[#FF1E00] mt-2"></div>
          <p className="text-sm text-gray-500 mt-2">Create an account to get started.</p>
        </div>

        <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">
          <div className='flex flex-col'>
            <label htmlFor="fullname" className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Fullname:
            </label>
            <input 
              type="text" 
              placeholder='Fullname' 
              id='fullname' 
              className='w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#FF1E00] focus:ring-2 focus:ring-[#FF1E00]/20 transition-all duration-200' 
              value={fullname} 
              onChange={(e) => setFullname(e.target.value)} 
            />
          </div>

          <div className='flex flex-col'>
            <label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Email:
            </label>
            <input 
              type="email" 
              id='email' 
              placeholder='example@email.com' 
              className='w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#FF1E00] focus:ring-2 focus:ring-[#FF1E00]/20 transition-all duration-200' 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>

          <div className='flex flex-col'>
            <label htmlFor="phone" className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Phone:
            </label>
            <input 
              type="text" 
              id='phone' 
              placeholder='Phone' 
              className='w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#FF1E00] focus:ring-2 focus:ring-[#FF1E00]/20 transition-all duration-200' 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
            />
          </div>

          <div className='flex flex-col'>
            <label htmlFor="password" className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Password:
            </label>
            <input 
              type="password" 
              id='password' 
              placeholder="••••••••"
              className='w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#FF1E00] focus:ring-2 focus:ring-[#FF1E00]/20 transition-all duration-200' 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <div className='flex flex-col'>
            <label htmlFor="confirm-password" className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Confirm Password:
            </label>
            <input 
              type="password" 
              id='confirm-password' 
              placeholder="••••••••"
              className='w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#FF1E00] focus:ring-2 focus:ring-[#FF1E00]/20 transition-all duration-200' 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
            />
          </div>

          {error && (
            <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg py-2.5 px-3 text-xs font-medium text-center">
              {error}
            </p>
          )}
          {success && (
            <p className="text-green-700 bg-green-50 border border-green-200 rounded-lg py-2.5 px-3 text-xs font-medium text-center">
              {success}
            </p>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className='w-full mt-2 py-3 px-4 bg-[#FF1E00] hover:bg-black disabled:bg-gray-400 text-white text-sm font-bold rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FF1E00]/50 transition-all duration-200 uppercase tracking-wider cursor-pointer'
          >
            {isLoading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;