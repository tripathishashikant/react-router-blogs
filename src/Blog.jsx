import { useParams, useNavigate, useRouteLoaderData } from 'react-router'

function Blog() {
  const params = useParams()
  const navigate = useNavigate()
  const blogs = useRouteLoaderData("blogs")
  const blog = blogs.find((blog) => blog.id === params.blogId)

  if (!blog) {
    return <h1>Blog not found</h1>
  }

  return (
    <>
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </>
  )
}

export default Blog;