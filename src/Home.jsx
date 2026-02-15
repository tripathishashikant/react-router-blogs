import { Link } from 'react-router'

function Home() {
  return (
    <>
      <h1>Home page</h1>
      <ul>
        <li>
          <Link to='blogs'>Blogs</Link>
        </li>
        <li>
          <Link to='about'>About</Link>
        </li>
      </ul>
    </>
  )
}

export default Home;