import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, User, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    const starfield = document.getElementById('contactStarfield');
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

    const particles = document.getElementById('contactParticles');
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      setTimeout(() => setSubmitStatus(''), 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "support@shikara.lab",
      link: "mailto:support@shikara.lab"
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 8899008194",
      link: "tel:+918899008194"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "Srinagar, Jammu and Kashmir",
      link: "#"
    }
  ];

  return (
    <section id="contact" className="relative w-full min-h-screen py-24 px-6 overflow-hidden" style={{
      background: '#000000',
    }}>
      {/* Starfield */}
      <div className="stars absolute inset-0" id="contactStarfield" style={{
        animation: 'starScroll 80s linear infinite'
      }}></div>

      {/* Floating particles */}
      <div className="particles" id="contactParticles" style={{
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
            Get In Touch
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mt-4 font-semibold">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <a
                key={index}
                href={info.link}
                className="group relative p-6 rounded-2xl transition-all duration-300 overflow-hidden block"
                style={{
                  background: 'rgba(0, 212, 255, 0.05)',
                  border: '1px solid rgba(0, 212, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)';
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 212, 255, 0.2)';
                  e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 212, 255, 0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                }}
              >
                <div className="flex flex-col items-center text-center">
                  <div 
                    className="p-4 rounded-xl mb-4"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(0, 255, 136, 0.1))',
                      border: '1px solid rgba(0, 212, 255, 0.2)'
                    }}
                  >
                    <Icon size={28} style={{color: '#00d4ff'}} className="group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-black mb-2" style={{
                    background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    {info.title}
                  </h3>
                  <p className="text-gray-300 text-sm font-medium">
                    {info.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto">
          <div
            className="p-8 md:p-12 rounded-2xl transition-all duration-300"
            style={{
              background: 'rgba(0, 212, 255, 0.05)',
              border: '1px solid rgba(0, 212, 255, 0.2)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div className="space-y-6">
              {/* Name Input */}
              <div className="relative">
                <label className="block text-sm font-bold mb-2" style={{
                  background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Your Name
                </label>
                <div className="relative">
                  <User size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 rounded-xl text-white font-medium transition-all duration-300 focus:outline-none"
                    style={{
                      background: 'rgba(0, 0, 0, 0.3)',
                      border: '1px solid rgba(0, 212, 255, 0.3)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.6)';
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="relative">
                <label className="block text-sm font-bold mb-2" style={{
                  background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 rounded-xl text-white font-medium transition-all duration-300 focus:outline-none"
                    style={{
                      background: 'rgba(0, 0, 0, 0.3)',
                      border: '1px solid rgba(0, 212, 255, 0.3)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.6)';
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Phone Input */}
              <div className="relative">
                <label className="block text-sm font-bold mb-2" style={{
                  background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Phone Number
                </label>
                <div className="relative">
                  <Phone size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 rounded-xl text-white font-medium transition-all duration-300 focus:outline-none"
                    style={{
                      background: 'rgba(0, 0, 0, 0.3)',
                      border: '1px solid rgba(0, 212, 255, 0.3)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.6)';
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                    placeholder="+91 1234 567 890"
                  />
                </div>
              </div>

              {/* Message Input */}
              <div className="relative">
                <label className="block text-sm font-bold mb-2" style={{
                  background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Your Message
                </label>
                <div className="relative">
                  <MessageSquare size={20} className="absolute left-4 top-4 text-cyan-400" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full pl-12 pr-4 py-3 rounded-xl text-white font-medium transition-all duration-300 focus:outline-none resize-none"
                    style={{
                      background: 'rgba(0, 0, 0, 0.3)',
                      border: '1px solid rgba(0, 212, 255, 0.3)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.6)';
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                    placeholder="Tell us how we can help you..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="group relative px-8 py-4 rounded-xl font-black text-lg transition-all duration-300 overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #00d4ff, #00ff88)',
                    color: '#000000',
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 212, 255, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <span className="flex items-center gap-2">
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      </>
                    )}
                  </span>
                </button>
              </div>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <div 
                  className="text-center p-4 rounded-xl"
                  style={{
                    background: 'rgba(0, 255, 136, 0.1)',
                    border: '1px solid rgba(0, 255, 136, 0.3)',
                  }}
                >
                  <p className="text-green-400 font-bold">
                    ✓ Message sent successfully! We'll get back to you soon.
                  </p>
                </div>
              )}
            </div>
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

        input::placeholder,
        textarea::placeholder {
          color: rgba(156, 163, 175, 0.5);
        }
      `}</style>
    </section>
  );
}