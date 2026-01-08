
import React from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-10">
      <div className="bg-[#1a0b25] p-8 rounded-2xl shadow-2xl w-full max-w-md border border-[#ff2fa022]">
        <h1 className="text-3xl font-bold mb-6">Login</h1>
        
        <div className="space-y-4 mb-6">
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full bg-[#0b0014] border border-[#ff2fa044] p-3 rounded-lg focus:outline-none focus:border-[#ff2fa0]"
          />
          <input 
            type="password" 
            placeholder="Senha" 
            className="w-full bg-[#0b0014] border border-[#ff2fa044] p-3 rounded-lg focus:outline-none focus:border-[#ff2fa0]"
          />
        </div>

        <Link to="/dashboard">
          <button className="w-full px-5 py-3 rounded-[10px] bg-[#ff2fa0] text-white font-bold hover:bg-[#e62a90] transition-colors">
            Entrar
          </button>
        </Link>
        
        <p className="mt-4 text-center text-sm opacity-60">
          <Link to="/" className="hover:underline">Voltar para o início</Link>
        </p>
      </div>
    </div>
  );
}
