import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { toast } from "sonner";

interface RulePreviewProps {
  rule: string;
}

export const RulePreview = ({ rule }: RulePreviewProps) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(rule);
    toast.success("Rule copied to clipboard!");
  };

  return (
    <Card className="border-border bg-card shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Code2 className="h-5 w-5 text-primary" />
            Generated Rule
          </CardTitle>
          <Button
            onClick={copyToClipboard}
            size="sm"
            variant="outline"
            className="border-muted-foreground/20 hover:bg-muted"
          >
            <Copy className="h-4 w-4 mr-1" />
            Copy
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="p-4 bg-code-bg rounded-lg border border-border overflow-x-auto">
          <pre className="font-mono text-sm text-foreground whitespace-pre-wrap break-all">
            {rule}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
};
