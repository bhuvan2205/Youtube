import { NavLink, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import Icon from "@/components/ui/Icon";
import { EXPLORE_NAV, PRIMARY_NAV } from "@/constants/navigation";
import { selectIsMenuOpen } from "@/store/slices/appSlice";
import { cn } from "@/utils/cn";

const isNavActive = (to, pathname, search) => {
  if (to === "/") return pathname === "/";
  return `${pathname}${search}` === to;
};

const NavItem = ({ item, pathname, search }) => (
  <li>
    <NavLink
      to={item.to}
      className={() =>
        cn(
          "flex h-10 items-center gap-4 rounded-lg px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
          isNavActive(item.to, pathname, search)
            ? "bg-gray-100 font-medium text-gray-900"
            : "text-gray-700 hover:bg-gray-100",
        )
      }
    >
      <Icon name={item.icon} className="size-5" />
      <span className="truncate">{item.label}</span>
    </NavLink>
  </li>
);

const Sidebar = () => {
  const isMenuOpen = useSelector(selectIsMenuOpen);
  const { pathname, search } = useLocation();

  if (!isMenuOpen) return null;

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-hidden border-r border-gray-200 bg-white md:block">
      <div className="h-full w-60 overflow-y-auto px-3 py-3">
        <nav aria-label="Primary">
          <ul className="space-y-1">
            {PRIMARY_NAV.map((item) => (
              <NavItem
                key={item.id}
                item={item}
                pathname={pathname}
                search={search}
              />
            ))}
          </ul>

          <hr className="my-3 border-gray-200" />

          <h2 className="px-3 pb-1 text-sm font-semibold text-gray-900">
            Explore
          </h2>
          <ul className="space-y-1">
            {EXPLORE_NAV.map((item) => (
              <NavItem
                key={item.id}
                item={item}
                pathname={pathname}
                search={search}
              />
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
