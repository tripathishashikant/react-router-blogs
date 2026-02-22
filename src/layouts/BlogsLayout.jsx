import { Outlet } from 'react-router-dom'

function BlogsLayout() {
  return (
    <div className="blogs-layout">
      <Outlet />
    </div>
  )
}

export default BlogsLayout