const Footer = () => (
  <footer className="bg-gray-900 text-gray-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Footer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand Column */}
        <div>
          <h3 className="font-display font-bold text-2xl text-white mb-4">Dexaz</h3>
          <p className="text-gray-400 leading-relaxed text-sm mb-6">
            Building the world's largest students tech ecosystem. Empowering the next generation through technology and innovation.
          </p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/siranthan_official" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
            <a href="https://linkedin.com/in/siranthan" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="https://youtube.com/@dexazstudio" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">YouTube</a>
          </div>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="font-display font-semibold text-white mb-6 text-lg">Our Services</h4>
          <ul className="space-y-3">
            <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">App Development</a></li>
            <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">Web Development</a></li>
            <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">UI/UX Design</a></li>
            <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">Digital Marketing</a></li>
            <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">IT Consulting</a></li>
          </ul>
        </div>

        {/* Learn & Resource Links */}
        <div>
          <h4 className="font-display font-semibold text-white mb-6 text-lg">Learn</h4>
          <ul className="space-y-3">
            <li><a href="#mission" className="text-gray-400 hover:text-white transition-colors text-sm">Mission 365</a></li>
            <li><a href="https://chat.whatsapp.com/JeBgATNu18H0NqFwl46Zez" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">Community</a></li>
            <li><a href="https://www.siranthan.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">Founder</a></li>
            <li><a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</a></li>
          </ul>
        </div>

        {/* Contact & Support */}
        <div>
          <h4 className="font-display font-semibold text-white mb-6 text-lg">Contact</h4>
          <ul className="space-y-4">
            <li>
              <p className="text-gray-400 text-sm font-medium">Email</p>
              <a href="mailto:dexaz.studio.official@gmail.com" className="text-white hover:text-blue-400 transition-colors text-sm">dexaz.studio.official@gmail.com</a>
            </li>
            <li>
              <p className="text-gray-400 text-sm font-medium">Office</p>
              <a href="tel:04212223121" className="text-white hover:text-blue-400 transition-colors text-sm">0421 2223121</a>
            </li>
            <li>
              <p className="text-gray-400 text-sm font-medium">Personal</p>
              <a href="tel:+918489143405" className="text-white hover:text-blue-400 transition-colors text-sm">+91 8489143405</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 pt-8">
        <div className="grid md:grid-cols-3 gap-8 mb-6">
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a></li>
            </ul>
          </div>
          <div></div>
          <div className="text-right md:text-left">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Dexaz Studio. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
