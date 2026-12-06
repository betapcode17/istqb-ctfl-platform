"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  ChevronRight,
  Focus,
  GitBranch,
  Languages,
  Maximize2,
  Minimize2,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  Search,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { CHAPTER_MINDMAPS, MindMapNode } from "@/data/mindmaps";

interface PositionedNode {
  node: MindMapNode;
  depth: number;
  branchIndex: number;
  x: number;
  y: number;
  w: number;
  h: number;
  parentId?: string;
}

interface Edge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  branchIndex: number;
}

type MapLang = "bilingual" | "vi" | "en";

const COL_WIDTHS = [245, 250, 285, 450];
const COL_GAP = 54;
const ROW_GAP = 14;

const BRANCH_COLORS = [
  { stroke: "#6366f1", border: "border-indigo-400/80 dark:border-indigo-500/70", badge: "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/25 dark:text-indigo-200" },
  { stroke: "#10b981", border: "border-emerald-400/80 dark:border-emerald-500/70", badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200" },
  { stroke: "#f59e0b", border: "border-amber-400/80 dark:border-amber-500/70", badge: "bg-amber-100 text-amber-900 dark:bg-amber-500/25 dark:text-amber-200" },
  { stroke: "#0ea5e9", border: "border-sky-400/80 dark:border-sky-500/70", badge: "bg-sky-100 text-sky-800 dark:bg-sky-500/25 dark:text-sky-200" },
  { stroke: "#ec4899", border: "border-pink-400/80 dark:border-pink-500/70", badge: "bg-pink-100 text-pink-800 dark:bg-pink-500/25 dark:text-pink-200" },
];

function estimateNodeHeight(node: MindMapNode, depth: number, lang: MapLang): number {
  const width = COL_WIDTHS[Math.min(depth, COL_WIDTHS.length - 1)];
  const innerWidth = width - 28;
  const approxCharsPerLine = Math.max(18, Math.floor(innerWidth / 7.0));
  const enTitleLines = lang !== "vi" ? Math.max(1, Math.ceil(node.title.length / approxCharsPerLine)) : 0;
  const viTitleLines = lang !== "en" ? Math.max(1, Math.ceil(node.title_vi.length / approxCharsPerLine)) : 0;
  const subEn = lang !== "vi" && node.subtitle ? Math.ceil(node.subtitle.length / approxCharsPerLine) : 0;
  const subVi = lang === "vi" && node.subtitle_vi ? Math.ceil(node.subtitle_vi.length / approxCharsPerLine) : 0;
  const bilingualExtra = lang === "bilingual" ? 6 : 0;
  return 24 + (enTitleLines + viTitleLines) * 18 + (subEn + subVi) * 15 + bilingualExtra + 22;
}

function nodeMatches(node: MindMapNode, q: string): boolean {
  if (!q) return false;
  const hay = [
    node.code,
    node.title,
    node.title_vi,
    node.subtitle || "",
    node.subtitle_vi || "",
    ...node.keyPoints,
    ...node.keyPoints_vi,
    ...(node.traps || []),
    ...(node.traps_vi || []),
    ...(node.examples || []),
    ...(node.qaExamples || []).flatMap((ex) => [ex.id, ex.en, ex.vi]),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function subtreeHasMatch(node: MindMapNode, q: string): boolean {
  if (!q) return false;
  if (nodeMatches(node, q)) return true;
  return (node.children || []).some((c) => subtreeHasMatch(c, q));
}

function collectAllIds(node: MindMapNode, out: string[] = []): string[] {
  out.push(node.id);
  for (const c of node.children || []) collectAllIds(c, out);
  return out;
}

function findNode(node: MindMapNode, id: string): MindMapNode | null {
  if (node.id === id) return node;
  for (const c of node.children || []) {
    const found = findNode(c, id);
    if (found) return found;
  }
  return null;
}

function computeLayout(
  root: MindMapNode,
  expanded: Set<string>,
  searchQuery: string,
  lang: MapLang
): { nodes: PositionedNode[]; edges: Edge[]; totalWidth: number; totalHeight: number } {
  const nodes: PositionedNode[] = [];
  const edges: Edge[] = [];
  const q = searchQuery.trim().toLowerCase();

  const xOffsets: number[] = [];
  let accX = 24;
  for (let d = 0; d < COL_WIDTHS.length; d++) {
    xOffsets.push(accX);
    accX += COL_WIDTHS[d] + COL_GAP;
  }

  function layoutSubtree(
    node: MindMapNode,
    depth: number,
    yStart: number,
    branchIndex: number,
    parentPos?: PositionedNode
  ): { subtreeHeight: number; pos: PositionedNode } {
    const w = COL_WIDTHS[Math.min(depth, COL_WIDTHS.length - 1)];
    const h = estimateNodeHeight(node, depth, lang);
    const x = xOffsets[Math.min(depth, xOffsets.length - 1)];

    const children = node.children || [];
    const isExpanded =
      children.length > 0 &&
      (expanded.has(node.id) || (q.length > 0 && subtreeHasMatch(node, q)));

    if (!isExpanded || children.length === 0) {
      const pos: PositionedNode = { node, depth, branchIndex, x, y: yStart, w, h, parentId: parentPos?.node.id };
      nodes.push(pos);
      return { subtreeHeight: h, pos };
    }

    // Reserve placeholder, update Y after children are placed
    const pos: PositionedNode = { node, depth, branchIndex, x, y: yStart, w, h, parentId: parentPos?.node.id };
    nodes.push(pos);

    let curY = yStart;
    const childPositions: PositionedNode[] = [];
    children.forEach((child, idx) => {
      const childBranch = depth === 0 ? idx : branchIndex;
      const res = layoutSubtree(child, depth + 1, curY, childBranch, pos);
      childPositions.push(res.pos);
      curY += res.subtreeHeight + ROW_GAP;
    });

    const childrenSpanHeight = curY - ROW_GAP - yStart;
    const totalSubtreeHeight = Math.max(h, childrenSpanHeight);

    const firstChildCenter = childPositions[0].y + childPositions[0].h / 2;
    const lastChild = childPositions[childPositions.length - 1];
    const lastChildCenter = lastChild.y + lastChild.h / 2;
    const idealParentY = (firstChildCenter + lastChildCenter) / 2 - h / 2;

    if (idealParentY < yStart) {
      // Shift children down if parent is taller than combined children
      const shift = yStart - idealParentY;
      const shiftDescendants = (nId: string) => {
        for (const p of nodes) {
          if (p.parentId === nId) {
            p.y += shift;
            shiftDescendants(p.node.id);
          }
        }
      };
      shiftDescendants(node.id);
      pos.y = yStart;
    } else {
      pos.y = idealParentY;
    }

    // Recompute edges connected to pos and its direct children
    for (const cPos of childPositions) {
      edges.push({
        id: `${pos.node.id}->${cPos.node.id}`,
        x1: pos.x + pos.w,
        y1: pos.y + pos.h / 2,
        x2: cPos.x,
        y2: cPos.y + cPos.h / 2,
        branchIndex: cPos.branchIndex,
      });
    }

    return { subtreeHeight: totalSubtreeHeight, pos };
  }

  const rootRes = layoutSubtree(root, 0, 24, 0);
  // Ensure any shifted edges stay exact
  const posMap = new Map(nodes.map((p) => [p.node.id, p]));
  const syncedEdges = edges.map((e) => {
    const [pid, cid] = e.id.split("->");
    const p = posMap.get(pid);
    const c = posMap.get(cid);
    if (!p || !c) return e;
    return {
      ...e,
      x1: p.x + p.w,
      y1: p.y + p.h / 2,
      x2: c.x,
      y2: c.y + c.h / 2,
    };
  });

  let maxX = 0;
  let maxY = 0;
  for (const p of nodes) {
    if (p.x + p.w > maxX) maxX = p.x + p.w;
    if (p.y + p.h > maxY) maxY = p.y + p.h;
  }

  return {
    nodes,
    edges: syncedEdges,
    totalWidth: Math.max(maxX + 40, rootRes.pos.x + rootRes.pos.w + 40),
    totalHeight: Math.max(maxY + 40, rootRes.subtreeHeight + 48),
  };
}

interface MindMapViewerProps {
  initialChapter?: string;
}

export function MindMapViewer({ initialChapter }: MindMapViewerProps) {
  const defaultIdx = Math.max(
    0,
    CHAPTER_MINDMAPS.findIndex((c) => c.chapter.toLowerCase() === (initialChapter || "").toLowerCase())
  );
  const [chapterIdx, setChapterIdx] = useState(defaultIdx);
  const currentMeta = CHAPTER_MINDMAPS[chapterIdx] || CHAPTER_MINDMAPS[0];

  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(collectAllIds(currentMeta.root)));
  const [selectedId, setSelectedId] = useState<string>(currentMeta.root.id);
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState<MapLang>("bilingual");
  const [showInspector, setShowInspector] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [transform, setTransform] = useState({ scale: 0.72, tx: 20, ty: 20 });
  const [dragging, setDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origTx: number;
    origTy: number;
    moved: boolean;
  }>({ active: false, startX: 0, startY: 0, origTx: 0, origTy: 0, moved: false });

  useEffect(() => {
    if (!initialChapter) return;
    const idx = CHAPTER_MINDMAPS.findIndex(
      (c) => c.chapter.toLowerCase() === initialChapter.toLowerCase()
    );
    if (idx >= 0) {
      setChapterIdx(idx);
      const nextRoot = CHAPTER_MINDMAPS[idx].root;
      setExpanded(new Set(collectAllIds(nextRoot)));
      setSelectedId(nextRoot.id);
    }
  }, [initialChapter]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("istqb_mindmap_lang") as MapLang | null;
      if (saved === "bilingual" || saved === "vi" || saved === "en") setLang(saved);
    } catch {
      // ignore
    }
  }, []);

  const changeLang = (next: MapLang) => {
    setLang(next);
    try {
      localStorage.setItem("istqb_mindmap_lang", next);
    } catch {
      // ignore
    }
  };

  const layout = useMemo(
    () => computeLayout(currentMeta.root, expanded, search, lang),
    [currentMeta.root, expanded, search, lang]
  );

  const fitToScreen = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const pad = 32;
    const scaleX = (rect.width - pad) / layout.totalWidth;
    const scaleY = (rect.height - pad) / layout.totalHeight;
    const nextScale = Math.min(Math.max(Math.min(scaleX, scaleY), 0.3), 1.05);
    const tx = Math.max(12, (rect.width - layout.totalWidth * nextScale) / 2);
    const ty = Math.max(12, (rect.height - layout.totalHeight * nextScale) / 2);
    setTransform({ scale: nextScale, tx, ty });
  }, [layout.totalWidth, layout.totalHeight]);

  // Fit whenever chapter changes or fullscreen toggles
  useEffect(() => {
    const t = setTimeout(fitToScreen, 40);
    return () => clearTimeout(t);
  }, [chapterIdx, isFullscreen, showInspector, fitToScreen]);

  // Escape exits fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen]);

  // Mouse-wheel zoom centered on pointer
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;

      setTransform((prev) => {
        const nextScale = Math.min(Math.max(prev.scale * zoomFactor, 0.25), 2.5);
        const ratio = nextScale / prev.scale;
        const nextTx = mouseX - (mouseX - prev.tx) * ratio;
        const nextTy = mouseY - (mouseY - prev.ty) * ratio;
        return { scale: nextScale, tx: nextTx, ty: nextTy };
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const zoomBy = (delta: number) => {
    const el = viewportRef.current;
    const rect = el?.getBoundingClientRect();
    const cx = rect ? rect.width / 2 : 400;
    const cy = rect ? rect.height / 2 : 250;

    setTransform((prev) => {
      const nextScale = Math.min(Math.max(prev.scale + delta, 0.25), 2.5);
      const ratio = nextScale / prev.scale;
      return {
        scale: nextScale,
        tx: cx - (cx - prev.tx) * ratio,
        ty: cy - (cy - prev.ty) * ratio,
      };
    });
  };

  const resetZoom100 = () => {
    setTransform({ scale: 1, tx: 24, ty: 24 });
  };

  const handleSelectChapter = (idx: number) => {
    setChapterIdx(idx);
    const nextRoot = CHAPTER_MINDMAPS[idx].root;
    setExpanded(new Set(collectAllIds(nextRoot)));
    setSelectedId(nextRoot.id);
    setSearch("");
  };

  const toggleExpand = (nodeId: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) next.delete(nodeId);
      else next.add(nodeId);
      return next;
    });
  };

  const handleExpandAll = () => {
    setExpanded(new Set(collectAllIds(currentMeta.root)));
    setTimeout(fitToScreen, 40);
  };

  const handleCollapseTwoLevels = () => {
    const next = new Set<string>([currentMeta.root.id]);
    for (const sec of currentMeta.root.children || []) {
      next.add(sec.id);
    }
    setExpanded(next);
    setTimeout(fitToScreen, 40);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origTx: transform.tx,
      origTy: transform.ty,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    setTransform((prev) => ({
      ...prev,
      tx: dragRef.current.origTx + dx,
      ty: dragRef.current.origTy + dy,
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setDragging(false);
  };

  const selectedNode = useMemo(
    () => findNode(currentMeta.root, selectedId) || currentMeta.root,
    [currentMeta.root, selectedId]
  );

  const qLower = search.trim().toLowerCase();

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-slate-50 p-3 sm:p-4 dark:bg-slate-950"
          : "space-y-4"
      }
    >
      {/* Chapter Selector + Controls Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {CHAPTER_MINDMAPS.map((ch, idx) => {
              const active = idx === chapterIdx;
              return (
                <button
                  key={ch.chapter}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {lang === "vi" ? ch.shortLabel_vi : ch.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Language Switcher + Search & Tree Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <Languages className="mr-1 ml-1.5 h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              {(
                [
                  ["bilingual", "Song ngữ"],
                  ["vi", "Tiếng Việt"],
                  ["en", "English"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => changeLang(mode)}
                  className={`rounded-md px-2 py-1 text-[11px] transition ${
                    lang === mode
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm thuật ngữ (BVA, BDD, Load...)"
                className="w-52 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <button
              type="button"
              onClick={handleExpandAll}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Mở hết
            </button>
            <button
              type="button"
              onClick={handleCollapseTwoLevels}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Thu gọn
            </button>

            <button
              type="button"
              onClick={() => setShowInspector((s) => !s)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              title="Ẩn/hiện bảng chi tiết"
            >
              {showInspector ? <PanelRightClose className="h-3.5 w-3.5" /> : <PanelRightOpen className="h-3.5 w-3.5" />}
              Chi tiết
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              {isFullscreen ? "Thu nhỏ" : "Toàn màn hình"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Zoomable Canvas + Selected Node Inspector */}
      <div className={`grid gap-4 ${isFullscreen ? "min-h-0 flex-1" : ""} ${showInspector ? "lg:grid-cols-12" : "grid-cols-1"}`}>
        {/* Pan & Zoom Mind Map Viewport */}
        <div
          className={`relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-950/3 dark:border-slate-800 dark:bg-slate-950 ${
            showInspector ? "lg:col-span-8" : ""
          } ${isFullscreen ? "h-full" : "h-[68vh] min-h-[520px]"}`}
        >
          {/* Floating Zoom Controls Toolbar */}
          <div className="pointer-events-auto absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white/95 p-1 shadow-md backdrop-blur-xs dark:border-slate-700 dark:bg-slate-900/95">
            <button
              type="button"
              onClick={() => zoomBy(-0.15)}
              className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              title="Thu nhỏ"
              aria-label="Thu nhỏ"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[46px] text-center font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
              {Math.round(transform.scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => zoomBy(0.15)}
              className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              title="Phóng to"
              aria-label="Phóng to"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <div className="mx-0.5 h-4 w-px bg-slate-200 dark:bg-slate-700" />
            <button
              type="button"
              onClick={fitToScreen}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              title="Vừa màn hình"
            >
              <Focus className="h-3.5 w-3.5" /> Vừa khung
            </button>
            <button
              type="button"
              onClick={resetZoom100}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              title="Đặt lại 100%"
            >
              <RotateCcw className="h-3.5 w-3.5" /> 100%
            </button>
          </div>

          <div className="pointer-events-none absolute right-3 bottom-3 z-20 hidden rounded-lg border border-slate-200/80 bg-white/90 px-2.5 py-1 text-[11px] text-slate-500 shadow-xs sm:block dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400">
            Kéo chuột để di chuyển · Cuộn chuột hoặc bấm +/− để zoom · Bấm ô bất kỳ để xem chi tiết
          </div>

          {/* Interactive Pan/Zoom Surface */}
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onDoubleClick={fitToScreen}
            className={`relative h-full w-full flex-1 overflow-hidden touch-none ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(148,163,184,0.22) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <div
              style={{
                width: layout.totalWidth,
                height: layout.totalHeight,
                transform: `translate(${transform.tx}px, ${transform.ty}px) scale(${transform.scale})`,
                transformOrigin: "0 0",
              }}
              className="relative"
            >
              {/* Orthogonal SVG Edges + Arrowheads */}
              <svg
                width={layout.totalWidth}
                height={layout.totalHeight}
                className="pointer-events-none absolute inset-0 overflow-visible"
              >
                <defs>
                  {BRANCH_COLORS.map((c, i) => (
                    <marker
                      key={i}
                      id={`arrow-${i}`}
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill={c.stroke} />
                    </marker>
                  ))}
                </defs>
                {layout.edges.map((e) => {
                  const colorIdx = e.branchIndex % BRANCH_COLORS.length;
                  const stroke = BRANCH_COLORS[colorIdx].stroke;
                  const midX = e.x1 + 26;
                  const d = `M ${e.x1} ${e.y1} L ${midX} ${e.y1} L ${midX} ${e.y2} L ${e.x2 - 2} ${e.y2}`;
                  return (
                    <path
                      key={e.id}
                      d={d}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={1.75}
                      strokeOpacity={0.75}
                      markerEnd={`url(#arrow-${colorIdx})`}
                    />
                  );
                })}
              </svg>

              {/* Positioned Tree Node Cards */}
              {layout.nodes.map(({ node, depth, branchIndex, x, y, w, h }) => {
                const style =
                  depth === 0
                    ? {
                        border: "border-indigo-500 dark:border-indigo-400",
                        badge: "bg-indigo-600 text-white",
                      }
                    : BRANCH_COLORS[branchIndex % BRANCH_COLORS.length];
                const hasChildren = (node.children || []).length > 0;
                const isExpanded =
                  expanded.has(node.id) || (qLower.length > 0 && subtreeHasMatch(node, qLower));
                const isSelected = selectedId === node.id;
                const isMatch = qLower.length > 0 && nodeMatches(node, qLower);

                return (
                  <div
                    key={node.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragRef.current.moved) return;
                      setSelectedId(node.id);
                    }}
                    style={{ left: x, top: y, width: w, minHeight: h }}
                    className={`absolute flex flex-col justify-center rounded-xl border bg-white px-3 py-2 shadow-xs transition-shadow dark:bg-slate-900 ${
                      isSelected
                        ? "border-indigo-600 ring-2 ring-indigo-500/40 shadow-md dark:border-indigo-400"
                        : isMatch
                        ? "border-amber-400 bg-yellow-50 ring-2 ring-amber-400/50 dark:border-amber-500 dark:bg-yellow-950/30"
                        : `${style.border} hover:shadow-sm`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${style.badge}`}>
                        {node.code}
                      </span>

                      {hasChildren && (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpand(node.id);
                          }}
                          className="inline-flex h-5 items-center gap-0.5 rounded-md border border-slate-200 bg-slate-50 px-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          title={isExpanded ? "Thu gọn nhánh" : "Mở nhánh"}
                        >
                          {isExpanded ? (
                            <ChevronDown className="h-3 w-3" />
                          ) : (
                            <>
                              <ChevronRight className="h-3 w-3" />
                              <span>{node.children!.length}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {lang !== "en" && (
                      <div className="mt-1 text-xs leading-snug font-semibold text-slate-900 dark:text-slate-100">
                        {node.title_vi}
                      </div>
                    )}

                    {lang !== "vi" && (
                      <div
                        className={`leading-snug ${
                          lang === "bilingual"
                            ? "mt-0.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300"
                            : "mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100"
                        }`}
                      >
                        {node.title}
                      </div>
                    )}

                    {lang === "vi" && node.subtitle_vi ? (
                      <div className="mt-0.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                        {node.subtitle_vi}
                      </div>
                    ) : lang !== "vi" && node.subtitle ? (
                      <div className="mt-0.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                        {node.subtitle}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Node Detail Inspector */}
        {showInspector && (
          <aside className={`${isFullscreen ? "min-h-0 overflow-y-auto" : ""} lg:col-span-4`}>
            <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                    <GitBranch className="h-3 w-3" /> {selectedNode.code}
                  </span>
                  <Link
                    href={
                      selectedNode.loCode
                        ? `/practice?lo=${encodeURIComponent(selectedNode.loCode)}`
                        : `/practice?chapter=${encodeURIComponent(currentMeta.chapter)}`
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Luyện câu hỏi <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                {lang !== "en" && (
                  <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                    {selectedNode.title_vi}
                  </h2>
                )}
                {lang !== "vi" && (
                  <p
                    className={
                      lang === "bilingual"
                        ? "mt-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300"
                        : "mt-2 text-base font-bold text-slate-900 dark:text-white"
                    }
                  >
                    {selectedNode.title}
                  </p>
                )}
                {(lang === "vi" ? selectedNode.subtitle_vi || selectedNode.subtitle : selectedNode.subtitle) && (
                  <p className="mt-0.5 text-xs text-slate-500">
                    {lang === "vi" ? selectedNode.subtitle_vi || selectedNode.subtitle : selectedNode.subtitle}
                  </p>
                )}
              </div>

              {lang !== "en" && (
                <div className="space-y-2">
                  <h3 className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                    Kiến thức trọng tâm (Tiếng Việt)
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {selectedNode.keyPoints_vi.map((pt, i) => (
                      <li
                        key={i}
                        className="flex gap-2 rounded-xl border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-800/60"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {lang !== "vi" && (
                <div className="space-y-2">
                  <h3 className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    English Theory Key Points (Syllabus v4.0.1)
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {selectedNode.keyPoints.map((pt, i) => (
                      <li
                        key={i}
                        className="flex gap-2 rounded-xl border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-800/60"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {((lang !== "en" && selectedNode.traps_vi && selectedNode.traps_vi.length > 0) ||
                (lang !== "vi" && selectedNode.traps && selectedNode.traps.length > 0)) && (
                <div className="space-y-2">
                  <h3 className="flex items-center gap-1 text-[11px] font-bold tracking-wider text-amber-600 uppercase dark:text-amber-400">
                    <AlertTriangle className="h-3.5 w-3.5" />{" "}
                    {lang === "en" ? "Exam Traps" : "Bẫy đề thi hay gặp"}
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                    {lang !== "en" &&
                      (selectedNode.traps_vi || selectedNode.traps || []).map((t, i) => (
                        <li
                          key={`vi-${i}`}
                          className="rounded-xl border border-amber-200 bg-amber-50/80 p-2.5 dark:border-amber-800/60 dark:bg-amber-950/30"
                        >
                          {t}
                        </li>
                      ))}
                    {lang !== "vi" &&
                      (selectedNode.traps || []).map((t, i) => (
                        <li
                          key={`en-${i}`}
                          className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-2.5 text-amber-900 dark:border-amber-800/40 dark:bg-amber-950/20 dark:text-amber-300"
                        >
                          {lang === "bilingual" && <span className="mr-1 font-bold">[EN]</span>}
                          {t}
                        </li>
                      ))}
                  </ul>
                </div>
              )}

              {selectedNode.qaExamples && selectedNode.qaExamples.length > 0 && (
                <div className="space-y-2">
                  <h3 className="flex items-center gap-1 text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                    <BookOpenCheck className="h-3.5 w-3.5" />{" "}
                    {lang === "en"
                      ? "Exam Question Definitions & Worked Examples"
                      : "Định nghĩa & Ví dụ thực tế từ Câu hỏi Đề thi"}
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed">
                    {selectedNode.qaExamples.map((ex, i) => (
                      <li
                        key={`${ex.id}-${i}`}
                        className="space-y-1.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5 dark:border-emerald-800/60 dark:bg-emerald-950/25"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={`/practice?q=${encodeURIComponent(ex.id)}`}
                            className="inline-flex items-center gap-1 rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white hover:bg-emerald-700"
                            title="Mở trực tiếp câu hỏi này trong Luyện tập"
                          >
                            [{ex.id}] <ArrowRight className="h-2.5 w-2.5" />
                          </Link>
                        </div>
                        {lang !== "en" && (
                          <p className="text-slate-800 dark:text-slate-100">{ex.vi}</p>
                        )}
                        {lang !== "vi" && (
                          <p
                            className={
                              lang === "bilingual"
                                ? "text-[11px] text-emerald-900/80 dark:text-emerald-200/80"
                                : "text-slate-800 dark:text-slate-100"
                            }
                          >
                            {lang === "bilingual" && <span className="mr-1 font-bold">[EN]</span>}
                            {ex.en}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedNode.examples && selectedNode.examples.length > 0 && (
                <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
                  <h3 className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    {lang === "en" ? "Sample Exam Questions (Click to Practice)" : "Câu hỏi đề thi tiêu biểu (Bấm để làm ngay)"}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.examples.map((ex) => (
                      <Link
                        key={ex}
                        href={`/practice?q=${encodeURIComponent(ex)}`}
                        className="rounded-md border border-indigo-200 bg-indigo-50/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-600 hover:text-white dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
                      >
                        {ex}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
