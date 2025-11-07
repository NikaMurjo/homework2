import { useContext } from 'react'
import { BlogContext } from '../context/BlogContext'
import { Link } from 'react-router-dom'

const Home = () => {
  const { blogs } = useContext(BlogContext)

  return (
    <div className="container">
      <h2>Blogs</h2>
      <nav>
        <Link to="/">Blogs</Link> | <Link to="/create">Create</Link>
      </nav>

      <div className="blog-list">
        {blogs.map(blog => (
          <div key={blog.id} className="blog-card">
            <h3>{blog.title}</h3>
            <p>{blog.description.slice(0, 40)}...</p>
            <Link to={`/blog/${blog.id}`}>Show More</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
