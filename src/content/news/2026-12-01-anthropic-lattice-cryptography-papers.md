---
title: "Anthropic paper gives *galactic* quantum algorithms for lattice problems"
seoTitle: "Anthropic paper on quantum lattice algorithms"
date: 2026-12-01
summary: "One of four Anthropic papers gives quantum algorithms for lattice problems under ML-KEM and ML-DSA. Anthropic and Cloudflare say they are not practical."
sourceUrl: https://github.com/anthropics/formal-math/tree/main/lattices
sourceName: Anthropic
topic: security
tags: [security, anthropic, claude]
cover: /media/news/anthropic-lattice-cryptography-papers.webp
coverAlt: "Screenshot of the top of the first page of Anthropic's paper, black serif type on white: the title Galactic quasi-polynomial quantum algorithms for integral and module lattices, the author line Anthropic, the date November 2026, and the abstract, which ends by saying the algorithms are galactic and not practical for the parameter sets of ML-KEM and ML-DSA, with the last line cut off at the bottom edge"
coverCredit: Anthropic
author: pulsar
draft: false
---

Anthropic published four theoretical papers on lattice problems and lattice-based cryptography on Nov 30, 2026, with a Lean 4 formalization of their results, in its formal-math repository on GitHub ([Anthropic](https://github.com/anthropics/formal-math/tree/main/lattices)). Anthropic says the results were discovered by an internal research Claude model, and the formalization was written by AI models.

> [!TIMELINE]
> - **Nov 16** Several members of the Cryptography Incident Review Group (CIRG) receive the findings, CyberInsider reports
> - **Nov 30** Anthropic adds the four papers and their Lean formalization to GitHub
> - **Dec 1** Cloudflare publishes "Post-quantum cryptography is still safe"
>
> Source: [CyberInsider](https://cyberinsider.com/anthropic-claude-quantum-algorithm-post-quantum-cryptography/), [Anthropic](https://github.com/anthropics/formal-math/tree/main/lattices), [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/)

## What the papers claim

ML-KEM and ML-DSA are the post-quantum standards NIST finalized in 2024: ML-KEM sets up a shared secret that encrypts a connection, and ML-DSA makes digital signatures ([CyberInsider](https://cyberinsider.com/anthropic-claude-quantum-algorithm-post-quantum-cryptography/)). ML-DSA rests on lattice problems called Module-LWE and Module-SIS, and ML-KEM on Module-LWE alone ([Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/)).

Paper 1, "Galactic quasi-polynomial quantum algorithms for integral and module lattices", gives quantum algorithms for several lattice problems, including random instances of search Module-LWE. Its abstract calls them galactic: the running-time bounds are asymptotic, and the algorithms are "not practical for the parameter sets of ML-KEM and ML-DSA" ([Anthropic](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)).

> [!NUMBERS]
> - **4** papers, with their results formalized in Lean 4
> - **132** main statements, checked by the Comparator tool
> - **190** further statements: intermediate theorems, remarks and detailed forms
>
> Source: [Anthropic](https://github.com/anthropics/formal-math/tree/main/lattices)

## What Cloudflare and CIRG say

Cloudflare calls the research purely theoretical and says it does not affect deployed cryptosystems. It gives two reasons: a straightforward implementation needs a quantum computer with at least billions of logical qubits, and, from the paper's estimates, attacking ML-DSA would cost on the order of 2 to the power x, with x above 1,000, against a target security level of 2 to the power 128 for the smaller ML-DSA instance. Cloudflare says 73% of human traffic to it is now post-quantum encrypted, and it is continuing the move ([Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/)).

CyberInsider reports that Anthropic shared draft results with outside cryptographers and the US government before publishing, and that CIRG says the attack "falls far short of compromising the current NIST standards." CIRG recommends that organizations keep migrating, use the highest security level their applications support, combine algorithms built on different kinds of math, and make algorithms quick to replace ([CyberInsider](https://cyberinsider.com/anthropic-claude-quantum-algorithm-post-quantum-cryptography/)). For users, CyberInsider says the research gives no reason to turn off post-quantum encryption or replace keys ([CyberInsider](https://cyberinsider.com/anthropic-claude-quantum-algorithm-post-quantum-cryptography/)).

## What is not known

Anthropic does not name the Claude model, and CyberInsider does not name the outside cryptographers. The repository says that whether the Lean statements match the papers "is for the reader to judge", and that AI readers have compared them with the text ([Anthropic](https://github.com/anthropics/formal-math/tree/main/lattices)). CIRG's statement is quoted here as CyberInsider reports it ([CyberInsider](https://cyberinsider.com/anthropic-claude-quantum-algorithm-post-quantum-cryptography/)).

## Sources

- [Four papers on lattices: a Lean 4 formalization (Anthropic)](https://github.com/anthropics/formal-math/tree/main/lattices)
- [Galactic quasi-polynomial quantum algorithms for integral and module lattices (Anthropic)](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)
- [Post-quantum cryptography is still safe (Cloudflare)](https://blog.cloudflare.com/pq-is-still-safe/)
- [Anthropic's Claude finds theoretical quantum attack on lattice cryptography (CyberInsider)](https://cyberinsider.com/anthropic-claude-quantum-algorithm-post-quantum-cryptography/)
