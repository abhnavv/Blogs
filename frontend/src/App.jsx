import { useEffect, useState } from 'react'
import { addBlog, deleteBlog, editBlog, getBlogs } from './services/allAPI'
import './App.css'

async function getBlogList() {
  const res = await getBlogs()
  return res?.status === 200 ? res.data.result || [] : null
}

function App() {
  const [blogs, setBlogs] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')

  async function fetchBlogs() {
    const list = await getBlogList()
    if (list) setBlogs(list)
  }

  useEffect(() => {
    let active = true
    getBlogList().then((list) => {
      if (active && list) setBlogs(list)
    })
    return () => {
      active = false
    }
  }, [])

  function openAddForm() {
    setEditingId(null)
    setTitle('')
    setContent('')
    setShowForm(true)
  }

  function openEditForm(blog) {
    setEditingId(blog._id)
    setTitle(blog.title)
    setContent(blog.content)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingId(null)
    setTitle('')
    setContent('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (editingId) {
      const res = await editBlog(editingId, { title, content })
      if (res?.status === 200) {
        await fetchBlogs()
        closeForm()
      }
    } else {
      const res = await addBlog({ title, content })
      if (res?.status === 201) {
        await fetchBlogs()
        closeForm()
      }
    }
  }

  async function handleDelete(id) {
    const res = await deleteBlog(id)
    if (res?.status === 200) {
      setBlogs((prev) => prev.filter((item) => item._id !== id))
      if (editingId === id) closeForm()
    }
  }

  const query = search.trim().toLowerCase()
  const filteredBlogs = query
    ? blogs.filter((blog) => blog.title?.toLowerCase().includes(query))
    : blogs

  return (
    <div className="app-shell">
      <div className="container">
        <header className="header">
          <div>
            <h1 className="header-title">Blog</h1>
            <p className="header-subtitle">
              {blogs.length} {blogs.length === 1 ? 'post' : 'posts'}
            </p>
          </div>
          <div className="search-container">
            <input
              type="search"
              className="form-input"
              placeholder="Search blog"
              aria-label="Search blog"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {!showForm && (
            <button type="button" className="btn btn-primary" onClick={openAddForm}>
              + Add Blog
            </button>
          )}
        </header>

        {showForm && (
          <form className="form-card" onSubmit={handleSubmit}>
            <h2 className="form-title">
              {editingId ? 'Edit Blog Post' : 'Add New Blog Post'}
            </h2>

            <div className="form-group">
              <label className="form-label" htmlFor="blog-title">
                Title
              </label>
              <input
                id="blog-title"
                type="text"
                className="form-input"
                placeholder="Enter blog title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="blog-content">
                Content
              </label>
              <textarea
                id="blog-content"
                className="form-textarea"
                placeholder="Write your blog content..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Post' : 'Submit'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={closeForm}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {blogs.length === 0 ? (
          <div className="empty-state">
            <p>No blog posts yet.</p>
            {!showForm && (
              <button type="button" className="btn btn-primary" onClick={openAddForm}>
                + Add Blog
              </button>
            )}
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="empty-state">
            <p>No blog posts match "{search.trim()}".</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSearch('')}
            >
              Clear search
            </button>
          </div>
        ) : (
          <section className="blog-list" aria-label="Blog posts">
            {filteredBlogs.map((blog) => (
              <article key={blog._id} className="blog-card">
                <div className="blog-card-header">
                  <h2 className="blog-card-title">{blog.title}</h2>
                  <div className="blog-card-actions">
                    <button
                      type="button"
                      className="btn btn-edit"
                      onClick={() => openEditForm(blog)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-delete"
                      onClick={() => handleDelete(blog._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="blog-card-content">{blog.content}</p>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  )
}

export default App
