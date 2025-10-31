import CodeEditor from '../CodeEditor';
import { useState } from 'react';

export default function CodeEditorExample() {
  const [code, setCode] = useState(`// Sample C++ code
int main() {
    return 0;
}`);

  return (
    <div className="p-4 h-96">
      <CodeEditor
        value={code}
        onChange={setCode}
        language="cpp"
        placeholder="Enter code..."
      />
    </div>
  );
}
