/* Exam-level layer: methods, a worked example, two problems and two multiple-choice questions per topic. */
(function(){
const L=[];
/* tools, worked [question, steps], tries [[question,hint,solution]], mcq [[q,options,answer,explanation]] */
const add=(tools,worked,tries,mcq)=>L.push({tools,worked,tries,mcq});

add(["Factorise before you test divisibility.","Of k consecutive integers, one is divisible by k.","A positive integer has an odd number of divisors exactly when it is a square."],
["Show that n³ − n is divisible by 6 for every integer n.",["Factorise: n³ − n = (n − 1)·n·(n + 1).","These are three consecutive integers.","At least one is even and one is a multiple of 3, so the product is divisible by 6."]],
[["The five-digit number 3a7a2 is divisible by 9. Find the digit a.","Add the digits.","Digit sum 12 + 2a must be a multiple of 9. 2a = 6, so a = 3 (2a = 15 is impossible)."],["Show that the sum of any 5 consecutive integers is divisible by 5.","Call the middle one n.","(n−2) + (n−1) + n + (n+1) + (n+2) = 5n."]],
[["How many positive integers below 100 have exactly 3 positive divisors?",["2","4","9","25"],1,"Exactly 3 divisors means p² with p prime: 4, 9, 25, 49."],["The largest integer that always divides the product of 4 consecutive integers is",["8","12","24","48"],2,"The product is divisible by 4! = 24, and 1·2·3·4 = 24 shows nothing larger works."]]);

add(["If n = p^a·q^b, the number of divisors is (a+1)(b+1).","gcd(a, b) = gcd(a, b − a).","Write a = dx and b = dy with gcd(x, y) = 1."],
["Two positive integers have gcd 6 and sum 48. How many such unordered pairs are there?",["Write them as 6x and 6y with gcd(x, y) = 1.","Then x + y = 8.","The coprime pairs are (1,7) and (3,5), so there are 2 pairs: (6,42) and (18,30)."]],
[["Find the number of positive divisors of 360.","360 = 2³·3²·5.","(3+1)(2+1)(1+1) = 24."],["Show that the fraction (n+1)/(n+2) cannot be simplified for any positive integer n.","What divides both?","A common divisor also divides (n+2) − (n+1) = 1."]],
[["How many trailing zeros does 25! have?",["5","6","7","10"],1,"Count factors of 5: 25/5 + 25/25 = 6."],["The smallest positive integer divisible by each of 1 to 8 is",["420","840","1680","40320"],1,"LCM = 2³·3·5·7 = 840."]]);

add(["A square leaves remainder 0 or 1 on division by 3, and also by 4.","The last digit of powers repeats with period at most 4.","To show an equation has no integer solutions, find a modulus where the two sides never match."],
["Find the last digit of 7²⁰²⁶.",["Last digits of powers of 7: 7, 9, 3, 1, then repeat.","2026 = 4·506 + 2.","So it is the 2nd in the cycle: 9."]],
[["Show that no integers x, y satisfy x² + y² = 2027.","Work modulo 4.","Squares are 0 or 1 mod 4, so x² + y² is 0, 1 or 2. But 2027 ≡ 3."],["Find the remainder when 2⁵⁰ is divided by 9.","2⁶ = 64.","2⁶ ≡ 1 (mod 9) and 50 = 48 + 2, so the remainder is 4."]],
[["The last digit of 3¹⁰⁰ is",["1","3","7","9"],0,"The cycle is 3, 9, 7, 1 and 100 is a multiple of 4."],["The remainder of 1! + 2! + 3! + … + 100! divided by 12 is",["3","7","9","11"],2,"From 4! on every term is a multiple of 12, leaving 1 + 2 + 6 = 9."]]);

add(["a² − b² = (a−b)(a+b)","x² + y² = (x+y)² − 2xy","(a+b+c)² = a² + b² + c² + 2(ab+bc+ca)","To remove nested roots, square the whole expression."],
["If x + y = 7 and xy = 10, find x³ + y³ without solving for x and y.",["x³ + y³ = (x+y)³ − 3xy(x+y).","= 343 − 3·10·7 = 133."]],
[["Compute 2027² − 2026².","Difference of squares.","(2027−2026)(2027+2026) = 4053."],["If x − 1/x = 4, find x² + 1/x².","Square it.","x² − 2 + 1/x² = 16, so the value is 18."]],
[["√(4 + 2√3) − √(4 − 2√3) equals",["1","2","√3","2√3"],1,"The roots are √3 + 1 and √3 − 1."],["If a + b + c = 6 and a² + b² + c² = 14, then ab + bc + ca is",["11","22","8","36"],0,"36 = 14 + 2S, so S = 11."]]);

add(["For x² + bx + c = 0: the roots add to −b and multiply to c.","Real roots need discriminant b² − 4ac ≥ 0.","In an arithmetic sequence, sum = number of terms × average of first and last."],
["The roots of x² − 5x + 3 = 0 are r and s. Find r² + s².",["r + s = 5 and rs = 3.","r² + s² = (r+s)² − 2rs = 25 − 6 = 19."]],
[["For which k does x² + kx + 9 = 0 have exactly one real root?","Discriminant zero.","k² − 36 = 0, so k = ±6."],["Find 1/(1·2) + 1/(2·3) + … + 1/(99·100).","1/(n(n+1)) = 1/n − 1/(n+1).","The sum telescopes to 1 − 1/100 = 99/100."]],
[["In an arithmetic sequence a₃ = 11 and a₈ = 31. Find a₁₅.",["55","59","63","67"],1,"d = 4, a₁ = 3, a₁₅ = 3 + 56 = 59."],["One root of x³ − 4x² + x + 6 = 0 is −1. The product of the other two is",["−6","3","6","5"],2,"The product of all three is −6, so the other two multiply to 6."]]);

add(["Name one unknown angle x and write every other angle using x.","Look for equal lengths: they give equal angles.","If the diagram is not enough, add one line (a parallel or an equal segment)."],
["In triangle ABC, AB = AC and ∠A = 40°. The bisectors from B and C meet at I. Find ∠BIC.",["∠B = ∠C = 70°.","Half of each is 35°.","∠BIC = 180° − 35° − 35° = 110°."]],
[["Find the sum of the interior angles of a 10-sided polygon.","Cut it into triangles.","8 triangles, so 1440°."],["Show that ∠BIC = 90° + A/2 in any triangle, where I is where the bisectors of B and C meet.","Use the angle sum twice.","∠BIC = 180° − (B + C)/2 = 180° − (180° − A)/2 = 90° + A/2."]],
[["Each interior angle of a regular polygon is 150°. How many sides has it?",["10","12","15","18"],1,"Each exterior angle is 30°, and 360/30 = 12."],["In triangle ABC, D is on BC with AD = BD = DC. Angle BAC is",["60°","75°","90°","120°"],2,"The two isosceles triangles give ∠A = ∠B + ∠C, so ∠A = 90°."]]);

add(["Two equal angles are enough for similar triangles.","From one outside point, the two tangents have equal length.","In a right triangle, the altitude h to the hypotenuse satisfies h² = pq."],
["A triangle has sides 6, 8 and 10. Find the radius of its inscribed circle.",["6² + 8² = 10², so it is right-angled with area 24.","Area = r × half-perimeter = 12r.","r = 2."]],
[["DE is parallel to BC, D on AB, E on AC, AD : DB = 2 : 1 and BC = 12. Find DE.","Which triangles are similar?","ADE is similar to ABC with ratio 2/3, so DE = 8."],["ABCD is cyclic and ∠A = 75°. Find ∠C.","Opposite angles.","180° − 75° = 105°."]],
[["The altitude to the hypotenuse cuts it into parts 4 and 9. The altitude is",["5","6","6.5","13"],1,"h² = 4·9 = 36."],["A right triangle has legs 5 and 12. The radius of its circumscribed circle is",["6","6.5","7","8.5"],1,"The hypotenuse 13 is a diameter."]]);

add(["Triangles with equal height: area ratio = base ratio.","A median cuts a triangle into two equal areas.","Choose coordinates that put as many zeros as possible."],
["M is the midpoint of BC and N is the midpoint of AM. Triangle ABC has area 40. Find the area of ABN.",["AM is a median, so [ABM] = 20.","BN is a median of ABM, so [ABN] = 10."]],
[["Find the area of the triangle (0,0), (6,0), (2,5).","Base on the x-axis.","½·6·5 = 15."],["A square has side 2. Find the area between its inscribed and circumscribed circles.","Find both radii.","Radii 1 and √2, so the area is 2π − π = π."]],
[["E is the midpoint of side CD of a square of area 36. The area of triangle ABE is",["9","12","18","24"],2,"Base AB, height equal to the side: half the square."],["The distance from (0,0) to the line 3x + 4y = 25 is",["3","4","5","7"],2,"25/√(9+16) = 5."]]);

add(["Painted cubes: corners have 3 faces, edges 2, face centres 1.","The space diagonal is √(a²+b²+c²).","To find the shortest path on a surface, unfold it."],
["An ant walks on the surface of a unit cube from one corner to the opposite corner. Find the shortest path.",["Unfold two neighbouring faces into a 2 × 1 rectangle.","The path is its diagonal: √5."]],
[["A cube of side 4 is painted and cut into unit cubes. How many have no paint?","Remove the outer layer.","2³ = 8."],["A box has face areas 6, 10 and 15. Find its volume.","Multiply the three areas.","The product is (abc)² = 900, so V = 30."]],
[["If every edge of a cube is doubled, its surface area is multiplied by",["2","4","6","8"],1,"Area scales with the square of length."],["The longest stick that fits in a 3 × 4 × 12 box has length",["12","13","15","19"],1,"√(9+16+144) = 13."]]);

add(["Ask for the worst case: how long can you avoid what you want?","Choose the boxes: remainders, colours, months, pairs.","Count the opposite and subtract."],
["Show that among any 6 integers, two have a difference divisible by 5.",["The boxes are the 5 remainders on division by 5.","Six integers, so two share a remainder.","Their difference is divisible by 5."]],
[["How many three-digit numbers contain at least one digit 7?","Count those with none.","900 − 8·9·9 = 252."],["A drawer has 10 red, 8 blue and 6 green socks. How many must you take to be sure of 4 of one colour?","Worst case: 3 of each.","9 + 1 = 10."]],
[["The smallest number of integers from 1 to 20 that guarantees two adding to 21 is",["10","11","12","20"],1,"Ten boxes {1,20}, {2,19}, …, so 11."],["How many paths go from (0,0) to (3,3) moving only right or up?",["9","18","20","36"],2,"Choose which 3 of 6 moves are right: C(6,3) = 20."]]);

add(["Ask first: does order matter?","Items that must stay together: glue them into one block.","Repeated letters: divide by the factorial of each repeat."],
["In how many ways can 5 people stand in a row if A and B must be next to each other?",["Glue A and B into one block: 4 objects, 4! = 24 orders.","Inside the block: AB or BA.","24·2 = 48."]],
[["How many different arrangements are there of the letters of LEVEL?","Two L's and two E's.","5!/(2!·2!) = 30."],["How many diagonals does an octagon have?","Choose 2 vertices, remove sides.","C(8,2) − 8 = 20."]],
[["5 people sit round a table (rotations are the same). Number of seatings:",["20","24","60","120"],1,"(5−1)! = 24."],["Ways to choose a team of 3 from 4 boys and 3 girls with at least one girl:",["31","34","35","18"],0,"C(7,3) − C(4,3) = 35 − 4 = 31."]]);

add(["'At least one' is usually 1 − P(none).","Count ordered outcomes so they are equally likely.","Without replacement, the numbers change after each draw."],
["Three fair coins are tossed. Find the probability of at least two heads.",["There are 8 equally likely outcomes.","HHT, HTH, THH, HHH work.","4/8 = 1/2."]],
[["A die is rolled twice. Find the probability of at least one six.","Use the complement.","1 − (5/6)² = 11/36."],["Two balls are drawn from 3 red and 2 blue. Find the probability both are red.","Multiply step by step.","(3/5)(2/4) = 3/10."]],
[["Two different numbers are chosen from 1–6. Probability their sum is even:",["2/5","1/2","3/5","1/3"],0,"Both odd or both even: (3+3)/15 = 2/5."],["A family has 3 children, each equally likely a boy or girl. Probability of exactly two girls:",["1/4","3/8","1/2","2/3"],1,"3 of the 8 outcomes."]]);

add(["Assume one person tells the truth, then follow the consequences.","Look for a quantity that never changes, especially odd or even.","In games, try to copy your opponent symmetrically."],
["The numbers 1 to 10 are on a board. You replace any two by their difference until one is left. Can it be 0?",["Replacing a and b by |a − b| does not change whether the total is odd or even.","The starting total is 55, which is odd.","So the last number is odd and cannot be 0."]],
[["A says: 'B is a liar.' B says: 'A and I are the same type.' Truth-tellers always tell the truth, liars always lie. What are they?","Suppose A is truthful.","If A is truthful, B lies, so they differ: consistent. If A lies, B is truthful, but then B's claim is false. So A is truthful and B is a liar."],["Two players take turns placing equal coins on a round table without overlap. Who can force a win?","Use the centre.","The first player takes the centre, then mirrors each move through it."]],
[["A pile has 20 counters. Take 1, 2 or 3; taking the last wins. The first player should take",["1","2","3","Any: they lose"],3,"20 is a multiple of 4, so the second player can always restore a multiple of 4."],["Exactly one is true. A: 'B is lying.' B: 'C is lying.' C: 'A and B are lying.' Who is truthful?",["A","B","C","None"],1,"If B is truthful, C lies and A's claim 'B is lying' is false. It is consistent."]]);

add(["Squares are never negative: start from (a−b)² ≥ 0.","AM–GM: a + b ≥ 2√(ab) for a, b ≥ 0.","Complete the square to find a minimum, and say when equality holds."],
["Find the minimum of x + 9/x for x > 0.",["AM–GM: x + 9/x ≥ 2√9 = 6.","Equality when x = 9/x, so x = 3.","The minimum is 6."]],
[["Show that a² + b² + c² ≥ ab + bc + ca.","Double both sides.","The difference doubled is (a−b)² + (b−c)² + (c−a)² ≥ 0."],["x + y = 10. Find the maximum of xy.","Write y = 10 − x.","xy = 25 − (x−5)², so the maximum is 25."]],
[["The minimum value of x² − 6x + 11 is",["0","2","3","11"],1,"(x−3)² + 2."],["For a, b > 0, the minimum of (a + b)(1/a + 1/b) is",["1","2","4","8"],2,"It equals 2 + a/b + b/a ≥ 4."]]);

add(["Induction: check the start, then show step k gives step k+1.","Contradiction: assume the opposite and find something impossible.","A full solution states every reason and ends with the conclusion."],
["Prove that √2 is irrational.",["Suppose √2 = p/q in lowest terms. Then p² = 2q².","So p is even, p = 2r. Then q² = 2r², so q is even.","Both even contradicts lowest terms. ∎"]],
[["Prove by induction that 4ⁿ − 1 is divisible by 3 for n ≥ 1.","4^(k+1) − 1 = 4(4ᵏ − 1) + 3.","True for n = 1. If 3 divides 4ᵏ − 1, it divides 4(4ᵏ − 1) + 3. ∎"],["Prove there are infinitely many primes.","Multiply all of them and add 1.","If p₁,…,pₖ were all the primes, p₁⋯pₖ + 1 has a prime divisor that is none of them. Contradiction. ∎"]],
[["To disprove 'every number of the form n² + n + 41 is prime' you need",["Induction","One counterexample","A proof for even n","Many prime examples"],1,"n = 41 gives a multiple of 41."],["The opposite of 'all of a, b, c are odd' is",["All are even","At least one is even","Exactly one is even","None is odd"],1,"One even number is enough to break 'all odd'."]]);

add(["Colour the board in a way each tile covers predictably.","Try 2×2 or 3×3 first and look for a pattern.","'Possible' needs a construction. 'Impossible' needs a reason."],
["Can a 10 × 10 board be tiled with 1 × 4 pieces?",["Area 100 is divisible by 4, so area alone allows it.","Colour cell (r, c) with colour (r + c) mod 4. Each piece covers one of each colour.","The colour counts are 25, 26, 25, 24, not all 25. So it is impossible."]],
[["How many ways can a 2 × 5 board be tiled with dominoes?","Look at the last column.","f(n) = f(n−1) + f(n−2): 1, 2, 3, 5, 8. Answer 8."],["Show that a 2ⁿ × 2ⁿ board with one cell removed can be tiled by L-trominoes.","Induction on n.","Cut into four quarters and place one L at the centre covering one cell in each of the three quarters without the hole. Each quarter then has one missing cell. ∎"]],
[["How many ways can a 2 × 6 board be tiled with dominoes?",["8","12","13","16"],2,"Fibonacci: 1, 2, 3, 5, 8, 13."],["What is the least number of straight cuts along grid lines, one piece at a time, to split a 4 × 5 chocolate into squares?",["9","19","20","31"],1,"Each cut adds one piece: 1 to 20 needs 19."]]);

window.LEVELUP=L;
})();
