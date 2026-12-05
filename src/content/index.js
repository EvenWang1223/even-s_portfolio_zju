import zh from "./zh.json";
import en from "./en.json";
import profilePhoto from "../assets/profile-wang-photo.jpg";
import projectChime from "../assets/projects/project-chime.jpg";
import yunjin1 from "../assets/projects/yunjin-1.jpg";
import yunjin2 from "../assets/projects/yunjin-2.jpg";
import yunjin3 from "../assets/projects/yunjin-3.jpg";
import yunjin4 from "../assets/projects/yunjin-4.jpg";
import fenghua1 from "../assets/projects/fenghua-1.jpg";
import fenghua2 from "../assets/projects/fenghua-2.jpg";
import fenghua3 from "../assets/projects/fenghua-3.jpg";
import fenghua4 from "../assets/projects/fenghua-4.jpg";
import feiyi1 from "../assets/projects/feiyi-1.jpg";
import feiyi2 from "../assets/projects/feiyi-2.jpg";
import feiyi3 from "../assets/projects/feiyi-3.jpg";
import feiyi4 from "../assets/projects/feiyi-4.jpg";
import qingfeng1 from "../assets/projects/qingfeng-1.jpg";
import qingfeng2 from "../assets/projects/qingfeng-2.jpg";
import qingfeng3 from "../assets/projects/qingfeng-3.jpg";
import qingfeng4 from "../assets/projects/qingfeng-4.jpg";

const images = {
  "assets/profile-wang-photo.jpg": profilePhoto,
  "assets/projects/project-chime.jpg": projectChime,
  "assets/projects/yunjin-1.jpg": yunjin1,
  "assets/projects/yunjin-2.jpg": yunjin2,
  "assets/projects/yunjin-3.jpg": yunjin3,
  "assets/projects/yunjin-4.jpg": yunjin4,
  "assets/projects/fenghua-1.jpg": fenghua1,
  "assets/projects/fenghua-2.jpg": fenghua2,
  "assets/projects/fenghua-3.jpg": fenghua3,
  "assets/projects/fenghua-4.jpg": fenghua4,
  "assets/projects/feiyi-1.jpg": feiyi1,
  "assets/projects/feiyi-2.jpg": feiyi2,
  "assets/projects/feiyi-3.jpg": feiyi3,
  "assets/projects/feiyi-4.jpg": feiyi4,
  "assets/projects/qingfeng-1.jpg": qingfeng1,
  "assets/projects/qingfeng-2.jpg": qingfeng2,
  "assets/projects/qingfeng-3.jpg": qingfeng3,
  "assets/projects/qingfeng-4.jpg": qingfeng4,
};

function resolveAsset(path) {
  const asset = images[path];
  if (!asset) throw new Error(`Content references an unknown asset: ${path}`);
  return asset;
}

function hydrate(content) {
  return {
    ...content,
    hero: {
      ...content.hero,
      photo: resolveAsset(content.hero.photo),
    },
    projects: content.projects.map((project) => {
      const gallery = project.images ? project.images.map(resolveAsset) : [resolveAsset(project.image)];
      return {
        ...project,
        images: gallery,
        image: gallery[0],
      };
    }),
  };
}

export const content = {
  zh: hydrate(zh),
  en: hydrate(en),
};

export const languages = [
  { id: "zh", label: "中文" },
  { id: "en", label: "EN" },
];