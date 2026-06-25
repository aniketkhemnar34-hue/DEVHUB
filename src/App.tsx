import React, { useState, useEffect, Suspense, lazy } from "react";
import Sidebar, { ToolId, toolsList } from "./components/Sidebar";
import { Menu, Moon, Sun } from "lucide-react";
import SkeletonLoader from "./components/SkeletonLoader";

// Lazy load Tool Components
const CodeFormatter = lazy(() => import("./components/CodeFormatter"));
const JSONValidator = lazy(() => import("./components/JSONValidator"));
const Base64Converter = lazy(() => import("./components/Base64Converter"));
const URLEncoder = lazy(() => import("./components/URLEncoder"));
const HashGenerator = lazy(() => import("./components/HashGenerator"));
const JWTDecoder = lazy(() => import("./components/JWTDecoder"));
const RegexTester = lazy(() => import("./components/RegexTester"));
const ColorPicker = lazy(() => import("./components/ColorPicker"));
const MarkdownPreview = lazy(() => import("./components/MarkdownPreview"));
const APITester = lazy(() => import("./components/APITester"));

export default function App() {
  const [activeTool, setActiveTool] = useState<ToolId>("code-formatter");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
    // Initial check for dark mode
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("theme") === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        document.getElementById("search-input")?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const renderTool = () => {
    switch (activeTool) {
      case "code-formatter":
        return <CodeFormatter />;
      case "json-validator":
        return <JSONValidator />;
      case "base64":
        return <Base64Converter />;
      case "url-encoder":
        return <URLEncoder />;
      case "hash-generator":
        return <HashGenerator />;
      case "jwt-decoder":
        return <JWTDecoder />;
      case "regex-tester":
        return <RegexTester />;
      case "color-picker":
        return <ColorPicker />;
      case "markdown-preview":
        return <MarkdownPreview />;
      case "api-tester":
        return <APITester />;
      default:
        return (
          <div className="p-8 text-center text-gray-500">Tool not found</div>
        );
    }
  };

  const activeToolName = toolsList.find((t) => t.id === activeTool)?.name || "";

  return (
    <div className="flex flex-col h-screen w-full bg-[#020617] text-slate-300 font-sans overflow-hidden">
      {/* Top Navigation Bar */}
      <nav className="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-[#0f172a] shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold">
            D
          </div>
          <span className="font-semibold text-lg text-white tracking-tight">
            DevHub <span className="text-blue-400 font-light">Pro</span>
          </span>
        </div>

        <div className="flex items-center gap-6 hidden sm:flex">
          <div className="relative flex items-center">
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools (Ctrl+K)"
              className="bg-slate-900 border border-slate-700 rounded-md py-1.5 px-4 text-sm w-64 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-300"
            />
            <span className="absolute right-3 text-[10px] bg-slate-800 border border-slate-700 px-1 rounded text-slate-500 uppercase font-mono">
              K
            </span>
          </div>
          <div className="flex gap-4 text-slate-400 items-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="hover:text-slate-200 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="w-6 h-6 rounded-full bg-slate-700 ml-2"></div>
          </div>
        </div>
        
        {/* Mobile menu button */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="sm:hidden p-2 text-slate-400 hover:text-slate-200"
        >
          <Menu size={24} />
        </button>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeTool={activeTool}
          onSelect={setActiveTool}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          searchQuery={searchQuery}
        />

        {/* Main Workspace */}
        <main className="flex-1 bg-[#020617] flex flex-col min-w-0">
          <div className="flex-1 overflow-auto flex flex-col">
            <Suspense fallback={<SkeletonLoader />}>
              {renderTool()}
            </Suspense>
          </div>

          {/* Status Bar */}
          <footer className="h-7 shrink-0 bg-blue-600 flex items-center px-4 justify-between text-white mt-auto z-10 hidden sm:flex">
            <div className="flex items-center gap-4 text-[10px] font-medium">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></div>
                System Ready
              </div>
              <div>{activeToolName}</div>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-medium">
              <div>UTF-8</div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
