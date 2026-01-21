import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { useEffect } from "react";

const titles: Record<string, string> = {
  "/": "Hızır Kocaman",
  "/projects": "hk/Projects",
};

const Layout = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = titles[location.pathname] ?? "Portfolio";
  }, [location.pathname]);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-12 p-4 sm:gap-24">
        <header>
          <Navbar />
        </header>
        <main className="flex-1">
          <Outlet />
        </main>
        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default Layout;
