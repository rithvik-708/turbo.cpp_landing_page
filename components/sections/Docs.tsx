/* Generated from the static page markup; structure kept identical. */
export default function Docs() {
  return (
    <section id="docs" aria-labelledby="docs-title" style={{ background: "linear-gradient(180deg,transparent,rgba(13,18,28,.6) 10%,rgba(13,18,28,.6) 90%,transparent)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>08</b>
            {"Documentation"}
          </div>
          <div>
            <h2 id="docs-title" className="split">Build it. Load a model. Start talking.</h2>
            <p className="lead rv">The build is just CMake. GoogleTest is the only thing downloaded, and only for the test suite.</p>
          </div>
        </div>
        <div className="req">
          <div>
            <h4>Build · mandatory</h4>
            <ul>
              <li>
                <b>C++20 compiler</b>
                {": GCC ≥ 10 or Clang ≥ 12"}
              </li>
              <li>
                <b>CMake ≥ 3.16</b>
              </li>
              <li>
                <b>OpenMP</b>
                {": "}
                <code className="i">find_package(OpenMP REQUIRED)</code>
                {"; MinGW uses "}
                <code className="i">-fopenmp</code>
              </li>
            </ul>
          </div>
          <div>
            <h4>Runtime · hardware</h4>
            <ul>
              <li>
                <b>x86-64 CPU</b>
                {" with "}
                <b>AVX2</b>
                {", "}
                <b>FMA</b>
                {" and "}
                <b>F16C</b>
                {". The build compiles with "}
                <code className="i">-mavx2 -mfma -mf16c</code>
              </li>
              <li>Enough RAM for the pages of the model you touch</li>
              <li>CPU only: there is no GPU backend</li>
            </ul>
          </div>
          <div>
            <h4>Optional</h4>
            <ul>
              <li>
                <b>GoogleTest</b>
                {": fetched automatically by CMake ("}
                <code className="i">FetchContent</code>
                {")"}
              </li>
              <li>
                <code className="i">-DTURBO_NATIVE=OFF</code>
                {": generic AVX2 instead of "}
                <code className="i">-march=native</code>
              </li>
              <li>
                <code className="i">-DTURBO_BUILD_TESTS=OFF</code>
                {": skip GoogleTest"}
              </li>
            </ul>
          </div>
        </div>
        <div className="steps-doc">
          <div className="step-doc">
            <div>
              <h4>Clone the repository</h4>
              <p>URL taken from the project's git remote.</p>
              <div className="code">
                <div className="code-h">
                  <span>bash</span>
                  <button className="mini copy" data-copy={"git clone https://github.com/rithvik-708/turbo.cpp.git\ncd turbo.cpp"}>copy</button>
                </div>
                <pre><code><span className="k">{"git"}</span>{" clone "}<span className="s">{"https://github.com/rithvik-708/turbo.cpp.git"}</span>{"\n"}<span className="k">{"cd"}</span>{" turbo.cpp"}</code></pre>
              </div>
            </div>
          </div>
          <div className="step-doc">
            <div>
              <h4>Configure, build and test</h4>
              <p>Verbatim from the README.</p>
              <div className="code">
                <div className="code-h">
                  <div className="seg" role="tablist" aria-label="Platform" id="osTabs">
                    <button role="tab" aria-selected="true" data-os="nix">Linux / macOS (x86-64)</button>
                    <button role="tab" aria-selected="false" data-os="win">Windows (MSYS2 UCRT64)</button>
                  </div>
                  <button className="mini copy" id="buildCopy" data-copy="">copy</button>
                </div>
                <pre id="build-nix"><code><span className="k">{"cmake"}</span>{" -S . -B build -DCMAKE_BUILD_TYPE=Release\n"}<span className="k">{"cmake"}</span>{" --build build -j\n"}<span className="k">{"ctest"}</span>{" --test-dir build --output-on-failure"}</code></pre>
                <pre id="build-win" hidden><code><span className="k">{"pacman"}</span>{" -S mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-cmake mingw-w64-ucrt-x86_64-ninja\n"}<span className="k">{"cmake"}</span>{" -S . -B build-mingw -G Ninja -DCMAKE_BUILD_TYPE=Release\n"}<span className="k">{"cmake"}</span>{" --build build-mingw -j\n"}<span className="k">{"ctest"}</span>{" --test-dir build-mingw --output-on-failure"}</code></pre>
              </div>
              <p className="small">
                {"MinGW executables are linked statically ("}
                <code className="i">-static</code>
                {"), so "}
                <code className="i">turbo_chat.exe</code>
                {" runs without MSYS2 on "}
                <code className="i">PATH</code>
                {"."}
              </p>
            </div>
          </div>
          <div className="step-doc">
            <div>
              <h4>Load a GGUF model and run a prompt</h4>
              <p>The chat template is detected and applied automatically.</p>
              <div className="code">
                <div className="code-h">
                  <span>bash</span>
                  <button className="mini copy" data-copy={"turbo_chat -m Llama-3.2-1B-Instruct-Q8_0.gguf -p \"Why is the sky blue?\""}>copy</button>
                </div>
                <pre><code><span className="c">{"# single prompt (chat template applied automatically)"}</span>{"\n"}<span className="k">{"turbo_chat"}</span>{" -m "}<span className="f">{"Llama-3.2-1B-Instruct-Q8_0.gguf"}</span>{" -p "}<span className="s">{"\"Why is the sky blue?\""}</span></code></pre>
              </div>
            </div>
          </div>
          <div className="step-doc">
            <div>
              <h4>Start an interactive chat</h4>
              <p>
                {"The KV cache persists across turns. Type "}
                <code className="i">/reset</code>
                {" to clear it, "}
                <code className="i">/exit</code>
                {" to quit."}
              </p>
              <div className="code">
                <div className="code-h">
                  <span>bash</span>
                  <button className="mini copy" data-copy="turbo_chat -m tinyllama-1.1b-chat-v1.0.Q4_0.gguf -i --temp 0.7">copy</button>
                </div>
                <pre><code><span className="c">{"# interactive multi-turn chat (KV cache persists across turns)"}</span>{"\n"}<span className="k">{"turbo_chat"}</span>{" -m "}<span className="f">{"tinyllama-1.1b-chat-v1.0.Q4_0.gguf"}</span>{" -i --temp 0.7"}</code></pre>
              </div>
            </div>
          </div>
          <div className="step-doc">
            <div>
              <h4>Raw completion, tools and profiling</h4>
              <p>Paths for the tools are relative to the repository root after building.</p>
              <div className="code">
                <div className="code-h">
                  <span>bash</span>
                  <button className="mini copy" data-copy={"turbo_chat -m model.gguf --raw -p \"The three primary colors are\" -n 64 --temp 0\nbuild/run_loader model.gguf\nbuild/run_loader model.gguf --dump-row blk.0.attn_q.weight 0\nbuild/run_generation model.gguf \"Once upon a time\" 32\nbuild/benchmark_gemm\nbuild/benchmark_quant\nTURBO_PROFILE=1 build/turbo_chat -m model.gguf -p \"Hi\" -n 64"}>copy</button>
                </div>
                <pre><code><span className="c">{"# raw completion without a chat template, greedy, 64 tokens"}</span>{"\n"}<span className="k">{"turbo_chat"}</span>{" -m model.gguf --raw -p "}<span className="s">{"\"The three primary colors are\""}</span>{" -n 64 --temp 0\n\n"}<span className="k">{"build/run_loader"}</span>{" model.gguf                                   "}<span className="c">{"# metadata + tensor table"}</span>{"\n"}<span className="k">{"build/run_loader"}</span>{" model.gguf --dump-row blk.0.attn_q.weight 0  "}<span className="c">{"# dequantized weight row"}</span>{"\n"}<span className="k">{"build/run_generation"}</span>{" model.gguf "}<span className="s">{"\"Once upon a time\""}</span>{" 32         "}<span className="c">{"# minimal library example"}</span>{"\n"}<span className="k">{"build/benchmark_gemm"}</span>{"                                           "}<span className="c">{"# FP32 packed GEMM throughput"}</span>{"\n"}<span className="k">{"build/benchmark_quant"}</span>{"                                          "}<span className="c">{"# FP32 vs Q8_0 vs Q4_0 GEMV bandwidth"}</span>{"\nTURBO_PROFILE=1 "}<span className="k">{"build/turbo_chat"}</span>{" -m model.gguf -p "}<span className="s">{"\"Hi\""}</span>{" -n 64   "}<span className="c">{"# per-op profile"}</span></code></pre>
              </div>
              <p className="small">
                {"On laptops with hybrid CPUs, decode speed depends heavily on power and thermal state. "}
                <code className="i">turbo_chat</code>
                {" opts out of Windows EcoQoS throttling automatically. Setting "}
                <code className="i">OMP_WAIT_POLICY=passive</code>
                {" or tuning "}
                <code className="i">-t</code>
                {" can help further."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
