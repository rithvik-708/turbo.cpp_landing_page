/* Generated from the static page markup; structure kept identical. */
export default function Performance() {
  return (
    <section id="performance" aria-labelledby="perf-title" style={{ background: "linear-gradient(180deg,transparent,rgba(13,18,28,.6) 10%,rgba(13,18,28,.6) 90%,transparent)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>04</b>
            {"Performance engineering"}
          </div>
          <div>
            <h2 id="perf-title" className="split">Optimized at the level of the machine.</h2>
            <p className="lead rv">
              {"Four low-level decisions, each with an interactive demonstration. These show the "}
              <em>mechanism</em>
              {". None of them shows measured timings."}
            </p>
          </div>
        </div>
        <div className="perf-tabs" role="tablist" aria-label="Performance demonstrations">
          <button role="tab" id="t-mmap" aria-controls="p-mmap" aria-selected="true">
            {"A · Memory mapping"}
            <small>MmapFile</small>
          </button>
          {" "}
          <button role="tab" id="t-simd" aria-controls="p-simd" aria-selected="false" tabIndex={-1}>
            {"B · SIMD & AVX2"}
            <small>__m256 / FMA / F16C</small>
          </button>
          {" "}
          <button role="tab" id="t-quant" aria-controls="p-quant" aria-selected="false" tabIndex={-1}>
            {"C · Quantization"}
            <small>block formats</small>
          </button>
          {" "}
          <button role="tab" id="t-omp" aria-controls="p-omp" aria-selected="false" tabIndex={-1}>
            {"D · OpenMP"}
            <small>row scheduling</small>
          </button>
        </div>
        <div className="perf-pane" role="tabpanel" id="p-mmap" aria-labelledby="t-mmap">
          <div className="txt">
            <h3>Zero-copy loading</h3>
            <p>
              {"With "}
              <code className="i">mmap</code>
              {", the GGUF file becomes a range of virtual addresses. Nothing is read up front. The first time a tensor's page is touched, the OS faults it in from the page cache or from disk, and later touches are ordinary memory reads."}
            </p>
            <p>
              {"Tensor views point into that range, so there's "}
              <strong>one copy</strong>
              {" of the weights (the page cache) instead of two (page cache + heap buffer). "}
              <code className="i">madvise(MADV_WILLNEED)</code>
              {" asks the kernel to start reading ahead."}
            </p>
            <div className="caveat">
              <b>Caveat:</b>
              {" mmap does not mean zero physical memory. Touched pages are resident and count toward RSS, page faults still happen, and the OS may evict pages under memory pressure."}
            </div>
          </div>
          <div className="panel">
            <div className="panel-h">
              <span>32 pages · conceptual</span>
              <div className="seg" role="group" aria-label="Loading strategy" id="mmMode">
                <button aria-pressed="true" data-m="mmap">mmap()</button>
                <button aria-pressed="false" data-m="read">read() into heap</button>
              </div>
            </div>
            <div className="panel-b">
              <div className="mrow">
                <div className="lbl-sm">
                  <span>GGUF file on disk</span>
                </div>
                <div className="pages" id="pgFile" />
              </div>
              <div className="mrow">
                <div className="lbl-sm">
                  <span>page cache (physical RAM)</span>
                  <span id="pgCacheN">0 resident</span>
                </div>
                <div className="pages" id="pgCache" />
              </div>
              <div className="mrow">
                <div className="lbl-sm">
                  <span id="pgThirdLbl">process view: mapped address range</span>
                  <span id="pgHeapN" />
                </div>
                <div className="pages" id="pgProc" />
              </div>
              <div className="ctrls">
                <button className="btn sm" data-touch="0">touch token_embd rows</button>
                {" "}
                <button className="btn sm" data-touch="1">touch blk.0 weights</button>
                {" "}
                <button className="btn sm" data-touch="2">touch blk.0 again</button>
                {" "}
                <button className="btn sm" id="pgReset">reset</button>
              </div>
              <div className="legend">
                <span>
                  <i style={{ background: "var(--accent-tertiary)" }} />
                  {"page fault"}
                </span>
                <span>
                  <i style={{ background: "rgba(120,175,255,.35)" }} />
                  {"resident"}
                </span>
                <span>
                  <i style={{ background: "var(--accent-primary)" }} />
                  {"hit"}
                </span>
                <span>
                  <i style={{ background: "rgba(243,139,139,.35)" }} />
                  {"heap copy"}
                </span>
              </div>
              <p className="explain" id="pgExplain" aria-live="polite">Select an action to see how pages are mapped.</p>
            </div>
          </div>
        </div>
        <div className="perf-pane" role="tabpanel" id="p-simd" aria-labelledby="t-simd" hidden>
          <div className="txt">
            <h3>Eight lanes per instruction</h3>
            <p>
              {"An AVX2 "}
              <code className="i">ymm</code>
              {" register is 256 bits wide and holds 8 FP32 values. One "}
              <code className="i">_mm256_fmadd_ps</code>
              {" computes "}
              <code className="i">a·b + c</code>
              {" in all 8 lanes, a fused multiply-add with a single rounding. Dot products, the heart of GEMV, become a loop of vector FMAs followed by a horizontal sum."}
            </p>
            <p>
              <strong>F16C</strong>
              {" adds "}
              <code className="i">_mm256_cvtph_ps</code>
              {", which widens 8 packed FP16 values to FP32 in one instruction. FP16 weights and the FP16 block scales of the quantized formats use it."}
            </p>
            <div className="caveat">
              <b>Note:</b>
              {" this counts instructions to show the idea. Real speedups depend on memory bandwidth, latency and the surrounding code. No speedup figure is claimed."}
            </div>
          </div>
          <div className="panel simd">
            <div className="panel-h">
              <span>dot(a, b) over 16 floats</span>
              <div className="seg" role="group" aria-label="Execution mode" id="simdMode">
                <button aria-pressed="false" data-s="scalar">scalar</button>
                <button aria-pressed="true" data-s="avx">AVX2 + FMA</button>
                <button aria-pressed="false" data-s="f16c">F16C convert</button>
              </div>
            </div>
            <div className="panel-b">
              <div id="simdRegs" />
              <div className="instr" id="simdInstr" aria-live="polite" />
              <div className="counter-row">
                <span>
                  {"arithmetic instructions"}
                  <b id="simdCnt">
                    {" 0"}
                  </b>
                </span>
                <span>
                  {"elements processed"}
                  <b id="simdEl">
                    {" 0"}
                  </b>
                  {"/16"}
                </span>
              </div>
              <div className="ctrls" style={{ marginTop: "12px" }}>
                <button className="btn sm primary" id="simdRun">▶ Run</button>
              </div>
            </div>
          </div>
        </div>
        <div className="perf-pane" role="tabpanel" id="p-quant" aria-labelledby="t-quant" hidden>
          <div className="txt">
            <h3>Fewer bits per weight</h3>
            <p>
              {"Quantized formats group weights into "}
              <strong>blocks</strong>
              {" that share one or more scale factors, and store each weight as a small integer. Dequantization multiplies the integer by its scale. Fewer bits means fewer bytes to stream from memory, at the cost of rounding error."}
            </p>
            <p>
              {"Turbo.cpp's block structs are "}
              <code className="i">static_assert</code>
              {"ed to be binary-exact with GGUF. The README says the K-quant dequantizers were cross-checked against "}
              <code className="i">gguf-py</code>
              {" on real Q4_K/Q6_K rows (max |diff| ≈ 5e-10)."}
            </p>
            <div className="caveat">
              <b>Theoretical ratios only.</b>
              {" Bits per weight here come from the block layout (bytes × 8 / weights per block). Real GGUF files mix tensor types (for example "}
              <code className="i">Q4_K_M</code>
              {") and include metadata, so file sizes differ."}
            </div>
          </div>
          <div className="panel">
            <div className="panel-h">
              <span id="qTitle">block anatomy</span>
              <span className="tag ok">from quant_types.hpp</span>
            </div>
            <div className="panel-b">
              <div className="seg" role="group" aria-label="Weight format" id="qFmt" />
              <div className="lbl-sm" style={{ marginTop: "16px" }}>
                <span id="qBlkLbl" />
                <span id="qBlkBytes" />
              </div>
              <div className="qblock" id="qBlock" />
              <div className="formula" id="qFormula" />
              <p className="small muted" id="qDesc" style={{ marginTop: "12px" }} />
              <div className="qbits" id="qBits" />
            </div>
          </div>
        </div>
        <div className="perf-pane" role="tabpanel" id="p-omp" aria-labelledby="t-omp" hidden>
          <div className="txt">
            <h3>Rows across cores</h3>
            <p>
              {"In the row-wise weight GEMM, every output row is an independent dot product, so the work parallelizes naturally. Turbo.cpp splits weight rows into "}
              <strong>chunks of 16</strong>
              {" and hands them to OpenMP threads with "}
              <strong>dynamic scheduling</strong>
              {": each thread takes the next chunk when it finishes its current one."}
            </p>
            <p>
              {"That matters on hybrid CPUs, where performance cores and efficiency cores run at different speeds. Under static scheduling every thread gets an equal share up front, so the slow cores finish last and everyone else waits. Thread count is set with "}
              <code className="i">-t</code>
              {" (default: all cores)."}
            </p>
            <div className="caveat">
              <b>Simulated scheduling.</b>
              {" Core speeds and durations here are made-up illustrative values, not runtime measurements."}
            </div>
          </div>
          <div className="panel omp">
            <div className="panel-h">
              <span>256 rows · chunks of 16 · conceptual</span>
              <span className="tag sim">simulated</span>
            </div>
            <div className="panel-b">
              <div className="omp-ctl">
                <label htmlFor="ompT">
                  {"threads "}
                  <output id="ompTO">4</output>
                </label>
                <input type="range" id="ompT" min="1" max="16" defaultValue="4" />
                <div className="seg" role="group" aria-label="Schedule" id="ompSched">
                  <button aria-pressed="true" data-s="dynamic">schedule(dynamic)</button>
                  <button aria-pressed="false" data-s="static">schedule(static)</button>
                </div>
                <label style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  <input type="checkbox" id="ompHybrid" defaultChecked />
                  {" hybrid P/E cores"}
                </label>
                {" "}
                <button className="btn sm" id="ompRun">▶ Run</button>
              </div>
              <canvas id="ompCanvas" aria-label="Parallel task distribution visualization" role="img" />
              <p className="explain" id="ompExplain" aria-live="polite">Press Run to distribute row chunks across threads.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
