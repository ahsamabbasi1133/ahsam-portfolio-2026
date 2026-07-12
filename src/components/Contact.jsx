import { useState, useRef } from "react";
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheck, FiPhone } from "react-icons/fi";

const contactInfo = [
  {
    icon: <FiMail />,
    label: "Email",
    value: "tech.ahsam143@gmail.com",
    href: "mailto:tech.ahsam143@gmail.com",
    color: "accent-green",
  },
  {
    icon: <FiMapPin />,
    label: "Location",
    value: "Islamabad, Pakistan 🇵🇰",
    href: null,
    color: "accent-blue",
  },
  {
    icon: <FiPhone />,
    label: "Available",
    value: "Mon–Sat, 9AM – 9PM PKT",
    href: null,
    color: "purple-400",
  },
];

const socials = [
  {
    icon: <FiGithub />,
    href: "https://github.com/ahsamabbasi1133",
    label: "GitHub",
    color: "hover:text-accent-green hover:border-accent-green/30 hover:shadow-[0_0_15px_rgba(74,222,128,0.15)]",
  },
  {
    icon: <FiLinkedin />,
    href: "https://www.linkedin.com/in/ahsam-abbasi1133",
    label: "LinkedIn",
    color: "hover:text-[#00bfff] hover:border-[#00bfff]/30 hover:shadow-[0_0_15px_rgba(0,191,255,0.15)]",
  },
];

export default function Contact() {
  const formRef = useRef();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = formRef.current;
    if (!form) return;

    setSending(true);
    setError(false);

    try {
      const formData = new FormData(form);
      const payload = {
        name: formData.get("name")?.toString() || "",
        email: formData.get("email")?.toString() || "",
        subject: formData.get("subject")?.toString() || "",
        message: formData.get("message")?.toString() || "",
      };

      const response = await fetch("https://ahsam-portfolio-2026.onrender.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message");
      }

      setSent(true);
      form.reset();
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error("Email send failed:", err);
      setError(true);
      setSent(false);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent-green/4 rounded-full blur-[180px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#00bfff]/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="section-tag justify-center">
            <span className="green-dot" />
            GET IN TOUCH
          </p>
          <h2 className="section-heading">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subheading text-center mx-auto mt-4">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {contactInfo.map((info, i) => (
              <div key={i} className="glass-card p-5 flex items-center gap-4 group">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-${info.color} bg-${info.color}/8 border border-${info.color}/15 flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  {info.icon}
                </div>
                <div>
                  <p className="text-gray-600 text-xs font-code tracking-wider mb-1">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className={`text-white text-sm font-medium hover:text-${info.color} transition-colors`}>
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-white text-sm font-medium">{info.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="glass-card p-5">
              <p className="text-gray-600 text-xs font-code tracking-wider mb-4">FIND ME ON</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card text-gray-500 text-sm transition-all duration-300 ${s.color}`}
                  >
                    {s.icon}
                    <span className="font-medium">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card p-5 border-accent-green/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse" />
                <p className="text-accent-green text-sm font-semibold">Open to Opportunities</p>
              </div>
              <p className="text-gray-600 text-xs leading-relaxed">
                Currently looking for full-time positions, freelance projects, and exciting collaborations.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glow-card p-8 flex flex-col gap-5"
          >
            <h3 className="text-white font-bold text-lg mb-2">Send a Message</h3>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  className="input-field"
                  required
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                />
              </div>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  className="input-field"
                  required
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                />
              </div>
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="input-field"
              required
              onFocus={() => setFocused("subject")}
              onBlur={() => setFocused(null)}
            />

            <textarea
              name="message"
              placeholder="Your Message..."
              rows={6}
              className="input-field resize-none"
              required
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
            />

            <button
              type="submit"
              disabled={sending || sent}
              className={`btn-primary w-full justify-center text-base transition-all ${
                sent ? "bg-accent-green/80 opacity-90" : ""
              } disabled:cursor-not-allowed`}
            >
              {sending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-[#030303]/30 border-t-[#030303] rounded-full animate-spin" />
                  Sending...
                </span>
              ) : sent ? (
                <span className="flex items-center gap-2">
                  <FiCheck className="text-lg" />
                  Message Sent!
                </span>
              ) : (
                <>
                  <FiSend /> Send Message
                </>
              )}
            </button>

            {sent && (
              <p className="text-center text-accent-green/70 text-sm font-code animate-fade-in-up">
                ✓ Message sent successfully. I&apos;ll get back to you soon.
              </p>
            )}

            {error && (
              <p className="text-center text-red-400 text-sm font-code animate-fade-in-up">
                ⚠ Message could not be sent. Please contact me directly at tech.ahsam143@gmail.com.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}