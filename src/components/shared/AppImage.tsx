import Image, { type ImageProps } from "next/image";

/**
 * Tiny soft gradient used as the default blur placeholder for every image.
 * Raster photos get it automatically; SVG sources fall back to an empty
 * placeholder because blurring vector icons only produces a flash.
 */
export const IMAGE_BLUR_DATA_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e4e5ea"/><stop offset="1" stop-color="#f2f3f5"/></linearGradient></defs><rect width="16" height="16" fill="url(#g)"/></svg>`
)}`;

const isSvgSource = (src: ImageProps["src"]) => {
    if (typeof src !== "string") return false;

    const value = src.trim().toLowerCase();

    return value.startsWith("data:image/svg") || /\.svg(?:[?#]|$)/.test(value);
};

const AppImage = ({
    placeholder,
    blurDataURL,
    src,
    alt,
    ...props
}: ImageProps) => {
    if (placeholder !== undefined) {
        return (
            <Image
                {...props}
                src={src}
                alt={alt}
                placeholder={placeholder}
                blurDataURL={
                    placeholder === "blur"
                        ? (blurDataURL ?? IMAGE_BLUR_DATA_URL)
                        : blurDataURL
                }
            />
        );
    }

    if (isSvgSource(src)) {
        return <Image {...props} src={src} alt={alt} placeholder="empty" />;
    }

    return (
        <Image
            {...props}
            src={src}
            alt={alt}
            placeholder="blur"
            blurDataURL={blurDataURL ?? IMAGE_BLUR_DATA_URL}
        />
    );
};

export default AppImage;
