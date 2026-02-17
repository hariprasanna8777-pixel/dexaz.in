import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/lib/api";

const ContactSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await submitContactForm(form);
      toast({ 
        title: "Message Sent!", 
        description: "We'll get back to you soon." 
      });
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
      console.error("Form submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-6">
            Let's Build Something Meaningful Together
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Share your idea, and we'll help turn it into a lovable digital product. Our team is ready to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="space-y-5"
          >
            <a
              href="mailto:dexaz.studio.official@gmail.com"
              className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 group-hover:bg-orange-600 transition-all duration-300">
                <Mail className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">Email Us</p>
                <p className="text-gray-600">dexaz.studio.official@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:04212223121"
              className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 group-hover:bg-orange-600 transition-all duration-300">
                <Phone className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">Office</p>
                <p className="text-gray-600">0421 2223121</p>
              </div>
            </a>

            <a
              href="tel:+918489143405"
              className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 group-hover:bg-orange-600 transition-all duration-300">
                <Phone className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">Personal</p>
                <p className="text-gray-600">+91 8489143405</p>
              </div>
            </a>

            <div className="flex items-start gap-5 p-6 rounded-xl bg-gray-50 border border-gray-200">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">Location</p>
                <p className="text-gray-600">Tiruppur District, Tamil Nadu</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-gray-50 rounded-xl p-10 border border-gray-200 space-y-6"
          >
            <h3 className="font-display font-bold text-2xl text-gray-900">Send Us a Message</h3>
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:opacity-50 transition-all duration-300"
                placeholder="John Doe"
                disabled={loading}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:opacity-50 transition-all duration-300"
                placeholder="john@example.com"
                disabled={loading}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Phone (Optional)</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:opacity-50 transition-all duration-300"
                placeholder="+91 XXXXX XXXXX"
                disabled={loading}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:opacity-50 transition-all duration-300"
                placeholder="What is this about?"
                disabled={loading}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Your Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none disabled:opacity-50 transition-all duration-300"
                placeholder="Tell us about your project..."
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              <Send className="w-5 h-5" /> {loading ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
