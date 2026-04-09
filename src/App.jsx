import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Thermometer,
  Snowflake,
  FlaskConical,
  Search,
  BellRing,
  Activity,
  ShieldCheck,
  Database,
  MessageSquare,
  X
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  BarChart,
  Bar,
  Cell
} from "recharts";

const dashboardConfig = {
  siteName: "Astellas CTU Performance Dashboard",
  refreshLabel: "Connected-ready prototype | mock data now, historian/API later",
  scoring: {
    healthyMax: 29,
    watchMax: 64,
  },
};

const mockCtus = [
  {
    id: "RF-20102",
    name: "2–8°C Refrigerator RF-20102",
    type: "Refrigerator",
    area: "QC Lab A",
    operatingRange: { low: 2, high: 8 },
    setpoint: 5,
    currentTemp: 5.4,
    currentHumidity: null,
    percentInRange365: 99.1,
    avg12mo: 5.2,
    std12mo: 0.72,
    slope: 0.18,
    seasonalEffect: "Moderate",
    activeAlarms365: 2,
    probes: [
      { id: "P1", label: "Top Left" },
      { id: "P2", label: "Center" },
      { id: "P3", label: "Bottom Right" },
    ],
    series: [
      { period: "2025 Q1", avg: 4.8, std: 0.41, inRange: 99.8 },
      { period: "2025 Q2", avg: 4.9, std: 0.44, inRange: 99.9 },
      { period: "2025 Q3", avg: 5.1, std: 0.53, inRange: 99.5 },
      { period: "2025 Q4", avg: 5.3, std: 0.65, inRange: 99.0 },
      { period: "2026 Q1", avg: 5.5, std: 0.79, inRange: 98.6 },
    ],
    probeSeries: {
      P1: [
        { period: "2025 Q1", avg: 4.6, std: 0.38 },
        { period: "2025 Q2", avg: 4.8, std: 0.43 },
        { period: "2025 Q3", avg: 4.9, std: 0.49 },
        { period: "2025 Q4", avg: 5.2, std: 0.62 },
        { period: "2026 Q1", avg: 5.4, std: 0.75 },
      ],
      P2: [
        { period: "2025 Q1", avg: 4.9, std: 0.42 },
        { period: "2025 Q2", avg: 5.0, std: 0.45 },
        { period: "2025 Q3", avg: 5.2, std: 0.52 },
        { period: "2025 Q4", avg: 5.3, std: 0.66 },
        { period: "2026 Q1", avg: 5.5, std: 0.78 },
      ],
      P3: [
        { period: "2025 Q1", avg: 4.8, std: 0.43 },
        { period: "2025 Q2", avg: 4.9, std: 0.45 },
        { period: "2025 Q3", avg: 5.1, std: 0.57 },
        { period: "2025 Q4", avg: 5.4, std: 0.68 },
        { period: "2026 Q1", avg: 5.6, std: 0.82 },
      ],
    },
    annotations: [
      { date: "2025-11-18", type: "Comment", text: "Door gasket replacement completed." },
      { date: "2025-12-12", type: "Power Event", text: "Brief facility outage; unit remained in range." },
      { date: "2026-02-02", type: "Review", text: "Warming trend noted across all probes. Continue watch status." },
    ],
    aiSummary: "The unit remains within the qualified range, but both average temperature and variability have drifted upward over five consecutive quarters. Because the trend is persistent across all probes and not explained by a single event, this unit should remain on watch and be prioritized for closer validation review.",
  },
  {
    id: "FZ-11000",
    name: "-80°C Freezer FZ-11000",
    type: "Ultra-Low Freezer",
    area: "Biostorage",
    operatingRange: { low: -85, high: -75 },
    setpoint: -80,
    currentTemp: -79.4,
    currentHumidity: null,
    percentInRange365: 99.9,
    avg12mo: -79.7,
    std12mo: 1.11,
    slope: 0.03,
    seasonalEffect: "Low",
    activeAlarms365: 0,
    probes: [
      { id: "P1", label: "Center" },
      { id: "P2", label: "Rear" },
    ],
    series: [
      { period: "2025 Q1", avg: -79.9, std: 1.02, inRange: 100 },
      { period: "2025 Q2", avg: -79.8, std: 1.06, inRange: 100 },
      { period: "2025 Q3", avg: -79.6, std: 1.08, inRange: 99.9 },
      { period: "2025 Q4", avg: -79.8, std: 1.19, inRange: 99.8 },
      { period: "2026 Q1", avg: -79.5, std: 1.18, inRange: 100 },
    ],
    probeSeries: {
      P1: [
        { period: "2025 Q1", avg: -79.8, std: 0.95 },
        { period: "2025 Q2", avg: -79.7, std: 0.98 },
        { period: "2025 Q3", avg: -79.6, std: 1.02 },
        { period: "2025 Q4", avg: -79.6, std: 1.15 },
        { period: "2026 Q1", avg: -79.4, std: 1.12 },
      ],
      P2: [
        { period: "2025 Q1", avg: -80.0, std: 1.09 },
        { period: "2025 Q2", avg: -79.9, std: 1.14 },
        { period: "2025 Q3", avg: -79.7, std: 1.11 },
        { period: "2025 Q4", avg: -80.0, std: 1.23 },
        { period: "2026 Q1", avg: -79.6, std: 1.25 },
      ],
    },
    annotations: [
      { date: "2025-08-15", type: "Defrost", text: "Scheduled defrost completed. Brief SD spike expected." },
    ],
    aiSummary: "Historical performance is stable. Average temperature remains close to setpoint, in-range time is excellent, and the observed variability is consistent with prior baseline behavior. No requalification signal is evident at this time.",
  },
  {
    id: "INC-11007",
    name: "32°C Incubator INC-11007",
    type: "Incubator",
    area: "Micro Lab",
    operatingRange: { low: 30, high: 34 },
    setpoint: 32,
    currentTemp: 33.8,
    currentHumidity: 61,
    percentInRange365: 96.7,
    avg12mo: 33.1,
    std12mo: 0.91,
    slope: 0.46,
    seasonalEffect: "High",
    activeAlarms365: 7,
    probes: [
      { id: "P1", label: "Left Shelf" },
      { id: "P2", label: "Center" },
      { id: "P3", label: "Right Shelf" },
      { id: "H1", label: "Humidity" },
    ],
    series: [
      { period: "2025 Q1", avg: 32.1, std: 0.31, inRange: 99.4 },
      { period: "2025 Q2", avg: 32.2, std: 0.34, inRange: 99.1 },
      { period: "2025 Q3", avg: 32.5, std: 0.48, inRange: 98.4 },
      { period: "2025 Q4", avg: 32.9, std: 0.69, inRange: 97.3 },
      { period: "2026 Q1", avg: 33.4, std: 1.07, inRange: 94.8 },
    ],
    probeSeries: {
      P1: [
        { period: "2025 Q1", avg: 32.0, std: 0.28 },
        { period: "2025 Q2", avg: 32.1, std: 0.29 },
        { period: "2025 Q3", avg: 32.4, std: 0.42 },
        { period: "2025 Q4", avg: 32.8, std: 0.68 },
        { period: "2026 Q1", avg: 33.3, std: 1.01 },
      ],
      P2: [
        { period: "2025 Q1", avg: 32.1, std: 0.34 },
        { period: "2025 Q2", avg: 32.2, std: 0.36 },
        { period: "2025 Q3", avg: 32.5, std: 0.47 },
        { period: "2025 Q4", avg: 33.0, std: 0.72 },
        { period: "2026 Q1", avg: 33.5, std: 1.11 },
      ],
      P3: [
        { period: "2025 Q1", avg: 32.2, std: 0.30 },
        { period: "2025 Q2", avg: 32.3, std: 0.35 },
        { period: "2025 Q3", avg: 32.6, std: 0.55 },
        { period: "2025 Q4", avg: 33.0, std: 0.68 },
        { period: "2026 Q1", avg: 33.4, std: 1.09 },
      ],
      H1: [
        { period: "2025 Q1", avg: 57.1, std: 1.1 },
        { period: "2025 Q2", avg: 56.9, std: 1.4 },
        { period: "2025 Q3", avg: 58.3, std: 2.0 },
        { period: "2025 Q4", avg: 60.1, std: 2.7 },
        { period: "2026 Q1", avg: 61.4, std: 3.8 },
      ],
    },
    annotations: [
      { date: "2025-10-03", type: "Alarm", text: "Repeated warm alarms during heavy door access period." },
      { date: "2025-12-21", type: "Maintenance", text: "Heater control checked; no hardware issue identified." },
      { date: "2026-02-14", type: "Review", text: "Cross-probe warming trend and elevated alarm frequency support requalification review." },
    ],
    aiSummary: "This incubator shows a meaningful increase in both average temperature and standard deviation over the last year, with declining in-range performance and multiple alarms. Because the pattern is sustained across temperature probes and is accompanied by worsening humidity stability, the unit should be escalated for requalification assessment.",
  },
  {
    id: "RH-30014",
    name: "4°C Refrigerator/Humidity RH-30014",
    type: "Refrigerator + Humidity",
    area: "Stability",
    operatingRange: { low: 2, high: 8 },
    setpoint: 4,
    currentTemp: 4.1,
    currentHumidity: 48,
    percentInRange365: 99.6,
    avg12mo: 4.2,
    std12mo: 0.39,
    slope: 0.02,
    seasonalEffect: "Low",
    activeAlarms365: 1,
    probes: [
      { id: "T1", label: "Temperature" },
      { id: "H1", label: "Humidity" },
    ],
    series: [
      { period: "2025 Q1", avg: 4.1, std: 0.35, inRange: 99.8 },
      { period: "2025 Q2", avg: 4.2, std: 0.37, inRange: 99.7 },
      { period: "2025 Q3", avg: 4.3, std: 0.41, inRange: 99.4 },
      { period: "2025 Q4", avg: 4.2, std: 0.39, inRange: 99.6 },
      { period: "2026 Q1", avg: 4.2, std: 0.42, inRange: 99.4 },
    ],
    probeSeries: {
      T1: [
        { period: "2025 Q1", avg: 4.1, std: 0.35 },
        { period: "2025 Q2", avg: 4.2, std: 0.37 },
        { period: "2025 Q3", avg: 4.3, std: 0.41 },
        { period: "2025 Q4", avg: 4.2, std: 0.39 },
        { period: "2026 Q1", avg: 4.2, std: 0.42 },
      ],
      H1: [
        { period: "2025 Q1", avg: 47.8, std: 1.2 },
        { period: "2025 Q2", avg: 48.1, std: 1.4 },
        { period: "2025 Q3", avg: 48.4, std: 1.8 },
        { period: "2025 Q4", avg: 47.9, std: 1.3 },
        { period: "2026 Q1", avg: 48.0, std: 1.5 },
      ],
    },
    annotations: [],
    aiSummary: "The unit appears stable. Temperature is centered near setpoint, variation is low, and no meaningful year-over-year degradation signal is visible.",
  },
];

function scoreUnit(unit) {
  let score = 0;
  const latest = unit.series[unit.series.length - 1];
  const previous = unit.series[unit.series.length - 2] ?? latest;
  const avgDrift = Math.abs(latest.avg - unit.setpoint);
  const stdRise = Math.max(0, latest.std - previous.std);
  const inRangeLoss = Math.max(0, 99.5 - unit.percentInRange365);

  score += Math.min(avgDrift * 10, 25);
  score += Math.min(stdRise * 40, 20);
  score += Math.min(inRangeLoss * 8, 20);
  score += Math.min(unit.activeAlarms365 * 4, 20);
  score += Math.min(Math.abs(unit.slope) * 25, 15);

  return Math.round(score);
}

function classifyScore(score) {
  if (score <= dashboardConfig.scoring.healthyMax) return "Healthy";
  if (score <= dashboardConfig.scoring.watchMax) return "Watch";
  return "Requal";
}

function statusClass(status) {
  if (status === "Healthy") return "badge healthy";
  if (status === "Watch") return "badge watch";
  return "badge requal";
}

function typeIcon(type) {
  if (type.toLowerCase().includes("freezer")) return <Snowflake size={16} />;
  if (type.toLowerCase().includes("incubator")) return <FlaskConical size={16} />;
  return <Thermometer size={16} />;
}

function StatCard({ icon, label, value, helper }) {
  return (
    <div className="metric-card">
      <div className="metric-head">
        <span>{label}</span>
        {icon}
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-helper">{helper}</div>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedUnitId, setSelectedUnitId] = useState(mockCtus[0].id);
  const [selectedProbe, setSelectedProbe] = useState(mockCtus[0].probes[0].id);
  const [selectedTab, setSelectedTab] = useState("performance");
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filtered = useMemo(() => {
    return mockCtus.filter((u) => {
      const text = [u.id, u.name, u.area, u.type].join(" ").toLowerCase();
      const derivedStatus = classifyScore(scoreUnit(u));
      const matchSearch = text.includes(search.toLowerCase());
      const matchStatus = statusFilter === "All" || derivedStatus === statusFilter;
      const matchType = typeFilter === "All" || u.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    });
  }, [search, statusFilter, typeFilter]);

  const selected =
    filtered.find((u) => u.id === selectedUnitId) ||
    mockCtus.find((u) => u.id === selectedUnitId) ||
    mockCtus[0];

  const cards = {
    total: filtered.length,
    healthy: filtered.filter((u) => classifyScore(scoreUnit(u)) === "Healthy").length,
    watch: filtered.filter((u) => classifyScore(scoreUnit(u)) === "Watch").length,
    requal: filtered.filter((u) => classifyScore(scoreUnit(u)) === "Requal").length,
    avgInRange: filtered.length
      ? (filtered.reduce((sum, u) => sum + u.percentInRange365, 0) / filtered.length).toFixed(1)
      : "0.0",
  };

  const detailSeries = selected.series.map((row) => ({
    ...row,
    low: selected.operatingRange.low,
    high: selected.operatingRange.high,
    setpoint: selected.setpoint,
  }));

  const detailProbeSeries = selected.probeSeries[selectedProbe] || [];

  const types = [...new Set(mockCtus.map((u) => u.type))];

  return (
    <div className="page">
      <div className="container">
        <section className="hero card">
          <div className="hero-main">
            <div className="hero-topline">
              <ShieldCheck size={16} />
              <span>{dashboardConfig.refreshLabel}</span>
            </div>
            <h1>{dashboardConfig.siteName}</h1>
            <p>
              Internal decision-support dashboard for validation review. Designed to replace blanket periodic
              remapping with historian-driven trend evaluation using average temperature, variability,
              in-range performance, alarms, probe behavior, and annotated events.
            </p>
          </div>
          <div className="hero-actions">
            <button className="btn btn-primary">Connect Historian</button>
            <button className="btn btn-secondary">Export Review Pack</button>
          </div>
        </section>

        <section className="stats-grid">
          <StatCard icon={<Database size={16} />} label="CTUs in View" value={cards.total} helper="Filtered units" />
          <StatCard icon={<CheckCircle2 size={16} />} label="Healthy" value={cards.healthy} helper="No action suggested" />
          <StatCard icon={<AlertTriangle size={16} />} label="Watch" value={cards.watch} helper="Closer review suggested" />
          <StatCard icon={<BellRing size={16} />} label="Requal" value={cards.requal} helper="Escalate for assessment" />
          <StatCard icon={<Activity size={16} />} label="Avg % In Range" value={`${cards.avgInRange}%`} helper="Rolling 12 months" />
        </section>

        <section className="main-grid">
          <div className="left-column">
            <div className="card">
              <div className="section-head">
                <div>
                  <h2>Fleet Overview</h2>
                  <p>Score-driven ranking based on drift from setpoint, standard deviation changes, in-range performance, alarm burden, and trend slope.</p>
                </div>
              </div>

              <div className="filters">
                <div className="search-wrap">
                  <Search size={16} className="search-icon" />
                  <input
                    className="input"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search asset ID, type, area..."
                  />
                </div>

                <select className="input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="All">All statuses</option>
                  <option value="Healthy">Healthy</option>
                  <option value="Watch">Watch</option>
                  <option value="Requal">Requal</option>
                </select>

                <select className="input" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                  <option value="All">All types</option>
                  {types.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>CTU</th>
                      <th>Status</th>
                      <th>Score</th>
                      <th>% In Range</th>
                      <th>12-Mo Avg</th>
                      <th>12-Mo SD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered
                      .slice()
                      .sort((a, b) => scoreUnit(b) - scoreUnit(a))
                      .map((unit) => {
                        const score = scoreUnit(unit);
                        const derivedStatus = classifyScore(score);
                        return (
                          <tr
                            key={unit.id}
                            className="click-row"
                            onClick={() => {
                              setSelectedUnitId(unit.id);
                              setSelectedProbe(unit.probes[0].id);
                              setSelectedTab("performance");
                              setDetailsOpen(true);
                            }}
                          >
                            <td>
                              <div className="unit-main">
                                <div className="unit-name">
                                  {typeIcon(unit.type)}
                                  <span>{unit.name}</span>
                                </div>
                                <div className="unit-sub">{unit.id} • {unit.area}</div>
                              </div>
                            </td>
                            <td><span className={statusClass(derivedStatus)}>{derivedStatus}</span></td>
                            <td>{score}</td>
                            <td>{unit.percentInRange365}%</td>
                            <td>{unit.avg12mo}°</td>
                            <td>{unit.std12mo}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card">
              <div className="section-head">
                <div>
                  <h2>Annual Review Snapshot</h2>
                  <p>Example of the year-over-year review layer that validation would use instead of blanket remapping.</p>
                </div>
              </div>

              <div className="chart-box chart-large">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockCtus.map((u) => ({ name: u.id, score: scoreUnit(u), status: classifyScore(scoreUnit(u)) }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" radius={[10, 10, 0, 0]}>
                      {mockCtus.map((u, i) => {
                        const status = classifyScore(scoreUnit(u));
                        const fill =
                          status === "Healthy" ? "#16a34a" :
                          status === "Watch" ? "#d97706" :
                          "#e11d48";
                        return <Cell key={u.id + i} fill={fill} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="right-column">
            <div className="card">
              <div className="section-head">
                <div>
                  <h2>Historian Integration Blueprint</h2>
                  <p>Built to be wired into PI, Vaisala EMS exports, or a middleware API.</p>
                </div>
              </div>
              <div className="stack-block">
                <div className="soft-panel">
                  <strong>Expected input tables</strong>
                  <div>1. CTU master data</div>
                  <div>2. Probe/channel metadata</div>
                  <div>3. Raw time-series measurements</div>
                  <div>4. Alarm/event log</div>
                  <div>5. Validation comments / annotation log</div>
                </div>
                <div className="soft-panel">
                  <strong>Calculated outputs</strong>
                  <div>Rolling daily/weekly/monthly/quarterly averages</div>
                  <div>Standard deviation by unit and by probe</div>
                  <div>Percent time in qualified range</div>
                  <div>Trend slope and seasonality indicators</div>
                  <div>Suggested conclusion status + explanation</div>
                </div>
                <div className="soft-panel dashed">
                  <strong>Recommended stack</strong>
                  <div>SharePoint-hosted link to a small internal web app</div>
                  <div>Frontend: React</div>
                  <div>Backend: Python/FastAPI or Node API</div>
                  <div>Database/cache: SQL + historian connector</div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="section-head">
                <div>
                  <h2>Top Attention Units</h2>
                  <p>Fast validation triage based on score.</p>
                </div>
              </div>
              <div className="attention-list">
                {mockCtus
                  .slice()
                  .sort((a, b) => scoreUnit(b) - scoreUnit(a))
                  .map((unit) => {
                    const score = scoreUnit(unit);
                    const derivedStatus = classifyScore(score);
                    return (
                      <button
                        key={unit.id}
                        className="attention-item"
                        onClick={() => {
                          setSelectedUnitId(unit.id);
                          setSelectedProbe(unit.probes[0].id);
                          setSelectedTab("performance");
                          setDetailsOpen(true);
                        }}
                      >
                        <div>
                          <div className="attention-id">{unit.id}</div>
                          <div className="attention-sub">{unit.area}</div>
                        </div>
                        <div className="attention-right">
                          <span className={statusClass(derivedStatus)}>{derivedStatus}</span>
                          <span className="attention-score">{score}</span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {detailsOpen && (
        <div className="drawer-backdrop" onClick={() => setDetailsOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <h2>{selected.name}</h2>
                <p>
                  {selected.id} • {selected.area} • Qualified range {selected.operatingRange.low} to {selected.operatingRange.high}°C • Setpoint {selected.setpoint}°C
                </p>
              </div>
              <button className="icon-btn" onClick={() => setDetailsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="mini-metrics">
              <div className="mini-card">
                <span>Current Temp</span>
                <strong>{selected.currentTemp}°C</strong>
              </div>
              <div className="mini-card">
                <span>Current Humidity</span>
                <strong>{selected.currentHumidity !== null ? `${selected.currentHumidity}%` : "N/A"}</strong>
              </div>
              <div className="mini-card">
                <span>Rolling 12-mo SD</span>
                <strong>{selected.std12mo}</strong>
              </div>
              <div className="mini-card">
                <span>Alarm Count</span>
                <strong>{selected.activeAlarms365}</strong>
              </div>
            </div>

            <div className="tabs">
              <button className={selectedTab === "performance" ? "tab active" : "tab"} onClick={() => setSelectedTab("performance")}>Performance</button>
              <button className={selectedTab === "probes" ? "tab active" : "tab"} onClick={() => setSelectedTab("probes")}>Probes</button>
              <button className={selectedTab === "annotations" ? "tab active" : "tab"} onClick={() => setSelectedTab("annotations")}>Annotations</button>
              <button className={selectedTab === "ai" ? "tab active" : "tab"} onClick={() => setSelectedTab("ai")}>AI Summary</button>
            </div>

            {selectedTab === "performance" && (
              <div className="tab-panels">
                <div className="card inner-card">
                  <div className="section-head"><h3>Average Temperature vs Qualified Range</h3></div>
                  <div className="chart-box">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={detailSeries}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <ReferenceLine y={selected.operatingRange.low} strokeDasharray="4 4" label="Low" />
                        <ReferenceLine y={selected.operatingRange.high} strokeDasharray="4 4" label="High" />
                        <ReferenceLine y={selected.setpoint} strokeDasharray="4 4" label="Setpoint" />
                        <Line type="monotone" dataKey="avg" name="Average Temp" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="card inner-card">
                  <div className="section-head"><h3>Variability and In-Range Performance</h3></div>
                  <div className="chart-box">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={detailSeries}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Line yAxisId="left" type="monotone" dataKey="std" name="Std Dev" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4 }} />
                        <Line yAxisId="right" type="monotone" dataKey="inRange" name="% In Range" stroke="#059669" strokeWidth={3} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {selectedTab === "probes" && (
              <div className="tab-panels">
                <div className="probe-buttons">
                  {selected.probes.map((probe) => (
                    <button
                      key={probe.id}
                      className={selectedProbe === probe.id ? "probe-btn active" : "probe-btn"}
                      onClick={() => setSelectedProbe(probe.id)}
                    >
                      {probe.label}
                    </button>
                  ))}
                </div>

                <div className="card inner-card">
                  <div className="section-head">
                    <div>
                      <h3>Probe Trend</h3>
                      <p>Use this to compare all sensors instead of relying on only one point.</p>
                    </div>
                  </div>
                  <div className="chart-box">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={detailProbeSeries}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="avg" name="Average" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
                        <Line type="monotone" dataKey="std" name="Std Dev" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {selectedTab === "annotations" && (
              <div className="tab-panels">
                <div className="card inner-card">
                  <div className="section-head">
                    <div>
                      <h3>Event and Comment Timeline</h3>
                      <p>Supports context for spikes like shutdowns, power events, cleaning, and defrosts.</p>
                    </div>
                  </div>
                  <div className="annotation-list">
                    {selected.annotations.length === 0 && (
                      <div className="empty-state">No annotations yet.</div>
                    )}
                    {selected.annotations.map((note, i) => (
                      <div key={i} className="annotation-card">
                        <div className="annotation-top">
                          <span className="badge neutral">{note.type}</span>
                          <span className="annotation-date">{note.date}</span>
                        </div>
                        <div className="annotation-text">{note.text}</div>
                      </div>
                    ))}
                  </div>
                  <div className="soft-panel">
                    Future enhancement: add write-back comments from validation so reviewers can document reasons behind spikes directly in the dashboard.
                  </div>
                </div>
              </div>
            )}

            {selectedTab === "ai" && (
              <div className="tab-panels">
                <div className="card inner-card">
                  <div className="section-head">
                    <div className="ai-head"><MessageSquare size={16} /><h3>Suggested Validation Conclusion</h3></div>
                    <p>Human-reviewed only. This is an explainable recommendation, not an automatic GMP decision.</p>
                  </div>
                  <div className="ai-summary">{selected.aiSummary}</div>
                  <div className="decision-grid">
                    <div className="decision-card">
                      <span>Suggested Status</span>
                      <strong>{classifyScore(scoreUnit(selected))}</strong>
                    </div>
                    <div className="decision-card">
                      <span>Trend Slope</span>
                      <strong>{selected.slope}</strong>
                    </div>
                    <div className="decision-card">
                      <span>Seasonal Effect</span>
                      <strong>{selected.seasonalEffect}</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
