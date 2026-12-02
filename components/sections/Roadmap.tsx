/* Generated from the static page markup; structure kept identical. */
export default function Roadmap() {
  return (
    <section id="roadmap" aria-labelledby="road-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>09</b>
            {"Roadmap"}
          </div>
          <div>
            <h2 id="road-title" className="split">What exists, and what could come next.</h2>
            <p className="lead rv">
              {"Everything on the left is implemented in the repository today. Everything on the right is a "}
              <em>proposed direction</em>
              {", not a committed plan and not yet built."}
            </p>
          </div>
        </div>
        <div className="road-groups">
          <span className="tag ok">● implemented</span>
          <span className="tag prop">○ proposed direction</span>
        </div>
        <div className="road" tabIndex={0} aria-label="Roadmap timeline, scrollable">
          <div className="road-track" id="roadTrack" />
        </div>
      </div>
    </section>
  );
}
