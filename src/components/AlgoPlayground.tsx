import { useState, useEffect, useRef } from 'react';
import { Cpu, Play, RotateCcw, Plus, AlertCircle, Sparkles, SlidersHorizontal, ChevronsRight } from 'lucide-react';

// Definitions for BST Visualizer
interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export default function AlgoPlayground() {
  const [activePlayground, setActivePlayground] = useState<'bst' | 'sorting'>('bst');

  // ============================================
  // MODULE 1: BINARY SEARCH TREE (BST) VISUALIZER
  // ============================================
  const [bstRoot, setBstRoot] = useState<TreeNode | null>(null);
  const [bstInput, setBstInput] = useState<string>('');
  const [bstError, setBstError] = useState<string>('');
  const [traversalPath, setTraversalPath] = useState<number[]>([]);
  const [currentHighlightIdx, setCurrentHighlightIdx] = useState<number | null>(null);
  const [isTraversing, setIsTraversing] = useState<boolean>(false);

  // Initialize BST with classic nodes
  useEffect(() => {
    // Standard balanced structure to start: 50, 30, 70, 20, 40
    let root: TreeNode = { value: 50, left: null, right: null };
    root = insertIntoBST(root, 30);
    root = insertIntoBST(root, 70);
    root = insertIntoBST(root, 20);
    root = insertIntoBST(root, 42);
    root = insertIntoBST(root, 62);
    root = insertIntoBST(root, 80);
    setBstRoot(root);
  }, []);

  const insertIntoBST = (node: TreeNode | null, val: number, currentDepth = 1): TreeNode => {
    if (currentDepth > 4) {
      throw new Error('Depth limit reached: Tree restricted to depth of 4 to fit viewport nicely.');
    }
    if (!node) return { value: val, left: null, right: null };
    
    if (val === node.value) {
      throw new Error(`Node ${val} already exists in the tree index.`);
    }

    if (val < node.value) {
      node.left = insertIntoBST(node.left, val, currentDepth + 1);
    } else {
      node.right = insertIntoBST(node.right, val, currentDepth + 1);
    }
    return node;
  };

  const handleBstInsert = () => {
    setBstError('');
    const parsed = parseInt(bstInput);
    if (isNaN(parsed)) {
      setBstError('Please enter a valid node integer (1-99).');
      return;
    }
    if (parsed < 1 || parsed > 99) {
      setBstError('Keep node values between 1 and 99 for elegant layout scaling.');
      return;
    }

    try {
      if (!bstRoot) {
        setBstRoot({ value: parsed, left: null, right: null });
      } else {
        // Clone tree structure to trigger React updates
        const clonedRoot = JSON.parse(JSON.stringify(bstRoot));
        insertIntoBST(clonedRoot, parsed);
        setBstRoot(clonedRoot);
      }
      setBstInput('');
    } catch (err: any) {
      setBstError(err.message || 'Error inserting node.');
    }
  };

  const handleResetBst = () => {
    setBstRoot({ value: 50, left: null, right: null });
    setBstError('');
    setTraversalPath([]);
    setCurrentHighlightIdx(null);
    setIsTraversing(false);
  };

  // Traversal algorithms
  const getInorder = (node: TreeNode | null, path: number[] = []): number[] => {
    if (node) {
      getInorder(node.left, path);
      path.push(node.value);
      getInorder(node.right, path);
    }
    return path;
  };

  const getPreorder = (node: TreeNode | null, path: number[] = []): number[] => {
    if (node) {
      path.push(node.value);
      getPreorder(node.left, path);
      getPreorder(node.right, path);
    }
    return path;
  };

  const getPostorder = (node: TreeNode | null, path: number[] = []): number[] => {
    if (node) {
      getPostorder(node.left, path);
      getPostorder(node.right, path);
      path.push(node.value);
    }
    return path;
  };

  const animateTraversal = async (type: 'inorder' | 'preorder' | 'postorder') => {
    if (isTraversing || !bstRoot) return;
    setIsTraversing(true);
    setCurrentHighlightIdx(null);

    let path: number[] = [];
    if (type === 'inorder') path = getInorder(bstRoot);
    else if (type === 'preorder') path = getPreorder(bstRoot);
    else path = getPostorder(bstRoot);

    setTraversalPath(path);

    for (let i = 0; i < path.length; i++) {
      setCurrentHighlightIdx(i);
      await new Promise((res) => setTimeout(res, 800));
    }

    // Complete highlight fadeout delay
    await new Promise((res) => setTimeout(res, 600));
    setCurrentHighlightIdx(null);
    setIsTraversing(false);
  };

  // Helper function to render nodes with coordinates
  interface SvgNode {
    value: number;
    x: number;
    y: number;
    left: SvgNode | null;
    right: SvgNode | null;
  }

  const computeCoordinates = (
    node: TreeNode | null,
    x: number,
    y: number,
    hSpacing: number,
    vSpacing: number
  ): SvgNode | null => {
    if (!node) return null;
    return {
      value: node.value,
      x,
      y,
      left: computeCoordinates(node.left, x - hSpacing, y + vSpacing, hSpacing * 0.45, vSpacing),
      right: computeCoordinates(node.right, x + hSpacing, y + vSpacing, hSpacing * 0.45, vSpacing),
    };
  };

  const svgRoot = computeCoordinates(bstRoot, 280, 50, 120, 75);

  const renderLinks = (node: SvgNode | null): JSX.Element[] => {
    if (!node) return [];
    let lines: JSX.Element[] = [];
    if (node.left) {
      lines.push(
        <line
          key={`l-l-${node.value}`}
          x1={node.x}
          y1={node.y}
          x2={node.left.x}
          y2={node.left.y}
          stroke="#475569"
          strokeWidth="2"
          className="transition-all duration-500"
        />
      );
      lines = lines.concat(renderLinks(node.left));
    }
    if (node.right) {
      lines.push(
        <line
          key={`l-r-${node.value}`}
          x1={node.x}
          y1={node.y}
          x2={node.right.x}
          y2={node.right.y}
          stroke="#475569"
          strokeWidth="2"
          className="transition-all duration-500"
        />
      );
      lines = lines.concat(renderLinks(node.right));
    }
    return lines;
  };

  const renderNodes = (node: SvgNode | null): JSX.Element[] => {
    if (!node) return [];
    let elems: JSX.Element[] = [];

    // Is current node currently spotlighted in the traversal step?
    const highlightedNodeVal = currentHighlightIdx !== null ? traversalPath[currentHighlightIdx] : null;
    const isHighlighted = highlightedNodeVal === node.value;
    const hasBeenVisited = currentHighlightIdx !== null && traversalPath.indexOf(node.value) < currentHighlightIdx;

    let fillClass = 'fill-slate-900 border-slate-700';
    let textClass = 'fill-slate-200';
    let ringClass = 'stroke-slate-700';

    if (isHighlighted) {
      fillClass = 'fill-amber-500';
      textClass = 'fill-slate-950 font-bold';
      ringClass = 'stroke-amber-300';
    } else if (hasBeenVisited) {
      fillClass = 'fill-indigo-650';
      textClass = 'fill-indigo-200';
      ringClass = 'stroke-indigo-400';
    }

    elems.push(
      <g key={`gn-${node.value}`} className="cursor-pointer group">
        <circle
          cx={node.x}
          cy={node.y}
          r="18"
          className={`${fillClass} ${ringClass} transition-all duration-300 shadow-md`}
          strokeWidth="3.5"
        />
        <text
          x={node.x}
          y={node.y + 4.5}
          textAnchor="middle"
          className={`${textClass} font-mono text-xs font-semibold select-none transition-colors duration-300`}
        >
          {node.value}
        </text>
      </g>
    );

    elems = elems.concat(renderNodes(node.left));
    elems = elems.concat(renderNodes(node.right));
    return elems;
  };


  // ============================================
  // MODULE 2: SORTING VISUAL SIMULATOR
  // ============================================
  const [sortArray, setSortArray] = useState<{ val: number; state: 'default' | 'cmp' | 'swap' | 'done' }[]>([]);
  const [algoName, setAlgoName] = useState<'bubble' | 'selection' | 'insertion'>('bubble');
  const [isSorting, setIsSorting] = useState<boolean>(false);
  const [sortSpeed, setSortSpeed] = useState<150 | 70 | 25>(70); // Slow Normal Fast
  const isSortingRef = useRef<boolean>(false);

  useEffect(() => {
    generateRandomArray();
  }, []);

  const generateRandomArray = () => {
    isSortingRef.current = false;
    setIsSorting(false);
    const newArr = Array.from({ length: 16 }, () => ({
      val: Math.floor(Math.random() * 85) + 15,
      state: 'default' as const,
    }));
    setSortArray(newArr);
  };

  const delayTimer = (ms: number) => new Promise((res) => setTimeout(res, ms));

  // Bubble sort implementation
  const runBubbleSort = async () => {
    const arr = [...sortArray];
    const len = arr.length;
    
    for (let i = 0; i < len - 1; i++) {
      for (let j = 0; j < len - i - 1; j++) {
        if (!isSortingRef.current) return;
        
        // Highlight comparisons
        arr[j].state = 'cmp';
        arr[j+1].state = 'cmp';
        setSortArray([...arr]);
        await delayTimer(sortSpeed);

        if (arr[j].val > arr[j+1].val) {
          // Trigger Swaps highlight
          arr[j].state = 'swap';
          arr[j+1].state = 'swap';
          setSortArray([...arr]);
          await delayTimer(sortSpeed);

          const temp = arr[j];
          arr[j] = arr[j+1];
          arr[j+1] = temp;
        }

        arr[j].state = 'default';
        arr[j+1].state = 'default';
      }
      arr[len - i - 1].state = 'done';
      setSortArray([...arr]);
    }
    arr[0].state = 'done';
    setSortArray([...arr]);
  };

  // Selection sort implementation
  const runSelectionSort = async () => {
    const arr = [...sortArray];
    const len = arr.length;

    for (let i = 0; i < len; i++) {
      let minIdx = i;
      arr[i].state = 'cmp';

      for (let j = i + 1; j < len; j++) {
        if (!isSortingRef.current) return;
        arr[j].state = 'cmp';
        setSortArray([...arr]);
        await delayTimer(sortSpeed);

        if (arr[j].val < arr[minIdx].val) {
          if (minIdx !== i) arr[minIdx].state = 'default';
          minIdx = j;
          arr[minIdx].state = 'swap';
        } else {
          arr[j].state = 'default';
        }
      }

      if (minIdx !== i) {
        arr[i].state = 'swap';
        arr[minIdx].state = 'swap';
        setSortArray([...arr]);
        await delayTimer(sortSpeed);

        const temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
      }

      // Restore states
      arr.forEach((el, index) => {
        if (index <= i) el.state = 'done';
        else el.state = 'default';
      });
      setSortArray([...arr]);
    }
  };

  // Insertion sort implementation
  const runInsertionSort = async () => {
    const arr = [...sortArray];
    const len = arr.length;
    
    arr[0].state = 'done';
    for (let i = 1; i < len; i++) {
      const key = arr[i];
      let j = i - 1;

      arr[i].state = 'cmp';
      setSortArray([...arr]);
      await delayTimer(sortSpeed);

      while (j >= 0 && arr[j].val > key.val) {
        if (!isSortingRef.current) return;
        arr[j].state = 'swap';
        setSortArray([...arr]);
        await delayTimer(sortSpeed);

        arr[j+1] = arr[j];
        j = j - 1;
      }
      arr[j+1] = key;
      
      // Paint processed chunk as done
      for (let k = 0; k <= i; k++) {
        arr[k].state = 'done';
      }
      for (let k = i + 1; k < len; k++) {
        arr[k].state = 'default';
      }
      setSortArray([...arr]);
      await delayTimer(sortSpeed);
    }
  };

  const handleStartSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    isSortingRef.current = true;

    // Reset all bar states to default before running
    const cleaned = sortArray.map(el => ({ ...el, state: 'default' as const }));
    setSortArray(cleaned);
    await delayTimer(200);

    if (algoName === 'bubble') await runBubbleSort();
    else if (algoName === 'selection') await runSelectionSort();
    else if (algoName === 'insertion') await runInsertionSort();

    setIsSorting(false);
    isSortingRef.current = false;
  };

  const handleStopSort = () => {
    isSortingRef.current = false;
    setIsSorting(false);
    // Reset colors
    const resetArr = sortArray.map((el) => ({ ...el, state: 'default' as const }));
    setSortArray(resetArr);
  };


  return (
    <section id="playground" className="py-24 relative overflow-hidden bg-[#0d101e]">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      {/* Decorative light strip */}
      <div className="absolute -top-40 left-1/4 w-[600px] h-96 bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16" id="playground-title-box">
          <div className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300">
            <Cpu className="h-4 w-4 animate-spin" />
            <span className="font-mono text-xs font-semibold uppercase">Interactive Arena</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Algorithms &amp;{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Data Visualizers
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl mx-auto">
            Interact with standard structures. Insert nodes into trees or trigger real-time color sorting loops.
          </p>
        </div>

        {/* Outer terminal console container frame */}
        <div className="max-w-4xl mx-auto bg-slate-950/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-950/30 flex flex-col items-stretch" id="playground-terminal-frame">
          
          {/* Terminal Console Header */}
          <div className="bg-slate-900 px-6 py-4 flex flex-col sm:flex-row items-center justify-between border-b border-slate-800/80 gap-4">
            <div className="flex items-center space-x-3 self-start sm:self-auto">
              <div className="flex space-x-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-500" />
                <span className="h-3 w-3 rounded-full bg-amber-500" />
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
              </div>
              <span className="font-mono text-xs text-slate-400">~/shravni/visualizers</span>
            </div>

            {/* Menu options to toggle visually */}
            <div className="flex bg-slate-950 rounded-xl p-1 border border-slate-800">
              <button
                id="toggle-playground-bst-btn"
                onClick={() => { handleStopSort(); setActivePlayground('bst'); }}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                  activePlayground === 'bst'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                    : 'text-slate-450 hover:text-slate-300'
                }`}
              >
                BINARY_BST_TREE
              </button>
              <button
                id="toggle-playground-sorting-btn"
                onClick={() => { handleStopSort(); setActivePlayground('sorting'); }}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                  activePlayground === 'sorting'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                    : 'text-slate-450 hover:text-slate-300'
                }`}
              >
                ARRAY_SORT_ENGINE
              </button>
            </div>
          </div>

          {/* Terminal Content Arena */}
          <div className="p-6 md:p-8 flex-grow bg-[#090c15]" id="visualizer-workbench">
            
            {/* PANELS 1: BINARY SEARCH TREE SCREEN */}
            {activePlayground === 'bst' && (
              <div className="space-y-6 text-left animate-fadeIn" id="bst-workbench">
                
                {/* Control inputs bar */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-slate-900/50 p-4 rounded-2xl border border-slate-850/80">
                  <div className="md:col-span-5 space-y-1.5">
                    <label className="block text-xs font-mono text-slate-400">Insert Node Value (Integer):</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g., 45"
                        value={bstInput}
                        id="bst-node-input"
                        onChange={(e) => setBstInput(e.target.value)}
                        className="bg-slate-950 text-emerald-400 font-mono text-sm border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2 w-full focus:outline-none"
                      />
                      <button
                        onClick={handleBstInsert}
                        id="bst-node-insert-btn"
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        <span>PUSH</span>
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-7 flex flex-wrap gap-2 items-center justify-start md:justify-end">
                    <button
                      onClick={() => animateTraversal('inorder')}
                      id="bst-inorder-btn"
                      disabled={isTraversing || !bstRoot}
                      className="px-3 py-2 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950 text-slate-300 hover:text-white font-mono text-xs cursor-pointer active:scale-97 transition-all flex items-center gap-1 disabled:opacity-40"
                    >
                      <span>Inorder()</span>
                    </button>
                    <button
                      onClick={() => animateTraversal('preorder')}
                      id="bst-preorder-btn"
                      disabled={isTraversing || !bstRoot}
                      className="px-3 py-2 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950 text-slate-300 hover:text-white font-mono text-xs cursor-pointer active:scale-97 transition-all flex items-center gap-1 disabled:opacity-40"
                    >
                      <span>Preorder()</span>
                    </button>
                    <button
                      onClick={() => animateTraversal('postorder')}
                      id="bst-postorder-btn"
                      disabled={isTraversing || !bstRoot}
                      className="px-3 py-2 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950 text-slate-300 hover:text-white font-mono text-xs cursor-pointer active:scale-97 transition-all flex items-center gap-1 disabled:opacity-40"
                    >
                      <span>Postorder()</span>
                    </button>
                    <button
                      onClick={handleResetBst}
                      id="bst-reset-btn"
                      className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-450 hover:text-rose-350 hover:bg-rose-500/15 transition-colors cursor-pointer"
                      title="Reset standard tree"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* BST Warning alerts */}
                {bstError && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-350 text-xs flex items-center gap-2 animate-fadeIn" id="bst-error-log">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{bstError}</span>
                  </div>
                )}

                {/* Tree Canvas Render Shield */}
                <div className="bg-slate-950 rounded-2xl border border-slate-850/80 p-4 h-[310px] overflow-x-auto flex items-center justify-center relative shadow-inner">
                  {/* Decorative guide grids */}
                  <div className="absolute inset-0 grid-overlay opacity-5 pointer-events-none" />
                  
                  {bstRoot ? (
                    <svg viewBox="0 0 560 300" className="w-full max-w-[560px] h-[280px]">
                      {renderLinks(svgRoot)}
                      {renderNodes(svgRoot)}
                    </svg>
                  ) : (
                    <div className="text-center space-y-1">
                      <Cpu className="h-8 w-8 text-slate-700 mx-auto animate-pulse" />
                      <p className="text-xs text-slate-500 font-mono">Tree state empty. Enter root values above.</p>
                    </div>
                  )}

                  {/* Highlights sequence trail on active run */}
                  {isTraversing && (
                    <div className="absolute bottom-2 left-4 text-[10px] font-mono text-amber-400 bg-amber-500/5 px-2.5 py-1 rounded border border-amber-500/10 animate-bounce">
                      Traversal sequence: [ {traversalPath.slice(0, (currentHighlightIdx ?? 0) + 1).join(', ')} ]
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PANELS 2: VISUAL BAR SORTING GRAPH */}
            {activePlayground === 'sorting' && (
              <div className="space-y-6 text-left animate-fadeIn" id="sorting-workbench">
                
                {/* Control inputs */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/50 p-4 rounded-2xl border border-slate-850/80">
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Algos selection */}
                    <div className="flex border border-slate-800 rounded-xl p-0.5 bg-slate-950 text-xs">
                      {['bubble', 'selection', 'insertion'].map((alg) => (
                        <button
                          key={alg}
                          id={`sorting-btn-${alg}`}
                          disabled={isSorting}
                          onClick={() => setAlgoName(alg as any)}
                          className={`px-3 py-1.5 rounded-lg font-mono text-[10px] sm:text-xs font-semibold cursor-pointer select-none transition-all ${
                            algoName === alg
                              ? 'bg-slate-800 text-white'
                              : 'text-slate-450 hover:text-slate-200 disabled:opacity-40'
                          }`}
                        >
                          {alg.toUpperCase()}
                        </button>
                      ))}
                    </div>

                    {/* Speed selection */}
                    <div className="flex items-center space-x-1 border border-slate-800 rounded-xl p-0.5 bg-slate-950 text-xs">
                      <SlidersHorizontal className="h-3 w-3 text-slate-500 ml-2" />
                      <button
                        id="speed-slow-btn"
                        onClick={() => setSortSpeed(150)}
                        className={`px-2.5 py-1 rounded-md text-[9px] font-mono font-bold cursor-pointer transition-all ${
                          sortSpeed === 150 ? 'bg-indigo-500/15 text-indigo-300' : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        SLOW
                      </button>
                      <button
                        id="speed-med-btn"
                        onClick={() => setSortSpeed(70)}
                        className={`px-2.5 py-1 rounded-md text-[9px] font-mono font-bold cursor-pointer transition-all ${
                          sortSpeed === 70 ? 'bg-indigo-500/15 text-indigo-300' : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        MID
                      </button>
                      <button
                        id="speed-fast-btn"
                        onClick={() => setSortSpeed(25)}
                        className={`px-2.5 py-1 rounded-md text-[9px] font-mono font-bold cursor-pointer transition-all ${
                          sortSpeed === 25 ? 'bg-indigo-500/15 text-indigo-300' : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        FAST
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={generateRandomArray}
                      disabled={isSorting}
                      id="sorting-scramble-btn"
                      className="p-2 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 cursor-pointer disabled:opacity-40"
                      title="Generate new elements list"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                    
                    {!isSorting ? (
                      <button
                        onClick={handleStartSort}
                        id="sorting-run-btn"
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-950/20"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>RUN_ENGINE()</span>
                      </button>
                    ) : (
                      <button
                        onClick={handleStopSort}
                        id="sorting-stop-btn"
                        className="px-5 py-2 rounded-xl bg-rose-600/10 border border-rose-500/20 text-rose-300 hover:text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                      >
                        STOP
                      </button>
                    )}
                  </div>
                </div>

                {/* Array Container Panel */}
                <div className="bg-slate-950 rounded-2xl border border-slate-850/80 p-6 h-[270px] flex items-end justify-between relative shadow-inner overflow-hidden">
                  <div className="absolute inset-0 grid-overlay opacity-5 pointer-events-none" />

                  {sortArray.map((bar, bIdx) => {
                    let colorClass = 'bg-slate-800 border-slate-700 hover:bg-slate-750'; // Default
                    if (bar.state === 'cmp') {
                      colorClass = 'bg-pink-500 border-pink-400 animate-pulse'; // Comparing
                    } else if (bar.state === 'swap') {
                      colorClass = 'bg-amber-400 border-amber-300'; // Swapped
                    } else if (bar.state === 'done') {
                      colorClass = 'bg-gradient-to-t from-emerald-600 to-emerald-400 border-emerald-400'; // Sorted
                    }

                    return (
                      <div
                        key={bIdx}
                        id={`sort-bar-${bIdx}`}
                        className="flex-1 mx-0.5 sm:mx-1 flex flex-col items-center justify-end group cursor-help"
                        style={{ height: `${bar.val}%` }}
                        title={`Value: ${bar.val}`}
                      >
                        {/* Bar Body */}
                        <div className={`w-full h-full rounded-t-lg border-t-2 ${colorClass} transition-all duration-200 relative`}>
                          {/* Inner value indicator on hover */}
                          <span className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 text-[9px] font-mono text-slate-300 py-1 px-1.5 rounded pointer-events-none z-10">
                            {bar.val}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Color Legend baseline */}
                <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] font-mono text-slate-400 pt-1 select-none">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-800 border border-slate-700" /> Default Buffer
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-pink-500" /> CMP Comparison
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> SWAP Assignment
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Final Index Position
                  </span>
                </div>

              </div>
            )}

          </div>

          {/* Terminal Console Footer status logs */}
          <div className="bg-slate-900 px-6 py-2 border-t border-slate-800/80 font-mono text-[10px] text-slate-500 flex items-center justify-between select-none">
            <span className="flex items-center gap-1">
              <ChevronsRight className="h-3 w-3 text-slate-600" />
              <span>STATUS: IDEAL PROCESSORS</span>
            </span>
            <span>ALGO_COORDINATOR: ONLINE</span>
          </div>

        </div>

      </div>
    </section>
  );
}
