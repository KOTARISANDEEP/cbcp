'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { 
  Grid, 
  Car, 
  Cloud, 
  Circle, 
  Users, 
  Star, 
  Settings, 
  LogOut,
  BarChart3,
  PieChart,
  TrendingUp,
  Search,
  Gauge,
  MessageCircle
} from 'lucide-react';

const LottieComponent = dynamic(() => import('lottie-react'), { 
  ssr: false,
  loading: () => <div>Loading...</div>
});

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('dashboards');
  const [animationData, setAnimationData] = useState<any>(null);

  // Load Lottie animation data
  useEffect(() => {
    import('../../public/dataanalysis.json').then((data) => {
      setAnimationData(data.default);
    });
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  useEffect(() => {
    if (!user && typeof window !== 'undefined') {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left Sidebar */}
      <div className="w-64 bg-black border-r border-gray-800 flex flex-col">
        {/* Top Icons Grid */}
        <div className="p-3">
          <div className="flex gap-1">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <Gauge className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <PieChart className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 px-3 pt-6">
          <nav className="space-y-0.5">
            <button
              onClick={() => setActiveMenu('dashboards')}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                activeMenu === 'dashboards' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-white hover:bg-gray-800'
              }`}
            >
              <Grid className="w-5 h-5" />
              <span className="font-bold">Dashboards</span>
            </button>

            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.open('https://vahan-mu.vercel.app/dashboard', '_blank');
                }
              }}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-white hover:bg-gray-800"
            >
              <Car className="w-5 h-5" />
              <span>Vahan</span>
            </button>

            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.open('https://aqi-ivory.vercel.app/dashboard', '_blank');
                }
              }}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-white hover:bg-gray-800"
            >
              <Cloud className="w-5 h-5" />
              <span>Aqi</span>
            </button>

            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.open('https://idsp.vercel.app/dashboard', '_blank');
                }
              }}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-white hover:bg-gray-800"
            >
              <Circle className="w-5 h-5" />
              <span>IDSP</span>
            </button>

            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.open('https://populationprojection.vercel.app/dashboard', '_blank');
                }
              }}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-white hover:bg-gray-800"
            >
              <Users className="w-5 h-5" />
              <span>Population</span>
            </button>

            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.open('https://entiredashboard.vercel.app/', '_blank');
                }
              }}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-white hover:bg-gray-800"
            >
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="font-bold">Master Analysis</span>
            </button>

            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.open('https://sandeepkotari.streamlit.app/', '_blank');
                }
              }}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-white hover:bg-gray-800"
            >
              <MessageCircle className="w-5 h-5 text-blue-400" />
              <span className="font-bold">Chat Bot</span>
            </button>

            {/* Settings and Sign Out moved to upper region */}
            <div className="pt-4 space-y-2">
              <button 
                onClick={() => router.push('/main')}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-white hover:bg-gray-800 transition-colors"
              >
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-white hover:bg-gray-800 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-black">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="text-center flex-1">
            <h1 className="text-4xl font-bold text-white mb-2">Air Pollution</h1>
            <p className="text-lg text-white tracking-widest font-serif">CHALLENGE</p>
          </div>
          
          {/* Right Side Logos */}
          <div className="flex items-center space-x-4">
            <a 
              href="https://codebasics.io/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-200"
            >
              <img src="/codebasics.png" alt="Code Basics" className="w-12 h-12 rounded-full object-cover cursor-pointer" />
            </a>
            <a 
              href="https://dataful.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-200"
            >
              <img src="/dataful.png" alt="Dataful" className="w-12 h-12 rounded-full object-cover cursor-pointer" />
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8 flex items-center justify-center min-h-[calc(100vh-120px)]">
          <div className="w-full max-w-4xl">
            {animationData && (
              <LottieComponent 
                animationData={animationData}
                loop={true}
                autoplay={true}
                style={{ width: '100%', height: '100%' }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 