
"use client";

import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    toast.success("Thank you! Your message has been received.");

    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold text-orange-500">CONTACT US</p>

          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            Get in Touch
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Have a question or need help? We would love to hear from you.
            Send us a message and we will be happy to help.
          </p>
        </div>

        <div className="mt-12 grid gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Contact Information
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Reach out to our team for questions, feedback, or support.
            </p>

            <div className="mt-10 space-y-8">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-orange-100 p-3 text-orange-500">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <p className="mt-1 text-gray-600">
                    support@bechedaw.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-orange-100 p-3 text-orange-500">
                  <Phone size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Phone</h3>
                  <p className="mt-1 text-gray-600">
                    Contact support through email.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-orange-100 p-3 text-orange-500">
                  <MapPin size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Location</h3>
                  <p className="mt-1 text-gray-600">
                    Bangladesh
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-xl bg-orange-50 p-6">
              <h3 className="font-semibold text-gray-900">
                We are here to help!
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Whether you are buying or selling, your feedback helps
                us improve the Bechedaw community marketplace.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter subject"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
