import api from "./client";
import { NewsResponse } from "../../features/news/model/article";

export async function fetchTopHeadlines(category: string): Promise<NewsResponse> {
    const { data } = await api.get<NewsResponse>("/top-headlines", {
        params: {
            country: "de",
            category,
            pageSize: 20,
        },
    });
    return data;
}

export async function searchNews(query: string): Promise<NewsResponse> {
    const { data } = await api.get<NewsResponse>("/everything", {
        params: {
            q: query,
            sortBy: "publishedAt",
            language: "de",
            pageSize: 20,
        },
    });
    return data;
}
