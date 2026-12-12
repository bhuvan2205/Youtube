import { useState } from "react";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";
import Skeleton from "@/components/ui/Skeleton";
import { formatCompact, formatDate, formatFull } from "@/utils/format";

export const WatchInfoSkeleton = () => (
  <div className="mt-4 space-y-4" aria-busy="true">
    <Skeleton className="h-6 w-3/4" />
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <Skeleton className="h-4 w-40" />
    </div>
    <Skeleton className="h-28 w-full rounded-xl" />
  </div>
);

const WatchInfo = ({ video }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { snippet, statistics } = video || {};
  const { title, channelTitle, description, publishedAt } = snippet || {};

  return (
    <>
      <h1 className="mt-4 text-xl font-semibold leading-7 text-gray-900">
        {title}
      </h1>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar name={channelTitle} size="md" />
          <p className="truncate text-base font-medium text-gray-900">
            {channelTitle}
          </p>
        </div>

        {statistics?.likeCount && (
          <span className="inline-flex h-9 items-center gap-2 rounded-full bg-gray-100 px-4 text-sm font-medium text-gray-900">
            <Icon name="like" className="size-5" />
            {formatCompact(statistics.likeCount)}
          </span>
        )}
      </div>

      <div
        className={`mt-4 rounded-xl bg-gray-100 p-3 text-sm text-gray-900 transition-colors ${
          isExpanded ? "" : "cursor-pointer hover:bg-gray-200"
        }`}
        onClick={() => !isExpanded && setIsExpanded(true)}
      >
        <p className="font-medium">
          {statistics?.viewCount
            ? `${formatFull(statistics.viewCount)} views`
            : "No views"}
          {publishedAt && ` • ${formatDate(publishedAt)}`}
        </p>

        <p
          className={`mt-2 whitespace-pre-line break-words ${
            isExpanded ? "" : "line-clamp-3"
          }`}
        >
          {description || "No description available."}
        </p>

        {description && (
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={(event) => {
              event.stopPropagation();
              setIsExpanded((prev) => !prev);
            }}
            className="mt-2 rounded font-medium text-gray-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {isExpanded ? "Show less" : "...more"}
          </button>
        )}
      </div>

      <section aria-label="Comments" className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900">
          {statistics?.commentCount
            ? `${formatFull(statistics.commentCount)} Comments`
            : "Comments"}
        </h2>
      </section>
    </>
  );
};

export default WatchInfo;
