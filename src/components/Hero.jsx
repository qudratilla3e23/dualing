import React from 'react';

export default function MainContent() {
  return (
    <main className="font-sans text-[#4b4b4b]">
      {/* 1. HERO SECTION */}
      <section className="bg-white py-12 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 order-2 md:order-1">
            <h1 className="text-3xl md:text-5xl font-bold text-[#4b4b4b] leading-[1.2]">
              Подтвердите владение английским когда и где угодно
            </h1>
            <ul className="space-y-5">
              <li className="flex items-center gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#58cc02] flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-lg font-bold text-[#777]">Онлайн-тестирование без записи</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#58cc02] flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-lg font-bold text-[#777]">Результаты за 2 дня</span>
              </li>
            </ul>
            <div className="pt-4">
              <button className="cursor-pointer w-full md:w-auto px-10 py-4 bg-[#58cc02] border-b-4 border-[#46a302] active:border-b-0 active:translate-y-[2px] rounded-2xl font-black text-white uppercase tracking-widest text-[14px] transition-all">
                БЕСПЛАТНЫЙ ПРОБНЫЙ ТЕСТ
              </button>
            </div>
          </div>
          <div className="flex justify-center items-center order-1 md:order-2 relative">
            <img 
              src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/28514c4411b3cc913030.svg" 
              alt="DET Illustration" 
              className="w-full max-w-[400px] md:max-w-[500px] h-auto"
            />
          </div>
        </div>
      </section>

      {/* 2. LOGOS SECTION - Mobil uchun yoniga suriladigan qilindi */}
      <section className="py-12 border-y border-gray-100 flex justify-center">
        <div className="max-w-5xl px-6 w-full flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale">
          <img src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/f2f1e9d053ca44985002.svg" alt="Yale" className="h-6 md:h-18" />
          <img src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/0112beae72b0a7b610f3.svg" alt="Imperial College" className="h-6 md:h-18" />
          <img src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/9337ab0f5910a205bdf0.svg" alt="NYU" className="h-6 md:h-18" />
          <img src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/5baec84898f0a49c02f1.svg" alt="NYU" className="h-6 md:h-18" />
          <img src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/a2b1e8bd2a35a6198a90.svg" alt="NYU" className="h-6 md:h-18" />
        </div>
      </section>

      {/* 3. PROCESS SECTION - 1-rasmdagi muammo yechimi */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-12">Весь процесс занимает 1 час</h2>
          
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Qadamlar qismi */}
            <div className="w-full md:w-1/2 relative space-y-10">
              <div className="absolute left-6 top-4 bottom-4 w-1 bg-[#58cc02] rounded-full"></div>
              
              {[
                { n: 1, t: "Настройка и подтверждение личности", d: "5 минут" },
                { n: 2, t: "Тестовые задания", d: "45 минут" },
                { n: 3, t: "Письменное и устное задания", d: "10 минут" }
              ].map((step) => (
                <div key={step.n} className="relative z-10 flex items-start gap-6 bg-white">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#58cc02] rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-white font-bold">{step.n}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-base md:text-lg text-gray-700">{step.t}</h3>
                    <p className="text-gray-400 text-sm font-medium">{step.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Video qismi - Mobil uchun moslashuvchan */}
            <div className="w-full md:w-1/2 aspect-video">
              <iframe 
                className="w-full h-full rounded-[24px] md:rounded-[32px] shadow-lg"
                src="https://www.youtube.com/embed/VttOg1fbsa8" 
                title="YouTube video player" 
                frameBorder="0" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPARISON SECTION - 2-rasmdagi mobil moslashuv (Scrollable Table) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-700 text-center mb-16">
            Быстрый и удобный тест для современных студентов
          </h2>

          <div className="flex flex-col items-center">
            {/* Mobil uchun jadvalni suriladigan qilish */}
            <div className="w-full overflow-x-auto pb-8 flex justify-center no-scrollbar">
              <div className="flex items-center min-w-[600px] md:min-w-0 md:w-full justify-center">
                
                {/* Chap ustun (Matnlar) */}
                <div className="w-64 p-6 bg-gray-50 border-2 border-r-0 border-gray-100 rounded-l-[28px] text-xs font-bold text-gray-500 space-y-8">
                  <div className="h-8 flex items-center">Пройдите тест у себя дома</div>
                  <div className="h-8 border-t border-gray-200 flex items-center pt-8">Тест длится 1 час</div>
                  <div className="h-8 border-t border-gray-200 flex items-center pt-8">Результаты за 2 дня</div>
                  <div className="h-8 border-t border-gray-200 flex items-center pt-8">Делитесь без ограничений</div>
                </div>

                {/* Markaziy ustun (Duolingo) */}
                <div className="z-10 w-72 bg-white border-2 border-gray-100 rounded-[32px] p-8 shadow-xl flex flex-col items-center">
                  <div className="w-14 h-14 bg-[#58cc02] rounded-2xl flex items-center justify-center mb-6">
                    <img src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/3f7252ce4669ab290968.svg" className="w-8" alt="check" />
                  </div>
                  <div className="w-full space-y-10">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex justify-center">
                        <img src="https://dy8n3onijof8f.cloudfront.net/static/images/wp/3f7252ce4669ab290968.svg" className="w-6 h-6" alt="yes" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* O'ng ustun (Boshqalar) */}
                <div className="w-64 p-6 bg-gray-50 border-2 border-l-0 border-gray-100 rounded-r-[28px] text-center space-y-8">
                  <div className="font-bold text-gray-400 text-[10px] uppercase h-8 flex items-center justify-center">Другие тесты</div>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-8 border-t border-gray-200 flex justify-center items-center pt-8">
                      <div className="w-4 h-0.5 bg-gray-300"></div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            <button className="cursor-pointer mt-8 px-12 py-4 bg-[#58cc02] border-b-4 border-[#46a302] active:border-b-0 active:mt-[34px] rounded-2xl font-black text-white uppercase tracking-widest text-sm hover:brightness-110 transition-all">
              Оплатить тест
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}