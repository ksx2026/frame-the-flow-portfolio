import desktopVideo from "../assets/desktop.mp4.asset.json";
import mobileVideo from "../assets/mobile.mp4.asset.json";
import titleImage from "../assets/title.png.asset.json";
import cover1 from "../assets/project1.png.asset.json";
import cover2 from "../assets/project2.png.asset.json";
import cover3 from "../assets/project3.jpg.asset.json";
import cover4 from "../assets/project4.png.asset.json";
import cover5 from "../assets/project5.png.asset.json";

// All adjustable settings for the homepage experience live here.
export const settings = {
  name: "Alex Morgan",
  titleImage: titleImage.url,
  videos: { desktop: desktopVideo.url, mobile: mobileVideo.url, mobileMaxWidth: 768 },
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

export const projects = [
  {
    slug: "project-one",
    title: "Until It Feels Right",
    cover: cover1.url,
    description: "An interactive installation inspired by my personal experiences of OCD.",
  },
  {
    slug: "project-two",
    title: "Firing Elixirs at Jade Grotto: An Illustrative Adaptation",
    cover: cover2.url,
    description: "An illustrative reinterpretation of a classical Chinese painting.",
  },
  {
    slug: "project-three",
    title: "The Irreversible Gaze",
    cover: cover3.url,
    description: "An interactive installation using TouchDesigner and Leap Motion.",
  },
  {
    slug: "project-four",
    title: "Who Is She?",
    cover: cover4.url,
    description:
      "An interactive facial recognition website that satirises the hidden biases and discrimination embedded in AI systems.",
  },
  {
    slug: "project-five",
    title: "Meme World",
    cover: cover5.url,
    description: "An interactive website exploring the world of internet memes.",
  },
];
