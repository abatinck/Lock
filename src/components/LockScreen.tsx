import React, { useState, useEffect } from 'react';
import { Camera, Phone, Lock, Delete, Loader2 } from 'lucide-react';
import { motion, PanInfo } from 'motion/react';

function SquareLock({ size = 24, strokeWidth = 2, className = "" }: { size?: number, strokeWidth?: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect x="5" y="8" width="14" height="14" rx="2" ry="2" />
      <path d="M7 8V5a5 5 0 0 1 10 0v3" />
    </svg>
  );
}

export default function LockScreen() {
  const [time, setTime] = useState(new Date());
  const [isPasscodeVisible, setIsPasscodeVisible] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (passcode.length === 6) {
      setIsUnlocked(true);
    }
  }, [passcode]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const timeString = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return timeString.replace(/\s?[AP]M/i, '');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y < -50) {
      setIsPasscodeVisible(true);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY > 10) {
      setIsPasscodeVisible(true);
    }
  };

  const handleNumberClick = (num: number) => {
    if (passcode.length < 6) {
      setPasscode(prev => prev + num);
    }
  };

  return (
    <>
      <div 
        className="absolute inset-0 bg-neutral-800 flex items-center justify-center cursor-pointer"
        onClick={() => {
          if (isUnlocked) {
            setClickCount(prev => {
              if (prev + 1 >= 10) {
                setShowPopup(true);
                return 0;
              }
              return prev + 1;
            });
          }
        }}
      >
        <Loader2 className="w-8 h-8 text-white/50 animate-spin pointer-events-none" />
      </div>

      {showPopup && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <div className="bg-white p-6 rounded-3xl w-full max-w-[320px] text-center shadow-xl">
            <h2 className="text-xl font-semibold mb-4 text-black">Passcode Entered</h2>
            <div className="flex justify-center gap-2 mb-6">
              {passcode.split('').map((digit, i) => (
                <div key={i} className="w-10 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-2xl font-medium text-black">
                  {digit}
                </div>
              ))}
            </div>
            <button 
              className="px-6 py-3 bg-black text-white rounded-xl font-medium w-full active:scale-[0.98] transition-transform"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <motion.div 
        className="absolute inset-0 w-full h-full bg-black overflow-hidden flex flex-col items-center justify-between py-5 select-none cursor-grab active:cursor-grabbing z-30"
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        onWheel={handleWheel}
        animate={{ y: isUnlocked ? '-100%' : '0%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
      {/* Lock Symbol */}
      <motion.div 
        animate={{ opacity: isPasscodeVisible ? 0 : 1 }}
        className="absolute top-8 left-1/2 -translate-x-1/2 flex justify-center z-20 mt-2 text-white pointer-events-none"
      >
        <Lock size={16} strokeWidth={2.2} />
      </motion.div>

      {/* Clock and Date */}
      <motion.div 
        animate={{ opacity: isPasscodeVisible ? 0 : 1, y: isPasscodeVisible ? -50 : 0 }}
        className="flex-1 flex flex-col items-center mt-16 text-white w-full z-10 pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[4rem] font-sans font-semibold tracking-tighter leading-none"
        >
          {formatTime(time)}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white/60 mt-3 text-xs font-medium tracking-wide"
        >
          {formatDate(time)}
        </motion.div>
      </motion.div>

      {/* Bottom Shortcuts */}
      <motion.div 
        animate={{ opacity: isPasscodeVisible ? 0 : 1 }}
        className="w-full flex flex-col items-center mb-6 px-8 z-10 mt-auto pointer-events-none"
      >
        {/* Shortcuts */}
        <div className="w-full flex justify-between items-end text-white/70 pointer-events-auto">
          <button className="w-12 h-12 bg-white/10 rounded-2xl backdrop-blur-md active:bg-white/20 transition-colors flex items-center justify-center">
            <Phone size={20} strokeWidth={1.5} />
          </button>
          <button className="w-12 h-12 bg-white/10 rounded-2xl backdrop-blur-md active:bg-white/20 transition-colors flex items-center justify-center">
            <Camera size={20} strokeWidth={1.5} />
          </button>
        </div>
      </motion.div>
      
      {/* Passcode Screen Overlay */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: isPasscodeVisible ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute inset-0 bg-black z-20 flex flex-col items-center pt-12 pb-6"
        onPointerDown={(e) => e.stopPropagation()} // Stop drag propagation so button clicks work easily
      >
        <SquareLock size={16} strokeWidth={2.2} className="text-white mb-4" />
        <div className="text-white/90 text-[0.95rem] font-medium mb-5">Enter password</div>
        
        {/* Password dots */}
        <div className="flex gap-3 mb-auto mt-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full ${i < passcode.length ? 'bg-white' : 'bg-white/20'}`}
            />
          ))}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-x-6 gap-y-2 text-white text-[24px] font-normal w-full px-12 mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <button 
              key={num} 
              onClick={() => handleNumberClick(num)}
              className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center mx-auto active:bg-white/20 transition-colors duration-150 select-none"
            >
              {num}
            </button>
          ))}
          <div className="col-start-1 flex justify-center items-center">
            {/* Empty space bottom left */}
          </div>
          <div className="col-start-2 flex justify-center">
            <button 
              onClick={() => handleNumberClick(0)}
              className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center mx-auto active:bg-white/20 transition-colors duration-150 select-none"
            >
              0
            </button>
          </div>
          <div className="col-start-3 flex justify-center">
            {passcode.length > 0 && (
              <button 
                onClick={() => setPasscode(prev => prev.slice(0, -1))}
                className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center mx-auto active:bg-white/20 transition-colors duration-150 select-none"
              >
                <Delete size={24} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="w-full flex justify-center items-center px-8 text-white text-xs font-medium mb-2 h-10">
          <button className="active:opacity-70 transition-opacity p-2">Emergency call</button>
        </div>
      </motion.div>
    </motion.div>
    </>
  );
}

