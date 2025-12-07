import { FileCheck, Zap } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <FileCheck className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-score-excellent rounded-full flex items-center justify-center">
              <Zap className="w-2.5 h-2.5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">FixMatch</h1>
            <p className="text-sm text-muted-foreground">AI-Powered Resume Matching</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-border">
          <div className="w-2 h-2 rounded-full bg-score-excellent animate-pulse" />
          <span className="text-sm text-muted-foreground">AI Ready</span>
        </div>
      </div>
    </header>
  );
};
