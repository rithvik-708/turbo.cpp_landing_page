/* Generated from the static page markup; structure kept identical. */
export default function Why() {
  return (
    <section id="why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>01</b>
            {"Why Turbo.cpp"}
          </div>
          <div>
            <h2 id="why-title" className="split">Understanding inference means understanding the entire stack.</h2>
            <p className="lead rv">Running a language model locally isn't one problem. It's file I/O, memory bandwidth, vector arithmetic and a Transformer runtime, all tuned to each other. Turbo.cpp implements every one of those layers itself, without a framework to hide them.</p>
          </div>
        </div>
        <div className="why-list">
          <article className="why-item rv">
            <div className="num">01</div>
            <div>
              <h3>Model loading overhead</h3>
              <p>
                {"A quantized model file is often gigabytes. A naive loader "}
                <code className="i">read()</code>
                {"s it into a heap buffer, so the bytes pass through the OS page cache and get copied again into process memory, and the program waits for the whole file before it can start."}
              </p>
              <p>
                {"Turbo.cpp memory-maps the GGUF file ("}
                <code className="i">mmap</code>
                {" on POSIX, "}
                <code className="i">MapViewOfFile</code>
                {" on Windows) and binds tensor views straight to offsets inside the mapping. The weights are never copied into a second buffer."}
              </p>
              <div className="chips">
                <span className="tag">MmapFile</span>
                <span className="tag">GGUFLoader</span>
                <span className="tag">Storage (external ptr)</span>
              </div>
            </div>
            <figure className="why-fig" aria-label="Diagram: heap copy versus memory mapping" style={{ margin: "0" }}>
              <svg viewBox="0 0 360 150" role="img" aria-labelledby="f1t">
                <title id="f1t">read() copies every byte into a heap buffer; mmap exposes the page cache directly</title>
                <text x="0" y="14" fill="#9BA8BA" fontSize="10">read() + heap copy</text>
                <rect x="0" y="22" width="80" height="34" fill="none" stroke="rgba(255,255,255,.2)" />
                <text x="10" y="43" fill="#9BA8BA" fontSize="9">page cache</text>
                <rect x="260" y="22" width="100" height="34" fill="rgba(243,139,139,.08)" stroke="#F38B8B" strokeOpacity=".6" />
                <text x="270" y="43" fill="#F38B8B" fontSize="9">heap buffer</text>
                <g className="copyblk">
                  <rect x="90" y="31" width="16" height="16" fill="#F38B8B" opacity=".8" />
                </g>
                <line x1="82" y1="39" x2="258" y2="39" stroke="rgba(255,255,255,.12)" />
                <text x="0" y="92" fill="#9BA8BA" fontSize="10">mmap() + tensor views</text>
                <rect x="0" y="100" width="360" height="34" fill="rgba(120,175,255,.06)" stroke="#78AFFF" strokeOpacity=".6" />
                <text x="10" y="121" fill="#78AFFF" fontSize="9">mapped file (shared with page cache)</text>
                <path className="flow" d="M250 100 V84 M300 100 V84 M340 100 V84" stroke="#42D9F5" strokeWidth="1.5" />
                <text x="236" y="80" fill="#42D9F5" fontSize="9">Tensor views</text>
              </svg>
              <figcaption className="cap">
                <span>conceptual</span>
                <span>1 mapping vs. 2 copies</span>
              </figcaption>
            </figure>
          </article>
          <article className="why-item rv">
            <div className="num">02</div>
            <div>
              <h3>Memory bandwidth</h3>
              <p>
                {"When decoding one token at a time, every weight matrix is streamed from memory once per token while each weight does only a couple of arithmetic operations. Speed then depends more on "}
                <em>how many bytes move</em>
                {" than on how many FLOPs the CPU can do."}
              </p>
              <p>
                {"Turbo.cpp's answers: strided tensor views so reshapes and transposes copy nothing, quantized weights that store fewer bits per value, and a row-wise quantized GEMM/GEMV that reads each weight row block by block straight from the mapping, so "}
                <strong>no weight matrix is dequantized to the heap</strong>
                {"."}
              </p>
              <div className="chips">
                <span className="tag">Tensor views</span>
                <span className="tag">Quantized GEMM/GEMV</span>
                <span className="tag">Memory-mapped weights</span>
              </div>
            </div>
            <figure className="why-fig" style={{ margin: "0" }} aria-label="Diagram: bits per weight by format">
              <svg viewBox="0 0 360 150" role="img" aria-labelledby="f2t">
                <title id="f2t">Bits stored per weight: FP32 32, FP16 16, Q8_0 8.5, Q4_0 4.5</title>
                <g fontSize="9.5">
                  <text x="0" y="22" fill="#9BA8BA">FP32</text>
                  <rect x="48" y="12" width="300" height="14" fill="rgba(120,175,255,.25)" />
                  <text x="300" y="22" fill="#E8EDF5">32 b</text>
                  <text x="0" y="52" fill="#9BA8BA">FP16</text>
                  <rect x="48" y="42" width="150" height="14" fill="rgba(120,175,255,.25)" />
                  <text x="204" y="52" fill="#E8EDF5">16 b</text>
                  <text x="0" y="82" fill="#9BA8BA">Q8_0</text>
                  <rect x="48" y="72" width="79.7" height="14" fill="rgba(66,217,245,.35)" />
                  <text x="134" y="82" fill="#E8EDF5">8.5 b</text>
                  <text x="0" y="112" fill="#9BA8BA">Q4_0</text>
                  <rect x="48" y="102" width="42.2" height="14" fill="rgba(66,217,245,.35)" />
                  <text x="96" y="112" fill="#E8EDF5">4.5 b</text>
                </g>
                <line className="flow" x1="48" y1="140" x2="348" y2="140" stroke="#42D9F5" strokeWidth="1.5" />
              </svg>
              <figcaption className="cap">
                <span>bits per weight, derived from block layout</span>
                <span>incl. fp16 scale</span>
              </figcaption>
            </figure>
          </article>
          <article className="why-item rv">
            <div className="num">03</div>
            <div>
              <h3>Computational efficiency</h3>
              <p>
                {"Prefill turns a whole prompt into matrix-matrix products, and those really are compute-bound. Modern x86 CPUs do that work in 256-bit vector registers: "}
                <strong>AVX2</strong>
                {" handles 8 FP32 lanes per instruction, "}
                <strong>FMA</strong>
                {" fuses each multiply-add into one instruction, and "}
                <strong>F16C</strong>
                {" converts packed half-precision values to FP32 in hardware."}
              </p>
              <p>
                {"Every quantized format has a scalar reference kernel and an AVX2 kernel. "}
                <strong>OpenMP</strong>
                {" spreads weight rows across cores in chunks of 16 with dynamic scheduling, which balances the load on hybrid P/E-core CPUs."}
              </p>
              <div className="chips">
                <span className="tag">AVX2</span>
                <span className="tag">FMA</span>
                <span className="tag">F16C</span>
                <span className="tag">OpenMP</span>
              </div>
            </div>
            <figure className="why-fig" style={{ margin: "0" }} aria-label="Diagram: scalar versus 8-lane vector">
              <svg viewBox="0 0 360 150" role="img" aria-labelledby="f3t">
                <title id="f3t">Scalar code processes one element per instruction; AVX2 processes eight FP32 lanes</title>
                <text x="0" y="14" fill="#9BA8BA" fontSize="10">scalar · 1 element / instruction</text>
                <g>
                  <rect x="0" y="22" width="360" height="26" fill="none" stroke="rgba(255,255,255,.12)" />
                  <rect x="2" y="24" width="41" height="22" fill="#78AFFF" opacity=".55" style={{ animation: "scalarStep 2.4s steps(8) infinite", transformBox: "fill-box" }} />
                </g>
                <text x="0" y="84" fill="#9BA8BA" fontSize="10">AVX2 ymm · 8 × fp32 / instruction</text>
                <g>
                  <rect x="0" y="92" width="43" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                  <rect x="45" y="92" width="43" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                  <rect x="90" y="92" width="43" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                  <rect x="135" y="92" width="43" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                  <rect x="180" y="92" width="43" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                  <rect x="225" y="92" width="43" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                  <rect x="270" y="92" width="43" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                  <rect x="315" y="92" width="45" height="26" fill="#42D9F5" style={{ animation: "lanePulse 1.2s ease-in-out infinite" }} />
                </g>
                <text x="0" y="140" fill="#64748B" fontSize="9">_mm256_fmadd_ps(a, b, c) → a·b + c in every lane</text>
              </svg>
              <figcaption className="cap">
                <span>conceptual, not a timing</span>
                <span>256 bit = 8 × 32 bit</span>
              </figcaption>
            </figure>
          </article>
          <article className="why-item rv">
            <div className="num">04</div>
            <div>
              <h3>Transformer execution</h3>
              <p>
                {"Fast matrix multiplication is necessary, but not enough. Before a single token comes out, the engine has to "}
                <strong>tokenize</strong>
                {" text exactly as the model was trained (byte-level BPE or SentencePiece), apply "}
                <strong>RMSNorm</strong>
                {", rotate queries and keys with "}
                <strong>RoPE</strong>
                {", run causal "}
                <strong>attention</strong>
                {" with "}
                <strong>grouped-query</strong>
                {" KV heads, run the "}
                <strong>SwiGLU</strong>
                {" feed-forward network, keep a "}
                <strong>KV cache</strong>
                {" so past tokens aren't recomputed, and finally "}
                <strong>sample</strong>
                {" the next token."}
              </p>
              <p>If any one of these is subtly wrong, the output is gibberish. The README walks through four such bugs, from RoPE pair ordering to transposed FP16 strides, each found and fixed.</p>
              <div className="chips">
                <span className="tag">Tokenizer</span>
                <span className="tag">GQA</span>
                <span className="tag">RoPE</span>
                <span className="tag">RMSNorm</span>
                <span className="tag">SwiGLU</span>
                <span className="tag">KVCache</span>
                <span className="tag">Sampler</span>
              </div>
            </div>
            <figure className="why-fig" style={{ margin: "0" }} aria-label="Diagram: a token passing through the stack">
              <svg viewBox="0 0 360 190" role="img" aria-labelledby="f4t">
                <title id="f4t">A token moves upward through tokenizer, embedding, transformer blocks, norm and sampler</title>
                <g fontSize="9.5" fill="#9BA8BA">
                  <rect x="60" y="4" width="240" height="20" fill="none" stroke="rgba(255,255,255,.14)" />
                  <text x="72" y="18">sampler → next token</text>
                  <rect x="60" y="30" width="240" height="20" fill="none" stroke="rgba(255,255,255,.14)" />
                  <text x="72" y="44">output_norm · lm_head (last position)</text>
                  <rect x="60" y="56" width="240" height="64" fill="rgba(120,175,255,.05)" stroke="#78AFFF" strokeOpacity=".5" />
                  <text x="72" y="72" fill="#78AFFF">TransformerBlock × N</text>
                  <text x="72" y="90">RMSNorm · GQA + RoPE · +res</text>
                  <text x="72" y="106">RMSNorm · SwiGLU · +res</text>
                  <rect x="60" y="126" width="240" height="20" fill="none" stroke="rgba(255,255,255,.14)" />
                  <text x="72" y="140">Embedding (dequantize 1 row / token)</text>
                  <rect x="60" y="152" width="240" height="20" fill="none" stroke="rgba(255,255,255,.14)" />
                  <text x="72" y="166">Tokenizer (BPE / SentencePiece)</text>
                </g>
                <circle cx="30" cy="176" r="5" fill="#42D9F5" style={{ animation: "tokenUp 3s cubic-bezier(.5,0,.5,1) infinite" }} />
                <line x1="30" y1="8" x2="30" y2="176" stroke="rgba(255,255,255,.1)" />
              </svg>
              <figcaption className="cap">
                <span>simplified</span>
                <span>N = block_count from GGUF</span>
              </figcaption>
            </figure>
          </article>
        </div>
      </div>
    </section>
  );
}
