import { useState } from 'react';

export const TestErrorButton = () => {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Live Coding Test Error');
  }

  return (
    <button className="test-error-btn" onClick={() => setShouldThrow(true)}>
      Test Error Boundary
    </button>
  );
};
