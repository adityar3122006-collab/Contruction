import React, { useState } from "react";
import {
  Menu, Bell, UserCircle, ChevronDown, Home,
  MessageCircle, FileText, Settings, LogOut,
  Mail, BookOpen, Eye, Users, BarChart3,
  Zap, ExternalLink, CalendarDays, ArrowRight,
  List
} from "lucide-react";

import "./AdminDashboard.css";

const enquiries = [
  { id: 1, name: "John Smith", email: "john@example.com", subject: "Concrete Flooring", date: "Apr 30, 2025", status: "New" },
  { id: 2, name: "Sarah Wilson", email: "sarah@example.com", subject: "Road Construction", date: "Apr 29, 2025", status: "Read" }
];

const blogs = [
  {
    title: "Modern Flooring Techniques",
    date: "Apr 25, 2025",
    image: "/flooring.jpg"
  },
  {
    title: "Importance of Quality Road Construction",
    date: "Apr 20, 2025",
    image: "/road.jpg"
  }
];

function Sparkline({ color, points }) {
  return (
    <svg className="sparkline" viewBox="0 0 280 38" preserveAspectRatio="none">
      <polygon
        points={`0,38 ${points} 280,38`}
        fill={color}
        opacity=".10"
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatCard({ icon: Icon, number, label, color, points }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={32} />
      </div>
      <div className="stat-details">
        <h2>{number}</h2>
        <p>{label}</p>
      </div>
      <Sparkline color={color === "blue" ? "#1680ee" :
        color === "orange" ? "#f49a20" :
        color === "green" ? "#23ad70" : "#9250df"} points={points} />
    </div>
  );
}

function ActivityChart() {
  return (
    <div className="activity-chart">
      <div className="chart-y-labels">
        <span>40</span>
        <span>30</span>
        <span>20</span>
        <span>10</span>
        <span>0</span>
      </div>

      <div className="chart-plot">
        <svg viewBox="0 0 700 190" preserveAspectRatio="none">
          {[10, 52, 94, 136, 178].map((y, i) => (
            <line key={i} x1="0" y1={y} x2="700" y2={y}
              stroke="#e6eaf0" strokeWidth="1" />
          ))}

          {[0, 175, 350, 525, 700].map((x, i) => (
            <line key={i} x1={x} y1="10" x2={x} y2="178"
              stroke="#e6eaf0" strokeWidth="1" />
          ))}

          <polyline
            points="0,140 63,119 126,115 189,99 252,118 315,130 378,105 441,92 504,101 567,80 630,105 700,110"
            fill="none" stroke="#1677e8" strokeWidth="3"
            strokeLinecap="round" strokeLinejoin="round"
          />

          <polyline
            points="0,119 63,91 126,85 189,72 252,87 315,100 378,74 441,59 504,65 567,53 630,76 700,80"
            fill="none" stroke="#f59a18" strokeWidth="3"
            strokeLinecap="round" strokeLinejoin="round"
          />

          {[
            [0,140],[63,119],[126,115],[189,99],[252,118],
            [315,130],[378,105],[441,92],[504,101],[567,80],
            [630,105],[700,110]
          ].map(([x,y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill="#1677e8" />
          ))}

          {[
            [0,119],[63,91],[126,85],[189,72],[252,87],
            [315,100],[378,74],[441,59],[504,65],[567,53],
            [630,76],[700,80]
          ].map(([x,y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill="#f59a18" />
          ))}
        </svg>

        <div className="chart-x-labels">
          <span>Apr 1</span>
          <span>Apr 8</span>
          <span>Apr 15</span>
          <span>Apr 22</span>
          <span>Apr 30</span>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="admin-container">

      {/* LEFT SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "" : "closed"}`}>

        <div className="sidebar-logo">
          <img src="/VSK.png" alt="VSK Construction" />
        </div>

        <nav className="sidebar-menu">
          <a href="#dashboard" className="active">
            <Home /> Dashboard
          </a>

          <a href="#enquiries">
            <MessageCircle /> Contact Enquiries
          </a>

          <a href="#blogs">
            <FileText /> Manage Blogs
          </a>

          <a href="#settings">
            <Settings /> Settings
          </a>

          <div className="sidebar-divider"></div>

          <a href="#logout">
            <LogOut /> Logout
          </a>
        </nav>

        <div className="sidebar-bottom">
          <h3>Building a</h3>
          <h2>Stronger Tomorrow</h2>
          <div className="orange-curve"></div>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content" id="dashboard">

        {/* TOP HEADER */}

        <header className="dashboard-header">

          <div className="header-left">
            <button
              className="menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu />
            </button>
            <h2>Admin Dashboard</h2>
          </div>

          <div className="header-right">
            <button className="notification">
              <Bell />
              <span>3</span>
            </button>

            <div className="admin-profile">
              <UserCircle size={38} />
              <span>Admin</span>
              <ChevronDown size={16} />
            </div>
          </div>

        </header>

        {/* WELCOME BANNER */}

        <section className="welcome-banner">
          <div className="welcome-content">
            <h1>Welcome back, Admin!</h1>
            <p>Here's what's happening with your website today.</p>
            <div className="welcome-line"></div>
          </div>
        </section>

        {/* STATISTICS */}

        <section className="stats-grid">

          <StatCard
            icon={Mail}
            number="24"
            label="Total Enquiries"
            color="blue"
            points="0,28 40,22 80,25 120,17 160,22 200,15 240,20 280,10"
          />

          <StatCard
            icon={BookOpen}
            number="12"
            label="Total Blogs"
            color="orange"
            points="0,30 40,22 80,27 120,17 160,25 200,12 240,19 280,8"
          />

          <StatCard
            icon={Eye}
            number="8"
            label="Published Blogs"
            color="green"
            points="0,29 40,24 80,26 120,16 160,20 200,11 240,18 280,7"
          />

          <StatCard
                icon={Mail}
                number="12"
                label="New Enquiries"
                color="purple"
                points="0,31 40,25 80,27 120,15 160,22 200,13 240,19 280,7"
          />

        </section>

        {/* CHART AND QUICK ACTIONS */}

        <section className="dashboard-middle">

          <div className="dashboard-card activity-card">

            <div className="card-heading">
              <h3><BarChart3 /> Website Activity</h3>

              <select defaultValue="30">
                <option value="30">Last 30 Days</option>
                <option value="7">Last 7 Days</option>
                <option value="365">Last 12 Months</option>
              </select>
            </div>

            <div className="chart-legend">
              <span><i className="dot blue-dot"></i> Enquiries</span>
              <span><i className="dot orange-dot"></i> Blog Views</span>
            </div>

            <ActivityChart />

          </div>

          {/* QUICK ACTIONS */}

          <div className="dashboard-card quick-card">

            <h3><Zap className="zap-icon" /> Quick Actions</h3>

            <div className="quick-grid">

              <a href="#enquiries" className="quick-item blue-bg">
                <Mail />
                <span>View Enquiries</span>
              </a>

              <a href="#blogs" className="quick-item orange-bg">
                <BookOpen />
                <span>Manage Blogs</span>
              </a>

              <a href="#settings" className="quick-item gray-bg">
                <Settings />
                <span>Site Settings</span>
              </a>

              <a href="/" target="_blank" className="quick-item green-bg">
                <Eye />
                <span>View Website <ExternalLink size={14} /></span>
              </a>

            </div>
          </div>

        </section>

        {/* BOTTOM SECTION */}

        <section className="dashboard-bottom">

          {/* RECENT ENQUIRIES */}

          <div className="dashboard-card enquiries-card" id="enquiries">

            <div className="card-heading">
              <h3><List /> Recent Contact Enquiries</h3>
              <a href="#enquiries">View All <ArrowRight size={17} /></a>
            </div>

            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {enquiries.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.subject}</td>
                      <td>{item.date}</td>
                      <td>
                        <span className={`status ${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

          {/* LATEST BLOGS */}

          <div className="dashboard-card latest-blogs" id="blogs">

            <div className="card-heading">
              <h3><FileText /> Latest Blogs</h3>
              <a href="#blogs">View All <ArrowRight size={17} /></a>
            </div>

            {blogs.map((blog, index) => (
              <div className="blog-item" key={index}>

                <img src={blog.image} alt={blog.title} />

                <div className="blog-info">
                  <h4>{blog.title}</h4>
                  <p>
                    <CalendarDays size={14} />
                    {blog.date}
                  </p>
                </div>

                <span className="published">Published</span>

              </div>
            ))}

          </div>

        </section>

      </main>
    </div>
  );
}