import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import BlogDetail from './pages/BlogDetail'
import Create from './pages/Create'
import NotFound from './pages/NotFound'
import Header from "./components/Header";
import Header from "./Header";



function App() {
  const [count, setCount] = useState(0)
    const [title] = useState('My Blog App')

  return (
    <>
    <BrowserRouter>
      <BlogProvider>
        <Header title={title} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/blog/:id' element={<BlogDetail />} />
          <Route path='/create' element={<Create />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BlogProvider>
    </BrowserRouter>
    </>
  )
}

export default App


