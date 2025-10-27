export default function GsaFooter() {
  return (
    <>
   

      <footer className="flex flex-col bg-green-700 text-white items-center justify-around w-full py-7 text-sm">
        {/* 🌾 Navigation Links */}
        <div className="flex flex-wrap justify-center gap-8 mb-8">
          <a href="#" className="font-medium hover:text-yellow-300 transition-all">
            Home
          </a>
          <a href="#" className="font-medium hover:text-yellow-300 transition-all">
            About
          </a>
          <a href="#" className="font-medium hover:text-yellow-300 transition-all">
            Services
          </a>
          <a href="#" className="font-medium hover:text-yellow-300 transition-all">
            Contact
          </a>
          <a href="#" className="font-medium hover:text-yellow-300 transition-all">
            Join Us
          </a>
        </div>

        {/* 🌻 Social Icons */}
        <div className="flex items-center gap-5 mt-4 text-white">
          {/* Facebook */}
          <a href="#" className="hover:-translate-y-0.5 hover:text-yellow-300 transition-all duration-300">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a href="#" className="hover:-translate-y-0.5 hover:text-yellow-300 transition-all duration-300">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37a4 4 0 1 1-7.914 1.173A4 4 0 0 1 16 11.37m1.5-4.87h.01"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="#" className="hover:-translate-y-0.5 hover:text-yellow-300 transition-all duration-300">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6M6 9H2v12h4zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4"/>
            </svg>
          </a>

          {/* Twitter */}
          <a href="#" className="hover:-translate-y-0.5 hover:text-yellow-300 transition-all duration-300">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2"/>
            </svg>
          </a>
        </div>

        {/* 🌱 Divider */}
        <div className="w-32 h-1 bg-yellow-400 rounded-full my-8"></div>

        {/* 🍃 Brand Info */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-yellow-300">
            GSA Farmers Market
          </h3>
          <p className="text-gray-100 mt-2">
            Growing Together — Fresh, Local, Sustainable.
          </p>
        </div>

        {/* 🪴 Copyright */}
        <p className="mt-8 text-center text-gray-200 text-xs">
          © 2025 <span className="text-yellow-300 font-medium">GSA Farmers Market</span>.  
          All Rights Reserved.
        </p>
      </footer>
    </>
  );
}
