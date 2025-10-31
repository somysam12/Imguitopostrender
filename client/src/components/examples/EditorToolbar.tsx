import EditorToolbar from '../EditorToolbar';

export default function EditorToolbarExample() {
  return (
    <div className="space-y-2 border rounded-md overflow-hidden">
      <EditorToolbar
        title="ImGui Code"
        onClear={() => console.log('Clear clicked')}
        showClear={true}
      />
      <EditorToolbar
        title="Post-Render Output"
        onCopy={() => console.log('Copy clicked')}
        onDownload={() => console.log('Download clicked')}
        showCopy={true}
        showDownload={true}
      />
    </div>
  );
}
