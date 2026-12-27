/* Figure proofs and solved past papers. Figures are inline SVG, so they work offline. */
(function(){
const svg=(w,h,label,body)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${w}px">${body}</svg>`;
const poly=(pts,c="ln")=>`<polygon class="${c}" points="${pts.map(p=>p.join(",")).join(" ")}"/>`;
const line=(a,b,c="ln")=>`<line class="${c}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
const circ=(x,y,r,c="ln")=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const dot=(x,y)=>`<circle class="dot" cx="${x}" cy="${y}" r="3"/>`;
const txt=(x,y,s,c="")=>`<text class="${c}" x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
const rect=(x,y,w,h,c="ln")=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const grid=(x0,y0,cols,rows,s,cls)=>{let o="";for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)o+=rect(x0+c*s,y0+r*s,s,s,cls(r,c));return o};

/* ---------- one figure proof per topic, in topic order ---------- */
const F=[];
const fp=(title,claim,figure,steps)=>F.push({title,claim,figure,steps});

fp("Why the digit-sum test works","A number and the sum of its digits leave the same remainder on division by 9.",
 svg(360,120,"234 split into 2 hundreds, 3 tens and 4 ones",
  txt(70,22,"2 × 100")+txt(190,22,"3 × 10")+txt(290,22,"4 × 1")+
  [0,1].map(i=>rect(20,34+i*34,99,28,"a")+rect(120,34+i*34,9,28,"b")).join("")+
  [0,1,2].map(i=>rect(158,34+i*24,63,18,"a")+rect(222,34+i*24,9,18,"b")).join("")+
  [0,1,2,3].map(i=>rect(282,34+i*20,16,14,"b")).join("")),
 ["Each 100 is 99 + 1 and each 10 is 9 + 1.","So 234 = (2·99 + 3·9) + (2 + 3 + 4).","The first bracket is a multiple of 9, so only the digit sum 2 + 3 + 4 = 9 matters.","The same split works for any number of digits, because 10ᵏ − 1 = 99…9."]);

fp("The Euclidean algorithm as a tiling","gcd(21, 15) = 3.",
 svg(230,170,"21 by 15 rectangle cut into squares of side 15, 6 and 3",
  rect(10,10,150,150,"a")+rect(160,10,60,60,"b")+rect(160,70,60,60,"b")+rect(160,130,30,30,"c")+rect(190,130,30,30,"c")+
  txt(85,90,"15×15")+txt(190,45,"6×6")+txt(190,105,"6×6")+txt(175,150,"3")+txt(205,150,"3")),
 ["Cut the largest possible squares from a 21 × 15 rectangle: one 15, then two 6s, then two 3s.","This is exactly 21 = 1·15 + 6, then 15 = 2·6 + 3, then 6 = 2·3.","A length that divides both 21 and 15 also divides every remainder.","The last square, side 3, tiles everything before it, so it is the greatest common divisor."]);

fp("Remainders go round a clock","2¹⁰⁰ leaves remainder 2 on division by 7.",
 svg(260,180,"cycle 2, 4, 1 of powers of 2 modulo 7",
  circ(130,95,62,"ln")+circ(130,33,21,"a")+circ(184,126,21,"b")+circ(76,126,21,"c")+
  txt(130,38,"2")+txt(184,131,"4")+txt(76,131,"1")+txt(194,55,"×2 ↘")+txt(130,176,"← ×2")+txt(62,55,"↗ ×2")),
 ["Modulo 7 the powers run 2, 4, 8≡1, and then repeat.","The cycle has length 3.","100 = 3·33 + 1, so 2¹⁰⁰ sits at the first position of the cycle: 2."]);

fp("(a + b)² as areas","(a + b)² = a² + 2ab + b².",
 svg(210,200,"square of side a plus b cut into four pieces",
  rect(20,20,110,110,"a")+rect(130,20,60,110,"b")+rect(20,130,110,60,"b")+rect(130,130,60,60,"c")+
  txt(75,80,"a²")+txt(160,80,"ab")+txt(75,165,"ab")+txt(160,165,"b²")+txt(75,14,"a")+txt(160,14,"b")+txt(10,80,"a")+txt(10,165,"b")),
 ["The big square has side a + b, so its area is (a + b)².","It is cut into one a × a square, one b × b square and two a × b rectangles.","The two ways of measuring the same area give the identity (for positive a and b; expanding brackets proves it for all reals)."]);

fp("Gauss's staircase","1 + 2 + … + n = n(n + 1)/2.",
 svg(190,160,"two staircases forming a 6 by 5 rectangle",grid(20,15,6,5,26,(r,c)=>c<=r?"a":"b")),
 ["The teal staircase has 1 + 2 + 3 + 4 + 5 squares.","A second, rotated copy fills the rest of a 5 × 6 rectangle.","So twice the sum is 5·6. In general twice the sum is n(n + 1)."]);

fp("The angles of a triangle","α + β + γ = 180°.",
 svg(300,170,"triangle with a line through the top vertex parallel to the base",
  poly([[40,145],[260,145],[180,45]],"a")+line([30,45],[290,45],"dash")+
  txt(70,139,"α")+txt(232,139,"β")+txt(174,74,"γ")+txt(146,60,"α")+txt(208,62,"β")+txt(180,36,"C")+txt(30,160,"A")+txt(270,160,"B")),
 ["Draw the line through C parallel to AB.","Alternate angles: the angle left of γ at C equals α, and the angle right of γ equals β.","The three angles at C lie on a straight line, so α + β + γ = 180°."]);

fp("Angle at the centre","The angle at the centre is twice the angle at the circumference on the same arc.",
 svg(240,220,"circle with centre O and inscribed angle ACB",
  circ(120,110,90)+poly([[42,155],[120,20],[198,155]],"none")+line([42,155],[120,110])+line([198,155],[120,110])+line([120,20],[120,200],"dash")+
  dot(120,110)+txt(132,108,"O")+txt(120,14,"C")+txt(30,168,"A")+txt(210,168,"B")+txt(120,215,"D")+txt(108,56,"x")+txt(132,56,"y")+txt(62,140,"x")+txt(178,140,"y")),
 ["OA = OC = OB are radii, so triangles AOC and BOC are isosceles.","The exterior angle of AOC gives ∠AOD = 2x. Likewise ∠BOD = 2y.","So ∠AOB = 2(x + y) = 2∠ACB.","This picture has O inside angle ACB. If O is outside, subtract the two angles instead of adding."]);

fp("Same height, so areas follow bases","[ABD] : [ADC] = BD : DC.",
 svg(300,180,"triangle split by a cevian AD with shared height",
  poly([[100,25],[30,150],[120,150]],"a")+poly([[100,25],[120,150],[270,150]],"b")+line([100,25],[100,150],"dash")+
  txt(100,18,"A")+txt(22,164,"B")+txt(120,166,"D")+txt(278,164,"C")+txt(90,95,"h")),
 ["D is any point on BC.","Both triangles have height h from A.","[ABD] = ½·BD·h and [ADC] = ½·DC·h, so the ratio is BD : DC."]);

fp("The space diagonal of a box","d² = a² + b² + c².",
 svg(280,200,"cuboid with face diagonal and space diagonal",
  poly([[30,170],[190,170],[190,80],[30,80]],"none")+poly([[30,80],[90,35],[250,35],[190,80]],"none")+poly([[190,80],[250,35],[250,125],[190,170]],"none")+
  line([30,170],[90,125],"dash")+line([90,125],[250,125],"dash")+line([90,125],[90,35],"dash")+
  line([30,170],[250,125],"hi")+line([30,170],[250,35],"hi")+txt(120,187,"a")+txt(232,158,"b")+txt(262,85,"c")+txt(165,138,"e")+txt(140,95,"d")),
 ["On the bottom face, Pythagoras gives e² = a² + b².","The vertical edge c is perpendicular to the bottom face, so e, c, d form a right triangle.","Hence d² = e² + c² = a² + b² + c²."]);

fp("Pigeonholes in a square","Among any 5 points in a 2 × 2 square, two are at most √2 apart.",
 svg(200,200,"2 by 2 square split into four unit squares with five points",
  rect(20,20,80,80,"a")+rect(100,20,80,80,"b")+rect(20,100,80,80,"b")+rect(100,100,80,80,"a")+
  [[45,45],[150,60],[60,150],[120,125],[165,165]].map(p=>dot(p[0],p[1])).join("")+line([120,125],[165,165],"hi")),
 ["Cut the square into four unit squares. These are the boxes.","Five points in four boxes means two share a box.","Two points in one unit square are at most its diagonal, √2, apart."]);

fp("Why C(5,2) = C(4,1) + C(4,2)","C(n,k) = C(n−1,k−1) + C(n−1,k).",
 svg(280,180,"Pascal triangle with 4 and 6 adding to 10",
  [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1]].map((row,n)=>row.map((v,k)=>{const x=140+(k-n/2)*44,y=20+n*29;return ((n==4&&(k==1||k==2))||(n==5&&k==2)?circ(x,y-5,14,n==5?"b":"a"):"")+txt(x,y,v)}).join("")).join("")),
 ["Choose 2 people from 5 and watch one particular person, P.","Teams with P: choose 1 more from the other 4, giving 4.","Teams without P: choose 2 from the other 4, giving 6.","The cases do not overlap and cover everything: 4 + 6 = 10."]);

fp("Two dice as a grid","The probability that two dice total 7 is 1/6.",
 svg(230,230,"6 by 6 grid of dice outcomes with the diagonal of sum 7 shaded",
  grid(35,35,6,6,30,(r,c)=>r+c==5?"a":"blank")+[1,2,3,4,5,6].map(i=>txt(20+i*30,27,i)+txt(22,25+i*30,i)).join("")),
 ["Each of the 36 cells is one equally likely ordered outcome.","Total 7 fills one diagonal of 6 cells.","So the probability is 6/36 = 1/6."]);

fp("Winning and losing positions","Taking 1 or 2 counters, the player to move loses exactly when the pile is a multiple of 3.",
 svg(360,80,"piles 0 to 9 with multiples of 3 marked L",
  Array.from({length:10},(_,i)=>rect(10+i*34,20,30,30,i%3?"b":"a")+txt(25+i*34,40,i%3?"W":"L")+txt(25+i*34,68,i)).join("")),
 ["0 is losing: the previous player took the last counter.","From 3k + 1 or 3k + 2 you can move to 3k.","From a multiple of 3, every move leaves a non-multiple.","So the player who keeps returning a multiple of 3 wins."]);

fp("AM–GM in a semicircle","(a + b)/2 ≥ √(ab) for positive a, b.",
 svg(280,160,"semicircle on diameter a plus b with a half chord and a radius",
  `<path class="a" d="M20 135 A120 120 0 0 1 260 135 Z"/>`+line([80,135],[80,31.1],"hi")+line([140,135],[140,15],"dash")+
  line([20,135],[80,31.1])+line([80,31.1],[260,135])+dot(140,135)+txt(50,152,"a")+txt(170,152,"b")+txt(96,92,"√ab")+txt(168,70,"radius")),
 ["The diameter is a + b, so the radius is (a + b)/2.","The angle in a semicircle is 90°, so the two small right triangles are similar: h/a = b/h.","So the half-chord is h = √(ab).","A half-chord is never longer than a radius. Equality holds when a = b."]);

fp("Sum of odd numbers","1 + 3 + 5 + … + (2n − 1) = n².",
 svg(180,180,"5 by 5 square built from L-shaped layers",grid(20,20,5,5,28,(r,c)=>["a","b","c","a","b"][Math.max(r,c)])),
 ["Each L-shaped layer has 1, 3, 5, 7, 9 squares.","Induction step: going from k × k to (k+1) × (k+1) adds k + k + 1 = 2k + 1 squares.","So k² + (2k + 1) = (k + 1)²."]);

fp("The mutilated chessboard","A chessboard with two opposite corners removed cannot be tiled by dominoes.",
 svg(230,230,"chessboard with two opposite corners removed",grid(15,15,8,8,25,(r,c)=>(r==0&&c==0)||(r==7&&c==7)?"gone":(r+c)%2?"dk":"blank")),
 ["Each domino covers one dark and one light square.","Opposite corners have the same colour.","What is left has 32 squares of one colour and 30 of the other.","31 dominoes would need 31 of each, so no tiling exists."]);

/* extra example for the tiling topic, which had none */
const tilingExample=`<section class="illustration"><span class="eyebrow">ILLUSTRATIVE EXAMPLE 16</span><h2>Tile by building small blocks</h2><p><b>Question:</b> Can a 6×4 board be covered by L-shaped trominoes?</p><p><b>Check the area:</b> 24 is divisible by 3. This is necessary but not enough.</p><p><b>Construct:</b> Two L-trominoes make a 2×3 rectangle. Four such rectangles make the 6×4 board.</p><p class="takeaway"><b>Answer:</b> Yes. To prove "possible", give a construction. To prove "impossible", find an invariant.</p></section>`;

/* ---------- past papers ---------- */
const P=[];
const q=(paper,no,pts,t,text,opts,ans,hint,sol,extra={})=>P.push({id:P.length,paper,no,pts,t,text,opts,ans,hint,sol,...extra});
const S1="Stage 1 · Nov 2022", S2="Stage 2 · May 2025";

q(S1,"Q1",3,3,"Find the maximum of a(b + c) − b(a + c), where a, b, c are distinct integers from 1 to 10.",["80","81","84","90","100"],1,"Expand and factorise first.",["The expression equals ac − bc = c(a − b).","b should be 1. Then c and a − 1 should both be large, with a ≠ c.","c = 9, a = 10 gives 9·9 = 81, which beats c = 10, a = 9 (80)."]);
q(S1,"Q2",3,4,"Sonia shares all 120 strawberries among children aged 4, 7 and 9. Each gets age × the same factor. How many does the 4-year-old get?",["20","21","22","24","30"],3,"Call the factor k.",["4k + 7k + 9k = 120, so k = 6.","The 4-year-old gets 4·6 = 24."]);
q(S1,"Q3",3,5,"In the figure, find the angle α = ∠ACD.",["80°","75°","70°","60°","Cannot be determined"],0,"What are the two base angles of triangle ABC?",["∠CAB = 60° and ∠CBA = 50° + 10° = 60°, so ABC is equilateral.","In triangle ABD: ∠DAB = 80°, ∠DBA = 50°, so ∠ADB = 50° and AD = AB.","Therefore AD = AC and triangle ADC is isosceles with apex angle ∠DAC = 20°.","So α = (180° − 20°)/2 = 80°."],
 {fig:svg(250,235,"quadrilateral ABCD with diagonals and marked angles",poly([[30,200],[210,200],[120,44.1],[61.3,22.7]],"none")+line([30,200],[120,44.1])+line([210,200],[61.3,22.7])+txt(20,216,"A")+txt(220,216,"B")+txt(132,40,"C")+txt(52,18,"D")+txt(62,192,"60°")+txt(52,148,"20°")+txt(178,193,"50°")+txt(164,135,"10°")+txt(106,48,"α"))});
q(S1,"Q4",3,4,"Twenty cushions, each 500 g and 30 cm thick, are stacked. A cushion shrinks by 2 cm for each kilogram on it. How high is the pile?",["239 cm","410 cm","490 cm","581 cm","Cannot be determined"],1,"How much does the k-th cushion from the top carry?",["The k-th cushion carries 0.5(k − 1) kg, so it shrinks by k − 1 cm (assuming the shrinking is proportional).","Height = 20·30 − (0 + 1 + … + 19) = 600 − 190 = 410 cm."]);
q(S1,"Q5",3,9,"How many 4-digit multiples of 5 can be made with the digits 0–5, repeats allowed?",["432","396","360","216","180"],2,"Which positions are restricted?",["First digit: 1–5, so 5 choices.","Middle digits: 6 choices each. Last digit: 0 or 5, so 2 choices.","5·6·6·2 = 360."]);
q(S1,"Q6",5,6,"A right trapezoid ABCD has an inscribed circle of radius 1. The slant side BC is 7. Find the area.",["10","8","9","11","Cannot be determined"],2,"Tangent lengths from a point are equal.",["The height AD is the diameter, 2.","For a quadrilateral with an inscribed circle, AB + CD = AD + BC = 2 + 7 = 9.","Area = ½·9·2 = 9."],
 {note:"The paper's figure says 7 cm while its text says 7 m. The number is the same either way.",fig:svg(230,110,"right trapezoid with inscribed circle",poly([[20,90],[200.6,90],[46.4,44],[20,44]],"none")+circ(43,67,23)+txt(12,104,"A")+txt(210,104,"B")+txt(48,36,"C")+txt(14,36,"D")+txt(140,62,"7")+txt(94,84,"r = 1"))});
q(S1,"Q7",5,10,"Ten friends split into two teams of five. Two sets of three brothers must each stay together. How many ways?",["3","6","15","24","30"],1,"Can both sets of brothers be on one team?",["Six brothers cannot fit in a team of five, so each team gets one set.","Choose which 2 of the other 4 friends join the first set: C(4,2) = 6.","The teams are told apart by their brothers, so there is no extra halving."]);
q(S1,"Q8",5,4,"If Dodo scores 10 on his last essay his average is 9. If he scores 5 it is 8. How many essays has he already written?",["4","5","2","3","Cannot be determined"],0,"Compare the two totals.",["The final totals differ by 5 and the averages differ by 1.","So there are 5 essays in all, and he has written 4."]);
q(S1,"Q9",5,0,"How many positive integers n make n³ + 2n² + n a perfect square?",["Incomplete/wrong question","None","One","More than one but less than 2022","None of the previous answers"],4,"Factorise completely.",["n³ + 2n² + n = n(n + 1)².","Since (n + 1)² is a square, the whole is a square exactly when n is a square.","There are infinitely many such n, so none of A–D is right."],
 {note:"A bound such as n < 2022 may have been intended and left out. With that bound there would be 44 values and the answer would be D. As printed, it is E."});
q(S1,"Q10",5,5,"BD bisects angle ABC of triangle ABC, and AB = BD = DC. Find the angles.",["60°, 60°, 60°","45°, 60°, 75°","30°, 45°, 105°","A = 72°, B = 72°, C = 36°","36°, 36°, 108°"],3,"Let ∠DBC = x and chase the angles.",["BD = DC gives ∠C = x. The bisector gives ∠B = 2x.","The exterior angle ∠ADB = 2x, and AB = BD gives ∠A = 2x.","2x + 2x + x = 180°, so x = 36°. The angles are 72°, 72°, 36°."],
 {fig:svg(230,195,"triangle ABC with angle bisector BD",poly([[30,170],[190,170],[60.6,75.9]],"none")+line([30,170],[110,111.9],"hi")+txt(20,186,"B")+txt(200,186,"C")+txt(54,70,"A")+txt(116,106,"D"))});
q(S1,"Q11",8,3,"Compute √(3 + √5) − √(3 − √5).",["√6","2√5","2","√2","√(6 − 2√5)"],3,"Square the expression.",["Call it x. Note x > 0.","x² = (3 + √5) + (3 − √5) − 2√(9 − 5) = 6 − 4 = 2.","So x = √2."]);
q(S1,"Q12",8,4,"Both ax² + 2bx + c = 0 and bx² − 4√(ac)·x + b = 0 have real roots. What can be deduced?",["b² ≥ ac","4ac ≥ b²","a = ½b = c","a = b = c","None of the previous"],[0,1],"Write both discriminants.",["First equation: 4b² − 4ac ≥ 0, so b² ≥ ac.","Second: 16ac − 4b² ≥ 0, so 4ac ≥ b².","Both A and B follow (taking a and b non-zero)."],
 {note:"The printed question is flawed: two options are correct. With 2√(ac) in place of 4√(ac) the conclusion would be b² = ac, so a misprint is likely."});
q(S1,"Q13",8,2,"A book has 73 leaves (pages 1–146). Seven leaves are torn out. Which can be the sum of the removed page numbers?",["90","110","121","132","None of these"],2,"What is the sum of the two pages on one leaf?",["Leaf k has pages 2k − 1 and 2k, with sum 4k − 1.","Seven leaves give 4K − 7, which leaves remainder 1 on division by 4.","Only 121 qualifies. It needs K = 32: leaves 1, 2, 3, 4, 5, 6, 11."]);
q(S1,"Q14",8,6,"ABCDEF is a regular hexagon of side 1. AC meets BF at X and BD at Y. Find XY.",["√3/3","√3/6","2√3/3","1/2","√3/2"],0,"Triangle ABX is isosceles.",["AC = √3.","∠XAB = ∠XBA = 30°, so AX = (½)/cos 30° = 1/√3. By symmetry CY = 1/√3.","XY = √3 − 2/√3 = √3/3."],
 {fig:svg(220,200,"regular hexagon with diagonals AC, BF, BD",poly([[60,22],[160,22],[210,108.6],[160,195.2],[60,195.2],[10,108.6]],"none")+line([60,22],[210,108.6],"hi")+line([160,22],[10,108.6])+line([160,22],[160,195.2])+txt(52,18,"A")+txt(170,18,"B")+txt(216,104,"C")+txt(168,199,"D")+txt(52,199,"E")+txt(8,100,"F")+txt(103,66,"X")+txt(150,96,"Y"))});
q(S1,"Q15",8,13,"Which is ≤ 1/6 + x² for every real x?",["√(1/6 + x²)","−(2/√3)·x","(1/6 + x²)²","1/6 + x","None of the four"],4,"One counterexample kills an option.",["A fails at x = 0, since √(1/6) > 1/6.","B fails at x = −0.5: 0.577 > 0.417.","C fails for large x. D fails at x = 0.5.","So the answer is E."]);

q(S2,"3-point Q1",3,9,"At least how many people guarantee two of the same gender born in the same month (using the paper's two genders, M and F)?",["13","15","17","25","37"],3,"How many boxes are there?",["2 genders × 12 months = 24 boxes.","24 people can fill each box once. The 25th forces a repeat."]);
q(S2,"3-point Q2",3,1,"How many positive divisors does 10ⁿ have?",["n² + n","n² + n + 1","n² − 2n + 1","n² + 2n + 1","n² + 2n"],3,"Factorise 10ⁿ into primes.",["10ⁿ = 2ⁿ·5ⁿ.","A divisor is 2ⁱ5ʲ with 0 ≤ i, j ≤ n: (n + 1)² = n² + 2n + 1."]);
q(S2,"3-point Q3",3,7,"How many points with integer coordinates lie on the sphere x² + y² + z² = 9?",["30","24","12","6","3"],0,"Write 9 as a sum of three squares.",["9 = 9 + 0 + 0 = 4 + 4 + 1.","(±3, 0, 0) in any position: 6 points.","(±2, ±2, ±1): 3 positions for the 1, times 8 sign choices: 24 points. Total 30."]);
q(S2,"3-point Q4",3,5,"ABC is equilateral with side 3. How many triangles have sides parallel to those of ABC, each at distance 1 from the matching side?",["1","2","3","4","8"],4,"Each side line can go on either side.",["Each of the 3 new lines has 2 positions: 2³ = 8 choices.","Three such lines fail to make a triangle only if they meet in one point, which needs 3r ± 1 ± 1 ± 1 = 0, where r = √3/2.","3r ≈ 2.6 is never ±1 or ±3, so all 8 give triangles (some are upside down)."]);
q(S2,"4-point Q1",4,7,"The diagonals cut a quadrilateral into four triangles. Three areas are 3, 2, 4 as shown. Find x.",["5","6","4√2","7","5√2"],1,"Compare triangles with the same height.",["Along one diagonal, x : 3 = 4 : 2, since both ratios equal the same split of the other diagonal.","So x·2 = 3·4 and x = 6. Opposite areas always have equal products."],
 {fig:svg(230,160,"quadrilateral cut by its diagonals",poly([[20,110],[120,15],[195,50],[145,135]],"none")+line([20,110],[195,50])+line([120,15],[145,135])+txt(95,68,"x")+txt(145,48,"3")+txt(155,90,"2")+txt(105,105,"4"))});
q(S2,"4-point Q2",4,6,"A circle is inscribed in a sector of radius 18 and angle 60°. Find its area.",["12π","30π","36π","24π","18π"],2,"Where is the centre of the small circle?",["The centre lies on the angle bisector, at distance 18 − r from the sector's vertex.","It is distance r from a side, so r = (18 − r)·sin 30°.","r = 6 and the area is 36π."],
 {fig:svg(240,200,"circle inscribed in a 60 degree sector",`<path class="none" d="M20 185 L200 185 A180 180 0 0 0 110 29.1 Z"/>`+circ(123.9,125,60)+line([20,185],[175.9,95],"dash")+line([123.9,125],[123.9,185],"hi")+txt(134,160,"r")+txt(62,155,"18 − r")+txt(48,181,"30°"))});
q(S2,"4-point Q3",4,2,"For how many primes p is p² + 2 also prime?",["0","1","2","3","Infinitely many"],1,"Look at p modulo 3.",["p = 3 gives 11, which is prime.","If p ≠ 3 then p² ≡ 1 (mod 3), so p² + 2 is divisible by 3 and larger than 3.","So there is exactly one."]);
q(S2,"4-point Q4",4,4,"x = 2 + √3 solves x³ − 5x² + 5x − 1 = 0. Find the sum of the other two roots.",["4","5 + √3","3 + √3","3 − √3","2 + 2√3"],3,"The three roots add to 5.",["Vieta: the sum of all roots is 5.","The other two add to 5 − (2 + √3) = 3 − √3."]);
q(S2,"5-point Q1",5,4,"In an arithmetic progression S₄ = 12 and S₁₂ = 4. Find S₁₆.",["−2","−6","−12","−16","−20"],3,"Solve for a and d.",["4a + 6d = 12 and 12a + 66d = 4.","So d = −2/3 and a = 4.","S₁₆ = 16·4 + 120·(−2/3) = −16."]);
q(S2,"5-point Q2",5,13,"Real numbers satisfy a > b > 1/c and 1/a > c. What must be true?",["c > 0","c < 0","c > a","a > 0","None of these"],[1,3],"Rule out signs one at a time.",["If c > 0 then a > 1/c > 0, so ac > 1. But 1/a > c gives ac < 1. So c < 0.","If a < 0 as well, then a > 1/c gives ac < 1, while 1/a > c gives ac > 1. So a > 0.","Both B and D must be true."],
 {note:"The printed question is flawed: two options are correct. Example: a = 1, b = 0, c = −1."});
q(S2,"5-point Q3",5,0,"200 bulbs start off. In step k every switch that is a multiple of k is flipped, for k = 1 to 200. Which bulb ends on?",["165","166","167","168","169"],4,"How many times is bulb n flipped?",["Bulb n is flipped once for each divisor of n.","Divisors pair up (d and n/d) except when n is a square.","Only squares have an odd number of divisors: 169 = 13²."]);
q(S2,"5-point Q4",5,7,"In a unit circle, three arcs of radius 1 are centred at the vertices of an inscribed equilateral triangle. The three petals are removed. What area remains?",["3√3/2","π√3/4","π − 3√3/4","π − 3√3/2","6 − π"],0,"A petal is two circular segments.",["Each petal joins the centre to a point on the circle, a chord of length 1, bounded by two arcs of radius 1.","One 60° segment is π/6 − √3/4, so a petal is π/3 − √3/2.","Three petals are π − 3√3/2, so what remains is 3√3/2."],
 {fig:svg(220,220,"unit circle with three petals",circ(110,110,90)+[-90,30,150].map(d=>{const a=d*Math.PI/180,x=110+90*Math.cos(a),y=110+90*Math.sin(a);return `<path class="b" d="M110 110 A90 90 0 0 1 ${x} ${y} A90 90 0 0 1 110 110Z"/>`}).join(""))});

const open=(no,t,text,hint,sol,extra={})=>q(S2,"Proof "+no,7,t,text,null,null,hint,sol,extra);
open(1,11,"Paul takes whichever bus comes first. Each direction runs every 10 minutes, yet he reaches the football field four times as often as the library. Explain.","Equal frequency does not mean equal gaps.",["Suppose the football bus comes at 0, 10, 20, … and the library bus at 2, 12, 22, …","Paul arrives at a random moment. In each 10-minute cycle, arriving after minute 2 and up to minute 10 (8 minutes) gets the football bus.","Arriving after minute 0 and up to minute 2 (2 minutes) gets the library bus.","8 : 2 = 4 : 1, which explains the asymmetry."],
 {fig:svg(340,80,"timeline showing 2 minute and 8 minute windows",rect(20,30,60,16,"b")+rect(80,30,240,16,"a")+txt(50,22,"library 2")+txt(200,22,"football 8")+txt(20,66,"0 (F)")+txt(80,66,"2 (L)")+txt(318,66,"10 (F)"))});
open(2,0,"a and b are positive integers and a + b divides a². Show that a + b divides b².","Write b² − a² in factored form.",["b² = a² + (b − a)(b + a).","a + b divides a² (given) and clearly divides (b − a)(b + a).","So it divides their sum, b². ∎"]);
open(3,13,"Show that for 0 < x, y < 1: x(1 − y)² + y(1 − x)² < (1 − xy)².","Subtract the left side from the right and factorise.",["Right − left = 1 − x − y + 2xy − x²y − xy² + x²y².","Group it as (1 − x − y + xy) + xy(1 − x − y + xy).","This equals (1 − x)(1 − y)(1 + xy).","All three factors are positive, so the inequality holds. ∎"]);
open(4,9,"30 players each play each other once. Can every player win the same number of matches? (Every match has a winner.)","Count all the wins.",["There are C(30,2) = 435 matches, so 435 wins.","Equal wins would mean 435/30 = 14.5 each, which is not an integer.","So it is impossible. ∎"]);
open(5,7,"ABCD is a parallelogram and E is on BC. The line through D parallel to AE contains F and G, with AEFG a parallelogram. Prove the two parallelograms have equal area.","Find one triangle that is half of both.",["Draw ED and look at triangle AED.","Base AD, with E on the opposite side BC: [AED] = ½[ABCD].","Base AE, with D on the opposite side line FG: [AED] = ½[AEFG].","Therefore [ABCD] = [AEFG]. ∎"],
 {fig:svg(310,200,"parallelograms ABCD and AEFG sharing triangle AED",poly([[30,170],[220,170],[270,60],[80,60]],"none")+poly([[30,170],[250,104],[80,60]],"a")+poly([[30,170],[250,104],[234,13.8],[14,79.8]],"none")+txt(22,187,"A")+txt(228,187,"B")+txt(283,60,"C")+txt(84,52,"D")+txt(264,112,"E")+txt(242,12,"F")+txt(7,75,"G"))});

window.EMO={figures:F,papers:P,tilingExample,svg,poly,line,txt};
})();
