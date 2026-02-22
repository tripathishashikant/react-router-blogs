import { useRouteLoaderData, useParams, Link } from 'react-router-dom'

function Blog() {
  const params = useParams()
  const blogs = useRouteLoaderData("blogs")
  const blog = blogs.find(blog => blog.id === params.blogId)
  
  if (!blog) {
    return <h2>Blog not found</h2>
  }

  return (
    <div className="blog-page">
      <Link className="back-button" to="/blogs"> &larr; Back to all posts</Link>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
    </div>
  )
}

export default Blog;