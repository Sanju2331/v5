export const driveImg = (id: string) => `https://lh3.googleusercontent.com/d/${id}=w1600`;
export const driveThumb = (id: string) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w1600`;

export type MediaItem = {
  src: string;
  alt: string;
  tag: "Aerial" | "Photos" | "Videos";
  desc: string;
  drive?: string;
};

export const droneImages: { id: string; alt: string; desc: string }[] = [
  { id: "1uYeTulZkbyRLOpBtyJh5JAY1YUPwqxGD", alt: "Drone view over the orchards", desc: "Wide drone pass over the pomegranate and mosambi blocks." },
  { id: "1Ard48FpHqK0wH5rBJ8hEkIYidNXQMfXU", alt: "Aerial pass across the farm", desc: "Aerial sweep across cultivated rows and internal roads." },
  { id: "1dPMsSLrjZx7_aHJOrouawPfVidC0vNKa", alt: "Top-down field pattern", desc: "Top-down view of drip-irrigated planting rows." },
  { id: "1zZMAruXhScBg34L0WAhRlRTMXsLll1JU", alt: "Late afternoon canopy", desc: "Late afternoon light over the orchard canopy." },
  { id: "1Bazmavj74CBmUrPzr6fTXdCJOPZg2rlH", alt: "Rows seen from above", desc: "Precise row spacing for machinery and root development." },
  { id: "1v0W7c7TdSfAumgHwgEQDgooemTUhxwkW", alt: "Golden hour drone shot", desc: "Golden hour shot capturing the scale of the project." },
  { id: "1t6G6YKUvmkaobUYBpibzbxA6rpHR8uX_", alt: "Wide aerial of the project", desc: "Wide aerial showing orchards and surroundings." },
  { id: "1oU0q2T8aIWvgG5AegX4Ez-h5Iz7MkTIL", alt: "Pond and irrigation from drone", desc: "Storage pond anchoring our nine-month water security." },
];

export const photos: { id: string; alt: string; desc: string }[] = [
  { id: "1NZizG-4XC0WoVLHWEO4mGD3xHNkoMVNs", alt: "On the ground at the farm", desc: "Soil prep and young plantings on site." },
  { id: "1ew9y9YLWnKE7471zYmo5YQgxf-3gkHrw", alt: "Crops up close", desc: "Close-up of a fruiting branch — natural farming." },
  { id: "1GRzEEhmMeIaORintol3FcO1QH4wPKCxy", alt: "Field walk", desc: "Routine crop health check in the orchard." },
  { id: "12qHFtIElFQUPIpveriGyp0NNiA3spfSM", alt: "Orchard rows", desc: "Mature orchard rows with drip lines and mulch." },
  { id: "1xicG1ep7iNecck0ZMqp73dLzk4OyFrbU", alt: "Workers on site", desc: "Trained team handling pruning and monitoring." },
  { id: "1EysMjmmigCmWkFNnmRg1KcWvjik24old", alt: "Inside the project", desc: "Fencing, internal roads and signage." },
  { id: "1hZyNVlOqWg_Om7_qBFmZqsi1AA-3W_vD", alt: "Water infrastructure", desc: "Part of the 4 km underground pipeline." },
  { id: "17r3N67eyxAhXouhHiNGD_Ehesq6EWYXS", alt: "Sustainable farming in action", desc: "Composting and organic inputs feeding the soil." },
  { id: "1ZAoXR8jH869xOLuWYI36eiPXWa831Ov3", alt: "Healthy young crops", desc: "Young plants establishing strong root systems." },
  { id: "1B0yjX4EDeBiLEn7SJ6iBrUoKmayD6zF2", alt: "Smart agriculture site", desc: "Sensor station capturing live soil and weather data." },
  { id: "1Vxb1ukoK_zSNwwdMPLjd70yZ3DMR2jft", alt: "Plot view from the ground", desc: "What an owner sees on a site visit." },
  { id: "1Njc9cOmKTdWHk5ZmkeVuGAESWZu-_ecI", alt: "Cloud farming up close", desc: "A closer look at the cloud farming model." },
];

export const videos: { id: string; alt: string; desc: string }[] = [
  { id: "1aI-eYCzWRIewSxFDh23fCmI6Imjf2Ntx", alt: "Drone flyover — opening pass", desc: "Opening drone flyover of the full project." },
  { id: "1CC169DZY0DLKz66PSOmFI_dLIxVvVFX9", alt: "Drone flyover — orchard rows", desc: "Low-altitude pass along the orchard rows." },
  { id: "1g-u2T3uSrNXBEL7mojy1aOp3rJF4pgRn", alt: "Drone descent over the canopy", desc: "Slow drone descent — from sky to crop." },
  { id: "1lQ8XQhH1tzQpEyT2oWJiFwMYcxMwV9tb", alt: "Evening drone sequence", desc: "Evening sequence over the farm." },
  { id: "1Xp6pgcDjkInSlQRHy7Xs3xt1pEs7IGAd", alt: "Wide aerial sweep", desc: "Wide sweep covering orchards, ponds and roads." },
  { id: "17kFmbKywW4jxNT0r5Eb-Lz6wWnuc6crg", alt: "Sunset flight over the farm", desc: "Cinematic sunset flight over the project." },
];

export const allMedia: MediaItem[] = [
  ...droneImages.map((d) => ({ src: driveImg(d.id), alt: d.alt, desc: d.desc, tag: "Aerial" as const })),
  ...photos.map((d) => ({ src: driveImg(d.id), alt: d.alt, desc: d.desc, tag: "Photos" as const })),
  ...videos.map((d) => ({ src: driveThumb(d.id), alt: d.alt, desc: d.desc, tag: "Videos" as const, drive: d.id })),
];

export function driveFileId(input: string): string | null {
  const m = input.match(/\/file\/d\/([A-Za-z0-9_-]+)/) || input.match(/[?&]id=([A-Za-z0-9_-]+)/);
  if (m) return m[1];
  if (/^[A-Za-z0-9_-]{20,}$/.test(input)) return input;
  return null;
}

export function driveEmbedUrl(input: string): string | null {
  const id = driveFileId(input);
  return id ? `https://drive.google.com/file/d/${id}/preview` : null;
}