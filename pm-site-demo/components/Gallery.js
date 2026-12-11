"use client";
import { useState } from "react";

export default function Gallery({ photos, title }) {
  const [i, setI] = useState(0);
  if (!photos?.length) return <div className="gallery-main" />;
  return (
    <div>
      <img className="gallery-main" src={photos[i]} alt={`${title}, photo ${i + 1}`} />
      {photos.length > 1 && (
        <>
          <div className="gallery-thumbs">
            {photos.slice(0, 12).map((p, n) => (
              <button key={p} className={n === i ? "active" : ""} onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`}>
                <img src={p} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="gallery-count">Photo {i + 1} of {photos.length}</div>
        </>
      )}
    </div>
  );
}
