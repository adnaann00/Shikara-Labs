import React, { useEffect, useState } from 'react';
import { Mail, Lock, Eye, EyeOff, X } from 'lucide-react';

export default function Hero() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const starfield = document.getElementById('starfield');
    if (starfield) {
      for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.width = Math.random() * 2.5 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`;
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.boxShadow = `0 0 ${Math.random() * 3}px rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`;
        starfield.appendChild(star);
      }
    }

    const particles = document.getElementById('particles');
    if (particles) {
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = '#5865f2';
        particle.style.borderRadius = '50%';
        particle.style.opacity = '0.6';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `particle-float ${Math.random() * 4 + 4}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 2 + 's';
        particles.appendChild(particle);
      }

      // Add shooting stars
      const createShootingStar = () => {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        shootingStar.style.left = Math.random() * 100 + '%';
        shootingStar.style.top = Math.random() * 70 + '%';
        
        const rand = Math.random();
        let duration, animationName, trailClass;
        
        if (rand > 0.8) {
          // Very fast shooting star (20%)
          duration = Math.random() * 0.6 + 0.4;
          animationName = 'veryFastShootingStar';
          trailClass = 'trail-long';
        } else if (rand > 0.5) {
          // Fast shooting star (30%)
          duration = Math.random() * 1 + 0.8;
          animationName = 'fastShootingStar';
          trailClass = 'trail-medium';
        } else {
          // Regular shooting star (50%)
          duration = Math.random() * 1.5 + 1.5;
          animationName = 'shootingStar';
          trailClass = 'trail-short';
        }
        
        shootingStar.style.animation = `${animationName} ${duration}s ease-out infinite`;
        shootingStar.style.animationDelay = Math.random() * 1.5 + 's';
        
        const trail = document.createElement('div');
        trail.className = `star-trail ${trailClass}`;
        shootingStar.appendChild(trail);
        
        particles.appendChild(shootingStar);
        
        setTimeout(() => shootingStar.remove(), (duration + 1.5) * 1000);
      };

      // Create shooting stars frequently
      const shootingStarInterval = setInterval(() => {
        createShootingStar();
      }, 1200);

      return () => clearInterval(shootingStarInterval);
    }
  }, []);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden fixed top-0 left-0" style={{
      background: '#000000',
    }}>
      
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 30px); }
        }

        @keyframes particle-float {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translateY(-100px) translateX(30px); opacity: 0; }
        }

        @keyframes shimmer {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-80px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes moonGlow {
          0%, 100% { box-shadow: 0 0 60px rgba(255, 255, 255, 0.4), inset -20px -20px 40px rgba(0, 0, 0, 0.2); }
          50% { box-shadow: 0 0 100px rgba(255, 255, 255, 0.6), inset -20px -20px 40px rgba(0, 0, 0, 0.2); }
        }

        @keyframes moonMovement {
          0% { transform: translateX(-400px); }
          100% { transform: translateX(calc(100vw + 200px)); }
        }

        @keyframes starScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100px); }
        }

        @keyframes shootingStar {
          0% { opacity: 1; transform: translateX(0) translateY(0) rotate(45deg); }
          100% { opacity: 0; transform: translateX(300px) translateY(300px) rotate(45deg); }
        }

        @keyframes fastShootingStar {
          0% { opacity: 1; transform: translateX(0) translateY(0) rotate(-30deg); }
          100% { opacity: 0; transform: translateX(500px) translateY(200px) rotate(-30deg); }
        }

        @keyframes veryFastShootingStar {
          0% { opacity: 1; transform: translateX(0) translateY(0) rotate(60deg); }
          100% { opacity: 0; transform: translateX(600px) translateY(400px) rotate(60deg); }
        }

        .shooting-star {
          position: fixed;
          width: 2px;
          height: 2px;
          background: white;
          border-radius: 50%;
          pointer-events: none;
          z-index: 3;
          box-shadow: 0 0 10px rgba(255, 255, 255, 1), 0 0 20px rgba(100, 200, 255, 0.8);
        }

        .star-trail {
          position: absolute;
          height: 1px;
          background: linear-gradient(to right, rgba(255, 255, 255, 1), rgba(100, 200, 255, 0.6), transparent);
          top: -0.5px;
          left: -150px;
        }

        .trail-short {
          width: 100px;
        }

        .trail-medium {
          width: 200px;
        }

        .trail-long {
          width: 300px;
        }

        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease forwards;
        }

        .slide-in-down {
          animation: slideInDown 0.8s ease;
        }

        .fade-in-overlay {
          animation: fadeInOverlay 0.6s ease;
        }

        .background-blur {
          position: fixed;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.5;
          animation: float 8s ease-in-out infinite;
          z-index: 2;
        }

        .blob1 {
          background: #5865f2;
          top: -100px;
          left: -100px;
          animation-delay: 0s;
        }

        .blob2 {
          background: #7289da;
          bottom: -100px;
          right: -100px;
          animation-delay: 2s;
        }

        .blob3 {
          background: #5865f2;
          top: 50%;
          right: -50px;
          width: 300px;
          height: 300px;
          opacity: 0.3;
          animation-delay: 4s;
        }

        .glow-orb {
          position: fixed;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(88, 101, 242, 0.3) 0%, transparent 70%);
          animation: pulse 4s ease-in-out infinite;
          pointer-events: none;
          z-index: 2;
        }

        .glow1 {
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        .glow2 {
          bottom: 20%;
          right: 10%;
          animation-delay: 2s;
        }

        .stars {
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          z-index: 1;
        }

        .particles {
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          z-index: 3;
          pointer-events: none;
        }
      `}</style>

      {/* Starfield */}
      <div className="stars" id="starfield" style={{
        animation: 'starScroll 80s linear infinite'
      }}></div>

      {/* Moon */}
      <div 
        style={{
          position: 'fixed',
          top: '8%',
          left: '0',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, #ffffff, #f0f0f0, #e8e8e8)',
          boxShadow: '0 0 60px rgba(255, 255, 255, 0.4), inset -20px -20px 40px rgba(0, 0, 0, 0.2)',
          zIndex: 2,
          animation: 'moonGlow 4s ease-in-out infinite, moonMovement 50s linear infinite'
        }}
      >
        {/* Moon craters */}
        <div style={{
          position: 'absolute',
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          background: 'rgba(0, 0, 0, 0.15)',
          top: '40px',
          left: '50px'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: 'rgba(0, 0, 0, 0.1)',
          top: '100px',
          left: '120px'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '25px',
          height: '25px',
          borderRadius: '50%',
          background: 'rgba(0, 0, 0, 0.12)',
          top: '120px',
          left: '70px'
        }}></div>
      </div>





      {/* Floating particles */}
      <div className="particles" id="particles"></div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-6 py-0">
        <div className="relative w-full max-w-7xl">
          {/* Center Content */}
          <div className="text-center mx-auto max-w-2xl">
            {/* Logo */}
            <div className="fade-in-up mb-8 flex justify-center" style={{animationDelay: '0.1s'}}>
              <svg width="80" height="80" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="heroPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#00d4ff',stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#00ff88',stopOpacity:1}} />
                  </linearGradient>
                  
                  <linearGradient id="heroSecondary" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#00ff88',stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#0099ff',stopOpacity:1}} />
                  </linearGradient>

                  <filter id="heroGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>

                  <filter id="heroStrongGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <circle cx="100" cy="100" r="95" fill="none" stroke="url(#heroPrimary)" strokeWidth="2" opacity="0.3"/>
                <circle cx="100" cy="100" r="90" fill="none" stroke="url(#heroPrimary)" strokeWidth="1.5" opacity="0.2" strokeDasharray="5,5"/>

                <g filter="url(#heroStrongGlow)">
                  <path d="M 75 60 L 70 90 Q 70 110 85 115 L 115 115 Q 130 110 130 90 L 125 60 Z" 
                        fill="none" stroke="url(#heroPrimary)" strokeWidth="2.5" strokeLinejoin="round"/>
                  
                  <path d="M 80 60 L 80 45 Q 80 40 85 40 L 115 40 Q 120 40 120 45 L 120 60" 
                        fill="none" stroke="url(#heroPrimary)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
                </g>

                <path d="M 73 100 Q 73 110 85 114 L 115 114 Q 127 110 127 100 L 127 100 Q 127 100 100 105 Q 73 100 73 100 Z" 
                      fill="url(#heroSecondary)" opacity="0.4" filter="url(#heroGlow)"/>

                <g filter="url(#heroGlow)">
                  <circle cx="55" cy="75" r="5" fill="none" stroke="url(#heroPrimary)" strokeWidth="1.5" opacity="0.7"/>
                  <circle cx="55" cy="75" r="3" fill="url(#heroPrimary)" opacity="0.6"/>
                  
                  <circle cx="145" cy="85" r="6" fill="none" stroke="url(#heroSecondary)" strokeWidth="1.5" opacity="0.7"/>
                  <circle cx="145" cy="85" r="3.5" fill="url(#heroSecondary)" opacity="0.6"/>
                  
                  <circle cx="70" cy="130" r="4" fill="none" stroke="url(#heroPrimary)" strokeWidth="1.5" opacity="0.6"/>
                  <circle cx="70" cy="130" r="2.2" fill="url(#heroPrimary)" opacity="0.5"/>

                  <circle cx="130" cy="128" r="5" fill="none" stroke="url(#heroSecondary)" strokeWidth="1.5" opacity="0.7"/>
                  <circle cx="130" cy="128" r="2.8" fill="url(#heroSecondary)" opacity="0.5"/>
                </g>

                <g filter="url(#heroStrongGlow)">
                  <circle cx="100" cy="90" r="8" fill="url(#heroPrimary)" opacity="0.8"/>
                  <circle cx="100" cy="90" r="5" fill="#00ff88" opacity="0.6"/>
                  <circle cx="100" cy="90" r="2" fill="white" opacity="0.8"/>
                </g>

                <g stroke="url(#heroPrimary)" strokeWidth="1" opacity="0.4" filter="url(#heroGlow)">
                  <line x1="100" y1="70" x2="100" y2="60"/>
                  <line x1="120" y1="85" x2="128" y2="77"/>
                  <line x1="120" y1="95" x2="132" y2="95"/>
                </g>

                <g fill="none" stroke="url(#heroPrimary)" strokeWidth="1.5" opacity="0.6" strokeLinecap="round">
                  <line x1="85" y1="55" x2="85" y2="48"/>
                  <line x1="115" y1="55" x2="115" y2="48"/>
                </g>
              </svg>
            </div>

            <div className="fade-in-up mb-8 flex justify-center" style={{animationDelay: '0.2s'}}>
              <div 
                className="px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: 'rgba(0, 212, 255, 0.15)',
                  border: '1px solid rgba(0, 212, 255, 0.4)',
                  color: '#00d4ff'
                }}
              >
                First Semester Project | For School Students
              </div>
            </div>

            <h1 className="slide-in-down text-7xl md:text-8xl font-black mb-6 leading-tight" style={{
              letterSpacing: '-3px',
              background: 'linear-gradient(90deg, #00d4ff 0%, #0099ff 50%, #00d4ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5))',
              animationDelay: '0s'
            }}>
              SHIKARA LAB
            </h1>

            <h2 className="fade-in-up text-2xl md:text-3xl font-bold mb-8" style={{
              animationDelay: '0.6s',
              background: 'linear-gradient(90deg, #00ff88 0%, #00d4ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: '800',
              letterSpacing: '0.5px'
            }}>
              Post-Lab Learning Support System
            </h2>

            <p 
              className="fade-in-up text-lg leading-relaxed mb-6 font-bold"
              style={{
                animationDelay: '0.8s',
                background: 'linear-gradient(90deg, #fcfdfd 0%, #f8f8f8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: '1.8',
                fontWeight: '700'
              }}
            >
             SHIKARA LAB helps school students understand science experiments through virtual labs, interactive demonstrations, and simple explanations, supporting post-lab learning after classroom practicals without replacing physical laboratories  
              </p>

            <div 
              className="fade-in-up mb-12 text-xl md:text-2xl font-black"
              style={{
                animationDelay: '1.2s',
                background: 'linear-gradient(90deg, #ffffff 0%, #ff1493 50%, #00ff88 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: '1.6',
                fontWeight: '900'
              }}
            >
              Revise better. Understand faster. Learn smarter.
            </div>

            <button
              onClick={() => setShowLoginModal(true)}
              className="fade-in-up px-16 py-5 rounded-full font-black text-lg text-white transition-all duration-300 relative overflow-hidden inline-flex items-center gap-3 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)',
                boxShadow: '0 8px 25px rgba(0, 212, 255, 0.4)',
                letterSpacing: '1px',
                animationDelay: '1.4s',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                fontWeight: '900',
                textTransform: 'uppercase',
                color: '#000'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.08)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 255, 136, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 212, 255, 0.4)';
              }}
            >
              Start Learning
            </button>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div 
          className="fade-in-overlay fixed inset-0 z-50 flex items-center justify-center"
          style={{
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)'
          }}
          onClick={() => setShowLoginModal(false)}
        >
          <div 
            className="slide-in-down w-full max-w-md mx-6 p-8 rounded-3xl"
            style={{
              background: 'rgba(54, 57, 63, 0.9)',
              border: '1.5px solid rgba(0, 212, 255, 0.3)',
              backdropFilter: 'blur(30px)',
              boxShadow: '0 30px 100px rgba(0, 212, 255, 0.2)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
            >
              <X size={24} />
            </button>

            <div className="mb-8">
              <h3 className="text-2xl font-black mb-2" style={{
                background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: '900'
              }}>
                Start Your Learning
              </h3>
              <p className="text-gray-300 text-sm font-normal">Sign in to your student account</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-200 mb-3">Student ID / Username</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{color: '#00d4ff'}} />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your student ID"
                  className="w-full pl-12 pr-4 py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all duration-300 cursor-text"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(0, 212, 255, 0.2)'
                  }}
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-200 mb-3">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{color: '#00ff88'}} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all duration-300 cursor-text"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(0, 212, 255, 0.2)'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="mb-8 text-right">
              <a href="#" className="text-sm font-semibold transition-colors hover:text-cyan-300" style={{color: '#00d4ff'}}>
                Forgot password?
              </a>
            </div>

            <button
              onClick={() => window.location.href = 'dashboard.html'}
              className="w-full py-4 rounded-lg font-black text-white transition-all duration-500 mb-4 cursor-pointer uppercase"
              style={{
                background: 'linear-gradient(135deg, #5865f2 0%, #7289da 100%)',
                boxShadow: '0 10px 40px rgba(88, 101, 242, 0.8)',
                letterSpacing: '1px',
                fontWeight: '900'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #7289da, #5865f2)';
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 60px rgba(88, 101, 242, 1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #5865f2 0%, #7289da 100%)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 40px rgba(88, 101, 242, 0.8)';
              }}
            >
              Login
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" style={{borderColor: 'rgba(255, 255, 255, 0.1)'}}></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3" style={{background: 'rgba(54, 57, 63, 0.9)', color: '#b9bbbe'}}>OR</span>
              </div>
            </div>

            <div className="text-center text-sm">
              <span className="text-gray-400">Don't have an account? </span>
              <a href="#" className="font-semibold transition-colors hover:text-cyan-300" style={{color: '#00d4ff'}}>
                Sign up here
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}