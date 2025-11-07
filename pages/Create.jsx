import { useContext, useState } from 'react'
import { BlogContext } from '../context/BlogContext'
import { Link, useNavigate } from 'react-router-dom'

const Create = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const { addBlog } = useContext(BlogContext)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !description) return alert('Please fill in all fields')
    addBlog({ title, description })
    navigate('/')
  }

  return (
    <div className="container">
      <nav>
        <Link to="/">Blogs</Link> | <Link to="/create">Create</Link>
      </nav>
      <Link to="/">← Back</Link>
      <h2>Create new blog</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <button type="submit">Create</button>
      </form>
    </div>
  )
}

export default Create
