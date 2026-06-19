import React, { useState } from "react";
import { Book, LibraryState, ForumPost } from "../types";
import { 
  X, Download, Heart, ArrowRight, Share2, 
  MessageSquare, Star, BookOpen, Clock, Globe, Shield, CheckCircle 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BookDetailModalProps {
  book: Book;
  libraryState: LibraryState;
  forumPosts: ForumPost[];
  onClose: () => void;
  onToggleFavorite: () => void;
  onDownloadOffline: () => void;
  onStartReading: () => void;
  onPostReview: (text: string) => void;
}

export default function BookDetailModal({
  book,
  libraryState,
  forumPosts,
  onClose,
  onToggleFavorite,
  onDownloadOffline,
  onStartReading,
  onPostReview
}: BookDetailModalProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [shareSuccess, setShareSuccess] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState("");

  const friendsList = [
    { name: "Akbarjon", role: "Frontend Guru", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Akbarjon" },
    { name: "Laziza", role: "IELTS 8.0 Candidate", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Laziza" },
    { name: "Sherzod_Dev", role: "Dasturchi hamkasb", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Sherzod_Dev" },
    { name: "Madina_IELTS", role: "Ingliz tili fidoiysi", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Madina_IELTS" }
  ];

  const handleShareSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFriend) return;
    setShareSuccess(true);
    setTimeout(() => {
      setShareSuccess(false);
      setIsShareOpen(false);
      setSelectedFriend("");
    }, 2000);
  };

  const handlePostReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onPostReview(commentInput.trim());
    setCommentInput("");
  };

  const specificBookPosts = forumPosts.filter(p => p.bookId === book.id);

  return (
    <div className="fixed inset-0 z-45 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="relative w-full max-w-4xl bg-white dark:bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-100 dark:border-stone-850 flex flex-col md:flex-row max-h-[90vh]"
      >
        {/* Left Side: Modern Interactive Cover Card */}
        <div className={`w-full md:w-2/5 bg-gradient-to-br ${book.coverGradient} p-6 md:p-8 text-white flex flex-col justify-between relative overflow-hidden shrink-0`}>
          
          {/* Ambient background decoration */}
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
          <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-white/10 blur-2xl" />

          {/* Top navigation helper inside cover */}
          <div className="flex justify-between items-center z-10">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider">
              {book.category}
            </span>
            <div className="flex space-x-2">
              <button
                id="fav-toggle-btn"
                onClick={onToggleFavorite}
                className={`p-2 rounded-full transition-all backdrop-blur-md ${
                  libraryState.isFavorite 
                    ? "bg-red-500 text-white" 
                    : "bg-white/25 hover:bg-white/40 text-white"
                }`}
                title={libraryState.isFavorite ? "Sevimli ro'yxatdan o'chirish" : "Sevimli qilish"}
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>
              <button
                id="share-open-btn"
                onClick={() => setIsShareOpen(true)}
                className="p-2 rounded-full bg-white/25 hover:bg-white/40 text-white transition-all backdrop-blur-md"
                title="Do'stga ulashish"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Book Spine Presentation */}
          <div className="my-8 md:my-12 z-10">
            <h1 className="text-xl md:text-3xl font-extrabold tracking-tight drop-shadow-sm leading-tight">
              {book.title}
            </h1>
            <p className="text-white/80 text-xs md:text-sm mt-2 font-medium">By {book.author}</p>
            
            {/* Quick specifications inside cover */}
            <div className="flex items-center space-x-3 mt-6">
              <div className="flex items-center text-yellow-300">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-xs font-bold pl-1">{book.rating} / 5.0</span>
              </div>
              <span className="text-white/40">•</span>
              <span className="text-xs bg-black/20 px-2 py-0.5 rounded text-white/90">
                {book.difficulty}
              </span>
            </div>
          </div>

          {/* Reading Actions Panel */}
          <div className="space-y-3 z-10">
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-black/15 backdrop-blur-sm p-2 rounded-xl border border-white/10">
                <span className="block text-[10px] text-white/70 uppercase">Sahifalar</span>
                <span className="text-sm font-bold">{book.pages} varoq</span>
              </div>
              <div className="bg-black/15 backdrop-blur-sm p-2 rounded-xl border border-white/10">
                <span className="block text-[10px] text-white/70 uppercase">O'qish vaqti</span>
                <span className="text-sm font-bold">~{book.readingTime} daqiqa</span>
              </div>
            </div>

            {/* Offline download status indicator */}
            <div className="flex items-center justify-between text-[11px] text-white/90 bg-white/10 p-2.5 rounded-xl">
              <span className="font-medium">Oflayn rejim (Yuklab olish):</span>
              {libraryState.isDownloaded ? (
                <div className="flex items-center text-emerald-300 font-bold">
                  <CheckCircle className="w-3.5 h-3.5 mr-1" />
                  <span>Xotirada mavjud</span>
                </div>
              ) : (
                <button
                  id="book-download-btn"
                  onClick={onDownloadOffline}
                  className="px-2.5 py-1 bg-white text-stone-900 rounded-lg hover:bg-stone-105 font-bold transition-all flex items-center gap-1 scale-95"
                >
                  <Download className="w-3 h-3" />
                  Yuklab olish
                </button>
              )}
            </div>
          </div>

          {/* Close Details Button on Mobile */}
          <button
            id="detail-close-btn-cover"
            onClick={onClose}
            className="md:hidden absolute top-4 left-4 p-2 rounded-full bg-black/40 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Right Side: Tabular Description & Built-in Forum Reviews */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between overflow-y-auto h-full">
          <div>
            {/* Top row with closing button */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xs uppercase font-bold text-amber-500 tracking-wider">
                  QO'LLANMA TAVSIFI & REVIEWLAR
                </h3>
                <div className="text-xs text-stone-500 flex items-center gap-1.5 mt-0.5">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Til: {book.language}</span>
                  <span>•</span>
                  <Shield className="w-3.5 h-3.5" />
                  <span>Tizim: Oflayn o'rganish</span>
                </div>
              </div>
              <button
                id="modal-close-main"
                onClick={onClose}
                className="hidden md:flex p-2 hover:bg-stone-100 rounded-full text-stone-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Rich Synopsis paragraph */}
            <p className="text-xs md:text-sm text-stone-650 leading-relaxed bg-stone-50 dark:bg-stone-950/40 p-4 rounded-2xl mb-6">
              {book.description}
            </p>

            {/* Book Specific Reviews list / Forum Mini-Box */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-bold text-stone-850 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-indigo-500" />
                  Ushbu kitob bo'yicha muhokamalar ({specificBookPosts.length})
                </h4>
              </div>

              {specificBookPosts.length === 0 ? (
                <div className="text-center p-6 border-2 border-dashed border-stone-250 rounded-2xl">
                  <p className="text-xs text-stone-550 italic">
                    Ushbu qo'llanma bo'yicha hali muhokamalar boshlanmagan. Birinchi bo'lib o'z savolingiz yoki fikringizni qoldiring!
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                  {specificBookPosts.map((post) => (
                    <div 
                      key={post.id} 
                      className="p-3 bg-stone-50 dark:bg-stone-950/20 rounded-xl border border-stone-100 dark:border-stone-850 text-xs text-stone-700 flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img 
                            src={post.userAvatar} 
                            alt={post.username} 
                            referrerPolicy="no-referrer"
                            className="w-5 h-5 rounded-full ring-1 ring-amber-500/20" 
                          />
                          <span className="font-extrabold text-stone-900 dark:text-stone-100">{post.username}</span>
                        </div>
                        <span className="text-[10px] text-stone-550">{new Date(post.date).toLocaleDateString("uz-UZ")}</span>
                      </div>
                      <p className="line-clamp-2 italic text-stone-650">"{post.text}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Post quick question/review input inside details sheet */}
            <form onSubmit={handlePostReviewSubmit} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Kitob yuzasidan izoh qoldiring yoki forumda savol bering..."
                  className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button
                  id="post-quick-comment"
                  type="submit"
                  className="px-3.5 py-2.5 bg-stone-900 hover:bg-stone-950 dark:bg-stone-800 dark:hover:bg-stone-750 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Yuborish
                </button>
              </div>
            </form>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-stone-100 dark:border-stone-850">
            {/* If started, show continue button */}
            <button
              id="start-study-btn"
              onClick={onStartReading}
              className="flex-1 py-3 px-6 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md group"
            >
              <BookOpen className="w-4 h-4" />
              <span>
                {libraryState.isFinished 
                  ? "Qayta O'qish" 
                  : libraryState.isStarted 
                    ? "Darsni Davom Ettirish" 
                    : "Qo'llanmani O'qish (Oflayn)"}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Recommendations and Friendship Sharing Overlay Panel */}
        <AnimatePresence>
          {isShareOpen && (
            <motion.div
              style={{ contentVisibility: "auto" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-stone-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            >
              <div className="p-6 bg-white dark:bg-stone-900 rounded-3xl w-full max-w-md shadow-2xl border border-stone-100 dark:border-stone-800 text-stone-900 dark:text-stone-100">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2 text-amber-500">
                    <Share2 className="w-5 h-5 animate-pulse" />
                    <h4 className="font-bold text-sm">Do'stlarga kitob ulashish</h4>
                  </div>
                  <button 
                    id="share-close-btn"
                    onClick={() => setIsShareOpen(false)}
                    className="p-1 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-stone-550 mb-4 leading-relaxed">
                  Ushbu o'quv qo'llanmani do'stlaringiz bilan baham ko'ring. Tanlangan hamkoringizga ushbu tavsiya zudlik bilan simulyatsiya qilinadi.
                </p>

                {shareSuccess ? (
                  <div className="text-center py-6 space-y-2">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-emerald-500">
                      Tavsiya do'stingizga muvaffaqiyatli yuborildi!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleShareSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold mb-2 block">Kutubxonangizdagi do'stlardan birini tanlang:</label>
                      <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                        {friendsList.map((f, idx) => (
                          <div
                            key={idx}
                            onClick={() => setSelectedFriend(f.name)}
                            className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all ${
                              selectedFriend === f.name 
                                ? "bg-amber-500/10 border-amber-500" 
                                : "hover:bg-stone-50 border-stone-100 dark:border-stone-800 dark:hover:bg-stone-850"
                            }`}
                          >
                            <img 
                              src={f.avatar} 
                              alt={f.name} 
                              referrerPolicy="no-referrer"
                              className="w-8 h-8 rounded-full" 
                            />
                            <div>
                              <p className="text-xs font-bold">{f.name}</p>
                              <p className="text-[10px] text-stone-500">{f.role}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      id="sharesubmit-btn"
                      type="submit"
                      disabled={!selectedFriend}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold text-white transition-all ${
                        selectedFriend 
                          ? "bg-amber-500 hover:bg-amber-600" 
                          : "bg-stone-300 cursor-not-allowed"
                      }`}
                    >
                      Tavsiya yuborish
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
