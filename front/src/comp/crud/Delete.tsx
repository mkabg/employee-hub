export default function Delete() {
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="emeil">Email</label>
        <input id="email" name="email" type="email" />
        <button type="submit">Delete</button>
      </form>
    </div>
  );
}
