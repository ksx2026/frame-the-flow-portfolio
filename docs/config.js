// Edit this file to change names, animation timings, and media.

// All adjustable settings for the homepage experience live here.
const settings = {
  name: "Portfolio",
  titleImage: "title.png",
  videos: { desktop: "videos/desktop.mp4", mobile: "videos/mobile.mp4", mobileMaxWidth: 768 },
  intro: {
    titleWidth: "clamp(300px, 80vw, 1040px)", // title image width; height follows its own aspect ratio
    slideUpMs: 1400, // title rises from below to centre
    holdMs: 700, // title rests in the centre
    fadeOutMs: 1100, // title scales up while fading out
    fadeScale: 1.12, // final scale of the title
    blurPx: 18, // background blur during the intro
    unblurMs: 1600, // blur fades to zero after the title is gone
  },
  gallery: {
    secondsPerLoop: 40, // higher = slower
    coverSize: "clamp(84px, 11vw, 150px)", // every cover is a square of this size
    coverRadius: "14px",
    coverBlurPx: 4, // soft blur on covers until one is opened
    coverEdgeSoftness: "14%", // how far the soft edge reaches into each cover
    gap: "clamp(70px, 11vw, 170px)", // space between covers
    loopGap: "calc(clamp(70px, 11vw, 170px) * 4)", // space after the last cover, before the loop starts again
    verticalPosition: "50%", // distance of the row's centre from the top of the screen
    fadeInMs: 900,
  },
  topTitle: {
    width: "clamp(140px, 22vw, 300px)", // small title shown at the top after the intro
    top: "clamp(20px, 4vh, 48px)",
    fadeInMs: 1000,
  },
  coverLabel: {
    square: "", // blue square image URL; empty = plain blue square
    fontSize: "11px",
    offset: "8px", // space above the cover and in from its left edge
  },
  interactions: {
    proximityPx: 48,
    shyBlurPx: 2.5,
    shyScale: 1.045,
    trailIntervalMs: 45,
    trailDurationMs: 650,
    burstDurationMs: 550,
    maxParticles: 36,
    idleLabelIntervalMs: 4200,
  },
  expanded: {
    frameWidth: "min(88vw, 440px)", // white frame around the opened cover
    frameRadius: "24px",
    imageRadius: "16px",
    openMs: 550, // grow / shrink duration
  },
};

const projects = [
  {
    slug: "project-one",
    title: "Until It Feels Right",
    cover: "projects/project1.png",
    description: "An interactive installation inspired by my personal experiences of OCD.",
  },
  {
    slug: "project-two",
    title: "Firing Elixirs at Jade Grotto: An Illustrative Adaptation",
    cover: "projects/project2.png",
    description: "An illustrative reinterpretation of a classical Chinese painting.",
  },
  {
    slug: "project-three",
    title: "The Irreversible Gaze",
    cover: "projects/project3.jpg",
    description: "An interactive installation using TouchDesigner and Leap Motion.",
  },
  {
    slug: "project-four",
    title: "Who Is She?",
    cover: "projects/project4.png",
    description:
      "An interactive facial recognition website that satirises the hidden biases and discrimination embedded in AI systems.",
  },
  {
    slug: "project-five",
    title: "Meme World",
    cover: "projects/project5.png",
    description: "An interactive website exploring the world of internet memes.",
  },
];

// Add the actual image and video URLs here. Empty strings render labelled placeholders.
// For local files, put them in public/projects/ and use paths such as
// /projects/project-one/01.jpg or /projects/project-one/video.mp4.
// Lovable-hosted assets may also use their existing asset JSON URL references.
const projectMedia = {
  "project-one": {
    video: "projects/project-one/video.mp4",
    images: [
      { src: "projects/project-one/01.jpg", label: "Installation view" },
      { src: "projects/project-one/02.jpg", label: "Interaction detail" },
      { src: "projects/project-one/03.jpg", label: "Development / testing" },
    ],
  },
  "project-two": {
    video: "projects/project-two/video.mp4",
    images: [
      { src: "projects/project-two/01.jpg", label: "Original reference" },
      { src: "projects/project-two/02.jpg", label: "Illustration detail" },
      { src: "projects/project-two/03.jpg", label: "Final artwork" },
    ],
  },
  "project-three": {
    video: "projects/project-three/video.mp4",
    images: [
      { src: "projects/project-three/01.jpg", label: "Installation view" },
      { src: "projects/project-three/02.jpg", label: "Gesture interaction" },
      { src: "projects/project-three/03.jpg", label: "TouchDesigner network" },
    ],
  },
  "project-four": {
    video: "projects/project-four/video.mp4",
    images: [
      { src: "projects/project-four/01.jpg", label: "Website interface" },
      { src: "projects/project-four/02.jpg", label: "Facial interaction" },
      { src: "projects/project-four/03.jpg", label: "Interface detail" },
    ],
  },
  "project-five": {
    video: "projects/project-five/video.mp4",
    images: [
      { src: "projects/project-five/01.jpg", label: "Homepage" },
      { src: "projects/project-five/02.jpg", label: "Interaction detail" },
      { src: "projects/project-five/03.jpg", label: "Visual experiments" },
    ],
  },
};

window.PORTFOLIO_DATA = {settings, projects, projectMedia};
