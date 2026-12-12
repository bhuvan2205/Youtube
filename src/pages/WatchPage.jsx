import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import StatusMessage from "@/components/ui/StatusMessage";
import VideoCard, { VideoCardSkeleton } from "@/components/video/VideoCard";
import VideoPlayer from "@/components/video/VideoPlayer";
import WatchInfo, { WatchInfoSkeleton } from "@/components/video/WatchInfo";
import {
  useGetPopularVideosQuery,
  useGetVideoByIdQuery,
} from "@/store/api/youtubeApi";
import { closeMenu } from "@/store/slices/appSlice";
import { getQueryErrorMessage } from "@/utils/error";
import { getVideoId } from "@/utils/format";

const WatchPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  const {
    data: video,
    isLoading,
    isError,
    error,
  } = useGetVideoByIdQuery(videoId, { skip: !videoId });

  const { data: related = [], isLoading: relatedLoading } =
    useGetPopularVideosQuery(undefined, { skip: !videoId });

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  if (!videoId) {
    return <StatusMessage>No video selected.</StatusMessage>;
  }

  if (isError) {
    return (
      <StatusMessage tone="error">
        Couldn&apos;t load video. {getQueryErrorMessage(error)}
      </StatusMessage>
    );
  }

  const relatedVideos = related.filter((item) => getVideoId(item) !== videoId);

  return (
    <div className="mx-auto w-full min-w-0 max-w-screen-xl px-4 py-6 md:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="min-w-0">
          <VideoPlayer videoId={videoId} title={video?.snippet?.title} />
          {isLoading || !video ? (
            <WatchInfoSkeleton />
          ) : (
            <WatchInfo video={video} />
          )}
        </section>

        <aside aria-label="Up next" className="min-w-0 space-y-3">
          {relatedLoading
            ? Array.from({ length: 8 }, (_, index) => (
                <VideoCardSkeleton key={index} compact />
              ))
            : relatedVideos.map((item) => (
                <VideoCard key={getVideoId(item)} video={item} compact />
              ))}
        </aside>
      </div>
    </div>
  );
};

export default WatchPage;
