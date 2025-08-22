import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";

const Layout = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="pt-16 flex-1">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="bg-background/50 backdrop-blur-sm border-t border-border/20 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                © 2024 roaMate - Your Ultimate Travel Planning Companion
              </span>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span className="text-center">
                If you liked this site, blame{" "}
                <span className="font-semibold text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Kolli Shanmukh
                </span>
                . If not, blame the internet!
              </span>
            </div>
            
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>Explore • Dream • Discover</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;