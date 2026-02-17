import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Heart, Lightbulb, Target } from "lucide-react";

const values = [
  { icon: Heart, title: "Human-Centered", desc: "We design for people first, creating experiences that feel natural and delightful." },
  { icon: Lightbulb, title: "Innovation-Driven", desc: "We embrace new technologies and creative solutions to solve complex problems." },
  { icon: Target, title: "Purpose-Focused", desc: "Every project we take on has a clear goal and measurable impact." },
];

const aboutStats = [
  { value: "100+", label: "Services" },
  { value: "50+", label: "Projects" },
  { value: "24/7", label: "Support" },
];

const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" ref={ref} className="py-32 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">About Us</p>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-8">
            Where Thoughtful Design Meets<br/>Purposeful Technology
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Dexaz Studio is a creative technology studio focused on crafting lovable digital products. We combine strategy, design, and engineering to create applications that are simple to use, powerful in performance, and meaningful in impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-10 shadow-sm border border-gray-200"
          >
            <h3 className="font-display font-bold text-2xl mb-4 text-blue-600">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To design and develop lovable applications that solve real problems through clarity, creativity, and consistency.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-10 shadow-sm border border-gray-200"
          >
            <h3 className="font-display font-bold text-2xl mb-4 text-blue-600">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To build a future where technology feels simple, inclusive, and human-centered for everyone.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="mb-16"
        >
          <h3 className="font-display font-bold text-2xl text-center mb-10">Our Core Values</h3>
          <div className="grid sm:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-white rounded-lg p-8 shadow-sm border border-gray-200"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-display font-semibold text-lg mb-3 text-gray-900">{v.title}</h4>
                <p className="text-gray-600">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center py-12 border-t-2 border-gray-200"
        >
          <h3 className="font-display font-bold text-2xl mb-10">Our Impact</h3>
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {aboutStats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold text-blue-600 mb-2">{s.value}</p>
                <p className="text-gray-600 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
