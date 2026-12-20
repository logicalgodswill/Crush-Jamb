let _n=0;const Q=(s,t,q,o,a,e)=>({id:'w1-'+(++_n),s,t,q,o,a,e});
const PACK={qs:[
Q('Maths','Number bases','Express 110110 (base 2) in base 8.',['46','56','66','76'],2,'Group the digits in threes from the right: 110 | 110 = 6 | 6, so the answer is 66 (base 8).'),
Q('Maths','Indices','Evaluate 8^(2/3) × 2^(-2).',['1','2','1/2','4'],0,'8^(2/3) = (2³)^(2/3) = 2² = 4. 2^(-2) = 1/4. Then 4 × 1/4 = 1.'),
Q('Maths','Logarithms','If log₂x = 5 − log₂4, find x.',['2','4','8','16'],2,'log₂x + log₂4 = 5, so log₂(4x) = 5. Then 4x = 2⁵ = 32 and x = 8.'),
Q('Maths','Quadratic equations','If α and β are the roots of 2x² − 6x + 3 = 0, find α² + β².',['6','3','9/2','12'],0,'α + β = 3 and αβ = 3/2. α² + β² = (α + β)² − 2αβ = 9 − 3 = 6.'),
Q('Maths','Sequences','The 5th term of an AP is 17 and the 9th term is 33. Find the first term.',['1','2','3','5'],0,'4d = 33 − 17 = 16, so d = 4. a = 17 − 4(4) = 1.'),
Q('Maths','Trigonometry','If sin θ = 3/5 and θ is acute, find tan θ.',['3/4','4/3','3/5','4/5'],0,'The sides are 3, 4, 5, so cos θ = 4/5. tan θ = sin θ ÷ cos θ = 3/4.'),
Q('Maths','Differentiation','Differentiate y = 3x⁴ − 2x² + 5 with respect to x.',['12x³ − 4x','12x³ − 2x','3x³ − 4x','12x⁴ − 4x'],0,'Multiply by the power and reduce it by 1: 3(4)x³ − 2(2)x = 12x³ − 4x. The constant 5 becomes 0.'),
Q('Maths','Mensuration','Find the area of a sector of radius 6 cm and angle 60°.',['6π cm²','12π cm²','3π cm²','36π cm²'],0,'Area = (60/360) × π × 6² = (1/6) × 36π = 6π cm².'),
Q('Physics','Motion','A car starts from rest and accelerates at 2 m/s² for 10 s. How far does it travel?',['20 m','50 m','100 m','200 m'],2,'s = ut + ½at² = 0 + ½(2)(10²) = 100 m.'),
Q('Physics','Work, energy and power','A boy of mass 50 kg climbs stairs 4 m high in 5 s. Find his power (g = 10 m/s²).',['40 W','400 W','800 W','2000 W'],1,'Work = mgh = 50 × 10 × 4 = 2000 J. Power = 2000 ÷ 5 = 400 W.'),
Q('Physics','Current electricity','Resistors of 6 Ω and 3 Ω are connected in parallel across a 6 V supply. Find the current from the supply.',['1 A','2 A','3 A','6 A'],2,'1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω. I = V/R = 6 ÷ 2 = 3 A.'),
Q('Physics','Waves','A wave has frequency 50 Hz and wavelength 4 m. Find its speed.',['12.5 m/s','54 m/s','200 m/s','400 m/s'],2,'v = fλ = 50 × 4 = 200 m/s.'),
Q('Physics','Heat','How much heat raises the temperature of 2 kg of water by 10 °C? (c = 4200 J/kg/K)',['8,400 J','42,000 J','84,000 J','840,000 J'],2,'Q = mcΔθ = 2 × 4200 × 10 = 84,000 J.'),
Q('Physics','Simple machines','A machine has a mechanical advantage of 4 and a velocity ratio of 5. Find its efficiency.',['20%','60%','80%','125%'],2,'Efficiency = MA/VR × 100% = 4/5 × 100% = 80%.'),
Q('Physics','Light','An object is 20 cm from a concave mirror of focal length 10 cm. Find the image distance.',['10 cm','20 cm','30 cm','40 cm'],1,'1/v = 1/f − 1/u = 1/10 − 1/20 = 1/20, so v = 20 cm.'),
Q('Physics','Momentum','A 2 kg ball hits a wall at 5 m/s and rebounds at 3 m/s. Find the change in momentum.',['4 kg m/s','6 kg m/s','10 kg m/s','16 kg m/s'],3,'The direction reverses, so Δp = m(v − u) = 2(−3 − 5) = −16. The magnitude is 16 kg m/s.'),
Q('Chemistry','Mole concept','How many moles are in 11 g of CO₂? (C = 12, O = 16)',['0.25 mol','0.5 mol','2.0 mol','4.0 mol'],0,'Molar mass of CO₂ = 12 + 32 = 44 g/mol. Moles = 11 ÷ 44 = 0.25 mol.'),
Q('Chemistry','Gas laws','A gas occupies 200 cm³ at 2 atm. Find its volume at 1 atm and the same temperature.',['100 cm³','200 cm³','400 cm³','800 cm³'],2,"Boyle's law: P₁V₁ = P₂V₂. 2 × 200 = 1 × V₂, so V₂ = 400 cm³."),
Q('Chemistry','Concentration','4 g of NaOH is dissolved to make 500 cm³ of solution. Find the molarity. (Na = 23, O = 16, H = 1)',['0.1 mol/dm³','0.2 mol/dm³','0.4 mol/dm³','0.8 mol/dm³'],1,'Molar mass = 40 g/mol, so moles = 4 ÷ 40 = 0.1. Volume = 0.5 dm³. Molarity = 0.1 ÷ 0.5 = 0.2 mol/dm³.'),
Q('Chemistry','Acids and bases','A solution has [H⁺] = 1 × 10⁻³ mol/dm³. What is its pH?',['1','3','7','11'],1,'pH = −log[H⁺] = −log(10⁻³) = 3. The solution is acidic.'),
Q('Chemistry','Periodic table','An element has the electronic configuration 2, 8, 7. It belongs to the',['Alkali metals','Alkaline earth metals','Halogens','Noble gases'],2,'Seven electrons in the outer shell puts it in Group 17, the halogens.'),
Q('Chemistry','Organic chemistry','What is the IUPAC name of CH₃CH₂CH=CH₂?',['Butane','But-1-ene','But-2-ene','Propene'],1,'There are 4 carbons (but-) and a double bond (-ene) starting at carbon 1, so but-1-ene.'),
Q('Chemistry','Electrolysis','A current of 2 A flows for 10 minutes. What quantity of electricity passes?',['20 C','120 C','1,200 C','12,000 C'],2,'Q = It = 2 × (10 × 60) = 1,200 C.'),
Q('Chemistry','Equilibrium','For N₂ + 3H₂ ⇌ 2NH₃ (exothermic), the yield of NH₃ increases when',['Temperature is raised','Pressure is reduced','Pressure is increased','The catalyst is removed'],2,'There are 4 moles of gas on the left and 2 on the right. Higher pressure shifts the equilibrium to the side with fewer moles, giving more NH₃.'),
Q('English','Concord','Neither the principal nor the teachers ___ aware of the change.',['is','was','are','has been'],2,'With neither/nor, the verb agrees with the nearer subject. "Teachers" is plural, so use "are".'),
Q('English','Synonyms','Choose the word nearest in meaning to EPHEMERAL.',['Eternal','Short-lived','Powerful','Fragile'],1,'Ephemeral means lasting a very short time, so short-lived.'),
Q('English','Antonyms','Choose the word opposite in meaning to VERBOSE.',['Wordy','Concise','Noisy','Careless'],1,'Verbose means using too many words. Concise is the opposite.'),
Q('English','Prepositions','She has been living in Lagos ___ 2015.',['for','since','from','at'],1,'Use "since" with a point in time (2015). Use "for" with a length of time.'),
Q('English','Figures of speech','"The wind whispered through the trees." This is an example of',['Simile','Metaphor','Personification','Irony'],2,'Whispering is a human action given to the wind, so it is personification.'),
Q('English','Oral English','Choose the word that rhymes with SEAT.',['Set','Meet','Sit','Sat'],1,'SEAT and MEET share the same vowel sound and ending sound.'),
Q('English','Tenses','By the time we arrived, the film ___.',['started','has started','had started','was starting'],2,'The film started before we arrived. The earlier of two past actions takes the past perfect: had started.'),
Q('English','Idioms','The expression "to bite the bullet" means',['To face a difficult situation with courage','To eat quickly','To argue loudly','To give up easily'],0,'To bite the bullet is to endure something painful or unpleasant bravely.')
],mats:[
{id:'m-maths',s:'Maths',t:'Key formulas',b:`INDICES
aᵐ × aⁿ = aᵐ⁺ⁿ   aᵐ ÷ aⁿ = aᵐ⁻ⁿ   (aᵐ)ⁿ = aᵐⁿ   a⁰ = 1   a⁻ⁿ = 1/aⁿ

LOGARITHMS
log(ab) = log a + log b   log(a/b) = log a − log b   log aⁿ = n log a

QUADRATICS  ax² + bx + c = 0
x = (−b ± √(b² − 4ac)) / 2a
Sum of roots = −b/a   Product of roots = c/a
b² − 4ac > 0: two real roots; = 0: equal roots; < 0: no real roots

SEQUENCES
AP: Tₙ = a + (n−1)d   Sₙ = n/2 [2a + (n−1)d]
GP: Tₙ = arⁿ⁻¹   Sₙ = a(rⁿ − 1)/(r − 1)   S∞ = a/(1 − r) when |r| < 1

TRIGONOMETRY
sin²θ + cos²θ = 1   tan θ = sin θ / cos θ
Sine rule: a/sin A = b/sin B   Cosine rule: a² = b² + c² − 2bc cos A

CIRCLES
Arc = θ/360 × 2πr   Sector area = θ/360 × πr²

CALCULUS
d/dx (xⁿ) = nxⁿ⁻¹   ∫xⁿ dx = xⁿ⁺¹/(n+1) + c

COMPUTER ENGINEERING LINK
Binary and octal number bases are how computers store data. Practise converting between bases.`},
{id:'m-physics',s:'Physics',t:'Key formulas',b:`MOTION (take g = 10 m/s²)
v = u + at   s = ut + ½at²   v² = u² + 2as
F = ma   W = mg   p = mv
Work = F × d   Power = work ÷ time   KE = ½mv²   PE = mgh

HEAT
Q = mcΔθ   Q = mL
Efficiency = output ÷ input × 100%
Machines: Efficiency = MA/VR × 100%   MA = load ÷ effort

WAVES AND LIGHT
v = fλ   f = 1/T   n = sin i / sin r
Mirrors and lenses: 1/f = 1/u + 1/v

ELECTRICITY
V = IR   P = IV = I²R   Q = It
Series: R = R₁ + R₂   Parallel: 1/R = 1/R₁ + 1/R₂
1 kWh = 3.6 × 10⁶ J

COMPUTER ENGINEERING LINK
Ohm's law and resistor networks are the base of every circuit you will design. Master them now.`},
{id:'m-chem',s:'Chemistry',t:'Key formulas',b:`MOLE CONCEPT
moles = mass ÷ molar mass
1 mole = 6.02 × 10²³ particles
1 mole of gas at s.t.p. = 22.4 dm³
Molarity (mol/dm³) = moles ÷ volume (dm³)
Concentration (g/dm³) = molarity × molar mass

GAS LAWS (T in kelvin = °C + 273)
Boyle: P₁V₁ = P₂V₂   Charles: V₁/T₁ = V₂/T₂
General: P₁V₁/T₁ = P₂V₂/T₂   s.t.p. = 273 K and 760 mmHg

ACIDS AND pH
pH = −log[H⁺]   pH < 7 acid, 7 neutral, > 7 base
Dilution: C₁V₁ = C₂V₂

ELECTROLYSIS
Q = It   1 Faraday = 96,500 C

ORGANIC
Alkanes CₙH₂ₙ₊₂   Alkenes CₙH₂ₙ   Alkynes CₙH₂ₙ₋₂

LE CHATELIER
A system in equilibrium shifts to oppose any change made to it.`},
{id:'m-english',s:'English',t:'Rules and tips',b:`CONCORD
A verb agrees with its subject, not the word nearest to it.
Either/or and neither/nor: the verb agrees with the nearer subject.
Each, every, either, neither and anyone take a singular verb.

TENSES
since + point in time (since 2015). for + length of time (for 3 years).
Past perfect (had + past participle) shows the earlier of two past actions.

LEXIS AND STRUCTURE
Learn synonyms and antonyms in pairs. When stuck, use the context of the sentence.
Common idioms: bite the bullet, break the ice, spill the beans.

FIGURES OF SPEECH
Simile uses like or as. Metaphor says one thing is another.
Personification gives human actions to things. Hyperbole exaggerates.
Irony says the opposite of what is meant. Oxymoron joins opposites.

ORAL ENGLISH
Rhyme depends on the last vowel sound and what follows it.
Say words aloud and listen to the vowel sound, not the spelling.

COMPREHENSION AND SUMMARY
Read the questions first, then the passage. Answer in your own words and stay inside the passage.`},
{id:'m-plan',s:'JAMB',t:'Exam strategy',b:`THE EXAM
Use of English has 60 questions. The other three subjects have 40 each.
That is 180 questions in 2 hours, about 40 seconds per question.

EVERY DAY
Study 2 topics, do 20 questions, then review every mistake.

EVERY WEEK
Take one full timed test. Move your weakest topics to the top of next week.

LAST 4 WEEKS
Do mostly timed, mixed tests. Do not start new topics.

ON EXAM DAY
Answer the easy questions first and flag the hard ones. Never leave a question blank.`}
]};
