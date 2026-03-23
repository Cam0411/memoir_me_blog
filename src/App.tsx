import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Sparkles, 
  MessageCircle, 
  ShieldCheck, 
  Leaf, 
  Mic, 
  Image as ImageIcon, 
  BookOpen,
  ChevronDown,
  ChevronUp,
  Mail,
  Send,
  ArrowRight,
  Menu,
  X,
  Download
} from 'lucide-react';
import { Page, BlogPost } from './types';

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }: { currentPage: Page, setCurrentPage: (p: Page) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="glass rounded-[2rem] px-6 sm:px-10 py-4">
        <div className="flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-slate-800">MemoirME</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`text-sm font-bold tracking-widest uppercase transition-all ${currentPage === 'home' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-500'}`}
            >
              Trang chủ
            </button>
            <button 
              onClick={() => setCurrentPage('blog')}
              className={`text-sm font-bold tracking-widest uppercase transition-all ${currentPage === 'blog' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-500'}`}
            >
              Blog
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`text-sm font-bold tracking-widest uppercase transition-all ${currentPage === 'contact' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-500'}`}
            >
              Liên hệ
            </button>
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl text-sm font-bold hover:bg-black transition-all shadow-xl shadow-indigo-200 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Tải App
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-xl text-slate-600">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 glass rounded-3xl overflow-hidden"
          >
            <div className="px-6 py-8 space-y-6">
              <button 
                onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }}
                className="block w-full text-left text-slate-600 font-bold uppercase tracking-widest"
              >
                Trang chủ
              </button>
              <button 
                onClick={() => { setCurrentPage('blog'); setIsMenuOpen(false); }}
                className="block w-full text-left text-slate-600 font-bold uppercase tracking-widest"
              >
                Blog
              </button>
              <button 
                onClick={() => { setCurrentPage('contact'); setIsMenuOpen(false); }}
                className="block w-full text-left text-slate-600 font-bold uppercase tracking-widest"
              >
                Liên hệ
              </button>
              <button className="w-full bg-indigo-600 text-white px-5 py-4 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 shadow-xl shadow-indigo-200">
                <Download className="w-4 h-4" />
                Tải App
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden bg-mesh">
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-300 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-300 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-6 py-2 mb-8 text-xs font-bold tracking-[0.2em] text-indigo-600 uppercase bg-white/50 backdrop-blur-sm border border-indigo-100 rounded-full shadow-sm">
              AI Mental Health Companion
            </span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[1.1] tracking-tight">
              Bạn không một mình trên hành trình <span className="text-gradient italic">nuôi dưỡng bình yên</span>
            </h1>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto font-light">
              MemoirME: Người bạn AI thấu cảm, đồng hành cùng bạn trong mọi khoảnh khắc của cuộc sống.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-[0_20px_50px_rgba(99,102,241,0.3)] hover:-translate-y-1 flex items-center justify-center gap-3 group">
                Bắt đầu ngay
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 glass text-slate-700 rounded-2xl font-bold text-lg hover:bg-white transition-all hover:-translate-y-1">
                Khám phá thêm
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating App Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          className="mt-24 relative max-w-5xl mx-auto"
        >
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.1)] border-[12px] border-white/50 backdrop-blur-md">
            <img 
              src="https://picsum.photos/seed/memoir-app-v2/1200/700" 
              alt="MemoirME App Interface" 
              className="w-full h-auto scale-105 hover:scale-100 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -right-12 glass p-6 rounded-3xl shadow-2xl z-20 hidden lg:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">AI Buddy</p>
                <p className="font-serif italic">"Bạn đang cảm thấy thế nào?"</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Mission = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-50/50 -skew-x-12 translate-x-1/2 -z-0"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-serif mb-10 leading-tight">
              Sứ mệnh của chúng tôi <br/>
              <span className="text-slate-300 italic font-light">Our mission</span>
            </h2>
            <div className="space-y-8 text-xl text-slate-600 leading-relaxed font-light">
              <p className="border-l-4 border-indigo-500 pl-8 py-2">
                Sứ mệnh của chúng tôi là chăm sóc sức khỏe tinh thần của bạn thông qua một người bạn AI luôn lắng nghe và thấu hiểu. Khi cuộc sống diễn ra, bạn không phải đối mặt một mình.
              </p>
              <p className="italic text-slate-400 pl-8">
                Our mission is to care for your mental well-being through an AI buddy that truly listens. As life unfolds, you are never alone. Every feeling and every moment is met with understanding, support, and a space to heal and grow.
              </p>
            </div>
          </motion.div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="space-y-6"
              >
                <div className="h-80 rounded-[2rem] overflow-hidden shadow-2xl">
                  <img src="https://picsum.photos/seed/calm-mission-1/500/800" alt="Calm" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="glass p-8 rounded-[2rem] text-center">
                  <p className="font-serif text-2xl italic text-indigo-600">"Bình yên bắt đầu từ bên trong"</p>
                </div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="space-y-6 pt-12"
              >
                <div className="bg-gradient-to-br from-pink-500 to-rose-500 h-56 rounded-[2rem] flex items-center justify-center shadow-2xl">
                  <Heart className="w-20 h-20 text-white fill-white/20" />
                </div>
                <div className="h-80 rounded-[2rem] overflow-hidden shadow-2xl">
                  <img src="https://picsum.photos/seed/calm-mission-2/500/800" alt="Calm" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Categories = ({ onCategoryClick }: { onCategoryClick: (cat: string) => void }) => {
  const categories = [
    {
      title: "Sức khoẻ tinh thần",
      titleEn: "Mental health",
      desc: "Chăm sóc sức khoẻ tinh thần là nền tảng của bình yên bên trong.",
      descEn: "Caring for your mental health is the foundation of inner peace.",
      icon: <Heart className="w-10 h-10 text-pink-500" />,
      color: "from-pink-500/20 to-rose-500/20",
      link: "Mental Health"
    },
    {
      title: "Hành trình chữa lành",
      titleEn: "Healing process",
      desc: "Đi tìm bình yên cho tinh thần, cần bắt đầu từ đâu?",
      descEn: "Where should we start the journey toward inner peace?",
      icon: <Leaf className="w-10 h-10 text-emerald-500" />,
      color: "from-emerald-500/20 to-teal-500/20",
      link: "Healing Process"
    },
    {
      title: "Bạn đồng hành AI",
      titleEn: "AI Buddy",
      desc: "Người bạn AI luôn bên bạn để chăm sóc cho sức khoẻ tinh thần thêm trọn vẹn.",
      descEn: "AI buddy always there to support your mental well-being.",
      icon: <Sparkles className="w-10 h-10 text-indigo-500" />,
      color: "from-indigo-500/20 to-purple-500/20",
      link: "AI Companion"
    }
  ];

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -15 }}
              className="group relative bg-white p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-full overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cat.color} blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700`}></div>
              
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-white transition-all duration-500 shadow-inner">
                {cat.icon}
              </div>
              
              <h3 className="text-3xl font-serif mb-3 group-hover:text-indigo-600 transition-colors">{cat.title}</h3>
              <p className="text-slate-400 text-sm mb-8 italic font-light tracking-wide uppercase">{cat.titleEn}</p>
              
              <div className="flex-grow">
                <p className="text-slate-600 text-lg mb-3 leading-relaxed">{cat.desc}</p>
                <p className="text-slate-400 text-sm italic font-light">{cat.descEn}</p>
              </div>
              
              <button 
                onClick={() => onCategoryClick(cat.link)}
                className="mt-12 w-full py-4 rounded-2xl border border-slate-100 font-bold text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-500 flex items-center justify-center gap-3"
              >
                Xem thêm <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Promise = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const promises = [
    {
      title: "Dữ liệu được mã hoá để bảo vệ bạn an toàn",
      titleEn: "Data is encrypted to keep you safe",
      content: "Chúng mình sử dụng các giao thức mã hóa đầu cuối tiên tiến nhất để đảm bảo mọi dòng nhật ký, mọi cuộc trò chuyện của bạn đều được bảo mật tuyệt đối. Không ai có quyền truy cập vào dữ liệu của bạn trừ chính bạn."
    },
    {
      title: "Những hoạt động chăm sóc khu vườn nội tâm",
      titleEn: "Fun activities to nurture your inner garden",
      content: "Khám phá bộ công cụ đa dạng: nhật ký số (digital diaries), chăm sóc khu vườn ảo (gardening), ghi âm giọng nói (voice recording), và lưu giữ hình ảnh (images). Mỗi hoạt động được thiết kế để giúp bạn kết nối sâu sắc hơn với chính mình."
    },
    {
      title: "AI Buddy luôn luôn lắng nghe để giúp đỡ",
      titleEn: "AI buddy is always here to listen and support you",
      content: "Người bạn AI của MemoirME không chỉ là một chương trình máy tính. Đó là một người bạn đồng hành thấu cảm, sẵn sàng lắng nghe bạn 24/7 mà không phán xét, giúp bạn gọi tên cảm xúc và tìm thấy hướng đi trong những lúc khó khăn."
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] relative group">
              <img src="https://picsum.photos/seed/promise-v2/800/1000" alt="Safe Space" className="w-full h-auto group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent"></div>
            </div>
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="absolute -bottom-10 -left-10 glass p-10 rounded-[2.5rem] shadow-2xl max-w-sm z-20"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                  <ShieldCheck className="w-8 h-8 text-white" />
                </div>
                <span className="text-xl font-serif italic text-slate-800">Bảo mật tuyệt đối</span>
              </div>
              <p className="text-slate-500 leading-relaxed">Mọi dữ liệu của bạn đều được mã hoá và bảo vệ an toàn trong không gian riêng tư.</p>
            </motion.div>
          </div>

          <div>
            <h2 className="text-5xl font-serif mb-10 leading-tight">Lời hứa của chúng tôi <br/> <span className="text-slate-300 italic font-light">Our promise</span></h2>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed font-light">
              Chúng tôi cam kết mang đến một không gian an toàn, trực quan và dễ tiếp cận, nơi bạn có thể tự do thể hiện bản thân, được lắng nghe và nhận được sự hỗ trợ.
            </p>
            
            <div className="space-y-6">
              {promises.map((p, idx) => (
                <div key={idx} className={`rounded-3xl transition-all duration-500 ${openIndex === idx ? 'bg-slate-50 shadow-inner' : 'bg-white border border-slate-100 shadow-sm'}`}>
                  <button 
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-8 text-left transition-colors"
                  >
                    <div>
                      <h4 className={`text-xl font-semibold transition-colors ${openIndex === idx ? 'text-indigo-600' : 'text-slate-800'}`}>{p.title}</h4>
                      <p className="text-xs text-slate-400 italic font-light uppercase tracking-wider mt-1">{p.titleEn}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${openIndex === idx ? 'bg-indigo-600 text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
                      <ChevronDown className="w-6 h-6" />
                    </div>
                  </button>
                  <AnimatePresence>
                    {openIndex === idx && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-8 pt-0 text-slate-600 text-lg leading-relaxed font-light">
                          {p.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-between group cursor-pointer">
              <p className="text-indigo-900 font-medium">Wondering how MemoirMe works? Discover our features</p>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-mesh opacity-50 -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-600 rounded-[4rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-[0_50px_100px_rgba(79,70,229,0.3)]">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500 to-purple-700 opacity-50"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Kết nối với người bạn AI <br/> của riêng bạn tại đây.</h2>
              <p className="text-indigo-100 text-xl mb-16 max-w-2xl mx-auto font-light leading-relaxed">
                Get in touch with your favorite AI companion here. Nhập email để nhận bản tin từ chúng tôi và bắt đầu hành trình nuôi dưỡng bình yên.
              </p>
              <form className="max-w-xl mx-auto flex flex-col sm:flex-row gap-6">
                <div className="flex-grow relative">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-indigo-400 w-6 h-6" />
                  <input 
                    type="email" 
                    placeholder="Nhập email của bạn..." 
                    className="w-full pl-16 pr-6 py-6 rounded-3xl bg-white text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all shadow-2xl text-lg"
                  />
                </div>
                <button className="px-12 py-6 bg-indigo-900 text-white rounded-3xl font-bold text-lg hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-3 group">
                  Subscribe
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-800">MemoirME</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              MemoirME không chỉ là một nhật ký số, mà là người bạn AI đồng hành thấu cảm, giúp bạn nuôi dưỡng bình yên và thấu hiểu bản thân mỗi ngày.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-6">Điều hướng</h4>
            <ul className="space-y-4 text-slate-500">
              <li><button className="hover:text-indigo-600 transition-colors">Trang chủ</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Blog</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Tính năng</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Liên hệ</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-6">Hỗ trợ</h4>
            <ul className="space-y-4 text-slate-500">
              <li><button className="hover:text-indigo-600 transition-colors">Trung tâm trợ giúp</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Chính sách bảo mật</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Điều khoản sử dụng</button></li>
            </ul>
          </div>
        </div>
        <div className="pt-10 border-t border-slate-100 flex flex-col md:row justify-between items-center gap-4 text-slate-400 text-sm">
          <p>© 2026 MemoirME. All rights reserved.</p>
          <div className="flex gap-6">
            <button className="hover:text-slate-600">Facebook</button>
            <button className="hover:text-slate-600">Instagram</button>
            <button className="hover:text-slate-600">Twitter</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Page Views ---

const HomePage = ({ onCategoryClick }: { onCategoryClick: (cat: string) => void, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero />
    <Mission />
    <Categories onCategoryClick={onCategoryClick} />
    <Promise />
    <Newsletter />
  </motion.div>
);

const BlogPage = ({ filter, key }: { filter?: string, key?: string }) => {
  const [activeCategory, setActiveCategory] = useState<string>(filter || 'All');

  const categories = [
    { id: 'All', label: 'Tất cả' },
    { id: 'Mental Health', label: 'Sức khỏe tinh thần' },
    { id: 'Healing Process', label: 'Hành trình chữa lành' },
    { id: 'AI Companion', label: 'Bạn đồng hành AI' },
    { id: 'New Feature', label: 'Tính năng mới' },
  ];

  const posts: BlogPost[] = [
    {
      id: '1',
      title: 'Làm thế nào để duy trì bình yên trong thế giới ồn ào?',
      excerpt: 'Khám phá những phương pháp đơn giản nhưng hiệu quả để giữ tâm trí tĩnh lặng giữa nhịp sống hối hả. Chúng ta thường bị cuốn vào những lo toan mà quên mất việc lắng nghe chính mình...',
      category: 'Mental Health',
      date: '20 Mar 2026',
      image: 'https://picsum.photos/seed/mental1/800/500'
    },
    {
      id: '2',
      title: 'Hành trình chữa lành: Bắt đầu từ việc chấp nhận bản thân',
      excerpt: 'Chữa lành không phải là xóa bỏ quá khứ, mà là học cách ôm ấp những vết sẹo với sự thấu cảm. Mỗi vết thương đều mang một câu chuyện và một bài học về sự kiên cường...',
      category: 'Healing Process',
      date: '18 Mar 2026',
      image: 'https://picsum.photos/seed/healing1/800/500'
    },
    {
      id: '3',
      title: 'AI Buddy: Người bạn không bao giờ phán xét',
      excerpt: 'Tại sao việc trò chuyện với AI có thể giúp bạn giải tỏa căng thẳng và thấu hiểu cảm xúc của mình hơn? AI không mang theo định kiến, nó chỉ ở đó để lắng nghe và phản hồi...',
      category: 'AI Companion',
      date: '15 Mar 2026',
      image: 'https://picsum.photos/seed/ai1/800/500'
    },
    {
      id: '4',
      title: 'Cập nhật tính năng: Nhật ký bằng giọng nói (Voice Journal)',
      excerpt: 'Giờ đây bạn có thể lưu giữ những suy nghĩ của mình chỉ bằng cách nói chuyện với MemoirME. Tính năng mới giúp bạn bộc phát cảm xúc một cách tự nhiên nhất mà không cần gõ phím...',
      category: 'New Feature',
      date: '10 Mar 2026',
      image: 'https://picsum.photos/seed/feature1/800/500'
    },
    {
      id: '5',
      title: '5 phút thiền định mỗi ngày cùng AI Companion',
      excerpt: 'Làm thế nào để tích hợp thiền định vào lịch trình bận rộn? Người bạn AI sẽ hướng dẫn bạn từng bước để tìm lại sự tập trung và giảm bớt lo âu chỉ trong vài phút ngắn ngủi...',
      category: 'Healing Process',
      date: '08 Mar 2026',
      image: 'https://picsum.photos/seed/meditation1/800/500'
    },
    {
      id: '6',
      title: 'Hiểu về Stress và cách MemoirME hỗ trợ bạn',
      excerpt: 'Stress là một phần của cuộc sống hiện đại, nhưng nó không nhất thiết phải kiểm soát bạn. Tìm hiểu cách nhận diện các dấu hiệu stress sớm và sử dụng công cụ AI để cân bằng lại...',
      category: 'Mental Health',
      date: '05 Mar 2026',
      image: 'https://picsum.photos/seed/stress1/800/500'
    },
    {
      id: '7',
      title: 'Sức mạnh của việc viết nhật ký (Journaling)',
      excerpt: 'Tại sao việc viết ra những suy nghĩ lại có tác dụng chữa lành mạnh mẽ đến vậy? Khám phá khoa học đằng sau journaling và cách MemoirME nâng tầm trải nghiệm này...',
      category: 'Healing Process',
      date: '03 Mar 2026',
      image: 'https://picsum.photos/seed/journal1/800/500'
    },
    {
      id: '8',
      title: 'AI có thể thay thế chuyên gia tâm lý không?',
      excerpt: 'Một cái nhìn khách quan về vai trò của AI trong hỗ trợ sức khỏe tinh thần. AI là công cụ đồng hành tuyệt vời, nhưng nó đóng vai trò gì trong hệ sinh thái chăm sóc tâm lý?',
      category: 'AI Companion',
      date: '01 Mar 2026',
      image: 'https://picsum.photos/seed/psych1/800/500'
    },
    {
      id: '9',
      title: 'Tính năng mới: Phân tích biểu đồ cảm xúc tuần',
      excerpt: 'Thấu hiểu bản thân qua những con số và biểu đồ. MemoirME giờ đây có thể tổng hợp dữ liệu cảm xúc của bạn trong tuần để đưa ra những lời khuyên cá nhân hóa...',
      category: 'New Feature',
      date: '25 Feb 2026',
      image: 'https://picsum.photos/seed/chart1/800/500'
    }
  ];

  const filteredPosts = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);
  const featuredPost = posts[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-40 pb-32 bg-mesh min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-7xl font-serif mb-6"
          >
            Blog & <span className="text-gradient italic">Insights</span>
          </motion.h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light">
            Nâng cao nhận thức về sức khỏe tinh thần, khám phá hành trình chữa lành và sức mạnh của người bạn đồng hành AI.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-3 rounded-2xl font-bold transition-all duration-300 ${
                activeCategory === cat.id 
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 -translate-y-1' 
                : 'bg-white text-slate-400 hover:text-indigo-600 border border-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured Post (Only show on 'All' or 'Mental Health') */}
        {activeCategory === 'All' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20 group cursor-pointer"
          >
            <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100">
              <div className="h-[400px] lg:h-auto overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-[0.2em] mb-6 inline-block">Featured Article</span>
                <h2 className="text-4xl md:text-5xl font-serif mb-6 group-hover:text-indigo-600 transition-colors leading-tight">{featuredPost.title}</h2>
                <p className="text-slate-600 text-lg mb-10 font-light leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full"></div>
                    <div>
                      <p className="font-bold text-slate-800">MemoirME Team</p>
                      <p className="text-sm text-slate-400">{featuredPost.date}</p>
                    </div>
                  </div>
                  <button className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-45 transition-transform">
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, idx) => (
              <motion.article 
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-full hover:-translate-y-2 transition-all duration-500"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 glass text-[10px] font-bold text-indigo-600 uppercase tracking-widest rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <div className="text-xs text-slate-400 mb-4 font-medium">{post.date}</div>
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug">{post.title}</h3>
                  <p className="text-slate-500 text-sm mb-8 line-clamp-3 font-light leading-relaxed">{post.excerpt}</p>
                  <button className="mt-auto flex items-center gap-3 text-indigo-600 font-bold text-sm group-hover:gap-5 transition-all">
                    Đọc chi tiết <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 italic">Chưa có bài viết nào trong chuyên mục này.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const ContactPage = ({ key }: { key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-serif mb-6">Liên hệ với chúng tôi</h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Chúng tôi luôn sẵn lòng lắng nghe phản hồi và ý kiến đóng góp từ bạn. Mọi tin nhắn của bạn đều giúp MemoirME hoàn thiện hơn mỗi ngày.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Email</h4>
                  <p className="text-slate-500">support@memoirme.app</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Social Media</h4>
                  <p className="text-slate-500">@memoirme_official</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Họ và tên</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500" placeholder="Nguyễn Văn A" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500" placeholder="email@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Chủ đề</label>
                <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500">
                  <option>Phản hồi ứng dụng</option>
                  <option>Hợp tác</option>
                  <option>Báo lỗi</option>
                  <option>Khác</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Tin nhắn</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500" placeholder="Bạn muốn nói gì với chúng mình?"></textarea>
              </div>
              <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2">
                Gửi phản hồi
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [blogFilter, setBlogFilter] = useState<string | undefined>(undefined);

  const handleCategoryClick = (category: string) => {
    setBlogFilter(category);
    setCurrentPage('blog');
    window.scrollTo(0, 0);
  };

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    setBlogFilter(undefined);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} setCurrentPage={handlePageChange} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <HomePage key="home" onCategoryClick={handleCategoryClick} />}
          {currentPage === 'blog' && <BlogPage key="blog" filter={blogFilter} />}
          {currentPage === 'contact' && <ContactPage key="contact" />}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
