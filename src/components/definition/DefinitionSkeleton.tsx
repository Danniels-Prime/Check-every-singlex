export function DefinitionSkeleton() {
  return (
    <div className="p-5 space-y-4 animate-pulse">
      <div className="h-7 w-32 rounded-md shimmer-bg" />
      <div className="h-4 w-24 rounded shimmer-bg" />
      <div className="h-px bg-border" />
      <div className="space-y-3">
        <div className="h-4 w-16 rounded shimmer-bg" />
        <div className="h-4 w-full rounded shimmer-bg" />
        <div className="h-4 w-5/6 rounded shimmer-bg" />
        <div className="h-4 w-4/6 rounded shimmer-bg" />
      </div>
      <div className="space-y-3">
        <div className="h-4 w-full rounded shimmer-bg" />
        <div className="h-4 w-3/4 rounded shimmer-bg" />
      </div>
    </div>
  );
}
