"use client";

import { motion } from "framer-motion";
import { Briefcase, Send, TrendingUp, CheckCircle2, Zap } from "lucide-react";

const activity = [
  { company: "Razorpay", role: "Senior Engineer", time: "2m ago" },
  { company: "Swiggy", role: "Product Manager", time: "5m ago" },
  { company: "Flipkart", role: "Data Scientist", time: "8m ago" },
];

export function HeroDashboard() {
  return (
    <div className="relative w-full max-w-md lg:max-w-none">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="absolute -top-3 right-4 z-10 flex items-center gap-2 rounded-xl border border-border bg-surface/90 px-3 py-2 shadow-lg backdrop-blur-md sm:right-8"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15">
          <Briefcase className="h-3.5 w-3.5 text-primary" />
        </div>
        <div>
          <p className="text-[10px] text-secondary">New matches</p>
          <p className="text-xs font-semibold text-heading">24 jobs found</p>
        </div>
      </motion.div>

      <div className="card-elevated glow-sm overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <div className="flex flex-1 items-center justify-center">
            <span className="rounded-md bg-surface/80 px-3 py-0.5 text-[11px] text-secondary">
              letitapply — dashboard
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-sm font-medium text-heading">Automation</p>
            <p className="text-xs text-secondary">Monitoring 6 role filters</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-primary" />
            <span className="text-xs font-medium text-primary">Live</span>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-border border-b border-border bg-surface/30">
          {[
            { label: "Today", value: "47", icon: Send },
            { label: "This week", value: "312", icon: TrendingUp },
            { label: "Interviews", value: "5", icon: CheckCircle2 },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-4">
              <stat.icon className="mb-2 h-4 w-4 text-primary/70" />
              <p className="text-xl font-semibold tabular-nums text-heading">
                {stat.value}
              </p>
              <p className="text-[11px] text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-medium text-secondary">Recent applications</p>
            <span className="text-[11px] text-primary">View all</span>
          </div>
          <div className="space-y-2">
            {activity.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.12 }}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                    {item.company[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-heading">
                      {item.role}
                    </p>
                    <p className="truncate text-xs text-secondary">{item.company}</p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                    Applied
                  </span>
                  <p className="mt-0.5 text-[10px] text-secondary">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="border-t border-border bg-surface/20 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Zap className="h-4 w-4 shrink-0 text-primary" />
            <div className="flex-1">
              <div className="mb-1 flex justify-between text-[11px]">
                <span className="text-secondary">Auto-apply engine</span>
                <span className="font-medium text-primary">78%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-border">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: 0 }}
                  animate={{ width: "78%" }}
                  transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
