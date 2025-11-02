// 기사 정보
export interface Article {
    id: string
    title: string
    publisher: string
    author: string
    summary: string
    image_url?: string
    thumbnail_url?: string
    content_url: string
    published_at: string
}

// 키워드 정보
export interface Keyword {
    keyword: string
    freq: number
}

// 토픽 정보
export interface Topic {
    id: string
    rank: number
    title: string
    score: number
    keywords: Keyword[]
    briefing: string
    articles: Article[]
    date: string
}

// 토픽 목록 응답 정보
export interface TrendingTopicsResponse {
    detail: {
        message: string
        code: string
        ok: boolean
    }
    total_items: number
    total_pages: number
    page: number
    page_size: number
    data: Topic[]
}