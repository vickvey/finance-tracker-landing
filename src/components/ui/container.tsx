export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-screen-xl mx-auto px-4 md:px-8 lg:px-16">
      {children}
    </div>
  );
}
