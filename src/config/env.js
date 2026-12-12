const readEnv = (key, fallback = "") => {
  const value = import.meta.env[key];
  return value == null || value === "" ? fallback : value;
};

export const env = {
  youtube: {
    apiKey: readEnv("VITE_YOUTUBE_API_KEY"),
    baseUrl: readEnv(
      "VITE_YOUTUBE_API_BASE_URL",
      "https://www.googleapis.com/youtube/v3",
    ),
    regionCode: readEnv("VITE_YOUTUBE_REGION_CODE", "US"),
    maxResults: Number(readEnv("VITE_YOUTUBE_MAX_RESULTS", "20")),
  },
};

if (!env.youtube.apiKey) {
  console.warn("VITE_YOUTUBE_API_KEY is missing. Copy .env.example to .env.");
}
