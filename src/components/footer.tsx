export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container py-8 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Golden Era Services. All rights reserved.</p>
        <p className="mt-2">Crafted with elegance for the discerning individual.</p>
      </div>
    </footer>
  );
}
