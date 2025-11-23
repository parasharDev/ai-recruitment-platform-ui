import { Link, useLocation } from "react-router-dom";

export default function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <div className="text-sm breadcrumbs mb-3">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        {pathnames.map((name, index) => {
          const route = "/" + pathnames.slice(0, index + 1).join("/");

          return (
            <li key={route}>
              <Link to={route}>{name.charAt(0).toUpperCase() + name.slice(1)}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
