import React, { useState, useEffect } from "react";
import { FileText, Copy, Download } from "lucide-react";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import Editor from "@monaco-editor/react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

const INITIAL_MARKDOWN = `# Welcome to Markdown Preview

## Features
- **Live editing:** See changes as you type
- *Syntax highlighting:* Works for code blocks
- [Links](https://example.com) and images are supported

### Code Example
\`\`\`javascript
function helloWorld() {
  console.log("Hello, World!");
}
\`\`\`

> Markdown is a lightweight markup language with plain-text-formatting syntax.

### Task List
- [x] Write markdown
- [ ] Render HTML
- [ ] Profit
`;

export default function MarkdownPreview() {
  const [markdown, setMarkdown] = useState(INITIAL_MARKDOWN);
  const [html, setHtml] = useState("");
  const { copied, copy } = useCopyToClipboard();

  useEffect(() => {
    try {
      const rawHtml = marked.parse(markdown) as string;
      const cleanHtml = sanitizeHtml(rawHtml, {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
        allowedClasses: {
          code: ["language-*", "lang-*"],
        },
      });
      setHtml(cleanHtml);
    } catch (e) {
      console.error("Markdown parse error", e);
    }
  }, [markdown]);

  const downloadHtml = () => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "export.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            Markdown Preview
          </h2>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => copy(html)}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Copy size={14} /> {copied ? "Copied!" : "Copy HTML"}
          </button>
          <button
            onClick={downloadHtml}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Input */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-slate-400">
              MARKDOWN
            </span>
          </div>
          <div className="flex-1 relative bg-[#020617]">
            <Editor
              height="100%"
              defaultLanguage="markdown"
              value={markdown}
              onChange={(value) => setMarkdown(value || "")}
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

        {/* Right Side: Preview */}
        <div className="flex-1 flex flex-col bg-[#050b1a]">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-blue-400">
              PREVIEW
            </span>
          </div>
          <div className="flex-1 p-6 overflow-auto">
            <div
              className="prose prose-sm sm:prose lg:prose-lg dark:prose-invert max-w-none text-slate-300 prose-headings:text-slate-100 prose-a:text-blue-400"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
