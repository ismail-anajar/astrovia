import type { PortfolioProject } from "@/types/portfolio-project-dt";
import Image from "@/components/shared/AppImage";

interface ProjectGallerySectionProps {
    project: PortfolioProject;
}

const ProjectGallerySection = ({ project }: ProjectGallerySectionProps) => {
    if (project.gallery.length === 0) return null;

    return (
        <section id="gallery" className="astro-case-gallery">
            <div className="astro-case-container">
                <div className="astro-case-gallery-grid">
                    {project.gallery.map((image, index) => (
                        <figure
                            key={`${image.src}-${index}`}
                            className="astro-case-gallery-item tp_fade_anim"
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                sizes="(max-width: 767px) 100vw, 92vw"
                                quality={85}
                            />
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectGallerySection;
