# Letters on the Thinking Sand

### A Treatise on Chips and GPUs, from the Grain of Quartz to the Data Centre

*In the manner of Euler's Letters to a German Princess*

---

## Preface

Dear Reader,

Somewhere in Kano this evening a woman will lift a phone to her mouth and speak to it in Hausa. She will ask it the price of millet at Dawanau market, or have it read aloud a message from a son in Lagos, or ask it to turn a line of an English form into words she can act on. The phone will listen, think, and answer in her own tongue. Nobody near her will find this remarkable. Yet the object in her hand holds on the order of ten billion switches, each smaller than a virus, each made from the same substance as the dust on the road outside her door, and every one of them sits where it sits because of rules that she could, with patience, understand completely.

That is the claim of this book, and I ask you to hold me to it. People say that chips are made of sand, and they say it the way one says that the earth goes round the sun: as a thing known, not a thing seen. Ask them how, and the sentence stops. Sand is one thing; a chip is another; between them lies a fog in which a handful of companies in a handful of countries do things that are supposed to be beyond ordinary explanation. I do not believe anything made by human hands is beyond explanation. I believe only that the path through this particular fog is long, and that nobody has walked you along it from one end to the other without waving a hand at the hard parts. These letters are that walk. We will wave at nothing.

Why should the African builder, of all people, make this walk? I will give three reasons and give them plainly. The first is that the chip is the one object into which nearly everything else in this library converges. The electricity of one treatise, the mathematics of another, the Rust and the WebAssembly, the neural network, the Bitcoin key, the money moving across M-Pesa and MoMo: all of it, at the last, is a voltage held on a transistor. Whoever understands the transistor stands beneath the floor of every other subject and can look up through it. The second reason is that Africa is already in this story, and mostly at the wrong end of it. The tantalum in the capacitors of that phone in Kano very likely came out of the ground in the Democratic Republic of Congo or in Rwanda. The cobalt, the platinum-group metals, the manganese: ours. The phone itself: bought back at a price that includes everything that was done to those minerals somewhere else. A continent that sells the sand and buys back the thought is not sovereign, whatever its flags say. The third reason is the simplest. Dependency lives in the fog. Nobody decides to build what they believe is magic. People decide to build what they understand.

Here is the road. We begin with the element itself: why silicon, of all ninety-odd natural elements, was the one waiting to be found; what its four bonds make possible; why it is neither conductor nor insulator but a thing between, which can be commanded. From there we build the transistor, the tap that a small voltage turns to release a large current, and from transistors we build logic: the NAND gate from which every other gate can be tied, the adder that carries one like a market woman, the memory cell that is two inverters holding each other up, the clock that keeps a billion of them in step. Then we leave the diagram and enter the factory. We purify quartz to nine nines, pull a single flawless crystal from the melt, slice it into mirrors, and print on those mirrors with light, layer upon layer, a hundred times, each layer aligned to the last within a few nanometres. We will see the light itself, made from droplets of tin struck by a laser fifty thousand times a second, and the machine that makes it, of which only one company on earth knows how to build one.

Then we return to architecture. How does a billion gates become a processor that fetches, decodes, executes, guesses the future and takes it back when wrong, and keeps a shelf of what it needs beside the stove? Why does the clock no longer get faster, and what did engineers do instead? Then the GPU: a machine built for painting pixels that turned out to be the machine the whole age needed, because painting a million pixels and multiplying two matrices are the same kind of labour, and a neural network is nothing but matrices. Then the system: the roads between chips on a board, the data centre that is a city of chips drinking more power than some nations, and the phone that is a city on a single chip. And finally the world: the supply chain that no nation can complete alone, the twenty-billion-dollar bet that a fab represents, Africa's place in the chain as it is and as it could be, and the end of the shrinking that has driven this whole story for sixty years.

When you reach the last page you will be able to do a specific thing, and I want to name it now so you can check me later. You will be able to take a grain of quartz in one hand and a phone in the other and explain, step by step with no step missing, how one becomes the other: what is melted and what is pulled, what is printed and what is etched, how a field across an oxide opens a channel, how channels become gates, gates become adders, adders become a core, cores become a GPU, and a GPU becomes a voice that answers in Hausa. You will know which of those steps happen in which countries and why, which of them Africa could do first, and what you yourself can build this month with a microcontroller that costs less than a meal.

I write in the manner of Leonhard Euler, who in the 1760s explained the physics of his age to a young princess in letters that assumed her intelligence and never once talked down to her. His method was not to simplify but to clarify, and his instrument was the isomorphism: not a decorative comparison but a demonstration that the same structure appears in two different media. In these letters, the resist-dyed cloth of Abeokuta and the photoresist on a wafer are not similar; they are the same procedure. The Kente loom with its many shuttles moving under one command and the GPU's warp of thirty-two threads are not alike; they are one principle in two materials. Where I give numbers, I give them because they teach, and where a number is uncertain I will say "roughly" rather than pretend to a precision I do not have. A treatise that invents statistics to sound authoritative has already broken faith with its reader.

One last thing before we set out. Nothing in this book was invented. Silicon has been the second most common element in the earth's crust since the crust cooled. Its band gap of 1.1 electron-volts was true before anyone measured it. The fact that its oxide is a perfect insulator, the single property that decided the whole industry, was true in the sand of the Sahara and the glassmakers' pits of Bida for ten thousand years before anyone needed it. Engineers did not make the thinking sand. They found that sand could think, and then they learned, with enormous patience, to ask it to.

Let us go and see how.

## Part I: The Element

### Letter 1: On Sand and the Second Most Common Element

Dear Reader,

People say that chips are made from sand, and they say it the way one says that bread is made from fields: as a pleasant truth that nobody expects to be asked about. I intend to ask about it, in this letter and the forty-six that follow, until you can trace every step from a grain underfoot to the voice that answers you from a phone in Kano. We begin with the grain itself, and with a question that sounds childish and is not: which sand?

Most sand is not what it seems. The sand of a Lagos beach is a crowd: grains of quartz, yes, but also broken shell, which is calcium carbonate; flecks of magnetite and ilmenite, which are iron and titanium oxides; feldspar, mica, and the ground-down remains of whatever rock the rivers brought. The sand of the Sahara is finer and redder, coated in iron oxide, polished round by the wind. Neither will make a chip. What the chipmaker wants is one mineral alone, quartz, which is silicon dioxide, SiO₂: one atom of silicon bound to two of oxygen, repeated without variation through a crystal as clear as water. It is found pure in veins and quartzite rock, and the purest veins known lie in a few places on earth, famously around the small town of Spruce Pine in North Carolina, whose quartz is clean enough that the industry's crucibles are made from it. Africa has its own silica sands, white deposits in Egypt's eastern desert, along the Nigerian coast and inland, in South Africa and Morocco, and some are clean enough for glass and the finer grades of silicon; what the continent has not yet built is the furnace that turns them into the crystal. We shall come to that furnace in Part III. For now, hold the first fact: a chip begins not with any sand but with one mineral, chosen for its purity.

Why silicon, though? There are ninety-odd natural elements, and the first transistor, in 1947, was not silicon at all but germanium. The answer is a conjunction of three properties, and the striking thing is that no single one of them would have been enough. First, silicon is abundant: it makes up roughly 28 percent of the earth's crust by mass, second only to oxygen, and the two are mostly found bound together as the quartz, the clays and the feldspars that are the bulk of every continent. An industry that would one day make a trillion transistors a second needed a raw material that could not run out. Second, silicon is a semiconductor, a word we shall take apart properly in Letter 3; for now it means that silicon can be made to conduct or to refuse, on command, which a copper wire cannot do and a glass rod cannot do, and which is the whole basis of a switch with no moving parts. Third, and this is the property that decided the matter, silicon's own oxide is a near-perfect insulator and a near-perfect glass. Heat a silicon crystal in oxygen and a skin of SiO₂ grows upon it, clinging to the surface without a gap, sealing it, insulating it, and refusing water and acid. Germanium's oxide dissolves in water. That single difference, which we take up in Letter 20, is why the industry abandoned the element it started with and built the world on the one underfoot.

Here is where I ask you to look at something older than any chip. In Bida, in Niger State in the middle of Nigeria, the Masagá glassworkers have been melting glass for centuries, and by their own tradition their forebears once made it from the beginning, from sand and the ash of plants, in clay furnaces fed with wood. The beads and bangles of Bida travelled the trade routes long before anyone in Europe knew what a transistor was. Now observe what glass is. It is silicon dioxide, the same compound as quartz, melted and cooled too quickly for its atoms to find their places in a crystal, so that they freeze where they stand, in disorder, and the disorder is what makes glass transparent, workable and brittle. The Bida furnace and the chip fab begin with the same molecule. One path takes it to the oxide in disorder, which is glass; the other breaks the oxide apart, frees the silicon, and arranges it in perfect order, which is the crystal. The glassmaker and the chipmaker are working two ends of the same substance, and the chip, as you will see, needs both: the ordered silicon for its switches and the disordered oxide for the walls between them.

The structural lesson I want you to carry from this letter is how a material is chosen. It is not chosen for its best property but for the conjunction of its properties, and the deciding property is often the quiet one. Consider how the iron smelters of this continent chose their ore, from the Nok furnaces of central Nigeria to the Haya of north-western Tanzania, who were producing good steel in tall clay furnaces well over a thousand years ago. Iron was not the hardest metal they knew of, nor the easiest to melt. It was chosen because it was common, because it could be worked hot, and because, once worked, it held an edge; and a smith who had only two of those three would have chosen something else. Silicon was chosen the same way. There are better semiconductors by some measures: gallium arsenide carries electrons faster, germanium switched first. But gallium is rare, and germanium's oxide washes away. The element that won had the whole conjunction, and the quiet property, the good oxide, was the one that tipped it.

The implication runs through the entire book. Everything that follows, the purification to nine nines, the pulling of a single crystal from a melt, the printing of patterns with ultraviolet light, the stacking of fifteen layers of copper, is a sequence of operations on this one element and its oxide. When a thing goes wrong on a chip, it is almost always because an atom that is not silicon or oxygen has found its way in, and when a thing goes right, it is because the order imposed on silicon has been preserved from the first crystal to the last transistor. The chip is a discipline of purity practised on the most common solid on earth.

And that is the wonder to end on. The material of thought, of every photograph and every ledger and every model that writes a sentence, is not something rare dug from a single mountain. It is the stuff of the dune, the riverbed, the Bida furnace and the glass in your window; the second most common element there is, waiting in plain sight since the crust cooled for someone to notice that it could be made to say yes and no. The universe did not hide the thinking material. It spread it everywhere, and left the finding to us.

```rust-exercise
//! task: The Masagá glassworkers of Bida and the chipmaker begin with the same molecule, SiO₂: one silicon (28.085) bound to two oxygens (15.999 each). Write `silicon_fraction`, the share of quartz that is silicon by mass, so the program can say how much of a tonne of white Bida sand is the thinking element and how much is the oxygen the furnace must strip away.
//! expect: Silicon is 46.7% of quartz by mass
//! expect: A tonne of Bida sand holds 467 kg of silicon and 533 kg of oxygen
//! hint: A fraction by mass is the mass of the part over the mass of the whole molecule, and the whole is one silicon plus two oxygens.
fn silicon_fraction(si: f64, o: f64) -> f64 {
    todo!("mass of silicon over the mass of SiO2")
}

fn main() {
    let f = silicon_fraction(28.085, 15.999);
    let tonne = 1000.0;
    println!("Silicon is {:.1}% of quartz by mass", f * 100.0);
    println!(
        "A tonne of Bida sand holds {:.0} kg of silicon and {:.0} kg of oxygen",
        f * tonne,
        tonne - f * tonne
    );
}
```

```rust-solution
fn silicon_fraction(si: f64, o: f64) -> f64 { si / (si + 2.0 * o) }
fn main() {
    let f = silicon_fraction(28.085, 15.999);
    let tonne = 1000.0;
    println!("Silicon is {:.1}% of quartz by mass", f * 100.0);
    println!("A tonne of Bida sand holds {:.0} kg of silicon and {:.0} kg of oxygen", f * tonne, tonne - f * tonne);
}
```

### Letter 2: On the Silicon Atom and the Four Hands

Dear Reader,

Having chosen our element, we must look at it one atom at a time, because every property that makes silicon useful descends from a single number: four. A silicon atom has fourteen electrons. Ten of them sit close to the nucleus in filled shells and take no part in anything; the four outermost are its valence electrons, the ones it offers to its neighbours. The chemists call this valence four. I would like you to call it four hands.

Atoms with four hands have a problem and a solution. The problem is that an outer shell with four electrons is half full, and half-full shells are unstable; an atom wants eight. The solution is sharing. If a silicon atom clasps hands with four neighbours, each handclasp being one of its own electrons paired with one of the neighbour's, then it counts eight electrons in its outer shell, and so does each neighbour. Every atom is satisfied, and no atom has an electron to spare. This shared pair is the covalent bond, and in silicon it is strong: roughly 2.3 electron-volts per bond, which is why the crystal does not melt until 1,414 °C.

Now ask what shape four hands produce. If you hold a ball and must attach four others to it so that they are as far from each other as possible, you do not place them in a square around the middle; you place them at the corners of a tetrahedron, one up and three down, with 109.5 degrees between any two. This is a theorem of geometry, not a choice of chemistry, and silicon obeys it. Each silicon atom sits at the centre of a tetrahedron of four neighbours at a distance of 0.235 nanometres. Each of those neighbours is itself the centre of its own tetrahedron. Extend this in every direction and you get a lattice the crystallographers call diamond cubic, because carbon, which also has four hands, builds exactly the same structure, and we call the result diamond. The repeating box of the silicon lattice is 0.543 nanometres on a side and holds eight atoms. A cubic centimetre of silicon contains roughly 5 × 10²² of them, fifty thousand billion billion, every one of them holding four hands.

<figure class="art"><img src="art/silicon/lattice.webp" srcset="art/silicon/lattice-700.webp 700w, art/silicon/lattice.webp 1400w" sizes="(max-width: 760px) 100vw, 700px" width="1400" height="1478" alt="The crystal of silicon: every atom bonded to four neighbours in a tetrahedron, the diamond-cubic lattice; one atom, at the centre, lit gold" loading="lazy" decoding="async"><figcaption>Silicon’s lattice. Each atom holds four hands, each hand to a different neighbour; the pattern repeats without end, and the gold atom at the centre is any one of them.</figcaption></figure>

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<line x1="280" y1="150" x2="280" y2="60" stroke="#c9a96e" stroke-width="2"/>
<line x1="280" y1="150" x2="190" y2="210" stroke="#c9a96e" stroke-width="2"/>
<line x1="280" y1="150" x2="370" y2="210" stroke="#c9a96e" stroke-width="2"/>
<line x1="280" y1="150" x2="300" y2="240" stroke="#c9a96e" stroke-width="2"/>
<line x1="280" y1="60" x2="190" y2="210" stroke="#9e9684" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="280" y1="60" x2="370" y2="210" stroke="#9e9684" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="280" y1="60" x2="300" y2="240" stroke="#9e9684" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="190" y1="210" x2="370" y2="210" stroke="#9e9684" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="190" y1="210" x2="300" y2="240" stroke="#9e9684" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="370" y1="210" x2="300" y2="240" stroke="#9e9684" stroke-width="1" stroke-dasharray="4 4"/>
<circle cx="280" cy="150" r="16" fill="#8fb8de"/>
<circle cx="280" cy="60" r="12" fill="#48a6a6"/>
<circle cx="190" cy="210" r="12" fill="#48a6a6"/>
<circle cx="370" cy="210" r="12" fill="#48a6a6"/>
<circle cx="300" cy="240" r="12" fill="#48a6a6"/>
<text x="304" y="146" fill="#8fb8de">Si</text>
<text x="300" y="56" fill="#9e9684">Si</text>
<text x="160" y="214" fill="#9e9684">Si</text>
<text x="386" y="214" fill="#9e9684">Si</text>
<text x="318" y="248" fill="#9e9684">Si</text>
<text x="40" y="110" fill="#c9a96e">4 shared pairs</text>
<text x="40" y="128" fill="#9e9684">109.5° apart</text>
<text x="40" y="146" fill="#9e9684">0.235 nm long</text>
<text x="420" y="110" fill="#9e9684">dashed: the tetrahedron</text>
<text x="420" y="128" fill="#9e9684">each neighbour is the</text>
<text x="420" y="146" fill="#9e9684">centre of its own</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">One silicon atom and its four neighbours. Repeat this from every atom and the diamond-cubic crystal appears.</figcaption>
</figure>

Dwell on the consequence, because the whole of the next letter depends on it. In a perfect silicon crystal at absolute zero, every valence electron is in a bond. There is not one loose. If you apply a voltage across the crystal, nothing moves, because nothing is free to move; every electron is clasped in a handshake it cannot leave without energy. Pure, cold silicon is an insulator. This surprises people who have heard that silicon is the material of electronics, and the surprise is the beginning of understanding: silicon is useful not because it conducts but because it does not, until asked.

Here is the isomorphism, and I ask you to take it as structure rather than ornament. The Nguni peoples of southern Africa say umuntu ngumuntu ngabantu: a person is a person through other persons. In a silicon crystal this is literally so. An isolated silicon atom, with its four unsatisfied hands, is unstable and reactive; it is only in the clasp of four neighbours that it becomes the quiet, durable, grey thing we can hold. Its stability is not its own property but a property of the community. And the community has a consequence the proverb also knows: when every hand is held, nobody is free to walk away. A village in which every person holds four others is a village in which nobody moves, and that stillness is not a weakness of the village but the very thing that makes it a crystal rather than a crowd. The order and the immobility are the same fact seen from two sides. To make silicon conduct, as we shall see, you must either free a hand or add a guest with a hand to spare, and both are interventions in the community, not in the atom.

Look now at a stone that this continent knows well. The diamonds of Jwaneng and Orapa in Botswana, among the richest mines on earth, are carbon atoms arranged in exactly the lattice I have drawn: four hands, tetrahedra, the same cubic repeat, only with a shorter bond because carbon is a smaller atom. The hardness of a diamond, its refusal to be scratched by anything but another diamond, is the stiffness of that network of four-handed bonds. Silicon's crystal is the same architecture built from a larger brick, and so it is softer and greyer and opaque, but structurally it is a diamond. When a wafer is sliced and polished in Part III, what is being cut is a diamond lattice, and the polishers use diamond to do it, one four-handed crystal grinding another.

There is a second consequence of the lattice that I will plant here and harvest later. Because the arrangement repeats exactly, every atom in the crystal lives in an identical environment: the same four neighbours at the same distances and angles. That regularity is what lets us speak in the next letter of bands rather than of individual atoms, and it is what lets a transistor built in one corner of a wafer behave exactly like one built in the other. A crystal is a promise that the rules are the same everywhere. Where the promise is broken, at a grain boundary where two crystals meet at an angle, or at a missing atom, the behaviour changes, and the chipmaker spends extraordinary effort, which we shall meet in Letter 15, to grow a crystal that keeps the promise across thirty centimetres without a single break.

I find it marvellous that so much comes from so little. A number, four. A rule, that hands must be shared. A theorem, that four hands spread to the corners of a tetrahedron. From these alone, with no further instruction, come the hardness of a diamond, the melting point of silicon, the impossibility of current in the pure crystal, and the possibility, which is the subject of the rest of this book, of changing that with a few atoms placed well. Nobody designed the lattice. It was waiting in the arithmetic of electrons, and the first time anyone saw it, in the X-ray photographs of the Braggs a century ago, they were not inventing but reading.

```rust-exercise
//! task: In the village of four hands, every silicon atom clasps four neighbours, and every clasp is shared by the two atoms who make it. Write `hands_and_bonds`, which for a crystal of a given number of atoms returns how many hands are offered and how many bonds result; then write `atoms_per_cm3`, which counts the atoms in a cubic centimetre from the repeating box, 0.543 nm on a side, holding eight.
//! expect: A box of 10 cells a side: 8000 atoms, 32000 hands, 16000 bonds
//! expect: A cubic centimetre of silicon: 5.0e22 atoms
//! hint: Four hands per atom, but a bond is one handclasp counted from two sides; and a nanometre is 10⁻⁷ centimetres, so cube the box edge in those units and divide eight by it.
fn hands_and_bonds(atoms: u64) -> (u64, u64) {
    todo!("hands offered, bonds formed")
}

fn atoms_per_cm3(box_nm: f64, atoms_per_box: f64) -> f64 {
    todo!("atoms in one cubic centimetre")
}

fn main() {
    let cells_per_side: u64 = 10;
    let atoms = 8 * cells_per_side.pow(3);
    let (hands, bonds) = hands_and_bonds(atoms);
    println!("A box of {} cells a side: {} atoms, {} hands, {} bonds", cells_per_side, atoms, hands, bonds);
    println!("A cubic centimetre of silicon: {:.1e} atoms", atoms_per_cm3(0.543, 8.0));
}
```

```rust-solution
fn hands_and_bonds(atoms: u64) -> (u64, u64) { (4 * atoms, 2 * atoms) }
fn atoms_per_cm3(box_nm: f64, atoms_per_box: f64) -> f64 {
    let edge_cm = box_nm * 1e-7;
    atoms_per_box / edge_cm.powi(3)
}
fn main() {
    let cells_per_side: u64 = 10;
    let atoms = 8 * cells_per_side.pow(3);
    let (hands, bonds) = hands_and_bonds(atoms);
    println!("A box of {} cells a side: {} atoms, {} hands, {} bonds", cells_per_side, atoms, hands, bonds);
    println!("A cubic centimetre of silicon: {:.1e} atoms", atoms_per_cm3(0.543, 8.0));
}
```

### Letter 3: On Conductors, Insulators and the Thing in Between

Dear Reader,

We left silicon as an insulator with every hand held, and I promised to show how it becomes something else. To do that honestly I must introduce the idea that organises all of solid-state physics, the energy band, and I will introduce it by way of a stadium, because the stadium is not an illustration of the band; it is the same mathematics in concrete and steel.

Begin with one atom alone. Its electrons may hold only certain energies, like the rungs of a ladder, and between the rungs there is nothing; an electron is on one rung or another, never between. Now bring a second atom close. The two ladders interact, and each rung splits into two very slightly different rungs. Bring a third, and each splits into three. Bring 5 × 10²² atoms together into a crystal, as we did in the last letter, and each rung splits into 5 × 10²² rungs so finely spaced that they blur into a continuous band of allowed energies. Where the original ladder had a gap between rungs, there may remain a gap between bands, a range of energies in which no electron in the crystal can exist. The band structure of a solid is simply the pattern of these allowed bands and forbidden gaps, and it is set by the lattice, which is why every atom in a perfect crystal shares it.

In silicon, the arithmetic of four hands fills the bands in a particular way. The band that holds the bonding electrons, the valence band, is exactly full: every state in it is occupied, because every hand is held. Above it, separated by a gap, is the conduction band, which at absolute zero is exactly empty. The width of the gap is 1.1 electron-volts. That is a small number, and I want you to feel its smallness: the thermal energy of an atom at room temperature is about 0.026 eV, roughly a fortieth of the gap. In diamond the gap is about 5.5 eV; in silicon dioxide, the glass of Bida, it is about 9 eV. In a metal such as copper there is no gap at all: the highest occupied band is only partly filled, or it overlaps the band above, so that electrons have empty states beside them at no extra cost.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<rect x="40" y="40" width="120" height="180" fill="#c9a96e" opacity="0.35"/>
<text x="100" y="135" text-anchor="middle" fill="#c9a96e">partly filled</text>
<text x="100" y="240" text-anchor="middle" fill="#9e9684">Metal (copper)</text>
<rect x="220" y="40" width="120" height="60" fill="#8fb8de" opacity="0.25"/>
<rect x="220" y="150" width="120" height="70" fill="#c9a96e" opacity="0.6"/>
<line x1="220" y1="100" x2="340" y2="100" stroke="#8fb8de" stroke-width="2"/>
<line x1="220" y1="150" x2="340" y2="150" stroke="#c9a96e" stroke-width="2"/>
<text x="280" y="70" text-anchor="middle" fill="#8fb8de">conduction, empty</text>
<text x="280" y="130" text-anchor="middle" fill="#cd5c5c">gap 1.1 eV</text>
<text x="280" y="190" text-anchor="middle" fill="#c9a96e">valence, full</text>
<text x="280" y="240" text-anchor="middle" fill="#9e9684">Semiconductor (silicon)</text>
<rect x="400" y="40" width="120" height="25" fill="#8fb8de" opacity="0.25"/>
<rect x="400" y="195" width="120" height="25" fill="#c9a96e" opacity="0.6"/>
<line x1="400" y1="65" x2="520" y2="65" stroke="#8fb8de" stroke-width="2"/>
<line x1="400" y1="195" x2="520" y2="195" stroke="#c9a96e" stroke-width="2"/>
<text x="460" y="135" text-anchor="middle" fill="#cd5c5c">gap ~9 eV</text>
<text x="460" y="240" text-anchor="middle" fill="#9e9684">Insulator (SiO₂)</text>
<line x1="20" y1="220" x2="20" y2="40" stroke="#9e9684" stroke-width="2"/>
<polygon points="20,32 15,42 25,42" fill="#9e9684"/>
<text x="12" y="24" fill="#9e9684">energy</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Three solids, one picture. Gold: states filled with electrons. Blue: empty states. The size of the gap between them decides everything.</figcaption>
</figure>

Now the stadium. Picture Baba Yara in Kumasi on a match day, the lower tier sold out to the last seat and the upper tier, for whatever reason, locked and empty. A spectator in the lower tier wishes to move one seat to the left. He cannot, because the seat is taken, and its occupant cannot move because her seat's neighbour is taken, and so on round the whole bowl. A full tier is a frozen tier. It does not matter that every one of forty thousand people is able to walk; with no empty seat, no one can. This is the valence band of silicon: full of electrons perfectly able to move, and perfectly unable to, because every state is occupied. Current requires not just carriers but empty states for the carriers to move into. The upper tier, meanwhile, is the conduction band, all empty seats and no one to sit in them. The locked stairway between the tiers is the gap; to climb it a spectator needs a certain minimum energy, 1.1 eV in silicon, and until he has it he stays where he is.

Watch what happens when one spectator does climb. Give one electron 1.1 eV, from heat or from a photon of light, and it rises into the conduction band, where it finds ten thousand empty states beside it and moves freely in response to any voltage: the lone fan in the upper tier can run the length of the stand. But something equally important has happened below. He left a seat. Now the fan beside that seat can slide into it, leaving her own seat free; the next fan slides into that; and the empty seat travels round the bowl in the direction opposite to the fans who fill it. Physicists call this travelling vacancy a hole, and treat it as a particle with a positive charge, because an absence of a negative electron in a sea of negative electrons behaves, under a field, exactly as a positive charge would. Lifting one electron over the gap creates two carriers of current: the electron above and the hole below. The whole of semiconductor electronics is the management of these two.

This explains the three kinds of solid in one stroke. A metal has no gap, so there are always empty seats next to occupied ones; it conducts always, and nothing you do with a modest voltage can stop it. An insulator has a gap so wide, 9 eV for the oxide, that at any ordinary temperature essentially no electron ever climbs it; the lower tier stays full and the upper tier empty, and the solid conducts nothing. A semiconductor sits between, with a gap small enough that a few electrons climb it by heat alone and that modest energies, such as a volt or so applied at the right place, can change the population dramatically. At room temperature, pure silicon has roughly 10¹⁰ free electrons per cubic centimetre, which sounds like many until you recall that there are 5 × 10²² atoms in the same volume: about one atom in five trillion has let go. That is a poor conductor, far poorer than copper, and far better than glass. It is a conductor that can be argued with, and in the next letter we shall begin arguing.

The gap also explains why a solar panel works, and why it is silicon. Light arrives as photons, and a photon's energy is set by its colour: red light carries about 1.8 eV, blue about 2.7 eV, and the infrared beyond about 1,100 nanometres carries less than 1.1 eV. Any photon with more than the gap can lift an electron over it; any with less passes through as if the crystal were glass. So silicon absorbs the whole visible spectrum and the near infrared, and the lifted electrons, if you can collect them before they fall back, which is the subject of Letter 5, are a current driven by sunlight. The solar lantern on a rooftop in Kisumu and the processor in the phone beside it are the same gap, 1.1 eV, used two ways: once to turn light into carriers and once to turn a voltage into a switch.

I want to leave you with the shape of what we have found, because it will recur. Conduction is not a property of the carrier but of the arrangement: the same electron that is frozen in a full band is free in an empty one. Freedom requires not just the ability to move but somewhere to move to. This is true of a stadium, of a market lane at the hour the stalls are packed, of a road in Lagos at six in the evening, and of an electron in a crystal. The physics did not borrow the idea from the stadium nor the stadium from the physics; both are instances of one fact about full containers. And the number that decides whether a solid is a frozen tier, a free field or something that can be commanded is one quantity, the width of a gap that silicon happens to have set at 1.1 electron-volts, a number small enough to cross and large enough to hold. If it were much larger, silicon would be a gemstone; much smaller, a dull metal. It is what it is, and so there are computers.

```rust-exercise
//! task: Baba Yara has a locked stairway between its tiers, and the height of that stairway decides whether a solid is a frozen tier, a free field or something that can be argued with. Write `classify`, which takes a band gap in electron-volts and returns `"conductor"` when there is no gap at all, `"semiconductor"` when the gap is under 3 eV, and `"insulator"` otherwise; then write `thermal_quanta`, how many room-temperature portions of 0.026 eV it takes to climb a gap.
//! expect: copper 0.00 eV: conductor
//! expect: germanium 0.67 eV: semiconductor
//! expect: silicon 1.10 eV: semiconductor
//! expect: gallium arsenide 1.42 eV: semiconductor
//! expect: diamond 5.50 eV: insulator
//! expect: silicon dioxide 9.00 eV: insulator
//! expect: Silicon's stairway is 42 steps of room warmth high
//! hint: The three kinds of solid are one number compared against two boundaries; a `match` or an `if` chain in the right order will do, and a gap divided by the thermal energy is the count of steps.
fn classify(gap_ev: f64) -> &'static str {
    todo!("conductor, semiconductor or insulator")
}

fn thermal_quanta(gap_ev: f64) -> f64 {
    todo!("gap over 0.026 eV")
}

fn main() {
    let solids = [
        ("copper", 0.0),
        ("germanium", 0.67),
        ("silicon", 1.1),
        ("gallium arsenide", 1.42),
        ("diamond", 5.5),
        ("silicon dioxide", 9.0),
    ];
    for (name, gap) in solids {
        println!("{} {:.2} eV: {}", name, gap, classify(gap));
    }
    println!("Silicon's stairway is {:.0} steps of room warmth high", thermal_quanta(1.1));
}
```

```rust-solution
fn classify(gap_ev: f64) -> &'static str {
    if gap_ev <= 0.0 { "conductor" } else if gap_ev < 3.0 { "semiconductor" } else { "insulator" }
}
fn thermal_quanta(gap_ev: f64) -> f64 { gap_ev / 0.026 }
fn main() {
    let solids = [("copper", 0.0), ("germanium", 0.67), ("silicon", 1.1), ("gallium arsenide", 1.42), ("diamond", 5.5), ("silicon dioxide", 9.0)];
    for (name, gap) in solids { println!("{} {:.2} eV: {}", name, gap, classify(gap)); }
    println!("Silicon's stairway is {:.0} steps of room warmth high", thermal_quanta(1.1));
}
```

### Letter 4: On Doping and the Guest Who Changes the Village

Dear Reader,

Pure silicon, we found, is a poor conductor that can be argued with. In this letter we learn the argument, and it turns out to be astonishingly cheap: a few atoms, placed well, change the crystal's conductivity by a factor of a million or more. The technique is called doping, and it is the first act in the making of every transistor.

Return to the village of four hands. Every silicon atom clasps four neighbours and has no hand to spare. Now suppose that one atom in the lattice is not silicon but phosphorus. Phosphorus sits one column to the right of silicon in the periodic table; it has five valence electrons, five hands. It is close enough in size to take a silicon atom's place in the lattice without disturbing the neighbours, and it clasps four of them as silicon would. But the fifth hand has nobody to hold. That fifth electron is bound to the phosphorus nucleus only weakly, by about 0.045 eV, which is less than twice the thermal energy at room temperature, so at any ordinary warmth it shakes loose and wanders into the conduction band, free. The phosphorus atom, having given up an electron, is left as a fixed positive ion in the lattice; it does not move. What moves is the electron it donated. Phosphorus is a donor, and silicon doped with donors is called n-type, for the negative charge of its extra carriers.

Now try the opposite. Boron sits one column to the left of silicon: three valence electrons, three hands. Put a boron atom in a silicon site and it clasps three neighbours and leaves the fourth bond unfilled, a hole in the handshake. An electron from a nearby bond will readily slip into that vacancy, needing only about 0.045 eV, which leaves a hole where it came from; and that hole, as we saw in the stadium, travels through the valence band as a mobile positive carrier. The boron, having captured an electron, becomes a fixed negative ion. Boron is an acceptor, and silicon doped with acceptors is p-type, for the positive charge of its holes. In n-type silicon the electrons are the majority carriers and the few thermally generated holes the minority; in p-type the roles reverse. Everything in the next three letters comes from putting a p region beside an n region.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="#9e9684" stroke-width="2">
<line x1="60" y1="60" x2="220" y2="60"/><line x1="60" y1="140" x2="220" y2="140"/>
<line x1="60" y1="60" x2="60" y2="140"/><line x1="140" y1="60" x2="140" y2="140"/><line x1="220" y1="60" x2="220" y2="140"/>
<line x1="340" y1="60" x2="500" y2="60"/><line x1="340" y1="140" x2="500" y2="140"/>
<line x1="340" y1="60" x2="340" y2="140"/><line x1="420" y1="60" x2="420" y2="140"/><line x1="500" y1="60" x2="500" y2="140"/>
</g>
<g fill="#48a6a6">
<circle cx="60" cy="60" r="9"/><circle cx="220" cy="60" r="9"/><circle cx="60" cy="140" r="9"/><circle cx="220" cy="140" r="9"/><circle cx="140" cy="60" r="9"/><circle cx="140" cy="140" r="9"/>
<circle cx="340" cy="60" r="9"/><circle cx="500" cy="60" r="9"/><circle cx="340" cy="140" r="9"/><circle cx="500" cy="140" r="9"/><circle cx="420" cy="60" r="9"/><circle cx="420" cy="140" r="9"/>
</g>
<circle cx="140" cy="100" r="13" fill="#8fb8de"/><text x="136" y="104" fill="#1a1a1a" font-size="11">P</text>
<circle cx="170" cy="30" r="6" fill="#8fb8de"/><text x="182" y="34" fill="#8fb8de">free electron</text>
<line x1="150" y1="92" x2="166" y2="38" stroke="#8fb8de" stroke-width="2" stroke-dasharray="3 3"/>
<text x="140" y="180" text-anchor="middle" fill="#9e9684">n-type: five hands, one spare</text>
<circle cx="420" cy="100" r="13" fill="#cd5c5c"/><text x="416" y="104" fill="#1a1a1a" font-size="11">B</text>
<circle cx="460" cy="100" r="7" fill="none" stroke="#cd5c5c" stroke-width="2" stroke-dasharray="3 2"/>
<text x="474" y="104" fill="#cd5c5c">hole</text>
<text x="420" y="180" text-anchor="middle" fill="#9e9684">p-type: three hands, one empty</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">A guest in the lattice. Phosphorus brings a fifth electron that escapes; boron brings only three and leaves a bond unfilled.</figcaption>
</figure>

The numbers are the lesson. Intrinsic silicon has about 10¹⁰ free carriers per cubic centimetre. A light doping of 10¹⁵ phosphorus atoms per cubic centimetre, which is one phosphorus for every fifty million silicon atoms, raises the electron count a hundred-thousand-fold, because every donor contributes one carrier while the lattice contributes almost none. Heavy doping for the contacts of a transistor runs to 10¹⁹ or 10²⁰ per cubic centimetre, one in a thousand or so, and makes the silicon nearly metallic. Across that range the resistivity falls by roughly eight orders of magnitude. No other act in engineering changes a material's behaviour so much by changing its composition so little. One atom in a million is, in any other craft, an impurity to be ignored; in silicon it is the whole design.

Here is the isomorphism, and you have seen it with your own eyes if you have stood beside a dye pit. At Kofar Mata in Kano, where the pits have been worked for about five hundred years, and in the adire compounds of Abeokuta, indigo is prepared in a vat of water. The quantity of dye is small against the quantity of water, and yet the vat is not water with a little indigo in it; it is indigo. Dip a white cloth and it comes out blue, and the cloth's whole appearance is now governed by the minority ingredient. The structural reason is the same as in silicon. Water does not colour cloth; it is transparent, it contributes nothing to the result. Indigo colours cloth. So the result is set entirely by the small ingredient that acts, not by the large one that does not, and doubling the indigo doubles the depth of the blue while doubling the water does nothing. Silicon's lattice is the water: it holds the shape and contributes almost no carriers. The dopant is the indigo: every atom of it contributes one. The conductivity is set by the guest, and the host, for all its 5 × 10²² atoms, is the vessel.

Two further things the dyer knows, and the chipmaker also. First, the guest does not move; only its effect does. The indigo binds to the fibre and stays; the colour it gives is what travels with the cloth. The phosphorus ion sits fixed in its lattice site for the life of the chip; the electron it released is what carries current. Second, the dyer controls not only how much dye but where, by covering parts of the cloth with a resist of cassava paste so the indigo cannot reach them, and the pattern that results is the pattern of the places the dye did and did not touch. We shall see in Part IV that a chip is made exactly this way: dopants admitted here and refused there, through a resist, in patterns measured in nanometres. A transistor is a dyed pattern of n and p regions in a sheet of silicon, and the adire dyer of Abeokuta already knows the method in her hands.

I will add one caution that the figures hide. Doping works because phosphorus and boron fit the lattice, taking a silicon site and holding the neighbours' hands. An atom that does not fit, iron for instance, or copper, or gold, lodges between sites or in the wrong place, creates energy states in the middle of the gap, and acts as a trap that swallows carriers. A single such atom in a billion is enough to spoil a transistor's behaviour; this is why Part III will be spent on purity before any doping begins. The village can take a guest with five hands or three, and be transformed by it; it cannot take a guest who refuses to join the dance.

I find in doping the purest example I know of a principle that recurs through engineering and through life: that the effect of a thing depends not on its quantity but on whether it acts. A million silent atoms weigh nothing against one that speaks. Men learned to colour cloth with a handful of leaves in a river of water long before anyone understood an electron, and when the physicists finally understood why one phosphorus atom in a million turns an insulator into a conductor, they found the dyers had been right all along: it is the guest who changes the village.

```rust-exercise
//! task: The indigo at Kofar Mata sets the colour, not the water. In silicon the lattice holds 5 × 10²² atoms per cubic centimetre and the carriers obey n · p = nᵢ², with nᵢ = 10¹⁰. Write `dope`, which takes the power of ten of the phosphorus concentration and returns how many silicon atoms there are for each guest, and the power of ten of the holes that remain; work in exponents, as the chipmaker does in his head.
//! expect: 10^15 donors: one guest in 50000000 atoms, electrons 10^15, holes 10^5
//! expect: 10^16 donors: one guest in 5000000 atoms, electrons 10^16, holes 10^4
//! expect: 10^19 donors: one guest in 5000 atoms, electrons 10^19, holes 10^1
//! hint: Dividing powers of ten subtracts exponents: 5 × 10²² over 10ⁿ is 5 × 10²²⁻ⁿ, and nᵢ² is 10²⁰, so the holes are 10²⁰ over the electrons.
fn dope(donor_exp: u32) -> (u64, u32) {
    todo!("(silicon atoms per guest, exponent of the hole count)")
}

fn main() {
    for donor_exp in [15, 16, 19] {
        let (atoms_per_guest, hole_exp) = dope(donor_exp);
        println!(
            "10^{} donors: one guest in {} atoms, electrons 10^{}, holes 10^{}",
            donor_exp, atoms_per_guest, donor_exp, hole_exp
        );
    }
}
```

```rust-solution
fn dope(donor_exp: u32) -> (u64, u32) { (5 * 10u64.pow(22 - donor_exp), 20 - donor_exp) }
fn main() {
    for donor_exp in [15, 16, 19] {
        let (atoms_per_guest, hole_exp) = dope(donor_exp);
        println!("10^{} donors: one guest in {} atoms, electrons 10^{}, holes 10^{}", donor_exp, atoms_per_guest, donor_exp, hole_exp);
    }
}
```

### Letter 5: On the PN Junction and the One-Way Road

Dear Reader,

We now have two kinds of silicon, n-type full of free electrons and p-type full of holes, and we have only to bring them together to see something nobody could have predicted from either alone. Where n meets p is called a junction, and the junction is a road that admits traffic in one direction only. From this one device the diode, the LED, the solar cell and, with one addition, the transistor all descend.

Consider what happens at the instant the two regions touch. On the n side there are many free electrons and few holes; on the p side, many holes and few electrons. Electrons, like any crowd, diffuse from where they are dense to where they are sparse, so electrons spill across from n into p, and holes spill from p into n. When an electron arrives in the p region it quickly finds a hole and falls into it; both carriers vanish, the bond is completed. The same happens to holes arriving in n. So a thin region on either side of the boundary is emptied of mobile carriers, and physicists call it the depletion region. But emptying it of carriers does not empty it of charge. The phosphorus ions on the n side, having lost their electrons, remain as fixed positive charges; the boron ions on the p side remain as fixed negative charges. A layer of positive charge faces a layer of negative charge across the boundary, and between them stands an electric field, pointing from n to p.

This field is the whole secret. It opposes the very diffusion that created it: an electron trying to drift from n to p now faces a field pushing it back. Diffusion widens the depletion region; the field it builds up resists further diffusion; and the two reach a balance when the field is just strong enough to stop the flow. In silicon the resulting potential step across the junction is about 0.7 volts. The crystal, with no battery connected, has built itself a hill, with the n side at the top for electrons and the p side at the bottom, and no electron can climb the hill without 0.7 eV to spend.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<rect x="40" y="60" width="200" height="90" fill="#cd5c5c" opacity="0.25"/>
<rect x="320" y="60" width="200" height="90" fill="#8fb8de" opacity="0.25"/>
<rect x="240" y="60" width="80" height="90" fill="none" stroke="#9e9684" stroke-width="2" stroke-dasharray="5 4"/>
<text x="140" y="50" text-anchor="middle" fill="#cd5c5c">p-type (holes)</text>
<text x="420" y="50" text-anchor="middle" fill="#8fb8de">n-type (electrons)</text>
<text x="280" y="50" text-anchor="middle" fill="#9e9684">depletion</text>
<g fill="none" stroke="#cd5c5c" stroke-width="2"><circle cx="80" cy="90" r="6"/><circle cx="130" cy="120" r="6"/><circle cx="180" cy="85" r="6"/><circle cx="100" cy="135" r="6"/><circle cx="200" cy="125" r="6"/></g>
<g fill="#8fb8de"><circle cx="360" cy="90" r="6"/><circle cx="410" cy="120" r="6"/><circle cx="460" cy="85" r="6"/><circle cx="380" cy="135" r="6"/><circle cx="490" cy="125" r="6"/></g>
<text x="255" y="95" fill="#cd5c5c" font-size="18">−</text><text x="255" y="130" fill="#cd5c5c" font-size="18">−</text>
<text x="292" y="95" fill="#8fb8de" font-size="18">+</text><text x="292" y="130" fill="#8fb8de" font-size="18">+</text>
<line x1="305" y1="175" x2="255" y2="175" stroke="#c9a96e" stroke-width="2"/>
<polygon points="250,175 260,170 260,180" fill="#c9a96e"/>
<text x="280" y="195" text-anchor="middle" fill="#c9a96e">built-in field</text>
<text x="280" y="215" text-anchor="middle" fill="#9e9684">a step of about 0.7 V in silicon</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The junction empties itself of carriers and leaves fixed ions behind. Their field is the hill that makes the diode one-way.</figcaption>
</figure>

Now connect a battery. Put the positive terminal on the p side and the negative on the n side, which is called forward bias. The battery pushes electrons into the n region and pulls them out of the p region, which has the effect of lowering the hill. Once the applied voltage approaches 0.7 volts the hill is nearly gone, electrons pour across into p, holes pour across into n, and current flows freely, limited only by the rest of the circuit. Reverse the battery, positive on n and negative on p, and the opposite happens: the battery pulls carriers away from the junction on both sides, the depletion region widens, the hill grows higher, and only a trickle of thermally generated minority carriers, measured in nanoamps, leaks across. One direction open, one closed. This device is the diode, and the asymmetry is not imposed by any valve or moving part; it is the shape of the hill.

Here is the isomorphism, and anyone who has travelled the Lagos–Cotonou road knows it. At the Seme border post between Nigeria and Benin, the gate is not a wall. On any given day it is a barrier that admits a traveller going one way with a stamp and a glance, and stops the traveller going the other way with questions, forms and delay. The rule is not in the concrete; it is in the standing arrangement of the officers, who face one direction. Pressure from the open side moves traffic through easily; pressure from the closed side mostly piles up a queue and lets a few through on exceptions. Put more pressure on the closed side than the arrangement can bear and the gate breaks, which in a diode is called breakdown and happens at a reverse voltage the designer can set. The border post and the junction are the same structure: a region depleted of free movement, a standing asymmetry maintained by fixed parties on either side, and a traffic that flows one way under a small push and is refused the other way until the push becomes destructive. The diode is a border post made of ions.

The junction has two further gifts, and they are mirrors of each other. In forward bias, every electron that crosses into the p side eventually falls into a hole, and in falling it gives up about one band gap of energy. In silicon that energy mostly becomes heat, because silicon's band structure is of a kind physicists call indirect, where the fall cannot easily produce a photon. But in gallium arsenide, gallium nitride and their cousins the fall produces light directly, with a colour set by the gap: about 1.9 eV for red, 2.7 eV for blue. That is a light-emitting diode, and the white LED in a Kisumu solar lantern is a blue gallium nitride junction coated with a phosphor. Now run the device backward in time: shine light on a silicon junction instead of pushing current through it. Each photon with more than 1.1 eV lifts an electron over the gap somewhere near the depletion region, creating an electron and a hole, and the built-in field, the same hill that makes the diode one-way, sweeps the electron to the n side and the hole to the p side before they can recombine. Charge separates, a voltage appears across the terminals, and a current flows if you connect a load. That is a solar cell. It is the LED run in reverse: the LED turns current into light by letting carriers fall down the hill, and the solar cell turns light into current by letting the hill sort the carriers that light has lifted. The pay-as-you-go solar systems that now light several million African homes are PN junctions working in both directions at once: the panel on the roof and the lamp in the room are the same device facing opposite ways.

The implication for everything to come is this: a junction gives us control over the flow of carriers through a region of silicon, using nothing but the arrangement of dopants and the voltage we apply. Two junctions placed back to back, with a third electrode to raise and lower the hill between them, will give us a switch that one voltage can open and close. That is the next letter, and it is the device from which all the rest of this book is built.

I ask you to notice how much we got for how little. We did not build a valve. We placed phosphorus on one side and boron on the other and let the carriers do what crowds do, diffuse; and the crystal organised itself into a one-way road, built its own hill to the exact height of 0.7 volts, and stood ready to pass current in one direction, to glow when pushed, and to generate electricity when lit. None of this was designed. It was what two kinds of doped silicon do when they touch, and it was there, latent in the periodic table, before anyone thought to look. The one who looked found a border post already staffed.

```rust-exercise
//! task: The Seme border post is a gate made of ions. Write `seme`, which takes the voltage across a silicon junction (positive is forward, p side high) and returns the gate's state: `Open` with the current in milliamps through a 100 Ω load once the 0.7 V hill is overcome, `Closed` when it is not, and `Breakdown` once a reverse push reaches −50 V, the point at which the designer's gate gives way.
//! expect: -60.0 V: breakdown, the gate gives way
//! expect: -5.0 V: closed, nanoamps leak
//! expect: 0.3 V: closed, nanoamps leak
//! expect: 0.7 V: open, 0.0 mA
//! expect: 1.2 V: open, 5.0 mA
//! expect: 3.3 V: open, 26.0 mA
//! hint: Only the voltage above the hill drives current through the load, so the milliamps are (V − 0.7) / 100 Ω, times a thousand; check for breakdown first, then the hill.
enum Gate {
    Open(f64),
    Closed,
    Breakdown,
}

fn seme(volts: f64) -> Gate {
    todo!("which way does the gate face?")
}

fn main() {
    for v in [-60.0, -5.0, 0.3, 0.7, 1.2, 3.3] {
        let state = match seme(v) {
            Gate::Open(ma) => format!("open, {:.1} mA", ma),
            Gate::Closed => "closed, nanoamps leak".to_string(),
            Gate::Breakdown => "breakdown, the gate gives way".to_string(),
        };
        println!("{:.1} V: {}", v, state);
    }
}
```

```rust-solution
enum Gate { Open(f64), Closed, Breakdown }
fn seme(volts: f64) -> Gate {
    if volts <= -50.0 { Gate::Breakdown }
    else if volts >= 0.7 { Gate::Open((volts - 0.7) / 100.0 * 1000.0) }
    else { Gate::Closed }
}
fn main() {
    for v in [-60.0, -5.0, 0.3, 0.7, 1.2, 3.3] {
        let state = match seme(v) {
            Gate::Open(ma) => format!("open, {:.1} mA", ma),
            Gate::Closed => "closed, nanoamps leak".to_string(),
            Gate::Breakdown => "breakdown, the gate gives way".to_string(),
        };
        println!("{:.1} V: {}", v, state);
    }
}
```

### Letter 6: On the Transistor and the Tap

Dear Reader,

We arrive at the device. Everything that follows in this book, every gate and adder and cache and GPU core, is a pattern of these, and there are tens of billions of them in the chip of a modern phone. It is called the transistor, and the kind that matters, the MOSFET, is a switch with no moving part: a small voltage applied at one place commands a large current at another. I want to show you not just what it does but why it must, from the junctions we have already built.

Begin with a block of p-type silicon, the substrate. Into its surface, a short distance apart, dope two small regions heavily n-type; call one the source and the other the drain. Between them lies a strip of the p-type substrate, and that strip is the channel region. Over this strip, grow a very thin layer of the oxide we praised in Letter 1, silicon dioxide, a perfect insulator; in a modern transistor it is only a few nanometres thick, a few dozen atoms. On top of the oxide, place a conductor, the gate. Now you have a sandwich: metal (or, today, heavily doped polysilicon) on oxide on semiconductor, which is what the letters M, O and S stand for, and the whole is a Metal–Oxide–Semiconductor Field-Effect Transistor.

Ask whether current can flow from source to drain with nothing on the gate. It cannot. The source is n, the channel region is p, and the drain is n, so the path from source to drain crosses two PN junctions back to back. Whichever way you apply a voltage, one of those junctions is reverse-biased, and from Letter 5 you know a reverse-biased junction is a closed border. Only the nanoamp trickle leaks through. The switch is off.

Now put a positive voltage on the gate. The gate is insulated from the silicon by the oxide, so no current flows into it; but its positive charge creates an electric field across the thin oxide, and that field reaches into the p-type channel region beneath. A positive field repels holes and attracts electrons. First it drives the holes away from the surface, depleting it; then, as the voltage rises past a threshold, typically a few tenths of a volt in a modern device, it pulls enough electrons to the surface, from the source and drain and from the substrate's own small supply, that a thin layer directly under the oxide becomes effectively n-type. The physicists call this inversion: the surface of the p region has been inverted into n. And now there is a continuous n-type path from source through this inverted channel to drain, with no reverse-biased junction in the way. Electrons flow. The switch is on. Remove the gate voltage and the field vanishes, the electrons drain away, the surface returns to p, and the two border posts resume their duty. This is the field effect: the gate never touches the current it controls. It commands by field alone, through an insulator, which is why the gate draws essentially no steady current and why a billion of them can be driven at once.

<figure class="art"><img src="art/silicon/mosfet.webp" srcset="art/silicon/mosfet-700.webp 700w, art/silicon/mosfet.webp 1400w" sizes="(max-width: 760px) 100vw, 700px" width="1400" height="1010" alt="A transistor cut open: a purple p-type body, two teal n-type wells for source and drain, a thin pale oxide, a gold gate above it, and a glowing blue channel under the oxide with electrons crossing it" loading="lazy" decoding="async"><figcaption>A MOSFET, cut open and switched on. The gold gate sits on a sliver of oxide; its voltage has pulled a channel of electrons (lit) under the oxide, joining source to drain. Not to scale: the real oxide is a few atoms thick.</figcaption></figure>

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<rect x="40" y="110" width="480" height="110" fill="#cd5c5c" opacity="0.2"/>
<text x="280" y="205" text-anchor="middle" fill="#cd5c5c">p-type substrate</text>
<rect x="70" y="110" width="110" height="45" fill="#8fb8de" opacity="0.45"/>
<rect x="380" y="110" width="110" height="45" fill="#8fb8de" opacity="0.45"/>
<text x="125" y="140" text-anchor="middle" fill="#1a1a1a">n+ source</text>
<text x="435" y="140" text-anchor="middle" fill="#1a1a1a">n+ drain</text>
<rect x="180" y="100" width="200" height="10" fill="#c9a96e" opacity="0.7"/>
<text x="396" y="109" fill="#c9a96e">oxide, a few nm</text>
<rect x="190" y="60" width="180" height="40" fill="#48a6a6" opacity="0.6"/>
<text x="280" y="86" text-anchor="middle" fill="#1a1a1a">gate</text>
<rect x="180" y="110" width="200" height="8" fill="#8fb8de"/>
<text x="280" y="135" text-anchor="middle" fill="#8fb8de">channel (inverted to n when gate is +)</text>
<line x1="125" y1="110" x2="125" y2="40" stroke="#9e9684" stroke-width="2"/>
<line x1="435" y1="110" x2="435" y2="40" stroke="#9e9684" stroke-width="2"/>
<line x1="280" y1="60" x2="280" y2="30" stroke="#9e9684" stroke-width="2"/>
<text x="110" y="30" fill="#9e9684">S</text><text x="430" y="30" fill="#9e9684">D</text><text x="275" y="22" fill="#9e9684">G</text>
<text x="285" y="236" text-anchor="middle" fill="#9e9684">electrons flow S → D only while the gate holds the channel open</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">An n-channel MOSFET in cross-section. The gate never touches the current; its field through the oxide decides whether the channel exists.</figcaption>
</figure>

<!-- LAB:silicon-mosfet -->

Here is the isomorphism, and it is the one that gives this letter its name. Outside Kano and in a thousand towns across the Sahel stands the borehole with its tap. Beneath the tap is a column of water under pressure, perhaps a tank on a tower, perhaps a pump; the pressure is large and the flow, when it comes, is a river by the standards of the bucket. The hand on the tap does almost no work. A quarter turn, with a force a child can supply, and the river flows; a quarter turn back, and it stops. The tap's handle is not in the stream and never gets wet. It moves a gate that is in the stream, and the energy of the flow comes entirely from the pressure behind it, not from the hand. This is precisely the MOSFET. The source and drain carry the river; the supply voltage is the water tower; the gate is the handle, insulated from the stream by oxide as the handle is by the valve's body; and the gate voltage is the quarter turn. The ratio of flow controlled to effort expended is the gain, and it is the only reason a switch is worth having: a small signal commands a large one, and so the output of one switch, which is large, can be the input of the next, which needs only a little. Chain them and you have logic, which is Part II. The tap and the transistor are one principle: control is cheap when it is applied to a gate rather than to the stream.

Let me say what the numbers teach. A modern transistor's gate is perhaps 20 nanometres long and switches in a few picoseconds. The oxide under it, in the planar designs of the 2000s, thinned to about 1.2 nanometres, five or six atoms, before leakage through it became intolerable and the industry replaced it with a thicker layer of a different insulator, which is Letter 20's story. The supply voltage is under a volt. When the channel is open, a current of some tens of microamps flows per transistor; when closed, a leakage of nanoamps or less. The ratio of on to off is what lets us call the states one and zero with confidence, and keeping the off state truly off as the device shrinks is the central struggle of the whole industry, which is why the gate has been wrapped round the channel on three sides and now on four, a change we shall meet in Letter 23 under the names FinFET and gate-all-around.

I have described an n-channel device, in which electrons carry the current and a positive gate opens it. Swap every dopant, n-type substrate and p-type source and drain, and you have a p-channel device, in which holes carry the current and a negative gate opens it. The two are mirror images, and in the next letter we put them together and discover that the pair solves a problem that neither can solve alone.

I want you to feel the strangeness of the thing. No valve. No moving part. No contact between the hand and the stream. A field, reaching through a few atoms of glass, persuades the surface of a crystal to change its nature from p to n, and a river of electrons flows where a moment ago there was a closed border. The whole of digital civilisation runs on the fact that silicon's surface can be talked into changing sides, and the oxide that allowed the gate to speak without touching was, as we saw in the first letter, the quiet property that chose the element. The borehole tap in Kano was a MOSFET before anyone made one, and the MOSFET is a tap whose water is thought.

```rust-exercise
//! task: The borehole tap outside Kano is a MOSFET: the hand on the gate does no work in the stream. Write `drain_current_ua`, the current through the channel in microamps for a gate voltage Vgs, using the square law I = (K/2)(Vgs − VT)² with K = 180 µA/V² and a threshold VT = 0.7 V, and no current at all while the gate has not yet reached the threshold.
//! expect: Vgs 0.0 V: 0.0 µA, tap closed
//! expect: Vgs 0.5 V: 0.0 µA, tap closed
//! expect: Vgs 0.7 V: 0.0 µA, tap closed
//! expect: Vgs 0.9 V: 3.6 µA, tap open
//! expect: Vgs 1.2 V: 22.5 µA, tap open
//! expect: Vgs 1.8 V: 108.9 µA, tap open
//! hint: Below the threshold the surface is still p-type and nothing flows; above it, square the excess voltage and scale by half of K.
fn drain_current_ua(vgs: f64) -> f64 {
    todo!("the square law, zero below threshold")
}

fn main() {
    for vgs in [0.0, 0.5, 0.7, 0.9, 1.2, 1.8] {
        let i = drain_current_ua(vgs);
        let tap = if i > 0.0 { "open" } else { "closed" };
        println!("Vgs {:.1} V: {:.1} µA, tap {}", vgs, i, tap);
    }
}
```

```rust-solution
fn drain_current_ua(vgs: f64) -> f64 {
    let (k, vt) = (180.0, 0.7);
    if vgs <= vt { 0.0 } else { k / 2.0 * (vgs - vt).powi(2) }
}
fn main() {
    for vgs in [0.0, 0.5, 0.7, 0.9, 1.2, 1.8] {
        let i = drain_current_ua(vgs);
        let tap = if i > 0.0 { "open" } else { "closed" };
        println!("Vgs {:.1} V: {:.1} µA, tap {}", vgs, i, tap);
    }
}
```

### Letter 7: On CMOS and the Pair That Never Both Open

Dear Reader,

We have a switch. Now I must show you the problem with using one switch alone, because the solution to that problem is the reason your phone lasts a day rather than an hour, and it is the arrangement in which nearly every transistor on earth is actually used.

Suppose we want the simplest logic element, an inverter: when the input is high, the output should be low, and when the input is low, the output should be high. Take an n-channel MOSFET, connect its source to ground, its drain to the output, and connect the output through a resistor to the supply voltage. When the input, applied to the gate, is high, the transistor turns on and pulls the output down to ground: low. When the input is low, the transistor turns off, and the resistor pulls the output up to the supply: high. It inverts. But look at the on state. The supply is connected through the resistor to the output and then through the open transistor to ground, so current flows continuously, and the resistor turns it into heat the whole time the input is high. Half of all inverters, roughly, will be in that state at any moment. A chip of a billion such gates would melt, and the early families of logic built this way, with resistors or with always-on load transistors, were hot and hungry for exactly this reason.

The solution, complementary MOS, replaces the resistor with the mirror-image transistor from the last letter. Put a p-channel MOSFET between the supply and the output, with its gate tied to the same input; put the n-channel MOSFET between the output and ground, gate tied to the same input. Now reason it through. When the input is high, the n-channel turns on, as before, pulling the output low; but a high gate turns the p-channel off, so nothing connects the output to the supply. When the input is low, the n-channel is off and the p-channel is on, connecting the output to the supply: high, and nothing connects it to ground. In each state exactly one of the two is open, and there is never a path from supply to ground. The pair never both open. The output is always driven, high or low, by a transistor that connects it firmly to one rail, and the static current is only the nanoamp leakage of the transistor that is off.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<line x1="280" y1="20" x2="280" y2="60" stroke="#9e9684" stroke-width="2"/>
<text x="292" y="32" fill="#c9a96e">V supply (~0.8 V)</text>
<rect x="250" y="60" width="60" height="50" fill="none" stroke="#cd5c5c" stroke-width="2"/>
<text x="280" y="90" text-anchor="middle" fill="#cd5c5c">PMOS</text>
<circle cx="238" cy="85" r="5" fill="none" stroke="#cd5c5c" stroke-width="2"/>
<line x1="280" y1="110" x2="280" y2="150" stroke="#9e9684" stroke-width="2"/>
<rect x="250" y="150" width="60" height="50" fill="none" stroke="#8fb8de" stroke-width="2"/>
<text x="280" y="180" text-anchor="middle" fill="#8fb8de">NMOS</text>
<line x1="280" y1="200" x2="280" y2="235" stroke="#9e9684" stroke-width="2"/>
<line x1="260" y1="235" x2="300" y2="235" stroke="#9e9684" stroke-width="2"/>
<line x1="268" y1="242" x2="292" y2="242" stroke="#9e9684" stroke-width="2"/>
<text x="310" y="240" fill="#9e9684">ground</text>
<line x1="120" y1="130" x2="200" y2="130" stroke="#c9a96e" stroke-width="2"/>
<line x1="200" y1="130" x2="200" y2="85" stroke="#c9a96e" stroke-width="2"/><line x1="200" y1="85" x2="233" y2="85" stroke="#c9a96e" stroke-width="2"/>
<line x1="200" y1="130" x2="200" y2="175" stroke="#c9a96e" stroke-width="2"/><line x1="200" y1="175" x2="250" y2="175" stroke="#c9a96e" stroke-width="2"/>
<text x="60" y="134" fill="#c9a96e">input</text>
<line x1="280" y1="130" x2="380" y2="130" stroke="#48a6a6" stroke-width="2"/>
<text x="390" y="134" fill="#48a6a6">output</text>
<text x="400" y="80" fill="#9e9684">input high → NMOS on,</text>
<text x="400" y="98" fill="#9e9684">PMOS off → output low</text>
<text x="400" y="180" fill="#9e9684">input low → PMOS on,</text>
<text x="400" y="198" fill="#9e9684">NMOS off → output high</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The CMOS inverter. One gate signal, two complementary transistors, and never a path from supply to ground except in the instant of switching.</figcaption>
</figure>

So when does a CMOS gate spend energy? Only when it switches. The output node has a capacitance, C, from the gate oxide of whatever it drives and the wire that reaches it. To raise the output from low to high the p-channel transistor must pour charge Q = C·V onto that node, drawn from the supply, and the energy taken from the supply is C·V². Half of that is stored on the capacitor and half is lost as heat in the transistor; when the output later falls, the stored half is dumped to ground through the n-channel transistor and lost too. So each full cycle of a node costs C·V² of energy, and a chip's dynamic power is this energy times the number of nodes switching times the frequency at which they switch: P ≈ α·C·V²·f, where α is the fraction of nodes that toggle on a typical cycle. Notice the square. Halving the voltage quarters the energy per switch, which is why the industry drove supply voltages from 5 volts in the 1980s to under a volt today, and why the quest for low voltage runs into the threshold of the transistor itself, which cannot go to zero. Notice also what is absent from the formula: there is no term for holding still. A CMOS gate that is not switching costs nothing but leakage.

Here is the isomorphism. Walk into a bank on Broad Street in Lagos and you pass through two doors with a small chamber between them, and the doors are interlocked: the second will not open until the first has closed. The bank's purpose is security, but observe what the arrangement does for the cooled air inside. If both doors could stand open together, the chilled air would pour out into the street continuously and the compressors would run all day to replace it. Because one door is always shut, there is never a path from the cool interior to the hot exterior; the only air exchanged is the chamber-full that enters and leaves with each person who passes, a fixed cost per transit and no cost at all while nobody is passing. This is the CMOS inverter exactly. The interior is the supply rail, the street is ground, the two doors are the p-channel and n-channel transistors, the interlock is the fact that one gate signal opens one and closes the other, and the chamber-full of air lost per passage is C·V² per switch. An arrangement that forbids both doors open at once converts a continuous cost into a cost per event. The bank did not learn it from the chip, nor the chip from the bank. It is what any system that must pass things between two reservoirs without connecting them must look like.

The implication is the modern phone. A phone's processor holds something over ten billion transistors, and at any instant the overwhelming majority of them are not switching: the camera's circuits sleep while you read, the modem's while you are offline, most of the display pipeline when the screen is still. Because CMOS pays only per switch, idle silicon is nearly free, and the chip's power tracks what you are actually doing rather than how much hardware you own. Designers go further and gate the clock to whole regions, stopping the heartbeat so that α falls to zero there, or cut the supply to them entirely. A phone that lasts a day on a battery holding about fifteen watt-hours is possible because the transistors you are not using cost almost nothing, and that almost is the subject of the next paragraph.

Almost is the price. The off transistor is not perfectly off. Below threshold a small subthreshold current still flows through the channel, and it grows exponentially as the threshold is lowered, which is exactly what lowering the supply voltage demands. Through a gate oxide a few atoms thick, electrons tunnel, a quantum effect that classical reasoning cannot forbid. Multiply a leakage of a nanoamp or less by ten billion transistors and you have a current of amps flowing while the chip does nothing, and by the mid-2000s leakage had grown to rival the switching power it was supposed to avoid. The industry's answers, the high-k gate insulator, the FinFET that wraps the gate round the channel to shut it more firmly, the power gating of idle blocks, are all attempts to make the closed door close properly. We shall take them in turn in Part IV. For now, hold the balance: CMOS gave us a logic that costs nothing at rest, and the rest of the industry's history is the effort to keep that promise as the transistor shrank toward the atom.

It moves me that the right design, once found, is so complete. Two mirror-image switches, one input, one output, and the rule that the pair never both open: from this come logic that drives its output firmly in both directions, energy spent only on change, and the idle silence of ten billion switches waiting in a pocket in Nairobi for a thumb. The engineers did not so much invent CMOS as find the one arrangement that the physics would accept without charging rent, and the bank's interlocked doors show that the arrangement was never specific to silicon. Whenever two reservoirs must be bridged without being joined, this is the shape the bridge must take.

```rust-exercise
//! task: The bank on Broad Street has two interlocked doors, and so does the CMOS inverter. Write `inverter`, which for an input returns (output, p-channel conducting, n-channel conducting), remembering that a high gate opens the n-channel and closes the p-channel; then write `switch_energy_fj`, the chamber-full of air lost per passage, C · V² in femtojoules for a node of C femtofarads at V volts.
//! expect: input 0: PMOS open, NMOS shut, output 1, static current 0
//! expect: input 1: PMOS shut, NMOS open, output 0, static current 0
//! expect: Each switch at 0.8 V costs 0.32 fJ; at 0.4 V, 0.08 fJ
//! hint: The n-channel conducts exactly when the input is high, the p-channel exactly when it is low, and the output is high only when the p-channel connects it to the supply; the energy has a square in it, which is why halving the voltage quarters the cost.
fn inverter(input: bool) -> (bool, bool, bool) {
    todo!("(output, pmos conducting, nmos conducting)")
}

fn switch_energy_fj(c_ff: f64, volts: f64) -> f64 {
    todo!("C times V squared")
}

fn main() {
    for input in [false, true] {
        let (out, pmos, nmos) = inverter(input);
        let door = |open: bool| if open { "open" } else { "shut" };
        let both_open = pmos && nmos;
        println!(
            "input {}: PMOS {}, NMOS {}, output {}, static current {}",
            input as u8, door(pmos), door(nmos), out as u8, if both_open { "flows" } else { "0" }
        );
    }
    println!(
        "Each switch at 0.8 V costs {:.2} fJ; at 0.4 V, {:.2} fJ",
        switch_energy_fj(0.5, 0.8),
        switch_energy_fj(0.5, 0.4)
    );
}
```

```rust-solution
fn inverter(input: bool) -> (bool, bool, bool) {
    let nmos = input;
    let pmos = !input;
    (pmos, pmos, nmos)
}
fn switch_energy_fj(c_ff: f64, volts: f64) -> f64 { c_ff * volts * volts }
fn main() {
    for input in [false, true] {
        let (out, pmos, nmos) = inverter(input);
        let door = |open: bool| if open { "open" } else { "shut" };
        let both_open = pmos && nmos;
        println!("input {}: PMOS {}, NMOS {}, output {}, static current {}", input as u8, door(pmos), door(nmos), out as u8, if both_open { "flows" } else { "0" });
    }
    println!("Each switch at 0.8 V costs {:.2} fJ; at 0.4 V, {:.2} fJ", switch_energy_fj(0.5, 0.8), switch_energy_fj(0.5, 0.4));
}
```

## Part II: From Switch to Logic

### Letter 8: On the NAND Gate and the Seed of All Logic

Dear Reader,

We have an inverter: two transistors, one input, and an output that says the opposite. In this letter we add two more transistors and get a device so fertile that every circuit in every computer can be grown from copies of it alone. It is called the NAND gate, and I want to show both how it is built from the transistors of the last letter and why, of all the gates one could build, this is the one from which everything else follows.

Recall the inverter: a p-channel transistor from the supply to the output, an n-channel from the output to ground, both gates tied to the input. Now give the gate two inputs, A and B, and arrange the transistors thus. Between the output and ground, place two n-channel transistors in series, one controlled by A and the other by B. Between the supply and the output, place two p-channel transistors in parallel, one controlled by A and the other by B. Reason through the four cases. If A and B are both high, both n-channels are on, the series path to ground is complete, and the output is pulled low; both p-channels are off, so nothing fights it. If either input is low, the series path is broken at that transistor, so the output cannot be pulled down; and the p-channel controlled by that low input is on, pulling the output firmly high. So the output is low only when both inputs are high, and high otherwise. This is NOT-AND, written NAND, and it has cost us four transistors. Observe that it keeps the CMOS discipline: for every combination of inputs, exactly one of the two networks conducts, and there is never a path from supply to ground.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<line x1="200" y1="20" x2="360" y2="20" stroke="#9e9684" stroke-width="2"/>
<text x="370" y="24" fill="#c9a96e">supply</text>
<line x1="220" y1="20" x2="220" y2="50" stroke="#9e9684" stroke-width="2"/><line x1="340" y1="20" x2="340" y2="50" stroke="#9e9684" stroke-width="2"/>
<rect x="195" y="50" width="50" height="40" fill="none" stroke="#cd5c5c" stroke-width="2"/><text x="220" y="75" text-anchor="middle" fill="#cd5c5c">P: A</text>
<rect x="315" y="50" width="50" height="40" fill="none" stroke="#cd5c5c" stroke-width="2"/><text x="340" y="75" text-anchor="middle" fill="#cd5c5c">P: B</text>
<line x1="220" y1="90" x2="220" y2="120" stroke="#9e9684" stroke-width="2"/><line x1="340" y1="90" x2="340" y2="120" stroke="#9e9684" stroke-width="2"/>
<line x1="220" y1="120" x2="340" y2="120" stroke="#9e9684" stroke-width="2"/>
<line x1="280" y1="120" x2="280" y2="150" stroke="#9e9684" stroke-width="2"/>
<line x1="280" y1="135" x2="400" y2="135" stroke="#48a6a6" stroke-width="2"/><text x="410" y="139" fill="#48a6a6">output = NOT(A AND B)</text>
<rect x="255" y="150" width="50" height="40" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="280" y="175" text-anchor="middle" fill="#8fb8de">N: A</text>
<line x1="280" y1="190" x2="280" y2="205" stroke="#9e9684" stroke-width="2"/>
<rect x="255" y="205" width="50" height="40" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="280" y="230" text-anchor="middle" fill="#8fb8de">N: B</text>
<line x1="280" y1="245" x2="280" y2="270" stroke="#9e9684" stroke-width="2"/>
<line x1="260" y1="270" x2="300" y2="270" stroke="#9e9684" stroke-width="2"/><line x1="268" y1="277" x2="292" y2="277" stroke="#9e9684" stroke-width="2"/>
<text x="310" y="275" fill="#9e9684">ground</text>
<text x="40" y="70" fill="#9e9684">p-channels in parallel:</text><text x="40" y="88" fill="#9e9684">either low input pulls high</text>
<text x="40" y="200" fill="#9e9684">n-channels in series:</text><text x="40" y="218" fill="#9e9684">both high inputs pull low</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">NAND in four transistors. Series below, parallel above: the two networks are duals, and exactly one conducts for any input.</figcaption>
</figure>

```
  A  B | NAND
  0  0 |  1
  0  1 |  1
  1  0 |  1
  1  1 |  0
```

Now the remarkable claim. From NAND alone, with no other kind of gate, you can build NOT, AND, OR, and therefore every function of any number of binary inputs that can be written down. Here is the construction. Tie both inputs of a NAND together and feed them the same signal X: the output is NOT(X AND X), which is NOT X. So NAND makes an inverter. Feed A and B into a NAND and then invert the result with a second NAND: you have NOT(NOT(A AND B)), which is A AND B. So two NANDs make AND. For OR, invert each input first with its own NAND, and feed the two inverted signals into a third: the output is NOT(NOT A AND NOT B), which by a law of logic that Augustus De Morgan wrote down in 1847 is A OR B. So three NANDs make OR. Since every Boolean function can be written as a combination of AND, OR and NOT, as a sum of products, every Boolean function can be written in NAND alone. Logicians call a set of operations with this property functionally complete, and the single operation NAND is complete by itself. So, it happens, is NOR, built from the same four transistors with series and parallel exchanged; nothing else among the two-input gates is.

Here is the isomorphism, and I ask you to see it as structure. On Lake Nokoué in Benin, the fishermen of Ganvié, the stilt village built on the water four centuries ago, make and mend their own nets, as fishermen do from Elmina to Lamu. A net is a large and intricate object, with a mesh sized to the fish, a shape fitted to the method of casting, a border and a drawstring. And it is made of one knot. Not one kind among several; one, the sheet bend, tied the same way in the same hand motion hundreds of thousands of times. Everything that differs between one net and another, mesh size, taper, shape, is in the arrangement and spacing of the repeated knot, never in the knot itself. The knot is functionally complete for nets. A fisherman who can tie it and can count can make any net that has ever been made, and he needs to learn nothing else. The NAND gate is the knot. Every processor is a net of some tens of billions of identical knots, and the entire difference between a modem and a GPU and a memory controller lies in the pattern of their tying. Where the Ganvié fisherman has one hand motion, the chip designer has one cell, and the whole art is arrangement.

Why does this matter to the builder? Because it means the whole of logic design can rest on a tiny library of proven cells. A fab characterises a handful of gates, NAND and NOR in several sizes, an inverter, a few compound forms, down to the last picosecond and femtojoule, and the designer composes only those. The design tools that turn a description of a processor into a layout, which we shall meet in Letter 13 and beyond, work by mapping any logic the designer writes onto this fixed set. One does not design a billion transistors; one designs a few dozen cells, verifies them to exhaustion, and then arranges them. The fisherman's economy and the chipmaker's are the same: master one knot perfectly, and the complexity lives in the pattern.

I should correct one impression the elegance might give. That NAND can build everything does not mean it should build everything directly. The OR made from three NANDs is slower and larger than an OR built straight from six transistors in its own complementary form, and designers use the richer library when speed matters. Functional completeness is a theorem about possibility, not a recipe for the fastest circuit. But the theorem is what makes the recipe possible: because any function can be reduced to one gate, any function can be reduced to a small set of gates, and so to a layout, and so to a pattern of light on a wafer. Without it, every new function would need a new kind of device.

Reflect on what has been shown. Four transistors, arranged so that the pair never both open, produce an operation; that operation, repeated, produces every operation; and so every computation that has ever run or ever will, from the ledger of a Kigali cooperative to the training of a language model, is a net of one knot. The fisherman of Ganvié did not learn this from Boole or De Morgan, and they did not learn it from him; the sufficiency of one well-chosen operation is simply a fact about how complexity is made, and it was true before there were nets or gates to show it.

```rust-exercise
//! task: The fisherman of Ganvié ties one knot, the sheet bend, and from it makes every net. Here the one knot is `nand`, and it counts each time it is tied. Build `not`, `and`, `or` and `xor` from `nand` alone, as the letter does, with one knot for NOT, two for AND, three for OR and four for XOR, so that the truth table comes out right and the count of knots across its four rows is exactly forty.
//! expect: A B | NOT A  AND  OR  XOR
//! expect: 0 0 |   1     0   0   0
//! expect: 0 1 |   1     0   1   1
//! expect: 1 0 |   0     0   1   1
//! expect: 1 1 |   0     1   1   0
//! expect: knots tied: 40
//! hint: NOT X is NAND(X, X); a knot already tied can be used twice, so AND needs only two, OR is De Morgan's law, and XOR starts with the NAND of both inputs and uses it in two more.
use std::sync::atomic::{AtomicUsize, Ordering};

static KNOTS: AtomicUsize = AtomicUsize::new(0);

fn nand(a: bool, b: bool) -> bool {
    KNOTS.fetch_add(1, Ordering::Relaxed);
    !(a && b)
}

fn not(x: bool) -> bool {
    todo!("one knot")
}

fn and(a: bool, b: bool) -> bool {
    todo!("two knots")
}

fn or(a: bool, b: bool) -> bool {
    todo!("three knots")
}

fn xor(a: bool, b: bool) -> bool {
    todo!("four knots")
}

fn main() {
    println!("A B | NOT A  AND  OR  XOR");
    for (a, b) in [(false, false), (false, true), (true, false), (true, true)] {
        println!(
            "{} {} |   {}     {}   {}   {}",
            a as u8, b as u8, not(a) as u8, and(a, b) as u8, or(a, b) as u8, xor(a, b) as u8
        );
    }
    println!("knots tied: {}", KNOTS.load(Ordering::Relaxed));
}
```

```rust-solution
use std::sync::atomic::{AtomicUsize, Ordering};
static KNOTS: AtomicUsize = AtomicUsize::new(0);
fn nand(a: bool, b: bool) -> bool { KNOTS.fetch_add(1, Ordering::Relaxed); !(a && b) }
fn not(x: bool) -> bool { nand(x, x) }
fn and(a: bool, b: bool) -> bool { let t = nand(a, b); nand(t, t) }
fn or(a: bool, b: bool) -> bool { nand(nand(a, a), nand(b, b)) }
fn xor(a: bool, b: bool) -> bool { let t = nand(a, b); nand(nand(a, t), nand(b, t)) }
fn main() {
    println!("A B | NOT A  AND  OR  XOR");
    for (a, b) in [(false, false), (false, true), (true, false), (true, true)] {
        println!("{} {} |   {}     {}   {}   {}", a as u8, b as u8, not(a) as u8, and(a, b) as u8, or(a, b) as u8, xor(a, b) as u8);
    }
    println!("knots tied: {}", KNOTS.load(Ordering::Relaxed));
}
```

### Letter 9: On the Adder and the Market Woman's Carry

Dear Reader,

Now that we can tie any knot, let us tie the one that gave the computer its name. To compute was once to count, and the circuit that adds two numbers is the first thing anyone builds from gates and still the heart of every processor. I want to build it with you from a single question: what does it mean to add two binary digits?

Binary digits, bits, are one or zero, and the addition table is short. Zero plus zero is zero. One plus zero is one, and so is zero plus one. One plus one is two, which in binary is written 10: a zero in this column and a one carried to the next. So adding two bits produces two outputs, a sum bit for this column and a carry bit for the next, and we can write down what each must be. The sum is one when exactly one of the inputs is one: that is the exclusive-OR, XOR, which you can build from four NANDs. The carry is one when both inputs are one: that is AND. Two gates, two inputs, two outputs; the circuit is called a half adder, and the reason for the word half is that it has forgotten something.

What it has forgotten is the carry that arrives from the column to the right. In every column but the first, there are three things to add: the two bits of the operands and the incoming carry. A full adder takes A, B and the carry-in, and produces a sum and a carry-out. The sum is one when an odd number of the three inputs are one: XOR of all three. The carry-out is one when at least two of the three are one: (A AND B) OR (carry-in AND (A XOR B)). Build it from two half adders and an OR, or directly in about a dozen gates, and it is complete: a cell that adds one column and passes its carry to the left.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<rect x="60" y="60" width="90" height="60" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="105" y="95" text-anchor="middle" fill="#8fb8de">XOR</text>
<rect x="60" y="150" width="90" height="50" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="105" y="180" text-anchor="middle" fill="#8fb8de">AND</text>
<rect x="230" y="60" width="90" height="60" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="275" y="95" text-anchor="middle" fill="#8fb8de">XOR</text>
<rect x="230" y="150" width="90" height="50" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="275" y="180" text-anchor="middle" fill="#8fb8de">AND</text>
<rect x="400" y="120" width="90" height="60" fill="none" stroke="#c9a96e" stroke-width="2"/><text x="445" y="155" text-anchor="middle" fill="#c9a96e">OR</text>
<g stroke="#9e9684" stroke-width="2">
<line x1="20" y1="75" x2="60" y2="75"/><line x1="20" y1="105" x2="60" y2="105"/>
<line x1="40" y1="75" x2="40" y2="165"/><line x1="40" y1="165" x2="60" y2="165"/>
<line x1="30" y1="105" x2="30" y2="185"/><line x1="30" y1="185" x2="60" y2="185"/>
<line x1="150" y1="90" x2="230" y2="90"/><line x1="190" y1="90" x2="190" y2="165"/><line x1="190" y1="165" x2="230" y2="165"/>
<line x1="170" y1="30" x2="170" y2="105"/><line x1="170" y1="105" x2="230" y2="105"/><line x1="170" y1="105" x2="170" y2="185"/><line x1="170" y1="185" x2="230" y2="185"/>
<line x1="320" y1="90" x2="540" y2="90"/>
<line x1="320" y1="175" x2="400" y2="175"/><line x1="150" y1="175" x2="200" y2="175"/><line x1="200" y1="175" x2="200" y2="215"/><line x1="200" y1="215" x2="370" y2="215"/><line x1="370" y1="215" x2="370" y2="135"/><line x1="370" y1="135" x2="400" y2="135"/>
<line x1="490" y1="150" x2="540" y2="150"/>
</g>
<text x="8" y="70" fill="#9e9684">A</text><text x="8" y="100" fill="#9e9684">B</text>
<text x="150" y="24" fill="#c9a96e">carry in</text>
<text x="500" y="84" fill="#48a6a6">sum</text>
<text x="500" y="144" fill="#c9a96e">carry out</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">A full adder: two half adders and an OR. The carry-in comes from the column to the right; the carry-out goes to the column on the left.</figcaption>
</figure>

To add two 32-bit numbers, place thirty-two full adders in a row, feed each column's bits to its own adder, and connect each carry-out to the carry-in of the adder on its left. The rightmost gets a carry-in of zero. This is the ripple-carry adder, and in a few lines of Rust its logic is plain:

```rust
fn full_adder(a: bool, b: bool, cin: bool) -> (bool, bool) {
    let s = a ^ b ^ cin;                       // sum: odd number of ones
    let cout = (a & b) | (cin & (a ^ b));      // carry: at least two ones
    (s, cout)
}

fn add32(a: u32, b: u32) -> u32 {
    let (mut result, mut carry) = (0u32, false);
    for i in 0..32 {
        let (s, c) = full_adder((a >> i) & 1 == 1, (b >> i) & 1 == 1, carry);
        if s { result |= 1 << i; }
        carry = c;
    }
    result
}
```

Run it and `add32(200_000, 150_000)` gives 350,000, exactly as the hardware would, because the loop is the row of adders and `carry` is the wire between them.

Here is the isomorphism, and you have watched it performed at speed. At Balogun market on Lagos Island a trader totals a customer's purchases in her head or on a scrap of paper: 4,750 naira and 2,380 naira. She does not add the numbers; she adds the columns. Zero and zero, zero. Five and eight, thirteen: write three, and one to carry. Seven and three and the one carried, eleven: write one, and one to carry. Four and two and one, seven. Seven thousand one hundred and thirty. Every step she takes is a full adder: two digits in, a carry in, one digit out, a carry out; and the carry is the only thing that passes between columns. The phrase she murmurs, and one to carry, is the carry-out wire. She works in base ten and the chip in base two, but the structure is identical, and so is the structure's weakness: she cannot write the thousands digit until she has finished the hundreds, because she does not yet know whether a one is coming. Her addition takes as long as the longest chain of carries, and so does the chip's.

That weakness is worth measuring. In a ripple-carry adder, the carry-out of column 31 may depend on the carry-in of column 0: add 1 to a number consisting of thirty-two ones, and the carry ripples all the way across. If each full adder takes two gate delays to pass its carry, a 32-bit addition takes about sixty-four gate delays in the worst case, and a 64-bit one twice that. At a clock of 3 GHz, which we shall understand in Letter 11, a cycle is 333 picoseconds, and a gate delay in a modern process is perhaps 10 to 20 picoseconds; sixty-four of them do not fit. The ripple-carry adder is the one every student builds first and the one no fast processor uses.

The escape is to look ahead, and the market woman knows this too. An experienced trader does not wait for each column to finish before thinking about the next. Glancing at the two digits in a column, she can tell at once whether that column will certainly produce a carry (both digits large: 7 and 8, say, which sum past ten regardless of what comes in), certainly will not (1 and 2), or will pass along whatever carry arrives (4 and 5, which make nine, so a carry in becomes a carry out). Call these generate, kill and propagate. The chip computes, for every column at once and in one gate delay, whether it generates or propagates: generate is A AND B, propagate is A XOR B. Then the carry into any column is a fixed Boolean expression of the generates and propagates of the columns to its right, which can be evaluated in parallel by a tree of gates. A carry-lookahead adder computes all carries in a time that grows with the logarithm of the width rather than the width itself: a 64-bit addition in perhaps a dozen gate delays rather than a hundred and twenty-eight. The price is more gates, often two or three times as many, and chip designers pay it gladly, because in a processor the adder is on the path that sets the speed of everything.

The implication reaches past addition. Subtraction is addition of a negated number, and in the two's complement notation every processor uses, negating is inverting every bit and adding one, so the same adder subtracts. Multiplication is a shifted sum of partial products, an array of adders. Comparison is a subtraction whose result is discarded except for its sign. Address calculation, loop counting, the increment of the program counter that fetches the next instruction: all adders. When Letter 12 opens the arithmetic logic unit, you will find that it is largely this circuit, dressed in a few multiplexers.

I find something quietly magnificent in the fact that the fastest adders in the world and the trader at Balogun run the same algorithm, and that the trick which lets a processor add in a dozen gate delays, looking at every column at once and asking only whether it will generate or pass, is the trick a good trader learns without being taught. The carry is a small thing, one bit, the humblest message one column can send to the next; and the discovery that this message can be predicted rather than awaited is the difference between a machine that computes and one that merely counts.

```rust-exercise
//! task: The trader at Balogun adds columns, not numbers, and the only thing that passes between columns is the carry. Write `ripple_add`, which takes two numbers as digits in any base, least significant digit first, and returns the sum's digits (one longer, for the final carry) together with how many times she had to murmur "and one to carry". The same function must serve her base ten and the chip's base two.
//! expect: 4750 + 2380 = 7130, and one to carry 2 times
//! expect: 1011 + 0110 = 10001, and one to carry 3 times
//! expect: 11111111 + 00000001 = 100000000, and one to carry 8 times
//! hint: Walk the columns from the right with one `carry` variable: each column's total is a + b + carry, the digit written is that total modulo the base, and the new carry is the total divided by the base.
fn ripple_add(a: &[u8], b: &[u8], base: u8) -> (Vec<u8>, u32) {
    todo!("one full adder per column, the carry on a wire between them")
}

fn digits(s: &str) -> Vec<u8> {
    s.bytes().rev().map(|c| c - b'0').collect()
}

fn show(d: &[u8]) -> String {
    let s: String = d.iter().rev().map(|x| (b'0' + x) as char).collect();
    let t = s.trim_start_matches('0');
    if t.is_empty() { "0".to_string() } else { t.to_string() }
}

fn main() {
    for (a, b, base) in [("4750", "2380", 10), ("1011", "0110", 2), ("11111111", "00000001", 2)] {
        let (sum, carries) = ripple_add(&digits(a), &digits(b), base);
        println!("{} + {} = {}, and one to carry {} times", a, b, show(&sum), carries);
    }
}
```

```rust-solution
fn ripple_add(a: &[u8], b: &[u8], base: u8) -> (Vec<u8>, u32) {
    let (mut out, mut carry, mut carries) = (Vec::new(), 0u8, 0u32);
    for i in 0..a.len().max(b.len()) {
        let total = a.get(i).copied().unwrap_or(0) + b.get(i).copied().unwrap_or(0) + carry;
        out.push(total % base);
        carry = total / base;
        if carry > 0 { carries += 1; }
    }
    out.push(carry);
    (out, carries)
}
fn digits(s: &str) -> Vec<u8> { s.bytes().rev().map(|c| c - b'0').collect() }
fn show(d: &[u8]) -> String {
    let s: String = d.iter().rev().map(|x| (b'0' + x) as char).collect();
    let t = s.trim_start_matches('0');
    if t.is_empty() { "0".to_string() } else { t.to_string() }
}
fn main() {
    for (a, b, base) in [("4750", "2380", 10), ("1011", "0110", 2), ("11111111", "00000001", 2)] {
        let (sum, carries) = ripple_add(&digits(a), &digits(b), base);
        println!("{} + {} = {}, and one to carry {} times", a, b, show(&sum), carries);
    }
}
```

### Letter 10: On Memory Cells and the Two Who Hold Each Other Up

Dear Reader,

Every circuit so far has been forgetful. Give a NAND gate new inputs and its old output is gone; the adder knows nothing of the sum it produced a nanosecond ago. Yet a computer must hold things: the number being added, the instruction being executed, the photograph you took last year. In this letter we discover how a circuit remembers, and we find that there are two ways to do it, one steadfast and expensive, the other cheap and leaky, and that every computer uses both for reasons that follow directly from how they are built.

Begin with two inverters and connect them in a ring: the output of the first feeds the input of the second, and the output of the second feeds back to the input of the first. Call the first output Q. Suppose Q is high. Then the second inverter receives high and outputs low; the first inverter receives low and outputs high, which is Q, and we are back where we began. The state is consistent and it sustains itself. Now suppose instead Q is low: the second outputs high, the first outputs low, again consistent. The ring has two stable states and no tendency to leave either, and so long as power is supplied it will hold whichever it is in indefinitely. This is a bistable element, the latch, and it is memory in its most elementary form: one bit, held not by anything static but by two active devices each insisting on the other.

To be useful the ring needs a way in. Add two more transistors, one on each side, controlled by a shared wire called the word line, that connect the two internal nodes to a pair of external wires called the bit lines. To read, raise the word line and the cell's nodes drive the bit lines, revealing which state it holds; to write, drive the bit lines hard from outside, raise the word line, and overpower the ring into the state you want, where it then holds on its own. The ring took four transistors, two per inverter; the two access transistors make six. This six-transistor cell is static RAM, SRAM, and it is what fills the caches at the heart of every processor.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<polygon points="200,80 200,140 260,110" fill="none" stroke="#8fb8de" stroke-width="2"/>
<polygon points="360,170 360,110 300,140" fill="none" stroke="#8fb8de" stroke-width="2"/>
<circle cx="265" cy="110" r="5" fill="none" stroke="#8fb8de" stroke-width="2"/>
<circle cx="295" cy="140" r="5" fill="none" stroke="#8fb8de" stroke-width="2"/>
<g stroke="#9e9684" stroke-width="2" fill="none">
<path d="M270,110 L380,110 L380,80 L170,80 L170,110 L200,110"/>
<path d="M290,140 L180,140 L180,170 L390,170 L390,140 L360,140"/>
</g>
<text x="385" y="104" fill="#48a6a6">Q</text><text x="160" y="186" fill="#48a6a6">Q̄</text>
<rect x="95" y="100" width="40" height="30" fill="none" stroke="#c9a96e" stroke-width="2"/><text x="115" y="121" text-anchor="middle" fill="#c9a96e" font-size="11">pass</text>
<rect x="425" y="100" width="40" height="30" fill="none" stroke="#c9a96e" stroke-width="2"/><text x="445" y="121" text-anchor="middle" fill="#c9a96e" font-size="11">pass</text>
<g stroke="#9e9684" stroke-width="2"><line x1="135" y1="115" x2="170" y2="115"/><line x1="170" y1="115" x2="170" y2="110"/><line x1="390" y1="115" x2="425" y2="115"/><line x1="390" y1="115" x2="390" y2="110"/>
<line x1="60" y1="40" x2="60" y2="220"/><line x1="500" y1="40" x2="500" y2="220"/><line x1="60" y1="115" x2="95" y2="115"/><line x1="465" y1="115" x2="500" y2="115"/>
<line x1="40" y1="60" x2="520" y2="60" stroke="#c9a96e"/><line x1="115" y1="60" x2="115" y2="100" stroke="#c9a96e"/><line x1="445" y1="60" x2="445" y2="100" stroke="#c9a96e"/></g>
<text x="40" y="34" fill="#9e9684">bit line</text><text x="470" y="34" fill="#9e9684">bit line</text>
<text x="240" y="54" fill="#c9a96e">word line</text>
<text x="280" y="215" text-anchor="middle" fill="#9e9684">two inverters in a ring hold the bit; two pass transistors let it be read or overwritten</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The six-transistor SRAM cell. The ring remembers; the word line opens the door; the bit lines read or write.</figcaption>
</figure>

Here is the isomorphism. Consider two people standing back to back, each leaning on the other, as children do in a game and as two tired traders do at the end of a day at Kejetia in Kumasi. Neither could stand at that angle alone; each is held up only because the other is pushing back. Yet the pair is perfectly stable, and will stay so without effort for as long as both keep leaning. There is nothing holding them but each other. The latch is exactly this: inverter one holds Q high only because inverter two holds its own output low, and inverter two holds low only because Q is high. Remove either and the other falls. The state is not stored in any place; it is stored in a relation, a mutual insistence, and the proverb of this continent that the right hand washes the left and the left washes the right is a statement about memory circuits as much as about people. It has one consequence the leaning pair also shows: they hold each other up only while they both have the strength to lean. Cut the power and both inverters go slack; SRAM forgets the instant the supply is gone. It is memory by continuous effort.

Six transistors for one bit is a high price. A processor's cache of some tens of megabytes is several hundred million bits and costs billions of transistors, and that is as far as anyone can afford to go. For the thousands of megabytes of a computer's main memory, a different cell was found, and it holds a bit with one transistor and one capacitor. The capacitor, a tiny trench or pillar of metal and insulator a few tens of femtofarads in size, stores the bit as a charge: full means one, empty means zero. The transistor is the door: raise its word line and the capacitor is connected to the bit line, to be read or written; lower it and the charge is sealed in. This is dynamic RAM, DRAM, and its cell is roughly a sixth the area of SRAM's, which is why main memory is DRAM and why a phone can hold eight or twelve gigabytes of it.

But the door does not seal. The transistor, as we learned in Letter 7, is never perfectly off, and the charge leaks away through it and through the capacitor's own insulator, so that within a few hundredths of a second a stored one has faded to something indistinguishable from zero. The remedy is to read every cell before that happens and write back what it held, restoring the charge; this is refresh, and the standard requires that every row of a DRAM be refreshed at least every 64 milliseconds. A memory chip spends a few percent of its time doing nothing but remembering what it already knew. And reading is destructive: connecting the tiny capacitor to the much larger bit line shares the charge out and dilutes it, so a sense amplifier must detect which way the bit line twitched and then write the value back. DRAM is memory by repeated rescue.

The second isomorphism is the calabash. In a compound without piped water a calabash of drinking water stands in the shade, and if it is of old or porous gourd, it seeps; left alone it will be empty by evening. So someone refills it on a schedule, from the well or the tank, whether or not anyone has drunk from it, and the household's water is secure not because the vessel holds but because the refilling is reliable. The charge on a DRAM capacitor is the water, the leaking transistor and dielectric are the pores, and refresh is the person with the bucket who comes every 64 milliseconds. Both systems have traded a good vessel for a cheap one plus a routine, and both are sound so long as the routine never lapses. Cut the power to a DRAM and the refill stops; within a tenth of a second the water is gone.

Now you can see why a computer is built as it is. SRAM is fast, since the ring drives its output actively and a read takes a nanosecond or less, and it is stable, needing no refresh; but it is large and hungry, so there is little of it, and it is placed closest to the arithmetic, where speed is worth any price. DRAM is dense and cheap, so there is a great deal of it, but it is slower, tens of nanoseconds to open a row and sense it, and it needs its constant attendance, so it sits a little farther off and holds the bulk. The hierarchy of registers, cache and main memory that Letter 28 will explore in detail is not a design choice so much as a consequence of there being exactly these two ways to hold a bit in silicon: a pair who hold each other up, or a vessel that must be refilled.

It is worth pausing on how memory turned out to be made. Not a mark in a substance, as writing is, nor a groove in a disc, but a standing relation between two active parts, or a charge held against its own leaking by faithful routine. The two who lean and the calabash refilled: one is memory as mutual commitment, the other as maintenance, and together they hold every photograph, every balance and every sentence in the digital world. The engineers who found them were not looking for a picture of how communities and households keep what they have. They were looking for a bit that stayed. But the structures were the same, because there are only so many ways for anything to persist.

```rust-exercise
//! task: Two ways to hold a bit. Write `latch`, two inverters in a ring: each cycle the second inverts Q and the first inverts that, and the bit must come back unchanged however many cycles pass. Then write `calabash`, the DRAM cell: a charge starting at 100 percent that seeps 1 percent every millisecond, refilled to 100 at every multiple of the refresh period if there is one; return how many refills were made and the charge left after the given milliseconds.
//! expect: Two who lean: write 1, hold 1000 cycles, still 1
//! expect: Calabash refilled every 64 ms: 3 refills, 92% full after 200 ms, reads 1
//! expect: Calabash never refilled: 0 refills, 0% full after 200 ms, reads 0
//! hint: The ring is `!(!q)` repeated; the calabash is a loop over each millisecond that first leaks (never below zero) and then, if the millisecond is a multiple of the period, refills and counts.
fn latch(q: bool, cycles: u32) -> bool {
    todo!("inverter feeding inverter, round and round")
}

fn calabash(ms: u32, refresh_every: Option<u32>) -> (u32, u32) {
    todo!("(refills, percent of charge left)")
}

fn main() {
    let q = latch(true, 1000);
    println!("Two who lean: write 1, hold 1000 cycles, still {}", q as u8);
    for (label, period) in [("refilled every 64 ms", Some(64)), ("never refilled", None)] {
        let (refills, charge) = calabash(200, period);
        let reads = if charge > 50 { 1 } else { 0 };
        println!("Calabash {}: {} refills, {}% full after 200 ms, reads {}", label, refills, charge, reads);
    }
}
```

```rust-solution
fn latch(q: bool, cycles: u32) -> bool {
    let mut q = q;
    for _ in 0..cycles { let qbar = !q; q = !qbar; }
    q
}
fn calabash(ms: u32, refresh_every: Option<u32>) -> (u32, u32) {
    let (mut charge, mut refills) = (100u32, 0u32);
    for t in 1..=ms {
        charge = charge.saturating_sub(1);
        if let Some(p) = refresh_every { if t % p == 0 { charge = 100; refills += 1; } }
    }
    (refills, charge)
}
fn main() {
    let q = latch(true, 1000);
    println!("Two who lean: write 1, hold 1000 cycles, still {}", q as u8);
    for (label, period) in [("refilled every 64 ms", Some(64)), ("never refilled", None)] {
        let (refills, charge) = calabash(200, period);
        let reads = if charge > 50 { 1 } else { 0 };
        println!("Calabash {}: {} refills, {}% full after 200 ms, reads {}", label, refills, charge, reads);
    }
}
```

### Letter 11: On the Clock and the Drum That Keeps the Village in Step

Dear Reader,

We have gates that compute and cells that remember, and if you simply wired them together you would have a machine that computes wrongly. The reason is time. A signal does not pass through a gate instantly; it takes picoseconds, and different paths take different numbers of them, so that the outputs of a circuit do not all arrive together but straggle in, and for a while after the inputs change the outputs are a mixture of new values and old. This letter is about the discipline that makes such a machine trustworthy, and it is a discipline every drummer knows.

Consider the adder of Letter 9. Change its inputs, and the sum bits begin to settle, but the low bits settle first and the high bits last, as the carry ripples across. Between the first change and the last the output is a number that is neither the old sum nor the new one but a passing fiction. If a memory cell copied the output during that window, it would record the fiction. The whole problem of digital design can be stated in one sentence: never look at a signal until it has finished changing. The solution has two parts. First, place a memory element, a register, at the output of every block of logic and at its input, so that logic always reads from a register and writes to a register. Second, give every register in the machine one shared signal, the clock, and let registers copy their input only at the instant the clock rises. Between rising edges, the registers hold still; the logic between them reads fixed inputs, works through its fictions, and settles; then the edge comes, every register captures the settled value at once, and the next cycle begins.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<polyline points="40,80 120,80 120,40 200,40 200,80 280,80 280,40 360,40 360,80 440,80 440,40 520,40" fill="none" stroke="#c9a96e" stroke-width="2"/>
<text x="8" y="64" fill="#c9a96e">clock</text>
<line x1="120" y1="30" x2="120" y2="200" stroke="#c9a96e" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="280" y1="30" x2="280" y2="200" stroke="#c9a96e" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="440" y1="30" x2="440" y2="200" stroke="#c9a96e" stroke-width="1" stroke-dasharray="3 3"/>
<polyline points="40,150 130,150 130,120 150,150 165,120 190,120 190,150 215,150 215,120 440,120 440,150 520,150" fill="none" stroke="#48a6a6" stroke-width="2"/>
<text x="8" y="134" fill="#48a6a6">data</text>
<text x="170" y="175" text-anchor="middle" fill="#cd5c5c">settling</text>
<line x1="130" y1="185" x2="215" y2="185" stroke="#cd5c5c" stroke-width="2"/>
<text x="330" y="175" text-anchor="middle" fill="#9e9684">stable before the edge</text>
<line x1="215" y1="185" x2="440" y2="185" stroke="#9e9684" stroke-width="2"/>
<polygon points="120,32 115,42 125,42" fill="#c9a96e"/><polygon points="280,32 275,42 285,42" fill="#c9a96e"/><polygon points="440,32 435,42 445,42" fill="#c9a96e"/>
<text x="280" y="215" text-anchor="middle" fill="#9e9684">one period, 333 ps at 3 GHz: the logic must finish its settling before the next edge</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Between edges the data may thrash; it is never read then. At the edge it must be still, and it is captured everywhere at once.</figcaption>
</figure>

Two rules make this safe, and they have names. The setup time is the small interval before the edge during which the input to a register must already be stable, so that the capturing circuit has something definite to catch; in a modern process it is a few tens of picoseconds. The hold time is the small interval after the edge during which the input must not yet change, so that the register is not disturbed while it closes; it too is tens of picoseconds or less. Between them they define the one moment in the cycle at which the truth is taken, and they turn a continuous, messy, analogue flow of voltages into a sequence of clean discrete states. Everything you have ever heard about computers being made of ones and zeros is true only at the clock edge. Between edges, they are made of settling.

Now the number. A processor advertised at 3 GHz has a clock that rises three billion times a second, so one period is a third of a nanosecond, 333 picoseconds. In that time light in vacuum travels about ten centimetres, and a signal on a chip's wires considerably less. Every block of logic between two registers must take its inputs, work through all its gate delays and all its wire delays, and present a settled output within that period less the setup time, less a margin for the clock not arriving everywhere at exactly the same instant. The slowest such path in the whole chip is called the critical path, and it sets the clock: the period can be no shorter than the critical path's delay, or the registers at its end will capture a fiction. A chip with a hundred million paths is only as fast as its slowest one. Designers find that path, split it with an extra register so that its work spans two cycles, which is the beginning of the pipeline we meet in Letter 27, and then find the new slowest path, and so on until the period they want is met.

Here is the isomorphism. In an Ewe or Yoruba drumming ensemble, or at any festival on this continent where many dance together, there is a master drum, and the dancers do not watch each other; they listen to the drum. Each dancer's step between beats is her own, improvised, fast or slow, settling where it will; but on the beat every foot lands, and the whole line is, for an instant, in a definite and identical configuration. Nobody judges the dance between beats, when feet are in the air and bodies in transition. It is judged on the beat. And the drummer, if he is wise, sets his tempo not by the quickest dancer but by the slowest: the beat can come no faster than the slowest dancer can complete her step and plant her foot, or she will be caught mid-air and the line will break. The clock is the master drum, the registers are the planted feet, the logic is the step in the air, and the critical path is the slowest dancer. Synchronous design is the drummer's discipline: a shared beat, a definite state at each beat, freedom between beats, and a tempo bounded by whoever has the longest step.

The drum carries a cost that the chip also pays. The beat must reach every dancer at the same time, and on a large field the far dancers hear it a fraction late. On a chip, the clock must reach perhaps a billion registers spread over a square or two of centimetres, and it is distributed through a tree of wires and buffers designed so that every branch is the same length, so that the edge arrives everywhere within a few picoseconds; the difference that remains is called skew and it eats into the period. And the tree is never still: the clock wire toggles every cycle, by definition, so the α of Letter 7 is one for it, and in many processors the clock network alone burns a quarter or more of the chip's power. That is the price of keeping a billion elements in step, and it is why designers silence the drum in regions that have nothing to do, which is the clock gating we met before.

Why not do without a clock and let each part proceed when it is ready, as a conversation does? It can be done; it is called asynchronous design, and it has been built and works. But it requires every block to signal its own completion, and every receiver to wait for that signal, and it makes the correctness of the whole depend on the timing relationships of every pair of parts, which are very hard to verify for a billion parts. The clock buys, at the cost of some power and some speed, the right to reason about the machine one cycle at a time: at edge n the state is this, so at edge n+1 the state will be that, and no fact about picoseconds enters the argument. Nearly every chip in the world pays for that right.

The implication for the reader who would build is that the clock frequency, the number on the box, is not a measure of how fast the transistors are. The transistors switch in picoseconds, far faster than the clock. The clock is a measure of how much work the designer managed to fit between two registers, and the race to 3 and 4 and 5 gigahertz was a race to shorten the longest path, until, as Letter 32 will show, the power of toggling so many things so often became more than any cooling could carry away, and the race turned elsewhere.

I find the drum a thing of beauty in itself. Three billion times a second, a single signal rises across a landscape of a billion switches, and at each rising everything that was in flux becomes, for a few picoseconds, exact; and from those exact instants, strung together, we build the fiction that a computer moves cleanly from state to state. It does not. It thrashes and settles and thrashes again, and what makes it a computer is only that it is never asked a question except on the beat. The drummer at the festival knows this: the dance is not in the feet but in the agreement about when the feet count.

```rust-exercise
//! task: The master drum sets its tempo by the slowest dancer. Write `path_delay`, the picoseconds a signal needs to cross a path given the delays of its gates in turn, and `clock_ghz`, the fastest beat a period in picoseconds allows; the period of any path is its delay plus the 30 ps of setup time and 20 ps of skew that the letter describes. The program then finds the critical path and shows what splitting it buys.
//! expect: ripple carry: 384 ps
//! expect: lookahead: 180 ps
//! expect: decoder: 80 ps
//! expect: critical path: ripple carry, period 434 ps, clock 2.3 GHz
//! expect: after splitting it: lookahead, period 230 ps, clock 4.3 GHz
//! hint: Gates in series add their delays; and a frequency is one over a period, so a period in picoseconds gives 1000 / T gigahertz.
fn path_delay(gates: &[u32]) -> u32 {
    todo!("the sum of the gate delays along the path")
}

fn clock_ghz(period_ps: u32) -> f64 {
    todo!("one over the period, in GHz")
}

const SETUP_PS: u32 = 30;
const SKEW_PS: u32 = 20;

fn slowest<'a>(paths: &'a [(&'a str, Vec<u32>)]) -> &'a (&'a str, Vec<u32>) {
    paths.iter().max_by_key(|(_, g)| path_delay(g)).unwrap()
}

fn main() {
    let paths: Vec<(&str, Vec<u32>)> = vec![
        ("ripple carry", vec![12; 32]),
        ("lookahead", vec![15; 12]),
        ("decoder", vec![15, 15, 12, 18, 20]),
    ];
    for (name, gates) in &paths {
        println!("{}: {} ps", name, path_delay(gates));
    }
    let (name, gates) = slowest(&paths);
    let period = path_delay(gates) + SETUP_PS + SKEW_PS;
    println!("critical path: {}, period {} ps, clock {:.1} GHz", name, period, clock_ghz(period));
    let (name, gates) = slowest(&paths[1..]);
    let period = path_delay(gates) + SETUP_PS + SKEW_PS;
    println!("after splitting it: {}, period {} ps, clock {:.1} GHz", name, period, clock_ghz(period));
}
```

```rust-solution
fn path_delay(gates: &[u32]) -> u32 { gates.iter().sum() }
fn clock_ghz(period_ps: u32) -> f64 { 1000.0 / period_ps as f64 }
const SETUP_PS: u32 = 30;
const SKEW_PS: u32 = 20;

fn slowest<'a>(paths: &'a [(&'a str, Vec<u32>)]) -> &'a (&'a str, Vec<u32>) {
    paths.iter().max_by_key(|(_, g)| path_delay(g)).unwrap()
}
fn main() {
    let paths: Vec<(&str, Vec<u32>)> = vec![("ripple carry", vec![12; 32]), ("lookahead", vec![15; 12]), ("decoder", vec![15, 15, 12, 18, 20])];
    for (name, gates) in &paths { println!("{}: {} ps", name, path_delay(gates)); }
    let (name, gates) = slowest(&paths);
    let period = path_delay(gates) + SETUP_PS + SKEW_PS;
    println!("critical path: {}, period {} ps, clock {:.1} GHz", name, period, clock_ghz(period));
    let (name, gates) = slowest(&paths[1..]);
    let period = path_delay(gates) + SETUP_PS + SKEW_PS;
    println!("after splitting it: {}, period {} ps, clock {:.1} GHz", name, period, clock_ghz(period));
}
```

### Letter 12: On the Datapath and the Control Unit

Dear Reader,

We are ready to assemble a machine. We have registers that hold, an adder that computes, and a clock that tells them when to act. In this letter we arrange them into the two halves of every processor ever built, the datapath and the control unit, and we follow a single instruction through the hardware from the moment it is fetched to the moment its result is stored. When you have done this once, you will never again see a processor as a mystery.

The datapath is the plumbing: the set of places data can be and the channels along which it can move. In its simplest form it holds a register file, a small bank of fast registers, thirty-two of them in most modern designs, each sixty-four bits wide, each built from the SRAM cells of Letter 10; an arithmetic logic unit, the ALU, which is the adder of Letter 9 together with a few other operations, AND, OR, XOR, shift, compare, selected by a few control bits; and buses, wide bundles of wires, that carry a value from a register to the ALU and from the ALU back to a register. Add a program counter, a register that holds the address of the next instruction, and an instruction register that holds the instruction just fetched from memory, and a path to memory for loads and stores. That is the whole datapath: perhaps a dozen kinds of component, each of which you could now build from gates.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<rect x="40" y="90" width="130" height="80" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="105" y="125" text-anchor="middle" fill="#8fb8de">register file</text><text x="105" y="145" text-anchor="middle" fill="#9e9684" font-size="11">32 × 64 bits</text>
<polygon points="240,80 240,180 320,150 320,110" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="275" y="135" text-anchor="middle" fill="#8fb8de">ALU</text>
<rect x="400" y="90" width="120" height="80" fill="none" stroke="#8fb8de" stroke-width="2"/><text x="460" y="135" text-anchor="middle" fill="#8fb8de">memory</text>
<g stroke="#48a6a6" stroke-width="2" fill="none">
<path d="M170,105 L240,105"/><path d="M170,155 L240,155"/>
<path d="M320,130 L400,130"/>
<path d="M360,130 L360,215 L105,215 L105,170"/>
</g>
<polygon points="105,170 100,180 110,180" fill="#48a6a6"/>
<text x="200" y="100" fill="#48a6a6" font-size="11">A</text><text x="200" y="170" fill="#48a6a6" font-size="11">B</text>
<text x="230" y="230" fill="#48a6a6" font-size="11">result written back</text>
<rect x="190" y="20" width="180" height="36" fill="none" stroke="#c9a96e" stroke-width="2"/><text x="280" y="43" text-anchor="middle" fill="#c9a96e">control unit</text>
<g stroke="#c9a96e" stroke-width="2" stroke-dasharray="4 3"><line x1="200" y1="56" x2="105" y2="90"/><line x1="280" y1="56" x2="280" y2="80"/><line x1="360" y1="56" x2="460" y2="90"/></g>
<text x="60" y="78" fill="#c9a96e" font-size="11">which registers</text><text x="300" y="72" fill="#c9a96e" font-size="11">which operation</text><text x="470" y="78" fill="#c9a96e" font-size="11">read or write</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Solid: the datapath, where values flow. Dashed: the control signals that decide, each cycle, which paths are open.</figcaption>
</figure>

What the datapath lacks is any idea of what to do. Its components can perform many actions, and the buses can connect many sources to many destinations, and at each clock edge something must decide: which two registers shall be read, which operation the ALU shall perform, whether the result shall go back to a register or out to memory, and what the program counter shall become. Those decisions are carried on a few dozen wires called control signals, and the circuit that drives them is the control unit. It reads the instruction in the instruction register, a pattern of thirty-two bits, and from those bits computes the control signals for this cycle. It is itself only logic, gates of the kind we have built, but its output is not data; it is the configuration of the datapath.

Let us trace one instruction. Suppose the register file holds, in register 2, the number 4,750 and, in register 3, the number 2,380, and the next instruction, written in the assembly language of a RISC-V processor, is `add x1, x2, x3`: add the contents of registers 2 and 3 and put the sum in register 1. At the first clock edge, the program counter's value is placed on the address bus to memory, and memory returns the thirty-two bits of the instruction, which are captured in the instruction register; meanwhile the program counter is fed through an adder with the constant 4 and captures the address of the following instruction. At the second edge, the control unit has decoded the bits: a field of seven says this is a register-to-register operation, a field of three and another of seven say the operation is add, and three fields of five name registers 1, 2 and 3. The control unit raises the signals that select registers 2 and 3 for reading, and their values, 4,750 and 2,380, appear on the two buses into the ALU. At the third edge, the ALU, told by its control bits to add, has settled on 7,130, exactly as the trader at Balogun would, and the result bus carries it back to the register file, where the control signals have selected register 1 for writing; the edge captures it. Three steps, fetch, decode and execute with write-back, and the instruction is done. A processor is this, repeated forever, three billion times a second.

Here is the isomorphism. In Sudan, between the Blue Nile and the White, lies the Gezira Scheme, one of the largest irrigated farms in the world, nearly a century old, where water drawn from the Sennar Dam flows by gravity through a tree of canals, from the main canal to the majors to the minors to the field channels, and reaches each field only when its gate is opened. The canals are the datapath. The water does not decide where to go; it goes wherever the open gates let it, and all the canals are capable of carrying water to all the fields. The gates are the control signals. And the gatekeeper, working from a schedule that says which fields receive water on which day, is the control unit: he reads the schedule, which is the instruction, and sets the gates, and the water does the rest. Notice how the roles divide. The gatekeeper never touches the water; the water never reads the schedule. One side is all capability and no intention; the other is all intention and no capacity to carry anything. A processor divides itself the same way, and for the same reason: a system in which the thing that flows also decided where to flow would be impossible to reason about, and a canal that opened its own gates would flood.

There is a subtlety worth drawing out. In the simplest processors, the control unit's logic is a direct function of the instruction bits: these seven bits mean add, so this wire goes high. But the instructions of some machines are so varied that a single instruction must drive the datapath through several different configurations in sequence, and the control unit becomes a small machine of its own, with a memory holding, for each instruction, the sequence of control patterns it requires. That memory is called microcode, and we shall meet it in the next letter, because it is where the boundary between hardware and software becomes a matter of definition. The gatekeeper of Gezira, too, may hold a card that says, for the instruction irrigate block 7, first open this major, then this minor, then these three field gates, and close them in reverse. The card is microcode. The gates are still the only thing the water obeys.

The implication is that there are only two kinds of thing on a processor's floor plan, and you can learn to see them. Wide regular structures, repeated cell after cell, are datapath: register files, adders, multipliers, the buses between them. Irregular tangles of small gates are control. In a photograph of a chip, the datapath is the part that looks like a woven cloth and the control is the part that looks like a city. When Letter 27 pipelines the three steps so that a new instruction is fetched every cycle while the previous one decodes and the one before executes, the datapath grows registers between the stages and the control grows the logic to manage their interplay, but the division never blurs. Water and gatekeeper, from the first processor to the GPU.

I find a particular pleasure in the fact that a thinking machine, when you open it, divides into something that can do everything and knows nothing, and something that knows what to do and can do nothing. Neither half is intelligent. The datapath is canals; the control unit is a man with a schedule. And yet, together, driven by the drum, they fetch, decode and execute without rest, and from `add x1, x2, x3` three billion times a second comes every ledger, every image and every sentence the machine has ever produced. The farmers of Gezira built their half of this a century ago, in earth and concrete and a schedule on a card. The engineers built the other half in silicon. They are the same design.

```rust-exercise
//! task: The canals of Gezira are the datapath; the gatekeeper with his schedule is the control unit. The `Cpu` below is the canals: an accumulator, a program counter that advances by 4, and four registers, with x2 holding 4,750 and x3 holding 2,380. Write `control`, the gatekeeper: a `match` on the instruction that opens the right gates, loading a register into the accumulator, adding one to it, storing it back, or halting, and reports whether the machine should go on.
//! expect: pc 0 LOAD x2: acc 4750, x1 0
//! expect: pc 4 ADD x3: acc 7130, x1 0
//! expect: pc 8 STORE x1: acc 7130, x1 7130
//! expect: pc 12 HALT: acc 7130, x1 7130
//! expect: 3 instructions executed, x1 holds 7130
//! hint: Every arm of the match is one configuration of the gates: which register is read, whether the adder is in the path, where the result is written; and every arm but HALT lets the program counter take its next step.
struct Cpu {
    acc: u32,
    pc: u32,
    regs: [u32; 4],
}

enum Instr {
    Load(usize),
    Add(usize),
    Store(usize),
    Halt,
}

fn control(cpu: &mut Cpu, instr: &Instr) -> bool {
    todo!("set the gates; return false only on Halt")
}

fn name(instr: &Instr) -> String {
    match instr {
        Instr::Load(r) => format!("LOAD x{}", r),
        Instr::Add(r) => format!("ADD x{}", r),
        Instr::Store(r) => format!("STORE x{}", r),
        Instr::Halt => "HALT".to_string(),
    }
}

fn main() {
    let program = [Instr::Load(2), Instr::Add(3), Instr::Store(1), Instr::Halt];
    let mut cpu = Cpu { acc: 0, pc: 0, regs: [0, 0, 4750, 2380] };
    let mut executed = 0;
    loop {
        let instr = &program[(cpu.pc / 4) as usize];
        let pc = cpu.pc;
        let running = control(&mut cpu, instr);
        println!("pc {} {}: acc {}, x1 {}", pc, name(instr), cpu.acc, cpu.regs[1]);
        if !running { break; }
        executed += 1;
    }
    println!("{} instructions executed, x1 holds {}", executed, cpu.regs[1]);
}
```

```rust-solution
struct Cpu { acc: u32, pc: u32, regs: [u32; 4] }
enum Instr { Load(usize), Add(usize), Store(usize), Halt }
fn control(cpu: &mut Cpu, instr: &Instr) -> bool {
    match instr {
        Instr::Load(r) => cpu.acc = cpu.regs[*r],
        Instr::Add(r) => cpu.acc += cpu.regs[*r],
        Instr::Store(r) => cpu.regs[*r] = cpu.acc,
        Instr::Halt => return false,
    }
    cpu.pc += 4;
    true
}
fn name(instr: &Instr) -> String {
    match instr {
        Instr::Load(r) => format!("LOAD x{}", r),
        Instr::Add(r) => format!("ADD x{}", r),
        Instr::Store(r) => format!("STORE x{}", r),
        Instr::Halt => "HALT".to_string(),
    }
}
fn main() {
    let program = [Instr::Load(2), Instr::Add(3), Instr::Store(1), Instr::Halt];
    let mut cpu = Cpu { acc: 0, pc: 0, regs: [0, 0, 4750, 2380] };
    let mut executed = 0;
    loop {
        let instr = &program[(cpu.pc / 4) as usize];
        let pc = cpu.pc;
        let running = control(&mut cpu, instr);
        println!("pc {} {}: acc {}, x1 {}", pc, name(instr), cpu.acc, cpu.regs[1]);
        if !running { break; }
        executed += 1;
    }
    println!("{} instructions executed, x1 holds {}", executed, cpu.regs[1]);
}
```

### Letter 13: On the Instruction Set and the Treaty Between Hardware and Software

Dear Reader,

In the last letter the control unit read thirty-two bits and knew that they meant add register 2 to register 3 and keep the result in register 1. I did not ask how it knew. The answer is a document, and the document is the most consequential object in computing that is not made of matter. It is called the instruction set architecture, the ISA, and it is the treaty that lets a program written anywhere run on a chip made anywhere, provided both signed.

An ISA specifies everything a program may assume about the machine and nothing about how the machine achieves it. It names the registers: in RISC-V, thirty-two of them, x0 to x31, with x0 fixed at zero. It lists the instructions and gives each its exact encoding: which bits name the operation, which name the registers, where an immediate constant is stored and how its bits are arranged. It defines what each instruction does to the registers, to memory and to the program counter, down to the behaviour on overflow and the ordering of memory accesses. It says how an exception is reported and how a system call is made. It says, in short, what the control unit must make the datapath do in response to every bit pattern that can be fetched. A compiler writer reads the document and produces a compiler; a hardware designer reads the same document and produces a chip; and the two never meet, yet the program runs, because both honoured the same text.

Here is the point that unlocks the industry. The ISA is a contract about behaviour, not about construction. Two chips that implement the same ISA may be built as differently as a bicycle and a lorry. One may have the three-step datapath of the last letter; another may fetch four instructions at once, reorder them, execute them on six ALUs in parallel and retire them in order, as Letter 30 will describe; a third may translate each instruction on the fly into a sequence of simpler internal operations, which is the microcode we glimpsed, so that the real datapath never sees the ISA's instructions at all. All three run the same binary program and give the same results. Everything beneath the treaty is called the microarchitecture, and it is where the engineers compete; the treaty itself is what they hold in common. An Intel and an AMD processor share the x86 ISA and differ in nearly every transistor; an iPhone and a Tecno share the ARM ISA and were designed by companies that have never exchanged a drawing.

Three treaties govern most of the world. The oldest, x86, descends from Intel's 8086 of 1978 and has been extended for nearly fifty years without ever removing an instruction, so that a modern x86 chip still executes code written for a machine with twenty-nine thousand transistors; it has well over a thousand instructions, some of enormous complexity, and every x86 processor today translates them in hardware into simpler micro-operations before executing anything. It rules the laptop and the server. The second, ARM, was designed at a small British company in 1985 on the opposite principle, a reduced set of simple, regular, fixed-length instructions that a modest control unit can decode directly; it was cheap in transistors and therefore in power, and so it came to rule the phone, where every milliwatt is battery. ARM does not make chips. It licenses the treaty and designs for implementing it, and Apple, Qualcomm, Samsung, MediaTek and Unisoc, whose processors sit inside the Tecnos and Infinixes sold from Lagos to Nairobi, pay for the right to build to it. Your phone is ARM because ARM's instructions cost less energy to decode; your laptop may be either, and since 2020 even some laptops have turned to ARM for the same reason.

The third treaty is new and it is different in kind. RISC-V was designed at Berkeley from 2010 as a clean, modular instruction set, a small mandatory base of under fifty instructions with optional extensions for multiplication, floating point, vectors and more, and its specification was published free of charge and free of royalty for anyone to implement, forever. Since 2020 it has been stewarded by a foundation in Switzerland, beyond the reach of any single country's export law. Anyone may read the document, design a processor to it, fabricate that processor, and sell it, owing nothing to anyone. The compilers, the operating systems and the toolchains already exist. The treaty is open, and the signatures are free.

Here is the isomorphism. Across the Sahel, from Senegal to Sudan, trade has been conducted for centuries in Hausa, and along the east coast from Mogadishu to Mozambique in Swahili, by people whose mother tongues were a hundred others. A trader from Kano and a trader from Agadez meet at the market, and neither speaks the other's language of the heart, but both have learned the lingua franca, and so the price is named, the goods are weighed and the bargain is struck. What each thinks in, privately, how he reckons his profit and remembers his debts, is his own affair; the treaty governs only what passes between them. The ISA is a lingua franca between two parties who think in different tongues: the compiler, which thinks in types and loops and functions, and the microarchitecture, which thinks in wires and pipelines and cache lines. Neither needs to know the other's inner language. Both need to agree on the words that pass between them, exactly, to the bit. And as Hausa did not belong to any one trader but to the whole market, the ISA's power comes from how many have signed it: a treaty few honour is of no use, which is why the old treaties persist long after their inventors would have liked to improve them, and why a new treaty must offer something the old cannot, such as costing nothing to join.

The implication for this continent is concrete, and I will state it plainly because Letter 46 will build on it. To design a processor to the x86 treaty is not permitted; to design one to the ARM treaty costs a licence that runs to millions of dollars and the goodwill of a company in Cambridge. To design one to the RISC-V treaty costs nothing but understanding. The specification is on the web; open-source cores that implement it can be downloaded, studied, modified and run on a reprogrammable chip costing a few tens of dollars; and the compiler that turns Rust or C into RISC-V instructions is the same one used by every company in the field. A student in Kigali or Ibadan who has followed this book to here can, this year, read the treaty, build a datapath and control unit that honour it, and watch `add x1, x2, x3` execute on hardware of her own design. That is not a small thing. For the first time, the document at the centre of computing has no gate at its door.

There is one more lesson in the treaty, and it concerns the word architecture itself. Nothing in the ISA is physical. It is a specification, a text, an agreement, and yet it outlives every chip ever built to it. The x86 processors of 1978 are dust; the treaty they implemented runs in a data centre tonight. The hardware is the implementation; the architecture is the idea; and the idea is what persists. When we return to the sand in the next part, to the furnaces and crystals and the printing of light, remember that all of that heroic physical labour exists to realise, in matter, a document that some engineers agreed upon, and that the document would remain true if every fab on earth were to close.

I find this the most hopeful fact in the book so far. Between the thinking of a programmer and the physics of a crystal stands not a machine but a text, and a text can be read by anyone. The traders of the Sahel did not need to own the market to speak its language; they needed only to learn it. The treaty between hardware and software is of the same nature, and one of its versions has now been written so that any builder who can read may sign.

```rust-exercise
//! task: Three RISC-V words arrive at the control unit, and the treaty says exactly where each field lies: opcode in bits 0–6, rd in 7–11, rs1 in 15–19, rs2 in 20–24, funct7 in 25–31. The decoder is written; the clerk who reads a field out of the word is not. Write `field(word, lo, len)`: the `len` bits starting at bit `lo`, as a number.
//! expect: add x1, x2, x3
//! expect: sub x4, x5, x6
//! expect: addi x7, x0, 42
//! hint: Shift the word right by `lo` so the field starts at bit zero, then keep only `len` bits with a mask of `(1 << len) - 1`. The treaty is nothing but these two operations, agreed to the bit.
fn field(word: u32, lo: u32, len: u32) -> u32 {
    todo!("read `len` bits of `word` starting at bit `lo`")
}

fn decode(word: u32) -> String {
    let opcode = field(word, 0, 7);
    let rd = field(word, 7, 5);
    let rs1 = field(word, 15, 5);
    let rs2 = field(word, 20, 5);
    let funct7 = field(word, 25, 7);
    match opcode {
        0x33 => format!("{} x{}, x{}, x{}", if funct7 == 0x20 { "sub" } else { "add" }, rd, rs1, rs2),
        0x13 => format!("addi x{}, x{}, {}", rd, rs1, (word as i32) >> 20),
        _ => String::from("a word the treaty does not know"),
    }
}

fn main() {
    for word in [0x003100B3u32, 0x40628233, 0x02A00393] {
        println!("{}", decode(word));
    }
}
```

```rust-solution
fn field(word: u32, lo: u32, len: u32) -> u32 {
    (word >> lo) & ((1 << len) - 1)
}

fn decode(word: u32) -> String {
    let opcode = field(word, 0, 7);
    let rd = field(word, 7, 5);
    let rs1 = field(word, 15, 5);
    let rs2 = field(word, 20, 5);
    let funct7 = field(word, 25, 7);
    match opcode {
        0x33 => format!("{} x{}, x{}, x{}", if funct7 == 0x20 { "sub" } else { "add" }, rd, rs1, rs2),
        0x13 => format!("addi x{}, x{}, {}", rd, rs1, (word as i32) >> 20),
        _ => String::from("a word the treaty does not know"),
    }
}

fn main() {
    for word in [0x003100B3u32, 0x40628233, 0x02A00393] {
        println!("{}", decode(word));
    }
}
```

## Part III: The Crystal

### Letter 14: On Purification and the Nine Nines

Dear Reader,

We have spent thirteen letters on what a transistor is and what a billion of them can be made to do. Now I owe you the other half of the promise with which this book began: how. Everyone says a chip is made from sand. Let us begin at the quarry and not stop until the sand thinks. The first problem is this: the quartz in the ground is silicon dioxide, a silicon atom bound to two oxygen atoms, and it is bound very tightly. The oxygen must be taken away, and then every other foreign thing must be taken away too, until what remains is silicon of a purity that no other material made by human hands approaches.

The first step is older than it looks. Quartz is crushed to lumps the size of a fist and loaded into a submerged electric arc furnace together with carbon, in the form of coal, coke and wood chips. Three enormous graphite electrodes are lowered into the charge and a current of tens of thousands of amperes is driven through it, and the arc at the tips of the electrodes brings the mixture to roughly 2,000 °C. At that temperature carbon wants oxygen more than silicon does, and the reaction SiO₂ + 2C → Si + 2CO runs: the oxygen leaves as carbon monoxide gas, which burns off at the top of the furnace, and molten silicon collects at the bottom and is tapped out like iron from a blast furnace. This is *metallurgical-grade silicon*, roughly 98 to 99 percent pure. A great deal of it is made every year, most of it not for chips at all but for aluminium alloys and silicones; the chip industry takes a small fraction and is nowhere near done with it.

You should recognise this furnace. It is carbothermic reduction, the same chemistry by which the smiths of Nok were taking iron from its ore two and a half thousand years ago, and by which the furnaces of Meroë on the Nile made so much iron that its slag heaps still stand. Ore plus charcoal plus heat: the carbon carries the oxygen away and the metal is left. The arc furnace differs from the Nok furnace in its size and its heat source and in nothing else that matters. Africa has done the first step of chipmaking for millennia. It is the second step that is new in the world.

For 98 percent is hopelessly dirty. Recall from the fourth letter that one phosphorus atom in a million silicon atoms turns the crystal n-type; one boron in a million turns it p-type. A material that is 2 percent *other things* contains twenty thousand foreign atoms for every million, of iron and aluminium and calcium and boron and phosphorus all at once, and no transistor can be built in such a mob. The target is called *nine nines*: 99.9999999 percent, one foreign atom in a billion. Let me make that number felt. Nigeria has roughly 220 million people. Nine nines would mean fewer than one stranger in a nation four times the size of Nigeria. Twenty-four-carat gold, the purest a goldsmith in Kumasi will sell you, is about 99.9 percent, three nines. Electronic-grade silicon is a million times purer than pure gold.

How is such purity reached? Not by filtering, nor by washing. It is reached by turning the silicon into a gas and *distilling* it. In the Siemens process, the metallurgical silicon is ground to powder and reacted with hydrogen chloride gas at roughly 300 °C, which turns it into trichlorosilane, SiHCl₃, a liquid so volatile that it boils at about 32 °C, roughly the warmth of a Lagos afternoon. The impurities react too and become their own chlorides: iron chloride, aluminium chloride, boron trichloride, phosphorus trichloride. And here is the point of the whole manoeuvre: every one of these chlorides boils at a different temperature. Run the mixture through tall fractional distillation columns, again and again, and the trichlorosilane separates from everything that is not trichlorosilane, the way the heavier and lighter fractions of crude oil separate at Port Harcourt. Then the purified gas is fed, mixed with hydrogen, into a bell-shaped reactor where thin rods of silicon glow at roughly 1,100 °C. On the hot rods the gas decomposes, SiHCl₃ + H₂ → Si + 3HCl, and silicon deposits atom by atom onto the rods, which grow over days into columns as thick as a man's thigh. These columns, broken into chunks, are *polysilicon*: nine nines and better, and the raw material of every chip on earth.

I want you to see what distillation is, because it is the whole of the trick, and because you have seen it before. In the creeks of the Niger Delta the ogogoro distiller takes fermented palm wine, a mixture of water and alcohol and a hundred other things, and heats it in a drum. Alcohol boils at 78 °C and water at 100 °C, so the first vapour that rises and condenses in the cooled pipe is richer in alcohol than the wash it came from. Distil the product again and it is richer still. The distiller never *removes* the water; he exploits a difference in a physical property, the boiling point, and lets the difference do the sorting, once for each pass. The Siemens columns do precisely this with chlorides instead of spirits, and they do it not twice but through many stages of columns, each stage multiplying the purity of the last. Purification by repeated separation on a single property: that is the principle, and it is the same principle in the Delta and in the chemical plant, differing only in how many times it is applied.

Why does the industry endure this expense? Because of what one wrong atom does. A cubic centimetre of silicon holds about 5 × 10²² atoms. One part in a billion of impurity is therefore 5 × 10¹³ foreign atoms per cubic centimetre, and that is already in the range of a *deliberate* light doping. In other words, at nine nines the uninvited guests are as numerous as the invited ones would be, and the chemist is only just able to control which guest decides the character of the village. A metal atom such as iron or copper is worse than a dopant: it sits in the band gap and offers electrons a place to rest halfway across, a staircase where there should be a wall, and a transistor built around it leaks and forgets. The polysilicon maker cannot see these atoms. He can only trust that the columns did their work, and verify afterwards by measuring the electrical resistance of a test crystal, which tells him how many strangers are present as surely as a census.

Stand back and consider what has been done. A grey rock from the ground has been reduced in a furnace older than Rome, turned into a gas, sorted by its boiling point until a billion atoms stand in a row with no stranger among them, and laid down again as a solid. Nothing in this chain is clever in the sense of being a trick; every step is a known property of matter, applied with patience and at scale. The Nok smith and the Delta distiller already held the two ideas between them. What the twentieth century added was the decision to carry both to the end, past gold, past anything, to the point where the material is pure enough to be told what to be. And the next letter is about telling it.

```rust-exercise
//! task: A cubic centimetre of silicon holds 5 × 10²² atoms. The furnace at Nok leaves two nines, the goldsmith of Kumasi three, the Siemens columns nine. Write `strangers(nines)`: how many foreign atoms remain in that cubic centimetre when the silicon is pure to that many nines.
//! expect: 2 nines, the arc furnace: 5.0e20 strangers per cm3
//! expect: 3 nines, Kumasi gold: 5.0e19 strangers per cm3
//! expect: 9 nines, polysilicon: 5.0e13 strangers per cm3
//! hint: Each nine of purity leaves one stranger in ten times fewer; n nines means one in 10^n. `10f64.powi(n as i32)` is the census of the village.
fn strangers(nines: u32) -> f64 {
    todo!("5e22 atoms, one stranger in 10^nines")
}

fn main() {
    for (nines, grade) in [(2, "the arc furnace"), (3, "Kumasi gold"), (9, "polysilicon")] {
        println!("{} nines, {}: {:.1e} strangers per cm3", nines, grade, strangers(nines));
    }
}
```

```rust-solution
fn strangers(nines: u32) -> f64 {
    5e22 / 10f64.powi(nines as i32)
}

fn main() {
    for (nines, grade) in [(2, "the arc furnace"), (3, "Kumasi gold"), (9, "polysilicon")] {
        println!("{} nines, {}: {:.1e} strangers per cm3", nines, grade, strangers(nines));
    }
}
```

### Letter 15: On the Czochralski Crystal and the Ingot Pulled from the Melt

Dear Reader,

Polysilicon is pure, but it is not yet a crystal in the sense a chip requires. Break a chunk open and you will see a glittering surface made of countless small grains, each a perfect crystal in itself, each pointing a different way. Where two grains meet there is a *grain boundary*, a seam where the four-handed order of the lattice is broken and atoms hold hands awkwardly across the gap. Electrons passing through such a seam are scattered and trapped; a transistor built across one would behave differently from its neighbour. A chip needs the whole wafer to be one crystal, every atom from edge to edge agreeing on the same orientation, with no seam anywhere. How does one persuade 10²⁷ atoms to agree?

The answer was found by accident in 1916 by a Polish chemist named Jan Czochralski, who dipped his pen, by mistake, into a crucible of molten tin instead of his inkwell. Drawing it out, he found a thin thread of tin hanging from the nib, and on examination the thread was a single crystal. He had discovered that if you touch a melt with a solid and withdraw it slowly, the liquid freezes onto the solid and *copies its arrangement*. The method that bears his name is still how nearly every silicon wafer in the world begins.

Here is the process as it is run today. The polysilicon chunks are loaded into a crucible of fused quartz, itself made of silica, held inside a graphite cup, inside a sealed chamber flushed with argon. Heaters bring it to 1,414 °C, the melting point of silicon, and the chunks slump into a silver pool. A measured pinch of dopant, boron or phosphorus, is added to the melt, so that the finished crystal will be lightly p-type or n-type throughout. Then a *seed crystal*, a slender rod of perfect single-crystal silicon cut with a chosen orientation, is lowered from above on a cable until its tip just touches the surface of the melt. The tip melts a little; the puller then begins to raise it. At the boundary between the cold seed and the hot liquid, atoms of liquid silicon lose their heat and settle into place, and the only places on offer are the lattice sites dictated by the seed. Each new layer copies the layer beneath it. The seed's order propagates downward into the melt, and the melt rises as a solid behind it.

The pull is slow, roughly a millimetre a minute for a large crystal, and the seed and crucible rotate in opposite directions as it rises, to stir the melt and keep the growth round and even. First the operator pulls a thin neck, a few millimetres wide, quickly: any dislocations inherited from the seed grow out to the sides of the neck and are lost, so that what follows is flawless. Then the pull slows and the crystal widens into a shoulder and then into its full body. A modern ingot is 300 millimetres across, one to two metres long, and weighs well over a hundred kilograms, and it is a single crystal from end to end, grown over a day or more, with every one of its atoms in the orientation the seed proposed when it touched the melt. The thermal environment is controlled to a fraction of a degree, because a change in the temperature of the melt changes the diameter of the crystal within minutes, and the diameter must be held within a millimetre over the whole length.

Now watch a potter at Dada in Ilorin, or at any of the pottery compounds of the Yoruba and Hausa country. The clay sits on the wheel; the wheel turns; the hands close around the clay and *lift*. The pot grows upward out of the mass below exactly as fast as the hands rise, and no faster. Lift too fast and the wall thins and tears; lift too slowly and it thickens and sags. The rotation is what makes the pot round: a hand held still against a turning wheel describes a perfect circle without measuring one. The potter never shapes the pot by pushing it into a mould from outside; the shape emerges from two parameters, the rate of lift and the pressure of the hands, held steadily against a rotating mass. The Czochralski puller is this exactly, with the pull rate setting the thickness, the heat of the melt playing the role of the hands, and the rotation producing roundness and evenness as a by-product of symmetry. A crystal grower and a potter would understand each other at once, and the grower would admit that the potter's craft is the older and the harder, because clay forgives nothing and silicon at least knows where its atoms want to go.

Why does the melt copy the seed and not do something of its own? Because freezing is not a decision made by the whole liquid at once but by one atom at a time at the interface, and an atom arriving at a surface already in order finds that the lowest-energy place to settle is the one that continues the order. A single atom cannot found a new orientation; it would have to start a grain against the pull of all its neighbours. So the crystal grows as a village grows along a street already laid: each new house faces the way the street dictates, and no one can build a house at an angle without leaving a gap. The seed is the first stretch of street. This is why the process must be slow. Pull quickly and the heat cannot escape fast enough through the growing crystal, atoms are frozen before they find their sites, and defects are built in: vacancies where an atom is missing, interstitials where an extra one is wedged, and if the pull is reckless, new grains. Patience is not a virtue here but a parameter.

Two more facts belong to this letter because they shape all that follows. First, the quartz crucible dissolves slightly into the melt, so that every Czochralski crystal contains oxygen, roughly a few parts per million, held between the silicon atoms. This was once thought a contamination; it turned out to strengthen the wafer against warping in the furnaces to come, and to attract other impurities to itself and away from the transistors, and so it is tolerated and even relied upon. Second, because the melt is stirred and the dopant is in the melt, the finished crystal is doped evenly from end to end, and its electrical resistance, measured at the top and the bottom, tells the grower that the crystal is uniform. This is the first *characterisation* of a chip: a measurement of a property that cannot be seen, made to stand in for a structure that cannot be inspected atom by atom.

Think of what hangs from that cable at the end of the pull. A column of silicon the weight of a grown man, in which a hundred kilograms of atoms, more than 10²⁷ of them, stand in one unbroken lattice, so that the orientation chosen by a seed the thickness of a pencil is obeyed two metres away by atoms that never touched it. We did not design this obedience. It is the property of matter that like settles beside like, and all the Czochralski method does is give that property a quiet enough room to work in. A baobab lays down a ring a year and is a thousand years growing. The crystal grows a centimetre an hour and is a day in the making, and it is more perfect than any living thing has ever been, because it has only one thing to be.

```rust-exercise
//! task: The puller at the cable has pulled a 300 millimetre ingot, and the potter of Dada would like to know what hangs from it. Write `ingot_kg(diameter_mm, length_m)`: the mass of a cylinder of silicon, whose density is 2.33 grams per cubic centimetre. The time on the cable, at a millimetre a minute, is already reckoned.
//! expect: 1.0 m ingot: 165 kg, 16.7 hours on the cable
//! expect: 2.0 m ingot: 329 kg, 33.3 hours on the cable
//! hint: A cylinder's volume is π·r²·L. Work in centimetres so the density applies directly (300 mm is 30 cm across, so r = 15), then divide the grams by a thousand.
fn ingot_kg(diameter_mm: f64, length_m: f64) -> f64 {
    todo!("pi r^2 L in cm^3, times 2.33 g/cm^3, in kilograms")
}

fn main() {
    for length_m in [1.0, 2.0] {
        let minutes = length_m * 1000.0; // one millimetre a minute
        println!("{:.1} m ingot: {:.0} kg, {:.1} hours on the cable", length_m, ingot_kg(300.0, length_m), minutes / 60.0);
    }
}
```

```rust-solution
fn ingot_kg(diameter_mm: f64, length_m: f64) -> f64 {
    let r_cm = diameter_mm / 20.0;
    let volume_cm3 = std::f64::consts::PI * r_cm * r_cm * (length_m * 100.0);
    volume_cm3 * 2.33 / 1000.0
}

fn main() {
    for length_m in [1.0, 2.0] {
        let minutes = length_m * 1000.0; // one millimetre a minute
        println!("{:.1} m ingot: {:.0} kg, {:.1} hours on the cable", length_m, ingot_kg(300.0, length_m), minutes / 60.0);
    }
}
```

### Letter 16: On the Wafer and the Mirror Made of Sand

Dear Reader,

The ingot is a crystal, but a chip is not written on a column; it is written on a page. We must turn the ingot into thin, flat, round discs, and these discs, the *wafers*, must be flat and smooth beyond anything a mason or a lens-grinder would call flat, because the light that will write on them focuses to a depth of a few tens of nanometres, and a surface that wanders farther than that is simply out of focus, like a photograph of a hill where only one contour is sharp. The question of this letter is how a thing can be made that flat, and the answer is one that every artisan already knows: by abrading it with grit, coarse and then finer, and finer, until the grit is a molecule.

First the ingot is ground on a lathe to an exact diameter, and the tapered ends are cut away. Then a small *notch* is ground along its length, at a known angle to the crystal lattice, so that for the rest of the wafer's life every machine that handles it can tell at a glance which way the crystal is facing. Then the slicing. A single saw would waste too much: the ingot is sliced by a *multi-wire saw*, a single steel wire roughly a tenth of a millimetre thick, coated with fine diamond grit, wound hundreds of times around guide rollers so that it forms a web of parallel cutting lines, which is drawn through the ingot at many metres per second with a coolant running over it. In one pass the whole ingot becomes several hundred wafers, each a little under a millimetre thick, about 775 micrometres for the 300 millimetre size. Even so the saw's own thickness is lost from between every pair of wafers, and that *kerf*, a third or so of the whole crystal, falls as dust. It is the most expensive dust in the world, and it is swept up and sold back to the furnace.

A sawn wafer is a battered thing: its surface is torn and scratched to a depth of some micrometres, its two faces are not quite parallel, its edge is sharp and ready to chip. So the wafer passes through a sequence of cures. Its edge is ground to a rounded profile, because a sharp edge concentrates stress and a crack that starts there would run across the whole page. Both faces are *lapped*: pressed between two rotating plates with a slurry of aluminium oxide grains, which grinds away the saw damage and brings the two faces parallel and the thickness even. The wafer is then dipped in an etch, acid or alkali, which dissolves away the thin layer of crystal that the lapping itself stressed. And then the polishing, which is the heart of the matter and which deserves a paragraph of its own.

*Chemical-mechanical polishing* presses the wafer, face down, against a rotating pad of porous polyurethane, while a slurry flows between them: water, made mildly alkaline, carrying particles of silica far finer than a micrometre. The chemistry softens the topmost layer of the silicon surface; the mechanics, the particles under pressure, wipe that softened layer away; and because a bump protrudes into the pad while a hollow does not, bumps are wiped harder than hollows and the surface levels itself. Neither chemistry nor grinding alone would do it. Acid alone etches hollows and bumps alike and leaves the shape unchanged; grit alone scratches. Together they remove material only where it stands high, and they do it with a gentleness that leaves a surface rough by only a tenth of a nanometre, which is to say the height of a single atom. We shall meet CMP again, many times, because it is also the step that flattens each layer of a chip before the next is built on top.

Here is what that flatness means. A 300 millimetre wafer is specified, over each of the small sites where a chip will be printed, to be flat within a few tens of nanometres. Imagine the wafer enlarged until it is the width of Nigeria, roughly 1,100 kilometres from Badagry to the Cameroon border, a magnification of some three and a half million. The wafer's thickness would be nearly three kilometres. Its tallest bump, scaled by the same factor, would be about the height of a kolanut. And the roughness of the polished surface itself, the atomic ripple left by CMP, would be smaller than a grain of sand. There is no plain, no lake, no sheet of glass on earth so flat. The nearest thing is the surface of still water, and the wafer is flatter than that, because water has waves.

You have watched this made, in another material, if you have watched a terrazzo floor laid in Lagos or Accra. The floor is cast rough, with marble chips in cement. Then the polishers come with their machines and their stones: first a coarse grit that cuts fast and leaves deep scratches, then a finer grit whose only task is to remove the scratches of the one before, leaving smaller ones of its own, then finer, and finer, until the last stone leaves scratches too small for the eye to find and the floor shines. Each stage is defined by the stage before it: it must remove exactly that damage and no more. Wire saw, lapping, etch and CMP are this sequence with a longer tail, and the terrazzo polisher's rule holds for both: you cannot skip a grade, because a fine stone cannot reach the bottom of a coarse scratch, and you cannot stop early, because any scratch left is a scratch forever. The wafer is a terrazzo floor whose last grit is a molecule of silica suspended in water.

Finally the wafer is cleaned, in a succession of baths of ammonia and peroxide and then hydrochloric acid and peroxide, which lift away organic films and then metal atoms from the surface, rinsed in water purer than anything a pharmacy sells, and dried. Some wafers receive one more gift: an *epitaxial layer*, a few micrometres of fresh silicon grown onto the polished face from a gas, continuing the crystal's lattice exactly but with a different doping and a purity higher even than the ingot's, so that the transistors will be built in silicon that has never known a saw. The finished wafer is a disc of mirror. You can see your face in it; it is the most perfect mirror you will ever hold, and it is made of nothing but sand, arranged.

<figure class="art"><img src="art/silicon/wafer.webp" srcset="art/silicon/wafer-700.webp 700w, art/silicon/wafer.webp 1400w" sizes="(max-width: 760px) 100vw, 700px" width="1400" height="526" alt="A polished 300 mm silicon wafer, tilted in the light, its surface a grid of identical dark rectangular dies" loading="lazy" decoding="async"><figcaption>A wafer: a slice of one single crystal, polished flatter than any mirror, carrying its grid of dies. Every die is the same chip, printed by the same light.</figcaption></figure>

Look at the disc in this picture and see it as the fab sees it: not a mirror but a page, with its notch for orientation and its faint grid of rectangles yet to be drawn, each rectangle a *die* that will become one chip. Hundreds of dies on one wafer, all to be written at once, by the same light, in the same steps, so that the whole cost of what follows is divided by the number of good dies the page yields. Every choice from here, the size of a chip, the price of a phone, the economics of a nation's fab, descends from the arithmetic of this circle. We have the crystal, the purity and the page. In the next part we learn to write on it, and the writing is done with light.

```rust-exercise
//! task: This program divides the area of a 300 millimetre wafer by the area of a die and calls the quotient the number of dies, but a wafer is a circle and a die is a rectangle, and the dies that straddle the rim are lost. Use the fab's rule of thumb instead: dies per wafer = ⌊π·d²/(4·A) − π·d/√(2·A)⌋.
//! expect: die of 50 mm2: 1319 dies on the wafer
//! expect: die of 100 mm2: 640 dies on the wafer
//! expect: die of 400 mm2: 143 dies on the wafer
//! expect: die of 800 mm2: 64 dies on the wafer
//! hint: The first term is the naive quotient you already have; the second is the ring of broken dies along the rim, roughly the circumference divided by a die's diagonal. Subtract it, then take the floor.
fn dies_per_wafer(diameter_mm: f64, die_mm2: f64) -> u32 {
    let wafer_area = std::f64::consts::PI * diameter_mm * diameter_mm / 4.0;
    (wafer_area / die_mm2) as u32
}

fn main() {
    for die in [50.0, 100.0, 400.0, 800.0] {
        println!("die of {:.0} mm2: {} dies on the wafer", die, dies_per_wafer(300.0, die));
    }
}
```

```rust-solution
fn dies_per_wafer(diameter_mm: f64, die_mm2: f64) -> u32 {
    let pi = std::f64::consts::PI;
    let whole = pi * diameter_mm * diameter_mm / (4.0 * die_mm2);
    let rim = pi * diameter_mm / (2.0 * die_mm2).sqrt();
    (whole - rim).floor() as u32
}

fn main() {
    for die in [50.0, 100.0, 400.0, 800.0] {
        println!("die of {:.0} mm2: {} dies on the wafer", die, dies_per_wafer(300.0, die));
    }
}
```

## Part IV: The Printing of Light

### Letter 17: On Photolithography and the Resist of Abeokuta

Dear Reader,

A wafer is a blank mirror, and a chip is a pattern of unimaginable intricacy: tens of billions of transistors, each a few tens of nanometres across, joined by wires finer still, in a design that would fill a library if it were drawn at the scale of a street map. The question of this part of our book is how such a pattern is put onto the wafer, and the answer is that it is *printed*, hundreds of dies at once, by shining light through a stencil. The process is called photolithography, from the Greek for light, stone and writing, and I shall tell you in this letter what it is in the fab and then show you that it has been practised at Itoku market in Abeokuta for as long as anyone remembers.

Begin with a wafer, cleaned and dried. A few drops of a liquid called *photoresist* are placed at its centre, and the wafer is spun at several thousand revolutions a minute, so that the liquid flings outward and leaves a film of even thickness, from a tenth of a micrometre to a micrometre according to the recipe. The film is baked gently to drive out solvent. Resist is a polymer, a long-chain plastic, carrying a chemical that changes when light strikes it. In a *positive* resist, the common kind, the light breaks the polymer or sets free an acid that breaks it, so that the exposed regions become soluble; in a *negative* resist, light cross-links the chains and the exposed regions become hard. Either way, light writes a difference in solubility into the film, invisibly.

Now the stencil. The pattern for one layer of the chip is drawn, as glass-and-chrome, on a plate called a *mask* or *reticle*: a square of ultra-flat quartz, carrying a film of chromium from which the pattern has been cut with an electron beam, a labour of many hours for one mask, so that a full set of masks for a modern chip costs millions of dollars. The mask is drawn at four times the size of the finished pattern, because the machine that uses it, the *stepper* or *scanner*, projects it through a lens that shrinks the image fourfold. The scanner holds the wafer on a stage of extraordinary precision, moves it under the lens, flashes the light through the mask onto one rectangular field, perhaps 26 by 33 millimetres, steps the wafer to the next field, flashes again, and so on across the whole wafer, a hundred or so fields in well under a minute. The light itself has grown shorter with each generation: ultraviolet from a mercury lamp at 365 nanometres, then from lasers at 248 and 193 nanometres, with the gap between lens and wafer filled with water to bend the light more sharply, and now the extreme ultraviolet at 13.5 nanometres of which the twenty-second letter will speak. Shorter light, finer lines; that is the whole reason for the descent.

After exposure the wafer is baked once more, and then *developed*: washed in an alkaline solution that dissolves the soluble parts of the resist and leaves the rest. Now the wafer carries, in resist, a copy of the mask, four times smaller, and the resist is a stencil in its own right, open where the pattern is to be and closed where it is not. Through those openings the next step acts on the wafer, an etch that cuts away what is exposed, or an implantation that showers dopant into it, or a deposition that lays metal into it, and the resist protects everything else. When that step is done, the resist has served, and it is stripped away in a solvent or burned off in an oxygen plasma, leaving the wafer bare again but changed in the pattern's shape. Then the cycle begins again with the next layer's mask.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 150" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- 1 coat -->
  <rect x="10" y="80" width="90" height="22" fill="#9e9684"/>
  <rect x="10" y="70" width="90" height="10" fill="#cd5c5c"/>
  <text x="55" y="122" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">1. coat</text>
  <text x="55" y="136" text-anchor="middle" fill="#9e9684" font-size="9">spin resist</text>
  <!-- 2 expose -->
  <rect x="120" y="80" width="90" height="22" fill="#9e9684"/>
  <rect x="120" y="70" width="90" height="10" fill="#cd5c5c"/>
  <rect x="120" y="36" width="90" height="4" fill="#48a6a6"/>
  <rect x="150" y="36" width="30" height="4" fill="#1a1a1a"/>
  <line x1="130" y1="22" x2="130" y2="70" stroke="#8fb8de" stroke-width="2"/>
  <line x1="140" y1="22" x2="140" y2="70" stroke="#8fb8de" stroke-width="2"/>
  <line x1="165" y1="22" x2="165" y2="36" stroke="#8fb8de" stroke-width="2"/>
  <line x1="190" y1="22" x2="190" y2="70" stroke="#8fb8de" stroke-width="2"/>
  <line x1="200" y1="22" x2="200" y2="70" stroke="#8fb8de" stroke-width="2"/>
  <text x="165" y="122" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">2. expose</text>
  <text x="165" y="136" text-anchor="middle" fill="#9e9684" font-size="9">light through mask</text>
  <!-- 3 develop -->
  <rect x="230" y="80" width="90" height="22" fill="#9e9684"/>
  <rect x="260" y="70" width="30" height="10" fill="#cd5c5c"/>
  <text x="275" y="122" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">3. develop</text>
  <text x="275" y="136" text-anchor="middle" fill="#9e9684" font-size="9">exposed resist dissolves</text>
  <!-- 4 etch -->
  <path d="M340 80 L370 80 L370 102 L340 102 Z M400 80 L430 80 L430 102 L400 102 Z" fill="#9e9684"/>
  <rect x="370" y="90" width="30" height="12" fill="#9e9684"/>
  <rect x="370" y="70" width="30" height="10" fill="#cd5c5c"/>
  <text x="385" y="122" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">4. etch</text>
  <text x="385" y="136" text-anchor="middle" fill="#9e9684" font-size="9">cut where unprotected</text>
  <!-- 5 strip -->
  <path d="M450 80 L480 80 L480 102 L450 102 Z M510 80 L540 80 L540 102 L510 102 Z" fill="#9e9684"/>
  <rect x="480" y="90" width="30" height="12" fill="#9e9684"/>
  <text x="495" y="122" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">5. strip</text>
  <text x="495" y="136" text-anchor="middle" fill="#9e9684" font-size="9">resist removed; repeat</text>
  <text x="280" y="14" text-anchor="middle" fill="#9e9684" font-size="10">one lithography cycle: grey = wafer, red = resist, teal = mask, blue = light</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The cycle that is repeated for every layer of a chip. Only the pattern changes; the steps do not.</figcaption>
</figure>

Now walk with me to Itoku. The women of the Egba make *adire eleko*, the cloth whose indigo patterns you have seen in every market in Nigeria. White cotton is laid flat. A paste of cassava starch, *lafun*, boiled with alum until it is thick, is applied to the cloth, either freehand with a chicken feather or a stick, or, in the method that concerns us, through a *stencil* cut from a sheet of tin or zinc, so that the paste lands on the cloth only where the stencil is open. The paste dries hard. The cloth is dipped in a vat of indigo, lifted, allowed to oxidise to blue, and dipped again, each dip deepening the colour, and the paste resists the dye: indigo cannot reach the cotton under it. When the dyeing is done, the paste is scraped and washed away, and the pattern stands revealed, white where the paste was, blue where it was not. Set this beside the fab. The cotton is the wafer. The cassava paste is the resist. The tin stencil is the mask, and in the feather you even have the direct-write electron beam with which masks themselves are made. The indigo is the etch or the implant, the process that acts on everything the resist does not cover; the number of dips is the dose; the scraping is the strip. The pattern on the chip is where the resist was *not*, exactly as the blue is where the paste was not. This is not a resemblance. It is the same operation, protect-act-reveal, performed in starch and indigo on one bench and in polymer and plasma on another, and the Egba dyer, shown a cross-section of a developed wafer, would ask only why the stencil is so small.

Two difficulties remain, and both are matters of degree rather than kind. The first is *registration*. A finished chip is built from many dozens of lithography layers, at the leading edge well past sixty, and every layer must land on the one beneath it so that a contact drilled in layer nine meets the wire laid in layer eight. The tolerance for this *overlay*, at the leading edge, is a few nanometres, across a field 33 millimetres wide, which is like laying one sheet of paper on another across a football pitch so that the ruled lines coincide to the width of a hair. The adire dyer who makes a two-colour cloth faces the same problem when she re-registers her stencil for a second paste, and solves it as the scanner does, by marks at the edge of the cloth that both patterns share; the scanner reads *alignment marks* etched into the wafer on the first layer and steers every later field by them.

The second difficulty is the limit of light. A lens cannot focus light into a spot much smaller than the light's own wavelength, and the finest line a scanner can print is roughly proportional to the wavelength divided by the lens's gathering power. This is why the industry has descended from 365 to 193 to 13.5 nanometres, and why, between those steps, it learned to print one pattern in two or more exposures and to use water as part of the lens. We shall come to those letters. For now hold the whole of it: coat, expose, develop, act, strip; repeat with a new stencil; repeat sixty times; and the pattern of a city grows on a mirror of sand. The Egba women did not know they were practising lithography. The fab engineers, most of them, do not know they are making adire. The structure is the same, and it was there before either of them, waiting to be found by whoever needed to put a pattern where their hands could not reach.

```rust-exercise
//! task: The finest line a scanner can print is Rayleigh's: R = k₁·λ/NA, the wavelength divided by the lens's gathering power, scaled by a factor k₁ that a comfortable single exposure holds near 0.4. Write `finest_line_nm(k1, wavelength_nm, na)` and see why the fab filled the gap under its lens with water, and then abandoned the lens altogether.
//! expect: 193 nm in air, NA 0.93: 83.0 nm
//! expect: 193 nm through water, NA 1.35: 57.2 nm
//! expect: 13.5 nm EUV, NA 0.33: 16.4 nm
//! hint: It is one multiplication and one division. Water does not change the light; it changes NA, and NA is in the denominator.
fn finest_line_nm(k1: f64, wavelength_nm: f64, na: f64) -> f64 {
    todo!("Rayleigh: k1 times wavelength over NA")
}

fn main() {
    let scanners = [("193 nm in air", 193.0, 0.93), ("193 nm through water", 193.0, 1.35), ("13.5 nm EUV", 13.5, 0.33)];
    for (name, wavelength, na) in scanners {
        println!("{}, NA {}: {:.1} nm", name, na, finest_line_nm(0.4, wavelength, na));
    }
}
```

```rust-solution
fn finest_line_nm(k1: f64, wavelength_nm: f64, na: f64) -> f64 {
    k1 * wavelength_nm / na
}

fn main() {
    let scanners = [("193 nm in air", 193.0, 0.93), ("193 nm through water", 193.0, 1.35), ("13.5 nm EUV", 13.5, 0.33)];
    for (name, wavelength, na) in scanners {
        println!("{}, NA {}: {:.1} nm", name, na, finest_line_nm(0.4, wavelength, na));
    }
}
```

### Letter 18: On Etching and Deposition and the Sculptor Who Both Carves and Adds

Dear Reader,

The resist stencil, once developed, does nothing by itself. It stands open over the places where the chip is to be changed and closed over the places that are to be spared, and the change must now be made by something that acts on the exposed surface. Two families of act exist, and between them, repeated layer by layer, they build the whole chip: *etching*, which removes material where the stencil is open, and *deposition*, which lays material down. The sculptor who both carves and adds is the figure of this letter, and I want you to see that chipmaking is sculpture of a particular kind, in which the sculptor is blind and works by rules.

Consider etching first, and consider the oldest way: dip the wafer in a liquid that dissolves what you want gone. Hydrofluoric acid dissolves silicon dioxide and leaves silicon alone; a hot bath of potassium hydroxide dissolves silicon. This is *wet etching*, and it has one great virtue, *selectivity*, since a well-chosen acid will eat one material and refuse another, and one great vice, which is that a liquid eats in all directions equally. Place an opening in the resist a hundred nanometres wide, etch down a hundred nanometres, and the liquid will also have eaten a hundred nanometres sideways under the resist, so that the hole is twice as wide at the bottom as the stencil said. The etch is *isotropic*, the same in every direction, and the pattern is blurred as it goes down. For a transistor whose gate is thirty nanometres wide, this is ruin.

The remedy is to etch not with a liquid but with a *plasma*, and this is where the fab departs from the kitchen. A gas, such as a fluorocarbon or chlorine or hydrogen bromide, is let into a chamber at low pressure and excited by radio-frequency power until its molecules are torn into ions and reactive fragments. The wafer rests on an electrode whose voltage draws the positive ions toward it, so that they arrive travelling straight down, like rain in a windless place, and strike only the floor of the opening, not its walls. The reactive fragments do the chemistry, combining with the surface atoms to form gases that are pumped away; the ions supply the energy and the *direction*. The result is *reactive ion etching*: a trench with vertical walls, as deep as you wish and no wider than the stencil. The etch is *anisotropic*. A further refinement, which alternates a brief etch with a brief deposition of a protective film that coats the walls but is knocked off the floor by the ions, lets the fab cut trenches a hundred times deeper than they are wide. The engineer watches the gases leaving the chamber for a change in their light that signals the etch has broken through to the layer below, and stops.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 170" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- isotropic -->
  <rect x="40" y="60" width="200" height="90" fill="#9e9684"/>
  <rect x="40" y="48" width="70" height="12" fill="#cd5c5c"/>
  <rect x="170" y="48" width="70" height="12" fill="#cd5c5c"/>
  <path d="M110 60 Q70 60 72 100 Q75 130 140 130 Q205 130 208 100 Q210 60 170 60 Z" fill="#1a1a1a" opacity="0.85"/>
  <line x1="110" y1="40" x2="170" y2="40" stroke="#c9a96e" stroke-width="2"/>
  <text x="140" y="32" text-anchor="middle" fill="#c9a96e" font-size="10">opening</text>
  <text x="140" y="164" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">wet etch: isotropic</text>
  <text x="140" y="20" text-anchor="middle" fill="#9e9684" font-size="9">eats sideways under the resist</text>
  <!-- anisotropic -->
  <rect x="320" y="60" width="200" height="90" fill="#9e9684"/>
  <rect x="320" y="48" width="70" height="12" fill="#cd5c5c"/>
  <rect x="450" y="48" width="70" height="12" fill="#cd5c5c"/>
  <rect x="390" y="60" width="60" height="70" fill="#1a1a1a" opacity="0.85"/>
  <line x1="398" y1="8" x2="398" y2="44" stroke="#8fb8de" stroke-width="2"/>
  <line x1="412" y1="8" x2="412" y2="44" stroke="#8fb8de" stroke-width="2"/>
  <line x1="426" y1="8" x2="426" y2="44" stroke="#8fb8de" stroke-width="2"/>
  <line x1="440" y1="8" x2="440" y2="44" stroke="#8fb8de" stroke-width="2"/>
  <polygon points="394,42 398,50 402,42" fill="#8fb8de"/>
  <polygon points="408,42 412,50 416,42" fill="#8fb8de"/>
  <polygon points="422,42 426,50 430,42" fill="#8fb8de"/>
  <polygon points="436,42 440,50 444,42" fill="#8fb8de"/>
  <text x="420" y="164" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">plasma etch: anisotropic</text>
  <text x="470" y="30" text-anchor="start" fill="#9e9684" font-size="9">ions fall straight</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Grey is the layer being etched, red the resist. A liquid widens the hole as it deepens; a plasma, whose ions arrive vertically, cuts walls as straight as the stencil.</figcaption>
</figure>

Now deposition, the adding. The fab has three principal ways to lay a thin film over a wafer. In *chemical vapour deposition* the wafer is heated and gases are passed over it that react on the hot surface and leave a solid behind: silane and oxygen leave silicon dioxide; silane and ammonia leave silicon nitride; tungsten hexafluoride and hydrogen leave tungsten metal. CVD films are *conformal*, coating the floors and walls of trenches alike, because the gas reaches everywhere. In *physical vapour deposition*, or sputtering, there is no chemistry: a target of the desired metal is bombarded with argon ions in a vacuum, atoms are knocked loose, fly across the chamber and land on the wafer, building up a film as sand builds a dune, thickest on surfaces facing the target. Titanium, tantalum, aluminium and the thin seed of copper are laid this way. And in *atomic layer deposition*, the most exquisite of the three, two gases are let in alternately: the first sticks to the surface in a layer exactly one molecule thick and then *stops*, because it cannot stick to itself; the chamber is purged; the second gas reacts with that layer and converts it; the chamber is purged again. Each cycle adds about a tenth of a nanometre, roughly one layer of atoms, and the thickness is set not by timing but by *counting cycles*. Hafnium oxide gates, which must be a few atoms thick and not one more, are laid by ALD, and so are the thin barrier films that line every copper wire.

Go now to Kano, or Zaria, or across the Sahel to Djenné, and watch a wall built in mud. The mason lays *tubali*, cone-shaped sun-dried mud bricks, in courses, and each course must set before the next bears weight on it, so the wall rises by layers at the pace the material allows. When the wall is up he renders it with a plaster of mud and the pods of the locust-bean tree, and this render goes everywhere, over every face and into every recess, in a coat of nearly even thickness: a conformal deposition. At Djenné the great mosque is replastered every year by the whole town in a single festival, a fresh thin layer over the whole surface, and the building's shape is the sum of its coats. Where a doorway is wanted, the mason does not build and then cut; he leaves the opening and builds around it, so the plan is in the laying as much as in the carving. This is the method of the chip, with atoms for mud. Each layer is deposited across the whole wafer at once, a conformal coat; then the stencil defines where it stays and the etch removes the rest; then the next layer goes over all. The Hausa mason knows what every process engineer knows: that you build upward only as fast as each course can be trusted, that a coat must be even or the next coat will inherit its faults, and that the final form is a history of additions and removals, every one of which is still there in the wall, if you know how to read it.

Here is the deep thing. A sculptor in stone only removes; a potter only adds; the chip demands both, in alternation, dozens of times, and because every step acts on the *whole wafer*, each step must be chosen so that it harms nothing already made. This is the discipline called *selectivity*: the etch that cuts silicon dioxide must leave the silicon nitride beneath it standing, so that nitride can be laid as an *etch stop*, a floor the etch cannot pass. The strip that removes resist must not touch the metal under it. Every recipe in a fab is a pair of promises, that it will act on this and that it will spare that, and a chip is possible because such pairs exist in chemistry for every material the chip is made of. There is a quiet wonder in this. Nature happened to supply, in a few dozen gases and acids, a set of tools each of which touches one thing and ignores the others, so that a blind sculptor, working on a surface he can never see, in an order written down beforehand, can carve and add his way to a city. The mud mason and the plasma engineer are the same craftsman, and the craft was there in the chemistry before either picked up a tool.

```rust-exercise
//! task: The wall at Djenné is the sum of its coats, and so is the wafer: a stack of layers, each a material and a thickness in nanometres, the last laid on top. Deposition is written. Write `etch`: it removes up to `nm` of the named material from the top of the stack, layer by layer, and must stop the moment the top layer is a different material, because that layer is its etch stop.
//! expect: copper 25 nm
//! expect: nitride 20 nm
//! expect: oxide 100 nm
//! expect: 145 nm above the silicon
//! hint: Look at `stack.last_mut()`. If it is the named material, eat from it (thinning it, or popping it and carrying the remainder on); if it is anything else, or the stack is empty, the etch has met its floor and the loop ends.
fn deposit(stack: &mut Vec<(&'static str, u32)>, material: &'static str, nm: u32) {
    stack.push((material, nm));
}

fn etch(stack: &mut Vec<(&'static str, u32)>, material: &str, nm: u32) {
    todo!("remove up to `nm` of `material` from the top; stop at any other material")
}

fn main() {
    let mut stack = Vec::new();
    deposit(&mut stack, "oxide", 100);
    deposit(&mut stack, "nitride", 20);
    deposit(&mut stack, "oxide", 60);
    etch(&mut stack, "oxide", 100); // asks for more than is there: the nitride floor must hold
    deposit(&mut stack, "copper", 40);
    etch(&mut stack, "copper", 15);
    for (material, nm) in stack.iter().rev() {
        println!("{} {} nm", material, nm);
    }
    println!("{} nm above the silicon", stack.iter().map(|(_, nm)| nm).sum::<u32>());
}
```

```rust-solution
fn deposit(stack: &mut Vec<(&'static str, u32)>, material: &'static str, nm: u32) {
    stack.push((material, nm));
}

fn etch(stack: &mut Vec<(&'static str, u32)>, material: &str, mut nm: u32) {
    while nm > 0 {
        match stack.last_mut() {
            Some((top, thickness)) if *top == material => {
                if *thickness > nm {
                    *thickness -= nm;
                    nm = 0;
                } else {
                    nm -= *thickness;
                    stack.pop();
                }
            }
            _ => break,
        }
    }
}

fn main() {
    let mut stack = Vec::new();
    deposit(&mut stack, "oxide", 100);
    deposit(&mut stack, "nitride", 20);
    deposit(&mut stack, "oxide", 60);
    etch(&mut stack, "oxide", 100); // asks for more than is there: the nitride floor must hold
    deposit(&mut stack, "copper", 40);
    etch(&mut stack, "copper", 15);
    for (material, nm) in stack.iter().rev() {
        println!("{} {} nm", material, nm);
    }
    println!("{} nm above the silicon", stack.iter().map(|(_, nm)| nm).sum::<u32>());
}
```

### Letter 19: On Ion Implantation and the Rain of Atoms

Dear Reader,

In the fourth letter we saw that silicon becomes useful only when a few of its atoms are replaced by strangers: phosphorus with its fifth hand, or boron with its third. The ingot of the fifteenth letter was doped lightly and evenly all through, but a transistor needs doping that is *local* and *unequal*: a source and a drain doped heavily one way, a channel between them doped lightly the other way, a well beneath doped differently again, each region a few tens of nanometres across and a few tens deep. The question of this letter is how to place a known number of foreign atoms in a chosen patch of the wafer at a chosen depth, and the answer is that the atoms are fired in, as a rain.

The old way was *diffusion*: expose the wafer, through a stencil of oxide, to a hot gas carrying the dopant, and let the dopant atoms soak into the silicon as water soaks into cloth. It works, and for decades it was the method, but a soak is hard to control: the dopant spreads sideways as readily as down, and the amount that enters depends on time and temperature in ways that drift. The modern method is *ion implantation*. The dopant is supplied as a gas, boron trifluoride or arsine or phosphine; it is ionised in a chamber so that its atoms carry a charge; an electric field extracts the ions and accelerates them; a magnet bends their path, and here is a subtlety, light ions bend more than heavy ones at the same speed, so that only the ion of exactly the chosen mass passes through the exit slit, and every other species, even a different isotope of the same element, is turned aside into the wall. The purified beam is then accelerated to its final energy, from a few thousand to a few hundred thousand electron volts, and swept back and forth across the wafer like a brush, while the wafer itself is moved beneath it, so that every point of the wafer receives the same shower.

Two numbers define an implant, and the engineer sets both independently. The *energy* sets the depth. An ion striking the crystal at a given speed ploughs in, losing energy to collisions with the silicon atoms, and comes to rest at a depth that depends on its speed and its mass: boron at ten thousand electron volts stops after a few tens of nanometres; at a million electron volts it travels a micrometre or more, and this is how the deep wells beneath the transistors are made. The *dose* sets the quantity. It is measured as ions per square centimetre, from about 10¹² for a light threshold adjustment to about 10¹⁶ for a heavily doped source and drain, and it is not estimated but *counted*: the beam is a current, every ion carries one charge, and integrating the current over time gives the number of ions delivered with an accuracy of a percent or better. Where the resist, or the gate itself, covers the wafer, the ions stop in the cover and never reach the silicon, so the stencil of the last letter decides *where*, the energy decides *how deep*, and the current decides *how many*. The gate is especially elegant here: the source and drain are implanted with the gate already in place, and the gate shadows the channel beneath it, so the source and drain are *self-aligned* to the gate with no registration error at all.

Let me put the dose in soil. A square centimetre of silicon surface holds roughly 7 × 10¹⁴ atoms in its top layer. A dose of 10¹³ ions per square centimetre is therefore about one foreign atom for every seventy silicon atoms in a single atomic layer, spread through a depth of hundreds of such layers; it is a very sparse planting. Now watch a groundnut farmer north of Kano at the start of the rains. He does not scatter seed broadcast; he walks the ridge and dibbles each seed at a hand's spacing and two fingers' depth, because the yield depends on spacing and the germination depends on depth, and both must be the same across the whole field. The implanter is this farmer with a very fast hand. Dose is spacing: it decides how many seeds fall per hectare. Energy is depth: too shallow and the seed dries, too deep and the shoot never reaches the light; in silicon, too shallow and the dopant is lost to the surface, too deep and it falls below the channel it was meant to govern. And the stencil is the farmer's choice of which ridges to plant this season and which to leave fallow. The farmer's one advantage is that he can see his seed. The implanter's is that it plants ten trillion seeds to the square centimetre and can tell you afterwards, from its current meter, exactly how many went in.

The magnet, too, has a cousin in the farmyard. When the harvest is threshed, the women toss the grain into the wind from a wide tray, and the wind, acting on every particle with the same force, carries the light chaff far, the lighter grains a little way, and lets the heavy grains fall at their feet. Winnowing is separation by mass under a common force. The implanter's magnet is a wind that blows sideways on every ion alike, and the ions sort themselves by mass into separate paths, of which only one is permitted to continue. The Fulani woman at her tray and the mass analyser in the machine are performing the same act on the same principle, and if you have understood why the chaff flies farther, you have understood why the implanter can refuse a wrong isotope.

There is a price for firing atoms into a crystal, and it is damage. Each ion that ploughs into the lattice knocks hundreds of silicon atoms from their sites before it stops, leaving a wake of disorder; at a heavy dose the top layer is turned to glass, with no lattice at all. And the dopant atoms, when they stop, lie wherever they halted, between the lattice sites rather than on them, and a boron atom between sites is electrically useless: it must sit *in* the lattice, holding hands with four neighbours, before its missing hand becomes a hole. So every implant is followed by an *anneal*. The wafer is heated, in the older process to around 1,000 °C for a minute in a furnace, in the modern one by lamps or a laser to a higher temperature for a second or even a millisecond, and in that heat the atoms become mobile enough to find their places again: the lattice knits itself closed, and the dopants settle onto the sites they displace, where they become what they were sent to be. The anneal must be hot enough to heal and short enough that the dopants do not wander, since every second at temperature spreads the carefully drawn regions a little, and at modern dimensions a little is too much. Hence the race to shorter anneals: the heat must come and go before the atoms have time to do anything but go home.

Consider what has been accomplished when the anneal is done. A patch of the wafer, drawn by a stencil of light, now contains a precisely counted number of chosen atoms, at a chosen depth, each sitting correctly in a lattice that has healed around it, with no visible mark anywhere that anything happened. It is as if a farmer could plant a field, have the soil close over every seed, and walk away leaving the ground as smooth as before, with the certainty that every seed lies at the right depth, because he counted them as they left his hand. The crystal's own tendency to repair itself, to find the lowest-energy arrangement when given heat and a moment, does the second half of the work for nothing. We fire the rain; the silicon receives it and heals. The two halves fit as if they were made for each other, and they were not made at all.

```rust-exercise
//! task: The implanter counts its seeds as a dose, ions per square centimetre, and its energy buries them to a depth in nanometres. The groundnut farmer wants the planting density: strangers per cubic centimetre. Write `concentration(dose_per_cm2, depth_nm)`, spreading the dose evenly through that depth, and the program will also tell you how many strangers that is per million silicon atoms, against the 5 × 10²² atoms in a cubic centimetre.
//! expect: threshold adjust: 2.0e17 per cm3, 4 strangers per million
//! expect: source and drain: 3.3e20 per cm3, 6667 strangers per million
//! expect: deep well: 1.0e17 per cm3, 2 strangers per million
//! hint: Seeds per field divided by the depth of the furrow gives seeds per volume; the only care is units. A nanometre is 1e-7 centimetres.
fn concentration(dose_per_cm2: f64, depth_nm: f64) -> f64 {
    todo!("dose over depth, with the depth in centimetres")
}

fn main() {
    let implants = [("threshold adjust", 1e12, 50.0), ("source and drain", 1e15, 30.0), ("deep well", 1e13, 1000.0)];
    for (name, dose, depth) in implants {
        let c = concentration(dose, depth);
        println!("{}: {:.1e} per cm3, {:.0} strangers per million", name, c, c / 5e22 * 1e6);
    }
}
```

```rust-solution
fn concentration(dose_per_cm2: f64, depth_nm: f64) -> f64 {
    dose_per_cm2 / (depth_nm * 1e-7)
}

fn main() {
    let implants = [("threshold adjust", 1e12, 50.0), ("source and drain", 1e15, 30.0), ("deep well", 1e13, 1000.0)];
    for (name, dose, depth) in implants {
        let c = concentration(dose, depth);
        println!("{}: {:.1e} per cm3, {:.0} strangers per million", name, c, c / 5e22 * 1e6);
    }
}
```

### Letter 20: On the Oxide and the Gift That Chose Silicon

Dear Reader,

I have told you that silicon was chosen for its abundance and for its band gap, and both are true, but neither is the reason. Germanium has a band gap too, a smaller one that makes faster transistors, and the first transistor ever built, at Bell Laboratories in 1947, was germanium. For a decade germanium was the semiconductor. Then silicon displaced it so completely that the word for the industry became the name of the element, and the cause was not the silicon itself but its *rust*. This letter is about silicon dioxide, the oxide that silicon grows on its own skin, and about how a single chemical property decided the course of the twentieth century.

Heat a silicon wafer in a furnace with oxygen flowing over it, at 900 to 1,200 °C, and its surface oxidises: silicon atoms at the top bind with oxygen and become silicon dioxide, glass. This is *thermal oxidation*, and it has three properties which, taken together, are a gift. First, the oxide is an insulator of the highest quality, with a band gap around nine electron volts, able to withstand fields of ten million volts per centimetre before it breaks down. Second, it is *grown*, not deposited, so it is bonded to the crystal beneath it atom by atom, with almost no loose ends at the boundary; and a boundary without loose ends is a boundary without traps for the electrons that must run along it. Third, the growth is *self-limiting*: once a layer of oxide exists, new oxygen must diffuse through it to reach fresh silicon, so the thicker the oxide the slower it grows. Thin oxides grow fast and thick ones slowly, which means that a thickness can be set with great precision by time and temperature, and a thin film is easier to make exactly than a thick one. Add that the oxide dissolves in hydrofluoric acid while silicon does not, so it can be patterned and removed at will, and that it stops dopants, so it can serve as the stencil for a diffusion or an implant, and you have one material that is at once insulator, protector, mask and gate.

Germanium's oxide has none of this. It is water-soluble; a germanium wafer washed in water loses its skin. It is unstable at the temperatures of processing. It cannot protect a surface, cannot serve as a mask, and cannot form a gate. So the *planar process*, invented at Fairchild in 1959, in which every transistor on a wafer is made at once by patterning layers from above, became possible on silicon and impossible on germanium, and the MOSFET, whose gate is nothing but a slab of oxide with a conductor on top, became a silicon device. The industry did not choose silicon. Silicon's oxide chose the industry. Had the chemistry of germanium been slightly different, the chips in your pocket would be a different colour and a different company would be rich.

You have the same story in your kitchen. Iron rusts: its oxide is porous and flaky, it lets air through to the metal beneath, and an iron pot left in the rain is eaten through in a season. Aluminium does not rust in this way, though it is far more eager to react with oxygen than iron is. The reason is that aluminium's oxide forms instantly as a dense, hard, transparent skin a few nanometres thick, which seals the metal from the air so completely that the reaction stops the moment it has begun. The aluminium pots cast from scrap by the smiths of Kano and Suame Magazine, hammered from old engine blocks and poured in sand moulds, stay bright for a lifetime because they wear their own oxide as armour. Silicon is aluminium; germanium is iron. A self-sealing oxide, adherent and dense and insoluble, is the property that makes a material fit to be built upon, whether the thing built is a cooking pot that must survive a thousand fires or a transistor that must survive a thousand process steps. The isomorphism is exact: in both cases what matters is not the metal but the quality of the skin it grows, and a material that cannot keep its own skin cannot be trusted with anyone else's structure.

The oxide has one more role, the greatest, as the *gate dielectric*: the thin insulator between the gate and the channel through which the gate's field reaches and commands the electrons. The strength of that command depends on the oxide's capacitance, which rises as the oxide thins, C = k·ε₀·A/t, so every generation thinned the oxide to keep its grip on a smaller transistor. By the middle of the 2000s the gate oxide was about 1.2 nanometres thick: five atoms. At five atoms the insulator ceased to insulate in the ordinary sense. Electrons, which are waves as well as particles, do not need a door to pass a wall so thin; they *tunnel* through it, and the leakage current grows exponentially as the wall thins, so that a chip's gates were leaking as much power as its switching consumed. Thinning had reached the atom, and the atom is the end.

The escape was to change the material rather than the thickness. Capacitance depends on k, the dielectric constant, as much as on t. Silicon dioxide has k ≈ 3.9. Hafnium dioxide has k around 20 to 25. A film of hafnium oxide five or six times thicker than the silicon oxide it replaces gives the same capacitance, the same grip on the channel, while being thick enough that tunnelling almost stops. This is the *high-k* dielectric, introduced into production in 2007, and it came with a second change forced by the first: the polysilicon gate that had sat on the oxide for forty years did not sit well on hafnium oxide, so the gate became metal again, as it had been at the very beginning. The hafnium oxide is laid, as the last letter promised, by atomic layer deposition, cycle by cycle, because a film whose whole virtue is to be a few atoms thick must be made by counting atoms.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 160" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- SiO2 stack -->
  <rect x="60" y="100" width="180" height="40" fill="#9e9684"/>
  <rect x="60" y="94" width="180" height="6" fill="#8fb8de"/>
  <rect x="60" y="54" width="180" height="40" fill="#c9a96e"/>
  <text x="150" y="80" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">gate</text>
  <text x="150" y="126" text-anchor="middle" fill="#1a1a1a" font-size="11">silicon channel</text>
  <text x="250" y="100" text-anchor="start" fill="#8fb8de" font-size="9">SiO₂, k ≈ 3.9</text>
  <text x="250" y="111" text-anchor="start" fill="#9e9684" font-size="9">1.2 nm: five atoms</text>
  <text x="150" y="30" text-anchor="middle" fill="#9e9684" font-size="10">electrons tunnel through</text>
  <!-- HfO2 stack -->
  <rect x="330" y="100" width="180" height="40" fill="#9e9684"/>
  <rect x="330" y="68" width="180" height="32" fill="#48a6a6"/>
  <rect x="330" y="28" width="180" height="40" fill="#c9a96e"/>
  <text x="420" y="54" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">metal gate</text>
  <text x="420" y="88" text-anchor="middle" fill="#1a1a1a" font-size="10">HfO₂, k ≈ 20–25</text>
  <text x="420" y="126" text-anchor="middle" fill="#1a1a1a" font-size="11">silicon channel</text>
  <text x="420" y="156" text-anchor="middle" fill="#9e9684" font-size="10">same capacitance, five times thicker: tunnelling stops</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Two gate stacks with the same grip on the channel. The high-k oxide buys back thickness by raising k instead of lowering t.</figcaption>
</figure>

I want you to notice the shape of this history, because it recurs. A property of matter, discovered and not designed, made an industry possible. The industry rode that property for fifty years, thinning the oxide generation after generation. Then it met a wall that was not an engineering wall but a physical one, the thickness of five atoms and the wave nature of the electron, and it did not break through the wall; it went around, by finding another property of matter, the high dielectric constant of a metal oxide, that had been waiting in the periodic table all along. The gift that chose silicon was the first of these gifts. Hafnium was the second. There is no reason to think they are the last. The elements were all made in stars long before anyone needed them, with their oxides and their dielectric constants fixed, and chipmaking is in large part the slow discovery of which gift answers which need.

```rust-exercise
//! task: This program believes the oxide grows at a steady rate, as if fresh silicon were always at the surface. But the growth is self-limiting: new oxygen must diffuse through the glass already made. Deal and Grove wrote the law as x² + A·x = B·t, with A = 165 nm and B = 11700 nm² per hour for dry oxygen at 1,000 °C. Solve it for the thickness x and watch the doubling of time stop doubling the oxide.
//! expect: 1 h in the furnace: 53.5 nm
//! expect: 2 h in the furnace: 91.3 nm
//! expect: 4 h in the furnace: 149.0 nm
//! expect: 8 h in the furnace: 234.4 nm
//! hint: It is a quadratic in x with a positive root: x = (−A + √(A² + 4·B·t)) / 2. When x is small the x² term hardly matters and growth is linear; when x is large it dominates and growth slows to a square root.
const A: f64 = 165.0;
const B: f64 = 11700.0;

fn oxide_nm(hours: f64) -> f64 {
    B * hours / A
}

fn main() {
    for hours in [1.0, 2.0, 4.0, 8.0] {
        println!("{:.0} h in the furnace: {:.1} nm", hours, oxide_nm(hours));
    }
}
```

```rust-solution
const A: f64 = 165.0;
const B: f64 = 11700.0;

fn oxide_nm(hours: f64) -> f64 {
    (-A + (A * A + 4.0 * B * hours).sqrt()) / 2.0
}

fn main() {
    for hours in [1.0, 2.0, 4.0, 8.0] {
        println!("{:.0} h in the furnace: {:.1} nm", hours, oxide_nm(hours));
    }
}
```

### Letter 21: On Metal Layers and the City Built Upward

Dear Reader,

When the implants are annealed and the gates are in place, the transistors are finished, and the wafer, seen in cross-section, is a thin band of structure at the very surface of the silicon, a few hundred nanometres deep, in which tens of billions of switches lie in rows. They are useless. Not one of them is connected to another. The whole of the chip's intelligence, the gates and adders and memory cells of our second part, exists only as a *plan of wires*, and the wires have yet to be laid. This letter is about the wires, and it will take us from the silicon upward through a dozen storeys of metal to the top of the chip, and it will show you that a processor, seen from above, is a city.

The first contact is the hardest. Each transistor's source, drain and gate must be reached by a conductor, and the holes for these contacts are the smallest features on the chip, a few tens of nanometres across and several times deeper than they are wide. They are etched through an insulating layer down to the silicon, lined with a thin barrier, and filled with tungsten or, lately, cobalt or ruthenium, by chemical vapour deposition, which can fill a deep narrow hole because its gas reaches the bottom. The surface is then planarised by CMP, the polishing of the sixteenth letter, so that what remains is a flat insulating plain studded with millions of tiny metal plugs, one above every terminal. This is the ground floor.

Above the plugs rise the *interconnect layers*, and a modern chip has ten to fifteen of them. Each layer is a plane of parallel wires in insulation, and between each pair of layers is a plane of *vias*, short vertical pillars that connect a wire on one level to a wire on the next. The lowest layers are the finest: wires some twenty to thirty nanometres wide at the leading edge, packed at a pitch not much larger, running short distances to join a transistor to its immediate neighbours, which is where most connections go. Each layer upward is wider, thicker and more widely spaced than the one below, by a factor of roughly one and a half or two, until the top layers are wires a micrometre or more across and many micrometres thick, carrying power and the clock across the whole die. The reason for the hierarchy is resistance: a wire's resistance rises as it narrows, and a signal that must cross the whole chip on a narrow wire would arrive late and faint, so long journeys are taken on wide wires and short ones on narrow, and the vias are the stairways between.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="40" y="196" width="400" height="24" fill="#9e9684"/>
  <text x="240" y="213" text-anchor="middle" fill="#1a1a1a" font-size="10">silicon: transistors</text>
  <!-- contacts -->
  <g fill="#48a6a6">
    <rect x="70" y="182" width="5" height="14"/><rect x="110" y="182" width="5" height="14"/><rect x="150" y="182" width="5" height="14"/><rect x="190" y="182" width="5" height="14"/><rect x="230" y="182" width="5" height="14"/><rect x="270" y="182" width="5" height="14"/><rect x="310" y="182" width="5" height="14"/><rect x="350" y="182" width="5" height="14"/><rect x="390" y="182" width="5" height="14"/>
  </g>
  <!-- M1 -->
  <g fill="#c9a96e">
    <rect x="60" y="172" width="26" height="8"/><rect x="100" y="172" width="26" height="8"/><rect x="140" y="172" width="26" height="8"/><rect x="180" y="172" width="26" height="8"/><rect x="220" y="172" width="26" height="8"/><rect x="260" y="172" width="26" height="8"/><rect x="300" y="172" width="26" height="8"/><rect x="340" y="172" width="26" height="8"/><rect x="380" y="172" width="26" height="8"/>
  </g>
  <!-- vias + M2 -->
  <g fill="#48a6a6"><rect x="70" y="160" width="6" height="12"/><rect x="190" y="160" width="6" height="12"/><rect x="310" y="160" width="6" height="12"/></g>
  <g fill="#c9a96e"><rect x="56" y="148" width="60" height="12"/><rect x="136" y="148" width="60" height="12"/><rect x="216" y="148" width="60" height="12"/><rect x="296" y="148" width="60" height="12"/><rect x="376" y="148" width="50" height="12"/></g>
  <!-- M3 -->
  <g fill="#48a6a6"><rect x="80" y="132" width="8" height="16"/><rect x="320" y="132" width="8" height="16"/></g>
  <g fill="#c9a96e"><rect x="52" y="116" width="120" height="16"/><rect x="200" y="116" width="120" height="16"/><rect x="348" y="116" width="80" height="16"/></g>
  <!-- M4 -->
  <g fill="#48a6a6"><rect x="140" y="94" width="10" height="22"/></g>
  <g fill="#c9a96e"><rect x="48" y="72" width="200" height="22"/><rect x="272" y="72" width="160" height="22"/></g>
  <!-- M5 top -->
  <g fill="#48a6a6"><rect x="300" y="42" width="14" height="30"/></g>
  <rect x="44" y="12" width="392" height="30" fill="#c9a96e"/>
  <text x="240" y="32" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">power and clock</text>
  <!-- labels -->
  <text x="460" y="180" fill="#9e9684" font-size="9">M1 fine, short</text>
  <text x="460" y="128" fill="#9e9684" font-size="9">M3 wider</text>
  <text x="460" y="88" fill="#9e9684" font-size="9">M4 wider still</text>
  <text x="460" y="30" fill="#9e9684" font-size="9">top: widest</text>
  <text x="460" y="155" fill="#48a6a6" font-size="9">vias climb</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The interconnect, in section (not to scale). Gold is copper wire, teal the vias between levels. A real chip has ten to fifteen such storeys.</figcaption>
</figure>

The wires are copper, and the way copper is laid is a lesson in turning a vice into a method. Copper conducts better than aluminium, which it replaced in the late 1990s, but it has two faults: it diffuses readily into silicon and poisons transistors, and it forms no gas with any etchant, so it cannot be plasma-etched into lines. The fab therefore does not etch copper at all. It etches *trenches* into the insulator where the wires are to run, lines the trenches with a thin barrier of tantalum nitride that copper cannot cross, sputters a seed of copper over everything, and then *electroplates* copper from a bath until the trenches are overfilled and the whole wafer is sheathed in metal. Then CMP grinds the surface down until the insulator reappears and only the copper in the trenches remains, flush with the plain. The process is called *damascene*, after the inlaid metalwork of Damascus, and if you have watched a Tuareg smith in Agadez cut a channel into a piece of ebony, press silver wire into it and file the whole flush, you have seen a damascene process done by hand: shape the groove, overfill it with the precious metal, remove the excess until the pattern lies level with its ground. In the *dual damascene* variant the via and the wire above it are etched as one cavity and filled with one plating, saving a cycle for each of a dozen layers. Between the wires the insulator is no longer plain oxide but a *low-k* material, porous and carbon-doped, or even air gaps, because wires that run side by side form capacitors and a signal on one must charge the space between them before it can arrive.

<figure class="art"><img src="art/silicon/stack.webp" srcset="art/silicon/stack-700.webp 700w, art/silicon/stack.webp 1400w" sizes="(max-width: 760px) 100vw, 700px" width="1400" height="979" alt="A city of copper wires in layers above a field of tiny transistors: the lowest layers fine and dense, the upper layers wide, with vertical pillars joining them" loading="lazy" decoding="async"><figcaption>The metal layers above the transistors. The lowest wires are the finest and the most crowded; each layer up is wider and sparser, like lanes becoming highways; the pillars are vias.</figcaption></figure>

Fly over Lagos at night and you are looking at a chip's interconnect, and the correspondence is not loose. In Mushin and Ajegunle the streets are narrow, dense and short; every house opens onto one, and each street serves only the houses along it. These are the first metal layer, the fine wires that join a transistor to its neighbours, numerous beyond counting and none of them long. Above them, in the sense of the hierarchy, are the collector roads, wider and fewer, onto which the streets drain. Above those, Ikorodu Road and the Apapa-Oshodi Expressway, wide and fast and few, carrying traffic that has far to go. And above everything the Third Mainland Bridge, a single immense conductor carrying the island's lifeblood across the lagoon, the power rail of the city. The traffic planner's rule is the chip designer's rule exactly: short trips on narrow roads, long trips on wide ones, and a change of level, an interchange, wherever a trip changes category. A city in which every journey had to be made on side streets would be a city in which nothing arrived, and a city of nothing but expressways would have no room for houses. The ratio of widths, the number of levels, the placing of the interchanges: these are *the same problem* in asphalt and in copper, the delivery of flow across a plane under the constraint that wide channels are fast and few and narrow ones are slow and many, and Lagos and the processor solved it the same way because there is only one way.

The implications reach further than you might think. In the early decades the transistors were slow and the wires were fast, and a chip's speed was the speed of its switches. Today it is reversed: a signal crossing a modern die on its wires takes longer than the gates it passes through, and a large share of a processor's energy is spent not in computing but in charging and discharging the wires between the computing. This is why the architecture letters to come will dwell so much on *locality*, on keeping data near the place it is used: every nanometre of wire costs time and power, and the city is now limited more by its roads than by its houses. It is also why the newest chips are experimenting with putting the power rails *beneath* the transistors, on the back of the wafer, so that the top storeys are freed for signals; the city is digging a metro.

Stand back and count the storeys. Ten to fifteen levels of copper, each patterned by its own lithography, each polished flat before the next is laid, each connected to its neighbours by vias in their hundreds of millions, the whole rising perhaps ten micrometres above the silicon, a tenth of the thickness of a hair, and containing within that height, on a chip the size of a thumbnail, more kilometres of wire than there are roads in Lagos. We did not design the shape of this city from nothing; the hierarchy of roads is forced on anyone who must move flow across a plane, and it would be found by any civilisation building either chips or cities. What we did was discover that copper could be inlaid like silver in ebony, and polished like a floor, and stacked like a mud wall, and that the same rules which lay out a metropolis would lay out a thinking machine.

```rust-exercise
//! task: A signal must cross a millimetre of copper, and the question is whether to send it down a Mushin side street or over the Third Mainland Bridge. Write `resistance_ohm(length_um, width_nm, thickness_nm)` for a square-sectioned copper wire, R = ρ·L/(w·t), with ρ = 1.7 × 10⁻⁸ ohm-metres. The capacitance, 0.2 femtofarads per micrometre, and the RC delay are already reckoned; compare them with one tick of a 4 gigahertz clock.
//! expect: 30 nm wire, 1 mm long: 18889 ohm, 3777.8 ps
//! expect: 60 nm wire, 1 mm long: 4722 ohm, 944.4 ps
//! expect: 1000 nm wire, 1 mm long: 17 ohm, 3.4 ps
//! expect: one tick at 4 GHz: 250 ps
//! hint: Put everything in metres before you divide: a micrometre is 1e-6 m and a nanometre 1e-9 m. Halving the width quarters the cross-section, so the resistance, and the delay, go up fourfold.
const RHO: f64 = 1.7e-8;

fn resistance_ohm(length_um: f64, width_nm: f64, thickness_nm: f64) -> f64 {
    todo!("rho L over the cross-section, all in metres")
}

fn main() {
    let length_um = 1000.0;
    for width in [30.0, 60.0, 1000.0] {
        let r = resistance_ohm(length_um, width, width);
        let c = 0.2e-15 * length_um;
        println!("{:.0} nm wire, 1 mm long: {:.0} ohm, {:.1} ps", width, r, r * c * 1e12);
    }
    println!("one tick at 4 GHz: {:.0} ps", 1e12 / 4e9);
}
```

```rust-solution
const RHO: f64 = 1.7e-8;

fn resistance_ohm(length_um: f64, width_nm: f64, thickness_nm: f64) -> f64 {
    RHO * (length_um * 1e-6) / ((width_nm * 1e-9) * (thickness_nm * 1e-9))
}

fn main() {
    let length_um = 1000.0;
    for width in [30.0, 60.0, 1000.0] {
        let r = resistance_ohm(length_um, width, width);
        let c = 0.2e-15 * length_um;
        println!("{:.0} nm wire, 1 mm long: {:.0} ohm, {:.1} ps", width, r, r * c * 1e12);
    }
    println!("one tick at 4 GHz: {:.0} ps", 1e12 / 4e9);
}
```

### Letter 22: On EUV and the Light Made from Tin

Dear Reader,

Return to the limit I set aside in the seventeenth letter: a lens cannot draw a line much finer than the wavelength of the light it focuses. For twenty years the industry printed with ultraviolet light of 193 nanometres, and by every trick of optics, water between lens and wafer, masks whose shapes were pre-distorted to come out right, patterns split across two or three exposures, it drew lines of thirty nanometres and less, a sixth of the wavelength, which is like writing fine script with a brush six times wider than the strokes. Each trick added masks, steps, and cost. The honest way forward was shorter light, and the next light available was not a little shorter but *fourteen times* shorter: 13.5 nanometres, the *extreme ultraviolet*. This letter is about the machine that makes and uses that light, which took three decades and tens of billions of dollars to build, and which only one company in the world can make.

The first difficulty is that there is no lamp or laser for 13.5 nanometres. Light of that wavelength is emitted by matter heated to the temperature of a star's interior, and so the machine makes a star, fifty thousand times a second. A stream of droplets of molten tin, each about thirty micrometres across, is fired across a vacuum chamber. As each droplet passes a chosen point, a laser pulse strikes it and flattens it into a disc; then a second, far stronger pulse from a carbon-dioxide laser of tens of kilowatts vaporises the disc into a plasma at several hundred thousand degrees, and in that plasma, tin ions stripped of a dozen electrons emit, among much else, light at 13.5 nanometres. The flash lasts less than a millionth of a second; the next droplet is already in flight. Behind the plasma a curved collector mirror gathers the light and sends it on. Of the laser's power, a small percentage emerges as useful EUV, a few hundred watts; the rest is heat and tin debris, which coats the collector and must be cleaned away by hydrogen gas flowing in the chamber, which combines with the tin and carries it off.

The second difficulty is that 13.5 nanometre light is absorbed by everything. Air absorbs it, so the whole path from source to wafer is in vacuum. Glass absorbs it, so there can be no lens, and the machine's optics are mirrors, and even ordinary mirrors absorb it, so these are not ordinary mirrors but *multilayer* mirrors, forty or fifty alternating layers of molybdenum and silicon, each a few nanometres thick, so arranged that the faint reflection from each boundary adds in step with the others, like the reflection from an oil film that makes one colour bright. Even so, a perfect multilayer mirror reflects about seventy percent of the light and swallows the rest. There are some ten or eleven mirrors between the plasma and the wafer, counting the mask, which is itself a mirror carrying its pattern as an absorbing film on a reflecting ground. Seventy percent raised to the eleventh power is about two percent. Of every hundred photons the tin plasma gives up, two reach the resist. This is why the source must be so bright and why the industry waited years for it to be bright enough to print a wafer in less than a minute.

You have heard this arithmetic before, from the drummers. A message sent across the Yoruba country by talking drum went from village to village, each drummer hearing and repeating, and every repetition lost a little: a phrase blurred, a tone misheard. Ten relays and the message is a shadow of itself. So the drummers kept the message short and loud and the relays few, and the best drummers were valued because they lost least. The mirror chain is a relay of drummers, each passing on seven parts in ten of what it received, and the optical designers fight exactly the drummers' fight: fewer mirrors if the geometry can bear it, each mirror as faithful as can be made, and the source as loud as physics allows. A message loses by its weakest relay, a light by its worst mirror, and both are governed by the same multiplication.

The mirrors themselves are the third difficulty, and the one that most nearly makes the machine impossible. A mirror used for imaging must be shaped to its ideal form within a small fraction of the wavelength it reflects, and at 13.5 nanometres that fraction is a few tens of *picometres*, a fraction of the size of an atom. The company that makes them, Zeiss in Oberkochen, likes to say that if one of its EUV mirrors were enlarged to the size of Germany, its tallest bump would be a tenth of a millimetre high. Translate it: a mirror the size of Nigeria, from Sokoto to Calabar, with no hill on it higher than a grain of fine flour. Such a surface is not ground; it is corrected atom by atom with an ion beam, measured by interferometry against reference surfaces as perfect as itself, and the whole assembly of mirrors is held in alignment against vibration and heat to a tolerance that would be undone by a footstep in the next room, were the machine not built to swallow footsteps.

Now the machine. It is the size of a bus and weighs some 180 tonnes; it is shipped in dozens of containers aboard several cargo aircraft and takes months to assemble on site. It holds the wafer on a stage that moves at speed and settles to within a nanometre, and scans the mask's image across each field while both move in opposite directions. It costs, in its first generation, roughly 150 to 200 million dollars; the newer *high-NA* version, with larger mirrors that gather light more sharply and print finer lines, is reported at roughly twice that. It is made by one company, ASML of Veldhoven in the Netherlands, which does not make the mirrors (Zeiss) or the laser (Trumpf, in Germany) or most of its many thousand other parts, but which alone knows how to make them work together. There is no second supplier because the problem required a quarter of a century of continuous spending by a consortium of the whole industry before it worked at all, and no one else began when it began. A handful of these machines, perhaps a few dozen built each year, print the finest layers of every leading-edge chip on earth.

And the light is made from *tin*. The element whose ions glow at 13.5 nanometres is the metal of cassiterite, the ore that has been dug on the Jos Plateau since before colonial times and made Nigeria, for much of the twentieth century, one of the world's great tin producers, and that is dug today by hand in the hills of North Kivu. I do not know whose tin fills the droplet generator in Veldhoven; the quantities are small and the sources many. But the atom is the same atom, with the same electrons at the same energies, and when a Jos miner holds a lump of cassiterite he holds the element that, stripped of its outer electrons by a laser, gives off the light that writes the world's thoughts. That is worth a moment. The frontier of the industry, its most exotic and expensive act, depends on a property of a common metal that no one chose: that tin, of all the elements, when heated to a star's temperature, happens to glow most brightly at a wavelength that molybdenum and silicon, layered, happen to reflect. The machine is the most complex that humans have built. The reason it works is a coincidence in the periodic table, found and used.

```rust-exercise
//! task: Two sums from the tin star. First, the energy a photon carries, E = hc/λ, with hc = 1239.84 electron-volt-nanometres: write `photon_ev(wavelength_nm)`. Second, the drummers' relay: each multilayer mirror passes on 70 percent of what it receives, and there are eleven between the plasma and the resist. Write `relayed_percent(reflectivity, mirrors)`.
//! expect: 193 nm photon: 6.42 eV
//! expect: 13.5 nm photon: 91.84 eV
//! expect: 11 mirrors at 70%: 2.0% of the light reaches the resist
//! hint: The photon is a division. The relay is a multiplication repeated once per mirror, which is `powi`, and the drummers' lesson is that the losses multiply rather than add.
fn photon_ev(wavelength_nm: f64) -> f64 {
    todo!("hc over lambda")
}

fn relayed_percent(reflectivity: f64, mirrors: i32) -> f64 {
    todo!("reflectivity to the power of the number of mirrors, as a percentage")
}

fn main() {
    for wavelength in [193.0, 13.5] {
        println!("{} nm photon: {:.2} eV", wavelength, photon_ev(wavelength));
    }
    println!("11 mirrors at 70%: {:.1}% of the light reaches the resist", relayed_percent(0.7, 11));
}
```

```rust-solution
fn photon_ev(wavelength_nm: f64) -> f64 {
    1239.84 / wavelength_nm
}

fn relayed_percent(reflectivity: f64, mirrors: i32) -> f64 {
    reflectivity.powi(mirrors) * 100.0
}

fn main() {
    for wavelength in [193.0, 13.5] {
        println!("{} nm photon: {:.2} eV", wavelength, photon_ev(wavelength));
    }
    println!("11 mirrors at 70%: {:.1}% of the light reaches the resist", relayed_percent(0.7, 11));
}
```

### Letter 23: On the Node and the Honest Naming of Small Things

Dear Reader,

Every year a company announces a new chip and calls it "5 nanometre" or "3 nanometre", and every year the number falls, and the reader who has followed us this far is entitled to ask: five nanometres of *what*? The honest answer is: of nothing. There is no feature on a "3 nanometre" chip that measures 3 nanometres. The gate is perhaps fifteen nanometres long; the narrowest wires are twenty or more; the spacing between gates is something like fifty. The number is a name, and this letter is about what the name once meant, why it stopped meaning it, what actually changed in the transistor as the names fell, and how to measure smallness honestly.

The name was once true. In the 1990s a *process node* was named for the length of its transistor's gate, and a 350 nanometre process had gates 350 nanometres long. Gordon Moore had observed in 1965 that the number of components on a chip was doubling every year, and in 1975 revised it to every two years, and the industry took the observation as a schedule: shrink every dimension by a factor of about 0.7 each generation, so that the area halves and twice as many transistors fit. For a while the gate length kept pace with the name. Then, around the turn of the century, the gate stopped shrinking as fast as the rest, because a very short gate loses control of its channel, yet the names kept falling on Moore's schedule, as a kind of promise that the chip was, in some overall sense, as improved as the next step would have made it. By the time of "7 nanometre" the name had no physical referent at all; it meant "the generation after 10".

What was actually happening in the transistor is more interesting than the name. The planar MOSFET of our sixth letter is a flat channel under a flat gate, and as the gate shortens the drain's field reaches under it toward the source, and the transistor begins to leak when it should be off. A gate commanding a channel from one side only is a herdsman with one dog. In 2011 the first *FinFET* went into production: the channel was stood up on its edge as a thin vertical fin, and the gate was draped over it on three sides, top and both flanks, so that the field closed around the channel and the drain could no longer reach beneath it. Leakage fell; the gate could be shortened again. A decade later the fin was cut into a stack of thin horizontal *nanosheets*, each wrapped by the gate on all four sides: *gate-all-around*. The herdsman now has a fence. These were the real advances behind the names, and they were not shrinks at all but changes of shape, each buying back control that the shrinking had spent.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 170" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- planar -->
  <rect x="30" y="100" width="140" height="40" fill="#9e9684"/>
  <rect x="60" y="92" width="80" height="8" fill="#8fb8de"/>
  <rect x="60" y="88" width="80" height="4" fill="#48a6a6"/>
  <rect x="60" y="58" width="80" height="30" fill="#c9a96e"/>
  <text x="100" y="156" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">planar</text>
  <text x="100" y="30" text-anchor="middle" fill="#9e9684" font-size="9">gate on one side</text>
  <!-- finfet -->
  <rect x="210" y="120" width="140" height="20" fill="#9e9684"/>
  <rect x="266" y="60" width="28" height="60" fill="#8fb8de"/>
  <path d="M250 120 L250 54 L310 54 L310 120 L300 120 L300 64 L260 64 L260 120 Z" fill="#48a6a6"/>
  <path d="M236 120 L236 42 L324 42 L324 120 L310 120 L310 54 L250 54 L250 120 Z" fill="#c9a96e"/>
  <text x="280" y="156" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">FinFET</text>
  <text x="280" y="30" text-anchor="middle" fill="#9e9684" font-size="9">gate on three sides</text>
  <!-- GAA -->
  <rect x="390" y="120" width="140" height="20" fill="#9e9684"/>
  <rect x="420" y="40" width="80" height="80" fill="#c9a96e"/>
  <g fill="#48a6a6"><rect x="428" y="50" width="64" height="18"/><rect x="428" y="74" width="64" height="18"/><rect x="428" y="98" width="64" height="18"/></g>
  <g fill="#8fb8de"><rect x="432" y="54" width="56" height="10"/><rect x="432" y="78" width="56" height="10"/><rect x="432" y="102" width="56" height="10"/></g>
  <text x="460" y="156" text-anchor="middle" fill="#c9a96e" font-size="11" font-weight="bold">gate-all-around</text>
  <text x="460" y="30" text-anchor="middle" fill="#9e9684" font-size="9">gate wraps every sheet</text>
  <text x="280" y="12" text-anchor="middle" fill="#9e9684" font-size="9">blue = channel, teal = oxide, gold = gate, grey = substrate; seen end-on along the channel</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Three generations of grip. The channel does not shrink so much as the gate learns to surround it.</figcaption>
</figure>

A second law was quietly dying while the names fell. In 1974 Robert Dennard observed that if you shrink a transistor's dimensions by a factor k and lower its voltage by the same factor, its power falls by k², so that a chip packed with twice the transistors in the same area draws the same power as before, and may run faster into the bargain. This *Dennard scaling* was the real engine of the golden decades: every generation gave more transistors, more speed and no more heat, for free. It ended around 2005. The voltage could not keep falling, because a transistor's threshold, the voltage at which it begins to turn on, is set by thermal physics, roughly a few tenths of a volt, and below it the switch leaks whatever its size. Once voltage stopped falling, every shrink brought more transistors into the same area at the same voltage, and the power density rose. Clock speeds, which had climbed for thirty years, stopped near four gigahertz, where they remain. The transistors still multiplied; the chip simply could not afford to run them all at once. The thirty-second letter is about that wall. Here I want only to mark that the name "nanometre" kept falling through this change as if nothing had happened, and that is the clearest proof it had become a name.

How then shall we measure smallness honestly? By what the chip actually offers. The *contacted gate pitch*, the distance from one transistor's gate to the next in a row, is roughly 45 to 50 nanometres at the leading edge today. The *minimum metal pitch*, the spacing of the finest wires, is in the twenties. And the figure that matters to a designer, the *transistor density*, is roughly 200 to 300 million transistors per square millimetre for the densest logic, and the honest generations are those in which this number rises. Add to it power per operation and cost per transistor, and you have the measures by which a process should be judged. None of them is a single nanometre figure. Some in the industry have proposed abandoning the nanometre name for a density metric; the names have not changed, because a falling number is easier to sell than a rising one.

The market taught you this long ago. In Lagos the measure for garri or rice is the *paint rubber*, the emptied four-litre paint bucket, and a trader sells "one rubber" at a price. But buckets can be shallow, and buyers who were cheated once learned to look into the bucket and ask about its depth, and the careful ones carry a scale and buy by weight. The name "one rubber" is the node name: a label that once referred to a known quantity and continued to be used after the quantity drifted. The weight is the density. Every market that trades in names must eventually produce buyers who insist on measures, and the proverb the Yoruba apply to the matter applies to chips: *orúkọ rere ò ṣe é fi owó rà*, a good name cannot be bought with money; it has to be earned by what is actually in the bucket. There is no dishonesty in the industry's names that the Oyingbo buyer would not recognise, and no remedy she has not already found.

Why dwell on a matter of naming? Because the whole of this book's promise is that you should see the thing itself and not its label, and the node name is where the label most tempts us. What has truly happened, from 1971 to today, is that the gate pitch has fallen from ten micrometres to fifty nanometres, two hundredfold, while the gate has changed shape twice to keep its grip; that the voltage fell from five volts to under one and then stopped; that the number of transistors a dollar buys has risen a hundred million times and has lately slowed. These are measurable, and they are magnificent, and they do not need a fictitious nanometre to be so. Moore's law was never a law. It was an observation about how much a determined industry could do each year when it decided to, and the honest wonder is not that a number fell on schedule but that human beings, generation after generation, found a new shape, a new material, a new light, exactly when the old one ran out, and that the periodic table had each of them waiting.

```rust-exercise
//! task: Look into the bucket. A two-input NAND, four transistors, occupies a cell three contacted gate pitches wide and six metal pitches tall. Write `density_mtr_per_mm2(gate_pitch_nm, metal_pitch_nm)`: the millions of transistors that fit in a square millimetre of such cells. Then notice that nothing on the "3 nm" line measures three nanometres.
//! expect: "7 nm": gate pitch 57, metal pitch 40 -> 97 million transistors per mm2
//! expect: "5 nm": gate pitch 51, metal pitch 30 -> 145 million transistors per mm2
//! expect: "3 nm": gate pitch 48, metal pitch 24 -> 193 million transistors per mm2
//! hint: Four transistors over the cell's area in square nanometres gives transistors per nm²; a square millimetre is 10¹² of those, and a million is 10⁶. The weight, not the name of the rubber.
fn density_mtr_per_mm2(gate_pitch_nm: f64, metal_pitch_nm: f64) -> f64 {
    todo!("4 transistors in a cell 3 gate pitches by 6 metal pitches, per square millimetre, in millions")
}

fn main() {
    for (name, gate_pitch, metal_pitch) in [("7 nm", 57.0, 40.0), ("5 nm", 51.0, 30.0), ("3 nm", 48.0, 24.0)] {
        println!("\"{}\": gate pitch {}, metal pitch {} -> {:.0} million transistors per mm2", name, gate_pitch, metal_pitch, density_mtr_per_mm2(gate_pitch, metal_pitch));
    }
}
```

```rust-solution
fn density_mtr_per_mm2(gate_pitch_nm: f64, metal_pitch_nm: f64) -> f64 {
    let cell_nm2 = 3.0 * gate_pitch_nm * 6.0 * metal_pitch_nm;
    4.0 / cell_nm2 * 1e12 / 1e6
}

fn main() {
    for (name, gate_pitch, metal_pitch) in [("7 nm", 57.0, 40.0), ("5 nm", 51.0, 30.0), ("3 nm", 48.0, 24.0)] {
        println!("\"{}\": gate pitch {}, metal pitch {} -> {:.0} million transistors per mm2", name, gate_pitch, metal_pitch, density_mtr_per_mm2(gate_pitch, metal_pitch));
    }
}
```

### Letter 24: On Yield, Defects and the Room Cleaner Than Any Hospital

Dear Reader,

Walk through Kano in the harmattan and the air is brown with dust; a cubic metre of it carries hundreds of micrograms of fine particles, each a grain of the Sahara too small to see and small enough to breathe. Now consider the wafer of our last letters, on which wires twenty nanometres wide run at a pitch of forty. A single harmattan grain, a micrometre across, settling on such a wafer during lithography, would cover fifty wires and shadow the resist beneath it, and whatever lay there would not be printed. Scaled to a human street, the grain is a boulder a hundred metres across falling onto a lane two metres wide. This letter is about dust, about what a speck costs, about the arithmetic by which that cost is calculated, and about the rooms built to keep the specks out, which are the cleanest places human beings have made.

A cleanroom is classified by the number of particles in a cubic metre of its air. Ordinary city air holds, in round figures, tens of millions of particles half a micrometre or larger per cubic metre. A hospital operating theatre, built to keep germs off an open wound, is typically held to a few hundred thousand of such particles; in the international scale it is ISO class 7 or 6. A fab's lithography bay is ISO class 3 or better, which permits at most a thousand particles of a tenth of a micrometre and a mere thirty-five of half a micrometre, and the enclosed environments in which wafers actually travel, sealed pods and the interiors of the tools, approach ISO class 1: ten particles of a tenth of a micrometre in a whole cubic metre, and none larger. The air is cleaner than an operating theatre by a factor of ten thousand. It is achieved by forcing filtered air down from the entire ceiling, through filters that catch nearly everything larger than a tenth of a micrometre, in a smooth vertical flow of about half a metre a second, through a perforated floor and round again, so that any particle that enters is swept down and out before it can drift onto a wafer.

The greatest source of particles in a cleanroom is the people, who shed skin, hair, fibres and droplets at every movement by the million, and so the people are sealed into suits that cover everything but the eyes, breathe through masks, enter through air showers, and move slowly. The lights are yellow, because the resist is sensitive to blue and ultraviolet, and a white lamp would expose it. The building floats on its own foundation to shut out vibration; the temperature is held within a fraction of a degree, because a wafer that warms by a degree expands by a few tens of nanometres across its width and is no longer aligned to the mask. Everything in the room that can be is made of materials that shed nothing. And still the particles come, from the chemicals, from the machines themselves, from the wafers rubbing their carriers, and still a fraction of the dies on every wafer are born dead.

Here is the arithmetic of that fraction, and it is one of the two or three most consequential formulas in the industry. Suppose the defects that kill a die, specks, pinholes, a bridged wire, are scattered at random over the wafer with a *density* D, so many per square centimetre. A die of area A is good only if no defect fell within it, and if the defects are random the probability that none fell within an area A is the Poisson probability of zero events, Y = e^(−A·D). Yield falls exponentially with the area of the die. Let us work it, with D = 0.1 defects per square centimetre, a respectable value for a mature process. A small die of one square centimetre, 100 square millimetres, the size of a phone's processor, yields e^(−0.1) ≈ 0.905: ninety good dies in a hundred. A large die of eight square centimetres, 800 square millimetres, near the largest a scanner's field can print and the size of a flagship GPU, yields e^(−0.8) ≈ 0.449: fewer than half. The large die is punished twice. A 300 millimetre wafer, about 707 square centimetres, holds roughly 640 of the small dies after the unusable edge is discounted, of which some 580 are good; it holds only about 65 of the large dies, of which about 29 are good. Twenty times the area, twenty times fewer dies per wafer, and then half of those thrown away: the large die costs, per good chip, some forty times what the small one costs from the same wafer. This single inequality explains why GPUs are expensive, why the industry is cutting its largest chips into *chiplets*, and why a fab that lowers D by a hair has gained a fortune.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 200" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- small dies -->
  <clipPath id="w1"><circle cx="110" cy="100" r="80"/></clipPath>
  <circle cx="110" cy="100" r="80" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <g clip-path="url(#w1)" stroke="#1a1a1a" stroke-width="1">
    <rect x="30" y="20" width="160" height="160" fill="#48a6a6"/>
    <path d="M30 20 H190 M30 40 H190 M30 60 H190 M30 80 H190 M30 100 H190 M30 120 H190 M30 140 H190 M30 160 H190 M30 180 H190 M50 20 V180 M70 20 V180 M90 20 V180 M110 20 V180 M130 20 V180 M150 20 V180 M170 20 V180" fill="none"/>
    <g fill="#cd5c5c"><rect x="70" y="60" width="20" height="20"/><rect x="130" y="40" width="20" height="20"/><rect x="110" y="120" width="20" height="20"/><rect x="50" y="140" width="20" height="20"/><rect x="150" y="140" width="20" height="20"/></g>
  </g>
  <text x="110" y="196" text-anchor="middle" fill="#9e9684" font-size="10">small dies: 5 defects, 5 lost of ~48</text>
  <!-- large dies, same 5 defects -->
  <clipPath id="w2"><circle cx="400" cy="100" r="80"/></clipPath>
  <circle cx="400" cy="100" r="80" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <g clip-path="url(#w2)" stroke="#1a1a1a" stroke-width="1">
    <rect x="320" y="20" width="160" height="160" fill="#48a6a6"/>
    <g fill="#cd5c5c"><rect x="320" y="60" width="60" height="40"/><rect x="380" y="20" width="60" height="40"/><rect x="380" y="100" width="60" height="40"/><rect x="320" y="140" width="60" height="40"/><rect x="440" y="140" width="60" height="40"/></g>
    <path d="M320 20 H480 M320 60 H480 M320 100 H480 M320 140 H480 M320 180 H480 M320 20 V180 M380 20 V180 M440 20 V180" fill="none"/>
  </g>
  <circle cx="80" cy="70" r="3" fill="#1a1a1a"/><circle cx="140" cy="50" r="3" fill="#1a1a1a"/><circle cx="120" cy="130" r="3" fill="#1a1a1a"/><circle cx="60" cy="150" r="3" fill="#1a1a1a"/><circle cx="160" cy="150" r="3" fill="#1a1a1a"/>
  <circle cx="370" cy="70" r="3" fill="#1a1a1a"/><circle cx="430" cy="50" r="3" fill="#1a1a1a"/><circle cx="410" cy="130" r="3" fill="#1a1a1a"/><circle cx="350" cy="150" r="3" fill="#1a1a1a"/><circle cx="450" cy="150" r="3" fill="#1a1a1a"/>
  <text x="400" y="196" text-anchor="middle" fill="#9e9684" font-size="10">large dies: the same 5 defects, 5 lost of ~12</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The same wafer, the same five specks. Red dies are dead. A speck costs a tiny die or a huge one alike, which is why the huge one is dear.</figcaption>
</figure>

<!-- LAB:silicon-wafer -->

The honest footnote to the formula is that defects are not perfectly random; they cluster, near the edge, along a scratch, where a tool misbehaved, and clustering is kinder to large dies than Poisson predicts, since several defects falling on one die kill it only once. Fabs therefore use refined models with a clustering parameter, and the Poisson formula is the upper bound of the damage. But the shape of the truth is Poisson's: yield falls with area as an exponential falls, and every engineer in the industry carries e^(−AD) in their head as a farmer carries the rains.

A farmer, indeed, would have found this law without a fab. Picture a field of okra after a hailstorm, with the stones fallen at random. Divide the field into small beds and most beds escaped untouched; divide the same field into a few great beds and nearly every bed has a stone in it. The hail is the same; the counting is different; and if the crop can be sold only by the unbroken bed, the farmer with small beds eats and the farmer with large beds does not. The defect density is the hail's density per hectare, the die is the bed, and the exponential is simply the arithmetic of how likely it is that nothing fell in a given patch. Every market woman who sorts a crate of tomatoes from Jos into the whole, the bruised and the spoiled knows the practice that follows from this law, and the industry calls it *binning*. A large die whose defect fell in one of its many identical units, a core, a shader block, a bank of memory, is not thrown away; the dead unit is disabled with a fuse and the chip is sold as a smaller model. The same silicon leaves the fab as three products at three prices, as the same crate of tomatoes leaves the market at three prices, and in both cases the sorting turns what would have been loss into a lower grade. Chips are also sorted by *speed*: each die is tested at rising clock rates, and the ones that stay correct at the highest rate are sold as the fastest model, the others as slower ones. The dies are brothers from one wafer, differing only in where the specks fell and how their atoms happened to settle, and the price list is a map of chance.

Think, finally, of what a cleanroom is. It is a place where the ordinary condition of the earth, which is to be covered with dust, has been suspended by force, so that a surface can stay as pure as it was polished for the weeks it takes to build a city on it. Nothing in the universe is naturally that clean; not the deep sea, not the high air, not the space between the planets, which has its own dust. And the arithmetic that justifies the expense is a formula a shepherd could discover by counting hailstones on his beds. The grandest building and the simplest exponential, each demanding the other: this is the pattern of the industry, and it would be the pattern of any beings, anywhere, who tried to draw something small on something large in a dusty world.

```rust-exercise
//! task: The hail has fallen on the okra beds. With defects scattered at random at a density D per square centimetre, a die of area A survives with Poisson's probability of no stone in its bed, Y = e^(−A·D). Write `yield_fraction(die_mm2, defects_per_cm2)`; the dies per wafer are counted for you, and the program will tell the market woman how many good chips each wafer brings.
//! expect: 100 mm2 die at D=0.1: 640 on the wafer, yield 90.5%, 579 good
//! expect: 800 mm2 die at D=0.1: 64 on the wafer, yield 44.9%, 29 good
//! expect: 800 mm2 die at D=0.05: 64 on the wafer, yield 67.0%, 43 good
//! hint: The area is given in square millimetres and the density per square centimetre; a hundred of the one make the other. Then `(-a * d).exp()`.
fn dies_per_wafer(diameter_mm: f64, die_mm2: f64) -> f64 {
    let pi = std::f64::consts::PI;
    (pi * diameter_mm * diameter_mm / (4.0 * die_mm2) - pi * diameter_mm / (2.0 * die_mm2).sqrt()).floor()
}

fn yield_fraction(die_mm2: f64, defects_per_cm2: f64) -> f64 {
    todo!("Poisson's zero: e to the minus area times density")
}

fn main() {
    for (die, d) in [(100.0, 0.1), (800.0, 0.1), (800.0, 0.05)] {
        let dies = dies_per_wafer(300.0, die);
        let y = yield_fraction(die, d);
        println!("{:.0} mm2 die at D={}: {:.0} on the wafer, yield {:.1}%, {:.0} good", die, d, dies, y * 100.0, (dies * y).round());
    }
}
```

```rust-solution
fn dies_per_wafer(diameter_mm: f64, die_mm2: f64) -> f64 {
    let pi = std::f64::consts::PI;
    (pi * diameter_mm * diameter_mm / (4.0 * die_mm2) - pi * diameter_mm / (2.0 * die_mm2).sqrt()).floor()
}

fn yield_fraction(die_mm2: f64, defects_per_cm2: f64) -> f64 {
    (-(die_mm2 / 100.0) * defects_per_cm2).exp()
}

fn main() {
    for (die, d) in [(100.0, 0.1), (800.0, 0.1), (800.0, 0.05)] {
        let dies = dies_per_wafer(300.0, die);
        let y = yield_fraction(die, d);
        println!("{:.0} mm2 die at D={}: {:.0} on the wafer, yield {:.1}%, {:.0} good", die, d, dies, y * 100.0, (dies * y).round());
    }
}
```

### Letter 25: On Packaging and the Die Wired to the World

Dear Reader,

A finished wafer carries hundreds of dies, each a complete processor, and not one of them can be used. Their terminals are pads of copper a few tens of micrometres across, open to the air; their wires are twenty nanometres wide; their silicon is as brittle as glass and is in fact a glass's cousin. The circuit board of a phone or a server, by contrast, is a world of millimetres: tracks a tenth of a millimetre wide, solder joints half a millimetre across, connectors you can see. Between the nanometre world of the die and the millimetre world of the board there is a gap of a thousandfold in scale, and the *package* is the structure built to bridge it. This letter is about that bridge, which was once an afterthought and is now where much of the newest ingenuity in the industry lives.

First the wafer is tested, as the next letter will describe, and each bad die is marked. Then the wafer is *thinned* from the back, ground from 775 micrometres down to a few hundred, or to fifty or less if the die is to be stacked, and *diced*: cut along the narrow streets between dies by a diamond-edged blade spinning at tens of thousands of revolutions a minute under a stream of water, or by a laser focused inside the silicon that cracks it cleanly along a line. The good dies are picked up one by one by a vacuum tip and placed onto their carrier.

Two families of connection then exist. In *wire bonding*, the older and still the most widespread, the die is glued face-up onto a substrate, and a machine draws a wire of gold or copper, some twenty micrometres thick, finer than a hair, from each pad on the die to a matching pad on the substrate, welding each end with heat, pressure and ultrasound in a motion so fast that a bonder lays a dozen wires a second, a loop of gold arching from the chip like a tiny bridge. In *flip-chip*, the die is turned face-down, and every pad carries a *bump* of solder; the die is set on the substrate bump-to-pad and heated until the bumps melt and join, so that hundreds or thousands of connections are made at once, and the shortest possible path runs from each pad straight down. Flip-chip is how every processor of consequence is now attached. The gap under the die is filled with a resin, and a metal lid or heat spreader is fixed over it with a thermal paste, since the die must now give up its heat through its back.

Beneath the die lies the *substrate*, which is the bridge proper: a laminate of several layers of fine copper tracks in resin, whose top face receives the die's bumps at a pitch of a hundred micrometres or so, and whose bottom face carries *solder balls* at a pitch of half a millimetre to a millimetre, in a grid, the *ball grid array*, which will be soldered to the board. The tracks inside fan out from the fine pitch above to the coarse pitch below, level by level, each level a little wider, exactly as the chip's own metal layers did from the transistor to the top. Then the package is sealed, marked, tested again, and shipped in trays. The whole operation is called the *back end*, and much of the world's is done not in the fabs' countries but in Malaysia, Vietnam, the Philippines and China, and in one place in Africa, a plant outside Casablanca, of which the forty-sixth letter will say more.

Look at how goods reach a market in Lagos and you will see the package already built, in bags and boxes rather than copper. A forty-foot container arrives at Apapa holding a single commodity in bulk, rice from Thailand, let us say, several hundred bags. The bags are loaded onto trucks, a few dozen to each, and driven to the wholesale market at Mile 12 or Daleko. There the bags are opened and the rice sold by the measure to retailers, who carry it to a hundred neighbourhood stalls, who sell it by the cup. Container to truck to bag to measure to cup: at every stage the quantity divides and the number of channels multiplies, and the grain in the cup is the same grain that lay in the container; only its *packaging* has changed, so that it can pass from a port built for ships to a hand built for cups. The package of a chip is this chain run in the other direction and frozen in copper: the die speaks in ten thousand signals at a pitch of fifty micrometres; the bumps gather them at a hundred; the substrate fans them to a thousand balls at a millimetre; the board carries them to a connector you can hold. A port cannot sell by the cup and a stall cannot unload a ship, and a board cannot meet a die. Between any two worlds whose scales differ by a thousand there must stand a chain of repackaging, and the chain has the same shape whether it carries rice or electrons: each stage a *fan-out*, each stage a translation, nothing created and nothing lost.

Now the newest chapter, where the package stopped being a wrapper and became part of the architecture. The yield law of the last letter punishes large dies, and the most powerful processors want to be very large. The answer is to build them from several smaller dies, *chiplets*, each with a high yield, each perhaps made on a different process, the compute on the newest node and the slower input-output on an older and cheaper one, and to join them in the package so tightly that they behave as one. The joining is done on a silicon *interposer*: a plain wafer of silicon, carrying no transistors, patterned with a few layers of very fine wiring by the same lithography as a chip, and pierced with *through-silicon vias*, copper pillars a few micrometres across drilled right through the thinned silicon from face to back. The chiplets are flipped onto the interposer at a bump pitch of tens of micrometres, thousands of connections to the square millimetre, and the interposer sits on the substrate. This arrangement, with the chiplets side by side on a silicon floor, is called *2.5D* packaging.

The crowning case is *high-bandwidth memory*, HBM, the memory that sits beside every GPU in a data centre. A GPU needs to drink data faster than any wires to a separate chip on the board could supply. So the memory is brought *into the package*: eight, twelve or sixteen dies of DRAM are thinned to a few tens of micrometres, pierced with through-silicon vias, and stacked on top of one another like the storeys of a building, each storey wired to the next by thousands of micro-bumps or by direct copper-to-copper bonding, and the whole tower set on the interposer a few millimetres from the GPU. Each stack speaks over a thousand wires at once, and a single stack delivers on the order of a terabyte per second. The thirty-sixth letter will show why this width matters more than almost anything else to a GPU; here the point is structural. The memory and the processor are no longer two chips on a board but two neighbours in one package, and the package has become the city plan.

Consider what the package is, then. It is an embassy, a building whose whole purpose is to let two worlds of different scale and different language do business, with its fine side facing the die and its coarse side facing the board, and its interior nothing but translation. The ancient trade routes needed such places, Kano and Timbuktu and Zanzibar, where the camel load became the donkey load and the gold dust became the coin, and the cities that stood at the joints between scales grew rich on nothing but the joining. The chip has rediscovered them. The frontier of computing, which for fifty years was the transistor, is now also the bump, the via and the stack, the humble business of joining, and the most advanced object in the world is advanced in part because someone learned to pack it as a market woman packs rice.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 190" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- board -->
  <rect x="20" y="166" width="520" height="14" fill="#9e9684"/>
  <text x="280" y="177" text-anchor="middle" fill="#1a1a1a" font-size="9">circuit board</text>
  <!-- BGA balls -->
  <g fill="#c9a96e"><circle cx="70" cy="159" r="6"/><circle cx="120" cy="159" r="6"/><circle cx="170" cy="159" r="6"/><circle cx="220" cy="159" r="6"/><circle cx="270" cy="159" r="6"/><circle cx="320" cy="159" r="6"/><circle cx="370" cy="159" r="6"/><circle cx="420" cy="159" r="6"/><circle cx="470" cy="159" r="6"/></g>
  <!-- substrate -->
  <rect x="40" y="128" width="480" height="24" fill="#48a6a6"/>
  <text x="280" y="144" text-anchor="middle" fill="#1a1a1a" font-size="10">substrate: fans out from 0.1 mm to 1 mm</text>
  <!-- interposer -->
  <rect x="90" y="104" width="380" height="16" fill="#8fb8de"/>
  <text x="280" y="116" text-anchor="middle" fill="#1a1a1a" font-size="9">silicon interposer, through-silicon vias</text>
  <g fill="#c9a96e"><rect x="120" y="120" width="4" height="8"/><rect x="200" y="120" width="4" height="8"/><rect x="280" y="120" width="4" height="8"/><rect x="360" y="120" width="4" height="8"/><rect x="440" y="120" width="4" height="8"/></g>
  <!-- GPU die -->
  <rect x="110" y="60" width="180" height="40" fill="#c9a96e"/>
  <text x="200" y="84" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">GPU die</text>
  <!-- micro bumps -->
  <g fill="#1a1a1a"><rect x="120" y="100" width="3" height="4"/><rect x="140" y="100" width="3" height="4"/><rect x="160" y="100" width="3" height="4"/><rect x="180" y="100" width="3" height="4"/><rect x="200" y="100" width="3" height="4"/><rect x="220" y="100" width="3" height="4"/><rect x="240" y="100" width="3" height="4"/><rect x="260" y="100" width="3" height="4"/><rect x="280" y="100" width="3" height="4"/></g>
  <!-- HBM stack -->
  <g fill="#cd5c5c" stroke="#1a1a1a" stroke-width="1"><rect x="330" y="92" width="120" height="8"/><rect x="330" y="83" width="120" height="8"/><rect x="330" y="74" width="120" height="8"/><rect x="330" y="65" width="120" height="8"/><rect x="330" y="56" width="120" height="8"/><rect x="330" y="47" width="120" height="8"/><rect x="330" y="38" width="120" height="8"/><rect x="330" y="29" width="120" height="8"/></g>
  <text x="390" y="22" text-anchor="middle" fill="#cd5c5c" font-size="10" font-weight="bold">HBM: 8 DRAM dies stacked</text>
  <text x="200" y="50" text-anchor="middle" fill="#9e9684" font-size="9">micro-bumps, tens of µm pitch</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">A 2.5D package in section: GPU and a memory tower side by side on a silicon interposer, the substrate below translating fine pitch to coarse, the balls meeting the board.</figcaption>
</figure>

```rust-exercise
//! task: The rice at Apapa is repackaged at every stage, and so are the die's signals: pads along the edges for wire bonding, bumps over the whole face for flip-chip, balls over the substrate. Write `along_the_edges` (four sides, one pad per pitch) and `over_the_face` (a square grid, one connection per pitch in each direction), both from a side and a pitch in micrometres.
//! expect: wire bond, 10 mm die at 50 um pitch: 800 pads along the edges
//! expect: flip-chip, 10 mm die at 100 um pitch: 10000 bumps over the face
//! expect: interposer, 10 mm die at 40 um pitch: 62500 micro-bumps over the face
//! expect: ball grid, 32 mm substrate at 1000 um pitch: 1024 balls over the face
//! hint: The edges grow with the side; the face grows with its square. Count how many pitches fit along one side, then use that count once for an edge and twice for a face.
fn along_the_edges(side_um: u32, pitch_um: u32) -> u32 {
    todo!("pads around the perimeter")
}

fn over_the_face(side_um: u32, pitch_um: u32) -> u32 {
    todo!("connections in a grid")
}

fn main() {
    println!("wire bond, 10 mm die at 50 um pitch: {} pads along the edges", along_the_edges(10_000, 50));
    println!("flip-chip, 10 mm die at 100 um pitch: {} bumps over the face", over_the_face(10_000, 100));
    println!("interposer, 10 mm die at 40 um pitch: {} micro-bumps over the face", over_the_face(10_000, 40));
    println!("ball grid, 32 mm substrate at 1000 um pitch: {} balls over the face", over_the_face(32_000, 1000));
}
```

```rust-solution
fn along_the_edges(side_um: u32, pitch_um: u32) -> u32 {
    4 * (side_um / pitch_um)
}

fn over_the_face(side_um: u32, pitch_um: u32) -> u32 {
    let per_side = side_um / pitch_um;
    per_side * per_side
}

fn main() {
    println!("wire bond, 10 mm die at 50 um pitch: {} pads along the edges", along_the_edges(10_000, 50));
    println!("flip-chip, 10 mm die at 100 um pitch: {} bumps over the face", over_the_face(10_000, 100));
    println!("interposer, 10 mm die at 40 um pitch: {} micro-bumps over the face", over_the_face(10_000, 40));
    println!("ball grid, 32 mm substrate at 1000 um pitch: {} balls over the face", over_the_face(32_000, 1000));
}
```

### Letter 26: On Testing and the Trial of Every Path

Dear Reader,

We have built the chip and wired it to the world. One question remains before it can be sold, and it is a question that grows harder with every generation: does it work? A modern processor holds tens of billions of transistors and, more to the point, hundreds of millions of flip-flops, the memory elements of our tenth letter, each holding one bit of the machine's state. The number of states such a machine can be in is two raised to that power, a number beside which the atoms of the universe are a rounding error. You cannot test them. You cannot even test every transistor individually, since none of them can be reached from outside; they are buried under fifteen storeys of copper and sealed in a package with a thousand balls. And yet every chip that ships has been tested, and nearly every faulty one caught. This letter is about how a thing is tested that cannot be inspected: by designing it, from the first, to testify about itself.

The first trial comes while the dies are still on the wafer. A *probe card*, a plate carrying thousands of fine needles arranged to match the die's pads, is pressed down onto one die at a time; the needles make contact, power is applied, and a tester the size of a wardrobe runs the die through its paces and records the verdict in a *wafer map*, the map of good and bad of the last letter's picture. Dies that fail are never packaged. In the streets between the dies, where the saw will later cut, the fab has placed small *test structures*: single transistors, lone wires, chains of contacts, which the probes measure for threshold, resistance and leakage, so that the process itself is examined on every wafer, independently of whether the dies work. This is sampling, as the cocoa graders at Tema cut open a few hundred beans from a lot to judge the lot: not every bean is examined, but the beans examined are chosen to speak for the rest.

But the dies themselves must be tested whole, and here is the problem of reach. A fault in a gate deep in the middle of the chip shows itself only if the gate's inputs can be driven to the values that expose it and its output can be seen from outside, and in ordinary operation the inputs of an inner gate are set by flip-flops that are set by other gates set by other flip-flops, through a history of thousands of clock cycles that no tester could reproduce for every possible fault. The solution is called *scan*, and it is the single most important idea in testing. Every flip-flop on the chip is given a second input and a small switch. In normal operation the switch connects it to the logic as designed. In *test mode* the switch connects each flip-flop's output to the next flip-flop's input, so that all the flip-flops of the chip, or of a region of it, form one long *shift register*, a chain in which a bit entered at one end moves one place along the chain at each clock pulse. The tester shifts a pattern of bits into the chain, so that every flip-flop holds exactly the value the tester chose. Then it switches to normal mode for a single clock cycle, during which every gate on the chip computes from those values and the results are captured into the flip-flops. Then it switches back to test mode and shifts the chain out, reading every captured bit, while shifting the next pattern in behind. The chip's entire hidden state has been set and read through a few pins. Controllability and observability, which the inner logic never had, have been given to it by a chain.

You have held a scan chain in your hand if you have handled a string of prayer beads, a *tasbih*, or a Maasai woman's beadwork before it is sewn. A thousand beads on one string cannot be examined all at once, but the string can be drawn through the fingers so that each bead passes in turn, and a cracked one is found by touch though it lay in the middle of the strand; and the string can be *re-threaded* with any sequence of beads one wishes to test the pattern. The flip-flops are the beads, the test mode is the string that joins them, the clock is the hand that draws the string one bead along, and the tester's pins are the fingers at the end. Serial access to a parallel thing: that is the idea in both media, and it rests on the same insight, that a thousand objects that cannot be reached individually can all be reached if they can be made, for the moment, into a line.

Which patterns to shift in? Not random ones. The chip's designers run a program that imagines each possible fault in turn, a wire stuck at one, a wire stuck at zero, a gate too slow to settle in time, and computes a pattern of flip-flop values that would make that fault visible at some flip-flop after one cycle. This is *automatic test pattern generation*, and it produces thousands of patterns which together expose more than ninety-nine percent of the modelled faults. The tester holds the patterns and the answers the design *should* give, computed by simulation before the chip existed, and the chip's answer is compared bit for bit. A chip is never asked whether it works; it is asked a few thousand questions whose answers are known, and judged on them.

Some parts of the chip are too large or too regular to test by scan, and these test themselves. The great arrays of SRAM that make up most of a processor's area are exercised by *built-in self-test* engines on the chip, small circuits that march a sequence of writes and reads through every cell, in patterns designed to catch the ways memory fails, a cell that cannot hold a one, a cell that flips its neighbour, and that report only the result. Where a cell is found bad, the engine programs a fuse that swaps in a spare row or column that the designers built in for this purpose, and the memory is *repaired* on the spot: the yield of the last letter is improved after the fact. Logic too can be tested by self-test, a pattern generator feeding pseudo-random values into the scan chains and a *signature* register compacting all the outputs into one short word, which is compared with the known good signature. Here the chip resembles the griot who, at the end of a recitation of a thousand lines, is checked not line by line but by the final sum that only a true recitation yields; a single wrong word anywhere changes the signature, and the whole is vouched for by one.

Then the chip is packaged and tested again, through its balls, in a *final test*; and the chips destined for long lives are *burned in*, run for hours at high temperature and raised voltage, because the components that fail do so disproportionately in their first hours, infant mortality, and a chip that survives its burn-in has passed through the dangerous valley of the bathtub curve and will likely live for years. The last trial is the system test, in which the chip is put into a real board and asked to boot. All of this is costly; a substantial fraction of the price of a chip is the price of proving it works. Designers now speak of *design for test* as they speak of design for speed, and a chip's test architecture, its chains, its self-test engines, its fuses, is planned before its first gate is drawn.

I find this the most human part of the whole story. We have made an object we cannot look inside, with more states than there are particles, and we have not despaired of knowing whether it is sound. Instead we built into it, from the beginning, the means of its own examination: a string through every bead, a sum at the end of every recitation, a confession wired into the silence. The palaver tree holds that a thing can be judged fairly only if it is allowed to speak; the chip speaks because it was designed to, and in a few seconds on the tester it says, in its own voice and in no other way we could have heard, that every path in it was tried and found true. From the furnace of the fourteenth letter to this bench, nothing has been seen; everything has been *inferred*, by chemistry, by light, by counting ions, by polishing to the atom, by the yield of a wafer and the signature of a chain. The whole chain from quartz to chip is an act of faith disciplined by measurement at every step, and it works, and the thing it makes is the thing that will now, in the letters to come, begin to think.

```rust-exercise
//! task: A chip is never asked whether it works; it is asked questions whose answers are known. Here is one AND gate with three wires, each of which might be stuck at 0 or stuck at 1: six possible faults. Write `faults_caught`, which counts how many of the six are exposed by at least one test pattern, a fault being exposed when the faulty gate answers differently from the good one.
//! expect: 1 patterns: 3 of 6 faults, 50%
//! expect: 2 patterns: 5 of 6 faults, 83%
//! expect: 3 patterns: 6 of 6 faults, 100%
//! hint: Loop over wire 0, 1, 2 and over stuck-at 0 and 1; for each fault, ask whether any pattern makes `and_gate` with the fault disagree with `and_gate` without it.
// wire 0 is input a, wire 1 is input b, wire 2 is the output
fn and_gate(a: u8, b: u8, fault: Option<(usize, u8)>) -> u8 {
    let (a, b) = match fault {
        Some((0, v)) => (v, b),
        Some((1, v)) => (a, v),
        _ => (a, b),
    };
    match fault {
        Some((2, v)) => v,
        _ => a & b,
    }
}

fn faults_caught(patterns: &[(u8, u8)]) -> usize {
    todo!("for each of the 6 faults, does some pattern make the faulty answer differ from the good one?")
}

fn main() {
    let sets: [&[(u8, u8)]; 3] = [&[(1, 1)], &[(1, 1), (0, 1)], &[(1, 1), (0, 1), (1, 0)]];
    for patterns in sets {
        let n = faults_caught(patterns);
        println!("{} patterns: {} of 6 faults, {}%", patterns.len(), n, 100 * n / 6);
    }
}
```

```rust-solution
fn and_gate(a: u8, b: u8, fault: Option<(usize, u8)>) -> u8 {
    let (a, b) = match fault {
        Some((0, v)) => (v, b),
        Some((1, v)) => (a, v),
        _ => (a, b),
    };
    match fault {
        Some((2, v)) => v,
        _ => a & b,
    }
}

fn faults_caught(patterns: &[(u8, u8)]) -> usize {
    let mut caught = 0;
    for wire in 0..3 {
        for stuck in 0..2u8 {
            let exposed = patterns.iter().any(|&(a, b)| and_gate(a, b, Some((wire, stuck))) != and_gate(a, b, None));
            if exposed {
                caught += 1;
            }
        }
    }
    caught
}

fn main() {
    let sets: [&[(u8, u8)]; 3] = [&[(1, 1)], &[(1, 1), (0, 1)], &[(1, 1), (0, 1), (1, 0)]];
    for patterns in sets {
        let n = faults_caught(patterns);
        println!("{} patterns: {} of 6 faults, {}%", patterns.len(), n, 100 * n / 6);
    }
}
```

## Part V: The Processor

### Letter 27: On the Pipeline and the Assembly Line of Thought

Dear Reader,

We left the processor in Letter 12 as a single instruction walking alone through the hardware: fetched from memory, decoded, executed in the ALU, perhaps touching memory, and at last written back into a register. Five steps, and in that letter the river waited while the lock-keeper performed each one. Now a question every chip designer has had to answer. If each of those five steps takes about one clock tick, must an instruction take five ticks? And if so, how does a core that beats three billion times a second manage to finish not one instruction every five beats, but several every beat?

The answer was discovered rather than invented, and it was discovered first in factories. Consider what the five steps need. Fetching needs the instruction memory and the program counter. Decoding needs the decoder and the register file. Executing needs the ALU. The memory step needs the data cache. Write-back needs the register file's write port. These are five different pieces of hardware. When an instruction is in the ALU, the fetch unit is idle; when it is being fetched, the ALU is idle. In the simple design of Letter 12, four-fifths of the processor is doing nothing at any moment. The waste is not in the transistors. It is in the schedule.

So we overlap. While instruction 1 is in the execute stage, instruction 2 is being decoded and instruction 3 is being fetched. Each stage hands its result to the next at the clock edge, through a row of flip-flops (the two who hold each other up, from Letter 10) called pipeline registers. The first instruction still takes five ticks from entry to exit; its latency has not changed. But once the pipeline is full, one instruction completes every tick. Latency is the time one thing takes; throughput is how many things finish per unit of time. The pipeline leaves the first alone and multiplies the second by five.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 190" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <text x="60" y="18" fill="#9e9684" font-size="10">clock tick →</text>
  <text x="90" y="34" fill="#9e9684" font-size="10" text-anchor="middle">1</text>
  <text x="145" y="34" fill="#9e9684" font-size="10" text-anchor="middle">2</text>
  <text x="200" y="34" fill="#9e9684" font-size="10" text-anchor="middle">3</text>
  <text x="255" y="34" fill="#9e9684" font-size="10" text-anchor="middle">4</text>
  <text x="310" y="34" fill="#9e9684" font-size="10" text-anchor="middle">5</text>
  <text x="365" y="34" fill="#9e9684" font-size="10" text-anchor="middle">6</text>
  <text x="420" y="34" fill="#9e9684" font-size="10" text-anchor="middle">7</text>
  <text x="475" y="34" fill="#9e9684" font-size="10" text-anchor="middle">8</text>
  <text x="30" y="60" fill="#c9a96e" font-size="11" text-anchor="middle">I1</text>
  <g stroke="#c9a96e" stroke-width="2" fill="none"><rect x="65" y="44" width="50" height="22" rx="3"/><rect x="120" y="44" width="50" height="22" rx="3"/><rect x="175" y="44" width="50" height="22" rx="3"/><rect x="230" y="44" width="50" height="22" rx="3"/><rect x="285" y="44" width="50" height="22" rx="3"/></g>
  <g fill="#c9a96e" font-size="10" text-anchor="middle"><text x="90" y="59">F</text><text x="145" y="59">D</text><text x="200" y="59">X</text><text x="255" y="59">M</text><text x="310" y="59">W</text></g>
  <text x="30" y="92" fill="#8fb8de" font-size="11" text-anchor="middle">I2</text>
  <g stroke="#8fb8de" stroke-width="2" fill="none"><rect x="120" y="76" width="50" height="22" rx="3"/><rect x="175" y="76" width="50" height="22" rx="3"/><rect x="230" y="76" width="50" height="22" rx="3"/><rect x="285" y="76" width="50" height="22" rx="3"/><rect x="340" y="76" width="50" height="22" rx="3"/></g>
  <g fill="#8fb8de" font-size="10" text-anchor="middle"><text x="145" y="91">F</text><text x="200" y="91">D</text><text x="255" y="91">X</text><text x="310" y="91">M</text><text x="365" y="91">W</text></g>
  <text x="30" y="124" fill="#48a6a6" font-size="11" text-anchor="middle">I3</text>
  <g stroke="#48a6a6" stroke-width="2" fill="none"><rect x="175" y="108" width="50" height="22" rx="3"/><rect x="230" y="108" width="50" height="22" rx="3"/><rect x="285" y="108" width="50" height="22" rx="3"/><rect x="340" y="108" width="50" height="22" rx="3"/><rect x="395" y="108" width="50" height="22" rx="3"/></g>
  <g fill="#48a6a6" font-size="10" text-anchor="middle"><text x="200" y="123">F</text><text x="255" y="123">D</text><text x="310" y="123">X</text><text x="365" y="123">M</text><text x="420" y="123">W</text></g>
  <text x="30" y="156" fill="#cd5c5c" font-size="11" text-anchor="middle">I4</text>
  <g stroke="#cd5c5c" stroke-width="2" fill="none"><rect x="230" y="140" width="50" height="22" rx="3"/><rect x="285" y="140" width="50" height="22" rx="3"/><rect x="340" y="140" width="50" height="22" rx="3"/><rect x="395" y="140" width="50" height="22" rx="3"/><rect x="450" y="140" width="50" height="22" rx="3"/></g>
  <g fill="#cd5c5c" font-size="10" text-anchor="middle"><text x="255" y="155">F</text><text x="310" y="155">D</text><text x="365" y="155">X</text><text x="420" y="155">M</text><text x="475" y="155">W</text></g>
  <line x1="310" y1="40" x2="310" y2="170" stroke="#9e9684" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="310" y="184" fill="#9e9684" font-size="10" text-anchor="middle">at tick 5, all five stages are busy</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The five-stage pipeline: Fetch, Decode, eXecute, Memory, Write-back. Each instruction still takes five ticks; from tick 5 on, one finishes every tick.</figcaption>
</figure>

Now the complications, because the schedule is not free. A hazard is any situation in which the next instruction cannot proceed on the next tick, and there are three kinds. A structural hazard is two instructions needing the same hardware at once, two needing the single memory port, and it is cured by building a second port. A data hazard is subtler. Suppose instruction 1 computes `r3 = r1 + r2` and instruction 2 computes `r5 = r3 * 2`. Instruction 2 reaches its execute stage one tick after instruction 1 did, and it needs `r3`, but instruction 1 has not yet written `r3` back; the sum is sitting in a pipeline register two stages downstream. The honest fix is to stall: insert a bubble, an empty slot, and wait two ticks. The clever fix is forwarding: run a wire from the ALU's output straight back to its own input, so the sum is available on the very next tick without passing through the register file at all. Forwarding removes most data stalls but not all. A value loaded from memory is not known until the memory stage, one stage later than the ALU, so an instruction that uses a just-loaded value must wait one bubble no matter what. Compilers know this and try to place an unrelated instruction in the gap.

The third kind is the control hazard, and it will occupy the whole of Letter 29. When the instruction is a branch, `if x < 10, go to line 40`, the fetch unit must decide which instruction to fetch next on this very tick, but the comparison that decides it will not be computed until the execute stage, two ticks later. Either the pipeline waits two ticks at every branch, or it guesses. Since roughly one instruction in five or six is a branch, waiting would throw away a third of the machine's speed. Everyone guesses.

Here is the isomorphism, and it is exact. Drive into Nnewi, in Anambra State, to the Innoson Vehicle Manufacturing plant, and walk the line. A chassis enters at one end. At the first station it receives its axles; at the next, its body shell; then the paint booth; then the trim, seats and dashboard and wiring; then inspection; then it rolls out. One vehicle takes many hours from the first station to the last. But the line does not build one vehicle at a time. While one body is in the paint booth, the next chassis is receiving its axles and the one before is being trimmed. Every station is busy every hour. The time for one vehicle, its latency, is unchanged; the vehicles per day, the throughput, is multiplied by the number of stations. And the hazards are there too. If the trim station needs a dashboard that the sub-assembly shop has not finished, the station waits, and the bubble is a vehicle-sized gap travelling down the line. If the shop hands the finished dashboard straight across the aisle instead of sending it to the parts store and requisitioning it back, that is forwarding. If the order for the next vehicle has not been confirmed, bus or truck, the first station cannot know which chassis to mount: that is the control hazard. The plant manager at Nnewi and the architect at a chip company are solving one scheduling problem in different media, and they arrive at the same solutions because the structure of the problem permits no others.

Modern cores push far beyond five stages. A high-performance core today has something like fourteen to twenty, because shorter stages mean less logic between flip-flops, and less logic means a faster clock (Letter 11: the beat cannot go faster than the slowest path). It also runs several pipelines side by side, a superscalar design fetching and decoding four, six or eight instructions a tick. But every extra stage raises the price of a wrong guess. When a branch is mispredicted, everything fetched after it in those twenty stages is thrown away. The deeper the line, the more vehicles are half-built when the order turns out to have been wrong. That tension, between a deep pipeline's clock speed and the cost of a flush, shaped processor design for thirty years, and it is the reason the next three letters exist.

Consider what has happened. We have not made any transistor faster. We have not made any step shorter. We have only refused to let hardware stand idle, and the machine became five times, then twenty times, more capable. Throughput is a property not of parts but of arrangement. The same truth that makes a factory in Nnewi profitable makes a phone in Kano responsive, and it was waiting there, in the geometry of time, to be seen.

```rust-exercise
//! task: At Nnewi, one vehicle still takes every station's time; the line only refuses to let a station stand idle. Write `on_the_line`: the ticks for `n` instructions through `k` stages once they overlap, the first taking all `k` stages and every one after it finishing one tick later. `one_at_a_time` is the schedule of Letter 12 and is given.
//! expect: 5 stages, 1 instructions: 5 ticks alone, 5 ticks on the line, 1.00x
//! expect: 5 stages, 5 instructions: 25 ticks alone, 9 ticks on the line, 2.78x
//! expect: 5 stages, 100 instructions: 500 ticks alone, 104 ticks on the line, 4.81x
//! expect: 5 stages, 1000 instructions: 5000 ticks alone, 1004 ticks on the line, 4.98x
//! expect: 20 stages, 1000 instructions: 20000 ticks alone, 1019 ticks on the line, 19.63x
//! hint: The first instruction fills the line (k ticks); each of the remaining n - 1 leaves one tick behind the one before it.
fn one_at_a_time(n: u64, k: u64) -> u64 {
    n * k
}

fn on_the_line(n: u64, k: u64) -> u64 {
    todo!("fill the line once, then one per tick")
}

fn main() {
    for (k, n) in [(5, 1), (5, 5), (5, 100), (5, 1000), (20, 1000)] {
        let alone = one_at_a_time(n, k);
        let line = on_the_line(n, k);
        println!("{} stages, {} instructions: {} ticks alone, {} ticks on the line, {:.2}x", k, n, alone, line, alone as f64 / line as f64);
    }
}
```

```rust-solution
fn one_at_a_time(n: u64, k: u64) -> u64 {
    n * k
}

fn on_the_line(n: u64, k: u64) -> u64 {
    k + (n - 1)
}

fn main() {
    for (k, n) in [(5, 1), (5, 5), (5, 100), (5, 1000), (20, 1000)] {
        let alone = one_at_a_time(n, k);
        let line = on_the_line(n, k);
        println!("{} stages, {} instructions: {} ticks alone, {} ticks on the line, {:.2}x", k, n, alone, line, alone as f64 / line as f64);
    }
}
```

### Letter 28: On the Cache and the Shelf Beside the Cook

Dear Reader,

Here is a number that should trouble you. A modern core can begin four or more instructions every tick, and a tick at 3 GHz lasts a third of a nanosecond. The DRAM that holds the program's data (the leaking calabash of Letter 10) answers a request in roughly 70 to 100 nanoseconds, which is 200 to 300 ticks. If every load went to DRAM, the core would spend 99.5 percent of its life waiting. The pipeline of the last letter would be a line of empty stations. And yet programs run. Something stands between the core and the memory and makes the slow look fast.

That something is the cache, and the principle behind it is locality. Watch what a program actually touches. It runs the same loop a thousand times, so the same instructions are fetched again and again: that is temporal locality, what was used recently will be used again soon. It walks an array from element 0 to element 999, so the next address is almost always next to the last: that is spatial locality, what is near what was used will be used too. Programs are not random. They have habits, and a small fast memory that remembers what was touched recently, and fetches neighbours in advance, will answer most requests before DRAM is ever asked.

So the processor is built as a hierarchy, and you should know its shape and its numbers, because they govern how fast every program you write will run. At the top are the registers, a few dozen words, read in the same tick they are asked for. Beneath them the Level 1 cache, split into one for instructions and one for data, each around 32 to 64 kilobytes, answering in about 4 ticks. Beneath that the Level 2, around 1 to 2 megabytes per core, about 12 ticks. Beneath that the Level 3, tens of megabytes shared among all the cores, roughly 40 ticks. Then DRAM: gigabytes, 200 to 300 ticks. Then the SSD, hundreds of gigabytes, about 100 microseconds, which is three hundred thousand ticks. Each level is larger, slower and cheaper per byte than the one above; each level holds a copy of a small part of the level below. The L1, L2 and L3 are SRAM, six transistors a bit, fast and hungry for area; the main memory is DRAM, one transistor and one capacitor, dense and slow. Letter 10 told you why. Here you see why both are needed.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <polygon points="250,14 310,14 322,44 238,44" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="280" y="33" fill="#c9a96e" font-size="10" text-anchor="middle">registers</text>
  <polygon points="236,48 324,48 340,78 220,78" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="280" y="67" fill="#c9a96e" font-size="10" text-anchor="middle">L1 · 32–64 KB</text>
  <polygon points="218,82 342,82 362,112 198,112" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="280" y="101" fill="#8fb8de" font-size="10" text-anchor="middle">L2 · 1–2 MB</text>
  <polygon points="196,116 364,116 390,146 170,146" fill="none" stroke="#48a6a6" stroke-width="2"/>
  <text x="280" y="135" fill="#48a6a6" font-size="10" text-anchor="middle">L3 · tens of MB, shared</text>
  <polygon points="168,150 392,150 426,180 134,180" fill="none" stroke="#cd5c5c" stroke-width="2"/>
  <text x="280" y="169" fill="#cd5c5c" font-size="10" text-anchor="middle">DRAM · gigabytes</text>
  <polygon points="132,184 428,184 470,214 90,214" fill="none" stroke="#9e9684" stroke-width="2"/>
  <text x="280" y="203" fill="#9e9684" font-size="10" text-anchor="middle">SSD · hundreds of GB</text>
  <g fill="#9e9684" font-size="10" text-anchor="start">
    <text x="440" y="33">~1 tick</text>
    <text x="440" y="67">~4 ticks</text>
    <text x="440" y="101">~12 ticks</text>
    <text x="440" y="135">~40 ticks</text>
    <text x="440" y="169">~200–300</text>
    <text x="480" y="203">~300,000</text>
  </g>
  <text x="40" y="30" fill="#9e9684" font-size="10">fast, small,</text>
  <text x="40" y="43" fill="#9e9684" font-size="10">SRAM, costly</text>
  <text x="20" y="190" fill="#9e9684" font-size="10">slow, vast,</text>
  <text x="20" y="203" fill="#9e9684" font-size="10">cheap per byte</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The memory hierarchy, with rough latencies in clock ticks. Each level holds a copy of a small part of the one beneath it.</figcaption>
</figure>

The arithmetic of the hierarchy is worth doing once by hand, because it explains why a 64-kilobyte memory can hide a 16-gigabyte one. Suppose the L1 answers 95 percent of requests in 4 ticks and the rest go all the way to DRAM at 200. The average is 0.95 × 4 + 0.05 × 200 = 3.8 + 10 = 13.8 ticks. Not 4, but not 200: the slow memory has been made fourteen times faster on average by a small memory that is right most of the time. Add the L2 and L3 to catch most of the 5 percent, and the average falls further. Everything turns on the hit rate, and the hit rate turns on locality, and locality is a property of your program.

Two mechanical details matter to the builder. First, a cache does not fetch one byte; it fetches a line, which on nearly every modern processor is 64 bytes. Ask for one 4-byte integer and the cache brings its fifteen neighbours along, betting on spatial locality. Walk an array in order and the next fifteen accesses are free hits. Second, the cache must decide where a line may live. A fully associative cache lets any line sit anywhere, but then every lookup must compare against every slot, which is slow. A direct-mapped cache gives each address exactly one slot, fast but prone to two busy addresses evicting each other. Real caches compromise: set-associative, eight or twelve slots per set, the address choosing the set and the hardware checking the slots in parallel. When a slot is needed, the least recently used line is evicted; if it was modified, it is written back to the level below first.

Now the isomorphism, and watch how it is the same structure and not a decoration. Step into a mama-put kitchen behind a Lagos bus park at noon. The cook is turning out plates of rice and stew for a line of drivers, and she has arranged her space without ever drawing a diagram. In her hand and on the board beside the fire: salt, Maggi, pepper, a ladle, the things touched every minute. That is the register file and the L1, within reach in one motion. On the shelf behind her: today's onions, a bowl of already-chopped tomatoes, oil, the pots in use. The L2: a step away, a few seconds. In the store room at the back: sacks of rice, cartons of oil, a basket of yams for the week. The L3 and DRAM: a minute's walk, and she goes there a few times a day, never for one onion. And at Mile 12 market, across town: everything, cheap, half a day round trip. The disk. She has never read a paper on memory hierarchies, but she knows the hit rate: if she had to walk to Mile 12 for every pinch of salt there would be no kitchen. She knows the cache line: when she goes to the store she brings a whole bowl of tomatoes, not one, because the next plate will want one too. She even knows eviction: when the board is full, the ingredient she has not touched since morning goes back on the shelf. The cache is not like her kitchen. Her kitchen is a cache, and so is every well-arranged workshop, because the cost structure, fast-and-small against slow-and-vast, admits only this one solution.

The implication for you, the builder, is immediate and measurable. Take a two-dimensional array stored row by row, and sum it twice:

```c
// Fast: walks memory in order, 15 of every 16 accesses hit the line already fetched
for (i = 0; i < N; i++)
    for (j = 0; j < N; j++)
        sum += a[i][j];

// Slow: jumps a whole row each step, a fresh cache line on every access
for (j = 0; j < N; j++)
    for (i = 0; i < N; i++)
        sum += a[i][j];
```

The two loops perform identical arithmetic and the second can run five or ten times slower, for no reason visible in the algebra. A programmer who knows the cache writes the first. A programmer who does not writes the second and buys a bigger server. This is the first lesson of performance on real hardware: the processor is fast, memory is slow, and the distance between them is bridged by the shape of your access pattern.

I find a quiet beauty in this. The hierarchy does not know anything about your program. It has no model of your intentions. It only remembers what you did a moment ago and bets you will do it again, and that single humble bet, locality, is strong enough to make a memory that answers in a third of a microsecond look as if it answered in a nanosecond. The cook by the fire and the silicon by the core have arrived at the same wisdom: keep near you what you reach for, and the far store can be as far as it likes.

```rust-exercise
//! task: The cook's board holds four things; our cache holds four lines of 64 bytes, direct-mapped, so each line of memory has exactly one slot it may sit in. Write `access`: find the line the address belongs to, the slot that line must use, and report a hit if the line is already there, otherwise bring it in. Then watch the two loops of this letter walk the same table.
//! expect: row by row: 120 hits, 8 misses, hit rate 93.75%, average 16.25 ticks
//! expect: column by column: 0 hits, 128 misses, hit rate 0.00%, average 200.00 ticks
//! hint: line = addr / LINE, slot = line % LINES; a slot remembers which line it holds, and a miss overwrites that memory.
const LINE: u64 = 64;
const LINES: usize = 4;

struct Cache {
    tags: [Option<u64>; LINES],
}

impl Cache {
    fn new() -> Self {
        Cache { tags: [None; LINES] }
    }

    /// One load of a 4-byte integer. True on a hit; on a miss the line is brought in.
    fn access(&mut self, addr: u64) -> bool {
        todo!("which line holds this address, which slot may that line live in, is it there?")
    }
}

fn run(name: &str, trace: impl Iterator<Item = u64>) {
    let mut cache = Cache::new();
    let (mut hits, mut misses) = (0u32, 0u32);
    for addr in trace {
        if cache.access(addr) { hits += 1 } else { misses += 1 }
    }
    let n = (hits + misses) as f64;
    let average = (4.0 * hits as f64 + 200.0 * misses as f64) / n;
    println!("{}: {} hits, {} misses, hit rate {:.2}%, average {:.2} ticks", name, hits, misses, 100.0 * hits as f64 / n, average);
}

fn main() {
    // an 8 x 16 table of 4-byte integers, stored row by row: one row fills one 64-byte line
    let addr = |i: u64, j: u64| (i * 16 + j) * 4;
    run("row by row", (0..8).flat_map(|i| (0..16).map(move |j| addr(i, j))));
    run("column by column", (0..16).flat_map(|j| (0..8).map(move |i| addr(i, j))));
}
```

```rust-solution
const LINE: u64 = 64;
const LINES: usize = 4;

struct Cache {
    tags: [Option<u64>; LINES],
}

impl Cache {
    fn new() -> Self {
        Cache { tags: [None; LINES] }
    }

    fn access(&mut self, addr: u64) -> bool {
        let line = addr / LINE;
        let slot = (line % LINES as u64) as usize;
        if self.tags[slot] == Some(line) {
            true
        } else {
            self.tags[slot] = Some(line);
            false
        }
    }
}

fn run(name: &str, trace: impl Iterator<Item = u64>) {
    let mut cache = Cache::new();
    let (mut hits, mut misses) = (0u32, 0u32);
    for addr in trace {
        if cache.access(addr) { hits += 1 } else { misses += 1 }
    }
    let n = (hits + misses) as f64;
    let average = (4.0 * hits as f64 + 200.0 * misses as f64) / n;
    println!("{}: {} hits, {} misses, hit rate {:.2}%, average {:.2} ticks", name, hits, misses, 100.0 * hits as f64 / n, average);
}

fn main() {
    let addr = |i: u64, j: u64| (i * 16 + j) * 4;
    run("row by row", (0..8).flat_map(|i| (0..16).map(move |j| addr(i, j))));
    run("column by column", (0..16).flat_map(|j| (0..8).map(move |i| addr(i, j))));
}
```

### Letter 29: On Branch Prediction and the Trader Who Guesses the Customer

Dear Reader,

In Letter 27 I left a debt. The pipeline, I said, guesses at every branch, because waiting to learn which way the branch goes would idle the machine for a third of its life. Now let us pay the debt and ask: how does a processor guess, how well, and what does a wrong guess cost? The answers lead to one of the most elegant mechanisms in the processor, and then, unexpectedly, to one of the most serious security failures in the history of computing.

First the cost, so we know what is at stake. A modern pipeline has fifteen to twenty stages. The branch's condition is resolved somewhere near the middle, in the execute stage. If the fetch unit guessed wrong, every instruction it fetched after the branch is on the wrong path and must be flushed; the pipeline refills from the correct address, and that refill costs roughly fifteen to twenty ticks. A program executes a branch about every five or six instructions. If the guess were right only half the time, the machine would lose some fifteen ticks every ten instructions, far more time than it spends computing. The predictor must be right nearly always or the whole edifice of pipelining is pointless.

The simplest predictor uses no history at all. Observe that most backward branches are loops going round again, and most loops run many times, so a backward branch is predicted taken and a forward branch not taken. This alone is right perhaps 60 to 70 percent of the time. The next step is to remember. Keep a small table, indexed by the branch's address, with one bit per entry: which way did this branch go last time? Predict the same. For a loop that runs a thousand times this is wrong only twice, at the first iteration and the last.

But one bit is too jumpy. Consider a loop that runs ten times inside another loop. At the inner loop's exit the bit flips to "not taken"; the next time the inner loop starts, the predictor says "not taken" and is wrong again. Two mistakes per ten iterations. The fix, found in the 1980s, is a two-bit saturating counter: four states, strongly taken, weakly taken, weakly not-taken, strongly not-taken. A branch in the strongly-taken state that is once not taken moves only to weakly taken, and is still predicted taken. It takes two surprises in a row to change the prediction. This is hysteresis, the same idea as a thermostat that does not flick on and off at every tenth of a degree, and it cuts the inner-loop error from two to one.

Modern predictors go much further. They notice that the outcome of a branch often depends on the outcomes of the branches just before it: `if (x > 0)` followed by `if (x > 10)` are correlated, and so is the pattern of a loop that runs exactly four times. So the predictor keeps a global history, the last tens or hundreds of branch outcomes as a string of bits, and indexes its tables by a hash of the branch address and that history, so that "this branch, arrived at by this path" has its own counter. The best designs, called TAGE, keep several tables indexed by histories of different lengths and trust the longest one that has seen this pattern before. Others use a small perceptron, a neural network of a few hundred weights, on the history bits. Accuracies above 95 percent are ordinary; on many programs they exceed 99. Alongside the direction predictor sits a branch target buffer, remembering where each branch went, so that the fetch unit can redirect itself in the very next tick without waiting even for the decoder. The result is a processor that fetches down the predicted path dozens of instructions ahead of what it has actually confirmed, executes them provisionally, and throws them away in the rare case it was wrong. This is speculative execution.

Now the isomorphism, and here it is the whole principle, not a flourish. Go to Balogun market on Lagos Island and watch a cloth trader who has stood at the same stall for twenty years. A customer approaches whom she served on Monday and Wednesday, both times for six yards of the same ankara. Before he has opened his mouth she has reached for the bolt and begun to measure. She is predicting, from history, to save the time of asking, and if she is right the sale takes half as long. If she is wrong, he wanted lace this time, she folds the ankara back and the misprediction costs her a minute. But observe the two-bit counter in her head: if a customer who always buys ankara once buys lace, she does not switch her guess; she waits to see whether it happens twice. And observe the global history: she knows that a woman who first asks the price of the lace and then the price of the head-tie is about to buy both, so she reaches for the second before it is named. Her prediction is indexed by the pattern of what came before. Every market in Africa runs on such predictors, and every one of them is a two-level adaptive branch predictor built from attention and memory, because the problem is identical: a decision whose answer arrives too late, a cost to waiting, and a history that is almost never random.

And now the footprint. In January 2018 the world learned that this beautiful machinery had a hole in it, and the hole was conceptual rather than a bug. When the processor speculates down a wrong path and then flushes, it restores every register to its correct value. It undoes the computation. But it does not undo the cache. Any memory line that the speculative instructions touched is now sitting in the L1, and a later program can discover which line it was by timing how long each candidate takes to load, 4 ticks for a hit and 200 for a miss. The attack called Spectre arranged exactly this. Train the predictor to expect a bounds check to pass, then call it with an index that fails the check. The processor, predicting "pass," speculatively reads `array[secret_index]` and then uses that secret as an address into a second array, pulling one line of it into the cache. The check fails, the speculation is flushed, the registers are clean; but the cache remembers which line was touched, and that line's number is the secret byte. The trader at Balogun folded the lace back on the shelf, but the bolt she reached for is still lying crooked, and anyone watching knows what she thought he wanted. The mitigations, fences that forbid speculation across certain branches, partitioned predictors, cache flushes on context switches, cost the industry measurable performance, and they are still being refined.

Reflect on what the predictor is. Inside a machine built to follow instructions exactly, there is a small learning system that watches the program's behaviour, forms a model of it, and acts on that model before the facts arrive. It is wrong sometimes, pays the price, and updates. Nobody programs it for your code; it discovers your loops by itself. The processor contains, at its very heart, a trader's intuition rendered in a few kilobytes of SRAM, and most of the speed you experience every day is that intuition being right.

```rust-exercise
//! task: The trader at Balogun does not change her guess on one surprise; she waits for two. Write `two_bit`: a saturating counter from 0 (strongly not taken) to 3 (strongly taken), starting at 3, predicting taken when it is 2 or more, stepping up on a taken branch and down on a not-taken one, never past its ends. Return how many of the outcomes it predicted correctly. The one-bit predictor is given for comparison.
//! expect: one bit: 25 of 30 right, 83.3%
//! expect: two bits: 27 of 30 right, 90.0%
//! hint: Predict first, then update; the counter moves one step at a time, and `min(3)` and `saturating_sub(1)` are the walls of the thermostat.
fn one_bit(outcomes: &[bool]) -> usize {
    let mut last = true;
    let mut right = 0;
    for &taken in outcomes {
        if last == taken { right += 1 }
        last = taken;
    }
    right
}

fn two_bit(outcomes: &[bool]) -> usize {
    todo!("a counter 0..=3, predict taken when >= 2, step on each outcome")
}

fn main() {
    // a loop of ten inside a loop of three: nine times round, then the exit, three times over
    let mut outcomes = Vec::new();
    for _ in 0..3 {
        outcomes.extend([true; 9]);
        outcomes.push(false);
    }
    for (name, right) in [("one bit", one_bit(&outcomes)), ("two bits", two_bit(&outcomes))] {
        println!("{}: {} of {} right, {:.1}%", name, right, outcomes.len(), 100.0 * right as f64 / outcomes.len() as f64);
    }
}
```

```rust-solution
fn one_bit(outcomes: &[bool]) -> usize {
    let mut last = true;
    let mut right = 0;
    for &taken in outcomes {
        if last == taken { right += 1 }
        last = taken;
    }
    right
}

fn two_bit(outcomes: &[bool]) -> usize {
    let mut counter: u8 = 3;
    let mut right = 0;
    for &taken in outcomes {
        if (counter >= 2) == taken { right += 1 }
        counter = if taken { (counter + 1).min(3) } else { counter.saturating_sub(1) };
    }
    right
}

fn main() {
    let mut outcomes = Vec::new();
    for _ in 0..3 {
        outcomes.extend([true; 9]);
        outcomes.push(false);
    }
    for (name, right) in [("one bit", one_bit(&outcomes)), ("two bits", two_bit(&outcomes))] {
        println!("{}: {} of {} right, {:.1}%", name, right, outcomes.len(), 100.0 * right as f64 / outcomes.len() as f64);
    }
}
```

### Letter 30: On Out-of-Order Execution and the Kitchen That Cooks Whatever Is Ready

Dear Reader,

The last two letters have given the processor a pipeline that overlaps work and a predictor that keeps the pipeline fed. One large waste remains, and to see it, imagine a load instruction that misses every cache and goes to DRAM: 250 ticks. In the pipeline as I have described it, every instruction behind that load waits in line, because instructions enter and leave in program order. Suppose the next ten instructions have nothing to do with the loaded value at all: they add other numbers, compare other registers, prepare the next loop. They are ready. They have their operands. And they wait 250 ticks behind a single stalled load, like vehicles behind one broken lorry on the Lagos–Ibadan expressway with the other lanes empty.

The remedy was worked out in the 1960s for the IBM System/360 Model 91 and the CDC 6600, long before it was cheap enough to put in a desktop, and it is this: execute instructions in whatever order their inputs become available, and only pretend, to the outside world, that they ran in program order. The pretence is what makes it hard, and the mechanism that keeps the pretence is the heart of every high-performance core you have ever used.

Here is how it works. Instructions are fetched and decoded in order, as before. Then, instead of marching straight into the ALU, each one is placed in a buffer, the instruction window or reservation stations, where it waits for its operands. Each tick, the scheduler looks across the whole window, finds every instruction whose inputs are all present, and sends as many as there are execution units to carry them out, regardless of their position in the program. An add that came after the stalled load, but needs nothing from it, runs at once. The stalled load's dependants wait; everything else flows around them. The window on a modern core holds a few hundred instructions, which means that a 250-tick cache miss can be almost entirely covered by useful work from the instructions after it.

But now a problem. Suppose the program reads:

```
1:  r1 = load [addr]       ; misses cache, 250 ticks
2:  r2 = r1 + 4            ; must wait for r1
3:  r1 = r5 * r6           ; independent of 1 and 2... or is it?
4:  r7 = r1 + 1            ; wants the r1 from line 3
```

Line 3 writes `r1`, and line 2 reads the old `r1`. If line 3 runs before line 2, as it should since it is ready, it overwrites the value line 2 is waiting for. This is not a true dependency; lines 1 and 3 share nothing but a register name. The programmer, or compiler, had only sixteen or thirty-two names to work with and reused one. The architecture calls these false dependencies, write-after-read and write-after-write, and it dissolves them with register renaming. The processor keeps far more physical registers than the instruction set names, a few hundred against the sixteen or thirty-two architectural ones. Each time an instruction writes a register, it is given a fresh physical register, and a table records that "r1, as of this instruction, means physical register 83." Line 1's `r1` becomes p40; line 3's `r1` becomes p83; line 2 reads p40 and line 4 reads p83 and nothing collides. The names in your program are not places. They are labels, reassigned on every write.

The last piece restores order. Every instruction, when decoded, is given a slot in the reorder buffer, a queue in program order of a few hundred entries. Instructions execute whenever they can and write their results into their slot. But they retire, that is, make their results official in the architectural registers and memory, only from the head of the queue, strictly in program order. If instruction 50 has finished but instruction 49 is still waiting on memory, 50 sits done in its slot until 49 completes. The outside world never sees 50 before 49. This is also how speculation is undone: when a branch is found to have been mispredicted, every slot after it in the reorder buffer is simply discarded, and because none of them had retired, nothing official was ever changed. And it is how exceptions stay precise: if instruction 49 divides by zero, the processor can report the fault with every earlier instruction complete and no later one visible, exactly as a sequential machine would have, even though in truth dozens of later instructions had already executed.

Now the isomorphism, which is a working kitchen and not a picture of one. Go to a caterer's kitchen in Enugu on the morning of a wedding: three hundred guests, a sequence of dishes written on the wall in the order they are to be served. The head cook does not cook them in that order. Jollof takes forty minutes of simmering, so the rice goes on first even though it is served third; the moi-moi needs to steam for an hour, so it starts before the pepper soup that opens the meal. Whatever has its ingredients ready and a free burner is started now. This is out-of-order execution, and the burners are execution units. But the dishes leave the kitchen in the order on the wall; a finished jollof waits under its cover while the soup, which was started later, is sent out first. That is in-order retirement, and the covered pots along the counter are the reorder buffer. And renaming is there too. The sheet says "the big pot" for both the stew and the rice; a junior cook who took this literally would wait for the stew to finish before starting the rice. The head cook does not: she takes two big pots from the rack and labels them in her head, stew-pot and rice-pot. The name on the sheet was a label, and the rack of pots is the physical register file. If a guest asks what order the dishes were cooked in, the kitchen answers with the order on the wall, and that answer is true in every way the guest could check.

The implication is deep for the builder. The sequential program you write is a contract about results, not a description of what happens. A modern core looks at your code as a graph of dependencies, which value feeds which, and executes that graph as fast as the data flow permits, hundreds of instructions in flight, in a different order every time, and then presents you a story in which everything happened one line at a time. This is why you cannot reason about performance by counting lines, and it is why you can reason about correctness without knowing any of this: the illusion is perfect by construction. It costs an enormous amount of hardware, the scheduler, the renamer, the reorder buffer and their wiring take more of the die than the arithmetic they feed, and that cost will matter in Letter 35, when we meet a machine that chose to pay none of it.

What strikes me is that the order you see is a courtesy. Beneath it the processor is pure dataflow, each operation firing the instant its inputs exist, with no notion of before and after beyond what the data demands. Sequence is something it reconstructs for your benefit, the way the caterer reconstructs the menu's order at the serving table. The machine has learned that time, inside, need not match time as it is told.

```rust-exercise
//! task: The head cook in Enugu starts whatever has its ingredients, not whatever is next on the wall. Write `dataflow`: the tick each instruction can start, which is simply when its last operand is ready, with no regard for the instruction in front of it. Walk the program in order and keep a map from register name to the tick its newest value arrives; that map, overwritten on every write, is register renaming, and it is why line 3's `r1` does not wait for line 1's. The in-order schedule is given.
//! expect: 1: r1 = load [addr] in order @0    dataflow @0
//! expect: 2: r2 = r1 + 4      in order @250  dataflow @250
//! expect: 3: r1 = r5 * r6     in order @251  dataflow @0
//! expect: 4: r7 = r1 + 1      in order @254  dataflow @3
//! expect: 5: r8 = r7 * r7     in order @255  dataflow @4
//! expect: 6: r9 = r2 + r8     in order @258  dataflow @251
//! expect: last result at tick 259 in order, 252 out of order
//! hint: `in_order` already does everything you need except one thing: it also waits for `next_issue`. Drop that wait.
use std::collections::HashMap;

struct Instr {
    text: &'static str,
    dest: &'static str,
    srcs: &'static [&'static str],
    latency: u32,
}

const PROGRAM: [Instr; 6] = [
    Instr { text: "r1 = load [addr]", dest: "r1", srcs: &[], latency: 250 },
    Instr { text: "r2 = r1 + 4", dest: "r2", srcs: &["r1"], latency: 1 },
    Instr { text: "r1 = r5 * r6", dest: "r1", srcs: &["r5", "r6"], latency: 3 },
    Instr { text: "r7 = r1 + 1", dest: "r7", srcs: &["r1"], latency: 1 },
    Instr { text: "r8 = r7 * r7", dest: "r8", srcs: &["r7"], latency: 3 },
    Instr { text: "r9 = r2 + r8", dest: "r9", srcs: &["r2", "r8"], latency: 1 },
];

/// Each instruction waits for its operands AND for the one before it to have gone.
fn in_order(prog: &[Instr]) -> Vec<u32> {
    let mut ready: HashMap<&str, u32> = HashMap::new();
    let mut starts = Vec::new();
    let mut next_issue = 0;
    for ins in prog {
        let operands = ins.srcs.iter().map(|r| *ready.get(r).unwrap_or(&0)).max().unwrap_or(0);
        let start = next_issue.max(operands);
        ready.insert(ins.dest, start + ins.latency);
        next_issue = start + 1;
        starts.push(start);
    }
    starts
}

/// Each instruction waits for its operands only.
fn dataflow(prog: &[Instr]) -> Vec<u32> {
    todo!("start the moment the operands are ready")
}

fn main() {
    let a = in_order(&PROGRAM);
    let b = dataflow(&PROGRAM);
    for (i, ins) in PROGRAM.iter().enumerate() {
        println!("{}: {:<16} in order @{:<4} dataflow @{}", i + 1, ins.text, a[i], b[i]);
    }
    let finish = |starts: &[u32]| starts.iter().zip(PROGRAM.iter()).map(|(s, ins)| s + ins.latency).max().unwrap();
    println!("last result at tick {} in order, {} out of order", finish(&a), finish(&b));
}
```

```rust-solution
use std::collections::HashMap;

struct Instr {
    text: &'static str,
    dest: &'static str,
    srcs: &'static [&'static str],
    latency: u32,
}

const PROGRAM: [Instr; 6] = [
    Instr { text: "r1 = load [addr]", dest: "r1", srcs: &[], latency: 250 },
    Instr { text: "r2 = r1 + 4", dest: "r2", srcs: &["r1"], latency: 1 },
    Instr { text: "r1 = r5 * r6", dest: "r1", srcs: &["r5", "r6"], latency: 3 },
    Instr { text: "r7 = r1 + 1", dest: "r7", srcs: &["r1"], latency: 1 },
    Instr { text: "r8 = r7 * r7", dest: "r8", srcs: &["r7"], latency: 3 },
    Instr { text: "r9 = r2 + r8", dest: "r9", srcs: &["r2", "r8"], latency: 1 },
];

fn in_order(prog: &[Instr]) -> Vec<u32> {
    let mut ready: HashMap<&str, u32> = HashMap::new();
    let mut starts = Vec::new();
    let mut next_issue = 0;
    for ins in prog {
        let operands = ins.srcs.iter().map(|r| *ready.get(r).unwrap_or(&0)).max().unwrap_or(0);
        let start = next_issue.max(operands);
        ready.insert(ins.dest, start + ins.latency);
        next_issue = start + 1;
        starts.push(start);
    }
    starts
}

fn dataflow(prog: &[Instr]) -> Vec<u32> {
    let mut ready: HashMap<&str, u32> = HashMap::new();
    let mut starts = Vec::new();
    for ins in prog {
        let start = ins.srcs.iter().map(|r| *ready.get(r).unwrap_or(&0)).max().unwrap_or(0);
        ready.insert(ins.dest, start + ins.latency);
        starts.push(start);
    }
    starts
}

fn main() {
    let a = in_order(&PROGRAM);
    let b = dataflow(&PROGRAM);
    for (i, ins) in PROGRAM.iter().enumerate() {
        println!("{}: {:<16} in order @{:<4} dataflow @{}", i + 1, ins.text, a[i], b[i]);
    }
    let finish = |starts: &[u32]| starts.iter().zip(PROGRAM.iter()).map(|(s, ins)| s + ins.latency).max().unwrap();
    println!("last result at tick {} in order, {} out of order", finish(&a), finish(&b));
}
```

### Letter 31: On Many Cores and the Limits of Many Hands

Dear Reader,

Open the settings of any phone made in the last decade and it will tell you it has eight cores. A laptop has eight or sixteen; a server, ninety-six or more. Twenty years ago a processor had one. The next letter will tell you why the industry was forced into this change; this one asks what it bought, and discovers that the answer is far less than eight times, for reasons that have nothing to do with silicon and everything to do with the nature of work.

Begin with a mechanical difficulty. Each core has its own L1 and L2 cache, so that it need not cross the chip for every load. Now let two cores work on the same variable: core A reads a counter into its cache and increments it to 101; core B, a moment later, reads the same counter from its own cache, where the stale copy still says 100. Two caches, two truths. The processor must prevent this, and the mechanism is called cache coherence. Every cache line carries a state, and the usual protocol names four: Modified, Exclusive, Shared, Invalid. When core A writes a line, it broadcasts an invalidation, and every other core holding that line marks its copy Invalid; when core B next reads, it misses, and the line is fetched from A's cache or from memory with the new value. The protocol guarantees that all cores see writes to one address in the same order. It is bookkeeping, done by hardware, millions of times a second, and it is invisible to you until it costs you.

It costs you in a case called false sharing, which every builder of parallel code eventually meets. Two cores each update their own counter, no sharing at all in the program. But the two counters sit next to each other in memory, within the same 64-byte line. Every time A writes its counter, B's copy of the line is invalidated; B writes its own counter and invalidates A's. The line bounces between the two caches hundreds of times a microsecond, and two programs that share nothing run slower together than either alone. The fix is to pad the counters apart so they fall in different lines. Nothing in the algebra of the program suggests this; only the physical geometry of the cache does.

Now the deeper limit, which was stated in 1967 by Gene Amdahl and is as unarguable as arithmetic. Any task has a part that can be divided among workers and a part that cannot. Call the divisible fraction p. With N workers, the divisible part takes p/N of the original time, and the rest, 1 − p, takes exactly what it always did. So the speed-up is

```
S = 1 / ( (1 − p) + p / N )
```

Let us work it. Suppose 90 percent of a program's time is in a loop that splits perfectly across cores, and 10 percent is setting up, reading the input, writing the output. With 8 cores: S = 1 / (0.1 + 0.9/8) = 1 / (0.1 + 0.1125) = 4.7. Eight cores, not quite five times faster. With 64 cores: 1 / (0.1 + 0.014) = 8.8. With infinitely many cores, the divisible part vanishes and S = 1/0.1 = 10. You can never exceed ten, however many cores you buy, because the tenth of the work that is serial has not changed at all. Now take a program that is only half parallel, p = 0.5: with a thousand cores, S = 1 / (0.5 + 0.0005) = 1.998. A thousand cores, and not even twice as fast. The serial fraction is a ceiling, and it is a low one.

Here is the isomorphism, and you have seen it at every celebration you ever attended. One cook makes a pot of jollof for forty people in about two hours. The rice must be washed, the onions and peppers chopped, the tomato base fried, the stock prepared, and then the rice goes in and simmers under its cover for forty minutes while the flavour works into every grain. Now give her seven helpers. The washing, chopping, frying and stock-making divide beautifully: eight pairs of hands finish in fifteen minutes what one pair did in eighty. But the simmering does not divide. Forty minutes is forty minutes; eight cooks standing round the pot do not make the rice absorb faster, and if they stir it to help they ruin it. The parallel part has shrunk from eighty minutes to ten; the serial part is still forty. Two hours have become fifty minutes: eight cooks, 2.4 times faster. That is Amdahl's law, precisely, in a pot. And the coherence protocol is there too. If all eight reach for the one salt cellar, seven wait while one uses it; the salt is a shared line bouncing between caches. The wise head cook gives each station its own salt. She has padded the counters apart.

But the story has a second half, and it is the half that makes multicore worth building. The caterer in Enugu does not want one pot of jollof in fifty minutes. She wants eight pots for three hundred guests, and eight cooks make eight pots in exactly the time one cook makes one. When the work is many independent tasks rather than one indivisible one, N cores give N times the throughput, with no ceiling at all. This observation, made by John Gustafson in 1988, is why your phone's eight cores are not a waste even though no single app runs eight times faster: the music, the message, the download, the screen are separate pots. And it is why the servers behind every web application you use have scores of cores: each request is its own pot. Latency, how fast one thing finishes, is bounded by Amdahl. Throughput, how many things finish, is not. We met this distinction in the pipeline of Letter 27, and we will meet it again, enormously magnified, in the GPU.

For the builder there is a discipline here. Before parallelising anything, measure the serial fraction, because that fraction, not your core count, sets the ceiling. Then, when threads share data, know that correctness requires a lock or an atomic instruction, and that the lock itself is serial: while one thread holds it, the others are the seven cooks waiting for the salt. The art of parallel programming is almost entirely the art of shrinking p's complement: finding ways to make the serial part smaller, to share less, to give every worker its own pot.

I take from Amdahl a lesson wider than processors. There is no quantity of hands that makes a thing happen faster than its own nature permits; forty minutes of simmering is a fact about rice, not about cooks. The engineers who built eight-core chips did not escape this, and knew they could not. They did the wiser thing: they found work that comes in many pots. That is not a defeat of the law but an understanding of it, and understanding, as always, is where the power was.

```rust-exercise
//! task: The program below believes that eight hands make the work eight times faster; the rice, which must simmer forty minutes whoever stands round the pot, knows better. Replace the body of `amdahl` with Amdahl's law, S = 1 / ((1 - p) + p / N), where p is the fraction of the time that divides among the workers.
//! expect: 1 cores: 1.0x
//! expect: 2 cores: 1.8x
//! expect: 4 cores: 3.1x
//! expect: 8 cores: 4.7x
//! expect: 64 cores: 8.8x
//! expect: 1024 cores: 9.9x
//! expect: ceiling: 10.0x
//! expect: jollof with 8 cooks: 2.4x, 120 minutes become 50
//! hint: The serial part, 1 - p, takes what it always took; only p is divided by N. With N infinite that term vanishes and the ceiling is 1 / (1 - p).
fn amdahl(p: f64, n: f64) -> f64 {
    let _ = p;
    n
}

fn main() {
    for n in [1.0, 2.0, 4.0, 8.0, 64.0, 1024.0] {
        println!("{} cores: {:.1}x", n, amdahl(0.9, n));
    }
    println!("ceiling: {:.1}x", amdahl(0.9, f64::INFINITY));
    // one cook: 80 minutes of washing, chopping and frying that divide, 40 minutes of simmering that do not
    let p = 80.0 / 120.0;
    let s = amdahl(p, 8.0);
    println!("jollof with 8 cooks: {:.1}x, 120 minutes become {:.0}", s, 120.0 / s);
}
```

```rust-solution
fn amdahl(p: f64, n: f64) -> f64 {
    1.0 / ((1.0 - p) + p / n)
}

fn main() {
    for n in [1.0, 2.0, 4.0, 8.0, 64.0, 1024.0] {
        println!("{} cores: {:.1}x", n, amdahl(0.9, n));
    }
    println!("ceiling: {:.1}x", amdahl(0.9, f64::INFINITY));
    let p = 80.0 / 120.0;
    let s = amdahl(p, 8.0);
    println!("jollof with 8 cooks: {:.1}x, 120 minutes become {:.0}", s, 120.0 / s);
}
```

### Letter 32: On Power, Heat and the Wall

Dear Reader,

In the year 2000, a desktop processor ran at about 1 gigahertz. By 2004 it was near 3.8, and the industry's roadmaps spoke of 10 gigahertz by the end of the decade. Twenty years later, the fastest processors you can buy still run at around 5 gigahertz, and most run lower. Clock speed, which had doubled every two or three years for a quarter of a century, stopped. The reason was not a failure of transistors or of imagination. It was a wall, made of heat, and to see the wall we need one equation.

The dynamic power of a CMOS chip, the power spent in actually switching, is approximately

```
P ≈ α · C · V² · f
```

Every term has a physical meaning you already hold. C is the capacitance being charged and discharged: every gate, every wire, is a small capacitor (Letter 7), and the total is the sum across the chip. V is the supply voltage; the energy stored in a capacitor is ½CV², so each switch costs energy proportional to the square of the voltage. f is the clock frequency, how many times a second the switching happens. And α is the activity factor, the fraction of the chip's capacitance that switches on a typical tick, since most gates sit idle most of the time. Recall from Letter 7 that CMOS spends almost nothing when still; this equation is the cost of not being still. To it must be added static power, the leakage that flows through transistors even when they are off, which Letter 7 warned was the price of the CMOS bargain and which we will shortly see become a large part of the bill.

For thirty years, this equation was a gift, through a relationship worked out by Robert Dennard in 1974. Shrink every dimension of a transistor by a factor k, say 0.7, so that the new transistor has half the area of the old. Its capacitance falls by k. It can switch faster, so f rises by 1/k. And because the transistor is smaller, it works at a lower voltage, so V falls by k. Put these into the equation: power per transistor falls by k · k² · (1/k) = k² , which is exactly the factor by which its area fell. Power per square millimetre is unchanged. You could fit twice as many transistors in the same area, run them 40 percent faster, and the chip would be no hotter than before. This is Dennard scaling, and it is why Moore's law was for so long not merely more transistors but faster, cheaper, cooler ones all at once.

It ended around 2005, and the term that broke was V. The voltage cannot be lowered below a point set by the transistor's threshold, the gate voltage at which the channel begins to conduct (Letter 6). Lower the supply toward the threshold and the transistor switches slowly; lower the threshold to compensate and leakage, which grows exponentially as the threshold falls, pours through every off transistor on the chip. Supply voltages fell from 5 volts to about 1 and then stopped, hovering near 0.7 to 1 volt for two decades now. With V fixed, shrinking transistors still gave more of them per square millimetre, but each new generation's power density rose rather than holding steady. The equation that had been a gift became a bill. Push f higher and power rises linearly; and to run faster you also need a little more V, which rises as a square. A chip at 5 gigahertz can draw more than 200 watts; one at 10 would have needed a cooling system no desk could hold.

What is the actual wall? It is heat flux: watts per square centimetre that must be carried away from the silicon before its temperature climbs past about 100 °C, where leakage runs away and the lattice's dopants begin to drift. A desktop processor die of a few square centimetres dissipating 150 watts has a heat flux comparable to a kitchen hotplate; some data-centre chips today exceed it. Air moved by a fan across an aluminium heatsink can remove perhaps 100 to 200 watts from such a die; beyond that one needs water. The thermal design power, the figure printed on a chip's specification, is the heat its cooling must be built to remove, and it, not the transistor count, is the budget within which every architect now designs.

Here is the isomorphism, and it is a working forge. In Awka, in Anambra, the blacksmiths have worked iron for centuries, and in the Suame Magazine district of Kumasi thousands of mechanics and metalworkers do the same today. Watch a smith at the bellows. Each pump of the bellows is a clock tick: it drives air through the charcoal and releases a burst of heat. Pump faster and the fire grows hotter in proportion to the rate, just as power grows with f. Pump harder, forcing more air per stroke, and the effect is more than proportional, because the charcoal burns faster and the flame is hotter per unit of air: that is the V² term. For a while the smith can work faster by pumping faster. But the forge has a limit set not by the bellows but by the walls of clay and the air around it: heat can only leave at a certain rate, and if it is made faster than it leaves, the fire does not get more useful, it destroys the tuyere and warps the iron. The experienced smith knows the wall exactly. He does not pump faster. He builds a second hearth, and sets an apprentice at it. That decision, made in Awka for a thousand years, is the decision the processor industry made in 2005. The clock stopped. The cores multiplied. Letter 31 was the consequence.

Two further consequences shape every chip in your pocket. The first is called dark silicon. Because transistor count keeps rising while the power budget does not, a modern chip cannot turn all its transistors on at once; a large fraction must be dark at any moment. So designers spend transistors on specialised units that are each used briefly, a video decoder, an image processor, a neural engine, each far more efficient at its one task than a general core, and dark the rest of the time. Your phone is a collection of experts, mostly asleep. The second is dynamic voltage and frequency scaling: the chip lowers V and f together when the load is light, and since power goes as V²f this cuts energy by a cube-like factor. A phone at idle runs its cores at a few hundred megahertz and well under a volt, and that, together with CMOS's silence when still, is why the battery lasts a day.

And the cooling, which is the wall made physical. In a phone, with no fan, a sheet of graphite spreads the heat from the SoC across the back glass, and a tiny vapour chamber, a flat sealed pocket in which water evaporates over the chip and condenses at the edges, carries more; still, the phone throttles its clock within minutes of heavy use, because a hand can only accept so much warmth. In a laptop, copper heat pipes and a fan. In a desktop, a heatsink the size of a fist. In a data centre, where a single GPU may draw 700 watts or more and a rack holds dozens, the air can no longer cope: cold water is piped directly to plates clamped onto the chips, and the warm water is carried to cooling towers on the roof. A large data centre is, in energy terms, a building whose job is to turn megawatts of electricity into warm water; the computing is incidental to the thermodynamics. Letter 42 will measure this against a nation's grid.

I find it humbling that the most sophisticated objects we make are governed by the same rule as a forge: energy in must equal heat out, and the rate at which heat can leave a surface is a fact of nature with no appeal. The engineers did not break the wall. They turned, as the smith turned, and built the second hearth, and then a thousand hearths. The GPU that trains the models of our age is nothing other than that turn carried to its conclusion. We cross to it now.

```rust-exercise
//! task: The smith at Awka knows that pumping faster heats the forge in proportion and pumping harder heats it more than in proportion. Write `power`, P = C · V² · f, taking the switched capacitance in nanofarads (the activity factor folded in), the voltage in volts and the clock in gigahertz, so that the answer comes out in watts. Then write `density`: Dennard's scaling, where every dimension shrinks by k and the voltage by `v_factor`, returning the change in watts per square millimetre, that is, the change in power per transistor (C by k, f by 1/k, V by v_factor) divided by the change in area (k²).
//! expect: 2004 desktop, 1.0 V at 3.0 GHz: 150 W
//! expect: overclocked, 1.2 V at 3.8 GHz: 274 W
//! expect: the roadmap's 10 GHz, 1.5 V at 10.0 GHz: 1125 W
//! expect: phone at idle, 0.6 V at 0.5 GHz: 9 W
//! expect: Dennard shrink, k = 0.7, V shrinks too: watts per mm2 x1.00
//! expect: same shrink, V stuck near 1 volt: watts per mm2 x2.04
//! hint: Nanofarads times gigahertz is 10^-9 times 10^9, so the units cancel and you may multiply the plain numbers. For Dennard, the k from the capacitance and the 1/k from the frequency cancel, which is why everything hangs on the voltage.
fn power(c_nf: f64, v: f64, f_ghz: f64) -> f64 {
    todo!("C times V squared times f")
}

fn density(k: f64, v_factor: f64) -> f64 {
    todo!("power per transistor change, over area change")
}

fn main() {
    let c_nf = 50.0; // the capacitance a desktop chip switches on a typical tick
    for (name, v, f) in [("2004 desktop", 1.0, 3.0), ("overclocked", 1.2, 3.8), ("the roadmap's 10 GHz", 1.5, 10.0), ("phone at idle", 0.6, 0.5)] {
        println!("{}, {:.1} V at {:.1} GHz: {:.0} W", name, v, f, power(c_nf, v, f));
    }
    println!("Dennard shrink, k = 0.7, V shrinks too: watts per mm2 x{:.2}", density(0.7, 0.7));
    println!("same shrink, V stuck near 1 volt: watts per mm2 x{:.2}", density(0.7, 1.0));
}
```

```rust-solution
fn power(c_nf: f64, v: f64, f_ghz: f64) -> f64 {
    c_nf * v * v * f_ghz
}

fn density(k: f64, v_factor: f64) -> f64 {
    let per_transistor = k * v_factor * v_factor * (1.0 / k);
    per_transistor / (k * k)
}

fn main() {
    let c_nf = 50.0;
    for (name, v, f) in [("2004 desktop", 1.0, 3.0), ("overclocked", 1.2, 3.8), ("the roadmap's 10 GHz", 1.5, 10.0), ("phone at idle", 0.6, 0.5)] {
        println!("{}, {:.1} V at {:.1} GHz: {:.0} W", name, v, f, power(c_nf, v, f));
    }
    println!("Dennard shrink, k = 0.7, V shrinks too: watts per mm2 x{:.2}", density(0.7, 0.7));
    println!("same shrink, V stuck near 1 volt: watts per mm2 x{:.2}", density(0.7, 1.0));
}
```

## Part VI: The GPU

### Letter 33: On the Picture and the Birth of the GPU

Dear Reader,

Every machine is shaped by the problem it was first asked to solve, and the GPU was asked to draw pictures. To understand why it is built as it is, and why that shape turned out to fit the most important computation of our century, we must begin where it began: with the arithmetic of a single frame on a screen.

A screen of ordinary resolution today has 1,920 columns and 1,080 rows: 2,073,600 pixels, each a triple of numbers for red, green and blue. A game or a film redraws the whole screen 60 times a second. That is some 124 million pixels per second, each one needing to be computed afresh: which object is in front at this point, what colour is its surface, how much light falls on it, how far is it, is it in shadow. Each of those is a small computation, a few dozen multiplications and additions, and a few memory lookups. Multiply it out and a modest game needs on the order of 10 billion arithmetic operations a second just to colour the screen, before any of the game's own logic. In 1995, a desktop processor could manage a few hundred million. The gap could not be closed by a faster single core. It demanded a different machine.

Look closer at the work, because its structure is the whole point. A three-dimensional scene is described as triangles, millions of them, each given by three corners in space. Everything is triangles, a face, a tree, a wall, because a triangle is the one polygon that is always flat and always has an inside and an outside, and any surface can be tiled with them. Drawing a frame proceeds in stages. First, every corner is moved from where it sits in the world to where it appears on the screen, which is a multiplication of its coordinates by a 4×4 matrix encoding the camera's position and the perspective of the lens. Second, rasterisation: for every triangle, find which pixels it covers, by testing each candidate pixel against the triangle's three edges, a handful of multiply-adds per pixel, and interpolate the corner values across the inside. Third, for each covered pixel, test its depth against the depth buffer, a stored number per pixel recording the nearest thing drawn there so far; if the new one is nearer, it wins, and this is how the wall hides what stands behind it. Fourth, shade it: fetch the colour from a texture image at the interpolated coordinates, take the dot product of the surface's normal with the direction of the light to see how brightly it is lit, combine. Fifth, write the colour.

Now the observation that founded the industry. In the second through fifth stages, the computation for one pixel does not depend on any other pixel. Pixel (300, 400) needs its own triangle, its own depth, its own texture sample, and nothing from pixel (301, 400). The same is true of vertices: each corner's transform depends only on itself. There are two million such independent tasks per frame, each running the same short program on different data. Computer scientists call such a problem embarrassingly parallel, embarrassing because it requires no cleverness to divide; the division is already there. The limit that Amdahl placed on the jollof in Letter 31 barely applies: the serial fraction of drawing a frame is close to nothing.

So the hardware followed the problem. The graphics cards of the middle 1990s, from companies now mostly gone (3dfx and its Voodoo boards among the first to reach ordinary homes), were fixed-function machines: a hard-wired pipeline of transform, rasterise, texture, blend, with no program in it at all, only switches for a few options. They were many times faster than the processor at exactly this one job and useless for anything else. In 1999 one such card was marketed with the name "graphics processing unit," and the name held. Around 2001, the stages for vertices and pixels became programmable: a developer could upload a small program, a shader, to run at every vertex and every pixel. In 2006 came the decisive step: instead of separate hardware for vertex programs and pixel programs, a single pool of identical small processors ran either, assigned as the frame demanded. That unified design is the GPU as we have it, and it is the point at which the picture-drawing machine became a general one, a story Letter 38 will tell.

Here is the isomorphism, and it is a stadium. On the day of an Africa Cup of Nations final, a card stunt is organised in one stand: forty thousand supporters each receive a single coloured card and an instruction, raise it when the whistle blows. No supporter knows the picture. Each knows only their seat, row and number, and the colour taped under it. When the whistle goes they all raise their cards at once and, from across the pitch, the flag of a nation appears, or the face of a striker. The picture is computed in parallel by forty thousand independent agents each doing a trivial thing with their own local information. If one supporter is slow, one pixel is late and the picture is barely harmed. Nobody coordinates them beyond the whistle. That is a rasterised frame: two million seats, each colouring itself from its own coordinates and a shared instruction, none waiting for its neighbour. And observe what the stadium does not need. It does not need one brilliant supporter who can paint; it needs forty thousand ordinary ones who can each hold one card. The GPU is built on the same judgement: for this work, many small is better than few large, and in Letter 35 we will count exactly how much better.

The implication reaches beyond pictures. Any problem with the stadium's shape, the same small program over millions of independent points, will run on this machine with the same enormous advantage: weather models over a grid of the atmosphere, the pricing of a million financial options, the folding of a protein, and, as we shall see, the matrix multiplications that are the entire substance of a neural network. The picture shaped the machine. Then the machine was found to fit a great deal more than pictures.

I find it remarkable that the GPU was not designed to think. It was designed to draw explosions in games, by companies competing for teenagers' pocket money, and the problem's structure forced upon them a design that would later turn out to be the right one for the most consequential computation of our time. The engineers were following the mathematics of triangles and pixels wherever it led, and it led somewhere they did not intend. The structure was there first. The machine only discovered it.

```rust-exercise
//! task: Forty thousand supporters each hold one card; a screen holds two million, and asks for them sixty times a second. Fill in the three methods of `Screen`: pixels per second (width × height × frames), operations per second given the operations each pixel needs, and bytes per second at three bytes a pixel.
//! expect: 1920x1080 at 60 fps: 124.4 million pixels/s, 10.0 billion ops/s, 373.2 MB/s
//! expect: 3840x2160 at 60 fps: 497.7 million pixels/s, 39.8 billion ops/s, 1493.0 MB/s
//! expect: 1080x2400 at 120 fps: 311.0 million pixels/s, 24.9 billion ops/s, 933.1 MB/s
//! expect: a 1995 processor at 300 million ops/s redraws 1920x1080 1.8 times a second
//! hint: Everything multiplies: the pixel count is the seed, and ops and bytes are that count times a factor. Keep it in u64; the formatting divides by a million or a billion for you.
struct Screen {
    width: u64,
    height: u64,
    fps: u64,
}

impl Screen {
    fn pixels_per_second(&self) -> u64 {
        todo!("every pixel of every frame")
    }

    fn ops_per_second(&self, ops_per_pixel: u64) -> u64 {
        todo!("a few dozen multiply-adds for each of them")
    }

    fn bytes_per_second(&self) -> u64 {
        todo!("red, green and blue, one byte each")
    }
}

fn main() {
    let ops = 80; // transform, edge tests, depth, texture, lighting: a few dozen per pixel
    let screens = [
        Screen { width: 1920, height: 1080, fps: 60 },
        Screen { width: 3840, height: 2160, fps: 60 },
        Screen { width: 1080, height: 2400, fps: 120 },
    ];
    for s in &screens {
        println!(
            "{}x{} at {} fps: {:.1} million pixels/s, {:.1} billion ops/s, {:.1} MB/s",
            s.width, s.height, s.fps,
            s.pixels_per_second() as f64 / 1e6,
            s.ops_per_second(ops) as f64 / 1e9,
            s.bytes_per_second() as f64 / 1e6,
        );
    }
    let one_frame = Screen { width: 1920, height: 1080, fps: 1 };
    println!("a 1995 processor at 300 million ops/s redraws 1920x1080 {:.1} times a second", 300e6 / one_frame.ops_per_second(ops) as f64);
}
```

```rust-solution
struct Screen {
    width: u64,
    height: u64,
    fps: u64,
}

impl Screen {
    fn pixels_per_second(&self) -> u64 {
        self.width * self.height * self.fps
    }

    fn ops_per_second(&self, ops_per_pixel: u64) -> u64 {
        self.pixels_per_second() * ops_per_pixel
    }

    fn bytes_per_second(&self) -> u64 {
        self.pixels_per_second() * 3
    }
}

fn main() {
    let ops = 80;
    let screens = [
        Screen { width: 1920, height: 1080, fps: 60 },
        Screen { width: 3840, height: 2160, fps: 60 },
        Screen { width: 1080, height: 2400, fps: 120 },
    ];
    for s in &screens {
        println!(
            "{}x{} at {} fps: {:.1} million pixels/s, {:.1} billion ops/s, {:.1} MB/s",
            s.width, s.height, s.fps,
            s.pixels_per_second() as f64 / 1e6,
            s.ops_per_second(ops) as f64 / 1e9,
            s.bytes_per_second() as f64 / 1e6,
        );
    }
    let one_frame = Screen { width: 1920, height: 1080, fps: 1 };
    println!("a 1995 processor at 300 million ops/s redraws 1920x1080 {:.1} times a second", 300e6 / one_frame.ops_per_second(ops) as f64);
}
```

### Letter 34: On SIMT and the Loom with a Thousand Shuttles

Dear Reader,

We have found a problem of two million identical small tasks. How should a machine run them? The obvious answer, build two million tiny processors, fails at once: each processor needs a fetch unit, a decoder, a program counter and all the machinery of Letter 12, and the arithmetic would be a sliver of the whole. The GPU's answer is subtler, and it has a name that you should learn precisely: SIMT, Single Instruction, Multiple Threads. To understand it we begin with its ancestor, SIMD.

SIMD, Single Instruction, Multiple Data, is an old idea now present in every CPU. Instead of an add instruction that adds one pair of numbers, provide one that adds eight pairs at once, held in a wide register of 256 bits. One fetch, one decode, one issue, eight additions. The cost of the control machinery is divided by eight. The limitation is that the programmer, or compiler, must arrange the data into these wide registers explicitly, and must write code in terms of vectors; a loop over a thousand elements becomes a loop over 125 eight-wide vectors with special handling at the edges. It is efficient and awkward in equal measure.

SIMT keeps the efficiency and hides the awkwardness. The programmer writes a program for a single thread, one pixel, one element, as if it ran alone: here is my index, I load my value, I compute, I store. The hardware then gathers threads into groups of 32, which NVIDIA calls a warp (AMD calls its groups wavefronts, of 32 or 64), and executes the group in lockstep. One instruction is fetched and decoded once per warp, and issued to 32 arithmetic lanes, each holding its own thread's registers. The programmer sees 32 independent threads; the hardware sees one instruction stream driving 32 lanes. The illusion of independent threads is exactly as thorough as the illusion of sequential order in Letter 30, and it is maintained by the same kind of bookkeeping.

The bookkeeping is a mask, and here is where the lockstep shows its cost. Suppose the thread program contains a branch:

```
if (value[i] > threshold)
    result[i] = expensive_a(value[i]);
else
    result[i] = cheap_b(value[i]);
```

Across the 32 threads of a warp, twenty may take the first path and twelve the second. There is one instruction stream for the warp; it cannot go two ways at once. So the hardware runs the first path with a mask that disables the twelve lanes that chose otherwise, those lanes sit idle while the twenty compute, and then runs the second path with the mask inverted, the twenty idle while the twelve compute. The warp has executed both paths in sequence, and its time is the sum of both. This is divergence, and it is the first thing the GPU programmer learns to fear. If the branch divides the warp evenly, half the lanes are wasted on each side. If it divides it 31 to 1, the whole warp pays for one thread's detour. A branch whose outcome is the same across the warp costs nothing; only disagreement within the warp costs.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 210" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <text x="10" y="40" fill="#9e9684" font-size="10">compare</text>
  <g fill="#c9a96e"><rect x="110" y="28" width="22" height="18" rx="2"/><rect x="138" y="28" width="22" height="18" rx="2"/><rect x="166" y="28" width="22" height="18" rx="2"/><rect x="194" y="28" width="22" height="18" rx="2"/><rect x="222" y="28" width="22" height="18" rx="2"/><rect x="250" y="28" width="22" height="18" rx="2"/><rect x="278" y="28" width="22" height="18" rx="2"/><rect x="306" y="28" width="22" height="18" rx="2"/></g>
  <text x="345" y="42" fill="#9e9684" font-size="10">all 8 lanes active</text>
  <text x="10" y="86" fill="#9e9684" font-size="10">if-path</text>
  <g fill="#48a6a6"><rect x="110" y="74" width="22" height="18" rx="2"/><rect x="138" y="74" width="22" height="18" rx="2"/><rect x="166" y="74" width="22" height="18" rx="2"/><rect x="194" y="74" width="22" height="18" rx="2"/><rect x="250" y="74" width="22" height="18" rx="2"/></g>
  <g fill="none" stroke="#9e9684" stroke-width="2" stroke-dasharray="3 2"><rect x="222" y="74" width="22" height="18" rx="2"/><rect x="278" y="74" width="22" height="18" rx="2"/><rect x="306" y="74" width="22" height="18" rx="2"/></g>
  <text x="345" y="88" fill="#9e9684" font-size="10">5 compute, 3 masked</text>
  <text x="10" y="132" fill="#9e9684" font-size="10">else-path</text>
  <g fill="#cd5c5c"><rect x="222" y="120" width="22" height="18" rx="2"/><rect x="278" y="120" width="22" height="18" rx="2"/><rect x="306" y="120" width="22" height="18" rx="2"/></g>
  <g fill="none" stroke="#9e9684" stroke-width="2" stroke-dasharray="3 2"><rect x="110" y="120" width="22" height="18" rx="2"/><rect x="138" y="120" width="22" height="18" rx="2"/><rect x="166" y="120" width="22" height="18" rx="2"/><rect x="194" y="120" width="22" height="18" rx="2"/><rect x="250" y="120" width="22" height="18" rx="2"/></g>
  <text x="345" y="134" fill="#9e9684" font-size="10">3 compute, 5 masked</text>
  <text x="10" y="178" fill="#9e9684" font-size="10">store</text>
  <g fill="#c9a96e"><rect x="110" y="166" width="22" height="18" rx="2"/><rect x="138" y="166" width="22" height="18" rx="2"/><rect x="166" y="166" width="22" height="18" rx="2"/><rect x="194" y="166" width="22" height="18" rx="2"/><rect x="222" y="166" width="22" height="18" rx="2"/><rect x="250" y="166" width="22" height="18" rx="2"/><rect x="278" y="166" width="22" height="18" rx="2"/><rect x="306" y="166" width="22" height="18" rx="2"/></g>
  <text x="345" y="180" fill="#9e9684" font-size="10">reconverged</text>
  <line x1="60" y1="14" x2="60" y2="196" stroke="#9e9684" stroke-width="1"/>
  <polygon points="56,192 60,200 64,192" fill="#9e9684"/>
  <text x="66" y="200" fill="#9e9684" font-size="9">time</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Divergence in a warp (8 lanes drawn for 32). Both branch paths are executed in turn; a dashed lane is masked off and does nothing. The warp's time is the sum of both paths.</figcaption>
</figure>

Memory has a lockstep rule of its own, called coalescing. When the 32 threads of a warp each load a 4-byte value, the hardware looks at the 32 addresses together. If they are consecutive, thread 0 at address 1000, thread 1 at 1004, and so on, the 128 bytes fall in a single pair of cache lines and are fetched in one or two transactions. If the addresses are scattered, each needs its own transaction, and the warp waits 32 times as long for the same amount of data. The GPU programmer therefore arranges data so that neighbouring threads touch neighbouring addresses, which is the spatial locality of Letter 28 raised to a commandment.

Now the isomorphism, which the plan of this book promised and which is exact. Go to Bonwire, in the Ashanti region, where Kente has been woven for three centuries, and watch a master at the loom. The cloth is made in narrow strips, and across the warp threads the weaver passes a shuttle carrying the weft. But the pattern is not made by the shuttle alone. It is made by the heddles: frames that lift a chosen set of warp threads together, so that the shuttle passes over some and under others in one motion. The weaver presses one treadle and dozens of threads rise at once; one command, many threads, in lockstep. That is a warp, and the Akan weaver even shares the word, for the lengthwise threads of any loom have been called the warp in English since before computing existed. Now imagine the master loom of our title, wide enough for a thousand shuttles driven by one treadle. The pattern is written once; every shuttle follows it. This is SIMT, and its efficiency is the weaver's efficiency: the design is read once and executed a thousand times. But let the design call, in one row, for half the shuttles to go over and half to go under at the same instant. The single treadle cannot do both. The weaver must press for the first group while the second waits, then for the second while the first waits. Two passes for one row. That is divergence, and every weaver in Bonwire knows its cost in time, which is why Kente patterns are so often built from blocks in which neighbouring threads move together. The patterns that are cheap to weave are the patterns that are cheap to compute, for the same reason, in the same geometry.

For the builder, SIMT dictates how to write for this machine. Prefer computations in which all threads of a warp take the same path; where a branch is unavoidable, arrange the data so that threads that agree are neighbours, and the divergence falls on warp boundaries. Prefer memory layouts in which thread i touches element i. Replace small branches with arithmetic, a multiply by zero or one, since a lane computing a useless value costs no more than a masked lane and avoids the second pass. These are not micro-optimisations. On a machine of ten thousand lanes, they are the difference between using the machine and waiting on it.

There is something beautiful in the coincidence of the word. The weavers of Bonwire and the architects of the GPU, three centuries and an ocean apart, both reached for "warp" to name a set of threads commanded as one, and the architects did it in ignorance of the weavers. They were not borrowing. They were naming the same structure, which exists wherever one instruction must move many hands, and which was woven into cloth long before it was etched into sand.

```rust-exercise
//! task: One treadle, thirty-two shuttles. Write `warps`: how many warps of 32 a number of threads needs (the last one filled out with idle lanes), returning the warp count and the idle lanes. Then `divergence`: a warp whose lanes split between a long path and a short one must run both in turn; return the ticks it takes and the percentage of lane-ticks that did useful work.
//! expect: 2073600 threads: 64800 warps, 0 idle lanes
//! expect: 1000 threads: 32 warps, 24 idle lanes
//! expect: 33 threads: 2 warps, 31 idle lanes
//! expect: 32 long, 0 short: 10 ticks, lanes busy 100.0%
//! expect: 20 long, 12 short: 12 ticks, lanes busy 58.3%
//! expect: 16 long, 16 short: 12 ticks, lanes busy 50.0%
//! hint: Round the warp count up, not down. A path that no lane takes costs nothing; a path that any lane takes costs its full time for all 32, and only the lanes that chose it are working during it.
const WARP: u32 = 32;

fn warps(threads: u32) -> (u32, u32) {
    todo!("warps needed, lanes idle in the last one")
}

fn divergence(long: u32, short: u32, long_ticks: u32, short_ticks: u32) -> (u32, f64) {
    todo!("ticks for the warp, and the share of lane-ticks that computed")
}

fn main() {
    for threads in [2_073_600, 1000, 33] {
        let (w, idle) = warps(threads);
        println!("{} threads: {} warps, {} idle lanes", threads, w, idle);
    }
    for (long, short) in [(32, 0), (20, 12), (16, 16)] {
        let (ticks, busy) = divergence(long, short, 10, 2);
        println!("{} long, {} short: {} ticks, lanes busy {:.1}%", long, short, ticks, busy);
    }
}
```

```rust-solution
const WARP: u32 = 32;

fn warps(threads: u32) -> (u32, u32) {
    let w = (threads + WARP - 1) / WARP;
    (w, w * WARP - threads)
}

fn divergence(long: u32, short: u32, long_ticks: u32, short_ticks: u32) -> (u32, f64) {
    let ticks = if long > 0 { long_ticks } else { 0 } + if short > 0 { short_ticks } else { 0 };
    let useful = long * long_ticks + short * short_ticks;
    (ticks, 100.0 * useful as f64 / (ticks * WARP) as f64)
}

fn main() {
    for threads in [2_073_600, 1000, 33] {
        let (w, idle) = warps(threads);
        println!("{} threads: {} warps, {} idle lanes", threads, w, idle);
    }
    for (long, short) in [(32, 0), (20, 12), (16, 16)] {
        let (ticks, busy) = divergence(long, short, 10, 2);
        println!("{} long, {} short: {} ticks, lanes busy {:.1}%", long, short, ticks, busy);
    }
}
```

### Letter 35: On the Streaming Multiprocessor and the Many Small Minds

Dear Reader,

We have the thread program and the warp. Now the question is what to build around them, and the answer reveals the deepest difference between the two kinds of processor in this book. Set a CPU core beside a GPU's equivalent, which NVIDIA calls a streaming multiprocessor and I shall call an SM, and ask of each: what have you spent your transistors on?

The CPU core of Part V spent them on being clever about one thread. Letter 27's pipeline, Letter 29's branch predictor with its kilobytes of history tables, Letter 30's reorder buffer of hundreds of entries and its hundreds of renamed registers, Letter 28's megabytes of cache. All of this exists to make a single sequence of instructions run as fast as physics allows, by hiding the latency of memory behind caches and the latency of branches behind prediction. The arithmetic units, the part that actually computes, occupy a small fraction of the core's area; the rest is apparatus for keeping them fed. A core like this is large, and a chip holds eight or sixteen of them.

The SM made the opposite bet. It has no reorder buffer, no renaming, and a branch predictor so rudimentary it hardly deserves the name. Its instruction pipeline is simple and in order. It has a small L1 cache, tens or a couple of hundred kilobytes shared by all its threads. What it has instead is arithmetic: a current SM holds on the order of 128 lanes for single-precision floating point, plus units for integers, for special functions like sine and square root, and the tensor units of Letter 39. And it has an enormous register file, roughly 256 kilobytes per SM, several times larger than its cache, which is the opposite of a CPU's proportions. A large GPU holds well over a hundred SMs, so the whole chip has more than ten thousand lanes, each far simpler than a CPU's execution unit, together delivering tens of trillions of floating-point operations a second where a CPU manages one or two trillion.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="20" y="30" width="240" height="180" rx="6" fill="none" stroke="#9e9684" stroke-width="2"/>
  <text x="140" y="20" fill="#c9a96e" font-size="11" text-anchor="middle">CPU: few large cores</text>
  <g fill="none" stroke="#c9a96e" stroke-width="2"><rect x="32" y="42" width="100" height="60" rx="3"/><rect x="148" y="42" width="100" height="60" rx="3"/><rect x="32" y="112" width="100" height="60" rx="3"/><rect x="148" y="112" width="100" height="60" rx="3"/></g>
  <g fill="#48a6a6"><rect x="40" y="50" width="26" height="18"/><rect x="156" y="50" width="26" height="18"/><rect x="40" y="120" width="26" height="18"/><rect x="156" y="120" width="26" height="18"/></g>
  <g fill="#9e9684" font-size="8"><text x="72" y="63">ALU</text><text x="188" y="63">ALU</text><text x="72" y="133">ALU</text><text x="188" y="133">ALU</text></g>
  <g fill="#9e9684" font-size="8"><text x="40" y="84">predictor · ROB · rename</text><text x="156" y="84">predictor · ROB · rename</text><text x="40" y="154">predictor · ROB · rename</text><text x="156" y="154">predictor · ROB · rename</text></g>
  <g fill="#9e9684" font-size="8"><text x="40" y="96">L1 · L2</text><text x="156" y="96">L1 · L2</text><text x="40" y="166">L1 · L2</text><text x="156" y="166">L1 · L2</text></g>
  <rect x="32" y="180" width="216" height="22" rx="3" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="140" y="195" fill="#8fb8de" font-size="9" text-anchor="middle">shared L3 cache (tens of MB)</text>
  <rect x="300" y="30" width="240" height="180" rx="6" fill="none" stroke="#9e9684" stroke-width="2"/>
  <text x="420" y="20" fill="#c9a96e" font-size="11" text-anchor="middle">GPU: many small lanes</text>
  <g fill="#48a6a6">
    <rect x="310" y="40" width="12" height="9"/><rect x="325" y="40" width="12" height="9"/><rect x="340" y="40" width="12" height="9"/><rect x="355" y="40" width="12" height="9"/><rect x="370" y="40" width="12" height="9"/><rect x="385" y="40" width="12" height="9"/><rect x="400" y="40" width="12" height="9"/><rect x="415" y="40" width="12" height="9"/><rect x="430" y="40" width="12" height="9"/><rect x="445" y="40" width="12" height="9"/><rect x="460" y="40" width="12" height="9"/><rect x="475" y="40" width="12" height="9"/><rect x="490" y="40" width="12" height="9"/><rect x="505" y="40" width="12" height="9"/><rect x="520" y="40" width="12" height="9"/>
    <rect x="310" y="52" width="12" height="9"/><rect x="325" y="52" width="12" height="9"/><rect x="340" y="52" width="12" height="9"/><rect x="355" y="52" width="12" height="9"/><rect x="370" y="52" width="12" height="9"/><rect x="385" y="52" width="12" height="9"/><rect x="400" y="52" width="12" height="9"/><rect x="415" y="52" width="12" height="9"/><rect x="430" y="52" width="12" height="9"/><rect x="445" y="52" width="12" height="9"/><rect x="460" y="52" width="12" height="9"/><rect x="475" y="52" width="12" height="9"/><rect x="490" y="52" width="12" height="9"/><rect x="505" y="52" width="12" height="9"/><rect x="520" y="52" width="12" height="9"/>
    <rect x="310" y="64" width="12" height="9"/><rect x="325" y="64" width="12" height="9"/><rect x="340" y="64" width="12" height="9"/><rect x="355" y="64" width="12" height="9"/><rect x="370" y="64" width="12" height="9"/><rect x="385" y="64" width="12" height="9"/><rect x="400" y="64" width="12" height="9"/><rect x="415" y="64" width="12" height="9"/><rect x="430" y="64" width="12" height="9"/><rect x="445" y="64" width="12" height="9"/><rect x="460" y="64" width="12" height="9"/><rect x="475" y="64" width="12" height="9"/><rect x="490" y="64" width="12" height="9"/><rect x="505" y="64" width="12" height="9"/><rect x="520" y="64" width="12" height="9"/>
    <rect x="310" y="76" width="12" height="9"/><rect x="325" y="76" width="12" height="9"/><rect x="340" y="76" width="12" height="9"/><rect x="355" y="76" width="12" height="9"/><rect x="370" y="76" width="12" height="9"/><rect x="385" y="76" width="12" height="9"/><rect x="400" y="76" width="12" height="9"/><rect x="415" y="76" width="12" height="9"/><rect x="430" y="76" width="12" height="9"/><rect x="445" y="76" width="12" height="9"/><rect x="460" y="76" width="12" height="9"/><rect x="475" y="76" width="12" height="9"/><rect x="490" y="76" width="12" height="9"/><rect x="505" y="76" width="12" height="9"/><rect x="520" y="76" width="12" height="9"/>
  </g>
  <rect x="310" y="90" width="222" height="10" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="421" y="98" fill="#c9a96e" font-size="7" text-anchor="middle">register file · warp schedulers · small L1</text>
  <g fill="#48a6a6">
    <rect x="310" y="106" width="12" height="9"/><rect x="325" y="106" width="12" height="9"/><rect x="340" y="106" width="12" height="9"/><rect x="355" y="106" width="12" height="9"/><rect x="370" y="106" width="12" height="9"/><rect x="385" y="106" width="12" height="9"/><rect x="400" y="106" width="12" height="9"/><rect x="415" y="106" width="12" height="9"/><rect x="430" y="106" width="12" height="9"/><rect x="445" y="106" width="12" height="9"/><rect x="460" y="106" width="12" height="9"/><rect x="475" y="106" width="12" height="9"/><rect x="490" y="106" width="12" height="9"/><rect x="505" y="106" width="12" height="9"/><rect x="520" y="106" width="12" height="9"/>
    <rect x="310" y="118" width="12" height="9"/><rect x="325" y="118" width="12" height="9"/><rect x="340" y="118" width="12" height="9"/><rect x="355" y="118" width="12" height="9"/><rect x="370" y="118" width="12" height="9"/><rect x="385" y="118" width="12" height="9"/><rect x="400" y="118" width="12" height="9"/><rect x="415" y="118" width="12" height="9"/><rect x="430" y="118" width="12" height="9"/><rect x="445" y="118" width="12" height="9"/><rect x="460" y="118" width="12" height="9"/><rect x="475" y="118" width="12" height="9"/><rect x="490" y="118" width="12" height="9"/><rect x="505" y="118" width="12" height="9"/><rect x="520" y="118" width="12" height="9"/>
    <rect x="310" y="130" width="12" height="9"/><rect x="325" y="130" width="12" height="9"/><rect x="340" y="130" width="12" height="9"/><rect x="355" y="130" width="12" height="9"/><rect x="370" y="130" width="12" height="9"/><rect x="385" y="130" width="12" height="9"/><rect x="400" y="130" width="12" height="9"/><rect x="415" y="130" width="12" height="9"/><rect x="430" y="130" width="12" height="9"/><rect x="445" y="130" width="12" height="9"/><rect x="460" y="130" width="12" height="9"/><rect x="475" y="130" width="12" height="9"/><rect x="490" y="130" width="12" height="9"/><rect x="505" y="130" width="12" height="9"/><rect x="520" y="130" width="12" height="9"/>
    <rect x="310" y="142" width="12" height="9"/><rect x="325" y="142" width="12" height="9"/><rect x="340" y="142" width="12" height="9"/><rect x="355" y="142" width="12" height="9"/><rect x="370" y="142" width="12" height="9"/><rect x="385" y="142" width="12" height="9"/><rect x="400" y="142" width="12" height="9"/><rect x="415" y="142" width="12" height="9"/><rect x="430" y="142" width="12" height="9"/><rect x="445" y="142" width="12" height="9"/><rect x="460" y="142" width="12" height="9"/><rect x="475" y="142" width="12" height="9"/><rect x="490" y="142" width="12" height="9"/><rect x="505" y="142" width="12" height="9"/><rect x="520" y="142" width="12" height="9"/>
  </g>
  <rect x="310" y="156" width="222" height="10" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="421" y="164" fill="#c9a96e" font-size="7" text-anchor="middle">register file · warp schedulers · small L1</text>
  <rect x="310" y="180" width="222" height="22" rx="3" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="421" y="195" fill="#8fb8de" font-size="9" text-anchor="middle">L2 · memory controllers to HBM</text>
  <text x="280" y="225" fill="#9e9684" font-size="9" text-anchor="middle">teal = arithmetic; everything else is apparatus for feeding it</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">Two ways to spend a die. The CPU spends most of its area making one thread fast; the GPU spends most of it on lanes, and hides latency with other warps instead of with caches.</figcaption>
</figure>

But a question should now be pressing on you. The SM has thrown away the caches and the predictors that hide latency, yet its memory is no faster than a CPU's: a load from the GPU's main memory also takes hundreds of ticks. How can a simple in-order pipeline survive a 400-tick stall on every load? The answer is the central idea of the whole design. The SM does not hide latency by caching. It hides latency by having something else to do. Each SM keeps not one warp in flight but dozens, as many as 64, every one with its own registers resident in that enormous register file. Each tick, the warp scheduler looks across the resident warps and issues an instruction from any one that is ready. When warp 7 issues a load that will take 400 ticks, the scheduler does not wait; on the very next tick it issues from warp 12, then warp 3, then warp 40. By the time it returns to warp 7, four hundred ticks have passed and the data is there. No prediction, no reorder buffer, no cache larger than a few kilobytes per thread; only a crowd of warps and a switch between them that costs nothing because every warp's registers are already in place.

There is a law that tells you how large the crowd must be, and it is worth knowing. To sustain one memory request per tick when each request takes L ticks to return, you must have L requests in flight at once. This is Little's law, and it is the same in a bank queue, a hospital, or a memory system. If L is 400 and each warp has one request outstanding, you need 400 warps across the chip's SMs to keep the memory fully busy, and more to keep the arithmetic busy too. This is why GPU programs launch not thousands but millions of threads, far more than there are lanes. The surplus is not waste. It is the reservoir from which the scheduler draws while others wait, and a GPU program with too few threads is starved for the same reason a CPU program with poor locality is: the latency has nothing to hide behind.

Here is the isomorphism, and it is a question of how to spend a day. In Kano, on a National Immunisation Day, the state must vaccinate hundreds of thousands of children. Consider two ways. The first is the hospital consultant: one brilliant physician who sees each child in turn, takes a history, considers, decides, and moves on, accomplishing in each visit far more than a jab, and seeing perhaps forty children a day. That is the CPU core: enormous capability per task, applied to one task at a time, with a great deal of apparatus (the records office, the laboratory, the referral system) to keep the one physician from waiting. The second is the campaign: a thousand community health workers, each trained to do one thing, each with a cooler of vaccine, spread across the wards. Each worker can do far less than the consultant. But look at how they handle waiting, because this is the whole lesson. When a child must sit ten minutes after the jab to be observed, the worker does not sit with her. She calls the next child, and the next, and returns to the first when the ten minutes are up. She hides the latency of observation by switching to another child, because there is always another child, and she needs no clever apparatus to do it, only a queue long enough. At the end of the day the thousand have reached a hundred thousand children, and the consultant forty. Neither is wrong. Ask the consultant to diagnose a strange illness and the thousand workers are useless; ask the thousand to vaccinate a city and the consultant is irrelevant. The SM is the campaign worker. The CPU core is the consultant. Each is the right machine for the shape of its work.

So the rule for the builder is to look at the shape. Work that is one long chain of decisions, each depending on the last, where branches are unpredictable and the data is small: the CPU, whose whole design is for exactly this. Work that is the same small program over a million independent points, where there is always another warp to switch to: the GPU, which will do it ten or fifty times faster and at a fraction of the energy per operation. And work that is a mixture, as most real programs are: the CPU runs the chain and dispatches the parallel parts to the GPU, which is why a computer has both, and why Letter 41 will concern itself with the road between them.

<!-- LAB:silicon-simt -->

I am moved by the economy of the SM's idea. The CPU builds a cathedral of prediction and reordering to avoid waiting, and the SM simply declines to wait, because it has made sure there is always something else to do. It is the poorer design, and the humbler one, and for its kind of work it wins by an order of magnitude. There is a lesson there about the value of knowing exactly what your work is shaped like before you decide how to be clever.

```rust-exercise
//! task: The campaign worker in Kano hides every wait behind the next child in the queue, and the SM hides every 400-tick load behind the next resident warp; so the question is how many warps can be resident. Write `resident_blocks`: a kernel's blocks of 256 threads (8 warps) fit an SM only as far as its 65,536 registers, its 96 KB of shared memory and its ceiling of 64 warps allow, and the answer is the smallest of the three limits.
//! expect: saxpy: 8 blocks resident, 64 warps, occupancy 100.0%
//! expect: tiled matmul: 4 blocks resident, 32 warps, occupancy 50.0%
//! expect: shared-hungry: 3 blocks resident, 24 warps, occupancy 37.5%
//! expect: greedy: 2 blocks resident, 16 warps, occupancy 25.0%
//! hint: Three integer divisions, one per resource, then `min`: registers per SM over registers per block (each thread's registers times 256), shared bytes per SM over shared bytes per block, and the warp ceiling over 8.
const REGISTERS: u32 = 65_536; // 256 KB of 4-byte registers per SM
const SHARED_BYTES: u32 = 98_304; // 96 KB of shared memory per SM
const MAX_WARPS: u32 = 64;
const BLOCK_THREADS: u32 = 256;
const BLOCK_WARPS: u32 = BLOCK_THREADS / 32;

struct Kernel {
    name: &'static str,
    regs_per_thread: u32,
    shared_per_block: u32,
}

fn resident_blocks(k: &Kernel) -> u32 {
    todo!("the tightest of the three limits")
}

fn main() {
    let kernels = [
        Kernel { name: "saxpy", regs_per_thread: 32, shared_per_block: 1_024 },
        Kernel { name: "tiled matmul", regs_per_thread: 64, shared_per_block: 16_384 },
        Kernel { name: "shared-hungry", regs_per_thread: 32, shared_per_block: 32_768 },
        Kernel { name: "greedy", regs_per_thread: 128, shared_per_block: 49_152 },
    ];
    for k in &kernels {
        let blocks = resident_blocks(k);
        let warps = blocks * BLOCK_WARPS;
        println!("{}: {} blocks resident, {} warps, occupancy {:.1}%", k.name, blocks, warps, 100.0 * warps as f64 / MAX_WARPS as f64);
    }
}
```

```rust-solution
const REGISTERS: u32 = 65_536;
const SHARED_BYTES: u32 = 98_304;
const MAX_WARPS: u32 = 64;
const BLOCK_THREADS: u32 = 256;
const BLOCK_WARPS: u32 = BLOCK_THREADS / 32;

struct Kernel {
    name: &'static str,
    regs_per_thread: u32,
    shared_per_block: u32,
}

fn resident_blocks(k: &Kernel) -> u32 {
    let by_registers = REGISTERS / (k.regs_per_thread * BLOCK_THREADS);
    let by_shared = SHARED_BYTES / k.shared_per_block;
    let by_warps = MAX_WARPS / BLOCK_WARPS;
    by_registers.min(by_shared).min(by_warps)
}

fn main() {
    let kernels = [
        Kernel { name: "saxpy", regs_per_thread: 32, shared_per_block: 1_024 },
        Kernel { name: "tiled matmul", regs_per_thread: 64, shared_per_block: 16_384 },
        Kernel { name: "shared-hungry", regs_per_thread: 32, shared_per_block: 32_768 },
        Kernel { name: "greedy", regs_per_thread: 128, shared_per_block: 49_152 },
    ];
    for k in &kernels {
        let blocks = resident_blocks(k);
        let warps = blocks * BLOCK_WARPS;
        println!("{}: {} blocks resident, {} warps, occupancy {:.1}%", k.name, blocks, warps, 100.0 * warps as f64 / MAX_WARPS as f64);
    }
}
```

### Letter 36: On Memory Bandwidth and the Wide River

Dear Reader,

Ten thousand lanes, each able to multiply and add twice every tick at nearly two gigahertz: the arithmetic of Letter 35 comes to some tens of trillions of operations a second. Now ask what those lanes eat. Every multiply-add consumes two numbers and produces one, and the numbers must come from somewhere. If they come from memory, four bytes each, then feeding the lanes at full speed would need hundreds of trillions of bytes a second. No memory on earth supplies that. This letter is about the gap between what a GPU can compute and what it can be fed, which is the gap that decides, more than any other single factor, how fast a real program runs.

Begin with the river itself. The memory beside a CPU is DDR, dual data rate DRAM, on modules you can hold, reached over a bus of 64 bits per channel; a desktop with two channels moves roughly 50 to 100 gigabytes a second. A gaming GPU uses GDDR, graphics DDR, soldered close to the chip, clocked far higher, over a bus of 256 to 384 bits: roughly 500 gigabytes to a terabyte a second. The GPUs that train neural networks use HBM, high-bandwidth memory, which Letter 25 introduced in its package: stacks of DRAM dies, eight or twelve high, pierced by through-silicon vias and set on the same interposer as the GPU die, millimetres from it, each stack connected by a bus 1,024 bits wide. Several stacks together give roughly three to five terabytes a second on current parts. Note what HBM did. It did not make the river faster; a signal on an HBM wire is not quicker than on a GDDR wire, and is often slower. It made the river wider, by a factor of ten and more, because the bus is so short that a thousand wires can be afforded. Bandwidth is width times speed, and when speed is capped by physics, width is what remains.

Now the model that lets you predict a program's speed on a napkin. It is called the roofline, and it rests on one number you can compute for any program: its arithmetic intensity, the number of floating-point operations it performs per byte it moves from memory. A machine is described by two numbers: its peak arithmetic rate, in operations per second, and its bandwidth, in bytes per second. The attainable performance of your program is then the lesser of two bounds:

```
performance ≤ min( peak_flops ,  bandwidth × intensity )
```

Draw performance against intensity on logarithmic axes and the second bound is a slope rising from the left, the first a flat roof on the right, meeting at the ridge point where intensity equals peak_flops divided by bandwidth. A program whose intensity lies left of the ridge is memory-bound: it finishes when its bytes have arrived, and the arithmetic units idle. One to the right is compute-bound: the lanes are the limit, and the memory has slack.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 240" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <line x1="60" y1="200" x2="530" y2="200" stroke="#9e9684" stroke-width="2"/>
  <line x1="60" y1="200" x2="60" y2="20" stroke="#9e9684" stroke-width="2"/>
  <text x="300" y="228" fill="#9e9684" font-size="10" text-anchor="middle">arithmetic intensity (flops per byte, log scale)</text>
  <text x="20" y="110" fill="#9e9684" font-size="10" transform="rotate(-90 20 110)" text-anchor="middle">flops/s (log)</text>
  <polyline points="60,190 320,50 530,50" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="430" y="42" fill="#c9a96e" font-size="10" text-anchor="middle">peak arithmetic (~60 TFLOP/s)</text>
  <text x="150" y="110" fill="#c9a96e" font-size="10" transform="rotate(-28 150 110)">bandwidth × intensity (3 TB/s)</text>
  <line x1="320" y1="50" x2="320" y2="200" stroke="#9e9684" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="320" y="212" fill="#9e9684" font-size="9" text-anchor="middle">ridge ≈ 20</text>
  <circle cx="110" cy="163" r="5" fill="#cd5c5c"/>
  <text x="118" y="155" fill="#cd5c5c" font-size="10">vector add: 0.17 flop/B</text>
  <text x="118" y="168" fill="#cd5c5c" font-size="10">→ 0.5 TFLOP/s, memory-bound</text>
  <circle cx="470" cy="50" r="5" fill="#48a6a6"/>
  <text x="462" y="72" fill="#48a6a6" font-size="10" text-anchor="end">4096² matmul: ~680 flop/B</text>
  <text x="462" y="85" fill="#48a6a6" font-size="10" text-anchor="end">→ compute-bound</text>
  <text x="68" y="196" fill="#9e9684" font-size="9">0.1</text>
  <text x="200" y="196" fill="#9e9684" font-size="9">1</text>
  <text x="320" y="196" fill="#9e9684" font-size="9">20</text>
  <text x="470" y="196" fill="#9e9684" font-size="9">1000</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The roofline. Left of the ridge a program is limited by the river; right of it, by the lanes. The numbers are rough and for illustration.</figcaption>
</figure>

Let us work two examples, with round numbers for a machine of 60 trillion single-precision flops a second and 3 terabytes a second of bandwidth, so the ridge is at 60 ÷ 3 = 20 flops per byte. First, the simplest useful operation: `y[i] = a * x[i] + y[i]` over a long array. Per element it performs 2 operations, a multiply and an add, and moves 12 bytes: read x, read y, write y, 4 bytes each. Intensity: 2 ÷ 12 ≈ 0.17 flops per byte. Attainable: 3 TB/s × 0.17 ≈ 0.5 TFLOP/s. Less than 1 percent of the machine's peak, and no cleverness in the code can change it, because the limit is the river. Second, the multiplication of two 4,096 × 4,096 matrices. It performs 2N³ ≈ 137 billion operations and, if each matrix is read or written once, moves 3 × N² × 4 bytes ≈ 200 megabytes. Intensity: roughly 680 flops per byte, far right of the ridge. This program can approach the full 60 TFLOP/s. The two programs run on the same hardware, and one uses it a hundred times better than the other, for a reason that is entirely in the ratio of arithmetic to bytes.

The reason matrix multiplication is so rich is reuse: each element of A is used N times, once for every column of B. The intensity of N/6 flops per byte grows with the size of the matrix. But this reuse is only realised if the hardware does not fetch each element N times, and here the GPU programmer must act. The SM has a small fast memory, tens of kilobytes, that threads in a block share. The kernel loads a tile of A and a tile of B into it, computes every product the tiles permit, then loads the next tiles. Each byte crosses the river once and is used dozens of times from the fast memory. This is tiling, and it is the single most important technique in the whole of GPU programming; Letter 38 will show it in code. Observe that it is nothing but Letter 28's cache, managed by hand instead of by hardware, because the GPU chose in Letter 35 to spend its area on lanes and leave the locality to you.

Here is the isomorphism, and it flows past a real town. At Lokoja, in Kogi State, the Benue joins the Niger, and below the confluence the river is at its widest and strongest in Nigeria. Imagine mills along the bank, each turned by a channel drawn from the river. The river's flow, cubic metres a second, is the bandwidth; each mill's capacity to grind is the peak arithmetic. A mill that grinds a sack of grain for every cubic metre of water that passes is intensity 1; a mill that grinds ten sacks per cubic metre, because it uses the same water over several wheels before returning it, has intensity 10. Now the roofline is plain. If the river gives 3 cubic metres a second and a mill grinds one sack per cubic metre, it grinds 3 sacks a second however fine its machinery; it is river-bound. If the mill can use each cubic metre ten times, it grinds 30, until it reaches the limit of its own stones; it is stone-bound. The miller cannot make the Niger flow faster. He can only make more of each litre, and that is tiling: reuse the water before you return it to the river. And note what HBM is in this picture: not a faster current, but a wider channel cut at the confluence, where the river's whole breadth can be tapped at once.

The implication for the builder is a discipline of counting. Before writing a kernel, compute its intensity, flops over bytes. If it is below the ridge of your machine, the task is to raise it: fuse operations so intermediate results never touch memory, tile so each byte is reused, use smaller number formats so each byte carries more values, a matter Letter 39 takes up. Only if it is above the ridge is the arithmetic worth optimising at all. Most programs, when first measured, are left of the ridge, and most speed-ups in GPU computing are not in doing less arithmetic but in moving fewer bytes. Letter 40 will show that the largest neural networks, at inference, are river-bound in exactly this way, and that this one fact dictates the design of every AI data centre.

What I admire in the roofline is its honesty. It is two numbers and a minimum, and it tells you, before you write a line, the best you can possibly do, and why. The engineer at Lokoja and the engineer at the keyboard stand before the same truth: the stones are only as fast as the water, and the water is only as fast as the river. All craft lies in using every litre twice.

```rust-exercise
//! task: HBM did not make the river at Lokoja run faster; it cut a wider channel. Write `gb_per_s`: bandwidth from a bus width in bits, a rate per wire in gigabits a second, and a number of channels or stacks, in gigabytes a second. Then `attainable`: the roofline, the lesser of the machine's peak and bandwidth × intensity, in TFLOP/s.
//! expect: DDR5 desktop, 2 channels x 64 bits at 4.8 Gb/s: 76.8 GB/s
//! expect: GDDR6X card, 384 bits at 21 Gb/s: 1008.0 GB/s
//! expect: HBM3, 5 stacks x 1024 bits at 6.4 Gb/s: 4096.0 GB/s
//! expect: saxpy, 0.17 flop/B, on HBM3: 0.68 TFLOP/s of 60
//! expect: saxpy on GDDR6X: 0.17 TFLOP/s of 60
//! expect: 4096^2 matmul, 683 flop/B, on HBM3: 60.00 TFLOP/s of 60
//! hint: Eight bits to a byte, so divide the bit rate by 8 and multiply by the channels. The roofline is one `min`.
fn gb_per_s(bus_bits: f64, gbit_per_wire: f64, channels: f64) -> f64 {
    todo!("width times speed, in bytes")
}

fn attainable(peak_tflops: f64, bandwidth_tbs: f64, intensity: f64) -> f64 {
    todo!("the roof or the slope, whichever is lower")
}

fn main() {
    let ddr = gb_per_s(64.0, 4.8, 2.0);
    let gddr = gb_per_s(384.0, 21.0, 1.0);
    let hbm = gb_per_s(1024.0, 6.4, 5.0);
    println!("DDR5 desktop, 2 channels x 64 bits at 4.8 Gb/s: {:.1} GB/s", ddr);
    println!("GDDR6X card, 384 bits at 21 Gb/s: {:.1} GB/s", gddr);
    println!("HBM3, 5 stacks x 1024 bits at 6.4 Gb/s: {:.1} GB/s", hbm);

    let peak = 60.0; // TFLOP/s, single precision
    let saxpy = 2.0 / 12.0; // y = a*x + y: 2 flops, 12 bytes moved
    let matmul = 4096.0 / 6.0; // 2N^3 flops over 3N^2 * 4 bytes
    println!("saxpy, {:.2} flop/B, on HBM3: {:.2} TFLOP/s of 60", saxpy, attainable(peak, hbm / 1000.0, saxpy));
    println!("saxpy on GDDR6X: {:.2} TFLOP/s of 60", attainable(peak, gddr / 1000.0, saxpy));
    println!("4096^2 matmul, {:.0} flop/B, on HBM3: {:.2} TFLOP/s of 60", matmul, attainable(peak, hbm / 1000.0, matmul));
}
```

```rust-solution
fn gb_per_s(bus_bits: f64, gbit_per_wire: f64, channels: f64) -> f64 {
    bus_bits * gbit_per_wire / 8.0 * channels
}

fn attainable(peak_tflops: f64, bandwidth_tbs: f64, intensity: f64) -> f64 {
    peak_tflops.min(bandwidth_tbs * intensity)
}

fn main() {
    let ddr = gb_per_s(64.0, 4.8, 2.0);
    let gddr = gb_per_s(384.0, 21.0, 1.0);
    let hbm = gb_per_s(1024.0, 6.4, 5.0);
    println!("DDR5 desktop, 2 channels x 64 bits at 4.8 Gb/s: {:.1} GB/s", ddr);
    println!("GDDR6X card, 384 bits at 21 Gb/s: {:.1} GB/s", gddr);
    println!("HBM3, 5 stacks x 1024 bits at 6.4 Gb/s: {:.1} GB/s", hbm);

    let peak = 60.0;
    let saxpy = 2.0 / 12.0;
    let matmul = 4096.0 / 6.0;
    println!("saxpy, {:.2} flop/B, on HBM3: {:.2} TFLOP/s of 60", saxpy, attainable(peak, hbm / 1000.0, saxpy));
    println!("saxpy on GDDR6X: {:.2} TFLOP/s of 60", attainable(peak, gddr / 1000.0, saxpy));
    println!("4096^2 matmul, {:.0} flop/B, on HBM3: {:.2} TFLOP/s of 60", matmul, attainable(peak, hbm / 1000.0, matmul));
}
```

### Letter 37: On the Shader and the Little Program for Every Pixel

Dear Reader,

We have spoken of the small program that runs at every pixel. Now let us read one. The library you are holding contains a WebGPU demonstration, a shifting field of colour called a plasma, and its entire visual substance is a fragment shader of under twenty lines written in WGSL, the shading language of the web. I will set it before you and go through it line by line, and when we are done you will have read a program that is executed two million times for every frame, by thousands of lanes at once, and you will see that it is nothing more than a function from a position to a colour.

First the two kinds of shader, so the one we read has its place. Drawing on a GPU, as Letter 33 described, begins with vertices and ends with pixels, and the programmer is given a hook at each end. The vertex shader runs once per vertex and must answer one question: where on the screen does this corner land? It can also pass along any values it likes, a texture coordinate, a colour, a surface normal, and the rasteriser will interpolate them smoothly across the triangle. The fragment shader then runs once for every pixel the triangle covers, receives those interpolated values, and must answer the other question: what colour is this pixel? Between the two sits the fixed hardware of rasterisation, which the programmer does not write and cannot change. Everything else that you see in a modern game or interface is these two little programs and the data fed to them.

The library's demonstration uses a trick worth knowing. It draws a single triangle so large that it covers the whole screen, three vertices and nothing more, so that the fragment shader runs for every pixel of the canvas. The vertex shader computes the three corners from the vertex index and hands each pixel its coordinate on the canvas as `uv`, a pair of numbers from 0 to 1 across and down. With that, here is the fragment shader:

```wgsl
@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
    let t = u.time;
    let uv = in.uv;

    // Plasma: overlapping sine waves
    let r = sin(uv.x * 10.0 + t) * 0.5 + 0.5;
    let g = sin(uv.y * 8.0 + t * 1.3) * 0.5 + 0.5;
    let b = sin((uv.x + uv.y) * 6.0 + t * 0.7) * 0.5 + 0.5;

    // Radial wave
    let cx = uv.x - 0.5;
    let cy = uv.y - 0.5;
    let dist = sqrt(cx * cx + cy * cy);
    let wave = sin(dist * 20.0 - t * 3.0) * 0.5 + 0.5;

    return vec4f(r * wave, g * wave, b, 1.0);
}
```

Now line by line. `@fragment` is an attribute telling the compiler that this function is the fragment stage, the one run per pixel. `fn fs_main(in: VertexOutput) -> @location(0) vec4f` declares the function: it receives `in`, the values the vertex shader passed and the rasteriser interpolated, and returns a `vec4f`, four floating-point numbers, red, green, blue and alpha, written to colour output number 0, the canvas. `let t = u.time;` reads from `u`, a uniform: a small block of data set once per frame by the program on the CPU and visible, unchanged, to every one of the two million invocations. Here it holds the elapsed time in seconds. A uniform is the instruction sheet handed to every supporter in the stadium of Letter 33; the thread's own `uv` is the seat number. `let uv = in.uv;` takes that seat number, this pixel's position from 0 to 1.

The three lines that compute `r`, `g` and `b` are the plasma. Consider the first: `sin(uv.x * 10.0 + t)`. Along the horizontal position, scaled by 10 so that about one and a half full waves fit across the screen, add the time so the wave drifts, take the sine. The sine lies between −1 and 1, and a colour component must lie between 0 and 1, so `* 0.5 + 0.5` maps it there. That is red: a horizontal wave drifting with time. Green does the same vertically with a different wavelength and a different speed, `t * 1.3`. Blue uses the diagonal, `uv.x + uv.y`, with yet another period and speed. Three waves of unrelated frequencies and speeds, superposed, never repeat in a way the eye can follow, and that is why a plasma looks alive.

Then the radial wave. `cx` and `cy` are the pixel's offset from the centre of the canvas, at (0.5, 0.5). `dist` is the distance from the centre by Pythagoras, and the GPU has a hardware unit for `sqrt`, one of the special functions Letter 35 mentioned. `wave` is a sine of that distance, scaled to give some three rings across the half-width, with `- t * 3.0` so the rings move outward over time, like the rings from a stone dropped in still water. Finally `return vec4f(r * wave, g * wave, b, 1.0)`: red and green are modulated by the rings, blue is left to its own wave so the rings have colour, and alpha is 1, fully opaque. That is the whole program. Ten short lines, no loop, no reference to any other pixel, no knowledge of the picture.

Here is the isomorphism, and it is a floor. In the ruins of Carthage, outside Tunis, and across Roman Africa from Volubilis to Leptis Magna, the floors of villas were laid in mosaic: hundreds of thousands of small stone cubes, tesserae, each set by hand. The fine figures were composed by a master; but the great geometric fields that surround them, the interlocking waves and meanders and guilloche that cover most of the floor, were laid by a different method. The master wrote a rule, not a picture: a tessera at row i and column j is black if (i + j) is a multiple of four, red if the distance from the fountain lies in a certain band, white otherwise. Any workman could then set any tessera, knowing only its position and the rule, and a hundred workmen could set a hundred regions at once without consulting each other, and the pattern would meet seamlessly at every border because the rule was the same everywhere. That is a fragment shader exactly: a function from coordinate to colour, written once, evaluated at every point by anyone, in any order, in parallel. The elegance of the Roman method and the elegance of the GPU's are the same elegance. The picture is not stored. It is implied by a rule, and summoned from the rule at every point where it is needed.

The implication reaches far past pretty colours. Any computation that can be written as "for each point, a function of that point and some shared parameters" fits this mould and runs at the GPU's full breadth: image filters, where each output pixel is a function of the input pixels around it; physical simulations on a grid, where each cell's next state is a function of its neighbours' last; the generation of terrain, clouds and textures from noise functions. For years before CUDA, scientists bent this picture-drawing machinery to their own ends by encoding their data as images and their algorithms as fragment shaders, and the next letter tells how that improvisation became a discipline. Today you can do the same in a browser, with WebGPU, from a phone in Accra, for nothing.

I find it a wonder that this shader has no idea it is drawing anything. It knows one coordinate and one moment, computes a colour, and is gone. Two million of its kind, each ignorant of all the others, together produce rings and waves that seem to breathe. There is no painter. There is only a rule, faithfully applied everywhere at once, and the picture is what the rule looks like when it is applied. That, you may recall from Letter 2, is also how a crystal comes to be.

```rust-exercise
//! task: The master at Carthage writes a rule, not a picture: a tessera at row `i`, column `j` is `#` if `i + j` is a multiple of four, `+` if it lies near the fountain at the centre of the 8×4 floor (squared distance in doubled units at most 13), `.` otherwise. Write `tessera`, the fragment shader every workman runs for his own stone.
//! expect: #..+#...
//! expect: ..+#++.#
//! expect: ..#+++#.
//! expect: .#.++#..
//! hint: The fountain sits between columns 3 and 4 and between rows 1 and 2, so double the coordinates (`2*j - 7`, `2*i - 3`) and the centre becomes exact; the function knows one position and the rule, and nothing of the picture.
fn tessera(i: usize, j: usize) -> char {
    todo!("a colour for this one stone")
}
fn main() {
    for i in 0..4 { let row: String = (0..8).map(|j| tessera(i, j)).collect(); println!("{}", row); }
}
```

```rust-solution
fn tessera(i: usize, j: usize) -> char {
    let (dx, dy) = (2 * j as i32 - 7, 2 * i as i32 - 3);
    let d2 = dx * dx + dy * dy;
    if (i + j) % 4 == 0 { '#' } else if d2 <= 13 { '+' } else { '.' }
}
fn main() {
    for i in 0..4 { let row: String = (0..8).map(|j| tessera(i, j)).collect(); println!("{}", row); }
}
```

### Letter 38: On GPGPU and the Loom That Learned Arithmetic

Dear Reader,

By the early 2000s, physicists and chemists had noticed something about the graphics cards in their students' gaming machines. Those cards could perform a few hundred billion floating-point operations a second, several times what the workstation beside them could manage, and they cost a few hundred dollars. The catch was that the cards only understood triangles and pixels. So the scientists lied to them. They stored a matrix as a texture image, in which each pixel's red component held one number. They wrote a fragment shader that, at each pixel, fetched a row from one texture and a column from another and summed the products. They drew a full-screen rectangle, and read the resulting image back as the answer. The GPU believed it had drawn a picture. It had multiplied two matrices. This was called GPGPU, general-purpose computing on graphics processing units, and it was brilliant and miserable in equal parts, because every algorithm had to be disguised as a painting.

In 2006 and 2007 the disguise was dropped. NVIDIA's unified design, which Letter 33 described, already ran one kind of small processor for both vertices and pixels; it was a short step to let a programmer address those processors directly, without a triangle in sight, and the programming system for doing so was named CUDA. OpenCL followed as an open standard in 2008, and today the same model appears in AMD's ROCm, in Vulkan and Metal compute shaders, and in WebGPU's compute pipeline, which runs in your browser. The vocabulary differs; the structure is one, and I will use CUDA's names because they have become the lingua franca.

Here is the model. There are two machines, the host, which is the CPU with its memory, and the device, the GPU with its own memory across the bus. A program begins on the host. It allocates memory on the device, copies its input across, launches a kernel, waits, and copies the result back. The copy is not free: the bus between the two, which Letter 41 will measure, carries a few tens of gigabytes a second, a hundredth of the device's own bandwidth, and a program that copies more than it computes will spend its life on the road. The kernel is a function written for one thread, exactly as the shader of Letter 37 was written for one pixel. When it is launched, the programmer specifies how many threads, as a grid of blocks, each block a group of threads, up to 1,024, that will run together on a single SM. Inside the kernel, each thread learns its identity from three built-in values: `threadIdx`, its position within the block; `blockIdx`, the block's position within the grid; and `blockDim`, the size of the block. From these it computes which element of the problem is its own.

```
// Each thread computes one element of C = A × B, all N×N
kernel matmul_naive(A, B, C, N):
    row = blockIdx.y * blockDim.y + threadIdx.y
    col = blockIdx.x * blockDim.x + threadIdx.x
    if row < N and col < N:
        sum = 0
        for k in 0 .. N:
            sum += A[row][k] * B[k][col]
        C[row][col] = sum

// On the host: a grid of (N/16) × (N/16) blocks, each 16 × 16 threads
launch matmul_naive with grid (N/16, N/16), block (16, 16)
```

Read it as the thread reads it. I am thread (threadIdx.x, threadIdx.y) in block (blockIdx.x, blockIdx.y). My row in the output is my block's row times sixteen plus my row in the block; likewise my column. I will compute one element of C, the dot product of my row of A with my column of B. The host launches N²/256 blocks, and the hardware distributes them across the SMs, 32 threads at a time as warps, with no further instruction from the programmer. Every block is independent; the hardware may run them in any order, on any SM, a few at a time or hundreds at once. That independence is what makes the same kernel run on a laptop's small GPU and a data centre's large one with no change.

But the naive kernel is slow, and Letter 36 told you why. Each thread reads a full row of A and a full column of B from device memory, 2N numbers for N multiply-adds, an intensity of about 1 flop per 4 bytes, far left of the ridge. The rows are read N times over by the N threads that share them. The remedy is tiling, and it uses the one feature that makes a block more than a bookkeeping unit: threads in a block share a small, fast memory on their SM, and can wait for one another at a barrier.

```
kernel matmul_tiled(A, B, C, N):
    shared tileA[16][16], tileB[16][16]
    row, col as before
    sum = 0
    for t in 0 .. N/16:
        // each thread fetches one element of each tile
        tileA[threadIdx.y][threadIdx.x] = A[row][t*16 + threadIdx.x]
        tileB[threadIdx.y][threadIdx.x] = B[t*16 + threadIdx.y][col]
        barrier()                           // all 256 loads complete
        for k in 0 .. 16:
            sum += tileA[threadIdx.y][k] * tileB[k][threadIdx.x]
        barrier()                           // all done before tiles are overwritten
    C[row][col] = sum
```

The 256 threads of a block together load a 16 × 16 tile of A and of B, each thread fetching one element of each, coalesced since neighbouring threads fetch neighbouring addresses. Then every thread computes sixteen products from the shared tiles, and each loaded number is used by sixteen threads. The traffic across the river falls by a factor of sixteen, and the intensity rises by the same. Larger tiles, and tiles held in registers as well as shared memory, push it higher still; the production libraries that every neural network relies on are this kernel, refined by a decade of such care until it touches the roof.

Here is the isomorphism, and it closes a circle. In Letter 34 the Kente loom gave us the warp. Now consider what a loom is. In 1804 Joseph Marie Jacquard, in Lyon, built a loom whose heddles were raised not by the weaver's choice but by holes punched in a chain of stiff cards: where a hole was, a hook passed and a thread lifted; where there was none, it stayed. The pattern was no longer in the weaver but in the cards, and a new pattern was a new deck, not a new loom. Charles Babbage, who saw a Jacquard-woven portrait in silk, took the cards for his Analytical Engine, and Ada Lovelace wrote that the engine "weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves." The loom was the first programmable machine, and it was a graphics device; its program produced a picture. The GPU of the early 2000s was a Jacquard loom: it took a program and produced a picture and could do nothing else. GPGPU was the moment someone realised that a loom which can follow any pattern can follow a pattern that is not a picture: that the holes in the cards could encode a sum rather than a flower. The loom learned arithmetic. And in Bonwire the master weaver, who has always said that a Kente cloth is a text and not a decoration, each pattern carrying a proverb or a name, would recognise the whole story: the cloth was the output, but the pattern was the program, and a program can mean whatever its author chooses.

The implication for the builder is that this door is open to you. The CUDA model, or its WebGPU twin, is a few concepts: a kernel for one thread, a grid of blocks, an index computed from identity, a shared memory and a barrier within a block, and a separate device memory reached by copies. A student in Nairobi with a laptop and a browser can write a compute shader this evening; a student with a second-hand graphics card can run CUDA. Everything the great laboratories do rests on these same five concepts, scaled.

I find it fitting that the first general machine was a loom, and that the machine which brought general computing to its present power was a loom again. The thread, the warp, the pattern, the card: we did not choose this vocabulary twice by accident. The structure of commanding many threads with one pattern was discovered in cloth, lost to history, and found again in sand, and each time it was found it turned out to be a way of computing anything.

```rust-exercise
//! task: Eight lanes each hold one number, and no lane may read the whole array. Write `reduce_step`: every pair of neighbours is summed by one thread, so the array halves at each barrier, and eight numbers become one in ⌈log₂ 8⌉ = 3 steps rather than seven.
//! expect: step 1: 4 5 14 8
//! expect: step 2: 9 22
//! expect: step 3: 31
//! expect: sum 31 in 3 steps
//! hint: `chunks(2)` hands you the pairs, as `threadIdx` hands each thread its two neighbours; each chunk's sum is one lane's work for the step.
fn reduce_step(lanes: &[u32]) -> Vec<u32> {
    todo!("one step of the tree, every pair at once")
}
fn main() {
    let mut lanes = vec![3, 1, 4, 1, 5, 9, 2, 6];
    let mut step = 0;
    while lanes.len() > 1 {
        lanes = reduce_step(&lanes);
        step += 1;
        let s: Vec<String> = lanes.iter().map(|n| n.to_string()).collect();
        println!("step {}: {}", step, s.join(" "));
    }
    println!("sum {} in {} steps", lanes[0], step);
}
```

```rust-solution
fn reduce_step(lanes: &[u32]) -> Vec<u32> {
    lanes.chunks(2).map(|p| p.iter().sum()).collect()
}
fn main() {
    let mut lanes = vec![3, 1, 4, 1, 5, 9, 2, 6];
    let mut step = 0;
    while lanes.len() > 1 {
        lanes = reduce_step(&lanes);
        step += 1;
        let s: Vec<String> = lanes.iter().map(|n| n.to_string()).collect();
        println!("step {}: {}", step, s.join(" "));
    }
    println!("sum {} in {} steps", lanes[0], step);
}
```

### Letter 39: On the Tensor Core and the Multiplication That Runs the World

Dear Reader,

If you had to name a single operation on which the present age depends, it would be this: take two rectangular arrays of numbers and multiply them. Letter 36 showed it to be the rare computation rich enough to fill a GPU; Letter 38 showed it tiled; now we ask why it should be the atom of artificial intelligence, and how the GPU, having discovered that one operation mattered above all others, built a special organ for it.

Why matrix multiplication? A neural network, as Letters on the Architecture of Thought describes, is layers of simple units, each computing a weighted sum of its inputs and passing the result through a nonlinear function. Take one layer: n inputs, m units, each unit with its own n weights. Compute all m sums at once and you have multiplied a vector of n inputs by an m × n matrix of weights. Now feed a batch of b inputs through together and the vector becomes a b × n matrix, and the layer is a single matrix product, b × n times n × m. The attention mechanism inside a language model, which decides which earlier words bear on the present one, is two more products, queries against keys and the result against values. Even the convolutions of image networks unfold, by a rearrangement called im2col, into matrix products. Training, as the next letter will show, is more products still. Of every ten operations a large model performs, roughly nine are inside a matrix multiplication. The whole of AI, at the level of the hardware, is one operation repeated beyond counting: a product of two N × N matrices costs 2N³ operations, and a training run for one of the largest models of recent years is estimated at something on the order of 10²⁵ floating-point operations.

So the GPU grew an organ. From 2017, alongside the ordinary lanes of the SM, NVIDIA added units it called tensor cores; other makers followed with their own names. An ordinary lane performs one multiply-add per tick. A tensor core performs, in one instruction, a small matrix multiply-add, D = A × B + C, on tiles of perhaps 4 × 4 or larger, dozens or hundreds of multiply-adds in a single operation, with the operands flowing through fixed wiring rather than being fetched one by one from registers. The efficiency comes from the reuse that Letter 36 found in matrix multiplication: inside the tile, each element of A meets every column of B, and a fixed circuit can route it there without the register traffic that a general lane would need. The price is that the circuit does only this. The gain, on this one operation, is roughly an order of magnitude in throughput per unit area and energy, and so a GPU today quotes two peak figures: tens of trillions of operations a second on its general lanes, and hundreds or thousands of trillions on its tensor cores, in low precision. That last phrase is the key to the rest of this letter.

A number in a computer has a format, and the format decides how many bits it occupies and therefore how many of them cross the river per second and how many fit in a tile. The standard for scientific work is FP32, single precision: 32 bits, one for sign, 8 for the exponent (the range, roughly 10⁻³⁸ to 10³⁸) and 23 for the mantissa (the precision, about seven decimal digits). FP16 halves it: 1, 5 and 10, a range of only about 6 × 10⁴ and three to four decimal digits. BF16, brain float, keeps FP32's 8 bits of exponent but cuts the mantissa to 7: the same range as FP32, less than three digits of precision. FP8 cuts again, to 8 bits in total, in two flavours: E4M3 with four bits of exponent, or E5M2 with five and almost no mantissa at all. And INT8 is a plain integer from −128 to 127, with a shared scale factor. Halving the bits doubles the numbers a tensor core processes per tick, doubles what the memory delivers per second, and halves the energy per number; FP8 against FP32 is a factor of four in every one of these.

Why may a learning machine tolerate numbers of three digits, and even two? Because learning is already a noisy process, and a well-designed one is robust to noise. Every weight in a network is nudged, billions of times, by a gradient computed from a random small batch of examples; that gradient is a noisy estimate, deliberately so, and the training would still succeed if it were noisier. Rounding a weight update to three digits is one more small noise added to a process that averages noise away. Moreover, no single weight matters: a network of billions of parameters is a vast committee in which each member's error is one vote, and the committee's answer barely moves when a member is slightly wrong. What learning cannot tolerate is a loss of range: if a gradient is 10⁻⁶ and the format cannot represent anything below 6 × 10⁻⁵, the update silently becomes zero and learning stops. That is why BF16, with FP32's exponent and a stub of a mantissa, became the format of training; it keeps the range and throws away the precision, which is exactly what learning needs. The practice called mixed precision multiplies in BF16 or FP8 but accumulates the sums in FP32 and keeps a master copy of the weights in FP32, so that the tiny updates are not lost in rounding.

Why may accounting not? Because in a ledger no error is noise; every error is a fact. A bank with a million accounts does not want the sum of its balances to be approximately right; it must equal the sum of its deposits to the last unit, and auditors will find the discrepancy and ask whose money it was. Here rounding errors do not average away, they accumulate, and worse, they are not even consistent: in any binary floating-point format 0.1 + 0.2 is not exactly 0.3, because a tenth has no finite representation in base two. This is why financial software never uses floating point for money; it uses integers in the smallest unit, cents, kobo, and in Bitcoin, satoshis, in which arithmetic is exact and a sum is a sum. A neural network is permitted to be right on average; a ledger is required to be right in every line. The same arithmetic unit cannot serve both, and the tensor core serves the first.

Here is the isomorphism, and it lies in two kinds of scale. In the Dawanau grain market outside Kano, the largest in West Africa, a merchant buying a thousand bags of millet does not weigh each to the gram. He weighs a sample, agrees an average, and multiplies. If one bag is a kilogram light, another is a kilogram heavy, and across a thousand the errors cancel; precision beyond a part in a hundred would cost more in time than it recovers in grain. This is low-precision arithmetic, and it is correct for the problem: a large average of many noisy parts. Now go to Kumasi, to the goldsmith, whose ancestors weighed gold dust with the brass goldweights, the mrammuo, that the Akan cast for centuries in the shapes of birds and proverbs. He weighs to a fraction of a grain, with a balance in still air, because a single grain of gold is wealth and an error does not cancel with the next sale; it is simply gone, and the customer knows it. This is exact arithmetic, and it is correct for its problem. Neither man is more careful than the other. Each has matched his precision to the structure of his problem, and the art of numerical formats is that same matching: give learning the millet merchant's scale and the ledger the goldsmith's.

The implication is one you will meet whenever you run a model on your own hardware: the question "which precision?" is not a detail but the first decision. Quantising a trained model to INT8 or FP8 roughly quadruples how many of its weights your memory holds and your bandwidth delivers, which, as Letter 40 will show, is usually what decides whether it runs on a phone at all. Done carefully, with a scale per block of weights, the loss in the model's quality is small; done carelessly, the model forgets. It is the merchant's trade: how coarse may the scale be before the error stops averaging and starts to tell?

I take a strange pleasure in the thought that the most powerful arithmetic engines ever built are powerful precisely because they are permitted to be slightly wrong. The committee of billions tolerates what no ledger could, and the engineers, understanding this, cut the bits away and gained a factor of four. There is in that a deep lesson about matching the tool to the truth of the task: precision is not a virtue in itself, only a fit, and the millet merchant and the goldsmith have both known it for a thousand years.

```rust-exercise
//! task: A tensor core performs, in one instruction, D = A × B + C on a 4×4 tile. Write `mma`: start from C, add every product `a[i][k] * b[k][j]` into `d[i][j]`, and count the multiply-adds so you see how much one instruction swallows.
//! expect:   6   3   4   6
//! expect:   1  10   3   5
//! expect:  10   8  10   7
//! expect:   3   3   3   3
//! expect: 64 multiply-adds in one instruction
//! hint: Three nested loops over i, j, k; each element of A meets every column of B, which is the reuse the fixed wiring exploits, and 4 × 4 × 4 tells you the count before you run it.
type M4 = [[i32; 4]; 4];
fn mma(a: &M4, b: &M4, c: &M4) -> (M4, u32) {
    todo!("the tile product, accumulated into C")
}
fn main() {
    let a = [[1, 2, 0, 1], [0, 1, 3, 0], [2, 0, 1, 1], [1, 1, 1, 1]];
    let b = [[2, 0, 1, 0], [1, 1, 0, 2], [0, 3, 1, 1], [1, 0, 2, 1]];
    let c = [[1, 1, 1, 1], [0, 0, 0, 0], [5, 5, 5, 5], [-1, -1, -1, -1]];
    let (d, ops) = mma(&a, &b, &c);
    for row in d { println!("{:3} {:3} {:3} {:3}", row[0], row[1], row[2], row[3]); }
    println!("{} multiply-adds in one instruction", ops);
}
```

```rust-solution
type M4 = [[i32; 4]; 4];
fn mma(a: &M4, b: &M4, c: &M4) -> (M4, u32) {
    let mut d = *c; let mut ops = 0;
    for i in 0..4 { for j in 0..4 { for k in 0..4 { d[i][j] += a[i][k] * b[k][j]; ops += 1; } } }
    (d, ops)
}
fn main() {
    let a = [[1, 2, 0, 1], [0, 1, 3, 0], [2, 0, 1, 1], [1, 1, 1, 1]];
    let b = [[2, 0, 1, 0], [1, 1, 0, 2], [0, 3, 1, 1], [1, 0, 2, 1]];
    let c = [[1, 1, 1, 1], [0, 0, 0, 0], [5, 5, 5, 5], [-1, -1, -1, -1]];
    let (d, ops) = mma(&a, &b, &c);
    for row in d { println!("{:3} {:3} {:3} {:3}", row[0], row[1], row[2], row[3]); }
    println!("{} multiply-adds in one instruction", ops);
}
```

### Letter 40: On the Neural Network in Silicon

Dear Reader,

We have the operation and the organ. Now let us run a neural network on the machine we have built, from the first forward pass to a training run that consumes the electricity of a town, and see where the limits truly lie. They lie, you will find, where Letter 36 said they would: in the river, not the stones.

A forward pass is the network answering a question. The input, a sentence as numbers or an image as pixels, is a matrix; it is multiplied by the first layer's weights, passed through a nonlinearity, multiplied by the second layer's weights, and so on through tens or hundreds of layers until the last layer produces the answer. Each layer is one matrix multiplication, which Letter 39 made the tensor core's native act, plus a cheap elementwise function. Training adds the backward pass, which is the chain rule of calculus made mechanical. The error at the output is propagated back through each layer, and for each layer two more products are needed: one to compute how the error depends on that layer's input, to pass further back, and one to compute how it depends on the layer's weights, which is the gradient that nudges them. Three matrix products per layer per step, forward plus two backward, which gives the rule of thumb that training costs about six floating-point operations per parameter per training token: 6 × N × D for a model of N parameters trained on D tokens. For a model of 70 billion parameters trained on 10 trillion tokens, that is 6 × 7 × 10¹⁰ × 10¹³ ≈ 4 × 10²⁴ operations. The number from the last letter is not a guess. It is this multiplication.

Now the limit. A tensor core's thousand trillion operations a second would finish 4 × 10²⁴ in a few months on a single GPU, if it could be fed, and it cannot, because of memory. Count what training must hold. The weights, in BF16, two bytes each: 140 gigabytes for 70 billion. The gradients, the same again. The optimiser's state: the common method, Adam, keeps two running averages per weight, in FP32, 8 bytes; the FP32 master copy of Letter 39, 4 more. In total some 16 bytes per parameter, about 1.1 terabytes for our model, before a single activation is stored, and the activations of the forward pass must be kept for the backward pass, which adds hundreds of gigabytes more depending on batch and sequence. A single GPU today carries roughly 80 to 190 gigabytes of HBM. The model does not fit on one. It does not fit on four. It must be split across tens of GPUs merely to exist in memory, and across thousands to finish in reasonable time, and every one of those splits requires the GPUs to exchange partial results over the interconnect of Letter 41 at every step. The design of a training cluster is the design of a memory and a network; the arithmetic is almost an afterthought.

Inference, running the trained model, has a different limit and the same lesson. To produce one word, a language model must read every one of its weights once: 140 gigabytes at BF16. At 3 terabytes a second, that read alone takes about 47 milliseconds, and the arithmetic to go with it, 2 operations per weight, takes under a millisecond on tensor cores. Draw this on the roofline of Letter 36: 2 flops per 2 bytes is an intensity of 1, far left of the ridge. Generating one word at a time is purely river-bound; the stones idle for 98 percent of every step. The remedy is batching: serve many users' requests together, so that each weight, once fetched, is multiplied by many inputs, and the intensity rises in proportion to the batch. This single fact, that serving a model alone is bandwidth-bound and serving many at once is not, is why AI runs in data centres that pool thousands of requests, and why quantisation to 8 or 4 bits, which halves or quarters the bytes per weight, is the difference between a model that runs on a phone and one that does not.

There is a design that attacks the river directly, and it deserves its own paragraph. A tensor core still fetches tiles from registers and returns results to them, and the fetching costs energy: moving a 32-bit number from the on-chip SRAM costs several times the energy of multiplying it, and from DRAM some hundreds of times. The systolic array, which Google chose for its TPU in 2016 and which many phone NPUs use, is a grid of multiply-add cells, 128 × 128 in several TPU generations, wired only to their neighbours. The weights are loaded into the cells and stay there. The inputs flow in from one edge, one step per tick; each cell multiplies the input passing through by its stored weight, adds the partial sum arriving from the cell above, and passes both onward. After the pipeline fills, every tick produces 128 finished sums at the bottom edge, and no number is fetched from a register file after the first; each moves one cell per tick, a wire's length, the cheapest motion a chip can make. The word is from the heart, systole, the contraction that pushes blood one step along the vessels, and the array beats in the same way.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <g fill="none" stroke="#c9a96e" stroke-width="2">
    <rect x="170" y="50" width="60" height="40" rx="4"/><rect x="250" y="50" width="60" height="40" rx="4"/><rect x="330" y="50" width="60" height="40" rx="4"/>
    <rect x="170" y="110" width="60" height="40" rx="4"/><rect x="250" y="110" width="60" height="40" rx="4"/><rect x="330" y="110" width="60" height="40" rx="4"/>
    <rect x="170" y="170" width="60" height="40" rx="4"/><rect x="250" y="170" width="60" height="40" rx="4"/><rect x="330" y="170" width="60" height="40" rx="4"/>
  </g>
  <g fill="#c9a96e" font-size="9" text-anchor="middle">
    <text x="200" y="74">w₁₁</text><text x="280" y="74">w₁₂</text><text x="360" y="74">w₁₃</text>
    <text x="200" y="134">w₂₁</text><text x="280" y="134">w₂₂</text><text x="360" y="134">w₂₃</text>
    <text x="200" y="194">w₃₁</text><text x="280" y="194">w₃₂</text><text x="360" y="194">w₃₃</text>
  </g>
  <g stroke="#8fb8de" stroke-width="2" fill="#8fb8de">
    <line x1="110" y1="70" x2="165" y2="70"/><polygon points="162,66 170,70 162,74"/>
    <line x1="110" y1="130" x2="165" y2="130"/><polygon points="162,126 170,130 162,134"/>
    <line x1="110" y1="190" x2="165" y2="190"/><polygon points="162,186 170,190 162,194"/>
    <line x1="230" y1="70" x2="245" y2="70"/><line x1="310" y1="70" x2="325" y2="70"/>
    <line x1="230" y1="130" x2="245" y2="130"/><line x1="310" y1="130" x2="325" y2="130"/>
    <line x1="230" y1="190" x2="245" y2="190"/><line x1="310" y1="190" x2="325" y2="190"/>
  </g>
  <text x="60" y="74" fill="#8fb8de" font-size="10" text-anchor="middle">x₁ →</text>
  <text x="60" y="134" fill="#8fb8de" font-size="10" text-anchor="middle">x₂ →</text>
  <text x="60" y="194" fill="#8fb8de" font-size="10" text-anchor="middle">x₃ →</text>
  <text x="60" y="40" fill="#9e9684" font-size="9" text-anchor="middle">inputs flow right,</text>
  <text x="60" y="52" fill="#9e9684" font-size="9" text-anchor="middle">one cell per tick</text>
  <g stroke="#48a6a6" stroke-width="2" fill="#48a6a6">
    <line x1="200" y1="90" x2="200" y2="105"/><line x1="280" y1="90" x2="280" y2="105"/><line x1="360" y1="90" x2="360" y2="105"/>
    <line x1="200" y1="150" x2="200" y2="165"/><line x1="280" y1="150" x2="280" y2="165"/><line x1="360" y1="150" x2="360" y2="165"/>
    <line x1="200" y1="210" x2="200" y2="222"/><polygon points="196,218 200,226 204,218"/>
    <line x1="280" y1="210" x2="280" y2="222"/><polygon points="276,218 280,226 284,218"/>
    <line x1="360" y1="210" x2="360" y2="222"/><polygon points="356,218 360,226 364,218"/>
  </g>
  <text x="470" y="130" fill="#48a6a6" font-size="10" text-anchor="middle">partial sums</text>
  <text x="470" y="143" fill="#48a6a6" font-size="10" text-anchor="middle">flow down</text>
  <text x="470" y="70" fill="#c9a96e" font-size="10" text-anchor="middle">weights stay</text>
  <text x="470" y="83" fill="#c9a96e" font-size="10" text-anchor="middle">in their cells</text>
  <text x="280" y="24" fill="#9e9684" font-size="10" text-anchor="middle">each cell: sum_out = sum_in + w · x,  then passes x right and sum down</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">A 3×3 systolic array (a TPU's is 128×128 or larger). No operand returns to a register file; every number moves one cell per tick, the cheapest motion a chip can make.</figcaption>
</figure>

Here is the isomorphism, and it is a chain of hands. When a fire breaks out in a village far from any hydrant, or when a well is being emptied for cleaning, the people form a line from the water to the need, and each passes a bucket to the next. Nobody walks. Each person moves the bucket one arm's length, and after the first few seconds a full bucket arrives at the fire every second, though each bucket takes a minute to travel the line. Compare this with a hundred people each running their own bucket from the well to the fire and back: the same buckets a minute in principle, but the energy spent is that of a hundred journeys rather than a hundred arm-lengths. The register file is the well that everyone runs to; the systolic array is the line of hands. The throughput is the same at best, but the energy, which is the true limit in Letter 32 and the true cost in a data centre, is a small fraction. The village discovered, in the geometry of fire, what the TPU's designers discovered in the geometry of silicon: that the cheapest way to move a thing a long way is to have it move a short way many times, through hands that never leave their place.

Now the electricity, and I will be careful with it because it is easy to be careless. A careful study of one well-known model of 2020, with 175 billion parameters, put its training at roughly 1,300 megawatt-hours, 1.3 gigawatt-hours. The largest runs of recent years are believed to use ten to a hundred times more, tens of gigawatt-hours, from clusters of ten thousand or more GPUs each drawing on the order of 700 watts, plus the cooling and the network, running for months. Set against a town: electricity use per person in Nigeria is roughly 150 kilowatt-hours a year, so a town of 100,000 people consumes about 15 gigawatt-hours a year. One large training run, then, is of the order of a year's electricity for a Nigerian town of a hundred thousand, or a few days' for a European city of the same size, where consumption per head is thirty times higher. It is a great deal of energy and it is not a nation's; a single aluminium smelter uses far more every year. The honest conclusion: training a frontier model is an industrial act on the scale of a factory, and who has the electricity to perform it is a question about Africa's grids as much as its universities. Letter 42 will take it up.

The NPU in a phone closes the scale. The chip in a mid-range Tecno or Infinix carries a small neural engine, a systolic array or something like it, working in INT8 at a few trillion operations a second within a watt or two, and it is what cleans the noise from a photograph taken in a dim room in Kisumu or transcribes a voice note in Hausa without the network. A model of a few hundred million parameters, quantised to the merchant's precision of Letter 39, fits in its memory and runs at the river's speed. The mathematics of the chilled hall runs, scaled down a million times, in a pocket, on the same sand.

So here is where Part VI has brought us. The neural network is matrix multiplication; the GPU is the machine that multiplies matrices faster than any other, because the pictures it was built to draw had taught it to do one thing for a million points at once; its limit is not its arithmetic but its memory, and so the art is in moving fewer bytes, in smaller formats, through shorter paths. The quartz of Letter 1 has become a crystal, a wafer, a transistor, a gate, a core, a warp, a tensor core, and now a mind of sorts, which speaks in a phone in Kano. I cannot find this anything but astonishing: that learning should be a matter of multiplying numbers, that multiplying numbers should be a matter of moving charge along wires with discipline, and that the wires should be made of the most ordinary thing on earth. The structure was always there, in the mathematics and the silicon alike, waiting for hands patient enough to carry the bucket one arm's length at a time.

```rust-exercise
//! task: One unit of a network, weights times inputs plus bias, then ReLU, is already written. To fit it in the phone's NPU you must quantise its weights to the millet merchant's precision: write `quantise`, which takes the scale as the largest absolute weight divided by 127 and rounds each weight to an `i8`, so the unit can be run again from the coarse weights and the error seen.
//! expect: int8 weights: [39, 127, -61, 98]
//! expect: scale 0.0095
//! expect: fp32 unit: 2.001
//! expect: int8 unit: 2.006
//! hint: The largest weight must land exactly on 127; every other weight is `(w / scale).round()`, and dequantising is the reverse multiplication the program already does for you.
fn quantise(w: &[f32]) -> (Vec<i8>, f32) {
    todo!("a scale and the rounded weights")
}
fn unit(w: &[f32], x: &[f32], bias: f32) -> f32 {
    let s: f32 = w.iter().zip(x).map(|(a, b)| a * b).sum::<f32>() + bias;
    s.max(0.0)
}
fn main() {
    let x = [0.8, 0.3, -1.5, 0.4];
    let w = [0.37, 1.21, -0.58, 0.93];
    let (q, scale) = quantise(&w);
    let back: Vec<f32> = q.iter().map(|&v| v as f32 * scale).collect();
    println!("int8 weights: {:?}", q);
    println!("scale {:.4}", scale);
    println!("fp32 unit: {:.3}", unit(&w, &x, 0.1));
    println!("int8 unit: {:.3}", unit(&back, &x, 0.1));
}
```

```rust-solution
fn quantise(w: &[f32]) -> (Vec<i8>, f32) {
    let scale = w.iter().fold(0.0f32, |m, x| m.max(x.abs())) / 127.0;
    (w.iter().map(|x| (x / scale).round() as i8).collect(), scale)
}
fn unit(w: &[f32], x: &[f32], bias: f32) -> f32 {
    let s: f32 = w.iter().zip(x).map(|(a, b)| a * b).sum::<f32>() + bias;
    s.max(0.0)
}
fn main() {
    let x = [0.8, 0.3, -1.5, 0.4];
    let w = [0.37, 1.21, -0.58, 0.93];
    let (q, scale) = quantise(&w);
    let back: Vec<f32> = q.iter().map(|&v| v as f32 * scale).collect();
    println!("int8 weights: {:?}", q);
    println!("scale {:.4}", scale);
    println!("fp32 unit: {:.3}", unit(&w, &x, 0.1));
    println!("int8 unit: {:.3}", unit(&back, &x, 0.1));
}
```

## Part VII: The System

### Letter 41: On the Board, the Bus and the Roads Between

Dear Reader,

We have spent many letters inside a single die, and a die is a marvel, but a die alone does nothing. It cannot see, speak, store, or be powered. Open any computer, from the Tecno in your pocket to a server in a cold hall, and you will find the die is one of many chips, and that most of what you see is not chips at all but the roads between them: a green or black board laced with copper lines, each line a road, each chip a town. The question for this letter is how towns become a country. How do a processor, its memory, its storage, its radio and its graphics card speak to one another fast enough that the whole behaves as one machine rather than a committee?

Begin with the board itself. A printed circuit board is a sandwich of fibreglass and copper, often eight to sixteen layers deep in a phone or a server, with the copper etched into traces by the same photolithography you met in Part IV, only coarser: traces a tenth of a millimetre wide rather than a few nanometres. The layers are joined by plated holes called vias, exactly as the metal layers inside the die were joined, so the board is the die's own idea repeated at a thousand times the scale. Some layers carry signals; some are solid sheets of copper that carry power and ground, and these sheets matter more than a beginner expects, because a processor that draws a hundred amps at under one volt needs a copper highway for electrons that no thin trace could carry. The board is a city plan drawn in metal, and like any city plan, its streets were laid out before the first building rose.

Now the roads. For decades the roads were buses in the old sense: a bundle of parallel wires, thirty-two or sixty-four of them, shared by every chip on the board, each chip taking its turn to speak. This was the PCI bus of the 1990s, and it worked until speed killed it. Here is why. If you send sixty-four bits at once down sixty-four wires, every wire must deliver its bit at the same instant, and at a few hundred million transfers a second the wires, differing in length by a millimetre or two, deliver their bits out of step. Picture sixty-four trucks setting off from Kano for Kaduna on sixty-four parallel tracks. At walking pace they arrive together. At racing speed the small differences in their roads scatter their arrivals, and the convoy that was supposed to be one message arrives as a jumble. The engineers' answer was counterintuitive and correct: use fewer wires and send the bits one after another, very fast, down a single pair. A serial lane sends its bits in strict sequence, so there is nothing to fall out of step with, and the clock can be raised until the copper itself gives out.

This is PCI Express, the road system of every modern computer. A lane is one pair of wires in each direction. Lanes are bundled: a slot may be x1, x4, x8 or x16, meaning one, four, eight or sixteen lanes running side by side, each carrying its own stream and the receiver reassembling them. A single lane of the fourth generation moves roughly two gigabytes a second in each direction; the fifth generation doubles that; sixteen lanes of the fifth generation give a graphics card a road of roughly sixty gigabytes a second each way. The second change was as important as the first: PCI Express is not shared. Each device has its own lanes to a switch, like a house with its own driveway to the roundabout, instead of every house opening onto one market street. Nobody waits for a turn; the roundabout, which is the switch inside the processor or the chipset, routes each packet to its destination. Yes, packets: the bus became a network, with addresses and acknowledgements, and the lesson of the Letters on the Web of Messages, that a reliable link is built from unreliable wires by numbering and retrying, holds on the board as it holds across the ocean.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 230" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
  <rect x="210" y="80" width="140" height="70" rx="6" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="280" y="110" text-anchor="middle" fill="#c9a96e" font-weight="bold">CPU</text>
  <text x="280" y="128" text-anchor="middle" fill="#9e9684" font-size="10">cores · caches · switch</text>
  <rect x="20" y="20" width="110" height="44" rx="6" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="75" y="38" text-anchor="middle" fill="#8fb8de">DRAM</text>
  <text x="75" y="54" text-anchor="middle" fill="#9e9684" font-size="10">memory channels</text>
  <rect x="20" y="165" width="110" height="44" rx="6" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="75" y="183" text-anchor="middle" fill="#8fb8de">SSD</text>
  <text x="75" y="199" text-anchor="middle" fill="#9e9684" font-size="10">PCIe x4</text>
  <rect x="430" y="20" width="110" height="44" rx="6" fill="none" stroke="#48a6a6" stroke-width="2"/>
  <text x="485" y="38" text-anchor="middle" fill="#48a6a6">GPU</text>
  <text x="485" y="54" text-anchor="middle" fill="#9e9684" font-size="10">PCIe x16</text>
  <rect x="430" y="165" width="110" height="44" rx="6" fill="none" stroke="#48a6a6" stroke-width="2"/>
  <text x="485" y="183" text-anchor="middle" fill="#48a6a6">Network · USB</text>
  <text x="485" y="199" text-anchor="middle" fill="#9e9684" font-size="10">PCIe x1 · x4</text>
  <line x1="130" y1="42" x2="210" y2="95" stroke="#8fb8de" stroke-width="6"/>
  <line x1="130" y1="187" x2="210" y2="135" stroke="#8fb8de" stroke-width="2"/>
  <line x1="350" y1="95" x2="430" y2="42" stroke="#48a6a6" stroke-width="8"/>
  <line x1="350" y1="135" x2="430" y2="187" stroke="#48a6a6" stroke-width="2"/>
  <text x="280" y="222" text-anchor="middle" fill="#9e9684" font-size="10">line thickness ≈ lanes: more lanes, wider road, not a faster one</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The board as a road map. Every device has its own road to the processor's switch; the width of the road is the number of lanes.</figcaption>
</figure>

Memory has its own roads, and they are built differently, because memory is asked a different question. A graphics card is asked to move large blocks; main memory is asked, three billion times a second, for a single small word, right now. So the memory channel stays parallel and wide, sixty-four bits at a time, but short and carefully matched in length, the traces bent into little zigzags on the board so that the longer and shorter wires come out equal to a fraction of a millimetre. A modern desktop has two such channels and a server eight or twelve; each channel of the current generation moves roughly fifty gigabytes a second. Here is the principle that the roads of the board teach above all others: bandwidth and latency are different goods, and a road built for one is poor at the other. A wide highway from Lagos to Ibadan moves many lorries an hour, and that is bandwidth. The time one motorcycle takes to cross town with an urgent letter is latency, and no number of extra lanes shortens it. The graphics card wants the highway; the processor waiting on a load wants the motorcycle. The engineers built both and called them by different names.

When the GPU became the centre of the machine rather than a guest on it, the roads were redrawn around it. Eight GPUs in a training server must exchange partial results many times a second, and a road of sixty gigabytes a second through the processor's roundabout was a bottleneck. So Nvidia built NVLink, a direct GPU-to-GPU road of roughly nine hundred gigabytes a second in its recent generations, and a switch chip whose only job is to connect GPUs to one another, so that eight dies can behave, for the purpose of a matrix multiply, as a single enormous one. The isomorphism is exact and it is a lesson in urban planning. A city grows up with every street leading to the old market; when a new industry rises on the edge of town, the planners do not widen the old streets. They build a ring road that joins the new factories to each other directly and lets the market be. The processor is the old market. NVLink is the ring road.

Step back and see the whole: a board is a country of towns joined by roads of different widths and purposes, every road a compromise between distance, width and speed, every chip a town that must be fed power along copper sheets and spoken to along copper traces at the edge of what copper can carry. At the frequencies these roads now run, a trace is no longer a wire; it is a waveguide, and the engineer who lays it out must think like an antenna designer, matching impedances and keeping the return path beneath the signal, or the message that left one chip whole arrives at the next as noise. In the next letter we go up one more level and ask what happens when the towns are not chips on a board but boards in racks, and the country is a hall the size of a football ground, drawing power enough to light a city.

```rust-exercise
//! task: A PCI Express lane sends its bits one after another at so many gigatransfers a second, and 130 bits on the wire carry 128 of payload. Write `road_gbs`: lanes times transfers, times 128/130, divided by eight bits to a byte, giving gigabytes a second each way, and see how the graphics card's road compares with its own memory.
//! expect: Gen4 x16: 31.5 GB/s each way
//! expect: Gen5 x16: 63.0 GB/s each way
//! expect: SSD on Gen4 x4: 7.9 GB/s
//! expect: HBM at 3000 GB/s is 48 Gen5 roads wide
//! hint: Gen4 is 16 GT/s a lane and Gen5 doubles it; the encoding costs two bits in every 130, and a gigatransfer is one bit per lane, not one byte.
fn road_gbs(gt_per_s: u32, lanes: u32) -> f64 {
    todo!("the width of the road")
}
fn main() {
    let gen4 = road_gbs(16, 16);
    let gen5 = road_gbs(32, 16);
    println!("Gen4 x16: {:.1} GB/s each way", gen4);
    println!("Gen5 x16: {:.1} GB/s each way", gen5);
    println!("SSD on Gen4 x4: {:.1} GB/s", road_gbs(16, 4));
    println!("HBM at 3000 GB/s is {:.0} Gen5 roads wide", 3000.0 / gen5);
}
```

```rust-solution
fn road_gbs(gt_per_s: u32, lanes: u32) -> f64 {
    gt_per_s as f64 * lanes as f64 * 128.0 / 130.0 / 8.0
}
fn main() {
    let gen4 = road_gbs(16, 16);
    let gen5 = road_gbs(32, 16);
    println!("Gen4 x16: {:.1} GB/s each way", gen4);
    println!("Gen5 x16: {:.1} GB/s each way", gen5);
    println!("SSD on Gen4 x4: {:.1} GB/s", road_gbs(16, 4));
    println!("HBM at 3000 GB/s is {:.0} Gen5 roads wide", 3000.0 / gen5);
}
```

### Letter 42: On the Data Centre and the City of Chips

Dear Reader,

The word "cloud" is the most successful lie in computing, and it is not even a deliberate one. It suggests weightlessness, a vapour of information hanging over everyone equally. The truth is a building. When the woman in Kano speaks to her phone, her voice is encoded by the chip in her hand and then leaves her entirely, travelling by radio to a tower, by fibre to Lagos, by undersea cable very probably to Europe, and into a windowless hall where it is given to a machine of the kind we studied in Part VI, which answers and sends the answer back along the same road, all of it in less time than it takes her to lower the phone. The cloud is a place. This letter is about where that place is, what it is made of, and what it costs to keep it alive.

Start with the rack, because the rack is the unit of the data centre as the die is the unit of the fab. A rack is a steel cabinet about two metres tall, divided into forty-two slots each 44 millimetres high, and the machines slide into it like drawers. A training server for AI fills several of those slots and holds eight GPUs on a board of the kind we met in the last letter, joined by their ring road, with two processors to keep them fed and eight network ports to join them to other servers. Such a server draws roughly ten kilowatts: the demand of perhaps twenty ordinary Nigerian homes at their evening peak, in a box you could carry with a friend. Fill a rack with the newest of them, cooled by liquid, and the rack draws well over a hundred kilowatts. Then put thousands of racks in rows in a hall, and the hall in a campus of several halls, and you have arrived at the scale where the number that matters is no longer transistors but megawatts.

Hold that number against something you know. A large data centre campus of the current generation draws on the order of a hundred megawatts, and the AI campuses now being built and announced are planned at a gigawatt or more each. Nigeria's national grid, serving more than two hundred million people, delivers on a typical day roughly four to five gigawatts; the figure wavers, but it has not been far from that for years. Ghana's entire installed capacity is roughly five gigawatts. A single campus of the kind now rising in Texas or Abu Dhabi, if it were plugged into the West African grid, would take a fifth or a quarter of everything Nigeria generates for everybody. I give you this comparison not to shame anyone but because it is the single most important fact about where the cloud is. It is where the power is. A data centre is a machine for turning electricity into arithmetic, and it is built where electricity is plentiful, cheap and above all reliable, because a GPU that stops for a second in the middle of a training run has lost hours of work, not a second.

Now consider what the electricity becomes. Every watt that enters a chip leaves it as heat; the arithmetic is, thermodynamically, free, and the heat is the whole bill. A hall drawing a hundred megawatts must therefore remove a hundred megawatts of heat, continuously, or its chips will throttle and then die. For two decades the method was air: the racks arranged in rows with their fronts facing a cold aisle and their backs a hot aisle, chilled air blown in at the front, hot air drawn from the back and sent to chillers on the roof, and in many designs the chillers themselves cooled by evaporating water, which is why a large data centre may consume millions of litres of water a day and why their builders seek dry, cool climates and argue with farmers. The new GPU racks are too dense for air; a hundred kilowatts in a cabinet cannot be blown away. So the water comes to the chip: a cold plate sits on each GPU, water at thirty or forty degrees flows through it and carries the heat to a heat exchanger outside, which in a cool climate can reject it to the air with no evaporation at all. The engineers have a single figure of merit for all this, the power usage effectiveness, which is the total power the building draws divided by the power that actually reaches the chips. A careless building has a ratio near two: a watt of cooling for every watt of thought. The best are near 1.1.

Here is the isomorphism, and it is not a loose one. A data centre is a city, and it has every organ a city has, because the problems are identical. It has a power station at its gate, the substation and the transformers that step a hundred and thirty thousand volts down toward the one volt a transistor wants; and like a city it cannot trust its supply, so it keeps a battery to bridge the seconds and diesel generators to bridge the hours, exactly as a Lagos business keeps an inverter and a generator behind the shop. It has a waterworks, the chillers and pipes. It has roads, and they are laid out as a planner lays out roads: the servers in a rack feed a switch at the top of the rack, the rack switches feed a layer of spine switches, and the spines join to the fibre that leaves the building, so that any two machines are a fixed small number of hops apart whatever row they stand in. It has zoning, the hot and cold aisles. It has a census, thousands of sensors reporting temperature and current every second. And it has a government, the orchestration software that decides which job runs on which machines, which is the same office the city's planning department occupies. When one of these fails, the city fails in the way cities fail: the lights go out, the roads clog, the water rises. Nothing about this is a metaphor. The same constraints produce the same shape.

The city needs roads to other cities, and these are the fibre. Light carries the traffic, in glass strands thinner than a hair, and under the Atlantic and the Indian Ocean lie cables that land on African shores at Lagos, Accra, Lomé, Mombasa, Cape Town and a few dozen other points: Equiano, 2Africa, and their older siblings. The light travels at about two thirds of its speed in vacuum, and the distance from Lagos to London and back costs on the order of a tenth of a second before any chip has done anything. That is why a data centre is placed near its users as well as near its power, and why a voice assistant that must answer within a human breath cannot be hosted on the far side of the planet forever. Africa today hosts a small fraction of the world's data centre capacity, in Johannesburg and Cape Town first, then Nairobi, Lagos, Casablanca and Cairo; estimates vary but the continent's share is near one percent, against nearly a fifth of the world's people. The reasons are the ones this letter has already given you: the power is not reliable, so every centre must build its own; the power is expensive, and a centre is mostly a power bill; the capital is scarce; and the fibre inland is thin. None of these is a law of physics. Each is an engineering problem with a known solution, which is the most hopeful sentence in this book.

So where is the cloud? It is a hall beside a substation beside a river or a cold coast, full of cabinets of boards of chips of transistors made from sand, each cabinet drinking what a village drinks, the whole of it answering a question whispered in Hausa a continent away and returning the answer before the whisperer has blinked. I find it hard to decide which half of that sentence is the more astonishing: that the sand can think, or that we have built it a city to think in and strung it to every pocket on earth with threads of glass.

```rust-exercise
//! task: A hall of a thousand racks at a hundred kilowatts each is a hundred-megawatt machine for turning electricity into arithmetic, and the building draws PUE times what reaches the chips. Write `day_bill`: the megawatt-hours the hall draws in a day and what they cost at the tariff in cents per kilowatt-hour, so a careless building and a careful one can be set side by side.
//! expect: PUE 2.0: 4800 MWh a day, 384000 dollars
//! expect: PUE 1.1: 2640 MWh a day, 211200 dollars
//! expect: cooling well saves 172800 dollars a day
//! expect: the hall drinks a day what 6.4 million Nigerians drink
//! hint: Racks times kilowatts times PUE is kilowatts at the gate; twenty-four hours and a thousand turn it into MWh, and a MWh is a thousand kWh each costing the tariff.
fn day_bill(racks: u32, kw_per_rack: u32, pue: f64, cents_per_kwh: u32) -> (f64, f64) {
    todo!("megawatt-hours and dollars for one day")
}
fn main() {
    let (careless_mwh, careless) = day_bill(1000, 100, 2.0, 8);
    let (best_mwh, best) = day_bill(1000, 100, 1.1, 8);
    println!("PUE 2.0: {:.0} MWh a day, {:.0} dollars", careless_mwh, careless);
    println!("PUE 1.1: {:.0} MWh a day, {:.0} dollars", best_mwh, best);
    println!("cooling well saves {:.0} dollars a day", careless - best);
    println!("the hall drinks a day what {:.1} million Nigerians drink", best_mwh * 1000.0 * 365.0 / 150.0 / 1e6);
}
```

```rust-solution
fn day_bill(racks: u32, kw_per_rack: u32, pue: f64, cents_per_kwh: u32) -> (f64, f64) {
    let mwh = racks as f64 * kw_per_rack as f64 * pue * 24.0 / 1000.0;
    (mwh, mwh * 1000.0 * cents_per_kwh as f64 / 100.0)
}
fn main() {
    let (careless_mwh, careless) = day_bill(1000, 100, 2.0, 8);
    let (best_mwh, best) = day_bill(1000, 100, 1.1, 8);
    println!("PUE 2.0: {:.0} MWh a day, {:.0} dollars", careless_mwh, careless);
    println!("PUE 1.1: {:.0} MWh a day, {:.0} dollars", best_mwh, best);
    println!("cooling well saves {:.0} dollars a day", careless - best);
    println!("the hall drinks a day what {:.1} million Nigerians drink", best_mwh * 1000.0 * 365.0 / 150.0 / 1e6);
}
```

### Letter 43: On the Phone and the City on a Chip

Dear Reader,

We have seen the city of chips. Now turn the telescope around and look at the opposite extreme, which lives in a pocket in Nairobi. A Tecno phone, bought for a sum a matatu conductor saves over a few months, contains a single piece of silicon smaller than a thumbnail that holds on the order of ten billion transistors. In a desktop computer the processor, the graphics chip, the memory controller, the radio and the sound chip are separate towns on a board. In the phone they are one town, and the question of this letter is why, and what it cost, and what the answer reveals about the shape of all computing to come.

The piece is called a system on a chip, and the name is literal. Look at its floor plan. There is a cluster of processor cores, and they are not all the same: one or two large ones of the kind we studied in Part V, with deep pipelines and clever prediction, for the moment you open a heavy app; a few medium ones; and several small, simple, slow cores that sip power and handle the long hours when the phone is doing almost nothing, which is most of its life. The operating system moves work between them the way a sensible household uses the small stove for tea and lights the big one for the feast. Beside the cores sits a GPU, smaller than the one in a graphics card but built on the same principle of many simple lanes in lockstep, which draws every pixel of the screen sixty or more times a second. Beside the GPU sits a neural processing unit, a block of multipliers arranged for nothing but the matrix arithmetic of Letters 39 and 40, which is what recognises your face and sharpens your photographs and, increasingly, turns speech to text on the device itself without troubling the cloud at all.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 300" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
  <rect x="30" y="20" width="500" height="260" rx="4" fill="none" stroke="#9e9684" stroke-width="2"/>
  <rect x="40" y="30" width="200" height="110" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="140" y="52" text-anchor="middle" fill="#c9a96e" font-weight="bold">CPU cluster</text>
  <rect x="50" y="62" width="60" height="68" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="80" y="100" text-anchor="middle" fill="#c9a96e" font-size="10">big</text>
  <rect x="118" y="62" width="40" height="68" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="138" y="100" text-anchor="middle" fill="#c9a96e" font-size="10">mid</text>
  <rect x="166" y="62" width="30" height="30" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <rect x="200" y="62" width="30" height="30" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <rect x="166" y="100" width="30" height="30" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <rect x="200" y="100" width="30" height="30" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="213" y="56" text-anchor="middle" fill="#9e9684" font-size="9">small ×4</text>
  <rect x="250" y="30" width="160" height="110" fill="none" stroke="#48a6a6" stroke-width="2"/>
  <text x="330" y="80" text-anchor="middle" fill="#48a6a6" font-weight="bold">GPU</text>
  <text x="330" y="98" text-anchor="middle" fill="#9e9684" font-size="10">many small lanes</text>
  <rect x="420" y="30" width="100" height="110" fill="none" stroke="#cd5c5c" stroke-width="2"/>
  <text x="470" y="80" text-anchor="middle" fill="#cd5c5c" font-weight="bold">NPU</text>
  <text x="470" y="98" text-anchor="middle" fill="#9e9684" font-size="10">matrix engine</text>
  <rect x="40" y="150" width="480" height="36" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="280" y="173" text-anchor="middle" fill="#8fb8de">interconnect · system cache · memory controller (the courtyard)</text>
  <rect x="40" y="196" width="150" height="74" fill="none" stroke="#9e9684" stroke-width="2"/>
  <text x="115" y="228" text-anchor="middle" fill="#9e9684">Modem</text>
  <text x="115" y="246" text-anchor="middle" fill="#9e9684" font-size="10">4G · 5G · Wi-Fi</text>
  <rect x="200" y="196" width="100" height="74" fill="none" stroke="#9e9684" stroke-width="2"/>
  <text x="250" y="228" text-anchor="middle" fill="#9e9684">ISP</text>
  <text x="250" y="246" text-anchor="middle" fill="#9e9684" font-size="10">camera</text>
  <rect x="310" y="196" width="100" height="74" fill="none" stroke="#9e9684" stroke-width="2"/>
  <text x="360" y="228" text-anchor="middle" fill="#9e9684">Video · Display</text>
  <text x="360" y="246" text-anchor="middle" fill="#9e9684" font-size="10">codec · screen</text>
  <rect x="420" y="196" width="100" height="74" fill="none" stroke="#9e9684" stroke-width="2"/>
  <text x="470" y="228" text-anchor="middle" fill="#9e9684">Secure · DSP</text>
  <text x="470" y="246" text-anchor="middle" fill="#9e9684" font-size="10">keys · audio</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">A phone's system on a chip, drawn as a floor plan. Each room does one thing; the courtyard joins them; the whole is roughly a square centimetre of silicon.</figcaption>
</figure>

The rooms continue. There is an image signal processor, which takes the raw numbers from the camera sensor and performs, in fixed wiring, the demosaicing and noise reduction and tone mapping that make a photograph; it does this while the phone's cores sleep. There is a video block that compresses and decompresses the streams you watch. There is a display controller, a digital signal processor for audio, a secure enclave that holds your keys and your fingerprint and will not surrender them to the rest of the chip, a small always-on processor that listens for a wake word and counts your steps while everything else is dark. There is a modem, often on the same die, which speaks 4G and 5G and Wi-Fi: the only room in the house that faces the street. And all these rooms share one courtyard, the interconnect and a system-level cache and a memory controller, through which they reach the memory chip that sits, in most phones, stacked directly on top of the processor in a single package, so that the road from core to memory is a few millimetres long.

Why build it this way, rather than as a board of separate chips, which would be simpler to design and easier to repair? Two reasons, and the first is energy. Sending a bit across a board, through a pin, along a copper trace, into another pin, costs tens to hundreds of times the energy of sending it a millimetre across silicon. A phone has a battery of a few watt-hours and must last a day; a board full of chips talking across copper would last an afternoon. The second reason is the deeper one, and it tells you something about every computer of the next decade. A general-purpose core that decodes a video frame does so in thousands of instructions, each fetched, decoded, scheduled, and executed, with all the machinery of Part V spinning for every one. A block wired to do only that decoding does the same work in a fraction of the steps and a fraction of the energy, commonly tens of times less. Specialisation is cheaper than generality when the task is known in advance, and a phone's tasks are known: it will draw a screen, take a photograph, play a sound, speak to a tower, and run a neural network. So each has its room, and the general cores are kept for what cannot be foreseen.

Here is the isomorphism, and it is one that an African reader will recognise more readily than most. The system on a chip is the compound house: the Hausa gida, the Yoruba agbo ilé, the homestead of a hundred peoples across the continent in which a family lives not in one great room but in many small rooms around a shared courtyard, inside one wall, behind one gate. Each room is built for its purpose. The kitchen has a hearth and the granary has none; the granary is dry and raised, and nothing else is. Nobody cooks in the granary, and nobody would build a kitchen large enough to also store the harvest. The entrance hall, the zaure, is the single room that faces the outside world, where strangers are received and where the business of the family with the town is done; it is the modem. The courtyard is the interconnect: everything crosses it, nobody lives in it, and its size and layout decide how fast the household moves. The one wall and the one gate are the package and its pins. And the reason the compound is built this way is the same reason the chip is: it is cheaper to build a room for each purpose than to build every room for every purpose, and it is faster and safer to walk across one courtyard than through the town. The compound house and the system on a chip are a single solution to a single problem, which is how many specialised functions can share one enclosure and one supply.

Now the economics, because this is where Africa stands. That Tecno in Nairobi was designed by a Chinese company in Shenzhen that sells more phones in Africa than any other. Its chip was designed by a fabless company in Taiwan, MediaTek, around processor cores licensed from ARM in Cambridge, and manufactured by TSMC on a process a generation or two behind the newest; the phone may have been assembled in a plant in Ethiopia, where its maker has built phones for more than a decade. The processor cores alone would have been the most powerful computer in the world in the 1990s. The whole device gives, for roughly a hundred dollars, about the computing power of a good laptop of a decade ago, because every ten years or so the fab moves two or three generations and the same transistors cost a fifth as much. That is Moore's law arriving in a pocket in Nairobi, late and discounted, and it is why the continent that skipped the landline and the bank branch has a billion of these in its hands. It is also why the reader of this book has, already, a machine capable of running every program in this library.

Hold the two cities together, the one in the hall and the one on the chip. They are the same city. Both are a shared enclosure of specialised quarters joined by roads and fed by a single supply, and both are governed by the one law that rules all of this book: moving information costs energy in proportion to distance, so keep what talks together close together. The data centre spends megawatts obeying that law across kilometres of fibre. The phone obeys it across a square centimetre, on a few watts, in your hand, while you walk. When you next look at a phone, remember that there is a compound house inside it with ten billion doors, and every one of them was placed by someone who understood precisely why it belonged there.

```rust-exercise
//! task: The phone's household has a big stove and a small one: a big core doing 4 units of work a millisecond at 2000 mW, a small core doing 1 unit at 300 mW. Write `schedule`: use the small core whenever it meets the deadline, otherwise the big one, and return the core's name, the milliseconds taken and the microjoules spent (milliwatts times milliseconds).
//! expect: count steps: small core, 1 ms, 300 uJ
//! expect: transcribe a Hausa voice note: small core, 30 ms, 9000 uJ
//! expect: open the heavy app: big core, 15 ms, 30000 uJ
//! expect: clean the dim photo: big core, 10 ms, 20000 uJ
//! expect: household total 59300 uJ; the big stove alone would burn 65500 uJ
//! hint: Time is work divided by speed; the small core's time against the deadline is the whole decision, and energy is the chosen core's power times its time.
const BIG: (u32, u32) = (4, 2000);
const SMALL: (u32, u32) = (1, 300);
fn schedule(work: u32, deadline_ms: u32) -> (&'static str, u32, u32) {
    todo!("which stove, how long, how much")
}
fn main() {
    let tasks = [("count steps", 1, 100), ("transcribe a Hausa voice note", 30, 50), ("open the heavy app", 60, 30), ("clean the dim photo", 40, 20)];
    let (mut total, mut all_big) = (0, 0);
    for (task, work, deadline) in tasks {
        let (core, ms, uj) = schedule(work, deadline);
        println!("{}: {} core, {} ms, {} uJ", task, core, ms, uj);
        total += uj; all_big += work * BIG.1 / BIG.0;
    }
    println!("household total {} uJ; the big stove alone would burn {} uJ", total, all_big);
}
```

```rust-solution
const BIG: (u32, u32) = (4, 2000);
const SMALL: (u32, u32) = (1, 300);
fn schedule(work: u32, deadline_ms: u32) -> (&'static str, u32, u32) {
    let (name, (speed, mw)) = if work / SMALL.0 <= deadline_ms { ("small", SMALL) } else { ("big", BIG) };
    (name, work / speed, work * mw / speed)
}
fn main() {
    let tasks = [("count steps", 1, 100), ("transcribe a Hausa voice note", 30, 50), ("open the heavy app", 60, 30), ("clean the dim photo", 40, 20)];
    let (mut total, mut all_big) = (0, 0);
    for (task, work, deadline) in tasks {
        let (core, ms, uj) = schedule(work, deadline);
        println!("{}: {} core, {} ms, {} uJ", task, core, ms, uj);
        total += uj; all_big += work * BIG.1 / BIG.0;
    }
    println!("household total {} uJ; the big stove alone would burn {} uJ", total, all_big);
}
```

## Part VIII: The World

### Letter 44: On the Supply Chain and the Most Complex Object Humans Make

Dear Reader,

Hold the phone from Nairobi once more and ask a different question of it. Not how it was made, which we now know, but where. Trace each thing in it back to the ground it came from and the hands that shaped it, and you will find that no nation on earth, not the richest, not the most industrious, can make a modern chip alone. Not one. The chip is the most complex object human beings make, and it is also the most thoroughly shared, and these two facts are one fact. This letter walks the chain link by link, names the places honestly, and then asks what kind of chain it is.

Begin where we began, with quartz. The silicon itself comes from quartzite mined in many countries and smelted with carbon in arc furnaces, often in Norway, China, Brazil or the United States, where electricity is cheap, into the metallurgical silicon of Letter 14. But the crucible in which the single crystal of Letter 15 is pulled must itself be quartz of a purity that ordinary deposits cannot supply, and the great majority of the world's high-purity quartz for those crucibles comes from a few mines around one small town, Spruce Pine, in the mountains of North Carolina, with Brazil a distant second. When a hurricane flooded Spruce Pine in late 2024 and closed the mines for weeks, the whole industry held its breath, because a crucible is consumed in a single pull and there was no second town. The purified polysilicon of electronic grade is made in Germany, the United States, Japan and China by a handful of firms. The wafers are sliced and polished mainly in Japan, by Shin-Etsu and SUMCO, who together supply more than half the world's, with Germany, Taiwan and Korea making up most of the rest.

Now the tools and the chemistry, which is where the chain narrows to a thread. The extreme-ultraviolet machine of Letter 22 is made by one company, ASML, in the Dutch town of Veldhoven, and ASML cannot make it alone either: its mirrors, polished to a smoothness where the largest bump is a few atoms, come from Zeiss in Oberkochen, Germany; its carbon-dioxide lasers, which strike the tin droplets, come from Trumpf near Stuttgart; its light source was developed by Cymer in San Diego. Each machine costs roughly two hundred million dollars, is shipped in several cargo planes, and the newest high-aperture generation costs well over three hundred million. The photoresist, the cassava paste of Letter 17, is overwhelmingly Japanese, from JSR, Tokyo Ohka Kogyo, Shin-Etsu and Fujifilm, and a chip without the right resist cannot be printed at all. The special gases, the neon for older lasers, the helium, the fluorine compounds, come from scattered places; for years a large share of the world's neon came from Ukraine, and the war of 2022 sent fabs searching the world for it.

Then design, fabrication and packaging. The architecture of the chip is drawn in the United States by Nvidia, Apple, Qualcomm and AMD, in Taiwan by MediaTek, and the processor cores inside most phone chips are licensed from ARM in Cambridge, England; the software with which all of them draw, the electronic design automation of a later letter, comes almost entirely from two American firms and one German one. The drawing is sent to a fab, and at the leading edge there are only three companies left who can build one: TSMC in Taiwan, Samsung in Korea, and Intel in the United States, with TSMC alone making the great majority of the world's most advanced logic on a few campuses in Hsinchu, Tainan and Kaohsiung. The finished wafers are then flown, usually, to another country to be diced, packaged and tested: to Malaysia, where Penang has done this work since Intel opened its first offshore plant there in 1972 and where roughly an eighth of the world's packaging and test is now done; to Taiwan, home of the largest packaging houses; to China, the Philippines, and increasingly Vietnam. From there the chip goes to a phone assembly line in China, India, Vietnam, or Addis Ababa, and from there to Nairobi.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 250" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10">
  <rect x="10" y="20" width="95" height="46" rx="5" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="57" y="39" text-anchor="middle" fill="#c9a96e" font-weight="bold">Quartz</text>
  <text x="57" y="55" text-anchor="middle" fill="#9e9684">USA · Brazil</text>
  <rect x="120" y="20" width="95" height="46" rx="5" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="167" y="39" text-anchor="middle" fill="#c9a96e" font-weight="bold">Polysilicon</text>
  <text x="167" y="55" text-anchor="middle" fill="#9e9684">DE · USA · JP · CN</text>
  <rect x="230" y="20" width="95" height="46" rx="5" fill="none" stroke="#c9a96e" stroke-width="2"/>
  <text x="277" y="39" text-anchor="middle" fill="#c9a96e" font-weight="bold">Wafers</text>
  <text x="277" y="55" text-anchor="middle" fill="#9e9684">Japan</text>
  <rect x="340" y="20" width="95" height="46" rx="5" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="387" y="39" text-anchor="middle" fill="#8fb8de" font-weight="bold">Design</text>
  <text x="387" y="55" text-anchor="middle" fill="#9e9684">USA · UK · Taiwan</text>
  <rect x="450" y="20" width="100" height="46" rx="5" fill="none" stroke="#8fb8de" stroke-width="2"/>
  <text x="500" y="39" text-anchor="middle" fill="#8fb8de" font-weight="bold">EUV · resist</text>
  <text x="500" y="55" text-anchor="middle" fill="#9e9684">NL · DE · Japan</text>
  <rect x="180" y="105" width="200" height="46" rx="5" fill="none" stroke="#cd5c5c" stroke-width="2"/>
  <text x="280" y="124" text-anchor="middle" fill="#cd5c5c" font-weight="bold">Fab (leading edge)</text>
  <text x="280" y="140" text-anchor="middle" fill="#9e9684">Taiwan · Korea · USA</text>
  <rect x="60" y="190" width="130" height="46" rx="5" fill="none" stroke="#48a6a6" stroke-width="2"/>
  <text x="125" y="209" text-anchor="middle" fill="#48a6a6" font-weight="bold">Package · test</text>
  <text x="125" y="225" text-anchor="middle" fill="#9e9684">Malaysia · TW · CN · Morocco</text>
  <rect x="215" y="190" width="130" height="46" rx="5" fill="none" stroke="#48a6a6" stroke-width="2"/>
  <text x="280" y="209" text-anchor="middle" fill="#48a6a6" font-weight="bold">Assembly</text>
  <text x="280" y="225" text-anchor="middle" fill="#9e9684">CN · India · VN · Ethiopia</text>
  <rect x="370" y="190" width="130" height="46" rx="5" fill="none" stroke="#48a6a6" stroke-width="2"/>
  <text x="435" y="209" text-anchor="middle" fill="#48a6a6" font-weight="bold">Minerals</text>
  <text x="435" y="225" text-anchor="middle" fill="#9e9684">DRC · Rwanda · S. Africa</text>
  <path d="M105 43 H120 M215 43 H230 M325 43 H340 M435 43 H450" stroke="#9e9684" stroke-width="2"/>
  <path d="M277 66 V105 M387 66 V85 H300 V105 M500 66 V85 H300" stroke="#9e9684" stroke-width="2" fill="none"/>
  <path d="M280 151 V170 H125 V190 M190 213 H215 M435 190 V170 H280" stroke="#9e9684" stroke-width="2" fill="none"/>
  <text x="520" y="150" text-anchor="end" fill="#9e9684" font-size="9">no link makes the whole</text>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The chain, drawn as a chain. Each box is a different set of nations; remove any one and nothing reaches the pocket.</figcaption>
</figure>

And Africa? Look inside the phone, beside the chip, at the small brown capacitors that smooth its power. Many of them are tantalum, and a large share of the world's tantalum, perhaps half in a given year, is dug in the eastern Congo and in Rwanda, much of it by hand, as the ore called coltan. The cobalt in the battery, and in the thin liners of some chips' copper wiring, is roughly seven parts in ten Congolese. The palladium in the tiny ceramic capacitors, the platinum in older hard disks, the ruthenium in some wiring and in the masks that EUV light is reflected from: these are platinum-group metals, and South Africa holds the largest share of them on earth. The manganese comes largely from South Africa and Gabon, the bauxite that becomes the aluminium of the phone's frame from Guinea, the graphite of the battery increasingly from Mozambique and Madagascar. Africa is in every link of the chain that touches the ground and in almost none of the links that touch a cleanroom. That is the exact shape of the continent's position, and this book will not soften it.

Here is the isomorphism, and I draw it from our own history. For eight hundred years the trans-Saharan trade joined salt to gold. The salt lay in slabs at Taghaza and Taoudenni in the deep desert, where nothing grows; the gold lay in the fields of Bambuk and Bure in the forested south, where salt was so scarce it sold weight for weight against gold; the copper came from Takedda; the books and the learning gathered at Timbuktu and Djenné; and the cloth, the horses and the manuscripts came down from the Maghreb. No single city made the trade. Each held one link that the others could not replace, and the wealth of the empires of Ghana, Mali and Songhai lay not in making everything but in holding the hinge where the links met. That is the chip's supply chain exactly, with the same law of value. The link that is hardest to replace commands the price: salt in the Sahel, the EUV machine today. And a chain is only as strong as its narrowest link, which is why one flooded town in North Carolina or one blockaded strait off Taiwan can stop every phone factory on earth, as the fall of Songhai to a Moroccan army in 1591 broke the desert trade for a generation. The caravan and the container ship are the same structure. The commodity changed; the geometry did not.

Why does the chain take this shape, with every link in a different country, rather than gathering in one nation that could then command it? Because of the single most powerful idea in economics, which the trans-Saharan traders knew without naming: specialisation compounds. The firm that polishes only mirrors, for forty years, polishes mirrors no general firm can match; the town that packages only chips, for fifty years, trains a workforce no newcomer can hire. Each link became narrow because being narrow made it deep, and being deep made it indispensable. The price of this is fragility, and the world rediscovers the price every few years with a shortage. The alternative, every nation making all of its own chips, is not expensive but impossible: no nation has the mirrors, the resist, the quartz, the engineers and the market at once. Even the United States, which invented the transistor, imports its wafers and its lithography. Even China, with its vast effort, cannot yet buy the one machine it most wants.

So the most complex object humans make is made by no one. It is made by a chain of specialists, most of whom have never met, each trusting that the link before them will deliver and the link after them will buy, exactly as the salt miner at Taghaza trusted a gold trader he would never see. That trust, running across forty nations and ten thousand kilometres, is as much a part of the chip as the silicon. When you hold the phone, you hold a piece of Spruce Pine, of Oberkochen, of Hsinchu, of Penang, of the eastern Congo and the Bushveld of South Africa, bound together by rules kept so faithfully that the whole thing works. Africa is in it. The question of the next two letters is what it would take to be in the other half of it.

```rust-exercise
//! task: Walk the chain from Spruce Pine to Nairobi, each link a stage, a country and the days it takes. Write `walk`: the total lead time, the number of borders crossed (a border is crossed only when neighbouring links lie in different countries), and the slowest link named with its country, since the chain is only as strong as its narrowest link.
//! expect: 179 days from Spruce Pine to Nairobi
//! expect: 4 borders crossed
//! expect: slowest link: fab in Taiwan
//! hint: `windows(2)` lets you compare each link with the next, as the caravan master compared each stage with the one before; `max_by_key` finds the link where the days pile up.
fn walk(chain: &[(&str, &str, u32)]) -> (u32, usize, String) {
    todo!("days, borders, and the slowest link")
}
fn main() {
    let chain = [
        ("quartz", "USA", 30), ("polysilicon", "USA", 20), ("wafer", "Japan", 15),
        ("fab", "Taiwan", 90), ("package and test", "Taiwan", 14), ("assembly", "Ethiopia", 7), ("shop", "Kenya", 3),
    ];
    let (days, borders, longest) = walk(&chain);
    println!("{} days from Spruce Pine to Nairobi", days);
    println!("{} borders crossed", borders);
    println!("slowest link: {}", longest);
}
```

```rust-solution
fn walk(chain: &[(&str, &str, u32)]) -> (u32, usize, String) {
    let days = chain.iter().map(|s| s.2).sum();
    let borders = chain.windows(2).filter(|w| w[0].1 != w[1].1).count();
    let longest = chain.iter().max_by_key(|s| s.2).unwrap();
    (days, borders, format!("{} in {}", longest.0, longest.1))
}
fn main() {
    let chain = [
        ("quartz", "USA", 30), ("polysilicon", "USA", 20), ("wafer", "Japan", 15),
        ("fab", "Taiwan", 90), ("package and test", "Taiwan", 14), ("assembly", "Ethiopia", 7), ("shop", "Kenya", 3),
    ];
    let (days, borders, longest) = walk(&chain);
    println!("{} days from Spruce Pine to Nairobi", days);
    println!("{} borders crossed", borders);
    println!("slowest link: {}", longest);
}
```

### Letter 45: On the Fab and the Twenty-Billion-Dollar Bet

Dear Reader,

In the last letter we saw that at the leading edge of manufacture only three companies remain. Thirty years ago there were more than twenty. What happened to the rest was not failure in any ordinary sense; most of them still exist and still make chips. They simply stopped at a certain generation and declined to place the next bet, because the bet had grown too large to lose. This letter is about that bet: what a fab costs, why the cost doubles, how a Taiwanese engineer changed the structure of the whole industry to make the bet survivable, and why governments now treat these buildings as they once treated shipyards and arsenals.

First the numbers, roughly, because they are the argument. A fab capable of the most advanced process costs on the order of twenty billion dollars to build and equip, and the next ones are planned higher. The building itself, with its cleanroom the size of several football fields, its vibration-damped floor and its air changed every few seconds, is a small part of this. Most of the money is tools: a few dozen EUV machines at roughly two hundred million each, hundreds of etchers, deposition chambers, implanters, inspection systems, each of which may cost more than a jet aircraft. In the 1960s a fab cost a few million dollars. Arthur Rock, an early investor, observed that the price of a fab doubled roughly every four years, and the observation, called Moore's second law or Rock's law, has held well enough that twenty billion is where the curve now sits. The reason is not waste. Each generation needs finer light, more layers, more steps, tighter tolerances, and the machine that does each step is a one-of-a-kind instrument built by a single supplier at the limit of its art.

Now the arithmetic that makes this a bet rather than a purchase. A fab's tools are obsolete in five to seven years, when the next generation arrives, so the twenty billion must be recovered in that time. Divide and you find that the fab must earn several billion a year, or roughly ten million dollars a day, before it has made a single dollar of profit. That is only possible if the fab runs every hour of every day with almost every tool busy, which in turn is only possible if there are customers for every wafer it can produce, at a price of roughly twenty thousand dollars for a leading-edge wafer. A fab at eighty percent utilisation is a slow loss; at sixty percent it is a catastrophe. So the builder of a fab bets, five years before the first wafer, that the process will work, that the yield will climb from near zero to over ninety percent in time, that the market will want this many chips, and that no rival will offer them cheaper. A company that could not fill its own fab lost the bet, and one by one most of them chose to stop betting.

The man who saw the way out was Morris Chang, an engineer who had spent decades at Texas Instruments and in 1987, with the backing of the Taiwanese government and a Dutch electronics company, founded the Taiwan Semiconductor Manufacturing Company in Hsinchu with a proposition nobody had tried: a fab that designed nothing and made chips for anyone. Until then every chip company owned its fabs; a famous boast of the era held that real men have fabs. Chang's insight was arithmetic. If one fab served fifty design companies, it could run full when no single one of them could have filled it, and fifty companies could exist that could never have afforded a fab. The design companies became fabless: Nvidia, Qualcomm, MediaTek, Apple's chip division, and hundreds of smaller ones, none of whom has ever owned an etcher. TSMC became a pure foundry, with no products of its own to compete with its customers, so every customer could trust it with its secrets. Within three decades the pure foundry held most of the world's advanced manufacturing, and the only two integrated companies still at the edge, Samsung and Intel, were trying to become foundries too.

Here is the isomorphism, and you have seen it with your own eyes if you have walked through Suame Magazine in Kumasi, or the mechanic villages of Nnewi and Ladipo. Ten thousand artisans work there, and nearly all of them build or repair without owning the heaviest tools. The lathe, the engine boring machine, the hydraulic press, the crankshaft grinder belong to a few specialist shops that serve everyone. A roadside mechanic who needs a cylinder bored brings the block to the boring shop, pays for the job, and takes it back. The shop does not repair cars; it bores cylinders for all who do. This arrangement exists for exactly the reason TSMC exists: the machine is too expensive to sit idle, and it will sit idle in any one mechanic's yard, so it is owned by one who keeps it busy for all. The mechanics are fabless. The boring shop is the foundry. And the consequences are identical. The specialist shop grows better at its one task than any generalist could, the cluster can support far more small businesses than if each had to own everything, and the whole community depends on the few who hold the heavy machines. When the boring shop's owner dies without a successor, every mechanic in the Magazine feels it. When TSMC's island is threatened, every phone company on earth feels it.

That dependence is why the fab became a matter of state. In October 2022 the United States forbade the sale to China of the most advanced chips and of the tools to make them, and persuaded the Netherlands and Japan to withhold EUV and then some of the older lithography as well; it passed a law providing roughly fifty billion dollars to bring fabs onto its own soil, and TSMC, Samsung and Intel broke ground in Arizona, Texas and Ohio. Europe and Japan passed similar laws; Japan is building a new leading-edge company from nothing. China, denied the machine, has pushed its older tools further than anyone thought possible, printing seven-nanometre-class chips with deep-ultraviolet light and many exposures, at a cost in yield that it is willing to pay. I describe these things without taking a side, because the structure is what I want you to see: when a single link in the chain is both indispensable and held by few hands, every nation that cannot hold it will try either to acquire it or to deny it to others. The salt caravans were taxed and fought over for the same reason. This is what the newspapers call the chip war, and it is not a war about chips. It is a war about who sits at the hinge.

Consider finally what happens when the bet goes wrong in the other direction, when there are not enough chips. In the spring of 2020 the world's car makers, seeing the pandemic empty their showrooms, cancelled their orders for the small, cheap chips that run a car's windows, brakes and dashboards: chips made on old processes, costing a dollar or two each. The foundries gave the freed capacity to the makers of laptops and games consoles, who were selling everything they could make. When the car buyers returned months later, the capacity was gone, and it could not be rebuilt, because a fab takes years. Through 2021 and into 2022, millions of nearly finished cars sat in fields outside factories in Germany, Japan and the United States waiting for a two-dollar chip, and a car maker that had cut its orders to save a little found itself losing more than it had saved on every vehicle it could not ship. In Nnewi, Innoson felt the same drought through its suppliers. The lesson is the one the Sahel taught: the cheapest link in a chain is not the least important one. A car is a chip's hostage, and so is everything else.

So the fab is a twenty-billion-dollar bet placed on a process nobody has yet made work, for customers who have not yet ordered, in a market that will not exist for five years, and it is placed by three companies on earth, every few years, without fail. That anyone takes it is remarkable. That the whole modern world now rests on their continuing to take it is the fact beneath every headline about chips, and it is why the next letter, on Africa, must begin not with the fab but with everything that comes before and after it.

```rust-exercise
//! task: Twenty billion dollars of tools must be repaid before they are obsolete. Write `cost_per_wafer`: spread the capital, given in billions, over every wafer the fab can start in its years of life (twelve months of `wafers_per_month`, scaled by the utilisation in percent), and watch the price of each wafer climb as the tools sit idle.
//! expect: to repay in 6 years: 9.1 million dollars a day
//! expect: at 100% utilisation: 5556 dollars of tools per wafer
//! expect: at 80% utilisation: 6944 dollars of tools per wafer
//! expect: at 60% utilisation: 9259 dollars of tools per wafer
//! expect: per good die, 300 candidates at 90%: 20.6 dollars
//! hint: The denominator is the bet: years × 12 × wafers a month × utilisation/100; the numerator does not shrink when the customers do not come.
fn cost_per_wafer(capex_billion: f64, years: u32, wafers_per_month: u32, utilisation_pct: u32) -> f64 {
    todo!("the tools' share of one wafer")
}
fn main() {
    println!("to repay in 6 years: {:.1} million dollars a day", 20.0e9 / (6.0 * 365.0) / 1e6);
    for u in [100, 80, 60] {
        println!("at {}% utilisation: {:.0} dollars of tools per wafer", u, cost_per_wafer(20.0, 6, 50_000, u));
    }
    println!("per good die, 300 candidates at 90%: {:.1} dollars", cost_per_wafer(20.0, 6, 50_000, 100) / (300.0 * 0.9));
}
```

```rust-solution
fn cost_per_wafer(capex_billion: f64, years: u32, wafers_per_month: u32, utilisation_pct: u32) -> f64 {
    let wafers = years as f64 * 12.0 * wafers_per_month as f64 * utilisation_pct as f64 / 100.0;
    capex_billion * 1e9 / wafers
}
fn main() {
    println!("to repay in 6 years: {:.1} million dollars a day", 20.0e9 / (6.0 * 365.0) / 1e6);
    for u in [100, 80, 60] {
        println!("at {}% utilisation: {:.0} dollars of tools per wafer", u, cost_per_wafer(20.0, 6, 50_000, u));
    }
    println!("per good die, 300 candidates at 90%: {:.1} dollars", cost_per_wafer(20.0, 6, 50_000, 100) / (300.0 * 0.9));
}
```

### Letter 46: On Africa and the Chip

Dear Reader,

I have promised you honesty throughout, and this is the letter where the promise costs the most, so let me begin with the plain inventory. There is no front-end fab on the African continent. No wafer is patterned with light anywhere between Cairo and Cape Town; a small fab in Pretoria once made simple chips on old processes and has long since ceased. What does exist is real and worth knowing exactly. In Bouskoura, outside Casablanca, STMicroelectronics has run for decades one of its principal back-end plants, where finished wafers flown in from Europe and Asia are diced, packaged and tested by thousands of Moroccan engineers and technicians before shipping to car makers and phone makers around the world. In Cairo, global design-tool and chip companies have kept engineering centres for twenty years, and Egyptian fabless firms design sensor chips sold on several continents. In South Africa, university groups at Stellenbosch, Pretoria, Cape Town and Johannesburg design and test circuits, some of them for the radio telescopes of the Karoo. In Lagos, Ibadan, Nairobi, Kigali and Addis Ababa there are university laboratories, small design teams, and phone and laptop assembly lines that place finished chips onto boards. And beneath all of it, as the last letter showed, there are the mines. That is the whole of it. It is not nothing, and it is far from enough.

Now the question that matters: not whether Africa should have a fab, but where a continent enters a chain of this kind. Here the history of the last letter is a guide, because every nation that is now in the chain entered it somewhere, and none of them entered at the fab. Taiwan did not begin with TSMC in 1987; it began in the 1960s with American firms assembling and testing chips in Kaohsiung for low wages, and spent twenty years learning the discipline of the cleanroom from the back end before it built the front. Korea began with assembly for Japanese and American firms. Malaysia began in 1972 when Intel opened a packaging plant in Penang, and half a century later Penang packages and tests roughly an eighth of the world's chips, designs some of them, and is now attracting the front end too. The pattern is identical in every case: enter where the capital is small and the learning is large, grow the workforce, then move one link upstream. Morocco is already on this path, which is why Bouskoura matters more than its modest size suggests. It is the Penang of 1972.

Here is the isomorphism, and it is the oldest institution of enterprise in West Africa. The Igbo call it igba boi: a youth is placed with an established trader in Onitsha or Nnewi or Alaba, and serves for some years without wages, sweeping, carrying, watching, then keeping the books, then buying and selling under the master's eye, learning not just the goods but the whole invisible structure of the trade: who supplies, who cheats, what moves when. At the end the master settles him, with capital and a stall and introductions, and he becomes a trader in his own right, and in time a master with apprentices of his own. The apprenticeship built the largest markets in Africa from almost nothing, and it did so because it understood that one enters a trade at the step one can afford, inside the trade, where the learning is, and not by trying to found a trading house from the outside with borrowed money and no knowledge. That is what packaging and test are: the apprenticeship of the chip. A back-end plant costs hundreds of millions, not tens of billions; it employs thousands; it teaches the handling of wafers, the discipline of yield, the statistics of test, the cleanroom habit, the relationships with the fabs upstream. Malaysia served its apprenticeship and was settled. Africa can be apprenticed in the same way, and Bouskoura is already sweeping the floor of the shop.

But the back end is not the only door, and the second door was not open to Malaysia in 1972. It is open to you now, and it costs almost nothing. Design is the link that needs no mines, no fab, and no twenty-billion-dollar bet; it needs educated people and software. For most of the industry's history the software cost millions per seat and the instruction set at the heart of a processor belonged to a company that charged for every chip. Both barriers have fallen. RISC-V, which you met in Letter 13, is an instruction set that anyone may implement without asking or paying; it is the open treaty, and companies and universities from Berkeley to Beijing have built processors on it. The tools to turn a design into the layers a fab can print, synthesis, placement, routing, simulation, now exist as free open-source programs good enough to make real chips, and at least one American fab publishes the full description of an older process so that anyone may design for it. Shared runs now let a student place a small design on a wafer alongside hundreds of others for roughly the price of a phone, and receive the packaged chip by post months later. A student in Kigali or Ibadan with a laptop and a free afternoon can, today, design a working processor, simulate it, and have it fabricated in real silicon. Thirty years ago that sentence would have been a fantasy for anyone outside a dozen companies. The fabless door is the one Africa should walk through first, because the continent's one abundant resource in this industry is young minds, and this is the link that uses nothing else.

The third and fourth doors you have already seen in earlier letters. The data centre, we found, is a machine for turning electricity into arithmetic, and it goes where power is cheap and reliable. Africa has, by any measure, the largest unused energy endowment on earth, the sun of the Sahel, the rivers of the Congo, the geothermal of the Rift, and a data centre beside a hydroelectric dam at Inga or a geothermal field at Olkaria would have the cheapest, cleanest power in the industry. The obstacle is not the sun; it is the grid between the sun and the hall, which brings us back to the treatise on electricity and to the fact that these books are one book. And the minerals: the Congo has begun to restrict the export of raw cobalt, Zimbabwe and Namibia have forbidden the export of raw lithium ore, and Rwanda has set out to refine as well as dig. The principle is the one from the salt trade: value gathers at the link that is hard to replace, and a refined, certified, traceable ingot of tantalum is harder to replace than a sack of ore. Each step of refining done at home is one link moved onto the continent, and unlike a fab, a refinery is a thing African engineers already know how to build.

And now the smallest door, which is the one you can open before you finish this letter. For the price of a meal you can buy a microcontroller, a complete computer on a single chip the size of a fingernail: an ARM or RISC-V core, memory, timers, radios, dozens of pins that can read a sensor or drive a motor, running at a hundred million or so cycles a second on a few milliwatts. Every principle in this book is inside it, and it comes with a datasheet, which is the treaty of Letter 13 written out in full: here are the registers, here is what each bit does, here is how long each thing takes. Learn to read a datasheet and you can command any chip ever made. Then build. A controller for the borehole pump in Kano that reads the tank level and the soil and runs the pump only when both call for it. A meter that watches a solar battery and warns before the night it will fail. A price board for Dawanau market that fetches today's millet price over a cheap radio. A sensor that logs the temperature of a vaccine fridge in a clinic in the Upper East and texts the nurse when it drifts. Each of these is a real product that someone in Africa is paying for, and each is a chip, programmed in the Rust of this library or the C of its grandparents, doing in a shed what the data centre does in a hall. The chain does not only run from the mine to the pocket. It also runs from the pocket to the problem, and that last link belongs to whoever picks it up.

So here is the honest sum. Africa holds the ground floor of the chain and almost none of the upper floors. The fab is not the next step and should not be; the apprenticeship of packaging and test, the free door of fabless design, the cheap power of the data centre and the refining of our own ore are the steps, and each has been taken before by a nation that was poorer at the time than Morocco or Kenya is now. The continent that invented the apprenticeship knows how a trade is entered. What it has lacked is not the aptitude but the map, and the map is what these letters have tried to draw. The sand is under your feet. The minerals are in your ground. The young minds are in your lecture halls. The microcontroller is in the market for the price of lunch. The missing link is a few hundred thousand people who understand the chain from end to end, and you are now one of them.

```rust-exercise
//! task: A fabless team in Kigali owns no etcher. It buys wafers on an older process, has them diced and tested at Bouskoura, and sells the chip. Write `unit_cost`: the wafer price shared among the good dies (dies per wafer times yield in percent), plus packaging and test per chip, so the margin at the selling price can be read off.
//! expect: silicon, package and test: 19.35 dollars a chip
//! expect: sold at 30.00: margin 35.5%
//! expect: a shared run of 1 wafer yields 340 sellable chips
//! hint: Only the good dies pay for the wafer, which is why yield is the whole discipline of the back end; package and test are flat per chip, good or bad.
fn unit_cost(wafer_usd: f64, dies_per_wafer: u32, yield_pct: u32, package_usd: f64, test_usd: f64) -> f64 {
    todo!("what one chip costs the team")
}
fn main() {
    let cost = unit_cost(6000.0, 400, 85, 1.20, 0.50);
    let price = 30.0;
    println!("silicon, package and test: {:.2} dollars a chip", cost);
    println!("sold at {:.2}: margin {:.1}%", price, (price - cost) / price * 100.0);
    println!("a shared run of 1 wafer yields {} sellable chips", 400 * 85 / 100);
}
```

```rust-solution
fn unit_cost(wafer_usd: f64, dies_per_wafer: u32, yield_pct: u32, package_usd: f64, test_usd: f64) -> f64 {
    let good = dies_per_wafer as f64 * yield_pct as f64 / 100.0;
    wafer_usd / good + package_usd + test_usd
}
fn main() {
    let cost = unit_cost(6000.0, 400, 85, 1.20, 0.50);
    let price = 30.0;
    println!("silicon, package and test: {:.2} dollars a chip", cost);
    println!("sold at {:.2}: margin {:.1}%", price, (price - cost) / price * 100.0);
    println!("a shared run of 1 wafer yields {} sellable chips", 400 * 85 / 100);
}
```

### Letter 47: On the Future and the End of the Shrinking

Dear Reader,

For sixty years the whole of this story has been driven by one motion: smaller. Smaller transistors meant more of them on a wafer, which meant cheaper, faster, cooler, and a new generation every two years so dependable that an industry planned its products around a law of nature that was never a law, only an observation that a great many people worked very hard to keep true. The question of this last letter is what happens when the motion stops, and the honest answer is that it is stopping now, in front of us, and that the engineers have already turned to something else. What that something else is tells you the shape of the next sixty years.

Why must it stop? Because of the atom. The spacing of silicon atoms in the lattice of Letter 2 is about half a nanometre, and a transistor's gate that is twelve nanometres long is therefore a couple of dozen atoms long; its oxide, as we saw, is already a handful of atoms thick, and an oxide one atom thick is not an insulator but a sieve through which electrons tunnel as if it were not there. A channel a few atoms wide has so few atoms in it that the arrival or absence of a single dopant changes its behaviour, and the laws that let us treat a crystal as a smooth medium stop holding. There is a floor, and it is not a technological floor that cleverness will lower; it is the granularity of matter. Beyond that there is a second floor, thermodynamic rather than atomic: to erase one bit costs at least a tiny fixed quantity of energy, set by temperature, and though today's transistors spend thousands of times more than that minimum, the gap is closing and it is the last gap there is. The brain, which runs on about twenty watts, is the proof that computing can be done far closer to that floor than we do it, and also the proof that doing so may require an architecture nothing like ours.

So the engineers stopped shrinking the transistor in the plane and began to reshape it. The planar transistor of Letter 6 became the FinFET, its channel stood on edge like a fin so the gate could grip it on three sides. The fin has now become a stack of nanosheets, each a ribbon of silicon a few nanometres thick with the gate wrapped all the way around, which is the gate-all-around transistor that the three remaining fabs introduced in the middle of this decade. The next step, already in the laboratories, stacks the n-type and p-type transistors of the CMOS pair one above the other instead of side by side, halving the footprint of the inverter without shrinking anything. The power wires, which once competed with the signal wires for space on top of the chip, are being moved to its back, delivered through the thinned wafer from below. Lithography has one more step too, an EUV machine with a larger aperture that prints finer lines, at a price above three hundred million dollars each. And beyond silicon there are the two-dimensional materials, sheets of molybdenum disulphide or graphene exactly one atom thick, in which a channel could be the thinnest thing physics allows. Each of these buys a few more years. None of them buys another sixty.

What buys the next sixty is a change of direction, from down to across and up, and here is the isomorphism I have saved for last. Walk into a weaving compound in Bonwire, where Kente is made, and notice something that a stranger finds strange: the cloth that will one day wrap a chief is woven as narrow strips, each about the width of a hand, on a loom that could not weave anything wider. The strips are then laid side by side and sewn edge to edge into the great cloth. Why not build a wide loom and weave the cloth whole? Because a wide loom is enormously harder to build and to operate, because a single flaw in a wide cloth ruins the whole of it while a flaw in a strip ruins only the strip, and because narrow strips of different patterns can be composed into a cloth no single loom could produce. The weaver stopped trying to widen the loom and became a composer of strips. That is exactly the turn the chip is taking, and it even uses the same reasoning about flaws. A single huge die has a yield that falls exponentially with its area, as Letter 24 showed; a dozen small dies, each with high yield, can be made separately and then joined edge to edge on a silicon interposer or stacked one atop another with vias through the silicon, and the composed system can be larger than any die a stepper can print. These are the chiplets of Letter 25, and the industry has now agreed a common seam, a standard for how any chiplet speaks to any other, so that a processor from one company and a memory stack from another and a radio from a third can be sewn into one cloth. The strip is the die. The seam is the interconnect. The cloth is the system. The shrinking ends; the composing begins.

Composition reaches upward as well as outward. Memory is already stacked eight and twelve dies high beside the GPU, as we saw in Letter 36, because the bandwidth a thousand stacked connections give cannot be had across a board. Cache has been stacked directly on top of processor cores. And the roads between chips, which copper has carried since the beginning, are being handed to light: silicon photonics puts a laser's modulator and a detector on the chip itself, so that the chiplets of one package or the servers of one rack speak through glass fibre at a fraction of copper's energy per bit. Remember the law of Letter 43, that moving a bit costs energy in proportion to distance. The future of computing is, more than anything, a campaign against that cost: stacking to shorten the distance, photonics to cheapen it, and putting the arithmetic inside the memory itself so the bits need not travel at all.

Then there are the different bets, and I want to describe them honestly, because they are often sold as successors to the machine of this book when they are not. Neuromorphic chips abandon the clock and the stored program and build silicon neurons that fire when their inputs cross a threshold, as the brain's do, spending energy only on the spikes; for certain kinds of sensing and recognition they are startlingly frugal, and for ordinary computation they are useless. Quantum computers are not faster versions of the machine we have built; they are a different machine, in which the bit is replaced by a quantum state that can hold a superposition and be entangled with others, so that certain specific problems, factoring large numbers, simulating molecules, searching some structured spaces, become tractable that would take the machine of this book longer than the age of the universe. For everything else, which is almost everything, they offer nothing, and they need temperatures near absolute zero and an error-correction overhead that is still being conquered. Neither will replace the transistor. Both will stand beside it, as the GPU stands beside the CPU, each doing the work it was shaped for. The lesson of Part VI generalises: the age of one machine for everything is over, and the age of the right machine for each thing has begun.

Let me close the letter and the chain. The transistor has nearly reached the atom, and in reaching it the engineers have discovered what the Kente weaver and the compound-builder and the city-planner knew: that when a thing cannot be made smaller, the art moves to how things are joined. Everything in these letters has been that art at a different scale. Atoms joined by four bonds into a crystal. Dopants joined to the lattice. Transistors joined into gates, gates into adders, adders into cores, cores into dies, dies into packages, packages onto boards, boards into racks, racks into cities, cities into a network strung with glass around a planet. There was never anything there but composition, and there is no floor under composition. The shrinking has an end, and we have found it. The joining has none.

```rust-exercise
//! task: The 4004 of 1971 held 2,300 transistors, and the count doubled every two years. Write `moore`, the transistors on a die in a given even year after 1971, and `compose`, what the Kente weaver does when the loom can grow no wider: a frozen die's count times the strips sewn edge to edge times the layers stacked.
//! expect: 1971: 2300 transistors
//! expect: the billion is passed in 2009: 1205862400
//! expect: a die frozen at 50 billion, 12 strips sewn 2 high: 1200000000000
//! hint: Every two years is one more doubling, and a doubling is a shift left by one; composition is only multiplication, which is the point: there is no floor under it.
fn moore(year: u32) -> u64 {
    todo!("2300 doubled once for every two years since 1971")
}
fn compose(per_die: u64, strips: u32, layers: u32) -> u64 {
    todo!("the cloth from the strips")
}
fn main() {
    let mut year = 1971;
    while moore(year) < 1_000_000_000 { year += 2; }
    println!("1971: {} transistors", moore(1971));
    println!("the billion is passed in {}: {}", year, moore(year));
    println!("a die frozen at 50 billion, 12 strips sewn 2 high: {}", compose(50_000_000_000, 12, 2));
}
```

```rust-solution
fn moore(year: u32) -> u64 { 2300 << ((year - 1971) / 2) }
fn compose(per_die: u64, strips: u32, layers: u32) -> u64 { per_die * strips as u64 * layers as u64 }
fn main() {
    let mut year = 1971;
    while moore(year) < 1_000_000_000 { year += 2; }
    println!("1971: {} transistors", moore(1971));
    println!("the billion is passed in {}: {}", year, moore(year));
    println!("a die frozen at 50 billion, 12 strips sewn 2 high: {}", compose(50_000_000_000, 12, 2));
}
```

## Epilogue: On the Sand That Learned to Think

Dear Reader,

We have reached the end of the walk, and I promised you at its beginning that you would be able to hold a grain of quartz in one hand and a phone in the other and account for every step between them. Let us do it now, together, in one page, with nothing waved away.

<figure style="text-align:center;margin:2em 0">
<svg viewBox="0 0 560 280" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
  <g fill="none" stroke-width="2">
    <rect x="10" y="20" width="100" height="40" rx="6" stroke="#c9a96e"/>
    <rect x="150" y="20" width="100" height="40" rx="6" stroke="#c9a96e"/>
    <rect x="290" y="20" width="100" height="40" rx="6" stroke="#c9a96e"/>
    <rect x="430" y="20" width="110" height="40" rx="6" stroke="#c9a96e"/>
    <rect x="430" y="120" width="110" height="40" rx="6" stroke="#8fb8de"/>
    <rect x="290" y="120" width="100" height="40" rx="6" stroke="#8fb8de"/>
    <rect x="150" y="120" width="100" height="40" rx="6" stroke="#8fb8de"/>
    <rect x="10" y="120" width="100" height="40" rx="6" stroke="#8fb8de"/>
    <rect x="10" y="220" width="100" height="40" rx="6" stroke="#48a6a6"/>
    <rect x="150" y="220" width="100" height="40" rx="6" stroke="#48a6a6"/>
    <rect x="290" y="220" width="100" height="40" rx="6" stroke="#48a6a6"/>
    <rect x="430" y="220" width="110" height="40" rx="6" stroke="#cd5c5c"/>
    <path d="M110 40 H150 M250 40 H290 M390 40 H430 M485 60 V120 M430 140 H390 M290 140 H250 M150 140 H110 M60 160 V220 M110 240 H150 M250 240 H290 M390 240 H430" stroke="#9e9684"/>
  </g>
  <g text-anchor="middle" fill="#c9a96e">
    <text x="60" y="44">quartz</text><text x="200" y="44">nine nines</text><text x="340" y="44">one crystal</text><text x="485" y="44">the wafer</text>
  </g>
  <g text-anchor="middle" fill="#8fb8de">
    <text x="485" y="144">light · resist</text><text x="340" y="144">transistor</text><text x="200" y="144">NAND gate</text><text x="60" y="144">adder · latch</text>
  </g>
  <g text-anchor="middle" fill="#48a6a6">
    <text x="60" y="244">the core</text><text x="200" y="244">the GPU</text><text x="340" y="244">the model</text>
  </g>
  <text x="485" y="244" text-anchor="middle" fill="#cd5c5c" font-weight="bold">a voice in Kano</text>
  <g fill="#9e9684" font-size="9" text-anchor="middle">
    <text x="60" y="76">SiO₂, the second element</text><text x="200" y="76">arc furnace · Siemens</text><text x="340" y="76">Czochralski, 1,414 °C</text><text x="485" y="76">300 mm, flat to nanometres</text>
    <text x="485" y="176">13.5 nm from tin · adire</text><text x="340" y="176">gate · oxide · channel</text><text x="200" y="176">four transistors · every gate</text><text x="60" y="176">carry · two inverters</text>
    <text x="60" y="276">pipeline · cache · clock</text><text x="200" y="276">a thousand shuttles</text><text x="340" y="276">matrices, and only matrices</text>
  </g>
</svg>
<figcaption style="color:#9e9684;font-size:0.9em">The whole chain, read left to right and down. Each box is a part of this book; each arrow is a rule applied faithfully.</figcaption>
</figure>

It begins with silicon dioxide, the second most common element of the crust bound to the first, lying in veins of unusual purity in a few mountains and as ordinary sand everywhere. Quartz and carbon go into an arc furnace and come out as silicon nearly pure; that silicon is turned to a gas, distilled, and laid down again until one atom in a billion is wrong and no more. The pure rods are melted at 1,414 degrees in a quartz crucible, a seed crystal is touched to the surface and drawn up slowly, turning, and the atoms of the melt, each seeking four hands to hold, take their places in the lattice the seed proposes, until a single crystal a hundred kilograms heavy and thirty centimetres across hangs from the seed with not one grain boundary in it. A diamond wire slices it into discs; the discs are ground and polished until a wafer the width of a dinner plate has no bump on it taller than a few atoms.

Onto that mirror we print. A film of resist is spun on, light is shone through a mask, and where the light fell the resist is changed, exactly as the adire dyer's cassava paste refuses the indigo; the pattern is developed, the exposed silicon is etched or implanted or coated, the resist is stripped, and the whole is done again, a hundred layers, each aligned to the last within a few nanometres, the finest of them printed with light of 13.5 nanometres struck from droplets of tin and steered by mirrors because no lens will pass it. Where phosphorus was implanted the silicon has electrons to spare; where boron, it has holes; and where a gate of metal sits above a sliver of oxide five atoms thick, between a source and a drain, a volt on the gate draws a channel of electrons beneath it and a current flows, and the volt removed, it stops. That is the transistor: the tap of Kano, a quarter-turn against a river. Pair it with its complement and you have a switch that spends energy only when it changes its mind.

Four such switches make a NAND gate, and from NAND alone every function of logic can be tied, as every Kente pattern can be tied from one knot. Gates make the half adder and the full adder with its carry, the market woman's "and one to carry". Two inverters leaning on each other make a cell that remembers; a clock, the village drum, makes a billion of them change together and never in between. Registers, an arithmetic unit and buses make a datapath, and a control unit reads the treaty called the instruction set and raises the right signals in the right order. Give it a pipeline so that five instructions are in flight at once, a cache to keep salt beside the stove, a predictor to guess the customer's order, and the freedom to cook whatever is ready, and you have a core; put eight on a die and you have a processor, bounded now not by speed, which stopped near five gigahertz against the wall of heat, but by how much work can be done in parallel.

For the work that is the same small sum repeated a million times, the painting of pixels and, as it turned out, the multiplication of matrices, a different machine serves: not a few large cores but thousands of small ones moving in lockstep, a loom with a thousand shuttles under one command, hiding its waits not with caches but with other work, fed by a river of memory stacked beside it. And a neural network, when you look at it with the eyes this book has given you, is matrices and only matrices, forward and back, so the loom that learned arithmetic became the engine of the age. Tens of thousands of those looms stand in racks in halls beside substations, drinking what a nation drinks, joined by light through glass. One of them receives a woman's voice from Kano, encoded by a city-on-a-chip in her hand, and returns the answer in Hausa before she has lowered the phone.

Look at what you are holding. At no point in that chain was there a mystery. There was a crystal that forms because atoms want four hands. There was a material whose oxide happens to be a perfect glass. There was light, and a resist, and a pattern, and the same pattern again a hundred times. There was one gate, and composition. There was never anything added from outside: no spark, no secret, only rules applied faithfully at every scale, from the half-nanometre of the lattice to the ten thousand kilometres of the undersea cable, each rule simple enough to be written in one of these letters, and the whole of them together producing a thing that answers when spoken to. The most intricate object human beings make is made from the most common thing underfoot, and it is made of nothing but rules kept.

That is the awe I have been leading you toward, and I want to name it precisely, because it is not the awe of magic. It is the opposite. It is the awe one feels before a proof: that so much follows from so little, that the structure was there before we found it, that the band gap of silicon was 1.1 electron-volts in the sand of the Sahara before anyone had a word for an electron, and that the One who set the rules set them such that sand could think if only someone would ask it patiently enough. The engineers did not invent the thinking sand. They discovered that it could, and then they kept faith with the rules long enough to let it.

You now know the chain from end to end, which places you among a small number of people on earth and a very small number on this continent. What you do with it is the only part of this book I could not write. There is quartz under your feet and tantalum in your ground, a plant in Bouskoura sweeping the shop floor, free tools on your laptop that will draw a processor and a wafer somewhere that will print it for the price of a phone, and in the market down the road a microcontroller for the price of lunch with every principle of these letters inside it, waiting for a datasheet to be read and a pump to be controlled. The sand has learned to think. Now go and teach it what to think about.

With great affection and the deepest respect for the mind that has walked this whole road with me,

*Your friend in the pursuit of understanding*
