import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Terminal, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { useEffect, useRef } from "react";

interface Log {
  message: string;
  type: "info" | "success" | "error";
}

interface DeploymentLogProps {
  logs: Log[];
}

export const DeploymentLog = ({ logs }: DeploymentLogProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getIcon = (type: Log["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="h-4 w-4 text-success" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Info className="h-4 w-4 text-primary" />;
    }
  };

  const getTextColor = (type: Log["type"]) => {
    switch (type) {
      case "success":
        return "text-success";
      case "error":
        return "text-destructive";
      default:
        return "text-foreground";
    }
  };

  return (
    <Card className="border-border bg-card shadow-lg h-[600px] flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Terminal className="h-5 w-5 text-accent" />
          Deployment Log
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full px-6 pb-6" ref={scrollRef}>
          <div className="space-y-2">
            {logs.map((log, index) => (
              <div
                key={index}
                className="flex items-start gap-2 p-2 rounded bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                {getIcon(log.type)}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-mono ${getTextColor(log.type)} break-words`}>
                    {log.message}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {new Date().toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
