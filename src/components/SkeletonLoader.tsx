import React from 'react';

export default function SkeletonLoader() {
  return (
    <div className="h-full flex flex-col bg-[#020617] animate-pulse">
      {/* Fake Toolbar */}
      <div className="h-12 border-b border-slate-800 flex items-center px-6 justify-between shrink-0 bg-[#020617]">
        <div className="w-48 h-4 bg-slate-800 rounded"></div>
        <div className="flex gap-2">
          <div className="w-16 h-6 bg-slate-800 rounded"></div>
          <div className="w-16 h-6 bg-slate-800 rounded"></div>
        </div>
      </div>
      
      {/* Fake Dual Pane Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Pane */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <div className="w-24 h-3 bg-slate-800 rounded"></div>
          </div>
          <div className="flex-1 p-6 space-y-4">
             <div className="w-3/4 h-3 bg-slate-800 rounded"></div>
             <div className="w-1/2 h-3 bg-slate-800 rounded"></div>
             <div className="w-5/6 h-3 bg-slate-800 rounded"></div>
             <div className="w-full h-3 bg-slate-800 rounded"></div>
             <div className="w-2/3 h-3 bg-slate-800 rounded"></div>
             <div className="w-4/5 h-3 bg-slate-800 rounded"></div>
          </div>
        </div>
        
        {/* Right Pane */}
        <div className="flex-1 flex flex-col bg-[#050b1a]">
          <div className="h-10 border-b border-slate-800 flex items-center px-4 justify-between shrink-0 bg-slate-900/50">
            <div className="w-24 h-3 bg-slate-800 rounded"></div>
          </div>
          <div className="flex-1 p-6 space-y-4">
             <div className="w-full h-3 bg-slate-800/50 rounded"></div>
             <div className="w-full h-3 bg-slate-800/50 rounded"></div>
             <div className="w-11/12 h-3 bg-slate-800/50 rounded"></div>
             <div className="w-4/5 h-3 bg-slate-800/50 rounded"></div>
             <div className="w-full h-3 bg-slate-800/50 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
