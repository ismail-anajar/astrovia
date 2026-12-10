import portfolioProjects from "./portfolio-projects";

// Every project in the portfolio appears in the gallery. Each project
// contributes its cover plus gallery images, and the resulting 18 images are
// split across the same three columns used by the original service gallery.
const projectImages = portfolioProjects.flatMap((project) =>
    [project.cover, ...project.gallery].slice(0, 4).map((image) => image.src)
);

const images = projectImages.slice(0, 18);

const column = (offset: number) =>
    images.filter((_, index) => index % 3 === offset);

export const galleryColumns = [
    { speed: 0.1, images: column(0) },
    { speed: 0.8, images: column(1) },
    { speed: 0.1, images: column(2) },
];
