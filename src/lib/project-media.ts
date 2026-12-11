// Add the actual image and video URLs here. Empty strings render labelled placeholders.
// For local files, put them in public/projects/ and use paths such as
// /projects/project-one/01.jpg or /projects/project-one/video.mp4.
// Lovable-hosted assets may also use their existing asset JSON URL references.
type ProjectMedia = { video: string; images: { src: string; label: string }[] };
export const projectMedia: Record<string, ProjectMedia> = {
  "project-one": {
    video: "",
    images: [
      { src: "", label: "Installation view" },
      { src: "", label: "Interaction detail" },
      { src: "", label: "Development / testing" },
    ],
  },
  "project-two": {
    video: "",
    images: [
      { src: "", label: "Original reference" },
      { src: "", label: "Illustration detail" },
      { src: "", label: "Final artwork" },
    ],
  },
  "project-three": {
    video: "",
    images: [
      { src: "", label: "Installation view" },
      { src: "", label: "Gesture interaction" },
      { src: "", label: "TouchDesigner network" },
    ],
  },
  "project-four": {
    video: "",
    images: [
      { src: "", label: "Website interface" },
      { src: "", label: "Facial interaction" },
      { src: "", label: "Interface detail" },
    ],
  },
  "project-five": {
    video: "",
    images: [
      { src: "", label: "Homepage" },
      { src: "", label: "Interaction detail" },
      { src: "", label: "Visual experiments" },
    ],
  },
};
