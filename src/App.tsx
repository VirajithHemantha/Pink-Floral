import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Sparkles, MapPin, Clock, Send, ChevronDown } from "lucide-react";

const INVITATION = {
  couple: {
    bride: "Bhagya",
    groom: "Duminda",
    brideFull: "Bhagya Rangani Rupasinghe",
    groomFull: "Duminda Sandaruwan Perera",
    brideParents: "Sanath Rupasinghe & Asha Rupasinghe",
    groomParents: "N. P. Senarathna Perera & N. K. Lalitha Padmini",
  },
  date: {
    displayLong: "Thursday, 11 February 2027",
    countdownTarget: "February 11, 2027 09:40:00",
  },
  time: {
    ceremony: "09:40 AM",
    reception: "10:00 AM",
  },
  venue: {
    name: "Tangerine Beach Hotel",
    city: "Kalutara",
    mapQuery: "Tangerine Beach Hotel Kalutara",
    googleMapsLink: "https://www.google.com/maps/dir//tangerine+beach/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x3ae237a6be2bd635:0x70a4aafea56ba1f3?sa=X&ved=1t:155782&ictx=111",
  },
} as const;

const backgroundMusic = "/01-Alex_Warren_-_Ordinary_(Wedding_version).mp3";
const googleScriptUrl = "https://script.google.com/macros/s/AKfycbw8FvW4NAMwC3UbErr9mpeazi7oTZk80G9-IRx6vlp8Gg9eunYwFwQ8Q9-eY3SIAG0k/exec";

const publicImagePath = (fileName: string) => `/images/${fileName.replaceAll(" ", "%20")}`;

const HERO_FRAME_IMAGE = publicImagePath("hero-frame.webp");
const COUPLE_IMAGE = publicImagePath("couple-silhouette.webp"); // cut out of "1 (4).jpg"
const OPENING_IMAGE = publicImagePath("rose-archway.webp");
const BUTTERFLY_IMAGE = publicImagePath("butterfly-pink.webp");

// One landscape photo, then six portraits, so the grid closes evenly on every screen.
const GALLERY = [
  { src: publicImagePath("gallery/1.webp"), wide: true },
  { src: publicImagePath("gallery/2.webp"), wide: false },
  { src: publicImagePath("gallery/3.webp"), wide: false },
  { src: publicImagePath("gallery/4.webp"), wide: false },
  { src: publicImagePath("gallery/5.webp"), wide: false },
  { src: publicImagePath("gallery/6.webp"), wide: false },
  { src: publicImagePath("gallery/7.webp"), wide: false },
];

function FloatingPetals() {
  const [isLowPowerMode, setIsLowPowerMode] = useState(false);
  const [petals, setPetals] = useState<Array<{
    id: number;
    x: number;
    size: number;
    rotation: number;
    duration: number;
    delay: number;
    color: string;
    drift: number;
  }>>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    setIsLowPowerMode(reduceMotion || isMobile);

    if (reduceMotion) {
      setPetals([]);
      return;
    }

    const colors = ["#ffd1dc", "#ffd1dc", "#f687b3", "#cf4a78", "#ffb7c5"];
    const petalCount = isMobile ? 10 : 18;
    const newPetals = Array.from({ length: petalCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 9 + 10,
      rotation: Math.random() * 360,
      duration: Math.random() * 11 + 16,
      delay: Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      drift: Math.random() * 24 - 12,
    }));

    setPetals(newPetals);
  }, []);

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden z-40 ${isLowPowerMode ? "opacity-70" : ""}`}>
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute drop-shadow-[0_2px_10px_rgba(213,63,140,0.3)]"
          style={{ color: petal.color }}
          initial={{
            x: `${petal.x}vw`,
            y: "-10vh",
            rotate: petal.rotation,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            x: `${petal.x + petal.drift}vw`,
            rotate: petal.rotation + (isLowPowerMode ? 360 : 720),
            opacity: [0, 0.9, 0.8, 0],
          }}
          transition={{
            duration: isLowPowerMode ? petal.duration * 1.2 : petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="drop-shadow-sm"
          >
            <path d="M12 2C6 5 3 11 6 17c2 4 5 5 6 5s4-1 6-5c3-6 0-12-6-15Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/** A pink butterfly whose wings fold while it drifts. Size and position come from className. */
function Butterfly({ className, delay = 0, tilt = 0 }: { className: string; delay?: number; tilt?: number }) {
  const wing = { backgroundImage: `url("${BUTTERFLY_IMAGE}")`, animationDelay: `${-delay}s` };
  return (
    <div className={`butterfly ${className}`} style={{ animationDelay: `${-delay * 3}s` }} aria-hidden="true">
      <div className="butterfly-body" style={{ rotate: `${tilt}deg` }}>
        <div className="butterfly-wing butterfly-wing-left" style={wing} />
        <div className="butterfly-wing butterfly-wing-right" style={wing} />
      </div>
    </div>
  );
}

/** Gold ornament: a scrolled flourish, or a straight rule with a small centre motif. */
function GoldOrnament({ variant, className }: { variant: "flourish" | "rule"; className: string }) {
  return (
    <svg viewBox="0 0 370 60" fill="none" stroke="#c0893a" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M185 4c3 14 6 20 15 26-9 6-12 12-15 26-3-14-6-20-15-26 9-6 12-12 15-26Z" fill="#dba955" strokeWidth="1" />
      {variant === "flourish" ? (
        <>
          <path d="M168 32c-12 14-30 12-30 1 0-8 11-9 13-2M160 36C120 40 98 14 52 14 24 14 6 26 8 36c1 6 9 5 8 0" />
          <path d="M202 32c12 14 30 12 30 1 0-8-11-9-13-2M210 36c40 4 62-22 108-22 28 0 46 12 44 22-1 6-9 5-8 0" />
        </>
      ) : (
        <>
          <path d="M2 30h98M168 30c-8-13-26-13-30 0 4 13 22 13 30 0ZM138 30c-10-9-24-9-36 0 12 9 26 9 36 0Z" />
          <path d="M368 30h-98M202 30c8-13 26-13 30 0-4 13-22 13-30 0ZM232 30c10-9 24-9 36 0-12 9-26 9-36 0Z" />
        </>
      )}
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero">
      {/* Soft copy of the frame fills the sides on wide screens */}
      <img src={HERO_FRAME_IMAGE} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl" />
      <div className="absolute inset-0 bg-[#fbdfe6]/60" />

      <div className="hero-panel">
        <div className="hero-frame" style={{ borderImageSource: `url("${HERO_FRAME_IMAGE}")` }} />
        <img src={COUPLE_IMAGE} alt="" className="hero-couple" />

        <Butterfly className="left-[8%] top-[9%] w-[15cqw]" delay={0.5} tilt={-20} />
        <Butterfly className="right-[6%] top-[75%] w-[10cqw]" delay={1.3} tilt={26} />

        <div className="hero-text">
          <h1 className="hero-names">
            {INVITATION.couple.bride}
            <span className="hero-ampersand">
              <span>&amp;</span>
            </span>
            {INVITATION.couple.groom}
          </h1>
          <GoldOrnament variant="flourish" className="mt-[4cqw] w-[40cqw]" />
          <p className="mt-[4cqw] whitespace-nowrap font-cinzel text-[3.8cqw] font-bold uppercase tracking-[0.06em] text-[#6e1f3f]">
            {INVITATION.date.displayLong}
          </p>
          <GoldOrnament variant="rule" className="mt-[1cqw] w-[51cqw]" />
          <a href="#details" className="hero-button">
            View Details
            <ChevronDown className="h-[1.3em] w-[1.3em]" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#ffe9ef] px-4 py-20 md:px-8 md:py-28">
      <Butterfly className="right-[8%] top-10 w-14 md:right-[24%] md:top-20 md:w-24" delay={1.1} tilt={24} />
      <h2 className="mb-10 text-center font-playball text-5xl text-[#a8325e] md:mb-14 md:text-7xl">Our Gallery</h2>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {GALLERY.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Enlarge photo ${i + 1} of ${GALLERY.length}`}
            onClick={() => {
              setSelected(photo.src);
              dialogRef.current?.showModal();
            }}
            className={`group overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_14px_34px_-18px_rgba(168,50,94,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8325e] ${photo.wide ? "col-span-2 aspect-[3/2] md:aspect-auto" : "aspect-[2/3]"}`}
          >
            <img
              src={photo.src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Enlarged photo"
        onClick={() => dialogRef.current?.close()}
        className="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-[#4a1229]/85"
      >
        {selected && <img src={selected} alt="" className="max-h-[86svh] max-w-[92vw] rounded-xl" />}
        <button
          type="button"
          autoFocus
          className="mx-auto mt-3 block rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#a8325e]"
        >
          Close
        </button>
      </dialog>
    </section>
  );
}

function CountdownTimer({ isDark = false }: { isDark?: boolean }) {
  const targetDate = new Date(INVITATION.date.countdownTarget).getTime();
  const [timeLeft, setTimeLeft] = useState(targetDate - Date.now());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  const stats = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="flex flex-wrap gap-2 sm:gap-4 md:gap-8 justify-center w-full max-w-4xl mx-auto mt-8 md:mt-16 z-20 px-2">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="relative group"
        >
          {/* Ornamental Frame container */}
          <div className={`relative w-[4.5rem] h-[6.5rem] sm:w-20 sm:h-28 md:w-32 md:h-44 rounded-t-full shadow-[0_15px_35px_-10px_rgba(0,0,0,0.15)] border flex flex-col items-center justify-center overflow-hidden transition-all duration-700 group-hover:-translate-y-3 ${isDark ? "bg-[#a8325e] border-white/20" : "bg-white border-theme-100/60"
            }`}>
            <div className={`absolute inset-1.5 sm:inset-2 md:inset-3 border-[0.5px] rounded-t-full pointer-events-none ${isDark ? "border-white/30" : "border-theme-300/50"
              }`} />

            {/* The Number */}
            <span className={`text-2xl sm:text-3xl md:text-5xl font-playball leading-none relative z-10 drop-shadow-sm mt-3 sm:mt-4 md:mt-6 transition-transform duration-500 group-hover:scale-110 ${isDark ? "text-white" : "text-theme-800"
              }`}>
              {Math.max(0, stat.value).toString().padStart(2, '0')}
            </span>

            {/* The Label */}
            <div className="w-full flex justify-center mt-2 sm:mt-3 md:mt-6 mb-1 sm:mb-2 relative z-10">
              <span className={`text-[9px] md:text-xs uppercase tracking-[0.05em] md:tracking-[0.15em] font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border shadow-sm whitespace-nowrap ${isDark ? "bg-white/10 text-white border-white/20" : "bg-stone-50 text-stone-500 border-theme-100/50"
                }`}>
                {stat.label}
              </span>
            </div>

            {/* Bottom decoration */}
            <div className={`absolute bottom-2 sm:bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 w-[3px] h-[3px] sm:w-1 sm:h-1 md:w-1.5 md:h-1.5 rotate-45 ${isDark ? "bg-white/40" : "bg-theme-300"
              }`} />
          </div>
        </div>
      ))}
    </div>
  );
}


export default function WeddingInvitation() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rsvpForm, setRsvpForm] = useState({
    name: "",
    guests: "1",
  });
  const [wishForm, setWishForm] = useState({
    name: "",
    message: "",
  });
  const [rsvpStatus, setRsvpStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [wishStatus, setWishStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const introVideoRef = React.useRef<HTMLVideoElement>(null);

  const submitToGoogleSheet = async (payload: Record<string, string>) => {
    if (!googleScriptUrl) {
      throw new Error("Google Script URL is not configured");
    }

    const response = await fetch(googleScriptUrl, {
      method: "POST",
      body: new URLSearchParams(payload),
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }
  };

  const handleRsvpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!rsvpForm.name.trim()) {
      setRsvpStatus("error");
      return;
    }

    setRsvpStatus("sending");

    try {
      await submitToGoogleSheet({
        action: "rsvp",
        name: rsvpForm.name.trim(),
        guests: rsvpForm.guests,
        dietaryNotes: "",
      });
      setRsvpStatus("success");
      setRsvpForm({ name: "", guests: "1" });
    } catch {
      setRsvpStatus("error");
    }
  };

  const handleWishSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!wishForm.name.trim() || !wishForm.message.trim()) {
      setWishStatus("error");
      return;
    }

    setWishStatus("sending");

    try {
      await submitToGoogleSheet({
        action: "wish",
        name: wishForm.name.trim(),
        message: wishForm.message.trim(),
      });
      setWishStatus("success");
      setWishForm({ name: "", message: "" });
    } catch {
      setWishStatus("error");
    }
  };

  const openInvitation = () => {
    setHasStarted(true);
    const video = introVideoRef.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    // If the video cannot play, go straight to the invitation.
    video.play().catch(() => setIsOpened(true));
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const [hasAttemptedAutoplay, setHasAttemptedAutoplay] = useState(false);

  useEffect(() => {
    if (isOpened && !isPlaying && !hasAttemptedAutoplay && audioRef.current) {
      setHasAttemptedAutoplay(true);

      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          const playOnInteraction = () => {
            if (audioRef.current && !isPlaying) {
              audioRef.current
                .play()
                .then(() => {
                  setIsPlaying(true);
                  window.removeEventListener("click", playOnInteraction);
                })
                .catch(() => { });
            }
          };

          window.addEventListener("click", playOnInteraction);
        });
    }
  }, [isOpened, isPlaying, hasAttemptedAutoplay]);

  return (
    <MotionConfig reducedMotion="user">
    <main
      className={`h-[100dvh] w-full bg-[#fff5f7] transition-all duration-1000 ${isOpened ? "overflow-y-auto overflow-x-hidden" : "overflow-hidden flex items-center justify-center"
        } relative font-montserrat scroll-smooth`}
    >
      <FloatingPetals />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="video-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            className="fixed inset-0 z-[100] bg-[#ffd1dc] flex items-center justify-center overflow-hidden"
          >
            <video
              ref={introVideoRef}
              src="/intro_video.mp4#t=0.001"
              muted={!hasStarted}
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
              onEnded={() => setIsOpened(true)}
              onError={() => hasStarted && setIsOpened(true)}
            />

            {/* Opening page: tapping the button moves through the arch into the intro video */}
            <AnimatePresence>
              {!hasStarted && (
                <motion.div
                  key="opening-page"
                  exit={{ opacity: 0, scale: 1.8 }}
                  transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformOrigin: "50% 60%" }}
                  className="absolute inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#ffdfe7]"
                >
                  {/* Soft copy of the garden fills the sides on wide screens */}
                  <img src={OPENING_IMAGE} alt="" className="absolute inset-0 hidden h-full w-full scale-110 object-cover blur-2xl md:block" />
                  <div className="absolute inset-0 hidden bg-[#ffdfe7]/70 md:block" />
                  <img
                    src={OPENING_IMAGE}
                    alt=""
                    className="arch-image absolute inset-0 h-full w-full object-cover md:mx-auto md:w-auto"
                  />
                  <div className="pointer-events-none absolute inset-0 md:mx-auto md:aspect-[941/1672] md:h-full">
                    <Butterfly className="left-[43%] top-[28%] w-12 md:w-14" delay={0.3} tilt={-22} />
                    <Butterfly className="right-[20%] top-[81%] w-16 md:w-[4.5rem]" delay={0.9} tilt={18} />
                    <Butterfly className="left-[24%] top-[86%] w-10 md:w-12" delay={1.6} tilt={32} />
                  </div>
                  <div className="arch-glow relative mt-[14svh] flex flex-col items-center text-center">
                    <p className="font-cinzel text-xs font-bold uppercase tracking-[0.15em] text-[#6e1f3f] sm:text-sm">Wedding Invitation</p>
                    <h1 className="mt-[2.5svh] font-playball italic leading-none text-[#a8325e] text-[min(3.75rem,16vw,9svh)] md:text-[min(5rem,9.5svh)]">
                      {INVITATION.couple.bride}
                      <span className="my-[1svh] block text-[0.6em] text-[#cf4a78]">&</span>
                      {INVITATION.couple.groom}
                    </h1>
                    <button
                      type="button"
                      onClick={openInvitation}
                      className="mt-[4svh] whitespace-nowrap rounded-full bg-[#a8325e] px-6 py-4 font-cinzel text-xs font-bold uppercase tracking-[0.15em] text-white shadow-[0_12px_30px_-8px_rgba(110,31,63,0.6)] transition-colors hover:bg-[#7d2347] sm:px-9 sm:py-5 sm:text-sm"
                    >
                      Open Invitation
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {hasStarted && (
              <>
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => setIsOpened(true)}
                  className="absolute bottom-10 right-10 z-[110] px-8 py-3 bg-[#a8325e]/90 text-white text-xs uppercase tracking-[0.2em] rounded-full hover:bg-[#7d2347] transition-all font-bold"
                >
                  Skip Intro
                </motion.button>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="website-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="website-shell relative z-20 w-full"
          >
            {/* Sticky Return Button */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => {
                setHasStarted(false);
                setIsOpened(false);
              }}
              className="gold-pill fixed top-4 right-4 md:top-6 md:right-6 z-50 px-4 py-2 rounded-full text-[#6e1f3f] shadow-lg"
            >
              <div className="flex flex-col items-center">
                <div className="font-cinzel text-xs uppercase tracking-[0.08em] font-bold">Close</div>
              </div>
            </motion.button>

            <Hero />

            {/* Wedding Details Section */}
            <section id="details" className="relative pt-12 md:pt-20 pb-24 md:pb-32 w-full flex flex-col items-center bg-[#ffe9ef] overflow-hidden">

              {/* Ornate Frame Border Overlay */}
              <div className="absolute inset-4 md:inset-8 border-[1.5px] border-[#cf4a78]/30 pointer-events-none z-10" />
              <div className="absolute inset-5 md:inset-10 border-[0.5px] border-[#cf4a78]/20 pointer-events-none z-10" />

              <div className="max-w-[1100px] w-full flex flex-col items-center text-center relative z-20 px-6">
                <div
                  className="flex flex-col items-center mb-16 space-y-6"
                >
                  <div className="flex items-center gap-4 opacity-40">
                    <div className="h-px w-8 bg-[#a8325e]" />
                    <Sparkles className="w-4 h-4 text-[#cf4a78]" />
                    <div className="h-px w-8 bg-[#a8325e]" />
                  </div>

                  <p className="font-cinzel text-base md:text-xl text-[#a8325e] leading-relaxed max-w-md">
                    Together with our families, we invite you to celebrate our wedding.
                  </p>
                </div>

                {/* Names Card */}
                <div className="relative w-full flex flex-col items-center justify-center mb-4">
                  <div
                    className="relative z-20 w-full max-w-[560px] bg-white p-8 md:p-14 shadow-[0_30px_70px_-15px_rgba(168,50,94,0.2)] border border-[#ffd1dc]/50 flex flex-col items-center justify-center text-center"
                  >
                    <div className="absolute inset-2 border-[0.5px] border-[#cf4a78]/30 pointer-events-none" />

                    <div className="mb-8">
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-xs uppercase tracking-[0.4em] font-bold text-[#a8325e]">Bride</span>
                        <h3 className="text-4xl md:text-5xl font-playball text-[#cf4a78] leading-tight">{INVITATION.couple.brideFull}</h3>
                        <p className="text-sm md:text-base font-cinzel text-[#6e1f3f] leading-relaxed">
                          Daughter of {INVITATION.couple.brideParents}
                        </p>
                      </div>
                    </div>

                    <div className="py-2 flex items-center justify-center w-full relative">
                      <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-[#ffd1dc]/50"></div>
                      </div>
                      <div className="relative flex justify-center">
                        <span className="bg-white px-6 font-playball text-4xl text-[#cf4a78]">With</span>
                      </div>
                    </div>

                    <div className="mt-8">
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-xs uppercase tracking-[0.4em] font-bold text-[#a8325e]">Groom</span>
                        <h3 className="text-4xl md:text-5xl font-playball text-[#cf4a78] leading-tight">{INVITATION.couple.groomFull}</h3>
                        <p className="text-sm md:text-base font-cinzel text-[#6e1f3f] leading-relaxed">
                          Son of {INVITATION.couple.groomParents}
                        </p>
                      </div>
                    </div>

                    <div className="mt-12 pt-10 border-t border-[#ffd1dc] grid grid-cols-2 gap-4 w-full">
                      <div>
                        <Clock className="w-5 h-5 text-[#cf4a78] mx-auto mb-3" />
                        <div className="text-lg md:text-xl text-[#a8325e] font-cinzel font-bold">{INVITATION.time.ceremony}</div>
                        <div className="mt-1 text-sm text-[#6e1f3f] font-cinzel">Poruwa Ceremony</div>
                      </div>
                      <div>
                        <Clock className="w-5 h-5 text-[#cf4a78] mx-auto mb-3" />
                        <div className="text-lg md:text-xl text-[#a8325e] font-cinzel font-bold">{INVITATION.time.reception}</div>
                        <div className="mt-1 text-sm text-[#6e1f3f] font-cinzel">Reception</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>




            {/* Countdown Section */}
            <section className="relative py-20 md:py-28 bg-[#a8325e] flex flex-col items-center overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#7d2347]/40 via-transparent to-[#7d2347]/40 pointer-events-none" />

              {/* Floating Decorative Shapes */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -top-24 -right-24 w-96 h-96 bg-white blur-[100px] rounded-full pointer-events-none"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
                className="absolute -bottom-24 -left-24 w-96 h-96 bg-white blur-[100px] rounded-full pointer-events-none"
              />

              <div className="w-full max-w-[1200px] px-6 flex flex-col items-center text-center relative z-10">
                <div
                  className="relative mb-4"
                >

                  {/* Main Title Container */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div
                      className="h-px w-20 bg-white/40 mb-8"
                    />

                    <h2 className="font-cinzel text-2xl md:text-5xl text-white tracking-[0.2em] md:tracking-[0.3em] font-bold uppercase leading-tight">
                      Counting the Days
                    </h2>

                  </div>
                </div>

                {/* Countdown Component with Dark Theme */}
                <CountdownTimer isDark={true} />

              </div>
            </section>


            <Gallery />

            {/* Venue Location Section */}
            <section className="relative py-20 md:py-28 bg-[#fff5f7] overflow-hidden">
              {/* Floral Decorations */}
              <img src="/images/44.png" className="absolute top-0 right-0 w-32 sm:w-48 md:w-64 z-20 pointer-events-none opacity-80" alt="" />
              <img src="/images/f.png" className="absolute bottom-0 left-0 w-32 sm:w-48 md:w-64 z-20 pointer-events-none opacity-80" alt="" />

              {/* Decorative Geometric Elements (CSS-Based UI Decorations) */}
              <div className="absolute -top-24 -left-24 w-[500px] h-[500px] border border-[#cf4a78]/10 rounded-full flex items-center justify-center opacity-30 pointer-events-none">
                <div className="w-[80%] h-[80%] border border-[#a8325e]/10 rounded-full" />
                <div className="w-[60%] h-[60%] border border-[#cf4a78]/10 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#cf4a78]/20 to-transparent rotate-45" />
              </div>

              <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
                <div
                  className="mb-14"
                >
                  <h2 className="font-playball text-5xl md:text-7xl text-[#cf4a78] leading-tight">{INVITATION.venue.name}</h2>
                  <p className="mt-4 font-cinzel text-base md:text-lg text-[#a8325e] tracking-[0.2em]">{INVITATION.venue.city}</p>
                </div>

                <div
                  className="relative w-full aspect-[4/3] md:aspect-video rounded-[2rem] overflow-hidden bg-white border-[10px] md:border-[16px] border-white shadow-[0_30px_80px_-30px_rgba(168,50,94,0.4)]"
                >
                  <iframe
                    title={`Map of ${INVITATION.venue.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(INVITATION.venue.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    className="w-full h-full"
                  />
                </div>

                <a
                  href={INVITATION.venue.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#a8325e] text-white text-xs font-bold uppercase tracking-[0.3em] shadow-xl hover:bg-[#7d2347] transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
            </section>

            {/* RSVP Section (No Images) */}
            <section className="relative py-20 md:py-28 bg-[#ffe9ef] flex flex-col items-center overflow-hidden">
              <div className="container mx-auto px-4 max-w-4xl flex flex-col items-center relative z-10 w-full">
                {/* Heading exactly like image */}
                <h2
                  className="font-cinzel text-2xl md:text-4xl text-[#6e1f3f] tracking-[0.3em] mb-12 uppercase text-center"
                >
                  RSVP
                </h2>

                <div
                  className="relative w-full max-w-[650px] bg-white p-6 md:p-10 shadow-[0_40px_100px_-25px_rgba(0,0,0,0.12)] border border-[#ffd1dc] flex flex-col items-center"
                >
                  {/* Inner rounded border frame exactly like the image mockup */}
                  <div className="w-full border border-[#f3b9c9] rounded-[1.5rem] p-6 md:p-8 flex flex-col items-center">
                    <form className="w-full space-y-6 text-left" onSubmit={handleRsvpSubmit}>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-[#a8325e] ml-1">Your Name</label>
                        <input
                          type="text"
                          placeholder="Type your name here..."
                          value={rsvpForm.name}
                          onChange={(e) => {
                            setRsvpStatus("idle");
                            setRsvpForm((prev) => ({ ...prev, name: e.target.value }));
                          }}
                          className="w-full bg-white border border-[#f3b9c9] rounded-lg px-4 py-3 text-[#6e1f3f] placeholder:text-[#b9849a] focus:outline-none focus:ring-1 focus:ring-[#cf4a78] transition-all font-cinzel text-base"
                          required
                        />
                      </div>

                      <div className="space-y-4 pt-2">
                        <label className="text-xs font-bold text-[#a8325e] ml-1">Will you join us on our big day?</label>

                        <button
                          type="button"
                          onClick={() => {
                            setRsvpStatus("idle");
                            setRsvpForm((prev) => ({ ...prev, guests: "1" }));
                          }}
                          aria-pressed={rsvpForm.guests !== "0"}
                          className={`w-full py-5 md:py-6 rounded-xl font-cinzel text-[11px] md:text-sm tracking-wide transition-all flex items-center justify-center px-4 leading-relaxed active:scale-[0.98] ${
                            rsvpForm.guests !== "0"
                              ? "bg-[#cf4a78] text-white shadow-md ring-2 ring-offset-2 ring-[#cf4a78]"
                              : "bg-[#fff0f4] hover:bg-[#ffe0e8] text-[#6e1f3f] shadow-sm"
                          }`}
                        >
                          Yes, I'll be there!
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setRsvpStatus("idle");
                            setRsvpForm((prev) => ({ ...prev, guests: "0" }));
                          }}
                          aria-pressed={rsvpForm.guests === "0"}
                          className={`w-full py-5 md:py-6 rounded-xl font-cinzel text-[11px] md:text-sm tracking-wide transition-all flex items-center justify-center px-4 leading-relaxed active:scale-[0.98] ${
                            rsvpForm.guests === "0"
                              ? "bg-[#cf4a78] text-white shadow-md ring-2 ring-offset-2 ring-[#cf4a78]"
                              : "bg-[#fff0f4] hover:bg-[#ffe0e8] text-[#6e1f3f] shadow-sm"
                          }`}
                        >
                          Sadly I can't attend, but you're in my heart
                        </button>
                      </div>

                      {(rsvpStatus === "success" || rsvpStatus === "error") && (
                        <p className={`text-sm text-center font-semibold ${rsvpStatus === "success" ? "text-emerald-600" : "text-red-500"}`}>
                          {rsvpStatus === "success" ? "RSVP sent successfully." : "Please enter your name and try again."}
                        </p>
                      )}

                      <div className="pt-6">
                        <button
                          type="submit"
                          disabled={rsvpStatus === "sending"}
                          className="w-full bg-[#a8325e] text-white py-4 md:py-5 rounded-xl font-cinzel text-xs md:text-sm tracking-[0.2em] font-bold hover:bg-[#7d2347] transition-all shadow-md uppercase disabled:opacity-70"
                        >
                          {rsvpStatus === "sending" ? "SENDING..." : "CLICK HERE TO CONFIRM"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>


              </div>
            </section>

            {/* Wishing Section */}
            <section className="relative py-20 md:py-28 bg-[#fff5f7] overflow-hidden">
              {/* Floral Decorations */}
              <img src="/images/44.png" className="absolute top-0 right-0 w-32 sm:w-48 md:w-64 z-20 pointer-events-none opacity-80" alt="" />
              <img src="/images/f.png" className="absolute bottom-0 left-0 w-32 sm:w-48 md:w-64 z-20 pointer-events-none opacity-80" alt="" />

              <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
                <div
                  className="mb-12"
                >
                  <h2 className="font-playball text-5xl md:text-8xl text-[#a8325e] leading-none drop-shadow-sm italic">
                    Best Wishes
                  </h2>

                </div>

                {/* Refined Stationery Form */}
                <div
                  className="max-w-3xl mx-auto"
                >
                  <div className="bg-white p-10 md:p-20 shadow-[0_40px_100px_-20px_rgba(168,50,94,0.15)] border border-[#ffd1dc]/40 relative overflow-hidden">
                    {/* Inner elegant border */}
                    <div className="absolute inset-4 border border-[#ffd1dc]/20 pointer-events-none" />
                    <div className="absolute inset-6 border-[0.5px] border-[#cf4a78]/10 pointer-events-none" />

                    {/* Corner Ornaments */}
                    <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-[#cf4a78]/40 rounded-tl-xl" />
                    <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-[#cf4a78]/40 rounded-br-xl" />

                    <form className="space-y-10 text-left relative z-10" onSubmit={handleWishSubmit}>
                      <div className="space-y-6 group">
                        <label className="text-xs uppercase tracking-[0.3em] font-bold text-[#a8325e] group-focus-within:text-[#cf4a78] transition-colors">
                          From
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="YOUR NAME"
                            value={wishForm.name}
                            onChange={(e) => {
                              setWishStatus("idle");
                              setWishForm((prev) => ({ ...prev, name: e.target.value }));
                            }}
                            className="w-full bg-transparent border-b border-[#f3b9c9] px-0 py-4 text-[#6e1f3f] placeholder:text-[#b9849a] focus:outline-none focus:border-[#a8325e] transition-all font-cinzel text-xl tracking-widest uppercase"
                            required
                          />
                          <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#a8325e] transition-all duration-500 group-focus-within:w-full" />
                        </div>
                      </div>

                      <div className="space-y-6 group">
                        <label className="text-xs uppercase tracking-[0.3em] font-bold text-[#a8325e] group-focus-within:text-[#cf4a78] transition-colors">
                          Your Message
                        </label>
                        <div className="relative">
                          <textarea
                            rows={4}
                            placeholder="WISHES FOR THE NEWLYWEDS..."
                            value={wishForm.message}
                            onChange={(e) => {
                              setWishStatus("idle");
                              setWishForm((prev) => ({ ...prev, message: e.target.value }));
                            }}
                            className="w-full bg-transparent border-b border-[#f3b9c9] px-0 py-4 text-[#6e1f3f] placeholder:text-[#b9849a] focus:outline-none focus:border-[#a8325e] transition-all font-cinzel text-lg tracking-widest resize-none leading-relaxed"
                            required
                          />
                          <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#a8325e] transition-all duration-500 group-focus-within:w-full" />
                        </div>
                      </div>

                      {/* Success/Error States */}
                      <AnimatePresence>
                        {(wishStatus === "success" || wishStatus === "error") && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`text-sm text-center font-bold ${wishStatus === "success" ? "text-emerald-600" : "text-red-500"}`}
                          >
                            {wishStatus === "success" ? "Message sent with love" : "Please complete the form"}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <div className="pt-8 flex justify-center">
                        <button
                          type="submit"
                          disabled={wishStatus === "sending"}
                          className="group relative px-10 md:px-16 py-6 whitespace-nowrap bg-[#a8325e] text-white font-bold uppercase tracking-[0.5em] text-[10px] hover:bg-[#7d2347] transition-all duration-500 shadow-xl disabled:opacity-70 overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500" />
                          <span className="relative z-10 flex items-center gap-3">
                            <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            {wishStatus === "sending" ? "Sending..." : "Send Wishes"}
                          </span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>

            {/* Closing Section (No Images) */}
            <section className="w-full relative overflow-hidden bg-[#fff5f7] py-24 md:py-32">
              <Butterfly className="left-[14%] top-10 w-14 md:left-[30%] md:top-24 md:w-24" delay={0.7} tilt={-18} />
              <div className="container mx-auto px-6 max-w-5xl text-center">
                <div
                  className="space-y-8"
                >
                  <div className="flex items-center justify-center gap-3 opacity-70">
                    <div className="h-px w-10 bg-[#a8325e]/20" />
                    <Sparkles className="w-4 h-4 text-[#cf4a78]" />
                    <div className="h-px w-10 bg-[#a8325e]/20" />
                  </div>

                  <h2 className="font-playball text-5xl md:text-7xl text-[#a8325e] italic">Thank You</h2>
                  <p className="text-[#a8325e] text-xs md:text-sm tracking-[0.25em] font-medium uppercase font-cinzel leading-loose max-w-3xl mx-auto">
                    We look forward to celebrating with you.
                  </p>

                  <p className="text-xs tracking-[0.1em] text-[#a8325e] font-medium mt-4">
                    Designed by Invitemint - 0707819074
                  </p>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <audio ref={audioRef} src={backgroundMusic} loop />

      {/* Music Control Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mute music" : "Play music"}
        className="gold-pill fixed bottom-6 right-4 md:right-6 z-[60] text-[#a8325e] p-3 rounded-full shadow-lg"
      >
        <div className="flex flex-col items-center">
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
          )}
        </div>
      </motion.button>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow linear infinite;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #ffe9ef;
        }
        ::-webkit-scrollbar-thumb {
          background: #f3b9c9;
          border-radius: 10px;
        }
      `}} />
    </main>
    </MotionConfig>
  );
}
