import React, { useState, useMemo } from 'react';
import { Menu, X, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

const App = () => {
  // State to manage which page is shown: 'home' or 'articles'
  const [currentView, setCurrentView] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(15); 

  // --- MANUAL ARTICLE DATA ---
  // You can add your own articles here.
  const articlesList = [
    { 
      id: 1, 
      title: "Why your brand voice sounds exactly like everyone else's", 
      source: "Medium", 
      link: "https://medium.com" 
    },
    { 
      id: 2, 
      title: "The death of the long-form sales letter: A post-mortem", 
      source: "AdWeek", 
      link: "https://adweek.com" 
    },
    { 
      id: 3, 
      title: "Copywriting is not about writing, it's about listening", 
      source: "LinkedIn Pulse", 
      link: "https://linkedin.com" 
    },
    { 
      id: 4, 
      title: "Five words that killed a million dollar campaign", 
      source: "Campaign Live", 
      link: "https://campaignlive.co.uk" 
    },
    { 
      id: 5, 
      title: "Minimalism in advertising: When less is actually less", 
      source: "Creative Review", 
      link: "https://creativereview.co.uk" 
    }
  ];

  // --- HARD SELL COPY LOGIC ---
  const copyVariations = useMemo(() => [
    { range: [0, 10], text: "Hi. I'm Nafisa. I try to write things. Hopefully, they are okay. I've been doing this for a bit, and I think I can help with your ads, maybe. If you want, we could work together." },
    { range: [11, 20], text: "Hello. I'm Nafisa Zahra. I'm a freelance copywriter. I come up with words and concepts that help you win pitches and pick up awards. I've been in the business for over 15 years and can tackle everything from ad campaigns to brand guidelines. I adapt my style to suit every job and work with some of the best advertising and design agencies around." },
    { range: [21, 30], text: "I'm Nafisa Zahra, a strategic freelance copywriter. I craft words and concepts that don't just win pitches—they dominate them. With over 15 years of industry mastery, I handle high-stakes campaigns and complex brand guidelines with ease. Top agencies rely on me because I adapt perfectly to any challenge." },
    { range: [31, 40], text: "I'm Nafisa Zahra. The copywriter you need if you want to win. I deliver award-winning concepts and razor-sharp copy that leaves the competition behind. 15+ years of crushing it for the biggest names. Ad campaigns? Brand strategy? I destroy them all. I don't just work with agencies; I elevate them." },
    { range: [41, 50], text: "I'm Nafisa Zahra. I write the words that make you money. Awards? I have shelves full of them. Pitches? I haven't lost one in years. I am the secret weapon top agencies use when they absolutely cannot fail. 15 years of pure excellence. Hire me, and watch your problems disappear." },
    { range: [51, 60], text: "LOOK AT ME. I AM NAFISA ZAHRA. I AM THE GREATEST COPYWRITER WHO HAS EVER LIVED. YOUR BRAND IS NOTHING WITHOUT MY WORDS. I WIN AWARDS IN MY SLEEP. 15 YEARS OF DOMINANCE. YOU DON'T HIRE ME; YOU BEG ME TO SAVE YOUR CAMPAIGN. MORE HARD SELL? THIS IS IT." }
  ], []);

  const currentText = copyVariations.find(v => sliderValue >= v.range[0] && sliderValue <= v.range[1])?.text || copyVariations[1].text;

  // Highlight logic for the "Standard" variation
  const renderTextWithHighlights = (text) => {
    if (sliderValue >= 11 && sliderValue <= 20) {
      const parts = text.split(/(words and concepts|awards|over 15 years|agencies)/g);
      return (
        <span>
          {parts.map((part, i) => {
            if (['words and concepts', 'awards', 'over 15 years', 'agencies'].includes(part)) {
              return <span key={i} className="border-b border-white pb-0.5">{part}</span>;
            }
            return part;
          })}
        </span>
      );
    }
    return text;
  };

  // --- VIEWS ---

  const HomeView = () => (
    <>
      <main className="absolute inset-0 flex items-center justify-center px-4 md:px-20 lg:px-64 z-10 pointer-events-none">
        <div className="max-w-4xl text-left md:text-xl lg:text-2xl leading-relaxed tracking-wide font-light pointer-events-auto transition-all duration-300 ease-in-out">
          {renderTextWithHighlights(currentText)}
        </div>
      </main>

      {/* Slider is only shown on Home */}
      <div className="fixed bottom-0 left-0 w-full px-8 pb-12 z-30 bg-gradient-to-t from-black via-black to-transparent pt-12">
        <div className="relative w-full h-12 flex items-center">
          <input
            type="range"
            min="0"
            max="60"
            value={sliderValue}
            onChange={(e) => setSliderValue(parseInt(e.target.value))}
            className="w-full h-[1px] bg-gray-600 appearance-none cursor-pointer focus:outline-none
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-4
              [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:hover:scale-125
              [&::-webkit-slider-thumb]:transition-transform"
          />
        </div>
        <div className="flex justify-between text-sm md:text-base font-serif italic text-gray-300 mt-2">
          <span>Less Hard Sell</span>
          <span>More Hard Sell</span>
        </div>
      </div>
    </>
  );

  const ArticlesView = () => (
    <div className="pt-32 px-8 md:px-20 lg:px-64 pb-20 overflow-y-auto h-screen w-full">
      <h2 className="text-xl md:text-2xl font-bold mb-16 uppercase tracking-widest border-b border-gray-800 pb-4">
        Selected Writings
      </h2>
      
      <div className="space-y-12 max-w-3xl">
        {articlesList.map((article) => (
          <a 
            key={article.id} 
            href={article.link}
            target="_blank" 
            rel="noopener noreferrer"
            className="group block relative border-l-2 border-transparent hover:border-white pl-0 hover:pl-6 transition-all duration-300"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-2xl md:text-4xl font-light leading-tight group-hover:text-gray-300 transition-colors">
                {article.title}
              </h3>
              <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity ml-4 text-gray-400" size={24} />
            </div>
            <p className="mt-2 text-sm text-gray-500 uppercase tracking-widest group-hover:text-gray-400">
              Published in {article.source}
            </p>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden relative selection:bg-white selection:text-black">
      
      {/* Header */}
      <header className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-40 bg-gradient-to-b from-black to-transparent">
        <h1 
          className="text-sm font-bold tracking-widest uppercase cursor-pointer z-50 hover:text-gray-400 transition-colors"
          onClick={() => { setCurrentView('home'); setIsMenuOpen(false); }}
        >
          Nafisa Zahra
        </h1>
        
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="focus:outline-none hover:opacity-70 transition-opacity"
        >
          <Menu size={32} strokeWidth={1.5} color="white" />
        </button>
      </header>

      {/* Router Logic */}
      {currentView === 'home' && <HomeView />}
      {currentView === 'articles' && <ArticlesView />}

      {/* Off-Canvas Menu */}
      <div 
        className={`fixed inset-0 z-50 transition-transform duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div 
          className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)} 
        />
        <div className="absolute right-0 top-0 h-full w-full md:w-[400px] bg-white text-black flex flex-col justify-between p-8 md:p-12 shadow-2xl">
          <div className="flex justify-end">
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="hover:rotate-90 transition-transform duration-300"
            >
              <X size={40} strokeWidth={1} color="black" />
            </button>
          </div>
          
          <nav className="flex flex-col items-end space-y-6 mt-10 md:mt-0">
            {/* Custom Navigation */}
            <button 
              onClick={() => { setCurrentView('home'); setIsMenuOpen(false); }}
              className={`text-sm tracking-widest hover:text-gray-500 transition-colors uppercase ${currentView === 'home' ? 'font-bold' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => { setCurrentView('articles'); setIsMenuOpen(false); }}
              className={`text-sm tracking-widest hover:text-gray-500 transition-colors uppercase ${currentView === 'articles' ? 'font-bold' : ''}`}
            >
              Articles
            </button>
            
            {/* Standard Links (Placeholder) */}
            {['CV', 'AWARDS', 'AGENCIES', 'ART'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-sm tracking-widest hover:text-gray-500 transition-colors uppercase"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-end space-y-6 text-right">
            <div className="flex space-x-4">
              <a href="#" className="hover:opacity-60 transition-opacity"><Twitter size={20} fill="black" strokeWidth={0} /></a>
              <a href="#" className="hover:opacity-60 transition-opacity"><Linkedin size={20} fill="black" strokeWidth={0} /></a>
            </div>
            <div className="text-sm font-light leading-relaxed">
              <p>Manchester - UK</p>
              <p>+44 (0)7899 123456</p>
              <p className="hover:underline cursor-pointer">nafisa@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;