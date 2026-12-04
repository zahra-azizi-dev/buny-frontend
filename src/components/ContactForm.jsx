"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");
    const [isSending, setIsSending] = useState(false);
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setIsSending(true);
    const { error } = await supabase.from("contact_messages").insert(form);
    if (error) {
      setStatus("error");
    } else {
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    }
    setIsSending(false);
  }
  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-7">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block font-[Fredoka] text-sm text-gray-800"
          >
            Name
          </label>
          <input
            value={form.name}
            onChange={handleChange}
            id="name"
            name="name"
            type="text"
            placeholder="Name"
            required
            className="h-12 w-full border-b border-gray-300 px-1 text-sm outline-none placeholder:text-gray-400 focus:border-[#DB915F]"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-[Fredoka] text-sm text-gray-800"
          >
            Email
          </label>
          <input
            value={form.email}
            onChange={handleChange}
            id="email"
            name="email"
            type="email"
            placeholder="Email address"
            required
            className="h-12 w-full border-b border-gray-300 px-1 text-sm outline-none placeholder:text-gray-400 focus:border-[#DB915F]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-2 block font-[Fredoka] text-sm text-gray-800"
        >
          Phone
        </label>
        <input
          value={form.phone}
          onChange={handleChange}
          id="phone"
          name="phone"
          type="tel"
          placeholder="Phone number"
          className="h-12 w-full border-b border-gray-300 px-1 text-sm outline-none placeholder:text-gray-400 focus:border-[#DB915F]"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-[Fredoka] text-sm text-gray-800"
        >
          Your message
        </label>
        <textarea
          value={form.message}
          onChange={handleChange}
          id="message"
          name="message"
          placeholder="Write your message..."
          required
          rows={5}
          className="w-full resize-none border-b border-gray-300 px-1 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#DB915F]"
        />
      </div>
      <button
        disabled={isSending}
        type="submit"
        className="mt-2 disabled:cursor-not-allowed disabled:opacity-60 rounded-full bg-[#DB915F] px-9 py-3 font-[Fredoka] text-sm text-white transition duration-200 hover:-translate-y-0.5 hover:opacity-90"
      >
        Send Message
      </button>
      {status === "success" && (
        <p className="text-sm text-green-600">
          Your message was sent. Thank you!
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-500">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
