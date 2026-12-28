
function Login(props) {
  return (
    <div className="login-page">

      <div className="login-box">

        <h1>✦ FocusFlow</h1>

        <p>Welcome back! Please login.</p>

        <form onSubmit={props.handleLogin}>

          <input
            type="text"
            placeholder="Enter username"
            value={props.username}
            onChange={(event) =>
              props.setUsername(event.target.value)
            }
          />

          <input
            type="password"
            placeholder="Enter password"
            value={props.password}
            onChange={(event) =>
              props.setPassword(event.target.value)
            }
          />

          {props.error && (
            <p className="login-error">{props.error}</p>
          )}

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;
