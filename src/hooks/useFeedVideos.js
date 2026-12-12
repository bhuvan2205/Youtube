import { DEFAULT_CATEGORY } from "@/constants/categories";
import {
  useGetPopularVideosQuery,
  useSearchVideosQuery,
} from "@/store/api/youtubeApi";

export const useFeedVideos = (category = DEFAULT_CATEGORY) => {
  const isPopular = category === DEFAULT_CATEGORY;
  const popular = useGetPopularVideosQuery(undefined, { skip: !isPopular });
  const search = useSearchVideosQuery(category, { skip: isPopular });

  return isPopular ? popular : search;
};
