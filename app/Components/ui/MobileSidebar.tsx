'use client';

import Link from "next/link";
import { useEffect } from "react";

interface RouterItem {
    id: number;
    path: string;
    label: string;
}

interface MobileSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    menuItems: RouterItem[];
}

export const MobileSidebar = ({ isOpen, onClose, menuItems }: MobileSidebarProps) => {
    // 사이드바가 열릴 때 body 스크롤 방지 및 레이아웃 고정
    useEffect(() => {
        if (isOpen) {
            // 현재 스크롤 위치 저장
            const scrollY = window.scrollY;

            // 스크롤바 너비 계산 (레이아웃 쉬프트 방지)
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

            // body를 고정하고 현재 스크롤 위치 유지
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.paddingRight = `${scrollbarWidth}px`;
            document.body.style.overflow = 'hidden';

            return () => {
                // body 고정 해제
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.left = '';
                document.body.style.right = '';
                document.body.style.paddingRight = '';
                document.body.style.overflow = '';

                // 원래 스크롤 위치로 복원
                window.scrollTo(0, scrollY);
            };
        }
    }, [isOpen]);

    return (
        <>
            {/* 오버레이 배경 */}
            <div
                className={`
                    fixed 
                    inset-0 
                    bg-black/50 
                    bg-opacity-50 
                    z-40 
                    transition-opacity 
                    duration-300
                    ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
                `}
                onClick={onClose}
            />

            {/* 사이드바 */}
            <div
                className={`
                    fixed 
                    top-0 
                    right-0 
                    h-full 
                    w-64 
                    bg-white 
                    shadow-lg 
                    z-50
                    overflow-y-auto
                    max-h-screen
                    overscroll-contain
                    transform transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
                {/* 닫기 버튼 */}
                <div className="flex justify-end p-4">
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-black p-2"
                        aria-label="메뉴 닫기"
                    >
                        <svg
                            className="w-6 h-6 cursor-pointer"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* 메뉴 아이템 */}
                <nav className="flex flex-col p-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.id}
                            href={item.path}
                            onClick={onClose}
                            className="
                                px-4 py-3 
                                text-gray-700 
                                focus:bg-purple-50 
                                focus:text-purple-700
                                rounded-lg
                                transition-colors
                                font-medium
                            "
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </>
    );
};

