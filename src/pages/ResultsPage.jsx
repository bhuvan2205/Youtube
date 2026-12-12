import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import StatusMessage from "@/components/ui/StatusMessage";
import VideoGrid from "@/components/video/VideoGrid";
import { useSearchVideosQuery } from "@/store/api/youtubeApi";
import { openMenu } from "@/store/slices/appSlice";
import { getQueryErrorMessage } from "@/utils/error";

const ResultsPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("search_query")?.trim() || "";
  const { data, isLoading, isError, error, isUninitialized } =
    useSearchVideosQuery(query, { skip: !query });

  useEffect(() => {
    dispatch(openMenu());
  }, [dispatch]);

  if (!query) {
    return <StatusMessage>Enter a search term to find videos.</StatusMessage>;
  }

  return (
    <div className="min-w-0 px-6 py-4">
      <h1 className="text-lg font-semibold text-gray-900">
        Results for &ldquo;{query}&rdquo;
      </h1>
      <VideoGrid
        videos={data}
        isLoading={isLoading || isUninitialized}
        error={isError ? getQueryErrorMessage(error) : null}
      />
    </div>
  );
};

export default ResultsPage;
