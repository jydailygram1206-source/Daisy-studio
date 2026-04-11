import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Login() {
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = (role: 'user' | 'admin') => {
    login(role);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto py-16 px-4">
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <h2 className="text-2xl font-bold text-amaranth mb-8">로그인</h2>
        <div className="space-y-4">
          <button 
            onClick={() => handleLogin('user')}
            className="w-full py-3 bg-brook text-pomelo font-medium rounded-xl hover:bg-thulian hover:text-white transition-colors"
          >
            일반 사용자로 로그인
          </button>
          <button 
            onClick={() => handleLogin('admin')}
            className="w-full py-3 bg-amaranth text-white font-medium rounded-xl hover:bg-thulian transition-colors"
          >
            관리자로 로그인
          </button>
        </div>
      </div>
    </div>
  );
}
