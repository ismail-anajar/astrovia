import { PortfolioProject } from "@/types/portfolio-project-dt";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

interface PortfolioProjectCardProps {
    project: PortfolioProject;
    sizes?: string;
}

const PortfolioProjectCard = ({
    project,
    sizes = "(max-width: 991px) 100vw, 50vw",
}: PortfolioProjectCardProps) => {
    const tags = project.category
        .split(/[+/]/)
        .map((tag) => tag.trim())
        .filter(Boolean);

    return (
        <div className="mg-portfolio-item anim-zoomin-wrap mb-55">
            <div className="mg-portfolio-thumb anim-zoomin not-hide-cursor">
                <Link
                    className="cursor-hide"
                    href={`/portfolio/${project.slug}`}
                    aria-label={`View the ${project.title} project`}
                >
                    <Image
                        style={{
                            width: "100%",
                            height: "auto",
                            aspectRatio: "4 / 3",
                            objectFit: "cover",
                        }}
                        width={project.cover.width}
                        height={project.cover.height}
                        sizes={sizes}
                        className="w-100"
                        src={project.cover.src}
                        alt={project.cover.alt}
                    />
                </Link>
            </div>
            <div className="mg-portfolio-content cs-portfolio-content d-flex align-items-center flex-wrap justify-content-between">
                <h3 className="cs-portfolio-title tp-title-anim fix mr-20 tp-ff-sequel-semi-bold">
                    <Link
                        href={`/portfolio/${project.slug}`}
                        className="tp-title-text"
                    >
                        {project.title}
                    </Link>
                </h3>
                <div className="cs-portfolio-tag">
                    <ul>
                        {tags.map((tag) => (
                            <li key={tag}>
                                <Link href={`/portfolio/${project.slug}`}>
                                    {tag}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PortfolioProjectCard;
