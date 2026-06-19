import React, { useState } from "react";
import { Book, ForumPost, ForumPostReply } from "../types";
import { 
  MessageSquare, Send, Heart, Reply, ArrowRight, 
  Trash2, Filter, Sparkles, BookOpen, MessageCircle, AlertCircle 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ForumProps {
  books: Book[];
  posts: ForumPost[];
  currentUsername: string;
  onPostComment: (bookId: string, text: string) => void;
  onPostReply: (postId: string, text: string) => void;
  onToggleLike: (postId: string) => void;
  onDeletePost: (postId: string) => void;
  onChangeUsername: (name: string) => void;
}

export default function Forum({
  books,
  posts,
  currentUsername,
  onPostComment,
  onPostReply,
  onToggleLike,
  onDeletePost,
  onChangeUsername
}: ForumProps) {
  const [selectedThread, setSelectedThread] = useState<string>("all"); // 'all' or book.id
  const [newPostText, setNewPostText] = useState("");
  const [replyInputText, setReplyInputText] = useState<{ [postId: string]: string }>({});
  const [activeReplyBox, setActiveReplyBox] = useState<string | null>(null);
  
  // Custom screen-name editor state
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(currentUsername);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    onPostComment(selectedThread, newPostText.trim());
    setNewPostText("");
  };

  const handleCreateReply = (postId: string) => {
    const text = replyInputText[postId];
    if (!text || !text.trim()) return;
    onPostReply(postId, text.trim());
    setReplyInputText(prev => ({ ...prev, [postId]: "" }));
    setActiveReplyBox(null);
  };

  const handleSaveUsername = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onChangeUsername(nameInput.trim());
    setIsEditingName(false);
  };

  // Filter posts based on the thread chosen
  const filteredPosts = selectedThread === "all" 
    ? posts 
    : posts.filter(p => p.bookId === selectedThread);

  const currentBookObj = books.find(b => b.id === selectedThread);

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-1">
      
      {/* Top Banner & Screen Name adjuster */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-stone-900 dark:to-stone-950 p-5 rounded-3xl border border-amber-300/10 dark:border-stone-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-amber-700 dark:text-amber-500 uppercase flex items-center gap-2">
            <MessageSquare className="w-5 h-5 animate-pulse" />
            Akademik Muhokamalar Forumi
          </h2>
          <p className="text-xs text-stone-550 mt-1">
            Qiyin darslarni, formulasini yoki kod xatoliklarini boshqa do'stlar va talabalar bilan birgalikda yeching.
          </p>
        </div>

        {/* User Screen profile */}
        <div className="bg-white dark:bg-stone-900 border px-3.5 py-2.5 rounded-2xl shadow-xs flex items-center space-x-3 shrink-0">
          <img 
            src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${currentUsername}`} 
            alt={currentUsername} 
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full bg-amber-100" 
          />
          <div>
            {isEditingName ? (
              <form onSubmit={handleSaveUsername} className="flex gap-1.5">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={15}
                  className="px-2 py-0.5 text-xs rounded border bg-transparent focus:outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-2 py-0.5 bg-amber-500 text-white rounded text-[10px] font-bold"
                >
                  OK
                </button>
              </form>
            ) : (
              <div className="flex items-center space-x-2">
                <div>
                  <p className="text-[10px] text-stone-500 uppercase">Profil nomingiz</p>
                  <p className="text-xs font-black text-stone-900 dark:text-stone-100">{currentUsername}</p>
                </div>
                <button
                  id="rename-username-btn"
                  onClick={() => setIsEditingName(true)}
                  className="text-xs text-amber-500 hover:underline hover:text-amber-600 font-bold"
                >
                  O'zgartirish
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grid: Left - Thread select, Right - Threads feeds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Topics list choosing filter */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-stone-900 p-4 rounded-3xl border border-stone-100 dark:border-stone-850 shadow-xs">
            <h3 className="text-xs font-black uppercase text-stone-500 tracking-wider mb-3 flex items-center gap-1">
              <Filter className="w-4 h-4 text-amber-500" />
              Mavzular Kanallari
            </h3>

            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedThread("all")}
                className={`w-full text-left p-3 rounded-2xl text-xs font-semibold flex items-center justify-between transition-all ${
                  selectedThread === "all" 
                    ? "bg-amber-500 text-white shadow-sm" 
                    : "hover:bg-stone-50 dark:hover:bg-stone-950"
                }`}
              >
                <span className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Mavzular barchasi
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${selectedThread === "all" ? "bg-white/20" : "bg-stone-100 dark:bg-stone-800"}`}>
                  {posts.length}
                </span>
              </button>

              {books.map((book) => {
                const pCount = posts.filter(p => p.bookId === book.id).length;
                return (
                  <button
                    key={book.id}
                    onClick={() => setSelectedThread(book.id)}
                    className={`w-full text-left p-3 rounded-2xl text-xs font-semibold flex items-center justify-between transition-all ${
                      selectedThread === book.id 
                        ? "bg-amber-500 text-white shadow-sm" 
                        : "hover:bg-stone-50 dark:hover:bg-stone-950"
                    }`}
                  >
                    <span className="truncate pr-2 flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      {book.title}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${selectedThread === book.id ? "bg-white/20" : "bg-stone-100 dark:bg-stone-850"}`}>
                      {pCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick study guidelines info and note */}
          <div className="bg-stone-100/60 dark:bg-stone-950/20 rounded-2xl border border-stone-250 p-4 text-xs space-y-2">
            <h4 className="font-extrabold text-stone-950 dark:text-stone-150 flex items-center gap-1">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Muhokama Odobi:
            </h4>
            <p className="text-stone-550 leading-relaxed">
              Bu kutubxona o'quv qo'llanmalari bo'limida masalalar, kod, grammatika yechimi so'raladi. O'zaro hurmatda javob bering, yangi metodlar ulashing!
            </p>
          </div>
        </div>

        {/* Right Column: Discussion Feed container */}
        <div className="md:col-span-2 space-y-4">
          
          {/* Post composer */}
          <div className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-850 p-4 rounded-3xl shadow-xs">
            <form onSubmit={handleCreatePost} className="space-y-3">
              <div className="flex gap-2">
                <img 
                  src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${currentUsername}`} 
                  alt={currentUsername} 
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full bg-amber-100 self-start mt-1" 
                />
                <div className="flex-grow">
                  <textarea
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    placeholder={
                      selectedThread === "all" 
                        ? "Kutubxona bo'yicha umumiy savol yoki mavzu yozing..." 
                        : `"${currentBookObj?.title}" qo'llanmasiga oid savol yoki mulohaza yozing...`
                    }
                    rows={3}
                    className="w-full text-xs p-3 rounded-2xl border border-stone-300 dark:border-stone-700 bg-transparent focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[10px] text-stone-500">
                  Kanal: <span className="font-bold text-amber-500">{selectedThread === "all" ? "Umumiy kanal" : currentBookObj?.title}</span>
                </span>
                <button
                  id="compose-comment-submit"
                  type="submit"
                  className="px-4.5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  Yuborish
                </button>
              </div>
            </form>
          </div>

          {/* Posts list feed */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredPosts.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-850 rounded-3xl"
                >
                  <p className="text-xs text-stone-500 italic">Bu mavzu bo'yicha biron bir post topilmadi. Bahsni birinchi bo'lib boshlang!</p>
                </motion.div>
              ) : (
                filteredPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    layoutId={`post-${post.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-5 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-850 rounded-3xl shadow-xs space-y-4"
                  >
                    {/* Post User Header info */}
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <img 
                          src={post.userAvatar} 
                          alt={post.username} 
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full ring-2 ring-amber-500/10 bg-stone-50" 
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-stone-900 dark:text-stone-100">{post.username}</span>
                            {/* Marker if they are self profile */}
                            {post.username === currentUsername && (
                              <span className="text-[8px] bg-amber-500/10 text-amber-600 font-bold px-1.5 py-0.5 rounded-full">Siz</span>
                            )}
                          </div>
                          
                          {/* Book specific subtitle channel label */}
                          <p className="text-[10px] text-stone-550 flex items-center gap-1 mt-0.5">
                            <span>{new Date(post.date).toLocaleDateString("uz-UZ")}</span>
                            <span>•</span>
                            <span className="text-indigo-500 font-bold max-w-[150px] truncate">
                              {post.bookId === "general" ? "Umumiy kanal" : books.find(b => b.id === post.bookId)?.title}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Delete option if it's user's post */}
                      {post.username === currentUsername && (
                        <button
                          onClick={() => onDeletePost(post.id)}
                          className="text-stone-400 hover:text-red-500 p-1"
                          title="Postni o'chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Main Post Body */}
                    <p className="text-xs md:text-sm text-stone-750 font-normal leading-relaxed">
                      {post.text}
                    </p>

                    {/* Activity triggers footer */}
                    <div className="flex items-center space-x-4 text-xs pt-2 border-t border-stone-50 dark:border-stone-850 text-stone-500">
                      
                      {/* Likes trigger */}
                      <button
                        onClick={() => onToggleLike(post.id)}
                        className={`flex items-center space-x-1 hover:text-red-500 transition-colors ${
                          post.likedBy.includes(currentUsername) ? "text-red-500 font-semibold" : ""
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${post.likedBy.includes(currentUsername) ? "fill-current" : ""}`} />
                        <span>{post.likes} yoqdi</span>
                      </button>

                      {/* Replies trigger */}
                      <button
                        onClick={() => setActiveReplyBox(activeReplyBox === post.id ? null : post.id)}
                        className="flex items-center space-x-1 hover:text-amber-500 transition-colors"
                      >
                        <Reply className="w-3.5 h-3.5" />
                        <span>{post.replies.length} javoblar</span>
                      </button>

                    </div>

                    {/* Replies Box drawer thread */}
                    {post.replies.length > 0 && (
                      <div className="pl-4 border-l-2 border-amber-500/10 space-y-3 bg-stone-50/50 dark:bg-stone-900/40 p-3 rounded-2xl">
                        {post.replies.map((rep) => (
                          <div key={rep.id} className="text-xs space-y-1">
                            <div className="flex items-center gap-1.5">
                              <img 
                                src={rep.userAvatar} 
                                alt={rep.username} 
                                referrerPolicy="no-referrer"
                                className="w-4 h-4 rounded-full" 
                              />
                              <span className="font-extrabold text-stone-850 dark:text-stone-150">{rep.username}</span>
                              <span className="text-[9px] text-stone-500">{new Date(rep.date).toLocaleDateString("O'zbek")}</span>
                            </div>
                            <p className="text-stone-700 dark:text-stone-300 pl-5 leading-normal">{rep.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Expandable compose Box */}
                    {activeReplyBox === post.id && (
                      <div className="flex gap-2 pt-2">
                        <input
                          type="text"
                          value={replyInputText[post.id] || ""}
                          onChange={(e) => setReplyInputText(prev => ({ ...prev, [post.id]: e.target.value }))}
                          placeholder="Javob yozing..."
                          className="flex-grow text-xs px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                        <button
                          onClick={() => handleCreateReply(post.id)}
                          className="px-3 py-2 bg-stone-900 hover:bg-stone-950 dark:bg-stone-850 text-white rounded-xl text-xs font-bold transition-colors"
                        >
                          Javob
                        </button>
                      </div>
                    )}

                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

    </div>
  );
}
