export default function HowItWorks() {
  const steps = [
    { title: "Настройка и подтверждение личности", time: "5 минут", icon: "🆔" },
    { title: "Тестовые задания", time: "45 минут", icon: "📝" },
    { title: "Письменное и устное задания", time: "10 минут", icon: "🎤" },
  ];

  return (
    <section className="bg-gray-50 py-20 px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-700">Весь процесс занимает 1 час</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="p-3 bg-green-100 rounded-lg text-2xl">{step.icon}</div>
                <div>
                  <h4 className="font-bold text-gray-800">{step.title}</h4>
                  <p className="text-gray-500 text-sm">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="relative group cursor-pointer">
             <img src="/video-thumbnail.jpg" className="rounded-2xl shadow-lg w-full" alt="Walkthrough" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white text-2xl">▶</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}