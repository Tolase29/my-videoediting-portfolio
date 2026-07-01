// Helper to convert Google Drive share link to embed and thumbnail URLs
const driveEmbed = (id) => `https://drive.google.com/file/d/${id}/preview`;
const driveThumbnail = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w800`;

export const projects = [
  {
    id: 1,
    title: "Viral Algorithm Edit",
    category: "Short Form Content",
    description: "Bite-sized, high-retention short form video engineered for the algorithm.",
    thumbnail: driveThumbnail("1X0JIq1NnfVBY6EN6gZGbb-XjYGkGc-cw"),
    videoUrl: driveEmbed("1X0JIq1NnfVBY6EN6gZGbb-XjYGkGc-cw"),
  },
  {
    id: 2,
    title: "Video Editing",
    category: "Short Form Content",
    description: "Polished video edit with smooth cuts and transitions.",
    thumbnail: driveThumbnail("1L-_diR-8wArRCTEWxkKsp2nzD4xOsiA5"),
    videoUrl: driveEmbed("1L-_diR-8wArRCTEWxkKsp2nzD4xOsiA5"),
  },
  {
    id: 3,
    title: "Devin Jatho Style",
    category: "Short Form Content",
    description: "High-energy short form content in the Devin Jatho editing style.",
    thumbnail: driveThumbnail("1-PvDMaQZLNQRQYJZf6NBmvfcgSgsjorY"),
    videoUrl: driveEmbed("1-PvDMaQZLNQRQYJZf6NBmvfcgSgsjorY"),
  },
  {
    id: 4,
    title: "Iman Gadzhi",
    category: "Short Form Content",
    description: "Fast-paced, highly engaging edit inspired by Iman Gadzhi's content style.",
    thumbnail: driveThumbnail("1tvT2Is_kcqOV83jvt_Mkfqu7IhYfUvu6"),
    videoUrl: driveEmbed("1tvT2Is_kcqOV83jvt_Mkfqu7IhYfUvu6"),
  },
  {
    id: 5,
    title: "Real Estate Coach",
    category: "Short Form Content",
    description: "Professional real estate coaching content with premium motion design.",
    thumbnail: driveThumbnail("1jfk2Fj6hCeRGOV21DJfoK1uRKp866DCz"),
    videoUrl: driveEmbed("1jfk2Fj6hCeRGOV21DJfoK1uRKp866DCz"),
  },
  {
    id: 6,
    title: "Real Estate Edit",
    category: "Short Form Content",
    description: "Sleek promotional real estate edit with trendy cuts and transitions.",
    thumbnail: driveThumbnail("1SFJSXBcVEVpXCDjanhHRFBLENX96KaSL"),
    videoUrl: driveEmbed("1SFJSXBcVEVpXCDjanhHRFBLENX96KaSL"),
  },
];
