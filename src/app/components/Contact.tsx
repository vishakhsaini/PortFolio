import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="mb-4 text-gray-900">Let's Work Together</h2>
        <p className="mb-12 text-gray-600 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities. 
          Whether you have a question or just want to say hi, feel free to reach out!
        </p>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-left">
                <label htmlFor="name" className="block mb-2 text-gray-700">Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>
              
              <div className="text-left">
                <label htmlFor="email" className="block mb-2 text-gray-700">Email</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div className="text-left">
              <label htmlFor="subject" className="block mb-2 text-gray-700">Subject</label>
              <input 
                type="text" 
                id="subject"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="What's this about?"
              />
            </div>
            
            <div className="text-left">
              <label htmlFor="message" className="block mb-2 text-gray-700">Message</label>
              <textarea 
                id="message"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            
            <button 
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
        
        <div className="flex justify-center gap-6">
          <a 
            href="mailto:alex@example.com" 
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
            aria-label="Email"
          >
            <Mail className="w-6 h-6 text-gray-700" />
          </a>
          <a 
            href="https://linkedin.com/in/vishakh-saini" 
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6 text-gray-700" />
          </a>
          <a 
            href="https://github.com/vishakh-saini" 
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6 text-gray-700" />
          </a>
          <a 
            href="https://twitter.com" 
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
            aria-label="Twitter"
          >
            <Twitter className="w-6 h-6 text-gray-700" />
          </a>
        </div>
      </div>
    </section>
  );
}