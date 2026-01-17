import { useState } from 'react';

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-6 px-[70px]">
      <div className="flex justify-between items-center w-full">
        {/* Logo Section */}
        <div 
          className="flex items-center gap-4 group cursor-pointer"
          onClick={() => scrollToSection('home')}
        >
          <svg width="55" height="55" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="transition-all duration-400 group-hover:scale-110">
            <defs>
              <linearGradient id="navGradientPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor:'#00d4ff',stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#00ff88',stopOpacity:1}} />
              </linearGradient>
              
              <linearGradient id="navGradientSecondary" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor:'#00ff88',stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#0099ff',stopOpacity:1}} />
              </linearGradient>

              <filter id="navGlow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              <filter id="navStrongGlow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <circle cx="100" cy="100" r="95" fill="none" stroke="url(#navGradientPrimary)" strokeWidth="2" opacity="0.3"/>
            <circle cx="100" cy="100" r="90" fill="none" stroke="url(#navGradientPrimary)" strokeWidth="1.5" opacity="0.2" strokeDasharray="5,5"/>

            <g filter="url(#navStrongGlow)">
              <path d="M 75 60 L 70 90 Q 70 110 85 115 L 115 115 Q 130 110 130 90 L 125 60 Z" 
                    fill="none" stroke="url(#navGradientPrimary)" strokeWidth="2.5" strokeLinejoin="round"/>
              
              <path d="M 80 60 L 80 45 Q 80 40 85 40 L 115 40 Q 120 40 120 45 L 120 60" 
                    fill="none" stroke="url(#navGradientPrimary)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
            </g>

            <path d="M 73 100 Q 73 110 85 114 L 115 114 Q 127 110 127 100 L 127 100 Q 127 100 100 105 Q 73 100 73 100 Z" 
                  fill="url(#navGradientSecondary)" opacity="0.4" filter="url(#navGlow)"/>

            <g filter="url(#navGlow)">
              <circle cx="55" cy="75" r="5" fill="none" stroke="url(#navGradientPrimary)" strokeWidth="1.5" opacity="0.7"/>
              <circle cx="55" cy="75" r="3" fill="url(#navGradientPrimary)" opacity="0.6"/>
              
              <circle cx="145" cy="85" r="6" fill="none" stroke="url(#navGradientSecondary)" strokeWidth="1.5" opacity="0.7"/>
              <circle cx="145" cy="85" r="3.5" fill="url(#navGradientSecondary)" opacity="0.6"/>
              
              <circle cx="70" cy="130" r="4" fill="none" stroke="url(#navGradientPrimary)" strokeWidth="1.5" opacity="0.6"/>
              <circle cx="70" cy="130" r="2.2" fill="url(#navGradientPrimary)" opacity="0.5"/>

              <circle cx="130" cy="128" r="5" fill="none" stroke="url(#navGradientSecondary)" strokeWidth="1.5" opacity="0.7"/>
              <circle cx="130" cy="128" r="2.8" fill="url(#navGradientSecondary)" opacity="0.5"/>
            </g>

            <g filter="url(#navStrongGlow)">
              <circle cx="100" cy="90" r="8" fill="url(#navGradientPrimary)" opacity="0.8"/>
              <circle cx="100" cy="90" r="5" fill="#00ff88" opacity="0.6"/>
              <circle cx="100" cy="90" r="2" fill="white" opacity="0.8"/>
            </g>

            <g stroke="url(#navGradientPrimary)" strokeWidth="1" opacity="0.4" filter="url(#navGlow)">
              <line x1="100" y1="70" x2="100" y2="60"/>
              <line x1="120" y1="85" x2="128" y2="77"/>
              <line x1="120" y1="95" x2="132" y2="95"/>
            </g>

            <g fill="none" stroke="url(#navGradientPrimary)" strokeWidth="1.5" opacity="0.6" strokeLinecap="round">
              <line x1="85" y1="55" x2="85" y2="48"/>
              <line x1="115" y1="55" x2="115" y2="48"/>
            </g>
          </svg>
          
          <span 
            className="text-3xl font-black transition-all duration-400 group-hover:scale-105 group-hover:-translate-y-1"
            style={{
              background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 15px rgba(0, 212, 255, 0.4))',
              letterSpacing: '-1px'
            }}
          >
            SHIKARA LAB
          </span>
        </div>

        {/* Nav Links & Button */}
        <div className="flex items-center gap-8">
          {/* Nav Links Container */}
          <div className="flex items-center gap-1 px-5 py-3 rounded-xl" style={{
            background: 'rgba(0, 212, 255, 0.05)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(0, 212, 255, 0.15)'
          }}>
            <ul className="flex gap-1 list-none">
              <li>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="nav-link-item"
                >
                  Home
                </button>
              </li>
              
              {/* Dropdown */}
              <li
                className="relative group"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button className="nav-link-item flex items-center gap-2">
                  Virtual Labs
                  <span className={`text-sm transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} style={{color: '#00ff88'}}>
                    ▼
                  </span>
                </button>
                
                {/* Dropdown Menu */}
                <ul
                  className={`absolute top-full left-0 min-w-56 mt-3 rounded-xl py-3 px-2 transition-all duration-300 ${
                    dropdownOpen
                      ? 'opacity-100 visible translate-y-0 scale-100'
                      : 'opacity-0 invisible -translate-y-3 scale-95'
                  }`}
                  style={{
                    background: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(0, 212, 255, 0.25)',
                    boxShadow: '0 15px 40px rgba(0, 212, 255, 0.12)',
                  }}
                >
                  <li><button className="dropdown-item">Physics Lab</button></li>
                  <li><button className="dropdown-item">Chemistry Lab</button></li>
                  <li><button className="dropdown-item">Biology Lab</button></li>
                </ul>
              </li>

              <li>
                <button 
                  onClick={() => scrollToSection('need')} 
                  className="nav-link-item"
                >
                  Need
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('objectives')} 
                  className="nav-link-item"
                >
                  Objectives
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('benefits')} 
                  className="nav-link-item"
                >
                  Benefits
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="nav-link-item"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Get Started Button */}
          <button
            className="px-10 py-3 font-black text-sm rounded-xl transition-all duration-300 cursor-pointer relative overflow-hidden group uppercase tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)',
              boxShadow: '0 8px 25px rgba(0, 212, 255, 0.3)',
              color: '#000',
              border: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 255, 136, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 212, 255, 0.3)';
            }}
          >
            <span className="relative z-10">Get Started</span>
            <span className="absolute inset-0 bg-white/20 transition-all duration-500 -left-full group-hover:left-full"></span>
          </button>
        </div>
      </div>

      <style>{`
        .nav-link-item {
          color: #cbd5e1;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          display: block;
          background: none;
          border: none;
          cursor: pointer;
        }

        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 16px;
          right: 16px;
          height: 2px;
          background: linear-gradient(90deg, #00d4ff, #00ff88);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.3s ease;
        }

        .nav-link-item:hover {
          color: #fff;
          background: rgba(0, 212, 255, 0.08);
          transform: translateY(-2px);
        }

        .nav-link-item:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .dropdown-item {
          display: block;
          padding: 12px 16px;
          color: #cbd5e1;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          margin-bottom: 4px;
          background: none;
          border: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
        }

        .dropdown-item:hover {
          background: rgba(0, 212, 255, 0.15);
          color: #00ff88;
          padding-left: 20px;
          transform: translateX(4px);
        }
      `}</style>
    </nav>
  );
}