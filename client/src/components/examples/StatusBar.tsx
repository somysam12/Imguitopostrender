import StatusBar from '../StatusBar';

export default function StatusBarExample() {
  return (
    <div className="space-y-4">
      <StatusBar
        status="success"
        lineCount={42}
        charCount={1024}
        errorCount={0}
        warningCount={2}
      />
      <StatusBar
        status="error"
        lineCount={42}
        charCount={1024}
        errorCount={3}
        warningCount={1}
      />
      <StatusBar
        status="converting"
        lineCount={42}
        charCount={1024}
      />
    </div>
  );
}
