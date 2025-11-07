import { createContext, useState } from 'react'

export const BlogContext = createContext()

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([
    { id: 1, title: 'First Blog', description: 'This is the first blog post.' },
    { id: 2, title: 'Second Blog', description: 'Another interesting blog post.' },
  ])

  const addBlog = (newBlog) => {
    setBlogs([...blogs, { ...newBlog, id: blogs.length + 1 }])
  }

  return (
    <BlogContext.Provider value={{ blogs, addBlog }}>
      {children}
    </BlogContext.Provider>
  )
}
