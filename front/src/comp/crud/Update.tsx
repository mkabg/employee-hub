export default function Update() {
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
          <input id="full-name" name="full-name" type="text" />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" />
        </div>

        <div>
          <label htmlFor="address">Address</label>
          <input id="address" name="address" type="text" />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" />
        </div>

        <div>
          <label htmlFor="role">Role</label>
          <input id="role" name="role" type="text" />
        </div>

        <div>
          <label htmlFor="salary">Salary</label>
          <input id="salary" name="salary" type="number" />
        </div>

        <button type="submit">Create</button>
      </form>
    </div>
  );
}
