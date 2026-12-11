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
    titleWidth: "clamp(215px, 40vw, 520px)", // title image width; height follows its own aspect ratio
    slideUpMs: 1400, // title rises from below to centre
    holdMs: 700, // title rests in the centre
    fadeOutMs: 1100, // title scales up while fading out
    fadeScale: 1.12, // final scale of the title
    blurPx: 18, // background blur during the intro
    unblurMs: 1600, // blur fades to zero after the title is gone
  },
  gallery: {
    secondsPerLoop: 40, // higher = slower
    coverHeight: "clamp(160px, 22vw, 300px)", // width follows each image's own aspect ratio
    gap: "clamp(16px, 3vw, 40px)",
    verticalPosition: "50%", // distance of the row's centre from the top of the screen
    fadeInMs: 900,
  },
};

export const projects = [
  { slug: "project-one", title: "Project One", cover: cover1.url, description: "Describe this project." },
  { slug: "project-two", title: "Project Two", cover: cover2.url, description: "Describe this project." },
  { slug: "project-three", title: "Project Three", cover: cover3.url, description: "Describe this project." },
  { slug: "project-four", title: "Project Four", cover: cover4.url, description: "Describe this project." },
  { slug: "project-five", title: "Project Five", cover: cover5.url, description: "Describe this project." },
];
