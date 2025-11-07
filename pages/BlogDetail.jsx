import { useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { BlogContext } from '../context/BlogContext'

const BlogDetail = () => {
  const { id } = useParams()
  const { blogs } = useContext(BlogContext)
  const blog = blogs.find(b => b.id === parseInt(id))

  if (!blog) return <h2>Blog not found</h2>

  return (
    <div className="container">
      <nav>
        <Link to="/">Blogs</Link> | <Link to="/create">Create</Link>
      </nav>
      <Link to="/">← Back</Link>
      <h2>{blog.title}</h2>
      <p>{blog.description}</p>
    </div>
  )
}

export default BlogDetail
