"use client";

import { useEffect, useState } from "react";

const stats = [
  {
    title: "Total Inspections",
    change: "All submitted inspections",
    icon: "📋",
  },
  {
    title: "Pending Review",
    change: "Awaiting review",
    icon: "⏳",
  },
  {
    title: "Possible Violations",
    change: "Require action",
    icon: "⚠️",
  },
  {
    title: "Reports Generated",
    change: "Generated reports",
    icon: "📊",
  },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [inspections, setInspections] = useState<any[]>([]);

  const [statsData, setStatsData] = useState({
    totalInspections: 0,
    pendingReview: 0,
    possibleViolations: 0,
    reportsGenerated: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInspections = async () => {
      try {
        const response = await fetch("/api/inspections");

        const data = await response.json();

        if (data.success) {
          setInspections(data.inspections || []);

          setStatsData({
            totalInspections: data.stats?.totalInspections ?? data.inspections?.length ?? 0,
            pendingReview: data.stats?.pendingReview ?? 0,
            possibleViolations: data.stats?.possibleViolations ?? 0,
            reportsGenerated: data.stats?.reportsGenerated ?? 0,
          });
        }
      } catch (error) {
        console.error("Failed to load inspections:", error);
      } finally {
        setLoading(false);
      }
    };

    loadInspections();
  }, []);

  const getStatValue = (title: string) => {
    if (title === "Total Inspections") {
      return statsData.totalInspections;
    }

    if (title === "Pending Review") {
      return statsData.pendingReview;
    }

    if (title === "Possible Violations") {
      return statsData.possibleViolations;
    }

    return statsData.reportsGenerated;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-blue-950 text-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center border-b border-blue-900 px-6">
          <div>
            <p className="text-xs font-medium text-blue-200">
              GOVERNMENT OF INDIA
            </p>

            <h1 className="mt-1 text-lg font-bold">
              Legal Metrology
            </h1>
          </div>
        </div>

        <nav className="px-4 py-6">
          <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-wider text-blue-300">
            Main Menu
          </p>

          <div className="space-y-1">
            {[
              ["▦", "Dashboard"],
              ["＋", "New Inspection"],
              ["📋", "Inspections"],
              ["📦", "Products"],
              ["⚠", "Violations"],
              ["▤", "Reports"],
            ].map(([icon, label], index) => (
              <a
                key={label}
                href={
                  label === "New Inspection"
                    ? "/inspection/new"
                    : "#"
                }
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                  index === 0
                    ? "bg-blue-800 text-white"
                    : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <span className="w-5 text-center">{icon}</span>
                {label}
              </a>
            ))}
          </div>

          <p className="px-3 pb-3 pt-8 text-xs font-semibold uppercase tracking-wider text-blue-300">
            Management
          </p>

          <div className="space-y-1">
            <a
              href="#"
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-blue-100 hover:bg-blue-900"
            >
              <span className="w-5 text-center">👥</span>
              Review Queue
            </a>

            <a
              href="#"
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-blue-100 hover:bg-blue-900"
            >
              <span className="w-5 text-center">📈</span>
              Analytics
            </a>

            <a
              href="#"
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-blue-100 hover:bg-blue-900"
            >
              <span className="w-5 text-center">⚙</span>
              Settings
            </a>
          </div>
        </nav>

        <div className="absolute bottom-0 w-full border-t border-blue-900 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-blue-900 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-bold text-blue-950">
              IA
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                Inspector Account
              </p>

              <p className="text-xs text-blue-300">
                Legal Metrology Officer
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
          <div className="flex h-20 items-center justify-between px-5 sm:px-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg border border-slate-200 p-2 lg:hidden"
              >
                ☰
              </button>

              <div>
                <h2 className="text-xl font-bold text-blue-950">
                  Inspector Dashboard
                </h2>

                <p className="hidden text-sm text-slate-500 sm:block">
                  Legal Metrology Compliance System
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                🔔

                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              </button>

              <div className="hidden h-8 w-px bg-slate-200 sm:block" />

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-900">
                  IA
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-slate-800">
                    Inspector
                  </p>

                  <p className="text-xs text-slate-500">
                    Authorized Officer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          {/* Welcome */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-blue-700">
                Thursday, 27 August 2026
              </p>

              <h1 className="mt-1 text-2xl font-bold text-slate-900">
                Welcome back, Inspector
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Here is an overview of your inspection activity.
              </p>
            </div>

            <a
              href="/inspection/new"
              className="inline-flex items-center justify-center rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
            >
              + Start New Inspection
            </a>
          </div>

          {/* Statistics */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <p className="mt-2 text-3xl font-bold text-slate-900">
                      {getStatValue(stat.title)}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-xl">
                    {stat.icon}
                  </div>
                </div>

                <p className="mt-4 text-xs font-medium text-slate-500">
                  {stat.change}
                </p>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <section className="mt-8">
            <h2 className="mb-4 text-lg font-bold text-slate-900">
              Quick Actions
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["📷", "Start Inspection", "Capture product evidence"],
                ["🔍", "Search Products", "Find product records"],
                ["👥", "Review Queue", "View pending reviews"],
                ["📄", "Generate Report", "Create inspection report"],
              ].map(([icon, title, text]) => (
                <a
                  href={
                    title === "Start Inspection"
                      ? "/inspection/new"
                      : "#"
                  }
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
                >
                  <span className="text-2xl">{icon}</span>

                  <h3 className="mt-3 font-semibold text-slate-900">
                    {title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {text}
                  </p>
                </a>
              ))}
            </div>
          </section>

          {/* Recent inspections */}
          <section className="mt-8 rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-bold text-slate-900">
                  Recent Inspections
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Latest inspection activity
                </p>
              </div>

              <button className="text-sm font-semibold text-blue-700 hover:underline">
                View All →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">
                      Inspection ID
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Product
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Brand
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Date
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-10 text-center text-sm text-slate-500"
                      >
                        Loading inspections...
                      </td>
                    </tr>
                  ) : inspections.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-10 text-center text-sm text-slate-500"
                      >
                        No inspections found.
                      </td>
                    </tr>
                  ) : (
                    inspections.map((inspection) => (
                      <tr
                        key={inspection._id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4 text-sm font-semibold">
  <a
    href={`/inspection/${inspection._id}`}
    className="text-blue-700 hover:underline"
  >
    LM-
    {inspection._id.slice(-8).toUpperCase()}
  </a>
</td>

                        <td className="px-5 py-4 text-sm text-slate-700">
                          {inspection.productName || "—"}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {inspection.brand || "—"}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {inspection.createdAt
                            ? new Date(
                                inspection.createdAt
                              ).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              inspection.status === "submitted"
                                ? "bg-green-100 text-green-700"
                                : inspection.status === "draft"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {inspection.status === "submitted"
                              ? "Submitted"
                              : inspection.status === "draft"
                              ? "Draft"
                              : inspection.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Legal assessment notice */}
          <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex gap-3">
              <span className="text-xl">⚖️</span>

              <div>
                <h3 className="font-semibold text-amber-900">
                  Preliminary Assessment Notice
                </h3>

                <p className="mt-1 text-sm leading-6 text-amber-800">
                  Automated assessments are preliminary. Final legal
                  determination must be made by an authorized Legal Metrology
                  officer after reviewing the available evidence.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}