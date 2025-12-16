import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center mb-12 text-gray-900">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <p className="mb-6 text-gray-600">
              I'm a BTech student with a passion for software development and competitive programming. 
              My journey in computer science has been driven by curiosity and a love for solving 
              complex problems through code.
            </p>
            
            <p className="mb-6 text-gray-600">
              With a strong foundation in Java and C, I've developed a deep understanding of 
              Data Structures and Algorithms. I regularly practice on coding platforms to sharpen 
              my problem-solving skills and stay updated with industry best practices.
            </p>
            
            <div className="flex gap-4 flex-wrap">
              <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg">BTech Student</div>
              <div className="px-4 py-2 bg-green-50 text-green-700 rounded-lg">DSA Enthusiast</div>
              <div className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg">Problem Solver</div>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1728631191055-aa24c9eff7f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2NTg1MTg0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Workspace"
              className="w-full h-96 object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}