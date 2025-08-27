import { useQuery } from "@tanstack/react-query";
import { EverythingParams, fetchEverything, fetchTopHeadlines } from "../../../core/api/newsAPI";
import { NewsResponse } from "../model/article";

export function useEverything(params: EverythingParams) {
    return useQuery<NewsResponse, Error>({
        queryKey: ["everything", params],
        queryFn: () => fetchEverything(params),
        staleTime: 1000 * 60 * 5, // cache 5 mins
        retry: 2, // retry failed requests
    });
}
