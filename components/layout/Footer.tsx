import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-background/80">
      <div className="container grid gap-6 py-8 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-xs">CS</span>
            <span className="font-semibold">Career Skill Mapper</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Map roles to skills, assess gaps, and build growth plans.
          </p>
        </div>
        <div className="text-sm text-muted-foreground space-y-2">
          <div className="font-medium text-foreground">Product</div>
          <ul className="space-y-1">
            <li><Link to="/matrix" className="hover:text-foreground">Skill Matrix</Link></li>
            <li><Link to="/assessments" className="hover:text-foreground">Assessments</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
          </ul>
        </div>
        <div className="text-sm text-muted-foreground space-y-2">
          <div className="font-medium text-foreground">Company</div>
          <ul className="space-y-1">
            <li><a href="mailto:ritesh.shrivastava@infoprolearning.com" className="hover:text-foreground">Contact</a></li>
            <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Career Skill Mapper. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
