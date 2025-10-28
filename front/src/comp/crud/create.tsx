export default function Create() {
  // Handle form submission
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault(); // Prevent page reload

  const formData = new FormData(e.currentTarget);
  const data = Object.fromEntries(formData.entries());
  console.log("New employee created:", data);
}

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="full-name">Full Name</label>
          <input id="full-name" name="full-name" type="text" required />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />
        </div>

        <div>
          <label htmlFor="address">Address</label>
          <input id="address" name="address" type="text" required />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required />
        </div>

        <div>
          <label htmlFor="role">Role</label>
          <input id="role" name="role" type="text" required />
        </div>

        <div>
          <label htmlFor="salary">Salary</label>
          <input id="salary" name="salary" type="number" required/>
        </div>

        <button type="submit">Create</button>
      </form>
    </div>
  );
}
