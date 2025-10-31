import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  language?: string;
  placeholder?: string;
  minHeight?: string;
}

export default function CodeEditor({
  value,
  onChange,
  readOnly = false,
  language = 'cpp',
  placeholder = 'Enter your code here...',
  minHeight = '400px'
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange && !readOnly) {
      onChange(e.target.value);
    }
  };

  const lines = value.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lines, 20) }, (_, i) => i + 1);

  return (
    <div className="flex h-full rounded-md border border-border bg-card overflow-hidden">
      <div className="flex flex-col bg-muted/30 text-muted-foreground text-xs font-mono py-3 px-2 select-none border-r border-border">
        {lineNumbers.map((num) => (
          <div key={num} className="leading-6 text-right pr-2">
            {num}
          </div>
        ))}
      </div>
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          readOnly={readOnly}
          placeholder={placeholder}
          spellCheck={false}
          data-testid={readOnly ? 'textarea-output' : 'textarea-input'}
          className="w-full h-full font-mono text-sm leading-6 p-3 bg-transparent text-foreground resize-none focus:outline-none focus:ring-0 overflow-auto"
          style={{ minHeight }}
        />
      </div>
    </div>
  );
}
