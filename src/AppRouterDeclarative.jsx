import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"

import Home from './Home'
import About from './About'
import Blogs from './Blogs'
import Blog from './Blog'
import NotFound from './NotFound'

function AppRouter() {
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    fetch('/blogsData.json')
    .then((res) => res.json())
    .then((blogs) => setBlogs(blogs))
  }, [])

  return (
    <Router>
      <Routes>
        <Route index element={<Home />} />
        <Route path="About" element={<About />} />
        <Route path="blogs">
          <Route index element={<Blogs blogs={blogs} />} />
          <Route path=":blogId" element={<Blog blogs={blogs} />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default AppRouter
