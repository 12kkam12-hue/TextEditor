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

      {/* الـ aurora بس لما مفيش خلفية، عشان متغطيش على الفيديو */}
      {!src && (
        <>
          <div className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-accent/20 blur-3xl animate-float motion-reduce:animate-none" />
          <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent/10 blur-3xl animate-float-slow motion-reduce:animate-none" />
        </>
      )}
    </div>
  );
}