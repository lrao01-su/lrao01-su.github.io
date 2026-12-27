import { FaArrowLeft, FaArrowRight } from 'react-icons/fa/index';

const flow = [
  { number: '01', title: 'Set the task', copy: 'Place a participant in a virtual room with boxes and a target shelf.' },
  { number: '02', title: 'Introduce motion', copy: 'A robot cycles through waypoints, rotates smoothly, and slows on proximity detection.' },
  { number: '03', title: 'Track task state', copy: 'Team-built shelf triggers and box counts track progress through the task.' },
  { number: '04', title: 'Observe behavior', copy: 'The research setup is designed to observe how people move and adapt in shared space.' },
];

function RobotsUnderfootCaseStudy() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
      <article className="max-w-5xl mx-auto">
        <a href="#/projects" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-[#FF5733] dark:hover:text-[#FF6B47] mb-8 transition-colors">
          <FaArrowLeft className="w-3 h-3" /> All projects
        </a>
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-[#FF5733] dark:bg-[#FF6B47] text-white">Research case study</span>
            <span className="font-mono text-xs text-gray-500 dark:text-gray-400">Cornell Tech · Collaborative graduate research · 2023 implementation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-3">Robots Underfoot</h1>
          <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">How do people adapt when a moving robot shares their workspace?</p>
          <p className="mt-4 max-w-3xl text-base text-gray-600 dark:text-gray-400 leading-relaxed">I built the virtual room and scripted robot behavior in Unity for our year-long Cornell Tech research project exploring how people move around robots.</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {['Unity', 'C#', 'VR', 'Simulation', 'Human–Robot Interaction'].map((tech) => (
              <span key={tech} className="font-mono text-sm px-2.5 py-1 rounded-md bg-[#FFF1ED] dark:bg-[#FF573320] text-[#FF5733] dark:text-[#FF6B47] border border-[#FFD5C8] dark:border-[#FF573340]">{tech}</span>
            ))}
          </div>
        </header>
        <figure className="overflow-hidden rounded-2xl border border-gray-200 dark:border-[#30363D] bg-white dark:bg-[#161B22] shadow-sm mb-9">
          <img src="/robots-underfoot-diagram.svg" alt="Illustrative top-down view of boxes and a shelf connected by a human task route, intersecting a robot waypoint route with a proximity response zone" className="w-full" />
          <figcaption className="text-xs text-gray-500 dark:text-gray-400 px-4 py-3 border-t border-gray-200 dark:border-[#30363D]">Schematic of the interaction setup, not a study recording or measured trajectory.</figcaption>
        </figure>

        <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-5 lg:gap-10 py-8 border-y border-gray-200 dark:border-[#30363D]">
          <div>
            <p className="font-mono text-xs font-semibold text-[#FF5733] dark:text-[#FF6B47] uppercase tracking-widest mb-2">My contribution</p>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Build the environment and robot behavior.</h2>
          </div>
          <div className="space-y-3 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>I built the Unity room, integrated the robot’s 3D geometry and worked on wheel controls and colliders. I implemented cyclic waypoint navigation with smooth rotation, and raycast-based proximity detection that slows the robot near a person and restores its configured speed when clear.</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Team project · The research question and study design were collaborative; teammates developed task mechanics, including box counts and shelf triggers.</p>
          </div>
        </section>

        <section className="py-9">
          <p className="font-mono text-xs font-semibold text-[#FF5733] dark:text-[#FF6B47] uppercase tracking-widest mb-2">Methodology</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-5">From task to observation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {flow.map((step) => (
              <div key={step.number} className="bg-white dark:bg-[#161B22] rounded-xl border border-gray-200 dark:border-[#30363D] p-4">
                <span className="font-mono text-sm font-semibold text-[#FF5733] dark:text-[#FF6B47]">{step.number}</span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-3 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#182F29] dark:bg-[#142720] text-white rounded-2xl p-6 sm:p-8 mb-8">
          <p className="font-mono text-xs font-semibold text-[#9ED1BB] uppercase tracking-widest mb-2">What was built</p>
          <h2 className="text-2xl font-bold mb-3">A research platform for shared-space scenarios</h2>
          <p className="text-[#D9E9E1] leading-relaxed max-w-3xl">The prototype turns a human-factors research question into an interactive simulation with repeatable robot motion and configurable speed and detection distance. It was designed to support observation of human movement; no study results are reported here.</p>
        </section>
        <a href="#/projects" className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-[#30363D] text-gray-700 dark:text-gray-300 px-5 py-3 rounded-lg hover:border-[#FF5733] dark:hover:border-[#FF6B47] hover:text-[#FF5733] dark:hover:text-[#FF6B47] transition font-medium">
          Explore other projects <FaArrowRight className="w-3.5 h-3.5" />
        </a>
      </article>
    </div>
  );
}

export default RobotsUnderfootCaseStudy;
