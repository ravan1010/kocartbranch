import { useState } from "react";
import api from "../api";

const EmailForm = () => {
  const [email, setEmail] = useState("");
  const [how, setHow] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await api.post(
        "/api/email/save-email",
        {
          email,
          how,
        }
      );

      setMessage(response.data.message);
      setEmail("");
      setHow("");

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

         {/* How */}
        <label className="block mb-2 font-medium">
          who
        </label>

         <input
          type="who"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setHow(e.target.value)}
          required
          className="w-full border p-3 rounded-lg mb-4"
        />

        {/* Email */}
        <label className="block mb-2 font-medium">
          Email Address
        </label>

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
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Saving..." : "Submit"}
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