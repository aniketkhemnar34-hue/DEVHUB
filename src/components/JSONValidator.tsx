import React, { useState, useEffect } from "react";
import { Copy, FileJson, AlertCircle, CheckCircle2 } from "lucide-react";
import Editor from "@monaco-editor/react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function JSONValidator() {
  const [input, setInput] = useState(
    '{\n  "name": "Dev Hub",\n  "version": 1.0\n}',
  );
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isValid, setIsValid] = useState<boolean>(true);
  const { copied, copy } = useCopyToClipboard();

  const validateAndFormat = (val: string) => {
    if (!val.trim()) {
      setOutput("");
      setError(null);
      setIsValid(false);
      return;
    }

    try {
      const parsed = JSON.parse(val);
      setOutput(JSON.stringify(parsed, null, 2));
      setError(null);
      setIsValid(true);
    } catch (err: any) {
      setOutput("");
      setError(err.message);
      setIsValid(false);
    }
  };

  useEffect(() => {
    validateAndFormat(input);
  }, [input]);

  const handleMinify = () => {
    try {
      if (isValid) {
        setOutput(JSON.stringify(JSON.parse(input)));
      }
    } catch (e) {}
  };

  const handleFormat = () => {
    try {
      if (isValid) {
        setOutput(JSON.stringify(JSON.parse(input), null, 2));
      }
    } catch (e) {}
  };

  return (
    <div className="h-full flex flex-col">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            JSON Validator
          </h2>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={handleMinify}
            disabled={!isValid}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold transition-colors disabled:opacity-50"
          >
            Minify
          </button>
          <button 
            onClick={handleFormat}
            disabled={!isValid}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold transition-colors disabled:opacity-50"
          >
            Format
          </button>
          <button 
            onClick={() => copy(output)} 
            disabled={!isValid}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold flex items-center gap-2 transition-colors disabled:opacity-50"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 text-red-400 p-2 text-xs border-b border-red-500/20 font-mono">
          {error}
        </div>
      )}
      
      {isValid && input.trim() && (
        <div className="bg-green-500/10 text-green-400 p-2 text-xs border-b border-green-500/20 font-mono">
          Valid JSON
        </div>
      )}

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="h-6 bg-slate-900 border-b border-slate-800 flex items-center px-3 justify-between shrink-0">
            <span className="text-[10px] text-slate-500 font-mono">INPUT JSON</span>
          </div>
          <div className="flex-1 relative bg-[#020617]">
            <Editor
              height="100%"
              defaultLanguage="json"
              value={input}
              onChange={(value) => setInput(value || "")}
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

        <div className="flex-1 flex flex-col bg-[#050b1a]">
          <div className="h-6 bg-slate-900 border-b border-slate-800 flex items-center px-3 justify-between shrink-0">
            <span className="text-[10px] text-blue-400 font-mono">OUTPUT JSON</span>
          </div>
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage="json"
              value={output}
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
