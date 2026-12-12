import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import CategoryChips from "@/components/home/CategoryChips";
import VideoGrid from "@/components/video/VideoGrid";
import { DEFAULT_CATEGORY } from "@/constants/categories";
import { useFeedVideos } from "@/hooks/useFeedVideos";
import { openMenu } from "@/store/slices/appSlice";
import { getQueryErrorMessage } from "@/utils/error";

const HomePage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || DEFAULT_CATEGORY;
  const { data, isLoading, isError, error } = useFeedVideos(category);

  useEffect(() => {
    dispatch(openMenu());
  }, [dispatch]);

  const handleSelect = (item) => {
    if (item === DEFAULT_CATEGORY) {
      setSearchParams({});
      return;
    }
    setSearchParams({ category: item });
  };

  return (
    <div className="min-w-0 px-6">
      <CategoryChips active={category} onSelect={handleSelect} />
      <VideoGrid
        videos={data}
        isLoading={isLoading}
        error={isError ? getQueryErrorMessage(error) : null}
      />
    </div>
  );
};

export default HomePage;
