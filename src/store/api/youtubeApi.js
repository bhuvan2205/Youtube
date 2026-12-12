import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { env } from "@/config/env";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: env.youtube.baseUrl,
});

const youtubeBaseQuery = (args, api, extraOptions) => {
  const request = typeof args === "string" ? { url: args } : { ...args };

  request.params = {
    key: env.youtube.apiKey,
    ...request.params,
  };

  return rawBaseQuery(request, api, extraOptions);
};

const videoListParams = {
  part: "snippet,contentDetails,statistics",
};

export const youtubeApi = createApi({
  reducerPath: "youtubeApi",
  baseQuery: youtubeBaseQuery,
  tagTypes: ["Video"],
  endpoints: (builder) => ({
    getPopularVideos: builder.query({
      query: () => ({
        url: "/videos",
        params: {
          ...videoListParams,
          chart: "mostPopular",
          maxResults: env.youtube.maxResults,
          regionCode: env.youtube.regionCode,
        },
      }),
      transformResponse: (response) => response?.items ?? [],
      providesTags: ["Video"],
    }),
    getVideoById: builder.query({
      query: (id) => ({
        url: "/videos",
        params: {
          ...videoListParams,
          id,
        },
      }),
      transformResponse: (response) => response?.items?.[0] ?? null,
      providesTags: (_result, _error, id) => [{ type: "Video", id }],
    }),
    searchVideos: builder.query({
      async queryFn(searchQuery, _api, _extra, fetchWithBQ) {
        const search = await fetchWithBQ({
          url: "/search",
          params: {
            part: "snippet",
            type: "video",
            maxResults: env.youtube.maxResults,
            q: searchQuery,
          },
        });

        if (search.error) return { error: search.error };

        const ids = (search.data?.items ?? [])
          .map((item) => item?.id?.videoId)
          .filter(Boolean)
          .join(",");

        if (!ids) return { data: [] };

        const videos = await fetchWithBQ({
          url: "/videos",
          params: {
            ...videoListParams,
            id: ids,
          },
        });

        if (videos.error) return { error: videos.error };

        return { data: videos.data?.items ?? [] };
      },
      providesTags: ["Video"],
    }),
  }),
});

export const {
  useGetPopularVideosQuery,
  useGetVideoByIdQuery,
  useSearchVideosQuery,
} = youtubeApi;
