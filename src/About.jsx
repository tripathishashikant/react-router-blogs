import { Link } from 'react-router'

function About() {
  return (
    <>
      <h1>About page</h1>
      <ul>
        <li>
          <Link to='/'>Home</Link>
        </li>
      </ul>
    </>
  )
}

export default About;