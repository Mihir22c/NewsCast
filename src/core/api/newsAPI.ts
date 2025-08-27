import api from "./client";
import { NewsResponse } from "../../features/news/model/article";

export type EverythingParams = {
    q?: string;               // e.g., "Apple"
    qInTitle?: string;
    sources?: string;         // comma-separated
    domains?: string;         // comma-separated
    excludeDomains?: string;  // comma-separated
    from?: string;            // "YYYY-MM-DD" or ISO
    to?: string;              // "YYYY-MM-DD" or ISO
    language?: "ar" | "de" | "en" | "es" | "fr" | "he" | "it" | "nl" | "no" | "pt" | "ru" | "sv" | "ud" | "zh";
    sortBy?: "relevancy" | "popularity" | "publishedAt";
    pageSize?: number;        // 1–100
    page?: number;            // pagination
};

export async function fetchEverything(params: EverythingParams): Promise<NewsResponse> {
    const { data } = await api.get<NewsResponse>("/everything", { params });
    return data;
}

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
