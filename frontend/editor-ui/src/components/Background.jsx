export function Background({ image }) {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      {image && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
          {/* طبقة تغطية عشان الكلام يفضل مقروء */}
          <div className="absolute inset-0 bg-bg/80" />
        </>
      )}
      <div className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-accent/25 blur-3xl animate-float motion-reduce:animate-none" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent/15 blur-3xl animate-float-slow motion-reduce:animate-none" />
    </div>
  );
}