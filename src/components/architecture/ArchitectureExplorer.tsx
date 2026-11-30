"use client";

import "@xyflow/react/dist/style.css";
import { useEffect, useMemo, useState } from "react";
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { Layers, MousePointerClick } from "lucide-react";
import {
  architectures,
  coreArchitectureIds,
  getArchitecture,
  type ArchNode,
  type NodeKind,
} from "@/data/architectures";
import { EvidenceBadge, TechBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const kindStyle: Record<NodeKind, string> = {
  source: "border-sky-400/50 bg-sky-500/10",
  storage: "border-indigo-400/50 bg-indigo-500/10",
  stream: "border-violet-400/50 bg-violet-500/10",
  compute: "border-cyan-400/50 bg-cyan-500/10",
  bronze: "border-amber-600/60 bg-amber-600/15",
  silver: "border-slate-400/60 bg-slate-400/15",
  gold: "border-yellow-500/60 bg-yellow-500/15",
  serve: "border-emerald-400/50 bg-emerald-500/10",
  ml: "border-pink-400/50 bg-pink-500/10",
  ui: "border-teal-400/50 bg-teal-500/10",
};

type FlowNodeData = {
  archNode: ArchNode;
  selected: boolean;
};

function ArchFlowNode({ data }: NodeProps<Node<FlowNodeData>>) {
  const { archNode, selected } = data;
  return (
    <div
      className={cn(
        "min-w-[175px] max-w-[205px] rounded-xl border px-3.5 py-2.5 text-left shadow-md transition-all",
        kindStyle[archNode.kind],
        selected ? "ring-2 ring-accent ring-offset-2 ring-offset-bg" : "hover:border-line-strong"
      )}
    >
      <Handle type="target" position={Position.Left} className="!h-2 !w-2 !border-0 !bg-accent" />
      <p className="text-xs font-semibold text-fg">{archNode.label}</p>
      {archNode.sub && <p className="mt-0.5 truncate font-mono text-[10px] text-muted">{archNode.sub}</p>}
      <Handle type="source" position={Position.Right} className="!h-2 !w-2 !border-0 !bg-accent" />
    </div>
  );
}

const nodeTypes = { archNode: ArchFlowNode };

export function ArchitectureExplorer({
  initialId = "ecommerce",
  showTabs = true,
  heightClass = "h-[420px]",
}: {
  initialId?: string;
  showTabs?: boolean;
  heightClass?: string;
}) {
  const [activeId, setActiveId] = useState(initialId);
  const arch = useMemo(() => getArchitecture(activeId) ?? architectures[0], [activeId]);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(arch.nodes[0]?.id ?? "");

  useEffect(() => {
    setSelectedNodeId(arch.nodes[0]?.id ?? "");
  }, [arch]);

  const selectedNode = useMemo(
    () => arch.nodes.find((n) => n.id === selectedNodeId) ?? arch.nodes[0],
    [arch, selectedNodeId]
  );

  const flowNodes: Node<FlowNodeData>[] = useMemo(
    () =>
      arch.nodes.map((n) => ({
        id: n.id,
        type: "archNode",
        position: { x: n.x, y: n.y },
        data: { archNode: n, selected: n.id === selectedNode?.id },
      })),
    [arch, selectedNode]
  );

  const flowEdges: Edge[] = useMemo(
    () =>
      arch.edges.map((e, i) => ({
        id: `${e.from}-${e.to}-${i}`,
        source: e.from,
        target: e.to,
        label: e.label,
        animated: !e.dashed,
        style: {
          stroke: e.dashed ? "var(--muted)" : "var(--accent)",
          strokeWidth: 1.75,
          strokeDasharray: e.dashed ? "5 5" : undefined,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: e.dashed ? "var(--muted)" : "var(--accent)",
        },
      })),
    [arch]
  );

  const coreArchs = architectures.filter((a) => coreArchitectureIds.includes(a.id));

  return (
    <div className="space-y-5">
      {showTabs && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Architecture diagrams">
          {coreArchs.map((a) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={arch.id === a.id}
              onClick={() => setActiveId(a.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                arch.id === a.id
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-line bg-bg-2/70 text-muted hover:text-fg"
              )}
            >
              {a.title}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <div>
              <h3 className="text-sm font-semibold text-fg">{arch.title}</h3>
              <p className="text-xs text-muted">{arch.description}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
              <MousePointerClick size={13} /> Click a node
            </span>
          </div>

          <div className={cn("w-full bg-bg/60", heightClass)}>
            <ReactFlow
              key={arch.id}
              nodes={flowNodes}
              edges={flowEdges}
              nodeTypes={nodeTypes}
              onNodeClick={(_, node) => setSelectedNodeId(node.id)}
              fitView
              fitViewOptions={{ padding: 0.25 }}
              nodesDraggable={false}
              nodesConnectable={false}
              proOptions={{ hideAttribution: true }}
            >
              <Background gap={22} size={1} color="var(--line)" />
              <Controls showInteractive={false} />
            </ReactFlow>
          </div>
        </div>

        {/* Component Inspector */}
        {selectedNode && (
          <aside className="card flex flex-col justify-between p-5 sm:p-6" aria-live="polite">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <Layers size={14} /> Component Inspector
                </span>
                <EvidenceBadge level={selectedNode.status} />
              </div>

              <h4 className="mt-4 text-lg font-semibold text-fg">{selectedNode.label}</h4>
              {selectedNode.sub && (
                <p className="font-mono text-xs text-muted">{selectedNode.sub}</p>
              )}

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">Purpose</dt>
                  <dd className="mt-1 text-fg/90">{selectedNode.purpose}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">Input data</dt>
                  <dd className="mt-1 text-muted">{selectedNode.input}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">Output data</dt>
                  <dd className="mt-1 text-muted">{selectedNode.output}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">Role in architecture</dt>
                  <dd className="mt-1 text-muted">{selectedNode.role}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-line pt-4">
              <p className="mb-2 font-mono text-[11px] tracking-wider text-muted uppercase">Technologies</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.tech.map((t) => (
                  <TechBadge key={t} name={t} />
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
