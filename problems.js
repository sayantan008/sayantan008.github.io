// Original AMC 8 style problems written for this site (not official MAA problems).
// Add your own by copying an entry. ans is the index of the right choice: 0 = A ... 4 = E.
window.PROBLEMS = [
 {
  "id": "p001",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 1,
  "q": "What is (3/4 − 2/3) × 120?",
  "choices": [
   "10",
   "12",
   "15",
   "20",
   "30"
  ],
  "ans": 0,
  "sol": "3/4 − 2/3 = 9/12 − 8/12 = 1/12, and 1/12 of 120 is 10."
 },
 {
  "id": "p002",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 1,
  "q": "A jacket costs $80. It is discounted 25%, and then the sale price is raised by 10%. What is the final price?",
  "choices": [
   "$60",
   "$62",
   "$64",
   "$66",
   "$68"
  ],
  "ans": 3,
  "sol": "80 × 0.75 = 60, then 60 × 1.10 = 66."
 },
 {
  "id": "p003",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 1,
  "q": "Maya reads 18 pages in 24 minutes. At the same rate, how many minutes will she need to read 45 pages?",
  "choices": [
   "32",
   "36",
   "48",
   "54",
   "60"
  ],
  "ans": 4,
  "sol": "She reads 18/24 = 3/4 page per minute, so 45 pages take 45 ÷ 3/4 = 60 minutes."
 },
 {
  "id": "p004",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 2,
  "q": "The ratio of red marbles to blue marbles in a jar is 3 : 5. There are 12 more blue marbles than red marbles. How many marbles are in the jar?",
  "choices": [
   "32",
   "40",
   "48",
   "56",
   "64"
  ],
  "ans": 2,
  "sol": "The difference is 5 − 3 = 2 parts, so 1 part is 6. The total is 8 parts = 48."
 },
 {
  "id": "p005",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 1,
  "q": "What is the value of 2 + 3 × (8 − 2²) ÷ 6?",
  "choices": [
   "4",
   "5",
   "6",
   "8",
   "10"
  ],
  "ans": 0,
  "sol": "8 − 4 = 4, then 3 × 4 ÷ 6 = 2, and 2 + 2 = 4."
 },
 {
  "id": "p006",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 1,
  "q": "How many positive divisors does 72 have?",
  "choices": [
   "6",
   "8",
   "9",
   "10",
   "12"
  ],
  "ans": 4,
  "sol": "72 = 2³ × 3², so it has (3+1)(2+1) = 12 divisors."
 },
 {
  "id": "p007",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 1,
  "q": "What is the sum of all prime numbers between 30 and 50?",
  "choices": [
   "158",
   "189",
   "199",
   "207",
   "211"
  ],
  "ans": 2,
  "sol": "The primes are 31, 37, 41, 43 and 47, which add to 199."
 },
 {
  "id": "p008",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 2,
  "q": "What is the remainder when 2²⁰ is divided by 7?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "6"
  ],
  "ans": 3,
  "sol": "2³ = 8 leaves remainder 1, so 2¹⁸ = (2³)⁶ leaves 1, and 2²⁰ leaves 2² = 4."
 },
 {
  "id": "p009",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 1,
  "q": "The four-digit number 37A4 is divisible by 9. What digit is A?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "ans": 0,
  "sol": "The digit sum 3 + 7 + A + 4 = 14 + A must be a multiple of 9, so A = 4."
 },
 {
  "id": "p010",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 2,
  "q": "How many three-digit numbers have digits that add up to 5?",
  "choices": [
   "10",
   "12",
   "14",
   "15",
   "21"
  ],
  "ans": 3,
  "sol": "Write the hundreds digit as 1 + a. Then a + b + c = 4 with each at least 0, which has C(6,2) = 15 solutions."
 },
 {
  "id": "p011",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 2,
  "q": "Two lighthouses flash every 12 seconds and every 18 seconds. They flash together at exactly noon. How many more times do they flash together in the next 5 minutes?",
  "choices": [
   "8",
   "9",
   "10",
   "12",
   "15"
  ],
  "ans": 0,
  "sol": "They flash together every LCM(12, 18) = 36 seconds. 300 ÷ 36 = 8.3, so 8 more times."
 },
 {
  "id": "p012",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 2,
  "q": "What is the units digit of 7²⁰²⁶?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 4,
  "sol": "Units digits of powers of 7 repeat 7, 9, 3, 1. Since 2026 leaves remainder 2 when divided by 4, the units digit is 9."
 },
 {
  "id": "p013",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 1,
  "q": "If 3(x − 4) + 2x = 23, what is x?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "ans": 4,
  "sol": "5x − 12 = 23, so 5x = 35 and x = 7."
 },
 {
  "id": "p014",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 1,
  "q": "The sequence 7, 11, 15, 19, … increases by 4 each time. What is its 50th term?",
  "choices": [
   "195",
   "199",
   "200",
   "203",
   "207"
  ],
  "ans": 3,
  "sol": "The 50th term is 7 + 49 × 4 = 203."
 },
 {
  "id": "p015",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 2,
  "q": "A theater sold 40 tickets for $280. Adult tickets cost $9 and child tickets cost $5. How many adult tickets were sold?",
  "choices": [
   "12",
   "14",
   "16",
   "18",
   "20"
  ],
  "ans": 4,
  "sol": "9a + 5(40 − a) = 280 gives 4a = 80, so a = 20."
 },
 {
  "id": "p016",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 1,
  "q": "Figure 1 is a square made of 4 toothpicks. Each new figure adds one square to the right, sharing a side, using 3 more toothpicks. How many toothpicks are in Figure 20?",
  "choices": [
   "57",
   "60",
   "61",
   "64",
   "80"
  ],
  "ans": 2,
  "sol": "Figure n uses 4 + 3(n − 1) toothpicks, so Figure 20 uses 4 + 57 = 61."
 },
 {
  "id": "p017",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 2,
  "q": "Ana is three times as old as Ben. In 8 years, Ana will be twice as old as Ben. How old is Ana now?",
  "choices": [
   "24",
   "27",
   "30",
   "32",
   "36"
  ],
  "ans": 0,
  "sol": "3b + 8 = 2(b + 8) gives b = 8, so Ana is 24."
 },
 {
  "id": "p018",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 2,
  "q": "Pipe A fills a tank in 6 hours and Pipe B fills it in 3 hours. How many hours do they take working together?",
  "choices": [
   "1.5",
   "2",
   "2.5",
   "3",
   "4.5"
  ],
  "ans": 1,
  "sol": "Together they fill 1/6 + 1/3 = 1/2 tank per hour, so they take 2 hours."
 },
 {
  "id": "p019",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 3,
  "q": "Lena drives 60 miles to a lake at 30 mph and drives back the same 60 miles at 60 mph. What is her average speed for the whole trip, in mph?",
  "choices": [
   "36",
   "40",
   "42",
   "45",
   "48"
  ],
  "ans": 1,
  "sol": "Total distance 120 miles, total time 2 + 1 = 3 hours, so 120 ÷ 3 = 40 mph. (Not the average of 30 and 60!)"
 },
 {
  "id": "p020",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 1,
  "q": "A rectangle is 12 units wide and 8 units tall. P is the midpoint of its top side. What is the area of the triangle formed by P and the two bottom corners?",
  "choices": [
   "24",
   "32",
   "40",
   "48",
   "64"
  ],
  "ans": 3,
  "sol": "The triangle has base 12 and height 8, so its area is ½ × 12 × 8 = 48."
 },
 {
  "id": "p021",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 1,
  "q": "A square has the same perimeter as a 9 by 5 rectangle. What is the area of the square?",
  "choices": [
   "49",
   "56",
   "63",
   "70",
   "81"
  ],
  "ans": 0,
  "sol": "The perimeter is 2(9 + 5) = 28, so the square's side is 7 and its area is 49."
 },
 {
  "id": "p022",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 1,
  "q": "The angles of a triangle are in the ratio 2 : 3 : 7. What is the largest angle, in degrees?",
  "choices": [
   "84",
   "90",
   "96",
   "100",
   "105"
  ],
  "ans": 4,
  "sol": "The parts add to 12, so one part is 180 ÷ 12 = 15°. The largest angle is 7 × 15 = 105°."
 },
 {
  "id": "p023",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 2,
  "q": "Each interior angle of a regular polygon measures 156°. How many sides does it have?",
  "choices": [
   "12",
   "13",
   "14",
   "15",
   "18"
  ],
  "ans": 3,
  "sol": "Each exterior angle is 180 − 156 = 24°, and exterior angles add to 360°, so there are 360 ÷ 24 = 15 sides."
 },
 {
  "id": "p024",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "A right triangle has legs 9 and 12. What is the length of the altitude drawn to the hypotenuse?",
  "choices": [
   "6",
   "6.5",
   "7.2",
   "7.5",
   "8"
  ],
  "ans": 2,
  "sol": "The hypotenuse is 15. Twice the area is 9 × 12 = 108 = 15 × h, so h = 7.2."
 },
 {
  "id": "p025",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A circle is inscribed in a square with side length 10. What is the area of the region inside the square but outside the circle?",
  "choices": [
   "25π",
   "50 − 10π",
   "100 − 10π",
   "100 − 20π",
   "100 − 25π"
  ],
  "ans": 4,
  "sol": "The circle has radius 5 and area 25π, so the region has area 100 − 25π."
 },
 {
  "id": "p026",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A wheel has a diameter of 28 inches. Using π ≈ 22/7, how many full turns does it make while rolling 88 feet?",
  "choices": [
   "10",
   "11",
   "12",
   "14",
   "16"
  ],
  "ans": 2,
  "sol": "The circumference is 22/7 × 28 = 88 inches. 88 feet is 1056 inches, and 1056 ÷ 88 = 12."
 },
 {
  "id": "p027",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 2,
  "q": "A 4 × 4 × 4 cube is painted on the outside and cut into 64 unit cubes. How many unit cubes have paint on exactly two faces?",
  "choices": [
   "8",
   "12",
   "16",
   "20",
   "24"
  ],
  "ans": 4,
  "sol": "Two-face cubes sit on the edges but not the corners: 12 edges × 2 cubes = 24."
 },
 {
  "id": "p028",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 1,
  "q": "What is the surface area of a 3 × 4 × 5 rectangular box?",
  "choices": [
   "60",
   "82",
   "94",
   "96",
   "120"
  ],
  "ans": 2,
  "sol": "2(3·4 + 3·5 + 4·5) = 2(12 + 15 + 20) = 94."
 },
 {
  "id": "p029",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 1,
  "q": "What is the area of the triangle with vertices (0, 0), (6, 0) and (2, 5)?",
  "choices": [
   "12",
   "15",
   "18",
   "24",
   "30"
  ],
  "ans": 1,
  "sol": "The base on the x-axis is 6 and the height is 5, so the area is ½ × 6 × 5 = 15."
 },
 {
  "id": "p030",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 1,
  "q": "What is the distance between the points (−1, 2) and (5, 10)?",
  "choices": [
   "8",
   "9",
   "10",
   "12",
   "14"
  ],
  "ans": 2,
  "sol": "The differences are 6 and 8, so the distance is √(36 + 64) = 10."
 },
 {
  "id": "p031",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 2,
  "q": "How many different arrangements are there of the letters in the word LEVEL?",
  "choices": [
   "20",
   "24",
   "30",
   "60",
   "120"
  ],
  "ans": 2,
  "sol": "5! ÷ (2! × 2!) = 120 ÷ 4 = 30, since L and E each appear twice."
 },
 {
  "id": "p032",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 1,
  "q": "Nine friends each shake hands once with every other friend. How many handshakes are there?",
  "choices": [
   "36",
   "45",
   "54",
   "72",
   "81"
  ],
  "ans": 0,
  "sol": "Each pair shakes once: 9 × 8 ÷ 2 = 36."
 },
 {
  "id": "p033",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 1,
  "q": "Two fair six-sided dice are rolled. What is the probability that the sum is 8?",
  "choices": [
   "1/12",
   "1/9",
   "1/8",
   "5/36",
   "1/6"
  ],
  "ans": 3,
  "sol": "The pairs (2,6), (3,5), (4,4), (5,3), (6,2) give 5 of the 36 outcomes."
 },
 {
  "id": "p034",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 2,
  "q": "A bag holds 4 red and 6 blue marbles. Two marbles are drawn without replacement. What is the probability that both are red?",
  "choices": [
   "1/10",
   "2/15",
   "4/25",
   "1/5",
   "2/5"
  ],
  "ans": 1,
  "sol": "4/10 × 3/9 = 12/90 = 2/15."
 },
 {
  "id": "p035",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 2,
  "q": "How many positive integers less than 100 are divisible by 3 or by 5?",
  "choices": [
   "39",
   "43",
   "46",
   "52",
   "53"
  ],
  "ans": 2,
  "sol": "33 multiples of 3, plus 19 multiples of 5, minus 6 multiples of 15, gives 46."
 },
 {
  "id": "p036",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 2,
  "q": "Moving only right or up along grid lines, how many shortest paths are there from (0, 0) to (4, 3)?",
  "choices": [
   "35",
   "42",
   "56",
   "70",
   "84"
  ],
  "ans": 0,
  "sol": "Each path is 7 steps with 3 of them up, so C(7, 3) = 35."
 },
 {
  "id": "p037",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 1,
  "q": "The average of five numbers is 18. When one number is removed, the average of the other four is 16. What number was removed?",
  "choices": [
   "18",
   "20",
   "24",
   "26",
   "34"
  ],
  "ans": 3,
  "sol": "The five add to 90 and the four add to 64, so the removed number is 26."
 },
 {
  "id": "p038",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 2,
  "q": "The list 3, 7, 7, 9, x has a mean equal to its median. What is x?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "ans": 4,
  "sol": "If x ≤ 7 the median is 7 and the mean (26 + x)/5 = 7 gives x = 9, a contradiction. If x ≥ 7 the median is still 7, so x = 9 works."
 },
 {
  "id": "p039",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 2,
  "q": "What is the smaller angle between the hour hand and minute hand of a clock at 3:40, in degrees?",
  "choices": [
   "120",
   "125",
   "130",
   "135",
   "140"
  ],
  "ans": 2,
  "sol": "The hour hand is at 90 + 40 × 0.5 = 110°, the minute hand at 240°, so the angle is 130°."
 },
 {
  "id": "p040",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 1,
  "q": "January 1, 2027 is a Friday. What day of the week is December 31, 2027?",
  "choices": [
   "Wednesday",
   "Thursday",
   "Friday",
   "Saturday",
   "Sunday"
  ],
  "ans": 2,
  "sol": "2027 is not a leap year. December 31 is day 365, which is 364 = 52 × 7 days after January 1, so it is also a Friday."
 },
 {
  "id": "p041",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 1,
  "q": "What is (1/2 + 1/4 + 1/8 + 1/16) × 64?",
  "choices": [
   "48",
   "56",
   "60",
   "62",
   "64"
  ],
  "ans": 2,
  "sol": "The sum is 15/16, and 15/16 of 64 is 60."
 },
 {
  "id": "p042",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 2,
  "q": "Sam ate 2/5 of a pizza. Kim then ate 1/3 of what was left. What fraction of the pizza remains?",
  "choices": [
   "1/5",
   "4/15",
   "1/3",
   "2/5",
   "8/15"
  ],
  "ans": 3,
  "sol": "After Sam, 3/5 is left. Kim eats 1/3 of that, which is 1/5, so 3/5 − 1/5 = 2/5 remains."
 },
 {
  "id": "p043",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 1,
  "q": "What is 0.25 × 0.4 + 1.9?",
  "choices": [
   "2",
   "2.05",
   "2.1",
   "2.5",
   "2.9"
  ],
  "ans": 0,
  "sol": "0.25 × 0.4 = 0.1, and 0.1 + 1.9 = 2."
 },
 {
  "id": "p044",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 1,
  "q": "Which of these numbers is the largest?",
  "choices": [
   "0.7",
   "0.69",
   "0.077",
   "0.707",
   "0.7007"
  ],
  "ans": 3,
  "sol": "Compare place by place: 0.707 beats 0.7007 in the thousandths place, and both beat 0.7, 0.69 and 0.077."
 },
 {
  "id": "p045",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 2,
  "q": "What is 3.6 ÷ 0.12?",
  "choices": [
   "3",
   "12",
   "18",
   "24",
   "30"
  ],
  "ans": 4,
  "sol": "Multiply both numbers by 100: 360 ÷ 12 = 30."
 },
 {
  "id": "p046",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 1,
  "q": "What is 30% of 50% of 240?",
  "choices": [
   "36",
   "40",
   "48",
   "60",
   "72"
  ],
  "ans": 0,
  "sol": "50% of 240 is 120, and 30% of 120 is 36."
 },
 {
  "id": "p047",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 2,
  "q": "A number is increased by 20% and the result is decreased by 20%. The final result is 96. What was the original number?",
  "choices": [
   "92",
   "96",
   "98",
   "100",
   "104"
  ],
  "ans": 3,
  "sol": "The number is multiplied by 1.2 × 0.8 = 0.96, so it was 96 ÷ 0.96 = 100."
 },
 {
  "id": "p048",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 1,
  "q": "A recipe uses 3 cups of flour for 4 servings. How many cups of flour are needed for 10 servings?",
  "choices": [
   "7",
   "7.5",
   "8",
   "9",
   "12"
  ],
  "ans": 1,
  "sol": "Each serving needs 3/4 cup, so 10 servings need 7.5 cups."
 },
 {
  "id": "p049",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 1,
  "q": "What is 18 − 12 ÷ 3 × 2 + 1?",
  "choices": [
   "3",
   "5",
   "9",
   "11",
   "13"
  ],
  "ans": 3,
  "sol": "Divide and multiply left to right first: 12 ÷ 3 × 2 = 8. Then 18 − 8 + 1 = 11."
 },
 {
  "id": "p050",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 1,
  "q": "How many seconds are in 2.5 hours?",
  "choices": [
   "150",
   "900",
   "1500",
   "9000",
   "15000"
  ],
  "ans": 3,
  "sol": "2.5 hours is 150 minutes, which is 150 × 60 = 9000 seconds."
 },
 {
  "id": "p051",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 2,
  "q": "A rectangle measures 3 feet by 2 yards. What is its area in square feet?",
  "choices": [
   "5",
   "6",
   "9",
   "12",
   "18"
  ],
  "ans": 4,
  "sol": "2 yards is 6 feet, so the area is 3 × 6 = 18 square feet."
 },
 {
  "id": "p052",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 2,
  "q": "Pens cost $1.25 each or $6 for a pack of 6. What is the least it costs to buy exactly 15 pens?",
  "choices": [
   "$15.00",
   "$15.75",
   "$16.25",
   "$17.50",
   "$18.75"
  ],
  "ans": 1,
  "sol": "Packs are cheaper per pen. Two packs give 12 pens for $12, plus 3 single pens for $3.75, total $15.75."
 },
 {
  "id": "p053",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 1,
  "q": "Ella has $20. She buys 3 notebooks at $2.75 each and a pen for $1.60. How much change does she get?",
  "choices": [
   "$10.15",
   "$10.25",
   "$10.85",
   "$11.15",
   "$11.40"
  ],
  "ans": 0,
  "sol": "She spends 3 × 2.75 + 1.60 = $9.85, so her change is $20 − $9.85 = $10.15."
 },
 {
  "id": "p054",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 1,
  "q": "Which is closest to 49 × 51?",
  "choices": [
   "2000",
   "2400",
   "2500",
   "2600",
   "3000"
  ],
  "ans": 2,
  "sol": "49 × 51 = (50 − 1)(50 + 1) = 2500 − 1 = 2499, which is closest to 2500."
 },
 {
  "id": "p055",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 2,
  "q": "What is 999 + 999 × 999?",
  "choices": [
   "998001",
   "999000",
   "999001",
   "999999",
   "1000000"
  ],
  "ans": 1,
  "sol": "Factor out 999: 999 × (1 + 999) = 999 × 1000 = 999000."
 },
 {
  "id": "p056",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 1,
  "q": "What is (−3)² − (−2)³?",
  "choices": [
   "−17",
   "−1",
   "1",
   "5",
   "17"
  ],
  "ans": 4,
  "sol": "(−3)² = 9 and (−2)³ = −8, so 9 − (−8) = 17."
 },
 {
  "id": "p057",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 1,
  "q": "At 6 AM the temperature was −7°C. It rose 3 degrees every hour. What was the temperature at 11 AM, in °C?",
  "choices": [
   "−22",
   "−4",
   "5",
   "8",
   "15"
  ],
  "ans": 3,
  "sol": "From 6 AM to 11 AM is 5 hours, so it rose 15 degrees: −7 + 15 = 8."
 },
 {
  "id": "p058",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 2,
  "q": "What is the smallest positive integer that has exactly 6 positive divisors?",
  "choices": [
   "10",
   "12",
   "16",
   "18",
   "20"
  ],
  "ans": 1,
  "sol": "12 has divisors 1, 2, 3, 4, 6, 12. Every smaller number has fewer than 6."
 },
 {
  "id": "p059",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 2,
  "q": "What is the sum of all positive divisors of 28?",
  "choices": [
   "28",
   "42",
   "48",
   "56",
   "64"
  ],
  "ans": 3,
  "sol": "1 + 2 + 4 + 7 + 14 + 28 = 56."
 },
 {
  "id": "p060",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 2,
  "q": "How many different prime numbers divide 2024?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 1,
  "sol": "2024 = 2³ × 11 × 23, so the primes are 2, 11 and 23."
 },
 {
  "id": "p061",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 1,
  "q": "What is the largest prime factor of 1001?",
  "choices": [
   "3",
   "7",
   "9",
   "11",
   "13"
  ],
  "ans": 4,
  "sol": "1001 = 7 × 11 × 13, so its largest prime factor is 13."
 },
 {
  "id": "p062",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 2,
  "q": "What is the smallest four-digit number divisible by both 4 and 9?",
  "choices": [
   "1002",
   "1004",
   "1008",
   "1026",
   "1044"
  ],
  "ans": 2,
  "sol": "It must be a multiple of 36. 36 × 28 = 1008 is the first one above 999."
 },
 {
  "id": "p063",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 2,
  "q": "How many integers from 1 to 100 are divisible by 6 but not by 4?",
  "choices": [
   "4",
   "8",
   "10",
   "12",
   "16"
  ],
  "ans": 1,
  "sol": "There are 16 multiples of 6. Those also divisible by 4 are the multiples of 12, and there are 8 of them. 16 − 8 = 8."
 },
 {
  "id": "p064",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 2,
  "q": "What is the smallest positive integer that leaves remainder 3 when divided by 5 and remainder 2 when divided by 4?",
  "choices": [
   "18",
   "23",
   "28",
   "33",
   "38"
  ],
  "ans": 0,
  "sol": "Numbers leaving remainder 3 mod 5 are 3, 8, 13, 18, … The first that leaves remainder 2 mod 4 is 18."
 },
 {
  "id": "p065",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 1,
  "q": "What is the remainder when 1 + 2 + 3 + … + 50 is divided by 7?",
  "choices": [
   "0",
   "1",
   "2",
   "3",
   "5"
  ],
  "ans": 1,
  "sol": "The sum is 50 × 51 ÷ 2 = 1275 = 7 × 182 + 1."
 },
 {
  "id": "p066",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 1,
  "q": "What is the greatest common divisor of 84 and 126?",
  "choices": [
   "6",
   "14",
   "21",
   "42",
   "84"
  ],
  "ans": 3,
  "sol": "84 = 2 × 42 and 126 = 3 × 42, and 2 and 3 share no factor."
 },
 {
  "id": "p067",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 2,
  "q": "A 48 by 72 floor is covered exactly by identical square tiles, as large as possible. How many tiles are used?",
  "choices": [
   "4",
   "6",
   "8",
   "12",
   "24"
  ],
  "ans": 1,
  "sol": "The tile side is gcd(48, 72) = 24, so the floor holds 2 × 3 = 6 tiles."
 },
 {
  "id": "p068",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 3,
  "q": "What is the sum of the digits of 10²⁰ − 20?",
  "choices": [
   "162",
   "170",
   "171",
   "178",
   "180"
  ],
  "ans": 1,
  "sol": "10²⁰ − 20 is eighteen 9s followed by 80. The digit sum is 18 × 9 + 8 = 170."
 },
 {
  "id": "p069",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 1,
  "q": "How many times is the digit 7 written when the integers from 1 to 100 are listed?",
  "choices": [
   "10",
   "11",
   "19",
   "20",
   "21"
  ],
  "ans": 3,
  "sol": "7 appears 10 times as a units digit (7, 17, …, 97) and 10 times as a tens digit (70 to 79)."
 },
 {
  "id": "p070",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 2,
  "q": "What is the units digit of 3¹⁰⁰ + 2¹⁰⁰?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 3,
  "sol": "Units digits of powers of 3 cycle 3, 9, 7, 1 and of 2 cycle 2, 4, 8, 6. Since 100 is a multiple of 4, they end in 1 and 6, giving 7."
 },
 {
  "id": "p071",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 2,
  "q": "What is the units digit of 1! + 2! + 3! + … + 50!?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 1,
  "sol": "From 5! on, every factorial ends in 0. 1 + 2 + 6 + 24 = 33."
 },
 {
  "id": "p072",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 1,
  "q": "How many of the numbers 1², 2², 3², …, 25² are odd?",
  "choices": [
   "12",
   "13",
   "14",
   "24",
   "25"
  ],
  "ans": 1,
  "sol": "A square is odd exactly when the number is odd, and 13 of the numbers 1 to 25 are odd."
 },
 {
  "id": "p073",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 2,
  "q": "In how many ways can three different numbers be chosen from 1, 2, 3, 4, 5, 6 so that their sum is even?",
  "choices": [
   "6",
   "8",
   "9",
   "10",
   "12"
  ],
  "ans": 3,
  "sol": "An even sum needs three even numbers (1 way) or two odd and one even (3 × 3 = 9 ways), so 10."
 },
 {
  "id": "p074",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 1,
  "q": "How many perfect squares are between 50 and 500?",
  "choices": [
   "13",
   "14",
   "15",
   "16",
   "22"
  ],
  "ans": 2,
  "sol": "The squares are 8² = 64 up to 22² = 484, which is 22 − 8 + 1 = 15 squares."
 },
 {
  "id": "p075",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 2,
  "q": "What is the smallest positive integer n such that 12n is a perfect square?",
  "choices": [
   "2",
   "3",
   "4",
   "6",
   "12"
  ],
  "ans": 1,
  "sol": "12 = 2² × 3, so multiplying by 3 gives 36 = 6²."
 },
 {
  "id": "p076",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 1,
  "q": "How many positive perfect cubes are less than 1000?",
  "choices": [
   "9",
   "10",
   "11",
   "12",
   "31"
  ],
  "ans": 0,
  "sol": "1³, 2³, …, 9³ = 729 are all less than 1000, and 10³ = 1000 is not."
 },
 {
  "id": "p077",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 1,
  "q": "The base-2 number 1011 equals what number in base 10?",
  "choices": [
   "9",
   "10",
   "11",
   "12",
   "13"
  ],
  "ans": 2,
  "sol": "1011 in base 2 is 8 + 0 + 2 + 1 = 11."
 },
 {
  "id": "p078",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 2,
  "q": "How is the number 25 written in base 3?",
  "choices": [
   "122",
   "211",
   "212",
   "221",
   "1021"
  ],
  "ans": 3,
  "sol": "25 = 2 × 9 + 2 × 3 + 1, so it is 221 in base 3."
 },
 {
  "id": "p079",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 1,
  "q": "If (x + 3)/4 = (x − 1)/2, what is x?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "7"
  ],
  "ans": 3,
  "sol": "Multiply by 4: x + 3 = 2x − 2, so x = 5."
 },
 {
  "id": "p080",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "Seven more than three times a number is four less than five times the number. What is the number?",
  "choices": [
   "3",
   "4.5",
   "5.5",
   "6",
   "11"
  ],
  "ans": 2,
  "sol": "3n + 7 = 5n − 4, so 2n = 11 and n = 5.5."
 },
 {
  "id": "p081",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 1,
  "q": "Two numbers add to 40 and differ by 12. What is the larger number?",
  "choices": [
   "26",
   "27",
   "28",
   "29",
   "30"
  ],
  "ans": 0,
  "sol": "Larger = (40 + 12) ÷ 2 = 26."
 },
 {
  "id": "p082",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "3 apples and 2 bananas cost $2.90. 1 apple and 2 bananas cost $1.70. How much does one apple cost?",
  "choices": [
   "$0.40",
   "$0.45",
   "$0.50",
   "$0.55",
   "$0.60"
  ],
  "ans": 4,
  "sol": "Subtracting, 2 apples cost $1.20, so one apple costs $0.60."
 },
 {
  "id": "p083",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "A farm has chickens and cows with 30 heads and 74 legs in all. How many cows are there?",
  "choices": [
   "7",
   "8",
   "10",
   "12",
   "23"
  ],
  "ans": 0,
  "sol": "If all 30 were chickens there would be 60 legs. Each cow adds 2 more, and 14 extra legs means 7 cows."
 },
 {
  "id": "p084",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 2,
  "q": "Jo has twice as many stickers as Max. After Jo gives Max 10 stickers, they have the same number. How many stickers do they have together?",
  "choices": [
   "30",
   "40",
   "45",
   "50",
   "60"
  ],
  "ans": 4,
  "sol": "2M − 10 = M + 10, so M = 20 and Jo has 40. Together they have 60."
 },
 {
  "id": "p085",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 1,
  "q": "A class of 28 students has boys and girls in the ratio 3 : 4. How many more girls than boys are there?",
  "choices": [
   "1",
   "3",
   "4",
   "7",
   "12"
  ],
  "ans": 2,
  "sol": "There are 7 parts of 4 students: 12 boys and 16 girls, so 4 more girls."
 },
 {
  "id": "p086",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 2,
  "q": "What is 1 + 4 + 7 + 10 + … + 58?",
  "choices": [
   "590",
   "600",
   "610",
   "620",
   "630"
  ],
  "ans": 0,
  "sol": "There are (58 − 1) ÷ 3 + 1 = 20 terms, averaging (1 + 58) ÷ 2 = 29.5, so the sum is 590."
 },
 {
  "id": "p087",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 1,
  "q": "How many terms are in the sequence 5, 12, 19, …, 201?",
  "choices": [
   "26",
   "27",
   "28",
   "29",
   "30"
  ],
  "ans": 3,
  "sol": "(201 − 5) ÷ 7 + 1 = 28 + 1 = 29."
 },
 {
  "id": "p088",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 1,
  "q": "The sequence 1, 3, 6, 10, 15, … adds one more each time (2, then 3, then 4, …). What is the 12th term?",
  "choices": [
   "66",
   "72",
   "78",
   "84",
   "91"
  ],
  "ans": 2,
  "sol": "The nth term is 1 + 2 + … + n, so the 12th is 12 × 13 ÷ 2 = 78."
 },
 {
  "id": "p089",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 1,
  "q": "The letters ABCDE repeat forever: ABCDEABCDE… What is the 2027th letter?",
  "choices": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "ans": 1,
  "sol": "2027 = 5 × 405 + 2, so it is the 2nd letter of the block, B."
 },
 {
  "id": "p090",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 2,
  "q": "A father and son have ages that add to 50. In 5 years the father will be three times as old as the son. How old is the father now?",
  "choices": [
   "35",
   "38",
   "40",
   "42",
   "45"
  ],
  "ans": 2,
  "sol": "f + 5 = 3(s + 5) gives f = 3s + 10. Then 4s + 10 = 50, so s = 10 and f = 40."
 },
 {
  "id": "p091",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 2,
  "q": "4 painters paint 4 rooms in 4 hours. At that rate, how many hours do 8 painters need to paint 16 rooms?",
  "choices": [
   "6",
   "8",
   "12",
   "16",
   "32"
  ],
  "ans": 1,
  "sol": "Each painter paints 1/4 room per hour, so 8 painters paint 2 rooms per hour and need 8 hours for 16."
 },
 {
  "id": "p092",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 2,
  "q": "A tap fills a tank in 12 minutes and a drain empties it in 20 minutes. With both open, how many minutes does it take to fill the empty tank?",
  "choices": [
   "8",
   "15",
   "24",
   "30",
   "32"
  ],
  "ans": 3,
  "sol": "Each minute the tank gains 1/12 − 1/20 = 1/30, so it takes 30 minutes."
 },
 {
  "id": "p093",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 1,
  "q": "Two trains are 300 miles apart and travel toward each other at 70 mph and 80 mph. How many hours until they meet?",
  "choices": [
   "1.5",
   "2",
   "2.5",
   "3",
   "4"
  ],
  "ans": 1,
  "sol": "They close the gap at 150 mph, so 300 ÷ 150 = 2 hours."
 },
 {
  "id": "p094",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 3,
  "q": "Lia walks to school. At 3 mph she arrives 10 minutes late; at 4 mph she arrives 5 minutes early. How many miles does she walk?",
  "choices": [
   "1",
   "1.5",
   "2",
   "2.5",
   "3"
  ],
  "ans": 4,
  "sol": "The two times differ by 15 minutes: d/3 − d/4 = 1/4 hour, so d/12 = 1/4 and d = 3."
 },
 {
  "id": "p095",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 1,
  "q": "What is 2¹⁰ ÷ 4³?",
  "choices": [
   "2",
   "4",
   "8",
   "16",
   "32"
  ],
  "ans": 3,
  "sol": "4³ = 2⁶, so 2¹⁰ ÷ 2⁶ = 2⁴ = 16."
 },
 {
  "id": "p096",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 2,
  "q": "If 3ˣ = 81, what is 3ˣ⁺²?",
  "choices": [
   "162",
   "243",
   "324",
   "486",
   "729"
  ],
  "ans": 4,
  "sol": "3ˣ⁺² = 3ˣ × 9 = 81 × 9 = 729."
 },
 {
  "id": "p097",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 2,
  "q": "2⁵ + 2⁵ + 2⁵ + 2⁵ equals 2 to what power?",
  "choices": [
   "6",
   "7",
   "9",
   "10",
   "20"
  ],
  "ans": 1,
  "sol": "Four copies of 2⁵ is 2² × 2⁵ = 2⁷."
 },
 {
  "id": "p098",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 1,
  "q": "Define a ★ b = a × b − a − b. What is (3 ★ 4) ★ 2?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 1,
  "sol": "3 ★ 4 = 12 − 3 − 4 = 5, and 5 ★ 2 = 10 − 5 − 2 = 3."
 },
 {
  "id": "p099",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 2,
  "q": "Define a ◇ b = a² − b². If 5 ◇ x = 16 and x is positive, what is x?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "9"
  ],
  "ans": 0,
  "sol": "25 − x² = 16, so x² = 9 and x = 3."
 },
 {
  "id": "p100",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 1,
  "q": "A trapezoid has parallel sides 8 and 14 and height 5. What is its area?",
  "choices": [
   "50",
   "55",
   "60",
   "70",
   "110"
  ],
  "ans": 1,
  "sol": "Area = (8 + 14) ÷ 2 × 5 = 55."
 },
 {
  "id": "p101",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 1,
  "q": "A 4 by 4 square is cut from two corners of a 10 by 10 square. What is the area that remains?",
  "choices": [
   "36",
   "52",
   "64",
   "68",
   "84"
  ],
  "ans": 3,
  "sol": "The big square has area 100. Each cut-off corner is a 4 by 4 square of area 16, and two are removed: 100 − 2 × 16 = 68."
 },
 {
  "id": "p102",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 2,
  "q": "A rectangle's length is 3 times its width, and its perimeter is 48. What is its area?",
  "choices": [
   "108",
   "112",
   "120",
   "128",
   "144"
  ],
  "ans": 0,
  "sol": "2(3w + w) = 48 gives w = 6, so the rectangle is 18 by 6 with area 108."
 },
 {
  "id": "p103",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 1,
  "q": "Six 1-by-1 squares are joined to form a 2-by-3 rectangle. What is the perimeter of the rectangle?",
  "choices": [
   "8",
   "10",
   "12",
   "14",
   "24"
  ],
  "ans": 1,
  "sol": "The rectangle is 2 by 3, so its perimeter is 2(2 + 3) = 10."
 },
 {
  "id": "p104",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "Two parallel lines are cut by a transversal. Two same-side interior angles measure (3x + 10)° and (2x + 20)°. What is x?",
  "choices": [
   "25",
   "30",
   "35",
   "40",
   "45"
  ],
  "ans": 1,
  "sol": "Same-side interior angles add to 180°: 5x + 30 = 180, so x = 30."
 },
 {
  "id": "p105",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "The supplement of an angle is 4 times its complement. What is the angle, in degrees?",
  "choices": [
   "36",
   "45",
   "54",
   "60",
   "75"
  ],
  "ans": 3,
  "sol": "180 − a = 4(90 − a) gives 3a = 180, so a = 60."
 },
 {
  "id": "p106",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 2,
  "q": "A triangle has sides 7, 10 and x, where x is a whole number. How many values of x are possible?",
  "choices": [
   "11",
   "12",
   "13",
   "14",
   "17"
  ],
  "ans": 2,
  "sol": "By the triangle inequality 3 < x < 17, so x can be 4 through 16: 13 values."
 },
 {
  "id": "p107",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 1,
  "q": "An isosceles triangle has a vertex angle of 40°. What is each base angle, in degrees?",
  "choices": [
   "40",
   "50",
   "60",
   "70",
   "80"
  ],
  "ans": 3,
  "sol": "The base angles share 180 − 40 = 140°, so each is 70°."
 },
 {
  "id": "p108",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 2,
  "q": "An equilateral triangle has perimeter 18. What is its area?",
  "choices": [
   "6√3",
   "9√3",
   "12√3",
   "18√3",
   "36"
  ],
  "ans": 1,
  "sol": "Each side is 6, and an equilateral triangle with side s has area (√3/4)s² = 9√3."
 },
 {
  "id": "p109",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 2,
  "q": "How many diagonals does a decagon (10-sided polygon) have?",
  "choices": [
   "27",
   "35",
   "40",
   "45",
   "90"
  ],
  "ans": 1,
  "sol": "Each vertex joins 7 others by a diagonal, and each diagonal is counted twice: 10 × 7 ÷ 2 = 35."
 },
 {
  "id": "p110",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 1,
  "q": "What is the sum of the interior angles of a hexagon, in degrees?",
  "choices": [
   "360",
   "540",
   "600",
   "720",
   "1080"
  ],
  "ans": 3,
  "sol": "(6 − 2) × 180 = 720."
 },
 {
  "id": "p111",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 1,
  "q": "A 13-foot ladder leans against a wall with its foot 5 feet from the wall. How high up the wall does it reach, in feet?",
  "choices": [
   "9",
   "10",
   "11",
   "12",
   "13"
  ],
  "ans": 3,
  "sol": "√(13² − 5²) = √144 = 12."
 },
 {
  "id": "p112",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "What is the length of a diagonal of a 9 by 40 rectangle?",
  "choices": [
   "41",
   "42",
   "45",
   "49",
   "51"
  ],
  "ans": 0,
  "sol": "√(81 + 1600) = √1681 = 41."
 },
 {
  "id": "p113",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 1,
  "q": "A circle has circumference 10π. What is its area?",
  "choices": [
   "5π",
   "10π",
   "20π",
   "25π",
   "100π"
  ],
  "ans": 3,
  "sol": "The radius is 5, so the area is 25π."
 },
 {
  "id": "p114",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 2,
  "q": "How many 2 × 2 × 2 cubes fit exactly inside a 6 × 8 × 10 box?",
  "choices": [
   "60",
   "80",
   "96",
   "120",
   "240"
  ],
  "ans": 0,
  "sol": "3 × 4 × 5 = 60 cubes."
 },
 {
  "id": "p115",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 2,
  "q": "What is the volume of a cylinder with radius 3 and height 4?",
  "choices": [
   "24π",
   "36π",
   "48π",
   "72π",
   "144π"
  ],
  "ans": 1,
  "sol": "V = πr²h = π × 9 × 4 = 36π."
 },
 {
  "id": "p116",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 2,
  "q": "A cube has volume 64. What is its surface area?",
  "choices": [
   "72",
   "84",
   "90",
   "96",
   "128"
  ],
  "ans": 3,
  "sol": "The edge is 4, so the surface area is 6 × 16 = 96."
 },
 {
  "id": "p117",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 1,
  "q": "Two 1 × 1 × 1 cubes are glued face to face. What is the surface area of the new solid?",
  "choices": [
   "8",
   "10",
   "11",
   "12",
   "14"
  ],
  "ans": 1,
  "sol": "Two cubes have 12 faces, and gluing hides 2 of them, leaving 10."
 },
 {
  "id": "p118",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 1,
  "q": "What is the midpoint of the segment from (2, −4) to (8, 6)?",
  "choices": [
   "(3, 5)",
   "(5, 1)",
   "(5, 2)",
   "(6, 2)",
   "(10, 2)"
  ],
  "ans": 1,
  "sol": "Average the coordinates: ((2 + 8)/2, (−4 + 6)/2) = (5, 1)."
 },
 {
  "id": "p119",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 1,
  "q": "What is the slope of the line through (1, 2) and (4, 11)?",
  "choices": [
   "1/3",
   "1",
   "2",
   "2.5",
   "3"
  ],
  "ans": 4,
  "sol": "Slope = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3."
 },
 {
  "id": "p120",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 1,
  "q": "A 4 inch by 6 inch photo is enlarged so that its short side is 10 inches. How long is the long side, in inches?",
  "choices": [
   "15",
   "16",
   "18",
   "20",
   "24"
  ],
  "ans": 0,
  "sol": "The scale factor is 10/4 = 2.5, so the long side is 6 × 2.5 = 15."
 },
 {
  "id": "p121",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 2,
  "q": "Each side of a square is increased by 50%. By what percent does the area increase?",
  "choices": [
   "100",
   "125",
   "150",
   "200",
   "225"
  ],
  "ans": 1,
  "sol": "The area is multiplied by 1.5² = 2.25, an increase of 125%."
 },
 {
  "id": "p122",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 1,
  "q": "A 2-meter pole casts a 3-meter shadow. At the same time a tree casts a 24-meter shadow. How tall is the tree, in meters?",
  "choices": [
   "12",
   "16",
   "18",
   "32",
   "36"
  ],
  "ans": 1,
  "sol": "Heights and shadows are in the same ratio: 24 × 2/3 = 16."
 },
 {
  "id": "p123",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 1,
  "q": "How many lines of symmetry does a regular hexagon have?",
  "choices": [
   "2",
   "3",
   "4",
   "6",
   "12"
  ],
  "ans": 3,
  "sol": "3 lines pass through opposite vertices and 3 through midpoints of opposite sides."
 },
 {
  "id": "p124",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 1,
  "q": "The point (3, 5) is reflected over the y-axis and then over the x-axis. Where does it end up?",
  "choices": [
   "(3, −5)",
   "(−3, 5)",
   "(−3, −5)",
   "(5, 3)",
   "(−5, −3)"
  ],
  "ans": 2,
  "sol": "Reflecting over the y-axis gives (−3, 5); then over the x-axis gives (−3, −5)."
 },
 {
  "id": "p125",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 2,
  "q": "The point (2, 7) is rotated 90° counterclockwise about the origin. Where does it land?",
  "choices": [
   "(7, −2)",
   "(−7, 2)",
   "(−2, 7)",
   "(2, −7)",
   "(−7, −2)"
  ],
  "ans": 1,
  "sol": "A 90° counterclockwise rotation sends (x, y) to (−y, x), so (2, 7) goes to (−7, 2)."
 },
 {
  "id": "p126",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 1,
  "q": "How many three-digit numbers have only odd digits?",
  "choices": [
   "100",
   "125",
   "150",
   "250",
   "500"
  ],
  "ans": 1,
  "sol": "Each of the three digits has 5 choices (1, 3, 5, 7, 9): 5³ = 125."
 },
 {
  "id": "p127",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 2,
  "q": "Ben has 4 shirts, 3 pairs of pants and 2 hats. An outfit is a shirt, pants, and either one hat or no hat. How many outfits are possible?",
  "choices": [
   "9",
   "24",
   "26",
   "36",
   "48"
  ],
  "ans": 3,
  "sol": "4 × 3 × (2 + 1) = 36."
 },
 {
  "id": "p128",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 2,
  "q": "In how many ways can 5 people stand in a line if Al and Bo must stand next to each other?",
  "choices": [
   "24",
   "36",
   "48",
   "60",
   "120"
  ],
  "ans": 2,
  "sol": "Treat Al and Bo as one block: 4! = 24 orders, times 2 for the order inside the block."
 },
 {
  "id": "p129",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 1,
  "q": "How many arrangements of the letters M, A, T, H (each used once) start with M?",
  "choices": [
   "4",
   "6",
   "12",
   "18",
   "24"
  ],
  "ans": 1,
  "sol": "The other 3 letters can be arranged in 3! = 6 ways."
 },
 {
  "id": "p130",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 1,
  "q": "In how many ways can a committee of 3 be chosen from 8 people?",
  "choices": [
   "56",
   "64",
   "112",
   "168",
   "336"
  ],
  "ans": 0,
  "sol": "C(8, 3) = 8 × 7 × 6 ÷ 6 = 56."
 },
 {
  "id": "p131",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 2,
  "q": "A team of 2 boys and 2 girls is chosen from 5 boys and 4 girls. How many teams are possible?",
  "choices": [
   "36",
   "45",
   "54",
   "60",
   "90"
  ],
  "ans": 3,
  "sol": "C(5, 2) × C(4, 2) = 10 × 6 = 60."
 },
 {
  "id": "p132",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 2,
  "q": "Seven points are marked on a circle. How many triangles have all three vertices among these points?",
  "choices": [
   "21",
   "28",
   "35",
   "42",
   "210"
  ],
  "ans": 2,
  "sol": "Any 3 of the 7 points make a triangle: C(7, 3) = 35."
 },
 {
  "id": "p133",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 2,
  "q": "Moving only right or up along grid lines, how many shortest paths go from (0, 0) to (3, 3) without passing through (1, 1)?",
  "choices": [
   "6",
   "8",
   "10",
   "12",
   "14"
  ],
  "ans": 1,
  "sol": "There are C(6, 3) = 20 paths in all, and 2 × C(4, 2) = 12 pass through (1, 1). 20 − 12 = 8."
 },
 {
  "id": "p134",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 1,
  "q": "Moving only right or up, how many shortest paths go from (0, 0) to (5, 2)?",
  "choices": [
   "7",
   "14",
   "21",
   "28",
   "35"
  ],
  "ans": 2,
  "sol": "Choose which 2 of the 7 steps go up: C(7, 2) = 21."
 },
 {
  "id": "p135",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 2,
  "q": "In a class of 30, 18 play soccer, 15 play chess, and 5 play neither. How many play both?",
  "choices": [
   "2",
   "5",
   "7",
   "8",
   "10"
  ],
  "ans": 3,
  "sol": "25 students play at least one, so 18 + 15 − 25 = 8 play both."
 },
 {
  "id": "p136",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 2,
  "q": "How many integers from 1 to 60 are divisible by neither 2 nor 3?",
  "choices": [
   "18",
   "20",
   "24",
   "30",
   "40"
  ],
  "ans": 1,
  "sol": "60 − 30 − 20 + 10 = 20."
 },
 {
  "id": "p137",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "How many two-digit numbers have a tens digit greater than their units digit?",
  "choices": [
   "36",
   "40",
   "45",
   "50",
   "54"
  ],
  "ans": 2,
  "sol": "With tens digit t, the units digit can be 0 to t − 1, giving 1 + 2 + … + 9 = 45."
 },
 {
  "id": "p138",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "In how many ways can you make 25 cents using pennies, nickels and dimes?",
  "choices": [
   "9",
   "10",
   "11",
   "12",
   "13"
  ],
  "ans": 3,
  "sol": "With 0, 1 or 2 dimes, the rest can use 0 to 5, 0 to 3, or 0 to 1 nickels: 6 + 4 + 2 = 12."
 },
 {
  "id": "p139",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 1,
  "q": "How many positive integers less than 100 have digits whose product is 12?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "ans": 0,
  "sol": "The numbers are 26, 62, 34 and 43."
 },
 {
  "id": "p140",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 1,
  "q": "A whole number from 1 to 20 is chosen at random. What is the probability it is prime?",
  "choices": [
   "1/4",
   "3/10",
   "7/20",
   "2/5",
   "9/20"
  ],
  "ans": 3,
  "sol": "The primes are 2, 3, 5, 7, 11, 13, 17, 19: 8 of 20, which is 2/5."
 },
 {
  "id": "p141",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 1,
  "q": "Three fair coins are flipped. What is the probability of getting at least two heads?",
  "choices": [
   "3/8",
   "1/2",
   "5/8",
   "3/4",
   "7/8"
  ],
  "ans": 1,
  "sol": "3 outcomes have exactly two heads and 1 has three, so 4 of 8 = 1/2."
 },
 {
  "id": "p142",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 2,
  "q": "Roll a fair die. You win the number of dollars shown if it is even, and nothing if it is odd. What are your expected winnings?",
  "choices": [
   "$2",
   "$2.50",
   "$3",
   "$3.50",
   "$4"
  ],
  "ans": 0,
  "sol": "(2 + 4 + 6) ÷ 6 = $2."
 },
 {
  "id": "p143",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 2,
  "q": "A spinner lands on 10 points with probability 1/2, 20 points with probability 1/3, and 50 points with probability 1/6. What is the expected score?",
  "choices": [
   "10",
   "15",
   "18",
   "20",
   "25"
  ],
  "ans": 3,
  "sol": "5 + 20/3 + 50/6 = 5 + 20/3 + 25/3 = 20."
 },
 {
  "id": "p144",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 1,
  "q": "The average of seven consecutive integers is 20. What is the largest of them?",
  "choices": [
   "20",
   "21",
   "22",
   "23",
   "24"
  ],
  "ans": 3,
  "sol": "The middle number is 20, so the numbers are 17 to 23."
 },
 {
  "id": "p145",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 2,
  "q": "Kai's average on 4 tests is 85. What score does Kai need on the 5th test to raise the average to 88?",
  "choices": [
   "88",
   "91",
   "94",
   "97",
   "100"
  ],
  "ans": 4,
  "sol": "5 × 88 − 4 × 85 = 440 − 340 = 100."
 },
 {
  "id": "p146",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 1,
  "q": "What is the median of 12, 7, 3, 9, 15, 7?",
  "choices": [
   "8",
   "8.5",
   "9",
   "9.5",
   "10.5"
  ],
  "ans": 0,
  "sol": "In order: 3, 7, 7, 9, 12, 15. The median is (7 + 9) ÷ 2 = 8."
 },
 {
  "id": "p147",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 3,
  "q": "Five positive integers have mean 6, median 5, and a unique mode of 3. What is the largest possible value among them?",
  "choices": [
   "9",
   "11",
   "12",
   "13",
   "14"
  ],
  "ans": 3,
  "sol": "The list is 3, 3, 5, d, e with d + e = 19. Neither 5 nor any other value may appear twice, so d is at least 6 and e is at most 13."
 },
 {
  "id": "p148",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 2,
  "q": "Class A has 20 students with an average score of 80. Class B has 30 students with an average of 90. What is the average of all 50 students?",
  "choices": [
   "82",
   "84",
   "85",
   "86",
   "88"
  ],
  "ans": 3,
  "sol": "(20 × 80 + 30 × 90) ÷ 50 = 4300 ÷ 50 = 86."
 },
 {
  "id": "p149",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 2,
  "q": "2 kg of nuts at $6 per kg are mixed with 3 kg at $11 per kg. What does the mixture cost per kg?",
  "choices": [
   "$8.50",
   "$9.00",
   "$9.50",
   "$10.00",
   "$10.50"
  ],
  "ans": 1,
  "sol": "Total cost $12 + $33 = $45 for 5 kg, so $9.00 per kg."
 },
 {
  "id": "p150",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 2,
  "q": "How many times between 12:00 and 1:00 do the hands of a clock form a right angle?",
  "choices": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "ans": 2,
  "sol": "The minute hand gains 5.5° per minute on the hour hand, reaching 90° at about 12:16 and 270° at about 12:49."
 },
 {
  "id": "p151",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 1,
  "q": "What is the smaller angle between the hands of a clock at 9:30, in degrees?",
  "choices": [
   "90",
   "95",
   "100",
   "105",
   "120"
  ],
  "ans": 3,
  "sol": "The hour hand is at 285° and the minute hand at 180°, so the angle is 105°."
 },
 {
  "id": "p152",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 2,
  "q": "A year that is not a leap year starts on a Friday. How many Fridays does it have?",
  "choices": [
   "50",
   "51",
   "52",
   "53",
   "54"
  ],
  "ans": 3,
  "sol": "365 = 52 × 7 + 1, so the extra day is a Friday, giving 53 Fridays."
 },
 {
  "id": "p153",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 1,
  "q": "Today is Tuesday. What day of the week will it be 100 days from today?",
  "choices": [
   "Wednesday",
   "Thursday",
   "Friday",
   "Saturday",
   "Sunday"
  ],
  "ans": 1,
  "sol": "100 = 14 × 7 + 2, so it is 2 days after Tuesday."
 },
 {
  "id": "p154",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "Amy, Ben, Cal and Dee finished a race in places 1 to 4 with no ties. Ben was neither first nor last. Amy finished right before Dee. Cal beat Ben. Who finished third?",
  "choices": [
   "Amy",
   "Ben",
   "Cal",
   "Dee",
   "It cannot be determined"
  ],
  "ans": 0,
  "sol": "If Ben were third, Amy and Dee could not finish back to back. So Ben was second, Cal first, Amy third and Dee fourth."
 },
 {
  "id": "p155",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "On an island, knights always tell the truth and knaves always lie. A says, \"B is a knave.\" B says, \"A and I are both knights.\" What are A and B?",
  "choices": [
   "Both knights",
   "Both knaves",
   "A is a knight, B is a knave",
   "A is a knave, B is a knight",
   "It cannot be determined"
  ],
  "ans": 2,
  "sol": "If B were a knight, A would be a knight too, but then A's statement would be false. So B is a knave, A's statement is true, and A is a knight."
 },
 {
  "id": "p156",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 1,
  "q": "A drawer has 5 red, 5 blue and 5 green socks. In the dark, how many socks must you take to be sure of getting two of the same color?",
  "choices": [
   "2",
   "3",
   "4",
   "6",
   "11"
  ],
  "ans": 2,
  "sol": "With 3 socks you might get one of each color; the 4th sock must match one of them."
 },
 {
  "id": "p157",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 1,
  "q": "Five students read books this month: Ana 12, Ben 8, Cy 15, Di 5 and Ed 10. What percent of all the books did Cy read?",
  "choices": [
   "15%",
   "20%",
   "25%",
   "30%",
   "35%"
  ],
  "ans": 3,
  "sol": "The total is 50 books, and 15 of 50 is 30%."
 },
 {
  "id": "p158",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "A shop sold 40 items on Monday, 25 on Tuesday, 35 on Wednesday, 50 on Thursday and 30 on Friday. By what percent did sales increase from Tuesday to Thursday?",
  "choices": [
   "25%",
   "50%",
   "75%",
   "100%",
   "125%"
  ],
  "ans": 3,
  "sol": "Sales went from 25 to 50, an increase of 25, which is 100% of 25."
 },
 {
  "id": "p159",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 1,
  "q": "Which fraction is between 2/5 and 1/2?",
  "choices": [
   "1/3",
   "3/10",
   "4/9",
   "5/9",
   "3/5"
  ],
  "ans": 2,
  "sol": "2/5 = 0.4, 1/2 = 0.5 and 4/9 ≈ 0.444. The others are below 0.4 or above 0.5."
 },
 {
  "id": "p160",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 2,
  "q": "What is 1 − 1/2 + 1/3 − 1/4 + 1/5 − 1/6?",
  "choices": [
   "1/2",
   "37/60",
   "2/3",
   "7/10",
   "49/60"
  ],
  "ans": 1,
  "sol": "Over 60: 60 − 30 + 20 − 15 + 12 − 10 = 37, so the value is 37/60."
 },
 {
  "id": "p161",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 2,
  "q": "A tank is 3/8 full. After 15 liters are added it is 5/8 full. How many liters does the full tank hold?",
  "choices": [
   "40",
   "48",
   "60",
   "75",
   "120"
  ],
  "ans": 2,
  "sol": "15 liters is 5/8 − 3/8 = 1/4 of the tank, so the tank holds 60 liters."
 },
 {
  "id": "p162",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 1,
  "q": "What is 0.1 + 0.02 + 0.003 + 0.0004?",
  "choices": [
   "0.0234",
   "0.1234",
   "0.1243",
   "0.4321",
   "1.234"
  ],
  "ans": 1,
  "sol": "Line up the place values: 0.1 + 0.02 + 0.003 + 0.0004 = 0.1234."
 },
 {
  "id": "p163",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 1,
  "q": "Which fraction equals 0.375?",
  "choices": [
   "3/80",
   "7/20",
   "3/8",
   "3/7",
   "5/8"
  ],
  "ans": 2,
  "sol": "0.375 = 375/1000 = 3/8."
 },
 {
  "id": "p164",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 1,
  "q": "What is 2.5 × 4.8?",
  "choices": [
   "10",
   "11.2",
   "12",
   "12.4",
   "13"
  ],
  "ans": 2,
  "sol": "2.5 × 4.8 = 2.5 × 4 + 2.5 × 0.8 = 10 + 2 = 12."
 },
 {
  "id": "p165",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 2,
  "q": "A class of 25 students is 60% girls. Then 5 more boys join. What percent of the class are girls now?",
  "choices": [
   "40%",
   "45%",
   "50%",
   "55%",
   "60%"
  ],
  "ans": 2,
  "sol": "There are 15 girls. The class grows to 30, and 15 of 30 is 50%."
 },
 {
  "id": "p166",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 1,
  "q": "After a 25% discount a shirt costs $36. What was the original price?",
  "choices": [
   "$27",
   "$45",
   "$48",
   "$50",
   "$54"
  ],
  "ans": 2,
  "sol": "$36 is 75% of the price, so the price was 36 ÷ 0.75 = $48."
 },
 {
  "id": "p167",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 1,
  "q": "What is 15% of 80 plus 80% of 15?",
  "choices": [
   "12",
   "18",
   "24",
   "30",
   "36"
  ],
  "ans": 2,
  "sol": "Both parts equal 0.15 × 80 = 12, so the total is 24."
 },
 {
  "id": "p168",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 1,
  "q": "On a map, 1 cm stands for 5 km. Two towns are 7.4 cm apart on the map. How many km apart are they?",
  "choices": [
   "7.4",
   "32",
   "35",
   "37",
   "74"
  ],
  "ans": 3,
  "sol": "Each centimetre on the map is 5 km, so 7.4 cm is 7.4 × 5 = 37 km."
 },
 {
  "id": "p169",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 2,
  "q": "If a : b = 2 : 3 and b : c = 4 : 5, what is a : c?",
  "choices": [
   "2 : 5",
   "6 : 15",
   "8 : 15",
   "3 : 5",
   "10 : 12"
  ],
  "ans": 2,
  "sol": "Use b = 12: then a = 8 and c = 15, so a : c = 8 : 15."
 },
 {
  "id": "p170",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 2,
  "q": "6 machines make 240 parts in 5 hours. At the same rate, how many parts do 9 machines make in 2 hours?",
  "choices": [
   "96",
   "120",
   "144",
   "180",
   "216"
  ],
  "ans": 2,
  "sol": "One machine makes 240 ÷ 30 = 8 parts per hour, so 9 × 2 × 8 = 144."
 },
 {
  "id": "p171",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 1,
  "q": "What is 6 + 6 × 6 − 6 ÷ 6?",
  "choices": [
   "1",
   "11",
   "35",
   "41",
   "71"
  ],
  "ans": 3,
  "sol": "Multiply and divide first: 6 + 36 − 1 = 41."
 },
 {
  "id": "p172",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 1,
  "q": "What is (2 + 3)² − 2² − 3²?",
  "choices": [
   "0",
   "6",
   "10",
   "12",
   "25"
  ],
  "ans": 3,
  "sol": "(2 + 3)² = 25. Subtract 2² = 4 and 3² = 9: 25 − 4 − 9 = 12. (This is the cross term 2 × 2 × 3.)"
 },
 {
  "id": "p173",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 1,
  "q": "What is 100 ÷ 4 ÷ 5 × 2?",
  "choices": [
   "2.5",
   "5",
   "10",
   "40",
   "50"
  ],
  "ans": 2,
  "sol": "Work left to right: 100 ÷ 4 = 25, 25 ÷ 5 = 5, 5 × 2 = 10."
 },
 {
  "id": "p174",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 1,
  "q": "How many minutes are in one week?",
  "choices": [
   "1440",
   "8640",
   "10080",
   "10800",
   "40320"
  ],
  "ans": 2,
  "sol": "7 × 24 × 60 = 10080."
 },
 {
  "id": "p175",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 1,
  "q": "A car uses 6 liters of fuel for every 100 km. How many liters does it use for 350 km?",
  "choices": [
   "18",
   "20",
   "21",
   "24",
   "35"
  ],
  "ans": 2,
  "sol": "350 km is 3.5 hundreds of km, and 3.5 × 6 = 21 liters."
 },
 {
  "id": "p176",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 2,
  "q": "One inch is 2.54 cm. To the nearest whole inch, how many inches are in 1 meter?",
  "choices": [
   "36",
   "38",
   "39",
   "40",
   "254"
  ],
  "ans": 2,
  "sol": "100 ÷ 2.54 ≈ 39.4, which rounds to 39."
 },
 {
  "id": "p177",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 2,
  "q": "A lunch costs $8.40 and Ana adds a 15% tip. What is the total?",
  "choices": [
   "$9.24",
   "$9.56",
   "$9.66",
   "$9.76",
   "$10.20"
  ],
  "ans": 2,
  "sol": "15% of $8.40 is $1.26, so the total is $9.66."
 },
 {
  "id": "p178",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 1,
  "q": "Apples are sold at 3 for $2. How much do 18 apples cost?",
  "choices": [
   "$6",
   "$9",
   "$10",
   "$12",
   "$36"
  ],
  "ans": 3,
  "sol": "18 apples is 6 groups of 3, so 6 × $2 = $12."
 },
 {
  "id": "p179",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 2,
  "q": "Maya earns $12 an hour, and 1.5 times that rate for every hour over 40 in a week. How much does she earn for 46 hours?",
  "choices": [
   "$552",
   "$564",
   "$576",
   "$588",
   "$828"
  ],
  "ans": 3,
  "sol": "40 × 12 = $480, plus 6 × 18 = $108, for $588."
 },
 {
  "id": "p180",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 1,
  "q": "Which whole number is closest to √50?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "25"
  ],
  "ans": 2,
  "sol": "7² = 49 is very close to 50, so √50 ≈ 7.07."
 },
 {
  "id": "p181",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 1,
  "q": "Which is closest to 0.49 × 301?",
  "choices": [
   "15",
   "50",
   "150",
   "300",
   "1500"
  ],
  "ans": 2,
  "sol": "0.49 is about 1/2 and 301 is about 300, so the product is about 150."
 },
 {
  "id": "p182",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 2,
  "q": "Which of these is the largest?",
  "choices": [
   "2¹⁰",
   "10³",
   "3⁶",
   "5⁴",
   "6⁴"
  ],
  "ans": 4,
  "sol": "They equal 1024, 1000, 729, 625 and 1296, so 6⁴ is the largest."
 },
 {
  "id": "p183",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 1,
  "q": "What is −8 − (−3) × 4?",
  "choices": [
   "−20",
   "−12",
   "−4",
   "4",
   "20"
  ],
  "ans": 3,
  "sol": "(−3) × 4 = −12, and −8 − (−12) = 4."
 },
 {
  "id": "p184",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 1,
  "q": "What is (−1) multiplied by itself 2027 times?",
  "choices": [
   "−2027",
   "−1",
   "0",
   "1",
   "2027"
  ],
  "ans": 1,
  "sol": "An odd number of factors of −1 gives −1."
 },
 {
  "id": "p185",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 2,
  "q": "What is the sum of all the integers from −10 to 12?",
  "choices": [
   "0",
   "11",
   "22",
   "23",
   "33"
  ],
  "ans": 3,
  "sol": "The numbers −10 to 10 cancel out, leaving 11 + 12 = 23."
 },
 {
  "id": "p186",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 2,
  "q": "How many positive divisors does 360 have?",
  "choices": [
   "18",
   "20",
   "24",
   "30",
   "36"
  ],
  "ans": 2,
  "sol": "360 = 2³ × 3² × 5, so it has 4 × 3 × 2 = 24 divisors."
 },
 {
  "id": "p187",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 2,
  "q": "How many positive integers less than 50 have an odd number of positive divisors?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "24"
  ],
  "ans": 2,
  "sol": "Only perfect squares have an odd number of divisors: 1, 4, 9, 16, 25, 36, 49."
 },
 {
  "id": "p188",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 3,
  "q": "What is the product of all the positive divisors of 12?",
  "choices": [
   "144",
   "288",
   "864",
   "1728",
   "20736"
  ],
  "ans": 3,
  "sol": "The divisors pair up to make 12: (1, 12), (2, 6), (3, 4). So the product is 12³ = 1728."
 },
 {
  "id": "p189",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 1,
  "q": "How many prime numbers are less than 30?",
  "choices": [
   "8",
   "9",
   "10",
   "11",
   "12"
  ],
  "ans": 2,
  "sol": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29."
 },
 {
  "id": "p190",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 1,
  "q": "The product of two prime numbers is 91. What is their sum?",
  "choices": [
   "14",
   "18",
   "20",
   "22",
   "92"
  ],
  "ans": 2,
  "sol": "91 = 7 × 13, and 7 + 13 = 20."
 },
 {
  "id": "p191",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 3,
  "q": "How many zeros are at the end of 25! = 25 × 24 × … × 1?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "10"
  ],
  "ans": 2,
  "sol": "Count factors of 5: 25 ÷ 5 = 5, plus 25 ÷ 25 = 1 more, so 6 zeros."
 },
 {
  "id": "p192",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 2,
  "q": "The three-digit number 5d2 is divisible by both 3 and 4. What is the digit d?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 2,
  "sol": "For 4, d2 must be divisible by 4, so d is odd. For 3, 7 + d must be a multiple of 3, so d is 2, 5 or 8. Only 5 works."
 },
 {
  "id": "p193",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 1,
  "q": "How many three-digit numbers are multiples of 11?",
  "choices": [
   "80",
   "81",
   "82",
   "89",
   "90"
  ],
  "ans": 1,
  "sol": "They run from 110 = 11 × 10 to 990 = 11 × 90, which is 81 numbers."
 },
 {
  "id": "p194",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 1,
  "q": "Which number is divisible by 6 but not by 9?",
  "choices": [
   "126",
   "234",
   "312",
   "423",
   "612"
  ],
  "ans": 2,
  "sol": "312 is even with digit sum 6, so it is divisible by 6 but not 9. 126, 234 and 612 have digit sum 9, and 423 is odd."
 },
 {
  "id": "p195",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 2,
  "q": "What is the remainder when 7¹⁰⁰ is divided by 5?",
  "choices": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "ans": 1,
  "sol": "Powers of 7 end in 7, 9, 3, 1 in a cycle of 4. 7¹⁰⁰ ends in 1, so the remainder is 1."
 },
 {
  "id": "p196",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 1,
  "q": "It is 3:00 PM now. What time will it be 100 hours from now?",
  "choices": [
   "7:00 AM",
   "11:00 AM",
   "3:00 PM",
   "4:00 PM",
   "7:00 PM"
  ],
  "ans": 4,
  "sol": "100 = 4 × 24 + 4, so it is 4 hours after 3:00 PM."
 },
 {
  "id": "p197",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 2,
  "q": "A number leaves remainder 4 when divided by 6. What is the remainder when twice the number is divided by 6?",
  "choices": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "ans": 2,
  "sol": "Twice the number leaves 2 × 4 = 8, and 8 leaves remainder 2 when divided by 6."
 },
 {
  "id": "p198",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 1,
  "q": "What is the least common multiple of 12, 15 and 20?",
  "choices": [
   "30",
   "60",
   "120",
   "180",
   "3600"
  ],
  "ans": 1,
  "sol": "60 is the smallest number that 12, 15 and 20 all divide."
 },
 {
  "id": "p199",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 2,
  "q": "Two numbers have greatest common divisor 6 and least common multiple 72. One of them is 18. What is the other?",
  "choices": [
   "12",
   "24",
   "36",
   "48",
   "54"
  ],
  "ans": 1,
  "sol": "GCD × LCM = product of the numbers, so the other is 6 × 72 ÷ 18 = 24."
 },
 {
  "id": "p200",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 2,
  "q": "Buses leave a station every 15 minutes and trains every 25 minutes. Both leave at 8:00 AM. When do they next leave at the same time?",
  "choices": [
   "8:40 AM",
   "9:00 AM",
   "9:15 AM",
   "9:40 AM",
   "10:15 AM"
  ],
  "ans": 2,
  "sol": "LCM(15, 25) = 75 minutes after 8:00 AM is 9:15 AM."
 },
 {
  "id": "p201",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 2,
  "q": "How many digits are needed to number the pages of a book from 1 to 150?",
  "choices": [
   "300",
   "342",
   "351",
   "450",
   "453"
  ],
  "ans": 1,
  "sol": "9 one-digit pages, 90 two-digit pages and 51 three-digit pages: 9 + 180 + 153 = 342."
 },
 {
  "id": "p202",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 2,
  "q": "How many two-digit numbers are equal to 4 times the sum of their digits?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "ans": 3,
  "sol": "10a + b = 4(a + b) gives b = 2a: 12, 24, 36 and 48."
 },
 {
  "id": "p203",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 2,
  "q": "What is the smallest positive integer whose digits add up to 30?",
  "choices": [
   "3999",
   "4899",
   "5799",
   "6699",
   "9993"
  ],
  "ans": 0,
  "sol": "Use as few digits as possible: 30 needs at least four digits. Put the big digits last: 3999."
 },
 {
  "id": "p204",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 2,
  "q": "What is the units digit of 2²⁰²⁷?",
  "choices": [
   "0",
   "2",
   "4",
   "6",
   "8"
  ],
  "ans": 4,
  "sol": "Units digits of powers of 2 cycle 2, 4, 8, 6. 2027 leaves remainder 3 when divided by 4, so the digit is 8."
 },
 {
  "id": "p205",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 1,
  "q": "What is the units digit of 13 × 27 × 41 × 59?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 4,
  "sol": "Multiply the units digits: 3 × 7 = 21, then 1 × 1 = 1, then 1 × 9 = 9."
 },
 {
  "id": "p206",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 2,
  "q": "What is the units digit of 1 + 3 + 5 + … + 99?",
  "choices": [
   "0",
   "1",
   "5",
   "7",
   "9"
  ],
  "ans": 0,
  "sol": "The sum of the first 50 odd numbers is 50² = 2500."
 },
 {
  "id": "p207",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 1,
  "q": "If n is any integer, which of these must be odd?",
  "choices": [
   "n + 2",
   "2n + 1",
   "3n",
   "n²",
   "n² + n"
  ],
  "ans": 1,
  "sol": "2n is always even, so 2n + 1 is always odd. The others can be even."
 },
 {
  "id": "p208",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 2,
  "q": "For which n is the sum 1 + 2 + 3 + … + n even?",
  "choices": [
   "5",
   "6",
   "7",
   "9",
   "10"
  ],
  "ans": 2,
  "sol": "The sums are 15, 21, 28, 45 and 55. Only n = 7 gives an even sum."
 },
 {
  "id": "p209",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 3,
  "q": "Ann puts a + or − sign in front of each of the numbers 1 to 10 and adds them up. Which of these totals could she get?",
  "choices": [
   "0",
   "10",
   "20",
   "25",
   "30"
  ],
  "ans": 3,
  "sol": "1 + 2 + … + 10 = 55 is odd, and flipping a sign changes the total by an even amount, so the total is always odd. 25 works: make the numbers adding to 15 negative."
 },
 {
  "id": "p210",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 1,
  "q": "What is the sum of the first ten perfect squares, 1² + 2² + … + 10²?",
  "choices": [
   "285",
   "330",
   "385",
   "400",
   "505"
  ],
  "ans": 2,
  "sol": "1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 + 81 + 100 = 385."
 },
 {
  "id": "p211",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 2,
  "q": "How many integers n (positive, negative or zero) satisfy n² < 50?",
  "choices": [
   "7",
   "8",
   "14",
   "15",
   "16"
  ],
  "ans": 3,
  "sol": "n can be −7 through 7, which is 15 integers."
 },
 {
  "id": "p212",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 2,
  "q": "What is the smallest perfect square that is divisible by 2, 3 and 5?",
  "choices": [
   "30",
   "60",
   "225",
   "900",
   "3600"
  ],
  "ans": 3,
  "sol": "It needs 2², 3² and 5², so it is 30² = 900."
 },
 {
  "id": "p213",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 1,
  "q": "What is the base-10 value of the base-2 number 1111 plus 1?",
  "choices": [
   "8",
   "15",
   "16",
   "17",
   "32"
  ],
  "ans": 2,
  "sol": "1111 in base 2 is 15, and 15 + 1 = 16."
 },
 {
  "id": "p214",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 1,
  "q": "What is the base-5 number 234 in base 10?",
  "choices": [
   "49",
   "59",
   "64",
   "69",
   "234"
  ],
  "ans": 3,
  "sol": "2 × 25 + 3 × 5 + 4 = 69."
 },
 {
  "id": "p215",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 2,
  "q": "How many digits does the number 100 have when written in base 2?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "ans": 2,
  "sol": "64 ≤ 100 < 128, so it needs 7 binary digits: 1100100."
 },
 {
  "id": "p216",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 1,
  "q": "If 2(x − 3) = x + 5, what is x?",
  "choices": [
   "2",
   "8",
   "9",
   "11",
   "13"
  ],
  "ans": 3,
  "sol": "2x − 6 = x + 5, so x = 11."
 },
 {
  "id": "p217",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 1,
  "q": "If 0.2x + 3 = 7, what is x?",
  "choices": [
   "2",
   "8",
   "10",
   "20",
   "50"
  ],
  "ans": 3,
  "sol": "0.2x = 4, so x = 20."
 },
 {
  "id": "p218",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "If x/3 + x/6 = 5, what is x?",
  "choices": [
   "5",
   "6",
   "9",
   "10",
   "15"
  ],
  "ans": 3,
  "sol": "x/3 + x/6 = x/2, so x/2 = 5 and x = 10."
 },
 {
  "id": "p219",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 1,
  "q": "If x + y = 10 and x − y = 4, what is xy?",
  "choices": [
   "21",
   "24",
   "25",
   "28",
   "40"
  ],
  "ans": 0,
  "sol": "Adding gives 2x = 14, so x = 7 and y = 3, and xy = 21."
 },
 {
  "id": "p220",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "2 pencils and 3 erasers cost $1.30. 3 pencils and 2 erasers cost $1.20. What is the cost of 1 pencil and 1 eraser together?",
  "choices": [
   "$0.40",
   "$0.45",
   "$0.50",
   "$0.55",
   "$0.60"
  ],
  "ans": 2,
  "sol": "Adding the two facts, 5 pencils and 5 erasers cost $2.50, so one of each costs $0.50."
 },
 {
  "id": "p221",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "A jar holds only dimes and quarters: 20 coins worth $3.80. How many quarters are there?",
  "choices": [
   "8",
   "10",
   "12",
   "14",
   "16"
  ],
  "ans": 2,
  "sol": "If all were dimes the total would be $2.00. Each quarter adds 15 cents, and $1.80 ÷ $0.15 = 12."
 },
 {
  "id": "p222",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 2,
  "q": "Ravi read 1/3 of a book on Monday and 1/4 of it on Tuesday. He has 50 pages left. How many pages does the book have?",
  "choices": [
   "100",
   "120",
   "150",
   "200",
   "240"
  ],
  "ans": 1,
  "sol": "He has read 7/12, so 5/12 of the book is 50 pages and the book has 120."
 },
 {
  "id": "p223",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 3,
  "q": "Five friends split a bill equally. If two more friends had joined, each person would have paid $3 less. How much was the bill?",
  "choices": [
   "$45",
   "$52.50",
   "$60",
   "$70",
   "$105"
  ],
  "ans": 1,
  "sol": "B/5 − B/7 = 3 gives 2B/35 = 3, so B = 52.5."
 },
 {
  "id": "p224",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 1,
  "q": "A 60-meter rope is cut into two pieces, one 12 meters longer than the other. How long is the longer piece?",
  "choices": [
   "24",
   "30",
   "36",
   "42",
   "48"
  ],
  "ans": 2,
  "sol": "(60 + 12) ÷ 2 = 36 meters."
 },
 {
  "id": "p225",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 2,
  "q": "In an arithmetic sequence the 4th term is 17 and the 10th term is 41. What is the 1st term?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "ans": 2,
  "sol": "Six steps add 24, so each step is 4. The 1st term is 17 − 3 × 4 = 5."
 },
 {
  "id": "p226",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 2,
  "q": "How many multiples of 7 are between 100 and 300?",
  "choices": [
   "27",
   "28",
   "29",
   "30",
   "43"
  ],
  "ans": 1,
  "sol": "They run from 105 = 7 × 15 to 294 = 7 × 42: 42 − 15 + 1 = 28."
 },
 {
  "id": "p227",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 1,
  "q": "What is the sum of all the even numbers from 2 to 100?",
  "choices": [
   "2450",
   "2500",
   "2550",
   "2600",
   "5050"
  ],
  "ans": 2,
  "sol": "There are 50 terms averaging 51, so the sum is 2550."
 },
 {
  "id": "p228",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 2,
  "q": "1/7 = 0.142857142857… repeats forever. What is the 100th digit after the decimal point?",
  "choices": [
   "1",
   "2",
   "4",
   "5",
   "8"
  ],
  "ans": 4,
  "sol": "The block 142857 has 6 digits. 100 = 6 × 16 + 4, so it is the 4th digit of the block, 8."
 },
 {
  "id": "p229",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 1,
  "q": "Row n of a pattern has 2n − 1 dots: 1, 3, 5, … How many dots are in the first 15 rows altogether?",
  "choices": [
   "196",
   "210",
   "225",
   "240",
   "256"
  ],
  "ans": 2,
  "sol": "The sum of the first 15 odd numbers is 15² = 225."
 },
 {
  "id": "p230",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 1,
  "q": "Figure 1 has 3 squares, and each new figure has twice as many squares as the one before. How many squares are in Figure 6?",
  "choices": [
   "18",
   "48",
   "96",
   "192",
   "384"
  ],
  "ans": 2,
  "sol": "The number of squares doubles each time: 3, 6, 12, 24, 48, 96. Figure 6 has 3 × 2⁵ = 96 squares."
 },
 {
  "id": "p231",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 2,
  "q": "Five years ago Lena was half as old as she will be in 7 years. How old is Lena now?",
  "choices": [
   "12",
   "15",
   "17",
   "19",
   "24"
  ],
  "ans": 2,
  "sol": "L − 5 = (L + 7)/2 gives 2L − 10 = L + 7, so L = 17."
 },
 {
  "id": "p232",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 1,
  "q": "A mother and her two children have an average age of 20. The children are 8 and 10. How old is the mother?",
  "choices": [
   "30",
   "38",
   "40",
   "42",
   "45"
  ],
  "ans": 3,
  "sol": "The three ages add to 60, so the mother is 60 − 18 = 42."
 },
 {
  "id": "p233",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 1,
  "q": "Ali can mow a lawn in 3 hours and Bea in 6 hours. How many hours do they take working together?",
  "choices": [
   "1.5",
   "2",
   "2.5",
   "4.5",
   "9"
  ],
  "ans": 1,
  "sol": "Together they mow 1/3 + 1/6 = 1/2 lawn per hour, so 2 hours."
 },
 {
  "id": "p234",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 1,
  "q": "6 workers build a wall in 10 days. How many days would 15 workers take at the same rate?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "25"
  ],
  "ans": 1,
  "sol": "The job is 60 worker-days, and 60 ÷ 15 = 4."
 },
 {
  "id": "p235",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 1,
  "q": "A cyclist rides 45 km in 1.5 hours. What is the average speed in km per hour?",
  "choices": [
   "25",
   "30",
   "35",
   "45",
   "67.5"
  ],
  "ans": 1,
  "sol": "Speed = distance ÷ time = 45 ÷ 1.5 = 30 km/h."
 },
 {
  "id": "p236",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 2,
  "q": "A runner covers 400 m in 80 seconds. At this speed, how many minutes does 3 km take?",
  "choices": [
   "8",
   "9",
   "10",
   "12",
   "15"
  ],
  "ans": 2,
  "sol": "The speed is 5 m per second, so 3000 m takes 600 seconds, which is 10 minutes."
 },
 {
  "id": "p237",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 1,
  "q": "Two cars leave the same town at the same time, driving in opposite directions at 50 km/h and 70 km/h. How far apart are they after 2.5 hours?",
  "choices": [
   "50",
   "120",
   "240",
   "300",
   "350"
  ],
  "ans": 3,
  "sol": "They separate at 120 km/h, and 120 × 2.5 = 300 km."
 },
 {
  "id": "p238",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 1,
  "q": "What is 5³ × 2³?",
  "choices": [
   "100",
   "343",
   "700",
   "1000",
   "10000"
  ],
  "ans": 3,
  "sol": "5³ × 2³ = (5 × 2)³ = 10³ = 1000."
 },
 {
  "id": "p239",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 1,
  "q": "If 2ᵃ = 32 and 3ᵇ = 27, what is a + b?",
  "choices": [
   "6",
   "7",
   "8",
   "9",
   "10"
  ],
  "ans": 2,
  "sol": "2⁵ = 32 so a = 5, and 3³ = 27 so b = 3. Then a + b = 8."
 },
 {
  "id": "p240",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 1,
  "q": "What is (−2)⁵ + 2⁵?",
  "choices": [
   "−64",
   "−32",
   "0",
   "32",
   "64"
  ],
  "ans": 2,
  "sol": "(−2)⁵ = −32 and 2⁵ = 32, which add to 0."
 },
 {
  "id": "p241",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 1,
  "q": "Define a ⊕ b = 2a + 3b. What is (1 ⊕ 2) ⊕ 3?",
  "choices": [
   "17",
   "19",
   "23",
   "25",
   "31"
  ],
  "ans": 3,
  "sol": "1 ⊕ 2 = 2 + 6 = 8, and 8 ⊕ 3 = 16 + 9 = 25."
 },
 {
  "id": "p242",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 1,
  "q": "n! means n × (n − 1) × … × 1. What is 6! ÷ 4!?",
  "choices": [
   "2",
   "24",
   "30",
   "36",
   "720"
  ],
  "ans": 2,
  "sol": "6! ÷ 4! = 6 × 5 = 30."
 },
 {
  "id": "p243",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 2,
  "q": "Define x ▲ y = xʸ − yˣ. What is 2 ▲ 3?",
  "choices": [
   "−17",
   "−1",
   "0",
   "1",
   "17"
  ],
  "ans": 1,
  "sol": "2³ − 3² = 8 − 9 = −1."
 },
 {
  "id": "p244",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 1,
  "q": "What is the area of a triangle with base 14 and height 9?",
  "choices": [
   "23",
   "46",
   "63",
   "72",
   "126"
  ],
  "ans": 2,
  "sol": "Area of a triangle = ½ × base × height = ½ × 14 × 9 = 63."
 },
 {
  "id": "p245",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "A square with area 49 has the same perimeter as a rectangle of width 4. What is the area of the rectangle?",
  "choices": [
   "28",
   "36",
   "40",
   "44",
   "49"
  ],
  "ans": 2,
  "sol": "The square has side 7 and perimeter 28, so the rectangle is 4 by 10 with area 40."
 },
 {
  "id": "p246",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 1,
  "q": "What is the area of a parallelogram with base 12 and height 7?",
  "choices": [
   "38",
   "42",
   "72",
   "84",
   "96"
  ],
  "ans": 3,
  "sol": "Area = base × height = 84."
 },
 {
  "id": "p247",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 1,
  "q": "What is the perimeter of a regular hexagon with side length 7?",
  "choices": [
   "21",
   "35",
   "42",
   "49",
   "294"
  ],
  "ans": 2,
  "sol": "A regular hexagon has 6 equal sides, so the perimeter is 6 × 7 = 42."
 },
 {
  "id": "p248",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 2,
  "q": "A square with perimeter 36 is cut into two equal rectangles. What is the perimeter of each rectangle?",
  "choices": [
   "18",
   "22.5",
   "27",
   "30",
   "36"
  ],
  "ans": 2,
  "sol": "The square has side 9, so each rectangle is 9 by 4.5 with perimeter 2(9 + 4.5) = 27."
 },
 {
  "id": "p249",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 1,
  "q": "Four angles meet at a point and measure 100°, 80°, x° and 2x°. What is x?",
  "choices": [
   "45",
   "50",
   "60",
   "70",
   "90"
  ],
  "ans": 2,
  "sol": "They add to 360°: 180 + 3x = 360, so x = 60."
 },
 {
  "id": "p250",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "One angle of a triangle is 40°, and of the other two, one is 20° larger than the other. What is the largest angle?",
  "choices": [
   "60",
   "70",
   "80",
   "90",
   "100"
  ],
  "ans": 2,
  "sol": "The other two add to 140°, so they are 60° and 80°."
 },
 {
  "id": "p251",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 2,
  "q": "An exterior angle of a triangle is 120°, and one of the two interior angles not next to it is 45°. What is the other one?",
  "choices": [
   "55",
   "60",
   "65",
   "75",
   "135"
  ],
  "ans": 3,
  "sol": "An exterior angle equals the sum of the two remote interior angles: 120 − 45 = 75."
 },
 {
  "id": "p252",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 1,
  "q": "What is the area of a triangle with sides 5, 12 and 13?",
  "choices": [
   "30",
   "32.5",
   "60",
   "65",
   "78"
  ],
  "ans": 0,
  "sol": "5² + 12² = 13², so it is a right triangle with legs 5 and 12, and area ½ × 5 × 12 = 30."
 },
 {
  "id": "p253",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 1,
  "q": "An isosceles triangle has perimeter 32 and base 10. How long is each of the equal sides?",
  "choices": [
   "10",
   "11",
   "12",
   "16",
   "22"
  ],
  "ans": 1,
  "sol": "The two equal sides together measure 32 − 10 = 22, so each one is 11."
 },
 {
  "id": "p254",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 1,
  "q": "Each exterior angle of a regular polygon is 30°. How many sides does it have?",
  "choices": [
   "6",
   "8",
   "10",
   "12",
   "15"
  ],
  "ans": 3,
  "sol": "The exterior angles of any polygon add to 360°, so there are 360 ÷ 30 = 12 of them, one per side: 12 sides."
 },
 {
  "id": "p255",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 2,
  "q": "The interior angles of a polygon add up to 1440°. How many sides does it have?",
  "choices": [
   "8",
   "9",
   "10",
   "11",
   "12"
  ],
  "ans": 2,
  "sol": "(n − 2) × 180 = 1440 gives n − 2 = 8, so n = 10."
 },
 {
  "id": "p256",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 1,
  "q": "A right triangle has legs 8 and 15. How long is the hypotenuse?",
  "choices": [
   "16",
   "17",
   "18",
   "19",
   "23"
  ],
  "ans": 1,
  "sol": "√(64 + 225) = √289 = 17."
 },
 {
  "id": "p257",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "A rectangle has width 6 and a diagonal of length 10. What is its area?",
  "choices": [
   "36",
   "40",
   "48",
   "54",
   "60"
  ],
  "ans": 2,
  "sol": "The length is √(100 − 36) = 8, so the area is 6 × 8 = 48."
 },
 {
  "id": "p258",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 3,
  "q": "A box measures 3 by 4 by 12. How long is the diagonal from one corner to the opposite corner?",
  "choices": [
   "12",
   "13",
   "14",
   "15",
   "19"
  ],
  "ans": 1,
  "sol": "The base diagonal is 5, and then √(5² + 12²) = 13."
 },
 {
  "id": "p259",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 1,
  "q": "A circle's radius grows from 3 to 6. Its area is multiplied by what?",
  "choices": [
   "2",
   "3",
   "4",
   "6",
   "9"
  ],
  "ans": 2,
  "sol": "Area grows with the square of the radius: 2² = 4."
 },
 {
  "id": "p260",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A semicircle has diameter 10. What is its perimeter, including the straight side?",
  "choices": [
   "5π",
   "10π",
   "5π + 10",
   "10π + 10",
   "25π"
  ],
  "ans": 2,
  "sol": "The curved part is half of 10π, which is 5π, plus the diameter 10."
 },
 {
  "id": "p261",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "Two circles have the same center and radii 5 and 3. What is the area of the ring between them?",
  "choices": [
   "4π",
   "8π",
   "9π",
   "16π",
   "34π"
  ],
  "ans": 3,
  "sol": "The ring between the circles has area (big circle) − (small circle) = 25π − 9π = 16π."
 },
 {
  "id": "p262",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 2,
  "q": "A tank measures 50 cm by 40 cm by 30 cm. How many liters does it hold? (1 liter = 1000 cm³)",
  "choices": [
   "6",
   "12",
   "60",
   "120",
   "600"
  ],
  "ans": 2,
  "sol": "50 × 40 × 30 = 60000 cm³, which is 60 liters."
 },
 {
  "id": "p263",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 1,
  "q": "Every edge of a cube is doubled. Its volume is multiplied by what?",
  "choices": [
   "2",
   "4",
   "6",
   "8",
   "16"
  ],
  "ans": 3,
  "sol": "Volume grows with the cube of the edge: 2³ = 8."
 },
 {
  "id": "p264",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 1,
  "q": "A box has volume 120 and a base that is 4 by 6. How tall is it?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "8"
  ],
  "ans": 2,
  "sol": "Volume = base area × height. The base area is 4 × 6 = 24, so the height is 120 ÷ 24 = 5."
 },
 {
  "id": "p265",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 1,
  "q": "What is the surface area of a cube with edge length 5?",
  "choices": [
   "25",
   "100",
   "125",
   "150",
   "300"
  ],
  "ans": 3,
  "sol": "A cube has 6 square faces, each of area 5² = 25, so the surface area is 6 × 25 = 150."
 },
 {
  "id": "p266",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 3,
  "q": "A 3 × 4 × 5 box is painted on the outside and cut into 1 × 1 × 1 cubes. How many cubes have no paint?",
  "choices": [
   "0",
   "2",
   "6",
   "12",
   "24"
  ],
  "ans": 2,
  "sol": "The unpainted cubes form an inner box of 1 × 2 × 3 = 6."
 },
 {
  "id": "p267",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 2,
  "q": "A square has vertices (0, 0), (3, 4), (−1, 7) and (−4, 3). What is its area?",
  "choices": [
   "20",
   "24",
   "25",
   "30",
   "49"
  ],
  "ans": 2,
  "sol": "Each side has length √(3² + 4²) = 5, so the area is 25."
 },
 {
  "id": "p268",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 1,
  "q": "Where does the line y = 2x + 3 cross the x-axis?",
  "choices": [
   "(−3, 0)",
   "(−1.5, 0)",
   "(0, 3)",
   "(1.5, 0)",
   "(3, 0)"
  ],
  "ans": 1,
  "sol": "Set y = 0: 2x + 3 = 0 gives x = −1.5."
 },
 {
  "id": "p269",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 3,
  "q": "How many points with whole-number coordinates lie on the segment from (0, 0) to (12, 8), including both ends?",
  "choices": [
   "3",
   "4",
   "5",
   "9",
   "13"
  ],
  "ans": 2,
  "sol": "gcd(12, 8) = 4, so the segment splits into 4 equal steps of (3, 2), giving 5 points."
 },
 {
  "id": "p270",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 2,
  "q": "Two similar triangles have sides in the ratio 2 : 3. The smaller has area 20. What is the area of the larger?",
  "choices": [
   "30",
   "40",
   "45",
   "60",
   "90"
  ],
  "ans": 2,
  "sol": "Areas scale by (3/2)² = 9/4, and 20 × 9/4 = 45."
 },
 {
  "id": "p271",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 1,
  "q": "A 1 : 18 scale model of a car is 25 cm long. How long is the real car, in meters?",
  "choices": [
   "2.5",
   "3.6",
   "4.5",
   "5.4",
   "18"
  ],
  "ans": 2,
  "sol": "25 × 18 = 450 cm = 4.5 m."
 },
 {
  "id": "p272",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 1,
  "q": "Which of these capital letters has both a horizontal and a vertical line of symmetry?",
  "choices": [
   "A",
   "B",
   "E",
   "H",
   "M"
  ],
  "ans": 3,
  "sol": "A and M have only a vertical line, B and E only a horizontal one, and H has both."
 },
 {
  "id": "p273",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 1,
  "q": "How many lines of symmetry does a square have?",
  "choices": [
   "1",
   "2",
   "4",
   "6",
   "8"
  ],
  "ans": 2,
  "sol": "Two through midpoints of opposite sides and two along the diagonals."
 },
 {
  "id": "p274",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 1,
  "q": "The point (4, −1) is moved 3 units left and 5 units up. Where does it end up?",
  "choices": [
   "(−1, 4)",
   "(1, 4)",
   "(1, −6)",
   "(7, 4)",
   "(7, −6)"
  ],
  "ans": 1,
  "sol": "(4 − 3, −1 + 5) = (1, 4)."
 },
 {
  "id": "p275",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 1,
  "q": "A license plate has 2 letters (A to Z) followed by 2 digits (0 to 9). How many plates are possible?",
  "choices": [
   "6760",
   "45000",
   "67600",
   "260000",
   "676000"
  ],
  "ans": 2,
  "sol": "26 × 26 × 10 × 10 = 67600."
 },
 {
  "id": "p276",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 2,
  "q": "How many integers from 1 to 200 contain the digit 5 at least once?",
  "choices": [
   "20",
   "38",
   "40",
   "42",
   "45"
  ],
  "ans": 1,
  "sol": "Count from 1 to 99: 19 numbers. From 100 to 199 another 19. 200 has none. Total 38."
 },
 {
  "id": "p277",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 1,
  "q": "In how many ways can a president and a vice-president be chosen from 10 people?",
  "choices": [
   "19",
   "45",
   "90",
   "100",
   "200"
  ],
  "ans": 2,
  "sol": "10 choices for president, then 9 for vice-president: 90."
 },
 {
  "id": "p278",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 2,
  "q": "How many different arrangements are there of the letters in BANANA?",
  "choices": [
   "20",
   "36",
   "60",
   "120",
   "720"
  ],
  "ans": 2,
  "sol": "6! ÷ (3! × 2!) = 720 ÷ 12 = 60."
 },
 {
  "id": "p279",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 2,
  "q": "In how many ways can 4 people sit around a round table, if seatings that are rotations of each other count as the same?",
  "choices": [
   "3",
   "4",
   "6",
   "12",
   "24"
  ],
  "ans": 2,
  "sol": "Fix one person's seat; the other 3 can be arranged in 3! = 6 ways."
 },
 {
  "id": "p280",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 1,
  "q": "A pizza place offers 6 toppings. How many ways are there to choose 2 different toppings?",
  "choices": [
   "12",
   "15",
   "30",
   "36",
   "64"
  ],
  "ans": 1,
  "sol": "Choosing 2 of the 6 toppings, order not mattering: C(6, 2) = 6 × 5 / 2 = 15."
 },
 {
  "id": "p281",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 2,
  "q": "In how many ways can 3 of 10 books be chosen if one particular book must be included?",
  "choices": [
   "36",
   "45",
   "72",
   "84",
   "120"
  ],
  "ans": 0,
  "sol": "The other 2 books come from the remaining 9: C(9, 2) = 36."
 },
 {
  "id": "p282",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 2,
  "q": "Moving only right or up, how many shortest paths go from (0, 0) to (4, 4) and pass through (2, 2)?",
  "choices": [
   "24",
   "36",
   "48",
   "70",
   "72"
  ],
  "ans": 1,
  "sol": "C(4, 2) = 6 ways to reach (2, 2), and 6 ways to continue: 6 × 6 = 36."
 },
 {
  "id": "p283",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 1,
  "q": "Moving only right or up, how many shortest paths go from (0, 0) to (3, 2)?",
  "choices": [
   "5",
   "6",
   "10",
   "12",
   "20"
  ],
  "ans": 2,
  "sol": "Choose which 2 of the 5 steps go up: C(5, 2) = 10."
 },
 {
  "id": "p284",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 1,
  "q": "Of 50 students, 30 like math, 25 like art and 10 like both. How many like neither?",
  "choices": [
   "0",
   "5",
   "10",
   "15",
   "20"
  ],
  "ans": 1,
  "sol": "30 + 25 − 10 = 45 like at least one, so 5 like neither."
 },
 {
  "id": "p285",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 3,
  "q": "How many integers from 1 to 100 are divisible by 2, 3 or 5?",
  "choices": [
   "68",
   "70",
   "72",
   "74",
   "76"
  ],
  "ans": 3,
  "sol": "50 + 33 + 20 − 16 − 10 − 6 + 3 = 74."
 },
 {
  "id": "p286",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "How many three-digit numbers have digits that add up to 4?",
  "choices": [
   "6",
   "8",
   "10",
   "12",
   "15"
  ],
  "ans": 2,
  "sol": "Hundreds digit 1 to 4 leaves 3, 2, 1, 0 for the other two digits: 4 + 3 + 2 + 1 = 10."
 },
 {
  "id": "p287",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "How many rectangles of any size are in a 2 by 3 grid of unit squares?",
  "choices": [
   "6",
   "12",
   "17",
   "18",
   "24"
  ],
  "ans": 3,
  "sol": "Choose 2 of the 3 horizontal lines and 2 of the 4 vertical lines: 3 × 6 = 18."
 },
 {
  "id": "p288",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 3,
  "q": "You climb 6 stairs, taking 1 or 2 steps at a time. In how many different ways can you reach the top?",
  "choices": [
   "8",
   "10",
   "12",
   "13",
   "21"
  ],
  "ans": 3,
  "sol": "Ways for n stairs follow 1, 2, 3, 5, 8, 13, since each way ends with a 1-step or a 2-step."
 },
 {
  "id": "p289",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 2,
  "q": "Two fair dice are rolled. What is the probability that the product of the numbers is even?",
  "choices": [
   "1/4",
   "1/2",
   "2/3",
   "3/4",
   "5/6"
  ],
  "ans": 3,
  "sol": "The product is odd only when both are odd: 1/2 × 1/2 = 1/4. So the answer is 3/4."
 },
 {
  "id": "p290",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 2,
  "q": "A bag has 3 red and 2 blue marbles. Two are drawn without replacement. What is the probability they are different colors?",
  "choices": [
   "2/5",
   "1/2",
   "3/5",
   "2/3",
   "3/4"
  ],
  "ans": 2,
  "sol": "3 × 2 = 6 of the C(5, 2) = 10 pairs are mixed, so 6/10 = 3/5."
 },
 {
  "id": "p291",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 1,
  "q": "A letter is chosen at random from the word MISSISSIPPI. What is the probability that it is an S?",
  "choices": [
   "1/11",
   "2/11",
   "4/11",
   "5/11",
   "1/4"
  ],
  "ans": 2,
  "sol": "4 of the 11 letters are S."
 },
 {
  "id": "p292",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 1,
  "q": "A fair coin is flipped 3 times. What is the expected number of heads?",
  "choices": [
   "1",
   "1.25",
   "1.5",
   "2",
   "3"
  ],
  "ans": 2,
  "sol": "Each flip gives ½ head on average, so 3 × ½ = 1.5."
 },
 {
  "id": "p293",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 2,
  "q": "A raffle ticket costs $2. One ticket in 50 wins $60. What is the expected gain or loss on one ticket?",
  "choices": [
   "−$1.20",
   "−$0.80",
   "$0",
   "$0.80",
   "$1.20"
  ],
  "ans": 1,
  "sol": "Expected winnings are 60 ÷ 50 = $1.20, minus the $2 cost gives −$0.80."
 },
 {
  "id": "p294",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 1,
  "q": "What is the average of 2, 4, 6, …, 20?",
  "choices": [
   "10",
   "10.5",
   "11",
   "12",
   "20"
  ],
  "ans": 2,
  "sol": "The ten numbers average (2 + 20) ÷ 2 = 11."
 },
 {
  "id": "p295",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 2,
  "q": "Five numbers average 10. A sixth number is added and the average becomes 12. What is the sixth number?",
  "choices": [
   "12",
   "14",
   "20",
   "22",
   "24"
  ],
  "ans": 3,
  "sol": "6 × 12 − 5 × 10 = 72 − 50 = 22."
 },
 {
  "id": "p296",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 2,
  "q": "What is the median of the first ten prime numbers?",
  "choices": [
   "10",
   "11",
   "12",
   "13",
   "15"
  ],
  "ans": 2,
  "sol": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29: the median is (11 + 13) ÷ 2 = 12."
 },
 {
  "id": "p297",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 2,
  "q": "The list 3, 5, 5, 7, x has mode 5, and its mean equals its median. What is x?",
  "choices": [
   "3",
   "5",
   "6",
   "7",
   "10"
  ],
  "ans": 1,
  "sol": "The median is 5 for any x, so the mean must be 5: (20 + x)/5 = 5 gives x = 5. Then 5 is still the mode."
 },
 {
  "id": "p298",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 2,
  "q": "Homework counts 20% of a grade and tests 80%. Sara has 90 on homework and 80 on tests. What is her grade?",
  "choices": [
   "80",
   "82",
   "84",
   "85",
   "88"
  ],
  "ans": 1,
  "sol": "0.2 × 90 + 0.8 × 80 = 18 + 64 = 82."
 },
 {
  "id": "p299",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 2,
  "q": "A car drives 2 hours at 60 mph and then 3 hours at 40 mph. What is its average speed for the trip?",
  "choices": [
   "45",
   "48",
   "50",
   "52",
   "55"
  ],
  "ans": 1,
  "sol": "It covers 120 + 120 = 240 miles in 5 hours, so 48 mph."
 },
 {
  "id": "p300",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 2,
  "q": "What is the smaller angle between the hands of a clock at 2:20, in degrees?",
  "choices": [
   "40",
   "45",
   "50",
   "55",
   "60"
  ],
  "ans": 2,
  "sol": "The hour hand is at 60 + 10 = 70° and the minute hand at 120°."
 },
 {
  "id": "p301",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 1,
  "q": "Through how many degrees does a clock's minute hand turn in 25 minutes?",
  "choices": [
   "25",
   "90",
   "125",
   "150",
   "180"
  ],
  "ans": 3,
  "sol": "It turns 6° each minute: 25 × 6 = 150."
 },
 {
  "id": "p302",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 1,
  "q": "How many days are there from March 1 to May 31, counting both days?",
  "choices": [
   "90",
   "91",
   "92",
   "93",
   "94"
  ],
  "ans": 2,
  "sol": "March has 31 days, April 30 and May 31. Counting both ends, that is 31 + 30 + 31 = 92 days."
 },
 {
  "id": "p303",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 1,
  "q": "The 3rd of a month is a Monday. What day of the week is the 25th?",
  "choices": [
   "Monday",
   "Tuesday",
   "Wednesday",
   "Saturday",
   "Sunday"
  ],
  "ans": 1,
  "sol": "The 25th is 22 days later, which is 3 weeks and 1 day, so it is a Tuesday."
 },
 {
  "id": "p304",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "Three boxes are labeled Apples, Oranges and Mixed, and every label is wrong. You take one fruit from the box labeled Mixed and it is an apple. What is in the box labeled Oranges?",
  "choices": [
   "Apples",
   "Oranges",
   "Mixed",
   "Nothing",
   "It cannot be determined"
  ],
  "ans": 2,
  "sol": "The box labeled Mixed is not mixed, so it holds only apples. The box labeled Oranges cannot hold oranges or apples, so it holds the mixed fruit."
 },
 {
  "id": "p305",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "What is the smallest number of people needed to be sure that at least 3 of them were born in the same month?",
  "choices": [
   "13",
   "24",
   "25",
   "36",
   "37"
  ],
  "ans": 2,
  "sol": "24 people could be spread 2 per month. The 25th person makes 3 in some month."
 },
 {
  "id": "p306",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 1,
  "q": "A survey of 240 students found 25% walk to school, 40% take the bus and the rest come by car. How many come by car?",
  "choices": [
   "60",
   "72",
   "84",
   "96",
   "144"
  ],
  "ans": 2,
  "sol": "100 − 25 − 40 = 35%, and 35% of 240 is 84."
 },
 {
  "id": "p307",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "In a class, 3 students scored 70, 5 scored 80 and 2 scored 90. What is the class average?",
  "choices": [
   "78",
   "79",
   "80",
   "81",
   "82"
  ],
  "ans": 1,
  "sol": "(210 + 400 + 180) ÷ 10 = 790 ÷ 10 = 79."
 },
 {
  "id": "p308",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "The L-shaped region shown was made by removing a 5 by 4 rectangle from the corner of a 12 by 9 rectangle. What is the area of the L-shaped region, in square units?",
  "choices": [
   "35",
   "42",
   "68",
   "88",
   "108"
  ],
  "ans": 3,
  "sol": "The full rectangle has area 12 × 9 = 108. The missing corner has area 5 × 4 = 20. The L-shape has area 108 − 20 = 88.",
  "fig": "<svg viewBox=\"0 0 204 158\" width=\"265\" height=\"205\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"30,128 174,128 174,68 114,68 114,20 30,20\" fill=\"currentColor\" fill-opacity=\"0.16\"/><text x=\"102.0\" y=\"144\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">12</text><text x=\"20\" y=\"78.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">9</text><text x=\"144.0\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"184\" y=\"48.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">4</text></svg>"
 },
 {
  "id": "p309",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "The L-shaped region shown was made by removing a 6 by 3 rectangle from the corner of a 14 by 10 rectangle. What is the area of the L-shaped region, in square units?",
  "choices": [
   "48",
   "56",
   "104",
   "122",
   "140"
  ],
  "ans": 3,
  "sol": "The full rectangle has area 14 × 10 = 140. The missing corner has area 6 × 3 = 18. The L-shape has area 140 − 18 = 122.",
  "fig": "<svg viewBox=\"0 0 228 170\" width=\"296\" height=\"221\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"30,140 198,140 198,56 126,56 126,20 30,20\" fill=\"currentColor\" fill-opacity=\"0.16\"/><text x=\"114.0\" y=\"156\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">14</text><text x=\"20\" y=\"84.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><text x=\"162.0\" y=\"50\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"208\" y=\"42.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">3</text></svg>"
 },
 {
  "id": "p310",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 1,
  "q": "The L-shaped region shown was made by removing a 4 by 4 rectangle from the corner of a 10 by 8 rectangle. What is the area of the L-shaped region, in square units?",
  "choices": [
   "24",
   "36",
   "48",
   "64",
   "80"
  ],
  "ans": 3,
  "sol": "The full rectangle has area 10 × 8 = 80. The missing corner has area 4 × 4 = 16. The L-shape has area 80 − 16 = 64.",
  "fig": "<svg viewBox=\"0 0 180 146\" width=\"234\" height=\"190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"30,116 150,116 150,68 102,68 102,20 30,20\" fill=\"currentColor\" fill-opacity=\"0.16\"/><text x=\"90.0\" y=\"132\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><text x=\"20\" y=\"72.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">8</text><text x=\"126.0\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"160\" y=\"48.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">4</text></svg>"
 },
 {
  "id": "p311",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A circle is drawn inside a square of side 8 so that it touches all four sides. What is the area of the shaded region, the part of the square that lies outside the circle?",
  "choices": [
   "64 − 32π",
   "32 − 16π",
   "64 − 16π",
   "64 − 64π",
   "16 − 16π"
  ],
  "ans": 2,
  "sol": "The circle has radius 4, so its area is π × 4² = 16π. The square has area 8² = 64. The shaded area is 64 − 16π.",
  "fig": "<svg viewBox=\"0 0 136 146\" width=\"177\" height=\"190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"20\" y=\"20\" width=\"96\" height=\"96\" fill=\"currentColor\" fill-opacity=\"0.22\"/><circle cx=\"68.0\" cy=\"68.0\" r=\"48.0\" fill=\"var(--paper,#fff)\"/><text x=\"68.0\" y=\"134\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">8</text></svg>"
 },
 {
  "id": "p312",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A circle is drawn inside a square of side 10 so that it touches all four sides. What is the area of the shaded region, the part of the square that lies outside the circle?",
  "choices": [
   "100 − 25π",
   "100 − 50π",
   "50 − 25π",
   "100 − 100π",
   "25 − 25π"
  ],
  "ans": 0,
  "sol": "The circle has radius 5, so its area is π × 5² = 25π. The square has area 10² = 100. The shaded area is 100 − 25π.",
  "fig": "<svg viewBox=\"0 0 160 170\" width=\"208\" height=\"221\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"20\" y=\"20\" width=\"120\" height=\"120\" fill=\"currentColor\" fill-opacity=\"0.22\"/><circle cx=\"80.0\" cy=\"80.0\" r=\"60.0\" fill=\"var(--paper,#fff)\"/><text x=\"80.0\" y=\"158\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text></svg>"
 },
 {
  "id": "p313",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "In the triangle shown, two angles measure 52° and 63°. The bottom side is extended to the right. What is the value of x?",
  "choices": [
   "65",
   "101",
   "115",
   "125",
   "128"
  ],
  "ans": 2,
  "sol": "The third angle of the triangle is 180° − 52° − 63° = 65°. The exterior angle x is supplementary to it: x = 180 − 65 = 115. (Equivalently, an exterior angle equals the sum of the two remote interior angles, 52 + 63.)",
  "fig": "<svg viewBox=\"0 0 260 160\" width=\"338\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"40,140 180,140 128,28\"/><text x=\"58\" y=\"134\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">52°</text><text x=\"128\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">63°</text><line x1=\"180\" y1=\"140\" x2=\"240\" y2=\"140\"/><text x=\"190\" y=\"132\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">x°</text></svg>"
 },
 {
  "id": "p314",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "Lines ℓ and m are parallel. A third line crosses both, making an angle of 38° with ℓ as shown. What is the value of y?",
  "choices": [
   "38",
   "52",
   "128",
   "142",
   "148"
  ],
  "ans": 3,
  "sol": "Where the transversal meets ℓ, the angles on a straight line add to 180°, so the angle next to 38° is 142°. Corresponding angles on parallel lines are equal, so y = 142.",
  "fig": "<svg viewBox=\"0 0 290 160\" width=\"377\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"50\" x2=\"260\" y2=\"50\"/><line x1=\"20\" y1=\"120\" x2=\"260\" y2=\"120\"/><line x1=\"70\" y1=\"140\" x2=\"200\" y2=\"30\"/><text x=\"186\" y=\"44\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">38°</text><text x=\"104\" y=\"136\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">y°</text><text x=\"265\" y=\"54\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">ℓ</text><text x=\"265\" y=\"124\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">m</text></svg>"
 },
 {
  "id": "p315",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 1,
  "q": "The triangle shown is isosceles, with its two equal sides meeting at the top vertex, where the angle is 40°. What is the value of x?",
  "choices": [
   "40",
   "50",
   "70",
   "80",
   "140"
  ],
  "ans": 2,
  "sol": "The two base angles of an isosceles triangle are equal. Together they make 180° − 40° = 140°, so each is 70°.",
  "fig": "<svg viewBox=\"0 0 260 155\" width=\"338\" height=\"202\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"40,140 220,140 130,25\"/><line x1=\"130\" y1=\"25\" x2=\"130\" y2=\"140\" stroke-dasharray=\"4 4\"/><text x=\"130\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">40°</text><text x=\"60\" y=\"134\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">x°</text><line x1=\"80.3\" y1=\"86.2\" x2=\"89.7\" y2=\"78.8\" stroke-width=\"1.4\"/><line x1=\"170.3\" y1=\"78.8\" x2=\"179.7\" y2=\"86.2\" stroke-width=\"1.4\"/></svg>"
 },
 {
  "id": "p316",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "Three angles meet at a point and together fill the whole turn, as shown. Their measures are 2x°, 3x° and 4x°. What is the measure, in degrees, of the largest angle?",
  "choices": [
   "40",
   "80",
   "120",
   "160",
   "180"
  ],
  "ans": 3,
  "sol": "Angles around a point add to 360°, so 2x + 3x + 4x = 9x = 360 and x = 40. The largest angle is 4x = 160°.",
  "fig": "<svg viewBox=\"0 0 260 140\" width=\"338\" height=\"182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"130\" cy=\"80\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"130\" y1=\"80\" x2=\"210\" y2=\"80\"/><line x1=\"130\" y1=\"80\" x2=\"142\" y2=\"11\"/><line x1=\"130\" y1=\"80\" x2=\"64\" y2=\"104\"/><text x=\"164\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">2x°</text><text x=\"94\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">3x°</text><text x=\"138\" y=\"129\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">4x°</text></svg>"
 },
 {
  "id": "p317",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 2,
  "q": "The staircase-shaped figure has 4 equal steps. It is 8 units wide and 8 units tall. What is its perimeter?",
  "choices": [
   "16",
   "28",
   "32",
   "40",
   "64"
  ],
  "ans": 2,
  "sol": "Push every horizontal step edge up to the top and every vertical step edge to the right: together they measure exactly the width 8 and the height 8. So the perimeter equals that of a 8 by 8 rectangle, 2(8 + 8) = 32.",
  "fig": "<svg viewBox=\"0 0 176 146\" width=\"229\" height=\"190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"40,116 136,116 136.0,92.0 112.0,92.0 112.0,68.0 88.0,68.0 88.0,44.0 64.0,44.0 64.0,20.0 40.0,20.0\" fill=\"currentColor\" fill-opacity=\"0.16\"/><text x=\"88.0\" y=\"132\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">8</text><text x=\"28\" y=\"72.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">8</text></svg>"
 },
 {
  "id": "p318",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 2,
  "q": "The staircase-shaped figure has 3 equal steps. It is 10 units wide and 6 units tall. What is its perimeter?",
  "choices": [
   "16",
   "28",
   "32",
   "38",
   "60"
  ],
  "ans": 2,
  "sol": "Push every horizontal step edge up to the top and every vertical step edge to the right: together they measure exactly the width 10 and the height 6. So the perimeter equals that of a 10 by 6 rectangle, 2(10 + 6) = 32.",
  "fig": "<svg viewBox=\"0 0 200 122\" width=\"260\" height=\"159\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"40,92 160,92 160.0,68.0 120.0,68.0 120.0,44.0 80.0,44.0 80.0,20.0 40.0,20.0\" fill=\"currentColor\" fill-opacity=\"0.16\"/><text x=\"100.0\" y=\"108\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><text x=\"28\" y=\"60.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text></svg>"
 },
 {
  "id": "p319",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 1,
  "q": "Triangle ABC has vertices A(1, 1), B(7, 1), C(4, 5), as shown. What is its area?",
  "choices": [
   "10",
   "12",
   "15",
   "18",
   "24"
  ],
  "ans": 1,
  "sol": "The base AB lies along a horizontal line of length 6 and the height from C is 4, so the area is ½ × 6 × 4 = 12.",
  "fig": "<svg viewBox=\"0 0 222 212\" width=\"289\" height=\"276\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30\" y1=\"182\" x2=\"192\" y2=\"182\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"182\" x2=\"30\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"164\" x2=\"192\" y2=\"164\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"48\" y1=\"182\" x2=\"48\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"146\" x2=\"192\" y2=\"146\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"66\" y1=\"182\" x2=\"66\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"128\" x2=\"192\" y2=\"128\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"84\" y1=\"182\" x2=\"84\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"110\" x2=\"192\" y2=\"110\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"102\" y1=\"182\" x2=\"102\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"92\" x2=\"192\" y2=\"92\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"120\" y1=\"182\" x2=\"120\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"74\" x2=\"192\" y2=\"74\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"138\" y1=\"182\" x2=\"138\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"56\" x2=\"192\" y2=\"56\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"156\" y1=\"182\" x2=\"156\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"38\" x2=\"192\" y2=\"38\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"174\" y1=\"182\" x2=\"174\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"20\" x2=\"192\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"192\" y1=\"182\" x2=\"192\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"182\" x2=\"192\" y2=\"182\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"182\" x2=\"30\" y2=\"20\" stroke-width=\"1.6\"/><text x=\"200\" y=\"186\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">x</text><text x=\"30\" y=\"12\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">y</text><polygon points=\"48,164 156,164 102,92\" fill=\"currentColor\" fill-opacity=\"0.16\"/><circle cx=\"48\" cy=\"164\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"54\" y=\"158\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">A</text><circle cx=\"156\" cy=\"164\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"162\" y=\"158\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">B</text><circle cx=\"102\" cy=\"92\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"108\" y=\"86\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">C</text><text x=\"24\" y=\"196\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">0</text></svg>"
 },
 {
  "id": "p320",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 3,
  "q": "Triangle ABC has vertices A(0, 0), B(6, 2), C(2, 5), as shown. What is its area?",
  "choices": [
   "11",
   "13",
   "16",
   "19",
   "26"
  ],
  "ans": 1,
  "sol": "Enclose the triangle in the rectangle from (0, 0) to (6, 5), area 30, and subtract the three right triangles at its corners: ½(6)(2) = 6, ½(4)(3) = 6 and ½(2)(5) = 5. The area is 30 − 17 = 13.",
  "fig": "<svg viewBox=\"0 0 222 212\" width=\"289\" height=\"276\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30\" y1=\"182\" x2=\"192\" y2=\"182\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"182\" x2=\"30\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"164\" x2=\"192\" y2=\"164\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"48\" y1=\"182\" x2=\"48\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"146\" x2=\"192\" y2=\"146\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"66\" y1=\"182\" x2=\"66\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"128\" x2=\"192\" y2=\"128\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"84\" y1=\"182\" x2=\"84\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"110\" x2=\"192\" y2=\"110\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"102\" y1=\"182\" x2=\"102\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"92\" x2=\"192\" y2=\"92\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"120\" y1=\"182\" x2=\"120\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"74\" x2=\"192\" y2=\"74\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"138\" y1=\"182\" x2=\"138\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"56\" x2=\"192\" y2=\"56\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"156\" y1=\"182\" x2=\"156\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"38\" x2=\"192\" y2=\"38\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"174\" y1=\"182\" x2=\"174\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"20\" x2=\"192\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"192\" y1=\"182\" x2=\"192\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"182\" x2=\"192\" y2=\"182\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"182\" x2=\"30\" y2=\"20\" stroke-width=\"1.6\"/><text x=\"200\" y=\"186\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">x</text><text x=\"30\" y=\"12\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">y</text><polygon points=\"30,182 138,146 66,92\" fill=\"currentColor\" fill-opacity=\"0.16\"/><circle cx=\"30\" cy=\"182\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"36\" y=\"176\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">A</text><circle cx=\"138\" cy=\"146\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"144\" y=\"140\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">B</text><circle cx=\"66\" cy=\"92\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"72\" y=\"86\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">C</text><text x=\"24\" y=\"196\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">0</text></svg>"
 },
 {
  "id": "p321",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 2,
  "q": "Triangle ABC has vertices A(1, 2), B(8, 2), C(5, 6), as shown. What is its area?",
  "choices": [
   "12",
   "14",
   "17",
   "20",
   "28"
  ],
  "ans": 1,
  "sol": "The base AB lies along a horizontal line of length 7 and the height from C is 4, so the area is ½ × 7 × 4 = 14.",
  "fig": "<svg viewBox=\"0 0 222 212\" width=\"289\" height=\"276\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30\" y1=\"182\" x2=\"192\" y2=\"182\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"182\" x2=\"30\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"164\" x2=\"192\" y2=\"164\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"48\" y1=\"182\" x2=\"48\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"146\" x2=\"192\" y2=\"146\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"66\" y1=\"182\" x2=\"66\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"128\" x2=\"192\" y2=\"128\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"84\" y1=\"182\" x2=\"84\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"110\" x2=\"192\" y2=\"110\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"102\" y1=\"182\" x2=\"102\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"92\" x2=\"192\" y2=\"92\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"120\" y1=\"182\" x2=\"120\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"74\" x2=\"192\" y2=\"74\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"138\" y1=\"182\" x2=\"138\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"56\" x2=\"192\" y2=\"56\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"156\" y1=\"182\" x2=\"156\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"38\" x2=\"192\" y2=\"38\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"174\" y1=\"182\" x2=\"174\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"20\" x2=\"192\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"192\" y1=\"182\" x2=\"192\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"182\" x2=\"192\" y2=\"182\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"182\" x2=\"30\" y2=\"20\" stroke-width=\"1.6\"/><text x=\"200\" y=\"186\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">x</text><text x=\"30\" y=\"12\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">y</text><polygon points=\"48,146 174,146 120,74\" fill=\"currentColor\" fill-opacity=\"0.16\"/><circle cx=\"48\" cy=\"146\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"54\" y=\"140\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">A</text><circle cx=\"174\" cy=\"146\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"180\" y=\"140\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">B</text><circle cx=\"120\" cy=\"74\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"126\" y=\"68\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">C</text><text x=\"24\" y=\"196\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">0</text></svg>"
 },
 {
  "id": "p322",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 1,
  "q": "A rectangle is 12 units long and 9 units wide. What is the length d of its diagonal?",
  "choices": [
   "13",
   "14",
   "15",
   "17",
   "21"
  ],
  "ans": 2,
  "sol": "The diagonal is the hypotenuse of a right triangle with legs 9 and 12: d² = 81 + 144 = 225, so d = 15.",
  "fig": "<svg viewBox=\"0 0 214 178\" width=\"278\" height=\"231\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"30\" y=\"30\" width=\"144\" height=\"108\"/><line x1=\"30\" y1=\"138\" x2=\"174\" y2=\"30\"/><text x=\"102\" y=\"156\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">12</text><text x=\"18\" y=\"88.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">9</text><text x=\"116\" y=\"78.0\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">d</text></svg>"
 },
 {
  "id": "p323",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "A 13-metre ladder leans against a vertical wall. Its foot is 5 metres from the base of the wall. How high up the wall, in metres, does the ladder reach?",
  "choices": [
   "8",
   "10",
   "11",
   "12",
   "14"
  ],
  "ans": 3,
  "sol": "The wall, ground and ladder form a right triangle with hypotenuse 13 and one leg 5: h² = 169 − 25 = 144, so h = 12.",
  "fig": "<svg viewBox=\"0 0 220 180\" width=\"286\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" stroke-width=\"3\"/><line x1=\"40\" y1=\"150\" x2=\"200\" y2=\"150\" stroke-width=\"1.4\"/><line x1=\"90\" y1=\"150\" x2=\"40\" y2=\"30\" stroke-width=\"2.4\"/><text x=\"65\" y=\"168\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">5 m</text><text x=\"78\" y=\"86\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">13 m</text><text x=\"26\" y=\"90\" text-anchor=\"end\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">h</text><polygon points=\"40,150 52,150 52,138 40,138\" stroke-width=\"1\"/></svg>"
 },
 {
  "id": "p324",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A circle has radius 6. The shaded sector has a central angle of 90°. What is the area of the shaded sector?",
  "choices": [
   "2π",
   "9π",
   "18π",
   "24π",
   "36π"
  ],
  "ans": 1,
  "sol": "The whole circle has area π × 6² = 36π. The sector is 90/360 = 1/4 of the circle, so its area is 36π × 1/4 = 9π.",
  "fig": "<svg viewBox=\"0 0 200 170\" width=\"260\" height=\"221\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"90\" cy=\"85\" r=\"60\"/><path d=\"M90,85 L150,85 A60,60 0 0 0 90.0,25.0 Z\" fill=\"currentColor\" fill-opacity=\".22\"/><text x=\"116\" y=\"77\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">90°</text><line x1=\"90\" y1=\"85\" x2=\"150\" y2=\"85\"/><text x=\"120.0\" y=\"101\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">6</text></svg>"
 },
 {
  "id": "p325",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A circle has radius 12. The shaded sector has a central angle of 60°. What is the area of the shaded sector?",
  "choices": [
   "4π",
   "24π",
   "60π",
   "72π",
   "144π"
  ],
  "ans": 1,
  "sol": "The whole circle has area π × 12² = 144π. The sector is 60/360 = 1/6 of the circle, so its area is 144π × 1/6 = 24π.",
  "fig": "<svg viewBox=\"0 0 200 170\" width=\"260\" height=\"221\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"90\" cy=\"85\" r=\"60\"/><path d=\"M90,85 L150,85 A60,60 0 0 0 120.0,33.0 Z\" fill=\"currentColor\" fill-opacity=\".22\"/><text x=\"116\" y=\"77\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">60°</text><line x1=\"90\" y1=\"85\" x2=\"150\" y2=\"85\"/><text x=\"120.0\" y=\"101\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">12</text></svg>"
 },
 {
  "id": "p326",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "Two squares, with sides 6 and 4, overlap so that their common region is a 2 by 2 square, as shown. What is the total area covered by the two squares?",
  "choices": [
   "36",
   "44",
   "48",
   "52",
   "56"
  ],
  "ans": 2,
  "sol": "Adding the two squares counts the overlap twice: 6² + 4² = 52. Subtract the overlap once: 52 − 2² = 48.",
  "fig": "<svg viewBox=\"0 0 166 136\" width=\"216\" height=\"177\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"30\" y=\"20\" width=\"72\" height=\"72\" fill=\"currentColor\" fill-opacity=\"0.12\"/><rect x=\"78\" y=\"68\" width=\"48\" height=\"48\" fill=\"currentColor\" fill-opacity=\"0.12\"/><rect x=\"78\" y=\"68\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.3\"/><text x=\"66.0\" y=\"14\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"138\" y=\"96.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"90.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">2</text></svg>"
 },
 {
  "id": "p327",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "Two squares, with sides 8 and 5, overlap so that their common region is a 3 by 3 square, as shown. What is the total area covered by the two squares?",
  "choices": [
   "64",
   "71",
   "80",
   "89",
   "98"
  ],
  "ans": 2,
  "sol": "Adding the two squares counts the overlap twice: 8² + 5² = 89. Subtract the overlap once: 89 − 3² = 80.",
  "fig": "<svg viewBox=\"0 0 190 160\" width=\"247\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"30\" y=\"20\" width=\"96\" height=\"96\" fill=\"currentColor\" fill-opacity=\"0.12\"/><rect x=\"90\" y=\"80\" width=\"60\" height=\"60\" fill=\"currentColor\" fill-opacity=\"0.12\"/><rect x=\"90\" y=\"80\" width=\"36\" height=\"36\" fill=\"currentColor\" fill-opacity=\"0.3\"/><text x=\"78.0\" y=\"14\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">8</text><text x=\"162\" y=\"114.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"108.0\" y=\"102.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">3</text></svg>"
 },
 {
  "id": "p328",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 2,
  "q": "The box shown is 3 by 4 by 5. What is its total surface area, in square units?",
  "choices": [
   "47",
   "48",
   "60",
   "94",
   "118"
  ],
  "ans": 3,
  "sol": "The box has three pairs of faces: 3×4 = 12, 4×5 = 20 and 5×3 = 15. Surface area = 2(12 + 20 + 15) = 94.",
  "fig": "<svg viewBox=\"0 0 153.2 160\" width=\"199\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"30,120 78,120 78,40 30,40\" fill=\"currentColor\" fill-opacity=\"0.08\"/><polygon points=\"30,40 78,40 113.2,14.399999999999999 65.2,14.399999999999999\" fill=\"currentColor\" fill-opacity=\"0.2\"/><polygon points=\"78,120 113.2,94.4 113.2,14.399999999999999 78,40\" fill=\"currentColor\" fill-opacity=\"0.14\"/><text x=\"54.0\" y=\"136\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"20\" y=\"84.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"107.6\" y=\"113.2\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">4</text></svg>"
 },
 {
  "id": "p329",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 2,
  "q": "The box shown is 2 by 3 by 6. What is its total surface area, in square units?",
  "choices": [
   "36",
   "44",
   "72",
   "73",
   "84"
  ],
  "ans": 2,
  "sol": "The box has three pairs of faces: 2×3 = 6, 3×6 = 18 and 6×2 = 12. Surface area = 2(6 + 18 + 12) = 72.",
  "fig": "<svg viewBox=\"0 0 128.4 176\" width=\"167\" height=\"229\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"30,136 62,136 62,40 30,40\" fill=\"currentColor\" fill-opacity=\"0.08\"/><polygon points=\"30,40 62,40 88.4,20.799999999999997 56.400000000000006,20.799999999999997\" fill=\"currentColor\" fill-opacity=\"0.2\"/><polygon points=\"62,136 88.4,116.8 88.4,20.799999999999997 62,40\" fill=\"currentColor\" fill-opacity=\"0.14\"/><text x=\"46.0\" y=\"152\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"20\" y=\"92.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"87.2\" y=\"132.4\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">3</text></svg>"
 },
 {
  "id": "p330",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 2,
  "q": "At the same time of day, a 6-foot post casts a 4-foot shadow and a tree casts an 18-foot shadow. How tall is the tree, in feet?",
  "choices": [
   "12",
   "20",
   "24",
   "27",
   "30"
  ],
  "ans": 3,
  "sol": "The post and the tree with their shadows form similar right triangles, so height/shadow is the same for both: h/18 = 6/4, giving h = 27.",
  "fig": "<svg viewBox=\"0 0 310 180\" width=\"403\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"150\" x2=\"300\" y2=\"150\" stroke-width=\"1.4\"/><line x1=\"60\" y1=\"150\" x2=\"60\" y2=\"90\" stroke-width=\"3\"/><line x1=\"60\" y1=\"90\" x2=\"100\" y2=\"150\" stroke-dasharray=\"4 4\"/><text x=\"60\" y=\"82\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">6 ft</text><text x=\"80\" y=\"166\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">4 ft</text><line x1=\"170\" y1=\"150\" x2=\"170\" y2=\"30\" stroke-width=\"3\"/><line x1=\"170\" y1=\"30\" x2=\"290\" y2=\"150\" stroke-dasharray=\"4 4\"/><text x=\"170\" y=\"22\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">h</text><text x=\"230\" y=\"166\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">18 ft</text></svg>"
 },
 {
  "id": "p331",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 2,
  "q": "The figure shows a regular hexagon with one diagonal drawn, joining two vertices that are two apart. What is the value of x, the angle between the diagonal and the side at the right-hand vertex?",
  "choices": [
   "15",
   "30",
   "45",
   "60",
   "120"
  ],
  "ans": 1,
  "sol": "Each interior angle of a regular hexagon is 120°. The diagonal cuts off an isosceles triangle with apex angle 120°, so its two base angles are (180 − 120)/2 = 30° each. x = 30.",
  "fig": "<svg viewBox=\"0 0 230 180\" width=\"299\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"175.0,85.0 142.5,141.3 77.5,141.3 45.0,85.0 77.5,28.7 142.5,28.7\"/><line x1=\"175.0\" y1=\"85.0\" x2=\"77.5\" y2=\"141.3\"/><text x=\"161\" y=\"77\" text-anchor=\"end\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">x°</text></svg>"
 },
 {
  "id": "p332",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 1,
  "q": "A triangle is drawn inside a 10 by 6 rectangle. Its base is the bottom side of the rectangle and its top vertex lies on the top side, as shown. What is the area of the shaded triangle?",
  "choices": [
   "18",
   "24",
   "30",
   "36",
   "60"
  ],
  "ans": 2,
  "sol": "Any triangle with base 10 and height 6 has area ½ × 10 × 6 = 30, no matter where the top vertex sits on the top side.",
  "fig": "<svg viewBox=\"0 0 180 142\" width=\"234\" height=\"185\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"30\" y=\"30\" width=\"120\" height=\"72\"/><polygon points=\"30,102 150,102 66,30\" fill=\"currentColor\" fill-opacity=\"0.22\"/><text x=\"90\" y=\"120\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><text x=\"18\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text></svg>"
 },
 {
  "id": "p333",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 1,
  "q": "How many lines of symmetry does the plus-shaped figure have? (All twelve of its sides have the same length.)",
  "choices": [
   "1",
   "2",
   "4",
   "6",
   "8"
  ],
  "ans": 2,
  "sol": "There are two lines through the middle (vertical and horizontal) and two diagonal lines. That makes 4 lines of symmetry.",
  "fig": "<svg viewBox=\"0 0 220 160\" width=\"286\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"90,20 130,20 130,60 170,60 170,100 130,100 130,140 90,140 90,100 50,100 50,60 90,60\" fill=\"currentColor\" fill-opacity=\"0.16\"/></svg>"
 },
 {
  "id": "p334",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "Two circles share the same centre. Their radii are 2 and 6. What is the area of the shaded ring between them?",
  "choices": [
   "4π",
   "8π",
   "16π",
   "32π",
   "40π"
  ],
  "ans": 3,
  "sol": "Area of the large circle minus area of the small circle: 36π − 4π = 32π.",
  "fig": "<svg viewBox=\"0 0 200 170\" width=\"260\" height=\"221\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"100\" cy=\"85\" r=\"60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><circle cx=\"100\" cy=\"85\" r=\"20\" fill=\"var(--paper,#fff)\"/><line x1=\"100\" y1=\"85\" x2=\"120\" y2=\"85\"/><text x=\"110\" y=\"80\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">2</text><line x1=\"100\" y1=\"85\" x2=\"100\" y2=\"25\"/><text x=\"92\" y=\"55\" text-anchor=\"end\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">6</text><circle cx=\"100\" cy=\"85\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p335",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 2,
  "q": "Point A(2, 3) is reflected across the line y = x, and the image is then moved 2 units up. What are the coordinates of the final point?",
  "choices": [
   "(2, 5)",
   "(3, 4)",
   "(5, 3)",
   "(3, 2)",
   "(4, 5)"
  ],
  "ans": 1,
  "sol": "Reflecting across the line y = x swaps the coordinates, so A(2, 3) goes to (3, 2). Moving 2 units up adds 2 to the y-coordinate: (3, 4).",
  "fig": "<svg viewBox=\"0 0 188 158\" width=\"244\" height=\"205\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30\" y1=\"128\" x2=\"138\" y2=\"128\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"128\" x2=\"30\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"110\" x2=\"138\" y2=\"110\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"48\" y1=\"128\" x2=\"48\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"92\" x2=\"138\" y2=\"92\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"66\" y1=\"128\" x2=\"66\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"74\" x2=\"138\" y2=\"74\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"84\" y1=\"128\" x2=\"84\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"56\" x2=\"138\" y2=\"56\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"102\" y1=\"128\" x2=\"102\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"38\" x2=\"138\" y2=\"38\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"120\" y1=\"128\" x2=\"120\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"20\" x2=\"138\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"138\" y1=\"128\" x2=\"138\" y2=\"20\" stroke-width=\"0.6\" stroke-opacity=\"0.35\"/><line x1=\"30\" y1=\"128\" x2=\"138\" y2=\"128\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"128\" x2=\"30\" y2=\"20\" stroke-width=\"1.6\"/><circle cx=\"66\" cy=\"74\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"72\" y=\"68\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">A(2, 3)</text><line x1=\"30\" y1=\"128\" x2=\"30\" y2=\"20\" stroke-width=\"1.6\"/><text x=\"146\" y=\"132\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">x</text><text x=\"24\" y=\"142\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">0</text><text x=\"30\" y=\"12\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">y</text></svg>"
 },
 {
  "id": "p336",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 2,
  "q": "How many different paths go from A to B along the grid lines if each move must be to the right or up?",
  "choices": [
   "8",
   "9",
   "16",
   "20",
   "24"
  ],
  "ans": 3,
  "sol": "Every path is a sequence of 3 rights and 3 ups, 6 moves in all. Choose which 3 of the 6 moves are rights: C(6, 3) = 20.",
  "fig": "<svg viewBox=\"0 0 172 162\" width=\"224\" height=\"211\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30\" y1=\"122\" x2=\"132\" y2=\"122\"/><line x1=\"30\" y1=\"88\" x2=\"132\" y2=\"88\"/><line x1=\"30\" y1=\"54\" x2=\"132\" y2=\"54\"/><line x1=\"30\" y1=\"20\" x2=\"132\" y2=\"20\"/><line x1=\"30\" y1=\"122\" x2=\"30\" y2=\"20\"/><line x1=\"64\" y1=\"122\" x2=\"64\" y2=\"20\"/><line x1=\"98\" y1=\"122\" x2=\"98\" y2=\"20\"/><line x1=\"132\" y1=\"122\" x2=\"132\" y2=\"20\"/><circle cx=\"30\" cy=\"122\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"22\" y=\"136\" text-anchor=\"end\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"132\" cy=\"20\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"140\" y=\"14\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text></svg>"
 },
 {
  "id": "p337",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 2,
  "q": "How many different paths go from A to B along the grid lines if each move must be to the right or up?",
  "choices": [
   "4",
   "8",
   "15",
   "16",
   "19"
  ],
  "ans": 2,
  "sol": "Every path is a sequence of 4 rights and 2 ups, 6 moves in all. Choose which 4 of the 6 moves are rights: C(6, 4) = 15.",
  "fig": "<svg viewBox=\"0 0 206 128\" width=\"268\" height=\"166\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30\" y1=\"88\" x2=\"166\" y2=\"88\"/><line x1=\"30\" y1=\"54\" x2=\"166\" y2=\"54\"/><line x1=\"30\" y1=\"20\" x2=\"166\" y2=\"20\"/><line x1=\"30\" y1=\"88\" x2=\"30\" y2=\"20\"/><line x1=\"64\" y1=\"88\" x2=\"64\" y2=\"20\"/><line x1=\"98\" y1=\"88\" x2=\"98\" y2=\"20\"/><line x1=\"132\" y1=\"88\" x2=\"132\" y2=\"20\"/><line x1=\"166\" y1=\"88\" x2=\"166\" y2=\"20\"/><circle cx=\"30\" cy=\"88\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"22\" y=\"102\" text-anchor=\"end\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"166\" cy=\"20\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"174\" y=\"14\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text></svg>"
 },
 {
  "id": "p338",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 3,
  "q": "How many paths go from A to B along the grid lines, moving only right or up, without passing through the point marked ✕?",
  "choices": [
   "12",
   "17",
   "18",
   "21",
   "35"
  ],
  "ans": 1,
  "sol": "Without the blocked corner there are C(7, 4) = 35 paths. Paths through the blocked point: C(3, 2) × C(4, 2) = 18. So 35 − 18 = 17.",
  "fig": "<svg viewBox=\"0 0 206 162\" width=\"268\" height=\"211\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30\" y1=\"122\" x2=\"166\" y2=\"122\"/><line x1=\"30\" y1=\"88\" x2=\"166\" y2=\"88\"/><line x1=\"30\" y1=\"54\" x2=\"166\" y2=\"54\"/><line x1=\"30\" y1=\"20\" x2=\"166\" y2=\"20\"/><line x1=\"30\" y1=\"122\" x2=\"30\" y2=\"20\"/><line x1=\"64\" y1=\"122\" x2=\"64\" y2=\"20\"/><line x1=\"98\" y1=\"122\" x2=\"98\" y2=\"20\"/><line x1=\"132\" y1=\"122\" x2=\"132\" y2=\"20\"/><line x1=\"166\" y1=\"122\" x2=\"166\" y2=\"20\"/><circle cx=\"30\" cy=\"122\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"22\" y=\"136\" text-anchor=\"end\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"166\" cy=\"20\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"174\" y=\"14\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text><circle cx=\"98\" cy=\"88\" r=\"8\" fill=\"var(--paper,#fff)\"/><text x=\"98\" y=\"93\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">✕</text></svg>"
 },
 {
  "id": "p339",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 2,
  "q": "The Venn diagram shows how many of the 30 students in a class play soccer and basketball. How many students play neither sport?",
  "choices": [
   "5",
   "7",
   "11",
   "12",
   "18"
  ],
  "ans": 0,
  "sol": "The diagram shows 11 + 7 + 7 = 25 students who play at least one sport. So 30 − 25 = 5 play neither.",
  "fig": "<svg viewBox=\"0 0 260 172\" width=\"338\" height=\"224\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"95\" cy=\"85\" r=\"60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><circle cx=\"165\" cy=\"85\" r=\"60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><text x=\"70\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">11</text><text x=\"130\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">7</text><text x=\"190\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">7</text><text x=\"95\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">Soccer</text><text x=\"165\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">Basketball</text><rect x=\"10\" y=\"4\" width=\"240\" height=\"160\"/></svg>"
 },
 {
  "id": "p340",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 2,
  "q": "In a group of 40 children, 22 like apples and 19 like bananas, and 9 like both, as shown. How many children like exactly one of the two fruits?",
  "choices": [
   "9",
   "17",
   "23",
   "31",
   "32"
  ],
  "ans": 2,
  "sol": "Exactly one fruit means the two outer regions: (22 − 9) + (19 − 9) = 13 + 10 = 23.",
  "fig": "<svg viewBox=\"0 0 260 172\" width=\"338\" height=\"224\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"95\" cy=\"85\" r=\"60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><circle cx=\"165\" cy=\"85\" r=\"60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><text x=\"70\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">13</text><text x=\"130\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">9</text><text x=\"190\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">10</text><text x=\"95\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">Apples</text><text x=\"165\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">Bananas</text><rect x=\"10\" y=\"4\" width=\"240\" height=\"160\"/></svg>"
 },
 {
  "id": "p341",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 3,
  "q": "The Venn diagram shows the numbers of students in each part of three clubs: Chess, Art and Music. How many students are in at least two of the clubs?",
  "choices": [
   "9",
   "10",
   "11",
   "12",
   "28"
  ],
  "ans": 1,
  "sol": "At least two clubs means the four overlapping regions: 3 + 2 + 4 + 1 = 10. (All seven regions together give 28 students.)",
  "fig": "<svg viewBox=\"0 0 260 200\" width=\"338\" height=\"260\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"100\" cy=\"75\" r=\"55\" fill=\"currentColor\" fill-opacity=\"0.08\"/><circle cx=\"160\" cy=\"75\" r=\"55\" fill=\"currentColor\" fill-opacity=\"0.08\"/><circle cx=\"130\" cy=\"125\" r=\"55\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"78\" y=\"62\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">6</text><text x=\"182\" y=\"62\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">5</text><text x=\"130\" y=\"160\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">7</text><text x=\"130\" y=\"58\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">3</text><text x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">2</text><text x=\"160\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">4</text><text x=\"130\" y=\"98\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">1</text><text x=\"60\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">Chess</text><text x=\"200\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">Art</text><text x=\"130\" y=\"194\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">Music</text></svg>"
 },
 {
  "id": "p342",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 1,
  "q": "The spinner shown has 8 equal sections numbered 1 to 8. What is the probability that one spin lands on a prime number?",
  "choices": [
   "1/4",
   "3/8",
   "1/2",
   "5/8",
   "3/4"
  ],
  "ans": 2,
  "sol": "The primes among 1 to 8 are 2, 3, 5 and 7: four of the eight equal sections, so the probability is 4/8 = 1/2.",
  "fig": "<svg viewBox=\"0 0 190 180\" width=\"247\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"95\" cy=\"90\" r=\"70\"/><line x1=\"95\" y1=\"90\" x2=\"95.0\" y2=\"20.0\"/><text x=\"112.4\" y=\"53.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">1</text><line x1=\"95\" y1=\"90\" x2=\"144.5\" y2=\"40.5\"/><text x=\"137.0\" y=\"77.6\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">2</text><line x1=\"95\" y1=\"90\" x2=\"165.0\" y2=\"90.0\"/><text x=\"137.0\" y=\"112.4\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">3</text><line x1=\"95\" y1=\"90\" x2=\"144.5\" y2=\"139.5\"/><text x=\"112.4\" y=\"137.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">4</text><line x1=\"95\" y1=\"90\" x2=\"95.0\" y2=\"160.0\"/><text x=\"77.6\" y=\"137.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">5</text><line x1=\"95\" y1=\"90\" x2=\"45.5\" y2=\"139.5\"/><text x=\"53.0\" y=\"112.4\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">6</text><line x1=\"95\" y1=\"90\" x2=\"25.0\" y2=\"90.0\"/><text x=\"53.0\" y=\"77.6\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">7</text><line x1=\"95\" y1=\"90\" x2=\"45.5\" y2=\"40.5\"/><text x=\"77.6\" y=\"53.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">8</text><polygon points=\"95,68 89,96 101,96\" fill=\"currentColor\"/><circle cx=\"95\" cy=\"90\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p343",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 3,
  "q": "The spinner shown has 6 equal sections, labelled 1, 2, 2, 3, 3, 3. It is spun twice. What is the probability that the product of the two results is odd?",
  "choices": [
   "1/3",
   "4/9",
   "1/2",
   "5/9",
   "2/3"
  ],
  "ans": 1,
  "sol": "The product is odd only when both spins are odd. Odd sections are the 1 and the three 3s: 4 of 6, probability 2/3 per spin. Both odd: (2/3) × (2/3) = 4/9.",
  "fig": "<svg viewBox=\"0 0 190 180\" width=\"247\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"95\" cy=\"90\" r=\"70\"/><line x1=\"95\" y1=\"90\" x2=\"95.0\" y2=\"20.0\"/><text x=\"117.8\" y=\"55.6\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">1</text><line x1=\"95\" y1=\"90\" x2=\"155.6\" y2=\"55.0\"/><text x=\"140.5\" y=\"95.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">2</text><line x1=\"95\" y1=\"90\" x2=\"155.6\" y2=\"125.0\"/><text x=\"117.8\" y=\"134.4\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">2</text><line x1=\"95\" y1=\"90\" x2=\"95.0\" y2=\"160.0\"/><text x=\"72.3\" y=\"134.4\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">3</text><line x1=\"95\" y1=\"90\" x2=\"34.4\" y2=\"125.0\"/><text x=\"49.5\" y=\"95.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">3</text><line x1=\"95\" y1=\"90\" x2=\"34.4\" y2=\"55.0\"/><text x=\"72.2\" y=\"55.6\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">3</text><polygon points=\"95,68 89,96 101,96\" fill=\"currentColor\"/><circle cx=\"95\" cy=\"90\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p344",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "How many rectangles of any size can be found in the 3 by 2 grid shown? (Squares count as rectangles.)",
  "choices": [
   "6",
   "11",
   "12",
   "15",
   "18"
  ],
  "ans": 4,
  "sol": "A rectangle is fixed by choosing 2 of the 4 vertical lines and 2 of the 3 horizontal lines: C(4, 2) × C(3, 2) = 6 × 3 = 18.",
  "fig": "<svg viewBox=\"0 0 130 90\" width=\"169\" height=\"117\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"15\" x2=\"110\" y2=\"15\"/><line x1=\"20\" y1=\"45\" x2=\"110\" y2=\"45\"/><line x1=\"20\" y1=\"75\" x2=\"110\" y2=\"75\"/><line x1=\"20\" y1=\"15\" x2=\"20\" y2=\"75\"/><line x1=\"50\" y1=\"15\" x2=\"50\" y2=\"75\"/><line x1=\"80\" y1=\"15\" x2=\"80\" y2=\"75\"/><line x1=\"110\" y1=\"15\" x2=\"110\" y2=\"75\"/></svg>"
 },
 {
  "id": "p345",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "How many squares of any size can be found in the 4 by 4 grid shown?",
  "choices": [
   "16",
   "20",
   "25",
   "30",
   "34"
  ],
  "ans": 3,
  "sol": "Count by size: 16 squares of side 1, 9 of side 2, 4 of side 3 and 1 of side 4. Total 16 + 9 + 4 + 1 = 30.",
  "fig": "<svg viewBox=\"0 0 144 134\" width=\"187\" height=\"174\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"15\" x2=\"124\" y2=\"15\"/><line x1=\"20\" y1=\"41\" x2=\"124\" y2=\"41\"/><line x1=\"20\" y1=\"67\" x2=\"124\" y2=\"67\"/><line x1=\"20\" y1=\"93\" x2=\"124\" y2=\"93\"/><line x1=\"20\" y1=\"119\" x2=\"124\" y2=\"119\"/><line x1=\"20\" y1=\"15\" x2=\"20\" y2=\"119\"/><line x1=\"46\" y1=\"15\" x2=\"46\" y2=\"119\"/><line x1=\"72\" y1=\"15\" x2=\"72\" y2=\"119\"/><line x1=\"98\" y1=\"15\" x2=\"98\" y2=\"119\"/><line x1=\"124\" y1=\"15\" x2=\"124\" y2=\"119\"/></svg>"
 },
 {
  "id": "p346",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 2,
  "q": "A dart lands at a random point on the square board shown, which has side 8. The shaded square in the centre has side 4. What is the probability that the dart lands in the shaded square?",
  "choices": [
   "1/8",
   "1/4",
   "1/3",
   "1/2",
   "3/4"
  ],
  "ans": 1,
  "sol": "Probability equals shaded area over total area: 4² / 8² = 16/64 = 1/4.",
  "fig": "<svg viewBox=\"0 0 172 172\" width=\"224\" height=\"224\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"30\" y=\"20\" width=\"112\" height=\"112\" fill=\"currentColor\" fill-opacity=\"0.1\"/><rect x=\"58\" y=\"48\" width=\"56\" height=\"56\" fill=\"currentColor\" fill-opacity=\"0.28\"/><text x=\"86\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">8</text><text x=\"86\" y=\"81\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">4</text></svg>"
 },
 {
  "id": "p347",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 1,
  "q": "The bar graph shows how many books Mia read on each of five days. How many more books did she read on her best day than her average (mean) for the five days?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "8"
  ],
  "ans": 1,
  "sol": "Total 4 + 7 + 5 + 8 + 6 = 30, so the mean is 30/5 = 6. Her best day was 8, which is 2 more.",
  "fig": "<svg viewBox=\"0 0 250 175\" width=\"325\" height=\"228\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"40\" y1=\"150\" x2=\"230\" y2=\"150\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\"/><line x1=\"36\" y1=\"150.0\" x2=\"230\" y2=\"150.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"154.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">0</text><line x1=\"36\" y1=\"126.0\" x2=\"230\" y2=\"126.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"130.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">2</text><line x1=\"36\" y1=\"102.0\" x2=\"230\" y2=\"102.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"106.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">4</text><line x1=\"36\" y1=\"78.0\" x2=\"230\" y2=\"78.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"82.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">6</text><line x1=\"36\" y1=\"54.0\" x2=\"230\" y2=\"54.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"58.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">8</text><line x1=\"36\" y1=\"30.0\" x2=\"230\" y2=\"30.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"34.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">10</text><rect x=\"50\" y=\"102.0\" width=\"22\" height=\"48.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"61.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Mon</text><rect x=\"86\" y=\"66.0\" width=\"22\" height=\"84.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"97.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Tue</text><rect x=\"122\" y=\"90.0\" width=\"22\" height=\"60.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"133.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Wed</text><rect x=\"158\" y=\"54.0\" width=\"22\" height=\"96.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"169.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Thu</text><rect x=\"194\" y=\"78.0\" width=\"22\" height=\"72.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"205.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Fri</text><text x=\"135.0\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">Books read</text></svg>"
 },
 {
  "id": "p348",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "The bar graph shows the number of tickets sold on each weekday. What percent of the week's tickets were sold on Thursday?",
  "choices": [
   "18",
   "25",
   "30",
   "36",
   "40"
  ],
  "ans": 2,
  "sol": "Total sold: 12 + 15 + 9 + 18 + 6 = 60. Thursday's share is 18/60 = 30%.",
  "fig": "<svg viewBox=\"0 0 250 175\" width=\"325\" height=\"228\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"40\" y1=\"150\" x2=\"230\" y2=\"150\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\"/><line x1=\"36\" y1=\"150.0\" x2=\"230\" y2=\"150.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"154.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">0</text><line x1=\"36\" y1=\"120.0\" x2=\"230\" y2=\"120.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"124.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">5</text><line x1=\"36\" y1=\"90.0\" x2=\"230\" y2=\"90.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"94.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">10</text><line x1=\"36\" y1=\"60.0\" x2=\"230\" y2=\"60.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"64.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">15</text><line x1=\"36\" y1=\"30.0\" x2=\"230\" y2=\"30.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"34.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">20</text><rect x=\"50\" y=\"78.0\" width=\"22\" height=\"72.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"61.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Mon</text><rect x=\"86\" y=\"60.0\" width=\"22\" height=\"90.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"97.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Tue</text><rect x=\"122\" y=\"96.0\" width=\"22\" height=\"54.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"133.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Wed</text><rect x=\"158\" y=\"42.0\" width=\"22\" height=\"108.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"169.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Thu</text><rect x=\"194\" y=\"114.0\" width=\"22\" height=\"36.0\" fill=\"currentColor\" fill-opacity=\".35\"/><text x=\"205.0\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Fri</text><text x=\"135.0\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">Tickets sold</text></svg>"
 },
 {
  "id": "p349",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "The graph shows the temperature, in °F, recorded every hour from 8 a.m. to 2 p.m. What was the greatest increase between two consecutive readings, in degrees?",
  "choices": [
   "3",
   "6",
   "8",
   "11",
   "22"
  ],
  "ans": 2,
  "sol": "The hourly changes are +3, +8, +3, +2, +6, -1. The greatest increase is 8°, from 9 to 10 a.m.",
  "fig": "<svg viewBox=\"0 0 296 195\" width=\"385\" height=\"254\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"40\" y1=\"150\" x2=\"276\" y2=\"150\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\"/><line x1=\"36\" y1=\"130.0\" x2=\"276\" y2=\"130.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"134.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">50</text><line x1=\"36\" y1=\"110.0\" x2=\"276\" y2=\"110.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"114.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">55</text><line x1=\"36\" y1=\"90.0\" x2=\"276\" y2=\"90.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"94.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">60</text><line x1=\"36\" y1=\"70.0\" x2=\"276\" y2=\"70.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"74.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">65</text><line x1=\"36\" y1=\"50.0\" x2=\"276\" y2=\"50.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"54.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">70</text><line x1=\"36\" y1=\"30.0\" x2=\"276\" y2=\"30.0\" stroke-width=\"0.6\" stroke-opacity=\"0.3\"/><text x=\"32\" y=\"34.0\" text-anchor=\"end\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">75</text><polyline points=\"50,130.0 86,118.0 122,86.0 158,74.0 194,66.0 230,42.0 266,46.0\" stroke-width=\"2.2\"/><circle cx=\"50\" cy=\"130.0\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"50\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">8</text><circle cx=\"86\" cy=\"118.0\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"86\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">9</text><circle cx=\"122\" cy=\"86.0\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"122\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">10</text><circle cx=\"158\" cy=\"74.0\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"158\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">11</text><circle cx=\"194\" cy=\"66.0\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"194\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">12</text><circle cx=\"230\" cy=\"42.0\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"230\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">1</text><circle cx=\"266\" cy=\"46.0\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"266\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"158\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">Time (8 a.m. to 2 p.m.)</text><text x=\"14\" y=\"85\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">°F</text></svg>"
 },
 {
  "id": "p350",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "The pie chart shows the pets owned by the 40 students in a class. Each student owns exactly one kind of pet or none. How many more students own a dog than own a cat?",
  "choices": [
   "4",
   "8",
   "10",
   "18",
   "20"
  ],
  "ans": 1,
  "sol": "45% of 40 is 18 dog owners and 25% of 40 is 10 cat owners. The difference is 8.",
  "fig": "<svg viewBox=\"0 0 190 180\" width=\"247\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"95\" cy=\"90\" r=\"70\"/><path d=\"M95,90 L95.0,20.0 A70,70 0 0 1 116.6,156.6 Z\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"137.9\" y=\"87.2\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">Dog 45%</text><path d=\"M95,90 L116.6,156.6 A70,70 0 0 1 28.4,111.6 Z\" fill=\"currentColor\" fill-opacity=\"0.17\"/><text x=\"75.3\" y=\"132.7\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">Cat 25%</text><path d=\"M95,90 L28.4,111.6 A70,70 0 0 1 53.9,33.4 Z\" fill=\"currentColor\" fill-opacity=\"0.26\"/><text x=\"53.7\" y=\"80.6\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">Fish 20%</text><path d=\"M95,90 L53.9,33.4 A70,70 0 0 1 95.0,20.0 Z\" fill=\"currentColor\" fill-opacity=\"0.35\"/><text x=\"81.6\" y=\"52.7\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">None 10%</text></svg>"
 },
 {
  "id": "p351",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "In the pie chart of a school's 240 lunch choices, the Salad sector is 15%. What is the central angle, in degrees, of the Salad sector?",
  "choices": [
   "15",
   "36",
   "45",
   "54",
   "60"
  ],
  "ans": 3,
  "sol": "A full circle is 360°, so 15% of it is 0.15 × 360 = 54°. (The total of 240 is not needed for the angle.)",
  "fig": "<svg viewBox=\"0 0 190 180\" width=\"247\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"95\" cy=\"90\" r=\"70\"/><path d=\"M95,90 L95.0,20.0 A70,70 0 0 1 136.1,146.6 Z\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"136.3\" y=\"80.6\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">Pizza 40%</text><path d=\"M95,90 L136.1,146.6 A70,70 0 0 1 28.4,111.6 Z\" fill=\"currentColor\" fill-opacity=\"0.17\"/><text x=\"81.6\" y=\"135.3\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">Pasta 30%</text><path d=\"M95,90 L28.4,111.6 A70,70 0 0 1 38.4,48.9 Z\" fill=\"currentColor\" fill-opacity=\"0.26\"/><text x=\"52.1\" y=\"87.2\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">Salad 15%</text><path d=\"M95,90 L38.4,48.9 A70,70 0 0 1 95.0,20.0 Z\" fill=\"currentColor\" fill-opacity=\"0.35\"/><text x=\"75.3\" y=\"55.3\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" stroke=\"none\">Other 15%</text></svg>"
 },
 {
  "id": "p352",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 2,
  "q": "The stem-and-leaf plot shows the scores of 10 students on a quiz. What is the median score?",
  "choices": [
   "30",
   "31",
   "32",
   "33",
   "34"
  ],
  "ans": 1,
  "sol": "In order the scores are 23, 25, 28, 30, 31, 31, 34, 37, 42, 46. With 10 scores the median is the average of the 5th and 6th: (31 + 31)/2 = 31.",
  "fig": "<svg viewBox=\"0 0 230 138\" width=\"299\" height=\"179\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"40\" y=\"22\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Stem</text><text x=\"70\" y=\"22\" text-anchor=\"start\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Leaf</text><line x1=\"56\" y1=\"10\" x2=\"56\" y2=\"96\"/><text x=\"40\" y=\"46\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"70\" y=\"46\" text-anchor=\"start\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">3  5  8</text><text x=\"40\" y=\"68\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"70\" y=\"68\" text-anchor=\"start\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">0  1  1  4  7</text><text x=\"40\" y=\"90\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"70\" y=\"90\" text-anchor=\"start\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">2  6</text><text x=\"40\" y=\"126\" text-anchor=\"start\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">2 | 3 means 23</text></svg>"
 },
 {
  "id": "p353",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 2,
  "q": "The stem-and-leaf plot shows the ages of the 8 people in a chess club. What is the mean age?",
  "choices": [
   "25",
   "26",
   "27",
   "28",
   "30"
  ],
  "ans": 1,
  "sol": "The ages are 12, 14, 20, 25, 25, 31, 38, 43, with sum 208. The mean is 208/8 = 26.",
  "fig": "<svg viewBox=\"0 0 230 160\" width=\"299\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"40\" y=\"22\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Stem</text><text x=\"70\" y=\"22\" text-anchor=\"start\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Leaf</text><line x1=\"56\" y1=\"10\" x2=\"56\" y2=\"118\"/><text x=\"40\" y=\"46\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"70\" y=\"46\" text-anchor=\"start\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">2  4</text><text x=\"40\" y=\"68\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"70\" y=\"68\" text-anchor=\"start\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">0  5  5</text><text x=\"40\" y=\"90\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"70\" y=\"90\" text-anchor=\"start\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">1  8</text><text x=\"40\" y=\"112\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"70\" y=\"112\" text-anchor=\"start\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"40\" y=\"148\" text-anchor=\"start\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">1 | 2 means 12</text></svg>"
 },
 {
  "id": "p354",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "The table shows how the students in grades 6 and 7 travel to school. What fraction of all these students walk?",
  "choices": [
   "1/4",
   "11/40",
   "3/10",
   "2/5",
   "11/20"
  ],
  "ans": 1,
  "sol": "Walkers: 10 + 12 = 22. All students: 24 + 10 + 6 + 18 + 12 + 10 = 80. Fraction 22/80 = 11/40.",
  "fig": "<svg viewBox=\"0 0 278 98\" width=\"361\" height=\"127\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"30\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\"></text><text x=\"105.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Bus</text><text x=\"167.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Walk</text><text x=\"229.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Car</text><line x1=\"10\" y1=\"32\" x2=\"260\" y2=\"32\" stroke-width=\"1.4\"/><text x=\"30\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Grade 6</text><text x=\"105.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">24</text><text x=\"167.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><text x=\"229.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"30\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Grade 7</text><text x=\"105.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">18</text><text x=\"167.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">12</text><text x=\"229.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><line x1=\"68\" y1=\"10\" x2=\"68\" y2=\"92\" stroke-width=\"1.4\"/></svg>"
 },
 {
  "id": "p355",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "The table shows how the students in grades 6 and 7 travel to school. What percent of the grade 7 students take the bus?",
  "choices": [
   "18",
   "40",
   "42",
   "45",
   "50"
  ],
  "ans": 3,
  "sol": "Grade 7 has 18 + 12 + 10 = 40 students, and 18 of them take the bus: 18/40 = 45%.",
  "fig": "<svg viewBox=\"0 0 278 98\" width=\"361\" height=\"127\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"30\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\"></text><text x=\"105.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Bus</text><text x=\"167.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Walk</text><text x=\"229.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Car</text><line x1=\"10\" y1=\"32\" x2=\"260\" y2=\"32\" stroke-width=\"1.4\"/><text x=\"30\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Grade 6</text><text x=\"105.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">24</text><text x=\"167.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><text x=\"229.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"30\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Grade 7</text><text x=\"105.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">18</text><text x=\"167.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">12</text><text x=\"229.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text><line x1=\"68\" y1=\"10\" x2=\"68\" y2=\"92\" stroke-width=\"1.4\"/></svg>"
 },
 {
  "id": "p356",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 2,
  "q": "The clock shows 3:30. What is the measure, in degrees, of the smaller angle between the hour hand and the minute hand?",
  "choices": [
   "45",
   "60",
   "75",
   "90",
   "105"
  ],
  "ans": 2,
  "sol": "The minute hand is at 180° from 12. The hour hand moves 30° per hour plus ½° per minute: 90 + 30/2 = 105°. The difference is 75°.",
  "fig": "<svg viewBox=\"0 0 180 180\" width=\"234\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"90\" cy=\"90\" r=\"70\" fill=\"currentColor\" fill-opacity=\"0.04\"/><line x1=\"90.0\" y1=\"28.0\" x2=\"90.0\" y2=\"20.0\" stroke-width=\"2\"/><text x=\"90.0\" y=\"44.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">12</text><line x1=\"121.0\" y1=\"36.3\" x2=\"125.0\" y2=\"29.4\" stroke-width=\"2\"/><text x=\"115.0\" y=\"50.7\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">1</text><line x1=\"143.7\" y1=\"59.0\" x2=\"150.6\" y2=\"55.0\" stroke-width=\"2\"/><text x=\"133.3\" y=\"69.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">2</text><line x1=\"152.0\" y1=\"90.0\" x2=\"160.0\" y2=\"90.0\" stroke-width=\"2\"/><text x=\"140.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">3</text><line x1=\"143.7\" y1=\"121.0\" x2=\"150.6\" y2=\"125.0\" stroke-width=\"2\"/><text x=\"133.3\" y=\"119.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">4</text><line x1=\"121.0\" y1=\"143.7\" x2=\"125.0\" y2=\"150.6\" stroke-width=\"2\"/><text x=\"115.0\" y=\"137.3\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">5</text><line x1=\"90.0\" y1=\"152.0\" x2=\"90.0\" y2=\"160.0\" stroke-width=\"2\"/><text x=\"90.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">6</text><line x1=\"59.0\" y1=\"143.7\" x2=\"55.0\" y2=\"150.6\" stroke-width=\"2\"/><text x=\"65.0\" y=\"137.3\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">7</text><line x1=\"36.3\" y1=\"121.0\" x2=\"29.4\" y2=\"125.0\" stroke-width=\"2\"/><text x=\"46.7\" y=\"119.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">8</text><line x1=\"28.0\" y1=\"90.0\" x2=\"20.0\" y2=\"90.0\" stroke-width=\"2\"/><text x=\"40.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">9</text><line x1=\"36.3\" y1=\"59.0\" x2=\"29.4\" y2=\"55.0\" stroke-width=\"2\"/><text x=\"46.7\" y=\"69.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">10</text><line x1=\"59.0\" y1=\"36.3\" x2=\"55.0\" y2=\"29.4\" stroke-width=\"2\"/><text x=\"65.0\" y=\"50.7\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">11</text><line x1=\"90\" y1=\"90\" x2=\"126.7\" y2=\"99.8\" stroke-width=\"4\"/><line x1=\"90\" y1=\"90\" x2=\"90.0\" y2=\"146.0\" stroke-width=\"2.4\"/><circle cx=\"90\" cy=\"90\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p357",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 3,
  "q": "The clock shows 9:20. What is the measure, in degrees, of the smaller angle between the hour hand and the minute hand?",
  "choices": [
   "130",
   "145",
   "160",
   "175",
   "190"
  ],
  "ans": 2,
  "sol": "The minute hand is at 120° from 12. The hour hand moves 30° per hour plus ½° per minute: 270 + 20/2 = 280°. The difference is 160°.",
  "fig": "<svg viewBox=\"0 0 180 180\" width=\"234\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"90\" cy=\"90\" r=\"70\" fill=\"currentColor\" fill-opacity=\"0.04\"/><line x1=\"90.0\" y1=\"28.0\" x2=\"90.0\" y2=\"20.0\" stroke-width=\"2\"/><text x=\"90.0\" y=\"44.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">12</text><line x1=\"121.0\" y1=\"36.3\" x2=\"125.0\" y2=\"29.4\" stroke-width=\"2\"/><text x=\"115.0\" y=\"50.7\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">1</text><line x1=\"143.7\" y1=\"59.0\" x2=\"150.6\" y2=\"55.0\" stroke-width=\"2\"/><text x=\"133.3\" y=\"69.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">2</text><line x1=\"152.0\" y1=\"90.0\" x2=\"160.0\" y2=\"90.0\" stroke-width=\"2\"/><text x=\"140.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">3</text><line x1=\"143.7\" y1=\"121.0\" x2=\"150.6\" y2=\"125.0\" stroke-width=\"2\"/><text x=\"133.3\" y=\"119.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">4</text><line x1=\"121.0\" y1=\"143.7\" x2=\"125.0\" y2=\"150.6\" stroke-width=\"2\"/><text x=\"115.0\" y=\"137.3\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">5</text><line x1=\"90.0\" y1=\"152.0\" x2=\"90.0\" y2=\"160.0\" stroke-width=\"2\"/><text x=\"90.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">6</text><line x1=\"59.0\" y1=\"143.7\" x2=\"55.0\" y2=\"150.6\" stroke-width=\"2\"/><text x=\"65.0\" y=\"137.3\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">7</text><line x1=\"36.3\" y1=\"121.0\" x2=\"29.4\" y2=\"125.0\" stroke-width=\"2\"/><text x=\"46.7\" y=\"119.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">8</text><line x1=\"28.0\" y1=\"90.0\" x2=\"20.0\" y2=\"90.0\" stroke-width=\"2\"/><text x=\"40.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">9</text><line x1=\"36.3\" y1=\"59.0\" x2=\"29.4\" y2=\"55.0\" stroke-width=\"2\"/><text x=\"46.7\" y=\"69.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">10</text><line x1=\"59.0\" y1=\"36.3\" x2=\"55.0\" y2=\"29.4\" stroke-width=\"2\"/><text x=\"65.0\" y=\"50.7\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">11</text><line x1=\"90\" y1=\"90\" x2=\"52.6\" y2=\"83.4\" stroke-width=\"4\"/><line x1=\"90\" y1=\"90\" x2=\"138.5\" y2=\"118.0\" stroke-width=\"2.4\"/><circle cx=\"90\" cy=\"90\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p358",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 1,
  "q": "The calendar shows a month that starts on a Wednesday and has 31 days. How many Fridays are in this month?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "ans": 2,
  "sol": "The first Friday is the 3rd, then the 10th, 17th, 24th and 31st. That is 5 Fridays.",
  "fig": "<svg viewBox=\"0 0 250 160\" width=\"325\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"35.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><text x=\"65.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">M</text><text x=\"95.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"125.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">W</text><text x=\"155.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"185.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">F</text><text x=\"215.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><text x=\"125.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"155.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"185.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"215.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"35.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"65.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"95.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">7</text><text x=\"125.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">8</text><text x=\"155.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">9</text><text x=\"185.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">10</text><text x=\"215.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">11</text><text x=\"35.0\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">12</text><text x=\"65.0\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">13</text><text x=\"95.0\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">14</text><text x=\"125.0\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">15</text><text x=\"155.0\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">16</text><text x=\"185.0\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">17</text><text x=\"215.0\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">18</text><text x=\"35.0\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">19</text><text x=\"65.0\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">20</text><text x=\"95.0\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">21</text><text x=\"125.0\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">22</text><text x=\"155.0\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">23</text><text x=\"185.0\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">24</text><text x=\"215.0\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">25</text><text x=\"35.0\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">26</text><text x=\"65.0\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">27</text><text x=\"95.0\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">28</text><text x=\"125.0\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">29</text><text x=\"155.0\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">30</text><text x=\"185.0\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">31</text></svg>"
 },
 {
  "id": "p359",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 2,
  "q": "The calendar shows only the first week of a month that starts on a Wednesday. On what day of the week does the 25th of the month fall?",
  "choices": [
   "Thursday",
   "Friday",
   "Saturday",
   "Sunday",
   "Monday"
  ],
  "ans": 2,
  "sol": "From the 1st to the 25th is 24 days, which is 3 full weeks and 3 more days. Three days after Wednesday is Saturday.",
  "fig": "<svg viewBox=\"0 0 250 88\" width=\"325\" height=\"114\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"35.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><text x=\"65.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">M</text><text x=\"95.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"125.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">W</text><text x=\"155.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"185.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">F</text><text x=\"215.0\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><text x=\"125.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"155.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"185.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"215.0\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"35.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"65.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"95.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">7</text></svg>"
 },
 {
  "id": "p360",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 1,
  "q": "The number line from 0 to 1 is divided into equal parts. What number does point P represent?",
  "choices": [
   "1/2",
   "5/9",
   "3/5",
   "5/8",
   "3/4"
  ],
  "ans": 3,
  "sol": "There are 8 equal parts between 0 and 1, so each part is 1/8. P is 5 parts from 0: 5/8.",
  "fig": "<svg viewBox=\"0 0 300 100\" width=\"390\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"60\" x2=\"280\" y2=\"60\" stroke-width=\"1.6\"/><line x1=\"30.0\" y1=\"54\" x2=\"30.0\" y2=\"66\"/><line x1=\"60.0\" y1=\"54\" x2=\"60.0\" y2=\"66\"/><line x1=\"90.0\" y1=\"54\" x2=\"90.0\" y2=\"66\"/><line x1=\"120.0\" y1=\"54\" x2=\"120.0\" y2=\"66\"/><line x1=\"150.0\" y1=\"54\" x2=\"150.0\" y2=\"66\"/><line x1=\"180.0\" y1=\"54\" x2=\"180.0\" y2=\"66\"/><line x1=\"210.0\" y1=\"54\" x2=\"210.0\" y2=\"66\"/><line x1=\"240.0\" y1=\"54\" x2=\"240.0\" y2=\"66\"/><line x1=\"270.0\" y1=\"54\" x2=\"270.0\" y2=\"66\"/><text x=\"30\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">0</text><text x=\"270\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">1</text><circle cx=\"180.0\" cy=\"60\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"180.0\" y=\"42\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\" font-weight=\"700\">P</text></svg>"
 },
 {
  "id": "p361",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 2,
  "q": "The number line from 0 to 2 is divided into equal parts. What number does point P represent?",
  "choices": [
   "5/6",
   "4/3",
   "3/2",
   "5/3",
   "2"
  ],
  "ans": 3,
  "sol": "There are 6 equal parts between 0 and 2, so each part is 2/6 = 1/3. P is 5 parts from 0: 5/3.",
  "fig": "<svg viewBox=\"0 0 300 100\" width=\"390\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"60\" x2=\"280\" y2=\"60\" stroke-width=\"1.6\"/><line x1=\"30.0\" y1=\"54\" x2=\"30.0\" y2=\"66\"/><line x1=\"70.0\" y1=\"54\" x2=\"70.0\" y2=\"66\"/><line x1=\"110.0\" y1=\"54\" x2=\"110.0\" y2=\"66\"/><line x1=\"150.0\" y1=\"54\" x2=\"150.0\" y2=\"66\"/><line x1=\"190.0\" y1=\"54\" x2=\"190.0\" y2=\"66\"/><line x1=\"230.0\" y1=\"54\" x2=\"230.0\" y2=\"66\"/><line x1=\"270.0\" y1=\"54\" x2=\"270.0\" y2=\"66\"/><text x=\"30\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">0</text><text x=\"270\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">2</text><circle cx=\"230.0\" cy=\"60\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><text x=\"230.0\" y=\"42\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\" font-weight=\"700\">P</text></svg>"
 },
 {
  "id": "p362",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 2,
  "q": "In the magic square shown, every row, every column and both diagonals have the same sum. What is the value of x?",
  "choices": [
   "2",
   "3",
   "4",
   "6",
   "7"
  ],
  "ans": 2,
  "sol": "The middle row gives the magic sum: 3 + 5 + 7 = 15. The first column must also total 15: 8 + 3 + x = 15, so x = 4.",
  "fig": "<svg viewBox=\"0 0 160 150\" width=\"208\" height=\"195\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"20\" y=\"15\" width=\"40\" height=\"40\"/><text x=\"40.0\" y=\"41.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">8</text><rect x=\"60\" y=\"15\" width=\"40\" height=\"40\"/><rect x=\"100\" y=\"15\" width=\"40\" height=\"40\"/><text x=\"120.0\" y=\"41.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">6</text><rect x=\"20\" y=\"55\" width=\"40\" height=\"40\"/><text x=\"40.0\" y=\"81.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">3</text><rect x=\"60\" y=\"55\" width=\"40\" height=\"40\"/><text x=\"80.0\" y=\"81.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">5</text><rect x=\"100\" y=\"55\" width=\"40\" height=\"40\"/><text x=\"120.0\" y=\"81.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">7</text><rect x=\"20\" y=\"95\" width=\"40\" height=\"40\"/><text x=\"40.0\" y=\"121.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\" font-weight=\"700\">x</text><rect x=\"60\" y=\"95\" width=\"40\" height=\"40\"/><rect x=\"100\" y=\"95\" width=\"40\" height=\"40\"/></svg>"
 },
 {
  "id": "p363",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 3,
  "q": "In the magic square shown, every row, every column and both diagonals have the same sum. What is the value of x?",
  "choices": [
   "10",
   "12",
   "14",
   "16",
   "18"
  ],
  "ans": 4,
  "sol": "The diagonal 16, 10, 4 gives the magic sum 30. The middle column is 2 + 10 + x = 30, so x = 18. Check: the bottom row 8, 18, 4 also sums to 30.",
  "fig": "<svg viewBox=\"0 0 160 150\" width=\"208\" height=\"195\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"20\" y=\"15\" width=\"40\" height=\"40\"/><text x=\"40.0\" y=\"41.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">16</text><rect x=\"60\" y=\"15\" width=\"40\" height=\"40\"/><text x=\"80.0\" y=\"41.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">2</text><rect x=\"100\" y=\"15\" width=\"40\" height=\"40\"/><rect x=\"20\" y=\"55\" width=\"40\" height=\"40\"/><rect x=\"60\" y=\"55\" width=\"40\" height=\"40\"/><text x=\"80.0\" y=\"81.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">10</text><rect x=\"100\" y=\"55\" width=\"40\" height=\"40\"/><rect x=\"20\" y=\"95\" width=\"40\" height=\"40\"/><text x=\"40.0\" y=\"121.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">8</text><rect x=\"60\" y=\"95\" width=\"40\" height=\"40\"/><text x=\"80.0\" y=\"121.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\" font-weight=\"700\">x</text><rect x=\"100\" y=\"95\" width=\"40\" height=\"40\"/><text x=\"120.0\" y=\"121.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"currentColor\" stroke=\"none\">4</text></svg>"
 },
 {
  "id": "p364",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 1,
  "q": "The large rectangle is divided into equal small squares, some of which are shaded. What percent of the rectangle is shaded?",
  "choices": [
   "8",
   "20",
   "32",
   "40",
   "50"
  ],
  "ans": 3,
  "sol": "8 of the 20 small squares are shaded: 8/20 = 2/5 = 40%.",
  "fig": "<svg viewBox=\"0 0 150 126\" width=\"195\" height=\"164\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"15\" y=\"15\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"39\" y=\"15\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"63\" y=\"15\" width=\"24\" height=\"24\"/><rect x=\"87\" y=\"15\" width=\"24\" height=\"24\"/><rect x=\"111\" y=\"15\" width=\"24\" height=\"24\"/><rect x=\"15\" y=\"39\" width=\"24\" height=\"24\"/><rect x=\"39\" y=\"39\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"63\" y=\"39\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"87\" y=\"39\" width=\"24\" height=\"24\"/><rect x=\"111\" y=\"39\" width=\"24\" height=\"24\"/><rect x=\"15\" y=\"63\" width=\"24\" height=\"24\"/><rect x=\"39\" y=\"63\" width=\"24\" height=\"24\"/><rect x=\"63\" y=\"63\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"87\" y=\"63\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"111\" y=\"63\" width=\"24\" height=\"24\"/><rect x=\"15\" y=\"87\" width=\"24\" height=\"24\"/><rect x=\"39\" y=\"87\" width=\"24\" height=\"24\"/><rect x=\"63\" y=\"87\" width=\"24\" height=\"24\"/><rect x=\"87\" y=\"87\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"111\" y=\"87\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.4\"/></svg>"
 },
 {
  "id": "p365",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 2,
  "q": "The 6 by 6 square is divided into 36 equal small squares, some of which are shaded. What fraction of the large square is shaded?",
  "choices": [
   "1/3",
   "3/8",
   "5/12",
   "1/2",
   "7/12"
  ],
  "ans": 2,
  "sol": "Count the shaded squares: 15 of 36. 15/36 = 5/12.",
  "fig": "<svg viewBox=\"0 0 150 150\" width=\"195\" height=\"195\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"15\" y=\"15\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"35\" y=\"15\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"55\" y=\"15\" width=\"20\" height=\"20\"/><rect x=\"75\" y=\"15\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"95\" y=\"15\" width=\"20\" height=\"20\"/><rect x=\"115\" y=\"15\" width=\"20\" height=\"20\"/><rect x=\"15\" y=\"35\" width=\"20\" height=\"20\"/><rect x=\"35\" y=\"35\" width=\"20\" height=\"20\"/><rect x=\"55\" y=\"35\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"75\" y=\"35\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"95\" y=\"35\" width=\"20\" height=\"20\"/><rect x=\"115\" y=\"35\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"15\" y=\"55\" width=\"20\" height=\"20\"/><rect x=\"35\" y=\"55\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"55\" y=\"55\" width=\"20\" height=\"20\"/><rect x=\"75\" y=\"55\" width=\"20\" height=\"20\"/><rect x=\"95\" y=\"55\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"115\" y=\"55\" width=\"20\" height=\"20\"/><rect x=\"15\" y=\"75\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"35\" y=\"75\" width=\"20\" height=\"20\"/><rect x=\"55\" y=\"75\" width=\"20\" height=\"20\"/><rect x=\"75\" y=\"75\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"95\" y=\"75\" width=\"20\" height=\"20\"/><rect x=\"115\" y=\"75\" width=\"20\" height=\"20\"/><rect x=\"15\" y=\"95\" width=\"20\" height=\"20\"/><rect x=\"35\" y=\"95\" width=\"20\" height=\"20\"/><rect x=\"55\" y=\"95\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"75\" y=\"95\" width=\"20\" height=\"20\"/><rect x=\"95\" y=\"95\" width=\"20\" height=\"20\"/><rect x=\"115\" y=\"95\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"15\" y=\"115\" width=\"20\" height=\"20\"/><rect x=\"35\" y=\"115\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"55\" y=\"115\" width=\"20\" height=\"20\"/><rect x=\"75\" y=\"115\" width=\"20\" height=\"20\"/><rect x=\"95\" y=\"115\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/><rect x=\"115\" y=\"115\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-opacity=\"0.4\"/></svg>"
 },
 {
  "id": "p366",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 2,
  "q": "The first three stages of a pattern of L-shapes made from small squares are shown. Each stage adds one square to the end of each arm. How many squares are in stage 20?",
  "choices": [
   "40",
   "41",
   "42",
   "60",
   "61"
  ],
  "ans": 1,
  "sol": "Stage n has an arm of n squares along the bottom, an arm of n squares going up and one corner square: 2n + 1. Stage 20 has 2 × 20 + 1 = 41 squares.",
  "fig": "<svg viewBox=\"0 0 219 100\" width=\"285\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"15\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"29\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"15\" y=\"42\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><text x=\"29.0\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 1</text><rect x=\"69\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"83\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"97\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"69\" y=\"42\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"69\" y=\"28\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><text x=\"90.0\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 2</text><rect x=\"137\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"151\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"165\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"179\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"137\" y=\"42\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"137\" y=\"28\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"137\" y=\"14\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><text x=\"165.0\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 3</text></svg>"
 },
 {
  "id": "p367",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 2,
  "q": "The staircase pattern shown grows by one step at each stage. How many small squares will stage 10 have?",
  "choices": [
   "45",
   "50",
   "55",
   "60",
   "100"
  ],
  "ans": 2,
  "sol": "Stage n has 1 + 2 + … + n squares. For n = 10 that is 10 × 11 / 2 = 55.",
  "fig": "<svg viewBox=\"0 0 177 100\" width=\"230\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"15\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><text x=\"22.0\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 1</text><rect x=\"55\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"69\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"55\" y=\"42\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><text x=\"69.0\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 2</text><rect x=\"109\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"123\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"137\" y=\"56\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"109\" y=\"42\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"123\" y=\"42\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"109\" y=\"28\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.25\"/><text x=\"130.0\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 3</text></svg>"
 },
 {
  "id": "p368",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 2,
  "q": "Squares are built in a row from toothpicks, as shown: stage 1 uses 4 toothpicks and stage 2 uses 7. How many toothpicks does stage 15 use?",
  "choices": [
   "45",
   "46",
   "48",
   "60",
   "61"
  ],
  "ans": 1,
  "sol": "Each new square adds 3 toothpicks, so stage n uses 4 + 3(n − 1) = 3n + 1. Stage 15 uses 3 × 15 + 1 = 46.",
  "fig": "<svg viewBox=\"0 0 219 80\" width=\"285\" height=\"104\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"15\" y=\"30\" width=\"20\" height=\"20\"/><text x=\"25\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 1</text><rect x=\"63\" y=\"30\" width=\"20\" height=\"20\"/><rect x=\"83\" y=\"30\" width=\"20\" height=\"20\"/><text x=\"83\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 2</text><rect x=\"131\" y=\"30\" width=\"20\" height=\"20\"/><rect x=\"151\" y=\"30\" width=\"20\" height=\"20\"/><rect x=\"171\" y=\"30\" width=\"20\" height=\"20\"/><text x=\"161\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 3</text></svg>"
 },
 {
  "id": "p369",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "The two scales shown are balanced. Two triangles weigh the same as three circles, and one triangle with one circle weighs 10 units. How many units does one circle weigh?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 2,
  "sol": "From the first scale, a triangle weighs 3/2 of a circle. Then triangle + circle = (3/2)c + c = (5/2)c = 10, so c = 4 (and a triangle weighs 6).",
  "fig": "<svg viewBox=\"0 0 340 110\" width=\"442\" height=\"143\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"70\" x2=\"140\" y2=\"70\" stroke-width=\"2\"/><line x1=\"80\" y1=\"70\" x2=\"80\" y2=\"95\" stroke-width=\"2\"/><polygon points=\"65,95 95,95 80,82\"/><line x1=\"30\" y1=\"70\" x2=\"30\" y2=\"60\"/><line x1=\"130\" y1=\"70\" x2=\"130\" y2=\"60\"/><rect x=\"10\" y=\"40\" width=\"40\" height=\"20\"/><rect x=\"110\" y=\"40\" width=\"40\" height=\"20\"/><text x=\"30\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">△ △</text><text x=\"130\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">○ ○ ○</text><line x1=\"190\" y1=\"70\" x2=\"310\" y2=\"70\" stroke-width=\"2\"/><line x1=\"250\" y1=\"70\" x2=\"250\" y2=\"95\" stroke-width=\"2\"/><polygon points=\"235,95 265,95 250,82\"/><line x1=\"200\" y1=\"70\" x2=\"200\" y2=\"60\"/><line x1=\"300\" y1=\"70\" x2=\"300\" y2=\"60\"/><rect x=\"180\" y=\"40\" width=\"40\" height=\"20\"/><rect x=\"280\" y=\"40\" width=\"40\" height=\"20\"/><text x=\"200\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">△ ○</text><text x=\"300\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">10</text></svg>"
 },
 {
  "id": "p370",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 3,
  "q": "The two scales shown are balanced. Three squares weigh the same as two circles, and a square plus a circle weighs 15 units. How many units do two squares and one circle weigh together?",
  "choices": [
   "15",
   "18",
   "21",
   "24",
   "27"
  ],
  "ans": 2,
  "sol": "A circle weighs 3/2 of a square. Square + circle = s + (3/2)s = (5/2)s = 15, so s = 6 and a circle is 9. Two squares and one circle: 12 + 9 = 21.",
  "fig": "<svg viewBox=\"0 0 340 110\" width=\"442\" height=\"143\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"70\" x2=\"140\" y2=\"70\" stroke-width=\"2\"/><line x1=\"80\" y1=\"70\" x2=\"80\" y2=\"95\" stroke-width=\"2\"/><polygon points=\"65,95 95,95 80,82\"/><line x1=\"30\" y1=\"70\" x2=\"30\" y2=\"60\"/><line x1=\"130\" y1=\"70\" x2=\"130\" y2=\"60\"/><rect x=\"10\" y=\"40\" width=\"40\" height=\"20\"/><rect x=\"110\" y=\"40\" width=\"40\" height=\"20\"/><text x=\"30\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">□ □ □</text><text x=\"130\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">○ ○</text><line x1=\"190\" y1=\"70\" x2=\"310\" y2=\"70\" stroke-width=\"2\"/><line x1=\"250\" y1=\"70\" x2=\"250\" y2=\"95\" stroke-width=\"2\"/><polygon points=\"235,95 265,95 250,82\"/><line x1=\"200\" y1=\"70\" x2=\"200\" y2=\"60\"/><line x1=\"300\" y1=\"70\" x2=\"300\" y2=\"60\"/><rect x=\"180\" y=\"40\" width=\"40\" height=\"20\"/><rect x=\"280\" y=\"40\" width=\"40\" height=\"20\"/><text x=\"200\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">□ ○</text><text x=\"300\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">15</text></svg>"
 },
 {
  "id": "p371",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 3,
  "q": "A number leaves a remainder of 2 when divided by 3, a remainder of 3 when divided by 5, and a remainder of 2 when divided by 7. What is the smallest positive number with this property?",
  "choices": [
   "8",
   "23",
   "38",
   "53",
   "128"
  ],
  "ans": 1,
  "sol": "Numbers that leave remainder 3 when divided by 5 end in 3 or 8: 3, 8, 13, 18, 23, … Of these, remainder 2 when divided by 3 leaves 8, 23, 38, … and remainder 2 when divided by 7 first works for 23."
 },
 {
  "id": "p372",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 3,
  "q": "How many positive divisors does 540 have?",
  "choices": [
   "18",
   "20",
   "24",
   "30",
   "36"
  ],
  "ans": 2,
  "sol": "540 = 2² × 3³ × 5. The number of divisors is (2 + 1)(3 + 1)(1 + 1) = 3 × 4 × 2 = 24."
 },
 {
  "id": "p373",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 3,
  "q": "How many prime numbers less than 100 have digits that add up to 10?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 1,
  "sol": "Two-digit numbers with digit sum 10 are 19, 28, 37, 46, 55, 64, 73, 82, 91. The primes among them are 19, 37, 73: 3 primes. (91 = 7 × 13 is not prime.)"
 },
 {
  "id": "p374",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 2,
  "q": "What is the units digit of 3²⁰²⁷?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 3,
  "sol": "Powers of 3 end in 3, 9, 7, 1, repeating every 4. Since 2027 = 4 × 506 + 3, the units digit is the third in the cycle: 7."
 },
 {
  "id": "p375",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 3,
  "q": "Two positive integers have a greatest common divisor of 6 and a least common multiple of 180. One of the numbers is 36. What is the other?",
  "choices": [
   "12",
   "18",
   "30",
   "45",
   "60"
  ],
  "ans": 2,
  "sol": "For any two numbers, gcd × lcm = product. So 6 × 180 = 36 × n, giving n = 1080/36 = 30."
 },
 {
  "id": "p376",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 3,
  "q": "How many three-digit numbers have digits that add up to 7?",
  "choices": [
   "21",
   "24",
   "28",
   "36",
   "45"
  ],
  "ans": 2,
  "sol": "Hundreds digit h from 1 to 7; the other two digits must add to 7 − h, which can be done in 8 − h ways. Total 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28."
 },
 {
  "id": "p377",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 3,
  "q": "How many integers from 1 to 200 are divisible by 3 or by 5 but not by 15?",
  "choices": [
   "66",
   "78",
   "80",
   "93",
   "106"
  ],
  "ans": 2,
  "sol": "Multiples of 3: 66. Multiples of 5: 40. Multiples of 15: 13, counted in both lists. Divisible by 3 or 5: 66 + 40 − 13 = 93. Remove the 13 multiples of 15: 80."
 },
 {
  "id": "p378",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 3,
  "q": "When 2026 is written in base 5, what is the sum of its digits?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "ans": 2,
  "sol": "2026 = 3 × 625 + 1 × 125 + 1 × 25 + 0 × 5 + 1, so 2026 = 31101 in base 5. The digit sum is 3+1+1+0+1 = 6."
 },
 {
  "id": "p379",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 2,
  "q": "How many perfect squares are greater than 50 and less than 500?",
  "choices": [
   "13",
   "14",
   "15",
   "16",
   "22"
  ],
  "ans": 2,
  "sol": "8² = 64 is the first square above 50 and 22² = 484 is the last below 500. From 8 to 22 there are 15 squares."
 },
 {
  "id": "p380",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 3,
  "q": "The sum of five consecutive odd numbers is 2025. What is the largest of the five numbers?",
  "choices": [
   "405",
   "407",
   "409",
   "411",
   "413"
  ],
  "ans": 2,
  "sol": "The middle number is the average, 2025/5 = 405. The five numbers are 401, 403, 405, 407, 409, so the largest is 409."
 },
 {
  "id": "p381",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 3,
  "q": "How many different arrangements of the letters in the word LEVEL are there?",
  "choices": [
   "20",
   "24",
   "30",
   "60",
   "120"
  ],
  "ans": 2,
  "sol": "There are 5 letters with L twice and E twice: 5!/(2! × 2!) = 120/4 = 30."
 },
 {
  "id": "p382",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 3,
  "q": "A committee of 3 is chosen from 5 boys and 4 girls. How many committees include at least one girl?",
  "choices": [
   "60",
   "70",
   "74",
   "80",
   "84"
  ],
  "ans": 2,
  "sol": "All committees: C(9, 3) = 84. Committees with no girls: C(5, 3) = 10. At least one girl: 84 − 10 = 74."
 },
 {
  "id": "p383",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 3,
  "q": "Two fair six-sided dice are rolled. What is the probability that the sum of the two numbers is a prime number?",
  "choices": [
   "1/3",
   "7/18",
   "5/12",
   "4/9",
   "1/2"
  ],
  "ans": 2,
  "sol": "Prime sums are 2, 3, 5, 7 and 11, which happen in 1 + 2 + 4 + 6 + 2 = 15 of the 36 equally likely outcomes. 15/36 = 5/12."
 },
 {
  "id": "p384",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 3,
  "q": "How many three-digit numbers have digits that strictly increase from left to right, like 247?",
  "choices": [
   "56",
   "72",
   "84",
   "120",
   "126"
  ],
  "ans": 2,
  "sol": "Choose any 3 different digits from 1 to 9 (0 cannot appear, since it would have to go first). Each choice can be arranged in increasing order in exactly one way: C(9, 3) = 84."
 },
 {
  "id": "p385",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 3,
  "q": "A fair six-sided die is rolled once. If the result is even you win that many dollars; if it is odd you win nothing. What is the expected value of your winnings, in dollars?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "6"
  ],
  "ans": 1,
  "sol": "Winnings are 2, 4 or 6 each with probability 1/6, and 0 otherwise: (2 + 4 + 6)/6 = 12/6 = 2."
 },
 {
  "id": "p386",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 3,
  "q": "In a class of 40 students, 25 like math, 22 like science and 18 like art. 12 like both math and science, 10 like both math and art, 9 like both science and art, and 5 like all three. How many students like none of the three?",
  "choices": [
   "0",
   "1",
   "2",
   "4",
   "6"
  ],
  "ans": 1,
  "sol": "At least one subject: 25 + 22 + 18 − 12 − 10 − 9 + 5 = 39. So 40 − 39 = 1 student likes none."
 },
 {
  "id": "p387",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 3,
  "q": "How many four-digit even numbers have four different digits?",
  "choices": [
   "2240",
   "2268",
   "2296",
   "2520",
   "4536"
  ],
  "ans": 2,
  "sol": "Count by the last digit. If it is 0: 9 × 8 × 7 = 504 numbers. If it is 2, 4, 6 or 8: the first digit has 8 choices (not 0, not the last digit), then 8 and 7: 4 × 8 × 8 × 7 = 1792. Total 504 + 1792 = 2296."
 },
 {
  "id": "p388",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 3,
  "q": "A mother is three times as old as her daughter. In 12 years she will be twice as old as her daughter. What is the sum of their ages now?",
  "choices": [
   "36",
   "40",
   "48",
   "52",
   "60"
  ],
  "ans": 2,
  "sol": "Let the daughter be d, the mother 3d. In 12 years: 3d + 12 = 2(d + 12), so d = 12 and the mother is 36. Sum 48."
 },
 {
  "id": "p389",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 3,
  "q": "Ana can paint a fence in 6 hours and Ben can paint it in 9 hours. Working together, how many minutes do they need to paint the fence?",
  "choices": [
   "180",
   "200",
   "216",
   "225",
   "450"
  ],
  "ans": 2,
  "sol": "In one hour they paint 1/6 + 1/9 = 5/18 of the fence, so the job takes 18/5 = 3.6 hours = 216 minutes."
 },
 {
  "id": "p390",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 3,
  "q": "Priya cycles up a hill at 30 km/h and comes back down the same road at 60 km/h. What is her average speed for the whole round trip, in km/h?",
  "choices": [
   "35",
   "40",
   "42",
   "45",
   "50"
  ],
  "ans": 1,
  "sol": "Suppose the hill is 60 km long. Up takes 2 hours, down takes 1 hour: 120 km in 3 hours, average 40 km/h. (The answer does not depend on the distance.)"
 },
 {
  "id": "p391",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 3,
  "q": "Three pens and two notebooks cost $11.50. Two pens and five notebooks cost $20.50. How much do one pen and one notebook cost together, in dollars?",
  "choices": [
   "4",
   "4.5",
   "5",
   "5.5",
   "6"
  ],
  "ans": 2,
  "sol": "From the equations 3p + 2n = 11.5 and 2p + 5n = 20.5: multiplying the first by 5 and the second by 2 gives 15p + 10n = 57.5 and 4p + 10n = 41, so 11p = 16.5 and p = 1.5. Then n = 3.5, and p + n = 5."
 },
 {
  "id": "p392",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 3,
  "q": "The sequence 7, 11, 15, 19, … increases by 4 each time. Which term of the sequence is 203?",
  "choices": [
   "48",
   "49",
   "50",
   "51",
   "52"
  ],
  "ans": 2,
  "sol": "The nth term is 7 + 4(n − 1). Setting 7 + 4(n − 1) = 203 gives n − 1 = 49, so n = 50."
 },
 {
  "id": "p393",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 3,
  "q": "How many digits does the number 2¹⁰ × 5⁷ have when written out?",
  "choices": [
   "7",
   "8",
   "9",
   "10",
   "17"
  ],
  "ans": 1,
  "sol": "2¹⁰ × 5⁷ = 2³ × (2⁷ × 5⁷) = 8 × 10⁷ = 80,000,000, which has 8 digits."
 },
 {
  "id": "p394",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 3,
  "q": "Define a ⋆ b = ab − a − b. What is the value of (3 ⋆ 4) ⋆ 2?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "11"
  ],
  "ans": 1,
  "sol": "3 ⋆ 4 = 12 − 3 − 4 = 5. Then 5 ⋆ 2 = 10 − 5 − 2 = 3."
 },
 {
  "id": "p395",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "The sum of three consecutive odd numbers is 117. What is the largest of the three?",
  "choices": [
   "37",
   "39",
   "41",
   "43",
   "45"
  ],
  "ans": 2,
  "sol": "The middle number is 117/3 = 39, so the numbers are 37, 39 and 41."
 },
 {
  "id": "p396",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 3,
  "q": "The price of a jacket is increased by 20%, and the new price is then reduced by 25%. Compared with the original price, the final price shows",
  "choices": [
   "a 5% decrease",
   "a 10% decrease",
   "no change",
   "a 5% increase",
   "a 10% increase"
  ],
  "ans": 1,
  "sol": "Start with 100. After +20% it is 120. Taking 25% off 120 removes 30, leaving 90. That is a 10% decrease from 100."
 },
 {
  "id": "p397",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 3,
  "q": "In a club the ratio of boys to girls is 3 : 5. After 6 more girls join, the ratio becomes 3 : 7. How many members did the club have before the girls joined?",
  "choices": [
   "16",
   "18",
   "24",
   "30",
   "32"
  ],
  "ans": 2,
  "sol": "Let there be 3k boys and 5k girls. Then 5k + 6 = 7k, so k = 3: 9 boys and 15 girls, 24 members."
 },
 {
  "id": "p398",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 3,
  "q": "What is the value of 1/2 + 1/6 + 1/12 + 1/20 + 1/30?",
  "choices": [
   "2/3",
   "5/6",
   "11/12",
   "29/30",
   "1"
  ],
  "ans": 1,
  "sol": "Each fraction telescopes: 1/2 = 1 − 1/2, 1/6 = 1/2 − 1/3, 1/12 = 1/3 − 1/4, 1/20 = 1/4 − 1/5, 1/30 = 1/5 − 1/6. The sum collapses to 1 − 1/6 = 5/6."
 },
 {
  "id": "p399",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 2,
  "q": "A train travels at 90 kilometres per hour. What is its speed in metres per second?",
  "choices": [
   "15",
   "20",
   "25",
   "30",
   "90"
  ],
  "ans": 2,
  "sol": "90 km/h = 90,000 m per 3600 s = 25 m/s."
 },
 {
  "id": "p400",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 3,
  "q": "A $48 jacket is on sale at 25% off. Sales tax of 8% is then added to the sale price. What is the final cost, in dollars?",
  "choices": [
   "36",
   "37.44",
   "38.88",
   "39.84",
   "40.32"
  ],
  "ans": 2,
  "sol": "25% off $48 leaves $36. Adding 8% tax: 36 × 1.08 = $38.88."
 },
 {
  "id": "p401",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 3,
  "q": "What is the value of 2026² − 2024²?",
  "choices": [
   "4",
   "4050",
   "4100",
   "8100",
   "8104"
  ],
  "ans": 3,
  "sol": "Difference of squares: (2026 − 2024)(2026 + 2024) = 2 × 4050 = 8100."
 },
 {
  "id": "p402",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 3,
  "q": "How many non-congruent triangles have integer side lengths and a perimeter of 12?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 1,
  "sol": "With a ≤ b ≤ c and a + b > c: the possibilities are (2, 5, 5), (3, 4, 5) and (4, 4, 4). That is 3 triangles."
 },
 {
  "id": "p403",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 3,
  "q": "A square and a rectangle have the same perimeter, 48. The rectangle is three times as long as it is wide. How much larger is the area of the square than the area of the rectangle?",
  "choices": [
   "24",
   "30",
   "36",
   "48",
   "60"
  ],
  "ans": 2,
  "sol": "The square has side 12 and area 144. The rectangle has width 6 and length 18 (perimeter 48), area 108. Difference 36."
 },
 {
  "id": "p404",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 3,
  "q": "A bicycle wheel has a diameter of 70 cm. Using π ≈ 22/7, how many complete turns does the wheel make in travelling 1 kilometre?",
  "choices": [
   "142",
   "227",
   "454",
   "455",
   "909"
  ],
  "ans": 2,
  "sol": "Circumference = π × 70 ≈ 220 cm. 100,000 cm ÷ 220 ≈ 454.5, so 454 complete turns."
 },
 {
  "id": "p405",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 3,
  "q": "A 4 × 4 × 4 cube is painted on all six faces and then cut into 64 unit cubes. How many of the unit cubes have paint on exactly two faces?",
  "choices": [
   "8",
   "12",
   "16",
   "24",
   "32"
  ],
  "ans": 3,
  "sol": "Cubes with exactly two painted faces lie on the edges but not at the corners. Each of the 12 edges has 4 − 2 = 2 such cubes: 12 × 2 = 24."
 },
 {
  "id": "p406",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 3,
  "q": "The interior angles of a polygon add up to 1800°. How many sides does the polygon have?",
  "choices": [
   "10",
   "11",
   "12",
   "13",
   "14"
  ],
  "ans": 2,
  "sol": "The angle sum is 180(n − 2). Setting 180(n − 2) = 1800 gives n − 2 = 10, so n = 12."
 },
 {
  "id": "p407",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 3,
  "q": "A map has a scale of 1 : 50,000. Two towns are 3.6 cm apart on the map. How far apart are they in reality, in kilometres?",
  "choices": [
   "0.18",
   "1.8",
   "3.6",
   "18",
   "180"
  ],
  "ans": 1,
  "sol": "3.6 cm × 50,000 = 180,000 cm = 1,800 m = 1.8 km."
 },
 {
  "id": "p408",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 3,
  "q": "The mean of five numbers is 20. When one number is removed, the mean of the remaining four is 18. What number was removed?",
  "choices": [
   "2",
   "18",
   "22",
   "26",
   "28"
  ],
  "ans": 4,
  "sol": "The five numbers total 100 and the remaining four total 72, so the removed number is 100 − 72 = 28."
 },
 {
  "id": "p409",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 2,
  "q": "The mean of six numbers is 15. When a seventh number is added, the mean becomes 16. What is the seventh number?",
  "choices": [
   "16",
   "17",
   "21",
   "22",
   "23"
  ],
  "ans": 3,
  "sol": "Six numbers total 90; seven numbers with mean 16 total 112. The new number is 112 − 90 = 22."
 },
 {
  "id": "p410",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 3,
  "q": "In one class of 20 students the average test score is 80. In another class of 30 students the average is 90. What is the average score of all 50 students?",
  "choices": [
   "84",
   "85",
   "86",
   "87",
   "88"
  ],
  "ans": 2,
  "sol": "Total points: 20 × 80 + 30 × 90 = 1600 + 2700 = 4300. Average 4300/50 = 86."
 },
 {
  "id": "p411",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 3,
  "q": "January 1, 2027 is a Friday. On what day of the week does March 1, 2027 fall? (2027 is not a leap year.)",
  "choices": [
   "Saturday",
   "Sunday",
   "Monday",
   "Tuesday",
   "Wednesday"
  ],
  "ans": 2,
  "sol": "January has 31 days and February 2027 has 28, so March 1 is 59 days after January 1. 59 = 8 weeks + 3 days, and 3 days after Friday is Monday."
 },
 {
  "id": "p412",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 3,
  "q": "Between 12:00 noon and 12:00 midnight, how many times do the hour hand and the minute hand of a clock point in exactly the same direction? (Count noon but not midnight.)",
  "choices": [
   "10",
   "11",
   "12",
   "13",
   "22"
  ],
  "ans": 1,
  "sol": "The minute hand laps the hour hand once every 12/11 hours, so in 12 hours it happens 11 times."
 },
 {
  "id": "p413",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Four friends finished a race. Ana finished before Ben but after Carla. Dev finished after Ben. Who finished first?",
  "choices": [
   "Ana",
   "Ben",
   "Carla",
   "Dev",
   "Cannot be determined"
  ],
  "ans": 2,
  "sol": "Carla is before Ana, Ana is before Ben, and Ben is before Dev: the order is Carla, Ana, Ben, Dev. Carla won."
 },
 {
  "id": "p414",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 1,
  "q": "The figure shows a net that folds into a cube. Which face will be opposite face C?",
  "choices": [
   "A",
   "B",
   "D",
   "E",
   "F"
  ],
  "ans": 3,
  "sol": "Fold the net in your mind. Faces that are two squares apart in a straight row end up opposite, and the squares on either side of a row fold into opposite faces as well. Face C ends up opposite face E.",
  "fig": "<svg viewBox=\"0 0 128 102\" width=\"166\" height=\"133\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"38\" y=\"12\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"51.0\" y=\"30.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><rect x=\"12\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"25.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text><rect x=\"38\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"51.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><rect x=\"64\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"77.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">D</text><rect x=\"90\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"103.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">E</text><rect x=\"38\" y=\"64\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"51.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">F</text></svg>"
 },
 {
  "id": "p415",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "The figure shows a net that folds into a cube. Which face will be opposite face Q?",
  "choices": [
   "P",
   "R",
   "S",
   "T",
   "U"
  ],
  "ans": 3,
  "sol": "Fold the net in your mind. Faces that are two squares apart in a straight row end up opposite, and the squares on either side of a row fold into opposite faces as well. Face Q ends up opposite face T.",
  "fig": "<svg viewBox=\"0 0 128 102\" width=\"166\" height=\"133\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"25.0\" y=\"30.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">P</text><rect x=\"38\" y=\"12\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"51.0\" y=\"30.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Q</text><rect x=\"38\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"51.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">R</text><rect x=\"64\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"77.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><rect x=\"64\" y=\"64\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"77.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><rect x=\"90\" y=\"64\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"103.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">U</text></svg>"
 },
 {
  "id": "p416",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "The figure shows a net that folds into a cube. Which face will be opposite face B?",
  "choices": [
   "A",
   "C",
   "D",
   "E",
   "F"
  ],
  "ans": 4,
  "sol": "Fold the net in your mind. Faces that are two squares apart in a straight row end up opposite, and the squares on either side of a row fold into opposite faces as well. Face B ends up opposite face F.",
  "fig": "<svg viewBox=\"0 0 128 102\" width=\"166\" height=\"133\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"25.0\" y=\"30.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><rect x=\"38\" y=\"12\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"51.0\" y=\"30.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text><rect x=\"38\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"51.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><rect x=\"64\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"77.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">D</text><rect x=\"90\" y=\"38\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"103.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">E</text><rect x=\"90\" y=\"64\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.08\"/><text x=\"103.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">F</text></svg>"
 },
 {
  "id": "p417",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Each figure below is made of six squares. Only one of them can be folded along the lines to make a cube. Which one?",
  "choices": [
   "Figure 1",
   "Figure 2",
   "Figure 3",
   "Figure 4",
   "Figure 5"
  ],
  "ans": 2,
  "sol": "A strip of six in a row wraps around and overlaps; a 2 by 3 block has no way to close; figures where four squares meet around a point also overlap. Figure 3 has a row of four with one square above and one below, which is the classic cube net.",
  "cfig": [
   "<svg viewBox=\"0 0 148 38\" width=\"148\" height=\"38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"96\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"118\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 82 60\" width=\"82\" height=\"60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 104 82\" width=\"104\" height=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 60 104\" width=\"60\" height=\"104\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"74\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 82 82\" width=\"82\" height=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>"
  ]
 },
 {
  "id": "p418",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Each figure below is made of six squares. Exactly one of them cannot be folded into a cube. Which one?",
  "choices": [
   "Figure 1",
   "Figure 2",
   "Figure 3",
   "Figure 4",
   "Figure 5"
  ],
  "ans": 1,
  "sol": "A straight strip of six squares wraps around only four sides of a cube and leaves two faces uncovered, with two squares overlapping. Each of the other four figures folds into a cube.",
  "cfig": [
   "<svg viewBox=\"0 0 104 82\" width=\"104\" height=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 148 38\" width=\"148\" height=\"38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"96\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"118\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 104 82\" width=\"104\" height=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 104 82\" width=\"104\" height=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"8\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>",
   "<svg viewBox=\"0 0 104 82\" width=\"104\" height=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"8\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"30\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"52\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"30\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"74\" y=\"52\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.08\"/></svg>"
  ]
 },
 {
  "id": "p419",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 2,
  "q": "The solid shown is built from identical unit cubes. No cubes are hidden except those needed to support the cubes you can see. How many cubes are there?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "ans": 2,
  "sol": "Count column by column from the back: the heights of the stacks are 3, 1, 2, 1, for a total of 7 cubes.",
  "fig": "<svg viewBox=\"0 0 97.6 112.0\" width=\"127\" height=\"146\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,84 63.2,92 63.2,76 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,92 63.2,76 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,92 77.6,84 77.6,68 63.2,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,92 77.6,84 77.6,68 63.2,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,68 63.2,76 77.6,68 63.2,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,68 63.2,76 77.6,68 63.2,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,84 34.4,92 34.4,76 20,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,84 34.4,92 34.4,76 20,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,92 48.8,84 48.8,68 34.4,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,92 48.8,84 48.8,68 34.4,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,68 34.4,76 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,68 34.4,76 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,68 34.4,76 34.4,60 20,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,68 34.4,76 34.4,60 20,52\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,76 48.8,68 48.8,52 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,68 48.8,52 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,52 34.4,60 48.8,52 34.4,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,52 34.4,60 48.8,52 34.4,44\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,92 48.8,100 48.8,84 34.4,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,92 48.8,100 48.8,84 34.4,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,100 63.2,92 63.2,76 48.8,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,100 63.2,92 63.2,76 48.8,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,76 48.8,84 63.2,76 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 63.2,76 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,60 48.8,68 48.8,52 34.4,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 48.8,52 34.4,44\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,68 63.2,60 63.2,44 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,68 63.2,60 63.2,44 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,44 48.8,52 63.2,44 48.8,36\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,44 48.8,52 63.2,44 48.8,36\" fill=\"currentColor\" fill-opacity=\"0.03\"/></svg>"
 },
 {
  "id": "p420",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 2,
  "q": "The solid shown is built from identical unit cubes. No cubes are hidden except those needed to support the cubes you can see. How many cubes are there?",
  "choices": [
   "8",
   "9",
   "10",
   "11",
   "12"
  ],
  "ans": 2,
  "sol": "Count column by column from the back: the heights of the stacks are 2, 1, 1, 3, 2, 1, for a total of 10 cubes.",
  "fig": "<svg viewBox=\"0 0 126.4 128.0\" width=\"164\" height=\"166\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"77.6,92 92,100 92,84 77.6,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"77.6,92 92,100 92,84 77.6,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"92,100 106.4,92 106.4,76 92,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"92,100 106.4,92 106.4,76 92,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"77.6,76 92,84 106.4,76 92,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"77.6,76 92,84 106.4,76 92,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,92 34.4,100 34.4,84 20,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,92 34.4,100 34.4,84 20,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,100 48.8,92 48.8,76 34.4,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,100 48.8,92 48.8,76 34.4,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,76 34.4,84 48.8,76 34.4,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,76 34.4,84 48.8,76 34.4,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,76 63.2,84 63.2,68 48.8,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,84 63.2,68 48.8,60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,84 77.6,76 77.6,60 63.2,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,84 77.6,76 77.6,60 63.2,68\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,60 63.2,68 77.6,60 63.2,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,60 63.2,68 77.6,60 63.2,52\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"63.2,100 77.6,108 77.6,92 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,100 77.6,108 77.6,92 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"77.6,108 92,100 92,84 77.6,92\" fill=\"var(--paper,#fff)\"/><polygon points=\"77.6,108 92,100 92,84 77.6,92\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"63.2,84 77.6,92 92,84 77.6,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,84 77.6,92 92,84 77.6,76\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,100 48.8,108 48.8,92 34.4,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,100 48.8,108 48.8,92 34.4,84\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,108 63.2,100 63.2,84 48.8,92\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,108 63.2,100 63.2,84 48.8,92\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,84 48.8,92 63.2,84 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,84 48.8,92 63.2,84 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,84 48.8,92 48.8,76 34.4,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,84 48.8,92 48.8,76 34.4,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,92 63.2,84 63.2,68 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,84 63.2,68 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,68 48.8,76 63.2,68 48.8,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,68 48.8,76 63.2,68 48.8,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,68 48.8,76 48.8,60 34.4,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,68 48.8,76 48.8,60 34.4,52\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,76 63.2,68 63.2,52 48.8,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,68 63.2,52 48.8,60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,52 48.8,60 63.2,52 48.8,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,52 48.8,60 63.2,52 48.8,44\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,108 63.2,116 63.2,100 48.8,92\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,108 63.2,116 63.2,100 48.8,92\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,116 77.6,108 77.6,92 63.2,100\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,116 77.6,108 77.6,92 63.2,100\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,92 63.2,100 77.6,92 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,100 77.6,92 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/></svg>"
 },
 {
  "id": "p421",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 1,
  "q": "The solid shown is built from identical unit cubes. No cubes are hidden except those needed to support the cubes you can see. How many cubes are there?",
  "choices": [
   "6",
   "7",
   "8",
   "9",
   "10"
  ],
  "ans": 2,
  "sol": "Count column by column from the back: the heights of the stacks are 1, 2, 3, 2, for a total of 8 cubes.",
  "fig": "<svg viewBox=\"0 0 97.6 112.0\" width=\"127\" height=\"146\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,60 48.8,68 48.8,52 34.4,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 48.8,52 34.4,44\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,68 63.2,60 63.2,44 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,68 63.2,60 63.2,44 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,44 48.8,52 63.2,44 48.8,36\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,44 48.8,52 63.2,44 48.8,36\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,84 63.2,92 63.2,76 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,92 63.2,76 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,92 77.6,84 77.6,68 63.2,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,92 77.6,84 77.6,68 63.2,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,68 63.2,76 77.6,68 63.2,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,68 63.2,76 77.6,68 63.2,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,84 34.4,92 34.4,76 20,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,84 34.4,92 34.4,76 20,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,92 48.8,84 48.8,68 34.4,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,92 48.8,84 48.8,68 34.4,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,68 34.4,76 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,68 34.4,76 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,68 63.2,76 63.2,60 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,68 63.2,76 63.2,60 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,76 77.6,68 77.6,52 63.2,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,76 77.6,68 77.6,52 63.2,60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,52 63.2,60 77.6,52 63.2,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,52 63.2,60 77.6,52 63.2,44\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,68 34.4,76 34.4,60 20,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,68 34.4,76 34.4,60 20,52\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,76 48.8,68 48.8,52 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,68 48.8,52 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,52 34.4,60 48.8,52 34.4,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,52 34.4,60 48.8,52 34.4,44\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,52 34.4,60 34.4,44 20,36\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,52 34.4,60 34.4,44 20,36\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,60 48.8,52 48.8,36 34.4,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,52 48.8,36 34.4,44\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,36 34.4,44 48.8,36 34.4,28\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,36 34.4,44 48.8,36 34.4,28\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,92 48.8,100 48.8,84 34.4,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,92 48.8,100 48.8,84 34.4,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,100 63.2,92 63.2,76 48.8,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,100 63.2,92 63.2,76 48.8,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,76 48.8,84 63.2,76 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 63.2,76 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/></svg>"
 },
 {
  "id": "p422",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 3,
  "q": "The solid shown is built from 7 unit cubes glued together and placed on a table. It is then painted on every face that can be seen from any side or from above, but not the bottom. How many square units are painted?",
  "choices": [
   "18",
   "20",
   "22",
   "24",
   "42"
  ],
  "ans": 2,
  "sol": "Top faces: 4, one per stack. Side faces: the stack of 3 shows 3 + 3 faces on its two outer sides, plus 2 faces above its right-hand neighbour and 1 above its front neighbour (9 in all); the stack of 2 shows 2 + 2 outer faces and 1 above its neighbour (5); each single cube shows 2 outer faces (4). Total 4 + 9 + 5 + 4 = 22.",
  "fig": "<svg viewBox=\"0 0 97.6 112.0\" width=\"127\" height=\"146\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,84 63.2,92 63.2,76 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,92 63.2,76 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,92 77.6,84 77.6,68 63.2,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,92 77.6,84 77.6,68 63.2,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,68 63.2,76 77.6,68 63.2,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,68 63.2,76 77.6,68 63.2,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,84 34.4,92 34.4,76 20,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,84 34.4,92 34.4,76 20,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,92 48.8,84 48.8,68 34.4,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,92 48.8,84 48.8,68 34.4,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,68 34.4,76 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,68 34.4,76 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,68 34.4,76 34.4,60 20,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,68 34.4,76 34.4,60 20,52\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,76 48.8,68 48.8,52 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,68 48.8,52 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,52 34.4,60 48.8,52 34.4,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,52 34.4,60 48.8,52 34.4,44\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,92 48.8,100 48.8,84 34.4,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,92 48.8,100 48.8,84 34.4,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,100 63.2,92 63.2,76 48.8,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,100 63.2,92 63.2,76 48.8,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,76 48.8,84 63.2,76 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 63.2,76 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,76 48.8,84 48.8,68 34.4,60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,84 63.2,76 63.2,60 48.8,68\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 63.2,60 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,60 48.8,68 48.8,52 34.4,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,60 48.8,68 48.8,52 34.4,44\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,68 63.2,60 63.2,44 48.8,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,68 63.2,60 63.2,44 48.8,52\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,44 48.8,52 63.2,44 48.8,36\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,44 48.8,52 63.2,44 48.8,36\" fill=\"currentColor\" fill-opacity=\"0.03\"/></svg>"
 },
 {
  "id": "p423",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 3,
  "q": "The solid shown is built from unit cubes. How many more cubes are needed to turn it into a solid 3 by 3 by 3 cube?",
  "choices": [
   "14",
   "16",
   "17",
   "18",
   "21"
  ],
  "ans": 2,
  "sol": "A 3 by 3 by 3 cube has 27 unit cubes. The solid has 10, so 27 − 10 = 17 more are needed.",
  "fig": "<svg viewBox=\"0 0 126.4 128.0\" width=\"164\" height=\"166\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"77.6,92 92,100 92,84 77.6,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"77.6,92 92,100 92,84 77.6,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"92,100 106.4,92 106.4,76 92,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"92,100 106.4,92 106.4,76 92,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"77.6,76 92,84 106.4,76 92,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"77.6,76 92,84 106.4,76 92,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"20,92 34.4,100 34.4,84 20,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,92 34.4,100 34.4,84 20,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"34.4,100 48.8,92 48.8,76 34.4,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,100 48.8,92 48.8,76 34.4,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"20,76 34.4,84 48.8,76 34.4,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,76 34.4,84 48.8,76 34.4,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,76 63.2,84 63.2,68 48.8,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,84 63.2,68 48.8,60\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,84 77.6,76 77.6,60 63.2,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,84 77.6,76 77.6,60 63.2,68\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,60 63.2,68 77.6,60 63.2,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,60 63.2,68 77.6,60 63.2,52\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"63.2,100 77.6,108 77.6,92 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,100 77.6,108 77.6,92 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"77.6,108 92,100 92,84 77.6,92\" fill=\"var(--paper,#fff)\"/><polygon points=\"77.6,108 92,100 92,84 77.6,92\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"63.2,84 77.6,92 92,84 77.6,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,84 77.6,92 92,84 77.6,76\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,100 48.8,108 48.8,92 34.4,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,100 48.8,108 48.8,92 34.4,84\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,108 63.2,100 63.2,84 48.8,92\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,108 63.2,100 63.2,84 48.8,92\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,84 48.8,92 63.2,84 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,84 48.8,92 63.2,84 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,84 48.8,92 48.8,76 34.4,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,84 48.8,92 48.8,76 34.4,68\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,92 63.2,84 63.2,68 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,84 63.2,68 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,68 48.8,76 63.2,68 48.8,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,68 48.8,76 63.2,68 48.8,60\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"34.4,68 48.8,76 48.8,60 34.4,52\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,68 48.8,76 48.8,60 34.4,52\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"48.8,76 63.2,68 63.2,52 48.8,60\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,68 63.2,52 48.8,60\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"34.4,52 48.8,60 63.2,52 48.8,44\" fill=\"var(--paper,#fff)\"/><polygon points=\"34.4,52 48.8,60 63.2,52 48.8,44\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,108 63.2,116 63.2,100 48.8,92\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,108 63.2,116 63.2,100 48.8,92\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,116 77.6,108 77.6,92 63.2,100\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,116 77.6,108 77.6,92 63.2,100\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,92 63.2,100 77.6,92 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,100 77.6,92 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.03\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,92 63.2,100 63.2,84 48.8,76\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"var(--paper,#fff)\"/><polygon points=\"63.2,100 77.6,92 77.6,76 63.2,84\" fill=\"currentColor\" fill-opacity=\"0.1\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.8,76 63.2,84 77.6,76 63.2,68\" fill=\"currentColor\" fill-opacity=\"0.03\"/></svg>"
 },
 {
  "id": "p424",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 1,
  "q": "A square sheet of paper is folded in half 2 times as shown, and then one hole is punched through all the layers. How many holes are in the sheet when it is unfolded?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "8"
  ],
  "ans": 2,
  "sol": "Each fold doubles the number of layers. After 2 folds there are 4 layers, and the punch goes through all of them, so there are 4 holes.",
  "fig": "<svg viewBox=\"0 0 240.0 106\" width=\"312\" height=\"138\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"10\" y=\"20\" width=\"56\" height=\"56\"/><text x=\"38.0\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">start</text><line x1=\"70\" y1=\"48\" x2=\"80\" y2=\"48\"/><polygon points=\"86,48 72.8,51.5 72.8,44.5\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"92\" y=\"20\" width=\"28\" height=\"56\"/><line x1=\"120\" y1=\"20\" x2=\"120\" y2=\"76\" stroke-width=\"3\"/><text x=\"106.0\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">fold 1</text><line x1=\"124\" y1=\"48\" x2=\"134\" y2=\"48\"/><polygon points=\"140,48 126.8,51.5 126.8,44.5\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"146\" y=\"20\" width=\"28\" height=\"28\"/><line x1=\"146\" y1=\"48\" x2=\"174\" y2=\"48\" stroke-width=\"3\"/><text x=\"160.0\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">fold 2</text><line x1=\"178\" y1=\"48\" x2=\"188\" y2=\"48\"/><polygon points=\"194,48 180.8,51.5 180.8,44.5\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"200\" y=\"20\" width=\"28\" height=\"28\"/><line x1=\"200\" y1=\"48\" x2=\"228\" y2=\"48\" stroke-width=\"3\"/><circle cx=\"208\" cy=\"28\" r=\"3.5\" fill=\"var(--paper,#fff)\"/><text x=\"214.0\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">punch</text></svg>"
 },
 {
  "id": "p425",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "A square sheet of paper is folded in half 3 times as shown, and then one hole is punched through all the layers. How many holes are in the sheet when it is unfolded?",
  "choices": [
   "3",
   "4",
   "6",
   "8",
   "16"
  ],
  "ans": 3,
  "sol": "Each fold doubles the number of layers. After 3 folds there are 8 layers, and the punch goes through all of them, so there are 8 holes.",
  "fig": "<svg viewBox=\"0 0 294.0 106\" width=\"382\" height=\"138\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"10\" y=\"20\" width=\"56\" height=\"56\"/><text x=\"38.0\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">start</text><line x1=\"70\" y1=\"48\" x2=\"80\" y2=\"48\"/><polygon points=\"86,48 72.8,51.5 72.8,44.5\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"92\" y=\"20\" width=\"28\" height=\"56\"/><line x1=\"120\" y1=\"20\" x2=\"120\" y2=\"76\" stroke-width=\"3\"/><text x=\"106.0\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">fold 1</text><line x1=\"124\" y1=\"48\" x2=\"134\" y2=\"48\"/><polygon points=\"140,48 126.8,51.5 126.8,44.5\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"146\" y=\"20\" width=\"28\" height=\"28\"/><line x1=\"146\" y1=\"48\" x2=\"174\" y2=\"48\" stroke-width=\"3\"/><text x=\"160.0\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">fold 2</text><line x1=\"178\" y1=\"48\" x2=\"188\" y2=\"48\"/><polygon points=\"194,48 180.8,51.5 180.8,44.5\" fill=\"currentColor\" stroke=\"none\"/><polygon points=\"200,20 228,20 200,48\"/><text x=\"209.33333333333334\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">fold 3</text><line x1=\"232\" y1=\"48\" x2=\"242\" y2=\"48\"/><polygon points=\"248,48 234.8,51.5 234.8,44.5\" fill=\"currentColor\" stroke=\"none\"/><polygon points=\"254,20 282,20 254,48\"/><circle cx=\"261\" cy=\"27\" r=\"3.5\" fill=\"var(--paper,#fff)\"/><text x=\"263.3333333333333\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">punch</text></svg>"
 },
 {
  "id": "p426",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Three standard dice are stacked as shown. On a standard die the numbers on opposite faces add up to 7. What is the total number of dots on all the faces that cannot be seen (including the faces touching another die or the table)?",
  "choices": [
   "34",
   "39",
   "41",
   "44",
   "48"
  ],
  "ans": 2,
  "sol": "Each die has 1 + 2 + 3 + 4 + 5 + 6 = 21 dots, so three dice have 63. The visible faces show 2 + 3 + 6 + 4 + 1 + 2 + 4 = 22 dots. Hidden: 63 − 22 = 41.",
  "fig": "<svg viewBox=\"0 0 97.8 157.3\" width=\"127\" height=\"204\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"20,116.7 48.9,132 48.9,98 20,82.7\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,116.7 48.9,132 48.9,98 20,82.7\" fill=\"currentColor\" fill-opacity=\"0.06\"/><polygon points=\"48.9,132 77.8,116.7 77.8,82.7 48.9,98\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.9,132 77.8,116.7 77.8,82.7 48.9,98\" fill=\"currentColor\" fill-opacity=\"0.12\"/><circle cx=\"26.647\" cy=\"94.039\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42.253\" cy=\"120.661\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55.547\" cy=\"102.301\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"63.35\" cy=\"107.35\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"71.153\" cy=\"112.399\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><polygon points=\"20,82.7 48.9,98 48.9,64 20,48.7\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,82.7 48.9,98 48.9,64 20,48.7\" fill=\"currentColor\" fill-opacity=\"0.06\"/><polygon points=\"48.9,98 77.8,82.7 77.8,48.7 48.9,64\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.9,98 77.8,82.7 77.8,48.7 48.9,64\" fill=\"currentColor\" fill-opacity=\"0.12\"/><circle cx=\"26.647\" cy=\"60.039\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42.253\" cy=\"68.301\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"26.647\" cy=\"69.219\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42.253\" cy=\"77.481\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"26.647\" cy=\"78.399\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42.253\" cy=\"86.661\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55.547\" cy=\"68.301\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"71.153\" cy=\"60.039\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55.547\" cy=\"86.661\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"71.153\" cy=\"78.399\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><polygon points=\"20,48.7 48.9,64 48.9,30 20,14.7\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,48.7 48.9,64 48.9,30 20,14.7\" fill=\"currentColor\" fill-opacity=\"0.06\"/><polygon points=\"48.9,64 77.8,48.7 77.8,14.7 48.9,30\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.9,64 77.8,48.7 77.8,14.7 48.9,30\" fill=\"currentColor\" fill-opacity=\"0.12\"/><polygon points=\"20,14.7 48.9,30 77.8,14.7 48.9,-0.6\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,14.7 48.9,30 77.8,14.7 48.9,-0.6\" fill=\"currentColor\" fill-opacity=\"0.02\"/><circle cx=\"26.647\" cy=\"26.039\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42.253\" cy=\"52.661\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55.547\" cy=\"34.301\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"71.153\" cy=\"26.039\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55.547\" cy=\"52.661\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"71.153\" cy=\"44.399\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48.9\" cy=\"14.7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p427",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 1,
  "q": "A standard die is shown. On a standard die the numbers on opposite faces add up to 7. What is the sum of the numbers on the three faces that cannot be seen?",
  "choices": [
   "6",
   "9",
   "12",
   "15",
   "18"
  ],
  "ans": 3,
  "sol": "The visible faces show 3, 1 and 2. The hidden faces are their opposites: 4, 6 and 5, which add to 15. (Equivalently 21 − 6 = 15.)",
  "fig": "<svg viewBox=\"0 0 97.8 89.3\" width=\"127\" height=\"116\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"20,48.7 48.9,64 48.9,30 20,14.7\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,48.7 48.9,64 48.9,30 20,14.7\" fill=\"currentColor\" fill-opacity=\"0.06\"/><polygon points=\"48.9,64 77.8,48.7 77.8,14.7 48.9,30\" fill=\"var(--paper,#fff)\"/><polygon points=\"48.9,64 77.8,48.7 77.8,14.7 48.9,30\" fill=\"currentColor\" fill-opacity=\"0.12\"/><polygon points=\"20,14.7 48.9,30 77.8,14.7 48.9,-0.6\" fill=\"var(--paper,#fff)\"/><polygon points=\"20,14.7 48.9,30 77.8,14.7 48.9,-0.6\" fill=\"currentColor\" fill-opacity=\"0.02\"/><circle cx=\"34.45\" cy=\"39.35\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55.547\" cy=\"34.301\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"71.153\" cy=\"44.399\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48.9\" cy=\"6.438\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48.9\" cy=\"14.7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48.9\" cy=\"22.962\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p428",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 2,
  "q": "The diagram shows one-way roads between towns. Following the arrows, how many different routes are there from A to B?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "8"
  ],
  "ans": 2,
  "sol": "Count routes into each town, starting from A. P: 1. Q: 1. S: 1 (from P). R: from P, from Q and from S, 3. B: from R (3), from S (1) and from Q (1): 5 routes.",
  "fig": "<svg viewBox=\"0 0 265 140\" width=\"344\" height=\"182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30.0941\" y1=\"63.5109\" x2=\"74.8588\" y2=\"34.7336\"/><polygon points=\"79.9059,31.4891 70.7,41.6 66.9,35.7\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"30.0941\" y1=\"76.4891\" x2=\"74.8588\" y2=\"105.266\"/><polygon points=\"79.9059,108.511 66.9,104.3 70.7,98.4\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"100.094\" y1=\"31.4891\" x2=\"144.859\" y2=\"60.2664\"/><polygon points=\"149.906,63.5109 136.9,59.3 140.7,53.4\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"102\" y1=\"25\" x2=\"142\" y2=\"25\"/><polygon points=\"148,25 134.8,28.5 134.8,21.5\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"100.094\" y1=\"108.511\" x2=\"144.859\" y2=\"79.7336\"/><polygon points=\"149.906,76.4891 140.7,86.6 136.9,80.7\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"172\" y1=\"70\" x2=\"222\" y2=\"70\"/><polygon points=\"228,70 214.8,73.5 214.8,66.5\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"170.459\" y1=\"30.8831\" x2=\"224.312\" y2=\"61.1753\"/><polygon points=\"229.541,64.1169 216.3,60.7 219.7,54.6\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"101.494\" y1=\"111.552\" x2=\"222.759\" y2=\"75.1723\"/><polygon points=\"228.506,73.4482 216.9,80.6 214.9,73.9\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"160\" y1=\"37\" x2=\"160\" y2=\"52\"/><polygon points=\"160,58 156.5,44.8 163.5,44.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"70\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"20\" y=\"75\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"90\" cy=\"25\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"90\" y=\"30\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">P</text><circle cx=\"90\" cy=\"115\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"90\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Q</text><circle cx=\"160\" cy=\"70\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"160\" y=\"75\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">R</text><circle cx=\"160\" cy=\"25\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"160\" y=\"30\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><circle cx=\"240\" cy=\"70\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"240\" y=\"75\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text></svg>"
 },
 {
  "id": "p429",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 3,
  "q": "Following the arrows, how many different routes lead from A to B?",
  "choices": [
   "3",
   "5",
   "6",
   "7",
   "8"
  ],
  "ans": 2,
  "sol": "Count routes into each point from A. X, Y, Z: 1 each. U: from X and Y, 2. V: from Y, from Z and from U, 1 + 1 + 2 = 4. B: from U and V, 2 + 4 = 6.",
  "fig": "<svg viewBox=\"0 0 275 140\" width=\"358\" height=\"182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"30.0941\" y1=\"63.5109\" x2=\"74.8588\" y2=\"34.7336\"/><polygon points=\"79.9059,31.4891 70.7,41.6 66.9,35.7\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"32\" y1=\"70\" x2=\"72\" y2=\"70\"/><polygon points=\"78,70 64.8,73.5 64.8,66.5\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"30.0941\" y1=\"76.4891\" x2=\"74.8588\" y2=\"105.266\"/><polygon points=\"79.9059,108.511 66.9,104.3 70.7,98.4\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"101.794\" y1=\"27.2115\" x2=\"152.308\" y2=\"36.6828\"/><polygon points=\"158.206,37.7885 144.6,38.8 145.9,31.9\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"101.236\" y1=\"65.7865\" x2=\"153.146\" y2=\"46.3202\"/><polygon points=\"158.764,44.2135 147.6,52.1 145.2,45.6\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"101.236\" y1=\"74.2135\" x2=\"153.146\" y2=\"93.6798\"/><polygon points=\"158.764,95.7865 145.2,94.4 147.6,87.9\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"101.794\" y1=\"112.789\" x2=\"152.308\" y2=\"103.317\"/><polygon points=\"158.206,102.211 145.9,108.1 144.6,101.2\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"181.236\" y1=\"44.2135\" x2=\"233.146\" y2=\"63.6798\"/><polygon points=\"238.764,65.7865 225.2,64.4 227.6,57.9\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"181.236\" y1=\"95.7865\" x2=\"233.146\" y2=\"76.3202\"/><polygon points=\"238.764,74.2135 227.6,82.1 225.2,75.6\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"170\" y1=\"52\" x2=\"170\" y2=\"82\"/><polygon points=\"170,88 166.5,74.8 173.5,74.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"70\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"20\" y=\"75\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"90\" cy=\"25\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"90\" y=\"30\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">X</text><circle cx=\"90\" cy=\"70\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"90\" y=\"75\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Y</text><circle cx=\"90\" cy=\"115\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"90\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Z</text><circle cx=\"170\" cy=\"40\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"170\" y=\"45\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">U</text><circle cx=\"170\" cy=\"100\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"170\" y=\"105\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">V</text><circle cx=\"250\" cy=\"70\" r=\"11\" fill=\"var(--paper,#fff)\"/><text x=\"250\" y=\"75\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text></svg>"
 },
 {
  "id": "p430",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 2,
  "q": "Starting at the A in the centre and moving only to a letter directly above, below, left or right, how many different paths spell AMC?",
  "choices": [
   "4",
   "8",
   "12",
   "16",
   "24"
  ],
  "ans": 2,
  "sol": "From the A there are 4 M's to choose. From each M, three of its four neighbours are C's (the fourth is the A). 4 × 3 = 12 paths.",
  "fig": "<svg viewBox=\"0 0 144 144\" width=\"187\" height=\"187\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"72\" y=\"24\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><text x=\"46\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><text x=\"72\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">M</text><text x=\"98\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><text x=\"20\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><text x=\"46\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">M</text><text x=\"72\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><text x=\"98\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">M</text><text x=\"124\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><text x=\"46\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><text x=\"72\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">M</text><text x=\"98\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><text x=\"72\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text></svg>"
 },
 {
  "id": "p431",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 3,
  "q": "Starting at the M in the centre and moving only to a letter directly above, below, left or right, how many different paths spell MATH?",
  "choices": [
   "12",
   "24",
   "28",
   "29",
   "48"
  ],
  "ans": 2,
  "sol": "From M there are 4 A's. From each A there are 3 T's: the one straight ahead touches 3 H's, and the two to the sides touch 2 H's each (their other neighbours are A's). So each A gives 3 + 2 + 2 = 7 paths and the total is 4 × 7 = 28.",
  "fig": "<svg viewBox=\"0 0 196 196\" width=\"255\" height=\"255\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"98\" y=\"24\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"72\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"98\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"124\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"46\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"72\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"98\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><text x=\"124\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"150\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"20\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"46\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"72\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><text x=\"98\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">M</text><text x=\"124\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><text x=\"150\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"176\" y=\"102\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"46\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"72\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"98\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><text x=\"124\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"72\" y=\"154\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"98\" y=\"154\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">T</text><text x=\"124\" y=\"154\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text><text x=\"98\" y=\"180\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text></svg>"
 },
 {
  "id": "p432",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 1,
  "q": "A knight sits on the 4 by 4 board shown. A knight moves two squares in one direction and then one square at a right angle (an L shape). To how many different squares can it move in one move?",
  "choices": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "ans": 2,
  "sol": "List the eight L-shaped moves and cross out the ones that leave the board. 2 moves stay on the board.",
  "fig": "<svg viewBox=\"0 0 132 132\" width=\"172\" height=\"172\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"26\" height=\"26\"/><rect x=\"40\" y=\"14\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"66\" y=\"14\" width=\"26\" height=\"26\"/><rect x=\"92\" y=\"14\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"14\" y=\"40\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"40\" y=\"40\" width=\"26\" height=\"26\"/><rect x=\"66\" y=\"40\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"92\" y=\"40\" width=\"26\" height=\"26\"/><rect x=\"14\" y=\"66\" width=\"26\" height=\"26\"/><rect x=\"40\" y=\"66\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"66\" y=\"66\" width=\"26\" height=\"26\"/><rect x=\"92\" y=\"66\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"14\" y=\"92\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"40\" y=\"92\" width=\"26\" height=\"26\"/><rect x=\"66\" y=\"92\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"92\" y=\"92\" width=\"26\" height=\"26\"/><text x=\"27.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"20\" fill=\"currentColor\" stroke=\"none\">♞</text></svg>"
 },
 {
  "id": "p433",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "A knight sits on the 5 by 5 board shown. A knight moves two squares in one direction and then one square at a right angle (an L shape). To how many different squares can it move in one move?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 2,
  "sol": "List the eight L-shaped moves and cross out the ones that leave the board. 4 moves stay on the board.",
  "fig": "<svg viewBox=\"0 0 158 158\" width=\"205\" height=\"205\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"26\" height=\"26\"/><rect x=\"40\" y=\"14\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"66\" y=\"14\" width=\"26\" height=\"26\"/><rect x=\"92\" y=\"14\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"118\" y=\"14\" width=\"26\" height=\"26\"/><rect x=\"14\" y=\"40\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"40\" y=\"40\" width=\"26\" height=\"26\"/><rect x=\"66\" y=\"40\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"92\" y=\"40\" width=\"26\" height=\"26\"/><rect x=\"118\" y=\"40\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"14\" y=\"66\" width=\"26\" height=\"26\"/><rect x=\"40\" y=\"66\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"66\" y=\"66\" width=\"26\" height=\"26\"/><rect x=\"92\" y=\"66\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"118\" y=\"66\" width=\"26\" height=\"26\"/><rect x=\"14\" y=\"92\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"40\" y=\"92\" width=\"26\" height=\"26\"/><rect x=\"66\" y=\"92\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"92\" y=\"92\" width=\"26\" height=\"26\"/><rect x=\"118\" y=\"92\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"14\" y=\"118\" width=\"26\" height=\"26\"/><rect x=\"40\" y=\"118\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"66\" y=\"118\" width=\"26\" height=\"26\"/><rect x=\"92\" y=\"118\" width=\"26\" height=\"26\" fill=\"currentColor\" fill-opacity=\"0.25\"/><rect x=\"118\" y=\"118\" width=\"26\" height=\"26\"/><text x=\"53.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"20\" fill=\"currentColor\" stroke=\"none\">♞</text></svg>"
 },
 {
  "id": "p434",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 1,
  "q": "The 7 by 7 board shown is coloured like a checkerboard with dark squares in the corners. How many dark squares are there?",
  "choices": [
   "21",
   "24",
   "25",
   "28",
   "49"
  ],
  "ans": 2,
  "sol": "Rows 1, 3, 5 and 7 have 4 dark squares each and rows 2, 4 and 6 have 3 each: 4 × 4 + 3 × 3 = 25.",
  "fig": "<svg viewBox=\"0 0 182 182\" width=\"237\" height=\"237\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"36\" y=\"14\" width=\"22\" height=\"22\"/><rect x=\"58\" y=\"14\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"80\" y=\"14\" width=\"22\" height=\"22\"/><rect x=\"102\" y=\"14\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"124\" y=\"14\" width=\"22\" height=\"22\"/><rect x=\"146\" y=\"14\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"14\" y=\"36\" width=\"22\" height=\"22\"/><rect x=\"36\" y=\"36\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"58\" y=\"36\" width=\"22\" height=\"22\"/><rect x=\"80\" y=\"36\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"102\" y=\"36\" width=\"22\" height=\"22\"/><rect x=\"124\" y=\"36\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"146\" y=\"36\" width=\"22\" height=\"22\"/><rect x=\"14\" y=\"58\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"36\" y=\"58\" width=\"22\" height=\"22\"/><rect x=\"58\" y=\"58\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"80\" y=\"58\" width=\"22\" height=\"22\"/><rect x=\"102\" y=\"58\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"124\" y=\"58\" width=\"22\" height=\"22\"/><rect x=\"146\" y=\"58\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"14\" y=\"80\" width=\"22\" height=\"22\"/><rect x=\"36\" y=\"80\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"58\" y=\"80\" width=\"22\" height=\"22\"/><rect x=\"80\" y=\"80\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"102\" y=\"80\" width=\"22\" height=\"22\"/><rect x=\"124\" y=\"80\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"146\" y=\"80\" width=\"22\" height=\"22\"/><rect x=\"14\" y=\"102\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"36\" y=\"102\" width=\"22\" height=\"22\"/><rect x=\"58\" y=\"102\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"80\" y=\"102\" width=\"22\" height=\"22\"/><rect x=\"102\" y=\"102\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"124\" y=\"102\" width=\"22\" height=\"22\"/><rect x=\"146\" y=\"102\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"14\" y=\"124\" width=\"22\" height=\"22\"/><rect x=\"36\" y=\"124\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"58\" y=\"124\" width=\"22\" height=\"22\"/><rect x=\"80\" y=\"124\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"102\" y=\"124\" width=\"22\" height=\"22\"/><rect x=\"124\" y=\"124\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"146\" y=\"124\" width=\"22\" height=\"22\"/><rect x=\"14\" y=\"146\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"36\" y=\"146\" width=\"22\" height=\"22\"/><rect x=\"58\" y=\"146\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"80\" y=\"146\" width=\"22\" height=\"22\"/><rect x=\"102\" y=\"146\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/><rect x=\"124\" y=\"146\" width=\"22\" height=\"22\"/><rect x=\"146\" y=\"146\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.45\"/></svg>"
 },
 {
  "id": "p435",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Two opposite corner squares have been cut from the 4 by 4 board shown, leaving 14 squares. Dominoes that cover exactly two neighbouring squares are placed on the board without overlapping. What is the greatest number of dominoes that can be placed?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "ans": 2,
  "sol": "Colour the board like a checkerboard. The two removed corners have the same colour, so 8 squares of one colour and 6 of the other remain. Every domino covers one square of each colour, so at most 6 dominoes fit, and 6 can indeed be placed.",
  "fig": "<svg viewBox=\"0 0 124 124\" width=\"161\" height=\"161\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"38\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"62\" y=\"14\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"86\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"14\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"38\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"62\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"86\" y=\"38\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"14\" y=\"62\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"38\" y=\"62\" width=\"24\" height=\"24\"/><rect x=\"62\" y=\"62\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"86\" y=\"62\" width=\"24\" height=\"24\"/><rect x=\"14\" y=\"86\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"86\" width=\"24\" height=\"24\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"62\" y=\"86\" width=\"24\" height=\"24\"/></svg>"
 },
 {
  "id": "p436",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 2,
  "q": "An ant walks along the edges of the cube from corner A to the opposite corner B, using exactly three edges. How many different routes can it take?",
  "choices": [
   "3",
   "4",
   "6",
   "8",
   "12"
  ],
  "ans": 2,
  "sol": "The first edge can go in 3 directions. After that, 2 directions still lead toward B, and the last edge is forced: 3 × 2 × 1 = 6 routes.",
  "fig": "<svg viewBox=\"0 0 170 130\" width=\"221\" height=\"169\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"30,110 100,110 100,40 30,40\"/><line x1=\"130\" y1=\"88\" x2=\"130\" y2=\"18\"/><line x1=\"130\" y1=\"18\" x2=\"60\" y2=\"18\"/><line x1=\"100\" y1=\"110\" x2=\"130\" y2=\"88\"/><line x1=\"100\" y1=\"40\" x2=\"130\" y2=\"18\"/><line x1=\"30\" y1=\"40\" x2=\"60\" y2=\"18\"/><line x1=\"30\" y1=\"110\" x2=\"60\" y2=\"88\" stroke-dasharray=\"4 4\"/><line x1=\"60\" y1=\"88\" x2=\"130\" y2=\"88\" stroke-dasharray=\"4 4\"/><line x1=\"60\" y1=\"88\" x2=\"60\" y2=\"18\" stroke-dasharray=\"4 4\"/><circle cx=\"30\" cy=\"110\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"22\" y=\"124\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"130\" cy=\"18\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"140\" y=\"12\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text></svg>"
 },
 {
  "id": "p437",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 3,
  "q": "How many triangles of any size are in the figure shown?",
  "choices": [
   "8",
   "10",
   "12",
   "14",
   "16"
  ],
  "ans": 2,
  "sol": "Every triangle here must use two of the four lines through the apex and one of the two horizontal lines (two horizontal lines are parallel, so they cannot both be sides of one triangle). That gives C(4, 2) × 2 = 6 × 2 = 12 triangles.",
  "fig": "<svg viewBox=\"0 0 208.0 180\" width=\"270\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"160\" x2=\"188\" y2=\"160\"/><line x1=\"20\" y1=\"160\" x2=\"104\" y2=\"20\"/><line x1=\"188\" y1=\"160\" x2=\"104\" y2=\"20\"/><line x1=\"104\" y1=\"20\" x2=\"76\" y2=\"160\"/><line x1=\"104\" y1=\"20\" x2=\"132\" y2=\"160\"/><line x1=\"62\" y1=\"90\" x2=\"146\" y2=\"90\"/></svg>"
 },
 {
  "id": "p438",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 3,
  "q": "A square has both diagonals and both lines joining the midpoints of opposite sides drawn, as shown. How many triangles of any size are in the figure?",
  "choices": [
   "8",
   "12",
   "16",
   "20",
   "24"
  ],
  "ans": 2,
  "sol": "There are 8 small triangles (each quarter-square is cut in half by a diagonal). Pairs of small triangles make 4 medium triangles with the centre as a vertex (sides of the square as bases), and 4 big triangles made of four small ones (halves of the square along a diagonal). 8 + 4 + 4 = 16.",
  "fig": "<svg viewBox=\"0 0 152.0 152\" width=\"198\" height=\"198\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"132\" x2=\"132\" y2=\"132\"/><line x1=\"132\" y1=\"132\" x2=\"132\" y2=\"20\"/><line x1=\"132\" y1=\"20\" x2=\"20\" y2=\"20\"/><line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"132\"/><line x1=\"20\" y1=\"132\" x2=\"132\" y2=\"20\"/><line x1=\"20\" y1=\"20\" x2=\"132\" y2=\"132\"/><line x1=\"76\" y1=\"132\" x2=\"76\" y2=\"20\"/><line x1=\"20\" y1=\"76\" x2=\"132\" y2=\"76\"/></svg>"
 },
 {
  "id": "p439",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "How many squares of any size are in the figure shown? (It is a 3 by 3 grid with one extra square attached on the right and one below.)",
  "choices": [
   "13",
   "15",
   "16",
   "17",
   "19"
  ],
  "ans": 2,
  "sol": "Unit squares: 11. Squares of side 2 inside the 3 by 3 part: 4 (the extra squares do not complete any new 2 by 2 square). One square of side 3. Total 11 + 4 + 1 = 16.",
  "fig": "<svg viewBox=\"0 0 124 124\" width=\"161\" height=\"161\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"62\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"14\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"62\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"14\" y=\"62\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"62\" width=\"24\" height=\"24\"/><rect x=\"62\" y=\"62\" width=\"24\" height=\"24\"/><rect x=\"86\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"86\" width=\"24\" height=\"24\"/></svg>"
 },
 {
  "id": "p440",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 1,
  "q": "How many squares of any size are in the 2 by 5 grid shown?",
  "choices": [
   "10",
   "12",
   "14",
   "15",
   "20"
  ],
  "ans": 2,
  "sol": "There are 10 unit squares and 4 squares of side 2 (a 2 by 2 block can start in 4 positions along the row). 10 + 4 = 14.",
  "fig": "<svg viewBox=\"0 0 148 76\" width=\"192\" height=\"99\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"62\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"86\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"110\" y=\"14\" width=\"24\" height=\"24\"/><rect x=\"14\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"38\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"62\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"86\" y=\"38\" width=\"24\" height=\"24\"/><rect x=\"110\" y=\"38\" width=\"24\" height=\"24\"/></svg>"
 },
 {
  "id": "p441",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 3,
  "q": "The four lines shown are in general position: no two are parallel and no three pass through one point. Into how many regions do they divide the plane?",
  "choices": [
   "8",
   "9",
   "10",
   "11",
   "12"
  ],
  "ans": 3,
  "sol": "One line makes 2 regions. Each new line crosses all the earlier lines, and a line crossing k earlier lines adds k + 1 regions. So 2 + 2 + 3 + 4 = 11.",
  "fig": "<svg viewBox=\"0 0 240 160\" width=\"312\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"-10\" y1=\"40\" x2=\"250\" y2=\"120\"/><line x1=\"-10\" y1=\"120\" x2=\"250\" y2=\"20\"/><line x1=\"60\" y1=\"-10\" x2=\"140\" y2=\"170\"/><line x1=\"230\" y1=\"-10\" x2=\"20\" y2=\"150\"/></svg>"
 },
 {
  "id": "p442",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 2,
  "q": "Six friends sit around a round table. Each one shakes hands with everyone except the two people sitting next to them. The handshakes are drawn as lines in the figure. How many handshakes are there?",
  "choices": [
   "6",
   "8",
   "9",
   "12",
   "15"
  ],
  "ans": 2,
  "sol": "Each person shakes 3 hands (6 − 1 − 2). That counts every handshake twice, so there are 6 × 3 / 2 = 9. Equivalently, C(6, 2) − 6 = 15 − 6 = 9.",
  "fig": "<svg viewBox=\"0 0 180 175\" width=\"234\" height=\"228\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"90\" cy=\"85\" r=\"65\" stroke-dasharray=\"3 4\" stroke-opacity=\".5\"/><line x1=\"90\" y1=\"20\" x2=\"146.292\" y2=\"117.5\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"20\" x2=\"90\" y2=\"150\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"20\" x2=\"33.7083\" y2=\"117.5\" stroke-width=\"1.2\"/><line x1=\"146.292\" y1=\"52.5\" x2=\"90\" y2=\"150\" stroke-width=\"1.2\"/><line x1=\"146.292\" y1=\"52.5\" x2=\"33.7083\" y2=\"117.5\" stroke-width=\"1.2\"/><line x1=\"146.292\" y1=\"52.5\" x2=\"33.7083\" y2=\"52.5\" stroke-width=\"1.2\"/><line x1=\"146.292\" y1=\"117.5\" x2=\"33.7083\" y2=\"117.5\" stroke-width=\"1.2\"/><line x1=\"146.292\" y1=\"117.5\" x2=\"33.7083\" y2=\"52.5\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"150\" x2=\"33.7083\" y2=\"52.5\" stroke-width=\"1.2\"/><circle cx=\"90\" cy=\"20\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"90.0\" y=\"11.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"146.292\" cy=\"52.5\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"157.54998149518624\" y=\"50.00000000000001\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text><circle cx=\"146.292\" cy=\"117.5\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"157.54998149518624\" y=\"128.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><circle cx=\"90\" cy=\"150\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"90.0\" y=\"167.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">D</text><circle cx=\"33.7083\" cy=\"117.5\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"22.450018504813777\" y=\"128.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">E</text><circle cx=\"33.7083\" cy=\"52.5\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"22.450018504813784\" y=\"49.99999999999999\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">F</text></svg>"
 },
 {
  "id": "p443",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 3,
  "q": "Eight points are marked on a circle, as shown, and every pair of points that are not next to each other is joined by a line. How many lines are drawn?",
  "choices": [
   "16",
   "18",
   "20",
   "24",
   "28"
  ],
  "ans": 2,
  "sol": "All pairs: C(8, 2) = 28. The 8 pairs of neighbours are not joined, leaving 28 − 8 = 20.",
  "fig": "<svg viewBox=\"0 0 180 175\" width=\"234\" height=\"228\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"90\" cy=\"85\" r=\"65\" stroke-dasharray=\"3 4\" stroke-opacity=\".5\"/><line x1=\"90\" y1=\"20\" x2=\"155\" y2=\"85\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"20\" x2=\"135.962\" y2=\"130.962\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"20\" x2=\"90\" y2=\"150\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"20\" x2=\"44.0381\" y2=\"130.962\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"20\" x2=\"25\" y2=\"85\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"39.0381\" x2=\"135.962\" y2=\"130.962\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"39.0381\" x2=\"90\" y2=\"150\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"39.0381\" x2=\"44.0381\" y2=\"130.962\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"39.0381\" x2=\"25\" y2=\"85\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"39.0381\" x2=\"44.0381\" y2=\"39.0381\" stroke-width=\"1.2\"/><line x1=\"155\" y1=\"85\" x2=\"90\" y2=\"150\" stroke-width=\"1.2\"/><line x1=\"155\" y1=\"85\" x2=\"44.0381\" y2=\"130.962\" stroke-width=\"1.2\"/><line x1=\"155\" y1=\"85\" x2=\"25\" y2=\"85\" stroke-width=\"1.2\"/><line x1=\"155\" y1=\"85\" x2=\"44.0381\" y2=\"39.0381\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"130.962\" x2=\"44.0381\" y2=\"130.962\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"130.962\" x2=\"25\" y2=\"85\" stroke-width=\"1.2\"/><line x1=\"135.962\" y1=\"130.962\" x2=\"44.0381\" y2=\"39.0381\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"150\" x2=\"25\" y2=\"85\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"150\" x2=\"44.0381\" y2=\"39.0381\" stroke-width=\"1.2\"/><line x1=\"44.0381\" y1=\"130.962\" x2=\"44.0381\" y2=\"39.0381\" stroke-width=\"1.2\"/><circle cx=\"90\" cy=\"20\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"90.0\" y=\"11.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><circle cx=\"135.962\" cy=\"39.0381\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"145.1543289325507\" y=\"33.8456710674493\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text><circle cx=\"155\" cy=\"85\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"168.0\" y=\"89.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><circle cx=\"135.962\" cy=\"130.962\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"145.1543289325507\" y=\"144.1543289325507\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">D</text><circle cx=\"90\" cy=\"150\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"90.0\" y=\"167.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">E</text><circle cx=\"44.0381\" cy=\"130.962\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"34.8456710674493\" y=\"144.1543289325507\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">F</text><circle cx=\"25\" cy=\"85\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"12.0\" y=\"89.00000000000001\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">G</text><circle cx=\"44.0381\" cy=\"39.0381\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><text x=\"34.84567106744928\" y=\"33.8456710674493\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">H</text></svg>"
 },
 {
  "id": "p444",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "Each symbol stands for a whole number, and the same symbol always stands for the same number. The number at the end of each row is the sum of that row. What number should replace the question mark below the last column?",
  "choices": [
   "5",
   "6",
   "8",
   "10",
   "12"
  ],
  "ans": 2,
  "sol": "Row 2 gives 2● + ▲ = 10 and row 1 gives 2★ + ● = 18; row 3 gives ★ + 2▲ = 11. Trying values: ★ = 7, ● = 4, ▲ = 2 fits all three. The last column is ● + ▲ + ▲ = 4 + 2 + 2 = 8.",
  "fig": "<svg viewBox=\"0 0 156 148\" width=\"203\" height=\"192\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"34\" height=\"34\"/><text x=\"31.0\" y=\"37.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">★</text><rect x=\"48\" y=\"14\" width=\"34\" height=\"34\"/><text x=\"65.0\" y=\"37.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">★</text><rect x=\"82\" y=\"14\" width=\"34\" height=\"34\"/><text x=\"99.0\" y=\"37.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">●</text><text x=\"134\" y=\"36.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">18</text><rect x=\"14\" y=\"48\" width=\"34\" height=\"34\"/><text x=\"31.0\" y=\"71.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">●</text><rect x=\"48\" y=\"48\" width=\"34\" height=\"34\"/><text x=\"65.0\" y=\"71.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">●</text><rect x=\"82\" y=\"48\" width=\"34\" height=\"34\"/><text x=\"99.0\" y=\"71.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">▲</text><text x=\"134\" y=\"70.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">10</text><rect x=\"14\" y=\"82\" width=\"34\" height=\"34\"/><text x=\"31.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">★</text><rect x=\"48\" y=\"82\" width=\"34\" height=\"34\"/><text x=\"65.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">▲</text><rect x=\"82\" y=\"82\" width=\"34\" height=\"34\"/><text x=\"99.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">▲</text><text x=\"134\" y=\"104.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">11</text><text x=\"31.0\" y=\"136\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">18</text><text x=\"65.0\" y=\"136\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">13</text><text x=\"99.0\" y=\"136\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">?</text></svg>"
 },
 {
  "id": "p445",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Each symbol stands for a whole number, and the same symbol always stands for the same number. The number at the end of each row is the sum of that row. What number should replace the question mark below the first column?",
  "choices": [
   "18",
   "20",
   "21",
   "23",
   "26"
  ],
  "ans": 2,
  "sol": "From the rows: ◆ + 2♥ = 11, ■ + ◆ + ♥ = 16 and 2■ + ♥ = 19. Subtracting the first from twice the second gives 2■ + ◆ = 21, and with the third this leads to ◆ = 5, ♥ = 3, ■ = 8. The first column is ◆ + ■ + ■ = 5 + 8 + 8 = 21.",
  "fig": "<svg viewBox=\"0 0 156 148\" width=\"203\" height=\"192\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"34\" height=\"34\"/><text x=\"31.0\" y=\"37.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">◆</text><rect x=\"48\" y=\"14\" width=\"34\" height=\"34\"/><text x=\"65.0\" y=\"37.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">♥</text><rect x=\"82\" y=\"14\" width=\"34\" height=\"34\"/><text x=\"99.0\" y=\"37.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">♥</text><text x=\"134\" y=\"36.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">11</text><rect x=\"14\" y=\"48\" width=\"34\" height=\"34\"/><text x=\"31.0\" y=\"71.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">■</text><rect x=\"48\" y=\"48\" width=\"34\" height=\"34\"/><text x=\"65.0\" y=\"71.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">◆</text><rect x=\"82\" y=\"48\" width=\"34\" height=\"34\"/><text x=\"99.0\" y=\"71.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">♥</text><text x=\"134\" y=\"70.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">16</text><rect x=\"14\" y=\"82\" width=\"34\" height=\"34\"/><text x=\"31.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">■</text><rect x=\"48\" y=\"82\" width=\"34\" height=\"34\"/><text x=\"65.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">■</text><rect x=\"82\" y=\"82\" width=\"34\" height=\"34\"/><text x=\"99.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"17\" fill=\"currentColor\" stroke=\"none\">♥</text><text x=\"134\" y=\"104.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">19</text><text x=\"31.0\" y=\"136\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">?</text><text x=\"65.0\" y=\"136\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">16</text><text x=\"99.0\" y=\"136\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">9</text></svg>"
 },
 {
  "id": "p446",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "In the number pyramid, each brick is the sum of the two bricks directly below it. Find the value of x at the top.",
  "choices": [
   "24",
   "27",
   "30",
   "33",
   "38"
  ],
  "ans": 2,
  "sol": "Second row: 8, 7, 8. Third row: 15, 15. Top: 15 + 15 = 30.",
  "fig": "<svg viewBox=\"0 0 188 148\" width=\"244\" height=\"192\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"74\" y=\"14\" width=\"40\" height=\"30\" fill=\"currentColor\" fill-opacity=\"0.15\"/><text x=\"94.0\" y=\"34\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\" font-weight=\"700\">x</text><rect x=\"54\" y=\"44\" width=\"40\" height=\"30\"/><text x=\"74.0\" y=\"64\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"94\" y=\"44\" width=\"40\" height=\"30\"/><text x=\"114.0\" y=\"64\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"34\" y=\"74\" width=\"40\" height=\"30\"/><text x=\"54.0\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"74\" y=\"74\" width=\"40\" height=\"30\"/><text x=\"94.0\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"114\" y=\"74\" width=\"40\" height=\"30\"/><text x=\"134.0\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"14\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"34.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">3</text><rect x=\"54\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"74.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">5</text><rect x=\"94\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"114.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">2</text><rect x=\"134\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"154.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">6</text></svg>"
 },
 {
  "id": "p447",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 3,
  "q": "In the number pyramid, each brick is the sum of the two bricks directly below it. The top brick is 44. What is the value of y?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "9"
  ],
  "ans": 2,
  "sol": "Working upward with y: second row 4 + y, y + 7, 8; third row 11 + 2y, y + 15; top 3y + 26. Setting 3y + 26 = 44 gives y = 6.",
  "fig": "<svg viewBox=\"0 0 188 148\" width=\"244\" height=\"192\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"74\" y=\"14\" width=\"40\" height=\"30\"/><text x=\"94.0\" y=\"34\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">44</text><rect x=\"54\" y=\"44\" width=\"40\" height=\"30\"/><text x=\"74.0\" y=\"64\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"94\" y=\"44\" width=\"40\" height=\"30\"/><text x=\"114.0\" y=\"64\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"34\" y=\"74\" width=\"40\" height=\"30\"/><text x=\"54.0\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"74\" y=\"74\" width=\"40\" height=\"30\"/><text x=\"94.0\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"114\" y=\"74\" width=\"40\" height=\"30\"/><text x=\"134.0\" y=\"94\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><rect x=\"14\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"34.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">4</text><rect x=\"54\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"74.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">y</text><rect x=\"94\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"114.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">7</text><rect x=\"134\" y=\"104\" width=\"40\" height=\"30\"/><text x=\"154.0\" y=\"124\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">1</text></svg>"
 },
 {
  "id": "p448",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "The numbers 1 to 6 are placed in the circles, one in each, so that the three numbers along each side of the triangle add up to 10. Three of the numbers are shown. What number goes in the circle marked x?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "ans": 3,
  "sol": "Left side: 1 + 6 + ? = 10, so the bottom-left corner is 3. Bottom side: 3 + 2 + ? = 10, so the bottom-right corner is 5. Right side: 1 + x + 5 = 10, so x = 4.",
  "fig": "<svg viewBox=\"0 0 180 160\" width=\"234\" height=\"208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"90,20 30,130 150,130\"/><circle cx=\"90\" cy=\"20\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"90\" y=\"25\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">1</text><circle cx=\"30\" cy=\"130\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"30\" y=\"135\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><circle cx=\"150\" cy=\"130\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"150\" y=\"135\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\"></text><circle cx=\"60\" cy=\"75\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"60\" y=\"80\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">6</text><circle cx=\"120\" cy=\"75\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"120\" y=\"80\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\" font-weight=\"700\">x</text><circle cx=\"90\" cy=\"130\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"90\" y=\"135\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">2</text></svg>"
 },
 {
  "id": "p449",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Six friends sit at a round table in the numbered chairs shown; the numbers go clockwise. Ben sits in chair 1. Ann sits directly across from Ben. Cal sits in the chair just clockwise from Ann. Dee is not next to Ben and not next to Cal. Eve has a lower chair number than Fay. In which chair does Fay sit?",
  "choices": [
   "2",
   "3",
   "5",
   "6",
   "7"
  ],
  "ans": 3,
  "sol": "Ann is across from chair 1, so she is in chair 4. Cal is just clockwise from Ann: chair 5. Dee cannot be in chairs 2 or 6 (next to Ben) or 6 (next to Cal), so Dee is in chair 3. Eve and Fay take chairs 2 and 6, with Eve lower: Eve 2, Fay 6.",
  "fig": "<svg viewBox=\"0 0 190 170\" width=\"247\" height=\"221\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"95\" cy=\"85\" r=\"34\"/><circle cx=\"95\" cy=\"37\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"95.0\" y=\"41.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Ben</text><circle cx=\"136.569\" cy=\"61\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"136.56921938165306\" y=\"65.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">2</text><circle cx=\"136.569\" cy=\"109\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"136.56921938165306\" y=\"113.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">3</text><circle cx=\"95\" cy=\"133\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"95.0\" y=\"137.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">4</text><circle cx=\"53.4308\" cy=\"109\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"53.430780618346944\" y=\"113.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">5</text><circle cx=\"53.4308\" cy=\"61\" r=\"13\" fill=\"var(--paper,#fff)\"/><text x=\"53.430780618346944\" y=\"65.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">6</text></svg>"
 },
 {
  "id": "p450",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "The figure shows a clock as seen in a mirror (the numbers appear reversed). What is the actual time?",
  "choices": [
   "9:10",
   "10:10",
   "2:50",
   "3:10",
   "2:10"
  ],
  "ans": 2,
  "sol": "A mirror swaps left and right, so the real clock is the reflection of what you see. Read as a normal clock the image shows 9:10; reflecting it gives 12:00 − 9:10 = 2:50.",
  "fig": "<svg viewBox=\"0 0 180 180\" width=\"234\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"90\" cy=\"90\" r=\"70\" fill=\"currentColor\" fill-opacity=\"0.04\"/><line x1=\"90\" y1=\"28\" x2=\"90\" y2=\"20\" stroke-width=\"2\"/><text x=\"90.0\" y=\"44.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">12</text><line x1=\"59\" y1=\"36.3064\" x2=\"55\" y2=\"29.3782\" stroke-width=\"2\"/><text x=\"65.0\" y=\"50.7\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">1</text><line x1=\"36.3064\" y1=\"59\" x2=\"29.3782\" y2=\"55\" stroke-width=\"2\"/><text x=\"46.7\" y=\"69.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">2</text><line x1=\"28\" y1=\"90\" x2=\"20\" y2=\"90\" stroke-width=\"2\"/><text x=\"40.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">3</text><line x1=\"36.3064\" y1=\"121\" x2=\"29.3782\" y2=\"125\" stroke-width=\"2\"/><text x=\"46.7\" y=\"119.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">4</text><line x1=\"59\" y1=\"143.694\" x2=\"55\" y2=\"150.622\" stroke-width=\"2\"/><text x=\"65.0\" y=\"137.3\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">5</text><line x1=\"90\" y1=\"152\" x2=\"90\" y2=\"160\" stroke-width=\"2\"/><text x=\"90.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">6</text><line x1=\"121\" y1=\"143.694\" x2=\"125\" y2=\"150.622\" stroke-width=\"2\"/><text x=\"115.0\" y=\"137.3\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">7</text><line x1=\"143.694\" y1=\"121\" x2=\"150.622\" y2=\"125\" stroke-width=\"2\"/><text x=\"133.3\" y=\"119.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">8</text><line x1=\"152\" y1=\"90\" x2=\"160\" y2=\"90\" stroke-width=\"2\"/><text x=\"140.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">9</text><line x1=\"143.694\" y1=\"59\" x2=\"150.622\" y2=\"55\" stroke-width=\"2\"/><text x=\"133.3\" y=\"69.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">10</text><line x1=\"121\" y1=\"36.3064\" x2=\"125\" y2=\"29.3782\" stroke-width=\"2\"/><text x=\"115.0\" y=\"50.7\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">11</text><line x1=\"90\" y1=\"90\" x2=\"52.1446\" y2=\"86.6881\" stroke-width=\"4\"/><line x1=\"90\" y1=\"90\" x2=\"138.497\" y2=\"62\" stroke-width=\"2.4\"/><circle cx=\"90\" cy=\"90\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p451",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "A digital clock shows the time with lit segments, as in the figure. How many segments are lit when the clock shows 10:08? (The two dots of the colon do not count.)",
  "choices": [
   "17",
   "19",
   "21",
   "22",
   "24"
  ],
  "ans": 2,
  "sol": "Count the lit segments digit by digit: 1 uses 2, 0 uses 6, 0 uses 6, 8 uses 7. Total 2 + 6 + 6 + 7 = 21.",
  "fig": "<svg viewBox=\"0 0 176 80\" width=\"229\" height=\"104\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"12\" y1=\"18\" x2=\"34\" y2=\"18\" stroke-width=\"1\" stroke-opacity=\"0.18\"/><line x1=\"34\" y1=\"18\" x2=\"34\" y2=\"38\" stroke-width=\"4\"/><line x1=\"34\" y1=\"38\" x2=\"34\" y2=\"58\" stroke-width=\"4\"/><line x1=\"12\" y1=\"58\" x2=\"34\" y2=\"58\" stroke-width=\"1\" stroke-opacity=\"0.18\"/><line x1=\"12\" y1=\"38\" x2=\"12\" y2=\"58\" stroke-width=\"1\" stroke-opacity=\"0.18\"/><line x1=\"12\" y1=\"18\" x2=\"12\" y2=\"38\" stroke-width=\"1\" stroke-opacity=\"0.18\"/><line x1=\"12\" y1=\"38\" x2=\"34\" y2=\"38\" stroke-width=\"1\" stroke-opacity=\"0.18\"/><line x1=\"48\" y1=\"18\" x2=\"70\" y2=\"18\" stroke-width=\"4\"/><line x1=\"70\" y1=\"18\" x2=\"70\" y2=\"38\" stroke-width=\"4\"/><line x1=\"70\" y1=\"38\" x2=\"70\" y2=\"58\" stroke-width=\"4\"/><line x1=\"48\" y1=\"58\" x2=\"70\" y2=\"58\" stroke-width=\"4\"/><line x1=\"48\" y1=\"38\" x2=\"48\" y2=\"58\" stroke-width=\"4\"/><line x1=\"48\" y1=\"18\" x2=\"48\" y2=\"38\" stroke-width=\"4\"/><line x1=\"48\" y1=\"38\" x2=\"70\" y2=\"38\" stroke-width=\"1\" stroke-opacity=\"0.18\"/><circle cx=\"89\" cy=\"30\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"89\" cy=\"46\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"100\" y1=\"18\" x2=\"122\" y2=\"18\" stroke-width=\"4\"/><line x1=\"122\" y1=\"18\" x2=\"122\" y2=\"38\" stroke-width=\"4\"/><line x1=\"122\" y1=\"38\" x2=\"122\" y2=\"58\" stroke-width=\"4\"/><line x1=\"100\" y1=\"58\" x2=\"122\" y2=\"58\" stroke-width=\"4\"/><line x1=\"100\" y1=\"38\" x2=\"100\" y2=\"58\" stroke-width=\"4\"/><line x1=\"100\" y1=\"18\" x2=\"100\" y2=\"38\" stroke-width=\"4\"/><line x1=\"100\" y1=\"38\" x2=\"122\" y2=\"38\" stroke-width=\"1\" stroke-opacity=\"0.18\"/><line x1=\"136\" y1=\"18\" x2=\"158\" y2=\"18\" stroke-width=\"4\"/><line x1=\"158\" y1=\"18\" x2=\"158\" y2=\"38\" stroke-width=\"4\"/><line x1=\"158\" y1=\"38\" x2=\"158\" y2=\"58\" stroke-width=\"4\"/><line x1=\"136\" y1=\"58\" x2=\"158\" y2=\"58\" stroke-width=\"4\"/><line x1=\"136\" y1=\"38\" x2=\"136\" y2=\"58\" stroke-width=\"4\"/><line x1=\"136\" y1=\"18\" x2=\"136\" y2=\"38\" stroke-width=\"4\"/><line x1=\"136\" y1=\"38\" x2=\"158\" y2=\"38\" stroke-width=\"4\"/></svg>"
 },
 {
  "id": "p452",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "Gear A has 12 teeth and gear B has 18 teeth. They mesh as shown, so when one turns, the same number of teeth pass the meeting point on each gear. When gear A makes 3 full turns, how many full turns does gear B make?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "6"
  ],
  "ans": 1,
  "sol": "When A turns 3 times, 3 × 12 = 36 teeth pass the meeting point. Gear B has 18 teeth, so it turns 36/18 = 2 times.",
  "fig": "<svg viewBox=\"0 0 195.0 135.2\" width=\"254\" height=\"176\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"80.5741,52.1541 87.7285,53.4155 87.7285,57.7845 80.5741,59.0459 78.7904,65.7028 84.3555,70.3724 82.1711,74.156 75.3445,71.6713 70.4713,76.5445 72.956,83.3711 69.1724,85.5555 64.5028,79.9904 57.8459,81.7741 56.5845,88.9285 52.2155,88.9285 50.9541,81.7741 44.2972,79.9904 39.6276,85.5555 35.844,83.3711 38.3287,76.5445 33.4555,71.6713 26.6289,74.156 24.4445,70.3724 30.0096,65.7028 28.2259,59.0459 21.0715,57.7845 21.0715,53.4155 28.2259,52.1541 30.0096,45.4972 24.4445,40.8276 26.6289,37.044 33.4555,39.5287 38.3287,34.6555 35.844,27.8289 39.6276,25.6445 44.2972,31.2096 50.9541,29.4259 52.2155,22.2715 56.5845,22.2715 57.8459,29.4259 64.5028,31.2096 69.1724,25.6445 72.956,27.8289 70.4713,34.6555 75.3445,39.5287 82.1711,37.044 84.3555,40.8276 78.7904,45.4972\" fill=\"currentColor\" fill-opacity=\"0.08\"/><circle cx=\"54.4\" cy=\"55.6\" r=\"5\"/><text x=\"54.400000000000006\" y=\"121.2\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A: 12 teeth</text><polygon points=\"166.849,52.1486 173.956,53.5673 173.956,57.6327 166.849,59.0514 165.651,65.8492 171.843,69.6129 170.453,73.433 163.29,72.3357 159.838,78.3136 164.37,83.9683 161.757,87.0825 155.401,83.6014 150.114,88.0384 152.438,94.902 148.917,96.9347 144.136,91.4898 137.649,93.8507 137.486,101.095 133.483,101.801 130.851,95.0493 123.949,95.0493 121.317,101.801 117.314,101.095 117.151,93.8507 110.664,91.4898 105.883,96.9347 102.362,94.902 104.686,88.0384 99.3986,83.6014 93.0429,87.0825 90.4297,83.9683 94.9616,78.3136 91.5102,72.3357 84.3472,73.433 82.9568,69.6129 89.1493,65.8492 87.9507,59.0514 80.8444,57.6327 80.8444,53.5673 87.9507,52.1486 89.1493,45.3508 82.9568,41.5871 84.3472,37.767 91.5102,38.8643 94.9616,32.8864 90.4297,27.2317 93.0429,24.1175 99.3986,27.5986 104.686,23.1616 102.362,16.298 105.883,14.2653 110.664,19.7102 117.151,17.3493 117.314,10.1046 121.317,9.39867 123.949,16.1507 130.851,16.1507 133.483,9.39867 137.486,10.1046 137.649,17.3493 144.136,19.7102 148.917,14.2653 152.438,16.298 150.114,23.1616 155.401,27.5986 161.757,24.1175 164.37,27.2317 159.838,32.8864 163.29,38.8643 170.453,37.767 171.843,41.5871 165.651,45.3508\" fill=\"currentColor\" fill-opacity=\"0.08\"/><circle cx=\"127.4\" cy=\"55.6\" r=\"5\"/><text x=\"127.4\" y=\"121.2\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B: 18 teeth</text></svg>"
 },
 {
  "id": "p453",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Gear A has 8 teeth and gear B has 20 teeth, as shown. What is the smallest number of full turns of gear A after which both gears are back exactly in their starting positions at the same time?",
  "choices": [
   "2",
   "4",
   "5",
   "8",
   "10"
  ],
  "ans": 2,
  "sol": "Both return to the start when a common multiple of 8 and 20 teeth have passed: lcm(8, 20) = 40 teeth. That is 40/8 = 5 turns of A (and 2 turns of B).",
  "fig": "<svg viewBox=\"0 0 186.2 144.0\" width=\"242\" height=\"187\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"62.8618,56.5664 70.0815,57.5888 70.0815,62.4112 62.8618,63.4336 60.2339,69.778 64.6161,75.6061 61.2061,79.0161 55.378,74.6339 49.0336,77.2618 48.0112,84.4815 43.1888,84.4815 42.1664,77.2618 35.822,74.6339 29.9939,79.0161 26.5839,75.6061 30.9661,69.778 28.3382,63.4336 21.1185,62.4112 21.1185,57.5888 28.3382,56.5664 30.9661,50.222 26.5839,44.3939 29.9939,40.9839 35.822,45.3661 42.1664,42.7382 43.1888,35.5185 48.0112,35.5185 49.0336,42.7382 55.378,45.3661 61.2061,40.9839 64.6161,44.3939 60.2339,50.222\" fill=\"currentColor\" fill-opacity=\"0.08\"/><circle cx=\"45.6\" cy=\"60\" r=\"5\"/><text x=\"45.6\" y=\"130.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A: 8 teeth</text><polygon points=\"158.064,56.5478 165.161,57.9977 165.161,62.0023 158.064,63.4522 156.984,70.2716 163.285,73.8435 162.048,77.652 154.851,76.8381 151.716,82.9899 156.605,88.3341 154.251,91.5738 147.658,88.5757 142.776,93.4579 145.774,100.051 142.534,102.405 137.19,97.5162 131.038,100.651 131.852,107.848 128.043,109.085 124.472,102.784 117.652,103.864 116.202,110.961 112.198,110.961 110.748,103.864 103.928,102.784 100.357,109.085 96.548,107.848 97.3619,100.651 91.2101,97.5162 85.8659,102.405 82.6262,100.051 85.6243,93.4579 80.7421,88.5757 74.1488,91.5738 71.795,88.3341 76.6838,82.9899 73.5493,76.8381 66.3522,77.652 65.1148,73.8435 71.4157,70.2716 70.3356,63.4522 63.2393,62.0023 63.2393,57.9977 70.3356,56.5478 71.4157,49.7284 65.1148,46.1565 66.3522,42.348 73.5493,43.1619 76.6838,37.0101 71.795,31.6659 74.1488,28.4262 80.7421,31.4243 85.6243,26.5421 82.6262,19.9488 85.8659,17.595 91.2101,22.4838 97.3619,19.3493 96.548,12.1522 100.357,10.9148 103.928,17.2157 110.748,16.1356 112.198,9.03932 116.202,9.03932 117.652,16.1356 124.472,17.2157 128.043,10.9148 131.852,12.1522 131.038,19.3493 137.19,22.4838 142.534,17.595 145.774,19.9488 142.776,26.5421 147.658,31.4243 154.251,28.4262 156.605,31.6659 151.716,37.0101 154.851,43.1619 162.048,42.348 163.285,46.1565 156.984,49.7284\" fill=\"currentColor\" fill-opacity=\"0.08\"/><circle cx=\"114.2\" cy=\"60\" r=\"5\"/><text x=\"114.2\" y=\"130.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B: 20 teeth</text></svg>"
 },
 {
  "id": "p454",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Each card has a letter on one side and a number on the other. Rule: \"If a card has a vowel on one side, then it has an even number on the other side.\" Which cards must you turn over to check whether the rule is true for these four cards?",
  "choices": [
   "E and 4",
   "E only",
   "E and 7",
   "E, 4 and 7",
   "K and 7"
  ],
  "ans": 2,
  "sol": "Turn E (a vowel: the other side must be even) and 7 (odd: the other side must not be a vowel). K cannot break the rule, and 4 cannot either, because the rule says nothing about what is behind an even number.",
  "fig": "<svg viewBox=\"0 0 258 92\" width=\"335\" height=\"120\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"46\" height=\"64\" fill=\"currentColor\" fill-opacity=\"0.05\"/><text x=\"37\" y=\"54\" text-anchor=\"middle\" font-size=\"24\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">E</text><rect x=\"74\" y=\"14\" width=\"46\" height=\"64\" fill=\"currentColor\" fill-opacity=\"0.05\"/><text x=\"97\" y=\"54\" text-anchor=\"middle\" font-size=\"24\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">K</text><rect x=\"134\" y=\"14\" width=\"46\" height=\"64\" fill=\"currentColor\" fill-opacity=\"0.05\"/><text x=\"157\" y=\"54\" text-anchor=\"middle\" font-size=\"24\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">4</text><rect x=\"194\" y=\"14\" width=\"46\" height=\"64\" fill=\"currentColor\" fill-opacity=\"0.05\"/><text x=\"217\" y=\"54\" text-anchor=\"middle\" font-size=\"24\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">7</text></svg>"
 },
 {
  "id": "p455",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 2,
  "q": "The figure is turned 90° clockwise about its centre. Which of the pictures below shows the result?",
  "choices": [
   "Figure 1",
   "Figure 2",
   "Figure 3",
   "Figure 4",
   "Figure 5"
  ],
  "ans": 2,
  "sol": "Turning clockwise sends the top of the figure to the right side. Figures 1, 2 and 4 are mirror images, which cannot be produced by turning, and Figure 5 is the original. Figure 3 is the quarter turn.",
  "fig": "<svg viewBox=\"0 0 90 90\" width=\"117\" height=\"117\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"12\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"12\" y=\"34\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"12\" y=\"56\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"56\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"56\" y=\"56\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
  "cfig": [
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>"
  ]
 },
 {
  "id": "p456",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 2,
  "q": "The figure is reflected in a vertical mirror line to its right. Which of the pictures below shows the reflection?",
  "choices": [
   "Figure 1",
   "Figure 2",
   "Figure 3",
   "Figure 4",
   "Figure 5"
  ],
  "ans": 2,
  "sol": "A reflection in a vertical line swaps left and right but keeps top and bottom. Figures 1, 2 and 4 are rotations of the original (not reflections), and Figure 5 is upside down. Figure 3 is the mirror image.",
  "fig": "<svg viewBox=\"0 0 90 90\" width=\"117\" height=\"117\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"12\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"12\" y=\"34\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"12\" y=\"56\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"56\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"56\" y=\"56\" width=\"22\" height=\"22\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
  "cfig": [
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>"
  ]
 },
 {
  "id": "p457",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 2,
  "q": "Which of the five figures has the most lines of symmetry?",
  "choices": [
   "Figure 1",
   "Figure 2",
   "Figure 3",
   "Figure 4",
   "Figure 5"
  ],
  "ans": 3,
  "sol": "Figure 4 is a plus sign, with 4 lines of symmetry. Figure 1 (a T shape) and Figure 5 (a C shape) have one line each; Figures 2 and 3 have none.",
  "cfig": [
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"34\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>",
   "<svg viewBox=\"0 0 54 54\" width=\"54\" height=\"54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"6\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"20\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"6\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/><rect x=\"20\" y=\"34\" width=\"14\" height=\"14\" fill=\"currentColor\" fill-opacity=\"0.3\"/></svg>"
  ]
 },
 {
  "id": "p458",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "The map shows five regions. Each region is to be painted one colour so that regions sharing a border (not just a corner) get different colours. What is the smallest number of colours needed?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 1,
  "sol": "Regions A, B and D all touch one another, so at least 3 colours are needed. Three are enough: A and C share one colour, B and E share another, and D takes the third.",
  "fig": "<svg viewBox=\"0 0 210 180\" width=\"273\" height=\"234\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><rect x=\"10\" y=\"10\" width=\"70\" height=\"60\"/><text x=\"45.0\" y=\"45.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><rect x=\"80\" y=\"10\" width=\"60\" height=\"60\"/><text x=\"110.0\" y=\"45.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text><rect x=\"140\" y=\"10\" width=\"60\" height=\"120\"/><text x=\"170.0\" y=\"75.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">C</text><rect x=\"10\" y=\"70\" width=\"130\" height=\"60\"/><text x=\"75.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">D</text><rect x=\"10\" y=\"130\" width=\"190\" height=\"40\"/><text x=\"105.0\" y=\"155.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">E</text></svg>"
 },
 {
  "id": "p459",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 2,
  "q": "The dots form a square border at each stage, with one more dot on each side at each new stage. How many dots are in stage 10?",
  "choices": [
   "36",
   "40",
   "41",
   "44",
   "100"
  ],
  "ans": 1,
  "sol": "Stage n has n + 1 dots on each side, and the 4 corners are shared: 4(n + 1) − 4 = 4n dots. Stage 10 has 40.",
  "fig": "<svg viewBox=\"0 0 190 94\" width=\"247\" height=\"122\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><text x=\"22.0\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 1</text><circle cx=\"62\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"62\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"62\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"74\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"74\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"86\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"86\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"86\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><text x=\"74.0\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 2</text><circle cx=\"120\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"120\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"120\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"120\" cy=\"26\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"132\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"132\" cy=\"26\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"144\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"144\" cy=\"26\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"156\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"156\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"156\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"156\" cy=\"26\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><text x=\"138.0\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 3</text></svg>"
 },
 {
  "id": "p460",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 3,
  "q": "The triangular dot pattern grows by one row at each stage. Which stage is the first to have more than 100 dots?",
  "choices": [
   "10",
   "12",
   "13",
   "14",
   "15"
  ],
  "ans": 3,
  "sol": "Stage n has 1 + 2 + … + n = n(n + 1)/2 dots. Stage 13 has 91 and stage 14 has 105, so stage 14 is the first with more than 100.",
  "fig": "<svg viewBox=\"0 0 224.0 94\" width=\"291\" height=\"122\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><text x=\"16.0\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 1</text><circle cx=\"50\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"62\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><text x=\"56.0\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 2</text><circle cx=\"96\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"108\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"120\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"102\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"114\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"108\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><text x=\"108.0\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 3</text><circle cx=\"154\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"166\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"178\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"190\" cy=\"62\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"160\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"172\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"184\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"166\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"178\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"172\" cy=\"26\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><text x=\"172.0\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"currentColor\" stroke=\"none\">Stage 4</text></svg>"
 },
 {
  "id": "p461",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "Four teams each played every other team once. The table shows the result for the team in each row (W = win, L = loss) against the team in each column; two entries are missing. Team R won the most games. How many games did team R win?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "ans": 2,
  "sol": "Every game has one winner and one loser, so each W in the table has a matching L. The known entries give R wins against P and Q, and P also has 2 wins (against Q and S). Since R won the most games, R must also have won the missing game against S: 3 wins.",
  "fig": "<svg viewBox=\"0 0 310 150\" width=\"403\" height=\"195\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"36\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\"></text><text x=\"96.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">P</text><text x=\"152.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Q</text><text x=\"208.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">R</text><text x=\"264.0\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><line x1=\"10\" y1=\"32\" x2=\"292\" y2=\"32\" stroke-width=\"1.4\"/><text x=\"36\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">P</text><text x=\"96.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">—</text><text x=\"152.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">W</text><text x=\"208.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">L</text><text x=\"264.0\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">W</text><text x=\"36\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Q</text><text x=\"96.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">L</text><text x=\"152.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">—</text><text x=\"208.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">L</text><text x=\"264.0\" y=\"78\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">L</text><text x=\"36\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">R</text><text x=\"96.0\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">W</text><text x=\"152.0\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">W</text><text x=\"208.0\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">—</text><text x=\"264.0\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">?</text><text x=\"36\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">S</text><text x=\"96.0\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">L</text><text x=\"152.0\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">W</text><text x=\"208.0\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">?</text><text x=\"264.0\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">—</text><line x1=\"62\" y1=\"10\" x2=\"62\" y2=\"144\" stroke-width=\"1.4\"/></svg>"
 },
 {
  "id": "p462",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 1,
  "q": "What is the value of 8 − 2 × 3 + 4 ÷ 2?",
  "choices": [
   "2",
   "4",
   "5",
   "6",
   "10"
  ],
  "ans": 1,
  "sol": "Multiply and divide first: 8 − 6 + 2 = 4."
 },
 {
  "id": "p463",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 2,
  "q": "What is the value of (12 − 4) × 3 − 2²?",
  "choices": [
   "14",
   "18",
   "20",
   "22",
   "26"
  ],
  "ans": 2,
  "sol": "Brackets first: 8 × 3 = 24. Then the power: 2² = 4. 24 − 4 = 20."
 },
 {
  "id": "p464",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 2,
  "q": "What is the value of 3 + 6 × (5 + 4) ÷ 3 − 7?",
  "choices": [
   "8",
   "12",
   "14",
   "16",
   "20"
  ],
  "ans": 2,
  "sol": "Brackets: 5 + 4 = 9. Then 6 × 9 ÷ 3 = 18. Then 3 + 18 − 7 = 14."
 },
 {
  "id": "p465",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 2,
  "q": "What is the value of 2 × 3² − (7 − 3) × 2?",
  "choices": [
   "4",
   "8",
   "10",
   "12",
   "16"
  ],
  "ans": 2,
  "sol": "Power first: 3² = 9, so 2 × 9 = 18. Brackets: 7 − 3 = 4, and 4 × 2 = 8. 18 − 8 = 10."
 },
 {
  "id": "p466",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 2,
  "q": "What is the value of 100 − 5 × (16 − 2 × 6)?",
  "choices": [
   "74",
   "78",
   "80",
   "82",
   "86"
  ],
  "ans": 2,
  "sol": "Inside the brackets 2 × 6 = 12 and 16 − 12 = 4. Then 5 × 4 = 20 and 100 − 20 = 80."
 },
 {
  "id": "p467",
  "topic": "Arithmetic",
  "sub": "Order of operations",
  "diff": 1,
  "q": "What is the value of 5 × 4 − 3 × 2 + 10 ÷ 5?",
  "choices": [
   "12",
   "14",
   "16",
   "18",
   "20"
  ],
  "ans": 2,
  "sol": "Multiply and divide first: 20 − 6 + 2 = 16."
 },
 {
  "id": "p468",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 1,
  "q": "What is 3.6 ÷ 0.4?",
  "choices": [
   "8",
   "9",
   "10",
   "11",
   "90"
  ],
  "ans": 1,
  "sol": "Multiply both numbers by 10 to clear the decimals: 36 ÷ 4 = 9."
 },
 {
  "id": "p469",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 2,
  "q": "What is 12.5 ÷ 0.25?",
  "choices": [
   "5",
   "49",
   "50",
   "51",
   "500"
  ],
  "ans": 2,
  "sol": "Multiply both numbers by 100 to clear the decimals: 1250 ÷ 25 = 50."
 },
 {
  "id": "p470",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 2,
  "q": "What is 0.75 ÷ 0.15?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "50"
  ],
  "ans": 1,
  "sol": "Multiply both numbers by 100 to clear the decimals: 75 ÷ 15 = 5."
 },
 {
  "id": "p471",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 2,
  "q": "What is 0.2 × 0.3 × 0.5 × 100?",
  "choices": [
   "0.3",
   "1.5",
   "3",
   "30",
   "300"
  ],
  "ans": 2,
  "sol": "0.2 × 0.3 = 0.06, and 0.06 × 0.5 = 0.03. Then 0.03 × 100 = 3."
 },
 {
  "id": "p472",
  "topic": "Arithmetic",
  "sub": "Decimals",
  "diff": 3,
  "q": "Which is the largest: 0.45, 0.405, 0.4505, 0.45049 or 0.4449?",
  "choices": [
   "0.405",
   "0.4449",
   "0.45",
   "0.45049",
   "0.4505"
  ],
  "ans": 4,
  "sol": "Compare digit by digit after the decimal point. All start 0.4; then 0.45, 0.4505, 0.45049 have 5 in the hundredths place; next digit: 0.45 is 0.4500, 0.4505 has 0 then 5, 0.45049 has 0 then 4. So 0.4505 is the largest."
 },
 {
  "id": "p473",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 1,
  "q": "What is (−7) + 12 + (−5)?",
  "choices": [
   "−4",
   "−2",
   "0",
   "2",
   "4"
  ],
  "ans": 2,
  "sol": "Add the positives and negatives separately: the positives give 12 and the negatives give −12. The total is 0."
 },
 {
  "id": "p474",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 1,
  "q": "What is (−15) + (−8) + 20?",
  "choices": [
   "−7",
   "−5",
   "−3",
   "−1",
   "1"
  ],
  "ans": 2,
  "sol": "Add the positives and negatives separately: the positives give 20 and the negatives give −23. The total is −3."
 },
 {
  "id": "p475",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 2,
  "q": "What is 9 + (−14) + (−6)?",
  "choices": [
   "−15",
   "−13",
   "−11",
   "−9",
   "−7"
  ],
  "ans": 2,
  "sol": "Add the positives and negatives separately: the positives give 9 and the negatives give −20. The total is −11."
 },
 {
  "id": "p476",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 2,
  "q": "What is (−2) × (−3) × (−4)?",
  "choices": [
   "−24",
   "−10",
   "−6",
   "6",
   "24"
  ],
  "ans": 0,
  "sol": "Two negatives multiply to a positive: (−2)(−3) = 6. Then 6 × (−4) = −24."
 },
 {
  "id": "p477",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 2,
  "q": "The temperature at noon was 4°C. By midnight it had dropped 7 degrees. What was the temperature at midnight, in °C?",
  "choices": [
   "−21",
   "−7",
   "−3",
   "3",
   "7"
  ],
  "ans": 2,
  "sol": "4 − 7 = −3. The temperature was 3 degrees below zero."
 },
 {
  "id": "p478",
  "topic": "Arithmetic",
  "sub": "Negative numbers",
  "diff": 3,
  "q": "What is the value of |−7| − |3 − 10| + |−4 − 7|?",
  "choices": [
   "−11",
   "−3",
   "3",
   "11",
   "25"
  ],
  "ans": 3,
  "sol": "|−7| = 7, |3 − 10| = |−7| = 7, |−4 − 7| = |−11| = 11. So 7 − 7 + 11 = 11."
 },
 {
  "id": "p479",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 2,
  "q": "Which of these is closest to 49 × 21?",
  "choices": [
   "800",
   "900",
   "1000",
   "1100",
   "1200"
  ],
  "ans": 2,
  "sol": "49 × 21 is a little more than 50 × 20 = 1000: exactly 1029. Of the choices, 1000 is closest."
 },
 {
  "id": "p480",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 2,
  "q": "What is 25 × 48?",
  "choices": [
   "1000",
   "1100",
   "1200",
   "1250",
   "1300"
  ],
  "ans": 2,
  "sol": "25 × 48 = 25 × 4 × 12 = 100 × 12 = 1200."
 },
 {
  "id": "p481",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 3,
  "q": "What is 999 × 999 + 999 + 1000?",
  "choices": [
   "998,001",
   "999,999",
   "1,000,000",
   "1,000,999",
   "1,001,000"
  ],
  "ans": 2,
  "sol": "999 × 999 + 999 = 999 × 1000 = 999,000. Adding 1000 gives 1,000,000."
 },
 {
  "id": "p482",
  "topic": "Arithmetic",
  "sub": "Estimation & mental math",
  "diff": 2,
  "q": "What is 1 + 2 + 3 + … + 40?",
  "choices": [
   "400",
   "780",
   "800",
   "820",
   "840"
  ],
  "ans": 3,
  "sol": "Pair the numbers from the ends: 1 + 40, 2 + 39, … There are 20 pairs, each adding to 41: 20 × 41 = 820."
 },
 {
  "id": "p483",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 1,
  "q": "A ribbon is 2.4 metres long. How many centimetres is that?",
  "choices": [
   "24",
   "204",
   "240",
   "2400",
   "24000"
  ],
  "ans": 2,
  "sol": "There are 100 centimetres in a metre: 2.4 × 100 = 240."
 },
 {
  "id": "p484",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 2,
  "q": "A movie lasts 2 hours 25 minutes. How many minutes is that?",
  "choices": [
   "125",
   "135",
   "145",
   "155",
   "225"
  ],
  "ans": 2,
  "sol": "2 hours is 120 minutes, plus 25 is 145."
 },
 {
  "id": "p485",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 3,
  "q": "A tap drips 3 millilitres every second. How many litres is that in one hour?",
  "choices": [
   "1.08",
   "10.8",
   "18",
   "108",
   "180"
  ],
  "ans": 1,
  "sol": "One hour is 3600 seconds: 3 × 3600 = 10,800 mL. There are 1000 mL in a litre, so 10.8 L."
 },
 {
  "id": "p486",
  "topic": "Arithmetic",
  "sub": "Unit conversion",
  "diff": 2,
  "q": "A car uses 6 litres of fuel per 100 km. How many litres does it use on a 250 km trip?",
  "choices": [
   "6",
   "12",
   "15",
   "18",
   "24"
  ],
  "ans": 2,
  "sol": "250 km is 2.5 times 100 km: 2.5 × 6 = 15 litres."
 },
 {
  "id": "p487",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 1,
  "q": "Pencils cost 35 cents each. How much do 6 pencils cost, in dollars?",
  "choices": [
   "1.8",
   "2",
   "2.1",
   "2.4",
   "3.5"
  ],
  "ans": 2,
  "sol": "6 × 35 = 210 cents, which is $2.10."
 },
 {
  "id": "p488",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 2,
  "q": "Maya pays for a $2.35 sandwich with three $1 bills. What is the smallest number of coins she can receive as change, using quarters (25¢), dimes (10¢), nickels (5¢) and pennies (1¢)?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "ans": 1,
  "sol": "The change is 65 cents. Two quarters make 50, one dime makes 60, one nickel makes 65: 4 coins. No way uses fewer."
 },
 {
  "id": "p489",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 3,
  "q": "A shop sells notebooks at $3 each, or 4 for $10. What is the least amount, in dollars, you can pay for exactly 11 notebooks?",
  "choices": [
   "27",
   "28",
   "29",
   "30",
   "33"
  ],
  "ans": 2,
  "sol": "Buy two packs of 4 for $20 (8 notebooks) and 3 singles for $9: $29. Three packs would give 12 notebooks for $30, which is more than $29."
 },
 {
  "id": "p490",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 2,
  "q": "A $60 jacket is reduced by 30%, and then a further $5 off is given at the counter. What is the final price, in dollars?",
  "choices": [
   "25",
   "35",
   "37",
   "39",
   "42"
  ],
  "ans": 2,
  "sol": "30% of 60 is 18, so the price becomes 42. Then 42 − 5 = 37."
 },
 {
  "id": "p491",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 2,
  "q": "In a class of 40 students, 35% are boys. How many girls are in the class?",
  "choices": [
   "14",
   "20",
   "24",
   "26",
   "28"
  ],
  "ans": 3,
  "sol": "35% of 40 is 14 boys, so 40 − 14 = 26 girls."
 },
 {
  "id": "p492",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 3,
  "q": "A number is increased by 25% and the result is 60. What was the original number?",
  "choices": [
   "35",
   "45",
   "48",
   "50",
   "75"
  ],
  "ans": 2,
  "sol": "After a 25% increase the number is 125% = 5/4 of the original. 60 ÷ 5/4 = 48."
 },
 {
  "id": "p493",
  "topic": "Arithmetic",
  "sub": "Percents",
  "diff": 3,
  "q": "What percent of 2/5 is 1/4?",
  "choices": [
   "12.5",
   "40",
   "60",
   "62.5",
   "160"
  ],
  "ans": 3,
  "sol": "(1/4) ÷ (2/5) = (1/4) × (5/2) = 5/8 = 62.5%."
 },
 {
  "id": "p494",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 1,
  "q": "What is 1/3 + 1/4?",
  "choices": [
   "1/3",
   "5/12",
   "1/2",
   "7/12",
   "2/3"
  ],
  "ans": 3,
  "sol": "Use the common denominator 12: 4/12 + 3/12 = 7/12."
 },
 {
  "id": "p495",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 2,
  "q": "Three fifths of the members of a club are girls, and one quarter of the girls wear glasses. What fraction of the whole club is girls who wear glasses?",
  "choices": [
   "1/20",
   "1/10",
   "3/20",
   "1/5",
   "3/10"
  ],
  "ans": 2,
  "sol": "(3/5) × (1/4) = 3/20."
 },
 {
  "id": "p496",
  "topic": "Arithmetic",
  "sub": "Fractions",
  "diff": 3,
  "q": "A water tank is 3/4 full. After 20 litres are used, it is 1/3 full. How many litres does the full tank hold?",
  "choices": [
   "36",
   "40",
   "48",
   "54",
   "60"
  ],
  "ans": 2,
  "sol": "The amount used is 3/4 − 1/3 = 9/12 − 4/12 = 5/12 of the tank, and that is 20 litres. So the full tank holds 20 ÷ (5/12) = 20 × 12/5 = 48 litres."
 },
 {
  "id": "p497",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 2,
  "q": "Red and blue paint are mixed in the ratio 2 : 5 to make 35 litres of purple. How many litres of blue paint are used?",
  "choices": [
   "10",
   "14",
   "21",
   "25",
   "28"
  ],
  "ans": 3,
  "sol": "There are 2 + 5 = 7 parts, so each part is 5 litres. Blue is 5 parts: 25 litres."
 },
 {
  "id": "p498",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 3,
  "q": "A recipe for 12 cookies needs 150 g of flour. How many grams of flour are needed for 30 cookies?",
  "choices": [
   "300",
   "350",
   "360",
   "375",
   "400"
  ],
  "ans": 3,
  "sol": "150 g for 12 cookies is 12.5 g per cookie. For 30 cookies: 30 × 12.5 = 375 g."
 },
 {
  "id": "p499",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 2,
  "q": "If 3 apples cost the same as 2 pears, and a pear costs 90 cents, how much does one apple cost, in cents?",
  "choices": [
   "45",
   "50",
   "60",
   "75",
   "135"
  ],
  "ans": 2,
  "sol": "Two pears cost 180 cents, so 3 apples cost 180 cents and one apple costs 60."
 },
 {
  "id": "p500",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 3,
  "q": "What is the units digit of 2⁵⁰ + 3⁵⁰?",
  "choices": [
   "1",
   "3",
   "4",
   "5",
   "7"
  ],
  "ans": 1,
  "sol": "2⁵⁰: the cycle 2, 4, 8, 6 gives 4 for exponent 50 (50 = 4 × 12 + 2). 3⁵⁰: the cycle 3, 9, 7, 1 gives 9. 4 + 9 = 13, units digit 3."
 },
 {
  "id": "p501",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 2,
  "q": "What is the units digit of 13 × 17 × 19 × 23?",
  "choices": [
   "1",
   "3",
   "7",
   "8",
   "9"
  ],
  "ans": 2,
  "sol": "Only the units digits matter: 3 × 7 = 21 → 1; 1 × 9 = 9; 9 × 3 = 27 → 7."
 },
 {
  "id": "p502",
  "topic": "Number Theory",
  "sub": "Units digits",
  "diff": 3,
  "q": "What is the units digit of 1! + 2! + 3! + … + 10!?",
  "choices": [
   "1",
   "3",
   "4",
   "5",
   "7"
  ],
  "ans": 1,
  "sol": "From 5! on, every factorial ends in 0. 1! + 2! + 3! + 4! = 1 + 2 + 6 + 24 = 33, so the units digit is 3."
 },
 {
  "id": "p503",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 2,
  "q": "How many numbers from 1 to 100 have an odd number of positive divisors?",
  "choices": [
   "5",
   "9",
   "10",
   "11",
   "50"
  ],
  "ans": 2,
  "sol": "Divisors come in pairs d and n/d, except when d = n/d, which happens only for perfect squares. The squares from 1 to 100 are 1, 4, 9, …, 100: 10 of them."
 },
 {
  "id": "p504",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 2,
  "q": "What is the sum of all the positive divisors of 28?",
  "choices": [
   "28",
   "42",
   "49",
   "56",
   "60"
  ],
  "ans": 3,
  "sol": "The divisors are 1, 2, 4, 7, 14, 28, which add to 56. (28 is a perfect number: the divisors other than itself add to 28.)"
 },
 {
  "id": "p505",
  "topic": "Number Theory",
  "sub": "Divisors & factors",
  "diff": 3,
  "q": "What is the smallest positive integer with exactly 12 positive divisors?",
  "choices": [
   "48",
   "60",
   "72",
   "96",
   "120"
  ],
  "ans": 1,
  "sol": "12 = 12, 6 × 2, 4 × 3, 3 × 2 × 2 give the shapes p¹¹, p⁵q, p³q², p²qr. The smallest of each: 2048, 96, 72, 60. So the answer is 60 = 2² × 3 × 5."
 },
 {
  "id": "p506",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 3,
  "q": "How many of the integers from 1 to 999 contain the digit 7 at least once?",
  "choices": [
   "243",
   "252",
   "271",
   "280",
   "300"
  ],
  "ans": 2,
  "sol": "Count the numbers from 000 to 999 with no digit 7: 9 × 9 × 9 = 729. So 1000 − 729 = 271 contain a 7."
 },
 {
  "id": "p507",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 2,
  "q": "How many times is the digit 1 written when the numbers from 1 to 100 are written out?",
  "choices": [
   "11",
   "19",
   "20",
   "21",
   "100"
  ],
  "ans": 3,
  "sol": "Units place: 1, 11, 21, …, 91 (10 times). Tens place: 10 to 19 (10 times). Hundreds place: 100 (once). Total 21."
 },
 {
  "id": "p508",
  "topic": "Number Theory",
  "sub": "Digits & place value",
  "diff": 3,
  "q": "Using each of the digits 2, 5, 8 and 0 exactly once, what is the largest four-digit number that is divisible by 4?",
  "choices": [
   "8020",
   "8052",
   "8250",
   "8502",
   "8520"
  ],
  "ans": 4,
  "sol": "A number is divisible by 4 when its last two digits are. Start with the biggest digits in front: 85_ _ needs a two-digit ending from 2 and 0 divisible by 4: 20 works. 8520 is divisible by 4 (20 ÷ 4 = 5)."
 },
 {
  "id": "p509",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 3,
  "q": "How many integers from 1 to 1000 are divisible by 6 but not by 8?",
  "choices": [
   "125",
   "126",
   "136",
   "142",
   "166"
  ],
  "ans": 0,
  "sol": "Multiples of 6: 166. Multiples of both 6 and 8 are multiples of 24: 41. So 166 − 41 = 125."
 },
 {
  "id": "p510",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 2,
  "q": "The four-digit number 52▢4 is divisible by 3. What is the sum of all possible values of the missing digit?",
  "choices": [
   "3",
   "6",
   "9",
   "12",
   "15"
  ],
  "ans": 3,
  "sol": "The digit sum 5 + 2 + ▢ + 4 = 11 + ▢ must be a multiple of 3, so ▢ is 1, 4 or 7. Their sum is 12."
 },
 {
  "id": "p511",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 1,
  "q": "The three-digit number 7▢4 is divisible by 9. What is the missing digit?",
  "choices": [
   "2",
   "5",
   "7",
   "8",
   "9"
  ],
  "ans": 2,
  "sol": "The digit sum 7 + ▢ + 4 = 11 + ▢ must be a multiple of 9, so ▢ = 7 (digit sum 18)."
 },
 {
  "id": "p512",
  "topic": "Number Theory",
  "sub": "Divisibility rules",
  "diff": 3,
  "q": "How many four-digit palindromes (numbers like 2332 that read the same backwards) are divisible by 11?",
  "choices": [
   "9",
   "10",
   "45",
   "90",
   "100"
  ],
  "ans": 3,
  "sol": "A four-digit palindrome abba equals 1001a + 110b = 11(91a + 10b), so every one is divisible by 11. There are 9 × 10 = 90 of them."
 },
 {
  "id": "p513",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 2,
  "q": "Two lighthouses flash every 12 seconds and every 18 seconds. They flash together at midnight. How many seconds later do they next flash together?",
  "choices": [
   "6",
   "24",
   "30",
   "36",
   "216"
  ],
  "ans": 3,
  "sol": "lcm(12, 18) = 36 seconds."
 },
 {
  "id": "p514",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 2,
  "q": "Ribbons of lengths 84 cm and 126 cm are cut into pieces of equal length, as long as possible, with nothing left over. How long is each piece, in cm?",
  "choices": [
   "14",
   "21",
   "28",
   "42",
   "63"
  ],
  "ans": 3,
  "sol": "gcd(84, 126) = 42, since 84 = 2 × 42 and 126 = 3 × 42."
 },
 {
  "id": "p515",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 3,
  "q": "What is the smallest positive integer that leaves a remainder of 1 when divided by each of 2, 3, 4, 5 and 6?",
  "choices": [
   "31",
   "41",
   "61",
   "121",
   "181"
  ],
  "ans": 2,
  "sol": "The number is one more than a common multiple of 2, 3, 4, 5, 6. The least common multiple is 60, so the answer is 61."
 },
 {
  "id": "p516",
  "topic": "Number Theory",
  "sub": "GCD & LCM",
  "diff": 3,
  "q": "Tiles that are 15 cm by 24 cm are laid to make the smallest possible square with no gaps or overlaps. How many tiles are needed?",
  "choices": [
   "8",
   "15",
   "24",
   "40",
   "60"
  ],
  "ans": 3,
  "sol": "The square's side is lcm(15, 24) = 120 cm. Along the 15 cm side there are 8 tiles and along the 24 cm side 5 tiles: 8 × 5 = 40 tiles."
 },
 {
  "id": "p517",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 1,
  "q": "What is the base-10 value of 1011 in base 2?",
  "choices": [
   "7",
   "9",
   "11",
   "13",
   "15"
  ],
  "ans": 2,
  "sol": "1 × 8 + 0 × 4 + 1 × 2 + 1 = 11."
 },
 {
  "id": "p518",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 2,
  "q": "What is 47 written in base 3?",
  "choices": [
   "1122",
   "1201",
   "1202",
   "1210",
   "2012"
  ],
  "ans": 2,
  "sol": "47 = 1 × 27 + 2 × 9 + 0 × 3 + 2, so 47 = 1202 in base 3."
 },
 {
  "id": "p519",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 3,
  "q": "In which base b does the base-10 number 51 have the representation 123?",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "ans": 2,
  "sol": "123 in base b means b² + 2b + 3. For b = 6 this is 36 + 12 + 3 = 51. (b = 5 gives 38 and b = 7 gives 66.)"
 },
 {
  "id": "p520",
  "topic": "Number Theory",
  "sub": "Number bases",
  "diff": 2,
  "q": "What is the sum 101 (base 2) + 23 (base 5), written in base 10?",
  "choices": [
   "8",
   "14",
   "16",
   "18",
   "20"
  ],
  "ans": 3,
  "sol": "101 in base 2 is 5, and 23 in base 5 is 2 × 5 + 3 = 13. The sum is 18."
 },
 {
  "id": "p521",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 1,
  "q": "The sum of three consecutive integers is always",
  "choices": [
   "odd",
   "even",
   "a multiple of 3",
   "a multiple of 6",
   "prime"
  ],
  "ans": 2,
  "sol": "Call them n − 1, n and n + 1. Their sum is 3n, a multiple of 3. It can be odd or even depending on n."
 },
 {
  "id": "p522",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 2,
  "q": "Seven light switches are all off. You flip switches one at a time, 20 flips in total. Which of these is possible for the number of switches that end up on?",
  "choices": [
   "1",
   "3",
   "4",
   "5",
   "7"
  ],
  "ans": 2,
  "sol": "Every flip changes the number of switches that are on by exactly 1, up or down. Starting from 0, after 20 flips that number must be even. Only 4 is even."
 },
 {
  "id": "p523",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 2,
  "q": "How many integers from 1 to 50 can be written as the sum of two consecutive positive integers?",
  "choices": [
   "24",
   "25",
   "26",
   "49",
   "50"
  ],
  "ans": 0,
  "sol": "a + (a + 1) = 2a + 1 is odd and at least 3. The odd numbers from 3 to 49 are 3, 5, …, 49: 24 of them."
 },
 {
  "id": "p524",
  "topic": "Number Theory",
  "sub": "Parity",
  "diff": 3,
  "q": "How many integers from 1 to 100 cannot be written as the sum of two or more consecutive positive integers?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "10"
  ],
  "ans": 2,
  "sol": "The numbers that cannot be written this way are exactly the powers of 2: 1, 2, 4, 8, 16, 32, 64. That is 7 numbers."
 },
 {
  "id": "p525",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 3,
  "q": "What is the smallest positive integer n such that 540n is a perfect square?",
  "choices": [
   "3",
   "5",
   "6",
   "15",
   "30"
  ],
  "ans": 3,
  "sol": "540 = 2² × 3³ × 5. To make every exponent even, multiply by 3 × 5 = 15."
 },
 {
  "id": "p526",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 2,
  "q": "How many perfect cubes are there between 10 and 1000, inclusive?",
  "choices": [
   "7",
   "8",
   "9",
   "10",
   "31"
  ],
  "ans": 1,
  "sol": "The cubes are 27, 64, 125, 216, 343, 512, 729, 1000: 8 cubes (3³ through 10³)."
 },
 {
  "id": "p527",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 3,
  "q": "The sum of the first n odd numbers is 225. What is n?",
  "choices": [
   "14",
   "15",
   "16",
   "25",
   "112"
  ],
  "ans": 1,
  "sol": "The first n odd numbers add up to n². Since 225 = 15², n = 15."
 },
 {
  "id": "p528",
  "topic": "Number Theory",
  "sub": "Perfect squares & cubes",
  "diff": 2,
  "q": "What is the smallest perfect square that is greater than 200 and is also a multiple of 6?",
  "choices": [
   "216",
   "324",
   "325",
   "400",
   "576"
  ],
  "ans": 1,
  "sol": "A square that is a multiple of 6 must be a multiple of 36 (6²). The first multiple of 36 that is a square and greater than 200 is 324 = 18²."
 },
 {
  "id": "p529",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 2,
  "q": "How many prime numbers are there between 30 and 60?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "ans": 2,
  "sol": "They are 31, 37, 41, 43, 47, 53, 59: 7 primes."
 },
 {
  "id": "p530",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 2,
  "q": "What is the sum of the distinct prime factors of 330?",
  "choices": [
   "10",
   "16",
   "18",
   "21",
   "24"
  ],
  "ans": 3,
  "sol": "330 = 2 × 3 × 5 × 11, and 2 + 3 + 5 + 11 = 21."
 },
 {
  "id": "p531",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 3,
  "q": "In how many ways can 100 be written as the sum of two prime numbers? (The order of the two primes does not matter.)",
  "choices": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "ans": 2,
  "sol": "The pairs are 3 + 97, 11 + 89, 17 + 83, 29 + 71, 41 + 59, 47 + 53: 6 ways."
 },
 {
  "id": "p532",
  "topic": "Number Theory",
  "sub": "Primes & factorization",
  "diff": 3,
  "q": "What is the largest prime factor of 2⁸ − 1?",
  "choices": [
   "3",
   "5",
   "7",
   "17",
   "31"
  ],
  "ans": 3,
  "sol": "2⁸ − 1 = 255 = 3 × 5 × 17. The largest prime factor is 17."
 },
 {
  "id": "p533",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 2,
  "q": "What is the remainder when 2⁴⁰ is divided by 7?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "6"
  ],
  "ans": 1,
  "sol": "2³ = 8 leaves remainder 1 when divided by 7. Since 40 = 3 × 13 + 1, 2⁴⁰ = (2³)¹³ × 2 leaves the same remainder as 1 × 2, which is 2."
 },
 {
  "id": "p534",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 2,
  "q": "When a number is divided by 9 the remainder is 7. What is the remainder when three times that number is divided by 9?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "7"
  ],
  "ans": 2,
  "sol": "The number is 9k + 7, so three times it is 27k + 21 = 9(3k + 2) + 3. The remainder is 3."
 },
 {
  "id": "p535",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 3,
  "q": "What is the remainder when 1 + 2 + 3 + … + 100 is divided by 7?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "6"
  ],
  "ans": 2,
  "sol": "The sum is 100 × 101 / 2 = 5050. 5050 = 7 × 721 + 3, so the remainder is 3."
 },
 {
  "id": "p536",
  "topic": "Number Theory",
  "sub": "Remainders",
  "diff": 1,
  "q": "Today is Tuesday. What day of the week will it be 100 days from now?",
  "choices": [
   "Monday",
   "Wednesday",
   "Thursday",
   "Friday",
   "Saturday"
  ],
  "ans": 2,
  "sol": "100 = 7 × 14 + 2, so 100 days from now is 2 days after Tuesday: Thursday."
 },
 {
  "id": "p537",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 2,
  "q": "Today a father is four times as old as his son. In 10 years he will be twice as old as his son. How old is the son today?",
  "choices": [
   "4",
   "5",
   "6",
   "8",
   "10"
  ],
  "ans": 1,
  "sol": "Let the son be s and the father 4s. In 10 years: 4s + 10 = 2(s + 10), so 2s = 10 and s = 5."
 },
 {
  "id": "p538",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 3,
  "q": "The ages of Lena and her brother add up to 32. Four years ago Lena was three times as old as her brother. How old is Lena now?",
  "choices": [
   "18",
   "20",
   "22",
   "24",
   "26"
  ],
  "ans": 2,
  "sol": "Four years ago their ages added to 32 − 8 = 24, and Lena had 3 of 4 equal parts: 18. So Lena is 18 + 4 = 22 now and her brother is 10."
 },
 {
  "id": "p539",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 1,
  "q": "A grandmother is six times as old as her grandchild, and the difference in their ages is 45 years. How old is the grandchild?",
  "choices": [
   "7",
   "8",
   "9",
   "10",
   "15"
  ],
  "ans": 2,
  "sol": "The difference is 6c − c = 5c = 45, so c = 9."
 },
 {
  "id": "p540",
  "topic": "Algebra",
  "sub": "Ages",
  "diff": 3,
  "q": "In 5 years Omar will be twice as old as he was 7 years ago. How old is Omar now?",
  "choices": [
   "14",
   "16",
   "19",
   "21",
   "24"
  ],
  "ans": 2,
  "sol": "x + 5 = 2(x − 7) gives x + 5 = 2x − 14, so x = 19."
 },
 {
  "id": "p541",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 1,
  "q": "Define a ◇ b = ab + a + b. What is 4 ◇ 5?",
  "choices": [
   "20",
   "24",
   "25",
   "29",
   "30"
  ],
  "ans": 3,
  "sol": "4 × 5 + 4 + 5 = 20 + 9 = 29."
 },
 {
  "id": "p542",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 2,
  "q": "Define a ◇ b = ab + a + b. What is (1 ◇ 2) ◇ 3?",
  "choices": [
   "11",
   "17",
   "21",
   "23",
   "26"
  ],
  "ans": 3,
  "sol": "1 ◇ 2 = 2 + 1 + 2 = 5. Then 5 ◇ 3 = 15 + 5 + 3 = 23."
 },
 {
  "id": "p543",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 3,
  "q": "Define a ◇ b = ab + a + b. For what value of x is x ◇ 4 = 34?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "10"
  ],
  "ans": 1,
  "sol": "x ◇ 4 = 4x + x + 4 = 5x + 4. Setting 5x + 4 = 34 gives x = 6."
 },
 {
  "id": "p544",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 2,
  "q": "Define a ⊕ b = a² − b². What is (5 ⊕ 3) ⊕ 2?",
  "choices": [
   "12",
   "60",
   "240",
   "252",
   "256"
  ],
  "ans": 3,
  "sol": "5 ⊕ 3 = 25 − 9 = 16. Then 16 ⊕ 2 = 256 − 4 = 252."
 },
 {
  "id": "p545",
  "topic": "Algebra",
  "sub": "Custom operations",
  "diff": 3,
  "q": "For positive numbers, define a ★ b = (a + b)/2. Which of the following is always equal to (a ★ b) ★ b?",
  "choices": [
   "a ★ b",
   "(a + b)/4",
   "(a + 3b)/4",
   "(3a + b)/4",
   "b"
  ],
  "ans": 2,
  "sol": "a ★ b = (a + b)/2. Then ((a + b)/2 + b)/2 = (a + b + 2b)/4 = (a + 3b)/4."
 },
 {
  "id": "p546",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 2,
  "q": "A farmer has chickens and cows. Together they have 30 heads and 84 legs. How many cows are there?",
  "choices": [
   "10",
   "12",
   "14",
   "16",
   "18"
  ],
  "ans": 1,
  "sol": "If all 30 were chickens there would be 60 legs. Each cow adds 2 more legs: (84 − 60)/2 = 12 cows."
 },
 {
  "id": "p547",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 2,
  "q": "Tickets cost $5 for children and $8 for adults. A group of 12 people paid $75. How many adults were in the group?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "ans": 2,
  "sol": "If all 12 were children the cost would be $60. Each adult adds $3: (75 − 60)/3 = 5 adults."
 },
 {
  "id": "p548",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 3,
  "q": "A box has red and blue marbles. If 6 red marbles are removed, there are twice as many blue as red. If instead 10 blue marbles are removed, there are equal numbers of red and blue. How many marbles are in the box?",
  "choices": [
   "36",
   "42",
   "48",
   "54",
   "60"
  ],
  "ans": 3,
  "sol": "Let red be r and blue be b. From the first fact b = 2(r − 6); from the second r = b − 10. Substituting: b = 2(b − 16), so b = 32 and r = 22. Total 54."
 },
 {
  "id": "p549",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 2,
  "q": "A rope is cut into two pieces so that one piece is 8 metres longer than the other. The rope was 30 metres long. How long is the shorter piece, in metres?",
  "choices": [
   "8",
   "10",
   "11",
   "12",
   "14"
  ],
  "ans": 2,
  "sol": "Shorter piece s, longer s + 8: 2s + 8 = 30, so s = 11."
 },
 {
  "id": "p550",
  "topic": "Algebra",
  "sub": "Word problems",
  "diff": 3,
  "q": "At a bake sale, cookies sold for $2 and brownies for $3. Twice as many cookies as brownies were sold, and the total was $140. How many brownies were sold?",
  "choices": [
   "14",
   "18",
   "20",
   "24",
   "28"
  ],
  "ans": 2,
  "sol": "With b brownies there are 2b cookies: 2(2b) + 3b = 7b = 140, so b = 20."
 },
 {
  "id": "p551",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 2,
  "q": "A pump fills a pool in 12 hours. A second pump fills it in 6 hours. How many hours do they take together?",
  "choices": [
   "3",
   "4",
   "5",
   "8",
   "9"
  ],
  "ans": 1,
  "sol": "Per hour they fill 1/12 + 1/6 = 1/4 of the pool, so together they need 4 hours."
 },
 {
  "id": "p552",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 3,
  "q": "Three identical machines make 180 parts in 4 hours. How many hours would 5 such machines need to make 450 parts?",
  "choices": [
   "4",
   "5",
   "6",
   "8",
   "10"
  ],
  "ans": 2,
  "sol": "One machine makes 180 ÷ 3 ÷ 4 = 15 parts per hour. Five machines make 75 per hour, so 450 parts take 6 hours."
 },
 {
  "id": "p553",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 3,
  "q": "Tom can mow a lawn in 40 minutes. Tom and Jerry together take 24 minutes. How many minutes would Jerry take alone?",
  "choices": [
   "16",
   "32",
   "48",
   "60",
   "64"
  ],
  "ans": 3,
  "sol": "Jerry's rate is 1/24 − 1/40 = 5/120 − 3/120 = 2/120 = 1/60 lawns per minute, so he needs 60 minutes alone."
 },
 {
  "id": "p554",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 2,
  "q": "A printer prints 45 pages in 3 minutes. At this rate, how many pages does it print in 8 minutes?",
  "choices": [
   "90",
   "105",
   "120",
   "135",
   "150"
  ],
  "ans": 2,
  "sol": "45 ÷ 3 = 15 pages per minute, and 15 × 8 = 120."
 },
 {
  "id": "p555",
  "topic": "Algebra",
  "sub": "Work & rates",
  "diff": 2,
  "q": "A bath fills in 10 minutes with the tap on, and the full bath drains in 15 minutes with the plug out. If the tap is on and the plug is out, how many minutes does it take to fill the empty bath?",
  "choices": [
   "5",
   "12",
   "25",
   "30",
   "150"
  ],
  "ans": 3,
  "sol": "Per minute: 1/10 in and 1/15 out, net 1/10 − 1/15 = 1/30. So 30 minutes."
 },
 {
  "id": "p556",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 3,
  "q": "A cyclist rides 24 km at 16 km/h and then 24 km at 12 km/h. How many minutes does the whole ride take?",
  "choices": [
   "180",
   "192",
   "200",
   "210",
   "240"
  ],
  "ans": 3,
  "sol": "24 ÷ 16 = 1.5 hours and 24 ÷ 12 = 2 hours. Total 3.5 hours = 210 minutes."
 },
 {
  "id": "p557",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 2,
  "q": "Two trains leave the same station at the same time, one heading north at 60 km/h and one heading south at 90 km/h. After how many minutes are they 100 km apart?",
  "choices": [
   "30",
   "36",
   "40",
   "45",
   "50"
  ],
  "ans": 2,
  "sol": "They separate at 60 + 90 = 150 km/h. 100 km takes 100/150 hours = 2/3 hour = 40 minutes."
 },
 {
  "id": "p558",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 3,
  "q": "A car travels at 72 km/h. How many metres does it travel in 15 seconds?",
  "choices": [
   "180",
   "200",
   "300",
   "450",
   "1080"
  ],
  "ans": 2,
  "sol": "72 km/h = 72,000 m per 3600 s = 20 m/s. In 15 s: 300 m."
 },
 {
  "id": "p559",
  "topic": "Algebra",
  "sub": "Distance, rate & time",
  "diff": 2,
  "q": "Ravi walks to school at 4 km/h and arrives in 30 minutes. If he cycles at 12 km/h, how many minutes does the same trip take?",
  "choices": [
   "5",
   "8",
   "10",
   "12",
   "15"
  ],
  "ans": 2,
  "sol": "The school is 4 × 0.5 = 2 km away. At 12 km/h, 2 km takes 1/6 hour = 10 minutes."
 },
 {
  "id": "p560",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 2,
  "q": "What is the value of 2⁵ × 5³ ÷ 10²?",
  "choices": [
   "20",
   "25",
   "40",
   "50",
   "100"
  ],
  "ans": 2,
  "sol": "2⁵ × 5³ = 32 × 125 = 4000. Dividing by 100 gives 40."
 },
 {
  "id": "p561",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 3,
  "q": "If 5ˣ = 125 and 2ʸ = 64, what is x × y?",
  "choices": [
   "9",
   "12",
   "15",
   "18",
   "24"
  ],
  "ans": 3,
  "sol": "5³ = 125 so x = 3, and 2⁶ = 64 so y = 6. Then x × y = 18."
 },
 {
  "id": "p562",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 3,
  "q": "Which is the largest: 2⁴⁰, 3³⁰, 5²⁰, 7¹⁵ or 10¹⁰?",
  "choices": [
   "2⁴⁰",
   "3³⁰",
   "5²⁰",
   "7¹⁵",
   "10¹⁰"
  ],
  "ans": 1,
  "sol": "Write them with a common exponent of 5: 2⁴⁰ = (2⁸)⁵ = 256⁵, 3³⁰ = (3⁶)⁵ = 729⁵, 5²⁰ = (5⁴)⁵ = 625⁵, 7¹⁵ = (7³)⁵ = 343⁵, 10¹⁰ = (10²)⁵ = 100⁵. The largest base is 729, so 3³⁰ is largest."
 },
 {
  "id": "p563",
  "topic": "Algebra",
  "sub": "Exponents",
  "diff": 2,
  "q": "What is (2³)² − 2³ × 2²?",
  "choices": [
   "16",
   "24",
   "32",
   "33",
   "48"
  ],
  "ans": 2,
  "sol": "(2³)² = 2⁶ = 64 and 2³ × 2² = 2⁵ = 32. The difference is 32."
 },
 {
  "id": "p564",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 2,
  "q": "What is the 25th term of the sequence 4, 11, 18, 25, …?",
  "choices": [
   "168",
   "172",
   "175",
   "179",
   "182"
  ],
  "ans": 1,
  "sol": "The terms go up by 7. The 25th term is 4 + 7 × 24 = 172."
 },
 {
  "id": "p565",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 3,
  "q": "How many terms are in the sequence 13, 17, 21, …, 201?",
  "choices": [
   "46",
   "47",
   "48",
   "49",
   "50"
  ],
  "ans": 2,
  "sol": "The terms are 13 + 4k. From 13 to 201 the difference is 188 = 4 × 47, so k runs from 0 to 47: 48 terms."
 },
 {
  "id": "p566",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 3,
  "q": "What is the sum of all the multiples of 3 from 3 to 99?",
  "choices": [
   "1,584",
   "1,617",
   "1,650",
   "1,683",
   "1,716"
  ],
  "ans": 3,
  "sol": "There are 33 terms with average (3 + 99)/2 = 51. The sum is 33 × 51 = 1683."
 },
 {
  "id": "p567",
  "topic": "Algebra",
  "sub": "Arithmetic sequences",
  "diff": 2,
  "q": "In an arithmetic sequence the 3rd term is 11 and the 7th term is 27. What is the first term?",
  "choices": [
   "1",
   "3",
   "5",
   "7",
   "9"
  ],
  "ans": 1,
  "sol": "Four steps take the sequence from 11 to 27, so each step is 4. The first term is 11 − 2 × 4 = 3."
 },
 {
  "id": "p568",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 1,
  "q": "If 3x − 7 = 20, what is x?",
  "choices": [
   "7",
   "8",
   "9",
   "10",
   "11"
  ],
  "ans": 2,
  "sol": "Add 7 to both sides: 3x = 27. Divide by 3: x = 9."
 },
 {
  "id": "p569",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "If 2(x + 5) = 3x − 4, what is x?",
  "choices": [
   "1",
   "6",
   "9",
   "14",
   "18"
  ],
  "ans": 3,
  "sol": "2x + 10 = 3x − 4, so x = 14."
 },
 {
  "id": "p570",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 3,
  "q": "If x/3 + x/4 = 14, what is x?",
  "choices": [
   "12",
   "18",
   "21",
   "24",
   "28"
  ],
  "ans": 3,
  "sol": "x/3 + x/4 = 7x/12 = 14, so x = 24."
 },
 {
  "id": "p571",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "The perimeter of a rectangle is 46 cm and its length is 5 cm more than its width. What is its width, in cm?",
  "choices": [
   "7",
   "8",
   "9",
   "10",
   "14"
  ],
  "ans": 2,
  "sol": "Width w, length w + 5: 2(2w + 5) = 46, so 4w = 36 and w = 9."
 },
 {
  "id": "p572",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "The sum of two numbers is 40 and their difference is 12. What is the larger number?",
  "choices": [
   "14",
   "24",
   "26",
   "28",
   "32"
  ],
  "ans": 2,
  "sol": "Add the equations: 2 × larger = 52, so the larger is 26 (and the smaller is 14)."
 },
 {
  "id": "p573",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 3,
  "q": "Two apples and three bananas cost $2.60. Three apples and two bananas cost $2.90. What does one apple and one banana cost together, in dollars?",
  "choices": [
   "0.9",
   "1",
   "1.1",
   "1.2",
   "1.5"
  ],
  "ans": 2,
  "sol": "Adding the two equations gives 5 apples + 5 bananas = $5.50, so one of each costs $1.10."
 },
 {
  "id": "p574",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 2,
  "q": "The sequence 2, 6, 12, 20, 30, … continues the same way. What is the 10th term?",
  "choices": [
   "90",
   "100",
   "110",
   "120",
   "132"
  ],
  "ans": 2,
  "sol": "The terms are 1×2, 2×3, 3×4, 4×5, 5×6, … The 10th term is 10 × 11 = 110."
 },
 {
  "id": "p575",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 3,
  "q": "A sequence starts 1, 1, 2, 3, 5, 8, 13, … and each term is the sum of the two before it. How many of the first 20 terms are even?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "10"
  ],
  "ans": 1,
  "sol": "The pattern of odd/even is odd, odd, even, odd, odd, even, … so every third term is even. Among the first 20 terms, the even ones are the 3rd, 6th, …, 18th: 6 terms."
 },
 {
  "id": "p576",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 1,
  "q": "What is the next number in the pattern 3, 7, 15, 31, 63, …?",
  "choices": [
   "95",
   "99",
   "126",
   "127",
   "128"
  ],
  "ans": 3,
  "sol": "Each term is double the previous one plus 1: 63 × 2 + 1 = 127."
 },
 {
  "id": "p577",
  "topic": "Algebra",
  "sub": "Patterns",
  "diff": 2,
  "q": "The letters of MATHMATHMATH… repeat forever. What is the 100th letter?",
  "choices": [
   "M",
   "A",
   "T",
   "H",
   "S"
  ],
  "ans": 3,
  "sol": "100 = 4 × 25, so the 100th letter is the last letter of the 25th MATH block: H."
 },
 {
  "id": "p578",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "Three angles meet on the straight line shown. Their measures are 2x°, 3x° and x°. What is the value of x?",
  "choices": [
   "20",
   "30",
   "36",
   "45",
   "60"
  ],
  "ans": 1,
  "sol": "Angles on a straight line add to 180°: 2x + 3x + x = 6x = 180, so x = 30.",
  "fig": "<svg viewBox=\"0 0 260 115\" width=\"338\" height=\"150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><line x1=\"20\" y1=\"100\" x2=\"240\" y2=\"100\"/><line x1=\"130\" y1=\"100\" x2=\"90\" y2=\"31\"/><line x1=\"130\" y1=\"100\" x2=\"199\" y2=\"60\"/><text x=\"95\" y=\"84\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">2x°</text><text x=\"142\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">3x°</text><text x=\"176\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">x°</text><circle cx=\"130\" cy=\"100\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>"
 },
 {
  "id": "p579",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 3,
  "q": "In the triangle shown the base angles are 70° and 35°, and the dashed line is the height from the top vertex. What is the value of x, the angle between the height and the right-hand side of the triangle?",
  "choices": [
   "35",
   "45",
   "55",
   "65",
   "75"
  ],
  "ans": 2,
  "sol": "The height makes a right angle with the base, so in the right-hand small triangle the angles are 90°, 35° and x°: x = 180 − 90 − 35 = 55.",
  "fig": "<svg viewBox=\"0 0 260 145\" width=\"338\" height=\"188\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"54,130 230,130 90,30\"/><text x=\"66\" y=\"124\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">70°</text><text x=\"212\" y=\"124\" text-anchor=\"end\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">35°</text><line x1=\"90\" y1=\"30\" x2=\"90\" y2=\"130\" stroke-dasharray=\"4 4\"/><text x=\"97\" y=\"46\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">x°</text></svg>"
 },
 {
  "id": "p580",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 3,
  "q": "O is the centre of the circle, and angle AOB measures 120°. What is the measure, in degrees, of angle OAB?",
  "choices": [
   "20",
   "30",
   "40",
   "45",
   "60"
  ],
  "ans": 1,
  "sol": "OA and OB are radii, so triangle OAB is isosceles with apex angle 120°. The base angles are (180 − 120)/2 = 30° each.",
  "fig": "<svg viewBox=\"0 0 240 150\" width=\"312\" height=\"195\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><circle cx=\"120\" cy=\"80\" r=\"60\"/><line x1=\"120\" y1=\"80\" x2=\"60\" y2=\"80\"/><line x1=\"120\" y1=\"80\" x2=\"150\" y2=\"28\"/><polygon points=\"60,80 150,28 120,80\" fill=\"currentColor\" fill-opacity=\"0.12\"/><text x=\"112\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">120°</text><text x=\"70\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">A</text><text x=\"158\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">B</text><circle cx=\"120\" cy=\"80\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><text x=\"128\" y=\"92\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\">O</text></svg>"
 },
 {
  "id": "p581",
  "topic": "Geometry",
  "sub": "Angles",
  "diff": 2,
  "q": "The hour hand of a clock turns through how many degrees between 2:00 and 2:40?",
  "choices": [
   "10",
   "20",
   "24",
   "40",
   "240"
  ],
  "ans": 1,
  "sol": "The hour hand turns 30° per hour, that is 0.5° per minute. In 40 minutes it turns 20°."
 },
 {
  "id": "p582",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 2,
  "q": "The figure is made of straight sides meeting at right angles. Four side lengths are shown. What is the perimeter of the figure?",
  "choices": [
   "35",
   "37",
   "40",
   "46",
   "49"
  ],
  "ans": 3,
  "sol": "Slide the two short horizontal sides together: they total the width 14. Slide the two short vertical sides together: they total the height 9. Perimeter = 2(14 + 9) = 46.",
  "fig": "<svg viewBox=\"0 0 200 145\" width=\"260\" height=\"188\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><polygon points=\"30,30 170,30 170,70 110,70 110,120 30,120\" fill=\"currentColor\" fill-opacity=\"0.16\"/><text x=\"100\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">14</text><text x=\"180\" y=\"54\" text-anchor=\"start\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"70\" y=\"134\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">8</text><text x=\"20\" y=\"78\" text-anchor=\"end\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\">9</text></svg>"
 },
 {
  "id": "p583",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 3,
  "q": "A rectangle has perimeter 40 and whole-number side lengths. What is the difference between its largest possible area and its smallest possible area?",
  "choices": [
   "60",
   "75",
   "81",
   "82",
   "90"
  ],
  "ans": 2,
  "sol": "Length + width = 20. The largest area is 10 × 10 = 100 and the smallest with whole sides is 1 × 19 = 19. Difference 81."
 },
 {
  "id": "p584",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 2,
  "q": "Six identical squares of side 3 are arranged in a 2 by 3 rectangle. What is the perimeter of the rectangle?",
  "choices": [
   "18",
   "24",
   "30",
   "36",
   "54"
  ],
  "ans": 2,
  "sol": "The rectangle is 9 by 6, so its perimeter is 2(9 + 6) = 30."
 },
 {
  "id": "p585",
  "topic": "Geometry",
  "sub": "Perimeter",
  "diff": 3,
  "q": "A square of side 12 is cut into three identical rectangles by two parallel cuts. What is the perimeter of one of the rectangles?",
  "choices": [
   "24",
   "28",
   "32",
   "36",
   "48"
  ],
  "ans": 2,
  "sol": "Each rectangle is 12 by 4, with perimeter 2(12 + 4) = 32."
 },
 {
  "id": "p586",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 2,
  "q": "How many diagonals does a regular octagon have?",
  "choices": [
   "8",
   "16",
   "20",
   "24",
   "28"
  ],
  "ans": 2,
  "sol": "From each of the 8 vertices there are 5 diagonals, and each is counted twice: 8 × 5 / 2 = 20."
 },
 {
  "id": "p587",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 2,
  "q": "What is the measure, in degrees, of each exterior angle of a regular 15-sided polygon?",
  "choices": [
   "12",
   "15",
   "24",
   "30",
   "156"
  ],
  "ans": 2,
  "sol": "The exterior angles of any polygon add to 360°, so each is 360/15 = 24°."
 },
 {
  "id": "p588",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 3,
  "q": "A regular polygon has interior angles of 162°. How many sides does it have?",
  "choices": [
   "12",
   "15",
   "18",
   "20",
   "24"
  ],
  "ans": 3,
  "sol": "Each exterior angle is 180 − 162 = 18°, and 360/18 = 20 sides."
 },
 {
  "id": "p589",
  "topic": "Geometry",
  "sub": "Polygons",
  "diff": 3,
  "q": "The angles of a pentagon are in the ratio 2 : 3 : 4 : 5 : 6. What is the largest angle, in degrees?",
  "choices": [
   "108",
   "144",
   "150",
   "162",
   "180"
  ],
  "ans": 3,
  "sol": "The angles of a pentagon add to 540°. There are 20 parts, so each part is 27°, and the largest angle is 6 × 27 = 162°."
 },
 {
  "id": "p590",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 2,
  "q": "Two sides of a triangle have lengths 7 and 12. How many whole-number values are possible for the third side?",
  "choices": [
   "5",
   "11",
   "12",
   "13",
   "19"
  ],
  "ans": 3,
  "sol": "The third side must be more than 12 − 7 = 5 and less than 12 + 7 = 19: the values 6 through 18, which is 13 values."
 },
 {
  "id": "p591",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 2,
  "q": "The angles of a triangle are in the ratio 1 : 2 : 3. What kind of triangle is it?",
  "choices": [
   "equilateral",
   "isosceles but not right",
   "right",
   "obtuse",
   "cannot be determined"
  ],
  "ans": 2,
  "sol": "The angles are 30°, 60° and 90°, so it is a right triangle."
 },
 {
  "id": "p592",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 3,
  "q": "A triangle has sides 13, 14 and 15. What is its area?",
  "choices": [
   "78",
   "80",
   "84",
   "90",
   "105"
  ],
  "ans": 2,
  "sol": "Drop the height to the side of length 14. It splits that side into pieces x and 14 − x with 13² − x² = 15² − (14 − x)², giving x = 5 and height 12. Area = ½ × 14 × 12 = 84."
 },
 {
  "id": "p593",
  "topic": "Geometry",
  "sub": "Triangles",
  "diff": 1,
  "q": "The perimeter of an equilateral triangle is 27. What is the length of each side?",
  "choices": [
   "6",
   "7",
   "8",
   "9",
   "13.5"
  ],
  "ans": 3,
  "sol": "All three sides are equal, so each is 27 ÷ 3 = 9."
 },
 {
  "id": "p594",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 2,
  "q": "A photo 4 inches by 6 inches is enlarged so that the shorter side becomes 10 inches. How long is the longer side of the enlargement, in inches?",
  "choices": [
   "12",
   "14",
   "15",
   "16",
   "18"
  ],
  "ans": 2,
  "sol": "The scale factor is 10/4 = 2.5, so the longer side is 6 × 2.5 = 15."
 },
 {
  "id": "p595",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 3,
  "q": "A model of a building is made at a scale of 1 : 200. The model is 15 cm tall and its base covers 40 cm². What is the area of the real building's base, in square metres?",
  "choices": [
   "80",
   "160",
   "800",
   "1600",
   "8000"
  ],
  "ans": 1,
  "sol": "Lengths scale by 200, so areas scale by 200² = 40,000. The real base is 40 × 40,000 cm² = 1,600,000 cm² = 160 m²."
 },
 {
  "id": "p596",
  "topic": "Geometry",
  "sub": "Similarity & scaling",
  "diff": 3,
  "q": "Two similar triangles have areas 18 and 50. The shortest side of the smaller triangle is 6. What is the shortest side of the larger triangle?",
  "choices": [
   "8",
   "10",
   "12",
   "15",
   "16"
  ],
  "ans": 1,
  "sol": "Areas are in the ratio 18 : 50 = 9 : 25, so lengths are in the ratio 3 : 5. The side is 6 × 5/3 = 10."
 },
 {
  "id": "p597",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 1,
  "q": "A circle has circumference 20π. What is its radius?",
  "choices": [
   "5",
   "10",
   "20",
   "40",
   "100"
  ],
  "ans": 1,
  "sol": "Circumference = 2πr, so r = 10."
 },
 {
  "id": "p598",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 3,
  "q": "A circular pizza of diameter 16 inches is cut into 8 equal slices. What is the area of one slice, in square inches, in terms of π?",
  "choices": [
   "4π",
   "8π",
   "16π",
   "32π",
   "64π"
  ],
  "ans": 1,
  "sol": "The radius is 8, so the whole pizza has area 64π. One of 8 slices is 8π."
 },
 {
  "id": "p599",
  "topic": "Geometry",
  "sub": "Circles",
  "diff": 2,
  "q": "A wheel of radius 35 cm rolls without slipping. Using π ≈ 22/7, how far does it travel in 10 full turns, in metres?",
  "choices": [
   "11",
   "14",
   "22",
   "44",
   "220"
  ],
  "ans": 2,
  "sol": "Circumference = 2 × 22/7 × 35 = 220 cm. Ten turns is 2200 cm = 22 m."
 },
 {
  "id": "p600",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "A rectangle is 3 times as long as it is wide, and its perimeter is 48. What is its area?",
  "choices": [
   "36",
   "72",
   "96",
   "108",
   "144"
  ],
  "ans": 3,
  "sol": "Width w, length 3w: 8w = 48, so w = 6 and the length is 18. Area 6 × 18 = 108."
 },
 {
  "id": "p601",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 3,
  "q": "A square garden has a 1-metre-wide path all the way around its outside. The area of the path is 40 m². What is the side length of the garden, in metres?",
  "choices": [
   "8",
   "9",
   "10",
   "12",
   "20"
  ],
  "ans": 1,
  "sol": "With side s, the outer square has side s + 2 and area (s + 2)² = s² + 4s + 4. The path area is 4s + 4 = 40, so s = 9."
 },
 {
  "id": "p602",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "A trapezoid has parallel sides 10 and 16 and height 7. What is its area?",
  "choices": [
   "70",
   "77",
   "91",
   "112",
   "182"
  ],
  "ans": 2,
  "sol": "Area = ½(10 + 16) × 7 = 13 × 7 = 91."
 },
 {
  "id": "p603",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "A rectangular field is 80 m by 60 m. How much shorter, in metres, is the walk along the diagonal than the walk along two sides from one corner to the opposite corner?",
  "choices": [
   "20",
   "30",
   "40",
   "50",
   "60"
  ],
  "ans": 2,
  "sol": "The diagonal is 100 m (a 3-4-5 triangle scaled by 20). Two sides are 140 m. The saving is 40 m."
 },
 {
  "id": "p604",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 3,
  "q": "The diagonals of a rhombus are 10 and 24. What is the perimeter of the rhombus?",
  "choices": [
   "34",
   "48",
   "52",
   "68",
   "120"
  ],
  "ans": 2,
  "sol": "The diagonals cut each other in half at right angles, so each side is the hypotenuse of a 5-12 right triangle: 13. Perimeter 4 × 13 = 52."
 },
 {
  "id": "p605",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 3,
  "q": "A square has diagonal 8. What is its area?",
  "choices": [
   "16",
   "24",
   "32",
   "48",
   "64"
  ],
  "ans": 2,
  "sol": "With side s, s² + s² = 64, so s² = 32, which is the area."
 },
 {
  "id": "p606",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 2,
  "q": "What is the area of the rectangle with vertices (−2, 1), (5, 1), (5, 4) and (−2, 4)?",
  "choices": [
   "10",
   "14",
   "20",
   "21",
   "28"
  ],
  "ans": 3,
  "sol": "Width 5 − (−2) = 7, height 4 − 1 = 3. Area 21."
 },
 {
  "id": "p607",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 3,
  "q": "The points (1, 2), (7, 2) and (7, 10) are three vertices of a rectangle. What is the length of its diagonal?",
  "choices": [
   "6",
   "8",
   "10",
   "12",
   "14"
  ],
  "ans": 2,
  "sol": "The sides are 6 and 8, so the diagonal is 10 (a 6-8-10 right triangle)."
 },
 {
  "id": "p608",
  "topic": "Geometry",
  "sub": "Coordinate geometry",
  "diff": 2,
  "q": "The midpoint of the segment from (3, −1) to (x, 7) is (5, 3). What is x?",
  "choices": [
   "1",
   "4",
   "6",
   "7",
   "8"
  ],
  "ans": 3,
  "sol": "The midpoint's x-coordinate is (3 + x)/2 = 5, so x = 7."
 },
 {
  "id": "p609",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 3,
  "q": "The point (4, −3) is rotated 90° counterclockwise about the origin, then reflected across the x-axis. Where does it end up?",
  "choices": [
   "(3, 4)",
   "(3, −4)",
   "(−3, 4)",
   "(−3, −4)",
   "(4, 3)"
  ],
  "ans": 1,
  "sol": "A 90° counterclockwise rotation sends (x, y) to (−y, x): (4, −3) → (3, 4). Reflecting across the x-axis changes the sign of y: (3, −4)."
 },
 {
  "id": "p610",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 3,
  "q": "How many capital letters among A, B, C, D, E, H, I, O, X have both a vertical and a horizontal line of symmetry?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 2,
  "sol": "Both symmetries: H, I, O, X. (A has only vertical; B, C, D, E have only horizontal.)"
 },
 {
  "id": "p611",
  "topic": "Geometry",
  "sub": "Symmetry & transformations",
  "diff": 2,
  "q": "A regular hexagon is rotated about its centre. What is the smallest positive angle, in degrees, that makes it look exactly the same?",
  "choices": [
   "30",
   "45",
   "60",
   "90",
   "120"
  ],
  "ans": 2,
  "sol": "A regular hexagon has 6 identical positions in a full turn, so 360/6 = 60°."
 },
 {
  "id": "p612",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 2,
  "q": "A rectangular tank 40 cm by 25 cm holds water to a depth of 18 cm. A stone is dropped in and the water rises to 20 cm. What is the volume of the stone, in cm³?",
  "choices": [
   "1000",
   "1800",
   "2000",
   "2500",
   "20000"
  ],
  "ans": 2,
  "sol": "The water level rises 2 cm over a 40 × 25 base: 40 × 25 × 2 = 2000 cm³."
 },
 {
  "id": "p613",
  "topic": "Geometry",
  "sub": "Volume & 3D solids",
  "diff": 3,
  "q": "How many 2 cm cubes fit inside a box 10 cm by 7 cm by 6 cm?",
  "choices": [
   "35",
   "42",
   "45",
   "52",
   "105"
  ],
  "ans": 2,
  "sol": "Along each edge: 10 ÷ 2 = 5, 7 ÷ 2 = 3 (one cm wasted), 6 ÷ 2 = 3. So 5 × 3 × 3 = 45 cubes."
 },
 {
  "id": "p614",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 2,
  "q": "A cube has volume 125 cm³. What is its surface area, in cm²?",
  "choices": [
   "25",
   "100",
   "125",
   "150",
   "600"
  ],
  "ans": 3,
  "sol": "The side is 5 cm, so the surface area is 6 × 25 = 150."
 },
 {
  "id": "p615",
  "topic": "Geometry",
  "sub": "Surface area",
  "diff": 3,
  "q": "Two identical cubes of side 4 are glued face to face. What is the surface area of the resulting solid?",
  "choices": [
   "128",
   "144",
   "160",
   "176",
   "192"
  ],
  "ans": 2,
  "sol": "Each cube has surface area 96, total 192, but the two glued faces (16 each) are hidden: 192 − 32 = 160."
 },
 {
  "id": "p616",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 1,
  "q": "In how many ways can 4 different books be arranged in a row on a shelf?",
  "choices": [
   "4",
   "12",
   "16",
   "24",
   "64"
  ],
  "ans": 3,
  "sol": "There are 4 choices for the first book, then 3, then 2, then 1: 4 × 3 × 2 × 1 = 24 arrangements."
 },
 {
  "id": "p617",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 2,
  "q": "Five friends line up for a photo. In how many ways can they line up if Amy must be on the left end?",
  "choices": [
   "5",
   "20",
   "24",
   "60",
   "120"
  ],
  "ans": 2,
  "sol": "Amy's place is fixed, and the other 4 can be arranged in 4! = 24 ways."
 },
 {
  "id": "p618",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 3,
  "q": "Five friends line up for a photo. In how many ways can they line up if Amy and Ben must stand next to each other?",
  "choices": [
   "24",
   "36",
   "48",
   "60",
   "120"
  ],
  "ans": 2,
  "sol": "Treat Amy and Ben as one block: 4 things arranged in 4! = 24 ways, and the block can be Amy-Ben or Ben-Amy: 24 × 2 = 48."
 },
 {
  "id": "p619",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 3,
  "q": "How many different arrangements of the letters in BANANA are there?",
  "choices": [
   "30",
   "60",
   "120",
   "360",
   "720"
  ],
  "ans": 1,
  "sol": "Six letters with A three times and N twice: 6!/(3! × 2!) = 720/12 = 60."
 },
 {
  "id": "p620",
  "topic": "Counting & Probability",
  "sub": "Arrangements",
  "diff": 2,
  "q": "How many four-digit numbers can be made using each of the digits 1, 2, 3, 4 exactly once, if the number must be even?",
  "choices": [
   "6",
   "8",
   "12",
   "16",
   "24"
  ],
  "ans": 2,
  "sol": "The last digit must be 2 or 4 (2 choices). The other three digits can be arranged in 3! = 6 ways: 2 × 6 = 12."
 },
 {
  "id": "p621",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 2,
  "q": "A fair 8-sided die has faces numbered 1 to 8. What is the expected value of one roll?",
  "choices": [
   "3.5",
   "4",
   "4.5",
   "5",
   "36"
  ],
  "ans": 2,
  "sol": "The average of 1 to 8 is (1 + 8)/2 = 4.5."
 },
 {
  "id": "p622",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 2,
  "q": "A game costs $3 to play. You spin a spinner with four equal sections; one section wins $10 and the rest win nothing. On average, how much do you lose per game, in dollars?",
  "choices": [
   "0.5",
   "1",
   "1.5",
   "2",
   "2.5"
  ],
  "ans": 0,
  "sol": "Expected winnings are 10 × 1/4 = $2.50. You pay $3, so on average you lose $0.50 per game."
 },
 {
  "id": "p623",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 3,
  "q": "A bag has 2 red and 3 blue marbles. You draw one marble; if it is red you win $5, if blue you win $1. What is the expected value of your winnings, in dollars?",
  "choices": [
   "2",
   "2.4",
   "2.6",
   "3",
   "3.4"
  ],
  "ans": 2,
  "sol": "(2/5) × 5 + (3/5) × 1 = 2 + 0.6 = 2.6."
 },
 {
  "id": "p624",
  "topic": "Counting & Probability",
  "sub": "Expected value",
  "diff": 1,
  "q": "Two fair dice are rolled. What is the expected value of the sum?",
  "choices": [
   "5",
   "6",
   "7",
   "8",
   "12"
  ],
  "ans": 2,
  "sol": "Each die averages 3.5, so the sum averages 3.5 + 3.5 = 7."
 },
 {
  "id": "p625",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 2,
  "q": "Two fair dice are rolled. What is the probability that the product of the two numbers is even?",
  "choices": [
   "1/4",
   "1/2",
   "2/3",
   "3/4",
   "5/6"
  ],
  "ans": 3,
  "sol": "The product is odd only when both dice are odd: (1/2)(1/2) = 1/4. So the probability of an even product is 3/4."
 },
 {
  "id": "p626",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 3,
  "q": "Two different numbers are chosen at random from 1 to 10. What is the probability that their sum is even?",
  "choices": [
   "1/3",
   "2/5",
   "4/9",
   "1/2",
   "5/9"
  ],
  "ans": 2,
  "sol": "The sum is even when both are odd or both are even: C(5, 2) + C(5, 2) = 20 of the C(10, 2) = 45 pairs. 20/45 = 4/9."
 },
 {
  "id": "p627",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 2,
  "q": "A fair coin is flipped three times. What is the probability of getting exactly two heads?",
  "choices": [
   "1/4",
   "1/3",
   "3/8",
   "1/2",
   "5/8"
  ],
  "ans": 2,
  "sol": "Of the 8 equally likely outcomes, HHT, HTH and THH have exactly two heads: 3/8."
 },
 {
  "id": "p628",
  "topic": "Counting & Probability",
  "sub": "Probability",
  "diff": 3,
  "q": "A bag has 4 red and 2 blue marbles. Two marbles are drawn without putting the first back. What is the probability that both are blue?",
  "choices": [
   "1/15",
   "1/9",
   "1/6",
   "1/5",
   "1/3"
  ],
  "ans": 0,
  "sol": "First blue: 2/6. Then one blue is left among 5: 1/5. (2/6)(1/5) = 2/30 = 1/15."
 },
 {
  "id": "p629",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 2,
  "q": "How many three-digit numbers have all three digits odd?",
  "choices": [
   "27",
   "100",
   "125",
   "150",
   "225"
  ],
  "ans": 2,
  "sol": "Each digit can be 1, 3, 5, 7 or 9: 5 × 5 × 5 = 125."
 },
 {
  "id": "p630",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 2,
  "q": "How many four-digit palindromes are there (numbers like 3773 that read the same backwards)?",
  "choices": [
   "81",
   "90",
   "100",
   "180",
   "900"
  ],
  "ans": 1,
  "sol": "A palindrome abba is fixed by a (1 to 9) and b (0 to 9): 9 × 10 = 90."
 },
 {
  "id": "p631",
  "topic": "Counting & Probability",
  "sub": "Basic counting",
  "diff": 1,
  "q": "A café offers 3 kinds of bread, 4 fillings and 2 sauces. How many different sandwiches with one of each can be ordered?",
  "choices": [
   "9",
   "12",
   "14",
   "24",
   "36"
  ],
  "ans": 3,
  "sol": "Multiply the number of options at each step: 3 × 4 × 2 = 24 sandwiches."
 },
 {
  "id": "p632",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 1,
  "q": "How many integers from 1 to 100 are multiples of both 4 and 6?",
  "choices": [
   "4",
   "8",
   "12",
   "16",
   "25"
  ],
  "ans": 1,
  "sol": "Multiples of both 4 and 6 are multiples of 12: 12, 24, …, 96. That is 8 numbers."
 },
 {
  "id": "p633",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "Two dice each have 12 faces numbered 1 to 12. When both are rolled, in how many ways can the product be 12?",
  "choices": [
   "3",
   "4",
   "5",
   "6",
   "8"
  ],
  "ans": 3,
  "sol": "The ordered pairs are (1, 12), (2, 6), (3, 4), (4, 3), (6, 2), (12, 1): 6 ways."
 },
 {
  "id": "p634",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 3,
  "q": "In how many ways can you make 50 cents using quarters (25¢), dimes (10¢) and nickels (5¢)?",
  "choices": [
   "6",
   "8",
   "10",
   "12",
   "15"
  ],
  "ans": 2,
  "sol": "Two quarters: 1 way. One quarter: the other 25¢ from dimes and nickels: 0, 1 or 2 dimes (3 ways). No quarters: 0 to 5 dimes (6 ways). Total 1 + 3 + 6 = 10."
 },
 {
  "id": "p635",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "How many two-digit numbers have digits whose product is 12?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "ans": 2,
  "sol": "The digit pairs with product 12 are 2 and 6, 3 and 4, in either order: 26, 62, 34, 43. That is 4 numbers."
 },
 {
  "id": "p636",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 1,
  "q": "How many different pairs of students can be chosen from a group of 7?",
  "choices": [
   "7",
   "14",
   "21",
   "42",
   "49"
  ],
  "ans": 2,
  "sol": "C(7, 2) = 7 × 6 / 2 = 21."
 },
 {
  "id": "p637",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 2,
  "q": "Eight points are on a circle. How many triangles can be drawn with all three vertices among these points?",
  "choices": [
   "24",
   "28",
   "56",
   "112",
   "336"
  ],
  "ans": 2,
  "sol": "Any 3 of the 8 points make a triangle: C(8, 3) = 56."
 },
 {
  "id": "p638",
  "topic": "Counting & Probability",
  "sub": "Combinations",
  "diff": 3,
  "q": "A pizza shop offers 6 toppings. How many different pizzas with at least two toppings can be made?",
  "choices": [
   "15",
   "50",
   "57",
   "58",
   "63"
  ],
  "ans": 2,
  "sol": "All topping choices: 2⁶ = 64. Remove the one with no toppings and the 6 with exactly one: 64 − 7 = 57."
 },
 {
  "id": "p639",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 2,
  "q": "A robot moves on a grid from (0, 0) to (4, 3), each step one unit right or one unit up. How many different paths can it take?",
  "choices": [
   "12",
   "21",
   "24",
   "35",
   "42"
  ],
  "ans": 3,
  "sol": "The path has 7 steps, 4 of them right: C(7, 4) = 35."
 },
 {
  "id": "p640",
  "topic": "Counting & Probability",
  "sub": "Grid paths",
  "diff": 3,
  "q": "A robot moves from (0, 0) to (4, 4) by unit steps right or up, and it must pass through (2, 2). How many paths are there?",
  "choices": [
   "16",
   "20",
   "36",
   "37",
   "70"
  ],
  "ans": 2,
  "sol": "Paths to (2, 2): C(4, 2) = 6. Paths from (2, 2) to (4, 4): 6. Total 6 × 6 = 36."
 },
 {
  "id": "p641",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 2,
  "q": "Of 30 students, 18 play piano, 15 play violin and 8 play both. How many play neither?",
  "choices": [
   "3",
   "5",
   "7",
   "10",
   "12"
  ],
  "ans": 1,
  "sol": "At least one: 18 + 15 − 8 = 25. Neither: 30 − 25 = 5."
 },
 {
  "id": "p642",
  "topic": "Counting & Probability",
  "sub": "Inclusion–exclusion",
  "diff": 2,
  "q": "How many integers from 1 to 100 are divisible by 2 or by 5?",
  "choices": [
   "50",
   "55",
   "60",
   "65",
   "70"
  ],
  "ans": 2,
  "sol": "Multiples of 2: 50. Multiples of 5: 20. Multiples of 10 counted twice: 10. 50 + 20 − 10 = 60."
 },
 {
  "id": "p643",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 1,
  "q": "Noah's test scores are 72, 85, 91, 68, 85 and 79. What is his mean score?",
  "choices": [
   "78",
   "79",
   "80",
   "82",
   "85"
  ],
  "ans": 2,
  "sol": "The total is 480, and 480/6 = 80."
 },
 {
  "id": "p644",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 3,
  "q": "The mean of 8 numbers is 12. Two of the numbers, 20 and 4, are removed. What is the mean of the remaining 6 numbers?",
  "choices": [
   "10",
   "11",
   "12",
   "13",
   "14"
  ],
  "ans": 2,
  "sol": "The 8 numbers total 96. Removing 24 leaves 72, and 72/6 = 12."
 },
 {
  "id": "p645",
  "topic": "Statistics & Logic",
  "sub": "Mean",
  "diff": 2,
  "q": "Four friends have an average height of 150 cm. A fifth friend joins and the average becomes 152 cm. How tall is the fifth friend, in cm?",
  "choices": [
   "152",
   "154",
   "158",
   "160",
   "162"
  ],
  "ans": 3,
  "sol": "The five together are 760 cm, the four were 600 cm. The fifth is 160 cm."
 },
 {
  "id": "p646",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 1,
  "q": "What is the median of 15, 3, 8, 12, 7, 10, 7?",
  "choices": [
   "7",
   "8",
   "9",
   "10",
   "12"
  ],
  "ans": 1,
  "sol": "In order: 3, 7, 7, 8, 10, 12, 15. The middle (4th) value is 8."
 },
 {
  "id": "p647",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 2,
  "q": "The numbers 4, 6, 9, 11 and x have a median of 9. Which of these could NOT be x?",
  "choices": [
   "8",
   "9",
   "10",
   "15",
   "100"
  ],
  "ans": 0,
  "sol": "For the median to be 9, x must be at least 9 (otherwise 9 moves to the fourth position). x = 8 would make the median 8."
 },
 {
  "id": "p648",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 3,
  "q": "Five positive whole numbers have mean 10, median 11, and 12 is the only mode. What is the largest possible value of the largest number?",
  "choices": [
   "11",
   "12",
   "13",
   "14",
   "15"
  ],
  "ans": 1,
  "sol": "The five numbers add to 50. Since 12 is the mode it appears at least twice, and since the median is 11 only the two largest numbers can be 12 or more. So the three largest are 11, 12, 12, and the largest number is 12 (the two smallest then add to 15, for example 7 and 8)."
 },
 {
  "id": "p649",
  "topic": "Statistics & Logic",
  "sub": "Median & mode",
  "diff": 2,
  "q": "In the list 2, 5, 5, 6, 8, 8, 8, 9, what is the mode minus the median?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "6"
  ],
  "ans": 0,
  "sol": "The mode is 8 (three times). The median is the average of the 4th and 5th values, (6 + 8)/2 = 7. 8 − 7 = 1."
 },
 {
  "id": "p650",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 1,
  "q": "A student scored 80 on two tests and 95 on one test. What is the average of the three scores?",
  "choices": [
   "82",
   "85",
   "87",
   "88",
   "90"
  ],
  "ans": 1,
  "sol": "(80 + 80 + 95)/3 = 255/3 = 85."
 },
 {
  "id": "p651",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 2,
  "q": "Coffee costing $12 per kg is mixed with coffee costing $18 per kg in the ratio 2 : 1 by weight. What is the cost per kg of the mixture, in dollars?",
  "choices": [
   "13",
   "14",
   "15",
   "16",
   "17"
  ],
  "ans": 1,
  "sol": "Two parts at $12 and one part at $18: (24 + 18)/3 = $14."
 },
 {
  "id": "p652",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 3,
  "q": "A class has 30 students. The 12 boys averaged 70 on a test and the whole class averaged 76. What was the girls' average?",
  "choices": [
   "78",
   "79",
   "80",
   "82",
   "84"
  ],
  "ans": 2,
  "sol": "Class total 30 × 76 = 2280. Boys total 12 × 70 = 840. Girls total 1440 over 18 girls: 80."
 },
 {
  "id": "p653",
  "topic": "Statistics & Logic",
  "sub": "Weighted averages",
  "diff": 3,
  "q": "Juice that is 20% fruit is mixed with juice that is 50% fruit to make 6 litres of juice that is 30% fruit. How many litres of the 50% juice are used?",
  "choices": [
   "1",
   "1.5",
   "2",
   "3",
   "4"
  ],
  "ans": 2,
  "sol": "Let x litres be 50% juice. Fruit: 0.5x + 0.2(6 − x) = 0.3 × 6 = 1.8, so 0.3x = 0.6 and x = 2."
 },
 {
  "id": "p654",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 2,
  "q": "January 21, 2027 is a Thursday. What day of the week is March 1, 2027?",
  "choices": [
   "Sunday",
   "Monday",
   "Tuesday",
   "Wednesday",
   "Friday"
  ],
  "ans": 1,
  "sol": "From January 21 to March 1 is 10 (rest of January) + 28 (February) + 1 = 39 days. 39 = 5 × 7 + 4, so 4 days after Thursday: Monday."
 },
 {
  "id": "p655",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 3,
  "q": "How many days are there from March 15 to August 15 of the same year?",
  "choices": [
   "150",
   "152",
   "153",
   "155",
   "160"
  ],
  "ans": 2,
  "sol": "Count month by month: March 15 to April 15 is 31 days, then 30 (April), 31 (May), 30 (June), 31 (July): 31 + 30 + 31 + 30 + 31 = 153."
 },
 {
  "id": "p656",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 2,
  "q": "A month has five Sundays and five Mondays but only four Saturdays. On what day of the week does the month start?",
  "choices": [
   "Saturday",
   "Sunday",
   "Monday",
   "Tuesday",
   "Friday"
  ],
  "ans": 1,
  "sol": "A month with 31 days starting on Sunday has Sundays on the 1st, 8th, 15th, 22nd, 29th and Mondays on the 2nd, …, 30th (five each), while Saturday falls on the 7th, 14th, 21st, 28th (four). So the month starts on a Sunday."
 },
 {
  "id": "p657",
  "topic": "Statistics & Logic",
  "sub": "Calendars",
  "diff": 1,
  "q": "The 10th of a month is a Wednesday. What day of the week is the 29th?",
  "choices": [
   "Thursday",
   "Friday",
   "Saturday",
   "Sunday",
   "Monday"
  ],
  "ans": 4,
  "sol": "29 − 10 = 19 days later. 19 = 2 × 7 + 5, so 5 days after Wednesday: Monday."
 },
 {
  "id": "p658",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 2,
  "q": "How many minutes are there from 10:45 a.m. to 2:20 p.m.?",
  "choices": [
   "195",
   "205",
   "215",
   "225",
   "235"
  ],
  "ans": 2,
  "sol": "From 10:45 to 2:45 is 4 hours = 240 minutes; 2:20 is 25 minutes earlier: 215 minutes."
 },
 {
  "id": "p659",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 3,
  "q": "A clock loses 3 minutes every hour. It is set correctly at 8:00 a.m. What time does it show when the correct time is 4:00 p.m. the same day?",
  "choices": [
   "3:24 p.m.",
   "3:36 p.m.",
   "3:40 p.m.",
   "3:48 p.m.",
   "4:24 p.m."
  ],
  "ans": 1,
  "sol": "In 8 hours it loses 24 minutes, so it shows 4:00 − 0:24 = 3:36 p.m."
 },
 {
  "id": "p660",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 2,
  "q": "Through how many degrees does the minute hand turn in 35 minutes?",
  "choices": [
   "35",
   "105",
   "175",
   "210",
   "240"
  ],
  "ans": 3,
  "sol": "The minute hand turns 360° in 60 minutes, 6° per minute: 35 × 6 = 210°."
 },
 {
  "id": "p661",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 3,
  "q": "At what time between 3:00 and 4:00 do the hands of a clock point in exactly the same direction?",
  "choices": [
   "3:15",
   "3:16 and 4/11 min",
   "3:17 and 1/2 min",
   "3:18",
   "3:20"
  ],
  "ans": 1,
  "sol": "The minute hand gains 5.5° per minute on the hour hand, which starts 90° ahead at 3:00. 90/5.5 = 180/11 = 16 and 4/11 minutes."
 },
 {
  "id": "p662",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 3,
  "q": "The table shows how many goals a team scored in each of its 20 games. What was the mean number of goals per game?",
  "choices": [
   "1.5",
   "1.8",
   "2",
   "2.2",
   "2.5"
  ],
  "ans": 1,
  "sol": "Total goals: 0×3 + 1×6 + 2×5 + 3×4 + 4×2 = 36. Over 20 games the mean is 36/20 = 1.8.",
  "fig": "<svg viewBox=\"0 0 414 72\" width=\"538\" height=\"94\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"44\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Goals</text><text x=\"108\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">0</text><text x=\"172\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">1</text><text x=\"236\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">2</text><text x=\"300\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">3</text><text x=\"364\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">4</text><line x1=\"10\" y1=\"32\" x2=\"396\" y2=\"32\" stroke-width=\"1.4\"/><text x=\"44\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Games</text><text x=\"108\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"172\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"236\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"300\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"364\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">2</text><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"66\" stroke-width=\"1.4\"/></svg>"
 },
 {
  "id": "p663",
  "topic": "Statistics & Logic",
  "sub": "Tables & charts",
  "diff": 2,
  "q": "The table shows how many goals a team scored in each of its 20 games. What is the median number of goals?",
  "choices": [
   "1",
   "1.5",
   "2",
   "2.5",
   "3"
  ],
  "ans": 2,
  "sol": "List the 20 values in order: three 0s, six 1s, five 2s, … The 10th and 11th values are both 2, so the median is 2.",
  "fig": "<svg viewBox=\"0 0 414 72\" width=\"538\" height=\"94\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"Spectral,Georgia,serif\" font-size=\"13\" aria-hidden=\"true\"><text x=\"44\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Goals</text><text x=\"108\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">0</text><text x=\"172\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">1</text><text x=\"236\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">2</text><text x=\"300\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">3</text><text x=\"364\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">4</text><line x1=\"10\" y1=\"32\" x2=\"396\" y2=\"32\" stroke-width=\"1.4\"/><text x=\"44\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\" font-weight=\"700\">Games</text><text x=\"108\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"172\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">6</text><text x=\"236\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"300\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"364\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">2</text><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"66\" stroke-width=\"1.4\"/></svg>"
 },
 {
  "id": "p664",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "Three boxes are labelled \"apples\", \"oranges\" and \"apples and oranges\", but every label is wrong. You may take one fruit from one box without looking inside. From which box should you take it to be able to label all three correctly?",
  "choices": [
   "apples",
   "oranges",
   "apples and oranges",
   "any box works",
   "it cannot be done"
  ],
  "ans": 2,
  "sol": "Take from the box labelled \"apples and oranges\". Since its label is wrong, it holds only one kind, and the fruit tells you which. The remaining two boxes are then forced, because their labels are also wrong."
 },
 {
  "id": "p665",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "Ana, Bo and Cy each either always tell the truth or always lie. Ana says \"Bo is a liar.\" Bo says \"Cy is a liar.\" Cy says \"Ana and Bo are both liars.\" How many of the three are liars?",
  "choices": [
   "0",
   "1",
   "2",
   "3",
   "cannot be determined"
  ],
  "ans": 2,
  "sol": "If Cy told the truth, Ana and Bo would both be liars, but then Bo's statement \"Cy is a liar\" would be true, a contradiction. So Cy lies, which makes Bo truthful and therefore Ana a liar. Liars: Ana and Cy, 2."
 },
 {
  "id": "p666",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 2,
  "q": "Five runners finish a race. Pia finishes before Quinn. Rae finishes after Quinn but before Sam. Tim finishes last. Who finishes third?",
  "choices": [
   "Pia",
   "Quinn",
   "Rae",
   "Sam",
   "Tim"
  ],
  "ans": 2,
  "sol": "The order is Pia, Quinn, Rae, Sam, Tim. Rae is third."
 },
 {
  "id": "p667",
  "topic": "Statistics & Logic",
  "sub": "Logic puzzles",
  "diff": 3,
  "q": "A snail climbs a 10-metre wall. Each day it climbs 3 metres, and each night it slides back 2 metres. On which day does it reach the top?",
  "choices": [
   "7",
   "8",
   "9",
   "10",
   "11"
  ],
  "ans": 1,
  "sol": "After each full day and night it has gained 1 metre. After 7 days and nights it is at 7 metres. On day 8 it climbs 3 metres and reaches 10, the top, before sliding back."
 },
 {
  "id": "p668",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 1,
  "q": "A train leaves Boston at 9:47 a.m. and arrives in Washington at 2:12 p.m. on the same day. How long does the trip take?",
  "choices": [
   "3 hours 25 minutes",
   "4 hours 5 minutes",
   "4 hours 25 minutes",
   "5 hours 5 minutes",
   "5 hours 25 minutes"
  ],
  "ans": 2,
  "sol": "From 9:47 a.m. to 10:00 a.m. is 13 minutes. From 10:00 a.m. to 2:12 p.m. is 4 hours and 12 minutes. Altogether that is 4 hours 25 minutes."
 },
 {
  "id": "p669",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 1,
  "q": "A train leaves Chicago at 7:38 a.m. and arrives in St. Louis at 11:05 a.m. on the same day. How long does the trip take?",
  "choices": [
   "2 hours 27 minutes",
   "3 hours 7 minutes",
   "3 hours 27 minutes",
   "4 hours 7 minutes",
   "4 hours 27 minutes"
  ],
  "ans": 2,
  "sol": "From 7:38 a.m. to 8:00 a.m. is 22 minutes. From 8:00 a.m. to 11:05 a.m. is 3 hours and 5 minutes. Altogether that is 3 hours 27 minutes."
 },
 {
  "id": "p670",
  "topic": "Statistics & Logic",
  "sub": "Clocks",
  "diff": 1,
  "q": "A train leaves Seattle at 1:52 p.m. and arrives in Portland at 6:27 p.m. on the same day. How long does the trip take?",
  "choices": [
   "3 hours 35 minutes",
   "4 hours 15 minutes",
   "4 hours 35 minutes",
   "5 hours 15 minutes",
   "5 hours 35 minutes"
  ],
  "ans": 2,
  "sol": "From 1:52 p.m. to 2:00 p.m. is 8 minutes. From 2:00 p.m. to 6:27 p.m. is 4 hours and 27 minutes. Altogether that is 4 hours 35 minutes."
 },
 {
  "id": "p671",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "In how many ways can 5 be written as a sum of 1s and 2s, if the order of the numbers matters? For example, 1 + 2 and 2 + 1 are different ways to write 3.",
  "choices": [
   "5",
   "8",
   "9",
   "10",
   "16"
  ],
  "ans": 1,
  "sol": "The first number is 1 or 2, and the rest is a smaller sum of the same kind. So each count is the sum of the two counts before it: 1, 2, 3, 5, 8. There are 8 ways."
 },
 {
  "id": "p672",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "In how many ways can 6 be written as a sum of 1s and 2s, if the order of the numbers matters? For example, 1 + 2 and 2 + 1 are different ways to write 3.",
  "choices": [
   "6",
   "8",
   "13",
   "14",
   "32"
  ],
  "ans": 2,
  "sol": "The first number is 1 or 2, and the rest is a smaller sum of the same kind. So each count is the sum of the two counts before it: 1, 2, 3, 5, 8, 13. There are 13 ways."
 },
 {
  "id": "p673",
  "topic": "Counting & Probability",
  "sub": "Casework",
  "diff": 2,
  "q": "In how many ways can 8 be written as a sum of 1s and 2s, if the order of the numbers matters? For example, 1 + 2 and 2 + 1 are different ways to write 3.",
  "choices": [
   "8",
   "21",
   "34",
   "35",
   "128"
  ],
  "ans": 2,
  "sol": "The first number is 1 or 2, and the rest is a smaller sum of the same kind. So each count is the sum of the two counts before it: 1, 2, 3, 5, 8, 13, 21, 34. There are 34 ways."
 },
 {
  "id": "p674",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "Three numbers are added two at a time, and the three sums are 13, 15 and 20. What is the largest of the three numbers?",
  "choices": [
   "4",
   "7",
   "9",
   "11",
   "24"
  ],
  "ans": 3,
  "sol": "Adding the three sums counts each number twice, so the three numbers add up to (13 + 15 + 20) ÷ 2 = 24. The smallest sum, 13, comes from the two smaller numbers. The largest number is 24 − 13 = 11."
 },
 {
  "id": "p675",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "Three numbers are added two at a time, and the three sums are 13, 21 and 22. What is the largest of the three numbers?",
  "choices": [
   "6",
   "7",
   "9",
   "15",
   "28"
  ],
  "ans": 3,
  "sol": "Adding the three sums counts each number twice, so the three numbers add up to (13 + 21 + 22) ÷ 2 = 28. The smallest sum, 13, comes from the two smaller numbers. The largest number is 28 − 13 = 15."
 },
 {
  "id": "p676",
  "topic": "Algebra",
  "sub": "Systems of equations",
  "diff": 2,
  "q": "Three numbers are added two at a time, and the three sums are 21, 22 and 27. What is the largest of the three numbers?",
  "choices": [
   "6",
   "8",
   "13",
   "14",
   "35"
  ],
  "ans": 3,
  "sol": "Adding the three sums counts each number twice, so the three numbers add up to (21 + 22 + 27) ÷ 2 = 35. The smallest sum, 21, comes from the two smaller numbers. The largest number is 35 − 21 = 14."
 },
 {
  "id": "p677",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "A chord of a circle with radius 13 is 5 units away from the center of the circle. How long is the chord?",
  "choices": [
   "12",
   "18",
   "22",
   "24",
   "26"
  ],
  "ans": 3,
  "sol": "The center, the midpoint of the chord and one end of the chord form a right triangle with hypotenuse 13 and one leg 5. Half of the chord is √(169 − 25) = 12, so the chord is 24 units long."
 },
 {
  "id": "p678",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "A chord of a circle with radius 25 is 7 units away from the center of the circle. How long is the chord?",
  "choices": [
   "24",
   "32",
   "46",
   "48",
   "50"
  ],
  "ans": 3,
  "sol": "The center, the midpoint of the chord and one end of the chord form a right triangle with hypotenuse 25 and one leg 7. Half of the chord is √(625 − 49) = 24, so the chord is 48 units long."
 },
 {
  "id": "p679",
  "topic": "Geometry",
  "sub": "Pythagorean theorem",
  "diff": 2,
  "q": "A chord of a circle with radius 17 is 8 units away from the center of the circle. How long is the chord?",
  "choices": [
   "15",
   "25",
   "30",
   "32",
   "34"
  ],
  "ans": 2,
  "sol": "The center, the midpoint of the chord and one end of the chord form a right triangle with hypotenuse 17 and one leg 8. Half of the chord is √(289 − 64) = 15, so the chord is 30 units long."
 },
 {
  "id": "p680",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "What is the largest whole number n for which 4 × n + 7 is less than 60?",
  "choices": [
   "11",
   "12",
   "13",
   "14",
   "15"
  ],
  "ans": 2,
  "sol": "We need 4 × n to be less than 60 − 7 = 53. Since 4 × 13 = 52 and 4 × 14 = 56, the largest possible n is 13."
 },
 {
  "id": "p681",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "What is the largest whole number n for which 3 × n + 8 is less than 50?",
  "choices": [
   "11",
   "12",
   "13",
   "14",
   "15"
  ],
  "ans": 2,
  "sol": "We need 3 × n to be less than 50 − 8 = 42. Since 3 × 13 = 39 and 3 × 14 = 42, the largest possible n is 13."
 },
 {
  "id": "p682",
  "topic": "Algebra",
  "sub": "Linear equations",
  "diff": 2,
  "q": "What is the largest whole number n for which 7 × n + 5 is less than 100?",
  "choices": [
   "11",
   "12",
   "13",
   "14",
   "15"
  ],
  "ans": 2,
  "sol": "We need 7 × n to be less than 100 − 5 = 95. Since 7 × 13 = 91 and 7 × 14 = 98, the largest possible n is 13."
 },
 {
  "id": "p683",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 1,
  "q": "Tom buys 3 pens at 85¢ each and 2 notebooks at $1.40 each. He pays with a $10 bill. How much change does he get?",
  "choices": [
   "$3.65",
   "$4.55",
   "$4.65",
   "$4.75",
   "$5.65"
  ],
  "ans": 2,
  "sol": "The pens cost 3 × 85¢ = $2.55 and the notebooks cost 2 × $1.40 = $2.80, which is $5.35 in all. The change is $10.00 − $5.35 = $4.65."
 },
 {
  "id": "p684",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 1,
  "q": "Tom buys 4 pens at 65¢ each and 3 notebooks at $1.20 each. He pays with a $10 bill. How much change does he get?",
  "choices": [
   "$2.80",
   "$3.70",
   "$3.80",
   "$3.90",
   "$4.80"
  ],
  "ans": 2,
  "sol": "The pens cost 4 × 65¢ = $2.60 and the notebooks cost 3 × $1.20 = $3.60, which is $6.20 in all. The change is $10.00 − $6.20 = $3.80."
 },
 {
  "id": "p685",
  "topic": "Arithmetic",
  "sub": "Money & shopping",
  "diff": 1,
  "q": "Tom buys 5 pens at 48¢ each and 2 notebooks at $1.75 each. He pays with a $20 bill. How much change does he get?",
  "choices": [
   "$13.10",
   "$14.00",
   "$14.10",
   "$14.20",
   "$15.10"
  ],
  "ans": 2,
  "sol": "The pens cost 5 × 48¢ = $2.40 and the notebooks cost 2 × $1.75 = $3.50, which is $5.90 in all. The change is $20.00 − $5.90 = $14.10."
 },
 {
  "id": "p686",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 1,
  "q": "In a class of 32 students, the ratio of boys to girls is 3 : 5. How many more girls than boys are in the class?",
  "choices": [
   "4",
   "8",
   "10",
   "12",
   "20"
  ],
  "ans": 1,
  "sol": "There are 3 + 5 = 8 equal parts, and each part is 32 ÷ 8 = 4 students. The girls have 2 more parts than the boys, so there are 8 more girls."
 },
 {
  "id": "p687",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 1,
  "q": "In a class of 33 students, the ratio of boys to girls is 4 : 7. How many more girls than boys are in the class?",
  "choices": [
   "3",
   "9",
   "11",
   "12",
   "21"
  ],
  "ans": 1,
  "sol": "There are 4 + 7 = 11 equal parts, and each part is 33 ÷ 11 = 3 students. The girls have 3 more parts than the boys, so there are 9 more girls."
 },
 {
  "id": "p688",
  "topic": "Arithmetic",
  "sub": "Ratios & proportions",
  "diff": 1,
  "q": "In a class of 42 students, the ratio of boys to girls is 5 : 9. How many more girls than boys are in the class?",
  "choices": [
   "3",
   "12",
   "14",
   "15",
   "27"
  ],
  "ans": 1,
  "sol": "There are 5 + 9 = 14 equal parts, and each part is 42 ÷ 14 = 3 students. The girls have 4 more parts than the boys, so there are 12 more girls."
 },
 {
  "id": "p689",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "A rectangular lawn is 12 m by 8 m. A path 2 m wide runs all the way around the inside of its edge. What is the area, in square meters, of the grass left inside the path?",
  "choices": [
   "32",
   "36",
   "60",
   "64",
   "96"
  ],
  "ans": 0,
  "sol": "The path takes 2 m off each end of each side, so the grass is a rectangle 8 m by 4 m. Its area is 8 × 4 = 32 square meters."
 },
 {
  "id": "p690",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "A rectangular lawn is 15 m by 9 m. A path 3 m wide runs all the way around the inside of its edge. What is the area, in square meters, of the grass left inside the path?",
  "choices": [
   "27",
   "72",
   "81",
   "108",
   "135"
  ],
  "ans": 0,
  "sol": "The path takes 3 m off each end of each side, so the grass is a rectangle 9 m by 3 m. Its area is 9 × 3 = 27 square meters."
 },
 {
  "id": "p691",
  "topic": "Geometry",
  "sub": "Area",
  "diff": 2,
  "q": "A rectangular lawn is 20 m by 14 m. A path 2 m wide runs all the way around the inside of its edge. What is the area, in square meters, of the grass left inside the path?",
  "choices": [
   "120",
   "160",
   "216",
   "224",
   "280"
  ],
  "ans": 1,
  "sol": "The path takes 2 m off each end of each side, so the grass is a rectangle 16 m by 10 m. Its area is 16 × 10 = 160 square meters."
 }
];
