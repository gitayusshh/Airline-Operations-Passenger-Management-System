import React, { useEffect, useMemo, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  Plane,
  LayoutDashboard,
  Users,
  Ticket,
  Armchair,
  ClipboardCheck,
  DoorOpen,
  AlertTriangle,
  Luggage,
  PlaneTakeoff,
  MapPin,
  Bell,
  CreditCard,
  Wallet,
  ChartNoAxesCombined,
  FileText,
  Activity,
  Headset,
  Settings,
  Search,
  LogOut,
  Menu,
  X,
  Plus,
  RefreshCw,
  Download,
  CheckCircle2,
  Clock3,
  Trash2,
  Edit3,
  Eye,
  LockKeyhole,
} from "lucide-react";
import { api, getError } from "./api";

const groups = [
  { title: "Overview", items: [["Dashboard", "/", LayoutDashboard]] },
  {
    title: "Operations",
    items: [
      ["Flights", "/flights", Plane],
      ["Passengers", "/passengers", Users],
      ["Bookings", "/bookings", Ticket],
      ["Seat Management", "/seats", Armchair],
      ["Airport Check-in", "/checkins", ClipboardCheck],
      ["Boarding", "/boarding", DoorOpen],
      ["Disruptions", "/disruptions", AlertTriangle],
      ["Rebookings", "/rebookings", RefreshCw],
      ["Baggage", "/baggage", Luggage],
    ],
  },
  {
    title: "Resources",
    items: [
      ["Aircraft", "/aircraft", PlaneTakeoff],
      ["Airports", "/airports", MapPin],
      ["Payments", "/payments", CreditCard],
      ["Refunds", "/refunds", Wallet],
    ],
  },
  {
    title: "Administration",
    items: [
      ["Notifications", "/notifications", Bell],
      ["Reports", "/reports", ChartNoAxesCombined],
      ["Audit Logs", "/audit-logs", Activity],
      ["Customer Support", "/support", Headset],
      ["Users & Roles", "/users", LockKeyhole],
      ["Profile Settings", "/profile", Settings],
    ],
  },
];
const configs = {
  flights: {
    title: "Flight Management",
    desc: "Manage schedules, aircraft assignments, gates and live flight status.",
    fields: [
      "flightNumber",
      "departureAirport",
      "arrivalAirport",
      "departureAt",
      "arrivalAt",
      "aircraftNumber",
      "totalSeats",
      "availableSeats",
      "terminal",
      "gate",
      "status",
    ],
    status: [
      "Scheduled",
      "Boarding",
      "Departed",
      "Delayed",
      "Cancelled",
      "Arrived",
    ],
  },
  passengers: {
    title: "Passenger Management",
    desc: "Passenger records, contact details and identification information.",
    fields: [
      "fullName",
      "email",
      "mobile",
      "dateOfBirth",
      "passportNumber",
      "gender",
      "address",
      "emergencyContact",
      "status",
    ],
    status: ["Active", "Inactive"],
  },
  bookings: {
    title: "Booking & Reservations",
    desc: "PNR-based reservations, passenger details, fares and booking lifecycle.",
    fields: [
      "pnr",
      "passengerName",
      "passengerEmail",
      "flightNumber",
      "passengers",
      "seatNumbers",
      "fare",
      "paymentStatus",
      "status",
    ],
    status: ["Pending", "Confirmed", "Cancelled", "Completed", "Refunded"],
  },
  seats: {
    title: "Seat Management",
    desc: "Track seat assignments and cabin availability by flight.",
    fields: [
      "flightNumber",
      "seatNumber",
      "class",
      "status",
      "passengerName",
      "pnr",
    ],
    status: ["Available", "Reserved", "Occupied"],
  },
  checkins: {
    title: "Airport Check-in",
    desc: "Verify passenger booking and manage digital check-in.",
    fields: [
      "pnr",
      "passengerName",
      "flightNumber",
      "seatNumber",
      "boardingGroup",
      "boardingTime",
      "identityVerified",
      "status",
    ],
    status: ["Not Checked In", "Checked In", "Boarding", "Boarded"],
  },
  boarding: {
    title: "Boarding Management",
    desc: "Validate boarding eligibility and record passenger boarding.",
    fields: [
      "pnr",
      "passengerName",
      "flightNumber",
      "gate",
      "boardingGroup",
      "status",
      "boardedAt",
    ],
    status: ["Ready", "Boarding", "Boarded", "No Show"],
  },
  disruptions: {
    title: "Flight Disruption Center",
    desc: "Record delays, cancellations, affected passengers and recovery actions.",
    fields: [
      "flightNumber",
      "disruptionType",
      "reason",
      "affectedPassengers",
      "status",
      "resolution",
    ],
    status: ["Open", "In Progress", "Resolved"],
  },
  rebookings: {
    title: "Passenger Rebookings",
    desc: "Track alternative-flight assignments and rebooking confirmation.",
    fields: [
      "originalPnr",
      "newPnr",
      "passengerName",
      "oldFlight",
      "newFlight",
      "status",
      "reason",
    ],
    status: ["Pending", "Confirmed", "Cancelled"],
  },
  baggage: {
    title: "Baggage Tracking",
    desc: "Register baggage tags and track handling, delivery and exceptions.",
    fields: [
      "tagId",
      "pnr",
      "passengerName",
      "weight",
      "type",
      "status",
      "lastLocation",
      "issueType",
      "description",
    ],
    status: [
      "Checked In",
      "Loaded",
      "In Transit",
      "Arrived",
      "Delivered",
      "Missing",
      "Delayed",
    ],
  },
  aircraft: {
    title: "Aircraft Management",
    desc: "Aircraft registration, capacity, configuration and maintenance status.",
    fields: [
      "registrationNumber",
      "model",
      "capacity",
      "seatConfiguration",
      "availability",
      "maintenanceStatus",
    ],
    status: ["Available", "Assigned", "Maintenance", "Unavailable"],
  },
  airports: {
    title: "Airport Management",
    desc: "Manage airport codes, terminals, gates and operational status.",
    fields: ["name", "code", "city", "country", "terminals", "gates", "status"],
    status: ["Active", "Inactive"],
  },
  payments: {
    title: "Payment Management",
    desc: "Simulated payment transactions and booking payment status.",
    fields: [
      "transactionId",
      "pnr",
      "amount",
      "method",
      "status",
      "paymentDate",
      "simulationResult",
    ],
    status: ["Pending", "Success", "Failed"],
  },
  refunds: {
    title: "Refund Management",
    desc: "Review simulated refund requests and track processing.",
    fields: [
      "refundId",
      "pnr",
      "amount",
      "reason",
      "status",
      "approvedBy",
      "processedAt",
    ],
    status: ["Pending", "Approved", "Rejected", "Processed"],
  },
  support: {
    title: "Customer Support",
    desc: "Manage passenger complaints, priorities, assignments and resolutions.",
    fields: [
      "ticketId",
      "passengerName",
      "email",
      "category",
      "priority",
      "assignedTo",
      "status",
      "description",
      "resolution",
      "internalNotes",
    ],
    status: ["Open", "In Progress", "Resolved", "Closed"],
  },
};
const titleCase = (s) =>
  s.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("airline_user") || "null"),
  );
  const [mobile, setMobile] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem("airline_token");
    localStorage.removeItem("airline_user");
    setUser(null);
    nav("/login");
  };
  useEffect(() => {
    if (user) {
      api
        .get("/auth/me")
        .then((r) => setUser(r.data.user))
        .catch(() => setUser(null));
    }
  }, []);
  if (!user)
    return (
      <Routes>
        <Route path="/login" element={<Auth onLogin={(u) => setUser(u)} />} />
        <Route
          path="/register"
          element={<Auth register onLogin={(u) => setUser(u)} />}
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  return (
    <div className="app-shell">
      <aside
        className={`sidebar ${collapsed ? "collapsed" : ""} ${mobile ? "mobile-open" : ""}`}
      >
        <div className="brand">
          <span className="brand-icon">
            <Plane size={21} />
          </span>
          {!collapsed && (
            <span>
              SKY<span className="brand-light">OPS</span>
              <small>OPERATIONS CENTER</small>
            </span>
          )}
          <button className="mobile-close" onClick={() => setMobile(false)}>
            <X />
          </button>
        </div>
        <div className="nav-scroll">
          {groups.map((g) => (
            <div className="nav-group" key={g.title}>
              <p>{!collapsed && g.title}</p>
              {g.items.map(([label, path, Icon]) => (
                <NavLink
                  onClick={() => setMobile(false)}
                  title={label}
                  key={path}
                  to={path}
                  end={path === "/"}
                  className={({ isActive }) =>
                    "nav-link " + (isActive ? "active" : "")
                  }
                >
                  <Icon size={18} />
                  {!collapsed && <span>{label}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </div>
        <div className="sidebar-bottom">
          <div className="user-mini">
            <div className="avatar">{user.name?.[0]?.toUpperCase()}</div>
            {!collapsed && (
              <div>
                <b>{user.name}</b>
                <small>{user.role}</small>
              </div>
            )}
          </div>
          <button className="logout" onClick={logout}>
            <LogOut size={17} />
            {!collapsed && "Sign out"}
          </button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-btn menu-btn"
            onClick={() => setMobile(!mobile)}
          >
            <Menu />
          </button>
          <button
            className="icon-btn collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
          >
            <Menu />
          </button>
          <div className="crumb">
            Operations <span>/</span> <b>Control Center</b>
          </div>
          <div className="top-actions">
            <span className="live-dot">System operational</span>
            <NavLink to="/notifications" className="icon-btn">
              <Bell size={19} />
            </NavLink>
            <div className="top-user">
              <div className="avatar">{user.name?.[0]?.toUpperCase()}</div>
              <div>
                <b>{user.name}</b>
                <small>{user.role}</small>
              </div>
            </div>
          </div>
        </header>
        <div className="page-wrap">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {Object.keys(configs).map((k) => (
              <Route
                key={k}
                path={"/" + k}
                element={<ResourcePage resource={k} />}
              />
            ))}
            <Route path="/reports" element={<Reports />} />
            <Route path="/audit-logs" element={<Audit />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/users" element={<UsersPage user={user} />} />
            <Route
              path="/profile"
              element={<Profile user={user} onUser={setUser} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
function Auth({ register = false, onLogin }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(false),
    [forgot, setForgot] = useState(false);
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const r = await api.post(
        register
          ? "/auth/register"
          : forgot
            ? "/auth/forgot-password"
            : "/auth/login",
        form,
      );
      if (register || !forgot) {
        localStorage.setItem("airline_token", r.data.token);
        localStorage.setItem("airline_user", JSON.stringify(r.data.user));
        onLogin(r.data.user);
        nav("/");
      } else
        setError(
          r.data.demoResetToken
            ? `Demo reset token: ${r.data.demoResetToken}`
            : r.data.message,
        );
    } catch (e) {
      setError(getError(e));
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="auth-brand">
          <Plane /> SKYOPS
        </div>
        <div>
          <span className="eyebrow">AIRLINE OPERATIONS PLATFORM</span>
          <h1>
            Every operation.
            <br />
            One control center.
          </h1>
          <p>
            Coordinate flights, passengers and airport operations with clarity
            and confidence.
          </p>
        </div>
        <div className="auth-foot">
          AIRLINE OPERATIONS & PASSENGER MANAGEMENT
        </div>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-card" onSubmit={submit}>
          <div className="auth-symbol">
            <Plane />
          </div>
          <span className="eyebrow">WELCOME TO SKYOPS</span>
          <h2>
            {forgot
              ? "Reset access"
              : register
                ? "Create your account"
                : "Sign in to your account"}
          </h2>
          <p className="muted">
            {forgot
              ? "Request a demo password reset token."
              : register
                ? "Create an Airport Staff account."
                : "Enter your credentials to continue."}
          </p>
          {register && (
            <Field
              label="Full name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              required
            />
          )}
          <Field
            label="Email address"
            type="email"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
            required
          />
          <Field
            label={forgot ? "" : "Password"}
            type="password"
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
            required={!forgot}
          />
          {error && <div className="alert">{error}</div>}
          <button className="primary-btn full" disabled={loading}>
            {loading
              ? "Please wait…"
              : forgot
                ? "Generate reset token"
                : register
                  ? "Create account"
                  : "Sign in"}
          </button>
          <div className="auth-links">
            {!register && !forgot && (
              <button type="button" onClick={() => setForgot(true)}>
                Forgot password?
              </button>
            )}
            {forgot && (
              <button type="button" onClick={() => setForgot(false)}>
                Back to sign in
              </button>
            )}
            <span>
              {register ? "Already registered?" : "New to SkyOps?"}{" "}
              <a href={register ? "/login" : "/register"}>
                {register ? "Sign in" : "Create account"}
              </a>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  options,
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {options ? (
        <select
          required={required}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Select {label}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          required={required}
          type={type}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Enter ${label.toLowerCase()}/>`}
        />
      )}
    </label>
  );
}
function Dashboard() {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/dashboard/summary")
      .then((r) => setData(r.data))
      .catch((e) => setError(getError(e)));
  }, []);
  const stats = data?.stats || {};
  const cards = [
    ["Total Flights", stats.flights, "blue", Plane],
    ["Total Passengers", stats.passengers, "purple", Users],
    ["Total Bookings", stats.bookings, "green", Ticket],
    ["Delayed Flights", stats.delayed, "orange", Clock3],
    ["Cancelled Flights", stats.cancelled, "red", AlertTriangle],
    ["Checked-in", stats.checkedIn, "teal", ClipboardCheck],
    ["Boarded Passengers", stats.boarded, "blue", DoorOpen],
    ["Pending Refunds", stats.pendingRefunds, "purple", Wallet],
    ["Missing Baggage", stats.missingBags, "orange", Luggage],
    ["Aircraft", stats.aircraft, "green", PlaneTakeoff],
    ["Airports", stats.airports, "teal", MapPin],
    ["Confirmed Bookings", stats.confirmed, "blue", CheckCircle2],
  ];
  return (
    <>
      <PageHeading
        eyebrow="OVERVIEW"
        title="Operations Dashboard"
        subtitle="Real-time overview of your airline operations."
      />
      <div className="date-chip">
        <span className="live-dot" /> Live operational data
      </div>
      {error && <div className="alert">{error}</div>}
      <div className="stats-grid">
        {cards.map(([name, val, color, Icon]) => (
          <div className="stat-card" key={name}>
            <div className={`stat-icon ${color}`}>
              <Icon size={19} />
            </div>
            <div>
              <p>{name}</p>
              <strong>{val ?? "—"}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>Flight status distribution</h3>
              <p>Current flight records by status</p>
            </div>
          </div>
          <StatusChart rows={data?.charts?.flightStatuses || []} />
        </div>
        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>Booking status</h3>
              <p>Reservation distribution</p>
            </div>
          </div>
          <StatusChart rows={data?.charts?.bookingStatuses || []} />
        </div>
      </div>
      <div className="panel quick-panel">
        <div className="panel-head">
          <div>
            <h3>Quick operations</h3>
            <p>Jump into frequently used workflows</p>
          </div>
        </div>
        <div className="quick-grid">
          {[
            ["Create flight", "/flights"],
            ["Register passenger", "/passengers"],
            ["New booking", "/bookings"],
            ["Process check-in", "/checkins"],
            ["Report disruption", "/disruptions"],
            ["Track baggage", "/baggage"],
          ].map(([t, p]) => (
            <NavLink to={p} key={p}>
              <Plus size={16} />
              {t}
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
function StatusChart({ rows }) {
  const total = rows.reduce((s, r) => s + r.count, 0);
  return (
    <div className="status-chart">
      {rows.length ? (
        rows.map((r) => (
          <div className="status-row" key={r._id}>
            <span>{r._id || "Unspecified"}</span>
            <div className="bar-track">
              <i style={{ width: `${total ? (100 * r.count) / total : 0}%` }} />
            </div>
            <b>{r.count}</b>
          </div>
        ))
      ) : (
        <Empty text="No records available yet" />
      )}
    </div>
  );
}
function PageHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
function ResourcePage({ resource }) {
  const cfg = configs[resource],
    [items, setItems] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [search, setSearch] = useState(""),
    [status, setStatus] = useState(""),
    [modal, setModal] = useState(false),
    [editing, setEditing] = useState(null),
    [form, setForm] = useState({}),
    [page, setPage] = useState(1),
    [total, setTotal] = useState(0),
    [busy, setBusy] = useState(false);
  const load = async () => {
    setLoading(true);
    try {
      const r = await api.get(`/${resource}`, {
        params: { search, status, page, limit: 12 },
      });
      setItems(r.data.items);
      setTotal(r.data.total);
    } catch (e) {
      setError(getError(e));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, [resource, search, status, page]);
  const open = (item = null) => {
    setEditing(item);
    setForm(item ? { ...item.data } : {});
    setModal(true);
  };
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (editing) await api.patch(`/${resource}/${editing._id}`, form);
      else await api.post(`/${resource}`, form);
      setModal(false);
      load();
    } catch (e) {
      setError(getError(e));
    } finally {
      setBusy(false);
    }
  };
  const remove = async (id) => {
    if (!confirm("Delete this record permanently?")) return;
    try {
      await api.delete(`/${resource}/${id}`);
      load();
    } catch (e) {
      setError(getError(e));
    }
  };
  const exportCSV = () => {
    const rows = [
      cfg.fields,
      ...items.map((i) => cfg.fields.map((f) => i.data?.[f] ?? "")),
    ];
    const csv = rows
      .map((r) =>
        r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `${resource}-page-${page}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <PageHeading
        eyebrow="OPERATIONS MODULE"
        title={cfg.title}
        subtitle={cfg.desc}
        action={
          <button className="primary-btn" onClick={() => open()}>
            <Plus size={17} /> Add new
          </button>
        }
      />
      {error && <div className="alert">{error}</div>}
      <div className="panel table-panel">
        <div className="toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              placeholder={`Search ${cfg.title.toLowerCase()}…`}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <select
            className="filter-select"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All statuses</option>
            {cfg.status?.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button className="secondary-btn" onClick={load}>
            <RefreshCw size={15} /> Refresh
          </button>
          <button className="secondary-btn" onClick={exportCSV}>
            <Download size={15} /> Export page
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {cfg.fields.slice(0, 6).map((f) => (
                  <th key={f}>{titleCase(f)}</th>
                ))}
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="empty-cell">
                    Loading records…
                  </td>
                </tr>
              ) : items.length ? (
                items.map((item) => (
                  <tr key={item._id}>
                    {cfg.fields.slice(0, 6).map((f) => (
                      <td key={f}>{String(item.data?.[f] ?? "—")}</td>
                    ))}
                    <td>
                      <span
                        className={`status-pill ${String(
                          item.data?.status || "pending",
                        )
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {item.data?.status || "—"}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button title="Edit" onClick={() => open(item)}>
                          <Edit3 size={15} />
                        </button>
                        <button title="Delete" onClick={() => remove(item._id)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8">
                    <Empty text="No records found. Add your first record to get started." />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>
            Showing {items.length} of {total} records
          </span>
          <div>
            <button
              className="secondary-btn small"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <span>Page {page}</span>
            <button
              className="secondary-btn small"
              disabled={page * 12 >= total}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && setModal(false)}
        >
          <form className="modal" onSubmit={save}>
            <div className="modal-head">
              <div>
                <h2>
                  {editing ? "Update" : "Create"}{" "}
                  {cfg.title
                    .replace(" Management", "")
                    .replace(" & Reservations", "")}
                </h2>
                <p>Enter the record information below.</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModal(false)}
              >
                <X />
              </button>
            </div>
            <div className="form-grid">
              {cfg.fields.map((f) => (
                <Field
                  key={f}
                  label={titleCase(f)}
                  value={form[f] ?? ""}
                  onChange={(v) =>
                    setForm({
                      ...form,
                      [f]:
                        [
                          "totalSeats",
                          "availableSeats",
                          "passengers",
                          "fare",
                          "weight",
                          "capacity",
                        ].includes(f) && v !== ""
                          ? Number(v)
                          : v,
                    })
                  }
                  type={
                    f.toLowerCase().includes("date") ||
                    f.endsWith("At") ||
                    f.endsWith("Time")
                      ? "text"
                      : "text"
                  }
                  options={f === "status" ? cfg.status : undefined}
                />
              ))}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>
              <button className="primary-btn" disabled={busy}>
                {busy ? "Saving…" : "Save record"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
function Reports() {
  return (
    <>
      <PageHeading
        eyebrow="INSIGHTS"
        title="Reports & Analytics"
        subtitle="Export operational records and review status summaries."
      />
      <div className="panel">
        <h3>Export operational data</h3>
        <p className="muted">
          Download CSV exports for the currently available records in each
          module.
        </p>
        <div className="report-grid">
          {Object.entries(configs).map(([key, c]) => (
            <button
              className="report-item"
              key={key}
              onClick={async () => {
                try {
                  const r = await api.get("/" + key, {
                    params: { limit: 100 },
                  });
                  const fields = c.fields;
                  const rows = [
                    fields,
                    ...r.data.items.map((i) =>
                      fields.map((f) => i.data?.[f] ?? ""),
                    ),
                  ];
                  const csv = rows
                    .map((row) =>
                      row
                        .map((x) => `"${String(x).replaceAll('"', '""')}"`)
                        .join(","),
                    )
                    .join("\n");
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(
                    new Blob([csv], { type: "text/csv" }),
                  );
                  a.download = `${key}-report.csv`;
                  a.click();
                } catch (e) {
                  alert(getError(e));
                }
              }}
            >
              <FileText size={19} />
              <span>{c.title}</span>
              <Download size={16} />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
function Audit() {
  const [items, setItems] = useState([]),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/admin/audit-logs")
      .then((r) => setItems(r.data.items))
      .catch((e) => setError(getError(e)));
  }, []);
  return (
    <>
      <PageHeading
        eyebrow="GOVERNANCE"
        title="Audit & Activity Logs"
        subtitle="Trace administrative and operational record changes."
      />
      <div className="panel table-panel">
        {error ? (
          <div className="alert">{error}</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Module</th>
                  <th>Record ID</th>
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i._id}>
                    <td>{new Date(i.createdAt).toLocaleString()}</td>
                    <td>{i.userName || "System"}</td>
                    <td>
                      <span className="status-pill">{i.action}</span>
                    </td>
                    <td>{i.resource}</td>
                    <td>{i.recordId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!items.length && <Empty text="No audit entries found." />}
          </div>
        )}
      </div>
    </>
  );
}
function Notifications() {
  const [items, setItems] = useState([]);
  const load = () =>
    api
      .get("/notifications")
      .then((r) => setItems(r.data.items))
      .catch(() => {});
  useEffect(() => {
    load();
  }, []);
  return (
    <>
      <PageHeading
        eyebrow="MESSAGES"
        title="Notification Center"
        subtitle="Booking, disruption and operational updates."
        action={
          <button className="secondary-btn" onClick={load}>
            <RefreshCw size={15} /> Refresh
          </button>
        }
      />
      <div className="notification-list">
        {items.map((n) => (
          <div className={`notification ${n.read ? "" : "unread"}`} key={n._id}>
            <div className="notification-icon">
              <Bell />
            </div>
            <div>
              <b>{n.title}</b>
              <p>{n.message}</p>
              <small>{new Date(n.createdAt).toLocaleString()}</small>
            </div>
            {!n.read && (
              <button
                className="secondary-btn small"
                onClick={() =>
                  api.patch(`/notifications/${n._id}/read`).then(load)
                }
              >
                Mark read
              </button>
            )}
          </div>
        ))}
        {!items.length && (
          <div className="panel">
            <Empty text="You are all caught up." />
          </div>
        )}
      </div>
    </>
  );
}
function UsersPage({ user }) {
  const [items, setItems] = useState([]),
    [error, setError] = useState("");
  const load = () =>
    api
      .get("/admin/users")
      .then((r) => setItems(r.data.items))
      .catch((e) => setError(getError(e)));
  useEffect(() => {
    load();
  }, []);
  if (user.role !== "Super Admin")
    return (
      <div className="alert">
        Only Super Admin can manage user accounts and roles.
      </div>
    );
  return (
    <>
      <PageHeading
        eyebrow="ACCESS CONTROL"
        title="Users & Roles"
        subtitle="Manage user activation and role assignments."
      />
      <div className="panel table-panel">
        {error && <div className="alert">{error}</div>}
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Account</th>
                <th>Update role</th>
              </tr>
            </thead>
            <tbody>
              {items.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>{u.active ? "Active" : "Inactive"}</td>
                  <td>
                    <select
                      value={u.role}
                      onChange={async (e) => {
                        await api.patch(`/admin/users/${u._id}`, {
                          role: e.target.value,
                        });
                        load();
                      }}
                    >
                      {[
                        "Super Admin",
                        "Operations Manager",
                        "Customer Service Agent",
                        "Airport Staff",
                      ].map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                    <button
                      className="text-btn"
                      onClick={async () => {
                        await api.patch(`/admin/users/${u._id}`, {
                          active: !u.active,
                        });
                        load();
                      }}
                    >
                      {u.active ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
function Profile({ user, onUser }) {
  const [name, setName] = useState(user.name),
    [currentPassword, setCurrent] = useState(""),
    [newPassword, setNew] = useState(""),
    [message, setMessage] = useState("");
  const save = async (e) => {
    e.preventDefault();
    try {
      const r = await api.patch("/auth/profile", { name });
      const u = { ...user, ...r.data.user };
      localStorage.setItem("airline_user", JSON.stringify(u));
      onUser(u);
      setMessage("Profile updated");
    } catch (e) {
      setMessage(getError(e));
    }
  };
  const password = async (e) => {
    e.preventDefault();
    try {
      const r = await api.patch("/auth/change-password", {
        currentPassword,
        newPassword,
      });
      setMessage(r.data.message);
      setCurrent("");
      setNew("");
    } catch (e) {
      setMessage(getError(e));
    }
  };
  return (
    <>
      <PageHeading
        eyebrow="ACCOUNT"
        title="Profile Settings"
        subtitle="Update your profile and account security."
      />
      {message && <div className="alert">{message}</div>}
      <div className="profile-grid">
        <form className="panel profile-card" onSubmit={save}>
          <h3>Personal information</h3>
          <Field label="Full name" value={name} onChange={setName} required />
          <Field label="Email address" value={user.email} onChange={() => {}} />
          <Field label="Role" value={user.role} onChange={() => {}} />
          <button className="primary-btn">Save profile</button>
        </form>
        <form className="panel profile-card" onSubmit={password}>
          <h3>Change password</h3>
          <Field
            label="Current password"
            type="password"
            value={currentPassword}
            onChange={setCurrent}
            required
          />
          <Field
            label="New password"
            type="password"
            value={newPassword}
            onChange={setNew}
            required
          />
          <button className="primary-btn">Update password</button>
        </form>
      </div>
    </>
  );
}
function Empty({ text }) {
  return (
    <div className="empty-state">
      <div>
        <Search size={22} />
      </div>
      <p>{text}</p>
    </div>
  );
}
export default App;
