
import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <Link to="/" className="text-sm opacity-50 hover:opacity-100">Sair</Link>
      </header>
      
      <div className="bg-[#1a0b25] p-8 rounded-2xl border border-[#ff2fa044] mb-10">
        <h2 className="text-lg opacity-80 mb-2 uppercase tracking-wider">Receita Total</h2>
        <p className="text-5xl font-bold text-[#ff2fa0]">R$ 12.497 💸</p>
      </div>

      <nav className="flex gap-4 flex-wrap">
        <Link to="/bots" className="bg-[#1a0b25] px-6 py-4 rounded-xl border border-white/5 hover:border-[#ff2fa0] transition-all flex-1 text-center font-semibold">
          🤖 Meus Bots
        </Link>
        <Link to="/plans" className="bg-[#1a0b25] px-6 py-4 rounded-xl border border-white/5 hover:border-[#ff2fa0] transition-all flex-1 text-center font-semibold">
          💎 Planos
        </Link>
        <Link to="/settings" className="bg-[#1a0b25] px-6 py-4 rounded-xl border border-white/5 hover:border-[#ff2fa0] transition-all flex-1 text-center font-semibold">
          ⚙️ Configurações
        </Link>
      </nav>
    </div>
  );
}
