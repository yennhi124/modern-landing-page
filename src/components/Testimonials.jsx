"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Phạm Minh Tâm", role: "CEO TechCorp", quote: "NextGen giúp chúng tôi ra mắt website chỉ trong 2 ngày. Chuyển đổi tăng 340%!" },
  { name: "Nguyễn Thị Trà Mi", role: "Founder ShopOnline", quote: "Giao diện đẹp, load cực nhanh. Khách hàng khen mãi không thôi." },
  { name: "Lương Thị Nguyệt", role: "Marketing Manager", quote: "Hỗ trợ 24/7 thật sự tuyệt vời. Đội ngũ rất nhiệt tình." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Khách hàng nói gì về chúng tôi</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg"
            >
              <p className="text-lg italic text-gray-600 dark:text-gray-400 mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-full" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}