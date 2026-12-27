import { FaArrowLeft, FaArrowRight } from 'react-icons/fa/index';

const scenes = [
  {
    image: '/robots-underfoot-task.jpg',
    alt: 'VR headset view of a blue robot at the doorway, wooden boxes, wall shelving, and virtual hands',
    title: '01 / Shared-space interaction',
    copy: 'The robot is visible at the doorway while the task objects and virtual hands occupy the same scene. Participants can interact with boxes while the robot moves through the environment.',
    labels: ['Robot model', 'Task boxes', 'Virtual hands'],
  },
  {
    image: '/robots-underfoot-room.jpg',
    alt: 'VR headset view of the virtual room, boxes, target shelving, and a visible blue boundary grid',
    title: '02 / Repeatable task environment',
    copy: 'A virtual room with doors, windows, boxes and shelving creates the spatial context for the task. The boundary grid is visible in this headset view.',
    labels: ['Room layout', 'Target shelving', 'Boundary grid'],
  },
];

const contributions = [
  {
    title: 'Immersive scene & robot integration',
    copy: 'Built the virtual room in Unity and configured the shelves, doors and task environment. Integrated the robot’s 3D geometry, worked on wheel controls, and adjusted colliders and object placement while debugging interaction behavior.',
  },
  {
    title: 'Waypoint-based movement',
    copy: 'Implemented the robot’s cyclic waypoint navigation in C#, using smooth quaternion rotation as the robot turns toward its next destination. The cycle provides a repeatable motion pattern for interaction scenarios.',
  },
  {
    title: 'Configurable proximity response',
    copy: 'Implemented raycast-based detection to slow the robot when a person is nearby and restore its configured movement speed when the detection clears. Exposed speed and detection distance as adjustable parameters for the prototype.',
  },
];

const flow = [
  { number: '01', title: 'Set the task', copy: 'The participant works with boxes and target shelves in the virtual room.' },
  { number: '02', title: 'Introduce motion', copy: 'A robot cycles through scripted waypoints and responds to nearby people by slowing down.' },
  { number: '03', title: 'Track task progress', copy: 'Team-built shelf triggers and box counts track task state and provide progress feedback.' },
  { number: '04', title: 'Observe interaction', copy: 'The research setup is designed to examine how people navigate and adapt as they perform the task.' },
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
            <span className="font-mono text-xs text-gray-500 dark:text-gray-400">Cornell Tech Specialization Project • 2023</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-3">Robots Underfoot</h1>
          <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">How do people adapt when a moving robot shares their workspace?</p>
          <p className="mt-4 max-w-3xl text-base text-gray-600 dark:text-gray-400 leading-relaxed">As part of our year-long Cornell Tech specialization project, I built the Unity VR environment and scripted robot behavior for an immersive testbed, translating a human–robot interaction research question into a repeatable shared-space task.</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {['Unity', 'C#', 'XR Interaction Toolkit', 'OpenXR', 'Simulation', 'Human–Robot Interaction'].map((tech) => (
              <span key={tech} className="font-mono text-sm px-2.5 py-1 rounded-md bg-[#FFF1ED] dark:bg-[#FF573320] text-[#FF5733] dark:text-[#FF6B47] border border-[#FFD5C8] dark:border-[#FF573340]">{tech}</span>
            ))}
          </div>
        </header>

        <section className="mb-9" aria-labelledby="scene-heading">
          <h2 id="scene-heading" className="sr-only">Inside the VR prototype</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scenes.map((scene) => (
              <figure key={scene.image} className="overflow-hidden rounded-2xl border border-gray-200 dark:border-[#30363D] bg-white dark:bg-[#161B22] shadow-sm">
                <img src={scene.image} alt={scene.alt} className="w-full aspect-square object-cover" width="1200" height="1200" />
                <figcaption className="p-4 sm:p-5 border-t border-gray-200 dark:border-[#30363D]">
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 mb-2">{scene.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">{scene.copy}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {scene.labels.map((label) => (
                      <span key={label} className="font-mono text-xs px-2 py-1 rounded border border-gray-200 dark:border-[#30363D] bg-gray-50 dark:bg-[#0D1117] text-gray-600 dark:text-gray-400">{label}</span>
                    ))}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">Actual digital screenshots from the Unity VR testbed. These show the prototype, not study observations or measured trajectories.</p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-5 lg:gap-10 py-8 border-y border-gray-200 dark:border-[#30363D]">
          <div>
            <p className="font-mono text-xs font-semibold text-[#FF5733] dark:text-[#FF6B47] uppercase tracking-widest mb-2">Research framing</p>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Turn an everyday interaction into a testable scenario.</h2>
          </div>
          <div className="space-y-3 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>As mobile robots enter human environments, a central design question is how their movement affects people who are already navigating and performing tasks in the same space. Our team explored that question using an immersive, controlled virtual environment rather than relying on a static representation of the room.</p>
            <p>The testbed combines a box-to-shelf task, a scripted mobile robot, and configurable robot behavior. It was designed to make scenarios repeatable while allowing people to move and interact with virtual objects.</p>
          </div>
        </section>

        <section className="py-9">
          <p className="font-mono text-xs font-semibold text-[#FF5733] dark:text-[#FF6B47] uppercase tracking-widest mb-2">My contribution</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-5">Build the room and robot behavior in Unity</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contributions.map((item, i) => (
              <div key={item.title} className="rounded-xl border border-gray-200 dark:border-[#30363D] bg-white dark:bg-[#161B22] p-5">
                <span className="font-mono text-xs font-semibold text-[#FF5733] dark:text-[#FF6B47]">0{i+1}</span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-3 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.copy}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mt-4">Team project: the research question and study design were collaborative. Teammates developed the box-count and shelf-trigger mechanics and contributed to the final robot controller. I also repositioned the task counter in the scene.</p>
        </section>

        <section className="pb-9">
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
          <h2 className="text-2xl font-bold mb-3">A working VR research platform for shared-space scenarios</h2>
          <p className="text-[#D9E9E1] leading-relaxed max-w-3xl">The Unity prototype integrates an interactive room, scripted robot motion, configurable proximity response, and team-built task tracking using the XR Interaction Toolkit and OpenXR. It demonstrates how a spatial human-factors question can be translated into a repeatable interactive simulation. This case study documents the prototype and implementation, not participant-level data or research findings.</p>
        </section>
        <a href="#/projects" className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-[#30363D] text-gray-700 dark:text-gray-300 px-5 py-3 rounded-lg hover:border-[#FF5733] dark:hover:border-[#FF6B47] hover:text-[#FF5733] dark:hover:text-[#FF6B47] transition font-medium">
          Explore other projects <FaArrowRight className="w-3.5 h-3.5" />
        </a>
      </article>
    </div>
  );
}

export default RobotsUnderfootCaseStudy;
