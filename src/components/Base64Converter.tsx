import React, { useState } from "react";
import { Copy, ArrowRightLeft, Upload } from "lucide-react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function Base64Converter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopyToClipboard();

  const handleConvert = (text: string, currentMode: "encode" | "decode") => {
    try {
      if (currentMode === "encode") {
        const encoded = btoa(unescape(encodeURIComponent(text)));
        setOutput(encoded);
      } else {
        const decoded = decodeURIComponent(escape(atob(text)));
        setOutput(decoded);
      }
      setError(null);
    } catch (err: any) {
      setOutput("");
      setError("Invalid input for " + currentMode);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);
    handleConvert(val, mode);
  };

  const toggleMode = () => {
    const newMode = mode === "encode" ? "decode" : "encode";
    setMode(newMode);
    // Swap input and output
    setInput(output);
    handleConvert(output, newMode);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError("File too large (max 10MB)");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (mode === "encode") {
        // Data URL contains base64
        const base64 = result.split(",")[1];
        setInput(base64 ? result : result);
        handleConvert(base64 ? result : result, mode);
      } else {
        setInput(result);
        handleConvert(result, mode);
      }
    };

    if (mode === "encode") {
      reader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            Base64 Converter
          </h2>
        </div>
        
        <div className="flex gap-2">
          <div className="flex bg-slate-900 border border-slate-700 rounded p-0.5">
            <button
              onClick={() => {
                setMode("encode");
                handleConvert(input, "encode");
              }}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                mode === "encode"
                  ? "bg-slate-800 text-blue-400"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Encode
            </button>
            <button
              onClick={() => {
                setMode("decode");
                handleConvert(input, "decode");
              }}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                mode === "decode"
                  ? "bg-slate-800 text-blue-400"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Decode
            </button>
          </div>
          <button
            onClick={toggleMode}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold flex items-center gap-2 transition-colors"
            title="Swap"
          >
            <ArrowRightLeft size={14} /> Swap
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-slate-400">
              {mode === "encode" ? "Text or Data" : "Base64 String"}
            </span>
            <label className="cursor-pointer text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1 uppercase tracking-wider font-semibold">
              <Upload size={12} /> Upload File
              <input
                type="file"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
          </div>
          <textarea
            value={input}
            onChange={handleInputChange}
            className="flex-1 p-4 bg-[#020617] text-slate-300 font-mono text-xs outline-none leading-relaxed resize-none"
            placeholder={
              mode === "encode"
                ? "Enter text to encode..."
                : "Enter Base64 to decode..."
            }
          />
        </div>

        {/* Right Side */}
        <div className="flex-1 flex flex-col bg-[#050b1a]">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-blue-400">
              {mode === "encode" ? "Base64 String" : "Decoded Text"}
            </span>
            <button
              onClick={() => copy(output)}
              className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 uppercase tracking-wider font-semibold"
              disabled={!output}
            >
              <Copy size={12} /> {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="flex-1 relative">
            <textarea
              value={output}
              readOnly
              className={`absolute inset-0 w-full h-full p-4 font-mono text-xs outline-none leading-relaxed resize-none bg-transparent ${
                error
                  ? "text-red-400"
                  : "text-slate-400"
              }`}
              placeholder={error ? error : "Result will appear here..."}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
