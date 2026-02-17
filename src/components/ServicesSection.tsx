import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Smartphone, Globe, Palette, Search, Megaphone,
  Settings, Wrench, MessageCircle, ArrowRight
} from "lucide-react";

const services = [
  { icon: Smartphone, title: "Mobile App Development", desc: "Native and cross-platform apps built for performance, scalability, and exceptional user experience." },
  { icon: Globe, title: "Web Development", desc: "Modern, responsive websites and web applications that drive engagement and conversions." },
  { icon: Palette, title: "UI/UX Design", desc: "Human-centered design that creates intuitive, beautiful, and accessible digital experiences." },
  { icon: Search, title: "SEO Optimization", desc: "Data-driven SEO strategies to boost your visibility and rank higher on search engines." },
  { icon: Megaphone, title: "Digital Marketing", desc: "Comprehensive marketing solutions to grow your brand and reach your target audience." },
  { icon: Settings, title: "Custom Software", desc: "Tailored software solutions designed to solve your unique business challenges." },
  { icon: Wrench, title: "Maintenance & Support", desc: "Ongoing maintenance and 24/7 support to keep your digital products running smoothly." },
  { icon: MessageCircle, title: "IT Consulting", desc: "Expert guidance to help you make informed technology decisions for your business." },
];

const ServicesSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" ref={ref} className="py-32 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Our Services</p>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-6">
            100+ Tech Solutions<br/>for Your Business
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From concept to deployment, we provide end-to-end digital services that transform your ideas into powerful, scalable solutions.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -12 }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group border border-gray-100"
            >
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-5 group-hover:bg-green-600 transition-all duration-300">
                <s.icon className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display font-semibold mb-3 text-lg text-gray-900">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors text-lg"
          >
            Explore All Services <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
