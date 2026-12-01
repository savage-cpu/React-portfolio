
import { useState } from "react";
import { Send, CheckCircle2, Mail } from "lucide-react";
import { personalInfo } from "../data/portFolioData";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://formspree.io/f/xaeorqjz",
        {
          method: "POST",
          body: new FormData(e.target),
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (response.ok) {
        setSubmitted(true);
        e.target.reset();
      } else {
        setError(
          result.errors?.map((item) => item.message).join(", ") ||
            "Message could not be sent. Please try again."
        );
      }
    } catch (err) {
      setError(
        "Something went wrong. Please check your internet connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-5xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
          Contact Me
        </p>

        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-4">
          Get In Touch
        </h2>

        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
          Have a role or project in mind? I'd love to hear from you.
          Send me a message or email me directly at{" "}
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-emerald-600 dark:text-emerald-400 underline"
          >
            {personalInfo.email}
          </a>.
        </p>

        {submitted ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              <p className="text-sm font-medium">
                Thank you! Your message has been sent successfully.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline text-left"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              >
                Your Name
              </label>

              <input
                id="name"
                type="text"
                name="name"
                required
                placeholder="Jane Doe"
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="jane@company.com"
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                required
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition resize-none"
              />
            </div>

            {error && (
              <p className="text-sm text-red-500" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white transition cursor-pointer"
            >
              {loading ? "Sending..." : "Send Message"}
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="mt-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Mail className="w-4 h-4" />
          <span>I'll get back to you as soon as possible.</span>
        </div>
      </div>
    </section>
  );
}
