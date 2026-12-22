export default function SolutionLoading() {
  return (
    <div aria-busy="true" className="bg-navy pt-36 pb-20 sm:pt-44">
      <div
        aria-hidden="true"
        className="container-site space-y-6 motion-safe:animate-pulse"
      >
        <div className="h-4 w-32 rounded bg-cyan/25" />
        <div className="h-12 w-full max-w-lg rounded bg-white/20" />
        <div className="h-12 w-2/3 max-w-sm rounded bg-white/20" />
        <div className="h-5 w-full max-w-xl rounded bg-white/10" />
        <div className="h-5 w-3/4 max-w-md rounded bg-white/10" />
        <div className="h-12 w-44 rounded-full bg-sky/30" />
      </div>
    </div>
  );
}
