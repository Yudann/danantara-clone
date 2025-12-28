import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { QuoteSection } from "./components/QuoteSection";
import { VisionMission } from "./components/VisionMission";
import { Footer } from "./components/Footer";
import { Portal } from "./components/Portal";
import { WikiPage } from "./components/WikiPage";
import { BlogPage } from "./components/BlogPage";
import { BlogDetailPage } from "./components/BlogDetailPage";
import { Dashboard } from "./components/Dashboard";
import { SplashScreen } from "./components/SplashScreen";
import { SmoothScroll } from "./components/SmoothScroll";
import { AppProvider, useApp } from "./utils/store";

const AppContent: React.FC = () => {
  const { view } = useApp();
  const [showSplash, setShowSplash] = useState(true);
  const [enableEntrance, setEnableEntrance] = useState(false);

  const handleSplashFinish = () => {
    // Splash screen creates the "Exit" animation.
    // Once callback is hit, we unmount it and trigger entrance animations.
    setShowSplash(false);
    setEnableEntrance(true);
  };

  return (
    <SmoothScroll locked={showSplash}>
      <div className="antialiased selection:bg-brand-gold/30 selection:text-brand-primary dark:selection:text-white">
        {/* Splash Screen Overlay - Always mounted initially */}
        {showSplash && <SplashScreen onFinish={handleSplashFinish} />}

        {/* Main Content - Rendered but elements inside wait for 'enableEntrance' */}
        <div className="transition-opacity duration-1000">
          {view !== "dashboard" && (
            <Navbar enableEntranceAnimation={enableEntrance} />
          )}

          {view === "landing" && (
            <main className="animate-in fade-in duration-500">
              <Hero enableEntrance={enableEntrance} />
              <About />
              <QuoteSection />
              <VisionMission />
              <Footer />
            </main>
          )}

          {view === "portal" && (
            <main className="animate-in fade-in zoom-in-95 duration-500">
              <Portal />
            </main>
          )}

          {view === "wiki" && (
            <main className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <WikiPage />
              <Footer />
            </main>
          )}

          {view === "blog" && (
            <main className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <BlogPage />
              <Footer />
            </main>
          )}

          {view === "blog-detail" && (
            <main className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <BlogDetailPage />
              <Footer />
            </main>
          )}

          {view === "dashboard" && (
            <main className="animate-in fade-in duration-500">
              <Dashboard />
            </main>
          )}

        </div>
      </div>
    </SmoothScroll>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
