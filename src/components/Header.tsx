import { Shield, Activity } from "lucide-react";

export const Header = () => {
  return (
    <header className="flex items-center justify-between pb-6 border-b border-border">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">OCRM</h1>
          <p className="text-sm text-muted-foreground">OPNsense Custom Rule Manager</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 px-3 py-2 bg-success/10 rounded-lg border border-success/20">
        <Activity className="h-4 w-4 text-success animate-pulse" />
        <span className="text-sm font-medium text-success">System Ready</span>
      </div>
    </header>
  );
};
