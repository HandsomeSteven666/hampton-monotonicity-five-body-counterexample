# Morse indices near the centered-square bifurcation

This supplement derives local consequences of the certified critical-fiber theorem. It neither extends the count to all exponents nor settles monotonicity between regular parameters.

For the two sufficiently small punctured intervals adjacent to the critical exponent, the Morse polynomials in the labeled proper-rotation quotient are

$$
M_-(t)=150+240t+144t^2+60t^3,
\qquad
M_+(t)=120+240t+174t^2+60t^3.
$$

The Hessian in the kernel chart at the square has two small eigenvalues of sign opposite to the parameter displacement; the complementary Hessian is positive. The square's index is therefore zero on the lower side and two on the upper side. At the four nonzero points on each side the radial and angular signs are opposite: radially negative and angularly positive on the diagonals below, and radially positive and angularly negative on the axes above. The mixed derivative vanishes on these reflection-fixed lines. The Schur complement gives index one for each daughter.

The accompanying dependency-free JavaScript interval checker certifies the pentagon's index as two at the critical exponent using an exact algebraic pentagon and directed fixed-point BigInt intervals. The five centered positions with one rotation slice coordinate removed have seven independent real variables. Elimination gives five positive and two negative diagonal pivots on the physical Hessian slice. By nonsingularity, the index persists locally. Hampton's collinear index is three. Hence above the critical exponent the known contribution is \(120t+54t^2+60t^3\), and precisely three other shapes remain, each with weight 120. Properness guarantees at least one group of minima. With two or more, \(c_0\ge240\) and \(c_1\le240\) would contradict \(c_1\ge c_0+8\). With one, that inequality forces another group of index one. The inequality \(c_2\ge c_1-c_0+18\) then forces the last group to have index two. The Betti polynomial used here is \(1+9t+26t^2+24t^3\) in [Hampton, section 3.3 and Theorem 6](https://doi.org/10.1007/s10569-019-9898-0). Only the centered-square index differs across the two intervals.

At the exact critical exponent the degenerate centered square is not a Morse critical point. Its integral local critical group is \(\mathbb{Z}^3\) in degree one and zero in all other degrees. Indeed the quartic term has the form \(r^4(\alpha+\beta\cos4\theta)\), with \(\alpha=(B_a+B_d)/2\), \(\beta=(B_a-B_d)/2\), and \(|\alpha|<\beta\). On every sufficiently small circle the reduced nonpositive sublevel has four intervals: the eight zeros of the angular quartic coefficient are simple, and the certified gradient remainder gives uniform first-derivative and function errors after dividing by \(r^4\). The intervals vary continuously with radius, so the sublevel is a cone on four arcs. The positive-definite complementary directions do not change the homology of the local sublevel pair. The square therefore has local gradient degree −3, consistent with the five regular points on either side.

The polynomial obtained from ranks of local critical groups at the critical exponent is \(120+210t+144t^2+60t^3\). Its evaluation at one is 534, not the distinct configuration count 474.
