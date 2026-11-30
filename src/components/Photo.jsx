import React, { useState } from 'react';
import { SVGAssets } from './SVGAssets';

// Shows a real photo when there is one, and a drawing when there isn't.
export default function Photo({ src, drawing: Drawing = SVGAssets.CatsHugging, alt }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        onError={() => setFailed(true)}
      />
    );
  }

  return <Drawing />;
}
