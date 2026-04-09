import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, AlertCircle, Users, Backpack, Download } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [activeDay, setActiveDay] = useState(1);

  // Design philosophy: Hiking Explorer - Modern minimalism with outdoor aesthetics
  // Color palette: Forest green (#2d5016), sunset orange (#d97706), cream background (#faf8f3)
  // Layout: Asymmetric with vertical timeline, interactive day cards

  const routeData = {
    title: "Озеро Ястребиное",
    subtitle: "Поход по тропе Хо Ши Мина",
    dates: "09–10 мая 2026",
    distance: "12–16 км",
    duration: "2.5–3 часа (в одну сторону)",
    difficulty: "Средняя",
    warning: "Очень грязно, особенно на обратном пути",
    startPoint: "Станция Кузнечное",
    endPoint: "Озеро Ястребиное",
  };

  const schedule = [
    {
      day: 1,
      date: "09 мая 2026 (Суббота)",
      color: "from-green-600 to-green-700",
      events: [
        { time: "09:15", title: "Встреча на Финляндском вокзале", desc: "У табло расписания" },
        { time: "09:34", title: "Отправление электрички", desc: "Направление: Кузнечное" },
        { time: "12:45", title: "Прибытие на станцию Кузнечное", desc: "Краткий отдых" },
        { time: "13:00", title: "Выход на маршрут", desc: "Движение мимо карьера" },
        { time: "16:00", title: "Прибытие на озеро", desc: "Поиск места для лагеря" },
        { time: "18:00", title: "Свободное время", desc: "Осмотр скалы Парнас" },
      ],
    },
    {
      day: 2,
      date: "10 мая 2026 (Воскресенье)",
      color: "from-orange-500 to-orange-600",
      events: [
        { time: "09:00", title: "Подъем и завтрак", desc: "Самостоятельное приготовление" },
        { time: "11:30", title: "Сбор лагеря", desc: "Уборка территории" },
        { time: "12:30", title: "Выход на обратный маршрут", desc: "По тропе Хо Ши Мина" },
        { time: "15:30", title: "Прибытие на станцию", desc: "Ожидание электрички" },
        { time: "16:17 / 18:11", title: "Отправление электрички", desc: "На выбор" },
      ],
    },
  ];

  const requirements = [
    { icon: "🥾", title: "Обувь", desc: "Высокие водонепроницаемые ботинки или сапоги обязательны" },
    { icon: "🎒", title: "Рюкзак", desc: "30–40 литров для двухдневного похода" },
    { icon: "🍽️", title: "Питание", desc: "Раздельное - каждый берет свое (КЛМН, горелка)" },
    { icon: "🧭", title: "Навигация", desc: "GPS трек или maps.me с загруженной картой" },
    { icon: "🦟", title: "Защита", desc: "Репелленты от клещей и комаров" },
    { icon: "🌧️", title: "Дождевик", desc: "Мембранная куртка или дождевик" },
  ];

  const highlights = [
    "Озеро Ястребиное - памятник природы",
    "Скала Парнас - 54м, самая высокая в Ленинградской области",
    "Тропа Хо Ши Мина - легендарный маршрут",
    "Белые ночи в начале мая",
    "Возможность встретить лосей и кабанов",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf8f3] to-[#f3f0e8]">
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663105421159/jT8KY99U2Utnpj3v3FKezp/hero-lake-J5WH3RU6RzTFBohFcMjsBe.webp"
          alt="Lake Yastrebinoye"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{routeData.title}</h1>
          <p className="text-xl md:text-2xl text-white/90">{routeData.subtitle}</p>
        </div>
      </div>

      {/* Quick Info */}
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="p-4 bg-white border-[#e5e3db] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-[#2d5016]" />
              <span className="text-sm text-[#6b7280]">Расстояние</span>
            </div>
            <p className="text-2xl font-bold text-[#1f2937]">{routeData.distance}</p>
          </Card>

          <Card className="p-4 bg-white border-[#e5e3db] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-[#2d5016]" />
              <span className="text-sm text-[#6b7280]">Время</span>
            </div>
            <p className="text-lg font-bold text-[#1f2937]">{routeData.duration}</p>
          </Card>

          <Card className="p-4 bg-white border-[#e5e3db] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-[#2d5016]" />
              <span className="text-sm text-[#6b7280]">Сложность</span>
            </div>
            <p className="text-lg font-bold text-[#1f2937]">{routeData.difficulty}</p>
          </Card>

          <Card className="p-4 bg-white border-[#e5e3db] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-[#d97706]" />
              <span className="text-sm text-[#6b7280]">Внимание</span>
            </div>
            <p className="text-sm font-bold text-[#dc2626]">Очень грязно</p>
          </Card>
        </div>

        {/* Warning Banner */}
        <div className="bg-orange-50 border-l-4 border-[#d97706] p-4 mb-12 rounded">
          <div className="flex gap-3">
            <AlertCircle className="w-6 h-6 text-[#d97706] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-[#1f2937] mb-1">Важно: Грязь на маршруте</h3>
              <p className="text-[#6b7280]">
                Тропа Хо Ши Мина весной очень грязная, особенно после дождей. Требуются хорошие водонепроницаемые ботинки или сапоги. На маршруте встречаются корни, валежник, камни и броды.
              </p>
            </div>
          </div>
        </div>

        {/* Schedule Tabs */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1f2937] mb-6">График похода</h2>

          <div className="flex gap-4 mb-8">
            {schedule.map((day) => (
              <button
                key={day.day}
                onClick={() => setActiveDay(day.day)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeDay === day.day
                    ? `bg-gradient-to-r ${day.color} text-white shadow-lg`
                    : "bg-white text-[#1f2937] border-2 border-[#e5e3db] hover:border-[#2d5016]"
                }`}
              >
                День {day.day}
              </button>
            ))}
          </div>

          {/* Timeline */}
          <div className="space-y-4">
            {schedule[activeDay - 1].events.map((event, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full ${activeDay === 1 ? "bg-green-600" : "bg-orange-500"} shadow-md`} />
                  {idx < schedule[activeDay - 1].events.length - 1 && (
                    <div className={`w-1 h-16 ${activeDay === 1 ? "bg-green-200" : "bg-orange-200"}`} />
                  )}
                </div>
                <Card className="flex-1 p-4 bg-white border-[#e5e3db] hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-[#1f2937]">{event.title}</h4>
                    <span className="text-sm font-semibold text-[#2d5016] bg-green-50 px-3 py-1 rounded">
                      {event.time}
                    </span>
                  </div>
                  <p className="text-sm text-[#6b7280]">{event.desc}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1f2937] mb-6">Особенности маршрута</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {highlights.map((highlight, idx) => (
              <Card key={idx} className="p-4 bg-white border-[#e5e3db] hover:shadow-md transition-shadow">
                <div className="flex gap-3">
                  <span className="text-2xl">✓</span>
                  <p className="text-[#1f2937]">{highlight}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1f2937] mb-6">Что взять с собой</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {requirements.map((req, idx) => (
              <Card key={idx} className="p-6 bg-white border-[#e5e3db] hover:shadow-md transition-shadow text-center">
                <div className="text-4xl mb-3">{req.icon}</div>
                <h3 className="font-bold text-[#1f2937] mb-2">{req.title}</h3>
                <p className="text-sm text-[#6b7280]">{req.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Route Description */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1f2937] mb-6">Описание маршрута</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-white border-[#e5e3db]">
              <h3 className="text-xl font-bold text-[#1f2937] mb-3 flex items-center gap-2">
                <span className="text-2xl">→</span> День 1: Кузнечное → Озеро
              </h3>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663105421159/jT8KY99U2Utnpj3v3FKezp/forest-trail-2WL6agSgyp6VgTiuGUtFcR.webp"
                alt="Forest trail"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-[#6b7280] mb-3">
                От станции Кузнечное идти мимо гранитного карьера, затем по лесной дороге через живописную поляну до озера Ястребиного. Участки с лесозаготовками могут быть грязными.
              </p>
              <p className="text-sm text-[#2d5016] font-semibold">⏱️ 2.5–3 часа | 📍 ~8 км</p>
            </Card>

            <Card className="p-6 bg-white border-[#e5e3db]">
              <h3 className="text-xl font-bold text-[#1f2937] mb-3 flex items-center gap-2">
                <span className="text-2xl">←</span> День 2: Озеро → Кузнечное
              </h3>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663105421159/jT8KY99U2Utnpj3v3FKezp/mountain-camp-Zb8eJXKMPpm4uYVcS6cLLx.webp"
                alt="Mountain camp"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-[#6b7280] mb-3">
                Возврат по знаменитой тропе Хо Ши Мина. Это самая красивая часть маршрута, но и самая грязная. Много корней, камней и бродов. Требует хорошей обуви.
              </p>
              <p className="text-sm text-[#2d5016] font-semibold">⏱️ 2.5–3 часа | 📍 ~8 км</p>
            </Card>
          </div>
        </div>

        {/* Transport Info */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1f2937] mb-6">Транспорт</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-[#2d5016] border-2">
              <h3 className="text-xl font-bold text-[#2d5016] mb-3">🚂 Туда (09 мая)</h3>
              <p className="text-[#1f2937] mb-2">
                <span className="font-semibold">Финляндский вокзал</span> → Станция Кузнечное
              </p>
              <p className="text-lg font-bold text-[#2d5016]">09:34</p>
              <p className="text-sm text-[#6b7280] mt-2">Встреча на вокзале в 09:15</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-[#d97706] border-2">
              <h3 className="text-xl font-bold text-[#d97706] mb-3">🚂 Обратно (10 мая)</h3>
              <p className="text-[#1f2937] mb-2">
                <span className="font-semibold">Станция Кузнечное</span> → Финляндский вокзал
              </p>
              <p className="text-lg font-bold text-[#d97706]">16:17 или 18:11</p>
              <p className="text-sm text-[#6b7280] mt-2">На выбор участников</p>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mb-12">
          <Button
            size="lg"
            className="bg-[#2d5016] hover:bg-[#1f4012] text-white px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            <Download className="w-5 h-5 mr-2" />
            Скачать маршрут (PDF)
          </Button>
        </div>

        {/* Footer Info */}
        <div className="bg-white border-t-2 border-[#e5e3db] pt-8 text-center text-[#6b7280]">
          <p className="mb-2">
            <strong>Озеро Ястребиное</strong> — памятник природы Ленинградской области
          </p>
          <p className="text-sm">
            Скала Парнас (54 м) — самая высокая точка в регионе. Популярное место для скалолазов и туристов.
          </p>
        </div>
      </div>
    </div>
  );
}
