# Metric and convex geometry

This chapter collects the metric and convex geometry used in the part on Euclidean tensor geometry: metric spaces and geodesics, metric trees and tripods, CAT(0) spaces, Gaussian mean width, and the Ptolemy inequality with Euclidean embeddability. The main results are: metric trees are CAT(0) spaces (Theorem 3.6); the mean width of a finite planar set is half the perimeter of its convex hull (Proposition 4.5); a tripod together with its center does not embed isometrically in any Euclidean space (Examples 2.6 and 5.7). The chapter uses only elementary analysis and probability and does not depend on earlier chapters.

## Metric spaces and geodesics

This section defines metrics, geodesics and midpoints, and gives the parallelogram identity for midpoints in Hilbert space.

**Definition 1.1 (metric and pseudometric).** A pseudometric on a set $X$ is a function $d:X\times X\to[0,\infty)$ with $d(x,x)=0$, $d(x,y)=d(y,x)$ and the triangle inequality $d(x,z)\le d(x,y)+d(y,z)$. If moreover $d(x,y)=0$ implies $x=y$, then $d$ is a metric and $(X,d)$ is a metric space. A pseudometric on a finite set is written $d_{ij}=d(i,j)$.

**Definition 1.2 (geodesic).** A geodesic from $x$ to $y$ in a metric space $X$ is a map $c:[0,\ell]\to X$ with $c(0)=x$, $c(\ell)=y$ and $d(c(s),c(t))=|s-t|$ for all $s,t$; then $\ell=d(x,y)$. Its image is a geodesic segment, written $[x,y]$. If any two points are joined by a geodesic, $X$ is a geodesic space; if this geodesic is unique, $X$ is uniquely geodesic. A point $m$ of $[x,y]$ with $d(x,m)=d(m,y)=d(x,y)/2$ is a midpoint.

**Example 1.3.** In a real Hilbert space $K$ the straight segment $t\mapsto x+t(y-x)/‖y-x‖$ is a geodesic. $K$ is uniquely geodesic: if $d(x,z)+d(z,y)=d(x,y)$, then $‖u‖+‖v‖=‖u+v‖$ with $u=z-x$ and $v=y-z$; squaring gives $⟨u,v⟩=‖u‖‖v‖$, and by the equality case of the Cauchy–Schwarz inequality $u,v$ point the same way, so $z$ lies on the straight segment.

**Lemma 1.4 (Apollonius identity).** In a real Hilbert space let $m=(y+z)/2$. Then for every $x$,

$$‖x-m‖^2=\frac{1}{2}‖x-y‖^2+\frac{1}{2}‖x-z‖^2-\frac{1}{4}‖y-z‖^2.$$

*Proof.* Put $a=x-y$ and $b=x-z$. Then $x-m=(a+b)/2$ and $y-z=b-a$. Both sides equal $(‖a‖^2+‖b‖^2+2⟨a,b⟩)/4$. ∎

**Example 1.5 (metric graph).** Give each edge of a finite connected graph a positive length, regard each edge as a segment of that length, and let the distance between two points be the infimum of the lengths of paths joining them. The resulting space is a geodesic space.

**Example 1.6.** In $\mathbb{R}^2$ take $x=(0,0)$, $y=(2,0)$, $z=(0,2)$, so $m=(1,1)$. The left side is $‖x-m‖^2=2$; the right side is $\frac{1}{2}\cdot4+\frac{1}{2}\cdot4-\frac{1}{4}\cdot8=2$, and Lemma 1.4 holds with equality. On the cycle of length 4 (Example 1.5, four edges of unit length forming a square), take two antipodal points $y,z$; then $d(y,z)=2$ and both half-circles joining them are geodesics, so this metric graph is not uniquely geodesic.

## Metric trees and tripods

This section defines tree pseudometrics on finite sets and general metric trees, and shows that the simplest metric tree, the tripod, does not fit in a Euclidean space.

**Definition 2.1 (tree pseudometric).** Let $V$ be a finite set and $T$ a finite tree whose edges have nonnegative lengths. If a map $\psi:V\to T$ makes $d(i,j)$ equal to the length of the unique path between $\psi(i)$ and $\psi(j)$, then $d$ is a tree pseudometric on $V$. Points of $\psi(V)$ may be interior vertices and may coincide. The smallest subtree spanned by $\psi(V)$ is the spanning subtree of $V$.

**Theorem 2.2 (four-point condition).** A pseudometric $d$ on $V$ is a tree pseudometric if and only if for all $i,j,k,l\in V$ the two largest of the three sums $d_{ij}+d_{kl}$, $d_{ik}+d_{jl}$, $d_{il}+d_{jk}$ are equal.

This is a classical result (Buneman 1974) and is not proved here.

**Definition 2.3 (tripod).** Given $\alpha,\beta,\gamma \ge0$, glue one end of each of three segments of lengths $\alpha,\beta,\gamma$ to a common point $c$. The resulting metric graph is a tripod, $c$ is its center, the three segments are its arms, and their other ends $x,y,z$ are its endpoints. The distances between endpoints are $d(x,y)=\alpha+\beta$, $d(x,z)=\alpha+\gamma$ and $d(y,z)=\beta+\gamma$.

**Lemma 2.4.** Any three nonnegative numbers $d_{xy},d_{xz},d_{yz}$ satisfying the triangle inequalities are the distances between the endpoints of a tripod, with arm lengths

$$\alpha=\frac{d_{xy}+d_{xz}-d_{yz}}{2},\qquad \beta=\frac{d_{xy}+d_{yz}-d_{xz}}{2},\qquad \gamma=\frac{d_{xz}+d_{yz}-d_{xy}}{2}.$$

*Proof.* The triangle inequalities say that the three numbers are nonnegative. Adding gives $\alpha+\beta=d_{xy}$, $\alpha+\gamma=d_{xz}$ and $\beta+\gamma=d_{yz}$. ∎

**Definition 2.5 (metric tree).** A geodesic space $X$ is a metric tree (also called a real tree) if for any three points $x,y,z$ and any geodesic segments $[x,y]$, $[x,z]$, $[y,z]$ there is a point $c$ with $[x,y]=[x,c]\cup[c,y]$, $[x,z]=[x,c]\cup[c,z]$ and $[y,z]=[y,c]\cup[c,z]$. That is, every geodesic triangle is a (possibly degenerate) tripod. The metric induced on a finite subset of a metric tree is a tree pseudometric, and a finite tree with positive edge lengths (Example 1.5) is a metric tree.

**Example 2.6 (unit tripod).** Take $\alpha=\beta=\gamma=1$. The three endpoints are pairwise at distance 2, and the center is at distance 1 from each endpoint. These four points cannot be placed isometrically in any real Hilbert space.

*Proof.* If they could, then $d(x,c)+d(c,y)=d(x,y)$ and Example 1.3 would make $c$ the midpoint of the segment $[x,y]$; likewise $c$ would be the midpoint of $[x,z]$ and of $[y,z]$. Then $c=(x+y)/2=(x+z)/2$ gives $y=z$, contradicting $d(y,z)=2$. ∎

**Remark 2.7.** A planar equilateral triangle of side 2 has the same pairwise distances as the endpoints of the unit tripod, but its circumradius is $2/\sqrt{3}$: the circumcenter coincides with the centroid, at $2/3$ of the height $\sqrt{3}$ from each vertex. A point of a Euclidean space equidistant from the three vertices projects to the circumcenter in the plane of the triangle, so its distance to the vertices is at least $2/\sqrt{3}>1$. Two spaces with the same three distances differ once the center must keep its distances as well.

## CAT(0) spaces

This section defines nonpositive curvature by comparison triangles, proves that CAT(0) spaces are uniquely geodesic and satisfy the CN inequality and the quadrilateral inequality, and proves that metric trees are CAT(0) spaces.

**Definition 3.1 (comparison triangle).** A geodesic triangle in a geodesic space consists of three points $x,y,z$ and three geodesic segments $[x,y]$, $[y,z]$, $[z,x]$. By the triangle inequality there are three points $\bar{x},\bar{y},\bar{z}$ in the plane $\mathbb{R}^2$ with the same pairwise distances as $x,y,z$; they form a comparison triangle. The comparison point of a point $p$ on the side $[x,y]$ is the point $\bar{p}$ of $[\bar{x},\bar{y}]$ with $‖\bar{x}-\bar{p}‖=d(x,p)$, and likewise on the other sides.

**Definition 3.2 (CAT(0) space).** A geodesic space $X$ is a CAT(0) space if for every geodesic triangle and any two points $p,q$ on it, $d(p,q)\le‖\bar{p}-\bar{q}‖$.

**Proposition 3.3.** CAT(0) spaces are uniquely geodesic.

*Proof.* Let $c,c'$ be two geodesics of length $\ell$ from $y$ to $z$. Take the geodesic triangle with vertices $y,z,z$ and sides $c$, the constant path and $c'$. Its comparison triangle degenerates to a segment of length $\ell$, and the comparison points of $c(t)$ and $c'(t)$ are both the point at distance $t$ from $\bar{y}$. Hence $d(c(t),c'(t))\le0$. ∎

**Theorem 3.4 (CN inequality).** A geodesic space $X$ is a CAT(0) space if and only if for all $x,y,z\in X$ and the midpoint $m$ of any geodesic segment $[y,z]$,

$$d(x,m)^2\le \frac{1}{2}d(x,y)^2+\frac{1}{2}d(x,z)^2-\frac{1}{4}d(y,z)^2.$$

This is a classical result (Bruhat and Tits 1972; see Chapter II.1 of *Metric Spaces of Non-positive Curvature* by Bridson and Haefliger). The "only if" direction can be checked directly: in the triangle $x,y,z$ take $p=x$ and $q=m$; the comparison point $\bar{m}$ is the midpoint of $[\bar{y},\bar{z}]$, and by Definition 3.2 and Lemma 1.4, $d(x,m)^2\le‖\bar{x}-\bar{m}‖^2$, which is exactly the right side. By Lemma 1.4 the CN inequality is an equality in a real Hilbert space; Euclidean spaces, real Hilbert spaces and the hyperbolic plane are CAT(0) spaces.

**Lemma 3.5 (quadrilateral inequality).** Let $X$ be a CAT(0) space, $x_1,x_2,x_3,x_4\in X$ and $d_{ij}=d(x_i,x_j)$. Then

$$d_{13}^2+d_{24}^2\le d_{12}^2+d_{23}^2+d_{34}^2+d_{41}^2.$$

*Proof.* Let $m$ be the midpoint of $[x_1,x_3]$. Applying the checked direction of Theorem 3.4 with $x=x_2$ and with $x=x_4$ gives $d(x_2,m)^2\le \frac{1}{2}(d_{12}^2+d_{23}^2)-\frac{1}{4}d_{13}^2$ and $d(x_4,m)^2\le \frac{1}{2}(d_{14}^2+d_{34}^2)-\frac{1}{4}d_{13}^2$. By the triangle inequality and $(u+v)^2\le2u^2+2v^2$, $d_{24}^2\le2d(x_2,m)^2+2d(x_4,m)^2$. Substituting the two bounds gives the claim. ∎

**Theorem 3.6.** Metric trees are CAT(0) spaces.

*Proof.* Take a geodesic triangle $x,y,z$ with center $c$ as in Definition 2.5 and put $\alpha=d(x,c)$, $\beta=d(y,c)$, $\gamma=d(z,c)$. The sides have lengths $A=\alpha+\beta$, $B=\alpha+\gamma$, $C=\beta+\gamma$. Let $p,q$ lie on the triangle. If they lie on the same side, their distance equals that of their comparison points. Any two sides share a vertex, so we may assume $p\in[x,y]$, $q\in[x,z]$, and put $a=d(x,p)$, $b=d(x,q)$.

First bound $d(p,q)$ from above. If $a,b\le \alpha$, both points lie on $[x,c]$ and $d(p,q)=|a-b|$. If $a\le \alpha<b$, then $q\in[c,z]$ and $d(p,q)\le d(p,c)+d(c,q)=b-a$; the symmetric case is the same. If $a,b>\alpha$, then $d(p,q)\le(a-\alpha)+(b-\alpha)$.

Next bound $‖\bar{p}-\bar{q}‖$ from below. By the triangle inequality $‖\bar{p}-\bar{q}‖\ge|a-b|$, which settles the first two cases. Put $a=\alpha+s$ and $b=\alpha+t$ with $0<s\le \beta$, $0<t\le \gamma$, let $\varphi$ be the angle of the comparison triangle at $\bar{x}$ and $\kappa=\mathrm{cos}\,\varphi$. By the law of cosines,

$$‖\bar{p}-\bar{q}‖^2-(s+t)^2=2(1-\kappa)\alpha(\alpha+s+t)-2(1+\kappa)st.$$

For $s=\beta$ and $t=\gamma$ we have $\bar{p}=\bar{y}$ and $\bar{q}=\bar{z}$, so the left side is $C^2-C^2=0$ and $(1-\kappa)\alpha(\alpha+\beta+\gamma)=(1+\kappa)\beta \gamma$. If $(1-\kappa)\alpha=0$, then $(1+\kappa)\beta \gamma=0$, hence $(1+\kappa)st=0$ (when $\beta \gamma=0$ one of the ranges of $s,t$ is empty), and the right side is 0. Otherwise put $L=(1+\kappa)/((1-\kappa)\alpha)$; the right side is $2(1-\kappa)\alpha$ times $g(s,t)=\alpha+s+t-Lst$, and $g(\beta,\gamma)=0$. For fixed $s$, $g$ is linear in $t$. If the slope $1-Ls\ge0$, then $g\ge g(s,0)=\alpha+s>0$. Otherwise $g\ge g(s,\gamma)$, which is linear in $s$, equals $\alpha+\gamma>0$ at $s=0$ and 0 at $s=\beta$, hence is nonnegative on $[0,\beta]$. In all cases $‖\bar{p}-\bar{q}‖\ge s+t=a+b-2\alpha \ge d(p,q)$. ∎

**Example 3.7.** For the four vertices $x_1,x_2,x_3,x_4$ of the unit square in order, the two sides of Lemma 3.5 are $2+2=4$ and $1+1+1+1=4$, with equality. Placing the four points at the ends of a star-shaped metric tree with four unit arms, all pairwise distances are 2, and the two sides are $4+4=8$ and $4\cdot4=16$. Next take three points $x,y,z$ with distances $3,4,5$ ($d(x,y)=3$, $d(x,z)=4$, $d(y,z)=5$). By Lemma 2.4 they are the ends of a tripod with arms $\alpha=1$, $\beta=2$, $\gamma=3$. Take $p\in[x,y]$ with $d(x,p)=2$ and $q\in[x,z]$ with $d(x,q)=3$; in the tripod $d(p,q)=(2-1)+(3-1)=3$. The comparison triangle has a right angle at $\bar{x}$, and $‖\bar{p}-\bar{q}‖=\sqrt{2^2+3^2}=\sqrt{13}\approx3.61$, in agreement with Theorem 3.6.

## Gaussian mean width

This section defines the Gaussian mean width of a finite set, computes it for a point and a segment, and proves that in the plane it equals half the perimeter of the convex hull.

**Definition 4.1 (Gaussian mean width).** Let $S$ be a nonempty finite subset of a real Hilbert space $K$, $E$ a finite-dimensional subspace containing $S$, and $g$ a standard Gaussian vector on $E$. Put

$$W(S)=\sqrt{2\pi}\,\mathbb{E}\,\max_{s\in S}⟨g,s⟩.$$

Splitting $g$ into its component in the span of $S$ and the orthogonal component, the latter has zero inner product with every $s$, so $W(S)$ does not depend on the choice of $E$.

**Proposition 4.2.** (a) A single point has $W=0$; two points $u,v$ have $W=‖u-v‖$. (b) $W(S)$ is unchanged when all points of $S$ are translated by one vector or moved by one orthogonal map. (c) If $S\subseteq S'$ then $W(S)\le W(S')$; for $t\ge0$, $W(tS)=tW(S)$. (d) If $z$ lies in the convex hull of $S$, then $W(S\cup\{z\})=W(S)$.

*Proof.* (a) For one point $\mathbb{E}⟨g,s⟩=0$. For two points $\max(a,b)=(a+b)/2+|a-b|/2$, and $⟨g,u-v⟩$ is normal with variance $‖u-v‖^2$, so the expectation of its absolute value is $‖u-v‖\sqrt{2/\pi}$; multiplying by $\sqrt{2\pi}/2$ gives $‖u-v‖$. (b) Translation by $a$ gives $\max_{s}⟨g,s+a⟩=\max_s⟨g,s⟩+⟨g,a⟩$, and $⟨g,a⟩$ has mean 0; the law of a standard Gaussian vector is invariant under orthogonal maps. (c) By monotonicity and homogeneity of the maximum. (d) A linear function attains its maximum over the convex hull on $S$. ∎

**Lemma 4.3 (Cauchy's perimeter formula).** Let $P\subset \mathbb{R}^2$ be the convex hull of a finite set and $h(\theta)=\max_{x\in P}⟨(\mathrm{cos}\,\theta,\mathrm{sin}\,\theta),x⟩$ its support function. Then

$$∫_0^{2\pi}h(\theta)\,d\theta=\mathrm{per}(P),$$

where $\mathrm{per}(P)$ is the perimeter of $P$, a segment's perimeter being counted there and back.

*Proof.* $∫_0^{2\pi}h\,d\theta=∫_0^{\pi}(h(\theta)+h(\theta+\pi))\,d\theta$, and the integrand is the length of the projection of $P$ in direction $\theta$. The boundary of $P$ is a closed polygonal curve, which covers the projected interval exactly twice, so the projected length is half the sum of the projected lengths of the edges: if edge $e$ has length $\ell_e$ and direction angle $\theta_e$, the projected length is $\frac{1}{2}\sum_e\ell_e|\mathrm{cos}(\theta-\theta_e)|$. Since $∫_0^{\pi}|\mathrm{cos}(\theta-\theta_e)|\,d\theta=2$, the integral equals $\sum_e\ell_e$. ∎

**Proposition 4.4.** If $S$ lies in a two-dimensional affine plane of $K$, then $W(S)$ is half the perimeter of the convex hull of $S$ (a segment counted there and back).

*Proof.* By Proposition 4.2 (b) we may assume that $S$ lies in a two-dimensional linear subspace $E\cong \mathbb{R}^2$. Write $g=\rho n$ with $n$ a unit vector, $\rho=‖g‖$ independent of $n$, $n$ uniform on the unit circle, and $\mathbb{E}\rho=\sqrt{\pi/2}$. Then $\mathbb{E}\max_s⟨g,s⟩=\sqrt{\pi/2}\cdot \frac{1}{2\pi}∫_0^{2\pi}h(\theta)\,d\theta$. By Lemma 4.3, $W(S)=\sqrt{2\pi}\sqrt{\pi/2}\cdot \mathrm{per}/(2\pi)=\mathrm{per}/2$. ∎

**Proposition 4.5.** For any three points $S=\{x,y,z\}$, $W(S)$ is half the perimeter of the triangle $xyz$, namely $(d(x,y)+d(y,z)+d(z,x))/2$.

*Proof.* Three points lie in a two-dimensional affine plane. If they are not collinear, the convex hull is a triangle. If they are collinear, the convex hull is a segment, and its perimeter counted there and back is exactly the sum of the three pairwise distances. Apply Proposition 4.4. ∎

**Example 4.6.** The vertices of an equilateral triangle of side 2 have $W=3$. Three points on a line with consecutive gaps 1 have $W=2$, the same as the two endpoints, in agreement with Proposition 4.2 (d).

**Remark 4.7.** In $\mathbb{R}^n$, $W(S)$ equals the first intrinsic volume $V_1(\mathrm{conv}\,S)$ of the convex hull, the coefficient $V_1$ in the Steiner formula $\mathrm{Vol}_n(P+tB)=\sum_{j=0}^n\kappa_{n-j}V_j(P)t^{n-j}$, where $B$ is the unit ball and $\kappa_j$ the volume of the $j$-dimensional unit ball. This is a classical identity.

## The Ptolemy inequality and Euclidean embeddability

This section defines the Ptolemy inequality, proves that Euclidean spaces satisfy it, and states the Schoenberg criterion for embedding a finite metric in a Euclidean space.

**Definition 5.1 (Ptolemy inequality).** A pseudometric $d$ is a Ptolemy pseudometric if for any four points $i,j,k,l$,

$$d_{ij}d_{kl}\le d_{ik}d_{jl}+d_{il}d_{jk}.$$

**Proposition 5.2.** Distances in a real Hilbert space satisfy the Ptolemy inequality.

*Proof.* Let $a,b,c,o$ be four points. If one of $a,b,c$ equals $o$, the inequality holds directly; assume now that none does. Put $x^{*}=(x-o)/‖x-o‖^2$. For $u=x-o$ and $v=y-o$,

$$‖x^{*}-y^{*}‖^2=\frac{1}{‖u‖^2}+\frac{1}{‖v‖^2}-\frac{2⟨u,v⟩}{‖u‖^2‖v‖^2}=\frac{‖u-v‖^2}{‖u‖^2‖v‖^2}.$$

So $‖x^{*}-y^{*}‖=‖x-y‖/(‖x-o‖‖y-o‖)$. Apply the triangle inequality $‖a^{*}-c^{*}‖\le‖a^{*}-b^{*}‖+‖b^{*}-c^{*}‖$ and multiply by $‖a-o‖‖b-o‖‖c-o‖$ to get $‖a-c‖‖b-o‖\le‖a-b‖‖c-o‖+‖b-c‖‖a-o‖$. Every labelling of the four points has this form. ∎

**Theorem 5.3.** Distances in a CAT(0) space satisfy the Ptolemy inequality. In particular, distances on finite subsets of metric trees are Ptolemy pseudometrics.

This is a classical result (Foertsch, Lytchak and Schroeder 2007) and is not proved here. The second statement follows from Theorem 3.6. The converse fails: a Ptolemy pseudometric need not embed isometrically in a CAT(0) space.

**Definition 5.4 (distance quadratic form and Cayley–Menger determinant).** For distances $d_{ij}$ among $m+1$ points ($1\le i,j\le m+1$) let $D=(d_{ij}^2)$ be the matrix of squared distances. On the hyperplane $\sum_i\lambda_i=0$ define the quadratic form $q_D(\lambda)=-\frac{1}{2}\lambda^{\mathrm{T}}D\lambda$. The Cayley–Menger determinant is the determinant of the matrix $B$ obtained by bordering $D$ with one row and one column:

$$\mathrm{CM}(D)=\det B,\qquad B_{00}=0,\quad B_{0j}=B_{j0}=1,\quad B_{ij}=d_{ij}^2\quad(1\le i,j\le m+1).$$

**Theorem 5.5 (Schoenberg criterion and volume formula).** The distances $d_{ij}$ are realized by points of some Euclidean space if and only if $q_D$ is positive semidefinite on the hyperplane $\sum_i\lambda_i=0$. If $P_0,\dots,P_m\in \mathbb R^m$, then $\mathrm{CM}(D)=(-1)^{m+1}2^m(m!)^2\mathrm{Vol}_m(P_0,\dots,P_m)^2$, where $\mathrm{Vol}_m$ is the volume of the simplex they span.

This is a classical result (Schoenberg 1935; the volume formula goes back to Cayley and Menger). We prove the criterion below; the volume formula is not proved here. For $m=1$ the volume formula gives $2d_{01}^2$, and for $m=2$ it gives $-16$ times the squared area of the triangle.

*Proof (criterion).* Suppose $d_{ij}=‖x_i-x_j‖$ with the $x_i$ in some Euclidean space. After a translation we may assume $x_{m+1}=0$. From $d_{ij}^2=‖x_i‖^2+‖x_j‖^2-2⟨x_i,x_j⟩$, for $\lambda$ with $\sum_i\lambda_i=0$ the two parts containing $‖x_i‖^2$ and $‖x_j‖^2$ each carry the factor $\sum_i\lambda_i=0$ after summation, so $\lambda^{\mathrm{T}}D\lambda=-2‖\sum_i\lambda_ix_i‖^2$, that is, $q_D(\lambda)=‖\sum_i\lambda_ix_i‖^2\ge0$.

Conversely, suppose $q_D$ is positive semidefinite on the hyperplane. For $1\le i,j\le m$ put

$$G_{ij}=\frac{1}{2}(d_{i,m+1}^2+d_{j,m+1}^2-d_{ij}^2).$$

For $\mu \in \mathbb{R}^m$ take $\lambda=(\mu_1,\dots,\mu_m,-\sum_j\mu_j)$, which lies on the hyperplane. Expanding $-\frac{1}{2}\lambda^{\mathrm{T}}D\lambda$ and using $d_{m+1,m+1}=0$ gives $q_D(\lambda)=\sum_{i,j\le m}\mu_i\mu_j(d_{i,m+1}^2-\frac{1}{2}d_{ij}^2)=\sum_{i,j\le m}G_{ij}\mu_i\mu_j$, where the last step replaces $d_{i,m+1}^2$ by its symmetrization in $i,j$. So the real symmetric matrix $G$ is positive semidefinite, and by the spectral theorem $G=XX^{\mathrm{T}}$ for a real matrix $X$. Let $x_i$ be the $i$th row of $X$ ($i\le m$) and $x_{m+1}=0$. Then $‖x_i-x_{m+1}‖^2=G_{ii}=d_{i,m+1}^2$ and $‖x_i-x_j‖^2=G_{ii}+G_{jj}-2G_{ij}=d_{ij}^2$. ∎

**Example 5.6.** Expanding in $\lambda$ gives $q_D(\lambda)=-\sum_{i<j}\lambda_i\lambda_jd_{ij}^2$.

**Example 5.7.** The four points of Example 2.6 (three endpoints and the center) satisfy the four-point condition and the Ptolemy inequality but do not embed in a Euclidean space. Take $\lambda=(1,1,1,-3)$. Each of the three pairs of endpoints contributes $1\cdot1\cdot4$ and each of the three endpoint–center pairs contributes $1\cdot(-3)\cdot1$, so by Example 5.6, $q_D(\lambda)=-(12-9)=-3<0$. By Theorem 5.5 there is no embedding. In the Ptolemy inequality all three products equal 2, and $2\le2+2$.

## Exercises

> Check: Verify the CN inequality in the unit tripod with $x$ an endpoint and $[y,z]$ the geodesic segment between the other two endpoints. By how much do the two sides differ?

> Solution: $m$ is the center and $d(x,m)^2=1$. The right side is $\frac{1}{2}\cdot4+\frac{1}{2}\cdot4-\frac{1}{4}\cdot4=3$, so the gap is $2$. In general, if the arm of $x$ has length $\alpha$ and the arms of $y,z$ have lengths $\beta \ge \gamma$, the gap is $2\alpha \gamma$.

> Check: Label the vertices of the unit square $a,b,c,d$ in order. Is the Ptolemy inequality $d_{ac}d_{bd}\le d_{ab}d_{cd}+d_{ad}d_{bc}$ an equality?

> Solution: Yes. The product of the diagonals is $\sqrt{2}\cdot \sqrt{2}=2$, and the sum of the products of opposite sides is $1+1=2$. The Ptolemy inequality is an equality for four concyclic points.

> Check: What value of $W$ does Proposition 4.5 give for the distances between the three endpoints of the unit tripod? Which quantity of the equilateral triangle is it?

> Solution: All three pairwise distances are $2$, so $W=3$, the half-perimeter of the equilateral triangle of side $2$. $W$ depends only on the three pairwise distances and does not see the center.

> Check: In the plane take $S=\{(0,0),(1,0),(0,1)\}$. Compute $W(S)$ and say what happens when the point $(1/3,1/3)$ is added.

> Solution: The perimeter is $2+\sqrt{2}$, so $W(S)=1+\sqrt{2}/2$. The new point lies in the convex hull, so by Proposition 4.2 (d) the value does not change.

> Check: Use Theorem 2.2 to decide whether the distances between the four vertices of the unit square form a tree pseudometric.

> Solution: Label the vertices $1,2,3,4$ in order. The three sums are $d_{12}+d_{34}=2$, $d_{13}+d_{24}=2\sqrt{2}$ and $d_{14}+d_{23}=2$. The two largest are $2\sqrt{2}$ and $2$, which differ, so it is not a tree pseudometric. For the three ends of the unit-arm tripod together with the center, all three sums equal $2+1=3$, and the four-point condition holds.

> Check: For the tripod with $d(x,y)=3$, $d(x,z)=4$, $d(y,z)=5$, take $p\in[x,y]$ with $d(x,p)=2$ and $q\in[x,z]$ with $d(x,q)=3$. Compute $s,t,\kappa$ in the notation of the proof of Theorem 3.6 and check the law-of-cosines identity there.

> Solution: By Example 3.7, $\alpha=1$, $\beta=2$, $\gamma=3$, so $s=1$ and $t=2$. The comparison triangle has sides $3,4,5$ and a right angle at $\bar{x}$, so $\kappa=0$. The left side of the identity is $13-9=4$ and the right side is $2\cdot1\cdot(1+3)-2\cdot2=4$. Check of $(1-\kappa)\alpha(\alpha+\beta+\gamma)=(1+\kappa)\beta \gamma$: both sides equal $6$.

> Check: Theorem 3.6 requires the space to be a metric tree. Without this condition, does the cycle of length 4 (Example 1.6) satisfy the CN inequality?

> Solution: No. Take antipodal points $y,z$, let $m$ be the midpoint of one half-circle and $x$ the midpoint of the other. Then $d(x,y)=d(x,z)=1$, $d(y,z)=2$ and $d(x,m)=2$. The CN inequality would require $4\le \frac{1}{2}+\frac{1}{2}-\frac{1}{4}\cdot4=0$, which is false. By Theorem 3.4 the cycle is not a CAT(0) space; it is not uniquely geodesic either, in line with Proposition 3.3.
