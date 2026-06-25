import React, { useState } from "react";
import { Globe, Send, Plus, Trash2 } from "lucide-react";
import axios from "axios";
import Editor from "@monaco-editor/react";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

interface Header {
  key: string;
  value: string;
}

export default function APITester() {
  const [url, setUrl] = useState(
    "https://jsonplaceholder.typicode.com/todos/1",
  );
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [headers, setHeaders] = useState<Header[]>([
    { key: "Content-Type", value: "application/json" },
  ]);
  const [body, setBody] = useState("{\n  \n}");

  const [response, setResponse] = useState<any>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addHeader = () => setHeaders([...headers, { key: "", value: "" }]);

  const removeHeader = (index: number) => {
    const newHeaders = [...headers];
    newHeaders.splice(index, 1);
    setHeaders(newHeaders);
  };

  const updateHeader = (index: number, field: "key" | "value", val: string) => {
    const newHeaders = [...headers];
    newHeaders[index][field] = val;
    setHeaders(newHeaders);
  };

  const handleSend = async () => {
    if (!url) return;

    setLoading(true);
    setError(null);
    setResponse(null);
    setResponseStatus(null);
    setResponseTime(null);

    const startTime = performance.now();

    try {
      const headersObj = headers.reduce(
        (acc, h) => {
          if (h.key) acc[h.key] = h.value;
          return acc;
        },
        {} as Record<string, string>,
      );

      let data = undefined;
      if (["POST", "PUT", "PATCH"].includes(method) && body.trim()) {
        try {
          data = JSON.parse(body);
        } catch (e) {
          data = body;
        }
      }

      const res = await axios({
        url,
        method,
        headers: headersObj,
        data,
      });

      setResponse(res.data);
      setResponseStatus(res.status);
    } catch (err: any) {
      if (err.response) {
        setResponse(err.response.data);
        setResponseStatus(err.response.status);
      } else {
        setError(err.message || "Network Error");
      }
    } finally {
      const endTime = performance.now();
      setResponseTime(Math.round(endTime - startTime));
      setLoading(false);
    }
  };

  const getStatusColor = (status: number | null) => {
    if (!status) return "text-gray-500";
    if (status >= 200 && status < 300) return "text-green-500";
    if (status >= 400 && status < 500) return "text-orange-500";
    if (status >= 500) return "text-red-500";
    return "text-gray-500";
  };

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-14 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-[#020617] gap-4">
        <div className="flex gap-2 items-center flex-1">
          <div className="flex bg-slate-900 border border-slate-700 rounded p-1 w-24">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as HttpMethod)}
              className="bg-transparent text-blue-400 outline-none text-xs font-semibold w-full cursor-pointer"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="PATCH">PATCH</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 text-slate-300 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-slate-500 font-mono transition-colors"
            placeholder="https://api.example.com/v1/users"
          />
        </div>
        <button
          onClick={handleSend}
          disabled={loading || !url}
          className="bg-blue-600 hover:bg-blue-500 text-white rounded px-4 py-1.5 text-xs font-semibold transition-colors flex items-center gap-2 disabled:opacity-50 shrink-0"
        >
          {loading ? (
            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Send size={14} />
          )}
          Send
        </button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Request Config */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800 overflow-auto bg-[#020617]">
          {/* Headers */}
          <div className="border-b border-slate-800">
            <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between bg-slate-900/50 sticky top-0 z-10">
              <span className="text-xs font-medium text-slate-400">HEADERS</span>
              <button
                onClick={addHeader}
                className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1 uppercase tracking-wider font-semibold"
              >
                <Plus size={12} /> Add
              </button>
            </div>
            <div className="p-4 space-y-2">
              {headers.map((header, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={header.key}
                    onChange={(e) => updateHeader(i, "key", e.target.value)}
                    placeholder="Key"
                    className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-xs outline-none text-slate-300 font-mono focus:border-slate-500"
                  />
                  <input
                    type="text"
                    value={header.value}
                    onChange={(e) => updateHeader(i, "value", e.target.value)}
                    placeholder="Value"
                    className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-xs outline-none text-slate-300 font-mono focus:border-slate-500"
                  />
                  <button
                    onClick={() => removeHeader(i)}
                    className="p-1.5 text-slate-500 hover:text-red-400 transition-colors bg-slate-900 border border-slate-700 rounded"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {headers.length === 0 && (
                <div className="text-xs text-slate-500 italic text-center py-2">
                  No headers configured
                </div>
              )}
            </div>
          </div>

          {/* Body */}
          {["POST", "PUT", "PATCH"].includes(method) && (
            <div className="flex-1 flex flex-col min-h-[200px]">
              <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between bg-slate-900/50 shrink-0">
                <span className="text-xs font-medium text-slate-400">BODY (JSON)</span>
              </div>
              <div className="flex-1 relative">
                <Editor
                  height="100%"
                  defaultLanguage="json"
                  value={body}
                  onChange={(val) => setBody(val || "")}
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
          )}
        </div>

        {/* Right Side: Response */}
        <div className="flex-1 flex flex-col bg-[#050b1a] overflow-auto h-[400px] lg:h-auto">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50 sticky top-0 z-10">
            <span className="text-xs font-medium text-blue-400">RESPONSE</span>
            <div className="flex items-center gap-4">
              {responseStatus && (
                <span className={`text-[10px] font-mono font-semibold uppercase tracking-wider ${getStatusColor(responseStatus)}`}>
                  Status: {responseStatus}
                </span>
              )}
              {responseTime !== null && (
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider font-semibold">
                  Time: {responseTime}ms
                </span>
              )}
            </div>
          </div>
          <div className="flex-1 relative">
            {error ? (
              <div className="p-4 text-red-400 font-mono text-xs">{error}</div>
            ) : response !== null ? (
              <Editor
                height="100%"
                defaultLanguage="json"
                value={
                  typeof response === "object"
                    ? JSON.stringify(response, null, 2)
                    : String(response)
                }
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
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-xs font-semibold uppercase tracking-wider">
                Waiting for request
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
