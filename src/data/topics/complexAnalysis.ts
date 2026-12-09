import type { TopicModule } from '../../types';

export const COMPLEX_ANALYSIS_MODULE: TopicModule = {
  id: 'complex-analysis',
  nameEn: 'Complex Analysis',
  nameId: 'Analisis Kompleks',
  examWeight: 'High Leverage (~15–20% of ONMIPA)',
  description:
    'In ONMIPA (unlike Putnam), Complex Analysis is explicitly tested and often yields the cleanest proofs on the exam: Cauchy–Riemann, Liouville, Residue integrals, and Rouché’s Theorem.',
  syllabus: [
    { id: 'ca-1', en: 'Complex plane, polar/exponential form, De Moivre & roots of unity', idLabel: 'Bilangan kompleks, bentuk polar & akar satuan', priority: 'high' },
    { id: 'ca-2', en: 'Complex limits, continuity, differentiability & Cauchy–Riemann equations', idLabel: 'Limit, kekontinuan & persamaan Cauchy–Riemann', priority: 'high' },
    { id: 'ca-3', en: 'Analytic/holomorphic functions & harmonic conjugates', idLabel: 'Fungsi analitik/holomorfik & fungsi harmonik sekawan', priority: 'high' },
    { id: 'ca-4', en: 'Elementary functions (exp, log, trig, branches)', idLabel: 'Fungsi elementer & cabang logaritma kompleks', priority: 'medium' },
    { id: 'ca-5', en: 'Contour integration, ML-inequality & Cauchy’s Integral Theorem', idLabel: 'Integral lintasan, pertaksamaan ML & Teorema Integral Cauchy', priority: 'high' },
    { id: 'ca-6', en: 'Cauchy’s Integral Formula (and derivatives) & Morera’s Theorem', idLabel: 'Rumus Integral Cauchy & Teorema Morera', priority: 'high' },
    { id: 'ca-7', en: 'Liouville’s Theorem, Identity Theorem, Maximum Modulus & Schwarz Lemma', idLabel: 'Teorema Liouville, Identitas, Modulus Maksimum & Lema Schwarz', priority: 'high' },
    { id: 'ca-8', en: 'Taylor & Laurent series; classification of singularities', idLabel: 'Deret Taylor, Deret Laurent & klasifikasi singularitas', priority: 'high' },
    { id: 'ca-9', en: 'Residue Theorem & evaluation of real trigonometric/improper integrals', idLabel: 'Teorema Residu & integral tak wajar real', priority: 'high' },
    { id: 'ca-10', en: 'Argument Principle & Rouché’s Theorem for counting zeros', idLabel: 'Prinsip Argumen & Teorema Rouché', priority: 'high' },
  ],
  theorems: [
    {
      title: 'Cauchy–Riemann Equations (Persamaan Cauchy–Riemann)',
      formula: String.raw`u_x = v_y, \qquad u_y = -v_x, \qquad f'(z) = u_x + i v_x`,
      note: 'Sufficient for holomorphicity on an open set if $u, v$ also have continuous first partial derivatives ($C^1$).',
    },
    {
      title: 'Cauchy’s Integral Formula & Derivative Bound',
      formula: String.raw`f^{(n)}(z_0) = \frac{n!}{2\pi i} \oint_{\gamma} \frac{f(z)}{(z - z_0)^{n+1}}\,dz, \qquad |f^{(n)}(z_0)| \le \frac{n! \cdot M_R}{R^n}`,
      note: 'Cauchy’s estimate immediately proves Liouville and Generalized Liouville in 3 lines.',
    },
    {
      title: 'Liouville’s Theorem (Teorema Liouville)',
      formula: String.raw`f \text{ entire and } |f(z)| \le M \text{ for all } z \in \mathbb{C} \implies f \text{ is constant}`,
      note: String.raw`Combine with $e^{f(z)}$ or $\frac{1}{f(z) - w_0}$ whenever $f$ misses a half-plane or open disk.`,
    },
    {
      title: 'Residue Formula at a Pole of Order m',
      formula: String.raw`\operatorname{Res}(f, z_0) = \frac{1}{(m-1)!} \lim_{z \to z_0} \frac{d^{m-1}}{dz^{m-1}} \Bigl((z - z_0)^m f(z)\Bigr)`,
      note: String.raw`For a simple pole $p(z)/q(z)$ with $q(z_0)=0, q'(z_0)\neq 0$: $\operatorname{Res} = p(z_0)/q'(z_0)$.`,
    },
    {
      title: 'Rouché’s Theorem (Teorema Rouché)',
      formula: String.raw`|g(z)| < |f(z)| \text{ on } \partial D \implies Z_D(f + g) = Z_D(f)`,
      note: String.raw`Counts zeros inside $D$ **with multiplicity**. Both $f$ and $g$ must be holomorphic inside and on $\partial D$.`,
    },
    {
      title: 'Maximum Modulus Principle & Schwarz Lemma',
      formula: String.raw`f(0) = 0,\ |f(z)| \le 1 \text{ on } \mathbb{D} \implies |f(z)| \le |z| \text{ and } |f'(0)| \le 1`,
      note: String.raw`Equality at any $z_0 \neq 0$ (or $|f'(0)|=1$) forces $f(z) = e^{i\theta} z$.`,
    },
  ],
  traps: [
    {
      title: 'Assuming Cauchy–Riemann at a point implies differentiability',
      misconception: 'Checking u_x = v_y and u_y = -v_x at z_0 without continuity of partials.',
      counterexample: String.raw`$f(x+iy) = \sqrt{|xy|}$ satisfies Cauchy–Riemann at $(0,0)$ with all partials $0$, yet is not even $\mathbb{R}$-differentiable there.`,
    },
    {
      title: 'Applying Cauchy’s Theorem across non-simply-connected domains',
      misconception: 'Claiming the contour integral of every holomorphic function around a closed loop is 0.',
      counterexample: String.raw`$1/z$ is holomorphic on $\mathbb{C}\setminus\{0\}$, yet $\oint_{|z|=1} \frac{dz}{z} = 2\pi i \neq 0$.`,
    },
    {
      title: 'Applying Rouché’s Theorem with non-strict <= inequality',
      misconception: 'Using |g(z)| <= |f(z)| on the boundary circle.',
      counterexample: String.raw`On $|z|=1$, $f(z) = z$ and $g(z) = -1$ satisfy $|g| = |f| = 1$, yet $f+g = z-1$ has its zero ON the boundary $|z|=1$! Strict $<$ is required.`,
    },
    {
      title: 'Forgetting to bound the semicircle arc in Residue integrals',
      misconception: 'Evaluating residues in the upper half-plane and skipping the proof that the arc integral -> 0.',
      counterexample: String.raw`In ONMIPA essay grading, omitting the $ML$-inequality or Jordan’s Lemma bound on $\Gamma_R$ loses 20–30% of the score.`,
    },
  ],
  problems: [
    {
      id: 'ca-p1',
      topicId: 'complex-analysis',
      title: 'Sine Product via Roots of Unity',
      titleId: 'Perkalian Sinus Melalui Akar Satuan Kompleks',
      tier: 1,
      sourceTag: 'ONMIPA Wilayah / Classic Complex',
      tags: ['Roots of Unity', 'Polynomial Factorization'],
      statement: String.raw`For every integer $n \ge 2$, prove that
$$\prod_{k=1}^{n-1} \sin\left(\frac{k\pi}{n}\right) = \frac{n}{2^{n-1}}.$$`,
      hint: String.raw`Factor $z^n - 1 = (z - 1)\prod_{k=1}^{n-1}(z - \zeta^k)$ where $\zeta = e^{2\pi i / n}$, divide by $z - 1$, set $z = 1$, and express $|1 - \zeta^k|$ in terms of $\sin\left(\frac{k\pi}{n}\right)$.`,
      solution: String.raw`Let $\zeta = e^{2\pi i / n}$. The $n$ roots of $z^n - 1 = 0$ are $1, \zeta, \zeta^2, \dots, \zeta^{n-1}$, so
$$z^n - 1 = \prod_{k=0}^{n-1} (z - \zeta^k) = (z - 1) \prod_{k=1}^{n-1} (z - \zeta^k).$$
Dividing both sides by $z - 1$ (as polynomials) gives
$$1 + z + z^2 + \dots + z^{n-1} = \prod_{k=1}^{n-1} (z - \zeta^k).$$
Evaluating at $z = 1$ yields
$$n = \prod_{k=1}^{n-1} (1 - \zeta^k).$$
Now take the modulus of both sides. For each $k \in \{1, \dots, n-1\}$, write $\theta_k = \frac{2\pi k}{n}$:
$$|1 - e^{i\theta_k}| = |e^{i\theta_k / 2}(e^{-i\theta_k / 2} - e^{i\theta_k / 2})| = |-2i \sin(\theta_k / 2)| = 2 \sin\left(\frac{k\pi}{n}\right),$$
since $\frac{k\pi}{n} \in (0, \pi)$ makes $\sin\left(\frac{k\pi}{n}\right) > 0$.
Substituting into $n = \prod_{k=1}^{n-1} |1 - \zeta^k|$ gives
$$n = \prod_{k=1}^{n-1} \left(2 \sin\left(\frac{k\pi}{n}\right)\right) = 2^{n-1} \prod_{k=1}^{n-1} \sin\left(\frac{k\pi}{n}\right).$$
Dividing by $2^{n-1}$ completes the proof.`,
      takeaway: String.raw`Half-angle factoring $1 - e^{i\theta} = -2i e^{i\theta/2} \sin(\theta/2)$ (and $1 + e^{i\theta} = 2 e^{i\theta/2} \cos(\theta/2)$) converts root-of-unity products into exact sine/cosine products.`,
    },
    {
      id: 'ca-p2',
      topicId: 'complex-analysis',
      title: 'Harmonic Conjugates & Reconstructing f(z)',
      titleId: 'Konstruksi Fungsi Harmonik Sekawan dan f(z)',
      tier: 1,
      sourceTag: 'Brown & Churchill / ONMIPA Wilayah',
      tags: ['Cauchy-Riemann', 'Harmonic Functions'],
      statement: String.raw`Consider $u(x, y) = x^3 - 3xy^2 + 2x$.
1. Verify that $u$ is harmonic on $\mathbb{R}^2$.
2. Find a harmonic conjugate $v(x, y)$ such that $f(x + iy) = u(x,y) + iv(x,y)$ is entire with $f(0) = i$, and write $f(z)$ explicitly in terms of $z$.`,
      hint: String.raw`Check $u_{xx} + u_{yy} = 0$, integrate $v_y = u_x$ with respect to $y$ (leaving an unknown function $\varphi(x)$), then match $v_x = -u_y$ to solve for $\varphi(x)$.`,
      solution: String.raw`**Part 1:** Compute second partial derivatives:
$$u_x = 3x^2 - 3y^2 + 2 \implies u_{xx} = 6x,$$
$$u_y = -6xy \implies u_{yy} = -6x.$$
Hence $u_{xx} + u_{yy} = 6x - 6x = 0$ on all of $\mathbb{R}^2$, so $u$ is harmonic.

**Part 2:** By the Cauchy–Riemann equations, we require
$$v_y = u_x = 3x^2 - 3y^2 + 2, \qquad v_x = -u_y = 6xy.$$
Integrating $v_y$ with respect to $y$ gives
$$v(x, y) = 3x^2 y - y^3 + 2y + \varphi(x)$$
for some differentiable function $\varphi(x)$. Differentiating with respect to $x$ and matching $v_x = 6xy$:
$$v_x = 6xy + \varphi'(x) = 6xy \implies \varphi'(x) = 0 \implies \varphi(x) = C \in \mathbb{R}.$$
Since $f(0) = u(0,0) + i v(0,0) = 0 + i C = i$, we get $C = 1$. Thus
$$v(x, y) = 3x^2 y - y^3 + 2y + 1.$$
Combining $u + iv$:
$$f(x + iy) = (x^3 - 3xy^2 + i(3x^2 y - y^3)) + 2(x + iy) + i = (x + iy)^3 + 2(x + iy) + i = z^3 + 2z + i.$$`,
      takeaway: String.raw`Shortcut check for exams (Milne–Thomson method): since $f'(z) = u_x(z, 0) - i u_y(z, 0)$, here $f'(z) = (3z^2 + 2) - i(0)$, so integrating gives $f(z) = z^3 + 2z + C$! Always double-check your CR solution with this.`,
    },
    {
      id: 'ca-p3',
      topicId: 'complex-analysis',
      title: 'Generalized Liouville’s Theorem (Polynomial Growth)',
      titleId: 'Teorema Liouville Tergeneralisasi untuk Pertumbuhan Polinomial',
      tier: 2,
      sourceTag: 'ONMIPA Nasional / Stein & Shakarchi',
      tags: ['Liouville', 'Cauchy Estimates', 'Entire Functions'],
      statement: String.raw`Let $f: \mathbb{C} \to \mathbb{C}$ be an entire function, and suppose there exist constants $C > 0$ and integer $k \ge 0$ such that
$$|f(z)| \le C(1 + |z|^k) \quad \text{for all } z \in \mathbb{C}.$$
Prove that $f$ is a polynomial of degree at most $k$.`,
      hint: String.raw`Apply Cauchy’s Estimate for the $(k+1)$-th derivative $f^{(k+1)}(z_0)$ on a circle $|z - z_0| = R$, and let $R \to \infty$.`,
      solution: String.raw`Since $f$ is entire, it equals its Taylor series around $0$: $f(z) = \sum_{n=0}^{\infty} a_n z^n$, where $a_n = \frac{f^{(n)}(0)}{n!}$.
For any integer $n > k$ and any radius $R > 0$, Cauchy’s Integral Formula for the $n$-th derivative on the circle $|z| = R$ gives
$$a_n = \frac{f^{(n)}(0)}{n!} = \frac{1}{2\pi i} \oint_{|z|=R} \frac{f(z)}{z^{n+1}}\,dz.$$
Applying the $ML$-inequality with path length $2\pi R$ and $\max_{|z|=R} |f(z)| \le C(1 + R^k)$:
$$|a_n| \le \frac{1}{2\pi} \cdot \frac{C(1 + R^k)}{R^{n+1}} \cdot 2\pi R = C\left(\frac{1}{R^n} + \frac{1}{R^{n-k}}\right).$$
Because $n > k \ge 0$, both $n \ge 1$ and $n - k \ge 1$. Letting $R \to +\infty$, the right-hand side tends to $0$, forcing $a_n = 0$ for every $n > k$.
Therefore,
$$f(z) = \sum_{n=0}^{k} a_n z^n,$$
which is a polynomial of degree at most $k$.`,
      takeaway: String.raw`Cauchy’s Estimate $|a_n| \le M_R / R^n$ works at $z_0 = 0$ directly on the Taylor coefficients — no need to compute $f^{(k+1)}(z_0)$ at arbitrary points unless you want to!`,
    },
    {
      id: 'ca-p4',
      topicId: 'complex-analysis',
      title: 'Real Improper Integral via Residue Theorem',
      titleId: 'Menghitung Integral Tak Wajar Real dengan Teorema Residu',
      tier: 2,
      sourceTag: 'ONMIPA Nasional / Residue Classic',
      tags: ['Residue Theorem', 'Contour Integral', 'ML-Inequality'],
      statement: String.raw`Use contour integration and the Residue Theorem to prove that
$$\int_{-\infty}^{\infty} \frac{dx}{(x^2 + 1)^2} = \frac{\pi}{2}.$$
Make sure to rigorously bound the semicircular arc integral as $R \to \infty$.`,
      hint: String.raw`Integrate $f(z) = \frac{1}{(z^2+1)^2}$ around the upper-half-plane semicircle $[-R, R] \cup \Gamma_R$. The unique pole inside is $z = i$ of order $2$.`,
      solution: String.raw`Let $f(z) = \frac{1}{(z^2 + 1)^2} = \frac{1}{(z - i)^2 (z + i)^2}$.
For $R > 1$, let $C_R$ be the positively oriented closed contour consisting of the segment $[-R, R]$ along the real axis followed by the upper semicircular arc $\Gamma_R = \{R e^{i\theta} : 0 \le \theta \le \pi\}$.

**1. Poles inside $C_R$:**
The poles of $f$ are at $z = i$ and $z = -i$. Only $z = i$ lies inside $C_R$ (since $\operatorname{Im}(i) = 1 > 0$ and $R > 1$), and it is a pole of order $m = 2$.
Compute the residue at $z = i$:
$$\operatorname{Res}(f, i) = \lim_{z \to i} \frac{d}{dz}\Bigl((z - i)^2 f(z)\Bigr) = \lim_{z \to i} \frac{d}{dz}\left(\frac{1}{(z + i)^2}\right) = \lim_{z \to i} \frac{-2}{(z + i)^3} = \frac{-2}{(2i)^3} = \frac{-2}{-8i} = \frac{1}{4i} = -\frac{i}{4}.$$
By the Residue Theorem,
$$\oint_{C_R} f(z)\,dz = 2\pi i \operatorname{Res}(f, i) = 2\pi i \left(-\frac{i}{4}\right) = \frac{\pi}{2}.$$

**2. Bounding the arc $\Gamma_R$:**
For $z \in \Gamma_R$, $|z| = R > 1$, so by the reverse triangle inequality, $|z^2 + 1| \ge |z|^2 - 1 = R^2 - 1 > 0$.
Thus $|f(z)| \le \frac{1}{(R^2 - 1)^2}$ on $\Gamma_R$. Since the length of $\Gamma_R$ is $\pi R$, the $ML$-inequality gives:
$$\left|\int_{\Gamma_R} f(z)\,dz\right| \le \frac{\pi R}{(R^2 - 1)^2} \xrightarrow{R \to \infty} 0.$$

**3. Taking the limit:**
Since $\oint_{C_R} f(z)\,dz = \int_{-R}^R \frac{dx}{(x^2+1)^2} + \int_{\Gamma_R} f(z)\,dz = \frac{\pi}{2}$, letting $R \to \infty$ gives
$$\int_{-\infty}^{\infty} \frac{dx}{(x^2 + 1)^2} = \frac{\pi}{2}.$$`,
      takeaway: String.raw`In ONMIPA Residue problems, always state (1) which poles lie INSIDE the contour, (2) pole order + residue calculation, and (3) the explicit $ML$ bound $|f(z)| \cdot (\text{arc length}) \to 0$.`,
    },
    {
      id: 'ca-p5',
      topicId: 'complex-analysis',
      title: 'Counting Roots in an Annulus via Rouché’s Theorem',
      titleId: 'Menghitung Banyak Akar di Annulus dengan Teorema Rouché',
      tier: 3,
      sourceTag: 'ONMIPA Nasional / IMC Prep',
      tags: ['Rouche', 'Zeros of Polynomials'],
      statement: String.raw`Determine the exact number of zeros (counting multiplicity) of the polynomial
$$p(z) = z^5 + 4z^2 + 1$$
that lie strictly inside the annulus $1 < |z| < 2$.`,
      hint: String.raw`Apply Rouché’s Theorem twice: first on the disk $|z| < 2$ (compare against $z^5$), and second on the disk $|z| < 1$ (compare against $4z^2$). Then check if any root can lie ON $|z| = 1$.`,
      solution: String.raw`**Step 1 (Zeros inside $|z| < 2$):**
Write $p(z) = f_1(z) + g_1(z)$ with $f_1(z) = z^5$ and $g_1(z) = 4z^2 + 1$.
On the boundary circle $|z| = 2$:
$$|g_1(z)| = |4z^2 + 1| \le 4|z|^2 + 1 = 4(4) + 1 = 17 < 32 = |z|^5 = |f_1(z)|.$$
By Rouché’s Theorem, $p(z)$ has the same number of zeros inside $|z| < 2$ as $f_1(z) = z^5$, which is **$5$** zeros (none on $|z|=2$ since $|f_1 + g_1| \ge |f_1| - |g_1| > 0$).

**Step 2 (Zeros inside $|z| < 1$):**
Write $p(z) = f_2(z) + g_2(z)$ with $f_2(z) = 4z^2$ and $g_2(z) = z^5 + 1$.
On the boundary circle $|z| = 1$:
$$|g_2(z)| = |z^5 + 1| \le |z|^5 + 1 = 2 < 4 = |4z^2| = |f_2(z)|.$$
By Rouché’s Theorem, $p(z)$ has the same number of zeros inside $|z| < 1$ as $f_2(z) = 4z^2$, which is **$2$** zeros (counting multiplicity).

**Step 3 (Boundary check on $|z| = 1$):**
Because $|p(z)| \ge |4z^2| - |z^5 + 1| \ge 4 - 2 = 2 > 0$ on $|z| = 1$, there are NO zeros on the circle $|z| = 1$ itself.

Therefore, the number of zeros in the annulus $1 < |z| < 2$ is
$$5 - 2 = 3.$$`,
      takeaway: String.raw`Strict Rouché inequality $|g| < |f|$ on $|z| = r$ automatically proves TWO things at once: equal zero count inside $|z| < r$ AND zero roots on $|z| = r$ itself!`,
    },
    {
      id: 'ca-p6',
      topicId: 'complex-analysis',
      title: 'Exponential-Liouville Rigidity for Entire Functions',
      titleId: 'Kekakuan Fungsi Utuh via Eksponensial dan Teorema Liouville',
      tier: 3,
      sourceTag: 'ONMIPA Nasional / Putnam / IMC Style',
      tags: ['Liouville', 'Entire Functions', 'Identity'],
      statement: String.raw`1. Suppose $f: \mathbb{C} \to \mathbb{C}$ is an entire function such that $\operatorname{Re} f(z) \le M$ for all $z \in \mathbb{C}$ (for some real constant $M$). Prove that $f$ is constant.
2. Suppose $f$ is entire and $|f(z)| \ge 1$ for all $z \in \mathbb{C}$ (or more generally, $f(\mathbb{C})$ misses an open disk $D(w_0, r)$). Prove that $f$ is constant.`,
      hint: String.raw`In Part 1, apply Liouville’s Theorem to $g(z) = e^{f(z)}$. In Part 2, apply Liouville’s Theorem to $h(z) = \frac{1}{f(z) - w_0}$.`,
      solution: String.raw`**Part 1:** Define $g(z) = e^{f(z)}$. Since $f$ and $\exp$ are entire, $g$ is entire. Moreover, writing $f(z) = u(z) + i v(z)$ with $u(z) = \operatorname{Re} f(z) \le M$:
$$|g(z)| = |e^{u(z) + i v(z)}| = e^{u(z)} \le e^M \quad \text{for all } z \in \mathbb{C}.$$
Thus $g$ is a bounded entire function. By Liouville’s Theorem, $g(z) = c$ is constant.
Differentiating $e^{f(z)} = c$ gives $f'(z) e^{f(z)} = 0$. Since $e^{f(z)} \neq 0$ everywhere, $f'(z) = 0$ for all $z \in \mathbb{C}$. Because $\mathbb{C}$ is connected, $f$ is constant.

**Part 2:** Suppose $f(\mathbb{C}) \cap D(w_0, r) = \emptyset$ for some $w_0 \in \mathbb{C}$ and $r > 0$ (for $|f(z)| \ge 1$, take $w_0 = 0, r = 1$). Then $|f(z) - w_0| \ge r > 0$ for every $z \in \mathbb{C}$.
Hence $h(z) = \frac{1}{f(z) - w_0}$ has no poles anywhere in $\mathbb{C}$, so $h$ is entire, and satisfies
$$|h(z)| \le \frac{1}{r} \quad \text{for all } z \in \mathbb{C}.$$
By Liouville’s Theorem, $h$ is constant, which forces $f(z) = w_0 + \frac{1}{h(z)}$ to be constant.`,
      takeaway: String.raw`If an entire function is bounded on ONE side ($\operatorname{Re} f \le M$, $\operatorname{Im} f \ge c$, or $|f| \ge r$), wrap it inside $e^{\pm f}$ or $1/(f - w_0)$ so Liouville’s Theorem crushes it immediately.`,
    },
  ],
  nextPractice: [
    { label: 'Brown & Churchill', detail: 'Ch. 2 (Analytic Functions), Ch. 4–5 (Cauchy Integral & Series), Ch. 6–7 (Residues)' },
    { label: 'ONMIPA Nasional (Mathcyber1997)', detail: 'Analisis Kompleks essay sets (2015–2024)' },
    { label: 'IMC Archive', detail: 'Complex polynomial & contour problems (e.g., 2019 Day 1 P1)' },
  ],
};
