import React, { useEffect } from 'react';

export default function BenefitsSection() {
  const benefits = [
    {
      title: "Better Understanding",
      description: "Clear 3D visuals."
    },
    {
      title: "Repeated Practice",
      description: "No limits."
    },
    {
      title: "Safe Learning",
      description: "No accidents."
    },
    {
      title: "Confidence",
      description: "Exam readiness."
    },
    {
      title: "Online Support",
      description: "Structured learning."
    },
    {
      title: "Offline Future",
      description: "Remote access."
    }
  ];

  useEffect(() => {
    const starfield = document.getElementById('benefitsStarfield');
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

    const particles = document.getElementById('benefitsParticles');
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

      const createShootingStar = () => {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        shootingStar.style.left = Math.random() * 100 + '%';
        shootingStar.style.top = Math.random() * 70 + '%';
        
        const rand = Math.random();
        let duration, animationName, trailClass;
        
        if (rand > 0.8) {
          duration = Math.random() * 0.6 + 0.4;
          animationName = 'veryFastShootingStar';
          trailClass = 'trail-long';
        } else if (rand > 0.5) {
          duration = Math.random() * 1 + 0.8;
          animationName = 'fastShootingStar';
          trailClass = 'trail-medium';
        } else {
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

      const shootingStarInterval = setInterval(() => {
        createShootingStar();
      }, 1200);

      return () => clearInterval(shootingStarInterval);
    }
  }, []);

  return (
    <section id="benefits" className="relative w-full min-h-screen py-24 px-6 overflow-hidden" style={{
      background: '#000000',
    }}>
      {/* Starfield */}
      <div className="stars absolute inset-0" id="benefitsStarfield" style={{
        animation: 'starScroll 80s linear infinite'
      }}></div>

      {/* Floating particles */}
      <div className="particles" id="benefitsParticles" style={{
        position: 'fixed',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        zIndex: 2,
        pointerEvents: 'none'
      }}></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 mt-20">
          <h2 className="text-5xl md:text-6xl font-black mb-4" style={{
            background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5))',
          }}>
            Benefits of Using the SHIKARA LAB
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mt-4 font-semibold">
            Improves understanding, practice, and accessibility.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl transition-all duration-500 overflow-hidden h-full"
              style={{
                background: 'rgba(0, 212, 255, 0.05)',
                border: '1px solid rgba(0, 212, 255, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 212, 255, 0.15)';
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 25px 60px rgba(0, 212, 255, 0.3)';
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 212, 255, 0.05)';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)';
              }}
            >
              {/* Animated gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-green-500/0 to-cyan-500/0 group-hover:from-cyan-500/10 group-hover:via-green-500/10 group-hover:to-cyan-500/10 transition-all duration-500"></div>

              {/* Number indicator */}
              <div className="relative z-20 mb-6">
                <div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-xl transition-all duration-500"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(0, 255, 136, 0.2))',
                    border: '1px solid rgba(0, 212, 255, 0.3)'
                  }}
                >
                  <span className="text-3xl font-black group-hover:scale-125 transition-transform duration-500" style={{
                    background: 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    {index + 1}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-20">
                <h3 className="text-2xl font-black mb-3 group-hover:translate-x-1 transition-transform duration-300" style={{
                  background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  {benefit.title}
                </h3>
                <p className="text-gray-300 text-base leading-relaxed font-medium">
                  {benefit.description}
                </p>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-full"></div>
              </div>

              {/* Bottom accent line */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              ></div>
            </div>
          ))}
        </div>

        {/* Important Note */}
        <div className="relative max-w-4xl mx-auto">
          <div 
            className="p-8 rounded-2xl text-center transition-all duration-500"
            style={{
              background: 'rgba(255, 136, 0, 0.08)',
              border: '2px solid rgba(255, 136, 0, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
              <span className="mx-4 text-sm font-black tracking-widest" style={{
                background: 'linear-gradient(90deg, #ff8800 0%, #ffaa00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                IMPORTANT NOTE
              </span>
              <div className="w-12 h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
            </div>
            <h3 className="text-2xl md:text-3xl font-black mb-2" style={{
              background: 'linear-gradient(90deg, #ff8800 0%, #ffaa00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Real Lab Support
            </h3>
            <p className="text-gray-200 text-lg font-semibold">
              Virtual labs complement real labs — they are not a replacement.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes starScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100px); }
        }

        @keyframes particle-float {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translateY(-100px) translateX(30px); opacity: 0; }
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

        .stars {
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          z-index: 0;
        }

        .particles {
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          z-index: 2;
          pointer-events: none;
        }

        .shooting-star {
          position: fixed;
          width: 2px;
          height: 2px;
          background: white;
          border-radius: 50%;
          pointer-events: none;
          z-index: 2;
          box-shadow: 0 0 10px rgba(255, 255, 255, 1), 0 0 20px rgba(100, 200, 255, 0.8);
        }

        .star-trail {
          position: absolute;
          height: 1px;
          background: linear-gradient(to right, rgba(255, 255, 255, 1), rgba(100, 200, 255, 0.6), transparent);
          top: -0.5px;
          left: -150px;
        }

        .trail-short { width: 100px; }
        .trail-medium { width: 200px; }
        .trail-long { width: 300px; }
      `}</style>
    </section>
  );
}