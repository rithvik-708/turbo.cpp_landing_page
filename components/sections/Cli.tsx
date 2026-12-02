/* Generated from the static page markup; structure kept identical. */
export default function Cli() {
  return (
    <section id="cli" aria-labelledby="cli-title" style={{ background: "linear-gradient(180deg,transparent,rgba(13,18,28,.6) 10%,rgba(13,18,28,.6) 90%,transparent)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>06</b>
            {"CLI"}
          </div>
          <div>
            <h2 id="cli-title" className="split">An engine you can run from your terminal.</h2>
            <p className="lead rv">
              <code className="i">turbo_chat</code>
              {" handles single prompts, multi-turn chat with a persistent KV cache, raw completion, and per-turn telemetry. Commands and flags below are copied from "}
              <code className="i">src/main.cpp</code>
              {" and the README."}
            </p>
          </div>
        </div>
        <div className="cli">
          <div>
            <div className="sim-banner" role="note">Simulated terminal: the browser cannot run the native binary. Output follows the program's real format; machine-specific values are shown as “…”.</div>
            <div className="term" id="term">
              <div className="panel-h">
                <div className="dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span>turbo_chat — simulated</span>
                <span className="tag sim">simulated output</span>
              </div>
              <div className="term-b" id="termOut" role="log" aria-live="polite" tabIndex={0} />
              <form className="term-in" id="termForm" autoComplete="off">
                <span id="termPS">$</span>
                <label htmlFor="termIn" className="sr-only">Terminal command</label>
                <input id="termIn" spellCheck="false" placeholder="type a command, or 'help'" />
              </form>
            </div>
          </div>
          <div className="cmd-list" id="cmdList" aria-label="Example commands" />
        </div>
        <div className="flags">
          <h3 style={{ marginBottom: "16px" }}>Flags</h3>
          <div className="tbl-wrap">
            <table>
              <caption className="sr-only">turbo_chat flags</caption>
              <thead>
                <tr>
                  <th>Flag</th>
                  <th>Meaning (default)</th>
                </tr>
              </thead>
              <tbody id="flagBody" />
            </table>
          </div>
          <p className="note">
            {"Interactive mode: "}
            <code className="i">/reset</code>
            {" clears the KV cache and history, and "}
            <code className="i">/exit</code>
            {" (or "}
            <code className="i">/quit</code>
            {") quits. Ctrl+C during generation stops the current reply and keeps the session; a second Ctrl+C, or Ctrl+C at the prompt, exits. "}
            <code className="i">TURBO_PROFILE=1</code>
            {" prints a per-op timing table at exit. "}
            <code className="i">TURBO_REF_DOT=1</code>
            {" swaps every quantized dot product for a dequantize-then-FP32 reference, to tell kernel bugs apart from model bugs."}
          </p>
        </div>
      </div>
    </section>
  );
}
