"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { songsData, categories, artistLinks, type SongData } from "@/lib/songs-data";

// Declare YouTube IFrame API types
declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        config: {
          height: string;
          width: string;
          videoId: string;
          playerVars: Record<string, number | string>;
          events: {
            onReady: (event: { target: YTPlayer }) => void;
            onStateChange: (event: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  loadVideoById: (videoId: string) => void;
  destroy: () => void;
  getPlayerState: () => number;
}

export default function Home() {
  // State
  const [currentSong, setCurrentSong] = useState<SongData | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isShuffled, setIsShuffled] = useState(false);
  const [playHistory, setPlayHistory] = useState<SongData[]>([]);
  const [onlineCount, setOnlineCount] = useState(42);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  
  const playerRef = useRef<YTPlayer | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load YouTube IFrame API
  useEffect(() => {
    if (typeof window !== "undefined" && !window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        setIsPlayerReady(true);
      };
    } else if (window.YT) {
      setIsPlayerReady(true);
    }
  }, []);

  // Initialize player when ready and song changes
  useEffect(() => {
    if (!isPlayerReady || !currentSong) return;

    // Destroy existing player
    if (playerRef.current) {
      playerRef.current.destroy();
      playerRef.current = null;
    }

    // Create new player
    playerRef.current = new window.YT.Player("youtube-player", {
      height: "0",
      width: "0",
      videoId: currentSong.youtubeId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
      },
      events: {
        onReady: (event) => {
          if (isPlaying) {
            event.target.playVideo();
          }
          const dur = event.target.getDuration();
          setDuration(dur);
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.ENDED) {
            nextSong();
          } else if (event.data === window.YT.PlayerState.PLAYING) {
            setIsPlaying(true);
            const dur = event.target.getDuration();
            setDuration(dur);
          } else if (event.data === window.YT.PlayerState.PAUSED) {
            setIsPlaying(false);
          }
        },
      },
    });

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlayerReady, currentSong?.youtubeId]);

  // Update progress
  useEffect(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    if (isPlaying && playerRef.current) {
      progressIntervalRef.current = setInterval(() => {
        if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
          try {
            const time = playerRef.current.getCurrentTime();
            const dur = playerRef.current.getDuration();
            setCurrentTime(time);
            setDuration(dur);
            if (dur > 0) {
              setProgress((time / dur) * 100);
            }
          } catch {
            // Player not ready yet
          }
        }
      }, 500);
    }

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying]);

  // Simulate online count
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount((prev) => {
        const change = Math.floor(Math.random() * 5) - 2;
        return Math.max(15, Math.min(100, prev + change));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Filter songs (doesn't affect current playing song)
  const filteredSongs = useMemo(() => {
    return songsData.filter((song) => {
      const matchesCategory = selectedCategory === "all" || song.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Shuffle function
  const shuffleArray = useCallback(<T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  // Play a specific song
  const playSong = useCallback((song: SongData) => {
    setCurrentSong(song);
    setPlayHistory((prev) => [...prev.filter((s) => s.youtubeId !== song.youtubeId), song]);
    setIsPlaying(true);
    setProgress(0);
    setCurrentTime(0);
  }, []);

  // Start playing from filtered list
  const startPlaying = useCallback(() => {
    if (filteredSongs.length > 0) {
      const songsToPlay = isShuffled ? shuffleArray(filteredSongs) : filteredSongs;
      playSong(songsToPlay[0]);
    }
  }, [filteredSongs, isShuffled, shuffleArray, playSong]);

  // Next song (from filtered list or all songs)
  const nextSong = useCallback(() => {
    const sourceList = filteredSongs.length > 0 ? filteredSongs : songsData;
    if (sourceList.length === 0) return;

    let nextIndex = 0;
    if (currentSong) {
      const currentIndex = sourceList.findIndex((s) => s.youtubeId === currentSong.youtubeId);
      if (isShuffled) {
        nextIndex = Math.floor(Math.random() * sourceList.length);
      } else {
        nextIndex = currentIndex >= 0 ? (currentIndex + 1) % sourceList.length : 0;
      }
    }
    playSong(sourceList[nextIndex]);
  }, [filteredSongs, currentSong, isShuffled, playSong]);

  // Previous song
  const previousSong = useCallback(() => {
    // Go back in history if available
    if (playHistory.length > 1) {
      const prevSong = playHistory[playHistory.length - 2];
      setPlayHistory((prev) => prev.slice(0, -1));
      setCurrentSong(prevSong);
      setIsPlaying(true);
      setProgress(0);
      return;
    }

    const sourceList = filteredSongs.length > 0 ? filteredSongs : songsData;
    if (sourceList.length === 0) return;

    let prevIndex = sourceList.length - 1;
    if (currentSong) {
      const currentIndex = sourceList.findIndex((s) => s.youtubeId === currentSong.youtubeId);
      prevIndex = currentIndex > 0 ? currentIndex - 1 : sourceList.length - 1;
    }
    playSong(sourceList[prevIndex]);
  }, [filteredSongs, currentSong, playHistory, playSong]);

  // Toggle play/pause
  const togglePlayPause = useCallback(() => {
    if (!currentSong) {
      startPlaying();
      return;
    }

    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
    }
    setIsPlaying(!isPlaying);
  }, [currentSong, isPlaying, startPlaying]);

  // Seek to position
  const seekTo = useCallback((percent: number) => {
    if (playerRef.current && duration > 0) {
      const seekTime = (percent / 100) * duration;
      playerRef.current.seekTo(seekTime, true);
      setProgress(percent);
      setCurrentTime(seekTime);
    }
  }, [duration]);

  // Format time
  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Get artist link
  const getArtistLink = (category: string) => {
    return artistLinks[category as keyof typeof artistLinks] || artistLinks["classics"];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0a2e] via-[#16213e] to-[#0f0f23] text-white">
      {/* Hidden YouTube Player Container */}
      <div id="youtube-player" className="hidden"></div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🙏</span>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                BhaktiBhajan
              </h1>
              <p className="text-xs text-white/50">Divine Bhajans & Kirtans</p>
            </div>
          </div>

          {/* Online count */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-white/70">{onlineCount} online</span>
          </div>

          {/* External links */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://open.spotify.com/search/Radha%20Krishna%20Bhajan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 bg-[#1DB954]/20 hover:bg-[#1DB954]/30 rounded-full text-[#1DB954] text-sm font-medium transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Spotify
            </a>
            <a
              href="https://music.youtube.com/search?q=Radha+Krishna+Bhajan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 rounded-full text-red-400 text-sm font-medium transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/>
              </svg>
              YT Music
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-44">
        {/* Hero Section */}
        <section className="text-center py-16 px-4">
          <div className="relative inline-block mb-6">
            <span className="text-8xl md:text-9xl">🦚</span>
            <span className="absolute -bottom-2 -right-2 text-4xl animate-bounce">✨</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Divine Bhajans
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            Soul-stirring music from <span className="text-orange-400">Indresh Upadhyay</span>, 
            <span className="text-pink-400"> Radhika Das</span>, 
            <span className="text-purple-400"> Krishna Das</span> & more
          </p>

          {/* Play Button */}
          {!currentSong && (
            <button
              onClick={startPlaying}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-lg shadow-pink-500/30"
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Start Listening
            </button>
          )}
        </section>

        {/* Search & Filter */}
        <section className="max-w-6xl mx-auto px-4 mb-8">
          {/* Search */}
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Search bhajans, artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3 pl-12 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-transparent"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                    : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10"
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Songs List */}
        <section className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white/80">
              {filteredSongs.length} Bhajans
            </h3>
            <button
              onClick={() => setIsShuffled(!isShuffled)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-all ${
                isShuffled
                  ? "bg-pink-500/20 text-pink-400 border border-pink-500/30"
                  : "bg-white/5 text-white/50 hover:text-white/80 border border-white/10"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
              Shuffle {isShuffled ? "On" : "Off"}
            </button>
          </div>

          <div className="space-y-2">
            {filteredSongs.map((song, index) => {
              const isActive = currentSong?.youtubeId === song.youtubeId;
              return (
                <div
                  key={`${song.youtubeId}-${index}`}
                  onClick={() => playSong(song)}
                  className={`group flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30"
                      : "bg-white/5 hover:bg-white/10 border border-transparent"
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={`https://img.youtube.com/vi/${song.youtubeId}/mqdefault.jpg`}
                      alt={song.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity ${
                      isActive && isPlaying ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}>
                      {isActive && isPlaying ? (
                        <div className="flex gap-0.5 items-end h-4">
                          <div className="w-1 bg-white rounded-full animate-pulse" style={{ height: "8px" }}></div>
                          <div className="w-1 bg-white rounded-full animate-pulse" style={{ height: "14px", animationDelay: "0.15s" }}></div>
                          <div className="w-1 bg-white rounded-full animate-pulse" style={{ height: "10px", animationDelay: "0.3s" }}></div>
                        </div>
                      ) : (
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Song Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium truncate ${isActive ? "text-pink-400" : "text-white"}`}>
                      {song.title}
                    </h4>
                    <p className="text-sm text-white/50 truncate">{song.artist}</p>
                  </div>

                  {/* Mood Badge */}
                  <span className="hidden sm:inline-flex px-2 py-1 text-xs bg-white/5 rounded-full text-white/40">
                    {song.mood === "devotional" && "🙏"}
                    {song.mood === "romantic" && "💕"}
                    {song.mood === "celebratory" && "🎉"}
                    {song.mood === "meditative" && "🧘"}
                    {song.mood === "kirtan" && "🕉️"}
                  </span>

                  {/* YouTube Link */}
                  <a
                    href={`https://www.youtube.com/watch?v=${song.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 text-white/30 hover:text-red-400 transition-colors"
                    title="Watch on YouTube"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              );
            })}
          </div>

          {filteredSongs.length === 0 && (
            <div className="text-center py-16">
              <span className="text-5xl mb-4 block">🔍</span>
              <p className="text-white/50">No bhajans found. Try a different search.</p>
            </div>
          )}
        </section>
      </main>

      {/* Fixed Bottom Player */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-black via-black/95 to-black/90 backdrop-blur-xl border-t border-white/10">
        {/* Progress Bar (clickable) */}
        {currentSong && (
          <div 
            className="h-1 bg-white/10 cursor-pointer group"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const percent = ((e.clientX - rect.left) / rect.width) * 100;
              seekTo(percent);
            }}
          >
            <div 
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 relative transition-all"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"></div>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto px-4 py-4">
          {currentSong ? (
            <div className="flex items-center gap-4">
              {/* Song Info */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={`https://img.youtube.com/vi/${currentSong.youtubeId}/mqdefault.jpg`}
                    alt={currentSong.title}
                    className="w-full h-full object-cover"
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="flex gap-0.5 items-end h-3">
                        <div className="w-0.5 bg-pink-400 rounded-full animate-pulse" style={{ height: "6px" }}></div>
                        <div className="w-0.5 bg-pink-400 rounded-full animate-pulse" style={{ height: "10px", animationDelay: "0.1s" }}></div>
                        <div className="w-0.5 bg-pink-400 rounded-full animate-pulse" style={{ height: "8px", animationDelay: "0.2s" }}></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h4 className="font-medium text-white truncate text-sm">{currentSong.title}</h4>
                  <p className="text-xs text-white/50 truncate">{currentSong.artist}</p>
                </div>
              </div>

              {/* Time Display */}
              <div className="hidden sm:flex items-center gap-2 text-xs text-white/40 font-mono">
                <span>{formatTime(currentTime)}</span>
                <span>/</span>
                <span>{formatTime(duration)}</span>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={previousSong}
                  className="p-2 text-white/60 hover:text-white transition-colors"
                  title="Previous"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
                  </svg>
                </button>

                <button
                  onClick={togglePlayPause}
                  className="p-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full hover:scale-105 transition-transform"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6zM14 4h4v16h-4z"/>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </button>

                <button
                  onClick={nextSong}
                  className="p-2 text-white/60 hover:text-white transition-colors"
                  title="Next"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                  </svg>
                </button>

                {/* Shuffle */}
                <button
                  onClick={() => setIsShuffled(!isShuffled)}
                  className={`p-2 transition-colors ${isShuffled ? "text-pink-400" : "text-white/40 hover:text-white/60"}`}
                  title={`Shuffle ${isShuffled ? "On" : "Off"}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                  </svg>
                </button>
              </div>

              {/* External Links */}
              <div className="hidden sm:flex items-center gap-2">
                <a
                  href={`https://www.youtube.com/watch?v=${currentSong.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/40 hover:text-red-400 transition-colors"
                  title="Watch on YouTube"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a
                  href={getArtistLink(currentSong.category).spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/40 hover:text-[#1DB954] transition-colors"
                  title="Find on Spotify"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                </a>
                <a
                  href={getArtistLink(currentSong.category).ytMusic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/40 hover:text-red-400 transition-colors"
                  title="Find on YT Music"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/>
                  </svg>
                </a>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3 text-white/40">
              <span className="text-xl">🙏</span>
              <span className="text-sm">Select a bhajan to start listening</span>
            </div>
          )}

          {/* Footer */}
          {!currentSong && (
            <div className="mt-4 text-center text-white/30 text-xs">    
              <p>copyright © {new Date().getFullYear()} Ritesh Sharma BhaktiBhajan. All rights reserved.</p>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
