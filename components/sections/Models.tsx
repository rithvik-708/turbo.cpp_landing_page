/* Generated from the static page markup; structure kept identical. */
export default function Models() {
  return (
    <section id="models" aria-labelledby="models-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>05</b>
            {"Models"}
          </div>
          <div>
            <h2 id="models-title" className="split">Built for the GGUF ecosystem.</h2>
            <p className="lead rv">Load a LLaMA-family GGUF file directly, with no conversion step. Here is what the code verifiably supports.</p>
          </div>
        </div>
        <div className="models-grid">
          <div>
            <div className="tbl-wrap">
              <table>
                <caption className="sr-only">Supported model families</caption>
                <thead>
                  <tr>
                    <th>Family</th>
                    <th>Tokenizer</th>
                    <th>Chat template</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>LLaMA 3.x</strong>
                    </td>
                    <td>
                      {"Byte-level BPE"}
                      <br />
                      <code>gpt2</code>
                      {" · "}
                      <code>Ġ</code>
                    </td>
                    <td>
                      <code>llama3</code>
                      {" "}
                      <span className="muted small">
                        {"<|start_header_id|>"}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>LLaMA 2</strong>
                    </td>
                    <td>
                      {"SentencePiece"}
                      <br />
                      <code>llama</code>
                      {" · "}
                      <code>▁</code>
                      {" · byte fallback"}
                    </td>
                    <td>
                      <code>llama2</code>
                      {" "}
                      <span className="muted small">[INST]</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>TinyLlama</strong>
                    </td>
                    <td>
                      {"SentencePiece"}
                      <br />
                      <code>llama</code>
                    </td>
                    <td>
                      <code>zephyr</code>
                      {" "}
                      <span className="muted small">
                        {"<|user|>"}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="note">
              {"Also detected: ChatML ("}
              <code className="i">
                {"<|im_start|>"}
              </code>
              {") and raw. Llama-3.1+ "}
              <code className="i">rope_freqs.weight</code>
              {" long-context factors are applied when present."}
            </p>
          </div>
          <div>
            <div className="tbl-wrap">
              <table>
                <caption className="sr-only">Supported GGUF weight formats</caption>
                <thead>
                  <tr>
                    <th>Format</th>
                    <th>Block</th>
                    <th>Bytes</th>
                    <th>Kernels</th>
                    <th>Parity test</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>F32</code>
                    </td>
                    <td>—</td>
                    <td>4 / w</td>
                    <td className="chk">AVX2+FMA</td>
                    <td className="muted small">model tests</td>
                  </tr>
                  <tr>
                    <td>
                      <code>F16</code>
                    </td>
                    <td>—</td>
                    <td>2 / w</td>
                    <td className="chk">F16C</td>
                    <td className="muted small">—</td>
                  </tr>
                  <tr>
                    <td>
                      <code>Q8_0</code>
                    </td>
                    <td>32</td>
                    <td>34</td>
                    <td className="chk">scalar + AVX2</td>
                    <td className="chk">✓</td>
                  </tr>
                  <tr>
                    <td>
                      <code>Q4_0</code>
                    </td>
                    <td>32</td>
                    <td>18</td>
                    <td className="chk">scalar + AVX2</td>
                    <td className="chk">✓</td>
                  </tr>
                  <tr>
                    <td>
                      <code>Q4_K</code>
                    </td>
                    <td>256</td>
                    <td>144</td>
                    <td className="chk">scalar + AVX2</td>
                    <td className="chk">✓</td>
                  </tr>
                  <tr>
                    <td>
                      <code>Q6_K</code>
                    </td>
                    <td>256</td>
                    <td>210</td>
                    <td className="chk">scalar + AVX2</td>
                    <td className="chk">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="note">
              {"Other GGML types (Q4_1, Q5_*, Q2_K, Q3_K, Q5_K, BF16) are recognized by name but rejected with "}
              <code className="i">Unsupported GGUF tensor type</code>
              {"."}
            </p>
          </div>
        </div>
        <p className="note" style={{ marginTop: "28px", borderTop: "1px solid var(--border-default)", paddingTop: "18px" }}>
          {"Compatibility depends on the implemented architecture, tensor layout and supported GGUF operations. A model needs LLaMA tensor names ("}
          <code className="i">token_embd</code>
          {", "}
          <code className="i">blk.N.*</code>
          {", "}
          <code className="i">output_norm</code>
          {"), a SwiGLU feed-forward and the tensor types above. Other architectures are not claimed as supported."}
        </p>
      </div>
    </section>
  );
}
