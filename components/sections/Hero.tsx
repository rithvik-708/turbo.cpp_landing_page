/* Generated from the static page markup; structure kept identical. */
export default function Hero() {
  return (
    <section className="hero" id="overview" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="eyebrow rv">
              {"Open source"}
              <span className="sep">/</span>
              {"C++20"}
              <span className="sep">/</span>
              {"LLM inference"}
            </div>
            <h1 id="hero-title" className="split">
              {"Run language models closer to "}
              <em>the metal.</em>
            </h1>
            <p className="alt rv rv-d1">// An LLM inference engine. Built from the ground up in C++.</p>
            <p className="lead rv rv-d2">Turbo.cpp is a lightweight, zero-dependency C++20 inference engine for LLaMA-family GGUF models, built around memory-mapped weights, optimized CPU kernels, and a custom Transformer runtime.</p>
            <div className="hero-ctas rv rv-d3">
              <a className="btn primary magnetic" href="#architecture">
                {"Explore Architecture "}
                <span className="arr">→</span>
              </a>
              {" "}
              <a className="btn magnetic" href="https://github.com/rithvik-708/turbo.cpp" target="_blank" rel="noopener">
                {"View on GitHub "}
                <span className="arr">↗</span>
              </a>
              {" "}
              <a className="btn magnetic" href="#docs">Read Documentation</a>
            </div>
            <div className="boot" id="boot" aria-hidden="true" />
          </div>
          <div className="pipe rv" id="pipe" role="group" aria-label="Animated inference pipeline: select a stage for a description">
            <div className="pipe-top">
              <span>turbo::pipeline</span>
              <span className="live">● conceptual data flow</span>
            </div>
            <div className="pipe-body" id="pipeBody">
              <canvas id="pipeCanvas" aria-hidden="true" />
            </div>
            <div className="pipe-desc" id="pipeDesc" aria-live="polite">
              <b>Hover or focus a stage</b>
              {"Each stage maps to a real module in the Turbo.cpp source tree."}
            </div>
          </div>
        </div>
        <ul className="meta-strip rv" aria-label="Verified project facts">
          <li>
            <b>C++20</b>
            {"CMAKE_CXX_STANDARD 20"}
          </li>
          <li>
            <b>Zero-dependency</b>
            {"runtime, no ML framework"}
          </li>
          <li>
            <b>GGUF v2 / v3</b>
            {"mmap-loaded"}
          </li>
          <li>
            <b>AVX2 / FMA / F16C</b>
            {"x86-64 kernels"}
          </li>
          <li>
            <b>OpenMP</b>
            {"multithreaded GEMM"}
          </li>
          <li>
            <b>MIT License</b>
            {"open source"}
          </li>
        </ul>
      </div>
    </section>
  );
}
