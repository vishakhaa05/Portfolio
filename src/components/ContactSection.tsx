import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin, Download, MessageSquare, CheckCircle2, Copy, Check, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const ContactSection = () => {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vishakhaagrawal0508@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!form.name.trim()) {
      tempErrors.name = "Name is required.";
    } else if (form.name.trim().length < 2) {
      tempErrors.name = "Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!emailRegex.test(form.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      tempErrors.message = "Message is required.";
    } else if (form.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fill in the required fields correctly.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent successfully!", {
        description: "Thank you for reaching out, Vishakha will get back to you shortly.",
        duration: 4000,
      });
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    }, 1000);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 scroll-mt-20">
      <div className="space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground tracking-tight">
            Let's Build Something Remarkable
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Interested in hiring, collaborating on a project, or just saying hello? I'd love to hear from you.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Direct Contact Info Bento */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bento-card p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-heading font-extrabold text-foreground">
                  Contact Information
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Direct channels to connect with me.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                {/* Email with copy button */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-muted/40 border border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-muted-foreground uppercase">Email Address</div>
                      <a
                        href="mailto:vishakhaagrawal0508@gmail.com"
                        className="font-semibold text-foreground hover:text-primary transition-colors text-xs truncate max-w-[160px] sm:max-w-[200px] block"
                      >
                        vishakhaagrawal0508@gmail.com
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-background border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0"
                    title="Copy Email"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-muted/40 border border-border/50">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-foreground uppercase">Location</div>
                    <p className="font-semibold text-foreground">
                      Mathura, Uttar Pradesh, India
                    </p>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-muted/40 border border-border/50">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-foreground uppercase">Work Status</div>
                    <p className="font-semibold text-foreground">
                      Open to Full-Time, Remote & Internships
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-border/60 space-y-3">
                <div className="text-xs font-semibold text-foreground">Social Connect</div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/vishakhaa05"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-full border border-border bg-card/70 hover:bg-muted text-foreground text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/vishakha-4a5a462a3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-full border border-border bg-card/70 hover:bg-muted text-foreground text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-blue-600" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <a
                  href="/resume.pdf"
                  download="Vishakha_Resume.pdf"
                  className="w-full py-2.5 px-4 rounded-full bg-primary text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs hover:opacity-90 transition-opacity"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="bento-card p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-xl font-heading font-extrabold text-foreground">
                  Send Me a Message
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Drop your thoughts, opportunities, or inquiries below.
                </p>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-foreground">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g. John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-2xl border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/40 transition-colors ${
                    errors.name ? "border-red-500" : "border-border"
                  }`}
                />
                {errors.name && <p className="text-[11px] text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-foreground">
                  Your Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="e.g. john@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-2xl border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/40 transition-colors ${
                    errors.email ? "border-red-500" : "border-border"
                  }`}
                />
                {errors.email && <p className="text-[11px] text-red-500">{errors.email}</p>}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-foreground">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Hi Vishakha, I loved your portfolio projects and would like to discuss..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-2xl border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/40 transition-colors resize-none ${
                    errors.message ? "border-red-500" : "border-border"
                  }`}
                />
                {errors.message && <p className="text-[11px] text-red-500">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-primary via-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/35 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
