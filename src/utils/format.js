const compactNumber = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const fullNumber = new Intl.NumberFormat("en");

const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const TIME_UNITS = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

export const formatCompact = (value) => compactNumber.format(Number(value));

export const formatFull = (value) => fullNumber.format(Number(value));

export const formatViews = (count) =>
  count ? `${formatCompact(count)} views` : "No views";

export const formatDate = (dateString) =>
  dateString
    ? new Date(dateString).toLocaleDateString("en", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

export const timeAgo = (dateString) => {
  if (!dateString) return "";

  const seconds = Math.round((new Date(dateString) - Date.now()) / 1000);

  for (const [unit, secondsInUnit] of TIME_UNITS) {
    if (Math.abs(seconds) >= secondsInUnit) {
      return relativeTime.format(Math.round(seconds / secondsInUnit), unit);
    }
  }

  return "just now";
};

export const getVideoId = (video) =>
  typeof video?.id === "string" ? video.id : video?.id?.videoId;
