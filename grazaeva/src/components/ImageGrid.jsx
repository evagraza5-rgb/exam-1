function ImageGrid({ images }) {
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.map((img) => (
        <div key={img.id} className="h-60 w-full overflow-hidden rounded-2xl shadow-xl shadow-black/30 group">
          <div className="relative h-full w-full">
            <img
              src={img.urls.small}
              alt={img.alt_description}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ImageGrid
