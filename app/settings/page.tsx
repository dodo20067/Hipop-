
import React from 'react';
import { Link } from 'react-router-dom';

export default function Settings() {
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Configurações</h1>
      
      <div className="bg-[#1a0b25] p-8 rounded-2xl border border-white/5 mb-10">
        <h2 className="text-xl font-bold mb-4">Integrações</h2>
        <div className="flex items-center gap-4 bg-[#0b0014] p-4 rounded-xl border border-dashed border-white/20">
          <span className="text-2xl">⚡</span>
          <div>
            <p className="font-semibold">Telegram API</p>
            <p className="text-sm opacity-50">Integração nativa em breve...</p>
          </div>
        </div>
        
        <div className="mt-8 space-y-4">
          <div className="flex flex-col">
            <label className="text-xs uppercase font-bold opacity-40 mb-2">Nome de Exibição</label>
            <input type="text" defaultValue="Usuário Hipopô" className="bg-[#0b0014] border border-white/10 p-3 rounded-lg" />
          </div>
          <div className="flex flex-col">
            <label className="text-xs uppercase font-bold opacity-40 mb-2">Fuso Horário</label>
            <select className="bg-[#0b0014] border border-white/10 p-3 rounded-lg">
              <option>America/Sao_Paulo (GMT-3)</option>
              <option>UTC</option>
            </select>
          </div>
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
