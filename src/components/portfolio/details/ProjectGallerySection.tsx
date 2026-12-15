import type { PortfolioProject } from "@/types/portfolio-project-dt";
import Image from "@/components/shared/AppImage";

interface ProjectGallerySectionProps {
    project: PortfolioProject;
}

const ProjectGallerySection = ({ project }: ProjectGallerySectionProps) => {
    const items = project.gallery.map((image) => ({
        image,
        isWide: image.width >= image.height,
    }));

    // A run of portrait images is laid out two-up. When the run has an odd
    // number of images, the last one is centered on its own row instead of
    // leaving half a row empty.
    const soloItems = new Set<number>();
    let portraitRun: number[] = [];

    items.forEach((item, index) => {
        if (item.isWide) {
            if (portraitRun.length % 2 === 1) {
                soloItems.add(portraitRun[portraitRun.length - 1]);
            }
            portraitRun = [];
            return;
        }

        portraitRun.push(index);
    });

    if (portraitRun.length % 2 === 1) {
        soloItems.add(portraitRun[portraitRun.length - 1]);
    }

    return (
        <section id="gallery" className="astro-case-gallery">
            <div className="astro-case-container">
                <div className="astro-case-gallery-grid">
                    {items.map(({ image, isWide }, index) => (
                        <figure
                            key={image.src}
                            className={`astro-case-gallery-item tp_fade_anim${
                                isWide ? " is-wide" : ""
                            }${soloItems.has(index) ? " is-solo" : ""}`}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                sizes={
                                    isWide
                                        ? "(max-width: 767px) 100vw, 90vw"
                                        : "(max-width: 767px) 100vw, 45vw"
                                }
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
