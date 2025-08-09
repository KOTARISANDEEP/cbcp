'use client';

import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/hooks/use-scroll-animation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 lg:px-12 bg-black"
    >
              <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          className="text-2xl font-bold tracking-wider text-white"
        >
          CHALLENGE
        </motion.div>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
                  <motion.a 
            href="#about" 
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="text-white hover:text-gray-300 transition-colors font-medium"
          >
            About
          </motion.a>
          <motion.a 
            href="https://www.canva.com/design/DAGurf0Qkrc/RUGdU3A3Pe62sLmkK86QCg/view?utm_content=DAGurf0Qkrc&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc695d37a90"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="text-white hover:text-gray-300 transition-colors font-medium cursor-pointer"
          >
            Solution
          </motion.a>
          <motion.a 
            href="https://www.canva.com/design/DAGura6Czio/fMP72796ThDKGb3bnGrHog/view?utm_content=DAGura6Czio&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h40321b3730"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="text-white hover:text-gray-300 transition-colors font-medium cursor-pointer"
          >
            Analytics
          </motion.a>
        {user ? (
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-4"
          >
            <span className="text-white text-sm">Welcome, {user.fullName}!</span>
            <Button 
              onClick={logout}
              variant="outline" 
              className="border-white text-black bg-white hover:bg-gray-100 rounded-full px-6 py-2 font-medium shadow-lg transition-all duration-200 hover:scale-105"
            >
              Logout
            </Button>
          </motion.div>
        ) : (
          <>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/login">
                <Button variant="outline" className="border-white text-black bg-white hover:bg-gray-100 rounded-full px-6 py-2 font-medium shadow-lg transition-all duration-200 hover:scale-105">
                  Log in
                </Button>
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/signup">
                <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-6 py-2 font-medium shadow-lg">
                  Sign up
                </Button>
              </Link>
            </motion.div>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </motion.button>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
                      className="absolute top-full left-0 right-0 bg-black p-6 md:hidden"
        >
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col space-y-4"
          >
            <motion.a 
              variants={staggerItem}
              href="#about" 
              className="hover:text-gray-300 transition-colors font-medium py-2"
            >
              About
            </motion.a>
            <motion.a 
              variants={staggerItem}
              href="https://www.canva.com/design/DAGurf0Qkrc/RUGdU3A3Pe62sLmkK86QCg/view?utm_content=DAGurf0Qkrc&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc695d37a90"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition-colors font-medium py-2 cursor-pointer"
            >
              Solution
            </motion.a>
            <motion.a 
              variants={staggerItem}
              href="https://www.canva.com/design/DAGura6Czio/fMP72796ThDKGb3bnGrHog/view?utm_content=DAGura6Czio&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h40321b3730"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition-colors font-medium py-2 cursor-pointer"
            >
              Analytics
            </motion.a>
            {user ? (
              <motion.div
                variants={staggerItem}
                className="pt-2 space-y-2"
              >
                <span className="text-white text-sm">Welcome, {user.fullName}!</span>
                <Button 
                  onClick={logout}
                  variant="outline" 
                  className="border-white text-black bg-white hover:bg-gray-100 w-fit font-medium transition-all duration-200 hover:scale-105"
                >
                  Logout
                </Button>
              </motion.div>
            ) : (
              <motion.div
                variants={staggerItem}
                className="pt-2 space-y-2"
              >
                <Link href="/login">
                    <Button variant="outline" className="border-white text-black bg-white hover:bg-gray-100 w-fit font-medium transition-all duration-200 hover:scale-105">
                      Log in
                  </Button>
                </Link>
                <div className="pt-2">
                  <Link href="/signup">
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black w-fit font-medium">
                      Sign up
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </motion.nav>
  );
} 