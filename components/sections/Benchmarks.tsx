/* Generated from the static page markup; structure kept identical. */
export default function Benchmarks() {
  return (
    <section id="benchmarks" aria-labelledby="bench-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>07</b>
            {"Benchmarks & tests"}
          </div>
          <div>
            <h2 id="bench-title" className="split">Engineering is only meaningful when it is testable.</h2>
            <p className="lead rv">
              {"The repository ships two benchmark programs and a GoogleTest suite. "}
              <strong>No benchmark results are published in the repository</strong>
              {", so this page shows what each benchmark measures and how. Run them on your own hardware to get numbers."}
            </p>
          </div>
        </div>
        <div className="bench-grid">
          <div className="panel bench tilt spot">
            <div className="panel-h">
              <span>benchmarks/benchmark_gemm.cpp</span>
              <span className="tag">build/benchmark_gemm</span>
            </div>
            <div className="panel-b">
              <h3 style={{ fontSize: "19px" }}>FP32 packed GEMM throughput</h3>
              <div className="flow-d" data-bench="gemm">
                <button className="sel" data-i="0">
                  <span className="k">01</span>
                  {"Square FP32 matrices: M = K = N ∈ {256, 512, 1024, 2048}"}
                </button>
                {" "}
                <button data-i="1">
                  <span className="k">02</span>
                  {"Run "}
                  <code>matmul_threaded_packed_avx2</code>
                  {" (64×64 tiles, packed A/B, AVX2+FMA)"}
                </button>
                {" "}
                <button data-i="2">
                  <span className="k">03</span>
                  {"1 warm-up, then 10 timed iterations per size, averaged"}
                </button>
                {" "}
                <button data-i="3">
                  <span className="k">04</span>
                  {"Report latency, GFLOPS, GB/s"}
                </button>
              </div>
              <p className="small muted" id="bGemmTxt" />
              <pre aria-label="Output format">{"--- Turbo Engine Benchmark Suite ---\n\nBenchmarking GEMM: "}<span className="slot">{"M"}</span>{"x"}<span className="slot">{"K"}</span>{" * "}<span className="slot">{"K"}</span>{"x"}<span className="slot">{"N"}</span>{"\nAverage Latency : "}<span className="slot">{"‹your result›"}</span>{" ms\nCompute         : "}<span className="slot">{"‹your result›"}</span>{" GFLOPS\nBandwidth       : "}<span className="slot">{"‹your result›"}</span>{" GB/s\n--------------------------------------------------"}</pre>
              <div className="slot-box">
                <b>Results slot · empty</b>
                {"No measured results are committed to the repository. Insert numbers here together with CPU model, core count, compiler and build flags."}
              </div>
            </div>
          </div>
          <div className="panel bench tilt spot">
            <div className="panel-h">
              <span>benchmarks/benchmark_quant.cpp</span>
              <span className="tag">build/benchmark_quant</span>
            </div>
            <div className="panel-b">
              <h3 style={{ fontSize: "19px" }}>FP32 vs Q8_0 vs Q4_0 GEMV bandwidth</h3>
              <div className="flow-d" data-bench="quant">
                <button className="sel" data-i="0">
                  <span className="k">01</span>
                  {"Activation 1×4096 · weight 4096×4096"}
                </button>
                {" "}
                <button data-i="1">
                  <span className="k">02</span>
                  {"Same shape stored as FP32, Q8_0 and Q4_0 (constant dummy data)"}
                </button>
                {" "}
                <button data-i="2">
                  <span className="k">03</span>
                  {"Warm-up, then 100 timed iterations per format through "}
                  <code>Tensor::matmul</code>
                </button>
                {" "}
                <button data-i="3">
                  <span className="k">04</span>
                  {"Report ms, effective GB/s, and speedup vs FP32"}
                </button>
              </div>
              <p className="small muted" id="bQuantTxt" />
              <pre aria-label="Output format">{"--- Turbo.cpp GEMM Benchmark ---\nMatrix Dimensions: [4096x4096]\nFP32 Matmul: "}<span className="slot">{"‹…›"}</span>{" ms | Bandwidth: "}<span className="slot">{"‹…›"}</span>{" GB/s\nQ8_0 Matmul: "}<span className="slot">{"‹…›"}</span>{" ms | Bandwidth: "}<span className="slot">{"‹…›"}</span>{" GB/s\nQ8_0 Speedup Factor: "}<span className="slot">{"‹…›"}</span>{"x\n\nQ4_0 Matmul: "}<span className="slot">{"‹…›"}</span>{" ms | Bandwidth: "}<span className="slot">{"‹…›"}</span>{" GB/s\nQ4_0 Speedup Factor: "}<span className="slot">{"‹…›"}</span>{"x"}</pre>
              <div className="slot-box">
                <b>Results slot · empty</b>
                {"The weights are constant dummy data, so this measures data movement and kernel throughput, not model quality."}
              </div>
            </div>
          </div>
        </div>
        <div className="sec-head" style={{ marginBottom: "28px" }}>
          <div className="sec-index">
            <b>07.2</b>
            {"GoogleTest"}
          </div>
          <div>
            <h3 style={{ fontSize: "clamp(24px,2.4vw,32px)" }}>Test coverage map</h3>
            <p className="muted" style={{ marginTop: "10px", maxWidth: "70ch" }}>
              {"Built as one "}
              <code className="i">tensor_test</code>
              {" executable and run with "}
              <code className="i">ctest</code>
              {". Names below are copied from the seven test files. Parameterized suites run once per listed variant. No coverage percentage is measured."}
            </p>
          </div>
        </div>
        <div className="cov" id="cov" />
        <div className="two" style={{ marginTop: "28px" }}>
          <blockquote className="quote">
            {"Prefill + incremental decode must match the full-sequence forward within 1e-4."}
            <cite>README · Tests · synthetic GGUF model</cite>
          </blockquote>
          <blockquote className="quote">
            {"On a Llama-3.2-3B-Instruct Q4_K_M file, prompt token counts match Ollama, and greedy output matches Ollama's for the first ~20 tokens."}
            <cite>README · as reported by the author</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
