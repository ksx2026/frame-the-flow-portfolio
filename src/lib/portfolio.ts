// All adjustable settings for the homepage experience live here.
export const settings = {
  name: "Alex Morgan",
  videos: { desktop: "/videos/desktop.mp4", mobile: "/videos/mobile.mp4", mobileMaxWidth: 768 },
  intro: {
    slideUpMs: 1400, // title rises from below to centre
    holdMs: 700, // title rests in the centre
    fadeOutMs: 1100, // title scales up while fading out
    fadeScale: 1.12, // final scale of the title
    blurPx: 18, // background blur during the intro
    unblurMs: 1600, // blur fades to zero after the title is gone
  },
  gallery: {
    secondsPerLoop: 40, // higher = slower
    coverWidth: "clamp(200px, 26vw, 360px)",
    coverAspect: "4 / 3",
    gap: "clamp(16px, 3vw, 40px)",
    verticalPosition: "50%", // distance of the row's centre from the top of the screen
    fadeInMs: 900,
  },
};

// Put your cover images in public/projects/ with these file names.
export const projects = [
  { slug: "project-one", title: "Project One", cover: "/projects/project-1.jpg", description: "Describe this project." },
  { slug: "project-two", title: "Project Two", cover: "/projects/project-2.jpg", description: "Describe this project." },
  { slug: "project-three", title: "Project Three", cover: "/projects/project-3.jpg", description: "Describe this project." },
  { slug: "project-four", title: "Project Four", cover: "/projects/project-4.jpg", description: "Describe this project." },
  { slug: "project-five", title: "Project Five", cover: "/projects/project-5.jpg", description: "Describe this project." },
];
