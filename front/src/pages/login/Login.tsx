export default function Login() {
  function handleSubmit() {}
  return (
    <div>
      <h1>Welcome to employy management system</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="user-name">User Name</label>
        <input
          id="user-name"
          type="text"
          placeholder="Enter your user name"
          required
        />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
