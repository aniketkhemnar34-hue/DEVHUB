import React, { useState, useEffect, useRef } from "react";
import { Copy, RotateCcw } from "lucide-react";
import prettier from "prettier/standalone";
import babelPlugin from "prettier/plugins/babel";
import estreePlugin from "prettier/plugins/estree";
import cssPlugin from "prettier/plugins/postcss";
import htmlPlugin from "prettier/plugins/html";
import initRuff, { format as formatRuff } from "@wasm-fmt/ruff_fmt/vite";
import Editor from "@monaco-editor/react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

const LANGUAGES = [
  { id: "javascript", name: "JavaScript / JSON" },
  { id: "css", name: "CSS" },
  { id: "html", name: "HTML" },
  { id: "python", name: "Python" },
];

export default function CodeFormatter() {
  const [code, setCode] = useState(
    '// Paste your code here\nconst hello = "world";',
  );
  const [language, setLanguage] = useState("javascript");
  const [formatted, setFormatted] = useState("");
  const [error, setError] = useState("");
  const { copied, copy } = useCopyToClipboard();

  const handleFormat = async (inputCode = code, lang = language) => {
    try {
      if (inputCode.length > 1000000) {
        setError("Code too large (max 1MB)");
        return;
      }

      if (lang === "python") {
        await initRuff();
        const result = formatRuff(inputCode);
        setFormatted(result);
        setError("");
        return;
      }

      let parser = "babel";
      let plugins: any[] = [babelPlugin, estreePlugin];

      if (lang === "css") {
        parser = "css";
        plugins = [cssPlugin];
      } else if (lang === "html") {
        parser = "html";
        plugins = [htmlPlugin];
      }

      const result = await prettier.format(inputCode, {
        parser,
        plugins,
        singleQuote: true,
        trailingComma: "es5",
      });

      setFormatted(result);
      setError("");
    } catch (err: any) {
      setError(err.message || "Format error");
    }
  };

  useEffect(() => {
    handleFormat(code, language);
  }, [code, language]);

  return (
    <div className="h-full flex flex-col">
      {/* Active Tool Toolbar */}
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            Code Formatter
          </h2>
          <div className="flex items-center bg-slate-900 border border-slate-700 rounded px-2 py-0.5">
            <span className="text-[11px] text-slate-400 mr-2">Lang:</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-[11px] text-blue-400 outline-none font-medium cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id} className="bg-slate-900">
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleFormat(code, language)}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            Format
          </button>
          <button
            onClick={() => copy(formatted)}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold transition-colors"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={() => setCode("")}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors"
            title="Clear"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 text-red-400 p-2 text-xs border-b border-red-500/20 font-mono">
          {error}
        </div>
      )}

      {/* Dual Editor View */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Input Section */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="h-6 bg-slate-900 border-b border-slate-800 flex items-center px-3 justify-between shrink-0">
            <span className="text-[10px] text-slate-500 font-mono">INPUT RAW</span>
          </div>
          <div className="flex-1 relative bg-[#020617]">
            <Editor
              height="100%"
              defaultLanguage={language}
              language={
                language === "html"
                  ? "html"
                  : language === "css"
                    ? "css"
                    : language === "python"
                      ? "python"
                      : "javascript"
              }
              value={code}
              onChange={(value) => setCode(value || "")}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 12,
                wordWrap: "on",
                padding: { top: 16 }
              }}
              className="absolute inset-0"
            />
          </div>
        </div>

        {/* Output Section */}
        <div className="flex-1 flex flex-col bg-[#050b1a]">
          <div className="h-6 bg-slate-900 border-b border-slate-800 flex items-center px-3 justify-between shrink-0">
            <span className="text-[10px] text-blue-400 font-mono">PRETTIFIED</span>
            <span className="text-[10px] text-slate-500 font-mono italic">Ready to copy</span>
          </div>
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage={language}
              language={
                language === "html"
                  ? "html"
                  : language === "css"
                    ? "css"
                    : language === "python"
                      ? "python"
                      : "javascript"
              }
              value={formatted}
              theme="vs-dark"
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 12,
                wordWrap: "on",
                padding: { top: 16 }
              }}
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
