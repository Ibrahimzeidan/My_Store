export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="glass-card flex items-center gap-3 px-4 py-3 text-sm text-stone">
      <span className="h-3 w-3 animate-pulse rounded-full bg-bronze" />
      <span>{label}</span>
    </div>
  );
}
