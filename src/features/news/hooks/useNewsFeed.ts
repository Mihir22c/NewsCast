import { useQuery } from "@tanstack/react-query";
import { fetchTopHeadlines } from "../../../core/api/newsAPI";
import { NewsResponse } from "../model/article";

export function useNewsFeed(category: string) {
    return useQuery<NewsResponse, Error>({
        queryKey: ["news", category],
        queryFn: () => fetchTopHeadlines(category),
        staleTime: 1000 * 60 * 5, // cache 5 mins
        retry: 2, // retry failed requests
    });
}
