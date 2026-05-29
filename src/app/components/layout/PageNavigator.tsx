import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router";

const pages = [
  { label: "Home", path: "/" },
  { label: "Listing", path: "/listing" },
  { label: "Detail", path: "/detail" },
];

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function PageNavigator() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div
      className="fixed bottom-6 left-1/2 z-[9999] flex gap-1 rounded-full shadow-2xl border border-[rgba(0,0,0,0.1)] overflow-hidden"
      style={{ transform: "translateX(-50%)" }}
    >
      {pages.map((page) => {
        const isActive = pathname === page.path;
        return (
          <button
            key={page.path}
            onClick={() => navigate(page.path)}
            style={{
              background: isActive ? "#eb2127" : "#411217",
              color: "#fff",
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              padding: "10px 22px",
              border: "none",
              cursor: "pointer",
              letterSpacing: "0.02em",
              transition: "background 0.2s",
            }}
          >
            {page.label}
          </button>
        );
      })}
    </div>
  );
}
