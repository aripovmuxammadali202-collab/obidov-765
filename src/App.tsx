import React, { useState, useEffect } from "react";
import { Book, LibraryState, UserGoal, ReadingSession, ForumPost, ForumPostReply, UserNote } from "./types";
import { mockBooks, mockForumInitial, categories } from "./data/books";
import Sidebar from "./components/Sidebar";
import Reader from "./components/Reader";
import BookDetailModal from "./components/BookDetailModal";
import StatsDashboard from "./components/StatsDashboard";
import Forum from "./components/Forum";
import { 
  Search, BookOpen, Heart, Download, CheckCircle, 
  ArrowRight, BookMarked, HelpCircle, Trophy, Sparkles, 
  ExternalLink, Calendar, ListFilter, Star, Globe, Clock, MessageSquare 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  
  // 1. Core Reactive States backed up in local storage
  const [activeTab, setActiveTab] = useState<string>(() => {
    return localStorage.getItem("active_tab_v2") || "home";
  });

  const [libraryStates, setLibraryStates] = useState<LibraryState[]>(() => {
    const saved = localStorage.getItem("lib_states_v2");
    // Initialize starting blank state for all mock books
    if (saved) return JSON.parse(saved);
    return mockBooks.map(b => ({
      bookId: b.id,
      isFavorite: b.id === "js-asoslari" || b.id === "moliya-asoslari", // pre-favorite two books
      isDownloaded: b.id === "js-asoslari", // pre-download one book as standard
      isStarted: false,
      isFinished: false,
      currentPage: 0,
      dateAdded: new Date().toISOString(),
      notes: []
    }));
  });

  const [forumPosts, setForumPosts] = useState<ForumPost[]>(() => {
    const saved = localStorage.getItem("forum_posts_v2");
    return saved ? JSON.parse(saved) : mockForumInitial;
  });

  const [studySessions, setStudySessions] = useState<ReadingSession[]>(() => {
    const saved = localStorage.getItem("study_sessions_v2");
    if (saved) return JSON.parse(saved);
    // Seed default historical sessions to make the dashboard charts beautiful and active
    return [
      { date: "2026-06-13", minutesRead: 15, pagesRead: 10 },
      { date: "2026-06-14", minutesRead: 25, pagesRead: 18 },
      { date: "2026-06-15", minutesRead: 8, pagesRead: 5 },
      { date: "2026-06-16", minutesRead: 30, pagesRead: 20 },
      { date: "2026-06-17", minutesRead: 18, pagesRead: 12 },
      { date: "2026-06-18", minutesRead: 22, pagesRead: 15 }
    ];
  });

  const [userGoal, setUserGoal] = useState<UserGoal>(() => {
    const saved = localStorage.getItem("user_goal_v2");
    return saved ? JSON.parse(saved) : { month: "2026-06", targetBooks: 5 };
  });

  const [currentUsername, setCurrentUsername] = useState<string>(() => {
    return localStorage.getItem("app_nickname_v2") || "Muxammadali";
  });

  // Active view states
  const [selectedBookDetail, setSelectedBookDetail] = useState<Book | null>(null);
  const [activeReadingBook, setActiveReadingBook] = useState<Book | null>(null);

  // Search & Catalog Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  // Local notifications drawer state
  const [notif, setNotif] = useState<string | null>(null);

  // 2. Local Storage Sync Side-Effects
  useEffect(() => {
    localStorage.setItem("active_tab_v2", activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem("lib_states_v2", JSON.stringify(libraryStates));
  }, [libraryStates]);

  useEffect(() => {
    localStorage.setItem("forum_posts_v2", JSON.stringify(forumPosts));
  }, [forumPosts]);

  useEffect(() => {
    localStorage.setItem("study_sessions_v2", JSON.stringify(studySessions));
  }, [studySessions]);

  useEffect(() => {
    localStorage.setItem("user_goal_v2", JSON.stringify(userGoal));
  }, [userGoal]);

  useEffect(() => {
    localStorage.setItem("app_nickname_v2", currentUsername);
  }, [currentUsername]);

  const triggerToast = (msg: string) => {
    setNotif(msg);
    setTimeout(() => {
      setNotif(null);
    }, 3500);
  };

  // 3. Command Handlers
  const handleToggleFavorite = (bookId: string) => {
    setLibraryStates(prev => prev.map(state => {
      if (state.bookId === bookId) {
        const nextFav = !state.isFavorite;
        triggerToast(nextFav ? "Kitob sevimlilar ro'yxatiga qo'shildi!" : "Sevimlilardan o'chirildi.");
        return { ...state, isFavorite: nextFav };
      }
      return state;
    }));
  };

  const handleDownloadBook = (bookId: string) => {
    setLibraryStates(prev => prev.map(state => {
      if (state.bookId === bookId) {
        triggerToast("Qo'llanma xotiraga muvaffaqiyatli yuklandi! Endi uni internet bo'lmaganda o'qishingiz mumkin.");
        return { ...state, isDownloaded: true };
      }
      return state;
    }));
  };

  const handleUpdateBookState = (bookId: string, updated: Partial<LibraryState>) => {
    setLibraryStates(prev => prev.map(state => {
      if (state.bookId === bookId) {
        return { ...state, ...updated };
      }
      return state;
    }));
  };

  const handleAddSessionStats = (pages: number, minutes: number) => {
    const today = new Date().toISOString().split("T")[0];
    
    setStudySessions(prev => {
      let found = false;
      const next = prev.map(s => {
        if (s.date === today) {
          found = true;
          return {
            ...s,
            pagesRead: s.pagesRead + pages,
            minutesRead: s.minutesRead + minutes
          };
        }
        return s;
      });

      if (!found) {
        return [...next, { date: today, pagesRead: pages, minutesRead: minutes }];
      }
      return next;
    });
  };

  // 4. Forum Actions & Intelligent Mock Peers Simulator
  const handlePostForumComment = (bookId: string, text: string) => {
    const newPost: ForumPost = {
      id: "usr-" + Date.now(),
      bookId: bookId === "all" ? "general" : bookId,
      username: currentUsername,
      userAvatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${currentUsername}`,
      text,
      date: new Date().toISOString(),
      likes: 0,
      likedBy: [],
      replies: []
    };

    setForumPosts(prev => [newPost, ...prev]);
    triggerToast("Fikringiz forumga muvaffaqiyatli joylandi! 👍");

    // Smart Simulator: A fellow peer responds with scientific context after 1.8 seconds!
    setTimeout(() => {
      const peers = [
        { name: "Akbarjon", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Akbarjon", msg: "Ajoyib fikr bildirdingiz! Men ham ayni shu qo'llanma ustida ish olib boryapman. Savollar bormi?" },
        { name: "Prof. Dilshod", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Dilshod", msg: "Juda to'g'ri nuqtani ko'taribsiz. Darslik bo'limlarida berilgan formulalarni amaliyotda hisoblab, konspekt qilib borishni unutmang." },
        { name: "Laziza", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Laziza", msg: "Rahmat! Menga ham bu darslik va imtihon savollari juda ma'qul tushdi." }
      ];

      const chosenPeer = peers[Math.floor(Math.random() * peers.length)];

      const automatedReply: ForumPostReply = {
        id: "rep-" + Date.now(),
        username: chosenPeer.name,
        userAvatar: chosenPeer.avatar,
        text: `Salom ${currentUsername}, ${chosenPeer.msg}`,
        date: new Date().toISOString()
      };

      setForumPosts(currentPosts => currentPosts.map(p => {
        if (p.id === newPost.id) {
          return { ...p, replies: [...p.replies, automatedReply] };
        }
        return p;
      }));
      triggerToast(`${chosenPeer.name} sizning postingizga javob yozdi!`);
    }, 2200);
  };

  const handlePostForumReply = (postId: string, text: string) => {
    const newReply: ForumPostReply = {
      id: "usr-rep-" + Date.now(),
      username: currentUsername,
      userAvatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${currentUsername}`,
      text,
      date: new Date().toISOString()
    };

    setForumPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, replies: [...p.replies, newReply] };
      }
      return p;
    }));
    triggerToast("Javobingiz yuklandi.");

    // Trigger feedback simulation
    setTimeout(() => {
      triggerToast("Boshqa foydalanuvchilar sizning javobingizni o'qimoqda...");
    }, 1500);
  };

  const handleToggleLikePost = (postId: string) => {
    setForumPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const alreadyLiked = p.likedBy.includes(currentUsername);
        return {
          ...p,
          likes: alreadyLiked ? p.likes - 1 : p.likes + 1,
          likedBy: alreadyLiked ? p.likedBy.filter(u => u !== currentUsername) : [...p.likedBy, currentUsername]
        };
      }
      return p;
    }));
  };

  const handleDeletePost = (postId: string) => {
    setForumPosts(prev => prev.filter(p => p.id !== postId));
    triggerToast("Post o'chirildi.");
  };

  // 5. Query Filters
  const filteredBooks = mockBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          book.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || book.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "all" || book.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  // Calculate local time display greeting welcome
  const getGreeting = () => {
    const hour = parseInt(new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit" }));
    if (hour < 6) return "Hayrli tun 🌌";
    if (hour < 12) return "Xayrli tong 🌅";
    if (hour < 17) return "Xayrli kun ☀️";
    return "Xayrli kech 🌙";
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans pb-16 md:pb-0">
      
      {/* Dynamic Pop notification toast bar */}
      <AnimatePresence>
        {notif && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 16 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-stone-900 border border-amber-500/20 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-2 text-xs font-bold"
          >
            <Sparkles className="w-4.5 h-4.5 text-amber-500 animate-pulse" />
            <span>{notif}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating navigation rail drawer */}
      <Sidebar 
        activeTab={activeTab} 
        onSetActiveTab={setActiveTab} 
        currentUsername={currentUsername} 
      />

      {/* Main viewport area */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden min-h-screen">
        
        {/* TAB 1: Bosh Sahifa (Dashboard & Recommendation Carousel) */}
        {activeTab === "home" && (
          <div className="space-y-8 max-w-6xl mx-auto">
            
            {/* Elegant glass welcome panel tailored to user */}
            <div className="relative bg-gradient-to-br from-indigo-950 via-slate-900 to-stone-900 p-6 md:p-10 rounded-[32px] text-white overflow-hidden shadow-lg border border-white/5">
              
              <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-amber-500/10 blur-3xl" />
              <div className="absolute left-1/2 -bottom-24 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl" />

              <div className="relative z-10 space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                  Virtual Dars Xonasi
                </span>
                
                <h1 className="text-xl md:text-3xl font-black tracking-tight leading-tight">
                  {getGreeting()}, {currentUsername}! <br />
                  <span className="text-stone-300 font-medium text-sm md:text-base">Bugun qaysi o'quv qo'llanmani davom ettiramiz?</span>
                </h1>

                <div className="flex flex-wrap gap-4 pt-1">
                  <button
                    id="welcome-explore-btn"
                    onClick={() => setActiveTab("catalog")}
                    className="px-5 py-2.5 bg-amber-500 text-white hover:bg-amber-600 transition-colors text-xs font-bold rounded-xl flex items-center space-x-1 shadow-sm shadow-amber-500/10"
                  >
                    <span>Katalogga o'tish</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    id="welcome-stats-btn"
                    onClick={() => setActiveTab("stats")}
                    className="px-5 py-2.5 bg-white/10 hover:bg-white/15 transition-all text-xs font-bold rounded-xl border border-white/10 text-white"
                  >
                    Statistikani kuzatish
                  </button>
                </div>
              </div>
            </div>

            {/* Currently reading block with interactive progress bar */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-black uppercase text-stone-500 flex items-center gap-1">
                  <Clock className="w-4.5 h-4.5 text-amber-500" />
                  Hozirda o'qilayotgan kitoblar
                </h2>
                <span className="text-xs text-stone-500">
                  Jami active: {libraryStates.filter(s => s.isStarted && !s.isFinished).length} ta
                </span>
              </div>

              {libraryStates.filter(s => s.isStarted && !s.isFinished).length === 0 ? (
                <div className="bg-white dark:bg-stone-900 border border-stone-200/50 dark:border-stone-850 p-6 rounded-2xl text-center space-y-3">
                  <p className="text-xs text-stone-550 italic">Sizda hozircha ohiroyatda o'qilayotgan qo'llanmalar yo'q.</p>
                  <button
                    onClick={() => setActiveTab("catalog")}
                    className="px-4 py-2 bg-stone-900 dark:bg-stone-800 text-white text-[11px] font-bold rounded-xl hover:bg-stone-105"
                  >
                    Yangi kitob tanlash
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {libraryStates.filter(s => s.isStarted && !s.isFinished).map((state) => {
                    const book = mockBooks.find(b => b.id === state.bookId)!;
                    const completion = Math.round((state.currentPage / book.pages) * 100);
                    
                    return (
                      <div 
                        key={state.bookId}
                        className="bg-white dark:bg-stone-900 p-4 rounded-3xl border border-stone-100 dark:border-stone-850 shadow-xs flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => {
                          setSelectedBookDetail(book);
                        }}
                      >
                        <div className={`w-12 h-16 shrink-0 bg-gradient-to-br ${book.coverGradient} rounded-lg shadow-sm`} />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xs font-black text-stone-900 dark:text-stone-150 truncate">{book.title}</h3>
                          <p className="text-[10px] text-stone-500">Muallif: {book.author}</p>
                          
                          {/* Progress slider bar */}
                          <div className="space-y-1 mt-2">
                            <div className="w-full bg-stone-100 dark:bg-stone-800 h-1.5 rounded-full overflow-hidden">
                              <div 
                                className="bg-amber-500 h-full rounded-full transition-all duration-300" 
                                style={{ width: `${completion}%` }}
                              />
                            </div>
                            <div className="flex justify-between items-center text-[9px] font-mono text-stone-500">
                              <span>{completion}% o'qildi</span>
                              <span>P. {state.currentPage}/{book.pages}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Academic Carousel Grid Recommended learning guides */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-black uppercase text-stone-500 flex items-center gap-1">
                  <Star className="w-4.5 h-4.5 text-amber-500 fill-current" />
                  Kutubxona Tavsiyalari:
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockBooks.slice(0, 3).map((book) => {
                  const state = libraryStates.find(s => s.bookId === book.id)!;
                  return (
                    <div
                      key={book.id}
                      onClick={() => setSelectedBookDetail(book)}
                      className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-100 dark:border-stone-850 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col group"
                    >
                      {/* Colorful Top Header Spine of Card */}
                      <div className={`h-28 bg-gradient-to-br ${book.coverGradient} p-4 text-white flex flex-col justify-between relative`}>
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="self-start text-[8px] font-bold tracking-widest uppercase bg-white/25 px-2 py-0.5 rounded-md">
                          {book.category}
                        </span>
                        
                        <div>
                          <h3 className="text-xs font-black tracking-tight leading-tight truncate">{book.title}</h3>
                          <p className="text-[10px] text-white/80 font-medium">By {book.author}</p>
                        </div>
                      </div>

                      {/* Summary text beneath */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <p className="text-[11px] text-stone-550 leading-relaxed line-clamp-3">
                          {book.description}
                        </p>

                        <div className="flex justify-between items-center pt-2 text-[10px] border-t border-stone-50 dark:border-stone-850">
                          <span className="font-semibold text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded">
                            {book.difficulty}
                          </span>
                          <span className="flex items-center text-stone-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {book.readingTime} daq
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: Katalog / Izlash */}
        {activeTab === "catalog" && (
          <div className="space-y-6 max-w-6xl mx-auto">
            
            {/* Header filters catalog */}
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-black text-stone-900 dark:text-stone-100 uppercase">
                  O'quv qo'llanmalari katalogi
                </h2>
                <p className="text-xs text-stone-500">
                  Izlash, toifalash hamda qiyinchilik datchigi yordamida o'zingizga kerakli bo'lgan o'quv qo'llanmalarni toping.
                </p>
              </div>

              {/* Dynamic Search Box Input and Selector */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-stone-400 w-4 h-4" />
                  <input
                    id="catalog-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Qo'llanma nomi, muallifi yoki mavzu bo'yicha qidiring..."
                    className="w-full text-xs pl-10 pr-4 py-3 bg-white dark:bg-stone-900 border border-stone-250 dark:border-stone-800 rounded-2xl focus:outline-none focus:ring-1 focus:ring-amber-500 shadow-xs"
                  />
                </div>

                {/* Difficulty Badge picker */}
                <select
                  id="difficulty-filter-select"
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-4 py-2 bg-white dark:bg-stone-900 border border-stone-250 dark:border-stone-800 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500 shadow-xs"
                >
                  <option value="all">Barcha Darajalar</option>
                  <option value="Boshlang'ich">Boshlang'ich (Daraja)</option>
                  <option value="O'rta">O'rta (Daraja)</option>
                  <option value="Murakkab">Murakkab (Daraja)</option>
                </select>
              </div>

              {/* Category Pills Scroller */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 max-w-full">
                <button
                  id="cat-pill-all"
                  onClick={() => setSelectedCategory("all")}
                  className={`px-4.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${
                    selectedCategory === "all" 
                      ? "bg-amber-500 text-white shadow-xs" 
                      : "bg-white dark:bg-stone-900 border border-stone-250 dark:border-stone-800 hover:bg-stone-100"
                  }`}
                >
                  Barchasi
                </button>
                {categories.map((cat, idx) => (
                  <button
                    id={`cat-pill-${idx}`}
                    key={idx}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${
                      selectedCategory === cat 
                        ? "bg-amber-500 text-white shadow-xs" 
                        : "bg-white dark:bg-stone-900 border border-stone-250 dark:border-stone-800 hover:bg-stone-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Book lists layout grids */}
            {filteredBooks.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-stone-900 rounded-3xl border border-dashed border-stone-250">
                <HelpCircle className="w-10 h-10 text-stone-400 mx-auto mb-2" />
                <p className="text-xs text-stone-500 italic">Siz kiritgan so'rov bo'yicha hech qanday darslik topilmadi.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBooks.map((book) => {
                  const state = libraryStates.find(s => s.bookId === book.id)!;
                  return (
                    <div
                      key={book.id}
                      onClick={() => setSelectedBookDetail(book)}
                      className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-100 dark:border-stone-850 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between group height-full"
                    >
                      {/* Spine / Top block color of card */}
                      <div className={`h-32 bg-gradient-to-br ${book.coverGradient} p-4.5 text-white flex flex-col justify-between relative`}>
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        
                        <div className="flex justify-between items-start">
                          <span className="text-[8px] font-bold tracking-widest uppercase bg-white/25 px-2 py-0.5 rounded-md">
                            {book.category}
                          </span>
                          
                          {/* Checked tags showing favorite or downloaded */}
                          <div className="flex space-x-1">
                            {state.isFavorite && (
                              <div className="w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] shadow-sm">
                                <Heart className="w-2.5 h-2.5 fill-current" />
                              </div>
                            )}
                            {state.isDownloaded && (
                              <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] shadow-sm" title="Oflayn dars tayyor">
                                <Download className="w-2.5 h-2.5" />
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xs md:text-sm font-black tracking-tight leading-tight truncate">{book.title}</h3>
                          <p className="text-[10px] text-white/80 font-medium">By {book.author}</p>
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
                        <p className="text-[11px] text-stone-550 leading-relaxed line-clamp-3">
                          {book.description}
                        </p>

                        <div className="flex justify-between items-center pt-2 text-[10px] border-t border-stone-50 dark:border-stone-800">
                          <span className="font-semibold text-amber-600 bg-amber-500/10 px-2.5 py-0.5 rounded-lg">
                            {book.difficulty}
                          </span>
                          <span className="flex items-center text-stone-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {book.readingTime} daq
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}

        {/* TAB 3: Shaxsiy kutubxona */}
        {activeTab === "library" && (
          <div className="space-y-6 max-w-6xl mx-auto">
            
            {/* Header details */}
            <div>
              <h2 className="text-xl font-black text-stone-900 dark:text-stone-100 uppercase flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-amber-500" />
                Mening Shaxsiy Kutubxonam
              </h2>
              <p className="text-xs text-stone-550">
                Sevimli asarlar, xotiraga yuklab olingan qo'llanmalar va o'qish jarayoni yakunlangan asarlaringizni ushbu maxsus javonda saqlang.
              </p>
            </div>

            {/* Quick counters summary widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              <div className="p-3 bg-white dark:bg-stone-900 border rounded-2xl">
                <span className="block text-[9px] text-stone-500 uppercase">Sevimli kitoblar</span>
                <span className="text-base font-black text-stone-900 dark:text-stone-100">
                  {libraryStates.filter(s => s.isFavorite).length} ta
                </span>
              </div>
              <div className="p-3 bg-white dark:bg-stone-900 border rounded-2xl">
                <span className="block text-[9px] text-stone-500 uppercase">Yuklab olinganlar</span>
                <span className="text-base font-black text-stone-900 dark:text-stone-100">
                  {libraryStates.filter(s => s.isDownloaded).length} ta
                </span>
              </div>
              <div className="p-3 bg-white dark:bg-stone-900 border rounded-2xl">
                <span className="block text-[9px] text-stone-500 uppercase">O'qilyapti</span>
                <span className="text-base font-black text-stone-900 dark:text-stone-100">
                  {libraryStates.filter(s => s.isStarted && !s.isFinished).length} ta
                </span>
              </div>
              <div className="p-3 bg-white dark:bg-stone-900 border rounded-2xl">
                <span className="block text-[9px] text-stone-500 uppercase">Tugallangan asarlar</span>
                <span className="text-base font-black text-stone-900 dark:text-stone-100">
                  {libraryStates.filter(s => s.isFinished).length} ta
                </span>
              </div>
            </div>

            {/* Real Library shelf filter visual widgets */}
            <div className="space-y-8">
              
              {/* Category 1: Sevimlilar list */}
              <div>
                <h3 className="text-xs font-black uppercase text-stone-500 tracking-wider mb-3 flex items-center gap-1">
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                  Saralangan / Sevimli darsliklar
                </h3>
                {libraryStates.filter(s => s.isFavorite).length === 0 ? (
                  <p className="text-xs text-stone-550 italic bg-white dark:bg-stone-900/40 p-4 border rounded-2xl">Hali sevimlilarga darsliklar qo'shilmagan.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {libraryStates.filter(s => s.isFavorite).map((state) => {
                      const book = mockBooks.find(b => b.id === state.bookId)!;
                      return (
                        <div 
                          key={book.id} 
                          onClick={() => setSelectedBookDetail(book)}
                          className="bg-white dark:bg-stone-900 border p-3.5 rounded-2xl cursor-pointer hover:shadow-xs transition-shadow flex items-center space-x-3.5"
                        >
                          <div className={`w-12 h-16 bg-gradient-to-br ${book.coverGradient} rounded-lg`} />
                          <div className="overflow-hidden">
                            <span className="text-[10px] text-amber-500 font-bold">{book.category}</span>
                            <h4 className="text-xs font-black text-stone-900 dark:text-stone-100 truncate">{book.title}</h4>
                            <p className="text-[9px] text-stone-500">By {book.author}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Category 2: Oflayn downloaded list */}
              <div>
                <h3 className="text-xs font-black uppercase text-stone-500 tracking-wider mb-3 flex items-center gap-1">
                  <Download className="w-4 h-4 text-emerald-500" />
                  Oflayn o'qish uchun yuklanganlar (Lokal Xotirada)
                </h3>
                {libraryStates.filter(s => s.isDownloaded).length === 0 ? (
                  <p className="text-xs text-stone-550 italic bg-white dark:bg-stone-900/40 p-4 border rounded-2xl">Hozircha oflayn rejimda yuklab olingan asarlar yo'q.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {libraryStates.filter(s => s.isDownloaded).map((state) => {
                      const book = mockBooks.find(b => b.id === state.bookId)!;
                      return (
                        <div 
                          key={book.id} 
                          onClick={() => setSelectedBookDetail(book)}
                          className="bg-white dark:bg-stone-900 border p-3.5 rounded-2xl cursor-pointer hover:shadow-xs transition-shadow flex justify-between items-center"
                        >
                          <div className="flex items-center space-x-3.5 overflow-hidden">
                            <div className={`w-12 h-16 bg-gradient-to-br ${book.coverGradient} rounded-lg shrink-0`} />
                            <div className="overflow-hidden">
                              <span className="text-[10px] text-amber-500 font-bold">{book.category}</span>
                              <h4 className="text-xs font-black text-stone-900 dark:text-stone-100 truncate">{book.title}</h4>
                              <p className="text-[9px] text-stone-500">Oflayn o'qishga tayyor</p>
                            </div>
                          </div>
                          
                          <div className="w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                            <CheckCircle className="w-4 h-4" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 4: Statistika va Maqsadlar */}
        {activeTab === "stats" && (
          <StatsDashboard 
            libraryStates={libraryStates} 
            books={mockBooks} 
            sessions={studySessions} 
            currentGoal={userGoal} 
            onUpdateGoalTarget={(newTarget) => setUserGoal(prev => ({ ...prev, targetBooks: newTarget }))} 
          />
        )}

        {/* TAB 5: Forum */}
        {activeTab === "forum" && (
          <Forum 
            books={mockBooks} 
            posts={forumPosts} 
            currentUsername={currentUsername} 
            onPostComment={handlePostForumComment} 
            onPostReply={handlePostForumReply} 
            onToggleLike={handleToggleLikePost} 
            onDeletePost={handleDeletePost} 
            onChangeUsername={setCurrentUsername} 
          />
        )}

      </main>

      {/* MODAL 1: Detail drawer view panel */}
      <AnimatePresence>
        {selectedBookDetail && (
          <BookDetailModal
            book={selectedBookDetail}
            libraryState={libraryStates.find(s => s.bookId === selectedBookDetail.id)!}
            forumPosts={forumPosts}
            onClose={() => setSelectedBookDetail(null)}
            onToggleFavorite={() => handleToggleFavorite(selectedBookDetail.id)}
            onDownloadOffline={() => handleDownloadBook(selectedBookDetail.id)}
            onStartReading={() => {
              const currentActive = selectedBookDetail;
              setSelectedBookDetail(null);
              setActiveReadingBook(currentActive);
            }}
            onPostReview={(text) => handlePostForumComment(selectedBookDetail.id, text)}
          />
        )}
      </AnimatePresence>

      {/* MODAL 2: Full Screen Custom Immersive Reader View */}
      {activeReadingBook && (
        <Reader
          book={activeReadingBook}
          libraryState={libraryStates.find(s => s.bookId === activeReadingBook.id)!}
          onClose={() => setActiveReadingBook(null)}
          onUpdateState={(updated) => handleUpdateBookState(activeReadingBook.id, updated)}
          onAddSessionStats={handleAddSessionStats}
        />
      )}

    </div>
  );
}
