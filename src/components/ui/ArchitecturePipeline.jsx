import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, ShieldCheck, Zap, Database, Radio, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SpotlightCard from './SpotlightCard';

const PIPELINE_NODES = [
  {
    id: 'client',
    label: 'Client SPA',
    stack: 'React · Redux Toolkit',
    latency: '~12ms render',
    icon: Monitor,
    accent: 'text-cyan-300',
    ring: 'border-cyan-400/40 bg-cyan-400/10',
    project: 'MegaBlogAPP & GroFresh',
    summary:
      'Responsive component architectures with optimistic state updates, Redux Toolkit global caching, and smooth route transitions.',
    snippet: 'dispatch(syncCartState({ optimistic: true }))',
  },
  {
    id: 'gateway',
    label: 'API & Auth',
    stack: 'Node · NestJS · JWT',
    latency: '~18ms auth',
    icon: ShieldCheck,
    accent: 'text-indigo-300',
    ring: 'border-primary/45 bg-primary/15',
    project: 'EchoGPT & NexaCommand',
    summary:
      'Dual-token JWT guards, multi-tenant Role-Based Access Control (RBAC), AES-256-GCM key vaulting, and clean RESTful routing.',
    snippet: 'guard.verifyTenant({ role: "ADMIN", cipher: "AES-256-GCM" })',
  },
  {
    id: 'cache',
    label: 'Cache & Lock',
    stack: 'Upstash Redis',
    latency: '~3ms hit',
    icon: Zap,
    accent: 'text-pink-300',
    ring: 'border-secondary/45 bg-secondary/15',
    project: 'HealthBridge & NexaCommand',
    summary:
      'Cache-Aside read optimization to cut API latency alongside distributed Redis locks to eliminate concurrent race conditions.',
    snippet: 'await redis.set("lock:slot:42", token, { NX: true, PX: 5000 })',
  },
  {
    id: 'database',
    label: 'Data Core',
    stack: 'PostgreSQL · MongoDB',
    latency: '~14ms TX',
    icon: Database,
    accent: 'text-sky-300',
    ring: 'border-sky-400/45 bg-sky-400/15',
    project: 'Dhaka Tesla Pool',
    summary:
      'Row-level transactional locking (SELECT ... FOR UPDATE) in PostgreSQL with Prisma plus schema-tuned MongoDB aggregations.',
    snippet: 'SELECT * FROM seats WHERE ride_id = $1 FOR UPDATE;',
  },
  {
    id: 'realtime',
    label: 'Realtime & AI',
    stack: 'Socket.io · SSE · Gemini',
    latency: 'Streaming',
    icon: Radio,
    accent: 'text-emerald-300',
    ring: 'border-emerald-400/45 bg-emerald-400/15',
    project: 'HealthBridge & EchoGPT',
    summary:
      'Bidirectional WebSockets for live hospital queues, Server-Sent Events for AI token streaming, and Gemini Vision triage pipelines.',
    snippet: 'io.to(roomId).emit("queue:update", { position, eta })',
  },
];

/**
 * Interactive system-architecture request pipeline displaying live animated
 * packet flow across frontend, auth, caching, database, and realtime layers.
 */
const ArchitecturePipeline = () => {
  const [selectedId, setSelectedId] = useState('cache');
  const activeNode = PIPELINE_NODES.find((node) => node.id === selectedId) ?? PIPELINE_NODES[0];

  return (
    <section className="max-w-7xl mx-auto px-6 w-full">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-mono uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Interactive System Flow
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          How Requests <span className="text-gradient">Travel My Stack</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
          Click any architectural stage below to inspect the production patterns powering my backend and full-stack systems.
        </p>
      </motion.div>

      <SpotlightCard className="p-6 md:p-10 rounded-3xl" spotlightColor="rgba(34, 211, 238, 0.12)" hoverLift={false}>
        {/* Interactive Node Chain */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 mb-8">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-[2px] -translate-y-1/2 bg-white/10 overflow-hidden pointer-events-none"
          >
            <motion.div
              animate={{ x: ['-30%', '130%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
              className="w-1/3 h-full bg-gradient-to-r from-transparent via-accent to-transparent will-change-transform"
            />
          </div>

          {PIPELINE_NODES.map((node, index) => {
            const Icon = node.icon;
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`relative z-10 text-left p-4 rounded-2xl border transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                  isSelected
                    ? 'bg-surface-elevated border-accent/45 shadow-[0_10px_26px_-12px_rgba(34,211,238,0.3)]'
                    : 'bg-background/75 border-white/8 hover:border-white/20'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="pipeline-active-ring"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-2xl border border-accent/60 pointer-events-none"
                  />
                )}

                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${node.ring} ${node.accent}`}>
                    <Icon size={18} />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">0{index + 1}</span>
                </div>

                <div className="font-display font-bold text-sm text-slate-100 mb-0.5">
                  {node.label}
                </div>
                <div className="font-mono text-[11px] text-slate-400 truncate">{node.stack}</div>
              </button>
            );
          })}
        </div>

        {/* Active Node Inspector */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="rounded-2xl bg-background/80 border border-white/10 p-5 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${activeNode.ring} ${activeNode.accent}`}>
                  {activeNode.stack}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Target: <strong className="text-slate-200">{activeNode.latency}</strong>
                </span>
                <span className="text-xs font-mono text-slate-500">·</span>
                <span className="text-xs text-slate-400">
                  Applied in <span className="text-slate-200 font-medium">{activeNode.project}</span>
                </span>
              </div>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {activeNode.summary}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <code className="px-3.5 py-2.5 rounded-xl bg-surface border border-white/10 font-mono text-xs text-cyan-300 max-w-full overflow-x-auto">
                $ {activeNode.snippet}
              </code>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-cyan-200 transition-colors"
              >
                Explore Case Studies <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </section>
  );
};

export default ArchitecturePipeline;
