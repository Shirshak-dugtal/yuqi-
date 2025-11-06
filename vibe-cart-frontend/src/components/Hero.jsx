import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const statsRef = useRef([]);
  const buttonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      });

      // Animate subtitle
      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.5,
        delay: 0.2,
        ease: 'power3.out',
      });

      // Animate stats
      statsRef.current.forEach((stat, index) => {
        gsap.from(stat, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          delay: 0.3 + index * 0.05,
          ease: 'power2.out',
        });
      });

      // Animate button
      gsap.from(buttonRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.4,
        delay: 0.5,
        ease: 'back.out(1.7)',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-8 z-10">
            <h1
              ref={titleRef}
              className="text-5xl md:text-7xl font-black leading-tight"
            >
              FIND CLOTHES
              <br />
              <span className="text-gray-800">THAT MATCHES</span>
              <br />
              <span className="italic">YOUR STYLE</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-gray-600 text-lg max-w-md leading-relaxed"
            >
              Browse through our diverse range of meticulously crafted garments, designed
              to bring out your individuality and cater to your sense of style.
            </p>

            <button
              ref={buttonRef}
              className="bg-black text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg"
            >
              <Link to="/">Shop Now</Link>
            </button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div ref={(el) => (statsRef.current[0] = el)} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold">200+</div>
                <div className="text-gray-600 text-sm">International Brands</div>
              </div>
              <div ref={(el) => (statsRef.current[1] = el)} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold">2,000+</div>
                <div className="text-gray-600 text-sm">High-Quality Products</div>
              </div>
              <div ref={(el) => (statsRef.current[2] = el)} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold">30,000+</div>
                <div className="text-gray-600 text-sm">Happy Customers</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop"
              alt="Fashion Models"
              className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
            />
            {/* Decorative elements */}
            <div className="absolute top-10 -left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-50 blur-2xl"></div>
            <div className="absolute bottom-10 -right-10 w-32 h-32 bg-blue-400 rounded-full opacity-30 blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Brand Logos Section */}
      <div className="bg-black py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-8 md:gap-12 opacity-80">
            <div className="text-white text-2xl md:text-3xl font-serif tracking-wider">VERSACE</div>
            <div className="text-white text-2xl md:text-3xl font-bold">ZARA</div>
            <div className="text-white text-2xl md:text-3xl font-serif">GUCCI</div>
            <div className="text-white text-2xl md:text-3xl font-serif tracking-widest">PRADA</div>
            <div className="text-white text-2xl md:text-3xl font-bold">Calvin Klein</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
