"use client";

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Heart, Stars, Sparkle, Moon, Sun, ArrowRight, Volume2, VolumeX } from 'lucide-react';

export default function FourthMonthGrand() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // ฟังก์ชัน เปิด/ปิด เพลง
  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.log("Browser blocked autoplay or audio error:", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-800 font-['IBM_Plex_Sans_Thai'] antialiased overflow-hidden relative">
      
      {/* ─── แท็กสำหรับใส่ไฟล์เพลง ─── */}
      <audio ref={audioRef} src="/中字.mp3" loop />

      {/* ─── Google Fonts ─── */}
      <link href="https://fonts.googleapis.com/css2?family=Mali:ital,wght@0,400;0,600;0,700;1,500&family=IBM+Plex+Sans+Thai:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Playfair+Display:ital,wght@0,600;1,600&display=swap" rel="stylesheet" />

      {/* ─── CSS Animations ─── */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(20px, -20px) rotate(2deg); }
          50% { transform: translate(0, -40px) rotate(0deg); }
          75% { transform: translate(-20px, -20px) rotate(-2deg); }
        }
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(40px); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 20px 2px rgba(251, 113, 133, 0.2); }
          50% { box-shadow: 0 0 40px 8px rgba(251, 113, 133, 0.4); }
        }
        @keyframes musicWave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.5); }
        }
        
        .animate-reveal { opacity: 0; animation: revealUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .glass-panel {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 8px 32px 0 rgba(225, 190, 190, 0.2);
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #9f1239 0%, #e11d48 50%, #fb7185 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* ─── Animated Glowing Background ─── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-rose-200/40 rounded-full blur-[100px]" style={{ animation: 'floatSlow 15s ease-in-out infinite' }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[60vw] h-[60vw] bg-pink-200/30 rounded-full blur-[120px]" style={{ animation: 'floatSlow 18s ease-in-out infinite reverse' }} />
        <div className="absolute top-[40%] left-[20%] w-[30vw] h-[30vw] bg-amber-100/30 rounded-full blur-[80px]" style={{ animation: 'floatSlow 20s ease-in-out infinite' }} />
      </div>

      {/* ─── Navigation ─── */}
      <nav className="relative z-20 w-full px-6 py-6 flex justify-between items-center max-w-6xl mx-auto">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-rose-500 transition-all group">
          <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          <span className="font-['Plus_Jakarta_Sans'] font-semibold text-xs tracking-[0.2em] uppercase">Return</span>
        </Link>
        <div className="px-4 py-1.5 rounded-full glass-panel flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold text-rose-500 tracking-[0.2em] uppercase">Chapter 4</span>
        </div>
      </nav>

      {/* ─── Main Content ─── */}
      <main className="relative z-10 w-full max-w-4xl mx-auto px-6 pt-10 pb-32 flex flex-col items-center">
        
        {/* Hero Title */}
        <div className={`text-center transition-all duration-1000 transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex justify-center items-center gap-3 mb-6">
            <Stars className="w-6 h-6 text-rose-300" />
            <span className="font-['Playfair_Display'] italic text-slate-400 text-lg sm:text-xl">A Story of Us</span>
            <Stars className="w-6 h-6 text-rose-300" />
          </div>
          <h1 className="font-['Plus_Jakarta_Sans'] text-5xl sm:text-7xl font-extrabold tracking-tighter text-slate-800 mb-4">
            4 Months <br className="sm:hidden" />
            <span className="text-gradient">Together.</span>
          </h1>
          <p className="font-['Mali'] text-lg text-slate-500 mt-6 max-w-xl mx-auto">
            " เพราะความรักไม่ได้มีแค่ด้านที่สวยงาม <br /> แต่คือการเติบโตและจับมือกันผ่านทุกเรื่องราว "
          </p>
        </div>

        {/* ─── Story Section 1: The Reality ─── */}
        <div className="mt-24 w-full flex flex-col md:flex-row items-center gap-10 animate-reveal" style={{ animationDelay: '0.4s' }}>
          <div className="md:w-1/2 relative group">
            <div className="absolute inset-0 bg-rose-200 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
            <img 
              src="/S__22544500.jpg" 
              className="relative z-10 w-full aspect-square object-cover rounded-3xl shadow-xl transform -rotate-2 group-hover:rotate-0 transition-transform duration-500"
              alt="Memory 1"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/600x600/ffe4e6/e11d48?text=Photo+1"; }}
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <Moon className="w-8 h-8 text-rose-300" />
            <p className="font-['IBM_Plex_Sans_Thai'] text-lg sm:text-xl text-slate-600 leading-relaxed font-light">
              เดือนนี้อาจไม่ได้หวานเหมือนช่วงแรกๆ มีบ้างที่เราไม่เข้าใจกัน มีบ้างที่น้อยใจกัน หรือมีบางวันที่ต่างคนต่างเหนื่อยจนเผลอทำให้<span className="text-rose-500 font-medium">อีกฝ่ายเสียความรู้สึก</span>
            </p>
            <p className="font-['IBM_Plex_Sans_Thai'] text-lg sm:text-xl text-slate-600 leading-relaxed font-light">
              แต่สิ่งที่ดีเสมอคือไม่ว่าเราจะเจอเรื่องอะไร <span className="text-rose-500 font-medium">สุดท้ายเราก็ยังเลือกที่จะคุยกัน</span> ปรับความเข้าใจกัน และผ่านมันมาได้ทุกครั้ง
            </p>
          </div>
        </div>

        {/* ─── Story Section 2: The Lesson ─── */}
        <div className="mt-24 w-full flex flex-col md:flex-row-reverse items-center gap-10 animate-reveal" style={{ animationDelay: '0.6s' }}>
          <div className="md:w-1/2 relative group">
            <div className="absolute inset-0 bg-amber-100 rounded-3xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
            <img 
              src="/S__22544502.jpg" 
              className="relative z-10 w-full aspect-[4/3] object-cover rounded-3xl shadow-xl transform rotate-2 group-hover:rotate-0 transition-transform duration-500"
              alt="Memory 2"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/600x450/fef3c7/d97706?text=Photo+2"; }}
            />
          </div>
          <div className="md:w-1/2 space-y-6 text-left md:text-right">
            <div className="flex justify-start md:justify-end"><Sun className="w-8 h-8 text-amber-400" /></div>
            <p className="font-['IBM_Plex_Sans_Thai'] text-lg sm:text-xl text-slate-600 leading-relaxed font-light">
              4 เดือนที่ผ่านมาเลยไม่ได้มีแค่ความสุขหรือรอยยิ้มอย่างเดียว แต่มันยังมีบทเรียนเล็กๆ ที่ทำให้เราได้รู้จักกันมากขึ้น เข้าใจกันมากขึ้น และ<span className="text-amber-600 font-medium">รักกันในแบบที่โตขึ้นกว่าเดิม</span>
            </p>
            <p className="font-['IBM_Plex_Sans_Thai'] text-lg sm:text-xl text-slate-600 leading-relaxed font-light">
              ขอบคุณที่ยังจับมือกันแน่นในวันที่ทุกอย่างง่าย และ<span className="text-amber-600 font-medium border-b-2 border-amber-200">ไม่ปล่อยมือกันในวันที่มันยากนะ</span>
            </p>
          </div>
        </div>

        {/* ─── Highlight Promise Section (ข้อความบอกรักไฮไลต์) ─── */}
        <div className="mt-32 w-full max-w-3xl animate-reveal" style={{ animationDelay: '0.8s' }}>
          <div className="glass-panel rounded-[2.5rem] p-8 sm:p-14 text-center relative" style={{ animation: 'glowPulse 4s infinite' }}>
            
            {/* Decorative Quotes */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-rose-300/50">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>

            <Sparkle className="absolute top-10 left-10 w-6 h-6 text-rose-300 opacity-50" />
            <Sparkle className="absolute bottom-10 right-10 w-8 h-8 text-pink-300 opacity-50" />

            <h3 className="font-['Mali'] text-2xl sm:text-3xl md:text-4xl leading-[1.8] text-slate-800 mt-4">
              เค้าอาจไม่ใช่คนที่ดีที่สุด <br className="hidden sm:block" />
              แต่เค้าจะพยายามเป็นคนที่ดีขึ้น <br className="hidden sm:block" />
              <span className="text-gradient font-extrabold text-3xl sm:text-4xl md:text-5xl my-4 inline-block py-3 px-1 leading-relaxed">
                สำหรับโฟม 🐰 ในทุกๆ วัน
              </span>
            </h3>
            
            <div className="w-16 h-[1px] bg-rose-200 mx-auto my-8"></div>
            
            <p className="font-['IBM_Plex_Sans_Thai'] text-lg text-slate-500 font-light leading-relaxed">
              ขอบคุณที่อยู่ข้างกันมาตลอด 4 เดือนนะ <br />
              และหวังว่าเราจะมีเรื่องราวดีๆ ให้จดจำด้วยกันอีกเยอะเลย 🤍
            </p>
          </div>
        </div>

      </main>

      {/* ─── ปุ่มควบคุมเครื่องเล่นเพลงแบบลอย (Floating Music Player) ─── */}
      <div className="fixed bottom-6 right-6 z-50 animate-reveal" style={{ animationDelay: '1s' }}>
        <button
          onClick={togglePlay}
          className={`glass-panel px-4 py-3 rounded-full shadow-lg shadow-rose-100/40 text-rose-500 hover:text-rose-600 font-['Plus_Jakarta_Sans'] font-bold text-xs uppercase tracking-wider flex items-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95 border border-rose-200/50 ${
            isPlaying ? 'bg-white/80' : 'bg-white/40'
          }`}
        >
          {isPlaying ? (
            <>
              {/* ไอคอนแสดงสถานะว่าเพลงกำลังเล่นอยู่ */}
              <div className="flex items-end gap-[2px] h-3.5 w-3.5 mb-[2px]">
                <div className="w-[2px] bg-rose-500 h-full origin-bottom rounded-full" style={{ animation: 'musicWave 0.6s ease-in-out infinite' }} />
                <div className="w-[2px] bg-rose-500 h-full origin-bottom rounded-full" style={{ animation: 'musicWave 0.8s ease-in-out infinite 0.2s' }} />
                <div className="w-[2px] bg-rose-500 h-full origin-bottom rounded-full" style={{ animation: 'musicWave 0.5s ease-in-out infinite 0.4s' }} />
              </div>
              <span>Our Song</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4" />
              <span>Play Music</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}