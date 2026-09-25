import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Loader2, Download, MessageSquare } from "lucide-react";
import { toast } from "sonner";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const ContactSection = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});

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
      toast.error("Please fix the validation errors before sending.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent successfully!", {
        description: "Thank you for reaching out. I will get back to you soon.",
        duration: 5000,
      });
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    }, 1200);
  };

  return (
    <section id="contact" className="space-y-6 scroll-mt-24">
      
      {/* Outer Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-6">
        
        {/* Section Header */}
        <div className="border-b border-[#E9E5FF] pb-3 space-y-1">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C5CFC] flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connect Hub</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1E2E]">
            Let's Connect & Work Together
          </h2>
          <p className="text-xs text-[#6B6B85] font-normal">
            Interested in working together or discussing an opportunity? Let's connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-5 space-y-4">
              <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E] pb-2 border-b border-[#E9E5FF]">
                Direct Contact Information
              </h3>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#6B6B85] uppercase font-bold">Email Address</div>
                    <a
                      href="mailto:vishakhaagrawal0508@gmail.com"
                      className="font-bold text-[#7C5CFC] hover:underline"
                    >
                      vishakhaagrawal0508@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#6B6B85] uppercase font-bold">Phone / WhatsApp</div>
                    <a href="tel:+919760357993" className="font-mono font-bold text-[#1E1E2E] hover:text-[#7C5CFC]">
                      +91 9760357993
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#6B6B85] uppercase font-bold">Location</div>
                    <span className="font-semibold text-[#1E1E2E]">Noida / Mathura, UP, India</span>
                  </div>
                </div>
              </div>

              {/* Social Links & Resume Buttons */}
              <div className="pt-2 border-t border-[#E9E5FF] space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://github.com/vishakhaa05"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E9E5FF] bg-white py-2 text-xs font-semibold hover:border-[#7C5CFC]/40 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/vishakha-4a5a462a3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E9E5FF] bg-white py-2 text-xs font-semibold hover:border-blue-400 text-blue-600 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <a
                  href="/resume.pdf"
                  download="Vishakha_Resume.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C5CFC] text-white py-2 text-xs font-semibold hover:bg-[#6b4ae0] transition-all shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-5 space-y-3.5">
              <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E] pb-2 border-b border-[#E9E5FF]">
                Send a Message
              </h3>

              <div>
                <label className="text-[11px] font-semibold text-[#6B6B85] mb-1 block">Your Name</label>
                <Input
                  placeholder="e.g. Alex Johnson"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={loading}
                  className={`bg-white border-[#E9E5FF] focus:border-[#7C5CFC] text-xs rounded-xl ${
                    errors.name ? "border-destructive" : ""
                  }`}
                />
                {errors.name && (
                  <p className="text-[10px] text-destructive mt-1 font-semibold">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#6B6B85] mb-1 block">Your Email Address</label>
                <Input
                  type="email"
                  placeholder="alex@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  disabled={loading}
                  className={`bg-white border-[#E9E5FF] focus:border-[#7C5CFC] text-xs rounded-xl ${
                    errors.email ? "border-destructive" : ""
                  }`}
                />
                {errors.email && (
                  <p className="text-[10px] text-destructive mt-1 font-semibold">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#6B6B85] mb-1 block">Message</label>
                <Textarea
                  placeholder="Write your message here..."
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  disabled={loading}
                  className={`bg-white border-[#E9E5FF] focus:border-[#7C5CFC] resize-none text-xs rounded-xl ${
                    errors.message ? "border-destructive" : ""
                  }`}
                />
                {errors.message && (
                  <p className="text-[10px] text-destructive mt-1 font-semibold">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full flex items-center justify-center gap-2 bg-[#7C5CFC] text-white font-semibold hover:bg-[#6b4ae0] rounded-xl shadow-xs"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </form>
          </div>

        </div>

      </div>

    </section>
  );
};

export default ContactSection;
