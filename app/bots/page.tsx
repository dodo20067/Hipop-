
import React from 'react';
import { Link } from 'react-router-dom';

export default function Bots() {
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Meus Bots</h1>
      
      <div className="space-y-4 mb-10">
        <div className="bg-[#1a0b25] p-6 rounded-xl border border-[#ff2fa044] flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-3xl">🤖</span>
            <div>
              <p className="font-bold text-lg">Hipopô Bot</p>
              <p className="text-xs text-green-400 font-semibold uppercase">● Ativo</p>
            </div>
          </div>
          <button className="text-xs bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors">
            Gerenciar
          </button>
        </div>
      </div>

      <Link to="/dashboard">
        <button className="px-6 py-3 rounded-[10px] bg-[#ff2fa0] text-white font-bold hover:bg-[#e62a90] transition-colors">
          Voltar
        </button>
      </Link>
    </div>
  );
}
