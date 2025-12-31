import React, { useState, useEffect, useRef } from 'react';
import LandingPage from './components/LandingPage';
import ActivityPage from './components/ActivityPage';
import CardsSection from './components/CardsSection';
import FinalLetter from './components/FinalLetter';
import CherryBlossoms from './components/CherryBlossoms';
import Fireworks from './components/Fireworks';
import ButterflyGif from './imgs/butterflies.gif'; // Ensure this path is correct
import music1 from './music/music1.mp3';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio(music1);
    audio.loop = true;
    audio.volume = 0.5; // Set volume to 50%
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleSplashClick = async () => {
    setShowSplash(false);
    setShowIntro(true);
    
    // Start music when splash is clicked
    if (audioRef.current) {
      try {
        await audioRef.current.play();
      } catch (err) {
        console.log('Music play failed:', err);
      }
    }
    
    // Auto-hide butterfly intro after 2 seconds
    setTimeout(() => {
      setShowIntro(false);
    }, 2000);
  };
  
  const pages = [
    <LandingPage onEnter={() => goToPage(1)} />,
    <ActivityPage onNext={() => goToPage(2)} />,
    <CardsSection onNext={() => goToPage(3)} />,
    <FinalLetter onRestart={() => { setShowSplash(true); setShowIntro(false); setCurrentPage(0); }} />
  ];

  const goToPage = (pageIndex: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(pageIndex);
      setIsTransitioning(false);
    }, 500);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="app">
      {/* Music Mute/Unmute Button */}
      {!showSplash && (
        <button
          onClick={toggleMute}
          className="music-toggle-button"
          aria-label={isMuted ? "Unmute music" : "Mute music"}
        >
          {isMuted ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" fill="currentColor"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" fill="currentColor"/>
            </svg>
          )}
        </button>
      )}

      {/* Black Splash Screen */}
      {showSplash && (
        <div 
          className="black-splash-screen"
          onClick={handleSplashClick}
          onTouchStart={handleSplashClick}
        >
          <div className="splash-content">
            <div className="splash-text">TAP TO CLICK TO START</div>
            <div className="splash-subtext">Wish From Rajeev Siyag</div>
          </div>
        </div>
      )}

      {/* Butterfly GIF Intro */}
      {showIntro && (
        <div className={`butterfly-intro-overlay ${!showIntro ? 'fade-out' : ''}`}>
          <CherryBlossoms />
          <img 
            src={ButterflyGif}
            alt="butterfly" 
            className="butterfly-gif"
            onError={(e) => {
              // Fallback: show animated emoji if GIF fails to load
              e.currentTarget.style.display = 'none';
              const fallback = document.createElement('div');
              fallback.className = 'butterfly-emoji-fallback';
              fallback.textContent = '🦋';
              e.currentTarget.parentElement?.appendChild(fallback);
            }}
          />
        </div>
      )}

      {/* Enhanced dreamy gradient background */}
      <div className="dreamy-bg" />
      
      {/* Fireworks Animation - Stop on final page (index 3) */}
      {!showSplash && <Fireworks active={currentPage !== 3} />}
      
      {/* Floating subtle particles */}
      <div className="floating-particles" aria-hidden="true">
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Soft grid overlay for notebook feel */}
      <div className="grid-overlay" aria-hidden="true" />

      {/* Animated decorative icons (background only) */}
      <div className="bg-icons" aria-hidden="true">
        {/* star - pink */}
        <svg className="icon icon-star icon-1" viewBox="0 0 24 24" fill="#FF69B4" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l2.39 4.84L19 8.1l-3.5 3.41.82 5.04L12 15.77 7.68 16.55l.82-5.04L5 8.1l4.61-1.26L12 2z" />
        </svg>

        {/* cloud - pink */}
        <svg className="icon icon-cloud icon-2" viewBox="0 0 24 24" fill="#FF1493" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.5 12c1.38 0 2.5 1.12 2.5 2.5S19.88 17 18.5 17H6.5C4.57 17 3 15.43 3 13.5S4.57 10 6.5 10c.28 0 .5-.22.5-.5C7 6.36 9.36 4 12.5 4S18 6.36 18 9.5c0 .28.22.5.5.5z" />
        </svg>

        {/* sparkle - pink */}
        <svg className="icon icon-sparkle icon-3" viewBox="0 0 24 24" fill="#FFB6C1" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l1.5 3.5L17 7l-3.5 1L12 12l-1.5-4L7 7l3.5-1L12 2z" />
        </svg>

        {/* small star - pink */}
        <svg className="icon icon-star icon-4" viewBox="0 0 24 24" fill="#F04299" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l2.39 4.84L19 8.1l-3.5 3.41.82 5.04L12 15.77 7.68 16.55l.82-5.04L5 8.1l4.61-1.26L12 2z" />
        </svg>

        {/* Additional romantic elements */}
        <div className="heart-1">💕</div>
        <div className="heart-2">💖</div>
        <div className="sparkle-text-1">✨</div>
        <div className="sparkle-text-2">🌸</div>
      </div>

      <div className={`page-container ${isTransitioning ? 'transitioning' : ''} ${showIntro || showSplash ? 'hidden' : ''}`}>
        {pages[currentPage]}
      </div>

      <style>{`
        /* Music Toggle Button */
        .music-toggle-button {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 10001;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid rgba(240, 66, 153, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          color: #f04299;
        }

        .music-toggle-button:hover {
          background: rgba(255, 255, 255, 1);
          border-color: rgba(240, 66, 153, 0.5);
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(240, 66, 153, 0.3);
        }

        .music-toggle-button:active {
          transform: scale(0.95);
        }

        @media (max-width: 640px) {
          .music-toggle-button {
            top: 15px;
            right: 15px;
            width: 44px;
            height: 44px;
          }
        }

        /* Black Splash Screen */
        .black-splash-screen {
          position: fixed;
          inset: 0;
          z-index: 20000;
          background: #000000;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          user-select: none;
          animation: fadeIn 0.3s ease-in;
        }

        .splash-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .splash-text {
          color: #ffffff;
          font-size: 24px;
          font-weight: 500;
          letter-spacing: 2px;
          animation: pulse 2s ease-in-out infinite;
          text-align: center;
          font-family: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }

        .splash-subtext {
          color: #FFB6C1;
          font-size: 16px;
          font-weight: 400;
          letter-spacing: 1px;
          text-align: center;
          font-family: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          opacity: 0.9;
          text-shadow: 0 0 8px rgba(255, 105, 180, 0.6);
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
        }

        /* Butterfly Intro Overlay - Black with pink */
        .butterfly-intro-overlay {
          position: fixed;
          inset: 0;
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: 
            radial-gradient(circle at 20% 80%, rgba(240, 66, 153, 0.25) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 105, 180, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255, 20, 147, 0.2) 0%, transparent 50%),
            #000000;
          opacity: 1;
          transition: opacity 1s ease-out;
          animation: fadeIn 0.5s ease-in;
        }

        .butterfly-intro-overlay.fade-out {
          opacity: 0;
          pointer-events: none;
        }

        .butterfly-gif {
          max-width: 80%;
          max-height: 80vh;
          width: auto;
          height: auto;
          object-fit: contain;
          animation: butterflyPulse 2s ease-in-out infinite;
        }

        .butterfly-emoji-fallback {
          font-size: 150px;
          animation: butterflyPulse 1.5s ease-in-out infinite;
          text-shadow: 0 4px 20px rgba(255, 105, 180, 0.4);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes butterflyPulse {
          0%, 100% {
            transform: scale(1) rotate(0deg);
          }
          50% {
            transform: scale(1.05) rotate(2deg);
          }
        }

        .page-container.hidden {
          opacity: 0;
          pointer-events: none;
        }

        @media (max-width: 640px) {
          .butterfly-gif {
            max-width: 90%;
          }
          
          .butterfly-emoji-fallback {
            font-size: 100px;
          }

          .splash-text {
            font-size: 18px;
            letter-spacing: 1.5px;
          }

          .splash-subtext {
            font-size: 14px;
            letter-spacing: 0.5px;
          }
        }


        .app {
          position: relative;
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          font-family: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }

        /* Black background with pink accents */
        .dreamy-bg {
          position: fixed;
          inset: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(240, 66, 153, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 105, 180, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255, 20, 147, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 60% 60%, rgba(255, 182, 193, 0.12) 0%, transparent 50%),
            #000000;
          z-index: 0;
        }

        /* Floating particles for dreamy effect */
        .floating-particles {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: radial-gradient(circle, rgba(240, 66, 153, 0.8), rgba(255, 105, 180, 0.4));
          border-radius: 50%;
          animation: floatParticle linear infinite;
          box-shadow: 0 0 6px rgba(255, 105, 180, 0.6);
        }

        @keyframes floatParticle {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        /* Soft grid overlay with pink on black */
        .grid-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 2;
          background-image: 
            linear-gradient(rgba(240, 66, 153, 0.12) 1px, transparent 1px),
            linear-gradient(to right, rgba(255, 105, 180, 0.1) 1px, transparent 1px);
          background-size: 30px 30px;
          opacity: 0.5;
        }

        /* background icons container (behind pages) */
        .bg-icons {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 3;
          overflow: hidden;
        }

        /* base icon style - pink glow on black */
        .icon {
          position: absolute;
          opacity: 0.9;
          filter: drop-shadow(0 4px 12px rgba(240, 66, 153, 0.4));
          transform-origin: center;
        }

        /* individual icon placements + animations - adjusted positioning */
        .icon-1 { width: 90px; height: 90px; left: 8%; top: 10%; animation: floatSlow 8s ease-in-out infinite; }
        .icon-2 { width: 120px; height: 120px; right: 10%; top: 16%; animation: floatReverse 10s ease-in-out infinite; }
        .icon-3 { width: 70px; height: 70px; left: 22%; bottom: 14%; animation: pulseTiny 6s ease-in-out infinite; transform-origin: center; }
        .icon-4 { width: 48px; height: 48px; right: 20%; bottom: 24%; animation: floatSlow 9s ease-in-out infinite; }

        /* Additional romantic elements - pink glow */
        .heart-1, .heart-2, .sparkle-text-1, .sparkle-text-2 {
          position: absolute;
          font-size: 24px;
          opacity: 0.8;
          filter: drop-shadow(0 2px 8px rgba(240, 66, 153, 0.5));
          text-shadow: 0 0 10px rgba(255, 105, 180, 0.6);
        }

        .heart-1 { 
          left: 15%; 
          top: 60%; 
          animation: gentleBob 7s ease-in-out infinite; 
          animation-delay: 1s;
        }
        .heart-2 { 
          right: 12%; 
          top: 70%; 
          animation: gentleBob 8s ease-in-out infinite; 
          animation-delay: 3s;
        }
        .sparkle-text-1 { 
          left: 70%; 
          top: 25%; 
          animation: twinkle 5s ease-in-out infinite; 
          animation-delay: 2s;
        }
        .sparkle-text-2 { 
          right: 25%; 
          bottom: 35%; 
          animation: twinkle 6s ease-in-out infinite; 
          animation-delay: 4s;
        }

        /* Enhanced animations */
        @keyframes floatSlow {
          0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.85; }
          50% { transform: translateY(-12px) rotate(6deg) scale(1.05); opacity: 0.95; }
          100% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.85; }
        }
        @keyframes floatReverse {
          0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.85; }
          50% { transform: translateY(10px) rotate(-6deg) scale(1.03); opacity: 0.95; }
          100% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.85; }
        }
        @keyframes pulseTiny {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 1; }
          100% { transform: scale(1); opacity: 0.8; }
        }
        @keyframes gentleBob {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-8px) rotate(5deg); opacity: 0.8; }
        }
        @keyframes twinkle {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.6; }
          25% { transform: scale(1.2) rotate(90deg); opacity: 1; }
          50% { transform: scale(0.8) rotate(180deg); opacity: 0.4; }
          75% { transform: scale(1.1) rotate(270deg); opacity: 0.9; }
        }

        /* Ensure the pages render above background */
        .page-container {
          position: relative;
          z-index: 10;
          transition: opacity 0.45s ease, transform 0.45s ease;
        }
        .page-container.transitioning {
          opacity: 0;
          transform: translateY(8px);
        }

        /* Responsive adjustments - better positioning */
        @media (max-width: 640px) {
          .icon-1 { left: 6%; top: 6%; width: 64px; height: 64px; }
          .icon-2 { right: 8%; top: 12%; width: 88px; height: 88px; }
          .icon-3 { left: 14%; bottom: 10%; width: 56px; height: 56px; }
          .icon-4 { right: 14%; bottom: 20%; width: 40px; height: 40px; }
          
          .heart-1, .heart-2, .sparkle-text-1, .sparkle-text-2 {
            font-size: 18px;
          }
          
          .grid-overlay {
            background-size: 20px 20px;
          }
          
          .particle {
            width: 3px;
            height: 3px;
          }
        }

        /* Smooth transitions between pages */
        @media (prefers-reduced-motion: reduce) {
          .particle, .icon, .heart-1, .heart-2, .sparkle-text-1, .sparkle-text-2 {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
