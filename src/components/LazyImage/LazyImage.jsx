import { useState, useEffect } from "react"

const images = import.meta.glob(`../../assets/**/*.webp`, { import: "default" })

function getSourceFolder(source, subFolder) {
  if (source.subFolder) {
    return source.subFolder
  }

  return subFolder
}

export default function LazyImage({ name, alt, subFolder, className, sources = [] }) {
  const sourceKeys = sources.map((source) => {
    return `${source.media}:${getSourceFolder(source, subFolder)}/${source.name}`
  })

  const key = [subFolder, name, ...sourceKeys].join("|")

  const [image, setImage] = useState({ key: null, url: null, sources: [] })

  useEffect(() => {
    const mainLoader = images[`../../assets/${subFolder}/${name}.webp`]

    if (!mainLoader) {
      return
    }

    const sourceLoaders = []

    sources.forEach((source) => {
      const folder = getSourceFolder(source, subFolder)

      if (!window.matchMedia(source.media).matches) {
        return
      }

      const loader = images[`../../assets/${folder}/${source.name}.webp`]

      if (loader) {
        sourceLoaders.push({ media: source.media, loader })
      }
    })

    let cancelled = false

    Promise.all([mainLoader(), ...sourceLoaders.map((item) => item.loader())]).then(
      ([url, ...sourceUrls]) => {
        if (cancelled) {
          return
        }

        setImage({
          key,
          url,
          sources: sourceLoaders.map((item, index) => ({
            media: item.media,
            url: sourceUrls[index],
          })),
        })
      }
    )

    return () => {
      cancelled = true
    }
    // key already covers name, subFolder and sources
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  if (image.key !== key) {
    return null
  }

  return (
    <picture>
      {image.sources.map((source) => (
        <source key={source.media} media={source.media} srcSet={source.url} />
      ))}
      <img src={image.url} alt={alt} className={className} />
    </picture>
  )
}