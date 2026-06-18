export default function Footer() {
  return (
    <footer className="w-full py-12 mt-12 bg-surface-container-lowest border-t border-outline-variant">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-[64px] max-w-[1440px] mx-auto">
        <div className="col-span-2">
          <h4 className="text-headline-sm font-bold text-primary mb-4">Heartlytics</h4>
          <p className="text-body-md text-on-surface-variant max-w-sm mb-4">
            © 2024 Heartlytics AI. Clinical Excellence meets Future-Tech.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors material-symbols-outlined">share</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors material-symbols-outlined">mail</a>
          </div>
        </div>
        <div>
          <h5 className="text-label-md text-on-surface font-bold mb-4">Platform</h5>
          <ul className="space-y-2">
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">About</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Features</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Privacy</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Terms</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-label-md text-on-surface font-bold mb-4">Support</h5>
          <ul className="space-y-2">
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Documentation</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Clinical Guides</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Twitter</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">LinkedIn</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
