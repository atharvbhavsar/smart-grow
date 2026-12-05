"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Maximize2,
  X,
} from "lucide-react";

interface ClientReviewVideo {
  id: string;
  label: string;
  category: string;
  videoUrl: string;
  posterUrl: string;
}

const CLIENT_REVIEWS: ClientReviewVideo[] = [
  {
    id: "client-1",
    label: "Client Review 01",
    category: "Real Estate & Brand Growth",
    videoUrl: "/video/client-review-1.mp4",
    posterUrl: "/video/client-review-1-poster.jpg",
  },
  {
    id: "client-2",
    label: "Client Review 02",
    category: "Salon & Local Business Growth",
    videoUrl: "/video/client-review-2.mp4",
    posterUrl: "/video/client-review-2-poster.jpg",
  },
  {
    id: "client-3",
    label: "Client Review 03",
    category: "Performance Ads & Revenue",
    videoUrl: "/video/client-review-3.mp4",
    posterUrl: "/video/client-review-3-poster.jpg",
  },
];

export function ClientReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const fullscreenVideoRef = useRef<HTMLVideoElement | null>(null);
  const resumeTimeRef = useRef<number>(0);

  const total = CLIENT_REVIEWS.length;
  const activeReview = CLIENT_REVIEWS[activeIndex];

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      setProgress(0);
      setActiveIndex(normalized);
    },
    [total]
  );

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  // Observe whether section is in viewport to auto-start/pause active phone video
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause side videos & auto-play the active center phone video
  useEffect(() => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      if (idx === activeIndex && isInView && !isFullscreenOpen) {
        videoEl.muted = isMuted;
        if (videoEl.ended) {
          videoEl.currentTime = 0;
        }
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        videoEl.pause();
        if (idx !== activeIndex) {
          videoEl.currentTime = 0;
        }
      }
    });
  }, [activeIndex, isInView, isMuted, isFullscreenOpen]);

  // Handle ESC & arrow keys when Full Screen modal is open
  useEffect(() => {
    if (!isFullscreenOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreenOpen(false);
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isFullscreenOpen, handleNext, handlePrev]);

  // Sync fullscreen video timestamp and mute state
  useEffect(() => {
    if (!isFullscreenOpen) return;
    const fsVideo = fullscreenVideoRef.current;
    if (!fsVideo) return;

    fsVideo.muted = isMuted;
    if (resumeTimeRef.current > 0) {
      fsVideo.currentTime = resumeTimeRef.current;
      resumeTimeRef.current = 0;
    }
    fsVideo.play().catch(() => {});
  }, [isFullscreenOpen, activeIndex, isMuted]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    const targetVideo = isFullscreenOpen
      ? fullscreenVideoRef.current
      : videoRefs.current[activeIndex];
    if (targetVideo) {
      targetVideo.muted = nextMuted;
      if (!nextMuted && targetVideo.paused) {
        targetVideo.play().catch(() => {});
      }
    }
  };

  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentVideo = videoRefs.current[activeIndex];
    if (!currentVideo) return;
    if (currentVideo.paused) {
      currentVideo.play().catch(() => {});
    } else {
      currentVideo.pause();
    }
  };

  const openFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentVideo = videoRefs.current[activeIndex];
    resumeTimeRef.current = currentVideo ? currentVideo.currentTime : 0;
    setIsFullscreenOpen(true);
  };

  const triggerNativeFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const fsVideo = fullscreenVideoRef.current;
    if (fsVideo && typeof fsVideo.requestFullscreen === "function") {
      fsVideo.requestFullscreen().catch(() => {});
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const getRelativeOffset = (idx: number): number => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="client-reviews"
        aria-labelledby="client-reviews-heading"
        className="py-14 lg:py-20 bg-transparent border-t border-slate-100 font-sans overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
          >
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-3">
              Testimonials
            </span>
            <h2
              id="client-reviews-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12]"
            >
              Trust, Told By{" "}
              <span className="text-blue-600">Our Clients.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
              Watch real client stories right in the center frame — slide or tap any side card to play.
            </p>
          </motion.div>

          {/* 3D Curved Carousel Stage: Center Phone + Curved Side Videos */}
          <div className="relative mx-auto max-w-6xl">
            <div className="relative h-[565px] min-[375px]:h-[600px] sm:h-[635px] lg:h-[710px] flex items-center justify-center select-none">
              {CLIENT_REVIEWS.map((review, idx) => {
                const offset = getRelativeOffset(idx);
                const isActive = offset === 0;
                const translateX =
                  offset === 0 ? "0%" : offset < 0 ? "-118%" : "118%";

                return (
                  <motion.div
                    key={review.id}
                    initial={false}
                    animate={{
                      x: translateX,
                      scale: isActive ? 1 : 0.84,
                      rotateY: isActive ? 0 : offset < 0 ? 18 : -18,
                      rotateZ: isActive ? 0 : offset < 0 ? -2 : 2,
                      opacity: isActive ? 1 : 0.85,
                      y: isActive ? 0 : 14,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 25,
                      mass: 0.9,
                    }}
                    drag={isActive ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={isActive ? handleDragEnd : undefined}
                    whileHover={
                      !isActive ? { scale: 0.88, opacity: 1 } : undefined
                    }
                    onClick={() => {
                      if (!isActive) {
                        goToIndex(idx);
                      }
                    }}
                    style={{
                      transformPerspective: 1200,
                      zIndex: isActive ? 30 : 15,
                    }}
                    className={`absolute ${
                      isActive
                        ? "w-[min(280px,calc(100vw-2.5rem))] min-[375px]:w-[295px] sm:w-[310px] lg:w-[355px] cursor-grab active:cursor-grabbing"
                        : "w-[215px] md:w-[235px] lg:w-[274px] cursor-pointer"
                    }`}
                  >
                    {isActive ? (
                      /* CENTER ACTIVE ITEM: Realistic iPhone Device Frame */
                      <div className="relative rounded-[44px] bg-gradient-to-b from-slate-800 via-slate-950 to-slate-900 p-[10px] shadow-[0_30px_75px_rgba(15,23,42,0.28)] ring-1 ring-slate-700/80">
                        {/* Side Hardware Buttons */}
                        <div
                          aria-hidden="true"
                          className="absolute -left-[3px] top-24 w-[3px] h-8 bg-slate-700 rounded-l-sm"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute -left-[3px] top-36 w-[3px] h-12 bg-slate-700 rounded-l-sm"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute -right-[3px] top-28 w-[3px] h-14 bg-slate-700 rounded-r-sm"
                        />

                        {/* Inner Phone Screen */}
                        <div
                          onClick={togglePlayPause}
                          className="relative aspect-[9/16] w-full rounded-[34px] overflow-hidden bg-black"
                        >
                          {/* Dynamic Island Notch */}
                          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 w-24 h-5 bg-black rounded-full flex items-center justify-end px-2 border border-white/10 pointer-events-none">
                            <span className="h-2 w-2 rounded-full bg-slate-800 ring-1 ring-slate-700" />
                          </div>

                          <video
                            ref={(el) => {
                              videoRefs.current[idx] = el;
                            }}
                            src={review.videoUrl}
                            poster={review.posterUrl}
                            muted={isMuted}
                            playsInline
                            loop
                            preload="metadata"
                            controls={false}
                            disablePictureInPicture
                            controlsList="nodownload nofullscreen noremoteplayback"
                            onContextMenu={(e) => e.preventDefault()}
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            onTimeUpdate={(e) => {
                              const vid = e.currentTarget;
                              if (vid.duration > 0) {
                                setProgress(
                                  (vid.currentTime / vid.duration) * 100
                                );
                              }
                            }}
                            className="w-full h-full object-cover"
                          />

                          {/* Top Controls Inside Phone Screen (Below Dynamic Island) */}
                          <div className="absolute top-10 left-3 right-3 z-20 flex items-center justify-between gap-2">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              onClick={openFullscreen}
                              aria-label="Open full screen video"
                              title="Full screen"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 shadow-lg text-[11px] font-bold cursor-pointer transition-colors"
                            >
                              <Maximize2 className="h-3.5 w-3.5" />
                              <span>Full</span>
                            </motion.button>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              onClick={toggleMute}
                              aria-label={isMuted ? "Unmute video" : "Mute video"}
                              title={isMuted ? "Unmute audio" : "Mute audio"}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/95 hover:bg-white text-slate-950 shadow-lg border border-white/60 text-[11px] font-extrabold tracking-tight cursor-pointer transition-colors"
                            >
                              {isMuted ? (
                                <>
                                  <VolumeX className="h-3.5 w-3.5 text-rose-500" />
                                  <span>Unmute</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="h-3.5 w-3.5 text-blue-600 animate-pulse" />
                                  <span>Sound On</span>
                                </>
                              )}
                            </motion.button>
                          </div>

                          {/* Center Play Icon when Paused */}
                          {!isPlaying && (
                            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none bg-black/15">
                              <motion.div
                                initial={{ scale: 0.85, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="h-14 w-14 rounded-full bg-white/95 text-slate-950 flex items-center justify-center shadow-2xl"
                              >
                                <Play className="h-6 w-6 fill-current ml-0.5 text-blue-600" />
                              </motion.div>
                            </div>
                          )}

                          {/* Bottom Floating Control Strip inside Phone */}
                          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-black/50 backdrop-blur-md border border-white/15">
                            <div className="min-w-0 text-left">
                              <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-300 block">
                                {review.label}
                              </span>
                              <p className="text-[11px] font-bold text-white truncate">
                                {review.category}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={togglePlayPause}
                                aria-label={
                                  isPlaying ? "Pause video" : "Play video"
                                }
                                className="h-8 w-8 rounded-full bg-white text-slate-950 hover:bg-blue-50 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                              >
                                {isPlaying ? (
                                  <Pause className="h-3.5 w-3.5 fill-current" />
                                ) : (
                                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={openFullscreen}
                                aria-label="Watch full screen"
                                className="h-8 w-8 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Home Indicator & Progress Bar */}
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
                            <div
                              className="h-full bg-blue-500 transition-[width] duration-150 ease-linear"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* SIDE CURVED CARDS: Clean Rounded Video Cards Flanking the Phone */
                      <div className="rounded-[30px] bg-white border border-slate-200/90 p-2.5 shadow-[0_20px_50px_rgba(15,23,42,0.12)] hover:border-blue-300 transition-colors">
                        <div className="relative aspect-[9/16] w-full rounded-[22px] overflow-hidden bg-slate-950">
                          <video
                            ref={(el) => {
                              videoRefs.current[idx] = el;
                            }}
                            src={review.videoUrl}
                            poster={review.posterUrl}
                            muted
                            playsInline
                            loop
                            preload="metadata"
                            controls={false}
                            disablePictureInPicture
                            className="w-full h-full object-cover"
                          />

                          <div className="absolute inset-0 bg-slate-950/20 flex items-center justify-center">
                            <div className="h-14 w-14 rounded-full bg-white/95 text-slate-950 flex items-center justify-center shadow-2xl border border-white">
                              <Play className="h-6 w-6 fill-current ml-0.5 text-blue-600" />
                            </div>
                          </div>
                        </div>

                        <div className="pt-2.5 pb-1 px-1.5 text-left">
                          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                            {review.label}
                          </span>
                          <p className="text-xs font-bold text-slate-900 truncate mt-1">
                            {review.category}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Slider Navigation Controls (<  dots  >) */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handlePrev}
                aria-label="Previous client review"
                className="h-11 w-11 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300 shadow-xs hover:shadow-md flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-100/90 border border-slate-200/80">
                {CLIENT_REVIEWS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToIndex(idx)}
                      aria-label={`View ${item.label}`}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? "w-7 bg-blue-600"
                          : "w-2.5 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleNext}
                aria-label="Next client review"
                className="h-11 w-11 rounded-full bg-slate-950 text-white hover:bg-blue-600 shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Screen Video Modal */}
      <AnimatePresence>
        {isFullscreenOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-3 sm:p-6">
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setIsFullscreenOpen(false)}
            />

            {/* Top Action Bar */}
            <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 z-50 flex items-center justify-between gap-3 pointer-events-none">
              <div className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-600 text-white">
                  {activeReview.label}
                </span>
                <span className="hidden sm:inline">{activeReview.category}</span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-slate-950 text-xs font-extrabold shadow-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-4 w-4 text-rose-500" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4 text-blue-600" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={triggerNativeFullscreen}
                  aria-label="Browser native fullscreen"
                  title="Browser native fullscreen"
                  className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullscreenOpen(false)}
                  aria-label="Close full screen"
                  className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous video"
              className="hidden sm:flex absolute left-6 z-50 h-12 w-12 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/20 backdrop-blur-md items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Full Screen Video Frame */}
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-40 h-[72dvh] sm:h-[86dvh] max-w-[92vw] aspect-[9/16] rounded-3xl overflow-hidden bg-black border border-white/20 shadow-2xl flex items-center justify-center"
            >
              <video
                ref={fullscreenVideoRef}
                src={activeReview.videoUrl}
                poster={activeReview.posterUrl}
                muted={isMuted}
                controls
                autoPlay
                playsInline
                loop
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-full object-contain bg-black"
              />
            </motion.div>

            {/* Mobile Prev/Next Controls in Full Screen */}
            <div className="flex sm:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-50 items-center gap-4">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous video"
                className="h-11 w-11 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 backdrop-blur-md flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-xs font-bold text-white/80">
                {activeIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next video"
                className="h-11 w-11 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 backdrop-blur-md flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next video"
              className="hidden sm:flex absolute right-6 z-50 h-12 w-12 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/20 backdrop-blur-md items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
