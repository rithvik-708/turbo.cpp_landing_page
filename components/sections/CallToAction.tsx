/* Generated from the static page markup; structure kept identical. */
export default function CallToAction() {
  return (
    <section className="cta-end" aria-labelledby="end-title">
      <div className="wrap">
        <div className="eyebrow">MIT licensed · C++20 · no framework</div>
        <h2 id="end-title" className="split" style={{ margin: "20px 0 28px" }}>Read the source. Build it. Run a model on your own CPU.</h2>
        <div className="hero-ctas">
          <a className="btn primary magnetic" href="https://github.com/rithvik-708/turbo.cpp" target="_blank" rel="noopener">
            {"View on GitHub "}
            <span className="arr">↗</span>
          </a>
          {" "}
          <a className="btn magnetic" href="#docs">Installation guide</a>
          {" "}
          <a className="btn magnetic" href="#architecture">Explore architecture</a>
        </div>
      </div>
    </section>
  );
}
