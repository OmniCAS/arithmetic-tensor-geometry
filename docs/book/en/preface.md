# Preface

Two problems have each been studied for decades, and they look unrelated.

The first is about algorithms. Multiplying two $n\times n$ matrices by the definition takes $n^3$ multiplications. In 1969 Strassen found that $2\times2$ matrices can be multiplied with only 7 multiplications, which brings $n^3$ down to $n^{2.81}$. Over the following half century the exponent was pushed below 2.372 step by step, while the lower bound stayed at the obvious 2: every entry has to be read once. Nobody knows the true exponent $\omega$.

The second is about integers. If $a+b=c$ and the three numbers are coprime, how much larger can $c$ be than the product of all prime factors of $abc$? The abc conjecture, proposed in 1985, says: not much larger. If this holds, most cases of power equations of the kind of Fermat's Last Theorem are consequences of it.

In the three weeks from 24 November to 14 December 2026, five groups of preprints, 23 in total, appeared in OpenAI's public repository. They claim that $\omega=9/4$, that the abc conjecture holds with computable constants, and that Schanuel's conjecture, the extended Riemann hypothesis for Dedekind zeta functions and the Beal conjecture are proved. What deserves more attention is where these conclusions come from: all five groups use the same tool, a price on tensors. This book is about that tool.

## What the subject does

A tensor is a multi-dimensional array of numbers. Many questions about matrix multiplication, multi-party communication and quantum entanglement come down to one kind of comparison: can one tensor be obtained from another by local operations of the parties. To prove that it can, one exhibits a procedure. To prove that it cannot, one needs a quantity that does not increase under local operations. Strassen proved in the 1980s that such quantities suffice in principle to answer every asymptotic question, yet in more than thirty years only a few families of them were written down explicitly.

Arithmetic tensor geometry provides a large new family, in two steps. The first step places the indices of a tensor at points of Euclidean space and prices the tensor by distances between these points and widths of their convex hulls; an algebraic question becomes a comparison of geometric quantities, and $\omega=9/4$ comes from here. The second step concerns tensors with integer coefficients: such a tensor has a price over the real numbers and a further price at each prime, and the sum of the differences over all primes is at most the height of the tensor. This is the product formula extended from numbers to tensors. A statement like abc says precisely that an integer cannot be divisible by high powers at many primes without being large, and so it can be written as an inequality of this kind.

The idea of the book therefore fits into one sentence: give a tensor a geometric price, check that price at every prime, and the total of the discrepancies is controlled by the height. From matrix multiplication to the Riemann hypothesis, the sources claim to use this one inequality.

## Why it is worth a book

None of these conclusions is settled. The manuscripts have not been peer reviewed, they run to thousands of pages, and they appeared within three weeks, far faster than refereeing normally works. Part of the statements have Lean formalizations that people outside the releasing organization have re-run; a formalization confirms the statements that were written as code, and the prose proofs still have to be read by people. In the weeks that followed, more than one hundred and thirty further preprints took these conclusions as hypotheses and built on them.

In this situation a reader needs above all a basis for judging independently. The original manuscripts are written for specialists, each introduces its own notation, and the core concepts are spread over several thousand pages. Taken together, however, the common language is small: placements, prices, local losses, comparison theorems, spectral heights. The entry level of this language uses only linear algebra and elementary number theory, and its examples can be computed by hand. This book builds it from the beginning, gives complete proofs wherever they fit, and otherwise says on which step of the source an outline depends. A reader who reaches a main theorem can then point to the step that carries the weight, and knows what to doubt or check.

Writing it this way remains useful even if a gap is later found in one of the main theorems. The results of the foundational part, such as pricing a shared bit by the mean width or comparing ranks at the primes by the Smith normal form, can be verified independently, and the way they connect the geometry of tensors with the arithmetic of integers is new in itself. How this body of manuscripts is being read, formalized and replayed is also the first time the mathematical community handles material of this kind at this scale; the book's [verification record](#/read/verification-audit) notes item by item how far the checks have reached.

## How the book is written

Classical theorems are called theorems as usual, with their standard sources. Conclusions from the 2026 preprints carry the label “preprint theorem” after the title, are stated with the hypotheses, quantifiers and constants of the source, and have the source named at the end of the section; such a statement only records what the source asserts.

The reader needs linear algebra, the basic notions of abstract algebra and some real and complex analysis; the notions from algebraic number theory and Hodge theory that are used are given in the preliminaries. The book is built from the bottom up: the preliminaries (Chapters 1–7) can be consulted as needed, Euclidean tensor geometry (Chapters 8–12) and arithmetic tensor geometry (Chapters 13–17) are the core and are best read in order, and the four main theorems (Chapters 18–21) are independent of one another; the frontier chapters that follow present later work paper by paper, and the experiments and appendices lie outside the main text. Each chapter opens with the earlier material it depends on, and Chapters 1–21 end with exercises and solutions.
