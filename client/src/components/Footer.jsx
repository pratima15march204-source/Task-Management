import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-white pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold text-blue-500">
              TaskForge
            </h2>

            <p className="text-gray-400 mt-5 leading-7">
              A modern task management platform built
              with the MERN Stack to help users stay
              productive and organized.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <a href="#home" className="text-gray-400 hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#features" className="text-gray-400 hover:text-white">
                  Features
                </a>
              </li>

              <li>
                <a href="#about" className="text-gray-400 hover:text-white">
                  About
                </a>
              </li>

              <li>
                <a href="#contact" className="text-gray-400 hover:text-white">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Account */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Account
            </h3>

            <ul className="space-y-3">

              <li>
                <Link
                  to="/login"
                  className="text-gray-400 hover:text-white"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="text-gray-400 hover:text-white"
                >
                  Register
                </Link>
              </li>

              <li>
                <Link
                  to="/dashboard"
                  className="text-gray-400 hover:text-white"
                >
                  Dashboard
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Contact
            </h3>

            <p className="text-gray-400 mb-3">
              📧 support@taskforge.com
            </p>

            <p className="text-gray-400 mb-3">
              📞 +91 9876543210
            </p>

            <p className="text-gray-400">
              📍 India
            </p>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400 text-sm">
            © 2026 TaskForge. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">

            <a href="#" className="text-gray-400 hover:text-white">
              GitHub
            </a>

            <a href="#" className="text-gray-400 hover:text-white">
              LinkedIn
            </a>

            <a href="#" className="text-gray-400 hover:text-white">
              Twitter
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;