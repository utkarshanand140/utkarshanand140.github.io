// Facts come from the previous website, the CV in that repo, and project READMEs.
// Do not add a claim or a number here without a source.

export const person = {
  name: 'Utkarsh Anand',
  role: 'Robotics systems engineer',
  now: 'Robot Software Integration Intern, Synapticon',
  place: 'Germany',
  statement: 'I work on robots that stay predictable when something goes wrong.',
  description:
    'I am an M.Sc. robotics student at RWTH Aachen University, working on safe robot operation at Synapticon. Before this I led the electronics work on heavy-duty quadrupeds at Strider Robotics, from battery systems to emergency stops.',
};

export const features = [
  'RF-based emergency stop systems for quadrupeds',
  'Battery management for high transient locomotion loads',
  'RTOS firmware on STM32, CAN and CAN-FD',
  'LiDAR and camera health monitoring in ROS 2',
  'PCB design in KiCad',
  'Python, C, C++, MATLAB',
];

export const links = [
  { label: 'Email', href: 'mailto:utkarshanand221@gmail.com', text: 'utkarshanand221@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/utkarshanand140', text: 'utkarshanand140' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/utkarsh-anand-93260617b/', text: 'utkarsh-anand' },
  { label: 'Scholar', href: 'https://scholar.google.com/citations?hl=en&user=yC0mb4YAAAAJ', text: 'Google Scholar' },
];

export const history = [
  { from: '2026-11', to: '', org: 'Synapticon', role: 'Robot Software Integration Intern', note: 'Software integration in the Positron Safety AI team, focused on reliable and safe robot operation.' },
  { from: '2024-07', to: '2025-07', org: 'Strider Robotics, ARTPARK (IISc)', role: 'Associate Electrical Systems Engineer', note: 'Led the electronics team: system design and embedded firmware for heavy-duty agile quadrupeds.' },
  { from: '2024-01', to: '2024-06', org: 'Strider Robotics, ARTPARK (IISc)', role: 'Robotics Embedded Systems Intern', note: 'Battery and safety systems: BMS integration and emergency stop mechanisms.' },
  { from: '2023-11', to: '2023-12', org: 'Boltzmann Labs', role: 'Deep Learning Research Intern', note: 'Reward-based LLMs for peptide generation and binding prediction models.' },
  { from: '2023-07', to: '2023-11', org: 'IIT Roorkee', role: 'Power Electronics Intern', note: 'Solar-powered sensing devices for trees: PCBs and power electronics.' },
  { from: '2023-01', to: '2023-06', org: 'Indian Institute of Science', role: 'Summer Research Fellow', note: 'Neural networks for multiphase flow computations; a web app for gas carburizing simulation.' },
  { from: '2022-12', to: '2023-01', org: 'DRDO', role: 'Computer Vision Intern', note: 'Automated image annotation tool that cut annotation time by 96%.' },
  { from: '2021-10', to: '2023-09', org: 'thrustMIT rocketry team', role: 'Head of Payload, Launch Operations Lead', note: 'Payloads for a 10,000 ft sounding rocket, with a published patent application for the deployment mechanism.' },
];

export const publications = [
  { year: 2024, title: 'Design and control of a robotic payload stabilization mechanism for rocket flights', authors: 'U. Anand, D. Parekh, T. P. G. Singh, H. S. Yadav, R. S. Moorthy', venue: 'arXiv:2411.04046', href: 'https://arxiv.org/abs/2411.04046' },
  { year: 2023, title: 'Design and analysis of a novel radial deployment mechanism of payloads in sounding rockets', authors: 'T. P. G. Singh, U. Anand, T. Agrawal', venue: 'arXiv:2310.19673', href: 'https://arxiv.org/abs/2310.19673' },
  { year: 2023, title: 'Optimization of a Runge-Kutta 4th order method-based airbrake control system for high-speed vehicles using neural networks', authors: 'U. Anand, T. Agrawal', venue: 'MAES 2023', href: 'https://arxiv.org/abs/2307.12038' },
];

export const patents = [
  { year: 2023, title: 'Smart scrub with posture correction', number: '202341056831' },
  { year: 2023, title: 'Payload deployment mechanism in sounding rocket', number: '202341075776' },
];

export const education = [
  { years: '2025 to present', degree: 'M.Sc. Robotics Systems Engineering', school: 'RWTH Aachen University' },
  { years: '2020 to 2024', degree: 'B.Tech. Electrical and Electronics Engineering', school: 'Manipal Institute of Technology' },
];

export const awards = [
  { year: 2022, title: 'IASc-INSA-NASI Summer Research Fellowship' },
  { year: 2023, title: '2nd place, Design Dentaverse 1.0 hackathon (smart scrub)' },
];

export const writing = [
  { date: '2025-01-27', title: 'Reinforcement Learning series 01: an introduction to RL' },
  { date: '2024-09-07', title: 'Working with W5500 on Arduino microcontrollers' },
  { date: '2024-04-05', title: 'Leveraging Lazy Predict' },
  { date: '2024-03-29', title: 'Top tools and resources for researchers in 2024' },
];
