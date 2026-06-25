import React, { useState, useEffect } from "react";
import { Copy, AlertTriangle } from "lucide-react";
import CryptoJS from "crypto-js";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function HashGenerator() {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState({
    md5: "",
    sha1: "",
    sha256: "",
    sha512: "",
  });
  const { copied, copy } = useCopyToClipboard();
  const [copiedHash, setCopiedHash] = useState("");

  useEffect(() => {
    if (!input) {
      setHashes({ md5: "", sha1: "", sha256: "", sha512: "" });
      return;
    }

    try {
      setHashes({
        md5: CryptoJS.MD5(input).toString(),
        sha1: CryptoJS.SHA1(input).toString(),
        sha256: CryptoJS.SHA256(input).toString(),
        sha512: CryptoJS.SHA512(input).toString(),
      });
    } catch (err) {
      console.error(err);
    }
  }, [input]);

  const handleCopy = (hash: string, type: string) => {
    copy(hash);
    setCopiedHash(type);
    setTimeout(() => setCopiedHash(""), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            Hash Generator
          </h2>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Input */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-slate-400">
              Input Text
            </span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-4 bg-[#020617] text-slate-300 font-mono text-xs outline-none leading-relaxed resize-none"
            placeholder="Type or paste text here to hash..."
          />
        </div>

        {/* Right Side: Hashes */}
        <div className="flex-1 flex flex-col bg-[#050b1a] overflow-auto">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50 sticky top-0 z-10">
            <span className="text-xs font-medium text-blue-400">
              Generated Hashes
            </span>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex items-start gap-3 bg-yellow-500/10 text-yellow-500/80 p-4 rounded-md border border-yellow-500/20 text-xs leading-relaxed">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" />
              <p>
                <strong className="text-yellow-500">Note:</strong> MD5 and SHA-1 are considered
                cryptographically broken and should not be used for
                security-critical applications.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { id: "md5", name: "MD5", value: hashes.md5 },
                { id: "sha1", name: "SHA-1", value: hashes.sha1 },
                { id: "sha256", name: "SHA-256", value: hashes.sha256 },
                { id: "sha512", name: "SHA-512", value: hashes.sha512 },
              ].map((algo) => (
                <div key={algo.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {algo.name}
                    </label>
                    <button
                      onClick={() => handleCopy(algo.value, algo.id)}
                      className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1 uppercase tracking-wider font-semibold transition-colors"
                      disabled={!algo.value}
                    >
                      <Copy size={12} />{" "}
                      {copiedHash === algo.id ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={algo.value}
                    readOnly
                    className="w-full p-3 bg-slate-900 border border-slate-800 rounded font-mono text-[11px] text-slate-300 outline-none focus:border-slate-700 transition-colors"
                    placeholder="Waiting for input..."
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
