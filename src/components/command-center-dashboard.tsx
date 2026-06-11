"use client";

import React from "react";
import { RiBriefcaseLine, RiShieldCheckLine, RiSettings3Line, RiUserLine } from "@remixicon/react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  label: string;
  status: "mock" | "planned" | "development" | "integrated" | "production";
}

const StatusBadge = ({ label, status }: StatusBadgeProps) => {
  const statusMap = {
    mock: "bg-evreghen-status-mock-bg text-evreghen-status-mock-fg",
    planned: "bg-evreghen-status-planned-bg text-evreghen-status-planned-fg",
    development: "bg-evreghen-status-dev-bg text-evreghen-status-dev-fg",
    integrated: "bg-evreghen-status-int-bg text-evreghen-status-int-fg",
    production: "bg-evreghen-status-prod-bg text-evreghen-status-prod-fg",
  };

  return (
    <span className={cn(
      "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
      statusMap[status]
    )}>
      {label}
    </span>
  );
};

export default function CommandCenterDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-evreghen-on-background tracking-tight">
          Security Operations Overview
        </h1>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-evreghen-primary text-white text-xs font-bold rounded-sm hover:bg-evreghen-primary-strong transition-colors">
                Deploy Analysis
            </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Threats", value: "1,284", color: "text-evreghen-primary" },
          { label: "Active Incidents", value: "42", color: "text-evreghen-danger" },
          { label: "Blocked Attacks", value: "89.4k", color: "text-evreghen-success" },
          { label: "System Health", value: "98.2%", color: "text-evreghen-info" },
        ].map((metric, i) => (
          <div key={i} className="p-6 bg-white border border-evreghen-outline rounded-lg shadow-sm">
            <p className="text-xs font-semibold text-evreghen-on-surface-muted uppercase tracking-widest mb-1">
              {metric.label}
            </p>
            <p className={cn("text-3xl font-bold tracking-tight", metric.color)}>
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Threat Table */}
          <div className="bg-white border border-evreghen-outline rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-evreghen-outline bg-evreghen-surface/50">
              <h3 className="text-sm font-bold text-evreghen-on-background uppercase tracking-wider">
                Active Threat Feed
              </h3>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="bg-evreghen-primary/5 text-evreghen-primary-strong text-xs font-bold uppercase tracking-widest">
                <tr>
                  <th className="px-4 py-3">Endpoint</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Risk Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-evreghen-outline">
                {[
                  { endpoint: "192.168.1.42", category: "SQL Injection", status: "production", risk: "High" },
                  { endpoint: "10.0.0.115", category: "DDOS Attack", status: "integrated", risk: "Critical" },
                  { endpoint: "172.16.0.11", category: "Brute Force", status: "development", risk: "Medium" },
                  { endpoint: "endpoint-a.cloud", category: "XSS Payload", status: "mock", risk: "Low" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-evreghen-surface transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-evreghen-on-surface-muted">{row.endpoint}</td>
                    <td className="px-4 py-3 text-evreghen-on-surface-muted">{row.category}</td>
                    <td className="px-4 py-3">
                      <StatusBadge label={row.status} status={row.status as any} />
                    </td>
                    <td className="px-4 py-3 font-semibold text-evreghen-on-surface-muted">{row.risk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          {/* Telemetry Card */}
          <div className="bg-white border border-evreghen-outline rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-bold text-evreghen-on-background uppercase tracking-wider mb-4">
              System Telemetry
            </h3>
            <div className="space-y-4">
              {[
                { label: "CPU Load", progress: 45, color: "bg-evreghen-primary" },
                { label: "Memory Usage", progress: 72, color: "bg-evreghen-primary" },
                { label: "Network Latency", progress: 12, color: "bg-evreghen-primary" },
                { label: "Encryption Key Rate", progress: 88, color: "bg-evreghen-primary" },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-evreghen-on-surface-muted mb-1">
                    <span>{item.label}</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-evreghen-surface rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full opacity-60", item.color)} 
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
