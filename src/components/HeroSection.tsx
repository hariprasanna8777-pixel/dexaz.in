import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "./ui/button";
import { ArrowRight, Users, Globe, Code, Palette, Megaphone } from "lucide-react";

const stats = [
  { value: "365", label: "Days of Learning" },
  { value: "100+", label: "Tech Services" },
  { value: "1000+", label: "Students Reached" },
  { value: "India", label: "Nationwide Network" },
];

const tags = [
  { icon: Code, label: "App Development" },
  { icon: Palette, label: "UI/UX Design" },
  { icon: Megaphone, label: "Digital Marketing" },
];

const HeroSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pt-32 pb-32 bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-transparent pointer-events-none"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-12"
        >
          <Globe className="w-4 h-4" />
          Largest Students Tech Ecosystem in India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display leading-tight mb-8"
        >
          Empowering Students{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Through Technology
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Dexaz Studio is India's largest student network, connecting young minds with cutting-edge technology education, real-world projects, and mentorship. Build your future today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12"
        >
          <Button asChild size="lg" className="text-lg px-8 py-7">
            <a
              href="https://www.dexaz.in/applications"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Apply to Mission 365"
              className="inline-flex items-center gap-2"
            >
              Get Started Free <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8 py-7">
            <a
              href="https://chat.whatsapp.com/JeBgATNu18H0NqFwl46Zez"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join Community"
              className="inline-flex items-center gap-2"
            >
              <Users className="w-5 h-5" /> Join Community
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid sm:grid-cols-4 gap-8 mt-24 pt-12 border-t border-gray-200"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
