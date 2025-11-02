'use server'

const API_KEY = process.env.DEEPSEARCH_API_KEY

// 국내 토픽 
export const TrendingTopics = async () => {
    const url = `https://api-v2.deepsearch.com/v1/articles/topics/trending?api_key=DEMO_API_KEY`
    const response = await fetch(url, {
        method: 'GET',
        cache: 'no-store'
    })
    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`)
    }

    const data = await response.json()
    return data
}


// 국내 최신 토픽 목록
export const SearchForNewsArticles = async (
    companyName: string,
    page: number,
) => {
    const apiKey = API_KEY || 'DEMO_API_KEY'
    const url = `https://api-v2.deepsearch.com/v1/articles?company_name=${companyName}&page=${page}&api_key=${apiKey}`

    const response = await fetch(url, {
        method: 'GET',
        cache: 'no-store'
    })

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`)
    }

    const data = await response.json()
    return data
}