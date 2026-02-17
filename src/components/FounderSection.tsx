import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import founderImg from "@/assets/founder.jpg";

const FounderSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-lg border-8 border-blue-50">
              <img
                src={founderImg}
                alt="Siranthan - CEO & Founder of Dexaz Studio"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 px-6 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold shadow-lg">
              CEO & Founder
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold font-display mb-3">Siranthan</h2>
            <p className="text-primary font-semibold text-lg mb-6">Young Achiever & Visionary</p>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              At just 16, Siranthan is redefining what it means to be a young entrepreneur. As the visionary behind Dexaz Studio, he combines passion for technology with creative excellence to deliver digital solutions that truly matter.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Despite being an 11th-grade student, Siranthan has already launched multiple successful projects and is on a mission to empower the next generation of creators through Mission 365.
            </p>
            <blockquote className="border-l-4 border-blue-600 pl-6 italic text-gray-700 mb-10 text-lg">
              "Age is just a number when you have the passion to create and the dedication to learn."
            </blockquote>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.siranthan.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
              >
                Learn More <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/siranthan_official"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-900 font-semibold hover:border-gray-400 transition-colors"
              >
                Follow on Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
