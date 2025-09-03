import { useMemo } from "react";
import { detectLanguage } from "../../../core/utils/langDetect";
import { Article } from "../model/article";

export function useArticleLanguage(article: Article) {
    return useMemo(() => {
        const text = article.description ?? article.title ?? "";
        const lang = detectLanguage(text);
        return lang;
    }, [article]);
}
