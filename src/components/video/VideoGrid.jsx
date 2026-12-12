import StatusMessage from "@/components/ui/StatusMessage";
import VideoCard, { VideoCardSkeleton } from "@/components/video/VideoCard";
import { getVideoId } from "@/utils/format";

const GRID =
  "grid min-w-0 grid-cols-1 gap-x-4 gap-y-8 py-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4";

const VideoGrid = ({ videos, isLoading, error, skeletonCount = 8 }) => {
  if (error) {
    return (
      <StatusMessage tone="error">
        Couldn&apos;t load videos. {error}
      </StatusMessage>
    );
  }

  if (isLoading) {
    return (
      <div className={GRID} aria-busy="true">
        {Array.from({ length: skeletonCount }, (_, index) => (
          <VideoCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!videos?.length) {
    return <StatusMessage>No videos found.</StatusMessage>;
  }

  return (
    <div className={GRID}>
      {videos.map((video) => (
        <VideoCard key={getVideoId(video)} video={video} />
      ))}
    </div>
  );
};

export default VideoGrid;
