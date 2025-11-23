import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { RuleConfig } from "@/pages/Index";

interface RuleBuilderProps {
  ruleConfig: RuleConfig;
  setRuleConfig: (config: RuleConfig) => void;
}

const ACTIONS = ["alert", "drop", "pass", "reject", "sdrop"];
const PROTOCOLS = ["tcp", "udp", "icmp", "ip", "http", "ftp", "tls", "smb", "dns"];
const DIRECTIONS = ["->", "<>"];

export const RuleBuilder = ({ ruleConfig, setRuleConfig }: RuleBuilderProps) => {
  const updateField = (field: keyof RuleConfig, value: any) => {
    setRuleConfig({ ...ruleConfig, [field]: value });
  };

  const addOption = () => {
    setRuleConfig({
      ...ruleConfig,
      options: [...ruleConfig.options, { key: "", value: "" }],
    });
  };

  const updateOption = (index: number, field: "key" | "value", value: string) => {
    const newOptions = [...ruleConfig.options];
    newOptions[index][field] = value;
    setRuleConfig({ ...ruleConfig, options: newOptions });
  };

  const removeOption = (index: number) => {
    setRuleConfig({
      ...ruleConfig,
      options: ruleConfig.options.filter((_, i) => i !== index),
    });
  };

  return (
    <Card className="border-border bg-card shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">Visual Rule Builder</CardTitle>
        <CardDescription>
          Configure your Suricata rule using the visual interface below
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Action and Protocol Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="action">Action</Label>
            <Select value={ruleConfig.action} onValueChange={(val) => updateField("action", val)}>
              <SelectTrigger id="action" className="bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ACTIONS.map((action) => (
                  <SelectItem key={action} value={action}>
                    <span className="font-mono">{action}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="protocol">Protocol</Label>
            <Select value={ruleConfig.protocol} onValueChange={(val) => updateField("protocol", val)}>
              <SelectTrigger id="protocol" className="bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PROTOCOLS.map((protocol) => (
                  <SelectItem key={protocol} value={protocol}>
                    <span className="font-mono">{protocol}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Source Configuration */}
        <div className="p-4 bg-secondary/50 rounded-lg border border-border space-y-4">
          <h3 className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            Source Configuration
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sourceIp">Source IP</Label>
              <Input
                id="sourceIp"
                value={ruleConfig.sourceIp}
                onChange={(e) => updateField("sourceIp", e.target.value)}
                placeholder="any, 192.168.1.0/24"
                className="bg-background border-border font-mono text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sourcePort">Source Port</Label>
              <Input
                id="sourcePort"
                value={ruleConfig.sourcePort}
                onChange={(e) => updateField("sourcePort", e.target.value)}
                placeholder="any, 80, 1024:65535"
                className="bg-background border-border font-mono text-sm"
              />
            </div>
          </div>
        </div>

        {/* Direction */}
        <div className="flex justify-center">
          <Select value={ruleConfig.direction} onValueChange={(val) => updateField("direction", val)}>
            <SelectTrigger className="w-32 bg-accent/10 border-accent">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DIRECTIONS.map((dir) => (
                <SelectItem key={dir} value={dir}>
                  <span className="font-mono text-lg">{dir}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Destination Configuration */}
        <div className="p-4 bg-secondary/50 rounded-lg border border-border space-y-4">
          <h3 className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent"></div>
            Destination Configuration
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="destIp">Destination IP</Label>
              <Input
                id="destIp"
                value={ruleConfig.destIp}
                onChange={(e) => updateField("destIp", e.target.value)}
                placeholder="any, 192.168.1.0/24"
                className="bg-background border-border font-mono text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="destPort">Destination Port</Label>
              <Input
                id="destPort"
                value={ruleConfig.destPort}
                onChange={(e) => updateField("destPort", e.target.value)}
                placeholder="any, 80, 443"
                className="bg-background border-border font-mono text-sm"
              />
            </div>
          </div>
        </div>

        {/* Rule Options */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-base">Rule Options</Label>
            <Button
              onClick={addOption}
              size="sm"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Option
            </Button>
          </div>
          
          <div className="space-y-3">
            {ruleConfig.options.map((option, index) => (
              <div key={index} className="flex gap-2 items-end">
                <div className="flex-1 space-y-2">
                  <Label className="text-xs">Key</Label>
                  <Input
                    value={option.key}
                    onChange={(e) => updateOption(index, "key", e.target.value)}
                    placeholder="msg, sid, content, etc."
                    className="bg-background border-border font-mono text-sm"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <Label className="text-xs">Value</Label>
                  <Input
                    value={option.value}
                    onChange={(e) => updateOption(index, "value", e.target.value)}
                    placeholder="Option value"
                    className="bg-background border-border font-mono text-sm"
                  />
                </div>
                <Button
                  onClick={() => removeOption(index)}
                  size="icon"
                  variant="ghost"
                  className="text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
