import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, BookOpen } from "lucide-react";
import { motion } from "motion/react";

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
    } else {
      navigate("/recommend");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[68vh] text-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full"
      >
        <h1 className="text-5xl sm:text-7xl font-serif font-bold mb-6 leading-[1.12] tracking-tight">
          落語AI推薦録
        </h1>

        <p className="text-base sm:text-lg text-ink/70 mb-10 font-medium leading-relaxed max-w-2xl mx-auto">
          好きな雰囲気やキーワードから、<br className="hidden sm:block" />
          あなたにぴったりの一席を探せます。
        </p>

        <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="例：笑える、感動、怪談、初心者向け"
              className="w-full bg-[#efefe9] border-none rounded-full py-5 pl-8 pr-28 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all font-sans"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-accent text-white px-7 py-2.5 rounded-full text-sm font-sans font-bold hover:opacity-90 shadow-lg shadow-accent/20 transition-all"
            >
              検索
            </button>
          </form>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
            <button
              onClick={() => navigate("/recommend")}
              className="flex items-center justify-center gap-2 bg-accent text-white py-4 px-9 rounded-full font-serif text-base sm:text-lg font-bold hover:opacity-90 transition-all shadow-xl shadow-accent/20 active:scale-95"
            >
              <Sparkles size={20} />
              AIにおすすめしてもらう
            </button>

            <button
              onClick={() => navigate("/recommend?genre=人気")}
              className="flex items-center justify-center gap-2 bg-white text-accent border-2 border-accent py-4 px-9 rounded-full font-serif text-base sm:text-lg font-bold hover:bg-accent hover:text-white transition-all active:scale-95"
            >
              <BookOpen size={20} />
              人気の演目
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}