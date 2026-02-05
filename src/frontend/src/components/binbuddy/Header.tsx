export default function Header() {
  return (
    <header className="border-b bg-card shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <img
            src="/assets/generated/binbuddy-icon.dim_512x512.png"
            alt="BinBuddy"
            className="w-10 h-10 rounded-lg"
          />
          <div>
            <h1 className="text-2xl font-bold text-foreground">BinBuddy</h1>
            <p className="text-xs text-muted-foreground">Community Resource Finder</p>
          </div>
        </div>
      </div>
    </header>
  );
}
