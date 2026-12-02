/* Generated from the static page markup; structure kept identical. */
export default function Architecture() {
  return (
    <section id="architecture" aria-labelledby="arch-title" style={{ background: "linear-gradient(180deg,transparent,rgba(13,18,28,.6) 10%,rgba(13,18,28,.6) 90%,transparent)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>02</b>
            {"Architecture"}
          </div>
          <div>
            <h2 id="arch-title" className="split">From raw model weights to generated tokens.</h2>
            <p className="lead rv">
              {"Five layers, each mapped to a directory in "}
              <code className="i">include/turbo/</code>
              {" and "}
              <code className="i">src/</code>
              {". Scroll through them or jump with the rail. Every diagram is interactive, and the conceptual ones are labeled as such."}
            </p>
          </div>
        </div>
        <div className="arch">
          <nav className="rail" aria-label="Architecture layers">
            <ol>
              <li>
                <a href="#L1" data-layer="L1">
                  <span className="k">01</span>
                  {"Tensor & Quantization"}
                </a>
              </li>
              <li>
                <a href="#L2" data-layer="L2">
                  <span className="k">02</span>
                  {"GGUF Loader"}
                </a>
              </li>
              <li>
                <a href="#L3" data-layer="L3">
                  <span className="k">03</span>
                  {"Neural Network Layers"}
                </a>
              </li>
              <li>
                <a href="#L4" data-layer="L4">
                  <span className="k">04</span>
                  {"LLaMA Model"}
                </a>
              </li>
              <li>
                <a href="#L5" data-layer="L5">
                  <span className="k">05</span>
                  {"Runtime & Generation"}
                </a>
              </li>
            </ol>
            <p className="note">Diagrams are simplified to explain the mechanism. They don't capture every implementation detail.</p>
          </nav>
          <div className="layers">
            <article className="layer" id="L1">
              <div className="layer-h">
                <span className="k">LAYER 01</span>
                <h3>
                  {"Tensor & Quantization"}
                </h3>
              </div>
              <p>
                {"A "}
                <code className="i">Storage</code>
                {" owns heap memory or wraps an external mmap pointer. A "}
                <code className="i">Tensor</code>
                {" is a "}
                <em>view</em>
                {" onto storage: shape, strides, offset and dtype. That makes "}
                <code className="i">reshape</code>
                {", "}
                <code className="i">transpose</code>
                {", "}
                <code className="i">slice</code>
                {", "}
                <code className="i">squeeze</code>
                {", "}
                <code className="i">unsqueeze</code>
                {" and "}
                <code className="i">broadcast_to</code>
                {" O(1) metadata changes. "}
                <code className="i">contiguous()</code>
                {" and "}
                <code className="i">copy_()</code>
                {" use an allocation-free strided walker."}
              </p>
              <p>
                <code className="i">X · W</code>
                {" is routed by the weight's dtype. Quantized and GGUF FP32/FP16 weights take a row-wise GEMM, where activations are quantized once per call (Q8_0, or Q8_K for K-quants). Other FP32 tensors use a cache-blocked (T = 64), packed AVX2+FMA GEMM."}
              </p>
              <div className="mods">
                <code>include/turbo/tensor/tensor.hpp</code>
                <code>quant_types.hpp</code>
                <code>src/tensor/quant_math.hpp</code>
                <code>matmul_threaded_packed_avx2</code>
                <code>weight_rows_gemm</code>
              </div>
              <div className="two">
                <div className="panel spot">
                  <div className="panel-h">
                    <span>Tensor view · strides</span>
                    <span className="tag concept">positions, not values</span>
                  </div>
                  <div className="panel-b">
                    <div className="seg" role="group" aria-label="Choose a view operation" id="tvOps">
                      <button aria-pressed="true" data-op="base">x</button>
                      {" "}
                      <button aria-pressed="false" data-op="t">x.transpose(0,1)</button>
                      {" "}
                      <button aria-pressed="false" data-op="slice">x.slice(0,1,3)</button>
                      {" "}
                      <button aria-pressed="false" data-op="reshape">
                        {"x.reshape({3,8})"}
                      </button>
                    </div>
                    <div style={{ display: "flex", gap: "18px", alignItems: "flex-start", marginTop: "16px", flexWrap: "wrap" }}>
                      <div className="cells tv-grid" id="tvGrid" aria-label="Logical view grid" />
                      <div className="info" style={{ flex: "1", minWidth: "160px" }}>
                        <dl id="tvInfo" />
                      </div>
                    </div>
                    <div className="lbl-sm">
                      <span>underlying Storage (24 × fp32, linear)</span>
                      <span id="tvCopy">no copy</span>
                    </div>
                    <div className="mem" id="tvMem" />
                  </div>
                </div>
                <div className="panel spot">
                  <div className="panel-h">
                    <span>Row-wise GEMM · Y = X · Wᵀ</span>
                    <span className="tag concept">hover a Y cell</span>
                  </div>
                  <div className="panel-b">
                    <div className="mm" id="mm" />
                    <div className="info" id="mmInfo" aria-live="polite" />
                    <div className="lbl-sm">
                      <span>one W row, as stored (Q8_0 shown)</span>
                      <span>■ fp16 scale d + 32 × int8</span>
                    </div>
                    <div className="qrow" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="layer" id="L2">
              <div className="layer-h">
                <span className="k">LAYER 02</span>
                <h3>GGUF Loader</h3>
              </div>
              <p>
                <code className="i">MmapFile</code>
                {" is a read-only RAII mapping ("}
                <code className="i">mmap(PROT_READ, MAP_SHARED)</code>
                {" + "}
                <code className="i">madvise(MADV_WILLNEED)</code>
                {" on POSIX; "}
                <code className="i">CreateFileMappingW</code>
                {"/"}
                <code className="i">MapViewOfFile</code>
                {" on Windows). "}
                <code className="i">GGUFLoader</code>
                {" parses the header, KV metadata and tensor directory (GGUF v2 and v3), then reads hyper-parameters from the "}
                <code className="i">
                  {"<general.architecture>.*"}
                </code>
                {" keys. Each tensor becomes a view at "}
                <code className="i">data_offset + tensor_offset</code>
                {" inside the mapping. Tensors keep the GGML shape "}
                <code className="i">ne = [in, out]</code>
                {" with strides "}
                <code className="i">
                  {"{1, in}"}
                </code>
                {", so FP32/FP16 weights are read correctly with no copy."}
              </p>
              <div className="mods">
                <code>include/turbo/loader/mmap_file.hpp</code>
                <code>gguf_loader.hpp</code>
                <code>src/loader/gguf_loader.cpp</code>
                <code>GGUFLoader::parse()</code>
                <code>get_tensor()</code>
              </div>
              <div className="panel">
                <div className="panel-h">
                  <span>file layout → address space → tensor views</span>
                  <span className="tag concept">conceptual representation, not to scale or spec</span>
                </div>
                <div className="panel-b">
                  <div className="steps" id="ggSteps" aria-label="Load sequence">
                    <span>GGUF file</span>
                    <span>Memory mapping</span>
                    <span>Metadata parsing</span>
                    <span>Tensor offsets</span>
                    <span>Tensor views</span>
                  </div>
                  <div className="fbar" id="fbar" role="group" aria-label="GGUF file regions">
                    <button style={{ flex: ".9" }} data-r="header">
                      {"header"}
                      <small>magic · v2/3</small>
                    </button>
                    {" "}
                    <button style={{ flex: "2.6" }} data-r="kv">
                      {"KV metadata"}
                      <small>arch · hparams · vocab · chat_template</small>
                    </button>
                    {" "}
                    <button style={{ flex: "2" }} data-r="info">
                      {"tensor info"}
                      <small>name · dims · type · offset</small>
                    </button>
                    {" "}
                    <button style={{ flex: ".5" }} className="pad" data-r="pad">
                      {"pad"}
                      <small>align</small>
                    </button>
                    {" "}
                    <button style={{ flex: "7" }} className="data" data-r="data">
                      {"tensor data"}
                      <small>token_embd · blk.0.* … blk.N-1.* · output</small>
                    </button>
                  </div>
                  <div className="vmap" style={{ marginTop: "6px" }}>
                    <svg viewBox="0 0 800 150" id="vmapSvg" aria-hidden="true">
                      <path id="mapArc" d="M0 6 L0 40 M800 6 L800 40" stroke="#78AFFF" strokeOpacity=".5" strokeDasharray="3 4" />
                      <rect x="0" y="40" width="800" height="28" fill="rgba(120,175,255,.06)" stroke="#78AFFF" strokeOpacity=".55" />
                      <text x="10" y="58" fill="#78AFFF" fontSize="11">virtual address space · MmapFile::data() … + size()</text>
                      <g id="views" fontSize="10.5">
                        <path d="M445 68 C445 95 120 95 120 120" stroke="#42D9F5" fill="none" className="flow" />
                        <path d="M520 68 C520 98 330 98 330 120" stroke="#42D9F5" fill="none" className="flow" />
                        <path d="M610 68 C610 100 540 100 540 120" stroke="#42D9F5" fill="none" className="flow" />
                        <path d="M770 68 C770 100 740 100 740 120" stroke="#42D9F5" fill="none" className="flow" />
                        <rect x="40" y="120" width="160" height="24" fill="#141C29" stroke="rgba(255,255,255,.18)" />
                        <text x="50" y="136" fill="#E8EDF5">token_embd.weight</text>
                        <rect x="250" y="120" width="160" height="24" fill="#141C29" stroke="rgba(255,255,255,.18)" />
                        <text x="260" y="136" fill="#E8EDF5">blk.0.attn_q.weight</text>
                        <rect x="460" y="120" width="160" height="24" fill="#141C29" stroke="rgba(255,255,255,.18)" />
                        <text x="470" y="136" fill="#E8EDF5">blk.0.ffn_gate.weight</text>
                        <rect x="660" y="120" width="140" height="24" fill="#141C29" stroke="rgba(255,255,255,.18)" />
                        <text x="670" y="136" fill="#E8EDF5">output_norm.weight</text>
                      </g>
                    </svg>
                  </div>
                  <div className="two" style={{ marginTop: "12px" }}>
                    <div className="info" id="ggInfo" aria-live="polite" />
                    <div>
                      <button className="btn sm" id="ggPlay">▶ Play load sequence</button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="layer" id="L3">
              <div className="layer-h">
                <span className="k">LAYER 03</span>
                <h3>Neural Network Layers</h3>
              </div>
              <p>
                {"Each layer is a small class in "}
                <code className="i">turbo::nn</code>
                {" with one "}
                <code className="i">.cpp</code>
                {" file per layer. Select any component in the block to see what it does, why it exists and where it lives in the code."}
              </p>
              <div className="mods">
                <code>nn/embedding</code>
                <code>nn/linear</code>
                <code>nn/rmsnorm</code>
                <code>nn/rope</code>
                <code>nn/attention</code>
                <code>nn/softmax</code>
                <code>nn/swiglu</code>
                <code>nn/ffn</code>
                <code>nn/transformer_block</code>
              </div>
              <div className="two">
                <div className="panel">
                  <div className="panel-h">
                    <span>TransformerBlock (pre-norm, LLaMA-style)</span>
                    <span className="tag concept">simplified</span>
                  </div>
                  <div className="panel-b">
                    <div className="tb" id="tb">
                      <button className="node" data-c="embed">
                        {"Input embeddings"}
                        <small>hidden state x</small>
                      </button>
                      <div className="conn" />
                      <button className="node" data-c="rms1">
                        {"RMSNorm"}
                        <small>attn_norm</small>
                      </button>
                      <div className="conn" />
                      <div className="attn">
                        <span className="lab">Self-attention · GQA</span>
                        <div className="subs">
                          <button className="node" data-c="qkv">
                            {"Q · K · V"}
                            <small>Linear</small>
                          </button>
                          {" "}
                          <button className="node rope" data-c="rope">
                            {"RoPE"}
                            <small>on Q, K</small>
                          </button>
                          {" "}
                          <button className="node" data-c="kvc">
                            {"KV append"}
                            <small>KVCache</small>
                          </button>
                          {" "}
                          <button className="node" data-c="gqa">
                            {"GQA scores"}
                            <small>causal mask</small>
                          </button>
                          {" "}
                          <button className="node" data-c="softmax">
                            {"Softmax"}
                            <small>stable</small>
                          </button>
                          {" "}
                          <button className="node" data-c="oproj">
                            {"Output proj"}
                            <small>Linear</small>
                          </button>
                        </div>
                      </div>
                      <div className="conn" />
                      <button className="node res" data-c="res">⊕ residual</button>
                      <div className="conn" />
                      <button className="node" data-c="rms2">
                        {"RMSNorm"}
                        <small>ffn_norm</small>
                      </button>
                      <div className="conn" />
                      <button className="node" data-c="swiglu">
                        {"SwiGLU feed-forward"}
                        <small>down(silu(gate(x)) · up(x))</small>
                      </button>
                      <div className="conn" />
                      <button className="node res" data-c="res">⊕ residual</button>
                      <div className="conn" />
                      <button className="node" data-c="next">
                        {"Next layer"}
                        <small>blk.i+1</small>
                      </button>
                      <div className="skip-line" id="skip1">
                        <span>residual</span>
                      </div>
                      <div className="skip-line" id="skip2">
                        <span>residual</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="panel" style={{ position: "sticky", top: "calc(var(--nav-h) + 24px)", alignSelf: "start" }}>
                  <div className="panel-h">
                    <span id="tbTitleBar">component</span>
                    <span className="tag ok">implemented</span>
                  </div>
                  <div className="panel-b info detail" id="tbInfo" aria-live="polite" />
                </div>
              </div>
            </article>
            <article className="layer" id="L4">
              <div className="layer-h">
                <span className="k">LAYER 04</span>
                <h3>LLaMA Model</h3>
              </div>
              <p>
                <code className="i">MiniGPT</code>
                {" assembles the decoder: token embedding, a stack of "}
                <code className="i">block_count</code>
                {" TransformerBlocks, a final "}
                <code className="i">output_norm</code>
                {", then the output projection. When a file has no "}
                <code className="i">output.weight</code>
                {", the embedding matrix is reused (tied weights). Logits are computed "}
                <strong>only for the last position</strong>
                {", so the vocabulary-sized projection runs once per step instead of once per token."}
              </p>
              <div className="mods">
                <code>include/turbo/model/minigpt.hpp</code>
                <code>src/model/minigpt.cpp</code>
                <code>MiniGPT::forward</code>
                <code>forward_all</code>
                <code>run_layers</code>
              </div>
              <div className="two">
                <div className="panel">
                  <div className="panel-h">
                    <span>decoder stack</span>
                    <span className="tag concept">select a block</span>
                  </div>
                  <div className="panel-b">
                    <div className="stack" id="stack" />
                  </div>
                </div>
                <div className="panel">
                  <div className="panel-h">
                    <span id="blkTitle">blk.0 · inside the block</span>
                    <span className="tag concept">residual stream</span>
                  </div>
                  <div className="panel-b">
                    <svg className="blk-svg" viewBox="0 0 360 300" id="blkSvg" role="img" aria-labelledby="blkT">
                      <title id="blkT">Inside one block: the residual stream passes straight through while normalized branches for attention and feed-forward add into it</title>
                      <line x1="60" y1="290" x2="60" y2="10" stroke="#78AFFF" strokeWidth="2" className="res-flow" />
                      <text x="14" y="296" fill="#64748B" fontSize="10">x in</text>
                      <text x="14" y="16" fill="#64748B" fontSize="10">x out</text>
                      <g id="blkAttn">
                        <path d="M60 250 H130" stroke="rgba(255,255,255,.25)" fill="none" />
                        <rect x="130" y="236" width="90" height="28" fill="#141C29" stroke="rgba(255,255,255,.2)" />
                        <text x="141" y="254" fill="#E8EDF5" fontSize="11">RMSNorm</text>
                        <path d="M220 250 H240" stroke="rgba(255,255,255,.25)" />
                        <rect x="240" y="214" width="110" height="52" fill="rgba(120,175,255,.08)" stroke="#78AFFF" />
                        <text x="250" y="236" fill="#78AFFF" fontSize="11">Attention</text>
                        <text x="250" y="254" fill="#9BA8BA" fontSize="9.5">GQA + RoPE</text>
                        <path d="M295 214 V180 H72" stroke="#42D9F5" fill="none" className="res-flow" />
                        <circle cx="60" cy="180" r="11" fill="#080B12" stroke="#42D9F5" />
                        <text x="55" y="184" fill="#42D9F5" fontSize="12">+</text>
                      </g>
                      <g id="blkFfn">
                        <path d="M60 130 H130" stroke="rgba(255,255,255,.25)" fill="none" />
                        <rect x="130" y="116" width="90" height="28" fill="#141C29" stroke="rgba(255,255,255,.2)" />
                        <text x="141" y="134" fill="#E8EDF5" fontSize="11">RMSNorm</text>
                        <path d="M220 130 H240" stroke="rgba(255,255,255,.25)" />
                        <rect x="240" y="94" width="110" height="52" fill="rgba(66,217,245,.07)" stroke="#42D9F5" />
                        <text x="250" y="116" fill="#42D9F5" fontSize="11">SwiGLU FFN</text>
                        <text x="250" y="134" fill="#9BA8BA" fontSize="9.5">gate · up · down</text>
                        <path d="M295 94 V60 H72" stroke="#42D9F5" fill="none" className="res-flow" />
                        <circle cx="60" cy="60" r="11" fill="#080B12" stroke="#42D9F5" />
                        <text x="55" y="64" fill="#42D9F5" fontSize="12">+</text>
                      </g>
                    </svg>
                    <div className="seg" role="group" aria-label="Highlight part of the block" id="blkHi" style={{ marginTop: "10px" }}>
                      <button aria-pressed="true" data-h="all">all</button>
                      <button aria-pressed="false" data-h="attn">attention</button>
                      <button aria-pressed="false" data-h="ffn">feed-forward</button>
                      <button aria-pressed="false" data-h="res">residual</button>
                      <button aria-pressed="false" data-h="norm">normalization</button>
                    </div>
                    <p className="small muted" id="blkTxt" style={{ marginTop: "12px" }} />
                  </div>
                </div>
              </div>
            </article>
            <article className="layer" id="L5">
              <div className="layer-h">
                <span className="k">LAYER 05</span>
                <h3>
                  {"Runtime & Generation"}
                </h3>
              </div>
              <p>
                <code className="i">generate()</code>
                {" runs "}
                <strong>chunked prefill</strong>
                {": the templated prompt is pushed through the model in chunks of "}
                <code className="i">--batch-size</code>
                {" tokens (default 512), filling the KV cache for every position at once. Then it switches to "}
                <strong>autoregressive decoding</strong>
                {": each new token is a single-position forward pass that appends one K/V row per layer and attends over everything already cached. The sampler applies repetition penalty, then greedy, or temperature → top-k → softmax → top-p → sample ("}
                <code className="i">std::mt19937_64</code>
                {", seedable)."}
              </p>
              <div className="mods">
                <code>core/tokenizer</code>
                <code>core/chat_template</code>
                <code>core/kv_cache</code>
                <code>core/sampler</code>
                <code>core/generate</code>
                <code>core/profiler</code>
              </div>
              <div className="panel">
                <div className="panel-h">
                  <span>generation loop + KV cache</span>
                  <span className="tag concept">conceptual explanation of the caching mechanism</span>
                </div>
                <div className="panel-b">
                  <div className="loop" id="genLoop">
                    <span>Prompt</span>
                    <i>→</i>
                    <span>Chat template</span>
                    <i>→</i>
                    <span>Tokenizer</span>
                    <i>→</i>
                    <span>Chunked prefill</span>
                    <i>→</i>
                    <span>Transformer</span>
                    <i>→</i>
                    <span>KV cache</span>
                    <i>→</i>
                    <span>Sampling</span>
                    <i>→</i>
                    <span>Next token</span>
                    <i>↺</i>
                    <span>Repeat</span>
                  </div>
                  <div className="kv">
                    <div className="kv-grid" id="kvGrid" />
                  </div>
                  <div className="kv-stats">
                    <div>
                      {"phase"}
                      <b id="kvPhase">idle</b>
                    </div>
                    <div>
                      {"K/V rows computed this step"}
                      <b id="kvNow">0</b>
                    </div>
                    <div>
                      {"without a cache, this step would recompute"}
                      <b id="kvNo">0</b>
                    </div>
                  </div>
                  <div className="ctrls" style={{ marginTop: "14px" }}>
                    <button className="btn sm primary" id="kvPlay">▶ Play</button>
                    {" "}
                    <button className="btn sm" id="kvStep">Step</button>
                    {" "}
                    <button className="btn sm" id="kvReset">Reset</button>
                  </div>
                  <p className="explain" id="kvExplain" aria-live="polite">
                    {"The grid shows one layer's cache: "}
                    <code className="i">[ctx, n_kv_head, head_dim]</code>
                    {" FP32 rows, one column per position. Press Play."}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
