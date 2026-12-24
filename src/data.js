const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const heroTiles = [
  { src: img('hero-studio.jpg'), alt: 'Design team collaborating around laptops in the studio', label: 'TYPE IN\nMOTION', big: true },
  { src: img('hero-neon.jpg'), alt: 'Violet and magenta light trails in the dark', label: 'Aa', aa: true },
  { src: img('hero-camera.jpg'), alt: 'Film clapperboard held up on a desert set', label: '3D / FILM / WEB' },
  { src: img('hero-abstract.jpg'), alt: 'Flowing violet, orange and blue 3D waves', label: 'EST. 2019\nCAIRO → WORLD' },
];

export const projects = [
  { id: 'pulse', cat: 'motion', wide: true, play: true, word: 'PULSE',
    src: img('work-festival.jpg'), alt: 'Festival crowd silhouetted against a glowing stage',
    title: 'Pulse Festival — Title Sequence', meta: 'Motion · 2026',
    text: 'A 40-second opening film where the lineup types itself in time with the bassline.' },
  { id: 'velora', cat: 'branding', serif: true, word: 'Velora',
    src: img('work-skincare.jpg'), alt: 'Facial treatment being applied in a skincare studio',
    title: 'Velora — Identity', meta: 'Branding · 2025',
    text: 'A skincare identity built on one flexible arc that bends across every surface.' },
  { id: 'orbit', cat: 'digital', word: 'ORBIT°',
    src: img('work-headphones.jpg'), alt: 'Black wireless headphones on a bold yellow background',
    title: 'Orbit — Product Launch Site', meta: 'Digital · 2025',
    text: 'Scroll-driven 3D storytelling that lifted pre-orders 3.2× in launch week.' },
  { id: 'kinetic', cat: 'motion', play: true, word: 'KINETIC',
    src: img('work-payment.jpg'), alt: 'Customer paying by phone at a cafe counter',
    title: 'Kinetic Bank — Brand Film', meta: 'Motion · 2024',
    text: 'Numbers become choreography in a launch film for a challenger bank.' },
  { id: 'nova', cat: 'branding', word: 'NOVA—9',
    src: img('work-rocket.jpg'), alt: 'Rocket lifting off over water with a huge smoke cloud',
    title: 'Nova-9 — Naming & Identity', meta: 'Branding · 2024',
    text: 'A space-tourism startup named, voiced and dressed for lift-off.' },
  { id: 'waveform', cat: 'digital', wide: true, word: 'WAVEFORM',
    src: img('work-light.jpg'), alt: 'Blue confetti and light bursting over an exhibition crowd',
    title: 'Waveform — Interactive Exhibition', meta: 'Digital · 2023',
    text: 'Visitors conduct a wall of type with their hands — 60,000 people played in one season.' },
];

export const stats = [
  { target: 120, suffix: '+', label: 'projects shipped' },
  { target: 26, suffix: '', label: 'international awards' },
  { target: 9, suffix: '', label: 'countries, one studio' },
  { target: 98, suffix: '%', label: 'clients who return' },
];

export const capabilities = [
  { title: 'Brand Identity', text: 'Strategy, naming, logo systems, typography and guidelines — identities designed to move from day one, not adapted to motion later.',
    chips: ['Strategy & naming', 'Visual identity', 'Brand guidelines', 'Art direction'] },
  { title: 'Motion & Film', text: 'Title sequences, brand films, social toolkits and 3D worlds. If it plays on a screen, we can choreograph it.',
    chips: ['Brand films', '3D & animation', 'Social toolkits', 'Sound direction'] },
  { title: 'Digital & Interactive', text: 'Launch sites, interactive exhibitions and web experiences where scroll, cursor and gesture become part of the story.',
    chips: ['Launch websites', 'WebGL & interaction', 'Installations', 'Prototyping'] },
  { title: 'Campaigns', text: 'Key visuals and campaign systems that hold together from a billboard to a six-second cutdown.',
    chips: ['Campaign concepts', 'Key visuals', 'OOH & print', 'Rollout systems'] },
];

export const steps = [
  { n: '01', title: 'Listen', text: 'A working session, not a brief form. We find the one true thing your brand can own.' },
  { n: '02', title: 'Choreograph', text: 'Routes in motion from the first review — you judge movement, not static moodboards.' },
  { n: '03', title: 'Build', text: 'Design and code in the same room. Weekly demos, no big-reveal surprises.' },
  { n: '04', title: 'Launch', text: 'Toolkits, guidelines and training so your team can keep the brand moving without us.' },
];
