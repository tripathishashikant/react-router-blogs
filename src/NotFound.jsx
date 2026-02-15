import { Link } from 'react-router'

function NotFound() {
  return (
    <>
      <h1>Not Found page</h1>
      <ul>
        <li>
          <Link to='/'>Home</Link>
        </li>
      </ul>
    </>
  )
}

export default NotFound;