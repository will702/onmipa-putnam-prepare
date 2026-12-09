import type { TopicModule } from '../../types';

export const COMBINATORICS_MODULE: TopicModule = {
  id: 'combinatorics',
  nameEn: 'Combinatorics',
  nameId: 'Kombinatorika',
  examWeight: 'High Leverage (~15–20% of ONMIPA)',
  description:
    'The best place to score points with pure cleverness when formulas fail: Pigeonhole, Double Counting, Inclusion–Exclusion, Generating Functions, Invariants, and Graph Theory.',
  syllabus: [
    { id: 'co-1', en: 'Bijections, double counting, and binomial identities', idLabel: 'Bijeksi, pencacahan ganda & identitas binomial', priority: 'high' },
    { id: 'co-2', en: 'Pigeonhole Principle (discrete, modular, and continuous)', idLabel: 'Prinsip Sarang Merpati (Pigeonhole)', priority: 'high' },
    { id: 'co-3', en: 'Principle of Inclusion–Exclusion (PIE) & derangements', idLabel: 'Prinsip Inklusi–Eksklusi & derangement', priority: 'high' },
    { id: 'co-4', en: 'Linear & nonlinear recurrences, characteristic equations', idLabel: 'Relasi rekurensi & persamaan karakteristik', priority: 'high' },
    { id: 'co-5', en: 'Ordinary & exponential generating functions (OGF/EGF)', idLabel: 'Fungsi pembangkit biasa & eksponensial', priority: 'high' },
    { id: 'co-6', en: 'Catalan numbers, Stirling numbers, and partitions', idLabel: 'Bilangan Catalan, Stirling & partisi', priority: 'medium' },
    { id: 'co-7', en: 'Extremal Principle, invariants, and monovariants', idLabel: 'Prinsip Ekstremal, invarian & monovarian', priority: 'high' },
    { id: 'co-8', en: 'Graph theory basics: degree sum, trees, bipartite graphs', idLabel: 'Teori graf: derajat, pohon (tree) & graf bipartit', priority: 'high' },
    { id: 'co-9', en: 'Eulerian circuits, Hamiltonian cycles, and Mantel/Turán bounds', idLabel: 'Lintasan Euler, siklus Hamilton & Teorema Mantel', priority: 'medium' },
    { id: 'co-10', en: 'Planar graphs (Euler’s formula V - E + F = 2) & Ramsey basics', idLabel: 'Graf planar (Rumus Euler) & dasar Teorema Ramsey', priority: 'medium' },
  ],
  theorems: [
    {
      title: 'Pigeonhole Principle (Prinsip Sarang Merpati)',
      formula: String.raw`N \text{ objects in } k \text{ boxes} \implies \text{some box has } \ge \lceil N/k \rceil \text{ objects}`,
      note: 'Classic buckets: residue classes mod $n$, odd parts $m$ ($x = 2^a m$), or geometric sub-squares.',
    },
    {
      title: 'Principle of Inclusion–Exclusion (PIE)',
      formula: String.raw`\left|\bigcup_{i=1}^n A_i\right| = \sum_{k=1}^n (-1)^{k-1} \sum_{1 \le i_1 < \dots < i_k \le n} |A_{i_1} \cap \dots \cap A_{i_k}|`,
      note: 'Essential for derangements $D_n$, surjective functions, and coprime counting.',
    },
    {
      title: 'Generating Functions (Fungsi Pembangkit)',
      formula: String.raw`\frac{1}{(1 - x)^k} = \sum_{n=0}^{\infty} \binom{n + k - 1}{k - 1} x^n, \qquad C(x) = \frac{1 - \sqrt{1 - 4x}}{2x} = \sum_{n=0}^{\infty} \frac{1}{n+1}\binom{2n}{n} x^n`,
      note: 'Turn recurrences into algebraic equations for $G(x)$, then extract $[x^n]$ via partial fractions or generalized binomials.',
    },
    {
      title: 'Handshaking Lemma & Trees',
      formula: String.raw`\sum_{v \in V} \deg(v) = 2|E|, \qquad T \text{ tree on } n \text{ vertices} \implies |E| = n - 1`,
      note: String.raw`Every nontrivial finite tree has at least $2$ leaves ($\deg = 1$).`,
    },
    {
      title: 'Euler’s Planar Graph Formula',
      formula: String.raw`V - E + F = 2 \implies E \le 3V - 6 \quad (\text{and } E \le 2V - 4 \text{ if triangle-free})`,
      note: 'Proves $K_5$ and $K_{3,3}$ are non-planar in 2 lines.',
    },
    {
      title: 'Mantel’s Theorem (Triangle-Free Graphs)',
      formula: String.raw`G \text{ simple, } K_3\text{-free on } n \text{ vertices} \implies |E| \le \left\lfloor \frac{n^2}{4} \right\rfloor`,
      note: String.raw`Achieved by the balanced complete bipartite graph $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$.`,
    },
  ],
  traps: [
    {
      title: 'Overcounting ordered vs. unordered selections',
      misconception: 'Picking a president and committee, or choosing pairs twice without dividing by 2.',
      counterexample: String.raw`Counting subsets with a leader from $n$ people is $n 2^{n-1}$, NOT $\binom{n}{1} \cdot 2^n$.`,
    },
    {
      title: 'Using planar bound E <= 3V - 6 on V = 2 or disconnected graphs carelessly',
      misconception: 'Applying V - E + F = 2 without checking V >= 3 and connectedness.',
      counterexample: String.raw`For $c$ connected components, $V - E + F = 1 + c$ (still gives $E \le 3V - 6$ for $V \ge 3$, though!).`,
    },
    {
      title: 'Confusing Eulerian (edges) and Hamiltonian (vertices)',
      misconception: 'Assuming all-even degrees guarantees a Hamiltonian cycle.',
      counterexample: String.raw`Two triangles glued at one vertex have degrees $2, 2, 4, 2, 2$ (Eulerian!) yet NO Hamiltonian cycle.`,
    },
    {
      title: 'Forgetting base cases in generating-function recurrence shifting',
      misconception: 'Multiplying a_n = 3a_{n-1} - 2a_{n-2} by x^n and summing from n = 0 instead of n = 2.',
      counterexample: String.raw`Always sum from the first index where the recurrence holds ($n \ge 2$) and add $a_0 + a_1 x$ explicitly!`,
    },
  ],
  problems: [
    {
      id: 'co-p1',
      topicId: 'combinatorics',
      title: 'Divisibility Among n+1 Integers (Odd-Part Pigeonholes)',
      titleId: 'Keterbagian pada n+1 Bilangan (Sarang Merpati Bagian Ganjil)',
      tier: 1,
      sourceTag: 'Erdős / ONMIPA Wilayah Classic',
      tags: ['Pigeonhole', 'Number Theory'],
      statement: String.raw`Prove that among any $n + 1$ distinct integers chosen from $\{1, 2, 3, \dots, 2n\}$, there always exist two integers such that one divides the other.`,
      hint: String.raw`Factor every integer $x \in \{1, 2, \dots, 2n\}$ uniquely as $x = 2^a \cdot m$, where $m$ is an odd integer. How many possible odd parts $m$ exist in $\{1, 2, \dots, 2n\}$?`,
      solution: String.raw`Every positive integer $x \in \{1, 2, \dots, 2n\}$ can be written uniquely in the form
$$x = 2^a \cdot m,$$
where $a \ge 0$ is an integer and $m$ is an **odd** positive integer with $1 \le m \le 2n - 1$.
How many odd integers are in $\{1, 2, \dots, 2n\}$? Exactly $n$ of them: $\{1, 3, 5, \dots, 2n - 1\}$.

Now create $n$ "pigeonholes," one for each odd integer $m \in \{1, 3, \dots, 2n - 1\}$, and place each of our $n + 1$ chosen integers $x = 2^a m$ into the box labeled by its odd part $m$.
Since we have $n + 1$ integers and only $n$ boxes, by the Pigeonhole Principle at least two distinct chosen integers $x_1, x_2$ must land in the same box — meaning they share the same odd part $m$:
$$x_1 = 2^{a_1} m, \qquad x_2 = 2^{a_2} m.$$
Since $x_1 \neq x_2$, we have $a_1 \neq a_2$. Without loss of generality let $a_1 < a_2$; then
$$x_2 = 2^{a_2 - a_1} \cdot x_1 \implies x_1 \mid x_2.$$
*(Bonus: Notice $n+1$ is sharp, because $\{n+1, n+2, \dots, 2n\}$ has $n$ integers with no pair dividing another!)*`,
      takeaway: String.raw`Factoring $x = 2^a m$ (2-adic valuation + odd part) is the cleanest way to build $n$ pigeonholes inside $\{1, \dots, 2n\}$.`,
    },
    {
      id: 'co-p2',
      topicId: 'combinatorics',
      title: 'Double Counting & Vandermonde’s Identity',
      titleId: 'Pencacahan Ganda dan Identitas Vandermonde',
      tier: 1,
      sourceTag: 'Brualdi / ONMIPA Wilayah',
      tags: ['Double Counting', 'Binomial Identities'],
      statement: String.raw`Give purely combinatorial (story/double-counting) proofs of both identities:
1. $\displaystyle \sum_{k=0}^{n} k \binom{n}{k} = n 2^{n-1}$.
2. (Vandermonde’s Identity) $\displaystyle \sum_{k=0}^{r} \binom{m}{k}\binom{n}{r-k} = \binom{m + n}{r}$.`,
      hint: String.raw`For (1), count pairs $(S, x)$ where $S \subseteq \{1,\dots,n\}$ is a committee and $x \in S$ is its chairperson in two ways. For (2), choose $r$ people from $m$ math majors and $n$ physics majors.`,
      solution: String.raw`**Part 1:** Count the number of ways to select a committee $S \subseteq \{1, 2, \dots, n\}$ together with a designated chairperson $x \in S$.
- **Method A (Choose committee first, then chair):** For each possible committee size $k \in \{0, 1, \dots, n\}$, there are $\binom{n}{k}$ ways to choose $S$, and then $k$ ways to pick the chair $x \in S$. Summing over $k$ gives $\sum_{k=0}^{n} k \binom{n}{k}$.
- **Method B (Choose chair first, then rest of committee):** There are $n$ choices for the chairperson $x$. For each of the remaining $n - 1$ people, we independently decide whether they join $S$ or not, giving $2^{n-1}$ choices. Thus the total is $n 2^{n-1}$.
Equating both counts yields $\sum_{k=0}^{n} k \binom{n}{k} = n 2^{n-1}$.

**Part 2:** Consider a pool of $m + n$ distinct people consisting of $m$ mathematicians and $n$ physicists. Count the number of ways to form an $r$-person team ($0 \le r \le m+n$).
- **Method A (Direct):** Directly select $r$ people from the $m+n$ total candidates: $\binom{m+n}{r}$ ways.
- **Method B (Split by mathematicians chosen):** Suppose the team contains $k$ mathematicians ($0 \le k \le r$) and therefore $r - k$ physicists. There are $\binom{m}{k}\binom{n}{r-k}$ such teams (using the convention $\binom{a}{b} = 0$ when $b > a$). Summing over $k = 0, \dots, r$ gives $\sum_{k=0}^r \binom{m}{k}\binom{n}{r-k}$.
Equating both counts proves Vandermonde’s Identity.`,
      takeaway: String.raw`Whenever a binomial sum looks like $\sum k\binom{n}{k}$ or $\sum \binom{n}{k}\binom{n}{n-k}$, frame a concrete "pick a team + leader" story — it beats messy algebra and earns instant full marks.`,
    },
    {
      id: 'co-p3',
      topicId: 'combinatorics',
      title: 'Derangements via Inclusion–Exclusion',
      titleId: 'Derangement Melalui Prinsip Inklusi–Eksklusi',
      tier: 2,
      sourceTag: 'ONMIPA Nasional / Brualdi',
      tags: ['Inclusion-Exclusion', 'Permutations'],
      statement: String.raw`A **derangement** (permutasi tanpa titik tetap) of $\{1, 2, \dots, n\}$ is a permutation $\sigma \in S_n$ such that $\sigma(i) \neq i$ for all $i \in \{1, \dots, n\}$.
1. Let $D_n$ be the number of derangements of length $n$. Prove that
$$D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}.$$
2. Deduce $\lim_{n\to\infty} \frac{D_n}{n!} = \frac{1}{e}$, and also prove the recurrence $D_n = (n-1)(D_{n-1} + D_{n-2})$ for $n \ge 3$.`,
      hint: String.raw`Let $A_i = \{\sigma \in S_n : \sigma(i) = i\}$ and count $|S_n \setminus \bigcup_{i=1}^n A_i|$ with PIE. For the recurrence, consider where $1$ goes ($\sigma(1) = j$) and split into whether $\sigma(j) = 1$ or $\sigma(j) \neq 1$.`,
      solution: String.raw`**Part 1 (PIE):** For each $i \in \{1, \dots, n\}$, let $A_i = \{\sigma \in S_n : \sigma(i) = i\}$ be the set of permutations fixing $i$. We want $D_n = \left|S_n \setminus \bigcup_{i=1}^n A_i\right|$.
For any $k$-element subset $I = \{i_1, \dots, i_k\} \subseteq \{1, \dots, n\}$, a permutation in $\bigcap_{i \in I} A_i$ fixes those $k$ positions and permutes the remaining $n - k$ elements freely, so
$$\left|\bigcap_{i \in I} A_i\right| = (n - k)!.$$
Since there are $\binom{n}{k}$ choices for $I$, the Principle of Inclusion–Exclusion gives
$$D_n = n! + \sum_{k=1}^{n} (-1)^k \binom{n}{k} (n - k)! = \sum_{k=0}^{n} (-1)^k \frac{n!}{k!(n-k)!}(n-k)! = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}.$$

**Part 2 (Limit & Recurrence):**
Dividing by $n!$ gives $\frac{D_n}{n!} = \sum_{k=0}^n \frac{(-1)^k}{k!}$, which is the $n$-th partial sum of the Maclaurin series for $e^{-1}$, so $\lim_{n\to\infty} \frac{D_n}{n!} = e^{-1}$.

For the recurrence ($n \ge 3$): in any derangement $\sigma$, $\sigma(1) = j$ for one of $n - 1$ choices $j \in \{2, \dots, n\}$. Fix $j$:
- Case 1: $\sigma(j) = 1$. Then $1$ and $j$ swap, and the remaining $n - 2$ elements must be deranged: $D_{n-2}$ ways.
- Case 2: $\sigma(j) \neq 1$. Relabeling $j$'s constraint so we think of $1$ as the forbidden image of $j$ (equivalently, restricting $\sigma$ on $\{2,\dots,n\}$ with $j$'s value forbidden to be $1$ is in bijection with derangements of $n-1$ elements): $D_{n-1}$ ways.
Summing over the $n - 1$ choices of $j$ yields $D_n = (n-1)(D_{n-1} + D_{n-2})$.`,
      takeaway: String.raw`In PIE problems with symmetric sets $A_1, \dots, A_n$, every $k$-fold intersection has the exact same size, collapsing the sum to $\sum_{k=0}^n (-1)^k \binom{n}{k} f(k)$.`,
    },
    {
      id: 'co-p4',
      topicId: 'combinatorics',
      title: 'Solving Recurrences with Generating Functions',
      titleId: 'Menyelesaikan Relasi Rekurensi dengan Fungsi Pembangkit',
      tier: 2,
      sourceTag: 'ONMIPA Wilayah / Nasional',
      tags: ['Generating Functions', 'Recurrences'],
      statement: String.raw`Let the sequence $(a_n)_{n \ge 0}$ satisfy $a_0 = 1$, $a_1 = 3$, and for all $n \ge 2$,
$$a_n = 3a_{n-1} - 2a_{n-2} + n.$$
Use an ordinary generating function $A(x) = \sum_{n=0}^{\infty} a_n x^n$ to find a closed-form formula for $a_n$.`,
      hint: String.raw`Multiply $a_n = 3a_{n-1} - 2a_{n-2} + n$ by $x^n$ and sum over $n \ge 2$. Recall $\sum_{n=2}^{\infty} n x^n = \frac{x}{(1-x)^2} - x$. Solve for $A(x)$ and decompose into partial fractions.`,
      solution: String.raw`Let $A(x) = \sum_{n=0}^{\infty} a_n x^n$. Multiply the recurrence by $x^n$ and sum over $n \ge 2$:
$$\sum_{n=2}^{\infty} a_n x^n = 3\sum_{n=2}^{\infty} a_{n-1} x^n - 2\sum_{n=2}^{\infty} a_{n-2} x^n + \sum_{n=2}^{\infty} n x^n.$$
Express each sum in terms of $A(x)$:
- LHS $= A(x) - a_0 - a_1 x = A(x) - 1 - 3x$.
- $3\sum_{n=2}^{\infty} a_{n-1} x^n = 3x(A(x) - a_0) = 3x A(x) - 3x$.
- $-2\sum_{n=2}^{\infty} a_{n-2} x^n = -2x^2 A(x)$.
- $\sum_{n=2}^{\infty} n x^n = \frac{x}{(1-x)^2} - x = \frac{x^2(2 - x)}{(1 - x)^2}$.

Putting these together:
$$A(x) - 1 - 3x = 3x A(x) - 3x - 2x^2 A(x) + \frac{x}{(1-x)^2} - x.$$
Group $A(x)$ terms on the left (noting $1 - 3x + 2x^2 = (1 - x)(1 - 2x)$) and combine $\frac{x}{(1-x)^2} - x = \frac{x - x(1-x)^2}{(1-x)^2}$:
$$(1 - x)(1 - 2x) A(x) = 1 - x + \frac{x}{(1 - x)^2}.$$
Dividing both sides by $(1 - x)(1 - 2x)$ gives
$$A(x) = \frac{1}{1 - 2x} + \frac{x}{(1 - x)^3(1 - 2x)}.$$
Decompose $\frac{x}{(1-x)^3(1-2x)}$ into partial fractions:
$$\frac{x}{(1-x)^3(1-2x)} = \frac{B_1}{1-x} + \frac{B_2}{(1-x)^2} + \frac{B_3}{(1-x)^3} + \frac{C}{1-2x}.$$
Multiplying by $(1-2x)$ and setting $x = \frac{1}{2}$ yields $C = \frac{1/2}{(1/2)^3} = 4$.
Subtracting $\frac{4}{1-2x}$ leaves
$$\frac{x - 4(1-x)^3}{(1-x)^3(1-2x)} = \frac{4x^3 - 12x^2 + 13x - 4}{(1-x)^3(1-2x)} = \frac{-2x^2 + 5x - 4}{(1-x)^3},$$
since $(1 - 2x)(-2x^2 + 5x - 4) = 4x^3 - 12x^2 + 13x - 4$.
Now rewrite $-2x^2 + 5x - 4$ in powers of $u = 1 - x$ (so $x = 1 - u$):
$$-2(1 - 2u + u^2) + 5(1 - u) - 4 = -1 - u - 2u^2.$$
Thus $\frac{-2x^2 + 5x - 4}{(1-x)^3} = -\frac{2}{1-x} - \frac{1}{(1-x)^2} - \frac{1}{(1-x)^3}$.
Adding the first term $\frac{1}{1-2x}$ gives:
$$A(x) = \frac{5}{1 - 2x} - \frac{2}{1 - x} - \frac{1}{(1 - x)^2} - \frac{1}{(1 - x)^3}.$$
Extracting $[x^n]$ via $\frac{1}{(1-x)^k} = \sum_{n=0}^{\infty} \binom{n+k-1}{k-1} x^n$:
$$a_n = 5 \cdot 2^n - 2 - (n + 1) - \frac{(n+1)(n+2)}{2} = 5 \cdot 2^n - \frac{n^2 + 5n + 8}{2}.$$
Sanity check: $a_0 = 5 - 4 = 1$, $a_1 = 10 - 7 = 3$, and $a_2 = 20 - 11 = 9 = 3(3) - 2(1) + 2$.`,
      takeaway: String.raw`In OGFs, writing polynomials in powers of $(1-x)$ by substituting $x = 1 - u$ makes high-order partial fractions $\frac{P(x)}{(1-x)^3}$ instant and error-free.`,
    },
    {
      id: 'co-p5',
      topicId: 'combinatorics',
      title: 'Chalkboard Replacement Invariant',
      titleId: 'Invarian Permainan Penggantian Angka di Papan Tulis',
      tier: 3,
      sourceTag: 'Putnam / Engel / ONMIPA Nasional Style',
      tags: ['Invariants', 'Algebraic Combinatorics'],
      statement: String.raw`Initially, the integers $1, 2, 3, \dots, n$ are written on a chalkboard. In each step, you erase any two numbers $a$ and $b$ from the board and write the single number
$$a + b + ab$$
in their place. You repeat this until only one number remains on the board. Prove that regardless of the choices made at each step, the final number is always $(n + 1)! - 1$.`,
      hint: String.raw`Notice that $(a + 1)(b + 1) = a + b + ab + 1$. What happens to the product $\prod (x_i + 1)$ over all numbers currently on the board after one move?`,
      solution: String.raw`Let $S$ be the multiset of numbers currently on the chalkboard, and consider the quantity
$$P(S) = \prod_{x \in S} (x + 1).$$
Suppose in one move we erase $a$ and $b$ from $S$ and write $c = a + b + ab$ to form the new multiset $S'$. Notice the algebraic identity:
$$c + 1 = a + b + ab + 1 = (a + 1)(b + 1).$$
Therefore, replacing the two factors $(a + 1)(b + 1)$ in $P(S)$ by the single factor $(c + 1)$ leaves the product completely unchanged:
$$P(S') = P(S) \cdot \frac{c + 1}{(a + 1)(b + 1)} = P(S).$$
Thus $P(S)$ is an **invariant** of the process!

Initially, $S_0 = \{1, 2, \dots, n\}$, so
$$P(S_0) = (1 + 1)(2 + 1)\cdots(n + 1) = 2 \cdot 3 \cdots (n + 1) = (n + 1)!.$$
Since each step reduces $|S|$ by $1$, after $n - 1$ steps a single number $F$ remains: $S_{\text{final}} = \{F\}$. By invariance,
$$F + 1 = P(S_{\text{final}}) = P(S_0) = (n + 1)! \implies F = (n + 1)! - 1.$$`,
      takeaway: String.raw`Whenever an operation combines $a, b \mapsto a + b + ab$ (or $\frac{a+b}{1-ab}$, or $ab + a + b + \dots$), shift every number by $+1$ (or take $\arctan$) to linearize or factorize the invariant!`,
    },
    {
      id: 'co-p6',
      topicId: 'combinatorics',
      title: 'Mantel’s Theorem on Triangle-Free Graphs',
      titleId: 'Teorema Mantel untuk Graf Bebas Segitiga',
      tier: 3,
      sourceTag: 'Extremal Graph Theory / ONMIPA Nasional',
      tags: ['Graph Theory', 'Extremal', 'Cauchy-Schwarz'],
      statement: String.raw`Let $G = (V, E)$ be a simple graph on $n \ge 1$ vertices that contains no triangles ($K_3$-free). Prove that
$$|E| \le \left\lfloor \frac{n^2}{4} \right\rfloor.$$`,
      hint: String.raw`Method 1: For every edge $uv \in E$, since $G$ is triangle-free, $u$ and $v$ have NO common neighbors, so $\deg(u) + \deg(v) \le n$! Sum over all edges $uv \in E$ and apply Cauchy–Schwarz to $\sum \deg(v)^2$. (Method 2: Induction on $n$ removing an edge $uv$.)`,
      solution: String.raw`We give a clean **5-line double-counting + Cauchy–Schwarz proof**:

Let $G = (V, E)$ be triangle-free on $n$ vertices. For any edge $uv \in E$, $u$ and $v$ cannot share a common neighbor $w$ (otherwise $uvw$ would be a triangle). Since $N(u)$ and $N(v)$ are disjoint subsets of $V$,
$$\deg(u) + \deg(v) \le n \quad \text{for every edge } uv \in E.$$
Summing this inequality over all $|E|$ edges $uv \in E$: on the left-hand side, each vertex $v \in V$ appears in exactly $\deg(v)$ edges, so $v$ contributes $\deg(v)$ a total of $\deg(v)$ times! Hence:
$$\sum_{v \in V} \deg(v)^2 = \sum_{uv \in E} \bigl(\deg(u) + \deg(v)\bigr) \le n |E|.$$
On the other hand, by Cauchy–Schwarz and the Handshaking Lemma ($\sum_{v \in V} \deg(v) = 2|E|$):
$$\sum_{v \in V} \deg(v)^2 \ge \frac{1}{n} \left(\sum_{v \in V} \deg(v)\right)^2 = \frac{(2|E|)^2}{n} = \frac{4|E|^2}{n}.$$
Combining the two inequalities gives
$$\frac{4|E|^2}{n} \le n|E| \implies |E| \le \frac{n^2}{4}.$$
Since $|E|$ is an integer, $|E| \le \left\lfloor \frac{n^2}{4} \right\rfloor$.`,
      takeaway: String.raw`Remember the identity $\sum_{uv \in E} (d(u) + d(v)) = \sum_{v \in V} d(v)^2$! Pairing it with Cauchy–Schwarz solves dozens of extremal degree-sum problems cleanly without casework.`,
    },
  ],
  nextPractice: [
    { label: 'Engel — Problem-Solving Strategies', detail: 'Ch. 1 (Invariants), Ch. 3 (Extremal), Ch. 4 (Pigeonhole)' },
    { label: 'Simon Marais Archive', detail: 'Paper A1 / B1 combinatorics & invariant problems' },
    { label: 'Putnam Archive', detail: '2018 B1, 2017 B2, 2020 A1' },
  ],
};
