import { useState, useEffect } from 'react';
import { Code2, Zap } from 'lucide-react';
import CodeEditor from '@/components/CodeEditor';
import StatusBar from '@/components/StatusBar';
import ErrorPanel from '@/components/ErrorPanel';
import EditorToolbar from '@/components/EditorToolbar';
import ThemeToggle from '@/components/ThemeToggle';
import { convertImGuiToPostRender, type ConversionResult } from '@/lib/codeConverter';
import { useToast } from '@/hooks/use-toast';

const SAMPLE_CODE = `if (Hack.TargetLine) {
    auto Target = GetTargetForAimBot();
    if (Target) {
        auto target = Target->GetBonePos("Root", {});
        auto footL = Target->GetBonePos("Root", {});
        ImVec2 targetSC, footLPos;
        if (W2S(target, (FVector2D*)&targetSC) && W2S(footL, (FVector2D*)&footLPos)) {
            draw->AddLine({(float)glWidth / 2, 716}, {footLPos.x - 2, footLPos.y}, IM_COL32(255, 255, 0, 255), 0.25f);
        }
    }
}`;

export default function Home() {
  const [imguiCode, setImguiCode] = useState(SAMPLE_CODE);
  const [conversionResult, setConversionResult] = useState<ConversionResult>({
    code: '',
    errors: [],
    warnings: []
  });
  const [status, setStatus] = useState<'idle' | 'converting' | 'success' | 'error'>('idle');
  const [showErrors, setShowErrors] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (imguiCode.trim()) {
        setStatus('converting');
        setTimeout(() => {
          const result = convertImGuiToPostRender(imguiCode);
          setConversionResult(result);
          setStatus(result.errors.length > 0 ? 'error' : 'success');
          setShowErrors(result.errors.length > 0 || result.warnings.length > 0);
        }, 300);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [imguiCode]);

  const handleCopy = () => {
    navigator.clipboard.writeText(conversionResult.code);
    toast({
      title: 'Copied!',
      description: 'Post-render code copied to clipboard',
    });
  };

  const handleClear = () => {
    setImguiCode('');
    setConversionResult({ code: '', errors: [], warnings: [] });
    setStatus('idle');
  };

  const handleDownload = () => {
    const blob = new Blob([conversionResult.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'post_render_code.cpp';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Downloaded!',
      description: 'Post-render code saved to file',
    });
  };

  const lineCount = imguiCode.split('\n').length;
  const charCount = imguiCode.length;

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Code2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold" data-testid="text-app-title">
              ImGui to Post-Render Converter
            </h1>
            <p className="text-xs text-muted-foreground">
              Convert ImGui code for AIDE compatibility
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-md">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">Live Preview</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
        <div className="flex flex-col border-r border-border">
          <EditorToolbar
            title="ImGui Code (Input)"
            onClear={handleClear}
            showClear={true}
          />
          <div className="flex-1 overflow-hidden p-4">
            <CodeEditor
              value={imguiCode}
              onChange={setImguiCode}
              language="cpp"
              placeholder="Paste your ImGui code here..."
            />
          </div>
        </div>

        <div className="flex flex-col">
          <EditorToolbar
            title="Post-Render Code (Output)"
            onCopy={handleCopy}
            onDownload={handleDownload}
            showCopy={true}
            showDownload={true}
          />
          <div className="flex-1 overflow-hidden p-4">
            <CodeEditor
              value={conversionResult.code}
              readOnly={true}
              language="cpp"
              placeholder="Converted code will appear here..."
            />
          </div>
          {showErrors && (
            <ErrorPanel
              errors={conversionResult.errors}
              warnings={conversionResult.warnings}
              onClose={() => setShowErrors(false)}
            />
          )}
        </div>
      </div>

      <StatusBar
        status={status}
        errorCount={conversionResult.errors.length}
        warningCount={conversionResult.warnings.length}
        lineCount={lineCount}
        charCount={charCount}
      />
    </div>
  );
}
