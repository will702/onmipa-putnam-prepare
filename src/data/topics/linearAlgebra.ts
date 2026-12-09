import type { TopicModule } from '../../types';

export const LINEAR_ALGEBRA_MODULE: TopicModule = {
  id: 'linear-algebra',
  nameEn: 'Linear Algebra',
  nameId: 'Aljabar Linear',
  examWeight: 'High ROI (~20% of ONMIPA)',
  description:
    'The highest-yield ONMIPA domain for fast points: matrix identities, rank inequalities, trace tricks, eigenvalues, and determinant factorizations.',
  syllabus: [
    { id: 'la-1', en: 'Matrix algebra, block matrices, and determinant expansions', idLabel: 'Operasi matriks, matriks blok & determinan', priority: 'high' },
    { id: 'la-2', en: 'Vector spaces over R and C, subspaces, basis, and dimension', idLabel: 'Ruang vektor, subruang, basis & dimensi', priority: 'high' },
    { id: 'la-3', en: 'Linear transformations, kernel, image, and Rank–Nullity', idLabel: 'Transformasi linear, inti (kernel), peta & rank-nulitas', priority: 'high' },
    { id: 'la-4', en: 'Sylvester & Frobenius rank inequalities', idLabel: 'Ketaksamaan rank matriks', priority: 'medium' },
    { id: 'la-5', en: 'Characteristic & minimal polynomials, Cayley–Hamilton Theorem', idLabel: 'Polinom karakteristik, minimal & Teorema Cayley–Hamilton', priority: 'high' },
    { id: 'la-6', en: 'Eigenvalues, eigenvectors, and diagonalizability criteria', idLabel: 'Nilai eigen, vektor eigen & diagonalisasi', priority: 'high' },
    { id: 'la-7', en: 'Inner product spaces, orthogonality, Gram–Schmidt', idLabel: 'Ruang hasil kali dalam & ortogonalitas', priority: 'medium' },
    { id: 'la-8', en: 'Symmetric / Hermitian matrices and the Spectral Theorem', idLabel: 'Matriks simetris / Hermit & Teorema Spektral', priority: 'high' },
    { id: 'la-9', en: 'Nilpotent, idempotent, and orthogonal projections', idLabel: 'Matriks nilpoten, idempoten & proyeksi ortogonal', priority: 'high' },
    { id: 'la-10', en: 'Positive definite matrices and quadratic forms', idLabel: 'Matriks definit positif & bentuk kuadratik', priority: 'medium' },
  ],
  theorems: [
    {
      title: 'Rank–Nullity Theorem (Teorema Rank–Nulitas)',
      formula: String.raw`\dim V = \operatorname{rank}(T) + \operatorname{nullity}(T) = \dim(\operatorname{im} T) + \dim(\ker T)`,
      note: 'First tool to reach for whenever two spaces or block compositions satisfy AB = 0.',
    },
    {
      title: 'Sylvester’s Rank Inequality',
      formula: String.raw`\operatorname{rank}(A) + \operatorname{rank}(B) - n \le \operatorname{rank}(AB) \le \min\{\operatorname{rank}(A), \operatorname{rank}(B)\}`,
      note: String.raw`For $A \in M_{m \times n}$ and $B \in M_{n \times p}$. Immediately gives $\operatorname{rank}(A) + \operatorname{rank}(B) \le n$ when $AB = 0$.`,
    },
    {
      title: 'Matrix Determinant Lemma & Sylvester Determinant Identity',
      formula: String.raw`\det(I_m + AB) = \det(I_n + BA), \qquad \det(I_n + uv^T) = 1 + v^T u`,
      note: String.raw`Turns $n\times n$ rank-1 updates like $aI_n + bJ_n$ into instant 1-line determinant evaluations.`,
    },
    {
      title: 'Cyclic Invariance of Trace (Sifat Siklik Trace)',
      formula: String.raw`\operatorname{tr}(AB) = \operatorname{tr}(BA), \qquad \operatorname{tr}(P^{-1}AP) = \operatorname{tr}(A) = \sum_{i=1}^n \lambda_i`,
      note: 'Kills commutator equations $AB - BA = cI$ over fields of characteristic $0$.',
    },
    {
      title: 'Cayley–Hamilton & Minimal Polynomial',
      formula: String.raw`p_A(A) = 0, \qquad m_A(x) \mid p_A(x)`,
      note: String.raw`A matrix over $F$ is diagonalizable over $F$ iff $m_A(x)$ splits into distinct linear factors over $F$.`,
    },
    {
      title: 'Real Spectral Theorem (Teorema Spektral)',
      formula: String.raw`A = A^T \in M_n(\mathbb{R}) \implies A = Q \Lambda Q^T \quad (Q^T Q = I_n,\ \Lambda \text{ real diagonal})`,
      note: 'All eigenvalues of a real symmetric (or complex Hermitian) matrix are real, and eigenspaces are orthogonal.',
    },
  ],
  traps: [
    {
      title: 'Assuming every matrix is diagonalizable',
      misconception: 'Checking only that eigenvalues exist over C and writing A = P D P^{-1}.',
      counterexample: String.raw`$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ has repeated eigenvalue $0$ but is NOT diagonalizable.`,
    },
    {
      title: 'Canceling matrices like scalars',
      misconception: 'Assuming AB = AC and A != 0 implies B = C, or AB = 0 implies BA = 0.',
      counterexample: String.raw`Zero divisors exist in $M_n(\mathbb{R})$ whenever $n \ge 2$; you can only cancel $A$ if $\det(A) \neq 0$.`,
    },
    {
      title: 'Forgetting eigenvalues can be complex for real matrices',
      misconception: 'Assuming a real matrix A must have at least one real eigenvalue.',
      counterexample: String.raw`A 90-degree rotation $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ has eigenvalues $\pm i \notin \mathbb{R}$ when $n$ is even.`,
    },
    {
      title: 'Equating characteristic polynomial with similarity',
      misconception: 'Concluding two matrices with the same characteristic polynomial are similar.',
      counterexample: String.raw`$0_2$ and $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ both have characteristic polynomial $\lambda^2$ but different ranks.`,
    },
  ],
  problems: [
    {
      id: 'la-p1',
      topicId: 'linear-algebra',
      title: 'The Commutator Trace Obstruction',
      titleId: 'Mustahilnya AB - BA = I pada Matriks Real/Kompleks',
      tier: 1,
      sourceTag: 'ONMIPA Wilayah Classic / Core Lemma',
      tags: ['Trace', 'Commutator'],
      statement: String.raw`Let $A, B \in M_n(\mathbb{R})$ (or $M_n(\mathbb{C})$) with $n \ge 1$. Prove that it is impossible to have
$$AB - BA = I_n.$$
More generally, if $AB - BA = A$, prove that $A$ must be nilpotent (i.e., $A^k = 0$ for some positive integer $k$).`,
      hint: String.raw`For the first part, apply the trace $\operatorname{tr}(\cdot)$ to both sides. For the second part, compute $\operatorname{tr}(A^k)$ by rewriting $A^k$ using $A = AB - BA$.`,
      solution: String.raw`**Part 1:** Taking the trace of both sides and using linearity and cyclic invariance $\operatorname{tr}(AB) = \operatorname{tr}(BA)$, we obtain:
$$\operatorname{tr}(AB - BA) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0.$$
On the other hand, $\operatorname{tr}(I_n) = n \ge 1$. Since $0 \neq n$ in $\mathbb{R}$ (or $\mathbb{C}$), no such matrices $A, B$ exist.

**Part 2:** Suppose $AB - BA = A$. We claim that $A^k B - B A^k = k A^k$ for every integer $k \ge 1$.
- Base case $k = 1$: $AB - BA = A$ holds by assumption.
- Inductive step: Assume $A^k B - B A^k = k A^k$. Using the identity $A^{k+1}B - BA^{k+1} = A(A^k B - BA^k) + (AB - BA)A^k$:
$$A^{k+1}B - BA^{k+1} = A(kA^k) + A \cdot A^k = (k+1)A^{k+1}.$$
Taking the trace of $A^k B - B A^k = k A^k$ yields $0 = k \operatorname{tr}(A^k)$, hence $\operatorname{tr}(A^k) = 0$ for all $k \ge 1$.

Over $\mathbb{C}$, let $\lambda_1, \dots, \lambda_n$ be the eigenvalues of $A$ (with multiplicity). Then $\sum_{i=1}^n \lambda_i^k = \operatorname{tr}(A^k) = 0$ for all $k \ge 1$. By Newton's identities (or noting that the coefficients of the characteristic polynomial $p_A(x) = x^n + c_1 x^{n-1} + \dots + c_n$ are determined recursively from power sums $s_k = \sum \lambda_i^k = 0$), we get $c_1 = c_2 = \dots = c_n = 0$. Thus $p_A(x) = x^n$, and by Cayley–Hamilton, $A^n = 0$.`,
      takeaway: String.raw`Whenever a matrix equation contains $AB - BA$, take $\operatorname{tr}(\cdot)$ immediately. Remembering $\operatorname{tr}(A^k) = 0$ for $1 \le k \le n \implies A$ nilpotent (over characteristic $0$) wins countless ONMIPA/SEEMOUS proofs.`,
    },
    {
      id: 'la-p2',
      topicId: 'linear-algebra',
      title: 'Rank Equals Trace for Idempotent Matrices',
      titleId: 'Rank Sama Dengan Trace untuk Matriks Idempoten',
      tier: 1,
      sourceTag: 'ONMIPA Kampus / Wilayah Archetype',
      tags: ['Idempotent', 'Diagonalization', 'Rank'],
      statement: String.raw`Let $A \in M_n(\mathbb{R})$ satisfy $A^2 = A$ (an idempotent matrix / matriks idempoten).
1. Prove that $A$ is diagonalizable over $\mathbb{R}$.
2. Prove that $\operatorname{rank}(A) = \operatorname{tr}(A)$.`,
      hint: String.raw`Show that $\mathbb{R}^n = \operatorname{im}(A) \oplus \ker(A)$ using $v = Av + (v - Av)$, or examine the minimal polynomial dividing $x(x-1)$.`,
      solution: String.raw`**Method 1 (Direct Sum Decomposition — completely elementary):**
For every vector $v \in \mathbb{R}^n$, write
$$v = Av + (v - Av).$$
Notice that $Av \in \operatorname{im}(A)$, while
$$A(v - Av) = Av - A^2 v = Av - Av = 0 \implies v - Av \in \ker(A).$$
Furthermore, if $w \in \operatorname{im}(A) \cap \ker(A)$, then $w = Ax$ for some $x$ and $Aw = 0$. Thus $w = Ax = A^2 x = A(Ax) = Aw = 0$.
Hence $\mathbb{R}^n = \operatorname{im}(A) \oplus \ker(A)$.

Let $\{v_1, \dots, v_r\}$ be a basis of $\operatorname{im}(A)$ (where $r = \operatorname{rank}(A)$) and $\{u_1, \dots, u_{n-r}\}$ be a basis of $\ker(A)$. For each $v_i = A x_i$, we have $Av_i = A^2 x_i = A x_i = v_i$, and $Au_j = 0$.
Thus $B = \{v_1, \dots, v_r, u_1, \dots, u_{n-r}\}$ is a basis of eigenvectors of $A$! In this basis, $A$ is represented by the diagonal matrix
$$D = \operatorname{diag}(\underbrace{1, \dots, 1}_{r}, \underbrace{0, \dots, 0}_{n-r}),$$
so $A$ is diagonalizable. Since trace is similarity-invariant:
$$\operatorname{tr}(A) = \operatorname{tr}(D) = r = \operatorname{rank}(A).$$

**Method 2 (Minimal Polynomial):** $A^2 - A = 0$ means the minimal polynomial $m_A(x)$ divides $x(x-1)$, which splits into distinct linear factors over $\mathbb{R}$, so $A$ is diagonalizable with eigenvalues only in $\{0, 1\}$. The number of $1$s equals both $\operatorname{rank}(A)$ and $\operatorname{tr}(A)$.`,
      takeaway: String.raw`The decomposition $v = Av + (v - Av)$ is the fastest proof that any idempotent operator splits the space into $1$-eigenspace $\oplus$ $0$-eigenspace.`,
    },
    {
      id: 'la-p3',
      topicId: 'linear-algebra',
      title: 'Rank-1 Update & All-Ones Determinant',
      titleId: 'Determinan Matriks aI_n + bJ_n dan Lema Determinan',
      tier: 2,
      sourceTag: 'VTRMC / ONMIPA Nasional',
      tags: ['Determinant', 'Rank-1', 'Eigenvalues'],
      statement: String.raw`1. For column vectors $u, v \in \mathbb{R}^n$, prove the Matrix Determinant Lemma:
$$\det(I_n + u v^T) = 1 + v^T u.$$
2. Use this (or eigenvalues) to compute $\det(A)$ for the $n \times n$ matrix $A$ having $a$ on the diagonal and $b$ on every off-diagonal entry ($a \neq b$).`,
      hint: String.raw`For Part 1, apply a block matrix identity to $\begin{pmatrix} I_n & u \\ -v^T & 1 \end{pmatrix}$ in two ways (Schur complement), or analyze the eigenvalues of $uv^T$.`,
      solution: String.raw`**Part 1:** Consider the $(n+1) \times (n+1)$ block matrix
$$M = \begin{pmatrix} I_n & u \\ -v^T & 1 \end{pmatrix}.$$
Eliminating $-v^T$ via row operation $R_{n+1} \leftarrow R_{n+1} + v^T R_{1..n}$ (which preserves determinant) gives
$$\det(M) = \det \begin{pmatrix} I_n & u \\ 0 & 1 + v^T u \end{pmatrix} = 1 + v^T u.$$
Instead, eliminating $u$ via column operation $C_{1..n} \leftarrow C_{1..n} + u \cdot C_{n+1}$? Wait — do row operation $R_{1..n} \leftarrow R_{1..n} - u R_{n+1}$:
$$\det(M) = \det \begin{pmatrix} I_n + u v^T & 0 \\ -v^T & 1 \end{pmatrix} = \det(I_n + u v^T).$$
Equating the two expressions gives $\det(I_n + u v^T) = 1 + v^T u$.

**Part 2:** Let $\mathbf{1} = (1, 1, \dots, 1)^T \in \mathbb{R}^n$, so $J_n = \mathbf{1}\mathbf{1}^T$ is the all-ones matrix and
$$A = (a - b) I_n + b \mathbf{1}\mathbf{1}^T.$$
Since $a \neq b$, factor out $(a - b)^n$:
$$\det(A) = (a - b)^n \det\left(I_n + \frac{b}{a-b}\mathbf{1}\mathbf{1}^T\right) = (a - b)^n \left(1 + \frac{b}{a-b}(\mathbf{1}^T \mathbf{1})\right).$$
Because $\mathbf{1}^T \mathbf{1} = n$, this simplifies to
$$\det(A) = (a - b)^n \left(1 + \frac{nb}{a - b}\right) = (a - b)^{n-1}\bigl(a + (n-1)b\bigr).$$
*(Note: By continuity in $a, b$, this formula still holds even when $a = b$!)*`,
      takeaway: String.raw`Any matrix of the form $D + uv^T$ (diagonal plus rank-1) can be solved in two lines with the Matrix Determinant Lemma, avoiding messy $n \times n$ induction.`,
    },
    {
      id: 'la-p4',
      topicId: 'linear-algebra',
      title: 'Nilpotent Matrices & Invertibility of I + A',
      titleId: 'Matriks Nilpoten dan Keterbalikan I + A',
      tier: 2,
      sourceTag: 'SEEMOUS / ONMIPA Nasional',
      tags: ['Nilpotent', 'Minimal Polynomial', 'Determinant'],
      statement: String.raw`Suppose $A \in M_n(\mathbb{C})$ satisfies $A^k = 0$ for some positive integer $k$.
1. Prove that $A^n = 0$ (even if $k > n$).
2. Prove that $\det(I_n + A) = 1$.`,
      hint: String.raw`For Part 1, check the chain of subspaces $\ker(A) \subseteq \ker(A^2) \subseteq \dots$, or find the eigenvalues of $A$ over $\mathbb{C}$. For Part 2, triangularize $A$ over $\mathbb{C}$ (Schur's Theorem) or compute eigenvalues of $I_n + A$.`,
      solution: String.raw`**Part 1:** Let $\lambda \in \mathbb{C}$ be any eigenvalue of $A$ with eigenvector $v \neq 0$. Then $0 = A^k v = \lambda^k v$, forcing $\lambda = 0$.
Hence every root of the characteristic polynomial $p_A(x) = \det(xI_n - A)$ over $\mathbb{C}$ is $0$, which means
$$p_A(x) = x^n.$$
By the Cayley–Hamilton Theorem, $p_A(A) = A^n = 0$.

*(Alternative field-free proof via kernels: consider $0 \subsetneq \ker(A) \subseteq \ker(A^2) \subseteq \dots$. If $\ker(A^m) = \ker(A^{m+1})$ at some step, then by induction $\ker(A^m) = \ker(A^{m+j})$ for all $j \ge 1$. Since $\dim \mathbb{C}^n = n$ and dimension strictly increases by at least $1$ until stabilizing, stabilization must occur by $m \le n$, so $\ker(A^n) = \ker(A^k) = \mathbb{C}^n$.)*

**Part 2:** Since all eigenvalues of $A$ over $\mathbb{C}$ are $0$, the eigenvalues of $I_n + A$ (counting algebraic multiplicity, since $p_{I+A}(x) = p_A(x-1) = (x-1)^n$) are all equal to $1$.
Because the determinant of a matrix over $\mathbb{C}$ is the product of its eigenvalues with multiplicity,
$$\det(I_n + A) = \prod_{i=1}^n 1 = 1.$$`,
      takeaway: String.raw`Over $\mathbb{C}$, $p_{I+A}(x) = p_A(x-1)$ instantly maps eigenvalues $\lambda_i$ of $A$ to $1 + \lambda_i$ of $I + A$. Also remember the explicit inverse $(I+A)^{-1} = \sum_{j=0}^{n-1} (-1)^j A^j$.`,
    },
    {
      id: 'la-p5',
      topicId: 'linear-algebra',
      title: 'Rank Bounds for Anticommuting or Zero-Product Matrices',
      titleId: 'Batas Rank pada Matriks dengan AB = 0 atau AB + BA = 0',
      tier: 3,
      sourceTag: 'SEEMOUS / Putnam Style',
      tags: ['Sylvester Rank', 'Nullspace', 'Trace'],
      statement: String.raw`1. Let $A, B \in M_n(\mathbb{R})$ satisfy $AB = 0$. Prove that $\operatorname{rank}(A) + \operatorname{rank}(B) \le n$.
2. Suppose $A, B \in M_n(\mathbb{R})$ satisfy $A^2 = I_n$, $B^2 = I_n$, and $AB + BA = 0$. Prove that $n$ must be even.`,
      hint: String.raw`For Part 1, observe that $\operatorname{im}(B) \subseteq \ker(A)$ and apply Rank–Nullity. For Part 2, rewrite $AB = -BA$ as $A^{-1} B A = -B$ and take determinants or traces!`,
      solution: String.raw`**Part 1:** Since $AB = 0$, for every $x \in \mathbb{R}^n$ we have $A(Bx) = 0$, so $Bx \in \ker(A)$. This means
$$\operatorname{im}(B) \subseteq \ker(A) \implies \operatorname{rank}(B) = \dim(\operatorname{im}(B)) \le \dim(\ker(A)) = \operatorname{nullity}(A).$$
By the Rank–Nullity Theorem, $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, hence
$$\operatorname{rank}(A) + \operatorname{rank}(B) \le \operatorname{rank}(A) + \operatorname{nullity}(A) = n.$$

**Part 2:** Since $A^2 = I_n$, $A$ is invertible with $A^{-1} = A$. From $AB = -BA$, multiplying on the left by $A^{-1} = A$ yields
$$A B A = -B \implies A B A^{-1} = -B.$$
Take the determinant of both sides:
$$\det(B) = \det(A B A^{-1}) = \det(-B) = (-1)^n \det(B).$$
Since $B^2 = I_n$, we know $\det(B)^2 = \det(I_n) = 1$, so $\det(B) = \pm 1 \neq 0$. Dividing by $\det(B)$ gives
$$1 = (-1)^n \implies n \text{ is even.}$$`,
      takeaway: String.raw`Anticommuting relations $AB = -BA$ with $A$ invertible mean $B$ and $-B$ are similar ($A B A^{-1} = -B$), forcing symmetric eigenvalue pairs $\{\lambda, -\lambda\}$ and $\det(B) = (-1)^n \det(B)$.`,
    },
    {
      id: 'la-p6',
      topicId: 'linear-algebra',
      title: 'Divisibility of Dimension from Matrix Quadratic Relation',
      titleId: 'Keterbagian Dimensi 3 | n dari A^2 + B^2 = AB',
      tier: 3,
      sourceTag: 'Putnam 1991 / IMC Classic',
      tags: ['Complexification', 'Determinant', 'Conjugation'],
      statement: String.raw`Let $A, B \in M_n(\mathbb{R})$ be real $n \times n$ matrices such that
$$A^2 + B^2 = AB.$$
Prove that if $AB - BA$ is invertible, then $3$ divides $n$.`,
      hint: String.raw`Factor $A^2 - AB + B^2$ over $\mathbb{C}$ using $\omega = e^{2\pi i/3}$! Compute $(A + \omega B)(A + \omega^2 B)$ carefully — watch out for the non-zero commutator $AB - BA$.`,
      solution: String.raw`Let $\omega = e^{2\pi i / 3} = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$, so $\omega^2 + \omega + 1 = 0$ and $\overline{\omega} = \omega^2$.
Expand the product $(A + \omega B)(A + \omega^2 B)$ over $M_n(\mathbb{C})$:
$$(A + \omega B)(A + \omega^2 B) = A^2 + \omega^2 AB + \omega BA + \omega^3 B^2.$$
Since $\omega^3 = 1$ and $A^2 + B^2 = AB$, we substitute $A^2 + B^2 = AB$ and $\omega^2 = -1 - \omega$:
$$(A + \omega B)(A + \omega^2 B) = AB + (-1 - \omega) AB + \omega BA = \omega(BA - AB) = -\omega(AB - BA).$$
Now take determinants on both sides:
$$\det(A + \omega B)\det(A + \omega^2 B) = (-\omega)^n \det(AB - BA).$$
Because $A$ and $B$ have **real** entries, $\overline{A + \omega B} = A + \overline{\omega} B = A + \omega^2 B$, hence
$$\det(A + \omega^2 B) = \overline{\det(A + \omega B)}.$$
Let $z = \det(A + \omega B) \in \mathbb{C}$. Then the left-hand side is $z \overline{z} = |z|^2 \ge 0$, a non-negative real number!
On the right-hand side, $AB - BA$ is real and invertible, so $d = \det(AB - BA) \in \mathbb{R} \setminus \{0\}$.
Wait: let's check the sign carefully! Since $|z|^2 > 0$ (as $d \neq 0$), we have:
$$|z|^2 = (-1)^n \omega^n \cdot d.$$
Since $|z|^2$ and $d$ are nonzero **real** numbers, their ratio $\frac{|z|^2}{d} = (-1)^n \omega^n$ must be **real**!
When is $(-1)^n \omega^n$ real? Since $\omega^n = e^{2\pi i n / 3}$ is real if and only if $3 \mid n$ (otherwise its imaginary part is $\pm \frac{\sqrt{3}}{2} \neq 0$), we conclude that
$$3 \mid n.$$
*(Bonus: since $|z|^2 > 0$ and $\omega^n = 1$ when $3 \mid n$, $(-1)^n d > 0$.)*`,
      takeaway: String.raw`Complexifying real matrices ($A + \omega B$ with conjugate $A + \omega^2 B$) turns real quadratic relations into $|z|^2 = \text{phase} \cdot \det(\text{commutator})$, forcing the complex phase to be real.`,
    },
  ],
  nextPractice: [
    { label: 'Prasolov — Problems and Theorems in Linear Algebra', detail: 'Ch. 1 (Determinants) & Ch. 3 (Eigenvalues/Traces)' },
    { label: 'SEEMOUS Past Papers', detail: '2017 P1, 2019 P1, 2022 P2 (Linear Algebra proof drills)' },
    { label: 'Putnam Archive (A1–B2)', detail: 'Putnam 1991 A2, 2004 B2, 2016 A4' },
  ],
};
