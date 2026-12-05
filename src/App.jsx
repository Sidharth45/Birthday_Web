import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Music,
  Camera,
  MessageCircle,
  Crown,
  Volume2,
  VolumeX,
  PartyPopper,
  X,
  Gift,
  Star,
  Wand2,
  Quote,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Heart,
  Home,
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Assets
import photo1 from './assets/Pic1.jpeg';
import photo2 from './assets/Pic2.png';
import birthdaySong from './assets/Audio.mpeg';
import firstMeetImg from './assets/First_Meet.jpeg';
import freshersImg from './assets/Freshers.jpeg';
import firstBirthdayImg from './assets/First_Birthday.jpeg';
import secondBirthdayImg from './assets/Second_birthday.jpeg';
import thirdBirthdayImg from './assets/Third_Birthday.jpeg';

const PINK_CONFETTI_COLORS = [
  '#ff4d8d',
  '#f472b6',
  '#fbcfe8',
  '#fb7185',
  '#e879f9',
  '#ffffff',
  '#fde047',
];

const memories = [
  {
    date: '14 October 2022',
    title: 'First Meet at Official Freshers',
    description: 'Where it all started — our very first meet at Official Freshers!',
    quote: 'Strangers by chance, friends by choice — one simple hello turned into years of unforgettable memories.',
    image: firstMeetImg,
    imagePosition: 'object-[center_22%]',
  },
  {
    date: '6 December 2022',
    title: 'Unofficial Freshers',
    description: 'An unforgettable night at Unofficial Freshers — and a favorite pic captured together!',
    quote: 'Bright lights, loud music, and the start of a friendship that outshone the entire night.',
    image: freshersImg,
    imagePosition: 'object-top',
  },
  {
    date: '13 December 2022',
    title: 'First Birthday Celebration',
    description: 'You know the Jugads , Struggle and stories behind this story.',
    quote: "The best celebrations aren't the grandest ones — they're the ones pulled off with last-minute jugads and pure heart.",
    image: firstBirthdayImg,
    imagePosition: 'object-center',
  },
  {
    date: '13 December 2023',
    title: 'Second Birthday',
    description: 'You know the story and Jugads behind it.',
    quote: 'Another year older, a hundred more inside jokes, and the same unstoppable jugads that made it iconic.',
    image: secondBirthdayImg,
    imagePosition: 'object-[center_22%]',
  },
  {
    date: '13 December 2024',
    title: 'Third Birthday',
    description: 'Your final year project of BCA.',
    quote: 'From freshers butterflies to final year BCA projects — we grew up together without ever growing apart.',
    image: thirdBirthdayImg,
    imagePosition: 'object-center',
  },
];

const friendNotes = [
  {
    badge: 'Vibe Check Queen 👑',
    text: 'Your laugh literally turns every boring or stressful day into a fun memory 🌸',
  },
  {
    badge: 'Certified Friend 🎀',
    text: 'Zero judgment, 100% support, and the absolute best buddy for fun & snacks ✨',
  },
  {
    badge: 'Main Character Energy 🦋',
    text: 'You bring so much warmth, kindness, and sparkle wherever you walk in!',
  },
  {
    badge: 'Forever Squad 🌷',
    text: 'No matter how busy life gets, our inside jokes and friendship stay undefeated 💖',
  },
  {
    badge: 'Birthday Star 🎂',
    text: 'Wishing you endless happiness, big wins, cute outfits, and all the cake today!',
  },
];

const launchPinkConfetti = (intensity = 'medium') => {
  if (intensity === 'grand') {
    confetti({
      particleCount: 160,
      spread: 110,
      origin: { y: 0.6 },
      colors: PINK_CONFETTI_COLORS,
    });
    setTimeout(() => {
      confetti({
        particleCount: 65,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors: PINK_CONFETTI_COLORS,
      });
      confetti({
        particleCount: 65,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors: PINK_CONFETTI_COLORS,
      });
    }, 350);
    return;
  }

  confetti({
    particleCount: 85,
    spread: 85,
    origin: { y: 0.65 },
    colors: PINK_CONFETTI_COLORS,
  });
};

const FloatingGirlyParticles = () => {
  const particles = useMemo(() => {
    const symbols = ['🌸', '✨', '🎀', '🦋', '🌷', '🌺', '⭐'];
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i % 5) * 4) % 98}%`,
      size: i % 3 === 0 ? 19 : 13 + (i % 4) * 3,
      duration: 14 + (i % 7) * 2.5,
      delay: (i % 9) * 1.4,
      sway: (i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 12),
      isOrb: i % 3 === 1,
      symbol: symbols[i % symbols.length],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '108vh', x: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: '-12vh',
            x: [0, p.sway, -p.sway * 0.6, 0],
            opacity: [0, 0.78, 0.78, 0],
            scale: [0.6, 1.12, 0.95, 0.7],
            rotate: p.isOrb ? 0 : [0, 16, -16, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: p.left, position: 'absolute' }}
        >
          {p.isOrb ? (
            <div
              className="rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(244,114,182,0.75) 60%, transparent 100%)',
                boxShadow: '0 0 18px rgba(244, 114, 182, 0.7)',
              }}
            />
          ) : (
            <span
              style={{
                fontSize: `${p.size}px`,
                filter: 'drop-shadow(0 2px 8px rgba(236,72,153,0.28))',
              }}
              className="select-none opacity-80"
            >
              {p.symbol}
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
};

const SparkleCursor = () => {
  const [sparkles, setSparkles] = useState([]);
  const lastSpawnRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const glyphs = ['✨', '🌸', '🎀', '⋆'];
    const handlePointerMove = (e) => {
      const now = Date.now();
      if (now - lastSpawnRef.current < 55) return;
      lastSpawnRef.current = now;

      const id = idRef.current++;
      const glyph = glyphs[id % glyphs.length];
      setSparkles((prev) => [...prev.slice(-14), { id, x: e.clientX, y: e.clientY, glyph }]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((item) => item.id !== id));
      }, 750);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[90]" aria-hidden="true">
      <AnimatePresence>
        {sparkles.map((s) => (
          <motion.span
            key={s.id}
            initial={{ opacity: 0.95, scale: 0.4, x: s.x - 8, y: s.y - 8 }}
            animate={{ opacity: 0, scale: 1.35, y: s.y - 34 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="fixed top-0 left-0 text-sm select-none text-pink-500 drop-shadow-[0_0_6px_rgba(244,114,182,0.8)]"
          >
            {s.glyph}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};

const FriendNotesCard = () => {
  const [noteIndex, setNoteIndex] = useState(0);
  const current = friendNotes[noteIndex];

  const handleNextNote = () => {
    setNoteIndex((prev) => (prev + 1) % friendNotes.length);
    confetti({
      particleCount: 35,
      spread: 65,
      origin: { y: 0.6 },
      colors: PINK_CONFETTI_COLORS,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="glass-card glint-card rounded-[2.5rem] p-8 sm:p-12 text-center relative overflow-hidden max-w-3xl mx-auto"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-600 text-xs font-bold tracking-[0.22em] uppercase mb-6 border border-pink-200">
        <Wand2 size={14} />
        <span>Friend Appreciation Jar</span>
      </div>

      <div className="min-h-[120px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={noteIndex}
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.95 }}
            transition={{ duration: 0.35 }}
            className="space-y-3"
          >
            <div className="text-sm font-bold uppercase tracking-widest text-pink-500">
              {current.badge}
            </div>
            <p className="text-xl sm:text-2xl font-serif font-semibold text-[#4a1533] leading-relaxed max-w-xl mx-auto">
              "{current.text}"
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-7 flex flex-col items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNextNote}
          className="pink-pill-btn px-7 py-3 rounded-full text-white font-bold text-xs sm:text-sm tracking-[0.18em] uppercase inline-flex items-center gap-2.5"
        >
          <Sparkles size={16} />
          <span>Tap for Another Friend Note</span>
        </motion.button>
        <div className="flex items-center gap-2">
          {friendNotes.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${i === noteIndex ? 'w-6 bg-pink-500' : 'w-2 bg-pink-200'
                }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const MemoryItem = ({ memory, index, onShowMemory }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative mb-14 md:mb-24 pl-12 md:pl-0">
      <div className="timeline-node top-6 md:top-5" />
      <motion.div
        initial={{ opacity: 0, x: isEven ? -40 : 40, y: 15 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className={`flex w-full ${isEven ? 'justify-start md:justify-end md:pr-[55%]' : 'justify-start md:pl-[55%]'
          }`}
      >
        <motion.div
          whileHover={{ y: -5, scale: 1.015 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="glass-card glint-card p-6 md:p-7 rounded-3xl max-w-md w-full relative group overflow-hidden"
        >
          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-rose-400 text-white px-4 py-1 rounded-full font-semibold text-xs tracking-wider shadow-md mb-4">
            <Sparkles size={12} />
            <span>{memory.date}</span>
          </div>
          <h3 className="text-2xl font-serif pink-text font-bold mb-3 leading-snug">{memory.title}</h3>

          <p className="text-[#5c2142] font-medium leading-relaxed mb-4">{memory.description}</p>

          {memory.quote && (
            <div className="mb-5 rounded-2xl bg-pink-50/85 border border-pink-200/80 px-4 py-3 text-left">
              <div className="flex items-start gap-2.5">
                <Quote size={16} className="text-pink-400 shrink-0 mt-1" />
                <p className="text-sm italic text-[#7c3a5e] leading-relaxed font-serif">
                  "{memory.quote}"
                </p>
              </div>
            </div>
          )}

          {memory.image && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onShowMemory(index)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100/90 hover:bg-pink-200 text-pink-700 font-semibold text-sm border border-pink-300/70 transition-colors shadow-sm"
            >
              <span>See Magic Moment</span>
              <Camera size={16} />
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

const AnimatedBirthdayLetter = ({ message, onBack }) => {
  const scrollRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasReachedBottom, setHasReachedBottom] = useState(false);
  const celebratedBottomRef = useRef(false);

  const paragraphs = useMemo(
    () =>
      message
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    [message]
  );

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      setHasReachedBottom(true);
      return;
    }
    const progress = Math.min(1, Math.max(0, el.scrollTop / maxScroll));
    setScrollProgress(progress);

    if (progress > 0.92) {
      setHasReachedBottom(true);
      if (!celebratedBottomRef.current) {
        celebratedBottomRef.current = true;
        launchPinkConfetti('medium');
      }
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(handleScroll, 250);
    return () => clearTimeout(timer);
  }, [handleScroll, paragraphs.length]);

  const scrollToNext = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ top: Math.round(el.clientHeight * 0.65), behavior: 'smooth' });
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Soft ambient rose-pink glow behind stationery */}
      <motion.div
        animate={{ opacity: [0.45, 0.75, 0.45], scale: [0.98, 1.02, 0.98] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-pink-300/40 via-rose-200/35 to-fuchsia-200/40 blur-2xl pointer-events-none"
      />

      <div className="letter-content relative overflow-hidden !p-0">
        {/* Reading Progress Bar */}
        <div className="h-1.5 w-full bg-pink-100/90">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-400 via-rose-500 to-amber-400 rounded-r-full"
            animate={{ width: `${Math.max(8, Math.round(scrollProgress * 100))}%` }}
            transition={{ ease: 'easeOut', duration: 0.2 }}
          />
        </div>

        {/* Stationery Header */}
        <div className="relative px-5 sm:px-10 pt-6 pb-4 border-b border-pink-100/90 flex items-center justify-between gap-3 bg-gradient-to-r from-pink-50/70 via-white/80 to-pink-50/70">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05, x: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink-100/90 hover:bg-pink-200 border border-pink-200 text-pink-700 text-xs font-bold tracking-[0.15em] uppercase transition-colors shadow-sm"
            aria-label="Back to birthday cake"
          >
            <ChevronLeft size={15} />
            <span>Back</span>
          </motion.button>

          <div className="flex items-center gap-2">
            <span className="text-lg select-none">🎀</span>
            <MessageCircle size={22} className="text-pink-500" />
            <span className="text-lg select-none">✨</span>
          </div>

          <span className="text-xs font-semibold text-pink-500 tracking-wider">
            {Math.round(scrollProgress * 100)}% read
          </span>
        </div>

        {/* Scrollable Letter Body */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative max-h-[60vh] sm:max-h-[65vh] overflow-y-auto px-6 sm:px-12 py-7 sm:py-9 space-y-6 text-left scroll-smooth"
        >
          {paragraphs.map((para, idx) => {
            const isGreeting = idx === 0;
            const isClosing = idx === paragraphs.length - 1;

            if (isGreeting) {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="text-center pb-3 border-b border-pink-100"
                >
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold pink-shine-text leading-snug">
                    {para}
                  </h3>
                </motion.div>
              );
            }

            if (isClosing) {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0.2, y: 18, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="rounded-2xl bg-gradient-to-br from-pink-50 via-rose-50/90 to-white border border-pink-200/90 p-5 sm:p-6 shadow-sm text-center space-y-4"
                >
                  <p className="text-lg sm:text-xl font-handwritten leading-relaxed text-[#521638] italic">
                    {para}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05, x: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={onBack}
                      className="px-5 py-2 rounded-full bg-white hover:bg-pink-100 text-pink-700 border border-pink-300 text-xs font-bold tracking-[0.18em] uppercase inline-flex items-center gap-1.5 shadow-sm transition-colors"
                    >
                      <ChevronLeft size={15} />
                      <span>Back</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => launchPinkConfetti('grand')}
                      className="pink-pill-btn px-5 py-2 rounded-full text-white text-xs font-bold tracking-[0.18em] uppercase inline-flex items-center gap-2"
                    >
                      <Heart size={14} className="fill-white" />
                      <span>Send Birthday Wishes</span>
                    </motion.button>
                  </div>
                </motion.div>
              );
            }

            return (
              <React.Fragment key={idx}>
                <motion.p
                  initial={idx < 3 ? { opacity: 0, y: 14 } : { opacity: 0.2, y: 14 }}
                  animate={idx < 3 ? { opacity: 1, y: 0 } : undefined}
                  whileInView={idx >= 3 ? { opacity: 1, y: 0 } : undefined}
                  viewport={idx >= 3 ? { once: true, amount: 0.1 } : undefined}
                  transition={{
                    duration: 0.55,
                    delay: idx < 3 ? idx * 0.16 : 0.05,
                    ease: 'easeOut',
                  }}
                  className="text-lg sm:text-xl md:text-[1.35rem] font-handwritten leading-relaxed text-[#4a1533] whitespace-pre-line"
                >
                  {para}
                </motion.p>
                {idx === 4 && (
                  <div className="flex items-center justify-center gap-3 py-1 opacity-80">
                    <span className="w-14 h-px bg-gradient-to-r from-transparent to-pink-300" />
                    <span className="text-sm select-none">🌸 ✨ 💖</span>
                    <span className="w-14 h-px bg-gradient-to-l from-transparent to-pink-300" />
                  </div>
                )}
              </React.Fragment>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="pt-2 pb-1 flex justify-center items-center gap-3"
          >
            <Sparkles className="text-pink-400 animate-pulse" size={20} />
            <Crown className="text-pink-500 animate-bounce" size={24} />
            <Sparkles className="text-pink-400 animate-pulse" size={20} />
          </motion.div>
        </div>

        {/* Scroll Hint Bar while more text remains below */}
        <AnimatePresence>
          {!hasReachedBottom && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative z-20 bg-gradient-to-t from-white via-white/95 to-transparent px-6 py-3 flex justify-center border-t border-pink-100/70"
            >
              <button
                type="button"
                onClick={scrollToNext}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 hover:bg-pink-200 text-pink-700 text-xs font-bold tracking-wider uppercase transition-colors shadow-sm"
              >
                <span>Scroll to read more</span>
                <ChevronDown size={15} className="animate-bounce" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const BirthdayCake = ({ onBlow }) => {
  return (
    <motion.button
      type="button"
      onClick={onBlow}
      whileHover={{ scale: 1.06, y: -4 }}
      whileTap={{ scale: 0.96 }}
      className="group relative flex flex-col items-center cursor-pointer focus:outline-none pt-10"
      aria-label="Blow out the birthday candles"
    >
      {/* Ambient pink glow behind cake */}
      <div className="absolute inset-4 rounded-full bg-pink-300/40 blur-3xl group-hover:bg-pink-400/50 transition-colors pointer-events-none" />

      {/* Candles Row */}
      <div className="relative z-10 flex items-end justify-center gap-5 -mb-1">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="flex flex-col items-center">
            {/* Flickering Flame */}
            <motion.div
              animate={{
                scale: [1, 1.18, 0.94, 1.12, 1],
                rotate: [-4, 5, -3, 4, -4],
                y: [0, -2, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.1 + idx * 0.2,
                ease: 'easeInOut',
              }}
              className="w-4 h-6 rounded-full mb-1 relative"
              style={{
                background: 'radial-gradient(circle at 50% 70%, #fff7ae 0%, #fb923c 55%, #f43f8a 100%)',
                boxShadow: '0 0 18px rgba(251, 146, 60, 0.85), 0 0 32px rgba(244, 63, 138, 0.5)',
              }}
            >
              <div className="absolute inset-x-1 bottom-1 top-2 rounded-full bg-yellow-100/90" />
            </motion.div>
            {/* Striped Candle Stick */}
            <div
              className="w-3.5 h-11 rounded-t-md border border-white/80 shadow-sm"
              style={{
                background:
                  'repeating-linear-gradient(45deg, #fff 0px, #fff 4px, #ff7eb6 4px, #ff7eb6 8px)',
              }}
            />
          </div>
        ))}
      </div>

      {/* Top Cake Tier */}
      <div className="relative z-10 w-36 h-16 rounded-t-2xl bg-gradient-to-b from-pink-200 to-pink-300 border-2 border-white/80 shadow-md overflow-hidden">
        {/* Frosting Drip */}
        <div className="h-5 w-full bg-white/95 rounded-b-xl shadow-sm" />
        <div className="flex justify-around -mt-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-5 h-5 rounded-full bg-white/95" />
          ))}
        </div>
        {/* Sprinkles */}
        <div className="absolute inset-x-3 bottom-2 flex justify-around opacity-85">
          <span className="w-2 h-1 rounded-full bg-rose-500 rotate-12" />
          <span className="w-2 h-1 rounded-full bg-amber-300 -rotate-12" />
          <span className="w-2 h-1 rounded-full bg-fuchsia-400 rotate-45" />
          <span className="w-2 h-1 rounded-full bg-white -rotate-6" />
        </div>
      </div>

      {/* Bottom Cake Tier */}
      <div className="relative z-10 w-52 h-20 -mt-1 rounded-t-xl rounded-b-2xl bg-gradient-to-b from-pink-300 via-pink-400 to-rose-400 border-2 border-white/85 shadow-xl overflow-hidden">
        <div className="h-6 w-full bg-pink-100 rounded-b-xl" />
        <div className="flex justify-around -mt-2.5">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="w-6 h-5 rounded-full bg-pink-100" />
          ))}
        </div>
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-center gap-2 text-white/95 text-xs font-bold tracking-widest uppercase">
          <Star size={12} fill="currentColor" />
          <span>Make A Wish</span>
          <Star size={12} fill="currentColor" />
        </div>
      </div>

      {/* Cake Stand */}
      <div className="relative z-10 w-60 h-4 rounded-full bg-gradient-to-r from-white via-pink-100 to-white border border-pink-200 shadow-lg" />
      <div className="relative z-10 w-16 h-4 bg-gradient-to-b from-pink-200 to-pink-300 rounded-b-lg shadow" />
      <div className="relative z-10 w-28 h-2.5 rounded-full bg-pink-200 border border-white shadow" />

      <span className="mt-7 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/85 border border-pink-300 text-pink-600 font-semibold tracking-wider text-xs uppercase shadow-md group-hover:bg-pink-500 group-hover:text-white transition-all">
        <Sparkles size={14} className="animate-pulse" />
        Tap to Blow Out Candles
      </span>
    </motion.button>
  );
};

const StitchCartoonLogo = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [tapped, setTapped] = useState(false);

  const handleStitchTap = () => {
    setTapped(true);
    confetti({
      particleCount: 45,
      spread: 75,
      origin: { y: 0.38 },
      colors: ['#3b82f6', '#60a5fa', '#93c5fd', '#ff4d8d', '#f472b6', '#ffffff'],
    });
    setTimeout(() => setTapped(false), 1800);
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      {/* Ambient Magical Glow & Orbiting Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
        className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border-2 border-dashed border-pink-300/80 pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
        className="absolute w-44 h-44 sm:w-48 sm:h-48 rounded-full border border-sky-300/70 pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.09, 1], opacity: [0.45, 0.78, 0.45] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-gradient-to-tr from-sky-300/45 via-pink-300/40 to-indigo-200/45 blur-2xl pointer-events-none"
      />

      {/* Twinkling Orbit Sparkles */}
      {[
        { top: '6%', left: '14%', delay: 0, glyph: '✨' },
        { top: '10%', right: '14%', delay: 0.6, glyph: '💙' },
        { bottom: '12%', left: '16%', delay: 1.1, glyph: '🌸' },
        { bottom: '10%', right: '14%', delay: 0.35, glyph: '🎀' },
      ].map((spark, idx) => (
        <motion.span
          key={idx}
          animate={{
            y: [0, -8, 0],
            scale: [0.85, 1.25, 0.85],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.4 + idx * 0.3,
            delay: spark.delay,
            ease: 'easeInOut',
          }}
          style={{
            top: spark.top,
            bottom: spark.bottom,
            left: spark.left,
            right: spark.right,
          }}
          className="absolute text-base sm:text-lg pointer-events-none select-none drop-shadow-[0_2px_8px_rgba(244,114,182,0.55)]"
          aria-hidden="true"
        >
          {spark.glyph}
        </motion.span>
      ))}

      {/* Cute Speech Bubble when tapped */}
      <AnimatePresence>
        {tapped && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.8 }}
            animate={{ opacity: 1, y: -6, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.85 }}
            className="absolute -top-3 z-20 px-3.5 py-1 rounded-full bg-white/95 border border-pink-300 text-pink-600 font-bold text-xs shadow-md pointer-events-none"
          >
            Aloha Friend! 💙🎀
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Animated Stitch Cartoon */}
      <motion.button
        type="button"
        onClick={handleStitchTap}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.07, y: -5 }}
        whileTap={{ scale: 0.94, y: -12 }}
        animate={{
          y: [0, -8, 0],
          rotate: [-1.5, 1.5, -1.5],
        }}
        transition={{
          y: { repeat: Infinity, duration: 3.2, ease: 'easeInOut' },
          rotate: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
        }}
        className="relative z-10 w-64 h-56 sm:w-72 sm:h-60 flex items-center justify-center cursor-pointer focus:outline-none drop-shadow-[0_14px_28px_rgba(59,130,246,0.28)]"
        aria-label="Say hi to Stitch"
        title="Tap Stitch for birthday magic!"
      >
        <svg
          viewBox="0 0 280 240"
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Cute Stitch Cartoon Logo"
        >
          <defs>
            <radialGradient id="stitchBlue" cx="42%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="55%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>
            <linearGradient id="stitchBelly" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="100%" stopColor="#93c5fd" />
            </linearGradient>
            <linearGradient id="stitchInnerEar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>

          {/* Left Big Floppy Ear */}
          <motion.g
            style={{ transformOrigin: '92px 104px' }}
            animate={{
              rotate: isHovered ? [0, -10, 4, -8, 0] : [0, -5, 2, -4, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: isHovered ? 0.9 : 2.6,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M94 94 C66 64, 24 44, 14 58 C8 66, 16 84, 28 96 L42 100 L31 108 C42 124, 68 134, 92 126 Z"
              fill="url(#stitchBlue)"
              stroke="#1e3a8a"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M88 100 C65 78, 36 64, 26 70 C22 76, 30 90, 44 102 C56 112, 72 118, 86 116 Z"
              fill="url(#stitchInnerEar)"
              stroke="#db2777"
              strokeWidth="1.6"
              opacity="0.9"
            />
          </motion.g>

          {/* Right Big Floppy Ear */}
          <motion.g
            style={{ transformOrigin: '188px 104px' }}
            animate={{
              rotate: isHovered ? [0, 10, -4, 8, 0] : [0, 5, -2, 4, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: isHovered ? 0.9 : 2.6,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M186 94 C214 64, 256 44, 266 58 C272 66, 264 84, 252 96 L238 100 L249 108 C238 124, 212 134, 188 126 Z"
              fill="url(#stitchBlue)"
              stroke="#1e3a8a"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M192 100 C215 78, 244 64, 254 70 C258 76, 250 90, 236 102 C224 112, 208 118, 194 116 Z"
              fill="url(#stitchInnerEar)"
              stroke="#db2777"
              strokeWidth="1.6"
              opacity="0.9"
            />
          </motion.g>

          {/* Chubby Seated Body */}
          <ellipse
            cx="140"
            cy="178"
            rx="42"
            ry="36"
            fill="url(#stitchBlue)"
            stroke="#1e3a8a"
            strokeWidth="3"
          />
          {/* Light Blue Chest / Belly */}
          <ellipse
            cx="140"
            cy="182"
            rx="27"
            ry="25"
            fill="url(#stitchBelly)"
            stroke="#60a5fa"
            strokeWidth="1.8"
          />

          {/* Left Arm Holding Little Pink Heart */}
          <path
            d="M102 166 C86 174, 88 192, 106 194 C114 195, 118 186, 112 178 Z"
            fill="url(#stitchBlue)"
            stroke="#1e3a8a"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Right Waving Arm */}
          <motion.g
            style={{ transformOrigin: '176px 168px' }}
            animate={{
              rotate: isHovered ? [0, -28, 10, -24, 0] : [0, -16, 4, -14, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: isHovered ? 0.85 : 2.1,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M174 168 C192 152, 206 144, 210 156 C214 166, 200 180, 182 180 Z"
              fill="url(#stitchBlue)"
              stroke="#1e3a8a"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="206" cy="152" r="2.2" fill="#1e3a8a" />
            <circle cx="211" cy="157" r="2.2" fill="#1e3a8a" />
          </motion.g>

          {/* Cute Seated Feet */}
          <g>
            <ellipse
              cx="114"
              cy="208"
              rx="17"
              ry="11"
              transform="rotate(-14 114 208)"
              fill="url(#stitchBlue)"
              stroke="#1e3a8a"
              strokeWidth="2.8"
            />
            <ellipse cx="114" cy="209" rx="9" ry="6" fill="#93c5fd" opacity="0.8" />
            <circle cx="101" cy="204" r="2.4" fill="#1e3a8a" />
            <circle cx="100" cy="210" r="2.4" fill="#1e3a8a" />
            <circle cx="104" cy="215" r="2.4" fill="#1e3a8a" />
          </g>
          <g>
            <ellipse
              cx="166"
              cy="208"
              rx="17"
              ry="11"
              transform="rotate(14 166 208)"
              fill="url(#stitchBlue)"
              stroke="#1e3a8a"
              strokeWidth="2.8"
            />
            <ellipse cx="166" cy="209" rx="9" ry="6" fill="#93c5fd" opacity="0.8" />
            <circle cx="179" cy="204" r="2.4" fill="#1e3a8a" />
            <circle cx="180" cy="210" r="2.4" fill="#1e3a8a" />
            <circle cx="176" cy="215" r="2.4" fill="#1e3a8a" />
          </g>

          {/* Cute Head Fur Tuft */}
          <path
            d="M128 58 Q135 42 141 55 Q148 40 153 58"
            fill="#3b82f6"
            stroke="#1e3a8a"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Stitch Head */}
          <path
            d="M84 114 C84 74, 108 55, 140 55 C172 55, 196 74, 196 114 C196 146, 174 162, 140 162 C106 162, 84 146, 84 114 Z"
            fill="url(#stitchBlue)"
            stroke="#1e3a8a"
            strokeWidth="3.2"
          />

          {/* Light-Blue Eye Patches */}
          <ellipse
            cx="116"
            cy="108"
            rx="20"
            ry="23"
            transform="rotate(-14 116 108)"
            fill="#bfdbfe"
            opacity="0.92"
          />
          <ellipse
            cx="164"
            cy="108"
            rx="20"
            ry="23"
            transform="rotate(14 164 108)"
            fill="#bfdbfe"
            opacity="0.92"
          />

          {/* Blinking Glossy Eyes */}
          <motion.g
            style={{ transformOrigin: '140px 108px' }}
            animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
            transition={{
              repeat: Infinity,
              duration: 3.8,
              times: [0, 0.88, 0.93, 0.98, 1],
              ease: 'easeInOut',
            }}
          >
            <ellipse cx="115" cy="108" rx="11.5" ry="14.5" fill="#0f172a" />
            <circle cx="111" cy="102" r="4.2" fill="#ffffff" />
            <circle cx="118" cy="113" r="2" fill="#ffffff" opacity="0.85" />

            <ellipse cx="165" cy="108" rx="11.5" ry="14.5" fill="#0f172a" />
            <circle cx="161" cy="102" r="4.2" fill="#ffffff" />
            <circle cx="168" cy="113" r="2" fill="#ffffff" opacity="0.85" />
          </motion.g>

          {/* Cute Nose Bridge Curve */}
          <path
            d="M132 100 Q140 96 148 100"
            fill="none"
            stroke="#1e3a8a"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Big Iconic Stitch Nose */}
          <ellipse
            cx="140"
            cy="118"
            rx="16"
            ry="11"
            fill="#1e3a8a"
            stroke="#172554"
            strokeWidth="2.2"
          />
          <ellipse
            cx="135"
            cy="114"
            rx="5.5"
            ry="2.6"
            transform="rotate(-12 135 114)"
            fill="#93c5fd"
            opacity="0.65"
          />

          {/* Rosy Pink Cheeks */}
          <ellipse cx="97" cy="127" rx="8" ry="4.5" fill="#f472b6" opacity="0.45" />
          <ellipse cx="183" cy="127" rx="8" ry="4.5" fill="#f472b6" opacity="0.45" />

          {/* Happy Wide Stitch Smile */}
          <path
            d="M105 135 Q140 158 175 135 Q162 152 140 153 Q118 152 105 135 Z"
            fill="#831843"
            stroke="#1e3a8a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Cute White Smile Teeth */}
          <path
            d="M114 139 Q140 148 166 139 Q140 143 114 139 Z"
            fill="#ffffff"
          />
          {/* Little Pink Tongue */}
          <ellipse cx="140" cy="149" rx="10" ry="4.2" fill="#fb7185" />

          {/* Tiny Pink Heart on Belly */}
          <path
            d="M140 187 C140 187, 132 181, 132 176.5 C132 174, 134 172.5, 136.5 172.5 C138.2 172.5, 139.5 173.5, 140 174.8 C140.5 173.5, 141.8 172.5, 143.5 172.5 C146 172.5, 148 174, 148 176.5 C148 181, 140 187, 140 187 Z"
            fill="#f472b6"
            opacity="0.9"
          />
        </svg>
      </motion.button>
    </div>
  );
};

const App = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shakeError, setShakeError] = useState(false);
  const [selectedMemoryIndex, setSelectedMemoryIndex] = useState(null);
  const selectedMemory =
    selectedMemoryIndex !== null ? memories[selectedMemoryIndex] : null;
  const audioRef = useRef(null);
  const pausedTimeRef = useRef(0);
  const lastPlaybackTimeRef = useRef(0);
  const blobUrlRef = useRef(null);
  const letterTimersRef = useRef([]);

  const searchParams = new URLSearchParams(window.location.search);
  const name = searchParams.get('name') || 'Nandini';
  const message =
    searchParams.get('message') ||
    "Happy Birthday, Nandini! 🎀✨❤️\n\nHaving a best friend like you is truly one of the most beautiful things that has ever happened in my life. From our random conversations and endless laughter to those moments when you understand everything without me even having to explain, every memory with you holds a special place in my heart. 🫂\n\nThank you for always being by my side, supporting me during my bad days, cheering for me during my good days, and being my comfort person when things weren't going right. Your presence in my life means more than I could ever express in words. ❤️\n\nI'm so proud of the amazing girl you are, and I can't wait to see you achieve everything you've ever dreamed of. I wish you endless success, good health, wealth, happiness, peace, and everything beautiful that you deserve. May Bappa always bless you, protect you, and fulfil all your dreams. 🥹❤️\n\nAs we both work towards our dreams and build our futures, I hope we get to celebrate each other's achievements, support each other through every high and low, and create countless more beautiful memories together.\n\nWhenever I imagine the beautiful moments that the future might hold, I naturally find myself wishing you were a part of them. As much as I cherish the beautiful friendship we share today, a little part of my heart hopes that someday our bond might grow into something even more special. Until then, I'll always treasure what we share and wish for your happiness. ❤️✨\n\nYears from now, I hope we can look back at these days, smile at how far we've come, and feel grateful for all the beautiful memories we've created together.\n\nMay this year bring you endless smiles, wonderful opportunities, unforgettable adventures, and everything you've ever wished for.\n\nHappy Birthday once again to my favourite human, my comfort person, my best friend, and someone who holds a little more than just a special place in my heart. 🎂🎀❤️\n\nHere's to your beautiful future, our countless memories yet to be made, and the beautiful possibilities that time may bring. ❤️🫂♾️";

  const audioBars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        peak: 22 + ((i * 17) % 36),
        duration: 0.55 + ((i * 7) % 5) * 0.1,
      })),
    []
  );

  useEffect(() => {
    if (showContent) {
      launchPinkConfetti('grand');
    }
  }, [showContent]);

  useEffect(() => {
    if (selectedMemoryIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedMemoryIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedMemoryIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedMemoryIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMemoryIndex]);

  const handleStart = () => {
    setShowPassword(true);
  };

  useEffect(() => {
    let active = true;
    let createdUrl = null;

    fetch(birthdaySong)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (!active || !buf) return;
        const blob = new Blob([buf], { type: 'audio/mpeg' });
        createdUrl = URL.createObjectURL(blob);
        blobUrlRef.current = createdUrl;

        const audio = audioRef.current;
        if (audio && audio.paused && lastPlaybackTimeRef.current === 0) {
          audio.src = createdUrl;
          audio.load();
        }
      })
      .catch(() => { });

    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      const currentPos = audio.currentTime || lastPlaybackTimeRef.current || 0;
      pausedTimeRef.current = currentPos;
      lastPlaybackTimeRef.current = currentPos;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const targetTime = pausedTimeRef.current || lastPlaybackTimeRef.current || 0;

    const resumePlayback = () => {
      if (targetTime > 0 && Math.abs(audio.currentTime - targetTime) > 0.25) {
        try {
          audio.currentTime = targetTime;
        } catch (err) {
          console.log('Seek error', err);
        }
      }
      audio
        .play()
        .then(() => {
          if (targetTime > 0 && audio.currentTime < 0.25) {
            try {
              audio.currentTime = targetTime;
            } catch (err) {
              console.log('Post-play seek error', err);
            }
          }
          setIsPlaying(true);
        })
        .catch((e) => console.log('Audio play blocked', e));
    };

    if (blobUrlRef.current && audio.src !== blobUrlRef.current) {
      const handleLoaded = () => {
        audio.removeEventListener('loadedmetadata', handleLoaded);
        resumePlayback();
      };
      audio.addEventListener('loadedmetadata', handleLoaded);
      audio.src = blobUrlRef.current;
      audio.load();
      return;
    }

    resumePlayback();
  }, []);

  const verifyPassword = () => {
    if (password.trim().toLowerCase() === 'badam') {
      setShowContent(true);
      setIsPlaying(true);
      setShowPassword(false);
      setError('');
      if (audioRef.current) {
        audioRef.current.play().catch((e) => console.log('Audio play blocked', e));
      }
    } else {
      setError(
        "Oops! Incorrect passcode. Hint: Something I always tell you to eat when you don't remember 🤫"
      );
      setPassword('');
      setShakeError(true);
      setTimeout(() => setShakeError(false), 500);
    }
  };

  const clearLetterTimers = useCallback(() => {
    letterTimersRef.current.forEach((timerId) => clearTimeout(timerId));
    letterTimersRef.current = [];
  }, []);

  useEffect(() => clearLetterTimers, [clearLetterTimers]);

  const handleBlowCandles = () => {
    clearLetterTimers();
    setCandlesBlown(true);
    launchPinkConfetti('grand');

    const openTimer = setTimeout(() => {
      setEnvelopeOpen(true);
    }, 1300);

    const revealTimer = setTimeout(() => {
      setLetterRevealed(true);
      launchPinkConfetti('medium');
    }, 3100);

    letterTimersRef.current = [openTimer, revealTimer];
  };

  const handleCloseLetter = () => {
    clearLetterTimers();
    setCandlesBlown(false);
    setEnvelopeOpen(false);
    setLetterRevealed(false);
  };

  const handleBackToHome = () => {
    clearLetterTimers();
    setSelectedMemoryIndex(null);
    setCandlesBlown(false);
    setEnvelopeOpen(false);
    setLetterRevealed(false);
    setShowContent(false);
    setShowPassword(false);
    setPassword('');
    setError('');
    setIsPlaying(false);
    pausedTimeRef.current = 0;
    lastPlaybackTimeRef.current = 0;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-animate selection:bg-pink-300 selection:text-berry-900">
      {/* Audio Setup */}
      <audio
        ref={audioRef}
        src={birthdaySong}
        preload="auto"
        loop
        onTimeUpdate={() => {
          if (audioRef.current && !audioRef.current.paused && audioRef.current.currentTime > 0) {
            lastPlaybackTimeRef.current = audioRef.current.currentTime;
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Dreamy Pink Aurora & Girly Floating Particles */}
      <div className="aurora-glow" />
      <div className="aurora-glow-secondary" />
      <FloatingGirlyParticles />
      <SparkleCursor />

      {/* Floating Top Controls once unlocked */}
      <AnimatePresence>
        {showContent && (
          <>
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleBackToHome}
              className="fixed top-4 left-4 md:top-6 md:left-6 z-50 glass-card px-3.5 py-2.5 rounded-full flex items-center gap-2 text-pink-600 font-semibold text-xs md:text-sm hover:bg-white/90 transition-colors"
              aria-label="Back to Home"
              title="Back to Home"
            >
              <Home size={16} className="text-pink-500" />
              <span className="hidden sm:inline">Back to Home</span>
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-4 right-4 md:top-6 md:right-6 z-50 flex items-center gap-2.5"
            >
              <motion.button
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => launchPinkConfetti('medium')}
                className="glass-card px-3.5 py-2.5 rounded-full flex items-center gap-2 text-pink-600 font-semibold text-xs md:text-sm hover:bg-white/90 transition-colors"
                title="Launch Pink Confetti"
              >
                <PartyPopper size={16} className="text-pink-500" />
                <span className="hidden sm:inline">Birthday Sparkle</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                onClick={toggleAudio}
                className="glass-card px-3.5 py-2.5 rounded-full flex items-center gap-2 text-pink-600 font-semibold text-xs md:text-sm hover:bg-white/90 transition-colors"
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
              >
                {isPlaying ? (
                  <>
                    <Volume2 size={16} className="text-pink-500 animate-pulse" />
                    <span className="hidden sm:inline">Music On</span>
                  </>
                ) : (
                  <>
                    <VolumeX size={16} className="text-pink-400" />
                    <span className="hidden sm:inline">Music Paused</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Interface */}
      <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 sm:px-6 py-16 md:py-24">
        {!showContent ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, scale: 0.96 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { staggerChildren: 0.14, delayChildren: 0.2 },
              },
            }}
            className="text-center w-full max-w-3xl premium-glass px-6 py-12 sm:p-14 md:p-20 rounded-[2.5rem] md:rounded-[3rem] relative overflow-hidden"
          >
            {/* Corner Bow & Blossom Flourishes */}
            <div className="absolute top-5 left-6 text-2xl opacity-80 animate-float select-none">🎀</div>
            <div className="absolute top-5 right-6 text-2xl opacity-80 animate-float select-none">🌸</div>

            {/* Friend Birthday Badge */}
            <motion.div
              variants={{
                hidden: { y: -16, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 border border-pink-300/70 text-pink-600 text-xs font-bold tracking-[0.2em] uppercase mb-10 shadow-sm"
            >
              <Crown size={14} className="text-pink-500" />
              <span>Friend Birthday Edition</span>
              <Sparkles size={14} className="text-pink-500" />
            </motion.div>

            {/* Animated Stitch Cartoon Logo */}
            <motion.div
              variants={{
                hidden: { y: -24, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              className="mb-10 flex justify-center"
            >
              <StitchCartoonLogo />
            </motion.div>

            <motion.h1
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold pink-shine-text mb-6 tracking-tight leading-tight"
            >
              Happy Birthday {name}
            </motion.h1>

            <motion.div
              variants={{
                hidden: { y: 18, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              className="mb-12"
            >
              <p className="text-base sm:text-lg md:text-xl text-[#88325f] font-serif italic max-w-xl mx-auto leading-relaxed mb-5">
                &ldquo;Some people make every moment brighter just by being themselves — thank you for being that rare kind of friend.&rdquo;
              </p>
              <div className="flex items-center justify-center gap-3">
                <span className="w-12 h-0.5 rounded-full bg-pink-300" />
                <Star size={14} className="text-pink-400" fill="currentColor" />
                <span className="w-12 h-0.5 rounded-full bg-pink-300" />
              </div>
            </motion.div>

            <motion.div
              variants={{
                hidden: { y: 18, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleStart}
                className="group relative px-10 sm:px-12 py-4 sm:py-5 rounded-full overflow-hidden pink-pill-btn text-white transition-all duration-300"
              >
                <div className="relative flex items-center gap-3.5">
                  <Gift size={20} className="group-hover:rotate-12 transition-transform" />
                  <span className="font-bold tracking-[0.3em] text-xs sm:text-sm uppercase">
                    Open Surprise
                  </span>
                  <Sparkles size={18} className="group-hover:scale-125 transition-transform" />
                </div>
              </motion.button>
            </motion.div>

            {/* Password Section */}
            <AnimatePresence>
              {showPassword && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    x: shakeError ? [-10, 10, -8, 8, -4, 4, 0] : 0,
                  }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{ duration: 0.35 }}
                  className="mt-12 p-8 sm:p-10 glass-card rounded-3xl border-2 border-pink-200 max-w-sm mx-auto shadow-xl"
                >
                  <div className="inline-flex items-center gap-2 text-pink-500 text-xs font-bold uppercase tracking-widest mb-2">
                    <Music size={14} />
                    <span>Friend Check</span>
                  </div>
                  <h3 className="pink-text text-xl font-bold mb-2 font-serif tracking-wide">
                    Enter Secret Passcode 🎀
                  </h3>
                  <p className="text-xs text-[#7c3a5e] italic mb-5 leading-relaxed">
                    Hint: Something I always tell you to eat when you don&apos;t remember 🤫
                  </p>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && verifyPassword()}
                    placeholder="•••••••"
                    className="w-full bg-white/80 border-2 border-pink-200 rounded-2xl px-4 py-3 text-berry-900 placeholder-pink-300 focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-200/60 mb-5 text-center tracking-[0.55em] text-xl transition-all"
                    autoFocus
                  />
                  {error && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-rose-600 font-semibold text-xs mb-5 tracking-wide"
                    >
                      {error}
                    </motion.p>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={verifyPassword}
                    className="w-full py-3.5 rounded-2xl pink-pill-btn text-white font-bold tracking-[0.2em] text-sm uppercase transition-all"
                  >
                    Unlock Magic ✨
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="w-full max-w-5xl space-y-24 md:space-y-28 py-12 md:py-20 px-2 sm:px-4"
          >
            {/* Header Quote & Polaroid Gallery Section */}
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.8 }}
                className="glass-card glint-card rounded-[2.5rem] p-8 sm:p-12 text-center relative overflow-hidden"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-100 text-pink-600 text-xs font-bold tracking-[0.25em] uppercase mb-5">
                  <Crown size={14} />
                  <span>Happy Birthday, {name}</span>
                  <Crown size={14} />
                </div>
                <h2 className="pink-text text-xl sm:text-2xl md:text-3xl italic font-serif whitespace-pre-line leading-relaxed font-semibold">
                  {`"You’re not just any friend—you’re my forever friend and my favorite human.\nThank you for every laugh, every random rant, and every unforgettable memory we’ve shared.\nWishing you a year ahead as bright, joyful, and iconic as you are!\nHappy Birthday, Friend! 🎀🎂✨🌸"`}
                </h2>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <span className="w-20 h-0.5 rounded-full bg-pink-300/80" />
                  <Sparkles size={16} className="text-pink-400" />
                  <span className="w-20 h-0.5 rounded-full bg-pink-300/80" />
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.28 },
                  },
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 px-2 sm:px-4 mt-10"
              >
                <motion.div
                  variants={{
                    hidden: { y: 45, opacity: 0, rotate: -3 },
                    visible: { y: 0, opacity: 1, rotate: -1.5 },
                  }}
                  whileHover={{ scale: 1.03, y: -10, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className="group relative perspective-1000"
                >
                  <div className="washi-tape" />
                  <div className="absolute -inset-2 bg-pink-300/40 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="bg-white/95 p-4 pb-7 rounded-[2rem] border-2 border-pink-200/80 shadow-[0_20px_45px_rgba(236,72,153,0.18)] overflow-hidden relative z-10 glint-card">
                    <div className="overflow-hidden rounded-2xl">
                      <img
                        src={photo1}
                        alt="Friend Memories 1"
                        className="w-full h-[480px] sm:h-[560px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="pt-5 text-center">
                      <p className="font-handwritten text-2xl text-pink-600 font-bold">
                        Friend Energy & Big Smiles 🌸
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { y: 45, opacity: 0, rotate: 3 },
                    visible: { y: 0, opacity: 1, rotate: 1.5 },
                  }}
                  whileHover={{ scale: 1.03, y: -10, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className="group relative perspective-1000 md:mt-12"
                >
                  <div className="washi-tape" />
                  <div className="absolute -inset-2 bg-pink-300/40 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="bg-white/95 p-4 pb-7 rounded-[2rem] border-2 border-pink-200/80 shadow-[0_20px_45px_rgba(236,72,153,0.18)] overflow-hidden relative z-10 glint-card">
                    <div className="overflow-hidden rounded-2xl">
                      <img
                        src={photo2}
                        alt="Friend Memories 2"
                        className="w-full h-[480px] sm:h-[560px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="pt-5 text-center">
                      <p className="font-handwritten text-2xl text-pink-600 font-bold">
                        Friends Forever 🎀
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Interactive Friend Appreciation Jar */}
            <FriendNotesCard />

            {/* Memories Section */}
            <div className="py-6 relative">
              <div className="flex flex-col items-center mb-14 md:mb-20 text-center">
                <span className="px-4 py-1 rounded-full bg-pink-100 text-pink-600 text-xs font-bold tracking-[0.25em] uppercase mb-4">
                  Memory Lane 🎀
                </span>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold pink-shine-text mb-4">
                  Memories
                </h2>
                <p className="text-[#88325f] tracking-[0.25em] uppercase text-xs sm:text-sm font-semibold mb-5">
                  A trail of iconic friend moments ✨
                </p>
                <div className="max-w-xl mx-auto px-5 py-3.5 rounded-2xl bg-white/75 border border-pink-200/80 shadow-sm">
                  <p className="text-sm sm:text-base italic font-serif text-[#7c3a5e] leading-relaxed">
                    "From nervous freshers hall hellos to final year dreams — every picture holds a story only we truly understand."
                  </p>
                </div>
              </div>

              <div className="relative max-w-4xl mx-auto px-2 sm:px-4">
                <div className="timeline-line" />
                {memories.map((memory, index) => (
                  <MemoryItem
                    key={index}
                    memory={memory}
                    index={index}
                    onShowMemory={setSelectedMemoryIndex}
                  />
                ))}
              </div>
            </div>

            {/* Virtual Cake & Envelope Section */}
            <div className="py-10 flex flex-col items-center text-center">
              {!candlesBlown ? (
                <div className="space-y-6 glass-card px-8 sm:px-16 py-12 rounded-[2.5rem] max-w-xl w-full">
                  <h2 className="pink-text text-3xl sm:text-4xl font-bold">
                    Time for a Birthday Wish! 🕯️🎀
                  </h2>
                  <p className="text-[#7c3a5e] text-sm sm:text-base font-medium">
                    Close your eyes, make the biggest wish, and tap the cake!
                  </p>
                  <div className="flex justify-center">
                    <BirthdayCake onBlow={handleBlowCandles} />
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-4xl mx-auto mt-8 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {!envelopeOpen ? (
                      <motion.div
                        key="arriving"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="glass-card px-10 py-8 rounded-full flex items-center gap-3 my-16"
                      >
                        <Sparkles className="text-pink-500 animate-spin-slow" size={22} />
                        <h3 className="pink-text text-xl sm:text-2xl font-bold italic">
                          A friend&apos;s birthday note is arriving for you...
                        </h3>
                        <Crown className="text-pink-500 animate-bounce" size={22} />
                      </motion.div>
                    ) : !letterRevealed ? (
                      <motion.div
                        key="envelope-opening"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.45 }}
                        className="relative w-full py-12"
                      >
                        {/* Envelope Animation */}
                        <div className="relative w-full max-w-2xl mx-auto aspect-[4/3] perspective-1000">
                          {/* Envelope Back */}
                          <motion.div
                            initial={{ y: 90, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.7 }}
                            className="envelope-layer envelope-back h-full w-full"
                          />

                          {/* Peeking Letter Card */}
                          <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: -70, opacity: 1, scale: 0.94 }}
                            transition={{ duration: 0.9, ease: 'easeInOut' }}
                            className="absolute left-4 right-4 top-8 h-3/4 z-10"
                          >
                            <div className="letter-content h-full flex flex-col items-center justify-center">
                              <div className="flex items-center justify-center gap-2 mb-3">
                                <span className="text-xl">🎀</span>
                                <MessageCircle size={28} className="text-pink-500" />
                                <span className="text-xl">🎀</span>
                              </div>
                              <p className="font-handwritten text-xl sm:text-2xl text-pink-600 italic">
                                Opening your birthday letter...
                              </p>
                            </div>
                          </motion.div>

                          {/* Envelope Front */}
                          <motion.div
                            initial={{ y: 90, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.7 }}
                            className="envelope-layer envelope-front h-full w-full"
                          />

                          {/* Envelope Flap & Pink Crown Wax Seal */}
                          <motion.div
                            initial={{ y: 90, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="envelope-layer envelope-flap h-1/2 w-full open"
                          >
                            <div className="envelope-seal opacity-0">
                              <Crown size={22} className="text-white" />
                            </div>
                          </motion.div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="revealed-letter"
                        initial={{ opacity: 0, y: 36, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                        className="relative w-full max-w-3xl mx-auto pb-10"
                      >
                        <AnimatedBirthdayLetter message={message} onBack={handleCloseLetter} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </section>

      {/* Pink Wave Visualizer Footer */}
      {showContent && isPlaying && !selectedMemory && (
        <div className="fixed bottom-0 left-0 right-0 flex items-end justify-center gap-1.5 h-14 z-40 pointer-events-none pb-2">
          {audioBars.map((bar) => (
            <motion.div
              key={bar.id}
              animate={{ height: [6, bar.peak, 6] }}
              transition={{
                repeat: Infinity,
                duration: bar.duration,
                delay: bar.id * 0.02,
                ease: 'easeInOut',
              }}
              className="w-1.5 bg-gradient-to-t from-pink-500/45 to-rose-300/70 rounded-full"
            />
          ))}
        </div>
      )}

      {/* Scrollable Full-Viewport Memory Modal (Portaled to body) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedMemory && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[120] overflow-y-auto bg-pink-950/65 backdrop-blur-xl"
                onClick={() => setSelectedMemoryIndex(null)}
              >
                <div className="min-h-full flex items-center justify-center p-3 sm:p-6 md:p-10">
                  <motion.div
                    initial={{ scale: 0.92, opacity: 0, y: 16 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.92, opacity: 0, y: 16 }}
                    transition={{ duration: 0.25 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-3xl w-full bg-white/95 border-2 border-pink-200 p-4 sm:p-6 rounded-3xl shadow-[0_25px_70px_rgba(236,72,153,0.4)] my-4"
                  >
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-rose-400 text-white px-4 py-1 rounded-full font-semibold text-xs tracking-wider shadow-sm">
                        <Sparkles size={12} />
                        <span>{selectedMemory.date}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedMemoryIndex(null)}
                        className="bg-pink-500 hover:bg-pink-600 p-2 rounded-full text-white shadow-md transition-all active:scale-90"
                        aria-label="Close photo modal"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <div className="w-full rounded-2xl bg-pink-50/90 border border-pink-100 p-2 flex items-center justify-center">
                      <img
                        src={selectedMemory.image}
                        alt={selectedMemory.title}
                        className="w-full h-auto max-h-[50vh] sm:max-h-[55vh] object-contain rounded-xl"
                      />
                    </div>

                    <div className="pt-5 pb-2 px-1 sm:px-3 text-center space-y-3">
                      <h2 className="pink-text font-serif font-bold text-2xl sm:text-3xl tracking-tight leading-snug">
                        {selectedMemory.title}
                      </h2>
                      <p className="text-[#5c2142] font-medium text-base sm:text-lg leading-relaxed">
                        {selectedMemory.description} ✨🎀
                      </p>

                      {selectedMemory.quote && (
                        <div className="max-w-2xl mx-auto rounded-2xl bg-pink-50/90 border border-pink-200 px-4 sm:px-6 py-3.5 text-center">
                          <p className="text-sm sm:text-base italic font-serif text-[#7c3a5e] leading-relaxed">
                            “{selectedMemory.quote}”
                          </p>
                        </div>
                      )}

                      <div className="pt-3 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedMemoryIndex(
                              (selectedMemoryIndex - 1 + memories.length) % memories.length
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 font-semibold text-xs sm:text-sm transition-colors"
                        >
                          <ChevronLeft size={16} />
                          <span>Previous</span>
                        </button>

                        <span className="text-xs font-semibold text-pink-500 tracking-wider uppercase">
                          {selectedMemoryIndex + 1} / {memories.length}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedMemoryIndex((selectedMemoryIndex + 1) % memories.length)
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 font-semibold text-xs sm:text-sm transition-colors"
                        >
                          <span>Next</span>
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default App;
