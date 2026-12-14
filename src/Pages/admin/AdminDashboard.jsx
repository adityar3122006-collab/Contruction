
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Menu, Bell, UserCircle, ChevronDown, Home,
  MessageCircle, FileText, Settings, LogOut,
  Mail, BookOpen, Eye, BarChart3,
  Zap, ExternalLink, CalendarDays, ArrowRight,
  List
} from "lucide-react";

import "./AdminDashboard.css";

// SPARKLINE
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

// STAT CARD
function StatCard({ icon: Icon, number, label, color, points }) {
  const iconColor =
    color === "blue" ? "#1680ee" :
    color === "orange" ? "#f49a20" :
    color === "green" ? "#23ad70" :
    "#9250df";

  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={32} />
      </div>

      <div className="stat-details">
        <h2>{number}</h2>
        <p>{label}</p>
      </div>

      <Sparkline color={iconColor} points={points} />
    </div>
  );
}

// ACTIVITY DATA
function getActivityData(enquiries, blogs, range) {
  const now = new Date();
  const buckets = [];

  if (range === "365") {
    for (let i = 11; i >= 0; i--) {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() - i,
        1
      );

      buckets.push({
        key: `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}`,
        label: date.toLocaleDateString("en-US", {
          month: "short"
        }),
        enquiries: 0,
        blogs: 0
      });
    }
  } else {
    const days = Number(range);

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(now.getDate() - i);

      const key = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
      ].join("-");

      buckets.push({
        key,
        label: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric"
        }),
        enquiries: 0,
        blogs: 0
      });
    }
  }

  function getRecordKey(value) {
    if (!value) return "";

    const date = new Date(
      String(value).replace(" ", "T")
    );

    if (Number.isNaN(date.getTime())) return "";

    if (range === "365") {
      return `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
    }

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  }

  enquiries.forEach((item) => {
    const key = getRecordKey(item.created_at);
    const bucket = buckets.find((b) => b.key === key);

    if (bucket) bucket.enquiries++;
  });

  blogs.forEach((item) => {
    const key = getRecordKey(item.created_at);
    const bucket = buckets.find((b) => b.key === key);

    if (bucket) bucket.blogs++;
  });

  return buckets;
}

// ACTIVITY CHART
function ActivityChart({ enquiries, blogs, range }) {
  const data = getActivityData(enquiries, blogs, range);

  const maxValue = Math.max(
    1,
    ...data.map((item) =>
      Math.max(item.enquiries, item.blogs)
    )
  );

  const chartHeight = 160;
  const chartWidth = 700;

  const getPoints = (key) =>
    data.map((item, index) => {
      const x =
        data.length === 1
          ? chartWidth / 2
          : (index / (data.length - 1)) * chartWidth;

      const y =
        178 - (item[key] / maxValue) * chartHeight;

      return `${x},${y}`;
    }).join(" ");

  const labelIndexes = [
    0,
    Math.floor((data.length - 1) / 4),
    Math.floor((data.length - 1) / 2),
    Math.floor(((data.length - 1) * 3) / 4),
    data.length - 1
  ];

  const yLabels = [
    maxValue,
    Math.ceil(maxValue * 0.75),
    Math.ceil(maxValue * 0.5),
    Math.ceil(maxValue * 0.25),
    0
  ];

  return (
    <div className="activity-chart">
      <div className="chart-y-labels">
        {yLabels.map((value, index) => (
          <span key={index}>{value}</span>
        ))}
      </div>

      <div className="chart-plot">
        <svg
          viewBox="0 0 700 190"
          preserveAspectRatio="none"
        >
          {[10, 52, 94, 136, 178].map((y, i) => (
            <line
              key={i}
              x1="0"
              y1={y}
              x2="700"
              y2={y}
              stroke="#e6eaf0"
              strokeWidth="1"
            />
          ))}

          {[0, 175, 350, 525, 700].map((x, i) => (
            <line
              key={i}
              x1={x}
              y1="10"
              x2={x}
              y2="178"
              stroke="#e6eaf0"
              strokeWidth="1"
            />
          ))}

          <polyline
            points={getPoints("enquiries")}
            fill="none"
            stroke="#1677e8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <polyline
            points={getPoints("blogs")}
            fill="none"
            stroke="#f59a18"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {data.map((item, index) => {
            const x =
              data.length === 1
                ? chartWidth / 2
                : (index / (data.length - 1)) * chartWidth;

            const enquiryY =
              178 - (item.enquiries / maxValue) * chartHeight;

            const blogY =
              178 - (item.blogs / maxValue) * chartHeight;

            return (
              <g key={item.key}>
                <circle
                  cx={x}
                  cy={enquiryY}
                  r="3.5"
                  fill="#1677e8"
                />
                <circle
                  cx={x}
                  cy={blogY}
                  r="3.5"
                  fill="#f59a18"
                />
              </g>
            );
          })}
        </svg>

        <div className="chart-x-labels">
          {labelIndexes.map((index, i) => (
            <span key={i}>{data[index]?.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// MAIN DASHBOARD
export default function AdminDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [enquiries, setEnquiries] = useState([]);
  const [isLoadingEnquiries, setIsLoadingEnquiries] = useState(true);
  const [enquiryError, setEnquiryError] = useState("");

  const [blogs, setBlogs] = useState([]);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState(true);
  const [blogError, setBlogError] = useState("");

  // CHART FILTER
  const [activityRange, setActivityRange] = useState("30");

  // FETCH ENQUIRIES
  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const response = await fetch(
          "http://localhost/vsk-backend/get_enquiries.php",
          {
            method: "GET",
            credentials: "include"
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to load enquiries."
          );
        }

        setEnquiries(data.enquiries || []);
      } catch (error) {
        console.error("Enquiry fetching failed:", error);
        setEnquiryError(
          error.message || "Unable to load enquiries."
        );
      } finally {
        setIsLoadingEnquiries(false);
      }
    };

    fetchEnquiries();
  }, []);

  // FETCH BLOGS
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(
          "http://localhost/vsk-backend/get_blogs.php",
          {
            method: "GET",
            credentials: "include"
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to load blogs."
          );
        }

        setBlogs(data.blogs || []);
      } catch (error) {
        console.error("Blog fetching failed:", error);
        setBlogError(
          error.message || "Unable to load blogs."
        );
      } finally {
        setIsLoadingBlogs(false);
      }
    };

    fetchBlogs();
  }, []);

  // BLOG COUNTS
  const totalBlogs = blogs.length;

  const publishedBlogs = blogs.filter(
    (blog) => blog.status === "published"
  ).length;

  // TODAY'S ENQUIRIES
  const today = new Date();

  const todayDate =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

  const todayEnquiries = enquiries.filter(
    (item) => item.created_at?.slice(0, 10) === todayDate
  ).length;

  // FORMAT DATE
  const formatEnquiryDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(
      date.replace(" ", "T")
    );

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // NAVIGATION
  const openEnquiries = () => {
    navigate("/admin/enquiries");
  };

  const openBlogs = () => {
    navigate("/admin/blogs");
  };

  // LOGOUT
  const handleLogout = async (e) => {
    e.preventDefault();

    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      const response = await fetch(
        "http://localhost/vsk-backend/admin_logout.php",
        {
          method: "POST",
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Logout failed.");
      }

      navigate("/admin/login", { replace: true });
    } catch (error) {
      alert(
        error.message || "Unable to logout. Please try again."
      );
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="admin-container">

      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
        <div className="sidebar-logo">
          <img src="/VSK.png" alt="VSK Construction" />
        </div>

        <nav className="sidebar-menu">
          <a href="#dashboard" className="active">
            <Home /> Dashboard
          </a>

          <a
            href="/admin/enquiries"
            onClick={(e) => {
              e.preventDefault();
              openEnquiries();
            }}
          >
            <MessageCircle /> Contact Enquiries
          </a>

          <a
            href="/admin/blogs"
            onClick={(e) => {
              e.preventDefault();
              openBlogs();
            }}
          >
            <FileText /> Manage Blogs
          </a>

          <a href="#settings">
            <Settings /> Settings
          </a>

          <div className="sidebar-divider"></div>

          <a
            href="#logout"
            onClick={handleLogout}
            aria-disabled={isLoggingOut}
            style={{
              pointerEvents: isLoggingOut ? "none" : "auto",
              opacity: isLoggingOut ? 0.6 : 1
            }}
          >
            <LogOut />
            {isLoggingOut ? "Logging Out..." : "Logout"}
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

        {/* HEADER */}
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

        {/* WELCOME */}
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
            number={
              isLoadingEnquiries
                ? "..."
                : enquiryError
                ? "—"
                : enquiries.length
            }
            label="Total Enquiries"
            color="blue"
            points="0,28 40,22 80,25 120,17 160,22 200,15 240,20 280,10"
          />

          <StatCard
            icon={BookOpen}
            number={
              isLoadingBlogs
                ? "..."
                : blogError
                ? "—"
                : totalBlogs
            }
            label="Total Blogs"
            color="orange"
            points="0,30 40,22 80,27 120,17 160,25 200,12 240,19 280,8"
          />

          <StatCard
            icon={Eye}
            number={
              isLoadingBlogs
                ? "..."
                : blogError
                ? "—"
                : publishedBlogs
            }
            label="Published Blogs"
            color="green"
            points="0,29 40,24 80,26 120,16 160,20 200,11 240,18 280,7"
          />

          <StatCard
            icon={Mail}
            number={
              isLoadingEnquiries
                ? "..."
                : enquiryError
                ? "—"
                : todayEnquiries
            }
            label="Today's Enquiries"
            color="purple"
            points="0,31 40,25 80,27 120,15 160,22 200,13 240,19 280,7"
          />
        </section>

        {/* CHART AND QUICK ACTIONS */}
        <section className="dashboard-middle">

          <div className="dashboard-card activity-card">
            <div className="card-heading">
              <h3>
                <BarChart3 /> Website Activity
              </h3>

              <select
                value={activityRange}
                onChange={(e) => setActivityRange(e.target.value)}
              >
                <option value="7">Last 7 Days</option>
                <option value="30">Last 30 Days</option>
                <option value="365">Last 12 Months</option>
              </select>
            </div>

            <div className="chart-legend">
              <span>
                <i className="dot blue-dot"></i>
                Enquiries
              </span>

              <span>
                <i className="dot orange-dot"></i>
                Blogs Added
              </span>
            </div>

            {isLoadingEnquiries || isLoadingBlogs ? (
              <p>Loading activity data...</p>
            ) : (
              <ActivityChart
                enquiries={enquiries}
                blogs={blogs}
                range={activityRange}
              />
            )}
          </div>

          {/* QUICK ACTIONS */}
          <div className="dashboard-card quick-card">
            <h3>
              <Zap className="zap-icon" /> Quick Actions
            </h3>

            <div className="quick-grid">
              <a
                href="/admin/enquiries"
                onClick={(e) => {
                  e.preventDefault();
                  openEnquiries();
                }}
                className="quick-item blue-bg"
              >
                <Mail />
                <span>View Enquiries</span>
              </a>

              <a
                href="/admin/blogs"
                onClick={(e) => {
                  e.preventDefault();
                  openBlogs();
                }}
                className="quick-item orange-bg"
              >
                <BookOpen />
                <span>Manage Blogs</span>
              </a>

              <a href="#settings" className="quick-item gray-bg">
                <Settings />
                <span>Site Settings</span>
              </a>

              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="quick-item green-bg"
              >
                <Eye />
                <span>
                  View Website <ExternalLink size={14} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* BOTTOM SECTION */}
        <section className="dashboard-bottom">

          {/* RECENT ENQUIRIES */}
          <div className="dashboard-card enquiries-card" id="enquiries">
            <div className="card-heading">
              <h3>
                <List /> Recent Contact Enquiries
              </h3>

              <a
                href="/admin/enquiries"
                onClick={(e) => {
                  e.preventDefault();
                  openEnquiries();
                }}
              >
                View All <ArrowRight size={17} />
              </a>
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
                  {isLoadingEnquiries ? (
                    <tr>
                      <td colSpan="6">Loading enquiries...</td>
                    </tr>
                  ) : enquiryError ? (
                    <tr>
                      <td colSpan="6">{enquiryError}</td>
                    </tr>
                  ) : enquiries.length === 0 ? (
                    <tr>
                      <td colSpan="6">
                        No enquiries received yet.
                      </td>
                    </tr>
                  ) : (
                    enquiries.slice(0, 4).map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.full_name}</td>
                        <td>{item.email}</td>
                        <td>{item.subject}</td>
                        <td>
                          {formatEnquiryDate(item.created_at)}
                        </td>
                        <td>
                          <span className="status received">
                            Received
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* LATEST BLOGS */}
          <div className="dashboard-card latest-blogs" id="blogs">
            <div className="card-heading">
              <h3>
                <FileText /> Latest Blogs
              </h3>

              <a
                href="/admin/blogs"
                onClick={(e) => {
                  e.preventDefault();
                  openBlogs();
                }}
              >
                View All <ArrowRight size={17} />
              </a>
            </div>

            {isLoadingBlogs ? (
              <p>Loading blogs...</p>
            ) : blogError ? (
              <p className="blogs-error">{blogError}</p>
            ) : blogs.length === 0 ? (
              <p>No blogs have been added yet.</p>
            ) : (
              blogs.slice(0, 3).map((blog) => (
                <div className="blog-item" key={blog.id}>
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="blog-image-placeholder">
                      <FileText size={25} />
                    </div>
                  )}

                  <div className="blog-info">
                    <h4>{blog.title}</h4>

                    <p>
                      <CalendarDays size={14} />
                      {formatEnquiryDate(blog.created_at)}
                    </p>
                  </div>

                  <span
                    className={
                      blog.status === "published"
                        ? "published"
                        : "blog-status draft"
                    }
                  >
                    {blog.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
