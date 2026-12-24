// The four chapters of the front page. Images are never cropped: each row shares one height.
// Company facts come from their own public pages and videos (see AGENTS.md). Nothing internal belongs here.
import type { ImageMetadata } from 'astro';
import pad from '../assets/img/rocket-on-pad.jpg';
import team from '../assets/img/thrustmit-team.jpg';
import cubesat from '../assets/img/stewie-cubesat.jpg';
import bench from '../assets/img/stewie-bench.jpg';
import stand from '../assets/img/quadruped-stand.jpg';
import rigged from '../assets/img/quadruped-rig.jpg';
import field from '../assets/img/quadruped-field.jpg';
import rig from '../assets/img/contamination-rig.jpg';
import clean from '../assets/img/camera-clean.jpg';
import water from '../assets/img/camera-water.jpg';
import mud from '../assets/img/camera-mud.jpg';

export type Media =
  | { kind: 'image'; img: ImageMetadata; alt: string; caption: string }
  | { kind: 'youtube'; id: string; title: string; by: string; length: string }
  | { kind: 'clip'; src: string; poster: string; width: number; height: number; label: string; caption: string };

// Width divided by height, used to share one height across a row.
export const ratio = (m: Media) =>
  m.kind === 'image' ? m.img.width / m.img.height : m.kind === 'clip' ? m.width / m.height : 16 / 9;

export interface Chapter {
  id: string; stop: string; where: string; now?: boolean; when: string; bg: string; fg: string;
  work?: string; // folder in src/content/work this chapter already tells about
  title: string; org: string; orgHref: string; orgNote: string; role: string;
  text: string[]; points: { head: string; body: string }[];
  rows: Media[][]; links: { label: string; href: string }[];
}

export const chapters: Chapter[] = [
  {
    id: 'rockets', work: 'stewie', stop: 'Rockets', where: 'thrustMIT', when: '2021 to 2023', bg: '#1d5fa8', fg: '#f3f7fb',
    title: 'First, rockets',
    org: 'thrustMIT', orgHref: 'https://www.thrustmit.in/', orgNote: 'The student rocketry team at Manipal Institute of Technology.',
    role: 'Head of Payload, Launch Operations Lead',
    text: [
      'In June 2023 we took our rocket Altair to New Mexico for the Spaceport America Cup. It flew to just over 10,300 feet, and we recovered it.',
      'I led payloads and launch operations. Our payload was STEWIE, a small three-axis robot designed to hold a platform level while the rocket turned around it.',
    ],
    points: [
      { head: 'Control', body: 'Closed-loop PID with a Kalman filter for state estimation.' },
      { head: 'Packaging', body: 'Robot, electronics and power inside a 4U CubeSat frame.' },
      { head: 'Published', body: 'One paper on STEWIE and one on a new way to deploy payloads.' },
    ],
    rows: [
      [
        { kind: 'image', img: team, alt: 'The team in the desert holding an Indian flag behind their rocket', caption: 'The team in New Mexico' },
        { kind: 'youtube', id: 'h6kPj1NTjTo', title: 'Our trip to Spaceport America Cup ’23', by: 'thrustMIT', length: '1:52' },
      ],
      [
        { kind: 'image', img: pad, alt: 'Red and white rocket standing on its pad in the desert', caption: 'Altair on the pad in New Mexico' },
        { kind: 'image', img: bench, alt: 'Small three-legged robot with a hexagonal top plate on a workbench', caption: 'STEWIE during bench testing' },
        { kind: 'image', img: cubesat, alt: 'Open metal frame holding the robot above its electronics', caption: 'STEWIE and its electronics in the CubeSat frame' },
      ],
    ],
    links: [{ label: 'Read the STEWIE paper', href: 'https://arxiv.org/abs/2411.04046' }, { label: 'See the code', href: 'https://github.com/utkarshanand140/Stewie-Robot' }],
  },
  {
    id: 'legs', work: 'quadruped', stop: 'Legs', where: 'Strider Robotics', when: '2024 to 2025', bg: '#c9d6d3', fg: '#16211f',
    title: 'Then, legs',
    org: 'Strider Robotics', orgHref: 'https://www.strider-robotics.in/', orgNote: 'A spin-off from the Indian Institute of Science in Bengaluru, building four-legged robots for industrial inspection.',
    role: 'Intern, then Associate Electrical Systems Engineer',
    text: [
      'I joined Strider for my bachelor thesis and stayed on for a year to lead the electronics team. A walking robot is hard on its hardware: every step pulls a burst of power, and every joint has to answer on time.',
      'I also built the part you hope never to use: the emergency stop, with a button on the robot and a radio remote.',
    ],
    points: [
      { head: 'Emergency stop', body: 'Either button cuts the power to every motor.' },
      { head: 'Power', body: 'A battery pack that keeps it walking for about 90 minutes.' },
      { head: 'Firmware', body: 'Real-time software linking the robot’s subsystems over CAN.' },
    ],
    rows: [
      [
        { kind: 'youtube', id: 'okUB9jPh9Tw', title: 'Walking outdoors', by: 'Strider Robotics', length: '0:30' },
        { kind: 'image', img: field, alt: 'Four-legged robot walking on a road beside a person in a red hoodie', caption: 'Out for a walk' },
      ],
      [
        { kind: 'image', img: stand, alt: 'Four-legged robot with metal legs resting on a stand', caption: 'A heavy-duty quadruped on its stand' },
        { kind: 'image', img: rigged, alt: 'Four-legged robot on an aluminium test frame', caption: 'On the test frame' },
      ],
    ],
    links: [{ label: 'Read the full story', href: '/work/quadruped/' }, { label: 'Read my bachelor thesis', href: 'https://drive.google.com/file/d/1t88hy3gwzRSf944u6wM3BCv4MBd1ORGP/view' }],
  },
  {
    id: 'senses', work: 'sensor-contamination', stop: 'Senses', where: 'RWTH Aachen', when: '2025 to now', bg: '#7c2436', fg: '#ffeadd',
    title: 'Robots that know when they can’t see',
    org: 'RWTH Aachen University', orgHref: 'https://www.rwth-aachen.de/', orgNote: 'I am studying here for an M.Sc. in Robotic Systems Engineering.',
    role: 'Student project',
    text: [
      'A dirty sensor rarely announces itself. It keeps sending data, and the robot keeps believing it.',
      'I put dust, water and mud in front of a LiDAR and a camera, then built a ROS 2 system that notices the difference and says when the sensors can no longer be trusted. Vishnucharan, Saimothish and Kishore helped collect the data.',
    ],
    points: [
      { head: 'Normal', body: 'The sensors are clean and can be relied on.' },
      { head: 'Reduced', body: 'Something is in the way. Be careful.' },
      { head: 'Critical', body: 'Stop trusting what you see.' },
    ],
    rows: [
      [
        { kind: 'image', img: clean, alt: 'Sharp camera view of a workshop', caption: 'Clean' },
        { kind: 'image', img: water, alt: 'The same workshop, partly blurred by water', caption: 'Water' },
        { kind: 'image', img: mud, alt: 'The same workshop, mostly hidden by dark blotches of mud', caption: 'Mud' },
      ],
      [
        { kind: 'image', img: rig, alt: 'LiDAR, camera and green status light on a test rig', caption: 'The test rig. Green means the sensors are clean' },
        { kind: 'clip', src: '/media/contamination-demo.mp4', poster: '/media/contamination-demo.jpg', width: 540, height: 960, label: 'Video: the status light turns red after the sensors are sprayed, and green again after they are wiped', caption: 'Spray, red light, wipe, green light' },
        { kind: 'clip', src: '/media/contamination-pov.mp4', poster: '/media/contamination-pov.jpg', width: 540, height: 960, label: 'Close-up video: the status light turns from green to red as the sensors are sprayed', caption: 'Water hits the sensors and the light turns red' },
      ],
    ],
    links: [{ label: 'Read the full story', href: '/work/sensor-contamination/' }, { label: 'See the code and data', href: 'https://github.com/utkarshanand140/sensor-contamination-detection-ros2' }],
  },
  {
    id: 'safety', stop: 'Safety', where: 'Synapticon', now: true, when: 'November 2026 to now', bg: '#ff8a80', fg: '#2a1013',
    title: 'A stopped robot isn’t always a safe one',
    org: 'Synapticon', orgHref: 'https://www.synapticon.com/en/products/positron-safety-ai', orgNote: 'A company near Stuttgart that makes drives, actuators and safety systems for robots.',
    role: 'My current internship: Robot Software Integration',
    text: [
      'The emergency stop I built at Strider cut the power to every motor. Do that to a humanoid and it loses its balance and falls, perhaps onto someone.',
      'Synapticon’s Positron Safety AI takes another route: keep the robot in control while it reacts to a fault. I work on software integration in that team.',
    ],
    points: [
      { head: 'Safe motion', body: 'Watches speed, position and torque across the whole robot.' },
      { head: 'Human detection', body: 'Uses cameras to find people in 3D, on every side.' },
      { head: 'Behaviour', body: 'Judges when an ordinary action is becoming a risky one.' },
    ],
    rows: [
      [{ kind: 'youtube', id: 'ggiV4a1I-2g', title: 'How we make humanoid robots safe', by: 'Synapticon', length: '2:11' }],
    ],
    links: [{ label: 'More about Positron Safety AI', href: 'https://www.synapticon.com/en/products/positron-safety-ai' }],
  },
];
