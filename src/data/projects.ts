// Temporary list for the design rounds. It moves to src/content/work/ once a design is approved.
import contamination from '../assets/img/contamination-rig.jpg';
import quadruped from '../assets/img/quadruped-stand.jpg';
import stewie from '../assets/img/stewie-cad.jpg';
import visiontag from '../assets/img/visiontag.jpg';
import i2c from '../assets/img/pcb-i2c.jpg';
import scrub from '../assets/img/pcb-scrub.jpg';
import tree from '../assets/img/pcb-tree.jpg';
import site from '../assets/img/thrustmit-site.jpg';

export const lead = [
  {
    title: 'Sensor contamination detection', year: '2026', image: contamination,
    alt: 'LiDAR, stereo camera and green status light mounted on a test rig by a window',
    caption: 'Test rig with SICK LiDAR, camera and status light',
    summary: 'A robot should know when dust, water or mud has blinded its sensors. This ROS 2 system fuses LiDAR and camera signals and reports Normal, Reduced or Critical.',
    spec: [['Sensors', 'LiDAR, RGB camera'], ['Stack', 'ROS 2 Jazzy, Python, OpenCV'], ['Output', 'Three health states'], ['Team', 'Four students']],
  },
  {
    title: 'Quadruped battery and emergency stop', year: '2024', image: quadruped,
    alt: 'Four-legged robot with metal actuators resting on a black stand in a lab',
    caption: 'MULE quadruped on its stand',
    summary: 'Bachelor thesis work at Strider Robotics: fitting a battery management system to a quadruped, designing its emergency stop and writing the RTOS firmware.',
    spec: [['Scope', 'BMS, e-stop, firmware'], ['Firmware', 'Embedded RTOS'], ['Role', 'Intern, then engineer'], ['Place', 'Bengaluru']],
  },
];

export const more = [
  { title: 'STEWIE payload stabiliser', year: '2023', kind: 'Robotics', image: stewie, note: '3-DoF parallel manipulator, flown on the sounding rocket Altair', href: 'https://github.com/utkarshanand140/Stewie-Robot' },
  { title: 'ROS Workspace Analyzer', year: '2026', kind: 'Software', image: undefined, note: 'Inspect a ROS 2 workspace in the browser, without installing ROS', href: 'https://utkarshanand140.github.io/ros-repo-analyzer/' },
  { title: 'VisionTag', year: '2024', kind: 'Computer vision', image: visiontag, note: 'Desktop tool that auto-annotates image datasets', href: 'https://github.com/utkarshanand140/VisionTag' },
  { title: 'Analog to I2C converter', year: '2023', kind: 'Electronics', image: i2c, note: 'Microcontroller board, designed in KiCad', href: 'https://drive.google.com/drive/folders/1ufRh2NZzXsDTam_lf5W0o3Z7jw3xE2hi' },
  { title: 'Smart scrub', year: '2023', kind: 'Electronics', image: scrub, note: 'Electronics for posture correction scrubs', href: 'https://drive.google.com/drive/folders/1eBk3MGH6kwdtt6H7Ej7JfL8uCO4_Dj8D' },
  { title: 'Solar tree sensor module', year: '2023', kind: 'Electronics', image: tree, note: 'Sensor board that mounts on trees', href: '' },
  { title: 'thrustMIT website', year: '2022', kind: 'Web', image: site, note: 'Website for the student rocketry team', href: 'https://www.thrustmit.in/' },
];
