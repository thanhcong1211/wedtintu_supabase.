// components/Common/Header.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import SearchBox from "./SearchBox";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-indigo-600">📰 TinTức</span>
          </Link>

          {/* Search */}
          <div className="flex-1 mx-8">
            <SearchBox />
          </div>

          {/* Menu */}
          <nav className="hidden md:flex gap-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Trang chủ
            </Link>
            <Link
              href="/articles"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Tất cả bài viết
            </Link>
            <Link
              href="/admin"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Quản lý
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block text-gray-700 hover:text-indigo-600 py-2"
            >
              Trang chủ
            </Link>
            <Link
              href="/articles"
              className="block text-gray-700 hover:text-indigo-600 py-2"
            >
              Tất cả bài viết
            </Link>
            <Link
              href="/admin"
              className="block text-gray-700 hover:text-indigo-600 py-2"
            >
              Quản lý
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
