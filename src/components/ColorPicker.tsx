import React, { useState, useEffect } from "react";
import { Palette, Copy } from "lucide-react";
import tinycolor from "tinycolor2";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function ColorPicker() {
  const [inputColor, setInputColor] = useState("#3B82F6");
  const [colorFormats, setColorFormats] = useState({
    hex: "",
    rgb: "",
    hsl: "",
    hsv: "",
  });
  const { copied, copy } = useCopyToClipboard();
  const [copiedFormat, setCopiedFormat] = useState("");

  useEffect(() => {
    updateColor(inputColor);
  }, []);

  const updateColor = (val: string) => {
    const color = tinycolor(val);
    if (color.isValid()) {
      setColorFormats({
        hex: color.toHexString().toUpperCase(),
        rgb: color.toRgbString(),
        hsl: color.toHslString(),
        hsv: color.toHsvString(),
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputColor(val);
    updateColor(val);
  };

  const handleCopy = (val: string, format: string) => {
    copy(val);
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(""), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-[#020617]">
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            Color Picker & Converter
          </h2>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Input */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#020617]">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-slate-400">
              Color Input
            </span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-8">
            <div
              className="w-48 h-48 rounded-2xl shadow-lg border border-slate-700 transition-colors duration-200"
              style={{ backgroundColor: colorFormats.hex || "#000" }}
            />

            <div className="flex gap-4 items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
              <input
                type="color"
                value={colorFormats.hex || "#000000"}
                onChange={handleInputChange}
                className="w-12 h-12 rounded cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={inputColor}
                onChange={handleInputChange}
                className="w-32 p-2 bg-[#020617] border border-slate-700 rounded font-mono text-center text-slate-300 outline-none focus:border-blue-500 transition-colors"
                placeholder="#000000"
              />
            </div>
          </div>
        </div>

        {/* Right Side: Formats */}
        <div className="flex-1 flex flex-col bg-[#050b1a] overflow-auto">
           <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <span className="text-xs font-medium text-blue-400">
              Color Formats
            </span>
          </div>
          
          <div className="p-8 space-y-4 flex-1 flex flex-col justify-center max-w-lg mx-auto w-full">
            {[
              { id: "hex", name: "HEX", value: colorFormats.hex },
              { id: "rgb", name: "RGB", value: colorFormats.rgb },
              { id: "hsl", name: "HSL", value: colorFormats.hsl },
              { id: "hsv", name: "HSV", value: colorFormats.hsv },
            ].map((format) => (
              <div
                key={format.id}
                className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex items-center justify-between gap-4 group hover:border-slate-700 transition-colors"
              >
                <div className="w-12 font-bold text-slate-500 text-[11px] uppercase tracking-wider">
                  {format.name}
                </div>
                <div className="flex-1 font-mono text-slate-300 text-sm truncate">
                  {format.value || "Invalid"}
                </div>
                <button
                  onClick={() => handleCopy(format.value, format.id)}
                  className="p-2 text-slate-500 hover:text-blue-400 rounded transition-colors"
                  disabled={!format.value}
                  title={`Copy ${format.name}`}
                >
                  {copiedFormat === format.id ? (
                    <span className="text-[10px] text-green-400 font-semibold uppercase tracking-wider">
                      Copied
                    </span>
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
