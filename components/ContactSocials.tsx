import { Mail, Linkedin, Github } from "lucide-react";

export default function ContactSocials() {
  return (
    <div className="flex flex-col space-y-4 mt-8">
      <a
        href="mailto:yhepra@gmail.com"
        className="flex items-center space-x-3 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors group"
      >
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full group-hover:scale-110 transition-transform">
          <Mail className="w-6 h-6" />
        </div>
        <span className="text-lg">yhepra@gmail.com</span>
      </a>
      
      <a
        href="https://linkedin.com/in/yhepra"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center space-x-3 text-gray-600 hover:text-[#0077b5] dark:text-gray-400 dark:hover:text-[#0077b5] transition-colors group"
      >
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full group-hover:scale-110 transition-transform">
          <Linkedin className="w-6 h-6" />
        </div>
        <span className="text-lg">linkedin.com/in/yhepra</span>
      </a>
      
      <a
        href="https://github.com/yhepra"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center space-x-3 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors group"
      >
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full group-hover:scale-110 transition-transform">
          <Github className="w-6 h-6" />
        </div>
        <span className="text-lg">github.com/yhepra</span>
      </a>
    </div>
  );
}
