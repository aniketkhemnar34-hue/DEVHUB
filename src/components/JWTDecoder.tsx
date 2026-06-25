import React, { useState, useEffect } from "react";
import { Copy, AlertTriangle, Key } from "lucide-react";
import { jwtDecode } from "jwt-decode";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function JWTDecoder() {
  const [token, setToken] = useState("");
  const [decodedHeader, setDecodedHeader] = useState("");
  const [decodedPayload, setDecodedPayload] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopyToClipboard();
  const [copiedSection, setCopiedSection] = useState("");

  useEffect(() => {
    if (!token.trim()) {
      setDecodedHeader("");
      setDecodedPayload("");
      setError(null);
      return;
    }

    try {
      const parts = token.split(".");
      if (parts.length !== 3) {
        throw new Error(
          "Invalid JWT format (must have 3 parts separated by dots)",
        );
      }

      // Decode Header manually to show it (jwt-decode library parses the header if specified)
      const header = JSON.parse(atob(parts[0]));
      const payload = jwtDecode(token);

      setDecodedHeader(JSON.stringify(header, null, 2));
      setDecodedPayload(JSON.stringify(payload, null, 2));
      setError(null);
    } catch (err: any) {
      setDecodedHeader("");
      setDecodedPayload("");
      setError(err.message || "Failed to decode token");
    }
  }, [token]);

  const handleCopy = (text: string, section: string) => {
    copy(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(""), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            JWT Decoder
          </h2>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-500/10 text-red-400 p-2 text-xs border-b border-red-500/20 font-mono shrink-0">
          {error}
        </div>
      )}

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Input */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-slate-400">
              Encoded Token (JWT)
            </span>
          </div>
          <textarea
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="flex-1 p-4 bg-[#020617] text-slate-300 font-mono text-xs outline-none leading-relaxed resize-none break-all"
            placeholder="Paste your JWT here (eyJhbGciOi...)"
          />
        </div>

        {/* Right Side: Output Sections */}
        <div className="flex-1 flex flex-col bg-[#050b1a] overflow-auto">
          {/* Header */}
          <div className="flex flex-col border-b border-slate-800 shrink-0 h-1/3">
            <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
              <span className="text-xs font-medium text-purple-400">
                HEADER (Algorithm & Token Type)
              </span>
              <button
                onClick={() => handleCopy(decodedHeader, "header")}
                className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 uppercase tracking-wider font-semibold"
                disabled={!decodedHeader}
              >
                <Copy size={12} />{" "}
                {copiedSection === "header" ? "Copied!" : "Copy"}
              </button>
            </div>
            <textarea
              readOnly
              value={decodedHeader}
              className="flex-1 w-full p-4 font-mono text-xs text-purple-300 outline-none leading-relaxed resize-none bg-transparent"
              placeholder="Decoded header..."
            />
          </div>

          {/* Payload */}
          <div className="flex flex-col flex-1 min-h-[200px]">
             <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
              <span className="text-xs font-medium text-blue-400">
                PAYLOAD (Data)
              </span>
              <button
                onClick={() => handleCopy(decodedPayload, "payload")}
                className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 uppercase tracking-wider font-semibold"
                disabled={!decodedPayload}
              >
                <Copy size={12} />{" "}
                {copiedSection === "payload" ? "Copied!" : "Copy"}
              </button>
            </div>
            <textarea
              readOnly
              value={decodedPayload}
              className="flex-1 w-full p-4 font-mono text-xs text-blue-300 outline-none leading-relaxed resize-none bg-transparent"
              placeholder="Decoded payload..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
