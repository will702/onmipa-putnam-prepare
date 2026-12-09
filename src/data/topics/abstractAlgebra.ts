import type { TopicModule } from '../../types';

export const ABSTRACT_ALGEBRA_MODULE: TopicModule = {
  id: 'abstract-algebra',
  nameEn: 'Abstract Algebra',
  nameId: 'Struktur Aljabar',
  examWeight: 'High Differentiator (~20% of ONMIPA)',
  description:
    'The subject that separates Wilayah qualifiers from Nasional medalists: groups, normal subgroups, homomorphisms, Sylow counting, ideals, finite fields, and polynomial irreducibility.',
  syllabus: [
    { id: 'aa-1', en: 'Groups, cyclic groups, element orders, and dihedral/symmetric groups', idLabel: 'Grup, grup siklik, orde elemen, D_n & S_n', priority: 'high' },
    { id: 'aa-2', en: 'Subgroups, cosets, and Lagrange’s Theorem', idLabel: 'Subgrup, koset & Teorema Lagrange', priority: 'high' },
    { id: 'aa-3', en: 'Normal subgroups, quotient groups, and the Isomorphism Theorems', idLabel: 'Subgrup normal, grup faktor & Teorema Isomorfisma', priority: 'high' },
    { id: 'aa-4', en: 'Group actions, Orbit–Stabilizer Theorem, and Class Equation', idLabel: 'Aksi grup, Teorema Orbit–Stabilizer & Persamaan Kelas', priority: 'medium' },
    { id: 'aa-5', en: 'Sylow Theorems & classification of small finite groups (pq, p^2)', idLabel: 'Teorema Sylow & klasifikasi grup berhingga kecil', priority: 'high' },
    { id: 'aa-6', en: 'Rings, subrings, zero divisors, units, nilpotent & idempotent elements', idLabel: 'Ring, pembagi nol, unit, elemen nilpoten & idempoten', priority: 'high' },
    { id: 'aa-7', en: 'Ideals, prime & maximal ideals, and quotient rings R/I', idLabel: 'Ideal, ideal prima, ideal maksimal & ring faktor', priority: 'high' },
    { id: 'aa-8', en: 'Integral domains, fields, and characteristic of a ring', idLabel: 'Daerah integral, lapangan (field) & karakteristik', priority: 'high' },
    { id: 'aa-9', en: 'Polynomial rings F[x], Euclidean division, PID/UFD basics', idLabel: 'Ring polinomial F[x], PID & UFD', priority: 'medium' },
    { id: 'aa-10', en: 'Irreducibility tests: Rational Root, mod p reduction, Eisenstein', idLabel: 'Uji ketakreduksian: Akar Rasional, mod p & Eisenstein', priority: 'high' },
  ],
  theorems: [
    {
      title: 'Lagrange & Element Order Divisibility',
      formula: String.raw`|H| \mid |G|, \qquad \operatorname{ord}(g) \mid |G|, \qquad g^{|G|} = e`,
      note: 'Watch out: the converse of Lagrange fails in general (e.g., $A_4$ has order $12$ and no subgroup of order $6$).',
    },
    {
      title: 'First Isomorphism Theorem (Groups & Rings)',
      formula: String.raw`G / \ker\varphi \cong \operatorname{im}\varphi, \qquad R / \ker\psi \cong \operatorname{im}\psi`,
      note: String.raw`To prove $A / B \cong C$, almost always build a surjective homomorphism $A \to C$ whose kernel is $B$ — never construct coset maps blindly.`,
    },
    {
      title: 'Orbit–Stabilizer & Class Equation',
      formula: String.raw`|G| = |\operatorname{Orb}(x)|\cdot |\operatorname{Stab}(x)|, \qquad |G| = |Z(G)| + \sum_{i} [G : C_G(x_i)]`,
      note: String.raw`Proves every finite $p$-group ($|G|=p^k, k\ge 1$) has a nontrivial center $Z(G) \neq \{e\}$.`,
    },
    {
      title: 'Sylow Theorems (Teorema Sylow)',
      formula: String.raw`n_p \equiv 1 \pmod p, \qquad n_p \mid m \quad (|G| = p^k m,\ p \nmid m)`,
      note: 'If $n_p = 1$, the unique Sylow $p$-subgroup is normal in $G$.',
    },
    {
      title: 'Prime vs. Maximal Ideals in Commutative Rings with 1',
      formula: String.raw`P \text{ prime} \iff R/P \text{ integral domain}, \qquad M \text{ maximal} \iff R/M \text{ field}`,
      note: String.raw`In a PID (such as $\mathbb{Z}$ or $F[x]$), every nonzero prime ideal is maximal, and $F[x]/(p(x))$ is a field iff $p(x)$ is irreducible.`,
    },
    {
      title: 'Eisenstein’s Irreducibility Criterion',
      formula: String.raw`p \nmid a_n,\quad p \mid a_i \ (i < n),\quad p^2 \nmid a_0 \implies f(x) \text{ irreducible over } \mathbb{Q}`,
      note: 'If it does not apply directly to $f(x)$, test $f(x + 1)$, $f(x - 1)$, or $x^n f(1/x)$.',
    },
  ],
  traps: [
    {
      title: 'Assuming the converse of Lagrange’s Theorem holds',
      misconception: 'Claiming that since 6 divides 12, A_4 must have a subgroup of order 6.',
      counterexample: String.raw`$A_4$ has order $12$ and NO subgroup of order $6$ (only $1, 2, 3, 4, 12$).`,
    },
    {
      title: 'Treating normality as transitive',
      misconception: 'Assuming H <| K and K <| G implies H <| G.',
      counterexample: String.raw`In $D_4$, $\langle s \rangle \trianglelefteq \{1, s, r^2, sr^2\} \trianglelefteq D_4$, yet $\langle s \rangle$ is not normal in $D_4$.`,
    },
    {
      title: 'Confusing irreducible elements and prime ideals in non-PIDs',
      misconception: 'Assuming every UFD is a PID, or every prime ideal is maximal.',
      counterexample: String.raw`In $\mathbb{Z}[x]$ (a UFD), $(x)$ is prime ($\mathbb{Z}[x]/(x) \cong \mathbb{Z}$) but NOT maximal, and $(2,x)$ is not principal.`,
    },
    {
      title: 'Missing degree-2 / degree-3 factors in irreducibility tests',
      misconception: 'Concluding f(x) in Q[x] is irreducible just because it has no rational roots.',
      counterexample: String.raw`$(x^2+1)(x^2+2) = x^4 + 3x^2 + 2$ has NO rational roots, yet is reducible over $\mathbb{Q}$! Checking no roots only works for $\deg f \le 3$.`,
    },
  ],
  problems: [
    {
      id: 'aa-p1',
      topicId: 'abstract-algebra',
      title: 'Exponent-2 Groups Are Abelian',
      titleId: 'Grup dengan g^2 = e Pasti Komutatif',
      tier: 1,
      sourceTag: 'ONMIPA Kampus / Wilayah Classic',
      tags: ['Group Theory', 'Abelian'],
      statement: String.raw`Let $G$ be a group with identity $e$ such that $g^2 = e$ for every $g \in G$.
1. Prove that $G$ is abelian.
2. If $G$ is finite, prove that $|G| = 2^k$ for some integer $k \ge 0$.`,
      hint: String.raw`For Part 1, note that $g^2 = e \iff g = g^{-1}$ for every element, including $ab$. For Part 2, suppose an odd prime $p$ divides $|G|$ and invoke Cauchy’s Theorem (or pair non-identity elements).`,
      solution: String.raw`**Part 1:** For any $x \in G$, $x^2 = e$ implies $x = x^{-1}$.
Let $a, b \in G$. Applying this property to $a$, $b$, and $ab$:
$$ab = (ab)^{-1} = b^{-1} a^{-1} = ba.$$
Hence $G$ is abelian.

**Part 2:** Suppose for contradiction that $|G|$ has an odd prime factor $p$. By Cauchy’s Theorem for abelian groups (or general groups), there exists an element $g \in G$ of order $p$.
However, $g^2 = e$ forces $\operatorname{ord}(g) \mid 2$, so $\operatorname{ord}(g) \in \{1, 2\}$, contradicting $\operatorname{ord}(g) = p \ge 3$.
Therefore, the only prime divisor of $|G|$ can be $2$, which means $|G| = 2^k$ for some integer $k \ge 0$.`,
      takeaway: String.raw`Whenever a hypothesis constrains powers ($g^2 = e$, $(ab)^2 = a^2 b^2$, $(xy)^2 = xy$), immediately expand $(ab)^{-1} = b^{-1}a^{-1}$ or compare $(ab)^n$ with $a^n b^n$.`,
    },
    {
      id: 'aa-p2',
      topicId: 'abstract-algebra',
      title: 'Index-2 Subgroups Are Always Normal',
      titleId: 'Subgrup Berindeks 2 Selalu Normal',
      tier: 1,
      sourceTag: 'ONMIPA Wilayah Archetype',
      tags: ['Normal Subgroup', 'Cosets'],
      statement: String.raw`Let $H$ be a subgroup of a group $G$ with index $[G : H] = 2$ (not necessarily finite!). Prove that $H$ is a normal subgroup of $G$ ($H \trianglelefteq G$), and deduce that $g^2 \in H$ for every $g \in G$.`,
      hint: String.raw`Partition $G$ into two left cosets ($H$ and $G \setminus H$) and also into two right cosets ($H$ and $G \setminus H$). Compare $gH$ and $Hg$ when $g \notin H$.`,
      solution: String.raw`Because $[G : H] = 2$, $G$ has exactly two left cosets of $H$, and since $H = eH$ is one of them, the other left coset must be its complement $G \setminus H$.
Similarly, $G$ has exactly two right cosets of $H$: $He = H$ and its complement $G \setminus H$.

Let $g \in G$ be arbitrary:
- If $g \in H$, then $gH = H = Hg$.
- If $g \notin H$, then $gH \neq H$, so $gH$ must equal the other left coset $G \setminus H$. Likewise, $Hg \neq H$, so $Hg = G \setminus H$.
In both cases, $gH = Hg$ for all $g \in G$, which proves $H \trianglelefteq G$.

Finally, since $H \trianglelefteq G$, the quotient group $G / H$ has order $[G : H] = 2$. For every $g \in G$, its coset $gH \in G/H$ satisfies $(gH)^2 = H$ by Lagrange’s Theorem on $G/H$, meaning $g^2 H = H$, i.e., $g^2 \in H$.`,
      takeaway: String.raw`Complements of cosets prove $[G:H] = 2 \implies H \trianglelefteq G$ even for infinite groups. Even stronger (for finite groups): if $[G:H] = p$ is the SMALLEST prime dividing $|G|$, then $H \trianglelefteq G$ (via action on left cosets!).`,
    },
    {
      id: 'aa-p3',
      topicId: 'abstract-algebra',
      title: 'Finite Integral Domains & Nilpotent Units',
      titleId: 'Daerah Integral Berhingga adalah Lapangan & Unit dari Nilpoten',
      tier: 2,
      sourceTag: 'Gallian / ONMIPA Nasional',
      tags: ['Rings', 'Integral Domain', 'Nilpotent'],
      statement: String.raw`1. Prove that every finite integral domain $D$ is a field.
2. Let $R$ be a ring with unity $1$. If $a \in R$ is nilpotent ($a^m = 0$ for some $m \ge 1$), prove that $1 - a$ is a unit in $R$.`,
      hint: String.raw`For Part 1, fix $a \in D \setminus \{0\}$ and consider the left-multiplication map $L_a: D \to D$ given by $L_a(x) = ax$. Show $L_a$ is injective, hence surjective by finiteness. For Part 2, mimic the geometric series!`,
      solution: String.raw`**Part 1:** Let $D$ be a finite integral domain (commutative ring with $1 \neq 0$ and no zero divisors). Fix any nonzero element $a \in D \setminus \{0\}$ and define $\varphi_a: D \to D$ by $\varphi_a(x) = ax$.
If $\varphi_a(x) = \varphi_a(y)$, then $ax = ay \implies a(x - y) = 0$. Since $D$ is an integral domain and $a \neq 0$, we must have $x - y = 0$, so $x = y$.
Thus $\varphi_a$ is injective. Because $D$ is a finite set, any injective map $D \to D$ is automatically surjective.
In particular, there exists $b \in D$ such that $\varphi_a(b) = ab = 1$. Since $D$ is commutative, $ba = 1$ as well, so every nonzero element has a multiplicative inverse — hence $D$ is a field.

**Part 2:** Suppose $a^m = 0$. Expand the telescoping product using the geometric sum $u = 1 + a + a^2 + \dots + a^{m-1}$:
$$(1 - a)(1 + a + a^2 + \dots + a^{m-1}) = 1 - a^m = 1 - 0 = 1,$$
and similarly $(1 + a + \dots + a^{m-1})(1 - a) = 1 - a^m = 1$ (since powers of $a$ commute with $1$ and each other, even if $R$ is non-commutative!).
Therefore $1 - a$ is a two-sided unit with inverse $(1 - a)^{-1} = \sum_{k=0}^{m-1} a^k$.`,
      takeaway: String.raw`On finite sets, "injective $\iff$ surjective" (Pigeonhole!) turns cancellation into invertibility. And $(1 - a)^{-1} = \sum_{k=0}^{m-1} a^k$ works in ANY ring with $1$, even non-commutative ones.`,
    },
    {
      id: 'aa-p4',
      topicId: 'abstract-algebra',
      title: 'Irreducibility of the p-th Cyclotomic Polynomial',
      titleId: 'Ketakreduksian Polinom Siklotomik ke-p via Geseran Eisenstein',
      tier: 2,
      sourceTag: 'ONMIPA Nasional / Classic Algebra',
      tags: ['Polynomials', 'Eisenstein', 'Irreducibility'],
      statement: String.raw`Let $p$ be a prime number. Prove that the $p$-th cyclotomic polynomial
$$\Phi_p(x) = \frac{x^p - 1}{x - 1} = x^{p-1} + x^{p-2} + \dots + x + 1$$
is irreducible over $\mathbb{Q}$.`,
      hint: String.raw`Eisenstein’s criterion fails directly on $\Phi_p(x)$ because all coefficients are $1$. Substitute $x = y + 1$ and examine the binomial coefficients $\binom{p}{k}$ modulo $p$!`,
      solution: String.raw`Notice that $\Phi_p(x)$ is irreducible over $\mathbb{Q}$ if and only if the shifted polynomial $g(y) = \Phi_p(y + 1)$ is irreducible over $\mathbb{Q}$ (since $x \mapsto y + 1$ is a ring automorphism of $\mathbb{Q}[x]$).
Compute $g(y)$:
$$g(y) = \frac{(y+1)^p - 1}{(y+1) - 1} = \frac{1}{y}\left(\sum_{k=0}^p \binom{p}{k} y^k - 1\right) = \sum_{k=1}^p \binom{p}{k} y^{k-1} = y^{p-1} + \binom{p}{p-1} y^{p-2} + \dots + \binom{p}{2} y + \binom{p}{1}.$$
Check Eisenstein’s Criterion for the prime $p$ on $g(y) \in \mathbb{Z}[y]$:
1. Leading coefficient is $\binom{p}{p} = 1$, which is not divisible by $p$.
2. For $1 \le k \le p-1$, $\binom{p}{k} = \frac{p!}{k!(p-k)!}$ has a factor of $p$ in the numerator and no factor of $p$ in $k!(p-k)!$ (as $p$ is prime and $1 \le k \le p-1$), so $p \mid \binom{p}{k}$ for all lower coefficients.
3. Constant term is $\binom{p}{1} = p$, so $p^2 \nmid p$.

By Eisenstein’s Criterion, $g(y)$ is irreducible over $\mathbb{Q}$, and therefore $\Phi_p(x)$ is irreducible over $\mathbb{Q}$.`,
      takeaway: String.raw`Whenever a polynomial in $\mathbb{Q}[x]$ has coefficients $1$ or avoids Eisenstein, always test $f(x+1)$ or $f(x-1)$ before giving up.`,
    },
    {
      id: 'aa-p5',
      topicId: 'abstract-algebra',
      title: 'Classifying Groups of Order pq (and Order 15)',
      titleId: 'Klasifikasi Grup Berorde pq via Teorema Sylow',
      tier: 3,
      sourceTag: 'ONMIPA Nasional / Sylow Classic',
      tags: ['Sylow Theorems', 'Cyclic Groups'],
      statement: String.raw`Let $p < q$ be primes such that $p \nmid (q - 1)$ (for example, $|G| = 15 = 3 \cdot 5$). Prove that every group $G$ of order $pq$ is cyclic (hence isomorphic to $\mathbb{Z}_{pq}$).`,
      hint: String.raw`Count the number of Sylow $p$-subgroups ($n_p$) and Sylow $q$-subgroups ($n_q$). Deduce both $n_p = 1$ and $n_q = 1$, so $P$ and $Q$ are both normal and intersect trivially.`,
      solution: String.raw`Let $n_p$ and $n_q$ be the numbers of Sylow $p$-subgroups and Sylow $q$-subgroups of $G$, respectively.
By Sylow’s Third Theorem:
- $n_q \equiv 1 \pmod q$ and $n_q \mid p$. Since $p < q$ and $p$ is prime, the divisors of $p$ are $1$ and $p$. As $p \not\equiv 1 \pmod q$ (because $1 < p < q$), we must have $n_q = 1$.
- $n_p \equiv 1 \pmod p$ and $n_p \mid q$. The divisors of $q$ are $1$ and $q$. Since $p \nmid (q - 1)$, we have $q \not\equiv 1 \pmod p$, forcing $n_p = 1$.

Let $P$ be the unique Sylow $p$-subgroup ($|P| = p$) and $Q$ be the unique Sylow $q$-subgroup ($|Q| = q$). Because uniqueness implies normality, both $P \trianglelefteq G$ and $Q \trianglelefteq G$.
Since $\gcd(|P|, |Q|) = \gcd(p, q) = 1$, Lagrange’s Theorem implies $P \cap Q = \{e\}$.
Now let $x \in P$ ($x \neq e$, so $\operatorname{ord}(x) = p$) and $y \in Q$ ($y \neq e$, so $\operatorname{ord}(y) = q$). Consider the commutator $xyx^{-1}y^{-1}$:
- Since $Q \trianglelefteq G$, $x y x^{-1} \in Q$, so $(xyx^{-1})y^{-1} \in Q$.
- Since $P \trianglelefteq G$, $y x^{-1} y^{-1} \in P$, so $x(yx^{-1}y^{-1}) \in P$.
Hence $xyx^{-1}y^{-1} \in P \cap Q = \{e\}$, which gives $xy = yx$.
Because $x$ and $y$ commute and $\gcd(\operatorname{ord}(x), \operatorname{ord}(y)) = \gcd(p,q) = 1$, the element $xy$ has order $pq = |G|$.
Therefore $G = \langle xy \rangle$ is cyclic.`,
      takeaway: String.raw`If $P, Q \trianglelefteq G$ and $P \cap Q = \{e\}$, elements of $P$ and $Q$ ALWAYS commute (proved via $xyx^{-1}y^{-1} \in P \cap Q = \{e\}$), yielding $G \cong P \times Q$.`,
    },
    {
      id: 'aa-p6',
      topicId: 'abstract-algebra',
      title: 'Every Group of Order p² Is Abelian',
      titleId: 'Setiap Grup Berorde p^2 Pasti Komutatif',
      tier: 3,
      sourceTag: 'ONMIPA Nasional / IMC Classic',
      tags: ['Class Equation', 'Center', 'p-Group'],
      statement: String.raw`Let $p$ be a prime and let $G$ be a group of order $p^2$.
1. Using the Class Equation, prove that the center $Z(G)$ is nontrivial ($|Z(G)| > 1$).
2. Prove that if $G / Z(G)$ is cyclic, then $G$ is abelian. Deduce that every group of order $p^2$ is abelian.`,
      hint: String.raw`In the Class Equation $|G| = |Z(G)| + \sum [G : C_G(x_i)]$, each non-central index $[G : C_G(x_i)]$ is a divisor of $p^2$ greater than $1$, so $p$ divides it. For Part 2, write $G/Z(G) = \langle g Z(G) \rangle$ so every element has the form $g^k z$.`,
      solution: String.raw`**Part 1:** Consider the conjugation action of $G$ on itself. The Class Equation states
$$|G| = |Z(G)| + \sum_{i=1}^r [G : C_G(x_i)],$$
where $x_1, \dots, x_r$ are representatives of the non-singleton conjugacy classes ($x_i \notin Z(G)$).
For each $i$, $C_G(x_i)$ is a proper subgroup of $G$, so $[G : C_G(x_i)] > 1$ and divides $|G| = p^2$. Thus $p \mid [G : C_G(x_i)]$ for every $i$.
Since $p \mid |G|$ and $p$ divides every term in the sum, $p \mid |Z(G)|$. Because $e \in Z(G)$, $|Z(G)| \ge 1$, so $|Z(G)| \in \{p, p^2\}$, proving $Z(G) \neq \{e\}$.

**Part 2 ($G/Z(G)$ cyclic lemma):** Suppose $G/Z(G) = \langle g Z(G) \rangle$ is cyclic. Then every element $a \in G$ lies in some coset $g^m Z(G)$, so $a = g^m z_1$ for some $m \in \mathbb{Z}$ and $z_1 \in Z(G)$. Similarly, any $b \in G$ can be written $b = g^n z_2$ with $z_2 \in Z(G)$.
Because $z_1, z_2 \in Z(G)$ commute with all elements of $G$, and powers of $g$ commute with each other:
$$ab = (g^m z_1)(g^n z_2) = g^m g^n z_1 z_2 = g^{m+n} z_2 z_1 = g^n g^m z_2 z_1 = (g^n z_2)(g^m z_1) = ba.$$
Hence $G$ is abelian!

**Conclusion for $|G| = p^2$:** From Part 1, $|Z(G)| = p$ or $p^2$.
- If $|Z(G)| = p^2$, then $Z(G) = G$, so $G$ is abelian.
- If $|Z(G)| = p$, then $|G / Z(G)| = p^2 / p = p$, which is prime — hence $G / Z(G)$ is cyclic! By the lemma above, $G$ must be abelian (which actually forces $|Z(G)| = p^2$, ruling out $|Z(G)| = p$).`,
      takeaway: String.raw`The "$G/Z(G)$ cyclic $\implies G$ abelian" lemma is a top-5 Abstract Algebra weapon — remember it immediately whenever you know $[G : Z(G)]$ is prime or $1$.`,
    },
  ],
  nextPractice: [
    { label: 'Gallian — Contemporary Abstract Algebra', detail: 'Ch. 9 (Normal Subgroups), Ch. 14 (Ideals), Ch. 17 (Polynomials), Ch. 24 (Sylow)' },
    { label: 'ONMIPA Nasional (Mathcyber1997)', detail: 'Struktur Aljabar sets from 2016–2024' },
    { label: 'Putnam Archive', detail: 'Putnam 2019 A1, 2007 B2, 2001 A1' },
  ],
};
