/* Generated from the static page markup; structure kept identical. */
export default function InferenceDemo() {
  return (
    <section id="demo" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>03</b>
            {"Inference demo"}
          </div>
          <div>
            <h2 id="demo-title" className="split">See how inference works.</h2>
            <p className="lead rv">Press Run to step through what Turbo.cpp does: template, tokenize, prefill, decode, sample. The pipeline, phases and parameters match the engine. The prompt is fixed for this simulation, and the answer and token boundaries are pre-written for illustration.</p>
          </div>
        </div>
        {/* <div className="sim-banner" role="note">Interactive conceptual simulation — not executing a real model.</div>
        <div className="play" id="play">
          <div className="left">
            <h4>Input</h4>
            <div className="field">
              <label htmlFor="dPrompt">
                {"prompt (-p) "}
                <span className="fixed-tag" id="dPromptNote">fixed</span>
              </label>
              <textarea id="dPrompt" rows={3} readOnly aria-readonly="true" aria-describedby="dPromptNote" defaultValue={"Why is the sky blue?"} />
            </div>
            <div className="field">
              <label htmlFor="dModel">model (-m)</label>
              <select id="dModel">
                <option value="llama3">Llama-3.2-1B-Instruct-Q8_0.gguf</option>
                <option value="llama3b">Llama-3.2-3B-Instruct-Q4_K_M.gguf</option>
                <option value="tiny">tinyllama-1.1b-chat-v1.0.Q4_0.gguf</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="dTemp">
                {"--temp "}
                <output id="oTemp">0.80</output>
              </label>
              <input type="range" id="dTemp" min="0" max="2" step="0.05" defaultValue="0.8" />
            </div>
            <div className="field">
              <label htmlFor="dTopk">
                {"--top-k "}
                <output id="oTopk">40</output>
              </label>
              <input type="range" id="dTopk" min="0" max="100" step="1" defaultValue="40" />
            </div>
            <div className="field">
              <label htmlFor="dTopp">
                {"--top-p "}
                <output id="oTopp">0.95</output>
              </label>
              <input type="range" id="dTopp" min="0.05" max="1" step="0.05" defaultValue="0.95" />
            </div>
            <div className="field">
              <label htmlFor="dRep">
                {"--repeat-penalty "}
                <output id="oRep">1.10</output>
              </label>
              <input type="range" id="dRep" min="1" max="2" step="0.05" defaultValue="1.1" />
            </div>
            <div className="field">
              <label htmlFor="dSpeed">
                {"animation speed "}
                <output id="oSpeed">1×</output>
              </label>
              <input type="range" id="dSpeed" min="0" max="3" step="1" defaultValue="1" />
            </div>
            <div className="ctrls">
              <button className="btn primary" id="dRun">▶ Run</button>
              {" "}
              <button className="btn" id="dPause" disabled>Pause</button>
              {" "}
              <button className="btn" id="dReset">Reset</button>
            </div>
          </div>
          <div className="center">
            <h4>Output</h4>
            <div className="lbl-sm">
              <span>
                {"chat template · "}
                <span id="dTplName">llama3</span>
              </span>
              <span>auto-detected</span>
            </div>
            <div className="out-tpl" id="dTpl" />
            <div className="lbl-sm">
              <span>tokens</span>
              <span id="dTokKind">byte-level BPE · Ġ = space</span>
            </div>
            <div className="toks" id="dToks" aria-label="Token visualization" />
            <div className="lbl-sm">
              <span>generated text</span>
              <span>pre-written answer · illustrative</span>
            </div>
            <div className="gen-out" id="dOut" aria-live="polite">
              <span className="muted">Press Run to start the simulation.</span>
            </div>
            <p className="explain" id="dExplain" aria-live="polite">Each stage is explained here as it runs.</p>
          </div>
          <div className="right">
            <h4>Pipeline</h4>
            <div>
              <ol className="stage-list" id="dStages">
                <li>Chat template</li>
                <li>Tokenize</li>
                <li>Chunked prefill</li>
                <li>Transformer layers</li>
                <li>KV cache append</li>
                <li>Sample</li>
                <li>Emit token</li>
              </ol>
            </div>
            <div>
              <div className="stats">
                <div>
                  {"phase"}
                  <b>
                    <span className="phase" id="dPhase">idle</span>
                  </b>
                </div>
                <div>
                  {"prompt tokens"}
                  <b id="dNP">0</b>
                </div>
                <div>
                  {"generated"}
                  <b id="dNG">0</b>
                </div>
                <div>
                  {"kv length / ctx"}
                  <b>
                    <span id="dKV">0</span>
                    <span className="muted" style={{ fontSize: "11px" }}>
                      {" / 2048"}
                    </span>
                  </b>
                </div>
              </div>
              <div className="lbl-sm">
                <span>KV cache fill · first 256 of 2048 positions</span>
              </div>
              <div className="bar">
                <i id="dKVBar" />
              </div>
              <div className="lbl-sm">
                <span>layer sweep</span>
                <span>illustrative count</span>
              </div>
              <div className="layers-sweep" id="dLayers" />
              <div className="lbl-sm">
                <span>sampler chain</span>
              </div>
              <div className="sampler-chain" id="dChain">
                <span>repeat-penalty</span>
                <span>temperature</span>
                <span>top-k</span>
                <span>softmax</span>
                <span>top-p</span>
                <span>sample</span>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
