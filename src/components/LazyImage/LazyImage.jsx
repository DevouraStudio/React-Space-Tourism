const images = import.meta.glob("/src/assets/**/*.webp", {
  query: "?url",
  import: "default",
  eager: true,
})

// million-ignore
export default function LazyImage({
  name,
  alt,
  subFolder,
  className,
  sources = [],
  width,
  height,
  loading = "lazy",
  fetchPriority,
}) {
  const image = images[`/src/assets/${subFolder}/${name}.webp`]

  if (!image) {
    return null
  }

  return (
    <picture>
      {sources.map((source, index) => {
        const folder = source.subFolder || subFolder

        const srcSet = images[
          `/src/assets/${folder}/${source.name}.webp`
        ]

        if (!srcSet) {
          return null
        }

        return (
          <source
            key={`${source.media}-${index}`}
            media={source.media}
            srcSet={srcSet}
          />
        )
      })}

      <img
        src={image}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  )
}