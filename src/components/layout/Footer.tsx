export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-6">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} GitHub Collaboration Tool. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

