
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, FileText, X } from "lucide-react";
import "./ManageBlogs.css";

export default function ManageBlogs() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    image: "",
    status: "draft",
  });

  // FETCH BLOGS
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost/vsk-backend/get_blogs.php",
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load blogs.");
      }

      setBlogs(data.blogs || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // FORM INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // AUTOMATIC SLUG GENERATION
  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // ADD BLOG
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      setMessage("Please enter the blog title and content.");
      return;
    }

    const blogData = {
      ...form,
      slug: form.slug.trim() || generateSlug(form.title),
    };

    try {
      setSaving(true);
      setMessage("");

      const response = await fetch(
        "http://localhost/vsk-backend/add_blog.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(blogData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to save blog.");
      }

      setMessage("Blog saved successfully!");

      setForm({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        image: "",
        status: "draft",
      });

      setShowForm(false);
      await fetchBlogs();
    } catch (err) {
      setMessage(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="manage-blogs-page">

      <header className="manage-blogs-header">
        <div>
          <h1>Manage Blogs</h1>
          <p>Create and manage your website blog posts.</p>
        </div>

        <button
          className="back-dashboard-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          <ArrowLeft size={18} />
          Dashboard
        </button>
      </header>

      <div className="blogs-toolbar">
        <div>
          <h2>All Blogs</h2>
          <p>{blogs.length} blog(s) found</p>
        </div>

        <button
          className="add-blog-btn"
          onClick={() => {
            setMessage("");
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add New Blog
        </button>
      </div>

      {message && (
        <div className="blog-message">
          {message}
        </div>
      )}

      {showForm && (
        <div className="blog-form-card">

          <div className="blog-form-heading">
            <h2>Create New Blog</h2>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="close-blog-form"
            >
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <label>Blog Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              required
            />

            <label>Blog Slug</label>
            <input
              type="text"
              name="slug"
              value={form.slug}
              onChange={handleChange}
              placeholder="Example: modern-construction"
            />

            <label>Short Description</label>
            <textarea
              name="excerpt"
              value={form.excerpt}
              onChange={handleChange}
              placeholder="Write a short description"
              rows="3"
            />

            <label>Blog Content *</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your complete blog content"
              rows="8"
              required
            />

            <label>Blog Image URL</label>
            <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />

            <label>Publication Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="draft">Save as Draft</option>
              <option value="published">Publish Blog</option>
            </select>

            <div className="blog-form-actions">
              <button
                type="button"
                className="cancel-blog-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-blog-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Blog"}
              </button>
            </div>

          </form>
        </div>
      )}

      <div className="blogs-list-card">

        {loading ? (
          <p className="blogs-empty">Loading blogs...</p>
        ) : error ? (
          <p className="blogs-error">{error}</p>
        ) : blogs.length === 0 ? (
          <div className="blogs-empty">
            <FileText size={40} />
            <h3>No Blogs Yet</h3>
            <p>Click Add New Blog to create your first blog.</p>
          </div>
        ) : (
          <div className="blogs-table-wrapper">
            <table className="blogs-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Title</th>
                  <th>Slug</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {blogs.map((blog, index) => (
                  <tr key={blog.id}>
                    <td>{index + 1}</td>
                    <td>{blog.title}</td>
                    <td>{blog.slug}</td>
                    <td>
                      <span className={`blog-status ${blog.status}`}>
                        {blog.status}
                      </span>
                    </td>
                    <td>
                      {blog.created_at
                        ? new Date(
                            blog.created_at.replace(" ", "T")
                          ).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
