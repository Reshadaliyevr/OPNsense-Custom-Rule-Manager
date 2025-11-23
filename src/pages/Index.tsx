import { useState } from "react";
import { Header } from "@/components/Header";
import { RuleBuilder } from "@/components/RuleBuilder";
import { RulePreview } from "@/components/RulePreview";
import { DeploymentLog } from "@/components/DeploymentLog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Shield } from "lucide-react";
import { toast } from "sonner";

export interface RuleConfig {
  action: string;
  protocol: string;
  sourceIp: string;
  sourcePort: string;
  direction: string;
  destIp: string;
  destPort: string;
  options: { key: string; value: string }[];
}

const Index = () => {
  const [ruleConfig, setRuleConfig] = useState<RuleConfig>({
    action: "alert",
    protocol: "tcp",
    sourceIp: "any",
    sourcePort: "any",
    direction: "->",
    destIp: "any",
    destPort: "80",
    options: [
      { key: "msg", value: "Custom Rule" },
      { key: "sid", value: "100001" },
    ],
  });

  const [logs, setLogs] = useState<Array<{ message: string; type: "info" | "success" | "error" }>>([
    { message: "Welcome to OCRM. Ready to build and deploy rules.", type: "info" },
  ]);

  const [isDeploying, setIsDeploying] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [connectionConfig, setConnectionConfig] = useState({
    host: "",
    username: "",
    password: "",
  });

  const generateRule = (): string => {
    const { action, protocol, sourceIp, sourcePort, direction, destIp, destPort, options } = ruleConfig;
    const optionsStr = options.map((opt) => `${opt.key}:"${opt.value}"`).join("; ");
    return `${action} ${protocol} ${sourceIp} ${sourcePort} ${direction} ${destIp} ${destPort} (${optionsStr};)`;
  };

  const handleDeploy = async () => {
    setIsDeploying(true);
    const rule = generateRule();

    addLog("Initiating deployment...", "info");

    try {
      const response = await fetch('/api/deploy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...connectionConfig,
          rule,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        addLog("Rule deployed successfully!", "success");
        toast.success("Rule deployed successfully!");
        setIsDialogOpen(false);
      } else {
        throw new Error(data.message || "Deployment failed");
      }
    } catch (error: any) {
      addLog(`Deployment failed: ${error.message}`, "error");
      toast.error(`Deployment failed: ${error.message}`);
    } finally {
      setIsDeploying(false);
    }
  };

  const addLog = (message: string, type: "info" | "success" | "error") => {
    setLogs((prev) => [...prev, { message, type }]);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Header />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RuleBuilder ruleConfig={ruleConfig} setRuleConfig={setRuleConfig} />

            <RulePreview rule={generateRule()} />

            <div className="flex justify-end">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow transition-smooth"
                  >
                    <Shield className="mr-2 h-5 w-5" />
                    Deploy Rule
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Deploy to OPNsense</DialogTitle>
                    <DialogDescription>
                      Enter your OPNsense SSH credentials to deploy the rule.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="host" className="text-right">
                        Host
                      </Label>
                      <Input
                        id="host"
                        value={connectionConfig.host}
                        onChange={(e) =>
                          setConnectionConfig({ ...connectionConfig, host: e.target.value })
                        }
                        className="col-span-3"
                        placeholder="192.168.1.1"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="username" className="text-right">
                        Username
                      </Label>
                      <Input
                        id="username"
                        value={connectionConfig.username}
                        onChange={(e) =>
                          setConnectionConfig({ ...connectionConfig, username: e.target.value })
                        }
                        className="col-span-3"
                        placeholder="root"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="password" className="text-right">
                        Password
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        value={connectionConfig.password}
                        onChange={(e) =>
                          setConnectionConfig({ ...connectionConfig, password: e.target.value })
                        }
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleDeploy} disabled={isDeploying}>
                      {isDeploying ? "Deploying..." : "Deploy"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="lg:col-span-1">
            <DeploymentLog logs={logs} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
