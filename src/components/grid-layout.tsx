export function GridLayout({ disabled = false }: { disabled?: boolean }) {
  if (!disabled)
    return (
      <div className="absolute inset-0 z-40 pointer-events-none max-w-screen-xl mx-auto">
        <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 px-4 md:px-8 lg:px-16">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`h-full border-l border-r border-gray-400`}
            ></div>
          ))}
        </div>
      </div>
    );
  return <></>;
}
