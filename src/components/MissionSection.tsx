import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, Target, Briefcase, Users, BookOpen, Rocket, ArrowRight } from "lucide-react";

const features = [
  { icon: Calendar, title: "365-Day Transformation", desc: "A year-long commitment to continuous learning, growth, and skill development in technology." },
  { icon: Target, title: "Skill-First Approach", desc: "Master UI/UX design, app development, web technologies, branding, and creative thinking." },
  { icon: Briefcase, title: "Real-World Projects", desc: "Work on actual client projects, build your portfolio, and gain industry experience." },
  { icon: Users, title: "Expert Mentorship", desc: "1:1 guidance from Dexaz Studio's creative and technical teams throughout your journey." },
  { icon: BookOpen, title: "Community Learning", desc: "Join India's largest student tech community. Learn together, grow together." },
  { icon: Rocket, title: "Career Launch", desc: "Build a strong foundation for your tech career with certifications and opportunities." },
];

const achieveStats = [
  { value: "365", label: "Days of Growth" },
  { value: "100+", label: "Skills Covered" },
  { value: "10+", label: "Real Projects" },
  { value: "1:1", label: "Mentorship" },
];

const MissionSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="mission" ref={ref} className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Flagship Initiative</p>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-8">
            Mission 365 — Transform in 365 Days
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Mission 365 is our revolutionary long-term growth initiative designed to transform students into skilled tech professionals. Unlike short programs, we believe real transformation happens through daily commitment, consistent practice, and year-long mentorship.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.05 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md border border-gray-200 transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-5">
                <f.icon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-display font-semibold mb-3 text-lg text-gray-900">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Achieve stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="font-display font-bold text-2xl text-center mb-10">What You'll Achieve</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {achieveStats.map((s) => (
              <div key={s.label} className="text-center p-6 rounded-lg bg-purple-50 border border-purple-100">
                <p className="text-4xl font-bold text-purple-600">{s.value}</p>
                <p className="text-sm text-gray-600 mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12"
        >
          <a
            href="https://www.dexaz.in/applications"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-colors text-lg"
          >
            Apply for Mission 365 <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="https://chat.whatsapp.com/JeBgATNu18H0NqFwl46Zez"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border-2 border-gray-300 text-gray-900 font-semibold hover:border-gray-400 transition-colors text-lg"
          >
            Join Community
          </a>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center italic text-gray-600 max-w-3xl mx-auto border-t-4 border-purple-600 pt-8 text-xl"
        >
          "365 days of learning, building, and becoming the tech professional you're meant to be — every single day counts."
        </motion.blockquote>
      </div>
    </section>
  );
};

export default MissionSection;
