import { useState } from "react";
import api from "../api";

const EmailForm = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await api.post(
        "/api/email/save-email",
        { email }
      );

      setMessage(response.data.message);
      setEmail("");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow">

      <h2 className="text-2xl font-bold mb-5">
        Enter Your Email
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg"
        >
          {loading ? "Saving..." : "Submit Email"}
        </button>

      </form>

      {message && (
        <p className="mt-4 text-center">
          {message}
        </p>
      )}

    </div>
  );
};

export default EmailForm;