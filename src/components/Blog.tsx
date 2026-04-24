import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Clock, Calendar, User, ArrowRight, Instagram, Facebook, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';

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

const categories = [
  'Todos',
  'Antes e Depois',
  'Cuidados com a pele',
  'Dúvidas Frequentes',
  'Estilo de Vida e Beleza',
  'Procedimentos'
];

const blogPosts = [
  {
    id: 1,
    title: 'O que é Perfiloplastia e como ela pode transformar seu rosto?',
    excerpt: 'Descubra como a combinação de procedimentos pode harmonizar seu perfil...',
    category: 'Procedimentos',
    date: '15 Mai, 2025',
    readTime: '5 min',
    author: 'Dra. Kelly de Paula',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: '5 Cuidados Essenciais com a Pele após o Preenchimento Labial',
    excerpt: 'Saiba como manter seus lábios hidratados e bonitos por muito mais tempo...',
    category: 'Cuidados com a pele',
    date: '10 Mai, 2025',
    readTime: '4 min',
    author: 'Dra. Kelly de Paula',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Antes e Depois: A jornada da Harmonização Facial Natural',
    excerpt: 'Veja resultados reais e entenda o processo de transformação sutil...',
    category: 'Antes e Depois',
    date: '05 Mai, 2025',
    readTime: '7 min',
    author: 'Dra. Kelly de Paula',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 4,
    title: 'Dúvidas Frequentes sobre Ácido Hialurônico',
    excerpt: 'Tudo o que você precisa saber antes de realizar seu primeiro procedimento...',
    category: 'Dúvidas Frequentes',
    date: '01 Mai, 2025',
    readTime: '6 min',
    author: 'Dra. Kelly de Paula',
    image: 'https://images.unsplash.com/photo-1616391182219-e080b4d1043a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 5,
    title: 'Beleza e Autoestima: O impacto dos pequenos cuidados',
    excerpt: 'Como se sentir melhor consigo mesma através de rituais diários de beleza...',
    category: 'Estilo de Vida e Beleza',
    date: '28 Abr, 2025',
    readTime: '5 min',
    author: 'Dra. Kelly de Paula',
    image: 'https://images.unsplash.com/photo-1570172619380-2126ad04840b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 6,
    title: 'Rinomodelação: O segredo para um perfil equilibrado',
    excerpt: 'Entenda como corrigir pequenas imperfeições no nariz sem cirurgia...',
    category: 'Procedimentos',
    date: '20 Abr, 2025',
    readTime: '4 min',
    author: 'Dra. Kelly de Paula',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
  }
];

export default function Blog({ onBack }: { onBack: () => void }) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'Todos' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f9f6f1] pt-32">
      {/* Header Section */}
      <section className="container mx-auto px-4 mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-serif text-gold mb-6"
        >
          Blog da Dra. Kelly de Paula
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 max-w-3xl mx-auto mb-12 text-lg leading-relaxed"
        >
          Dicas exclusivas, procedimentos e cuidados com a pele por uma especialista em harmonização facial e estética avançada.
        </motion.p>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-12 relative">
          <input 
            type="text" 
            placeholder="Pesquisar artigos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-4 px-6 pr-12 rounded-full bg-white shadow-sm border border-gold/10 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
          />
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gold/60" size={20} />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat 
                ? 'bg-gold text-white shadow-lg shadow-gold/20' 
                : 'bg-white text-dark/60 hover:bg-gold/10 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="container mx-auto px-4 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] shadow-md overflow-hidden group flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold shadow-lg">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Meta */}
                <div className="flex items-center gap-4 text-[11px] text-dark/40 uppercase tracking-wider mb-4">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>

                <h3 className="text-xl font-serif text-[#444547] mb-4 line-clamp-2 leading-tight group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-dark/60">
                    <User size={12} className="text-gold" />
                    {post.author}
                  </div>
                  <button className="flex items-center gap-1 text-xs font-bold text-gold hover:text-gold-light transition-colors group/btn">
                    Leia mais <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 italic">Nenhum artigo encontrado para sua busca.</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-[#FFF2E2] text-dark py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gold/20" />
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Column 1: Logo/Bio */}
            <div className="space-y-6">
              <Logo />
              <h3 className="text-2xl font-serif text-gold">Dra Kelly de Paula</h3>
              <p className="text-dark/80 text-sm leading-relaxed">
                Especialista em harmonização facial e estética avançada. Transformando vidas através da beleza natural.
              </p>
            </div>
            
            {/* Column 2: Contato */}
            <div className="space-y-6">
              <h4 className="text-lg font-serif text-gold">Contato</h4>
              <p className="text-sm text-dark/80">Atendimento das 08H às 18:00</p>
              <div className="flex flex-col gap-3 text-sm text-dark/80">
                <span className="flex items-center gap-2 hover:text-gold transition-colors cursor-pointer"><Phone size={14} /> (21) 9 9999-0000</span>
                <span className="flex items-center gap-2 hover:text-gold transition-colors cursor-pointer"><Mail size={14} /> contato@kellydepaula.com.br</span>
              </div>
              <div className="flex gap-4 pt-2">
                <div className="w-10 h-10 bg-gold/10 text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all cursor-pointer"><Instagram size={20} /></div>
                <div className="w-10 h-10 bg-gold/10 text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all cursor-pointer"><Facebook size={20} /></div>
                <div className="w-10 h-10 bg-gold/10 text-gold rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all cursor-pointer"><MessageCircle size={20} /></div>
              </div>
            </div>

            {/* Column 3: Links Institucionais */}
            <div className="space-y-6">
              <h4 className="text-lg font-serif text-gold">Links Institucionais</h4>
              <nav className="flex flex-col gap-3 text-sm text-dark/80">
                <button onClick={onBack} className="text-left hover:text-gold transition-colors">Home</button>
                <button onClick={onBack} className="text-left hover:text-gold transition-colors">Benefícios</button>
                <button onClick={onBack} className="text-left hover:text-gold transition-colors">Sobre mim</button>
              </nav>
            </div>
            
            {/* Column 4: Onde Nos Encontrar */}
            <div className="space-y-6">
              <h4 className="text-lg font-serif text-gold">Onde Nos Encontrar</h4>
              <div className="flex gap-3 items-start text-sm text-dark/80 leading-relaxed">
                <MapPin size={18} className="text-gold shrink-0 mt-1" />
                <p>
                  Rio de Janeiro - RJ
                </p>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-dark/60">
            <p>© 2025 Dra. Kelly de Paula. Todos os direitos reservados.</p>
            <a href="#" className="hover:text-gold">Políticas de Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
