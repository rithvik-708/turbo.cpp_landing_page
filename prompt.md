# MASTER BUILD PROMPT: TURBO.CPP — HIGH-PERFORMANCE C++ LLM INFERENCE ENGINE LANDING PAGE

You are a senior product designer, creative frontend engineer, motion designer, technical writer, and systems engineering specialist.

Your task is to build a premium, visually sophisticated landing page for **Turbo.cpp**, an open-source, zero-dependency C++20 inference engine for LLaMA-family GGUF models.

This is not a generic developer portfolio project page.

Treat Turbo.cpp as a standalone developer infrastructure product with its own visual identity, technical storytelling, documentation-style explanations, interactive architecture visualizations, and product-quality animations.

The landing page should communicate that Turbo.cpp is a serious systems engineering project.

The final result should look like the website of a sophisticated open-source AI infrastructure project.

---

# 1. PROJECT CONTEXT — UNDERSTAND BEFORE IMPLEMENTING

First, inspect the existing repository thoroughly.

Read:
- README.md
- CMakeLists.txt
- LICENSE
- include/turbo/
- src/
- examples/
- benchmarks/
- tests/

Do not blindly trust this prompt if the repository implementation differs. Verify all claims against the actual source code.

Project details:

**Name:** Turbo.cpp

**Category:** High-Performance LLM Inference Engine

**Language:** C++20

**License:** MIT

**Architecture inspiration:** llama.cpp and PyTorch ATen.

**Core objective:**

Build a lightweight, zero-dependency inference engine capable of loading and executing LLaMA-family models directly from GGUF files using low-level systems programming and optimized CPU kernels.

### Supported model families and formats

The current implementation supports:
- LLaMA 3.x
- LLaMA 2
- TinyLlama

Supported GGUF tensor formats:
- FP32
- FP16
- Q8_0
- Q4_0
- Q4_K
- Q6_K

### Core engineering capabilities

- Zero-copy GGUF loading through POSIX mmap().
- Tensor views and strided storage.
- AVX2 + FMA + F16C optimized kernels.
- OpenMP multithreading.
- Quantized GEMM/GEMV.
- Grouped Query Attention.
- Rotary Positional Embeddings.
- RMSNorm.
- SwiGLU feed-forward layers.
- Dynamic KV caching.
- Byte-level BPE and SentencePiece tokenizers.
- Chunked prefill and token-by-token decoding.
- Sampling with temperature, top-k, top-p, and repetition penalty.
- Automatic chat template detection.
- Runtime profiling.

The project is designed to run without depending on large ML frameworks such as PyTorch.

---

# 2. VISUAL IDENTITY AND DESIGN LANGUAGE

Create an original visual identity for Turbo.cpp.

The website should feel like a combination of:
- A high-performance computing laboratory.
- A modern AI infrastructure product.
- A sophisticated open-source developer tool.
- A technical research environment.

### Visual references

Take inspiration from the visual quality and interaction patterns of:
- Linear.
- Vercel.
- Raycast.
- Stripe product pages.
- Modern AI infrastructure documentation websites.
- High-end experimental developer portfolios.

Do not copy their layouts.

### Color system

Use a dark technical theme.

Suggested palette:

Background:
#07090D

Secondary background:
#0C1017

Elevated surface:
#111821

Primary text:
#F1F5F9

Secondary text:
#94A3B8

Primary accent:
#73E6B5

Secondary accent:
#67B7FF

Borders:
rgba(255,255,255,0.09)

Use accent colors sparingly.

### Typography

Headings:
- Space Grotesk
- Geist
- Manrope

Technical content:
- JetBrains Mono
- IBM Plex Mono

Use large, editorial typography and carefully structured technical metadata.

### Important design principles

Avoid:
- Generic gradient blobs.
- Excessive glassmorphism.
- Generic three-column feature cards.
- Stock images.
- Cartoon AI illustrations.
- Random decorative icons.
- Excessive rounded corners.
- Unnecessary animations.

Prefer:
- Technical diagrams.
- Fine grid lines.
- Animated data flows.
- Large typography.
- Asymmetric layouts.
- Layered compositions.
- Carefully controlled motion.
- Interactive technical demonstrations.

The website must look custom-designed rather than generated from a template.

---

# 3. HERO SECTION — INTRODUCE THE ENGINE

Build a visually striking hero section.

The first viewport must immediately communicate what Turbo.cpp does.

### Main content

Eyebrow:

OPEN SOURCE / C++20 / LLM INFERENCE

Main heading:

"Run language models closer to the metal."

Alternative headline:

"An LLM inference engine. Built from the ground up in C++."

Supporting text:

"Turbo.cpp is a lightweight, zero-dependency C++20 inference engine for LLaMA-family GGUF models, built around memory-mapped weights, optimized CPU kernels, and a custom Transformer runtime."

Primary CTA:
- Explore Architecture

Secondary CTA:
- View on GitHub

Additional CTA:
- Read Documentation

Use the actual GitHub repository URL discovered from the current project's Git configuration or GitHub metadata. Do not invent it.

### Hero visualization

Instead of using an ordinary illustration, create an animated inference engine visualization.

Show:

GGUF Model
   ↓
Memory Mapping
   ↓
Tensor Runtime
   ↓
Optimized Kernels
   ↓
Transformer Layers
   ↓
KV Cache
   ↓
Generated Tokens

Animate data particles moving through the pipeline.

Each stage should have:
- A small technical label.
- A subtle animated status indicator.
- A visual representation of data movement.

On hover, highlight the selected stage and show a short description.

The visualization should be implemented with HTML, CSS, SVG, or Canvas.

Do not use static screenshots.

### Hero metadata

Show a compact metadata strip:

- C++20
- Zero-dependency runtime
- GGUF support
- AVX2 / FMA / F16C
- OpenMP
- MIT License

Only display capabilities verified in the repository.

---

# 4. THE PROBLEM — WHY BUILD TURBO.CPP?

Create a strong technical storytelling section.

Heading:

"Understanding inference means understanding the entire stack."

Explain the engineering challenges behind local LLM inference.

Cover four challenges.

### 01. Model loading overhead

Large model files must be loaded efficiently.

Explain how traditional loading approaches can introduce unnecessary memory copies.

Introduce Turbo.cpp's mmap-based GGUF loading.

### 02. Memory bandwidth

LLM inference is heavily influenced by data movement and memory access patterns.

Explain why efficient tensor access and quantized operations matter.

Introduce:
- Strided tensor views.
- Quantized GEMM/GEMV.
- Memory-mapped weights.

### 03. Computational efficiency

Explain the role of CPU vectorization and parallel execution.

Introduce:
- AVX2.
- FMA.
- F16C.
- OpenMP.

### 04. Transformer execution

Explain that implementing inference requires more than multiplying matrices.

Introduce:
- Tokenization.
- Attention.
- GQA.
- RoPE.
- RMSNorm.
- SwiGLU.
- KV caching.
- Sampling.

Design this section as a visually engaging technical editorial layout.

Use diagrams, animated illustrations, and short explanations.

Avoid making unsupported claims about measured performance improvements.

---

# 5. CORE ARCHITECTURE — THE MOST IMPORTANT SECTION

Build a detailed interactive architecture explorer.

Heading:

"From raw model weights to generated tokens."

Show the entire Turbo.cpp architecture as a layered system.

The architecture should contain five major layers.

## Layer 01 — Tensor & Quantization

Relevant components:
- Tensor
- Storage
- Tensor views
- Quantized tensor formats
- GEMM
- GEMV

Technical explanation:

Turbo.cpp uses strided Tensor and Storage abstractions supporting O(1) metadata-based reshape, transpose, slicing, and broadcasting operations.

It implements packed FP32 AVX2+FMA GEMM and row-wise quantized GEMM/GEMV directly over memory-mapped weights.

Visualize:
- Tensor dimensions.
- Memory layout.
- Strides.
- Quantized blocks.
- Matrix multiplication.

Create an interactive matrix visualization.

When a visitor hovers over a tensor:
- Highlight rows and columns.
- Show its dimensions.
- Show its data layout.
- Explain the selected operation.

Do not fabricate internal tensor values.

## Layer 02 — GGUF Loader

Relevant components:
- mmap_file
- gguf_loader
- GGUF metadata parsing
- Tensor binding

Technical explanation:

Turbo.cpp memory-maps GGUF files and parses metadata and hyperparameters, binding tensor views without copying the entire model into a separate buffer.

Visualize:

GGUF File
   ↓
Memory Mapping
   ↓
Metadata Parsing
   ↓
Tensor Offsets
   ↓
Tensor Views

Create an interactive file-layout visualization.

Show:
- Metadata region.
- Tensor information.
- Weight data.
- Mapped memory region.

Label it as a conceptual representation, not an exact file-layout specification.

## Layer 03 — Neural Network Layers

Relevant components:
- Attention
- RoPE
- RMSNorm
- SwiGLU
- Embedding
- Linear
- Softmax
- TransformerBlock

Explain each component in approachable language.

Create an interactive Transformer block diagram.

Visualize:

Input Embeddings
   ↓
RMSNorm
   ↓
Self Attention / GQA
   ↓
Residual Connection
   ↓
RMSNorm
   ↓
SwiGLU Feed Forward
   ↓
Residual Connection
   ↓
Next Layer

Highlight RoPE within the attention mechanism.

When users select a component, display:
- What it does.
- Why it exists.
- Its role in inference.
- Relevant implementation module.

Do not imply that the diagram represents every implementation detail.

## Layer 04 — LLaMA Model

Relevant component:
- MiniGPT / LLaMA decoder assembly.

Explain how the individual neural network components are assembled into a full decoder architecture.

Show a simplified stack of Transformer blocks.

Allow the visitor to select a layer and visualize:
- Attention.
- Feed-forward network.
- Residual flow.
- Normalization.

## Layer 05 — Runtime & Generation

Relevant components:
- Tokenizer.
- KV Cache.
- Sampler.
- Generation.
- Chat templates.
- Profiler.

Explain the complete generation process.

Visualize:

Prompt
   ↓
Chat Template
   ↓
Tokenizer
   ↓
Chunked Prefill
   ↓
Transformer Execution
   ↓
KV Cache
   ↓
Token Sampling
   ↓
Next Token
   ↓
Repeat

Explain the distinction between:
- Prefill.
- Autoregressive decoding.

Make the animation demonstrate why the KV cache avoids recomputing earlier token key/value representations during incremental decoding.

Clearly explain that this is a conceptual explanation of the caching mechanism.

---

# 6. INTERACTIVE INFERENCE DEMONSTRATION

Build a prominent section called:

"See how inference works."

This should be one of the most impressive sections of the website.

Create a simulated inference interface.

It should resemble a developer playground.

### Interface layout

Left panel:
- Prompt input.
- Model selection.
- Sampling parameters.

Center panel:
- Generated output.
- Token visualization.

Right panel:
- Inference pipeline.
- Current stage.
- Token counter.
- Prefill/decode state.

### User interaction

Allow visitors to enter a prompt.

When they click Run:
- Animate prompt tokenization.
- Show the prompt moving through the inference pipeline.
- Animate transformer layer processing.
- Visualize KV cache growth.
- Generate an illustrative token-by-token output.

IMPORTANT:

Unless you have implemented a real browser-accessible inference backend, this must be clearly labeled:

"Interactive conceptual simulation — not executing a real model."

Do not pretend to execute C++ code or claim that browser-generated text came from Turbo.cpp.

If there is a real API or demo backend in the repository, inspect it and integrate it only if it is genuinely available and safe to expose.

### Simulation controls

Allow users to:
- Change prompt text.
- Start simulation.
- Pause.
- Reset.
- Adjust animation speed.

Use an understandable explanation for each stage.

---

# 7. PERFORMANCE ENGINEERING

Create a section called:

"Optimized at the level of the machine."

This section should explain the low-level engineering decisions.

Use four interactive technical demonstrations.

## A. Memory Mapping

Visualize:
- A GGUF model file.
- Virtual memory mapping.
- Tensor views pointing into mapped memory.

Explain zero-copy loading and why it avoids creating another full copy of the model weights.

Do not claim that mmap guarantees zero physical memory usage or eliminates all page faults.

## B. SIMD and AVX2

Create an animated visualization of SIMD execution.

Show:
- Scalar processing.
- Multiple vector lanes.
- Parallel arithmetic operations.

Illustrate how AVX2 vector instructions allow multiple numerical operations within a vector register.

Mention:
- AVX2.
- FMA.
- F16C.

Do not claim a particular speedup without benchmarks.

## C. Quantization

Build an interactive quantization visualizer.

Show a conceptual comparison between:
- FP32.
- FP16.
- Q8_0.
- Q4_0.
- Q4_K.
- Q6_K.

Explain:
- Reduced numerical precision.
- Smaller storage representations.
- Trade-offs between memory footprint and numerical accuracy.

Display illustrative storage ratios only when they can be correctly derived from the format's actual bit representation, and clearly distinguish theoretical ratios from actual GGUF file sizes.

## D. OpenMP

Create a visualization of parallel execution.

Show work being distributed across multiple CPU threads.

Allow the visitor to change the number of simulated worker threads.

The visualization should demonstrate parallel task distribution, not claim real runtime measurements.

---

# 8. MODEL COMPATIBILITY

Create a model compatibility section.

Heading:

"Built for the GGUF ecosystem."

Show verified supported model families:
- LLaMA 3.x
- LLaMA 2
- TinyLlama

Show supported weight formats:
- FP32
- FP16
- Q8_0
- Q4_0
- Q4_K
- Q6_K

Use a clean technical compatibility matrix.

Do not add unsupported model architectures.

Include a small note that compatibility depends on the implemented architecture, tensor layout, and supported GGUF operations.

---

# 9. CLI EXPERIENCE

Build a realistic terminal interface.

Heading:

"An engine you can run from your terminal."

Explain the available CLI workflows.

Use the actual CLI flags and behavior from src/main.cpp and README.md.

Include:
- Single-prompt generation.
- Interactive chat.
- Sampling controls.
- Raw mode.
- Performance telemetry.
- /reset and /exit commands in interactive mode.

Create an interactive terminal demonstration with example commands.

Use authentic commands verified from the repository.

Visitors should be able to:
- Type commands.
- Execute supported demonstration commands.
- Explore example output.
- Copy command snippets.

Do not claim that a browser terminal can actually execute the native C++ binary.

Clearly separate simulated terminal output from actual CLI execution.

---

# 10. BENCHMARKS AND TESTING

Create a section called:

"Engineering is only meaningful when it is testable."

Inspect the benchmark and test source code.

### Benchmarks

Show the existing benchmark programs:

- benchmark_gemm.cpp
- benchmark_quant.cpp

Explain:
- FP32 packed GEMM throughput.
- FP32 vs Q8_0 vs Q4_0 GEMV bandwidth.

If actual benchmark results are available in the repository, display them with hardware specifications and methodology.

If they are not available, do not generate fabricated charts.

Instead, create an interactive benchmark methodology visualization showing what is measured and where future benchmark results can be inserted.

### Testing

Show the actual GoogleTest coverage.

Include:
- Quantization parity.
- Synthetic GGUF end-to-end forward/prefill-decode parity.
- Tokenizer round-trips.
- RoPE.
- Sampler.
- Tensor operations.
- Neural network layers.

Use a test coverage map.

Do not invent test counts or coverage percentages.

---

# 11. INSTALLATION AND GETTING STARTED

Build a documentation-inspired installation section.

Show:

### Requirements

Verify requirements against the actual CMakeLists.txt and README.md.

Known project requirements include:
- C++20 compiler.
- CMake 3.16 or newer.
- OpenMP.
- x86-64 CPU with AVX2, FMA, and F16C support for the optimized kernels.

Clearly distinguish mandatory build dependencies from runtime hardware requirements.

### Build

Use the actual commands from the README.

Present commands in syntax-highlighted code blocks.

Include:
- Clone repository.
- Configure CMake.
- Build.
- Run CLI.
- Load a GGUF model.
- Start interactive chat.

Do not invent flags or build options.

Every code snippet must be verified against the repository.

Add copy-to-clipboard functionality to all installation commands.

---

# 12. PROJECT ROADMAP

Create a clean roadmap section.

Separate:

**Implemented**
- GGUF model loading.
- Tensor runtime.
- Quantized kernels.
- Transformer components.
- Tokenization.
- KV cache.
- CLI generation.
- Benchmark programs.
- GoogleTest suite.

**Potential future directions**

Only show future work as proposed directions, not completed features.

Examples:
- Additional CPU kernel optimizations.
- Broader model architecture support.
- Expanded benchmark coverage.
- Further memory optimizations.
- Additional quantization formats.
- Improved runtime profiling.

Do not claim that proposed roadmap items are already implemented.

---

# 13. ANIMATION AND MOTION DESIGN

This website must have genuinely impressive animations.

Do not use simple fade-in effects as the primary motion design.

Create a coherent animation system.

### Hero animation

- Animated inference pipeline.
- Moving data particles.
- Subtle background grid.
- Cursor-reactive nodes.
- Animated technical labels.
- Smooth initial system boot sequence.

### Architecture animations

- Draw connections between system modules.
- Animate data flowing through components.
- Expand selected layers.
- Highlight active tensor operations.
- Animate the Transformer pipeline.

### Scroll animations

Use GSAP and ScrollTrigger if beneficial.

Examples:
- Pinned architecture section with synchronized diagram transitions.
- Scroll-controlled Transformer layer visualization.
- Progressive pipeline activation.
- Horizontal technical timeline.
- Layered text reveals.
- Smooth section transitions.

Avoid excessive scroll hijacking. Visitors must remain in control.

### Interactive hover effects

- Magnetic CTA buttons.
- Dynamic borders.
- Hover-responsive diagrams.
- Subtle 3D card tilt.
- Animated technical annotations.
- Interactive code snippets.

### Motion performance

- Use requestAnimationFrame.
- Avoid unnecessary layout recalculation.
- Animate transforms and opacity where possible.
- Pause off-screen animations.
- Respect prefers-reduced-motion.
- Simplify complex effects on mobile.

---

# 14. NAVIGATION AND INFORMATION ARCHITECTURE

Build a sticky navigation bar with:

- Overview
- Why Turbo.cpp
- Architecture
- Inference Demo
- Performance
- Models
- Benchmarks
- Documentation

Include:
- GitHub button.
- Installation CTA.

Navigation should highlight the current section.

Use smooth scrolling and clear active states.

The page should feel like a product website, not a personal portfolio.

---

# 15. TECHNICAL IMPLEMENTATION

First inspect the existing project structure.

If the repository already has a frontend, follow its existing architecture and conventions where practical.

If it does not, create a standalone landing page using:

- HTML5.
- CSS3.
- Vanilla JavaScript.

For a single-file version, keep CSS and JavaScript inline.

Use:
- SVG for architecture diagrams.
- Canvas for particle and data-flow effects.
- GSAP/ScrollTrigger only if genuinely needed.
- Google Fonts for typography.

Do not introduce an unnecessary React or Next.js application just to build a static product landing page.

If a frontend framework already exists, preserve it rather than replacing the entire project.

Use reusable functions and components where appropriate.

Accessibility:
- Semantic markup.
- Keyboard navigation.
- Focus states.
- Descriptive labels.
- ARIA attributes where needed.
- Sufficient contrast.
- Reduced motion support.

Responsiveness:
- 1440px desktop.
- 1024px laptop.
- 768px tablet.
- 375px mobile.

---

# 16. CONTENT ACCURACY — STRICT REQUIREMENT

This is a technical product website. Accuracy matters more than marketing language.

Never fabricate:
- Tokens per second.
- Inference speed improvements.
- Latency reductions.
- Memory savings.
- Benchmark scores.
- Model accuracy.
- Hardware compatibility beyond verified requirements.
- Supported architectures.
- Test counts.
- Performance comparisons with llama.cpp or PyTorch.

Use the existing repository as the source of truth.

When a performance metric is unavailable, explain the engineering implementation rather than inventing an outcome.

Distinguish:
- Implemented functionality.
- Conceptual visualizations.
- Simulated browser demonstrations.
- Future roadmap items.

---

# 17. FINAL ACCEPTANCE CRITERIA

Before considering the task complete:

1. Every major section must contain meaningful technical explanations.
2. The architecture diagram must accurately represent the repository.
3. The inference demonstration must be interactive.
4. Simulations must be clearly labeled.
5. SIMD visualization must explain vector execution correctly.
6. Quantization visualization must use correct format information.
7. Installation commands must be verified.
8. All external links must work.
9. Every animation must have a purpose.
10. Mobile layouts must work.
11. Reduced-motion preferences must be respected.
12. No fabricated benchmark results.
13. No broken navigation.
14. No console errors.
15. No placeholder content presented as completed functionality.

Do not stop after generating the hero section.

Implement the entire landing page.

---

# FINAL CREATIVE OBJECTIVE

The visitor should experience the following journey:

**First impression:** This is a serious C++ AI infrastructure project.

**Understanding:** I understand why efficient model inference requires low-level systems engineering.

**Technical exploration:** I can explore how memory mapping, tensor operations, quantization, SIMD, Transformer execution, and KV caching work.

**Hands-on interaction:** I can interact with conceptual simulations and explore the inference pipeline.

**Credibility:** I can inspect the source code, tests, benchmarks, and installation instructions.

**Action:** I want to visit the GitHub repository, build it, and experiment with the engine.

The final website should make Turbo.cpp feel like a real open-source infrastructure product with a coherent identity.

Prioritize technical depth, interactive storytelling, elegant motion, and engineering credibility over generic visual decoration.