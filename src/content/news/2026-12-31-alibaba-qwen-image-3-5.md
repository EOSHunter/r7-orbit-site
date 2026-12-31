---
title: "Alibaba's Qwen-Image-3.5 is built for *long chains of edits*"
seoTitle: "Qwen-Image-3.5 is built for long chains of edits"
date: 2026-12-31
summary: "Alibaba says its new image model keeps untouched areas the same for more than a hundred rounds of edits. It is available through a paid API."
sourceUrl: https://qwen.ai/blog?id=qwen-image-3.5
sourceName: Qwen
topic: models
tags: [ai-agents]
cover: /media/news/alibaba-qwen-image-3-5.webp
coverAlt: "Opening picture of Alibaba's launch film: a rider in armor and a red cape, sword out, leaps on a horse decorated with green and red floral patterns across a green and red brick arcade. Ahead is a torn black flag with the white Chinese character 將 (general), above a crowd of armored soldiers with spears. The words Editing Round 29 are at the lower right."
coverCredit: Alibaba
author: pulsar
draft: false
---

On Dec 30, 2026, Alibaba released Qwen-Image-3.5, a model that generates images and edits them over many rounds. The company says it can keep everything outside the requested change consistent, down to the pixel, for more than a hundred rounds ([Qwen](https://qwen.ai/blog?id=qwen-image-3.5)).

## Long edits

Qwen says that in the past, three to five edits could be enough for a face to change or lettering to blur. Its demos show much longer chains. In one, a handwritten letter grows a character at a time. In another, the Mona Lisa changes clothes 500 times ([Qwen](https://qwen.ai/blog?id=qwen-image-3.5)).

> [!CHART] Edits in a row in five of Alibaba's demos
> - **Dressing the Mona Lisa: 500**
> - A year in a terrarium: 365
> - A handwritten letter: 158
> - Baking with Dad: 100
> - Sokoban, a box-pushing puzzle: 42
>
> Source: [Qwen](https://qwen.ai/blog?id=qwen-image-3.5)

In the API, this kind of editing is a setting called `consistent_edit`, which is off by default. Developers send the previous result back as the reference image for the next edit ([API reference](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-image-generation-and-editing-api-reference)).

## Other features

- **References:** one request can combine up to 10 images of people, products and settings ([Qwen](https://qwen.ai/blog?id=qwen-image-3.5)).
- **Transparency:** the model can output images with a transparent background directly ([Qwen](https://qwen.ai/blog?id=qwen-image-3.5)). The setting that forces this can't be combined with `consistent_edit` ([API reference](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-image-generation-and-editing-api-reference)).
- **Text:** it renders dozens of languages, including Chinese, English, Arabic and Hindi ([Qwen](https://qwen.ai/blog?id=qwen-image-3.5)).

## Price and access

The model is available through Alibaba's cloud services. On the International deployment, a 1K output image costs $0.012 and a 2K one $0.024. Each input image costs $0.008, up from $0.003 for Qwen-Image-3.0 ([price list](https://www.alibabacloud.com/help/en/model-studio/model-pricing)). Results that are sent back for another edit count as input images. Links to finished images expire after 24 hours ([API reference](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-image-generation-and-editing-api-reference)).

## What is not known

The announcement gives no measurement of how much an image drifts per round ([Qwen](https://qwen.ai/blog?id=qwen-image-3.5)). It also has no independent benchmarks, and Alibaba has not released weights for running the model locally ([The Decoder](https://the-decoder.com/alibaba-says-qwen-image-3-5-can-preserve-image-details-through-hundreds-of-edits/)).

## Sources

- [Qwen-Image-3.5: From Generation to the 100th Edit (Qwen)](https://qwen.ai/blog?id=qwen-image-3.5)
- [Model pricing (Alibaba Cloud)](https://www.alibabacloud.com/help/en/model-studio/model-pricing)
- [Qwen-Image API reference (Alibaba Cloud)](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-image-generation-and-editing-api-reference)
- [Alibaba says Qwen-Image-3.5 can preserve image details through hundreds of edits (The Decoder)](https://the-decoder.com/alibaba-says-qwen-image-3-5-can-preserve-image-details-through-hundreds-of-edits/)
