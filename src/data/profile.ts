// Facts come from the previous website, the CV in that repo, and project READMEs.
// Do not add a claim or a number here without a source.

export const person = {
  name: 'Utkarsh Anand',
  role: 'Robotics engineer',
  now: 'Robot Software Integration Intern, Synapticon',
  place: 'Germany',
  study: { degree: 'M.Sc. Robotic Systems Engineering', at: 'RWTH Aachen University', note: 'A German University of Excellence and a member of TU9, the alliance of leading technical universities.' },
  statement: 'I work on robots that stay safe and reliable when something goes wrong.',
  intro: [
    'I trained as an electrical engineer and kept ending up next to robots: one inside a rocket, then a few that walk.',
    'Now I am at RWTH Aachen University, doing my master’s in Robotic Systems Engineering, and I work on robot software at Synapticon. What interests me most right now is functional safety: making sure a robot does the right thing when a part of it fails.',
  ],
  focus: ['Functional safety', 'Safe, reliable robots', 'More robotics projects'],
};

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
  { years: '2025 to present', degree: 'M.Sc. Robotic Systems Engineering', school: 'RWTH Aachen University' },
  { years: '2020 to 2024', degree: 'B.Tech. Electrical and Electronics Engineering', school: 'Manipal Institute of Technology' },
];

export const awards = [
  { year: 2022, title: 'IASc-INSA-NASI Summer Research Fellowship' },
  { year: 2023, title: '2nd place, Design Dentaverse 1.0 hackathon (smart scrub)' },
];

// Older circuit board work, kept to one sentence on purpose.
export const boards = [
  { title: 'an analog to I2C converter', href: 'https://drive.google.com/drive/folders/1ufRh2NZzXsDTam_lf5W0o3Z7jw3xE2hi' },
  { title: 'a posture-correcting scrub', href: 'https://drive.google.com/drive/folders/1eBk3MGH6kwdtt6H7Ej7JfL8uCO4_Dj8D' },
  { title: 'a solar sensor for trees', href: '' },
];
