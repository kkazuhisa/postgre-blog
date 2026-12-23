export function PageLoader() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-6xl flex-col items-center justify-center px-4 py-16">
      <div className="neu-card flex flex-col items-center gap-4 px-10 py-8">
        <div aria-hidden="true" className="h-9 w-9 animate-spin rounded-full border-4 border-[#4d7c63] border-t-transparent" />
        <p className="font-nunito text-sm font-bold tracking-wider text-[#54695d]">LOADING...</p>
      </div>
    </div>
  );
}
