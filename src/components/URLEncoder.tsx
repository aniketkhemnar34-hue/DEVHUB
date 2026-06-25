import React, { useState } from "react";
import { Copy, ArrowRightLeft } from "lucide-react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function URLEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const { copied, copy } = useCopyToClipboard();

  const handleConvert = (text: string, currentMode: "encode" | "decode") => {
    try {
      if (currentMode === "encode") {
        setOutput(encodeURIComponent(text));
      } else {
        setOutput(decodeURIComponent(text));
      }
    } catch (err: any) {
      setOutput("Error: Malformed URI");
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
    setInput(output);
    handleConvert(output, newMode);
  };

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            URL Encoder / Decoder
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
              {mode === "encode" ? "Raw Text" : "Encoded URL"}
            </span>
          </div>
          <textarea
            value={input}
            onChange={handleInputChange}
            className="flex-1 p-4 bg-[#020617] text-slate-300 font-mono text-xs outline-none leading-relaxed resize-none"
            placeholder={
              mode === "encode"
                ? "Enter text to encode..."
                : "Enter URL to decode..."
            }
          />
        </div>

        {/* Right Side */}
        <div className="flex-1 flex flex-col bg-[#050b1a]">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-blue-400">
              {mode === "encode" ? "Encoded URL" : "Decoded Text"}
            </span>
            <button
              onClick={() => copy(output)}
              className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 uppercase tracking-wider font-semibold"
              disabled={!output || output.startsWith("Error")}
            >
              <Copy size={12} /> {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="flex-1 relative">
            <textarea
              value={output}
              readOnly
              className={`absolute inset-0 w-full h-full p-4 font-mono text-xs outline-none leading-relaxed resize-none bg-transparent ${
                output.startsWith("Error")
                  ? "text-red-400"
                  : "text-slate-400"
              }`}
              placeholder="Result will appear here..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
