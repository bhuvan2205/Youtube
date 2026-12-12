import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Icon from "@/components/ui/Icon";
import IconButton from "@/components/ui/IconButton";
import { toggleMenu } from "@/store/slices/appSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget)
      .get("query")
      ?.toString()
      .trim();

    if (!query) return;
    navigate(`/results?search_query=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto grid h-14 w-full max-w-screen-2xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 md:grid-cols-[1fr_minmax(0,40rem)_1fr] md:px-6">
        <div className="flex items-center gap-2">
          <IconButton
            label="Toggle navigation menu"
            onClick={() => dispatch(toggleMenu())}
          >
            <Icon name="menu" />
          </IconButton>
          <Link
            to="/"
            aria-label="YouTube home"
            className="flex items-center rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <img
              src="https://www.vectorlogo.zone/logos/youtube/youtube-ar21.svg"
              alt="YouTube"
              className="h-5 w-auto"
            />
          </Link>
        </div>

        <form
          role="search"
          onSubmit={handleSubmit}
          className="flex h-10 w-full min-w-0 overflow-hidden rounded-full border border-gray-300 bg-white focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600"
        >
          <input
            type="search"
            name="query"
            placeholder="Search"
            aria-label="Search"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-4 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="flex w-14 items-center justify-center border-l border-gray-300 bg-gray-50 text-gray-700 transition-colors hover:bg-gray-100 focus-visible:bg-gray-200 focus-visible:outline-none"
          >
            <Icon name="search" />
          </button>
        </form>

        <div className="flex items-center justify-end gap-1">
          <IconButton label="Create" className="hidden sm:inline-flex">
            <Icon name="upload" />
          </IconButton>
          <IconButton label="Notifications" className="hidden sm:inline-flex">
            <Icon name="bell" />
          </IconButton>
          <IconButton
            label="Account menu"
            className="ml-1 size-9 bg-gray-100 ring-1 ring-gray-200 hover:bg-gray-200"
          >
            <Icon name="user" />
          </IconButton>
        </div>
      </div>
    </header>
  );
};

export default Header;
