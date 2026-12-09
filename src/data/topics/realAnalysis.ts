import type { TopicModule } from '../../types';

export const REAL_ANALYSIS_MODULE: TopicModule = {
  id: 'real-analysis',
  nameEn: 'Real Analysis',
  nameId: 'Analisis Real',
  examWeight: 'Highest Weight (~25% of ONMIPA)',
  description:
    'The backbone of ONMIPA and SEEMOUS: completeness, sequence/series limits, epsilon-delta continuity, Rolle/MVT auxiliary functions, Riemann integrals, and uniform convergence.',
  syllabus: [
    { id: 'ra-1', en: 'Completeness of R, supremum/infimum, Archimedean property', idLabel: 'Kelengkapan R, supremum & infimum', priority: 'high' },
    { id: 'ra-2', en: 'Sequences: Monotone Convergence, Cauchy criterion, Bolzano–Weierstrass', idLabel: 'Barisan: Teorema Kekonvergenan Monoton, Cauchy & Bolzano–Weierstrass', priority: 'high' },
    { id: 'ra-3', en: 'Stolz–Cesàro Theorem & limit comparison techniques', idLabel: 'Teorema Stolz–Cesàro & limit barisan khusus', priority: 'high' },
    { id: 'ra-4', en: 'Infinite series: ratio, root, integral, alternating, Dirichlet/Abel tests', idLabel: 'Deret tak hingga & uji kekonvergenan', priority: 'high' },
    { id: 'ra-5', en: 'Limits, continuity, IVT, EVT, and uniform continuity on compact intervals', idLabel: 'Kekontinuan, Teorema Nilai Antara & Kekontinuan Seragam', priority: 'high' },
    { id: 'ra-6', en: 'Differentiation: Rolle, Lagrange MVT, Cauchy MVT, Darboux Theorem', idLabel: 'Turunan: Rolle, Teorema Nilai Rata-rata & Darboux', priority: 'high' },
    { id: 'ra-7', en: 'Taylor’s Theorem with Lagrange & integral remainders', idLabel: 'Teorema Taylor & suku sisa', priority: 'medium' },
    { id: 'ra-8', en: 'Riemann / Darboux integration, FTC, and integral inequalities', idLabel: 'Integral Riemann, Teorema Dasar Kalkulus & ketaksamaan integral', priority: 'high' },
    { id: 'ra-9', en: 'Sequences & series of functions: pointwise vs. uniform convergence', idLabel: 'Barisan & deret fungsi: konvergensi titik demi titik vs. seragam', priority: 'high' },
    { id: 'ra-10', en: 'Weierstrass M-test and interchange of limit, integral, and derivative', idLabel: 'Uji-M Weierstrass & pertukaran limit-integral-turunan', priority: 'high' },
  ],
  theorems: [
    {
      title: 'Monotone Convergence & Bolzano–Weierstrass',
      formula: String.raw`(a_n \text{ monotone and bounded}) \implies \lim_{n\to\infty} a_n \text{ exists}`,
      note: 'To solve recursive sequences $a_{n+1} = f(a_n)$, prove boundedness + monotonicity first, THEN take limits.',
    },
    {
      title: 'Stolz–Cesàro Theorem (Discrete L’Hôpital)',
      formula: String.raw`b_n \uparrow +\infty \text{ and } \lim_{n\to\infty}\frac{a_{n+1}-a_n}{b_{n+1}-b_n} = L \implies \lim_{n\to\infty}\frac{a_n}{b_n} = L`,
      note: 'Instant solver for Cesàro means and sums divided by $n^k$.',
    },
    {
      title: 'Mean Value Theorems (Rolle, Lagrange, Cauchy)',
      formula: String.raw`\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(c)}{g'(c)} \quad \text{for some } c \in (a,b)`,
      note: String.raw`When a problem asks for $c$ with $f'(c) + \lambda f(c) = 0$, apply Rolle to $e^{\lambda x} f(x)$.`,
    },
    {
      title: 'King’s Property of Definite Integrals',
      formula: String.raw`\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx`,
      note: 'Substitute $u = a + b - x$ and average with the original integral.',
    },
    {
      title: 'Cauchy–Schwarz Inequality for Integrals',
      formula: String.raw`\left(\int_a^b f(x)g(x)\,dx\right)^2 \le \left(\int_a^b f(x)^2\,dx\right)\left(\int_a^b g(x)^2\,dx\right)`,
      note: 'Equality holds iff $f$ and $g$ are linearly dependent (continuous case).',
    },
    {
      title: 'Uniform Convergence & Limit-Integral Interchange',
      formula: String.raw`\|f_n - f\|_\infty = \sup_{x\in[a,b]} |f_n(x)-f(x)| \to 0 \implies \lim_{n\to\infty}\int_a^b f_n = \int_a^b f`,
      note: String.raw`For term-by-term differentiation, you need $f_n(x_0)$ convergent AND $f_n'$ uniformly convergent!`,
    },
  ],
  traps: [
    {
      title: 'Assuming a limit exists before computing it',
      misconception: 'Setting L = sqrt(2 + L) for a_n without proving convergence first.',
      counterexample: String.raw`For $a_{n+1} = 1 - a_n$ with $a_1 = 0$, solving $L = 1 - L$ gives $L = 1/2$, yet $a_n$ alternates $0, 1, 0, 1, \dots$ and diverges!`,
    },
    {
      title: 'Swapping limit and integral under pointwise convergence only',
      misconception: 'Assuming f_n(x) -> f(x) everywhere on [0,1] implies integral(f_n) -> integral(f).',
      counterexample: String.raw`$f_n(x) = n(n+1)x(1-x)^n \to 0$ pointwise on $[0,1]$, yet $\int_0^1 f_n(x)\,dx = \frac{n}{n+2} \to 1 \neq 0$.`,
    },
    {
      title: 'Believing f\'(0) > 0 implies increasing near 0',
      misconception: 'Treating pointwise positive derivative like C^1 positive derivative.',
      counterexample: String.raw`$f(x) = x + 2x^2 \sin(1/x)$ ($f(0)=0$) has $f'(0)=1$, but $f'$ changes sign infinitely often near $0$.`,
    },
    {
      title: 'Differentiating term-by-term from uniform convergence of f_n alone',
      misconception: 'Assuming f_n -> f uniformly implies f_n\' -> f\'.',
      counterexample: String.raw`$f_n(x) = \frac{\sin(nx)}{n} \to 0$ uniformly on $\mathbb{R}$, while $f_n'(x) = \cos(nx)$ diverges.`,
    },
  ],
  problems: [
    {
      id: 'ra-p1',
      topicId: 'real-analysis',
      title: 'Monotone Recursive Sequence Convergence',
      titleId: 'Kekonvergenan Barisan Rekursif Monoton',
      tier: 1,
      sourceTag: 'Bartle / ONMIPA Wilayah Archetype',
      tags: ['Sequences', 'MCT', 'Induction'],
      statement: String.raw`Define the sequence $(a_n)_{n \ge 1}$ recursively by
$$a_1 = \sqrt{2}, \qquad a_{n+1} = \sqrt{2 + a_n} \quad \text{for } n \ge 1.$$
Prove rigorously that $(a_n)$ converges and find $\lim_{n\to\infty} a_n$.`,
      hint: String.raw`Prove two claims by induction: (1) $a_n < 2$ for all $n \ge 1$, and (2) $a_{n+1} > a_n$ (or check $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n)$).`,
      solution: String.raw`**Step 1 (Boundedness above by $2$):**
We prove $0 < a_n < 2$ for all $n \ge 1$ by induction.
- Base case $n = 1$: $0 < \sqrt{2} < 2$.
- Inductive step: Assume $0 < a_n < 2$. Then $2 < 2 + a_n < 4$, so taking square roots gives
$$0 < a_{n+1} = \sqrt{2 + a_n} < \sqrt{4} = 2.$$

**Step 2 (Strict monotonicity):**
Observe that for all $n \ge 1$, since $a_n \in (0, 2)$:
$$a_{n+1}^2 - a_n^2 = (2 + a_n) - a_n^2 = (2 - a_n)(1 + a_n) > 0.$$
Since $a_{n+1} > 0$ and $a_n > 0$, this implies $a_{n+1} > a_n$ for all $n \ge 1$.

**Step 3 (Limit evaluation):**
Because $(a_n)$ is strictly increasing and bounded above by $2$, the Monotone Convergence Theorem guarantees that $L = \lim_{n\to\infty} a_n$ exists and satisfies $\sqrt{2} \le L \le 2$.
Taking limits in $a_{n+1}^2 = 2 + a_n$ yields
$$L^2 = 2 + L \iff (L - 2)(L + 1) = 0.$$
Since $L \ge \sqrt{2} > 0$, we must have $L = 2$.`,
      takeaway: String.raw`For $a_{n+1} = f(a_n)$ with $f$ increasing, compare $a_{n+1}$ vs $a_n$ directly (or via $a_2 > a_1 \implies f(a_2) > f(a_1)$) and ALWAYS prove existence before solving $L = f(L)$.`,
    },
    {
      id: 'ra-p2',
      topicId: 'real-analysis',
      title: 'Symmetric Definite Integral via King’s Property',
      titleId: 'Integral Tentu dengan Sifat Simetri',
      tier: 1,
      sourceTag: 'VTRMC / ONMIPA Wilayah',
      tags: ['Integration', 'Symmetry'],
      statement: String.raw`1. Let $g: [0, a] \to \mathbb{R}$ be continuous with $g(x) + g(a-x) \neq 0$ for all $x \in [0, a]$. Evaluate
$$J = \int_0^a \frac{g(x)}{g(x) + g(a-x)}\,dx.$$
2. Deduce that for every $\alpha > 0$,
$$I = \int_0^{\pi/2} \frac{\sin^\alpha x}{\sin^\alpha x + \cos^\alpha x}\,dx = \frac{\pi}{4}.$$`,
      hint: String.raw`Use the substitution $u = \frac{\pi}{2} - x$ (or $u = a - x$ in general) and add the transformed integral to $I$.`,
      solution: String.raw`First, for the general integral $J = \int_0^a \frac{g(x)}{g(x) + g(a-x)}\,dx$:
Notice the integrand is continuous on $[0, a]$ because $g$ is continuous and $g(x) + g(a-x) \neq 0$. Let $u = a - x$, so $du = -dx$. As $x$ goes from $0$ to $a$, $u$ goes from $a$ to $0$:
$$J = \int_a^0 \frac{g(a-u)}{g(a-u) + g(u)}(-du) = \int_0^a \frac{g(a-x)}{g(x) + g(a-x)}\,dx.$$
Adding the two expressions for $J$ together:
$$2J = \int_0^a \frac{g(x) + g(a-x)}{g(x) + g(a-x)}\,dx = \int_0^a 1\,dx = a \implies J = \frac{a}{2}.$$

Now set $a = \frac{\pi}{2}$ and $g(x) = \sin^\alpha x$. For $x \in [0, \pi/2]$, $g(a-x) = \sin^\alpha(\frac{\pi}{2}-x) = \cos^\alpha x$, and $\sin^\alpha x + \cos^\alpha x > 0$ everywhere on $[0, \pi/2]$. Therefore,
$$I = \frac{\pi/2}{2} = \frac{\pi}{4}.$$`,
      takeaway: String.raw`Keep the general pattern $\int_0^a \frac{g(x)}{g(x)+g(a-x)}\,dx = \frac{a}{2}$ memorized — it appears disguised inside logs, roots, and trigonometric integrals on VTRMC and ONMIPA.`,
    },
    {
      id: 'ra-p3',
      topicId: 'real-analysis',
      title: 'Stolz–Cesàro & Cesàro Mean Convergence',
      titleId: 'Teorema Stolz–Cesàro dan Limit Rata-Rata Cesàro',
      tier: 2,
      sourceTag: 'Kaczor & Nowak / ONMIPA Nasional',
      tags: ['Stolz-Cesaro', 'Sequences', 'Epsilon-N'],
      statement: String.raw`1. Prove directly from $\varepsilon$-$N$ definitions that if $\lim_{n\to\infty} x_n = L \in \mathbb{R}$, then
$$\lim_{n\to\infty} \frac{x_1 + x_2 + \dots + x_n}{n} = L.$$
2. Using Stolz–Cesàro (or Part 1), compute for any integer $k \ge 0$:
$$\lim_{n\to\infty} \frac{1^k + 2^k + \dots + n^k}{n^{k+1}}.$$`,
      hint: String.raw`In Part 1, write $\left|\frac{x_1 + \dots + x_n}{n} - L\right| \le \frac{1}{n}\sum_{j=1}^{N}|x_j - L| + \frac{1}{n}\sum_{j=N+1}^n |x_j - L|$. In Part 2, set $a_n = \sum_{j=1}^n j^k$ and $b_n = n^{k+1}$.`,
      solution: String.raw`**Part 1 ($\varepsilon$-$N$ Proof):**
Let $\varepsilon > 0$ be given. Since $x_n \to L$, there exists $N \in \mathbb{N}$ such that $|x_j - L| < \frac{\varepsilon}{2}$ for all $j > N$.
Let $C = \sum_{j=1}^N |x_j - L|$ (a fixed constant independent of $n$). Choose $M \ge N$ large enough so that $\frac{C}{M} < \frac{\varepsilon}{2}$.
Then for every $n > M$, splitting the sum at $N$:
$$\left|\frac{x_1 + \dots + x_n}{n} - L\right| = \left|\frac{\sum_{j=1}^n (x_j - L)}{n}\right| \le \frac{1}{n}\sum_{j=1}^N |x_j - L| + \frac{1}{n}\sum_{j=N+1}^n |x_j - L| < \frac{C}{n} + \frac{n - N}{n}\cdot \frac{\varepsilon}{2} < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Hence the Cesàro mean converges to $L$.

**Part 2:** Let $a_n = \sum_{j=1}^n j^k$ and $b_n = n^{k+1}$. Notice $(b_n)$ is strictly increasing and $b_n \to +\infty$.
Compute the ratio of consecutive differences:
$$\frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{(n+1)^k}{(n+1)^{k+1} - n^{k+1}}.$$
By the binomial theorem, $(n+1)^{k+1} - n^{k+1} = (k+1)n^k + O(n^{k-1})$, while $(n+1)^k = n^k + O(n^{k-1})$. Dividing numerator and denominator by $n^k$:
$$\lim_{n\to\infty} \frac{(1 + 1/n)^k}{n\bigl((1 + 1/n)^{k+1} - 1\bigr)} = \frac{1}{k+1}.$$
By the Stolz–Cesàro Theorem, $\lim_{n\to\infty} \frac{1^k + 2^k + \dots + n^k}{n^{k+1}} = \frac{1}{k+1}$.`,
      takeaway: String.raw`The split-at-$N$ trick in Part 1 ($C/n + \varepsilon/2$) is the universal $\varepsilon$-$N$ template for weighted averages. And Stolz–Cesàro avoids messy Faulhaber formulas for power sums.`,
    },
    {
      id: 'ra-p4',
      topicId: 'real-analysis',
      title: 'Integrating-Factor Auxiliary Function for Rolle’s Theorem',
      titleId: 'Fungsi Bantu Faktor Integrasi untuk Teorema Rolle',
      tier: 2,
      sourceTag: 'SEEMOUS / Putnam A1 Style',
      tags: ['Rolle', 'Differentiation', 'Auxiliary Function'],
      statement: String.raw`Let $f: [a, b] \to \mathbb{R}$ be continuous on $[a,b]$ and differentiable on $(a,b)$ with $f(a) = f(b) = 0$.
1. Prove that for every $\lambda \in \mathbb{R}$, there exists $c \in (a,b)$ such that
$$f'(c) + \lambda f(c) = 0.$$
2. Suppose instead $f$ is continuous on $[0,1]$ and $\int_0^1 f(x)\,dx = 0$ (without assuming $f(0) = f(1) = 0$). Setting $F(x) = \int_0^x f(t)\,dt$, prove that for every $\lambda \in \mathbb{R}$ there exists $c \in (0,1)$ such that $f(c) + \lambda \int_0^c f(t)\,dt = 0$.`,
      hint: String.raw`Consider $g(x) = e^{\lambda x} f(x)$ for Part 1, and $G(x) = e^{\lambda x} F(x)$ for Part 2! Check the boundary values at $a,b$ (or $0,1$).`,
      solution: String.raw`**Part 1:** Define the auxiliary function $g: [a,b] \to \mathbb{R}$ by
$$g(x) = e^{\lambda x} f(x).$$
Because $e^{\lambda x}$ is smooth everywhere and $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, $g$ is also continuous on $[a,b]$ and differentiable on $(a,b)$.
Moreover, $g(a) = e^{\lambda a} f(a) = 0$ and $g(b) = e^{\lambda b} f(b) = 0$.
By Rolle’s Theorem, there exists $c \in (a, b)$ such that $g'(c) = 0$. Computing the derivative via the product rule:
$$0 = g'(c) = e^{\lambda c}\bigl(f'(c) + \lambda f(c)\bigr).$$
Since $e^{\lambda c} > 0$, we conclude $f'(c) + \lambda f(c) = 0$.

**Part 2:** Let $F(x) = \int_0^x f(t)\,dt$ for $x \in [0,1]$. By the Fundamental Theorem of Calculus (since $f$ is continuous), $F$ is continuous on $[0,1]$ and differentiable on $(0,1)$ with $F'(x) = f(x)$.
Notice $F(0) = 0$ and $F(1) = \int_0^1 f(t)\,dt = 0$.
Applying Part 1 to $F$ on $[0,1]$ (i.e., applying Rolle's Theorem to $G(x) = e^{\lambda x} F(x)$) produces $c \in (0,1)$ such that
$$F'(c) + \lambda F(c) = 0 \iff f(c) + \lambda \int_0^c f(t)\,dt = 0.$$`,
      takeaway: String.raw`Whenever a problem asks for $f'(c) + \alpha(c) f(c) = 0$, match it to the first-order linear ODE integrating factor $e^{\int \alpha(x)\,dx} f(x)$ and apply Rolle’s Theorem.`,
    },
    {
      id: 'ra-p5',
      topicId: 'real-analysis',
      title: 'Sharp L² Integral Lower Bound via Orthogonal Projection',
      titleId: 'Batas Bawah Integral L² via Proyeksi Ortogonal',
      tier: 3,
      sourceTag: 'ONMIPA Nasional / Putnam Style',
      tags: ['Cauchy-Schwarz', 'Integral Inequality'],
      statement: String.raw`Let $f: [0, 1] \to \mathbb{R}$ be a continuous function satisfying
$$\int_0^1 f(x)\,dx = 1 \qquad \text{and} \qquad \int_0^1 x f(x)\,dx = 1.$$
Prove that
$$\int_0^1 f(x)^2\,dx \ge 4,$$
and determine the unique continuous function $f$ that achieves equality.`,
      hint: String.raw`For any constants $a, b \in \mathbb{R}$, we have $\int_0^1 (f(x) - a - bx)^2\,dx \ge 0$, or apply Cauchy–Schwarz to $\int_0^1 f(x)(a + bx)\,dx$. Choose $a, b$ so that $a + bx$ matches the moments of $f$!`,
      solution: String.raw`Consider any linear polynomial $p(x) = a + bx$. Since $(f(x) - (a + bx))^2 \ge 0$ for all $x \in [0, 1]$, we have
$$0 \le \int_0^1 \bigl(f(x) - (a + bx)\bigr)^2\,dx = \int_0^1 f(x)^2\,dx - 2 \int_0^1 f(x)(a + bx)\,dx + \int_0^1 (a + bx)^2\,dx.$$
Using the given moments $\int_0^1 f(x)\,dx = 1$ and $\int_0^1 x f(x)\,dx = 1$, the middle term is $-2(a + b)$. And
$$\int_0^1 (a + bx)^2\,dx = a^2 + ab + \frac{b^2}{3}.$$
Rearranging gives, for ALL $a, b \in \mathbb{R}$:
$$\int_0^1 f(x)^2\,dx \ge 2(a + b) - \left(a^2 + ab + \frac{b^2}{3}\right).$$
To maximize the right-hand side (which corresponds to choosing $a+bx$ with the same moments as $f$), set partial derivatives with respect to $a$ and $b$ to zero:
$$2 - 2a - b = 0, \qquad 2 - a - \frac{2}{3}b = 0.$$
Solving gives $a = -2$ and $b = 6$, i.e., $p(x) = 6x - 2$. Checking the integrals of $p(x) = 6x - 2$:
$$\int_0^1 (6x - 2)\,dx = 3 - 2 = 1, \qquad \int_0^1 x(6x - 2)\,dx = 2 - 1 = 1,$$
and
$$\int_0^1 (6x - 2)^2\,dx = \left.\frac{(6x - 2)^3}{18}\right|_0^1 = \frac{64 - (-8)}{18} = \frac{72}{18} = 4.$$
Substituting $a = -2, b = 6$ into our inequality yields
$$\int_0^1 f(x)^2\,dx \ge 2(4) - 4 = 4.$$
Equality holds iff $\int_0^1 (f(x) - (6x - 2))^2\,dx = 0$. Since $f$ is continuous, the non-negative integrand must vanish identically on $[0, 1]$, so $f(x) = 6x - 2$ is the unique continuous minimizer.`,
      takeaway: String.raw`To lower-bound $\int f^2$ given moment constraints $\int x^k f = c_k$, find the polynomial $p(x)$ of minimal degree matching those exact moments, and expand $\int (f - p)^2 \ge 0$!`,
    },
    {
      id: 'ra-p6',
      topicId: 'real-analysis',
      title: 'Pointwise vs. Uniform Convergence & Integral Trap',
      titleId: 'Konvergensi Titik demi Titik vs. Seragam dan Pertukaran Limit-Integral',
      tier: 3,
      sourceTag: 'ONMIPA Nasional / VJIMC Cat. I',
      tags: ['Uniform Convergence', 'Integration'],
      statement: String.raw`For each integer $n \ge 1$, define $f_n: [0, 1] \to \mathbb{R}$ by
$$f_n(x) = n(n+1) x (1 - x)^n.$$
1. Prove that $f_n(x) \to 0$ pointwise for every $x \in [0, 1]$.
2. Compute $\lim_{n\to\infty} \int_0^1 f_n(x)\,dx$ and explain why it differs from $\int_0^1 \lim_{n\to\infty} f_n(x)\,dx$.
3. Does $f_n \to 0$ uniformly on $[a, 1]$ for any fixed $a \in (0, 1)$? Prove your answer.`,
      hint: String.raw`For Part 2, integrate by parts (or use the Beta function). For Part 3, find where $f_n$ attains its maximum on $[0, 1]$, and note that for large $n$ this peak $\frac{1}{n+1}$ falls strictly to the left of $a$.`,
      solution: String.raw`**Part 1 (Pointwise convergence):**
- If $x = 0$ or $x = 1$, then $f_n(x) = 0$ for all $n \ge 1$, so $\lim_{n\to\infty} f_n(x) = 0$.
- If $x \in (0, 1)$, let $r = 1 - x \in (0, 1)$. By the ratio test (or L'Hôpital on $t(t+1)r^t$), since $n(n+1)$ grows polynomially while $r^n$ decays exponentially,
$$\lim_{n\to\infty} n(n+1) x (1 - x)^n = 0.$$
Thus $f_n \to 0$ pointwise on all of $[0, 1]$.

**Part 2 (Failure of limit-integral interchange):**
Integrating by parts with $u = x$ and $dv = (1-x)^n\,dx$:
$$\int_0^1 x(1-x)^n\,dx = \left[-\frac{x(1-x)^{n+1}}{n+1}\right]_0^1 + \frac{1}{n+1}\int_0^1 (1-x)^{n+1}\,dx = \frac{1}{(n+1)(n+2)}.$$
Multiplying by $n(n+1)$ gives
$$\int_0^1 f_n(x)\,dx = \frac{n}{n+2} \xrightarrow{n\to\infty} 1 \neq 0 = \int_0^1 0\,dx.$$
This does not contradict the Uniform Convergence Theorem because $f_n \not\to 0$ **uniformly** on $[0, 1]$: checking the critical point via $f_n'(x) = n(n+1)(1-x)^{n-1}(1 - (n+1)x) = 0$ gives the peak at $x_n = \frac{1}{n+1}$, where
$$\sup_{x\in[0,1]} |f_n(x)| = f_n\left(\frac{1}{n+1}\right) = n\left(1 - \frac{1}{n+1}\right)^n \xrightarrow{n\to\infty} +\infty.$$

**Part 3 (Uniform convergence on $[a, 1]$):**
Fix $a \in (0, 1)$. Because $f_n'(x) < 0$ for $x > \frac{1}{n+1}$, as soon as $n$ is large enough that $\frac{1}{n+1} < a$ (i.e., $n > \frac{1}{a} - 1$), $f_n$ is strictly decreasing on $[a, 1]$. Hence
$$\sup_{x \in [a, 1]} |f_n(x) - 0| = f_n(a) = n(n+1) a (1 - a)^n \xrightarrow{n\to\infty} 0.$$
Therefore $f_n \to 0$ **uniformly** on $[a, 1]$ for every $a \in (0, 1)$.`,
      takeaway: String.raw`Always compute $\sup_{x \in I} |f_n(x) - f(x)|$ via derivatives to test uniform convergence — a spike moving toward an endpoint ($x_n = \frac{1}{n+1} \to 0$) destroys uniform convergence on $[0,1]$ while preserving it on $[a,1]$.`,
    },
  ],
  nextPractice: [
    { label: 'Kaczor & Nowak — Vol. I & II', detail: 'Sequences (Stolz–Cesàro), MVT/Rolle auxiliary problems, Uniform Convergence' },
    { label: 'SEEMOUS Past Papers', detail: '2018 P2, 2021 P3, 2023 P1' },
    { label: 'VTRMC Archive', detail: '2017 P1, 2018 P2, 2021 P2' },
  ],
};
