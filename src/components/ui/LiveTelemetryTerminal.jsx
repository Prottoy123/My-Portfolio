import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap } from 'lucide-react';

const ENDPOINT_PRESETS = [
  {
    id: 'health',
    label: 'GET /health',
    method: 'GET',
    path: '/api/v1/health',
    status: '200 OK',
    latency: 8,
    tone: 'emerald',
  },
  {
    id: 'cache',
    label: 'REDIS /cache',
    method: 'HIT',
    path: 'redis:triage:v2',
    status: '3ms HIT',
    latency: 3,
    tone: 'cyan',
  },
  {
    id: 'lock',
    label: 'PG /lock-seat',
    method: 'SQL',
    path: 'SELECT ... FOR UPDATE',
    status: 'ACQUIRED',
    latency: 14,
    tone: 'primary',
  },
  {
    id: 'ws',
    label: 'WS /queue',
    method: 'WSS',
    path: '/socket.io/live',
    status: 'EMITTED',
    latency: 6,
    tone: 'secondary',
  },
];

const INITIAL_LOGS = [
  {
    id: 1,
    method: 'BOOT',
    path: 'postgres + mongoose',
    status: 'CONNECTED',
    latency: 18,
    tone: 'primary',
  },
  {
    id: 2,
    method: 'INIT',
    path: 'upstash-redis:cache',
    status: 'READY',
    latency: 4,
    tone: 'cyan',
  },
  {
    id: 3,
    method: 'GET',
    path: '/api/v1/health',
    status: '200 OK',
    latency: 9,
    tone: 'emerald',
  },
  {
    id: 4,
    method: 'POST',
    path: '/api/v1/orders',
    status: '201 OK',
    latency: 24,
    tone: 'secondary',
  },
];

const TONE_CLASSES = {
  emerald: {
    badge: 'text-emerald-300 bg-emerald-500/12 border-emerald-400/25',
    method: 'text-emerald-400',
    bar: 'bg-emerald-400',
  },
  cyan: {
    badge: 'text-cyan-300 bg-cyan-500/12 border-cyan-400/25',
    method: 'text-cyan-400',
    bar: 'bg-cyan-400',
  },
  primary: {
    badge: 'text-indigo-300 bg-primary/15 border-primary/30',
    method: 'text-primary',
    bar: 'bg-primary',
  },
  secondary: {
    badge: 'text-pink-300 bg-secondary/15 border-secondary/30',
    method: 'text-secondary',
    bar: 'bg-secondary',
  },
};

/**
 * Lightweight, zero-layout-thrash interactive backend telemetry simulator.
 */
const LiveTelemetryTerminal = () => {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [pulseCount, setPulseCount] = useState(0);
  const [activePreset, setActivePreset] = useState(null);
  const nextIdRef = useRef(INITIAL_LOGS.length + 1);
  const autoIndexRef = useRef(0);

  const pushLog = (preset, jitter = 0) => {
    const id = nextIdRef.current++;
    const latency = Math.max(2, preset.latency + jitter);
    setLogs((prev) => [
      ...prev.slice(-3),
      {
        id,
        method: preset.method,
        path: preset.path,
        status: preset.status,
        latency,
        tone: preset.tone,
      },
    ]);
    setPulseCount((c) => c + 1);
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const preset = ENDPOINT_PRESETS[autoIndexRef.current % ENDPOINT_PRESETS.length];
      autoIndexRef.current += 1;
      const jitter = (autoIndexRef.current % 5) - 2;
      pushLog(preset, jitter);
    }, 3600);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleTrigger = (preset) => {
    setActivePreset(preset.id);
    const jitter = (nextIdRef.current % 5) - 2;
    pushLog(preset, jitter);
    window.setTimeout(() => {
      setActivePreset((curr) => (curr === preset.id ? null : curr));
    }, 300);
  };

  const lastLatency = logs[logs.length - 1]?.latency ?? 9;

  return (
    <div className="glass rounded-2xl overflow-hidden font-mono text-xs sm:text-[13px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)] border border-white/10 pt-14 relative z-10 w-full">
      {/* Header bar (zero backdrop-blur to avoid nested compositing layers) */}
      <div className="absolute top-0 left-0 right-0 px-4 py-2.5 bg-surface-elevated flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
          </div>
          <span className="text-slate-400 text-[11px] tracking-wide">server_monitor.sh</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-end gap-0.5 h-3.5" aria-hidden="true">
            {logs.map((item) => {
              const barHeight = Math.min(100, Math.max(28, item.latency * 3.5));
              const tone = TONE_CLASSES[item.tone]?.bar ?? 'bg-primary';
              return (
                <span
                  key={item.id}
                  style={{ height: `${barHeight}%` }}
                  className={`w-1 rounded-t-sm opacity-85 transition-[height] duration-300 ${tone}`}
                />
              );
            })}
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            :4000 · {lastLatency}ms
          </span>
        </div>
      </div>

      {/* Live Request Stream (GPU transform-only enter, no layout measurements) */}
      <div className="p-4 sm:p-5 bg-background/75 space-y-2.5 min-h-[168px] flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-500 pb-1 border-b border-white/5">
            <span className="flex items-center gap-1.5">
              <Activity size={12} className="text-accent" />
              <span>yarn run start:prod</span>
            </span>
            <span>events: #{pulseCount + 4}</span>
          </div>

          {logs.map((entry) => {
            const style = TONE_CLASSES[entry.tone] ?? TONE_CLASSES.primary;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex items-center justify-between gap-2 py-1 px-2 rounded-lg bg-white/[0.025] border border-white/[0.04]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`font-bold shrink-0 text-[11px] ${style.method}`}>
                    {entry.method}
                  </span>
                  <span className="text-slate-200 truncate text-[11px] sm:text-xs">
                    {entry.path}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-500 text-[10px] hidden sm:inline">
                    {entry.latency}ms
                  </span>
                  <span className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold ${style.badge}`}>
                    {entry.status}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Endpoint Dispatch Bar */}
        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <Zap size={11} className="text-accent" /> Simulate:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {ENDPOINT_PRESETS.map((preset) => {
              const isTriggered = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleTrigger(preset)}
                  className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-all duration-150 active:scale-95 cursor-pointer ${
                    isTriggered
                      ? 'bg-accent/20 text-accent border-accent/50 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                      : 'bg-surface-elevated text-slate-300 border-white/10 hover:border-primary/50 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTelemetryTerminal;
