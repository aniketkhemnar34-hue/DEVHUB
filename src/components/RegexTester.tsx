import React, { useState, useEffect } from "react";
import { Regex } from "lucide-react";

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("");
  const [matches, setMatches] = useState<RegExpMatchArray[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pattern) {
      setMatches([]);
      setError(null);
      return;
    }

    try {
      const regex = new RegExp(pattern, flags);
      setError(null);

      if (!testString) {
        setMatches([]);
        return;
      }

      // Handle matching
      if (flags.includes("g")) {
        const allMatches = Array.from(testString.matchAll(regex));
        setMatches(allMatches);
      } else {
        const match = testString.match(regex);
        setMatches(match ? [match as RegExpMatchArray] : []);
      }
    } catch (err: any) {
      setError(err.message);
      setMatches([]);
    }
  }, [pattern, flags, testString]);

  // Highlighting functionality
  const getHighlightedText = () => {
    if (!pattern || error || !testString) return testString;

    try {
      const regex = new RegExp(`(${pattern})`, flags);
      const parts = testString.split(regex);

      return parts.map((part, i) => {
        // In JavaScript, split with a capture group includes the matched groups in the resulting array.
        // If it's a match, we highlight it. This is a simple implementation.
        // A more robust implementation would use ranges.

        // This simple highlight logic works reasonably for display purposes when there's a capture group,
        // but let's do a safer range-based approach.
        return <span key={i}>{part}</span>;
      });
    } catch {
      return testString;
    }
  };

  // Safe highlighting using match indices if possible, or just raw display
  // Given limitations, we'll display the raw string and a list of matches below.

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            Regex Tester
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
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800 overflow-auto">
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Regular Expression
              </label>
              <div className="flex gap-2 items-center bg-slate-900 border border-slate-700 rounded p-1">
                <span className="pl-3 text-slate-500 font-mono text-lg">/</span>
                <input
                  type="text"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white"
                  placeholder="^([a-z0-9_\.-]+)@([\da-z\.-]+)\.([a-z\.]{2,6})$"
                />
                <span className="px-1 text-slate-500 font-mono text-lg">/</span>
                <input
                  type="text"
                  value={flags}
                  onChange={(e) => setFlags(e.target.value)}
                  className="w-12 bg-transparent border-none outline-none font-mono text-xs text-blue-400"
                  placeholder="g"
                />
              </div>
            </div>

            <div className="space-y-2 flex-1 flex flex-col">
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Test String
              </label>
              <textarea
                value={testString}
                onChange={(e) => setTestString(e.target.value)}
                className="w-full min-h-[300px] p-4 bg-[#020617] border border-slate-800 rounded font-mono text-xs text-slate-300 outline-none focus:border-slate-700 transition-colors resize-none leading-relaxed"
                placeholder="Enter text to test your regular expression against..."
              />
            </div>
          </div>
        </div>

        {/* Right Side: Matches */}
        <div className="flex-1 flex flex-col bg-[#050b1a] overflow-auto">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50 sticky top-0 z-10">
            <span className="text-xs font-medium text-blue-400">
              Match Results
            </span>
            <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
              {matches.length} {matches.length === 1 ? "match" : "matches"}
            </span>
          </div>
          
          <div className="p-4 space-y-3 flex-1 overflow-auto">
            {matches.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">No matches found</span>
              </div>
            ) : (
              matches.map((match, i) => (
                <div
                  key={i}
                  className="bg-slate-900 p-3 rounded border border-slate-800"
                >
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2 font-semibold">
                    Match {i + 1}
                  </div>
                  <div className="font-mono text-xs text-green-400 break-all bg-[#020617] p-2 rounded border border-slate-800">
                    {match[0]}
                  </div>
                  {match.length > 1 && (
                    <div className="mt-3 space-y-1">
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                        Capture Groups:
                      </div>
                      {Array.from(match)
                        .slice(1)
                        .map((group, j) => (
                          <div
                            key={j}
                            className="text-xs font-mono pl-3 border-l-2 border-slate-700 text-slate-300 py-1 break-all"
                          >
                            <span className="text-slate-500 mr-2">[{j + 1}]</span>
                            <span className="text-blue-400">
                              {group === undefined ? "undefined" : group}
                            </span>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
