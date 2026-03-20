import { Rocket } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + Mô tả */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="text-indigo-400" size={32} />
            <span className="font-bold text-2xl">NextGen</span>
          </div>
          <p className="text-gray-400">Xây dựng website chuyên nghiệp chỉ trong vài phút.</p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold mb-4">Sản phẩm</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">Tính năng</a></li>
            <li><a href="#" className="hover:text-white">Giá cả</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold mb-4">Công ty</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">Về chúng tôi</a></li>
            <li><a href="#" className="hover:text-white">Liên hệ</a></li>
            <li><a href="#" className="hover:text-white">Tuyển dụng</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold mb-4">Nhận tin mới</h4>
          <div className="flex">
            <input
              type="email"
              placeholder="Email của bạn"
              className="bg-gray-800 border border-gray-700 rounded-l-2xl px-4 py-3 flex-1 focus:outline-none focus:border-indigo-500"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 px-6 rounded-r-2xl font-medium">Đăng ký</button>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-16">
        © 2026 NextGen. All rights reserved.
      </div>
    </footer>
  );
}