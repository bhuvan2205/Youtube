import { Link } from "react-router-dom";
import Avatar from "@/components/ui/Avatar";
import Skeleton from "@/components/ui/Skeleton";
import { formatViews, getVideoId, timeAgo } from "@/utils/format";
import { cn } from "@/utils/cn";

export const VideoCardSkeleton = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="flex gap-2" aria-hidden="true">
        <Skeleton className="aspect-video w-40 shrink-0 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-pulse" aria-hidden="true">
      <Skeleton className="aspect-video w-full rounded-xl" />
      <div className="mt-3 flex gap-3">
        <Skeleton className="size-9 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    </div>
  );
};

const VideoCard = ({ video, compact = false }) => {
  const videoId = getVideoId(video);
  const { snippet, statistics } = video || {};
  const { thumbnails, title, channelTitle, publishedAt } = snippet || {};
  const thumbnail =
    thumbnails?.medium || thumbnails?.high || thumbnails?.default;

  if (!videoId) return null;

  return (
    <article className="group min-w-0">
      <Link
        to={`/watch?v=${videoId}`}
        className={cn(
          "block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
          compact && "flex gap-2",
        )}
      >
        <div
          className={cn(
            "overflow-hidden bg-gray-100",
            compact
              ? "aspect-video w-40 shrink-0 rounded-lg"
              : "aspect-video w-full rounded-xl",
          )}
        >
          <img
            src={thumbnail?.url}
            alt={title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className={cn("min-w-0", compact ? "flex-1" : "mt-3 flex gap-3")}>
          {!compact && <Avatar name={channelTitle} size="sm" />}

          <div className="min-w-0 flex-1">
            <h3
              title={title}
              className="line-clamp-2 text-sm font-medium leading-5 text-gray-900"
            >
              {title}
            </h3>
            <p className="mt-1 truncate text-sm text-gray-600">
              {channelTitle}
            </p>
            <p className="text-sm text-gray-600">
              {formatViews(statistics?.viewCount)}
              {publishedAt && ` • ${timeAgo(publishedAt)}`}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default VideoCard;
