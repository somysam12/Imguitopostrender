import { Check, AlertCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface StatusBarProps {
  status: 'idle' | 'converting' | 'success' | 'error';
  errorCount?: number;
  warningCount?: number;
  lineCount?: number;
  charCount?: number;
}

export default function StatusBar({
  status,
  errorCount = 0,
  warningCount = 0,
  lineCount = 0,
  charCount = 0
}: StatusBarProps) {
  return (
    <div className="h-8 bg-card border-t border-border flex items-center justify-between px-4 text-xs">
      <div className="flex items-center gap-4">
        <span className="text-muted-foreground" data-testid="text-line-count">
          Lines: {lineCount}
        </span>
        <span className="text-muted-foreground" data-testid="text-char-count">
          Characters: {charCount}
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        {status === 'converting' && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span data-testid="text-status">Converting...</span>
          </div>
        )}
        
        {status === 'success' && (
          <div className="flex items-center gap-2 text-green-600">
            <Check className="w-3 h-3" />
            <span data-testid="text-status">Conversion successful</span>
          </div>
        )}
        
        {status === 'error' && errorCount > 0 && (
          <Badge variant="destructive" className="gap-1" data-testid="badge-error">
            <AlertCircle className="w-3 h-3" />
            {errorCount} error{errorCount !== 1 ? 's' : ''}
          </Badge>
        )}
        
        {warningCount > 0 && (
          <Badge variant="secondary" className="gap-1" data-testid="badge-warning">
            <AlertCircle className="w-3 h-3" />
            {warningCount} warning{warningCount !== 1 ? 's' : ''}
          </Badge>
        )}
      </div>
    </div>
  );
}
