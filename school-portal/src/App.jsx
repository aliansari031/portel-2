import { useState } from "react";
 
const COLORS = {
  navy: "#0B1437",
  navyLight: "#132050",
  accent: "#4F8EF7",
  accentGold: "#F5A623",
  accentGreen: "#27AE60",
  accentRed: "#E74C3C",
  accentPurple: "#8B5CF6",
  surface: "#151F3E",
  surfaceLight: "#1E2D55",
  text: "#E8EDF8",
  textMuted: "#7B90C4",
  border: "#243060",
};
 
const style = (obj) => obj;
 
/* ─── MOCK DATA ─── */
const mockStudents = [
  { id: 1, name: "Ayesha Khan", roll: "1001", class: "10-A", fee: "unpaid", attendance: 82, marks: 74 },
  { id: 2, name: "Bilal Ahmed", roll: "1002", class: "10-A", fee: "paid", attendance: 95, marks: 88 },
  { id: 3, name: "Sara Malik", roll: "1003", class: "9-B", fee: "paid", attendance: 90, marks: 91 },
  { id: 4, name: "Omar Farooq", roll: "1004", class: "9-B", fee: "unpaid", attendance: 67, marks: 55 },
  { id: 5, name: "Hira Baig", roll: "1005", class: "10-A", fee: "paid", attendance: 98, marks: 96 },
];
 
const mockMessages = [
  { id: 1, sender: "Ms. Fatima", time: "9:00 AM", text: "Good morning class! Today we will cover Chapter 7 of Chemistry." },
  { id: 2, sender: "Ms. Fatima", time: "9:15 AM", text: "Please submit your assignments by Friday. No extensions will be given." },
  { id: 3, sender: "Ms. Fatima", time: "10:30 AM", text: "⚠️ Fee Warning: Some students have pending fees. Please submit before the due date." },
  { id: 4, sender: "Ms. Fatima", time: "11:00 AM", text: "Test on Monday covers: Chapters 5, 6, and 7. Bring your lab notes." },
];
 
const mockAttendance = [
  { date: "Apr 21", status: "present" },
  { date: "Apr 22", status: "present" },
  { date: "Apr 23", status: "absent" },
  { date: "Apr 17", status: "present" },
  { date: "Apr 16", status: "present" },
  { date: "Apr 15", status: "present" },
  { date: "Apr 14", status: "absent" },
];
 
const mockMarks = [
  { subject: "Mathematics", marks: 88, total: 100 },
  { subject: "Physics", marks: 74, total: 100 },
  { subject: "Chemistry", marks: 91, total: 100 },
  { subject: "English", marks: 82, total: 100 },
  { subject: "Biology", marks: 79, total: 100 },
];
 
/* ─── ICONS ─── */
const Icon = ({ name, size = 18 }) => {
  const icons = {
    dashboard: "⊞", students: "👨‍🎓", teachers: "👨‍🏫", classes: "🏫",
    fees: "💰", attendance: "📋", marks: "📊", chat: "💬",
    notice: "📢", logout: "🚪", warning: "⚠️", menu: "☰",
    check: "✓", cross: "✗", send: "➤", delete: "🗑", add: "＋",
    report: "📄", settings: "⚙️", bell: "🔔", user: "👤",
    home: "🏠", book: "📚",
  };
  return <span style={{ fontSize: size }}>{icons[name] || "•"}</span>;
};
 
/* ─── LOGIN SCREEN ─── */
const LoginScreen = ({ onLogin }) => {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
 
  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(role);
    }, 800);
  };
 
  return (
    <div style={{
      minHeight: "100vh", background: `linear-gradient(135deg, #060D26 0%, #0B1437 50%, #0F1B4D 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Georgia', serif", position: "relative", overflow: "hidden"
    }}>
      {/* Background decoration */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: `${200 + i * 80}px`, height: `${200 + i * 80}px`,
            borderRadius: "50%", border: `1px solid rgba(79,142,247,${0.05 + i * 0.02})`,
            top: `${10 + i * 8}%`, left: `${5 + i * 6}%`,
            animation: `spin ${20 + i * 5}s linear infinite`,
          }} />
        ))}
      </div>
 
      <div style={{
        background: "rgba(19,32,80,0.85)", backdropFilter: "blur(20px)",
        border: "1px solid rgba(79,142,247,0.25)", borderRadius: 20,
        padding: "48px 40px", width: 400, maxWidth: "90vw",
        boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(79,142,247,0.1)",
        position: "relative", zIndex: 1,
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 16,
            background: "linear-gradient(135deg, #4F8EF7, #8B5CF6)",
            margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, boxShadow: "0 8px 32px rgba(79,142,247,0.4)"
          }}>🎓</div>
          <h1 style={{ color: "#E8EDF8", fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: "-0.5px" }}>
            EduPortal
          </h1>
          <p style={{ color: "#7B90C4", margin: "6px 0 0", fontSize: 14 }}>School Management System</p>
        </div>
 
        {/* Role Selector */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ color: "#7B90C4", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Login As</label>
          <div style={{ display: "flex", gap: 8 }}>
            {["student", "teacher", "admin"].map(r => (
              <button key={r} onClick={() => setRole(r)} style={{
                flex: 1, padding: "10px 0", borderRadius: 10, border: "none", cursor: "pointer",
                background: role === r ? "linear-gradient(135deg, #4F8EF7, #8B5CF6)" : "rgba(255,255,255,0.05)",
                color: role === r ? "white" : "#7B90C4",
                fontSize: 13, fontWeight: role === r ? 700 : 400,
                transition: "all 0.2s", textTransform: "capitalize",
                boxShadow: role === r ? "0 4px 16px rgba(79,142,247,0.35)" : "none",
              }}>{r}</button>
            ))}
          </div>
        </div>
 
        {/* Inputs */}
        {[
          { label: "Email Address", value: email, setter: setEmail, type: "email", placeholder: `${role}@school.edu` },
          { label: "Password", value: password, setter: setPassword, type: "password", placeholder: "••••••••" },
        ].map(({ label, value, setter, type, placeholder }) => (
          <div key={label} style={{ marginBottom: 16 }}>
            <label style={{ color: "#7B90C4", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 6 }}>{label}</label>
            <input
              type={type} value={value} onChange={e => setter(e.target.value)}
              placeholder={placeholder}
              style={{
                width: "100%", padding: "12px 14px", borderRadius: 10,
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(79,142,247,0.2)",
                color: "#E8EDF8", fontSize: 14, outline: "none", boxSizing: "border-box",
                transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "#4F8EF7"}
              onBlur={e => e.target.style.borderColor = "rgba(79,142,247,0.2)"}
            />
          </div>
        ))}
 
        <button onClick={handleLogin} style={{
          width: "100%", padding: "14px", borderRadius: 12, border: "none", cursor: "pointer",
          background: loading ? "rgba(79,142,247,0.4)" : "linear-gradient(135deg, #4F8EF7 0%, #8B5CF6 100%)",
          color: "white", fontSize: 15, fontWeight: 700, marginTop: 8,
          boxShadow: "0 8px 24px rgba(79,142,247,0.4)", transition: "all 0.2s",
          letterSpacing: 0.5,
        }}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
 
        <p style={{ textAlign: "center", color: "#7B90C4", fontSize: 12, marginTop: 20 }}>
          Demo: any credentials work • role switching above
        </p>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};
 
/* ─── SIDEBAR ─── */
const Sidebar = ({ role, active, setActive, onLogout }) => {
  const navItems = {
    admin: [
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "students", label: "Students", icon: "students" },
      { id: "teachers", label: "Teachers", icon: "teachers" },
      { id: "classes", label: "Classes", icon: "classes" },
      { id: "fees", label: "Fee Management", icon: "fees" },
      { id: "reports", label: "Reports", icon: "report" },
    ],
    teacher: [
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "attendance", label: "Attendance", icon: "attendance" },
      { id: "marks", label: "Upload Marks", icon: "marks" },
      { id: "students", label: "Students", icon: "students" },
      { id: "chat", label: "Class Chat", icon: "chat" },
      { id: "homework", label: "Homework", icon: "book" },
    ],
    student: [
      { id: "dashboard", label: "Dashboard", icon: "home" },
      { id: "attendance", label: "My Attendance", icon: "attendance" },
      { id: "marks", label: "My Results", icon: "marks" },
      { id: "fees", label: "Fee Status", icon: "fees" },
      { id: "chat", label: "Class Chat", icon: "chat" },
      { id: "notices", label: "Notices", icon: "notice" },
    ],
  };
 
  const roleColors = { admin: "#F5A623", teacher: "#27AE60", student: "#4F8EF7" };
  const roleColor = roleColors[role];
 
  return (
    <div style={{
      width: 240, background: COLORS.navy, borderRight: `1px solid ${COLORS.border}`,
      display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0,
      fontFamily: "'Trebuchet MS', sans-serif",
    }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: `linear-gradient(135deg, ${roleColor}, ${roleColor}88)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
          }}>🎓</div>
          <div>
            <div style={{ color: COLORS.text, fontWeight: 700, fontSize: 16 }}>EduPortal</div>
            <div style={{ color: roleColor, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, fontWeight: 600 }}>{role} panel</div>
          </div>
        </div>
      </div>
 
      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
        {navItems[role].map(item => (
          <button key={item.id} onClick={() => setActive(item.id)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 12,
            padding: "11px 14px", borderRadius: 10, border: "none", cursor: "pointer",
            marginBottom: 4, textAlign: "left", transition: "all 0.15s",
            background: active === item.id ? `linear-gradient(135deg, ${roleColor}22, ${roleColor}11)` : "transparent",
            color: active === item.id ? roleColor : COLORS.textMuted,
            borderLeft: active === item.id ? `3px solid ${roleColor}` : "3px solid transparent",
            fontWeight: active === item.id ? 600 : 400, fontSize: 14,
          }}>
            <Icon name={item.icon} size={16} />
            {item.label}
          </button>
        ))}
      </nav>
 
      {/* User + Logout */}
      <div style={{ padding: 16, borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: `linear-gradient(135deg, ${roleColor}, ${roleColor}66)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
          }}>👤</div>
          <div>
            <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>
              {role === "admin" ? "Principal Ahmed" : role === "teacher" ? "Ms. Fatima" : "Ayesha Khan"}
            </div>
            <div style={{ color: COLORS.textMuted, fontSize: 11 }}>{role}@school.edu</div>
          </div>
        </div>
        <button onClick={onLogout} style={{
          width: "100%", padding: "9px", borderRadius: 8, border: "1px solid rgba(231,76,60,0.3)",
          background: "rgba(231,76,60,0.08)", color: "#E74C3C", cursor: "pointer",
          fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}>
          <Icon name="logout" size={14} /> Sign Out
        </button>
      </div>
    </div>
  );
};
 
/* ─── STAT CARD ─── */
const StatCard = ({ label, value, icon, color, sub }) => (
  <div style={{
    background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14,
    padding: "20px 22px", position: "relative", overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", right: 16, top: 16, width: 44, height: 44, borderRadius: 12,
      background: `${color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
    }}>{icon}</div>
    <div style={{ color: COLORS.textMuted, fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
    <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 700, margin: "6px 0 4px", fontFamily: "Georgia, serif" }}>{value}</div>
    {sub && <div style={{ color, fontSize: 12 }}>{sub}</div>}
  </div>
);
 
/* ─── ADMIN DASHBOARD ─── */
const AdminDashboard = ({ setActive }) => (
  <div>
    <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24, fontSize: 22 }}>
      Good Morning, Principal Ahmed 👋
    </h2>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
      <StatCard label="Total Students" value="248" icon="👨‍🎓" color={COLORS.accent} sub="↑ 12 this month" />
      <StatCard label="Teachers" value="18" icon="👨‍🏫" color={COLORS.accentGold} sub="3 subjects vacant" />
      <StatCard label="Classes" value="12" icon="🏫" color={COLORS.accentPurple} sub="Sections A–C" />
      <StatCard label="Fee Pending" value="34" icon="💰" color={COLORS.accentRed} sub="⚠️ Overdue" />
    </div>
 
    {/* Recent Students Table */}
    <div style={{ background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
      <div style={{ padding: "18px 22px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ color: COLORS.text, margin: 0, fontSize: 15 }}>Recent Students</h3>
        <button onClick={() => setActive("students")} style={{
          background: "transparent", border: `1px solid ${COLORS.accent}`, color: COLORS.accent,
          borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13,
        }}>View All</button>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: COLORS.navyLight }}>
            {["Name", "Roll No", "Class", "Fee Status", "Attendance"].map(h => (
              <th key={h} style={{ color: COLORS.textMuted, padding: "12px 18px", textAlign: "left", fontSize: 12, letterSpacing: 1, fontWeight: 600 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {mockStudents.map((s, i) => (
            <tr key={s.id} style={{ borderTop: `1px solid ${COLORS.border}`, background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
              <td style={{ padding: "13px 18px", color: COLORS.text, fontSize: 14 }}>{s.name}</td>
              <td style={{ padding: "13px 18px", color: COLORS.textMuted, fontSize: 13 }}>{s.roll}</td>
              <td style={{ padding: "13px 18px", color: COLORS.textMuted, fontSize: 13 }}>{s.class}</td>
              <td style={{ padding: "13px 18px" }}>
                <span style={{
                  background: s.fee === "paid" ? `${COLORS.accentGreen}22` : `${COLORS.accentRed}22`,
                  color: s.fee === "paid" ? COLORS.accentGreen : COLORS.accentRed,
                  padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, textTransform: "capitalize"
                }}>{s.fee}</span>
              </td>
              <td style={{ padding: "13px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ flex: 1, height: 6, background: COLORS.navyLight, borderRadius: 3 }}>
                    <div style={{ width: `${s.attendance}%`, height: "100%", borderRadius: 3, background: s.attendance > 80 ? COLORS.accentGreen : COLORS.accentRed }} />
                  </div>
                  <span style={{ color: COLORS.textMuted, fontSize: 12 }}>{s.attendance}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
 
/* ─── STUDENTS MANAGEMENT (ADMIN) ─── */
const StudentsPanel = ({ role }) => {
  const [students, setStudents] = useState(mockStudents);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
 
  const sendWarning = (id) => {
    alert("⚠️ Fee warning sent to student! It will appear in their dashboard and class chat.");
  };
 
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", margin: 0 }}>
          {role === "teacher" ? "My Students" : "Student Management"}
        </h2>
        {role === "admin" && (
          <button onClick={() => setShowForm(!showForm)} style={{
            background: "linear-gradient(135deg, #4F8EF7, #8B5CF6)",
            border: "none", color: "white", borderRadius: 10, padding: "10px 20px",
            cursor: "pointer", fontWeight: 600, fontSize: 14,
          }}>＋ Add Student</button>
        )}
      </div>
 
      {showForm && (
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.accent}44`, borderRadius: 14, padding: 20, marginBottom: 20 }}>
          <h4 style={{ color: COLORS.text, marginTop: 0 }}>Add New Student</h4>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["Full Name", "Roll No", "Class", "Email"].map(p => (
              <input key={p} placeholder={p} style={{
                flex: 1, minWidth: 140, padding: "10px 14px", borderRadius: 8,
                background: COLORS.navyLight, border: `1px solid ${COLORS.border}`,
                color: COLORS.text, fontSize: 14, outline: "none",
              }} />
            ))}
            <button style={{
              background: COLORS.accentGreen, border: "none", color: "white",
              borderRadius: 8, padding: "10px 20px", cursor: "pointer", fontWeight: 600,
            }}>Save Student</button>
          </div>
        </div>
      )}
 
      <div style={{ background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLORS.navyLight }}>
              {["Name", "Roll", "Class", "Fee", "Attendance", "Marks", ...(role === "admin" ? ["Actions"] : [])].map(h => (
                <th key={h} style={{ color: COLORS.textMuted, padding: "13px 18px", textAlign: "left", fontSize: 12, letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                <td style={{ padding: "13px 18px", color: COLORS.text, fontWeight: 500 }}>{s.name}</td>
                <td style={{ padding: "13px 18px", color: COLORS.textMuted, fontSize: 13 }}>{s.roll}</td>
                <td style={{ padding: "13px 18px", color: COLORS.textMuted, fontSize: 13 }}>{s.class}</td>
                <td style={{ padding: "13px 18px" }}>
                  <span style={{
                    background: s.fee === "paid" ? `${COLORS.accentGreen}22` : `${COLORS.accentRed}22`,
                    color: s.fee === "paid" ? COLORS.accentGreen : COLORS.accentRed,
                    padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                  }}>{s.fee}</span>
                </td>
                <td style={{ padding: "13px 18px", color: COLORS.textMuted, fontSize: 13 }}>{s.attendance}%</td>
                <td style={{ padding: "13px 18px", color: COLORS.textMuted, fontSize: 13 }}>{s.marks}/100</td>
                {role === "admin" && (
                  <td style={{ padding: "13px 18px" }}>
                    <div style={{ display: "flex", gap: 8 }}>
                      {s.fee === "unpaid" && (
                        <button onClick={() => sendWarning(s.id)} style={{
                          background: `${COLORS.accentRed}22`, border: `1px solid ${COLORS.accentRed}44`,
                          color: COLORS.accentRed, borderRadius: 7, padding: "5px 12px",
                          cursor: "pointer", fontSize: 12, fontWeight: 600,
                        }}>⚠️ Send Warning</button>
                      )}
                      <button style={{
                        background: `${COLORS.accentRed}11`, border: `1px solid ${COLORS.accentRed}33`,
                        color: COLORS.accentRed, borderRadius: 7, padding: "5px 10px",
                        cursor: "pointer", fontSize: 12,
                      }}>Delete</button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
 
/* ─── ATTENDANCE PANEL ─── */
const AttendancePanel = ({ role }) => {
  const [attendance, setAttendance] = useState(
    mockStudents.map(s => ({ ...s, todayStatus: "present" }))
  );
  const [saved, setSaved] = useState(false);
 
  if (role === "student") {
    return (
      <div>
        <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>My Attendance</h2>
        <StatCard label="Overall Attendance" value="82%" icon="📋" color={COLORS.accent} sub="Above 75% required" />
        <div style={{ marginTop: 24, background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}` }}>
          <div style={{ padding: "18px 22px", borderBottom: `1px solid ${COLORS.border}` }}>
            <h3 style={{ color: COLORS.text, margin: 0 }}>Recent Records</h3>
          </div>
          {mockAttendance.map((a, i) => (
            <div key={i} style={{ padding: "14px 22px", borderTop: i > 0 ? `1px solid ${COLORS.border}` : "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: COLORS.textMuted }}>{a.date}</span>
              <span style={{
                background: a.status === "present" ? `${COLORS.accentGreen}22` : `${COLORS.accentRed}22`,
                color: a.status === "present" ? COLORS.accentGreen : COLORS.accentRed,
                padding: "4px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600, textTransform: "capitalize"
              }}>{a.status === "present" ? "✓ Present" : "✗ Absent"}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
 
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", margin: 0 }}>Mark Attendance</h2>
          <p style={{ color: COLORS.textMuted, margin: "4px 0 0", fontSize: 14 }}>Thursday, April 23, 2026 · Class 10-A</p>
        </div>
        <button onClick={() => setSaved(true)} style={{
          background: saved ? COLORS.accentGreen : "linear-gradient(135deg, #4F8EF7, #27AE60)",
          border: "none", color: "white", borderRadius: 10, padding: "10px 22px",
          cursor: "pointer", fontWeight: 600, fontSize: 14,
        }}>{saved ? "✓ Saved!" : "Save Attendance"}</button>
      </div>
      <div style={{ background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLORS.navyLight }}>
              {["Roll No", "Student Name", "Status", "Toggle"].map(h => (
                <th key={h} style={{ color: COLORS.textMuted, padding: "13px 18px", textAlign: "left", fontSize: 12, letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attendance.map((s, i) => (
              <tr key={s.id} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                <td style={{ padding: "13px 18px", color: COLORS.textMuted }}>{s.roll}</td>
                <td style={{ padding: "13px 18px", color: COLORS.text, fontWeight: 500 }}>{s.name}</td>
                <td style={{ padding: "13px 18px" }}>
                  <span style={{
                    background: s.todayStatus === "present" ? `${COLORS.accentGreen}22` : `${COLORS.accentRed}22`,
                    color: s.todayStatus === "present" ? COLORS.accentGreen : COLORS.accentRed,
                    padding: "4px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600,
                  }}>{s.todayStatus === "present" ? "Present" : "Absent"}</span>
                </td>
                <td style={{ padding: "13px 18px" }}>
                  <button onClick={() => {
                    const updated = [...attendance];
                    updated[i].todayStatus = updated[i].todayStatus === "present" ? "absent" : "present";
                    setAttendance(updated);
                    setSaved(false);
                  }} style={{
                    background: COLORS.navyLight, border: `1px solid ${COLORS.border}`,
                    color: COLORS.text, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13,
                  }}>Toggle</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
 
/* ─── MARKS PANEL ─── */
const MarksPanel = ({ role }) => {
  if (role === "student") {
    return (
      <div>
        <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>My Results</h2>
        <div style={{ display: "grid", gap: 14 }}>
          {mockMarks.map(m => (
            <div key={m.subject} style={{ background: COLORS.surface, borderRadius: 12, padding: "18px 22px", border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ color: COLORS.text, fontWeight: 500 }}>{m.subject}</span>
                <span style={{ color: m.marks >= 80 ? COLORS.accentGreen : m.marks >= 60 ? COLORS.accentGold : COLORS.accentRed, fontWeight: 700, fontSize: 18 }}>{m.marks}/{m.total}</span>
              </div>
              <div style={{ height: 8, background: COLORS.navyLight, borderRadius: 4 }}>
                <div style={{
                  width: `${(m.marks / m.total) * 100}%`, height: "100%", borderRadius: 4,
                  background: m.marks >= 80 ? COLORS.accentGreen : m.marks >= 60 ? COLORS.accentGold : COLORS.accentRed,
                  transition: "width 0.5s",
                }} />
              </div>
              <div style={{ color: COLORS.textMuted, fontSize: 12, marginTop: 6 }}>
                Grade: {m.marks >= 90 ? "A+" : m.marks >= 80 ? "A" : m.marks >= 70 ? "B" : m.marks >= 60 ? "C" : "D"}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
 
  return (
    <div>
      <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>Upload Marks</h2>
      <div style={{ background: COLORS.surface, borderRadius: 14, padding: 24, border: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          {["Class", "Subject", "Exam Type"].map(p => (
            <select key={p} style={{
              flex: 1, minWidth: 140, padding: "10px 14px", borderRadius: 8,
              background: COLORS.navyLight, border: `1px solid ${COLORS.border}`,
              color: COLORS.text, fontSize: 14, outline: "none",
            }}>
              <option>{p}</option>
            </select>
          ))}
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLORS.navyLight }}>
              {["Student", "Roll No", "Marks / 100", "Grade"].map(h => (
                <th key={h} style={{ color: COLORS.textMuted, padding: "12px 16px", textAlign: "left", fontSize: 12 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockStudents.map(s => (
              <tr key={s.id} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                <td style={{ padding: "12px 16px", color: COLORS.text }}>{s.name}</td>
                <td style={{ padding: "12px 16px", color: COLORS.textMuted }}>{s.roll}</td>
                <td style={{ padding: "12px 16px" }}>
                  <input type="number" defaultValue={s.marks} min={0} max={100} style={{
                    width: 80, padding: "6px 10px", borderRadius: 6,
                    background: COLORS.navy, border: `1px solid ${COLORS.border}`,
                    color: COLORS.text, fontSize: 14, outline: "none",
                  }} />
                </td>
                <td style={{ padding: "12px 16px", color: s.marks >= 80 ? COLORS.accentGreen : s.marks >= 60 ? COLORS.accentGold : COLORS.accentRed }}>
                  {s.marks >= 90 ? "A+" : s.marks >= 80 ? "A" : s.marks >= 70 ? "B" : s.marks >= 60 ? "C" : "D"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button style={{
          marginTop: 18, background: "linear-gradient(135deg, #4F8EF7, #27AE60)",
          border: "none", color: "white", borderRadius: 10, padding: "11px 24px",
          cursor: "pointer", fontWeight: 600, fontSize: 14,
        }}>💾 Save Marks</button>
      </div>
    </div>
  );
};
 
/* ─── CHAT PANEL ─── */
const ChatPanel = ({ role }) => {
  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState("");
 
  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, {
      id: Date.now(), sender: "Ms. Fatima",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      text: input,
    }]);
    setInput("");
  };
 
  const deleteMsg = (id) => setMessages(messages.filter(m => m.id !== id));
 
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", margin: 0 }}>Class 10-A · Group Chat</h2>
          <p style={{ color: COLORS.textMuted, margin: "4px 0 0", fontSize: 13 }}>
            {role === "teacher" ? "You are the group admin" : "Read-only · Only teacher can post"}
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.accentGreen }} />
          <span style={{ color: COLORS.accentGreen, fontSize: 13 }}>Live</span>
        </div>
      </div>
 
      <div style={{
        background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14,
        display: "flex", flexDirection: "column", height: 420,
      }}>
        <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map(m => (
            <div key={m.id} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #27AE60, #4F8EF7)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0,
              }}>👩‍🏫</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ color: COLORS.accentGreen, fontWeight: 600, fontSize: 13 }}>{m.sender}</span>
                  <span style={{ color: COLORS.textMuted, fontSize: 11 }}>{m.time}</span>
                  {role === "teacher" && (
                    <button onClick={() => deleteMsg(m.id)} style={{
                      background: "none", border: "none", cursor: "pointer", color: COLORS.accentRed,
                      fontSize: 13, padding: 2, marginLeft: 4,
                    }}>🗑</button>
                  )}
                </div>
                <div style={{
                  background: COLORS.navyLight, borderRadius: "4px 12px 12px 12px",
                  padding: "10px 14px", color: COLORS.text, fontSize: 14, lineHeight: 1.5,
                  border: `1px solid ${COLORS.border}`,
                }}>{m.text}</div>
              </div>
            </div>
          ))}
        </div>
 
        {role === "teacher" ? (
          <div style={{ padding: "14px 16px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 10 }}>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Type a message to your class..."
              style={{
                flex: 1, padding: "10px 14px", borderRadius: 10,
                background: COLORS.navyLight, border: `1px solid ${COLORS.border}`,
                color: COLORS.text, fontSize: 14, outline: "none",
              }}
            />
            <button onClick={sendMessage} style={{
              background: "linear-gradient(135deg, #4F8EF7, #8B5CF6)",
              border: "none", color: "white", borderRadius: 10, padding: "10px 18px",
              cursor: "pointer", fontSize: 18,
            }}>➤</button>
          </div>
        ) : (
          <div style={{ padding: "14px 16px", borderTop: `1px solid ${COLORS.border}`, textAlign: "center", color: COLORS.textMuted, fontSize: 13 }}>
            🔒 Read-only — only your teacher can post messages
          </div>
        )}
      </div>
    </div>
  );
};
 
/* ─── FEE PANEL ─── */
const FeePanel = ({ role }) => {
  if (role === "student") {
    return (
      <div>
        <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>My Fee Status</h2>
        <div style={{
          background: `${COLORS.accentRed}15`, border: `1px solid ${COLORS.accentRed}44`,
          borderRadius: 14, padding: 24, marginBottom: 20,
        }}>
          <div style={{ color: COLORS.accentRed, fontWeight: 700, fontSize: 18, marginBottom: 8 }}>⚠️ Fee Unpaid</div>
          <p style={{ color: COLORS.text, margin: 0 }}>Your monthly fee of <strong>PKR 12,000</strong> is due. Please submit before <strong>April 30, 2026</strong>.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {[
            { month: "March 2026", status: "paid", amount: "PKR 12,000" },
            { month: "April 2026", status: "unpaid", amount: "PKR 12,000" },
            { month: "February 2026", status: "paid", amount: "PKR 12,000" },
            { month: "January 2026", status: "paid", amount: "PKR 12,000" },
          ].map(f => (
            <div key={f.month} style={{
              background: COLORS.surface, borderRadius: 12, padding: "18px 20px",
              border: `1px solid ${f.status === "paid" ? COLORS.accentGreen + "33" : COLORS.accentRed + "33"}`,
            }}>
              <div style={{ color: COLORS.textMuted, fontSize: 13 }}>{f.month}</div>
              <div style={{ color: COLORS.text, fontWeight: 600, margin: "4px 0" }}>{f.amount}</div>
              <span style={{
                background: f.status === "paid" ? `${COLORS.accentGreen}22` : `${COLORS.accentRed}22`,
                color: f.status === "paid" ? COLORS.accentGreen : COLORS.accentRed,
                padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600,
              }}>{f.status === "paid" ? "✓ Paid" : "⚠ Unpaid"}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
 
  return (
    <div>
      <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>Fee Management</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="Total Collected" value="PKR 2.4M" icon="💰" color={COLORS.accentGreen} sub="This month" />
        <StatCard label="Pending" value="34" icon="⚠️" color={COLORS.accentRed} sub="Students overdue" />
        <StatCard label="Revenue" value="PKR 840K" icon="📈" color={COLORS.accentGold} sub="Pending amount" />
      </div>
      <StudentsPanel role="admin" />
    </div>
  );
};
 
/* ─── STUDENT DASHBOARD ─── */
const StudentDashboard = () => (
  <div>
    <div style={{
      background: `${COLORS.accentRed}15`, border: `1px solid ${COLORS.accentRed}44`,
      borderRadius: 14, padding: "16px 20px", marginBottom: 24,
      display: "flex", alignItems: "center", gap: 12,
    }}>
      <span style={{ fontSize: 22 }}>⚠️</span>
      <div>
        <div style={{ color: COLORS.accentRed, fontWeight: 700 }}>Fee Warning from Administration</div>
        <div style={{ color: COLORS.text, fontSize: 14 }}>Your fee is pending. Please submit before due date.</div>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 28 }}>
      <StatCard label="Attendance" value="82%" icon="📋" color={COLORS.accent} sub="↑ Above threshold" />
      <StatCard label="Avg. Marks" value="84/100" icon="📊" color={COLORS.accentGold} sub="Grade: A" />
      <StatCard label="Fee Status" value="Unpaid" icon="💰" color={COLORS.accentRed} sub="Due Apr 30" />
      <StatCard label="Class Rank" value="#5" icon="🏆" color={COLORS.accentGreen} sub="Of 32 students" />
    </div>
    <div style={{ background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 22 }}>
      <h3 style={{ color: COLORS.text, margin: "0 0 16px" }}>📢 Recent Notices</h3>
      {["PTM scheduled for April 28 at 9 AM", "Final exams begin May 12", "Submit all pending lab work by Friday"].map((n, i) => (
        <div key={i} style={{
          padding: "12px 16px", borderRadius: 10, background: COLORS.navyLight,
          marginBottom: 10, color: COLORS.text, fontSize: 14, border: `1px solid ${COLORS.border}`,
        }}>📌 {n}</div>
      ))}
    </div>
  </div>
);
 
/* ─── TEACHER DASHBOARD ─── */
const TeacherDashboard = () => (
  <div>
    <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>Welcome, Ms. Fatima 👋</h2>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 28 }}>
      <StatCard label="My Students" value="63" icon="👨‍🎓" color={COLORS.accentGreen} sub="3 classes" />
      <StatCard label="Today Present" value="58" icon="📋" color={COLORS.accent} sub="92% attendance" />
      <StatCard label="Assignments" value="4" icon="📚" color={COLORS.accentGold} sub="Pending review" />
      <StatCard label="Fee Warnings" value="3" icon="⚠️" color={COLORS.accentRed} sub="Students pending" />
    </div>
    <div style={{ background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 22 }}>
      <h3 style={{ color: COLORS.text, margin: "0 0 16px" }}>Today's Schedule</h3>
      {[
        { time: "8:00 AM", class: "10-A", subject: "Chemistry", room: "Lab 2" },
        { time: "10:00 AM", class: "9-B", subject: "Chemistry", room: "Room 14" },
        { time: "1:00 PM", class: "10-B", subject: "Chemistry", room: "Room 7" },
      ].map((s, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 16, padding: "12px 16px",
          borderRadius: 10, background: COLORS.navyLight, marginBottom: 10, border: `1px solid ${COLORS.border}`,
        }}>
          <span style={{ color: COLORS.accentGold, fontWeight: 700, minWidth: 80, fontSize: 13 }}>{s.time}</span>
          <span style={{ color: COLORS.accent, fontWeight: 600 }}>Class {s.class}</span>
          <span style={{ color: COLORS.text }}>{s.subject}</span>
          <span style={{ color: COLORS.textMuted, marginLeft: "auto", fontSize: 13 }}>{s.room}</span>
        </div>
      ))}
    </div>
  </div>
);
 
/* ─── MAIN APP ─── */
export default function App() {
  const [role, setRole] = useState(null);
  const [active, setActive] = useState("dashboard");
 
  const handleLogin = (r) => { setRole(r); setActive("dashboard"); };
  const handleLogout = () => { setRole(null); setActive("dashboard"); };
 
  if (!role) return <LoginScreen onLogin={handleLogin} />;
 
  const renderContent = () => {
    if (active === "dashboard") {
      if (role === "admin") return <AdminDashboard setActive={setActive} />;
      if (role === "teacher") return <TeacherDashboard />;
      return <StudentDashboard />;
    }
    if (active === "students") return <StudentsPanel role={role} />;
    if (active === "attendance") return <AttendancePanel role={role} />;
    if (active === "marks") return <MarksPanel role={role} />;
    if (active === "chat") return <ChatPanel role={role} />;
    if (active === "fees") return <FeePanel role={role} />;
    if (active === "notices") return (
      <div>
        <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>Notices Board</h2>
        {["PTM on April 28 at 9 AM sharp", "Final exams start May 12. No leaves allowed.", "Submit lab reports by April 25.", "School closed April 26 for public holiday."].map((n, i) => (
          <div key={i} style={{
            background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12,
            padding: "16px 20px", marginBottom: 12, color: COLORS.text, fontSize: 14,
          }}>📌 {n}</div>
        ))}
      </div>
    );
    if (active === "teachers") return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", margin: 0 }}>Teachers</h2>
          <button style={{
            background: "linear-gradient(135deg, #4F8EF7, #8B5CF6)", border: "none", color: "white",
            borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontWeight: 600,
          }}>＋ Add Teacher</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {["Ms. Fatima – Chemistry", "Mr. Hassan – Mathematics", "Ms. Zara – English", "Mr. Tariq – Physics"].map((t, i) => (
            <div key={i} style={{
              background: COLORS.surface, borderRadius: 14, padding: 20, border: `1px solid ${COLORS.border}`,
              display: "flex", gap: 14, alignItems: "center",
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%", fontSize: 22,
                background: `linear-gradient(135deg, ${COLORS.accentGold}, ${COLORS.accent})`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>👩‍🏫</div>
              <div>
                <div style={{ color: COLORS.text, fontWeight: 600 }}>{t.split("–")[0].trim()}</div>
                <div style={{ color: COLORS.textMuted, fontSize: 13 }}>{t.split("–")[1]?.trim()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
    if (active === "classes") return (
      <div>
        <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>Classes & Sections</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
          {["9-A", "9-B", "9-C", "10-A", "10-B", "10-C", "11-A", "11-B"].map(c => (
            <div key={c} style={{
              background: COLORS.surface, borderRadius: 14, padding: "24px 20px", textAlign: "center",
              border: `1px solid ${COLORS.border}`,
            }}>
              <div style={{ fontSize: 32 }}>🏫</div>
              <div style={{ color: COLORS.text, fontWeight: 700, fontSize: 18, margin: "8px 0 4px" }}>Class {c}</div>
              <div style={{ color: COLORS.textMuted, fontSize: 13 }}>32 students</div>
            </div>
          ))}
        </div>
      </div>
    );
    if (active === "homework") return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", margin: 0 }}>Homework / Assignments</h2>
          <button style={{
            background: "linear-gradient(135deg, #4F8EF7, #8B5CF6)", border: "none", color: "white",
            borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontWeight: 600,
          }}>＋ Assign Homework</button>
        </div>
        {[
          { class: "10-A", subject: "Chemistry", task: "Chapter 7 exercises Q1–Q10", due: "Apr 25" },
          { class: "9-B", subject: "Chemistry", task: "Lab report – Titration experiment", due: "Apr 26" },
          { class: "10-A", subject: "Chemistry", task: "Periodic table revision worksheet", due: "Apr 28" },
        ].map((h, i) => (
          <div key={i} style={{
            background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12,
            padding: "18px 22px", marginBottom: 12,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: COLORS.accent, fontWeight: 600 }}>Class {h.class} · {h.subject}</span>
              <span style={{ color: COLORS.accentRed, fontSize: 13 }}>Due: {h.due}</span>
            </div>
            <div style={{ color: COLORS.text, marginTop: 8 }}>{h.task}</div>
          </div>
        ))}
      </div>
    );
    if (active === "reports") return (
      <div>
        <h2 style={{ color: COLORS.text, fontFamily: "Georgia, serif", marginBottom: 24 }}>Reports</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {[
            { title: "Attendance Report", icon: "📋", color: COLORS.accent },
            { title: "Fee Collection Report", icon: "💰", color: COLORS.accentGreen },
            { title: "Academic Performance", icon: "📊", color: COLORS.accentGold },
            { title: "Class Summary", icon: "🏫", color: COLORS.accentPurple },
          ].map(r => (
            <button key={r.title} style={{
              background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14,
              padding: "28px 20px", textAlign: "center", cursor: "pointer",
              transition: "border-color 0.2s",
            }}
              onMouseOver={e => e.currentTarget.style.borderColor = r.color}
              onMouseOut={e => e.currentTarget.style.borderColor = COLORS.border}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{r.icon}</div>
              <div style={{ color: COLORS.text, fontWeight: 600 }}>{r.title}</div>
              <div style={{ color: r.color, fontSize: 13, marginTop: 6 }}>Generate →</div>
            </button>
          ))}
        </div>
      </div>
    );
    return <div style={{ color: COLORS.textMuted }}>Section coming soon...</div>;
  };
 
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.navy, fontFamily: "'Trebuchet MS', sans-serif" }}>
      <Sidebar role={role} active={active} setActive={setActive} onLogout={handleLogout} />
      <main style={{ flex: 1, overflowY: "auto", padding: "32px 36px" }}>
        {renderContent()}
      </main>
    </div>
  );
}