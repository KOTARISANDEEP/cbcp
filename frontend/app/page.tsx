'use client';

import Hero from '@/components/Hero';
import ProblemStatement from '@/components/ProblemStatement';
import Solutions from '@/components/Solutions';
import Approach from '@/components/Approach';
import DataSources from '@/components/DataSources';
import Methodology from '@/components/Methodology';
import SpecialThanks from '@/components/SpecialThanks';
import Why from '@/components/Why';
import ThankYou from '@/components/ThankYou';
import Navbar from '@/components/Navbar';
import { MessageCircle } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <ProblemStatement />
      <Solutions />
      <Approach />
      <DataSources />
      <Methodology />
      <SpecialThanks />
      <Why />
      <ThankYou />
      
      {/* Floating Action Button - Chatbot */}
      <button 
        onClick={() => window.open('https://sandeepkotari.streamlit.app/', '_blank')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50 hover:scale-110"
      >
        <MessageCircle className="w-6 h-6 text-black" />
      </button>
    </main>
  );
}