import { ArrowDown } from 'lucide-react';
import profilePhoto from 'figma:asset/64f48993410976ac19a2ca92021ee325c0019d8d.png';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center overflow-hidden mb-6">
            <img 
              src={profilePhoto} 
              alt="Vishakh Saini"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <h1 className="mb-4 text-gray-900">
          Hi, I'm <span className="text-blue-600">Vishakh Saini</span>
        </h1>
        
        <p className="mb-8 text-gray-600 max-w-2xl mx-auto">
          BTech Student & Aspiring Software Engineer with a strong foundation in Java, C, and Data Structures & Algorithms. 
          Passionate about problem-solving and building efficient solutions.
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <a 
            href="#projects" 
            className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
          >
            View My Work
          </a>
          <a 
            href="#contact" 
            className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
          >
            Get In Touch
          </a>
        </div>
        
        <div className="mt-16 animate-bounce">
          <ArrowDown className="w-6 h-6 mx-auto text-gray-400" />
        </div>
      </div>
    </section>
  );
}