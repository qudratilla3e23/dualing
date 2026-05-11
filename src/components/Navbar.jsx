import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  // Scrollni bloklash
  useEffect(() => {
    if (isOpen || activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, activeModal]);

  const closeModal = () => setActiveModal(null);

  return (
    <>
      <nav className="border-b-2 border-gray-200 sticky top-0 bg-white z-[100] h-16 sm:h-20">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Hamburger - Mobil uchun */}
            <button 
              onClick={() => setIsOpen(true)}
              className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Logo */}
          <a href="">
            </a>  <img 
              src="https://storage.ghost.io/c/57/55/5755c345-232d-4861-a2d1-a09f5cf45946/content/images/2025/10/DET-LogoLockup-Feather.svg" 
              alt="Duolingo" 
              className="h-6 sm:h-8 w-auto cursor-pointer" 
            />
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            <NavItem title="Участникам" items={["Основные сведения", "Доступные учреждения", "ТОЛКОВАНИЕ РЕЗУЛЬТАТОВ"]} />
            <NavItem title="Учреждения" items={["ОСНОВНЫЕ СВЕДЕНИЯ", "БЕЗОПАСНОСТЬ"]} />
            <NavItem title="Исследователи" items={["Основные сведения"]} />
          </div>

          {/* Desktop Auth Buttons (Faqat katta ekranlarda ko'rinadi) */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={() => setActiveModal('login')}
              className="text-[#1cb0f6] font-black px-3 py-2 text-[15px] hover:bg-gray-50 rounded-xl transition-all uppercase tracking-wide"
            >
              ВХОД
            </button>
            <button 
              onClick={() => setActiveModal('register')}
              className="cursor-pointer bg-[#58cc02] text-white px-6 py-2.5 rounded-2xl font-black border-b-4 border-[#46a302] active:border-b-0 active:translate-y-[2px] transition-all text-[14px] uppercase tracking-wide"
            >
              РЕГИСТРАЦИЯ
            </button>
          </div>
        </div>

        {/* --- MOBILE DRAWER --- */}
        <div 
          className={`lg:hidden fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 z-[110] ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
          onClick={() => setIsOpen(false)} 
        />
        
        <div className={`lg:hidden fixed top-0 left-0 w-full max-w-[320px] h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-[120] ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col h-full">
            {/* Header: Yopish tugmasi va Logo */}
            <div className="p-4 flex items-center justify-between border-b border-gray-100">
               <button onClick={() => setIsOpen(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
               <img src="https://storage.ghost.io/c/57/55/5755c345-232d-4861-a2d1-a09f5cf45946/content/images/2025/10/DET-LogoLockup-Feather.svg" alt="Logo" className="h-5" />
               <div className="w-10"></div> {/* Balans uchun bo'sh joy */}
            </div>

            {/* Mobil menyu ichidagi Auth tugmalari (Rasmda ko'rsatilgandek) */}
            <div className="p-4 grid grid-cols-2 gap-3 border-b border-gray-100 bg-gray-50/50">
                <button 
                  onClick={() => { setActiveModal('login'); setIsOpen(false); }}
                  className="bg-white text-[#1cb0f6] py-3 rounded-xl font-black border-2 border-gray-200 uppercase text-[13px] tracking-wide shadow-sm"
                >
                  Вход
                </button>
                <button 
                  onClick={() => { setActiveModal('register'); setIsOpen(false); }}
                  className=" bg-[#58cc02] text-white py-3 rounded-xl font-black border-b-4 border-[#46a302] uppercase text-[13px] tracking-wide"
                >
                  Регистрация
                </button>
            </div>

            {/* Menu elementlari */}
            <div className="flex-1 overflow-y-auto py-2 px-2">
              <div className="space-y-1">
                <p className="px-4 pt-4 pb-2 text-[12px] font-black text-gray-400 uppercase tracking-widest">Участникам</p>
                <a href="#" className="block py-3 px-4 text-[16px] font-bold text-[#4b4b4b] hover:bg-gray-50 rounded-xl">Основные сведения</a>
                <a href="#" className="block py-3 px-4 text-[16px] font-bold text-[#4b4b4b] hover:bg-gray-50 rounded-xl">Доступные учреждения</a>
                <a href="#" className="block py-3 px-4 text-[16px] font-bold text-[#4b4b4b] hover:bg-gray-50 rounded-xl">Толкование результатов</a>
                <a href="#" className="block py-3 px-4 text-[16px] font-bold text-[#4b4b4b] hover:bg-gray-50 rounded-xl border-b border-gray-100">Руководство</a>
                
                <p className="px-4 pt-6 pb-2 text-[12px] font-black text-gray-400 uppercase tracking-widest">Учреждения</p>
                <a href="#" className="block py-3 px-4 text-[16px] font-bold text-[#4b4b4b] hover:bg-gray-50 rounded-xl">Основные сведения</a>
                <a href="#" className="block py-3 px-4 text-[16px] font-bold text-[#4b4b4b] hover:bg-gray-50 rounded-xl">Безопасность тестирования</a>
                <a href="#" className="block py-3 px-4 text-[16px] font-bold text-[#4b4b4b] hover:bg-gray-50 rounded-xl">Толкование результатов</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* --- AUTH MODAL (O'zgarishsiz qoldi) --- */}
      {activeModal && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative bg-white w-full sm:max-w-md p-8 sm:p-10 rounded-t-[32px] sm:rounded-[32px] shadow-2xl text-center">
            <button onClick={closeModal} className="absolute top-4 right-4 p-2 text-gray-400 hover:bg-gray-100 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h2 className="text-2xl font-black text-[#4b4b4b] mb-8 uppercase">{activeModal === 'login' ? 'Вход' : 'Создать профиль'}</h2>
            <div className="space-y-3">
              <input type="text" placeholder="Почта" className="w-full p-4 bg-[#f7f7f7] rounded-2xl border-2 border-[#e5e5e5] focus:border-[#1cb0f6] outline-none font-bold" />
              <input type="password" placeholder="Пароль" className="w-full p-4 bg-[#f7f7f7] rounded-2xl border-2 border-[#e5e5e5] focus:border-[#1cb0f6] outline-none font-bold" />
              <button className={`w-full py-4 rounded-2xl text-white font-black border-b-4 uppercase ${activeModal === 'login' ? 'bg-[#1cb0f6] border-[#1899d6]' : 'bg-[#58cc02] border-[#46a302]'}`}>
                {activeModal === 'login' ? 'Войти' : 'Создать'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function NavItem({ title, items }) {
  return (
    <div className="relative group py-2">
      <button className="flex items-center gap-1.5 text-[14px] font-black text-[#afafaf] group-hover:text-[#4b4b4b] transition-colors uppercase tracking-widest">
        {title}
        <svg className="w-4 h-4 transition-transform group-hover:rotate-180 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className="absolute left-0 top-full hidden group-hover:block w-72 bg-white border-2 border-gray-200 rounded-[24px] shadow-2xl z-50 mt-3 overflow-hidden">
        {items.map((item, idx) => (
          <a key={idx} href="#" className="block px-6 py-4 text-[13px] font-black text-[#777] hover:bg-gray-50 hover:text-[#1cb0f6] border-b border-gray-100 last:border-0 uppercase">
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

  

 {/* 2. TRUST SECTION (Ishonch bo'limi) */}
      <section className="py-20 md:py-32">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10 md:gap-20">
          <div className="w-full md:w-1/2 flex justify-center">
            <img 
              src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/6847cc1d0869b4f3d9ba.svg" 
              alt="Trust Institutions" 
              className="w-full max-w-[400px]"
            />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-700 leading-tight">
              Нам доверяют <span className="text-[#58cc02]">более 6 000</span> учреждений по всему миру
            </h2>
            <button className="px-8 py-3.5 bg-white border-2 border-gray-200 rounded-2xl font-bold text-[#1cb0f6] uppercase tracking-wider text-sm hover:bg-gray-50 active:translate-y-1 transition-all">
              Поиск учреждений
            </button>
          </div>
        </div>
      </section>