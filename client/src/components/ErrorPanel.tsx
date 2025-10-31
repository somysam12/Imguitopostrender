import { AlertCircle, AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ErrorPanelProps {
  errors: string[];
  warnings: string[];
  onClose: () => void;
}

export default function ErrorPanel({ errors, warnings, onClose }: ErrorPanelProps) {
  const hasIssues = errors.length > 0 || warnings.length > 0;
  
  if (!hasIssues) return null;

  return (
    <div className="border-t border-border bg-card">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <h3 className="text-sm font-medium">Issues</h3>
        <Button 
          size="icon" 
          variant="ghost" 
          onClick={onClose}
          className="h-6 w-6"
          data-testid="button-close-errors"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="max-h-48">
        <div className="p-4 space-y-2">
          {errors.map((error, index) => (
            <div
              key={`error-${index}`}
              className="flex items-start gap-2 text-sm p-2 rounded-md bg-destructive/10 text-destructive"
              data-testid={`error-item-${index}`}
            >
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          ))}
          
          {warnings.map((warning, index) => (
            <div
              key={`warning-${index}`}
              className="flex items-start gap-2 text-sm p-2 rounded-md bg-yellow-500/10 text-yellow-600 dark:text-yellow-500"
              data-testid={`warning-item-${index}`}
            >
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{warning}</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
