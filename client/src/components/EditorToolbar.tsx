import { Copy, Check, Download, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface EditorToolbarProps {
  title: string;
  onCopy?: () => void;
  onClear?: () => void;
  onDownload?: () => void;
  showCopy?: boolean;
  showClear?: boolean;
  showDownload?: boolean;
}

export default function EditorToolbar({
  title,
  onCopy,
  onClear,
  onDownload,
  showCopy = false,
  showClear = false,
  showDownload = false
}: EditorToolbarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (onCopy) {
      onCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-10 bg-muted/30 border-b border-border flex items-center justify-between px-3">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-medium text-foreground" data-testid="text-editor-title">
          {title}
        </h3>
      </div>
      
      <div className="flex items-center gap-1">
        {showDownload && onDownload && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onDownload}
            data-testid="button-download"
            className="h-7 text-xs"
          >
            <Download className="w-3.5 h-3.5" />
          </Button>
        )}
        
        {showCopy && onCopy && (
          <Button
            size="sm"
            variant="ghost"
            onClick={handleCopy}
            data-testid="button-copy"
            className="h-7 text-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
              </>
            )}
          </Button>
        )}
        
        {showClear && onClear && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onClear}
            data-testid="button-clear"
            className="h-7 text-xs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
