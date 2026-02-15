import { Link, useRouteLoaderData } from 'react-router'

function Blogs() {
  const blogs = useRouteLoaderData('blogs')

  return (
    <>
      <h2>Blogs List</h2>

      <ul>
        {
          blogs.map((blog) => (
            <li key={blog.id}>
              <Link to={`${blog.id}`}>{blog.title}</Link>
            </li>
          ))
        }
      </ul>

      <Link to="/">Home</Link>
    </>
  )
}

export default Blogs;