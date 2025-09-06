import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // умовно "відправили" форму...
    navigate("/"); // приклад програмної навігації після сабміту
  };

  return (
    <section>
      <h1>Це контактна сторінка</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Ваш email:
          <input type="email" placeholder="you@example.com" required />
        </label>
        <button type="submit">Надіслати</button>
      </form>
    </section>
  );
}
