import { Code, Palette, Smartphone, Database, Zap, Globe } from 'lucide-react';

const skills = [
  {
    icon: Code,
    title: 'Java Programming',
    description: 'Core Java, OOP concepts, Collections, Exception Handling',
    color: 'blue'
  },
  {
    icon: Database,
    title: 'C Programming',
    description: 'Pointers, Memory Management, File Handling, System Programming',
    color: 'green'
  },
  {
    icon: Palette,
    title: 'Data Structures',
    description: 'Arrays, LinkedList, Trees, Graphs, Hash Tables',
    color: 'purple'
  },
  {
    icon: Smartphone,
    title: 'Algorithms',
    description: 'Sorting, Searching, Dynamic Programming, Greedy',
    color: 'orange'
  },
  {
    icon: Zap,
    title: 'Problem Solving',
    description: 'Competitive Programming, LeetCode, CodeChef, Codeforces',
    color: 'yellow'
  },
  {
    icon: Globe,
    title: 'Development Tools',
    description: 'Git, GitHub, VS Code, IntelliJ IDEA',
    color: 'indigo'
  }
];

const colorClasses = {
  blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
  green: 'bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white',
  purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
  orange: 'bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white',
  yellow: 'bg-yellow-50 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white',
  indigo: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
};

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center mb-4 text-gray-900">Skills & Expertise</h2>
        <p className="text-center mb-12 text-gray-600 max-w-2xl mx-auto">
          A comprehensive set of skills to bring your ideas to life
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div 
                key={index}
                className="group bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors duration-300 ${colorClasses[skill.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mb-2 text-gray-900">{skill.title}</h3>
                <p className="text-gray-600">{skill.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}