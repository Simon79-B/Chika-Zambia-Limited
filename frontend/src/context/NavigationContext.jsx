import { createContext, useContext, useState, useEffect, useCallback } from "react";

const NavigationContext = createContext({
  currentPath: "/",
  navigate: () => {},
});

export function NavigationProvider({ children }) {
  const getInitialPath = () => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path.includes("enquir") || hash.includes("enquir")) {
      return "/enquiries";
    }
    return "/";
  };

  const [currentPath, setCurrentPath] = useState(getInitialPath);

  const navigate = useCallback((path, hash = "") => {
    // Normalise target
    const targetPath = path === "/enquiries" ? "/enquiries" : "/";
    setCurrentPath(targetPath);

    const fullUrl = hash ? `${targetPath}${hash}` : targetPath;
    window.history.pushState({}, "", fullUrl);

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.includes("enquir") || hash.includes("enquir")) {
        setCurrentPath("/enquiries");
      } else {
        setCurrentPath("/");
      }
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("hashchange", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("hashchange", handlePopState);
    };
  }, []);

  return (
    <NavigationContext.Provider value={{ currentPath, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}
