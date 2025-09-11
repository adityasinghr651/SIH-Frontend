import React from 'react';
import { Link } from 'react-router-dom';

// --- Self-contained SVG Icons ---
const Logo = () => (
  <svg height="32" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 64L448 256L256 448L64 256L256 64Z" stroke="white" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M336 256L256 176L176 256L256 336L336 256Z" fill="white" />
  </svg>
);

const SocialIcon = ({ href, children }) => (
  <a href={href} className="text-gray-400 hover:text-white transition-colors duration-300">
    <span className="sr-only">{href}</span>
    {children}
  </a>
);

function Footer() {
  return (
    <footer className="relative bg-gray-900 text-gray-300 pt-16 pb-6 overflow-hidden">
      {/* --- Background Shine Effect --- */}
      <div 
        className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl"
        aria-hidden="true"
      >
        <div 
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[72.1875rem] max-w-none -translate-x-1/2 bg-gradient-to-t from-blue-800/50 to-purple-800/30"
        />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* --- Section 1: Branding --- */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <Logo />
              <span className="ml-3 text-2xl font-bold text-white">CivicSense</span>
            </div>
            <p className="text-sm text-gray-400">
              A community-driven platform for reporting and resolving civic issues in Dehradun. Your voice for a better city.
            </p>
          </div>

          {/* --- Section 2: Quick Links --- */}
          <div>
            <h3 className="text-md font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/report" className="text-gray-400 hover:text-white transition-colors">Report an Issue</Link></li>
              <li><Link to="/works" className="text-gray-400 hover:text-white transition-colors">How It Works</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-white transition-colors">Resources</Link></li>
            </ul>
          </div>

          {/* --- Section 3: Contact Info --- */}
          <div>
            <h3 className="text-md font-semibold text-white tracking-wider uppercase mb-4">Contact Us</h3>
            <p className="text-sm text-gray-400">
              Nagar Nigam, Dehradun<br/>
              Haridwar Road, Dehradun<br/>
              Uttarakhand, 248001
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Helpline: <a href="tel:18001802525" className="hover:text-white">1800-180-2525</a>
            </p>
          </div>
          
          {/* --- Section 4: Social Media --- */}
          <div>
            <h3 className="text-md font-semibold text-white tracking-wider uppercase mb-4">Follow Us</h3>
            <div className="flex space-x-4">
                <SocialIcon href="#">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </SocialIcon>
                <SocialIcon href="#">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </SocialIcon>
                 <SocialIcon href="#">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm-1.161 1.043c-1.063.047-1.708.213-2.228.42a3.896 3.896 0 00-1.378 1.378 3.896 3.896 0 00-.42 2.228c-.047 1.024-.058 1.35-.058 3.738s.011 2.714.058 3.738c.02.52.174 1.168.42 2.228a3.896 3.896 0 001.378 1.378 3.896 3.896 0 002.228.42c1.024.047 1.35.058 3.738.058s2.714-.011 3.738-.058c.52-.02 1.168-.174 2.228-.42a3.896 3.896 0 001.378-1.378 3.896 3.896 0 00.42-2.228c.047-1.024.058-1.35.058-3.738s-.011-2.714-.058-3.738c-.02-.52-.174-1.168-.42-2.228a3.896 3.896 0 00-1.378-1.378 3.896 3.896 0 00-2.228-.42c-1.024-.047-1.35-.058-3.738-.058s-2.714.011-3.738.058zM12 6.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 1.802a3.333 3.333 0 110 6.666 3.333 3.333 0 010-6.666zm5.338-3.205a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" /></svg>
                </SocialIcon>
            </div>
          </div>
        </div>

        {/* --- Bottom Bar --- */}
        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} CivicSense Dehradun. All Rights Reserved.
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Made with ❤️ for the people of Dehradun.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
