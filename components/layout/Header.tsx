import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Skills honeycomb" },
  { to: "/stories", label: "Success stories" },
  { to: "/exploration", label: "Career exploration" },
];

export default function Header() {
  return (
    <header
      className="w-full bg-white"
      style={{ borderBottom: "1px solid #F7F7F7" }}
    >
      <div className="flex items-start px-8 py-2.5">
        <Link to="/" className="flex items-center gap-5">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/1fcddf40cf4e807639399c859dc92bc6cd6ff5ae?width=110"
            alt="BP Logo"
            className="flex w-14 h-[70px] justify-center items-end"
            style={{ aspectRatio: "11/14" }}
          />
          <div className="flex flex-col gap-0.5 pt-4">
            <div
              style={{
                color: "#000",
                fontFamily:
                  "Roboto, -apple-system, Roboto, Helvetica, sans-serif",
                fontSize: "16px",
                fontWeight: "700",
                lineHeight: "normal",
              }}
            >
              Career skills mapper
            </div>
            <div
              style={{
                color: "#000",
                fontFamily:
                  "Roboto, -apple-system, Roboto, Helvetica, sans-serif",
                fontSize: "12px",
                fontWeight: "400",
                lineHeight: "normal",
              }}
            >
              Navigate your professional growth
            </div>
          </div>
        </Link>

        <nav
          className="flex items-center gap-4 pl-10 pr-5"
          style={{ paddingTop: "38px" }}
        >
          {navItems.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-center px-1.5 transition-colors ${
                  isActive
                    ? "h-7.5 bg-white rounded-sm border-b border-white"
                    : "h-7.5 py-2.5"
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? "#007F00" : "#252530",
                fontFamily:
                  "Roboto, -apple-system, Roboto, Helvetica, sans-serif",
                fontSize: "14px",
                fontWeight: "400",
                lineHeight: "19px",
                borderRadius: isActive ? "3px" : "none",
              })}
              end={index === 0}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
