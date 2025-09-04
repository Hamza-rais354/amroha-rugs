import React, { useState } from 'react';

export default function App() {
  const [position, setPosition] = useState('center');
  const positions = ['center', 'top', 'bottom', 'left', 'right', 'center top', 'center bottom', '20% 10%'];

  return (
    <div className="page">
      <header className="hero">
        <div>
          <h1>Amroha Rugs – Product Preview</h1>
          <p className="lead">This demo shows your rug image cropped using CSS <code>object-fit</code> and <code>object-position</code>. Use the controls to change crop.</p>
        </div>
      </header>

      <main className="content">
        <section className="product">
          <h2>Product Image (Cropped)</h2>
          <div className="crop-wrap">
            <img
              src="/20200114_142414.jpg"
              alt="Amroha Rug"
              className="crop-img"
              style={{ objectPosition: position }}
            />
          </div>

          <div className="controls">
            <label>Choose crop position:</label>
            <div className="btn-row">
              {positions.map((p) => (
                <button
                  key={p}
                  className={`btn ${p === position ? 'active' : ''}`}
                  onClick={() => setPosition(p)}
                >
                  {p}
                </button>
              ))}
            </div>

            <p className="note">
              Tip: <code>object-fit: cover</code> keeps aspect ratio and fills the container. Adjust <code>object-position</code> to change which part of the image is visible in the crop box.
            </p>
          </div>
        </section>

        <section className="howto">
          <h3>How to change crop in code</h3>
          <ol>
            <li>Open <code>src/App.jsx</code>.</li>
            <li>Find the <code>img</code> element with <code>className="crop-img"</code>.</li>
            <li>Modify the inline style <code>objectPosition</code> or change CSS rule <code>.crop-img {{ object-position: 20% 10%; }}</code>.</li>
            <li>Save, then run <code>npm run build</code> (for Netlify) or <code>npm run dev</code> locally.</li>
          </ol>
        </section>
      </main>

      <footer className="foot">© Amroha Rugs</footer>
    </div>
  );
}
