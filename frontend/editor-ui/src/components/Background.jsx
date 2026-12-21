export function Background({ src, kind, dim = 0.55, blur = 0 }) {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      {src && kind === "video" && (
        <video
          key={src}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105 motion-reduce:hidden"
          style={{ filter: `blur(${blur}px)` }}
        />
      )}

      {src && kind === "image" && (
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${src})`, filter: `blur(${blur}px)` }}
        />
      )}

      {/* طبقة التعتيم بلون الـ theme */}
      {src && (
        <div
          className="absolute inset-0 bg-bg transition-opacity duration-300"
          style={{ opacity: dim }}
        />
      )}

    </div>
  );
}
