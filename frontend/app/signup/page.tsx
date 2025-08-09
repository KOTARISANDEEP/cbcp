'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { signup } = useAuth();

  // Password validation function
  const validatePassword = (password: string) => {
    const errors: string[] = [];
    
    if (password.length < 6) {
      errors.push('Password must be at least 6 characters long');
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    
    return errors;
  };

  // Password strength indicator
  const getPasswordStrength = (password: string) => {
    if (!password) return { strength: 0, color: 'gray', text: '' };
    
    let strength = 0;
    if (password.length >= 6) strength++;
    if (/(?=.*[a-z])/.test(password)) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    
    const colors = ['red', 'orange', 'yellow', 'green'];
    const texts = ['Weak', 'Fair', 'Good', 'Strong'];
    
    return {
      strength,
      color: colors[strength - 1] || 'gray',
      text: texts[strength - 1] || ''
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    setErrors({});
    
    // Validate password
    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length > 0) {
      setErrors({ password: passwordErrors.join(', ') });
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match!' });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const success = await signup(formData.fullName, formData.email, formData.password);
      if (success) {
        router.push('/dashboard');
      }
    } catch (error: any) {
      setErrors({ general: error.message || 'An error occurred during signup.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated blue background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-blue-800/20"></div>
      
      {/* Moving blue glow orbs */}
      <div className="absolute inset-0">
        {/* Large floating blue orbs with glow */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-32 h-32 bg-cyan-500/15 rounded-full blur-3xl animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-32 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-20 w-36 h-36 bg-cyan-400/12 rounded-full blur-3xl animate-bounce" style={{animationDelay: '0.5s'}}></div>
        
        {/* Moving blue particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/60 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-cyan-400/70 rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-blue-500/80 rounded-full animate-ping" style={{animationDelay: '0.7s'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-2.5 h-2.5 bg-cyan-300/50 rounded-full animate-ping" style={{animationDelay: '1.2s'}}></div>
        
        {/* 3D blue geometric shapes with glow */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 transform rotate-45 rounded-lg shadow-2xl backdrop-blur-sm border border-blue-400/30 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 transform -rotate-12 rounded-lg shadow-2xl backdrop-blur-sm border border-cyan-400/30 animate-bounce" style={{animationDelay: '0.8s'}}></div>
        <div className="absolute bottom-1/3 left-1/3 w-40 h-40 bg-gradient-to-br from-blue-600/20 to-cyan-400/20 transform rotate-12 rounded-lg shadow-2xl backdrop-blur-sm border border-blue-500/30 animate-pulse" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-28 h-28 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 transform -rotate-45 rounded-lg shadow-2xl backdrop-blur-sm border border-cyan-500/30 animate-bounce" style={{animationDelay: '0.3s'}}></div>
        
        {/* Moving blue light trails */}
        <div className="absolute top-1/2 left-0 w-1 h-20 bg-gradient-to-b from-transparent via-blue-400/40 to-transparent animate-pulse"></div>
        <div className="absolute top-0 right-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-0 left-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-1/2 right-0 w-1 h-16 bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent animate-pulse" style={{animationDelay: '1.8s'}}></div>
      </div>

      {/* Header */}
      <div className="absolute top-8 right-8 z-10">
        <Link href="/login" className="text-white font-medium hover:text-gray-300 transition-colors">
          Log In
        </Link>
      </div>

      {/* Main content */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Signup form card */}
          <div className="bg-gradient-to-br from-black/80 to-black/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-blue-400/30 relative overflow-hidden">
            {/* Card blue glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-3xl"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-transparent rounded-3xl animate-pulse"></div>
            <h1 className="text-3xl font-bold text-white text-center mb-8">
              Sign up
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name field */}
              <div className="space-y-2">
                <label className="text-white text-sm font-medium">
                  Full Name
                </label>
                <Input
                  type="text"
                  placeholder="Daniel Gallego"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className={`py-3 bg-black/40 backdrop-blur-sm border-blue-400/30 text-white placeholder-blue-200/60 rounded-xl focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-300 ${
                    errors.fullName ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-400 text-sm">{errors.fullName}</p>
                )}
              </div>

              {/* Email field */}
              <div className="space-y-2">
                <label className="text-white text-sm font-medium">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="hello@reallygreatsite.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`py-3 bg-black/40 backdrop-blur-sm border-blue-400/30 text-white placeholder-blue-200/60 rounded-xl focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-300 ${
                    errors.email ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                />
                {errors.email && (
                  <p className="text-red-400 text-sm">{errors.email}</p>
                )}
              </div>

              {/* Password fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-white text-sm font-medium">
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••••"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`py-3 pr-12 bg-black/40 backdrop-blur-sm border-blue-400/30 text-white placeholder-blue-200/60 rounded-xl focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-300 ${
                        errors.password ? 'border-red-500 focus:border-red-500' : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                  {formData.password && (
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex space-x-1">
                        {[1, 2, 3].map((level) => {
                          const strength = getPasswordStrength(formData.password);
                          const bgColor = level <= strength.strength 
                            ? `bg-${strength.color}-500` 
                            : 'bg-gray-300';
                          return (
                            <div
                              key={level}
                              className={`h-1 w-8 rounded ${bgColor}`}
                            />
                          );
                        })}
                      </div>
                      <span className={`text-xs ${
                        getPasswordStrength(formData.password).color === 'green' 
                          ? 'text-green-400' 
                          : getPasswordStrength(formData.password).color === 'yellow'
                          ? 'text-yellow-400'
                          : getPasswordStrength(formData.password).color === 'orange'
                          ? 'text-orange-400'
                          : 'text-red-400'
                      }`}>
                        {getPasswordStrength(formData.password).text}
                      </span>
                    </div>
                  )}
                  {errors.password && (
                    <p className="text-red-400 text-sm">{errors.password}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-white text-sm font-medium">
                    Confirm Password
                  </label>
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className={`py-3 bg-black/40 backdrop-blur-sm border-blue-400/30 text-white placeholder-blue-200/60 rounded-xl focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-300 ${
                      errors.confirmPassword ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-400 text-sm">{errors.confirmPassword}</p>
                  )}
                </div>
              </div>

              {/* General error message */}
              {errors.general && (
                <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3">
                  <p className="text-red-400 text-sm">{errors.general}</p>
                </div>
              )}

              {/* Create Account button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600 rounded-xl py-3 font-medium shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
              >
                <span className="relative z-10">{isLoading ? 'Creating Account...' : 'Create Account'}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>

              {/* Login link */}
              <div className="text-center">
                <Link href="/login" className="text-gray-300 hover:text-white transition-colors">
                  or Log in
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}