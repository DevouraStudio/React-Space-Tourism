import { useState, useEffect } from "react"

const images = import.meta.glob(`../../assets/**/*.webp`, { import: "default" })

export default function LazyImage({ name, alt, subFolder, className }) {
  const loader = images[`../../assets/${subFolder}/${name}.webp`]

  const [image, setImage] = useState({ name: null, url: null })

  useEffect(() => {
    if (!loader) {
      return;
    }

    let cancelled = false;

    loader().then((url) => {
      if (!cancelled) {
        setImage({ name, url });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [name, loader]);

  if (!loader || image.name !== name) {
    return null;
  }

  return <img src={image.url} alt={alt} className={className} />
}