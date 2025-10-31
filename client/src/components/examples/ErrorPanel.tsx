import ErrorPanel from '../ErrorPanel';
import { useState } from 'react';

export default function ErrorPanelExample() {
  const [show, setShow] = useState(true);

  if (!show) return <button onClick={() => setShow(true)}>Show Panel</button>;

  return (
    <div className="border rounded-md overflow-hidden">
      <ErrorPanel
        errors={['Syntax error on line 5', 'Undefined variable "draw"']}
        warnings={['Consider using DrawList instead of draw']}
        onClose={() => setShow(false)}
      />
    </div>
  );
}
