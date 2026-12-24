import React from 'react';
import { Link } from 'react-router-dom';
import PublicLayout from '@/components/layout/PublicLayout';
import SEO from '@/components/seo/SEO';
import { Button } from '@/components/ui/button';
import { Home, FileQuestion } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <PublicLayout>
      <SEO
        title="Page Not Found: A.R.I.A™"
        description="The page you are looking for does not exist. Return to A.R.I.A™ reputation intelligence services."
        path="/404"
        noIndex
      />

      <div className="flex-grow flex items-center justify-center px-6 py-24">
        <div className="text-center max-w-lg">
          <div className="mb-6 flex justify-center">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
              <FileQuestion className="h-10 w-10 text-primary" />
            </div>
          </div>

          <h1 className="font-display text-6xl md:text-7xl text-foreground mb-4">
            404
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Page not found
          </p>
          <p className="text-muted-foreground mb-8">
            The page you are looking for does not exist or has been moved.
            Check the address or return to the home page.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button size="lg" className="gap-2">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

export default NotFoundPage;
