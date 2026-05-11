export default function Comparison() {
  return (
    <section className="bg-gray-50 py-24 px-6 text-center">
      <h2 className="text-3xl font-bold mb-16 text-gray-700">
        Быстрый и удобный тест <br /> для современных студентов
      </h2>
      <div className="max-w-4xl mx-auto grid grid-cols-3 bg-white rounded-[32px] border-2 border-gray-200 overflow-hidden shadow-sm">
        {/* Chap ustun */}
        <div className="py-10 border-r border-gray-100 text-left px-8 space-y-10 text-gray-500 font-medium">
          <p>Пройдите тест у себя дома</p>
          <p>Теst davomiyligi 1 soat</p>
          <p>Natijalar 2 kunda</p>
          <p>Cheksiz ulashish</p>
        </div>
        {/* Markaziy ustun (Duolingo) */}
        <div className="py-10 border-x-4 border-[#58cc02] relative scale-105 bg-white z-10 space-y-10">
           <div className="text-[#58cc02] font-black text-2xl">✔</div>
           <div className="text-[#58cc02] font-black text-2xl">✔</div>
           <div className="text-[#58cc02] font-black text-2xl">✔</div>
           <div className="text-[#58cc02] font-black text-2xl">✔</div>
        </div>
        {/* O'ng ustun */}
        <div className="py-10 space-y-10 text-gray-300">
          <p>—</p><p>—</p><p>—</p><p>—</p>
        </div>
      </div>
      <button className="mt-12 bg-[#58cc02] text-white px-12 py-4 rounded-2xl font-black border-b-4 border-[#46a302]">
        ОПЛАТИТЬ ТЕСТ
      </button>
    </section>
  );
}