import img1 from "../assets/images/card1.png";  
import img2 from "../assets/images/card2.png";
import img3 from "../assets/images/card3.png";

const testimonials = [
  {
    name: "Prof. Rajiv Menon",
    role: "Head of Department, CSE",
    rating: 5,
    text: "Chrono Campus has transformed the way we manage schedules. The AI-driven system saves us hours every week!",
    img: img1,
  },
  {
    name: "Dr. Neha Joshi",
    role: "Faculty Member",
    rating: 5,
    text: "The smart assistant feature is incredibly helpful and resource allocation is optimized perfectly. Highly recommend!",
    img: img2,
  },
  {
    name: "Anjali Sharma",
    role: "Final Year Student",
    rating: 5,
    text: "I love how easy it is to check my timetable. Everything is well-organized and always up-to-date!",
    img: img3,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <h2 className="text-4xl font-bold text-center text-gray-700 mb-2">
          What Our Users Say
        </h2>
        <p className="text-center text-gray-500 font-semibold mb-12">
          Automatic timetable generation that targets faculty and rooms, generating courses to manage allocations in seconds.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center border border-gray-100"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-white shadow"
              />
              <h3 className="text-lg font-bold text-gray-700 mb-1">{t.name}</h3>
              <div className="text-xs text-gray-400 mb-2">{t.role}</div>
              <div className="flex justify-center mb-3">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <span key={idx} className="text-amber-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-500 text-base">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
