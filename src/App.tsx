/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronUp, 
  ChevronDown,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import Blog from './components/Blog';

// --- Components ---

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-start leading-none ${className}`}>
    <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-dark">
      KELLY <span className="text-gold">DE PAULA</span>
    </span>
    <span className="font-sans text-[8px] md:text-[10px] tracking-[0.3em] uppercase text-dark/40">
      Harmonização Facial
    </span>
  </div>
);

const SectionTitle = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-12">
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`uppercase tracking-widest text-sm mb-2 ${light ? 'text-white/80' : 'text-dark/60'}`}
      >
        {subtitle}
      </motion.p>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-3xl md:text-5xl font-serif ${light ? 'text-white' : 'text-gold'}`}
    >
      {children}
    </motion.h2>
  </div>
);

const Button = ({ children, className = "", variant = "primary" }: { children: React.ReactNode, className?: string, variant?: "primary" | "outline" }) => {
  const baseStyles = "px-8 py-4 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 uppercase text-sm tracking-wider";
  const variants = {
    primary: "bg-gold text-white hover:bg-gold-light shadow-lg hover:shadow-gold/20",
    outline: "border-2 border-gold text-gold hover:bg-gold hover:text-white"
  };
  
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

const IconBox = ({ icon, title, description, delay = 0 }: { icon: React.ReactNode, title: string, description?: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center h-full"
  >
    <div className="w-16 h-16 text-gold mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-serif mb-4 text-gold">{title}</h3>
    {description && <p className="text-gray-600 text-sm leading-relaxed">{description}</p>}
  </motion.div>
);

const BeforeAfterSlider = ({ before, after }: { before: string, after: string }) => {
  const [sliderPos, setSliderPos] = useState(50);
  
  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const container = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - container.left) / container.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div 
      className="relative aspect-square rounded-2xl overflow-hidden cursor-ew-resize select-none"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={after} alt="Depois" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img src={before} alt="Antes" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center">
          <div className="flex gap-0.5">
            <div className="w-1 h-3 bg-gold rounded-full" />
            <div className="w-1 h-3 bg-gold rounded-full" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">Antes</div>
      <div className="absolute bottom-4 right-4 bg-gold/80 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">Depois</div>
    </div>
  );
};

const AccordionItem = ({ title, content }: { title: string, content: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-lg font-medium text-dark">{title}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="text-gold" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed">{content}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<'home' | 'blog'>('home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (view === 'blog') {
    return (
      <>
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white/90 backdrop-blur-md shadow-sm py-4`}>
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
              <Logo />
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => setView('home')} className="text-sm font-medium hover:text-gold transition-colors">Home</button>
              <button onClick={() => setView('home')} className="text-sm font-medium hover:text-gold transition-colors">Benefícios</button>
              <button onClick={() => setView('home')} className="text-sm font-medium hover:text-gold transition-colors">Sobre mim</button>
              <button onClick={() => setView('blog')} className="text-sm font-medium text-gold transition-colors">Blog</button>
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-3 text-dark/60">
                <Instagram size={18} className="hover:text-gold cursor-pointer transition-colors" />
                <Facebook size={18} className="hover:text-gold cursor-pointer transition-colors" />
                <MessageCircle size={18} className="hover:text-gold cursor-pointer transition-colors" />
              </div>
              <Button className="hidden sm:flex !py-2 !px-6 !text-xs">Contato</Button>
              <button className="md:hidden text-dark" onClick={() => setIsMenuOpen(true)}>
                <Menu size={24} />
              </button>
            </div>
          </div>
        </header>
        <Blog onBack={() => setView('home')} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-dark hover:text-gold transition-colors">Home</a>
            <a href="#beneficios" className="text-sm font-medium text-dark hover:text-gold transition-colors">Benefícios</a>
            <a href="#sobre" className="text-sm font-medium text-dark hover:text-gold transition-colors">Sobre mim</a>
            <button onClick={() => setView('blog')} className="text-sm font-medium text-dark hover:text-gold transition-colors">Blog</button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-3 text-dark/60">
              <Instagram size={18} className="hover:text-gold cursor-pointer transition-colors" />
              <Facebook size={18} className="hover:text-gold cursor-pointer transition-colors" />
              <MessageCircle size={18} className="hover:text-gold cursor-pointer transition-colors" />
            </div>
            <Button className="hidden sm:flex !py-2 !px-6 !text-xs">Contato</Button>
            <button className="md:hidden text-dark" onClick={() => setIsMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
            </div>
            <nav className="flex flex-col gap-8 text-2xl font-serif">
              <a href="#" onClick={() => { setIsMenuOpen(false); setView('home'); }}>Home</a>
              <a href="#beneficios" onClick={() => { setIsMenuOpen(false); setView('home'); }}>Benefícios</a>
              <a href="#sobre" onClick={() => { setIsMenuOpen(false); setView('home'); }}>Sobre mim</a>
              <button onClick={() => { setIsMenuOpen(false); setView('blog'); }} className="text-left">Blog</button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative z-10"
          >
            <h1 
              className="font-serif font-[800] text-[48px] leading-[48px] mb-6 text-left"
              style={{ color: '#111111' }}
            >
              Harmonização Facial de Alta Performance <span className="text-dark">| Realce sua Autoestima com Naturalidade e Elegância</span>
            </h1>
            <p 
              className="font-sans font-[400] text-[16px] leading-[24px] mb-8 max-w-xl text-left"
              style={{ color: '#373737' }}
            >
              Harmonização Facial avançada na Barra da Tijuca. Procedimentos personalizados para realçar sua beleza natural com segurança e excelência.
            </p>
            <div className="flex justify-start">
              <Button className="w-full sm:w-auto">Quero agendar minha avaliação</Button>
            </div>
          </motion.div>

          {/* Right Background Container */}
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-[65%] min-h-[600px] lg:min-h-[850px] bg-cover bg-no-repeat bg-[position:70%_center]"
            style={{ backgroundImage: 'url(https://i.imgur.com/u9IdH4Z.png)' }}
          />
        </div>
      </section>

      {/* Features Cards - Restructured for Premium Aesthetic */}
      <section className="py-24 bg-[#f9f6f1]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1: Autoestima */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-[12px_12px_25px_rgba(0,0,0,0.2)] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[15px_15px_35px_rgba(0,0,0,0.15)] hover:-translate-y-2"
            >
              <div className="mb-8 w-20 h-20">
                <img 
                  src="https://cdn-icons-png.flaticon.com/128/3377/3377018.png" 
                  alt="Autoestima" 
                  className="w-full h-full object-contain"
                  style={{ filter: 'grayscale(100%) brightness(0)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif text-gold mb-6 leading-tight">
                Você quer se sentir linda de todos os ângulos?
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed">
                A autoestima muda quando a gente se reconhece no espelho. A perfiloplastia oferece exatamente isso: equilíbrio facial e contornos definidos.
              </p>
            </motion.div>

            {/* Card 2: Fotos de Perfil */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-[10px_10px_25px_rgba(0,0,0,0.1)] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[15px_15px_35px_rgba(0,0,0,0.15)] hover:-translate-y-2"
            >
              <div className="mb-8 w-20 h-20">
                <img 
                  src="https://cdn-icons-png.flaticon.com/128/6911/6911577.png" 
                  alt="Fotos de Perfil" 
                  className="w-full h-full object-contain"
                  style={{ filter: 'grayscale(100%) brightness(0)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif text-gold mb-6 leading-tight">
                Você evita fotos de perfil?
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed">
                Se olhar de lado em fotos ou no espelho é motivo de insegurança, você não está sozinha. Existe uma solução sem cirurgia e com resultado imediato.
              </p>
            </motion.div>

            {/* Card 3: Queixo/Nariz */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-[10px_10px_25px_rgba(0,0,0,0.1)] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[15px_15px_35px_rgba(0,0,0,0.15)] hover:-translate-y-2"
            >
              <div className="mb-8 w-20 h-20">
                <img 
                  src="https://cdn-icons-png.flaticon.com/128/2317/2317633.png" 
                  alt="Queixo ou Nariz" 
                  className="w-full h-full object-contain"
                  style={{ filter: 'grayscale(100%) brightness(0)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif text-gold mb-6 leading-tight">
                Seu queixo ou nariz te incomodam?
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed">
                A desproporção entre nariz, queixo e mandíbula pode afetar o equilíbrio do rosto. A perfiloplastia atua criando uma harmonia facial natural.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Beneficos da Harmonização Facial */}
      <section id="beneficios" className="relative py-24 bg-cover bg-no-repeat bg-[position:30%_center]" style={{ backgroundImage: 'url(https://tavaresclinica.com/wp-content/uploads/2025/09/Slice-12.png)' }}>
        
    
        <div className="container mx-auto px-4 relative z-10 text-center">
          <SectionTitle subtitle="BELEZA ESTRATÉGICA">
            <span className="text-[#444547]">Benefícios da</span> <br />
            <span className="text-white">Harmonização Facial</span>
          </SectionTitle>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed">
            Mais do que preencher, buscamos revelar a sua melhor versão através de ângulos precisos e uma aparência descansada.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* rejuvenicemnto  */}
            <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center transition-transform hover:-translate-y-2 duration-300">
              <div className="w-16 h-16 mb-6">
                <img 
                  src="https://cdn-icons-png.flaticon.com/128/4383/4383086.png" 
                  alt="Rejuvenescimento Natural" 
                  className="w-full h-full object-contain"
                  style={{ filter: 'grayscale(100%) brightness(0)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif mb-4 text-gold">Rejuvenescimento Natural</h3>
              <p className="text-gray-500 font-sans leading-relaxed">
               Diga adeus ao aspecto cansado. Reposicionamos os tecidos faciais para devolver o frescor e a vitalidade de anos atrás, sem perder sua essência.
              </p>
            </div>

            {/* Contornos Definidos */}
            <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center transition-transform hover:-translate-y-2 duration-300">
              <div className="w-16 h-16 mb-6">
                <img 
                  src="https://cdn-icons-png.flaticon.com/128/7755/7755222.png" 
                  alt="Contornos Definidos" 
                  className="w-full h-full object-contain"
                  style={{ filter: 'grayscale(100%) brightness(0)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif mb-4 text-gold">Contornos Definidos</h3>
              <p className="text-gray-500 font-sans leading-relaxed">
                Um perfil marcante projeta autoridade e elegância. Realçamos sua linha da mandíbula e mento para criar ângulos que valorizam cada foto e cada olhar.
              </p>
            </div>

            {/* Autoconfiança Imediata */}
            <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center transition-transform hover:-translate-y-2 duration-300">
              <div className="w-16 h-16 mb-6">
                <img 
                  src="https://cdn-icons-png.flaticon.com/128/3824/3824980.png" 
                  alt="Autoconfiança Imediata" 
                  className="w-full h-full object-contain"
                  style={{ filter: 'grayscale(100%) brightness(0)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif mb-4 text-gold">Autoconfiança Imediata</h3>
              <p className="text-gray-500 font-sans leading-relaxed">
                Pequenos ajustes que causam grandes transformações na forma como você se vê. Sinta-se segura para sorrir e aparecer em público com uma simetria impecável.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Procedimentos Section */}
      <section id="procedimentos" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="ESPECIALIDADES">Nossos Procedimentos</SectionTitle>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { text: 'Harmonização Facial (Gerenciamento de Envelhecimento)', img: 'https://i.imgur.com/3t0HT8i.png' },
              { text: 'Preenchimento Labial', img: 'https://i.imgur.com/OKdhbbD.png' },
              { text: 'Bioestimuladores de Colágeno', img: 'https://i.imgur.com/BEwsYbW.png' },
              { text: 'Toxina Botulínica', img: 'https://i.imgur.com/fgeHQEH.png' },
              { text: 'Rinomodelação', img: 'https://i.imgur.com/mX5Lfux.png' },
              { text: 'Lipo de Papada Enzimática', img: 'https://i.imgur.com/mLzcr1d.png' },
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-square rounded-[2.5rem] overflow-hidden shadow-lg cursor-pointer"
              >
                {/* Background Image */}
                <img 
                  src={service.img} 
                  alt={service.text}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent opacity-80"></div>
                
                {/* Content Container */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end items-center text-center">
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-serif text-white mb-4 transition-all duration-500 group-hover:-translate-y-12">
                    {service.text}
                  </h3>
                  
                  {/* Hover Button */}
                  <div className="absolute bottom-12 opacity-0 translate-y-8 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    <button className="bg-[#25D366] text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-[#128C7E] transition-colors uppercase tracking-wider text-sm">
                      Agendar Avaliação
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="RESULTADOS">Veja alguns resultados de pacientes</SectionTitle>
          <p className="text-center text-gray-500 mb-12 italic">Deslize para o lado para conferir</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BeforeAfterSlider 
              before="https://i.imgur.com/KAZcX96.jpeg" 
              after="https://i.imgur.com/cbWUtcI.jpeg" 
            />
            <BeforeAfterSlider 
              before="https://i.imgur.com/Ej1l3Ez.jpeg" 
              after="https://i.imgur.com/nX4Gyph.jpeg" 
            />
            <BeforeAfterSlider 
              before="https://i.imgur.com/AlOOHr1.jpeg" 
              after="https://i.imgur.com/zw313ei.jpeg" 
            />
          </div>
        </div>
      </section>


      {/* About Section */}
      <section id="sobre" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] bg-gray-200 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://i.imgur.com/1lNHc7K.jpeg" 
                  alt="Dra Kelly de Paula" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 border-8 border-gold/10 rounded-full -z-10" />
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-gold/5 rounded-full -z-10" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <SectionTitle subtitle="ESPECIALISTA">Quem é a Kelly de Paula?</SectionTitle>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <blockquote className="border-l-4 border-gold pl-6 py-2 italic text-dark font-serif text-lg">
                  “Não é sobre mudar quem você é, mas sobre remover os excessos para que você finalmente se reconheça.”
                </blockquote>
                <p>Com uma trajetória dedicada exclusivamente à Harmonização Facial Avançada, a Dra. Kelly de Paula consolidou seu nome através de um diferencial raro no mercado: o equilíbrio. Fugindo de moldes prontos e resultados artificiais, sua prática é guiada pelo mapeamento detalhado das proporções áureas de cada rosto.</p>
                <p>Especialista em protocolos autorais de rejuvenescimento e contorno, ela une a precisão da ciência à sensibilidade da arte. Cada procedimento na clínica é tratado como uma obra única, onde a tecnologia de alta performance serve a um único propósito: revelar a sua melhor versão com a naturalidade que você merece.</p>
                <div className="pt-4">
                  <h4 className="font-serif text-xl text-gold mb-2">O Diferencial:</h4>
                  <p>Mais do que procedimentos, a Dra. Kelly entrega segurança. É a escolha de quem busca um atendimento boutique, onde o detalhamento técnico encontra um ambiente de acolhimento e sofisticação no coração da Barra da Tijuca.</p>
                </div>
              </div>
              <div className="pt-6">
                <Button className="w-full sm:w-auto">Quero minha avaliação</Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Method Carousel */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="MÉTODO">Não é Milagre, É Método!</SectionTitle>
          <p className="text-center text-gray-500 mb-16">Resultados reais que falam por si</p>
          
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {[
              "https://i.imgur.com/4qsE585.jpeg",
              "https://i.imgur.com/O7eOtWy.jpeg",
              "https://i.imgur.com/UVVbaEG.jpeg",
              "https://i.imgur.com/yB9vKdf.jpeg"
            ].map((img, i) => (
              <SwiperSlide key={i}>
                <div className="aspect-[3/4] bg-gray-100 rounded-3xl overflow-hidden shadow-md">
                  <img 
                    src={img} 
                    alt={`Resultado ${i + 1}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          <div className="mt-12 flex justify-center w-full">
  <Button className="w-full sm:w-auto uppercase tracking-widest px-10 py-4 text-lg">
    Quero minha avaliação
  </Button>
</div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-bg-beige">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold font-bold">FAQ</div>
          </div>
          <SectionTitle>Perguntas Frequentes</SectionTitle>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gold/10">
            <AccordionItem 
              title="1. A harmonização facial dói?" 
              content="O conforto da paciente é nossa prioridade. Utilizamos anestésicos locais e cremes anestésicos de alta potência, tornando os procedimentos praticamente indolores e muito tranquilos." 
            />
            <AccordionItem 
              title="2. Quanto tempo dura o resultado?" 
              content="Depende do organismo e do produto utilizado. Em média, os preenchimentos com ácido hialurônico duram de 12 a 18 meses, enquanto a toxina botulínica (Botox) dura de 4 a 6 meses." 
            />
            <AccordionItem 
              title="3. O resultado fica artificial?" 
              content="Absolutamente não. Nossa filosofia foca na naturalidade. O objetivo é realçar seus traços e suavizar imperfeições, evitando qualquer aspecto exagerado ou 'congelado'." 
            />
            <AccordionItem 
              title="4. Posso voltar a trabalhar no mesmo dia?" 
              content="Sim! A maioria dos nossos procedimentos é minimamente invasiva. Você pode retomar suas atividades normais imediatamente, apenas seguindo recomendações simples como evitar exercícios físicos nas primeiras 24h." 
            />
            <AccordionItem 
              title="5. Com quantos anos posso começar a fazer?" 
              content="Não existe idade mínima, mas sim indicação clínica. Muitas pacientes iniciam aos 20-25 anos com foco em prevenção e pequenos refinamentos, enquanto outras buscam o rejuvenescimento após os 40." 
            />
            <AccordionItem 
              title="6. Quais produtos são utilizados?" 
              content="Trabalhamos exclusivamente com as marcas premium do mercado mundial (como Restylane, Juvederm e Sculptra), garantindo a máxima segurança e biocompatibilidade para o seu organismo." 
            />
            <AccordionItem 
              title="7. Vou ficar com o rosto inchado ou roxo?" 
              content="É normal um leve inchaço ou pequenos pontos de vermelhidão nos primeiros dias, que desaparecem rapidamente. Utilizamos técnicas como o uso de microcânulas para minimizar qualquer desconforto visual." 
            />
            <AccordionItem 
              title="8. Como saber quais procedimentos eu realmente preciso?" 
              content="Esse é o papel da nossa Avaliação Personalizada. Analisamos suas proporções faciais, qualidade da pele e seus desejos pessoais para criar um plano de tratamento exclusivo para você." 
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-stretch">
          <div className="flex flex-col justify-between">
            <div>
              <SectionTitle subtitle="CONTATO">Fale Conosco</SectionTitle>
              <p className="text-gray-600 mb-12">Preencha o formulário abaixo e logo entraremos em contato:</p>
              
              <form className="space-y-4 mb-12">
                <input type="text" placeholder="Seu Nome" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-gold focus:outline-none transition-colors" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="email" placeholder="Seu Email" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-gold focus:outline-none transition-colors" />
                  <input type="tel" placeholder="Telefone com Whatsapp" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-gold focus:outline-none transition-colors" />
                </div>
                <textarea placeholder="Deixe sua mensagem aqui..." rows={4} className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-gold focus:outline-none transition-colors" />
                <Button className="w-full">Enviar Mensagem</Button>
              </form>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0"><MapPin size={20} /></div>
                <p className="text-sm text-gray-600">Av. das Américas, 3500 - Bloco 07, Sala 238. Centro Empresarial Le Monde, Barra da Tijuca - RJ</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0"><Phone size={20} /></div>
                <p className="text-sm text-gray-600">(21) 9 9999-0000</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0"><Mail size={20} /></div>
                <p className="text-sm text-gray-600">contato@kellydepaula.com.br</p>
              </div>
            </div>
          </div>
          
          <div className="h-full min-h-[400px] lg:min-h-0">
            <div className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-gold/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.393478953492!2d-43.34444!3d-23.0000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9bd84b25e79db9%3A0xb35a00445d8b8e0!2sAv.%20das%20Am%C3%A9ricas%2C%203500%20-%20Barra%20da%20Tijuca%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2022640-102!5e0!3m2!1spt-BR!2sbr!4v1650000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Dra Kelly de Paula"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FFF2E2] text-dark py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gold/20" />
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Logo />
              <h3 className="text-2xl font-serif text-gold">Dra Kelly de Paula</h3>
              <p className="text-dark/80 text-sm leading-relaxed">
                Especialista em harmonização facial e estética avançada. Transformando vidas através da beleza natural.
              </p>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-lg font-serif text-gold">Institucional</h4>
              <nav className="flex flex-col gap-3 text-sm text-dark/80">
                <button onClick={() => setView('home')} className="text-left hover:text-gold transition-colors">Home</button>
                <a href="#beneficios" className="hover:text-gold transition-colors">Benefícios</a>
                <a href="#sobre" className="hover:text-gold transition-colors">Sobre mim</a>
                <button onClick={() => setView('blog')} className="text-left hover:text-gold transition-colors">Blog</button>
              </nav>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-lg font-serif text-gold">Contato</h4>
              <p className="text-sm text-dark/80">Atendimento das 08H às 18:00</p>
              <div className="flex flex-col gap-3 text-sm text-dark/80">
                <span className="flex items-center gap-2"><Phone size={14} /> (21) 9 9999-0000</span>
                <span className="flex items-center gap-2"><Mail size={14} /> contato@kellydepaula.com.br</span>
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-lg font-serif text-gold">Redes Sociais</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/10 text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all cursor-pointer"><Instagram size={20} /></div>
                <div className="w-10 h-10 bg-gold/10 text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all cursor-pointer"><Facebook size={20} /></div>
                <div className="w-10 h-10 bg-gold/10 text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all cursor-pointer"><MessageCircle size={20} /></div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-dark/60">
            <p>© 2025 Dra. Kelly de Paula. Todos os direitos reservados.</p>
            <a href="#" className="hover:text-gold">Políticas de Privacidade</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.a 
        href="https://wa.me/5521999990000"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gold text-white rounded-full shadow-2xl flex items-center justify-center z-50"
      >
        <img 
          src="https://cdn-icons-png.flaticon.com/128/1384/1384023.png" 
          alt="WhatsApp" 
          className="w-9 h-9 brightness-0 invert"
          referrerPolicy="no-referrer"
        />
      </motion.a>
    </div>
  );
}
