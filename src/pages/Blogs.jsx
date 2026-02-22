import { Link, useRouteLoaderData, useNavigate } from 'react-router-dom'
import { removeUserToken } from '@/utils/auth.utils';

function Blogs() {
  const navigate = useNavigate()
  const blogs = useRouteLoaderData('blogs')
  const handleLogout = () => {
    removeUserToken()
    navigate('/login')
  }

  return (
    <div className="blogs-page">
      <div className="blogs-header">
        <h1>Blogs</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <div className="blog-list">
        {
          blogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <h2>{blog.title}</h2>
              <p>{blog.content.substring(0, 50)}...</p>
              <Link to={`${blog.id}`}>Read more</Link>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Blogs;