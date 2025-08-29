import { useState } from "react";
import axios from "axios";

const quotes = [
  "Believe you can and you're halfway there.",
  "Your limitation—it’s only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Success doesn’t just find you. You have to go out and get it.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for."
];

function App() {
  const [page, setPage] = useState("login");
  const [form, setForm] = useState({ id: "", name: "", lastname: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [token, setToken] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await axios.post("http://localhost:5000/signup", form);
      setMsg("Signup successful! Please login.");
      setPage("login");
      setForm({ id: "", name: "", lastname: "", email: "", password: "" });
    } catch (err) {
      setMsg(err.response?.data?.error || "Signup failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email: form.email,
        password: form.password
      });
      setToken(res.data.token);
      setMsg("Login successful!");
      setPage("quotes");
      setForm({ id: "", name: "", lastname: "", email: "", password: "" });
    } catch (err) {
      setMsg(err.response?.data?.error || "Login failed");
    }
  };

  const handleLogout = () => {
    setToken("");
    setPage("login");
    setMsg("Logged out.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-white to-blue-100">
      <div className="w-full max-w-[320px] mx-auto">
        <div className="bg-white border-2 border-blue-300 rounded-2xl shadow-2xl px-6 py-8 flex flex-col items-center">
          <h2 className="text-2xl font-bold text-blue-700 mb-6 tracking-wide">
            {page === "signup" ? "Sign Up" : page === "login" ? "Sign In" : "Motivational Quotes"}
          </h2>
          {page === "signup" && (
            <form onSubmit={handleSignup} className="flex flex-col gap-3 w-full">
              <input
                className="border border-blue-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                name="id"
                placeholder="ID"
                value={form.id}
                onChange={handleChange}
                required
              />
              <input
                className="border border-blue-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                name="name"
                placeholder="First Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                className="border border-blue-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                name="lastname"
                placeholder="Last Name"
                value={form.lastname}
                onChange={handleChange}
                required
              />
              <input
                className="border border-blue-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                name="email"
                placeholder="Email (@gmail.com)"
                value={form.email}
                onChange={handleChange}
                required
                type="email"
              />
              <input
                className="border border-blue-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button className="bg-blue-600 text-white rounded py-2 font-semibold hover:bg-blue-700 transition mt-2 text-sm" type="submit">
                Sign Up
              </button>
              <button
                className="text-blue-600 underline mt-2 text-xs"
                type="button"
                onClick={() => { setPage("login"); setMsg(""); }}
              >Already have an account? Sign In</button>
            </form>
          )}
          {page === "login" && (
            <form onSubmit={handleLogin} className="flex flex-col gap-3 w-full">
              <input
                className="border border-blue-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                name="email"
                placeholder="Email (@gmail.com)"
                value={form.email}
                onChange={handleChange}
                required
                type="email"
              />
              <input
                className="border border-blue-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button className="bg-blue-600 text-white rounded py-2 font-semibold hover:bg-blue-700 transition mt-2 text-sm" type="submit">
                Sign In
              </button>
              <button
                className="text-blue-600 underline mt-2 text-xs"
                type="button"
                onClick={() => { setPage("signup"); setMsg(""); }}
              >Don't have an account? Sign Up</button>
            </form>
          )}
          {page === "quotes" && (
            <div className="w-full">
              <div className="grid grid-cols-1 gap-4 mb-6">
                {quotes.map((q, i) => (
                  <div key={i} className="bg-blue-50 border border-blue-200 rounded-lg p-4 shadow text-blue-800 font-medium italic text-center text-sm">
                    {q}
                  </div>
                ))}
              </div>
              <button
                className="bg-blue-600 text-white rounded py-2 px-6 font-semibold hover:bg-blue-700 transition w-full text-sm"
                onClick={handleLogout}
              >Logout</button>
            </div>
          )}
          <div className="text-red-600 mt-4 min-h-[24px] text-center text-xs">{msg}</div>
        </div>
      </div>
    </div>
  );
}

export default App;