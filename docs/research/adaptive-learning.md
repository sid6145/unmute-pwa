# Adaptive Learning & Spaced Practice Research Foundation

UNMUTE separates **verified cognitive and educational psychology principles** from **product-specific scheduling and recommendation heuristics**.

## 1. Verified Academic Sources

### 1.1 Distributed Practice
- **Citation:** Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). *Distributed practice in verbal recall tasks: A review and quantitative synthesis.* *Psychological Bulletin*, 132(3), 354–380.
- **DOI / PubMed:** `10.1037/0033-2909.132.3.354` · https://pubmed.ncbi.nlm.nih.gov/16719566/
- **Verified Principle:** Across 184 articles (317 experiments, 839 verbal recall assessments), separating study episodes by at least one day rather than massing practice into a single session reliably improves long-term retention, with optimal inter-study intervals scaling with retention interval.
- **How UNMUTE Applies It (Heuristic):** `DEFAULT_REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30]` spaces revisits across days and avoids double-advancing intervals on same-day repeats.
- **Limitations:** Cepeda et al. studied laboratory verbal recall tasks; UNMUTE's `[1, 3, 7, 14, 30]` day schedule is a practical product default, not a scientifically validated interval for interpersonal communication skills.

### 1.2 Retrieval Practice (Testing Effect)
- **Citation:** Roediger, H. L., III, & Karpicke, J. D. (2006). *Test-enhanced learning: Taking memory tests improves long-term retention.* *Psychological Science*, 17(3), 249–255.
- **PubMed:** https://pubmed.ncbi.nlm.nih.gov/16507066/
- **Verified Principle:** Active retrieval practice produces stronger delayed retention (1 week) than repeated passive restudying, even though restudying feels more fluent in the short term.
- **How UNMUTE Applies It (Heuristic):** UNMUTE prioritizes active exercises and structured checks over re-reading theory stages, and does not advance review intervals when recall is marked `assisted: true`.

### 1.3 Transfer of Test-Enhanced Learning
- **Citation:** Pan, S. C., & Rickard, T. C. (2018). *Transfer of test-enhanced learning: Meta-analytic review and synthesis.* *Psychological Bulletin*, 144(7), 710–756.
- **DOI / PubMed:** `10.1037/bul0000151` · https://pubmed.ncbi.nlm.nih.gov/29733621/
- **Verified Principle:** Retrieval practice produces positive transfer across test formats and to application/inference questions ($d = 0.40$, 95% CI $[0.31, 0.50]$), moderated by response congruency, elaborated retrieval, and initial test performance.
- **How UNMUTE Applies It (Heuristic):** `recommendPractice()` penalizes immediate repetition of identical items and uses greedy diversity selection across skills, exercise types, and `contextTag`s to encourage applying skills in unfamiliar situations.
- **Limitations:** Transfer findings from academic/verbal materials do not prove that completing offline app exercises guarantees real-world conversational competence.
