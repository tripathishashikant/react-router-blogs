import { Form, useActionData } from 'react-router-dom'

function Login() {
  const actionData = useActionData()
  return (
    <div className="login-page">
      <Form method="post" action="/login" className="login-form">
        <h2>Login</h2>
        {actionData?.error && <p className="error">{actionData.error}</p>}
        <input
          name="username"
          id="username"
          type="text"
          placeholder="Enter username..."
          required
        />
        <input
          name="password"
          id="password"
          type="password"
          placeholder="Enter password..."
          required
        />
        <button type="submit">Login</button>
      </Form>
    </div>
  )
}

export default Login