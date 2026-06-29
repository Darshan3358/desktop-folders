import React, { useState } from 'react';
import GlowingCard from '../components/GlowingCard';
import { getMlmTree, getTeamStats } from '../api/mlm';
import type { MlmNode } from '../api/mlm';
import { User, ChevronRight, CornerDownRight, Search, RotateCcw } from 'lucide-react';

export const MLMTree: React.FC = () => {
  const rootNode = getMlmTree();
  const teamStats = getTeamStats();

  const [currentNode, setCurrentNode] = useState<MlmNode>(rootNode);
  const [historyStack, setHistoryStack] = useState<MlmNode[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Traverse down to a child node
  const navigateToNode = (node: MlmNode) => {
    setHistoryStack((prev) => [...prev, currentNode]);
    setCurrentNode(node);
  };

  // Traverse back up in history
  const navigateBack = () => {
    if (historyStack.length === 0) return;
    const previous = historyStack[historyStack.length - 1];
    setHistoryStack((prev) => prev.slice(0, -1));
    setCurrentNode(previous);
  };

  // Reset to root node
  const resetToRoot = () => {
    setCurrentNode(rootNode);
    setHistoryStack([]);
  };

  // Search function: recursive search for node by username
  const searchNode = (node: MlmNode, name: string): MlmNode | null => {
    if (node.username.toLowerCase() === name.toLowerCase()) return node;
    if (node.children) {
      for (const child of node.children) {
        const found = searchNode(child, name);
        if (found) return found;
      }
    }
    return null;
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const target = searchNode(rootNode, searchQuery.trim());
    if (target) {
      setHistoryStack((prev) => [...prev, currentNode]);
      setCurrentNode(target);
      setSearchQuery('');
    } else {
      alert(`User "${searchQuery}" not found in your downline network.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="text-left">
          <h2 className="font-space text-3xl font-extrabold text-white">MLM Downline Network</h2>
          <p className="text-sm text-textmuted">Explore your active binary downstream tree and referral commission levels.</p>
        </div>

        {/* Downline Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search downline username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border border-white/10 focus:border-primaryorange/40 rounded-full px-5 py-2.5 pr-10 text-sm text-white focus:outline-none placeholder-neutral-500 font-sans"
          />
          <button type="submit" className="absolute right-3 top-3 text-textmuted hover:text-white">
            <Search size={16} />
          </button>
        </form>
      </div>

      {/* Network Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-left">
          <span className="text-[10px] text-textmuted uppercase tracking-wider block">Total Downlines</span>
          <span className="text-white font-bold font-mono text-lg">{teamStats.leftTeamCount + teamStats.rightTeamCount} Members</span>
        </div>
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-left">
          <span className="text-[10px] text-textmuted uppercase tracking-wider block">Left Leg Count</span>
          <span className="text-white font-bold font-mono text-lg">{teamStats.leftTeamCount}</span>
        </div>
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-left">
          <span className="text-[10px] text-textmuted uppercase tracking-wider block">Right Leg Count</span>
          <span className="text-white font-bold font-mono text-lg">{teamStats.rightTeamCount}</span>
        </div>
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-left">
          <span className="text-[10px] text-textmuted uppercase tracking-wider block">Total Leg Volume</span>
          <span className="text-white font-bold font-mono text-lg">${(teamStats.leftTotalVolume + teamStats.rightTotalVolume).toLocaleString()}</span>
        </div>
      </div>

      {/* Binary Tree Visualizer Grid */}
      <div className="glass-panel p-8 border border-white/5 bg-darkcard/20 rounded-[28px] relative min-h-[500px] flex flex-col items-center justify-between">
        
        {/* Navigation Breadcrumb Controls */}
        <div className="w-full flex items-center justify-between border-b border-white/5 pb-4 mb-8">
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-textmuted">Active Node Path: </span>
            <span className="text-primaryorange font-bold font-mono">{rootNode.username}</span>
            {historyStack.map((h) => (
              <React.Fragment key={h.id}>
                <ChevronRight size={12} className="text-neutral-600" />
                <span className="text-textmuted font-mono">{h.username}</span>
              </React.Fragment>
            ))}
            {historyStack.length > 0 && (
              <>
                <ChevronRight size={12} className="text-neutral-600" />
                <span className="text-white font-bold font-mono underline">{currentNode.username}</span>
              </>
            )}
          </div>

          <div className="flex space-x-2">
            {historyStack.length > 0 && (
              <button
                onClick={navigateBack}
                className="px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 text-[10px] font-bold text-white flex items-center space-x-1 transition-all"
              >
                <span>Back Up</span>
              </button>
            )}
            <button
              onClick={resetToRoot}
              disabled={currentNode.id === rootNode.id}
              className="px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 text-[10px] font-bold text-white flex items-center space-x-1 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              <RotateCcw size={10} />
              <span>Reset Root</span>
            </button>
          </div>
        </div>

        {/* Tree Render: Selected Node at Center */}
        <div className="flex flex-col items-center space-y-12 w-full my-auto">
          
          {/* 1. Parent Node */}
          <div className="relative">
            <GlowingCard className="w-64 p-6 border-primaryorange/40 bg-black shadow-[0_0_20px_rgba(255,106,0,0.15)] flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primaryorange/10 border border-primaryorange/20 flex items-center justify-center text-primaryorange mb-3">
                <User size={18} />
              </div>
              <h4 className="font-space font-bold text-white text-base leading-none">{currentNode.username}</h4>
              <span className="text-[10px] text-primaryorange font-semibold font-mono mt-1">{currentNode.rank}</span>
              
              <div className="grid grid-cols-2 gap-2 w-full mt-4 border-t border-white/5 pt-3 text-[10px] font-mono text-textmuted">
                <div>Staked: <strong className="text-white">${currentNode.stakedAmount}</strong></div>
                <div>Status: <span className={currentNode.active ? 'text-emerald-500 font-bold' : 'text-red-500 font-bold'}>{currentNode.active ? 'ACTIVE' : 'INACTIVE'}</span></div>
              </div>
            </GlowingCard>

            {/* Downward connecting branch lines */}
            {currentNode.children && currentNode.children.length > 0 && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 h-12 w-[240px] border-b-2 border-x-2 border-white/10 -z-10 pointer-events-none">
                {/* vertical notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-[2px] bg-white/10" />
              </div>
            )}
          </div>

          {/* 2. Children Nodes Grid */}
          <div className="flex justify-center gap-12 sm:gap-24 w-full">
            {currentNode.children && currentNode.children.length > 0 ? (
              currentNode.children.map((child) => (
                <div key={child.id} className="flex flex-col items-center relative">
                  {/* upward notch connection */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 h-6 w-[2px] bg-white/10 pointer-events-none" />

                  <GlowingCard className="w-60 p-5 bg-darkcard/50 border-white/5 hover:border-primaryorange/30 text-left flex flex-col justify-between min-h-[140px]">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] font-mono font-bold tracking-widest text-textmuted uppercase">{child.position} leg</span>
                        <div className={`w-2 h-2 rounded-full ${child.active ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]' : 'bg-red-500'}`} />
                      </div>
                      
                      <h5 className="font-space font-bold text-white text-sm">{child.username}</h5>
                      <span className="text-[10px] text-textmuted font-mono">{child.rank}</span>
                    </div>

                    <div className="border-t border-white/5 pt-3 mt-4 flex items-center justify-between">
                      <div className="text-[9px] font-mono text-textmuted">
                        Staked: <strong className="text-white">${child.stakedAmount}</strong>
                      </div>
                      
                      {child.children && child.children.length > 0 && (
                        <button
                          onClick={() => navigateToNode(child)}
                          className="flex items-center space-x-1 text-[9px] font-bold text-primaryorange hover:underline uppercase"
                        >
                          <span>Explore</span>
                          <ChevronRight size={10} />
                        </button>
                      )}
                    </div>
                  </GlowingCard>
                </div>
              ))
            ) : (
              <div className="text-xs text-textmuted py-8 bg-neutral-900/20 border border-dashed border-white/5 rounded-2xl w-80 text-center font-mono">
                No deeper downstream connections found.
              </div>
            )}
          </div>

        </div>

        {/* Tree Instructions */}
        <div className="mt-8 text-xs text-textmuted flex items-center justify-center space-x-2 border-t border-white/5 pt-4 w-full">
          <CornerDownRight size={14} className="text-primaryorange" />
          <span>Click <strong>"Explore"</strong> under any active node to traverse downstream downline branches.</span>
        </div>

      </div>
    </div>
  );
};

export default MLMTree;
