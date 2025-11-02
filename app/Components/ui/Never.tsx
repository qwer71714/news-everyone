'use client';

import { useRouter } from "@/app/hooks/useRouter";
import Link from "next/link";
import { useState, useEffect } from "react";
import { MobileSidebar } from "@/app/Components/ui/MobileSidebar";

export const Never = () => {
    const router = useRouter();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // 화면 크기 변경 감지 - 데스크톱 크기가 되면 사이드바 닫기
    useEffect(() => {
        const handleResize = () => {
            // md 브레이크포인트 (768px) 이상이면 사이드바 닫기
            if (window.innerWidth >= 768 && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [isMobileMenuOpen]);

    return (
        <div
            className='
                bg-white 
                p-4 
                border-b 
                border-gray-300
            '>

            <div className="flex items-center xs:justify-between space-x-12">
                <Link href="/">
                    <h1 className="text-2xl font-bold text-purple-700 focus:text-purple-500">뉴스데모</h1>
                </Link>

                {/* 데스크톱 메뉴 */}
                <div className="hidden md:flex space-x-4">
                    {router.map((item) => (
                        <div key={item.id}>
                            <Link
                                href={item.path}
                                className="
                                    text-sm
                                    text-gray-500 
                                    hover:text-black
                                ">
                                {item.label}
                            </Link>
                        </div>
                    ))}
                </div>

                {/* 모바일 햄버거 버튼 */}
                <button
                    className="md:hidden p-2 text-gray-500 hover:text-black cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(true)}
                    aria-label="메뉴 열기"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* 모바일 사이드바 */}
            <MobileSidebar
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                menuItems={router}
            />
        </div>
    );
}