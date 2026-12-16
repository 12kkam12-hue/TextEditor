export function Background({ image, dim = 0.75, blur = 0 }) {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      {image && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 transition-[filter,opacity] duration-500"
            style={{ backgroundImage: `url(${image})`, filter: `blur(${blur}px)` }}
          />
          {/* طبقة التعتيم بلون الـ theme نفسه */}
          <div
            className="absolute inset-0 bg-bg transition-opacity duration-300"
            style={{ opacity: dim }}
          />
        </>
      )}
      <div className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-accent/20 blur-3xl animate-float motion-reduce:animate-none" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent/10 blur-3xl animate-float-slow motion-reduce:animate-none" />
    </div>
  );
}