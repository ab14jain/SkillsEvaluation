import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <section className="container py-24 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2 text-lg text-muted-foreground">Oops! Page not found</p>
      <div className="mt-6">
        <Link to="/" className="text-sm text-primary hover:underline">
          Return to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
