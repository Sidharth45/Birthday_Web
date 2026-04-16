import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Music, RefreshCw, Sparkles, Star, Camera, 
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Images
import photo1 from './assets/photo1.jpeg';
import photo2 from './assets/photo2.jpeg';
import birthdaySong from './assets/Audio.mpeg';
import goldenRose from './assets/golden_rose.png';
import evogenPic from './assets/WhatsApp Image 2026-04-14 at 12.29.44 PM.jpeg';

const timelineEvents = [
  { date: "Jan 10", title: "The Day We Met", description: "The stars aligned and our beautiful journey began." },
  { date: "Jan 12", title: "The First Text", description: "A simple ping that turned into endless conversations." },
  { date: "Jan 22", title: "The First Call", description: "Hours felt like minutes as we shared our worlds." },
  { date: "July 8", title: "Evogen Event", description: "That first picture together... a memory frozen in gold.", image: evogenPic },
  { date: "Today", title: "Your Big Day", description: "Celebrating the most irreplaceable soul in my life." }
];

const TimelineItem = ({ event, index, onShowImage }) => {
  const isEven = index % 2 === 0;
  
  return (
    <div className="relative mb-24 md:mb-32">
      <div className="timeline-node top-0" />
      <motion.div 
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`flex w-full ${isEven ? 'justify-end md:pr-[55%]' : 'justify-start md:pl-[55%]'}`}
      >
        <div className="glass-card p-8 rounded-3xl max-w-md w-full relative group hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-all">
          <div className="absolute -top-4 -left-4 bg-royal-gold text-midnight px-4 py-1 rounded-full font-bold text-sm shadow-lg">
            {event.date}
          </div>
          <h3 className="text-2xl font-serif gold-text mb-3">{event.title}</h3>
          <p className="text-gray-400 font-light leading-relaxed mb-4">{event.description}</p>
          
          {event.image && (
            <button 
              onClick={() => onShowImage(event.image)}
              className="text-royal-gold font-medium hover:underline flex items-center gap-2 group/link"
            >
              See Magic Moment 
              <Camera size={16} className="group-hover/link:scale-110 transition-transform" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const FireflyTrail = ({ delay }) => {
  const size = 2 + Math.random() * 4;
  
  return (
    <motion.div
      initial={{ y: "110vh", x: Math.random() * 100 + "vw", scale: 0, opacity: 0 }}
      animate={{ 
        y: "-10vh", 
        scale: [0, 1.5, 0], 
        opacity: [0, 0.8, 0],
        x: [null, (Math.random() - 0.5) * 100 + "px", (Math.random() - 0.5) * 50 + "px"]
      }}
      transition={{ 
        duration: 20 + Math.random() * 15, 
        delay, 
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="fixed pointer-events-none z-0"
    >
      <div 
        style={{ 
          width: size, 
          height: size, 
          backgroundColor: '#d4af37', 
          borderRadius: '50%',
          boxShadow: '0 0 15px #d4af37, 0 0 30px #f59e0b'
        }} 
      />
    </motion.div>
  );
};

const TypewriterText = ({ text, delay = 0 }) => {
  const characters = Array.from(text);
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: { transition: { staggerChildren: 0.03, delayChildren: delay } }
      }}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0 }
          }}
        >
          {char === "\n" ? <br /> : char}
        </motion.span>
      ))}
    </motion.span>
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
  const [selectedTimelineImage, setSelectedTimelineImage] = useState(null);
  const audioRef = useRef(null);
  
  const searchParams = new URLSearchParams(window.location.search);
  const name = searchParams.get('name') || "Vaishu";
  const message = searchParams.get('message') || "Happy Birthday Vaishu❤️\n\nYou’re not just someone special… you’re the one my heart keeps choosing, again and again, without even asking me. There’s something about you that feels like home and chaos at the same time… and honestly, I don’t ever want to escape it.\n\nI act normal around you, but the truth is—you mean way more to me than I let you see. You’ve got this hold on my heart that I secretly love… maybe a little too much 😌\n\nI’m really lucky you’re mine in some way… and I wouldn’t mind if one day, you were mine in every way 💫";

  useEffect(() => {
    if (showContent) {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#d4af37', '#f59e0b', '#b76e79', '#ffffff']
      });
    }
  }, [showContent]);

  const handleStart = () => {
    setShowPassword(true);
  };

  const verifyPassword = () => {
    if (password === 'Vaishu') {
      setShowContent(true);
      setIsPlaying(true);
      setShowPassword(false);
      setError('');
      if (audioRef.current) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      }
    } else {
      setError('Incorrect Password. Hint: It\'s your name 🤫');
      setPassword('');
    }
  };

  const handleBlowCandles = () => {
    setCandlesBlown(true);
    
    // Initial blast
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#d4af37', '#f59e0b', '#ffffff', '#b76e79']
    });

    // Secondary sparkle burst
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#d4af37', '#ffffff']
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#d4af37', '#ffffff']
      });
    }, 400);
    
    // Step-by-step reveal
    setTimeout(() => {
      setEnvelopeOpen(true);
    }, 1500);

    setTimeout(() => {
      setLetterRevealed(true);
    }, 3500); // Slightly more delay for preciousness
  };

  const handleBackToHome = () => {
    setCandlesBlown(false);
    setEnvelopeOpen(false);
    setLetterRevealed(false);
    setShowContent(false);
    setShowPassword(false);
    setPassword('');
    setError('');
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-animate">
      {/* Audio Setup */}
      <audio ref={audioRef} src={birthdaySong} loop />

      {/* Aurora & Firefly Background */}
      <div className="aurora-glow" />
      {[...Array(30)].map((_, i) => (
        <FireflyTrail key={i} delay={i * 1.5} />
      ))}

      {/* Main Content Interface */}
      <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-6 py-24">
        {!showContent ? (
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1,
                transition: { staggerChildren: 0.15, delayChildren: 0.3 }
              }
            }}
            className="text-center w-full max-w-3xl premium-glass p-16 md:p-24 rounded-[3rem] relative"
          >
            <motion.div
              variants={{
                hidden: { y: -30, opacity: 0 },
                visible: { y: 0, opacity: 1 }
              }}
              className="mb-16 flex justify-center"
            >
              <div className="relative group gold-border-fringe">
                <div className="bg-white/5 backdrop-blur-3xl p-1 rounded-full border border-white/10 shadow-[0_0_40px_rgba(212,175,55,0.2)] transition-all overflow-hidden relative">
                  <img 
                    src={goldenRose} 
                    alt="Precious Rose" 
                    className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-full drop-shadow-[0_0_20px_rgba(212,175,55,0.5)] scale-110 group-hover:scale-115 transition-transform duration-1000" 
                  />
                  <motion.div 
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="absolute inset-0 bg-royal-gold/10"
                  />
                </div>
              </div>
            </motion.div>
            
            <motion.h1 
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 }
              }}
              className="text-5xl md:text-7xl font-serif gold-shine-text mb-8 tracking-tight"
            >
              Happy Birthday {name}
            </motion.h1>
            
            <motion.div
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 }
              }}
              className="mb-20"
            >
              <p className="text-lg md:text-xl text-gray-400 font-light tracking-[0.3em] uppercase mb-4">
                A Digital Keepsake
              </p>
              <div className="w-16 h-px bg-royal-gold/30 mx-auto"></div>
            </motion.div>
            
            <motion.div
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 }
              }}
            >
              <motion.button
                onClick={handleStart}
                className="group relative px-12 py-5 rounded-full overflow-hidden transition-all duration-500"
              >
                <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors"></div>
                <div className="absolute inset-0 border border-royal-gold/20 group-hover:border-royal-gold/40 rounded-full transition-colors"></div>
                <div className="relative flex items-center gap-4 text-royal-gold">
                  <Music size={20} className="group-hover:rotate-12 transition-transform" />
                  <span className="font-medium tracking-[0.4em] text-sm uppercase">Enter Surprise</span>
                </div>
              </motion.button>
            </motion.div>

            {/* Password Section */}
            <AnimatePresence>
              {showPassword && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mt-16 p-10 glass-card rounded-2xl border border-royal-gold/20 max-w-sm mx-auto"
                >
                  <h3 className="gold-text text-lg mb-8 font-serif tracking-widest uppercase opacity-80">Identify Yourself</h3>
                  <input 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && verifyPassword()}
                    placeholder="..."
                    className="w-full bg-white/5 border-b border-royal-gold/30 px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-royal-gold mb-8 text-center tracking-[1em] text-2xl"
                    autoFocus
                  />
                  {error && <p className="text-rose-gold/80 text-xs mb-8 tracking-wider">{error}</p>}
                  <button 
                    onClick={verifyPassword}
                    className="w-full py-4 rounded-lg border border-royal-gold text-royal-gold font-bold hover:bg-royal-gold hover:text-midnight transition-all tracking-[0.2em] text-sm uppercase"
                  >
                    Confirm
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-5xl space-y-32 py-24 px-4"
          >

            {/* Gallery Section */}
            <div className="space-y-12">
              <div className="flex flex-col items-center gap-4 text-center">
                <h2 className="gold-text text-xl md:text-2xl italic font-serif whitespace-pre-line leading-relaxed">
                  "You’re not just my friend, you’re my favorite person.
I hope this year brings you all the joy, love, and happiness you truly deserve.
Wishing you a year ahead filled with as much happiness as you bring to everyone around you.
Happy Birthday! 💖🎂✨👫"
                </h2>
                <div className="w-40 h-px bg-white/20"></div>
              </div>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { 
                    opacity: 1,
                    transition: { staggerChildren: 0.3 }
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4 mt-12"
              >
                <motion.div 
                  variants={{
                    hidden: { y: 50, opacity: 0, rotate: -2 },
                    visible: { y: 0, opacity: 1, rotate: 0 }
                  }}
                  whileHover={{ scale: 1.03, y: -10 }}
                  className="group relative perspective-1000"
                >
                  <div className="absolute inset-0 bg-royal-gold/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="glass-card p-3 rounded-3xl overflow-hidden relative z-10 glint-card">
                    <img src={photo1} alt="Memories 1" className="w-full h-[600px] object-cover rounded-2xl hover:scale-105 transition-all duration-700" />
                  </div>
                </motion.div>
                
                <motion.div 
                  variants={{
                    hidden: { y: 50, opacity: 0, rotate: 2 },
                    visible: { y: 0, opacity: 1, rotate: 0 }
                  }}
                  whileHover={{ scale: 1.03, y: -10 }}
                  className="group relative perspective-1000 md:mt-12"
                >
                  <div className="absolute inset-0 bg-royal-gold/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="glass-card p-3 rounded-3xl overflow-hidden relative z-10 glint-card">
                    <img src={photo2} alt="Memories 2" className="w-full h-[600px] object-cover rounded-2xl hover:scale-105 transition-all duration-700" />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Timeline Section */}
            <div className="py-20 relative">
              <div className="flex flex-col items-center mb-24 text-center">
                <h2 className="text-5xl md:text-6xl font-serif gold-shine-text mb-6">Our Journey</h2>
                <p className="text-gray-400 tracking-[0.3em] uppercase text-sm">A trail of precious moments ✨</p>
              </div>
              
              <div className="relative max-w-4xl mx-auto px-4">
                <div className="timeline-line" />
                {timelineEvents.map((event, index) => (
                  <TimelineItem 
                    key={index} 
                    event={event} 
                    index={index} 
                    onShowImage={setSelectedTimelineImage} 
                  />
                ))}
              </div>
            </div>

            {/* Image Modal */}
            <AnimatePresence>
              {selectedTimelineImage && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
                >
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-midnight/95 backdrop-blur-2xl"
                    onClick={() => setSelectedTimelineImage(null)}
                  />
                  
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, rotate: -2 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.9, opacity: 0, rotate: 2 }}
                    className="relative max-w-5xl w-full z-10 glass-card p-3 rounded-2xl md:rounded-[2rem] overflow-hidden"
                  >
                    <button 
                      onClick={() => setSelectedTimelineImage(null)}
                      className="absolute top-6 right-6 z-20 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white backdrop-blur-md transition-all active:scale-90"
                    >
                      <RefreshCw size={24} className="rotate-45" /> {/* Close Icon Simulation */}
                    </button>
                    
                    <img 
                      src={selectedTimelineImage} 
                      alt="Special Moment" 
                      className="w-full h-auto max-h-[85vh] object-contain rounded-xl md:rounded-[1.5rem]" 
                    />
                    
                    <div className="p-6 text-center">
                      <h2 className="text-royal-gold font-serif text-3xl mb-4 tracking-tight">Our First Picture (Evogen Event)</h2>
                      <p className="text-gray-400 font-light italic text-lg tracking-widest">A Precious Memory Captured Forever ✨</p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Virtual Cake & Envelope Section */}
            <div className="py-20 flex flex-col items-center text-center">
              {!candlesBlown ? (
                <div className="space-y-10">
                  <h2 className="gold-text text-3xl">Time for a Birthday Wish! 🕯️</h2>
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    onClick={handleBlowCandles}
                    className="cursor-pointer flex flex-col items-center gap-4"
                  >
                    <div className="text-9xl animate-bounce">🎂</div>
                    <div className="flex gap-2">
                      {[...Array(3)].map((_, i) => (
                        <motion.div key={i} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, delay: i*0.2 }} className="text-3xl">🔥</motion.div>
                      ))}
                    </div>
                    <span className="text-royal-gold mt-6 font-serif tracking-widest animate-pulse uppercase text-sm">Tap to Blow Out Candles</span>
                  </motion.div>
                </div>
              ) : (
                <div className="w-full max-w-4xl mx-auto mt-20 min-h-[600px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {!envelopeOpen ? (
                      <motion.h3 
                        key="arriving"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="gold-text text-2xl italic"
                      >
                        A special message is arriving... ✨
                      </motion.h3>
                    ) : (
                      <motion.div 
                        key="reveal-container"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="relative w-full"
                      >
                        {/* Envelope & Letter Group */}
                        <div className="relative w-full max-w-2xl mx-auto aspect-[4/3] perspective-1000">
                          {/* Envelope Back */}
                          <motion.div 
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ 
                              y: 0, 
                              opacity: letterRevealed ? 0 : 1, 
                              scale: letterRevealed ? 0.8 : 1,
                              rotate: !envelopeOpen ? [0, -1, 1, -1, 0] : 0
                            }}
                            transition={{ 
                              y: { duration: 0.8 },
                              rotate: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                            }}
                            className="envelope-layer envelope-back h-full w-full"
                          ></motion.div>
                          
                          {/* The Letter (Message Card) */}
                          <motion.div 
                            initial={{ y: 0, opacity: 0 }}
                            animate={{ 
                              y: letterRevealed ? -120 : (envelopeOpen ? -150 : 0), 
                              opacity: 1,
                              scale: letterRevealed ? 1 : 0.9,
                              rotateX: letterRevealed ? 0 : 5,
                              zIndex: letterRevealed ? 50 : 10
                            }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                            className="absolute left-4 right-4 top-1/2 -translate-y-1/2"
                          >
                            <div className={`letter-content ${letterRevealed ? 'shadow-[0_0_50px_rgba(212,175,55,0.2)]' : ''}`}>
                              <MessageCircle size={32} className="mx-auto mb-6 text-royal-gold" />
                              <p className="text-lg md:text-2xl font-handwritten leading-relaxed text-white italic whitespace-pre-line transition-all duration-700">
                                <TypewriterText text={`"${message}"`} delay={1.5} />
                              </p>
                              {letterRevealed && (
                                <motion.div 
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  className="mt-8 flex justify-center gap-2"
                                >
                                  <Sparkles className="text-royal-gold animate-pulse" size={20} />
                                  <Heart className="text-rose-gold animate-bounce" size={20} fill="currentColor" />
                                  <Sparkles className="text-royal-gold animate-pulse" size={20} />
                                </motion.div>
                              )}
                            </div>
                          </motion.div>

                          {/* Envelope Front */}
                          <motion.div 
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ 
                              y: 0, 
                              opacity: letterRevealed ? 0 : 1, 
                              scale: letterRevealed ? 0.8 : 1,
                              rotate: !envelopeOpen ? [0, -1, 1, -1, 0] : 0
                            }}
                            transition={{ 
                              y: { duration: 0.8 },
                              rotate: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                            }}
                            className="envelope-layer envelope-front h-full w-full"
                          ></motion.div>

                          {/* Envelope Flap & Seal */}
                          <motion.div 
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ 
                              y: 0, 
                              opacity: letterRevealed ? 0 : 1 
                            }}
                            className={`envelope-layer envelope-flap h-1/2 w-full ${envelopeOpen ? 'open' : ''}`}
                          >
                            {!envelopeOpen && (
                              <div className="envelope-seal">
                                <Heart size={20} className="text-white" fill="white" />
                              </div>
                            )}
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Final Footer Section */}
            <div className="text-center space-y-12 pb-20">
              <div className="flex justify-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
                  onClick={handleBackToHome}
                  className="glass-card px-10 py-4 rounded-full flex items-center justify-center gap-3 text-royal-gold border-royal-gold/30 hover:bg-white/10"
                >
                  <RefreshCw size={24} className={candlesBlown ? "animate-spin-slow" : ""} />
                  <span className="font-bold tracking-wider">BACK TO HOME</span>
                </motion.button>
              </div>
              <p className="mt-20 text-gray-700 font-light tracking-[0.5em] text-xs">EST. 2026 • BIRTHDAY CELEBRATION</p>
            </div>
          </motion.div>
        )}
      </section>

      {/* Wave Visualizer Footer */}
      {showContent && isPlaying && (
        <div className="fixed bottom-0 left-0 right-0 flex items-end justify-center gap-1.5 h-16 z-50 pointer-events-none pb-2">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: [5, 30 + Math.random() * 40, 5] }}
              transition={{ repeat: Infinity, duration: 0.6 + Math.random()*0.4, delay: i * 0.02 }}
              className="w-1 bg-royal-gold/30 rounded-full"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
