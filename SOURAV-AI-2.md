# Sourav AI 2.0: optional on-device semantic matching

The default CV resolver remains available without a model, key or inference API. Visitors may enable Enhanced Intelligence in the chatbot footer. After explicit consent, the worker immediately prepares the model; the standard assistant remains usable during preparation. Visitors can cancel with the switch. The model routes to one of 13 approved CV questions, not free-form generated answers. The original resolver supplies the facts and citations. Answers remain in English. Bengali and Hindi routing cues are included but actual multilingual model accuracy has not been measured.

Dependencies:
- Transformers.js 3.8.1: https://github.com/huggingface/transformers.js (Apache-2.0).
- sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2 (Apache-2.0): https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2
- ONNX export: https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2/tree/2c4055b12046f11709e9df2c122e59ffbdc2f900

The q8 model weights are approximately 118 MB, plus runtime/tokenizer downloads. The library is pinned and fetched via jsDelivr; model revision is pinned and downloaded from Hugging Face. Cache API caching is enabled where supported. Questions are processed in the browser worker, not sent to an inference API. This does not make the entire site offline or guarantee lifetime CDN/hosting access. No API keys or server functions are needed.

Conservative policy: single recognized intent, no known unsupported/private/current-data requests, score >= 0.72, top-two margin >= 0.08, and agreement with the allowed intent. Thresholds are provisional and must be calibrated with actual model outputs. Unknown or failed routes fall back to the original CV response. The worker is stopped on failure or a 180-second preparation timeout or 30-second query timeout. No fabricated new CV facts are generated, but routing relevance is not guaranteed.

## Tests
Run from repository root:
- node tests/ask-sourav-regression.cjs
- node tests/sourav-semantic-regression.cjs

Existing 660 checks plus 309 simulated semantic policy checks passed at implementation. The latter use synthetic scores, not actual inference. Browser smoke tests remain necessary: desktop/mobile load, multilingual query accuracy, download, caching on reload, blocked CDN, slow connection, timeout and UI rendering. Start with a Wi-Fi connection and enable Enhanced Intelligence explicitly. On small screens or constrained devices leave it disabled.

Example eligible queries: "শিক্ষাগত যোগ্যতা কী", "যোগাযোগ কীভাবে করব", "शैक्षिक योग्यता बताइए", "संपर्क कैसे करें". Expected behavior is a grounded answer if the model accepts the match, otherwise a polite fallback.

No changes to CV, canonical URLs, sitemap, developer attribution or other repositories.
