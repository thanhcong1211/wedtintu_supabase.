// components/Common/Footer.tsx
"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">📰 TinTức</h3>
            <p className="text-gray-400">
              Cập nhật tin tức mới nhất từ khắp nơi trên thế giới.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Danh mục</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/category/tin-tuc" className="text-gray-400 hover:text-white">
                  Tin Tức
                </Link>
              </li>
              <li>
                <Link href="/category/cong-nghe" className="text-gray-400 hover:text-white">
                  Công Nghệ
                </Link>
              </li>
              <li>
                <Link href="/category/kinh-te" className="text-gray-400 hover:text-white">
                  Kinh Tế
                </Link>
              </li>
              <li>
                <Link href="/category/giao-duc" className="text-gray-400 hover:text-white">
                  Giáo Dục
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Liên kết</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-gray-400 hover:text-white">
                  Tất cả bài viết
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-gray-400 hover:text-white">
                  Quản lý
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Liên hệ</h4>
            <p className="text-gray-400 mb-2">Email: contact@tintuc.com</p>
            <p className="text-gray-400">Phone: +84 1234 567 890</p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 TinTức. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
