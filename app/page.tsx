
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center p-4">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">HIPOPÔ 💸</h1>
      <p className="text-xl opacity-80 mb-8">Plataforma de bots no Telegram</p>
      <Link to="/login">
        <button className="px-8 py-3 rounded-[10px] bg-[#ff2fa0] text-white font-bold hover:bg-[#e62a90] transition-colors shadow-lg">
          Entrar
        </button>
      </Link>
    </main>
  );
}
