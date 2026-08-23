import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle2, Mail, Phone, MapPin, Loader2, ArrowRight } from "lucide-react";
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

    // Simulate sending message to backend API with network delay
    setTimeout(() => {
      setLoading(false);
      toast.success("Thank you for reaching out! I'll get back to you soon.", {
        description: "Your message was sent successfully.",
        duration: 5000,
      });
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    }, 1800);
  };

  return (
    <section id="contact" className="section-padding bg-muted/20 relative overflow-hidden">
      {/* Background decoration blur */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            Have an open role, a freelance opportunity, or just want to chat about development? Feel free to write me a message!
          </p>
        </motion.div>

        {/* Form and Contact Detail Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Quick Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-xl font-heading font-bold text-foreground mb-4">
              Contact Information
            </h3>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center gap-4 glass rounded-xl p-5 border border-border/50 hover:border-primary/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase">Email</h4>
                  <a
                    href="mailto:vishakhaagrawal0508@gmail.com"
                    className="text-sm font-bold text-foreground hover:text-primary transition-colors"
                  >
                    vishakhaagrawal0508@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 glass rounded-xl p-5 border border-border/50 hover:border-primary/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase">Phone</h4>
                  <a
                    href="tel:+919760357993"
                    className="text-sm font-bold text-foreground hover:text-primary transition-colors"
                  >
                    +91 9760357993
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4 glass rounded-xl p-5 border border-border/50 hover:border-primary/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase">Location</h4>
                  <span className="text-sm font-bold text-foreground">
                    Mathura, Uttar Pradesh, India
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-primary/5 border border-primary/10">
              <h4 className="text-sm font-bold text-primary mb-2">Recruiting Information</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                I am actively searching for Full-Stack (MERN) developer positions, Software Internships, and freelance roles. Currently based in Mathura (open to relocation or remote work setups).
              </p>
            </div>
          </motion.div>

          {/* RIGHT: Input Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass rounded-xl p-6 md:p-8 border border-border/50 space-y-5">
              
              {/* Name */}
              <div>
                <Input
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={loading}
                  className={`bg-background/50 border-border focus:border-primary ${
                    errors.name ? "border-destructive focus:ring-destructive" : ""
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-destructive mt-1 font-semibold pl-1">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <Input
                  type="email"
                  placeholder="Your Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  disabled={loading}
                  className={`bg-background/50 border-border focus:border-primary ${
                    errors.email ? "border-destructive focus:ring-destructive" : ""
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-destructive mt-1 font-semibold pl-1">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <Textarea
                  placeholder="Your Message (minimum 10 characters)"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  disabled={loading}
                  className={`bg-background/50 border-border focus:border-primary resize-none ${
                    errors.message ? "border-destructive focus:ring-destructive" : ""
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-destructive mt-1 font-semibold pl-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submission button */}
              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:brightness-110"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
