import React from "react";

function PageWrapper({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Optional: Add a top-level header or sidebar here if you want it globally */}
      
      <main className="container mx-auto px-4 py-8 md:px-8">
        {/* The children prop renders the specific page content */}
        {children}
      </main>

      {/* Optional: Global Footer */}
      <footer className="text-center p-6 text-slate-400 text-sm">
        Lakhani Sales Corporation © {new Date().getFullYear()} | ERP System
      </footer>
    </div>
  );
}

export default PageWrapper;