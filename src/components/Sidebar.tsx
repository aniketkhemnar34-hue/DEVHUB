import React from "react";
import {
  Code2,
  FileJson,
  Binary,
  Link,
  Hash,
  Key,
  Regex,
  Palette,
  FileText,
  Globe,
  Menu,
  X,
} from "lucide-react";

export type ToolId =
  | "code-formatter"
  | "json-validator"
  | "base64"
  | "url-encoder"
  | "hash-generator"
  | "jwt-decoder"
  | "regex-tester"
  | "color-picker"
  | "markdown-preview"
  | "api-tester";

export interface Tool {
  id: ToolId;
  name: string;
  icon: React.ElementType;
}

export const toolsList: Tool[] = [
  { id: "code-formatter", name: "Code Formatter", icon: Code2 },
  { id: "json-validator", name: "JSON Validator", icon: FileJson },
  { id: "base64", name: "Base64 Converter", icon: Binary },
  { id: "url-encoder", name: "URL Encoder", icon: Link },
  { id: "hash-generator", name: "Hash Generator", icon: Hash },
  { id: "jwt-decoder", name: "JWT Decoder", icon: Key },
  { id: "regex-tester", name: "Regex Tester", icon: Regex },
  { id: "color-picker", name: "Color Picker", icon: Palette },
  { id: "markdown-preview", name: "Markdown Preview", icon: FileText },
  { id: "api-tester", name: "API Tester", icon: Globe },
];

interface SidebarProps {
  activeTool: ToolId;
  onSelect: (id: ToolId) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  searchQuery?: string;
}

export const toolsCategories = [
  {
    name: 'Core Utilities',
    tools: ['code-formatter', 'json-validator', 'url-encoder', 'regex-tester', 'markdown-preview', 'api-tester']
  },
  {
    name: 'Security & Crypto',
    tools: ['hash-generator', 'base64', 'jwt-decoder']
  },
  {
    name: 'Design & Media',
    tools: ['color-picker']
  }
];

export default function Sidebar({
  activeTool,
  onSelect,
  isOpen,
  setIsOpen,
  searchQuery = "",
}: SidebarProps) {
  const filteredCategories = toolsCategories.map(category => ({
    ...category,
    tools: category.tools.filter(toolId => {
      const tool = toolsList.find(t => t.id === toolId);
      return tool && tool.name.toLowerCase().includes(searchQuery.toLowerCase());
    })
  })).filter(category => category.tools.length > 0);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 sm:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed sm:static inset-y-0 left-0 z-30
        w-64 bg-[#0f172a] border-r border-slate-800
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0"}
        flex flex-col h-full
      `}
      >
        <div className="p-4 flex items-center justify-between border-b border-slate-800 sm:hidden">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Code2 className="text-blue-500" />
            Dev Hub
          </h1>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-200"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredCategories.length === 0 ? (
            <div className="p-6 text-center text-slate-500 text-sm">
              No tools found.
            </div>
          ) : (
            filteredCategories.map((category, idx) => (
              <div key={idx} className="p-4 pb-0">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{category.name}</span>
                <div className="mt-3 flex flex-col gap-1">
                {category.tools.map((toolId) => {
                  const tool = toolsList.find(t => t.id === toolId);
                  if (!tool) return null;
                  const Icon = tool.icon;
                  const isActive = activeTool === tool.id;
                  
                  return (
                    <div
                      key={tool.id}
                      onClick={() => {
                        onSelect(tool.id);
                        if (window.innerWidth < 640) setIsOpen(false);
                      }}
                      className={`
                        flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors duration-150
                        ${
                          isActive
                            ? "bg-blue-500/10 text-blue-400"
                            : "hover:bg-slate-800 text-slate-400"
                        }
                      `}
                    >
                      <Icon
                        size={18}
                        className={
                          isActive
                            ? "text-blue-400"
                            : "text-slate-400"
                        }
                      />
                      <span className="text-sm font-medium">{tool.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
          )}
        </div>

        <div className="mt-auto p-4 border-t border-slate-800">
          <div className="flex items-center justify-between text-[11px] text-slate-500 uppercase tracking-wider">
            <span>Local History</span>
            <button className="text-blue-500 hover:text-blue-400">Clear</button>
          </div>
          <div className="mt-2 space-y-2">
            <div className="text-xs text-slate-400 flex items-center justify-between group cursor-pointer hover:text-slate-200 transition-colors">
              <span className="truncate w-40">format_user_payload.js</span>
              <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">2m ago</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
