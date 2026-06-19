import React, { useState, useEffect } from "react";
import { Book, LibraryState, UserNote } from "../types";
import { 
  X, ChevronLeft, ChevronRight, Type, Sun, Moon, 
  BookOpen, Edit3, Bookmark, Trash2, CheckCircle2 
} from "lucide-react";
import { motion } from "motion/react";

interface ReaderProps {
  book: Book;
  libraryState: LibraryState;
  onClose: () => void;
  onUpdateState: (updatedState: Partial<LibraryState>) => void;
  onAddSessionStats: (pages: number, minutes: number) => void;
}

export default function Reader({ 
  book, 
  libraryState, 
  onClose, 
  onUpdateState,
  onAddSessionStats 
}: ReaderProps) {
  // Reading theme: 'light' | 'sepia' | 'dark'
  const [theme, setTheme] = useState<"light" | "sepia" | "dark">("light");
  // Font Size in rem
  const [fontSize, setFontSize] = useState<number>(1.1); // rem unit
  // Font family: 'sans' | 'serif' | 'mono'
  const [fontFamily, setFontFamily] = useState<"sans" | "serif" | "mono">("serif");
  
  // Current active chapter index
  const [currentChapterIndex, setCurrentChapterIndex] = useState<number>(() => {
    // Determine last saved chapter position or start with 0
    return Math.min(
      Math.max(0, Math.floor(libraryState.currentPage / 10)), 
      book.chapters.length - 1
    );
  });

  // Track if user is making a note on a paragraph
  const [activeNoteParagraph, setActiveNoteParagraph] = useState<{ chapter: number; p: number } | null>(null);
  const [noteTextInput, setNoteTextInput] = useState("");
  const [noteColor, setNoteColor] = useState("bg-yellow-200 text-yellow-900 border-yellow-400");

  // Keep track of active study timer (adds to statistics as they read)
  useEffect(() => {
    const timer = setInterval(() => {
      // Every 30 seconds of active reading, award 0.5 minutes read and 0.2 pages of progress
      onAddSessionStats(1, 1);
    }, 45000); // 45 seconds of active study is recorded as 1 page and 1 active learning minute

    // Mark book as started
    if (!libraryState.isStarted) {
      onUpdateState({ isStarted: true, lastReadDate: new Date().toISOString() });
    }

    return () => clearInterval(timer);
  }, []);

  // Update current page approximation when chapter changes
  const handleChapterChange = (index: number) => {
    setCurrentChapterIndex(index);
    const pagesReadApprox = index * 12 + 5; // Simulating page counts per chapter
    onUpdateState({ 
      currentPage: Math.min(pagesReadApprox, book.pages),
      lastReadDate: new Date().toISOString() 
    });
    // Add page view statistic
    onAddSessionStats(4, 0.5);
  };

  const handleFinishBook = () => {
    onUpdateState({ 
      isFinished: true, 
      currentPage: book.pages,
      lastReadDate: new Date().toISOString()
    });
    onAddSessionStats(10, 2);
    alert(`Taniqlaymiz! Siz "${book.title}" kitobini muvaffaqiyatli yakunladingiz! 🏆`);
  };

  const toggleHighlight = (chapterIdx: number, paragraphIdx: number) => {
    const notes = libraryState.notes || [];
    const exists = notes.some(n => n.chapterIndex === chapterIdx && n.paragraphIndex === paragraphIdx);
    
    if (exists) {
      // Remove note / highlight
      const updatedNotes = notes.filter(n => !(n.chapterIndex === chapterIdx && n.paragraphIndex === paragraphIdx));
      onUpdateState({ notes: updatedNotes });
    } else {
      // Open note sheet
      setActiveNoteParagraph({ chapter: chapterIdx, p: paragraphIdx });
      setNoteTextInput("");
    }
  };

  const handleSaveNote = () => {
    if (!activeNoteParagraph) return;
    
    const { chapter, p } = activeNoteParagraph;
    const txt = book.chapters[chapter].paragraphs[p];
    
    const newNote: UserNote = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(),
      chapterIndex: chapter,
      paragraphIndex: p,
      text: noteTextInput.trim() || "Belgilangan",
      selectedText: txt.substring(0, 80) + (txt.length > 80 ? "..." : ""),
      color: noteColor,
      date: new Date().toLocaleDateString("uz-UZ")
    };

    const notes = libraryState.notes || [];
    onUpdateState({ notes: [...notes, newNote] });
    setActiveNoteParagraph(null);
    setNoteTextInput("");
  };

  // Color options for highlighting study guides
  const colors = [
    { name: "Sariq", value: "bg-yellow-200 text-yellow-950 border-yellow-300 dark:bg-yellow-600/30" },
    { name: "Yashil", value: "bg-emerald-200 text-emerald-950 border-emerald-300 dark:bg-emerald-600/30" },
    { name: "Yorong'ich", value: "bg-pink-200 text-pink-950 border-pink-300 dark:bg-pink-600/30" },
    { name: "Havorang", value: "bg-sky-200 text-sky-950 border-sky-300 dark:bg-sky-600/30" }
  ];

  // Apply chosen font styling
  const fontClass = fontFamily === "serif" 
    ? "font-serif font-light leading-relaxed" 
    : fontFamily === "mono" 
      ? "font-mono leading-relaxed text-sm" 
      : "font-sans leading-relaxed";

  // Theme styling for container
  const containerClass = theme === "dark" 
    ? "bg-stone-950 text-stone-200" 
    : theme === "sepia" 
      ? "bg-amber-50/90 text-amber-950" 
      : "bg-stone-50/80 text-stone-900";

  const paperClass = theme === "dark"
    ? "bg-stone-900/40 border-stone-800"
    : theme === "sepia"
      ? "bg-[#f3ead3] border-amber-200/50"
      : "bg-white border-stone-100";

  const activeChapter = book.chapters[currentChapterIndex];

  return (
    <div className={`fixed inset-0 z-50 flex flex-col h-full overflow-hidden transition-colors duration-200 ${containerClass}`}>
      
      {/* Header section with tools and options */}
      <header className={`px-4 py-3 flex flex-wrap gap-3 items-center justify-between border-b ${
        theme === "dark" ? "border-stone-850 bg-stone-950/80" : "border-stone-200 bg-white/80"
      } backdrop-blur-md`}>
        
        {/* Book Title & Progress */}
        <div className="flex items-center space-x-3">
          <button 
            id="reader-back-btn"
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              theme === "dark" ? "hover:bg-stone-800 text-stone-400" : "hover:bg-stone-100 text-stone-600"
            }`}
            title="Kutubxonaga qaytish"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-sm font-bold truncate max-w-[200px] sm:max-w-xs">{book.title}</h1>
            <p className="text-xs opacity-60">
              Bob {currentChapterIndex + 1} / {book.chapters.length} ({Math.round(((currentChapterIndex + 1) / book.chapters.length) * 100)}% o'qildi)
            </p>
          </div>
        </div>

        {/* Customization Toolbar */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* Typography Selector */}
          <div className="flex items-center border rounded-lg overflow-hidden border-stone-300 dark:border-stone-700">
            <button 
              id="font-serif-btn"
              onClick={() => setFontFamily("serif")}
              className={`px-3 py-1 text-xs font-bold ${
                fontFamily === "serif" ? "bg-amber-500 text-white" : "hover:bg-stone-200/55 dark:hover:bg-stone-800"
              }`}
            >
              Serif
            </button>
            <button 
              id="font-sans-btn"
              onClick={() => setFontFamily("sans")}
              className={`px-3 py-1 text-xs font-bold ${
                fontFamily === "sans" ? "bg-amber-500 text-white" : "hover:bg-stone-200/55 dark:hover:bg-stone-800"
              }`}
            >
              Sans
            </button>
            <button 
              id="font-mono-btn"
              onClick={() => setFontFamily("mono")}
              className={`px-3 py-1 text-xs font-bold ${
                fontFamily === "mono" ? "bg-amber-500 text-white" : "hover:bg-stone-200/55 dark:hover:bg-stone-800"
              }`}
            >
              Mono
            </button>
          </div>

          {/* Font Size Adjuster */}
          <div className="flex items-center space-x-1 border rounded-lg p-1 border-stone-300 dark:border-stone-700">
            <button 
              id="dec-font"
              onClick={() => setFontSize(prev => Math.max(0.8, prev - 0.1))}
              className="p-1 text-xs font-semibold rounded hover:bg-stone-200 dark:hover:bg-stone-800 w-6 h-6 flex items-center justify-center"
              title="Kichiklashtirish"
            >
              A-
            </button>
            <span className="text-xs font-bold px-1">{Math.round(fontSize * 100)}%</span>
            <button 
              id="inc-font"
              onClick={() => setFontSize(prev => Math.min(2.0, prev + 0.1))}
              className="p-1 text-xs font-semibold rounded hover:bg-stone-200 dark:hover:bg-stone-800 w-6 h-6 flex items-center justify-center"
              title="Yiriklashtirish"
            >
              A+
            </button>
          </div>

          {/* Theme Toggles */}
          <div className="flex items-center space-x-1 bg-stone-100 dark:bg-stone-900 rounded-lg p-1">
            <button 
              id="theme-light-btn"
              onClick={() => setTheme("light")}
              className={`p-1.5 rounded-md ${theme === "light" ? "bg-white text-stone-900 shadow-sm" : "text-stone-500"}`}
              title="Yorug' rejim"
            >
              <Sun className="w-4 h-4" />
            </button>
            <button 
              id="theme-sepia-btn"
              onClick={() => setTheme("sepia")}
              className={`p-1.5 rounded-md ${theme === "sepia" ? "bg-[#fdf6e3] text-amber-950 shadow-sm" : "text-stone-500"}`}
              title="Musiqiy Sepia"
            >
              <span className="text-xs font-bold">S</span>
            </button>
            <button 
              id="theme-dark-btn"
              onClick={() => setTheme("dark")}
              className={`p-1.5 rounded-md ${theme === "dark" ? "bg-stone-850 text-white shadow-sm" : "text-stone-500"}`}
              title="Tungi rejim"
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>

          {/* Close Editor button */}
          <button 
            id="reader-close-btn"
            onClick={onClose}
            className="p-2 ml-2 hover:bg-red-500 hover:text-white rounded-full transition-colors"
            title="Yopish"
          >
            <X className="w-5 h-5" />
          </button>

        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Book Drawer for offline bookmarks/notes */}
        <aside className={`hidden md:flex flex-col w-72 border-r overflow-y-auto p-4 ${
          theme === "dark" ? "border-stone-850 bg-stone-950/40" : "border-stone-200 bg-white"
        }`}>
          <div className="flex items-center space-x-2 text-amber-500 font-bold mb-4">
            <BookOpen className="w-5 h-5" />
            <h2 className="text-sm">Bo'limlar Mundarijasi</h2>
          </div>
          
          <ul className="space-y-2 mb-6">
            {book.chapters.map((ch, idx) => (
              <li key={idx}>
                <button
                  onClick={() => handleChapterChange(idx)}
                  className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all ${
                    idx === currentChapterIndex
                      ? "bg-amber-500/10 text-amber-600 border-l-4 border-amber-500 pl-3"
                      : "hover:bg-stone-100 dark:hover:bg-stone-900"
                  }`}
                >
                  {ch.chapterTitle}
                </button>
              </li>
            ))}
          </ul>

          <div className="border-t pt-4 border-stone-200 dark:border-stone-800">
            <div className="flex items-center space-x-2 text-indigo-500 font-bold mb-3">
              <Bookmark className="w-5 h-5" />
              <h2 className="text-sm">Mening Konspektlarim</h2>
            </div>
            
            {(libraryState.notes || []).length === 0 ? (
              <p className="text-xs text-stone-550 italic">Hali konspektlar yoki belgilangan matnlar yo'q. Istalgan xatboshini ustiga bosib belgilang va konspekt yarating.</p>
            ) : (
              <div className="space-y-3">
                {(libraryState.notes || []).map((note) => (
                  <div 
                    key={note.id} 
                    className={`p-2.5 rounded-lg border text-xs ${note.color} flex flex-col gap-1 cursor-pointer`}
                    onClick={() => handleChapterChange(note.chapterIndex)}
                  >
                    <div className="flex justify-between items-center opacity-70 font-semibold text-[10px]">
                      <span>Bob {note.chapterIndex + 1}</span>
                      <span>{note.date}</span>
                    </div>
                    <blockquote className="italic border-l border-current pl-1 font-serif text-[11px] truncate">
                      "{note.selectedText}"
                    </blockquote>
                    <p className="font-medium mt-1">{note.text}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const remain = (libraryState.notes || []).filter(n => n.id !== note.id);
                        onUpdateState({ notes: remain });
                      }}
                      className="self-end hover:text-red-500 mt-1 opacity-70 hover:opacity-100"
                      title="O'chirish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Interactive Text Canvas */}
        <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-12 lg:px-24">
          <div className={`max-w-3xl mx-auto p-6 md:p-10 rounded-2xl border shadow-sm transition-all duration-300 ${paperClass}`}>
            
            {/* Meta Category label */}
            <div className="flex justify-between items-center mb-6 opacity-60 text-xs tracking-wider uppercase font-semibold">
              <span>{book.category}</span>
              <span>Tajriba Darajasi: {book.difficulty}</span>
            </div>

            {/* Chapter Header */}
            <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-8 border-b pb-4">
              {activeChapter?.chapterTitle}
            </h2>

            {/* Paragraphs displaying reading body */}
            <div 
              className={`${fontClass} space-y-6 md:space-y-8`}
              style={{ fontSize: `${fontSize}rem` }}
            >
              {activeChapter?.paragraphs.map((p, pIdx) => {
                // Check if paragraph is highlighted
                const note = (libraryState.notes || []).find(
                  n => n.chapterIndex === currentChapterIndex && n.paragraphIndex === pIdx
                );
                
                return (
                  <p 
                    key={pIdx}
                    onClick={() => toggleHighlight(currentChapterIndex, pIdx)}
                    className={`p-1.5 rounded transition-all duration-200 cursor-pointer border-l-2 hover:border-amber-400 pl-4 ${
                      note 
                        ? `${note.color} border-current py-2` 
                        : "border-transparent hover:bg-stone-500/5"
                    }`}
                    title="Konspekt qo'shish yoki belgilash uchun bosing"
                  >
                    {p}
                  </p>
                );
              })}
            </div>

            {/* Bottom Lesson Navigation */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-12 pt-6 border-t border-stone-200 dark:border-stone-800">
              <button
                disabled={currentChapterIndex === 0}
                onClick={() => handleChapterChange(currentChapterIndex - 1)}
                className={`flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-lg border transition-all ${
                  currentChapterIndex === 0 
                    ? "opacity-40 cursor-not-allowed" 
                    : "hover:bg-amber-500 hover:text-white hover:border-amber-500"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Oldingi Bob</span>
              </button>

              <div className="text-xs text-stone-550 font-medium">
                {currentChapterIndex + 1}-bo'lim, jami {book.chapters.length} bo'limdan
              </div>

              {currentChapterIndex < book.chapters.length - 1 ? (
                <button
                  onClick={() => handleChapterChange(currentChapterIndex + 1)}
                  className="flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-lg border hover:bg-amber-500 hover:text-white hover:border-amber-500 bg-amber-500 text-white transition-all"
                >
                  <span>Keyingi Bob</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinishBook}
                  className={`flex items-center space-x-2 text-xs font-bold px-4 py-2.5 rounded-lg text-white transition-all ${
                    libraryState.isFinished 
                      ? "bg-emerald-500 cursor-default" 
                      : "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{libraryState.isFinished ? "Kitob Tugallangan" : "Kitobni Yakunlash!"}</span>
                </button>
              )}
            </div>

          </div>
        </main>
      </div>

      {/* Inline highlight / sticky-note creation Dialog sheet */}
      {activeNoteParagraph && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`w-full max-w-md rounded-xl p-5 border shadow-xl ${
              theme === "dark" ? "bg-stone-900 border-stone-800 text-white" : "bg-white border-stone-200 text-stone-900"
            }`}
          >
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center space-x-2">
                <Edit3 className="w-4 h-4 text-amber-500" />
                <h3 className="text-sm font-bold">Konspekt / Mulohaza qo'shish</h3>
              </div>
              <button 
                onClick={() => setActiveNoteParagraph(null)}
                className="text-stone-500 hover:text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs opacity-60 italic mb-4 border-l-2 pl-2 truncate">
              "{book.chapters[activeNoteParagraph.chapter].paragraphs[activeNoteParagraph.p]}"
            </p>

            <div className="mb-4">
              <label className="text-xs font-semibold mb-1 block">Matnni ajratish rangi:</label>
              <div className="flex space-x-2">
                {colors.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setNoteColor(c.value)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${c.value.split(" ")[0]} ${
                      noteColor === c.value ? "border-amber-500 scale-110" : "border-transparent"
                    }`}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs font-semibold mb-1 block">Mulohaza yoki eslatma yozing (ixtiyoriy):</label>
              <textarea
                value={noteTextInput}
                onChange={(e) => setNoteTextInput(e.target.value)}
                placeholder="Bu xatboshidan qanday xulosaga keldingiz? Masalan, formulalar yoki kod sintaksislari..."
                rows={3}
                className="w-full text-xs p-2.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setActiveNoteParagraph(null)}
                className="px-3 py-1.5 rounded-lg text-xs hover:bg-stone-150 transition-colors"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleSaveNote}
                className="px-4 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-bold hover:bg-amber-600 transition-colors"
              >
                Belgilash va Saqlash
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
