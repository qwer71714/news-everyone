import { useMemo } from "react";

export const useRouter = () => {
    const router = useMemo(() => [
        {
            id: 1,
            path: "/",
            label: "주요 뉴스",
        },
        {
            id: 2,
            path: "/about",
            label: "토픽별 뉴스",
        },
        {
            id: 3,
            path: "/contact",
            label: "키워드 검색",
        },
        {
            id: 4,
            path: "/contact",
            label: "트렌드",
        },
    ], []);
    return router;
}