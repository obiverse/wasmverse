# Letters on the Small Sharp Tool

### A Treatise on Systems Programming in Rust, in the Tradition of Kernighan, Ritchie and Pike

*In the manner of Euler's Letters to a German Princess*

---

## Preface

Dear Reader,

Someone once asked me for a simple thing: "Teach me Rust the way Kernighan and Ritchie and Rob Pike would have taught it." I have thought about that sentence for a long time, because it is not really a request about a language. It is a request about a manner of teaching, and behind the manner a manner of building. This book is my answer.

Let me introduce the three masters, because you will meet their spirit on every page even where their names do not appear.

Dennis Ritchie made the C language at Bell Labs in the early 1970s, and with Ken Thompson he made Unix, the operating system whose ideas now run inside nearly every phone, server and router on Earth. Ritchie thought from the machine upward. He wanted a language that let you say exactly what the hardware should do, with nothing hidden: here are the bytes, here is their address, here is how many there are. From Ritchie we take the habit of asking, of every feature, *what does the machine actually do?*

Brian Kernighan wrote, with Ritchie, *The C Programming Language*, the slim book of 1978 that taught a generation to program, and whose first program prints `hello, world`. With P. J. Plauger he wrote *The Elements of Programming Style*, and with Rob Pike *The Unix Programming Environment* and *The Practice of Programming*. Kernighan's gift is clarity: small programs that do one thing, written so that the next person can read them, tested so that you know they work. From Kernighan we take the discipline of the small tool, the clear name and the test.

Rob Pike worked on Unix and on its successor Plan 9 at Bell Labs. With Ken Thompson he designed UTF-8, the encoding in which almost all the world's text now travels, including every Amharic and Yoruba word in this book. Later, with Robert Griesemer and Thompson, he designed the Go language at Google. Pike's gift is simplicity: small interfaces, programs composed of parts that talk to each other, and a refusal to optimize anything before measuring it. One of his proverbs will stand over this whole book: "Clear is better than clever."

None of these three designed Rust. Rust began as Graydon Hoare's personal project, was sponsored by Mozilla, and reached version 1.0 in 2015. But Rust is, in a real sense, an answer to the question Ritchie's C left open. C gave the programmer the machine, all of it, and trusted the programmer completely; fifty years of crashes, corrupted memory and security holes have taught us what that trust costs. Rust keeps the machine, every byte of it, and adds a compiler that checks the trust. So to teach Rust in the manner of these masters is to teach it from the bytes up, to build real tools with it, and to put it beside C and Go so you can see what each one chose and why.

This library already holds a book on Rust: *Letters on the Ownership of Memory*. That book explains *why* ownership must exist, through law and property, deeds and keys. If you have read it, you know the reasons. This book is the bench where you use them. In every letter we will ask what problem a feature solves, look at what the machine does, write the code in C, Go and Rust side by side where the comparison teaches, and then build one more piece of a real system. By the last letter you will have built, from nothing but the standard library, a small platform: a text ledger and its parser, a binary record format, a transaction engine, a storage layer, a crash-safe log, a network server, a little language for rules, and a replica that survives the loss of the primary.

The system will belong to some people you should meet.

In Nairobi, near the Kamukunji grounds, the Jua Kali metalworkers work in long rows under open sheds and the open sky. *Jua kali* means "fierce sun", and the name has come to mean all the informal artisans who work under it. From scrap, oil drums flattened into sheet and old car panels cut into shape, they make the things a household needs: sufurias for cooking, jikos for burning charcoal, debes and metal boxes, hinges and bolts, padlocks, wheelbarrows, water tanks, tin lamps, gates and grilles. Walk down a row and listen. The hammering is not chaos. Each smith does one thing well. One cuts sheet from a flattened drum; the next rolls and rivets it; another finishes and paints. Work passes from hand to hand, each hand adding one transformation, until a sufuria comes out at the end of the row. If you have ever seen a Unix pipeline, you have seen this. If you have not, you will, in Letter 5, and you will recognize it.

The smiths of one row keep a **chama**, a rotating savings group of the kind found all over Kenya and, under other names, all over Africa: *susu* and *esusu* and *ajo* in West Africa, the *stokvel* in South Africa. Ours is the **Kamukunji Smiths' Chama**. It has twelve members, each with a fixed number we will use in every binary record we write:

```text
 1 Achieng   treasurer; makes jikos
 2 Kamau     secretary, keeps the paper ledger book; makes sufurias
 3 Otieno    debes and metal boxes
 4 Njeri     hinges and bolts
 5 Mutua     wheelbarrows
 6 Wekesa    charcoal grates
 7 Chebet    padlocks
 8 Kiprono   water tanks
 9 Auma      tin lamps
10 Mwangi    gates and grilles
11 Nyambura  frying pans
12 Baraka    the apprentice; makes tools for the others
```

Each member contributes KSh 1,000 every week, so the pot is KSh 12,000. The pot goes in rotation: in week 1 it is paid to member 1, Achieng; in week 2 to Kamau; in week 12 to Baraka; and in week 13 the wheel comes round to Achieng again. A late contribution carries a fine of KSh 50, which goes to a reserve. Members may borrow from the reserve at ten percent flat, repaid within four weeks: borrow 2,000, repay 2,200. Money is always whole shillings, kept in unsigned integers; Letter 9 will show you why never in floating point.

Kamau keeps all of this today in a paper book, in a careful hand. Over these forty-eight letters you will build **`chama`**, the software that keeps the book for him, and you will build it the way the smiths build a sufuria: one small, sharp tool at a time, each tool doing one thing, the tools passing work from hand to hand.

Now, the spine of the book. I have gathered what I take to be the shared teaching of Kernighan, Ritchie and Pike into seven laws. I must be plain with you: **these are my synthesis, written in their spirit. They are not quotations, and none of the three ever wrote them down as a list.** Where I quote a master directly, I will say so and quote exactly. Where I do not, the words are mine.

```text
Law I.   Representation before abstraction.  Know the bits before you name the idea.
Law II.  Simplicity before cleverness.
Law III. Composition before complexity.      Small tools that fit together.
Law IV.  Ownership before mutation.          Know who holds a thing before you change it.
Law V.   Types tell the truth.               Make wrong states unwritable.
Law VI.  Measure before you optimize.
Law VII. Every abstraction must earn its keep.
```

The letters will cite these by number. When a letter says "Law I", it means: before we give this thing a name, let us look at its bytes.

How should you read? With your hands. Every program in these letters is meant to be typed, not merely read; the eye slides over code that the fingers would stumble on, and the stumble is where the learning is. You will need three tools. **rustup** installs and updates Rust; on Linux or macOS the official command is `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`, and on Windows you download `rustup-init.exe` from rustup.rs. **rustc** is the compiler itself. **cargo** is the builder and package manager that calls rustc for you, runs your tests and manages your project. You will also meet the Rust Playground, a compiler on the web: every Rust block in this book has a "run ↗" button that sends it there, and every letter carries an exercise, marked "Your turn", that compiles your answer on the Playground and tells you when your output is exactly right. The exercises are written for the 2021 edition of Rust and use only the standard library, so they run anywhere.

One more thing about the masters. Dennis Ritchie is widely credited with saying, "UNIX is basically a simple operating system, but you have to be a genius to understand the simplicity." I do not believe the second half. I believe you have to be *patient*, and you have to be shown the parts in the right order. That is what letters are for.

Let us go to the bench.

---

## Part I: The Machine and the Language

### Letter 1: On the Program and the Smith's Order Book

Dear Reader,

Before we write a line of Rust, let us agree on what a program is, because everything else in this book rests on the answer.

A program is a transformation from input to output, written down so precisely that a machine can carry it out without understanding it. Each part of that sentence matters. *A transformation*: something comes in, something different goes out. *Written down*: it exists as text before it exists as action. *So precisely*: there is no room for "you know what I mean", because the machine does not know what you mean. *Without understanding*: the machine follows; it does not interpret. Every difficulty in programming comes from the distance between what we meant and what we wrote, and every good habit in this book is a way to shorten that distance.

The oldest tradition in our craft is to begin with the smallest program that does anything at all. Kernighan and Ritchie's book of 1978 opens with a program that prints `hello, world`, and almost every language since has kept the custom. Here it is in the three languages we will set side by side throughout this book.

In C, as Ritchie designed it:

```c
#include <stdio.h>

int main(void)
{
    printf("hello, world\n");
    return 0;
}
```

In Go, as Pike and his colleagues designed it:

```go
package main

import "fmt"

func main() {
	fmt.Println("hello, world")
}
```

And in Rust:

```rust
fn main() {
    println!("hello, world");
}
```

Look at what they share before you look at how they differ. Each has a function called `main`, because the operating system needs to know where to begin; `main` is the door through which the program is entered. Each prints a line of text. None of them does anything else. That is the whole point: a program this small has almost nothing that can be wrong with *it*, so if it fails, the failure is somewhere in the machinery around it.

Now the differences, because each one is a decision. C needs `#include <stdio.h>` to borrow the declaration of `printf` from the standard library, and it must write the newline `\n` itself; `main` returns an `int`, the exit status the operating system reads (zero means success; we will make much of this in Letter 32). Go puts every file in a `package`, imports `fmt` by name, and `Println` adds the newline for you. Rust needs no import at all for printing, because `println!` comes with the standard library and every Rust program can use it by name. The exclamation mark tells you `println!` is not a function but a *macro*: a piece of code that writes code at compile time. That matters more than it looks. Because `println!` runs inside the compiler, it can read its format string before your program ever runs and check that the holes in it match the values you passed. C's `printf` cannot do that; pass it too few arguments and it will read whatever garbage happens to be in memory where the missing argument should be. You will see Rust's check fire in this letter's exercise.

To run them:

```text
cc hello.c -o hello && ./hello      (C: compile, link, run)
go run hello.go                     (Go: compile to a temporary file and run)
rustc hello.rs && ./hello           (Rust: compile, link, run)
```

What happens inside `rustc`? I will draw it, because Law I says we should see the thing before we name it.

```text
hello.rs (text)
   │  lexing and parsing: characters → tokens → a syntax tree
   ▼
syntax tree
   │  name resolution, type checking, macro expansion (println! is expanded here)
   ▼
MIR, Rust's mid-level form of the program
   │  borrow checking happens here: the ownership rules of later letters
   ▼
LLVM IR, a portable assembly language
   │  LLVM optimizes and translates for your processor (x86-64, ARM ...)
   ▼
object code (machine instructions, not yet joined to the libraries)
   │  the system linker joins it with the standard library and the OS's C library
   ▼
./hello, an executable file the operating system can load and run
```

Two things in that diagram are worth keeping. First, almost all of Rust's famous safety lives in the middle stages, *before* any machine code exists: the checking costs you compile time, not run time. Second, the last stage is the system linker, the same one C uses. Rust did not reinvent the bottom of the stack; it stands on it. Remember this when we reach the treaty with C in Letter 45.

You will rarely call `rustc` by hand. Cargo calls it for you and keeps a project in order. Make the project that will grow into the chama's software:

```text
$ cargo new chama
    Creating binary (application) `chama` package
$ cd chama
$ cargo run
   Compiling chama v0.1.0 (/home/you/chama)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s
     Running `target/debug/chama`
Hello, world!
```

`cargo new` wrote two files: `Cargo.toml`, which names the project and its version and lists its dependencies (none, and in this book there will stay none), and `src/main.rs`, which holds a hello-world program of Cargo's own. One honest note: a new Cargo project today is set to the 2024 edition of Rust, while this book's exercises use the 2021 edition, which the Playground runs. Nothing in Parts I and II depends on the difference. The words `dev` profile, `unoptimized` and `debuginfo` say that this build was made quickly, with checks left in and nothing optimized; `cargo run --release` makes the fast build. Remember the word *unoptimized*; Letter 8 will show you a behaviour that differs between the two, and Letter 46 will teach you never to time the wrong one.

Now let me make the program say something about our chama, so you can see values pass into `println!`:

```rust
fn main() {
    let name = "Kamukunji Smiths' Chama";
    let members = 12;
    let contribution = 1000;
    println!("{} has {} members", name, members);
    println!("each pays KSh {} a week", contribution);
    println!("the pot is KSh {}", members * contribution);
}
```

Each `{}` is a hole; the values after the format string fill the holes in order. The third line passes not a variable but an *expression*, `members * contribution`, which is computed and then printed: `the pot is KSh 12000`. Rust also lets you name the variable inside the hole, `println!("{name} has {members} members")`, which reads better when there are many; we will use both.

Here is the isomorphism this letter is named for. When a hotel in Nakuru orders forty jikos from Achieng, she does not trust the order to memory. She writes it in her order book: the diameter of the firebox, the gauge of the sheet, the number of legs, the clay liner, the handles, the number to make. She writes it so that Baraka, the apprentice, can make the jiko when she is away at the market, and make the fortieth exactly like the first. Look at the structure of what she has done. The order book is the *source*: a description of a transformation, scrap steel in, jiko out, written before any metal is cut. Baraka is the *machine*: he follows the order; he does not redesign the jiko. Between the two there is a *translation*: Baraka must turn Achieng's words, "firebox 25 centimetres", into a sequence of marks, cuts and blows, exactly as the compiler turns `members * contribution` into a multiply instruction. And the order book has the same enemy as a program: ambiguity. If Achieng writes "a medium jiko", Baraka must guess, and his guess and her meaning will drift apart over forty jikos. A good order book admits only one reading. So does a good program, and the compiler is the master who sends the order back when it can be read two ways, or when it asks for four legs and draws three.

Here is a secret every practitioner learns, usually the hard way: **the hello-world program is a test of the whole toolchain, not of you.** When it fails to build, the fault is almost never in the three lines you typed. It is in the path, the installation, or the linker. On a fresh Linux machine, rustup installs Rust perfectly and then the first build stops with ``error: linker `cc` not found``, because Rust uses the system's linker and the machine has none; on Ubuntu or Linux Mint, `sudo apt install build-essential` cures it. On Windows the equivalent is the C++ build tools that rustup's installer offers to fetch. So whenever you set up a new machine, a new project or a new cross-compiler, build hello world *first*, before your real program, so that when the real program fails you know the fault is in the real program.

Now it is your turn. The exercise compiles on the Playground; the starting program has a mistake that the `println!` macro catches before the program ever runs. Read the compiler's message; it tells you exactly what is missing.

```rust-exercise
//! task: Kamau wants the chama's program to introduce itself. The starter binds the chama's name and its twelve members, then prints two lines: the name, and the number of members with the weekly pot (members times 1000). But the second println! has two holes and only one value, so it will not compile. Pass the pot as the second value so the program prints both lines exactly.
//! expect: Kamukunji Smiths' Chama
//! expect: 12 members, pot KSh 12000 a week
//! hint: Every {} needs one value after the format string, in order. The pot is an expression: members * 1000.
fn main() {
    let name = "Kamukunji Smiths' Chama";
    let members = 12;
    println!("{}", name);
    println!("{} members, pot KSh {} a week", members);
}
```

```rust-solution
fn main() {
    let name = "Kamukunji Smiths' Chama";
    let members = 12;
    println!("{}", name);
    println!("{} members, pot KSh {} a week", members, members * 1000);
}
```

Pause on what you have just watched. A few lines of text, typed by a person in Nairobi or Lagos or anywhere, pass through a parser, a type checker, a borrow checker, an optimizer and a linker, and become a pattern of electrical charges that a processor executes billions of times a second, and the processor does exactly what the text said, no more and no less. The order book and the hammer have been joined by a chain of translations so faithful that a misplaced comma is caught before the first spark. That chain was built by thousands of people over seventy years, and it is yours now, for the price of typing `cargo new`.

### Letter 2: On Variables and the Labelled Bin

Dear Reader,

In the last letter we wrote `let members = 12;` and moved on as if it were obvious. It is not obvious, and Ritchie would not let us move on. What, exactly, is `members`?

A variable is a *name bound to a place that holds bits*. Three things, then: a name, which exists only for you and the compiler; a place, which is a few bytes of memory or a register inside the processor; and the bits in that place, which are the value. When you write `let members = 12;`, the compiler chooses a place big enough for the number, arranges for the bits of 12 to be put there, and from then on, wherever you write `members`, it reads from that place. The name itself does not survive compilation. In the finished machine code there is no word "members", only an address or a register number. Names are for people. Places and bits are for the machine.

Where is the place? In a debug build it is usually a slot in the current function's *stack frame*, a block of memory the function gets when it is called and gives back when it returns (Letter 13 draws it). In an optimized build it is often only a register, and sometimes nowhere at all: if the compiler can see that `members` is always 12, it simply writes 12 wherever you used it. You need not care which. What you must care about is the promise the name makes.

Here Rust makes a choice that C and Go did not. In Rust, a binding made with `let` is *immutable*: once the bits are placed, they may not be changed through that name. Try it:

```rust
fn main() {
    let total = 0;
    total += 1000;
    println!("{total}");
}
```

The compiler refuses, and its refusal is worth reading in full:

```text
error[E0384]: cannot assign twice to immutable variable `total`
 --> src/main.rs:3:5
  |
2 |     let total = 0;
  |         ----- first assignment to `total`
3 |     total += 1000;
  |     ^^^^^^^^^^^^^ cannot assign twice to immutable variable
  |
help: consider making this binding mutable
  |
2 |     let mut total = 0;
  |         +++
```

It shows you the line where the promise was made, the line where it was broken, and the three characters that would make the change honest: `mut`. With `let mut total = 0;` the program compiles and prints 1000.

Let me set the three languages side by side, because the difference is a difference of default, and defaults are where a language puts its beliefs.

```text
C                          Go                          Rust
int total = 0;             total := 0                  let mut total = 0;
total += 1000;   /* ok */  total += 1000   // ok        total += 1000;   // ok, said mut

const int pot = 12000;     const pot = 12000           let pot = 12000;
                           (compile-time constants     (immutable by default;
(immutable only if you     only; Go has no immutable    const POT: u64 = 12_000;
 ask, and C lets a cast     local variables)            for compile-time constants)
 take it away again)
```

In C, every variable is mutable unless you write `const`, and even then a cast can strip the `const` away. In Go, `:=` declares and initializes in one stroke, and every variable is mutable; Go's `const` is only for values known at compile time. In Rust, nothing changes unless you said it would. Why does this matter so much? Because when you read a long function and see `let reserve = ...` at the top, you know, without reading another line, that `reserve` still holds that value at the bottom. In C you would have to read every line between, looking for an assignment, a pointer, or a function that might change it behind your back. Immutability by default turns a search into a glance. And the compiler watches the other direction too: write `let mut` on a variable you never change and it warns you, `variable does not need to be mutable`, so the word `mut` keeps its meaning. When you see it, something really does change.

There is a third thing you can do with `let`, which surprises C programmers: you can say it again with the same name.

```rust
fn main() {
    let amount = "1000";                        // as it came off a ledger line: text
    let amount: u32 = amount.parse().unwrap();  // the same name, now a number
    let amount = amount + 50;                   // and now with Otieno's late fine
    println!("{amount}");                       // prints 1050
}
```

This is called *shadowing*, and it is not mutation. Each `let` makes a new variable, with a new place, which may even be of a new type; the old variable is not changed, only hidden, because the name now points to the new one. The first `amount` is a `&str`, four characters of text. The second is a `u32`, a number. You could not do this with `mut`, because a mutable variable may change its value but never its type. (The `.parse().unwrap()` means "read this text as a number, and stop the program if it is not one"; Letter 31 teaches a better way to handle the failure. For now, trust it.)

Here is the isomorphism. Walk to Njeri's bench, where she makes hinges and bolts, and look at the wall behind her. It is lined with bins: old tins and cut-down debes, each with a label painted on the front, *M8*, *M10*, *washers*, *hinge pins*. Each bin has three things: the label, which is for people; its place on the shelf, which is where a hand goes; and its contents, which are the bolts. That is a variable exactly. Now look closer. Some bins Njeri has wired shut: the forty M10 bolts set aside for Mwangi's gate order. Nobody may take from them or add to them until the gate is done, and anyone who sees the wire knows it without asking. That is `let`. Other bins stand open; she drops bolts in and takes them out all day. That is `let mut`, and the open bin announces itself just as the wired one does. And when a sack of salvaged bolts arrives, mixed and rusty, she pours it into a tin labelled *M8 (unsorted)*; then she sorts, cleans and gauges them, pours the good ones into a fresh bin, and moves the *M8* label onto the clean bin. The old tin still exists, behind, until she empties it, but the label now leads to the cleaned bolts. That is shadowing: the same name, a new place, contents that have been tightened in the cleaning. Njeri's wall is a symbol table, and her wire is the word `let`.

The practitioner's secret: **shadowing is a tool for tightening a value as it is cleaned.** Data arrives loose, as text from a file, a socket or a person, and it should become stricter as it moves inward: text, then a number, then a number that has been checked to be in range. Give each stage the same name, with `let` each time, and two good things happen. The loose versions vanish from sight, so you cannot accidentally use the unchecked text where you meant the checked number. And the reader of your code sees one idea, `amount`, progressing through its stages, rather than four names, `amount_str`, `amount_raw`, `amount_parsed` and `amount_ok`, of which three are traps. We will use this pattern in every parser in the book.

One last fact for the machine-minded. A variable in Rust must be given a value before it is read. C will happily let you declare `int total;` and print it, and you will get whatever bits were left in that place by the last function that used it. Rust refuses to compile a read of an unassigned variable. The bin must be filled before anyone reaches into it.

Your turn. The chama's first meeting: twelve contributions come in, and Kamau wants the count and the total.

```rust-exercise
//! task: At the first meeting of the Kamukunji Smiths' Chama, all twelve members pay their KSh 1000. The starter walks through the contributions and tries to add each one to a running count and a running total, but both bindings were made without mut, so the compiler refuses. Make exactly the bindings that change mutable, and print the count and the total.
//! expect: week 1: 12 contributions, total KSh 12000
//! hint: The compiler's help line tells you where to put mut. The array itself never changes, so it stays a plain let.
fn main() {
    let contributions: [u64; 12] = [1000; 12];
    let count = 0;
    let total = 0;
    for c in contributions {
        count += 1;
        total += c;
    }
    println!("week 1: {} contributions, total KSh {}", count, total);
}
```

```rust-solution
fn main() {
    let contributions: [u64; 12] = [1000; 12];
    let mut count = 0;
    let mut total = 0;
    for c in contributions {
        count += 1;
        total += c;
    }
    println!("week 1: {} contributions, total KSh {}", count, total);
}
```

There is a quiet beauty in a single word carrying so much. Three letters, `mut`, and a reader knows at a glance which of a hundred values may move; the compiler knows it too, and will hold every line of the program to that promise for as long as the program lives. The smith's wire on a bin, the label moved to a cleaner tin, the rule that a bin is filled before it is opened: humans found these disciplines in the workshop long before anyone built a computer, and the language simply wrote them down.

### Letter 3: On Types and the Sets of Values

Dear Reader,

In the last letter I said a variable is a name bound to a place that holds bits. But bits alone mean nothing. Eight bits in a row, `11001000`, are just eight switches, some on and some off. Before they can be a number, a letter or a shilling amount, someone must say *how to read them*. That someone is the type.

A type is two things: **a set of values, and a reading of the bits.** The type `u8` says: these are eight bits, the values are the whole numbers from 0 to 255, and you read the bits as an ordinary binary number. The type `i8` says: these are the same eight bits, the values are the whole numbers from -128 to 127, and you read the bits a different way, which Letter 8 will explain. Same bits, different set, different reading. Watch:

```rust
fn main() {
    let b: u8 = 0b1100_1000;     // the bits, written out (the _ is only for the eye)
    println!("{}", b);            // 200
    println!("{}", b as i8);      // -56
    println!("{}", b as char);    // È
}
```

One byte, three meanings. As a `u8` it is 200. Read as an `i8`, the very same bits are -56. Read as a character, they are È, the Latin capital E with a grave accent, which happens to have the number 200 in Unicode. Nothing changed in the memory. Only the reading changed. This is Law I in its purest form: **representation before abstraction.** Until you know the bits and the reading, you do not know the value, and every bug in this part of the book is a case of the program reading bits one way while the programmer believed another.

Rust gives you a full set of integer types, named so that the name tells you the whole story: `u` for unsigned, `i` for signed, and the number of bits.

```text
type    bits   smallest                      largest
u8        8    0                             255
i8        8    -128                          127
u16      16    0                             65,535
i16      16    -32,768                       32,767
u32      32    0                             4,294,967,295
i32      32    -2,147,483,648                2,147,483,647
u64      64    0                             18,446,744,073,709,551,615
i64      64    -9,223,372,036,854,775,808    9,223,372,036,854,775,807
u128    128    (and i128: for very large counts and some cryptography)
usize   32 or 64: the width of an address on this machine (64 on your laptop)
isize   the signed partner of usize
```

Our chama will use these with intent. A member id is a `u8`: there are twelve members, and a byte holds up to 255. A week number is a `u16`: 65,535 weeks is more than twelve hundred years of meetings. A single amount in a record is a `u32`: the largest is over four billion shillings, far beyond any chama's pot. Totals across many entries are `u64`, so that no sum, however long the chama runs, can outgrow its box. Choosing the width is choosing the set of values, and choosing the set of values is saying, in the code, what you believe about the world.

And `usize`? It is the type of lengths and indexes: the length of a string, the position in a list. It is exactly as wide as a memory address on the machine you compile for, because an index is, underneath, a distance from an address. On a 64-bit laptop it is 64 bits; on a small 32-bit microcontroller it is 32. Every `len()` in Rust returns a `usize`, which is why you will soon meet it everywhere.

Now the three languages, because they disagree sharply on one question: what happens when you move a value from one type to another?

```c
/* C: conversions happen silently, everywhere */
unsigned char fine = 300;      /* quietly becomes 44; a compiler may warn */
signed char s = (signed char)200;     /* -56 on every compiler you will meet;
                                         the standard calls it implementation-defined */
long total = fine + s;         /* both quietly widened to int, then to long */
```

```go
// Go: no silent conversions between types; you must write them
var fine uint8 = 200
s := int8(fine)        // -56: you asked for it, Go does it
var total int64 = int64(fine) + int64(s)
// var t int64 = fine  // compile error: cannot use fine (variable of type uint8)
//                      // as int64 value in variable declaration
```

```rust
// Rust: no silent conversions either
let fine: u8 = 200;
let s = fine as i8;                    // -56, said out loud with `as`
let total: i64 = fine as i64 + s as i64;
let checked = u8::try_from(300u32);    // Err(..): 300 does not fit, and you are told so
```

C converts behind your back. A number moves from one type to another whenever an expression mixes them, and you learn the rules (they are called the "usual arithmetic conversions", and they are not usual to anyone) or you get bitten. Go and Rust both refuse. If you write a `u32` where a `u64` is wanted, Rust stops:

```text
error[E0308]: mismatched types
 --> src/main.rs:3:18
  |
3 |     let t: u64 = a;
  |            ---   ^ expected `u64`, found `u32`
  |            |
  |            expected due to this
  |
help: you can convert a `u32` to a `u64`
  |
3 |     let t: u64 = a.into();
  |                   +++++++
```

Notice the help line. Going from `u32` to `u64` can never lose anything (every `u32` value is in the `u64` set), so Rust offers `.into()`, the conversion that cannot fail. Going the other way can lose, so Rust offers two tools and makes you choose. `as` converts and, if the value does not fit, *truncates*: `300u32 as u8` keeps only the low eight bits and gives 44, silently. `u8::try_from(300u32)` checks, and gives you an error you must deal with. Use `as` when you know, and can say why, that the value fits or that truncation is what you want. Use `try_from` when the value came from outside and you do not know. In the chama, a member id read from a text file goes through `try_from`; a member id computed from the rotation rule, which can only be 1 to 12, may use `as`.

Here is the isomorphism. Behind Otieno's shed hangs a slate, and on it, in chalk, someone has written *200*. What does it mean? On its own, nothing. If the slate's column is headed *debes delivered*, it means two hundred debes have gone out to the hardware shop in Gikomba. If the column is headed *owed to Wekesa*, it means Otieno owes two hundred shillings. If the column is headed *balance*, and the chama has agreed that marks in the last quarter of the slate are debts, it might even mean a deficit. The chalk marks are identical in every case. The column heading decides what they are, what can be done with them (you may add debes to debes, but adding debes to shillings is nonsense), and what values are possible (you cannot deliver minus three debes). The heading is the type. The chalk is the bits. And the disaster that every bookkeeper fears, copying a number from one column into another without noticing that the headings differ, is precisely the silent conversion of C. Rust is the bookkeeper who refuses to move a number between columns unless you say, in writing, that you mean to.

The practitioner's secret: **every `as` in your code is a small claim, so make it auditable.** When an experienced Rust programmer reviews code, they search for `as` and ask of each one: can this value ever fall outside the target type? If the answer is "no, because...", they want that reason in a comment or, better, in the structure of the code. If the answer is "it depends on the input", they replace it with `try_from`. A program with few `as` casts, each one justified, has a type story you can trust. A program sprinkled with them has the same silent conversions as C, only better hidden.

Your turn. Wekesa, who makes charcoal grates, keeps a tally in a single byte on an old device, and three people read it three ways.

```rust-exercise
//! task: Wekesa's old tally device stores one byte, 0b1100_1000. Kamau reads it as a count (u8), Achieng's old program read it as a signed balance (i8), and the device's screen showed it as a character. Print the byte read all three ways. The starter tries to store the byte straight into an i8 and a char, and Rust refuses to convert silently.
//! expect: as u8: 200
//! expect: as i8: -56
//! expect: as char: È
//! hint: Rust converts only when you say so. `b as i8` and `b as char` keep the bits and change the reading.
fn main() {
    let b: u8 = 0b1100_1000;
    let signed: i8 = b;
    let shown: char = b;
    println!("as u8: {}", b);
    println!("as i8: {}", signed);
    println!("as char: {}", shown);
}
```

```rust-solution
fn main() {
    let b: u8 = 0b1100_1000;
    let signed: i8 = b as i8;
    let shown: char = b as char;
    println!("as u8: {}", b);
    println!("as i8: {}", signed);
    println!("as char: {}", shown);
}
```

Think about what a type really is. Underneath every program in the world there are only switches, on and off, billions of them, with no meaning of their own. Meaning arrives with the reading: this group of eight is a member's number, that group of thirty-two is a shilling amount, this other group is a letter of the Ge'ez alphabet. The type is where a human decision about the world, "a member id is a small positive number", is written into the machine so firmly that the compiler will defend it on every line. The bits do not know they are shillings. The type knows, and because it knows, so does everyone who reads the code.

### Letter 4: On Functions and the Single Job

Dear Reader,

Walk the Kamukunji row once more and watch how a sufuria is made. One smith takes a flattened oil drum and cuts circles from it. He does not roll them; he does not rivet handles; he cuts, and he hands on circles. The next smith takes circles and spins or hammers them into bowls. Another rivets handles. Each knows exactly what comes to his bench and exactly what leaves it, and none needs to know what the others do inside their sheds. This is the most important idea in all of programming, and in Rust it is called a *function*.

A function is **one named transformation**: it takes inputs of known types, it produces an output of a known type, and it has a name that says what it does. The chama's first function computes the weekly pot. Here it is in all three languages:

```c
/* C */
unsigned long pot(unsigned long members, unsigned long contribution)
{
    return members * contribution;
}
```

```go
// Go
func pot(members, contribution uint64) uint64 {
	return members * contribution
}
```

```rust
// Rust
fn pot(members: u64, contribution: u64) -> u64 {
    members * contribution
}
```

The three are nearly the same shape, which should not surprise you: Go and Rust both learned from C. The C version puts the return type first, before the name; Go and Rust put it last, after an arrow in Rust's case, so that the name comes first and the eye finds it quickly. All three write every parameter's type, because a function is a contract with its callers, and the contract must say what may be handed in. And then there is the striking difference in Rust's version: there is no `return`, and there is no semicolon after `members * contribution`. That missing semicolon is the subject of half this letter.

But first, what does the machine do when you call a function? Ritchie would insist. When `main` calls `pot(12, 1000)`, the compiled code puts 12 and 1000 into two agreed registers (on a 64-bit Intel or AMD processor running Linux or macOS these are named `rdi` and `rsi`; on 64-bit ARM, `x0` and `x1`). Then it executes a `call` instruction, which saves the address of the next instruction, the place to come back to, and jumps to the first instruction of `pot`. `pot` multiplies the two registers and leaves the product in the agreed result register (`rax`, or `x0` on ARM). Then `ret` jumps back to the saved address, and `main` finds the answer where it was promised. The set of agreements, which registers carry arguments, which carries the result, who must preserve what, is called the *calling convention*, and it is why a function compiled by one compiler can be called from code compiled by another. Hold on to that; it is the foundation of Letter 45.

And in an optimized build? A function as small as `pot` usually disappears. The optimizer sees that the call costs more than the work, copies the multiplication into the caller, and, since 12 and 1000 are constants, computes 12000 at compile time and writes that number straight into the program. The function you wrote is still the truth about the program; the machine just found a faster way to honour it. This is why you must never contort your code to avoid "the cost of a function call" without measuring first (Law VI). Write small functions; the compiler is good at erasing the seams.

Now the semicolon. In Rust, nearly everything is an *expression*, meaning it produces a value. `members * contribution` is an expression. A block, the code between `{` and `}`, is an expression too: its value is the value of its last expression, provided that last expression has no semicolon after it. A semicolon turns an expression into a *statement*: it says "compute this, then throw the value away." So if you write

```rust
fn pot(members: u64, contribution: u64) -> u64 {
    members * contribution;
}
```

the multiplication is done and its result discarded, the block has no final expression, and the function returns the empty value `()`, which Rust calls *unit*. The signature promised a `u64`. The compiler notices at once:

```text
error[E0308]: mismatched types
 --> src/main.rs:1:44
  |
1 | fn pot(members: u64, contribution: u64) -> u64 {
  |    ---                                     ^^^ expected `u64`, found `()`
  |    |
  |    implicitly returns `()` as its body has no tail or `return` expression
2 |     members * contribution;
  |                           - help: remove this semicolon to return this value
```

Rust does have a `return` keyword, and you use it to leave a function early, from the middle of a loop or a check. But the ordinary ending of a function is its last expression, and this is not a mere convenience. Because blocks are expressions, so is `if`:

```rust
let late = true;
let fine = if late { 50 } else { 0 };
```

C has a special operator for this, the ternary `late ? 50 : 0`, separate from its `if` statement. Go deliberately has no ternary at all; you declare the variable and assign it in an `if` statement. Rust needs neither, because its ordinary `if` already yields a value. One mechanism, used everywhere: the kind of design Pike means by "Clear is better than clever."

Now the chama's second function, the most important rule in the whole book: who receives the pot in week `w`? Weeks are numbered from 1, members from 1 to 12, and the pot goes round in order, coming back to Achieng in week 13. The rule is: subtract one from the week so that counting starts from zero, take the remainder after dividing by 12 so that it cycles 0, 1, ... 11, 0, 1, ..., and add one so that it counts from 1 again.

```rust
fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

fn main() {
    for week in [1, 2, 12, 13, 25] {
        println!("week {} -> member {}", week, payee(week));
    }
}
```

That prints members 1, 2, 12, 1 and 1. Notice the `as u8`, and remember the secret of the last letter: every `as` is a claim. The claim here is safe, and the code shows why: whatever `week` is, `% 12` gives 0 to 11, and `+ 1` gives 1 to 12, which always fits in a byte. Notice too what happens if someone asks for week 0: `week - 1` would be below zero, which a `u16` cannot hold. In a debug build the program stops with `attempt to subtract with overflow`. That is Rust refusing to invent a meaning for "week zero", and Letter 8 will teach you the tools for deciding what should happen instead.

Here is the isomorphism, drawn out. Each smith's shed is a function. Above the shed is a name, *Wekesa: charcoal grates*, which tells the row what transformation happens inside without anyone needing to look. Into the shed go inputs of a known kind, sheet of a certain gauge and rod of a certain thickness; out of it comes an output of a known kind, a grate that fits a standard jiko. That is the signature: name, parameter types, return type. What happens inside the shed, the order of cuts, the tricks of the hammer, is Wekesa's own business, and he can change all of it tomorrow without telling anyone, so long as the same kind of grate comes out for the same kind of sheet. That is the body, private behind the signature. And the semicolon has its own place in the picture. A smith who finishes a grate and *hands it across the bench* has returned a value. A smith who finishes the grate and then drops it into his own scrap pile has done all the work and returned nothing; the customer at the door receives empty hands, the unit value `()`. The work happened. The handing over did not. Rust's compiler is the foreman who notices that the customer was promised a grate and is about to receive air.

The practitioner's secret: **functions that compute should not print.** Look at `pot` and `payee`: they take values and return values, and they never touch the screen, a file or the network. All the printing lives in `main`. This is not tidiness for its own sake. A function that only computes can be called from anywhere: from `main`, from a test, from a web server, from another function, from the exercise checker. A function that prints is welded to a terminal. Experienced systems programmers push all input and output to the edges of a program and keep a pure, computing core in the middle, and you will see this shape again and again in this book, most of all in Letter 39, where the whole network server's logic is one function from a request line to a reply line, tested without a single socket. If you cannot say what a function does in a few words without using "and", it is doing two jobs; split it.

Your turn. Kamau has written the two rules of the chama as functions, and made two mistakes.

```rust-exercise
//! task: Kamau wrote the chama's two rules as functions. pot(members, contribution) should return the weekly pot, and payee(week) should return the id of the member who receives it: week 1 to member 1 (Achieng), week 12 to member 12 (Baraka), week 13 back to member 1. The starter has two bugs: pot ends with a semicolon, so it returns nothing, and payee uses week % 12, which sends week 12 to member 0, who does not exist. Fix both so the program prints the pot and the payees for weeks 1, 2, 12, 13 and 30.
//! expect: pot: KSh 12000
//! expect: week 1 -> member 1 Achieng
//! expect: week 2 -> member 2 Kamau
//! expect: week 12 -> member 12 Baraka
//! expect: week 13 -> member 1 Achieng
//! expect: week 30 -> member 6 Wekesa
//! hint: Remove the semicolon so the multiplication is the function's value. For the rotation, count from zero first: ((week - 1) % 12 + 1).
const NAMES: [&str; 12] = [
    "Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
    "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka",
];

fn pot(members: u64, contribution: u64) -> u64 {
    members * contribution;
}

fn payee(week: u16) -> u8 {
    (week % 12) as u8
}

fn main() {
    println!("pot: KSh {}", pot(12, 1000));
    for week in [1, 2, 12, 13, 30] {
        let id = payee(week);
        println!("week {} -> member {} {}", week, id, NAMES[id as usize - 1]);
    }
}
```

```rust-solution
const NAMES: [&str; 12] = [
    "Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
    "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka",
];

fn pot(members: u64, contribution: u64) -> u64 {
    members * contribution
}

fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

fn main() {
    println!("pot: KSh {}", pot(12, 1000));
    for week in [1, 2, 12, 13, 30] {
        let id = payee(week);
        println!("week {} -> member {} {}", week, id, NAMES[id as usize - 1]);
    }
}
```

Consider how far a single idea reaches. A name, a list of inputs, an output, and a private inside: with only that, the smiths of Kamukunji organize a row of sheds into a factory, and with only that, programmers organize millions of lines into systems that no single mind could hold. The rotation of the pot, which the chama agreed by voice at its first meeting, is now three symbols, `(week - 1) % 12 + 1`, a piece of modular arithmetic as old as the calendar, that will give the right member in week 13 and in week 1,300 without ever being told the date. The rule was always there, waiting in the arithmetic. We only gave it a name.

### Letter 5: On wc and the First Real Tool

Dear Reader,

We have printed, we have named, we have typed and we have written functions. Now we will build a real tool, the first of many, and we will build the same tool that the makers of Unix built early, because it teaches nearly everything at once. It is called `wc`, for *word count*, and it reads text and tells you three numbers: how many lines, how many words, and how many bytes.

Why should such a small thing matter? Because of an idea that Doug McIlroy, whose idea the Unix pipe was, put into words that have guided toolmakers ever since: "Write programs that do one thing and do it well. Write programs to work together. Write programs to handle text streams, because that is a universal interface." `wc` does one thing. It works together with every other tool, because it reads text and writes text. And text is the universal interface: anything that can produce lines can feed `wc`, and anything that can read numbers can consume what it says.

So before we count, we need something worth counting. This is the moment to fix the chama's **text ledger format**, which the rest of this book depends on. Kamau's paper book has one entry per line, and so will ours.

```text
<week> <member-name> <kind> <amount>
```

The rules, which are canon from here to the last letter:

```text
- One entry per line. Every line, including the last, ends with a newline ("\n", Unix style).
- Four fields, separated by a single space.
- week:         a whole number from 1, in decimal.
- member-name:  exactly as in the members list: Achieng, Kamau, Otieno, Njeri, Mutua,
                Wekesa, Chebet, Kiprono, Auma, Mwangi, Nyambura, Baraka.
- kind:         one of  contrib  payout  fine  loan  repay  (lowercase).
- amount:       whole shillings, decimal digits only: no commas, no "KSh", no decimals.
- No header line, no comments, no blank lines.
```

Here are the first lines of the chama's book in that format:

```text
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Achieng payout 12000
2 Otieno fine 50
2 Mutua loan 2000
```

Why so plain? Because every choice makes the ledger work with tools that already exist. One entry per line means that counting lines counts entries. Space-separated fields mean every Unix tool that splits on whitespace can read it. No header means `cat` can join two months of ledgers into one and the result is still a valid ledger. Already, before we write a line of Rust, you can ask the ledger questions from a shell:

```text
$ grep -c ' fine ' ledger.txt                                  # how many fines?
1
$ awk '$3 == "contrib" { s += $4 } END { print s }' ledger.txt  # total contributions
3000
$ grep ' contrib ' ledger.txt | wc -l                          # count contributions, by pipe
       3
```

That second line uses `awk`, a little language whose *k* is Brian Kernighan. That third line is a pipeline: `grep` keeps only the contribution lines and passes them, as text, to `wc`, which counts them. Neither tool knows the other exists. That is McIlroy's idea working.

Now let us build `wc`. First, Ritchie's way, the way C programmers have written it since the first edition of K&R, which builds a word counter in its first chapter: read one character at a time, and keep a little state, "am I inside a word?"

```c
#include <stdio.h>

int main(void)
{
    int c, inword = 0;
    long lines = 0, words = 0, bytes = 0;

    while ((c = getchar()) != EOF) {
        bytes++;
        if (c == '\n')
            lines++;
        if (c == ' ' || c == '\n' || c == '\t')
            inword = 0;
        else if (!inword) {
            inword = 1;
            words++;
        }
    }
    printf("%ld %ld %ld\n", lines, words, bytes);
    return 0;
}
```

This is beautiful in its way: one pass, three counters, no memory beyond a single character. A word begins at every moment we pass from a space into a non-space. Now Go, which reads everything at once and lets the library do the splitting:

```go
package main

import (
	"fmt"
	"io"
	"os"
	"strings"
)

func main() {
	data, err := io.ReadAll(os.Stdin)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	text := string(data)
	fmt.Println(strings.Count(text, "\n"), len(strings.Fields(text)), len(data))
}
```

And Rust, with the lesson of the last letter applied: the counting is a function that knows nothing about where the text came from, and the reading happens at the edge, in `main`.

```rust
use std::io::{self, Read};

fn wc(text: &str) -> (usize, usize, usize) {
    let lines = text.matches('\n').count();
    let words = text.split_whitespace().count();
    let bytes = text.len();
    (lines, words, bytes)
}

fn main() -> io::Result<()> {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text)?;
    let (lines, words, bytes) = wc(&text);
    println!("{} {} {}", lines, words, bytes);
    Ok(())
}
```

Read it line by line. `wc` takes a `&str`, a borrowed view of some text (Letter 16 explains borrowing; for now, read `&str` as "some text I may look at"). It returns a *tuple*, three values bundled together, `(usize, usize, usize)`; these are counts and lengths, so their type is `usize`, as Letter 3 told you. `matches('\n').count()` counts the newline characters. `split_whitespace()` walks the text and yields each run of non-space characters, treating spaces, tabs and newlines alike as separators, and `.count()` counts them. `len()` is the length in bytes. In `main`, `read_to_string` pours all of standard input into a `String`; the `?` means "if reading failed, stop and return the error" (Letter 31 is devoted to it), and `main` returning `io::Result<()>` is what allows the `?`. Run all three on the six-line ledger and they agree with each other and with the system's own `wc`:

```text
$ cargo run < ledger.txt
6 24 124
$ wc ledger.txt
       6      24     124 ledger.txt
```

The system `wc` pads its columns with spaces and names the file; ours prints bare numbers. The numbers are what matter. Six entries, twenty-four fields (four per line, as the format promises), and 124 bytes.

Here is the isomorphism this letter has been walking toward. At the end of every month, before Kamau adds a single figure, he does something that looks almost foolish: he runs his finger down the margin of the ledger book and counts the lines. Then he counts the receipts in the envelope. If there are 62 lines and 63 receipts, he knows something is missing before he has read a single entry, and he knows where to look. Counting is the first and least interpretive act a bookkeeper can perform. It needs no understanding of what the entries mean; it cannot be fooled by a misspelled name or a wrong amount; it only asks, *is everything here?* `wc` is Kamau's finger. The line count is the margin, one stroke per entry. The word count is his eye checking that each line has its four parts, week, name, kind, amount, and that no line was left half-written: 24 words for 6 lines, or something is wrong. The byte count is how much ink was spent, which tells you how big the book has grown and how long it will take to copy. And just as Kamau counts first and reads second, a good systems programmer's first question about any new file is "how big is it, and how many records?", asked before anything more clever.

The practitioner's secret: **a tool that disagrees with the standard one on a single edge case is a tool nobody trusts, so find the edges and decide.** Here is one. Unix `wc` counts *newline characters*, not lines. A file whose last line has no newline at the end has, by `wc`'s count, one line fewer than you can see. Rust's `text.lines().count()` counts lines as a person does, including an unterminated last one. On the text `"1 Achieng contrib 1000\n1 Kamau contrib 1000"`, `lines().count()` gives 2 and `matches('\n').count()` gives 1. Neither is wrong; they answer different questions. Our `wc` chooses to agree with Unix, which is why it counts newlines, and our ledger format removes the ambiguity entirely by requiring that every line end with one. Other edges to try: an empty file (0 0 0), two spaces between words, a tab, a file with no newline at all. Write them down, run both tools, and make yours agree or know why not.

Your turn. Kamau's first `wc` counts words by splitting on spaces, and the numbers disagree with his finger.

```rust-exercise
//! task: Kamau's wc for the chama's ledger counts lines, words and bytes, and prints them as "lines words bytes". The ledger has six entries of four fields each, so there should be 24 words, but the starter counts words with split(' '), which does not treat the newline at the end of each line as a separator, and gets 19. Count words the way Unix wc does, so the program prints the right three numbers for the ledger text.
//! expect: 6 24 124
//! hint: split_whitespace() treats spaces, tabs and newlines alike, and yields only the non-empty runs between them.
fn wc(text: &str) -> (usize, usize, usize) {
    let lines = text.matches('\n').count();
    let words = text.split(' ').count();
    let bytes = text.len();
    (lines, words, bytes)
}

fn main() {
    let ledger = "1 Achieng contrib 1000\n\
                  1 Kamau contrib 1000\n\
                  1 Otieno contrib 1000\n\
                  1 Achieng payout 12000\n\
                  2 Otieno fine 50\n\
                  2 Mutua loan 2000\n";
    let (lines, words, bytes) = wc(ledger);
    println!("{} {} {}", lines, words, bytes);
}
```

```rust-solution
fn wc(text: &str) -> (usize, usize, usize) {
    let lines = text.matches('\n').count();
    let words = text.split_whitespace().count();
    let bytes = text.len();
    (lines, words, bytes)
}

fn main() {
    let ledger = "1 Achieng contrib 1000\n\
                  1 Kamau contrib 1000\n\
                  1 Otieno contrib 1000\n\
                  1 Achieng payout 12000\n\
                  2 Otieno fine 50\n\
                  2 Mutua loan 2000\n";
    let (lines, words, bytes) = wc(ledger);
    println!("{} {} {}", lines, words, bytes);
}
```

(The backslash at the end of each line of the string tells Rust to skip the line break *and the spaces at the start of the next line*, so the string holds exactly the six ledger lines and nothing else.)

There is a lesson here larger than counting. The Unix pioneers could have built one great program that did everything a bookkeeper needs. Instead they built small ones, each sharp at one edge, and a way to join them, and they agreed that the joint would be plain text. Fifty years later those small tools still run on nearly every server in the world, and the ledger Kamau keeps in a Nairobi shed can be questioned by them without a line of new code. A format chosen with care is a gift to every tool not yet written.

### Letter 6: On Bytes, Characters and the Two Counts

Dear Reader,

In the last letter our `wc` printed 124 for the number of bytes in the ledger, and I let you believe that 124 bytes meant 124 letters, digits and spaces. For the ledger that is true. For most of the world's writing it is not, and the difference is the subject of this letter.

Suppose a buyer from Addis Ababa visits Chebet's padlock stall and greets her in Amharic: ሰላም, *selam*, peace. Suppose a trader from Lagos who buys hinges from Njeri greets her in Yoruba: Ẹ káàbọ̀, welcome. And Achieng greets them both in Swahili: *Habari*. Ask Rust how long each greeting is.

```rust
fn main() {
    for g in ["Habari", "ሰላም"] {
        println!("{}: {} bytes, {} chars", g, g.len(), g.chars().count());
    }
}
```

`Habari: 6 bytes, 6 chars`. And then `ሰላም: 9 bytes, 3 chars`. Three letters of the Ge'ez script, nine bytes. To understand why, we must go back to how text became numbers.

Computers store numbers, so text must be numbered. The first widespread numbering was ASCII, from the 1960s: 128 characters, enough for English letters, digits, punctuation and some control codes, numbered 0 to 127, which fits in seven bits. It had no room for é, let alone ọ or ሰ. For decades every region patched the gap with its own incompatible table for the values 128 to 255, so that the same byte was one letter in one country and another letter in the next, and a document crossing a border arrived as nonsense. Then came Unicode, which gave every character in every script one number of its own, called a *code point*, written like `U+1230`. There are now well over a hundred thousand of them. The Ethiopic syllable ሰ is U+1230. The Yoruba ọ, o with a dot below, is U+1ECD. The letter H is U+0048, the same 72 that ASCII gave it.

But a code point is a number, not a byte sequence. How should U+1230 be stored? That question has more than one answer, and the answer that won is UTF-8, designed by Ken Thompson and Rob Pike in 1992. Its rule is short enough to draw:

```text
code points          bytes   bit pattern (x = bits of the code point)
U+0000  .. U+007F      1     0xxxxxxx
U+0080  .. U+07FF      2     110xxxxx 10xxxxxx
U+0800  .. U+FFFF      3     1110xxxx 10xxxxxx 10xxxxxx
U+10000 .. U+10FFFF    4     11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
```

Encode ሰ by hand, and you will never forget it. U+1230 in binary is `0001 0010 0011 0000`, sixteen bits, so it needs the three-byte pattern, which has room for 4 + 6 + 6 = 16 bits. Pour the bits in from left to right:

```text
U+1230 = 0001 001000 110000
         ────  ──────  ──────
1110 0001   10 001000   10 110000
   E1          88          B0
```

So ሰ is the three bytes `E1 88 B0`, and ሰላም, three Ethiopic syllables, is nine bytes. Look at what the design buys. Every ASCII character is one byte, unchanged, so every English text that ever existed was already valid UTF-8 on the day UTF-8 was born. No byte of a multi-byte character can be mistaken for an ASCII character, because they all have the top bit set; so a program searching for a space or a newline in UTF-8 can never find a false one inside an Amharic word. The first byte tells you how long the character is, and every continuation byte starts with `10`, so if you land in the middle of a text you can step back at most three bytes and find where a character begins. And no character's bytes contain a zero, so C's old habit of ending strings with a zero byte still works. That last property was no accident; Thompson and Pike were Unix people, designing for a world of C programs that could not be rewritten.

Rust took the decision that every `String` and every `&str` is *always* valid UTF-8, and the compiler and library guarantee it. That gives us two honest counts, and Rust makes you choose between them by name:

```text
s.len()             the number of BYTES: what storage, files and networks see
s.chars().count()   the number of chars (Unicode code points): what the text is made of
```

`len()` is instant, because the string knows its own length in bytes. `chars().count()` must walk the whole string and decode it, because the only way to know how many characters nine bytes hold is to look at them.

This explains a rule that startles every newcomer to Rust: you cannot index a string by an integer.

```rust
fn main() {
    let s = "ሰላም";
    let c = s[0];
}
```

```text
error[E0277]: the type `str` cannot be indexed by `{integer}`
 --> src/main.rs:3:15
  |
3 |     let c = s[0];
  |               ^ string indices are ranges of `usize`
  |
  = help: the trait `SliceIndex<str>` is not implemented for `{integer}`
  = note: you can use `.chars().nth()` or `.bytes().nth()`
```

What would `s[0]` mean? If it meant "the first byte", it would give you `0xE1`, a third of a syllable, which is not a character at all. If it meant "the first character", it would have to decode from the start every time, so `s[1000]` would quietly cost a thousand steps, and a loop over all positions would cost a million. Rust refuses to pretend. You must say which you mean: `.bytes().nth(0)` or `.chars().nth(0)`. You may slice by a *byte range*, `&s[0..3]` gives ሰ, but if your range cuts a character in half, the program stops rather than hand you broken text: ``end byte index 1 is not a char boundary; it is inside 'ሰ' (bytes 0..3 of string)``.

The other two languages chose differently, and each choice is instructive. In C, a string is an array of bytes ending in a zero, `strlen("ሰላም")` is 9, and nothing in the language knows what a character is; `s[0]` gives you 0xE1 without complaint. Go, designed by one of UTF-8's own inventors, stores strings as bytes too: `len("ሰላም")` is 9 and `s[0]` is the byte 0xE1, but `for _, r := range s` decodes characters, which Go calls *runes*, and `utf8.RuneCountInString(s)` gives 3. Go trusts you to know which you asked for. Rust makes you say it every time.

Now the Yoruba greeting, which teaches one level deeper. Yoruba marks tone with accents and certain vowels with a dot below, and some letters carry both, like the ọ̀ at the end of Ẹ káàbọ̀: o, dot below, grave accent for the low tone. Unicode has a single code point for ọ (U+1ECD) but none for ọ with a grave accent, so it is written as two code points: ọ followed by U+0300, a *combining* grave accent that the screen draws on top of the letter before it.

```rust
fn main() {
    let o = "\u{1ECD}\u{300}";   // ọ̀: one letter on the screen
    println!("{} {} bytes, {} chars", o, o.len(), o.chars().count());   // ọ̀ 5 bytes, 2 chars
}
```

One letter to your eye, two `char`s to Rust, five bytes in memory. What a reader perceives as one letter is called a *grapheme cluster*, and counting those needs the rules of Unicode's segmentation standard, which the standard library does not include; in real code you would use the `unicode-segmentation` crate. Worse, the same visible letter may be stored in different ways: á can be one code point, U+00E1, or two, a followed by a combining acute U+0301. They look identical and are not equal as bytes. Programs that compare names typed by people must first *normalize* them to one form, again with a crate (`unicode-normalization`). I tell you this not to frighten you but so that you never again believe that "the length of a string" is a single number.

Here is the isomorphism. Otieno buys his scrap by weight, so many kilos of flattened drum, and sells his debes and boxes by the piece. Every pile in his shed therefore has two counts: its weight, which is what the lorry driver charges to carry it and what the scale reads, and its number of pieces, which is what a customer asks for. For a pile of identical small hinges, the two counts move together: forty kilos is always the same number of hinges, and you can find "the tenth hinge" by weighing out ten hinges' worth. ASCII text is that pile. But a mixed pile, a few heavy water-tank panels, many light lamp-tops, has no fixed ratio, and you cannot find the tenth piece by weighing; you must lift the pieces one by one and count. UTF-8 text is the mixed pile: storage and networks charge by weight, the bytes; people count pieces, the characters; and finding the tenth character means walking from the start. Even the grapheme has its place in Otieno's shed: a padlock sold with its key is one item to the buyer but two pieces in the inventory. Two counts, both true, answering two different questions, and the mistake is only ever to confuse them.

The practitioner's secret: **whenever something has a length limit, ask "bytes or characters?" before you write a line.** The question bites in Africa every day. An SMS carries 160 characters only when every character is in the old seven-bit SMS alphabet; a single character outside it, a Yoruba ọ, say, switches the whole message to a sixteen-bit encoding and the limit falls to 70. A Swahili notification fits; the same message in Yoruba with its tone marks may be split in two and cost twice as much to send. Databases, file formats and network protocols each count differently, and our own binary record in Letter 12 will have no room for names at all, exactly so that we never have to cut an Amharic name in half at byte 15.

Your turn. Three greetings at the chama's stalls, and Kamau wants both counts for each.

```rust-exercise
//! task: Three greetings are heard at the Kamukunji stalls: Achieng's Swahili "Habari", a buyer's Amharic "ሰላም", and a Lagos trader's Yoruba "Ẹ káàbọ̀" (written here with \u escapes, so the bytes are exact). For each, print its byte count and its char count. The starter uses len() for both, so the Amharic and Yoruba lines come out wrong.
//! expect: Swahili: 6 bytes, 6 chars
//! expect: Amharic: 9 bytes, 3 chars
//! expect: Yoruba: 15 bytes, 8 chars
//! hint: len() counts bytes. chars().count() walks the string and counts Unicode code points, including the combining grave accent as a char of its own.
fn main() {
    let greetings = [
        ("Swahili", "Habari"),
        ("Amharic", "ሰላም"),
        ("Yoruba", "\u{1EB8} k\u{E1}\u{E0}b\u{1ECD}\u{300}"),
    ];
    for (language, g) in greetings {
        println!("{}: {} bytes, {} chars", language, g.len(), g.len());
    }
}
```

```rust-solution
fn main() {
    let greetings = [
        ("Swahili", "Habari"),
        ("Amharic", "ሰላም"),
        ("Yoruba", "\u{1EB8} k\u{E1}\u{E0}b\u{1ECD}\u{300}"),
    ];
    for (language, g) in greetings {
        println!("{}: {} bytes, {} chars", language, g.len(), g.chars().count());
    }
}
```

Stand back and see what UTF-8 is. Two engineers, working out a bit pattern in an evening, gave every script humanity has written, the Ge'ez of Aksum, the Arabic letters of the Ajami manuscripts, the tone marks of Yoruba, the Latin of this letter, one shared road to travel on, and built that road so that the old English-only traffic could drive on it unchanged. Each byte carries in its top bits the knowledge of where it belongs. A greeting of peace from Addis Ababa crosses the world as nine bytes and arrives as ሰላም, whole, on a phone in Nairobi. That is a kind of courtesy, written in binary.

---

## Part II: Representation

### Letter 7: On Binary and the Counting Stick

Dear Reader,

Part I gave us a language and a first tool. Part II goes down, below the names and the types, to the bits themselves, because Law I asks us to know them before we build anything that will last. We will spend six letters there: how numbers are written in bits, how negative numbers are, how fractions are, how values are laid out in memory, in which order their bytes go, and finally how to write a record of the chama's book as exactly sixteen bytes that any machine can read. We begin with the oldest question of all: how do you write down a number?

The oldest answer is the tally: one mark for each thing counted. In the Ishango bone, found near Lake Edward in what is now the Democratic Republic of the Congo and some twenty thousand years old, someone cut groups of notches into a bone handle. What exactly the groups record is still argued over: a tally, a calendar of the moon, perhaps a game of arithmetic. But the notches are there, cut by an African hand, and they are among the oldest written numbers we have. The tally is honest and simple, and it has one fatal flaw: its length grows with the number. To record the chama's pot of 12,000 shillings by tally you would need twelve thousand notches. To record a year of pots, more than six hundred thousand.

The great invention that cured this was *place value*: let the *position* of a mark multiply its worth. In the numerals we use, 12,000 is five marks, and the 1 is worth ten thousand only because of where it sits. Those numerals were brought to Europe partly through Africa: Leonardo of Pisa, whom we call Fibonacci, learned them as a boy in Béjaïa, on the Algerian coast, where his father worked for Pisa's merchants. And not every people chose ten as the base. Yoruba counting is built on twenties, and names some numbers by subtraction: sixteen is spoken as "four less than twenty". The base is a choice. Place value is the idea.

A computer chooses base two, because its smallest part, a transistor used as a switch, has two states, on and off, and two states are easy to tell apart reliably even when voltages are noisy. In binary each position is worth twice the one to its right:

```text
position worth:   128   64   32   16    8    4    2    1
12          =       0    0    0    0    1    1    0    0     8 + 4
200         =       1    1    0    0    1    0    0    0     128 + 64 + 8
```

Each binary digit is a *bit*. Eight bits make a byte, which can hold 2⁸ = 256 different patterns. The pot, 12,000, needs fourteen bits: `10111011100000`. Count the places and add the worths of the ones, 8192 + 2048 + 1024 + 512 + 128 + 64 + 32, and you get 12,000 back.

Binary is the machine's truth, but it is long and hard for human eyes; a row of fourteen ones and zeros is easy to miscopy. So programmers use two shorthands that are really binary in disguise. *Hexadecimal*, base sixteen, uses the digits 0–9 and then a–f for ten to fifteen; since sixteen is 2⁴, each hex digit stands for exactly four bits, and two hex digits for exactly one byte. *Octal*, base eight, uses 0–7; since eight is 2³, each octal digit is exactly three bits.

```text
12000 in binary:   0010 1110 1110 0000      (padded to 16 bits, grouped by four)
in hex:              2    e    e    0        → 0x2ee0

Unix file permissions, grouped by three:
rwx r-x r-x   =   111 101 101   =   7 5 5    → 0o755
```

You have met octal if you have ever typed `chmod 755` on Linux: each digit is three bits, read, write and execute, for the owner, the group and everyone else. Octal was the custom on the DEC computers among which Unix was born, several of whose word sizes, 12, 18 and 36 bits, divide evenly into threes. The habit has outlived the machines.

Rust lets you write numbers in any of these bases, and print them in any of them:

```rust
fn main() {
    let pot = 12_000;            // underscores are ignored; they are for the eye
    let same = 0x2ee0;           // hexadecimal
    let perms = 0o755;           // octal
    let id = 0b1100;             // binary: member 12
    println!("{} {} {} {}", pot, same, perms, id);   // 12000 12000 493 12
    println!("{:b}", pot);       // 10111011100000
    println!("{:x} {:X}", pot, pot);                 // 2ee0 2EE0
    println!("{:#x} {:o}", pot, perms);              // 0x2ee0 755
    println!("{:08b}", 5);       // 00000101: at least eight digits, padded with zeros
}
```

The things after the colon inside `{}` are *format specifications*: `b` for binary, `o` for octal, `x` and `X` for hex in small or capital letters, `#` to add the `0x`, `0o` or `0b` prefix, and a number like `08` for "at least eight wide, padded with zeros." Go's `fmt.Printf` understands almost the same letters, `%b`, `%o`, `%x`, `%08b`, and Go, like Rust, accepts `0b` and `0o` literals. C's `printf` has always had `%x` and `%o`, but binary arrived only with the C23 standard; for fifty years C programmers wrote their own little loop to print bits.

That little loop is worth writing once, because it shows you that "printing a number in base ten" is itself a computation the machine performs every time you call `println!`. The number in the register is binary; the decimal digits on your screen were produced by repeated division:

```rust
fn digits(mut n: u64, base: u64) -> String {
    const SYMBOLS: &[u8] = b"0123456789abcdef";
    if n == 0 {
        return String::from("0");
    }
    let mut out = Vec::new();
    while n > 0 {
        out.push(SYMBOLS[(n % base) as usize]);  // the last digit is the remainder
        n /= base;                               // and the rest is the quotient
    }
    out.reverse();                               // we produced them right to left
    String::from_utf8(out).unwrap()
}

fn main() {
    println!("{}", digits(12_000, 2));    // 10111011100000
    println!("{}", digits(12_000, 16));   // 2ee0
    println!("{}", digits(12_000, 10));   // 12000
}
```

Divide by the base; the remainder is the rightmost digit; repeat with the quotient until nothing is left. The same function writes binary, hex and decimal, because they are the same idea with a different base. The `as usize` is safe and the comment-worthy claim is easy: a remainder after dividing by at most sixteen is always below sixteen.

Here is the isomorphism. Imagine Kamau tired of notching a stick for every shilling paid. He takes a fresh stick and cuts, along its length, a row of *stations*, rings carved around it, and he paints a worth beside each: 1, 2, 4, 8, 16, and on. Now to record a number he does not cut many notches; he cuts at most one notch at each station, and the number is the sum of the worths of the notched stations. Twelve is a notch at 8 and a notch at 4, and nothing else. Twelve thousand is seven notches on a stick of fourteen stations, where the tally needed twelve thousand. Look at the structure. The tally stick's length grows with the number; the station stick's length grows only with the *number of digits*, which grows far more slowly: double the number, add one station. Every station holds one of exactly two states, notched or plain, which is precisely what a bit is. And reading the stick requires knowing which end is the small end, a question that will return, with great force, in Letter 11. A byte is a station stick of eight stations. A memory chip is a forest of them.

The practitioner's secret: **always print bits and bytes at the full width of their type.** `{:b}` of the member id 5 prints `101`; `{:08b}` prints `00000101`. The first hides the leading zeros, and when you print a column of values of different lengths the bits no longer line up, so the eye compares the wrong positions. Pad a `u8` to 8 binary digits or 2 hex digits, a `u16` to 16 or 4, a `u32` to 32 or 8. And when you look at raw bytes, prefer hex to decimal: two hex digits are exactly one byte, so a hex dump lines up with memory, while the decimal 12000 tells you nothing about where one byte ends and the next begins.

Your turn. The chama's member ids, written as the machine writes them.

```rust-exercise
//! task: Twelve members fit in four bits, because four stations on the counting stick can show sixteen patterns. Print each member's id as exactly four binary digits followed by the name, one per line, then the weekly pot in hexadecimal with its 0x prefix. The starter uses {:b} without a width, so Achieng comes out as 1 instead of 0001.
//! expect: 0001 Achieng
//! expect: 0010 Kamau
//! expect: 0011 Otieno
//! expect: 0100 Njeri
//! expect: 0101 Mutua
//! expect: 0110 Wekesa
//! expect: 0111 Chebet
//! expect: 1000 Kiprono
//! expect: 1001 Auma
//! expect: 1010 Mwangi
//! expect: 1011 Nyambura
//! expect: 1100 Baraka
//! expect: pot: 0x2ee0
//! hint: {:04b} pads a binary number to four digits with zeros. {:#x} prints hex with the 0x prefix.
const NAMES: [&str; 12] = [
    "Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
    "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka",
];

fn main() {
    for (i, name) in NAMES.iter().enumerate() {
        let id = i as u8 + 1;
        println!("{:b} {}", id, name);
    }
    let pot: u32 = 12 * 1000;
    println!("pot: {:x}", pot);
}
```

```rust-solution
const NAMES: [&str; 12] = [
    "Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
    "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka",
];

fn main() {
    for (i, name) in NAMES.iter().enumerate() {
        let id = i as u8 + 1;
        println!("{:04b} {}", id, name);
    }
    let pot: u32 = 12 * 1000;
    println!("pot: {:#x}", pot);
}
```

From notches on a bone by Lake Edward to the switches in your phone is a journey of twenty thousand years, and the whole of it is one idea refined: let position carry worth. The Ishango carver, the Yoruba counter reckoning by twenties, the merchants of Béjaïa and the engineers of Bell Labs all stood on the same discovery, that a few symbols in the right places can name any number at all. The machine chose the smallest possible alphabet, two symbols, and with it counts everything we have ever asked it to count.

### Letter 8: On Two's Complement and the Debt Column

Dear Reader,

The station stick of the last letter counts upward from zero. But the chama's books are full of things that go the other way: a member who has borrowed, a reserve that has been drawn down, a balance that is owed rather than held. How does a machine of switches write a negative number?

The first idea anyone has is to borrow one bit for the sign. Keep the top bit as a flag, 0 for plus and 1 for minus, and use the other seven for the size. This is called *sign and magnitude*, and it is how we write by hand: a minus sign, then the digits. It has two problems that engineers found intolerable. First, there are two zeros, `00000000` (+0) and `10000000` (−0), and every comparison must remember that they are equal. Second, and worse, addition stops being simple: to add +5 and −3 the circuit must look at both signs, decide whether to add or subtract, compare the sizes to know which to take from which, and then decide the sign of the result. That is several circuits where one should do.

The answer every modern processor uses is called *two's complement*, and it rests on one beautifully simple idea: **give the leftmost position a negative worth.** In an eight-bit number, the stations are worth 1, 2, 4, 8, 16, 32 and 64, as before, but the eighth station is worth not +128 but **−128**.

```text
station worth:   -128   64   32   16    8    4    2    1
  5          =      0    0    0    0    0    1    0    1     4 + 1
 -3          =      1    1    1    1    1    1    0    1     -128 + 125
-56          =      1    1    0    0    1    0    0    0     -128 + 64 + 8
127          =      0    1    1    1    1    1    1    1     the largest
-128         =      1    0    0    0    0    0    0    0     the smallest
 -1          =      1    1    1    1    1    1    1    1     -128 + 127
```

There is the byte from Letter 3: `11001000`, which `u8` reads as 200 and `i8` reads as −56. Now you can see why. As `u8`, the top station is worth +128: 128 + 64 + 8 = 200. As `i8`, it is worth −128: −128 + 64 + 8 = −56. The bits are the same. The worth of one station differs. That is the whole of it.

Why is this better? Because the ordinary adder, the circuit that adds two unsigned numbers column by column with carries, now gives the right answer for signed numbers too, with no change at all. Add 5 and −3:

```text
     0000 0101        5
   + 1111 1101       -3
   -----------
   1 0000 0010        the carry out of the top falls off the end
     0000 0010        2   ✓
```

The same circuit, the same carries, and the answer is right. There is only one zero. And negating a number has a simple recipe, which is where the name comes from: flip every bit, then add one. Fifty-six is `00111000`; flipped, `11000111`; plus one, `11001000`, which is −56. Check it on the stations and it agrees. The range is slightly lopsided, −128 to 127 for eight bits, because zero takes one of the non-negative patterns. Every integer type in Rust whose name begins with `i` is stored this way, and the Rust reference guarantees it; so does Go's specification. C left it open for decades, out of respect for strange old machines, and only the C23 standard finally required two's complement.

Now the danger in all of this. A box of eight bits has room for 256 patterns and no more. What happens when a sum needs a 257th? Take a `u8` holding 250 and add 10. The true answer, 260, needs nine bits. The adder produces the low eight bits, `00000100`, which is 4, and a carry with nowhere to go. This is *overflow*, and here the three languages part company sharply.

```text
                      unsigned overflow          signed overflow
C                     wraps around (defined)     UNDEFINED BEHAVIOUR: the compiler may
                                                 assume it never happens, and optimize
                                                 your checks away
Go                    wraps around               wraps around
Rust (debug build)    stops: panics              stops: panics
Rust (release build)  wraps around               wraps around
```

C's "undefined behaviour" is the most dangerous phrase in systems programming. It means the standard places no requirement at all on what happens, and optimizing compilers really do use that freedom: a check like `if (x + 1 < x)`, written to catch overflow, can be deleted because "signed overflow cannot happen". Go chooses simplicity: everything wraps, always, silently. Rust chooses differently in the two builds. In a debug build, the one `cargo run` makes, overflow stops the program at once with a message, `attempt to add with overflow`, so you find the bug while testing. In a release build the check is removed for speed and the value wraps, as in Go. Neither is ever undefined. And because neither default is right for every case, Rust gives every integer type a family of methods that say exactly what you want, regardless of build:

```rust
fn main() {
    let a: u8 = 250;
    println!("{:?}", a.checked_add(10));      // None: "this does not fit", as a value
    println!("{}", a.wrapping_add(10));       // 4: wrap around, on purpose
    println!("{}", a.saturating_add(10));     // 255: stop at the top
    println!("{:?}", a.overflowing_add(10));  // (4, true): the wrapped value and a flag
}
```

`checked_add` returns an `Option`: either `Some(sum)` when it fits or `None` when it does not. You will meet `Option` properly in Letter 20; for now, read it as a box that either has a value in it or is honestly empty.

The chama has a value where this matters more than anywhere: the **reserve**, which collects the KSh 50 fines and lends to members at ten percent. The reserve is a `u64`, unsigned, because a reserve cannot hold less than nothing. Suppose it holds KSh 1,000 and someone asks to borrow 3,000. Written naively as `reserve - 3000`, a debug build stops with `attempt to subtract with overflow`, which is at least honest. A release build wraps around, and the reserve becomes 18,446,744,073,709,549,616 shillings, conjured from nothing, and the loan is approved. The right code asks the question out loud:

```rust
fn main() {
    let reserve: u64 = 1000;
    let request: u64 = 3000;
    if let Some(left) = reserve.checked_sub(request) {
        println!("approved, reserve now {}", left);
    } else {
        println!("refused: the reserve holds only {}", reserve);
    }
}
```

`if let Some(left) = ...` means: if the subtraction fitted, call the result `left` and run the first block; otherwise run the `else`. The refusal is not an accident of the build any more. It is the rule, written down.

Here is the isomorphism, and there are two pictures in it, one for each half of the letter. The first is the debt column. Imagine Kamau's tally board with eight columns, headed 1, 2, 4, 8, 16, 32, 64, and, at the far left, a column painted red and headed *owed: 128*. A mark in the red column does not add 128 to a member's standing; it takes 128 away. Every other column is read exactly as before. With that single convention, the same board, the same marks and the same way of adding columns serve for both savers and debtors; Kamau need not keep a separate book for debts, nor a rule for when to subtract instead of add. That is two's complement: one red column, and the arithmetic of the whole board stays the same. The second picture is the odometer on a Nairobi matatu. It has six digits, and after 999,999 kilometres it rolls over to 000,000; the tens of thousands of kilometres before have not vanished from the road, only from the counter, which had no seventh wheel. That is wrapping. And turn the odometer *back* one kilometre from 000,000 and it shows 999,999: if you agree that readings above 500,000 mean "below zero", then 999,999 is −1. That agreement is the decimal cousin of two's complement, and it is exactly how the machine's counter behaves. The odometer is honest about its limits. Rust's checked methods are a mechanic who tells you, before the wheels roll over, that they are about to.

The practitioner's secret: **choose the arithmetic by name wherever money or limits are involved, and never leave it to the build.** For money, use `checked_` and treat `None` as a refusal: a chama must never approve a loan because a number wrapped. For gauges and meters that should stop at their ends, a battery percentage or a progress bar, use `saturating_`. For things that are *meant* to wrap, hash functions, checksums, sequence counters that cycle, use `wrapping_`, and the word in the code tells the next reader the wrap is deliberate. And for software that handles money, add two lines to `Cargo.toml`:

```text
[profile.release]
overflow-checks = true
```

Now the release build panics on overflow too. The cost is a check after each arithmetic operation, usually small; measure it if you doubt it (Law VI). A crash with a message is a bug report. A silently wrapped balance is a theft that no one can see.

Your turn. Three members come to the reserve on the same evening.

```rust-exercise
//! task: After sixty late fines of KSh 50, the chama's reserve holds KSh 3000. Three members ask to borrow from it, in order: Mutua 2000, Chebet 1500, Auma 1000. A loan is approved only if the reserve can cover it; a refused loan leaves the reserve unchanged. The starter subtracts with -, which stops the program with "attempt to subtract with overflow" when Chebet asks for more than is left. Use checked_sub so Chebet is refused and Auma, who asks for exactly what remains, is approved.
//! expect: reserve: 3000
//! expect: Mutua borrows 2000: approved, reserve 1000
//! expect: Chebet borrows 1500: refused, reserve 1000
//! expect: Auma borrows 1000: approved, reserve 0
//! hint: if let Some(left) = reserve.checked_sub(amount) { reserve = left; ... } else { ... }
fn main() {
    let mut reserve: u64 = 60 * 50;
    println!("reserve: {}", reserve);
    let requests = [("Mutua", 2000u64), ("Chebet", 1500), ("Auma", 1000)];
    for (name, amount) in requests {
        reserve = reserve - amount;
        println!("{} borrows {}: approved, reserve {}", name, amount, reserve);
    }
}
```

```rust-solution
fn main() {
    let mut reserve: u64 = 60 * 50;
    println!("reserve: {}", reserve);
    let requests = [("Mutua", 2000u64), ("Chebet", 1500), ("Auma", 1000)];
    for (name, amount) in requests {
        if let Some(left) = reserve.checked_sub(amount) {
            reserve = left;
            println!("{} borrows {}: approved, reserve {}", name, amount, reserve);
        } else {
            println!("{} borrows {}: refused, reserve {}", name, amount, reserve);
        }
    }
}
```

There is something deep in the red column. Negative numbers were resisted for centuries by mathematicians who could not imagine owing less than nothing, yet every trader understood debt perfectly well. Two's complement makes the trader's understanding into hardware: one column whose worth is negative, and from that single choice the same adder serves for credit and debt, and subtraction becomes addition in disguise. The circuit inside your phone, adding and subtracting billions of times a second, rests on an idea as simple as a column painted red.

### Letter 9: On Floating Point and the Tape Measure

Dear Reader,

We can now write any whole number, positive or negative, as long as it fits its box. But the world is full of quantities that are not whole and not small: the thickness of a sheet of steel in millimetres, the temperature of a forge, the distance from Nairobi to Mombasa in metres, the charge on an electron. For these, computers use a different representation entirely, *floating point*, and this letter is about what it is, why it is wonderful, and why the chama must never, ever keep its money in it.

The idea is scientific notation, which you know from school: write a number as a few significant digits times a power of ten. The thickness of a sheet is 1.2 × 10⁻³ metres; the distance to Mombasa is about 4.8 × 10⁵ metres. The digits carry the precision; the exponent carries the scale, so the decimal point "floats" to wherever it is needed. Floating point is the same idea in binary, standardized in 1985 as IEEE 754 and now built into nearly every processor. A Rust `f64` (Go's `float64`, C's `double`) is 64 bits divided into three fields:

```text
 63  62 ........ 52  51 ...................................... 0
┌───┬──────────────┬──────────────────────────────────────────┐
│ s │  exponent    │  fraction                                │
│ 1 │  11 bits     │  52 bits                                 │
└───┴──────────────┴──────────────────────────────────────────┘
value = (−1)^s × 1.fraction (in binary) × 2^(exponent − 1023)
```

The sign is one bit. The exponent, eleven bits, sets the scale, from about 10⁻³⁰⁸ to 10³⁰⁸. The fraction holds the significant digits, 52 bits of them plus an implied leading 1 that is not stored, 53 bits in all, which is roughly 15 to 17 decimal digits. An `f32` is the same idea in 32 bits: one sign bit, eight exponent bits, 23 fraction bits.

Now the trouble. In decimal, one third cannot be written exactly: 0.3333..., the threes go on for ever, and any finite number of them is slightly wrong. In binary, the same thing happens to one *tenth*. The fraction 1/10 in binary is 0.000110011001100110011..., with `0011` repeating for ever. Fifty-three bits must cut it off somewhere, and so the `f64` closest to 0.1 is not 0.1. You can see its bits:

```rust
fn main() {
    println!("{:#x}", 0.1f64.to_bits());   // 0x3fb999999999999a
    println!("{}", 0.1 + 0.2);             // 0.30000000000000004
    let mut total = 0.0;
    for _ in 0..10 {
        total += 0.1;
    }
    println!("{}", total);                 // 0.9999999999999999
    println!("{}", total == 1.0);          // false
}
```

Look at the bits: exponent `0x3fb`, and a fraction of `9999...`, the hex for the repeating `1001 1001` pattern, ending in `a` because the last digit was rounded up. Every time you add one of these slightly-wrong tenths, the small errors accumulate, and ten tenths make 0.9999999999999999, which is not equal to 1. This is not a bug in Rust. C, Go, Python, JavaScript and your phone's calculator app, underneath, all use the same IEEE 754 arithmetic in the same hardware, and in C, `printf("%.17g\n", 0.1 + 0.2)` prints the same 0.30000000000000004. One curious exception proves the rule: in Go, `fmt.Println(0.1 + 0.2)` prints `0.3`, because Go evaluates arithmetic on *constants* exactly, at compile time, before any float exists. Put the same numbers in variables, `a, b := 0.1, 0.2`, and `fmt.Println(a + b)` prints 0.30000000000000004 like everyone else.

There is a second trouble, quieter and more dangerous for a growing chama. A float has a fixed number of significant bits, so above a certain size it cannot even hold every whole number. An `f32` has 24 significant bits, so beyond 2²⁴ = 16,777,216 it can no longer tell neighbouring integers apart:

```rust
fn main() {
    let total: f32 = 16_777_216.0;
    println!("{}", total + 1.0 == total);            // true: the shilling vanished
    println!("{}", 16_777_217f32 == 16_777_216f32);  // true
}
```

Imagine the chama's lifetime total kept in an `f32`. After about sixteen million shillings, some twenty-seven years of pots for our chama and far sooner for a larger group, adding one more shilling changes nothing at all. No error, no warning; the money simply stops being counted. An `f64` pushes the cliff out to 2⁵³, about nine thousand trillion, but the cliff is still there, and the 0.1 problem never goes away.

So here is the chama's rule, which has been canon since the Preface: **money is whole shillings, kept in unsigned integers**, `u32` for a single amount in a record and `u64` for totals. If the chama ever needed cents, it would count cents, KSh 1,000.50 as the integer 100,050, and do all arithmetic in whole cents. This is the practice of serious payment systems everywhere: keep the amount as an integer count of the smallest unit, and turn it into "1,000.50" only at the moment of printing for a human. Integer arithmetic on money is exact, and when it cannot be exact, as in division, it fails in a way you can see and decide about. Ten percent of a 2,000 shilling loan is `2000 / 10 = 200`, exactly. Should a member ever borrow 1,234, `1234 / 10` gives 123, and the four tenths of a shilling are dropped by integer division; the chama must decide, once and in writing, who keeps the remainder, and the code then says so in one place. With floats, the same remainder would be smeared invisibly across thousands of entries.

Go and C programmers face the same choice and make it the same way; in each language the fix is to use an integer type, `int64` in Go, `long long` or `int64_t` in C. The difference in Rust is only that its integer types refuse to mix with floats silently: `let t: u64 = 0.1 * 1000.0;` does not compile, so a float cannot creep into the books by accident.

Here is the isomorphism. Mutua builds wheelbarrows, and to cut the tray he measures a sheet with a steel tape: 1,200 millimetres by 800, near enough. If the cut is off by a third of a millimetre, nobody minds; the steel itself is not that exact, and the wheelbarrow carries cement just the same. The tape measure is a wonderful instrument with an enormous range: the same habit of measuring serves for the gauge of a wire and the length of a lorry, and at every scale it is precise *relative to the size* of the thing. That is floating point exactly: a measuring instrument, with an exponent for scale and a fixed number of significant digits for precision, made for quantities that were never exact to begin with. But when Achieng counts the chama's contributions, she does not measure; she counts. Each shilling is there or it is not. A coin is not "approximately present". Counting has no tolerance, no scale and no rounding, and the instrument for counting is the integer, which is exact for every value it can hold and refuses honestly when asked to hold more. To keep money in floating point is to count coins with a tape measure: the measurement is excellent, and it is the wrong kind of answer.

The practitioner's secret: **when a decimal amount arrives from outside, parse the text straight into integer cents; never let it pass through a float.** Payment notices, spreadsheets and other people's APIs send money as text like `"1000.50"`. The tempting code is `text.parse::<f64>()` and then multiply by 100, and it is wrong, because the float that comes out of the parse is already not exactly 1000.50, and the multiplication and the conversion back to an integer can land a cent away. Split the text at the decimal point instead, parse the shillings and the cents as integers, and combine them: `shillings * 100 + cents`. Ten lines of careful parsing at the edge of the program, and every number inside it is exact for ever.

Your turn. Suppose, for one evening, the chama tried to count in tenths of a shilling.

```rust-exercise
//! task: For one evening, Nyambura's frying-pan stall records ten small sales of 10 cents each (one tenth of a shilling). The starter adds 0.1 ten times in an f64, then converts the float total to cents with (total * 100.0) as u64, and a cent vanishes. Keep the float line to show the problem, but count the cents as integers from the start (10 cents, ten times), and print the integer total and the same amount formatted as shillings with two decimal places.
//! expect: float total: 0.9999999999999999
//! expect: integer cents: 100
//! expect: shillings: 1.00
//! hint: Keep a u64 count of cents and add 10 each time. To print shillings, divide by 100 for the whole part and use {:02} on the remainder (cents % 100).
fn main() {
    let mut total = 0.0f64;
    for _ in 0..10 {
        total += 0.1;
    }
    println!("float total: {}", total);
    let cents = (total * 100.0) as u64;
    println!("integer cents: {}", cents);
    println!("shillings: {}.{:02}", cents / 100, cents % 100);
}
```

```rust-solution
fn main() {
    let mut total = 0.0f64;
    for _ in 0..10 {
        total += 0.1;
    }
    println!("float total: {}", total);
    let mut cents: u64 = 0;
    for _ in 0..10 {
        cents += 10;
    }
    println!("integer cents: {}", cents);
    println!("shillings: {}.{:02}", cents / 100, cents % 100);
}
```

There is a lesson in humility here that every engineer must learn once. The floating-point standard is a masterpiece: in 64 bits it spans from the subatomic to the astronomical, and engineers in every country compute bridges, orbits and weather with it daily. And yet it cannot count ten coins. No representation is good for everything; each is a choice about which truths to keep exactly and which to approximate. The wisdom is not in any one representation but in knowing which one the problem in front of you deserves, and the chama's shillings deserve the humble integer, which never forgets a single coin.

### Letter 10: On Layout, Alignment and the Packed Lorry

Dear Reader,

So far each value has lived alone: a `u8` here, a `u64` there. But a ledger entry is several values that belong together, a week, a member, an amount, and a program wants to carry them as one thing. In Rust, as in C and Go, that thing is a *struct*: a group of named fields stored side by side in memory. Letter 19 will teach structs as a tool of design, with methods and all. This letter asks Ritchie's question about them first: when you put several values together, *where exactly does each one go*, and how big is the whole?

You would guess that a struct's size is the sum of its fields' sizes. Let us test the guess.

```rust
use std::mem::{align_of, size_of};

#[allow(dead_code)]
#[repr(C)]
struct Wide {
    member: u8,
    amount: u32,
    week: u16,
}

fn main() {
    println!("{} bytes, align {}", size_of::<Wide>(), align_of::<Wide>());   // 12 bytes, align 4
}
```

One byte, plus four, plus two, is seven. The machine says twelve. Five bytes have appeared from nowhere, and to understand where, we must understand *alignment*.

Memory is a long row of bytes, each with an address. But a processor does not fetch memory one byte at a time; it fetches in aligned chunks, four or eight bytes or a whole cache line of 64 at once, starting at addresses that are multiples of the chunk size. A `u32` that starts at address 8 lies wholly inside one aligned four-byte chunk and can be loaded in one step. A `u32` that starts at address 7 straddles two chunks. Some processors refuse such a load outright; others perform it, but may be slower, especially when it crosses from one cache line into the next. So every type has an **alignment**: the number its address must be a multiple of. For the integer types on the 64-bit machines you will use, the alignment equals the size: `u8` 1, `u16` 2, `u32` 4, `u64` 8. Rust and C both guarantee that every value sits at a properly aligned address, and they keep that promise inside structs by inserting unused bytes called **padding**.

Here is `Wide`, laid out as C lays it out, field by field in the order written:

```text
#[repr(C)] struct Wide { member: u8, amount: u32, week: u16 }

offset:  0    1    2    3    4    5    6    7    8    9   10   11
       ┌────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┐
       │mem │pad │pad │pad │  amount (u32)     │ week    │pad │pad │
       └────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴────┘
         amount must start at a multiple of 4, so 3 bytes of padding after member;
         the whole struct must be a multiple of its alignment (4), so 2 more at the end.
```

Why the padding at the end? Because structs go into arrays, and in an array `[Wide; 100]` each element follows directly after the last. If `Wide` were ten bytes long, the second element would start at address 10, and its `amount` at 14, which is not a multiple of 4. So a struct's size is always rounded up to a multiple of its alignment, and its alignment is the largest alignment of any of its fields.

Now reorder the same three fields, largest first:

```text
#[repr(C)] struct Tight { amount: u32, week: u16, member: u8 }

offset:  0    1    2    3    4    5    6    7
       ┌────┬────┬────┬────┬────┬────┬────┬────┐
       │  amount (u32)     │ week    │mem │pad │       8 bytes
       └────┴────┴────┴────┴────┴────┴────┴────┘
```

Eight bytes instead of twelve: the same information, a third less memory. Multiply by a million entries and the difference is four million bytes, every one of which must travel through the cache to be read.

What was the `#[repr(C)]` on top of those structs? It is an instruction to the compiler: *lay this struct out exactly as a C compiler would*, fields in the order written, padding by C's rules. Without it, Rust uses its own default, `repr(Rust)`, in which **the compiler is free to reorder fields**. Take away the attribute from `Wide`, ask for its size, and you get 8, not 12, because Rust quietly rearranged the fields to waste nothing:

```rust
use std::mem::{offset_of, size_of};

#[allow(dead_code)]
struct Free {
    member: u8,
    amount: u32,
    week: u16,
}

fn main() {
    println!("{}", size_of::<Free>());   // 8
    println!("member at {}, amount at {}, week at {}",
        offset_of!(Free, member), offset_of!(Free, amount), offset_of!(Free, week));
}
```

On the compiler I used for this letter, that prints `member at 6, amount at 0, week at 4`: `amount` was moved to the front, `member` to the back. But read the rule carefully: Rust *may* reorder; it does not promise *how*. The order could change in a future compiler, or differ between two structs that look the same. So the default layout is for structs that live only inside your program, where nothing outside cares where the fields are. When something outside *does* care, a C library you call, a piece of hardware, a file read by another program, you write `#[repr(C)]` and take responsibility for the order yourself.

The other two languages made one choice and stuck to it. C always lays fields out in declared order with padding, and `sizeof` and `offsetof` tell you the result; every C programmer who cares about memory learns to order fields by hand. Go's compiler also keeps fields in the order you write them, `unsafe.Sizeof` and `unsafe.Alignof` report the cost, and Go programmers too reorder by hand, with an analyzer to suggest it. Rust's choice is to do the reordering for you by default and to let you take control with one attribute when the layout becomes a promise to someone else.

There is one more option, and you should know it mainly to avoid it. `#[repr(C, packed)]` removes all padding: `Wide` packed is seven bytes. But now `amount` sits at offset 1, misaligned, and Rust will not let you even take a reference to it: the compiler reports ``error[E0793]: reference to field of packed struct is unaligned``. Packed structs exist for matching strange hardware registers and old file formats. For our own formats we will do better, by choosing the field order so that nothing needs padding at all.

And here is the place where this letter reaches forward to the chama. In Letter 12 we will define a binary record for one ledger entry with five fields: a week (`u16`), a member id (`u8`), a kind code (`u8`), an amount (`u32`) and a time (`u64`). Look at what happens if we lay them out in exactly that order:

```text
offset:  0  1 │ 2 │ 3 │ 4  5  6  7 │ 8  9  10 11 12 13 14 15
       ┌──────┼───┼───┼────────────┼──────────────────────────┐
       │ week │mem│knd│  amount    │  time                    │   16 bytes, no padding
       └──────┴───┴───┴────────────┴──────────────────────────┘
        u16 at 0 (multiple of 2), u32 at 4 (multiple of 4), u64 at 8 (multiple of 8)
```

Every field falls on a multiple of its own alignment, the total is a multiple of 8, and not one byte is wasted. That order was chosen for exactly this reason. A record that needs no padding is a record whose bytes are all meaning.

Here is the isomorphism. Mutua delivers wheelbarrows to hardware shops in a hired pickup, and the pickup's bed is divided by steel cross-ribs into bays. Heavy items must be lashed at a rib, so a crated wheelbarrow, which takes four bays, must start at a rib that begins a group of four, and a water tank for Kiprono, which takes eight, must start at the beginning of a group of eight. Small items, a box of Njeri's bolts, fit in any single bay. Load the lorry in the order the goods arrive at the shed, a box of bolts, then a wheelbarrow, then two bags of hinges, and you find gaps: the wheelbarrow could not start in bay 2, so bays 2, 3 and 4 travel empty. That is padding. Load the biggest items first, then the medium ones, then the small ones, and the same cargo fits in fewer bays with no gaps. That is reordering. And now the difference between the two representations: on an ordinary run, the driver is free to arrange the load however he likes, and he packs it tightly; that is `repr(Rust)`. But when the delivery note says "the customer will unload from the tailgate in this order: bolts, then wheelbarrow, then hinges", because a shop at the other end is waiting with hands in that order, the driver must load in exactly that order and accept the gaps or choose a better order on the note; that is `repr(C)`. And loading with no lashing at all, every item jammed against the next with no regard for the ribs, is `packed`: it fits, but nothing can be safely secured.

The practitioner's secret: **when a layout is a promise, pin it with a compile-time assertion.** If a struct must be exactly sixteen bytes, because a file format or a C library depends on it, write

```rust
#[allow(dead_code)]
#[repr(C)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }

const _: () = assert!(std::mem::size_of::<Record>() == 16);

fn main() {}
```

The `const _` line is evaluated by the compiler, not when the program runs; if someone later adds a field or reorders the struct so that padding appears, the build itself fails, on their machine, before any bad file is ever written. A test catches a broken promise when you remember to run the tests. A compile-time assertion catches it every time anyone builds.

Your turn. Kamau's first sketch of a loan record wastes half its bytes.

```rust-exercise
//! task: Kamau sketched a struct for a reserve loan: whether it is repaid (bool), the principal borrowed (u64), the member id (u8), the amount still due (u32) and the week it was taken (u16). The plain Rust version is 16 bytes, because the compiler reorders it. The #[repr(C)] version keeps Kamau's order, and padding makes it 32. Reorder the fields of LoanC (largest alignment first) so that, still repr(C), it is as small as the Rust one.
//! expect: Loan (repr Rust): 16 bytes, align 8
//! expect: LoanC (repr C): 16 bytes, align 8
//! hint: Put the u64 first, then the u32, then the u16, then the u8 and the bool. Draw the bays if you are unsure: every field must start at a multiple of its own size.
use std::mem::{align_of, size_of};

#[allow(dead_code)]
struct Loan {
    repaid: bool,
    principal: u64,
    member: u8,
    due: u32,
    week: u16,
}

#[allow(dead_code)]
#[repr(C)]
struct LoanC {
    repaid: bool,
    principal: u64,
    member: u8,
    due: u32,
    week: u16,
}

fn main() {
    println!("Loan (repr Rust): {} bytes, align {}", size_of::<Loan>(), align_of::<Loan>());
    println!("LoanC (repr C): {} bytes, align {}", size_of::<LoanC>(), align_of::<LoanC>());
}
```

```rust-solution
use std::mem::{align_of, size_of};

#[allow(dead_code)]
struct Loan {
    repaid: bool,
    principal: u64,
    member: u8,
    due: u32,
    week: u16,
}

#[allow(dead_code)]
#[repr(C)]
struct LoanC {
    principal: u64,
    due: u32,
    week: u16,
    member: u8,
    repaid: bool,
}

fn main() {
    println!("Loan (repr Rust): {} bytes, align {}", size_of::<Loan>(), align_of::<Loan>());
    println!("LoanC (repr C): {} bytes, align {}", size_of::<LoanC>(), align_of::<LoanC>());
}
```

There is a quiet satisfaction in a well-packed thing: a lorry with no empty bay, a toolbox where every tool has its slot, a record whose sixteen bytes are all meaning. The padding was never arbitrary. It is the shadow cast by the shape of the hardware, by the width of the bus and the size of the cache line, onto the shape of our data. Learn to see that shadow and you can arrange your data to fit the machine as the smith arranges his load to fit the ribs, and the machine will repay you with every fetch it no longer wastes.

### Letter 11: On Endianness and the Direction of Writing

Dear Reader,

A `u32` is four bytes, and memory is a row of single bytes, each with its own address. So when the chama's pot, 12,000, is stored at some address, its four bytes must go into four consecutive places. Which byte goes first? This sounds like a question with an obvious answer. It is not, and for forty years engineers have argued about it.

Write 12,000 in hexadecimal, padded to the full four bytes of a `u32`: `0x00002ee0`. The bytes are `00`, `00`, `2e` and `e0`, the most significant first, as we write numbers on paper. There are two natural ways to put them in memory:

```text
                 address:   a      a+1    a+2    a+3
big-endian:                 00     00     2e     e0      most significant byte first
little-endian:              e0     2e     00     00      least significant byte first
```

*Big-endian* puts the "big end", the most significant byte, at the lowest address; it reads in a memory dump the way we write. *Little-endian* puts the little end first. The names come from Jonathan Swift's *Gulliver's Travels*, where the people of Lilliput go to war over whether a boiled egg should be broken at the big end or the little end; the engineer Danny Cohen borrowed them in 1980, in a note on this very quarrel called "On Holy Wars and a Plea for Peace". The joke was the point: neither choice is better in any deep way. But a choice must be made, and everyone who reads the bytes must know which.

Your machine has made its choice already. The Intel and AMD processors in most laptops and servers are little-endian. ARM processors can run either way, but in phones, tablets and Apple's computers they run little-endian. So almost every machine you will ever program stores the pot as `e0 2e 00 00`. Ask Rust:

```rust
fn main() {
    let pot: u32 = 12_000;
    println!("{:02x?}", pot.to_ne_bytes());          // [e0, 2e, 00, 00] on your laptop
    println!("{}", cfg!(target_endian = "little"));  // true
}
```

`to_ne_bytes` means "to *native-endian* bytes", whatever this machine uses. And `{:02x?}` is the debug format with hex and a width of two, applied to each byte of the array.

Why would anyone choose little-endian, when it looks backward in a dump? Because it suits the arithmetic. When a machine adds two long numbers byte by byte, it must start with the least significant bytes, since that is where carries begin; with little-endian, it starts at the lowest address and moves upward, the same direction as memory. And a four-byte number at some address can be read as a two-byte number at the *same* address and still give its low part, which made life easier for early processors that worked on numbers of several sizes. Big-endian has its own virtue: a person reading a dump sees numbers the right way round, and comparing two big-endian numbers byte by byte from the start gives the same order as comparing the numbers. Both camps had reasons. Neither won.

What matters is that the choice made *inside* a machine stays inside it, and the moment bytes leave the machine, in a file or over a network, the format must say which order it uses. The protocols of the internet chose big-endian for their headers, and it is called *network byte order*; when a TCP packet names its port number, the big end comes first. Many file formats chose too: PNG images are big-endian, ZIP archives little-endian. Rust gives every integer type explicit conversions in both directions, so that the code says which order it means:

```rust
fn main() {
    let pot: u32 = 12_000;
    let le = pot.to_le_bytes();                  // [e0, 2e, 00, 00]
    let be = pot.to_be_bytes();                  // [00, 00, 2e, e0]
    println!("{:02x?} {:02x?}", le, be);
    println!("{}", u32::from_le_bytes(le));      // 12000
    println!("{}", u32::from_be_bytes(be));      // 12000
    println!("{}", u32::from_be_bytes(le));      // 3761111040: the right bytes, read the wrong way
}
```

The last line is the disaster in miniature. The bytes are correct. The reading is backward. The pot of twelve thousand shillings becomes three billion, seven hundred and sixty-one million. No error is raised, because every four bytes are a valid `u32`; only a human who expected 12,000 could notice.

C programmers handle this with functions from the sockets library, `htonl` ("host to network, long") and `ntohl`, which swap bytes on little-endian machines and do nothing on big-endian ones, or by assembling the number from its bytes by hand:

```c
uint32_t read_le32(const unsigned char *p)
{
    return (uint32_t)p[0] | (uint32_t)p[1] << 8 | (uint32_t)p[2] << 16 | (uint32_t)p[3] << 24;
}
```

Go puts both orders in its `encoding/binary` package: `binary.LittleEndian.Uint32(b)` reads, `binary.BigEndian.PutUint32(b, v)` writes. Rust's `from_le_bytes` and its friends are methods on the integer types themselves, in the core library, available even on a microcontroller with no operating system.

Look at the C function again, because it is the heart of the practitioner's secret. It takes four bytes, shifts each to its place, and combines them with `|`. Byte 0 is worth 1, byte 1 is worth 256 (shifted by 8), byte 2 is worth 65,536 (shifted by 16), byte 3 is worth 16,777,216 (shifted by 24). Notice what it does *not* do: it never asks what kind of machine it is running on. It describes the *data*, "these bytes are little-endian", and the arithmetic does the rest, correctly, on any processor ever built. Rob Pike made exactly this argument in an essay he called "The byte order fallacy": a program should never need to know its own machine's byte order, only the byte order of the data it reads and writes, and code written that way has no `#ifdef BIG_ENDIAN` and no bugs when moved to a new machine. Rust's `from_le_bytes` is that principle built into the language: it says what the data is, and works everywhere. Whereas `to_ne_bytes` is honest about being local, and should never be written to a file.

Here is the isomorphism. Long before computers, Africans wrote their languages in scripts that run in opposite directions. Ge'ez, in which Amharic and Tigrinya are written, runs left to right. Ajami, the Arabic script used for centuries to write Hausa, Wolof, Fula and Swahili, runs right to left; Swahili poetry was written in it on the coast before the Latin alphabet arrived there. Now look at something subtle in the Arabic script. The words run right to left, but numerals keep their largest digit on the *left*. So in the direction the writing flows, a number's units come first and its thousands last: measured by the direction of the script, numerals in Ajami are little-endian, while the same number in a Ge'ez or Latin text, flowing left to right, comes big end first. The digits on the page are identical in both; what differs is only the convention about which end the flow begins at. A practised reader of each script handles this without thinking, as a little-endian processor does. But hand a page to someone who does not know the convention, and they will read the right marks in the wrong order and arrive, with full confidence, at the wrong number. Bytes on a disk are marks on a page whose script direction is not written on the page. The format must say it, or the reader must already know.

Your turn. The pot, in both orders, and the cost of confusing them.

```rust-exercise
//! task: Achieng's phone and Kamau's laptop exchange the chama's pot, KSh 12000, as a u32. Print its little-endian bytes, its big-endian bytes, then what you get if the little-endian bytes are read as if they were big-endian, and finally the little-endian bytes read correctly. The starter has two mistakes: it makes the "BE" bytes with to_le_bytes, and it reads the bytes back with from_be_bytes on the last line.
//! expect: LE: [e0, 2e, 00, 00]
//! expect: BE: [00, 00, 2e, e0]
//! expect: LE bytes read as BE: 3761111040
//! expect: LE bytes read as LE: 12000
//! hint: to_be_bytes puts the most significant byte first. Read bytes back with the from_ function that matches the order they were written in.
fn main() {
    let pot: u32 = 12 * 1000;
    let le = pot.to_le_bytes();
    let be = pot.to_le_bytes();
    println!("LE: {:02x?}", le);
    println!("BE: {:02x?}", be);
    println!("LE bytes read as BE: {}", u32::from_be_bytes(le));
    println!("LE bytes read as LE: {}", u32::from_be_bytes(le));
}
```

```rust-solution
fn main() {
    let pot: u32 = 12 * 1000;
    let le = pot.to_le_bytes();
    let be = pot.to_be_bytes();
    println!("LE: {:02x?}", le);
    println!("BE: {:02x?}", be);
    println!("LE bytes read as BE: {}", u32::from_be_bytes(le));
    println!("LE bytes read as LE: {}", u32::from_le_bytes(le));
}
```

Think how strange and fine this is. The number twelve thousand is one idea, the same in Nairobi and Addis Ababa, in Ge'ez numerals or Arabic ones or bits; yet the moment it must be written down, someone must choose which end comes first, and the choice is pure convention, as arbitrary as an egg's end. Civilization has always run on such conventions, which side of the road, which way the script flows, and what it asks of us is not that we find the one true order, for there is none, but that we write the order down and keep to it. The four bytes of the chama's pot will cross from phone to laptop to server for years, and arrive as 12,000 every time, because one line of the format says *little-endian*.

### Letter 12: On the Record and the Binary Encoder

Dear Reader,

Everything in Part II has been leading to this letter. We know how numbers are written in bits, how negatives are, why money must be integers, how fields are laid out and in which order bytes go. Now we put all of it to work and design the chama's **binary record**: a way to write one ledger entry as exactly sixteen bytes, readable by any program on any machine, for as long as the chama keeps its books.

Why do we need a binary form at all, when Letter 5 gave us a perfectly good text ledger? The text ledger is for people and for Unix tools: `grep`, `wc`, `awk` and Kamau's eyes. It is excellent at that, and we will keep it for ever. But text has two weaknesses for a program that must store and search many entries. Its lines are of different lengths, `2 Otieno fine 50` is 16 bytes and `1 Achieng payout 12000` is 22, so to find the ten-thousandth entry you must read the 9,999 before it, counting newlines. And every number in it must be parsed from digits each time it is read. A record with a *fixed* length solves both: entry number `n` begins at byte `n × 16`, so the program can jump straight to it, and each number is stored as the machine already holds it, ready to use. Letters 26 and 35 will build a store and a crash-safe log on top of this record, so its definition must be exact. Here it is, canon from this letter to the end of the book:

```text
THE CHAMA RECORD: 16 bytes; every integer little-endian

offset  size  field    type   meaning
0       2     week     u16    the week number, from 1
2       1     member   u8     the member id, 1 to 12 (1 Achieng ... 12 Baraka)
3       1     kind     u8     0 contrib, 1 payout, 2 fine, 3 loan, 4 repay
4       4     amount   u32    whole shillings
8       8     time     u64    when it was recorded: seconds since 1970-01-01 00:00 UTC
```

Every decision in that table was made in an earlier letter. The widths come from Letter 3: a member id needs only a byte, a single amount fits in a `u32` with room for four billion shillings, and the time is a `u64`, which will not run out for longer than the sun will burn. (Old C programs kept Unix time in a signed 32-bit integer, which overflows in January 2038; a `u64` will never meet that wall.) Money is an unsigned integer because of Letter 9. The order comes from Letter 10: every field falls on a multiple of its own size, so there is no padding, and all sixteen bytes carry meaning. And the byte order is little-endian because of Letter 11: it matches nearly every machine the chama will ever own, so encoding costs almost nothing, and because we will write it with `to_le_bytes`, our code will be correct even on the rare machine that is not.

Notice what is *not* in the record: names. The member is a number, and the name lives in the members list. That is deliberate. Names have different lengths, and in UTF-8 a name's length in bytes is not its length in letters (Letter 6); a fixed field of, say, 12 bytes would one day have to cut someone's name, perhaps in the middle of a character. A one-byte id never needs cutting.

Now let us build it. First the C programmer's temptation, which you must see so that you can refuse it:

```c
fwrite(&r, sizeof r, 1, f);    /* write the struct's memory straight to a file */
```

One line, and it works on the machine where you wrote it. It is wrong for three reasons, every one of which you now understand. The struct's layout is whatever the compiler chose, and a different compiler, or in Rust's default representation the same compiler next year, may choose differently. Any padding bytes go to the file too, carrying whatever leftover data happened to be in memory, which can leak secrets. And the integers are written in the machine's native byte order, so a big-endian reader gets nonsense. The memory layout of a struct is the compiler's business. **The layout of a file is a promise**, and promises must be written out field by field. Here is the careful C:

```c
void encode(const struct record *r, unsigned char b[16])
{
    b[0] = r->week & 0xff;
    b[1] = r->week >> 8;
    b[2] = r->member;
    b[3] = r->kind;
    for (int i = 0; i < 4; i++)
        b[4 + i] = (r->amount >> (8 * i)) & 0xff;
    for (int i = 0; i < 8; i++)
        b[8 + i] = (r->time >> (8 * i)) & 0xff;
}
```

And the Go, using its `encoding/binary` package:

```go
func encode(r Record) [16]byte {
	var b [16]byte
	binary.LittleEndian.PutUint16(b[0:2], r.Week)
	b[2] = r.Member
	b[3] = r.Kind
	binary.LittleEndian.PutUint32(b[4:8], r.Amount)
	binary.LittleEndian.PutUint64(b[8:16], r.Time)
	return b
}
```

And the Rust, which every later letter will use:

```rust
const RECORD_LEN: usize = 16;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record {
    week: u16,
    member: u8,
    kind: u8,
    amount: u32,
    time: u64,
}

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        // b[8..16] is exactly 8 bytes, so this conversion cannot fail.
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn main() {
    let r = Record { week: 1, member: 1, kind: 1, amount: 12_000, time: 1_767_225_600 };
    let bytes = encode(&r);
    println!("{:02x?}", bytes);
    assert_eq!(decode(&bytes), r);
    println!("round trip ok");
}
```

Read it slowly; there is a lot of Part II in it. The `#[derive(...)]` line asks the compiler to write some standard abilities for `Record`: to be copied, printed for debugging, and compared with `==`; Letter 19 explains derive properly. `encode` starts with sixteen zero bytes and fills them field by field: `to_le_bytes` gives each integer's bytes in little-endian order, and `copy_from_slice` copies them into their exact place. `decode` takes not "some bytes" but `&[u8; 16]`, a reference to *exactly sixteen* bytes, so it is impossible to hand it fifteen; that is Law V, types tell the truth, at work. You may also notice that the record keeps its kind as a bare code byte. That is honest for now, and slightly dangerous: nothing stops a record from carrying kind 7, which means nothing. In Letter 20 the kind becomes an enum, a type with exactly five values, and the compiler will refuse a sixth.

Our example is Achieng receiving the pot in week 1, recorded at time 1,767,225,600, which is midnight UTC at the start of 1 January 2026, chosen for its roundness. Here are its sixteen bytes, annotated:

```text
01 00 │ 01 │ 01 │ e0 2e 00 00 │ 00 b9 55 69 00 00 00 00
week  │mem │kind│ amount      │ time
  1   │ 1  │ 1  │ 0x00002ee0  │ 0x000000006955b900
      │Achieng payout  = 12000 │ = 1767225600
```

What does `to_le_bytes` do inside? Nothing you could not do yourself with the *bitwise operators*, which are worth knowing for their own sake. `>>` shifts bits to the right, `<<` to the left, `&` keeps only the bits set in both operands, `|` combines the bits set in either, and `!` flips every bit. To take the second byte of the amount, shift right by eight and keep the low eight bits: `((amount >> 8) & 0xff) as u8`, which for 12,000 gives `0x2e`. To build the number back, shift each byte into place and combine: `b4 as u32 | (b5 as u32) << 8 | ...`, exactly the C function of Letter 11.

As an aside, the same operators let one byte carry eight yes-or-no facts, which is called a *flags byte*. Our canon record has no such byte, but if Kamau's screen ever needed to keep a member's status compactly, it might look like this:

```rust
const LATE: u8 = 0b0000_0001;
const LOAN_OPEN: u8 = 0b0000_0010;
const ON_LEAVE: u8 = 0b0000_0100;

fn main() {
    let mut status: u8 = 0;
    status |= LATE;                             // set a flag
    status |= LOAN_OPEN;
    println!("{:08b}", status);                 // 00000011
    println!("late? {}", status & LATE != 0);   // test a flag: true
    status &= !LATE;                            // clear a flag
    println!("{:08b}", status);                 // 00000010
    println!("on leave? {}", status & ON_LEAVE != 0);   // false
}
```

One small gift hides in that code. In C you must write `(status & LATE) != 0` with the brackets, because C's `&` binds more loosely than `!=`, and generations of C programmers have tested the wrong thing by forgetting them. Rust gave `&` the higher precedence, so the obvious reading is the right one.

Finally, a file of records is just records end to end, and reading one back is a walk in steps of sixteen:

```rust
fn main() {
    let file: Vec<u8> = vec![0u8; 48];             // three records' worth of bytes
    for chunk in file.chunks_exact(16) {
        let b: &[u8; 16] = chunk.try_into().unwrap();   // exactly 16, so it cannot fail
        println!("record starts with {:02x?}", &b[0..2]);
    }
}
```

`chunks_exact(16)` cuts the bytes into sixteen-byte pieces, and the `try_into` turns each piece from "some bytes" into "exactly sixteen bytes", which is what `decode` asks for. Letter 26 builds a whole store on this walk.

Here is the isomorphism. Suppose the smiths of the row agree that every jiko leaving Kamukunji will carry, stamped into the underside of its rim, a short strip of marks in fixed places: first the week it was made, then the maker's number, then a mark for its kind, firebox size and liner, then its price. The strip is the same length on every jiko, and each mark has its fixed place and its fixed meaning. Now a reseller in Gikomba, an inspector, or a buyer in Kisumu years later can turn any jiko over and read it, without asking anyone, because the meaning is in the *position*, and the positions are a convention agreed once and kept. Look at what the convention demands. Every smith must stamp in the same order, or the reader of position 2 reads the kind as the maker. The marks must be fixed width, so that the reader's eye can go straight to position 3 without reading positions 1 and 2. The convention must say which way the strip is read, from the rim's seam outward or inward; that is endianness. And the strip must not depend on any one smith's habits, his handwriting or the way he happens to hold the punch, because the jiko will be read far from him and long after: that is why we never dump memory to disk, since memory layout is one compiler's handwriting. The encoder is the stamping, the decoder is the reading, and the table at the top of this letter is the agreement that makes a stranger able to read a stranger's work.

The practitioner's secret: **a round-trip test is not enough; pin at least one record against bytes written out by hand.** Kernighan and Pike, in the spirit of *The Practice of Programming*, teach that you should test at the boundaries and test against independent knowledge, and here is why. The round trip, `decode(encode(r)) == r`, checks that the decoder undoes the encoder. But if both are wrong in the *same* way, both big-endian by mistake, or both swapping `member` and `kind`, the round trip still passes, and the files you write are wrong for every other program in the world. So keep one *golden* record: take the canon table, work out by hand the sixteen bytes of Achieng's week-1 payout, `01 00 01 01 e0 2e 00 00 00 b9 55 69 00 00 00 00`, and test that `encode` produces exactly those. The round trip proves the two halves agree with each other. The golden bytes prove they agree with the specification.

Your turn. The decoder has a bug that the round trip catches.

```rust-exercise
//! task: Encode Achieng's week-1 payout as the canon 16-byte chama record (week 1, member 1, kind 1 for payout, amount 12000, time 1767225600), print its bytes in hex separated by spaces, decode it back and print the fields, then report whether the round trip gave back the same record. The starter's decode reads the amount with from_be_bytes, so the amount comes back as 3761111040 and the round trip fails. Fix decode so it reads every field little-endian, as the canon says.
//! expect: 01 00 01 01 e0 2e 00 00 00 b9 55 69 00 00 00 00
//! expect: week 1 member 1 kind 1 amount 12000 time 1767225600
//! expect: round trip: ok
//! hint: Every integer in the canon record is little-endian: read amount with u32::from_le_bytes, just as encode wrote it with to_le_bytes.
const RECORD_LEN: usize = 16;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record {
    week: u16,
    member: u8,
    kind: u8,
    amount: u32,
    time: u64,
}

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_be_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn main() {
    let r = Record { week: 1, member: 1, kind: 1, amount: 12_000, time: 1_767_225_600 };
    let bytes = encode(&r);
    let mut hex = String::new();
    for (i, byte) in bytes.iter().enumerate() {
        if i > 0 {
            hex.push(' ');
        }
        hex.push_str(&format!("{:02x}", byte));
    }
    println!("{}", hex);
    let d = decode(&bytes);
    println!("week {} member {} kind {} amount {} time {}", d.week, d.member, d.kind, d.amount, d.time);
    println!("round trip: {}", if d == r { "ok" } else { "FAILED" });
}
```

```rust-solution
const RECORD_LEN: usize = 16;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record {
    week: u16,
    member: u8,
    kind: u8,
    amount: u32,
    time: u64,
}

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn main() {
    let r = Record { week: 1, member: 1, kind: 1, amount: 12_000, time: 1_767_225_600 };
    let bytes = encode(&r);
    let mut hex = String::new();
    for (i, byte) in bytes.iter().enumerate() {
        if i > 0 {
            hex.push(' ');
        }
        hex.push_str(&format!("{:02x}", byte));
    }
    println!("{}", hex);
    let d = decode(&bytes);
    println!("week {} member {} kind {} amount {} time {}", d.week, d.member, d.kind, d.amount, d.time);
    println!("round trip: {}", if d == r { "ok" } else { "FAILED" });
}
```

Look at those sixteen bytes once more: `01 00 01 01 e0 2e 00 00 00 b9 55 69 00 00 00 00`. To anyone who does not know the convention they are noise. To you, now, they say: in the first week, Achieng, the treasurer who makes jikos, received the pot of twelve thousand shillings, on the first day of 2026. Every lesson of Part II is in them: the place value of Letter 7, the unsigned integers of Letters 8 and 9, the unpadded order of Letter 10, the little end first of Letter 11. A smith's whole week, a member's turn at the pot, a promise kept among twelve people, compressed into sixteen bytes that any machine on Earth can read back exactly, today or in fifty years. That is what representation is for: to let a meaning outlive the moment and the machine that made it.

---

## Part III: Memory and Ownership

### Letter 13: On the Stack, the Heap and the Bench and the Storeroom

Dear Reader,

In the last letter we packed one chama entry into sixteen bytes and unpacked it again, and you may have noticed a question we did not ask. When the encoder made its sixteen bytes, *where* were they? When Kamau's program holds a list of every entry of the year, which may be a few hundred lines or, after ten years, tens of thousands, where does that list live, and who decides how big a space to give it? Until now we have spoken of values as if they simply existed. A systems programmer cannot afford that innocence. Every value lives in a place, every place was given out by someone, and every place must one day be given back. Part III is about that cycle of giving and returning, which Rust calls ownership. It begins, as Law I demands, with the two places a running program keeps its values: the stack and the heap.

Walk down the row at Kamukunji in the morning and look at any smith's bench. On it lies exactly what today's job needs: the sheet Otieno is cutting, his snips, a chalk, a rule, the rivets for this box. The bench is small, it is right under his hands, and it is used in a strict order. When he starts a sub-job, rolling a lid, say, he lays the lid's pieces on top of the box's pieces, and when the lid is done he clears them before he returns to the box. Whatever was put down last is picked up first. At the end of the job the whole bench is swept in one movement. Now walk to the end of the row, to the storeroom where the smiths keep what does not fit on a bench: the flattened oil drums, the coil of wire, a half-built water tank for Kiprono. The storeroom holds things of any size for as long as they are needed. But you cannot simply drop a drum there. You ask the storekeeper for a space, he gives you a shelf and writes its number on a slip, and you keep the slip on your bench. When you are finished with the drum, someone must tell the storekeeper the shelf is free, or the storeroom slowly fills with things nobody wants.

That is the whole of this letter, and the rest is detail. The bench is the **stack**. The storeroom is the **heap**. The slip with the shelf number is a **pointer**.

**What the machine does.** When your program calls a function, the processor sets aside a block of memory for that call's local variables, called a *stack frame*. The machine keeps one register, `rsp` on x86-64 and `sp` on ARM, that marks the top of the stack, and making room for a frame is a single subtraction from that register. Returning from the function is a single addition. No search, no bookkeeping, no one to ask. That is why the stack is fast, and also why it is strict: frames are created and destroyed in exactly the order of calls and returns, last in, first out, like the lid on top of the box. A value on the stack lives exactly as long as the call that made it.

The heap is different. It is a large region managed by a piece of library code called the *allocator* (in a Rust program, by default, the same `malloc` and `free` your system's C library provides). When you ask for a hundred bytes, the allocator searches its records for a free run of a hundred bytes, marks it taken, and hands you its address. When you are done, you hand the address back and it marks the run free. Now and then it must ask the operating system for more memory, which is a system call and slower still. The heap's virtue is freedom: any size, decided while the program runs, kept for as long as you like, outliving the function that asked for it. Its price is the search, the bookkeeping, and above all the duty of giving it back.

Here is what that looks like for four values Kamau's program might hold:

```rust
use std::mem::{size_of, size_of_val};

fn main() {
    let pot: u64 = 12_000;                         // on the bench: 8 bytes in main's frame
    let weekly: Vec<u32> = vec![1000; 12];         // a handle on the bench, 48 bytes in the storeroom
    let name = String::from("Kamukunji");          // a handle on the bench, 9 bytes in the storeroom
    let reserve: Box<u64> = Box::new(50);          // a pointer on the bench, 8 bytes in the storeroom

    println!("pot:     {} bytes", size_of_val(&pot));
    println!("weekly:  handle {} bytes, contents {} bytes", size_of_val(&weekly), size_of_val(weekly.as_slice()));
    println!("name:    handle {} bytes, contents {} bytes", size_of_val(&name), name.len());
    println!("reserve: handle {} bytes, contents {} bytes", size_of::<Box<u64>>(), size_of_val(&*reserve));
}
```

On a 64-bit machine it prints:

```text
pot:     8 bytes
weekly:  handle 24 bytes, contents 48 bytes
name:    handle 24 bytes, contents 9 bytes
reserve: handle 8 bytes, contents 8 bytes
```

And here is the picture to keep in your mind's eye for the rest of the book:

```text
 THE BENCH (stack: main's frame)               THE STOREROOM (heap)
 +------------------------------+
 | pot          12000           |
 +------------------------------+
 | weekly  ptr  ------------------------->  [1000][1000][1000] ... [1000]   12 x 4 = 48 bytes
 |         len  12              |
 |         cap  12              |
 +------------------------------+
 | name    ptr  ------------------------->  K a m u k u n j i                9 bytes
 |         len  9               |
 |         cap  9               |
 +------------------------------+
 | reserve ptr  ------------------------->  [ 50 ]                           8 bytes
 +------------------------------+
```

A `Vec<T>` is not the list. It is a slip with three numbers on it: where the shelf is (a pointer), how many items are on it now (the length), and how many it can hold before the storekeeper must find a bigger shelf (the capacity). Three machine words, twenty-four bytes, always, whether the list holds twelve contributions or twelve million. A `String` is the same three words pointing at bytes of UTF-8 (Letter 6). A `Box<T>` is the simplest of all: one pointer to one `T` in the storeroom. (Rust does not promise the *order* of the three words inside a `Vec`; it promises only that they are there.)

When `weekly` must grow past its capacity, `push` asks the allocator for a larger shelf, copies the items across, and gives the old shelf back. The slip on the bench is updated; the slip's size never changes. This is the secret of how a value of fixed size, which the stack demands, can stand for a thing of any size, which the program needs. The bench holds the fixed-size slip; the storeroom holds the growing goods.

**C, Go and Rust.** Each language answers the question "who decides where a value lives?" differently, and the differences teach.

In C you decide, by hand, every time:

```c
#include <stdlib.h>

int main(void) {
    unsigned long pot = 12000;                              /* on the stack */
    unsigned *weekly = malloc(12 * sizeof *weekly);         /* on the heap  */
    if (weekly == NULL) return 1;
    for (int i = 0; i < 12; i++) weekly[i] = 1000;
    free(weekly);              /* and you, only you, must remember this */
    return 0;
}
```

In Go the *compiler* decides. You write `pot := uint64(12000)` and return `&pot` from a function, and Go's escape analysis notices that the address outlives the call and quietly places `pot` on the heap instead; `go build -gcflags=-m` will print `moved to heap: pot` so you can see the decision being made. A garbage collector later frees what nobody points to. You never write `free`, and you never quite know where anything lives.

Rust sits between them, and the position is deliberate. Placement is *explicit*: a plain `let` puts the value in the frame; `Box`, `Vec` and `String` put their contents in the storeroom, and you can see which by reading the type. But freeing is *automatic and exact*: when the owner of a `Vec` goes out of scope, the compiler inserts the call that returns its shelf, at that point and no other. You saw nothing in the program above that frees `weekly`, `name` or `reserve`, and yet each is freed at the closing brace of `main`, in an order Letter 18 will make precise. Ritchie's C gave you the whole truth and the whole burden; Go took the burden and some of the truth; Rust tries to give you the whole truth and carry the burden for you.

**Why it matters for the chama.** Kamau's program will keep the year's entries in a `Vec<Entry>`. Each `Entry`, as Letter 20 will define it, is eight bytes in memory (the sixteen-byte record of Letter 12 is the form on disk, with its timestamp), so a year of the chama, twelve contributions and one payout a week, about seven hundred entries before any fines or loans, is under six kilobytes in the storeroom and twenty-four bytes on the bench. Functions can pass that list around by moving or lending the twenty-four-byte slip, never the goods, which is what the next three letters are about.

Now let me draw the isomorphism out properly, because it is closer than it first appears. The smith's bench and the processor's stack obey the same three laws. First, *proximity*: the bench is within arm's reach and the stack is almost always in the processor's fastest cache, because it is small and used constantly; both are fast because they are near. Second, *nesting*: a smith who interrupts the box to roll a lid stacks the lid's work on top and finishes it first, exactly as a called function's frame sits on its caller's and must return before the caller resumes; neither bench nor stack can clear something from the middle. Third, *fixed footprint*: nothing goes on a bench that does not fit on a bench, and nothing goes in a stack frame whose size the compiler cannot know in advance, which is why a list of unknown length must live elsewhere and be represented on the bench by a slip. The storeroom, for its part, obeys the laws of the heap: anything of any size, kept as long as needed, found by a number on a slip, and costing a conversation with the storekeeper both coming and going. A row of smiths that tried to keep drums on their benches would have no room to work; a row that sent every rivet to the storeroom would spend its day walking. The craft is in knowing which is which, and that knowledge was never peculiar to computers.

**A practitioner's secret.** The bench is smaller than beginners think. A program's main thread typically gets a stack of a few megabytes (8 MiB is a common default on Linux, which you can check with `ulimit -s`), and threads spawned by Rust's standard library currently get 2 MiB unless you ask for more. Write `let big = [0u8; 10_000_000];` in a function and your program will die with `thread 'main' has overflowed its stack`. Write `let big = vec![0u8; 10_000_000];` and it runs, because the ten million bytes go to the storeroom and only twenty-four go on the bench. Beware the halfway house, `Box::new([0u8; 10_000_000])`: in a debug build the array may be built on the bench first and only then carried to the storeroom, overflowing on the way. When the goods are big, use `vec!` (and `into_boxed_slice()` if you want a `Box<[u8]>`). The second half of the secret: every trip to the storeroom costs something, so when you know a list's size in advance, say so. `Vec::with_capacity(12)` asks the storekeeper once for a shelf for twelve, instead of letting `push` grow the shelf several times. Do not take my word for how much that saves on your machine; Letter 46 will teach you to measure it.

```rust-exercise
//! task: Kamau keeps the week's twelve contributions in a `Vec<u32>`, the chama's name in a `String`, and the reserve in a `Box<u64>`. For each, print the bytes of the handle on the bench and the bytes of the contents in the storeroom. The starter measures the handle twice and calls it the contents. Fix the three contents measurements.
//! expect: weekly: handle 24, contents 48
//! expect: name: handle 24, contents 23
//! expect: reserve: handle 8, contents 8
//! hint: `size_of_val(&weekly)` measures the slip. To measure the goods, measure the slice the slip points to (`weekly.as_slice()`), the string's byte length (`name.len()`), and the value inside the box (`&*reserve`).
use std::mem::size_of_val;

fn main() {
    let weekly: Vec<u32> = vec![1000; 12];
    let name = String::from("Kamukunji Smiths' Chama");
    let reserve: Box<u64> = Box::new(50);

    println!("weekly: handle {}, contents {}", size_of_val(&weekly), size_of_val(&weekly));
    println!("name: handle {}, contents {}", size_of_val(&name), size_of_val(&name));
    println!("reserve: handle {}, contents {}", size_of_val(&reserve), size_of_val(&reserve) * 2);
}
```

```rust-solution
use std::mem::size_of_val;

fn main() {
    let weekly: Vec<u32> = vec![1000; 12];
    let name = String::from("Kamukunji Smiths' Chama");
    let reserve: Box<u64> = Box::new(50);

    println!("weekly: handle {}, contents {}", size_of_val(&weekly), size_of_val(weekly.as_slice()));
    println!("name: handle {}, contents {}", size_of_val(&name), name.len());
    println!("reserve: handle {}, contents {}", size_of_val(&reserve), size_of_val(&*reserve));
}
```

Consider, before you close this letter, how much is contained in that twenty-four-byte slip. It does not grow when the chama grows. It does not care whether it points to twelve shillings or twelve million. It can be handed from function to function in a few machine instructions while the goods sit still on their shelf. The whole of modern computing, every database and every phone, rests on this simple division between the small thing near at hand that knows where to look and the large thing far away that is looked for. The smiths of Kamukunji arrived at the same division with benches and a storeroom, because the problem, limited room within reach and unlimited need beyond it, was the same problem. It was waiting there for both of them.

### Letter 14: On Pointers in C and the Borrowed Key

Dear Reader,

The last letter ended with a slip of paper: a shelf number on the bench that tells you where the goods lie in the storeroom. That slip, the pointer, is the most powerful idea in systems programming and the most dangerous. Every serious failure of memory that has ever crashed a program or let an attacker in has the same shape: a slip that still says "shelf 14" after shelf 14 has been emptied, or given to somebody else. Before we can appreciate what Rust does, we must stand where Ritchie stood and look at the pointer bare, as C hands it to you.

Chebet makes padlocks, and she will be our guide, because a pointer is a key. Picture the row's storeroom fitted with lockers, each with one of Chebet's padlocks. The storekeeper assigns a locker to a smith and gives him its key. The key does not hold the goods; it tells you which locker to open, and it opens it. Now imagine three rules for keys, one for each of the three languages, and you will understand this whole letter.

**The C rule: cut as many copies as you like, and keep no record.** In C a pointer is an address, a number, and numbers copy freely. You can store it in two variables, pass it to ten functions, write it into a struct and forget it is there. Nothing in the language records who holds a copy. Here is the oldest mistake, a function that returns the key to a locker on its own bench:

```c
#include <stdio.h>

unsigned *latest_balance(void) {
    unsigned bal = 12000;
    return &bal;          /* the address of a place on a bench about to be swept */
}

int main(void) {
    unsigned *p = latest_balance();
    printf("%u\n", *p);   /* undefined behaviour */
    return 0;
}
```

`bal` lives in the frame of `latest_balance`. When the function returns, the frame is swept (Letter 13: one addition to the stack pointer), and the next function call will lay its own work on the same spot. The pointer still holds the address. A modern compiler will warn you, if you ask it for warnings; clang says `address of stack memory associated with local variable 'bal' returned`. But it compiles, and on my machine it even printed `12000`, which is the cruellest outcome, because it teaches you the program works. "Undefined behaviour" is the C standard's way of saying that the language promises nothing: it may print 12000 today, garbage tomorrow, and crash on the treasurer's phone during the Sunday meeting.

The heap has its own versions of the same mistake:

```c
#include <stdlib.h>
#include <string.h>

int main(void) {
    char *name = malloc(8);
    if (name == NULL) return 1;
    strcpy(name, "Chebet");
    char *alias = name;    /* a second key cut, and no record kept   */
    free(name);            /* the locker is handed back              */
    alias[0] = 'X';        /* use after free: opens someone else's locker */
    free(alias);           /* double free: the storekeeper's records are now corrupt */
    return 0;
}
```

After `free(name)`, the allocator may give those eight bytes to the very next `malloc`, perhaps for a member's balance or a buffer holding a password. `alias[0] = 'X'` then writes into somebody else's goods. `free(alias)` hands back a locker that was already handed back, and the allocator's own records, which often live right beside the memory they describe, are corrupted. Both are undefined behaviour, and both have been, for decades, the doorway through which attackers walk into systems. C is not foolish for allowing this. Ritchie's language was written to build an operating system on small machines, where every check costs, and it trusts the programmer completely. The trouble is that programmers are human, and programs grow beyond what any one human holds in mind.

**The Go rule: a watchman who never reassigns a locker while any key is out.** Go lets you write the C function above and get a correct program:

```go
func latestBalance() *uint32 {
	bal := uint32(12000)
	return &bal // fine in Go: bal escapes to the heap, and the collector frees it later
}
```

Escape analysis (Letter 13) moves `bal` to the heap because its address leaves the function. And Go has no `free` at all. A garbage collector, running alongside your program, periodically finds every pointer that is still reachable and frees only memory that nothing points to. It is a watchman who walks the row checking every smith's pockets for keys before reassigning any locker. You cannot dangle a pointer or free twice. The price is the watchman's walk: memory and processor time spent on collection, and the fact that you never know exactly when a locker will be freed. For a great many programs, including servers, that price is worth paying, and Go is an honest bargain.

**The Rust rule: every key is lent from an owner, and must come home before the locker is given up.** Rust keeps C's model (no watchman, freeing at a known point) and adds a ledger of keys that the *compiler* keeps while it compiles. Try the C function in Rust:

```rust
// does not compile
fn latest_balance() -> &u32 {
    let bal = 12000;
    &bal
}
```

```text
error[E0106]: missing lifetime specifier
 --> src/main.rs:2:24
  |
2 | fn latest_balance() -> &u32 {
  |                        ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from
```

Read that `help` line twice, because it is the whole argument in one sentence: you are returning a key, and there is no locker it could be the key to. The compiler goes on to suggest what you almost certainly meant: `instead, you are more likely to want to return an owned value`. Give the caller the thing itself, not a key to a place that is about to vanish:

```rust
fn latest_balance() -> u32 {
    let bal = 12000;
    bal
}

fn main() {
    println!("{}", latest_balance());
}
```

When the function takes a borrowed input, the error changes its words but not its meaning:

```rust
// does not compile
fn greeting(name: &str) -> &str {
    let line = format!("Karibu, {}!", name);
    &line
}
```

```text
error[E0515]: cannot return reference to local variable `line`
 --> src/main.rs:4:5
  |
4 |     &line
  |     ^^^^^ returns a reference to data owned by the current function
```

And the heap mistakes are refused just as firmly. Try to give up a locker while a key is out:

```rust
// does not compile
fn main() {
    let name = String::from("Chebet");
    let key = &name;
    drop(name);            // hand the locker back...
    println!("{}", key);   // ...while a key is still in use
}
```

```text
error[E0505]: cannot move out of `name` because it is borrowed
```

There is no double free to show, because there is no `free` to call twice: the one owner frees once, at the end of its scope, and the compiler writes that call for you.

Let me set the three side by side, because the comparison is the lesson:

```text
                    C                     Go                      Rust
who frees?          you, by hand          the collector, later    the owner, at end of scope
when is it known?   when you remember     when the collector runs at compile time
dangling pointer?   possible              impossible              refused by the compiler
double free?        possible              impossible              impossible (one owner)
run-time cost       none                  the collector's work    none
```

Rust is not the first to want the right-hand column's safety; Go has it. Nor the first to want its cost; C has that. It is the best-known language to have both, and it pays for them at compile time, with the compiler's ledger of keys, which you will feel as the borrow checker's refusals.

**What the machine does.** It matters to know that a Rust reference, `&u32` or `&String`, is at run time *exactly* a C pointer: one machine word holding an address, no hidden count, no tag. (A reference to a slice or a `str` is two words, address and length, but still no bookkeeping.) The ledger of who borrowed what exists only inside the compiler and vanishes from the finished program. This is what people mean when they say Rust's safety is "zero-cost": not that safety is free to *write*, but that it is free to *run*.

Now the isomorphism, in full. In the storeroom of lockers, a key has three possible regimes. Under the first, keys are cut by anyone, at any time, and nobody writes down who holds one; a smith who gives up his locker may still have a copy in his apron, and when the storekeeper assigns that locker to Nyambura, the old key opens Nyambura's frying pans. That is C, and the two famous bugs are exactly the two things a stray key can do: open a locker that now belongs to someone else (use after free), and "give back" a locker already given back, so that the storekeeper's book shows it free twice and he assigns it to two smiths at once (double free). Under the second regime, a watchman walks the row each evening and reassigns only the lockers for which no key exists anywhere; that is Go's collector, and it is safe because it checks, and costly because it walks. Under the third, every key is *lent* by the locker's holder and entered in a lending book, and the rule of the book is absolute: the locker cannot be given up, sold or emptied while any key lent from it is still out, and no key may be lent for longer than the locker will exist. That is Rust, and its lending book is checked once, before the row opens for business, by a clerk who reads every planned loan of every key. The structure is identical in steel and in silicon because the problem is identical: a key is a claim on a place, and a claim on a place that has changed hands is worse than no claim at all.

**A practitioner's secret.** Two, one for each side of the treaty. In C, never trust your eyes to find these bugs; build your tests with AddressSanitizer (`cc -fsanitize=address -g`), which makes use-after-free and double free stop the program with a report naming the line that freed and the line that used. Every serious C shop does this, and it is the nearest C comes to Rust's ledger. In Rust, when the compiler refuses a function that returns a reference, the cure is almost always the one it suggests: return the owned value. Beginners fear this is expensive, because they imagine the whole string being copied. It is not. Returning a `String` moves its three-word slip, twenty-four bytes, out of the function's frame and into the caller's; the letters themselves never move from their shelf. The next letter is about exactly that kind of move.

```rust-exercise
//! task: Chebet's order system greets each smith whose padlock order is ready. The `greeting` function builds its line in a local `String` and tries to hand back a key (`&str`) to it, a key to a locker about to be emptied, and the compiler refuses. Make `greeting` return the owned `String` instead, so the program prints the three greetings.
//! expect: Karibu, Chebet! Your padlock order is ready.
//! expect: Karibu, Otieno! Your padlock order is ready.
//! expect: Karibu, Mwangi! Your padlock order is ready.
//! hint: Change the return type to `String` and return `line` itself, not `&line`. Returning a String moves its 24-byte handle; the letters stay where they are.
fn greeting(name: &str) -> &str {
    let line = format!("Karibu, {}! Your padlock order is ready.", name);
    &line
}

fn main() {
    for name in ["Chebet", "Otieno", "Mwangi"] {
        println!("{}", greeting(name));
    }
}
```

```rust-solution
fn greeting(name: &str) -> String {
    let line = format!("Karibu, {}! Your padlock order is ready.", name);
    line
}

fn main() {
    for name in ["Chebet", "Otieno", "Mwangi"] {
        println!("{}", greeting(name));
    }
}
```

I find it moving that the cure for half a century of crashed machines and broken locks was not a cleverer programmer but a better book of keys. Ritchie gave us the key in its pure form, a number that opens a place, and with it the freedom to build an operating system. The collectors gave us a watchman. Rust gave us the lending book, checked before the first lock is ever turned. Each was an honest answer to the same question about places and claims on them, the question every storeroom, every land registry, every padlock in Chebet's tray has had to answer. The answer was always there to be found, and it is a quiet joy to find that it can be enforced by arithmetic.

### Letter 15: On Moves, Copies and the Passed Hammer

Dear Reader,

At the end of the last letter I promised that returning a `String` from a function moves only its slip, and that the letters stay on their shelf. That promise rests on an idea so simple that C never named it and so important that Rust built its whole house on it: the *move*. This letter is about what happens when you write `let b = a;`, which in most languages is the least interesting line in the program, and in Rust is one of the most.

Begin with the machine, as always. When you assign one variable to another, or pass a value to a function, or return one, the processor copies bits. There is no other operation available to it. For a `u32` it copies four bytes; for a `Vec<String>` it copies the twenty-four bytes of the slip (pointer, length, capacity). It does *not* follow the pointer and copy the goods, because copying bits is all it knows how to do. The question every language must answer is: after those bits are copied, who owns the goods?

**C answers: both of you, and good luck.** Here is a ledger struct with a heap array inside, copied by plain assignment:

```c
#include <stdlib.h>

struct ledger { unsigned *amounts; size_t len; };

int main(void) {
    struct ledger a = { malloc(12 * sizeof(unsigned)), 12 };
    if (a.amounts == NULL) return 1;
    struct ledger b = a;   /* the bits are copied: two handles, one array */
    free(a.amounts);
    free(b.amounts);       /* double free: undefined behaviour */
    return 0;
}
```

After `b = a`, two structs hold the same address. Each believes it is responsible for the array. C has no way to say which one is, so the discipline lives in comments and in programmers' heads, and Letter 14 showed you what happens when it slips.

**Go answers: both of you, and the collector will sort it out.** Go has no double free, but the sharing is still there, and it surprises people:

```go
package main

import "fmt"

func main() {
	a := []uint32{1000, 1000, 1000}
	b := a // copies the slice header; both share one array
	b[0] = 0
	fmt.Println(a[0]) // prints 0
}
```

Kamau changes his copy and Achieng's changes too. The collector prevents the crash; it does not prevent the confusion.

**Rust answers: you, and only you, and the old name is dead.** When you assign a value that owns something, Rust copies the bits exactly as C would, and then the compiler marks the source as *moved*. It may not be used again; it will not be freed at the end of its scope, because it no longer owns anything. One owner before, one owner after, and the goods never moved at all:

```rust
// does not compile
fn main() {
    let members = vec![String::from("Achieng"), String::from("Kamau")];
    let roster = members;
    println!("{} members", members.len());
    println!("{}", roster.len());
}
```

```text
error[E0382]: borrow of moved value: `members`
 --> src/main.rs:5:28
  |
3 |     let members = vec![String::from("Achieng"), String::from("Kamau")];
  |         ------- move occurs because `members` has type `Vec<String>`, which does not implement the `Copy` trait
4 |     let roster = members;
  |                  ------- value moved here
5 |     println!("{} members", members.len());
  |                            ^^^^^^^ value borrowed here after move
```

Read the error as a sentence; Rust's compiler writes good prose. "Move occurs because `members` has type `Vec<String>`, which does not implement the `Copy` trait." Line 4 moved it. Line 5 used it after. (The line numbers count the `// does not compile` comment as line 1.) The machine-level picture is this:

```text
 before  let roster = members;            after
 +------------------+                     +------------------+
 | members  ptr ----+--> [Achieng][Kamau] | members  (moved) |   no longer usable, not freed
 |          len 2   |         ^           +------------------+
 |          cap 2   |         |           | roster   ptr ----+--> [Achieng][Kamau]
 +------------------+         |           |          len 2   |
                       the goods never    |          cap 2   |
                       move               +------------------+
```

Passing to a function is the same act. If `announce` takes `Vec<String>`, calling `announce(members)` moves the slip into `announce`'s frame; when `announce` returns, its parameter goes out of scope and the list is freed *there*. The caller has given it away. That is often exactly right: a function that consumes a list, writes it to disk and is done with it should own it. When it is not right, there are three honest alternatives, and choosing among them is the daily craft of Rust:

1. **Lend instead of give.** Make the function take `&[String]` (or `&Vec<String>`) and call it with `&members`. The next letter is entirely about this.
2. **Give and take back.** The function returns the value when it is done, `fn announce(m: Vec<String>) -> Vec<String>`. Legal, occasionally useful, usually clumsy.
3. **Make a second one.** Call `members.clone()`, which walks the list, asks the storeroom for new shelves, and copies every string. Now there really are two lists, each with its own owner.

**Copy and Clone.** Not every type moves. For a `u32`, or a `bool`, or the `Entry` we shall define in Letter 20, copying the bits *is* a complete copy: there is no pointer inside, nothing on a shelf, no one to free anything. For such types Rust implements the `Copy` trait, and assignment leaves both names usable:

```rust
#[derive(Clone, Copy, Debug)]
struct Fine { week: u16, member: u8, amount: u32 }

fn main() {
    let late = Fine { week: 2, member: 3, amount: 50 };
    let recorded = late;               // a copy: the same eight bytes, twice
    println!("{:?}", late);            // still fine to use
    println!("{:?}", recorded);
}
```

A type may be `Copy` only if every part of it is `Copy`; you cannot derive `Copy` for a struct holding a `String`, and the compiler will tell you so. `Clone`, by contrast, is the explicit, possibly expensive duplicate, and Rust makes you *write* it. That small piece of syntax is a design decision with large consequences: in Rust, an expensive copy always appears in the source as `.clone()`, so you can search for every one of them. In C++ the same deep copy can happen silently inside an innocent `=`. Law II and Law VII meet here: the cost is visible, so it must justify itself.

The isomorphism is one Wekesa would recognise without a word of explanation. He owns one heavy flattening hammer, the kind that turns a cut oil drum into sheet. When Mutua needs it for a wheelbarrow tray, Wekesa passes it to him, and at that moment Wekesa's hand is empty. Nobody at Kamukunji thinks this needs saying, and yet it contains the whole of move semantics: one hammer; the passing transfers it whole; the giver can no longer strike with it; the hammer did not change, only the hand that holds it. Compare a measurement. When Wekesa reads "sixty centimetres" off his rule and calls it to Mutua, both of them now have sixty centimetres, at no cost, and neither has less. That is `Copy`: small, self-contained knowledge that duplicates by being spoken. And if both smiths truly need to flatten at once, Baraka can forge a second hammer at his bench: possible, but it takes steel and an afternoon, and nobody does it by accident. That is `Clone`. C's world is the one where Wekesa passes Mutua a *drawing* of the hammer, and both then believe they own the hammer, and both, one day, try to sell it. The structure is the same in steel as in memory because the thing being reasoned about is the same: whether a possession is one thing in one hand, or information that may be had by many.

**Build: the hammer rota.** Here is a small piece of the chama's software that uses all three at once, in the right places. Wekesa, Mutua, Kiprono and Mwangi share the flattening hammer; the rota is a list of names that is lent to the function that prints it, and each week's entry is a `Copy` record that can be freely duplicated:

```rust
fn announce(rota: &[String]) {
    println!("Hammer rota: {}", rota.join(" -> "));
}

fn main() {
    let rota: Vec<String> = ["Wekesa", "Mutua", "Kiprono", "Mwangi"]
        .iter()
        .map(|s| s.to_string())
        .collect();

    announce(&rota);                       // lent, not given
    let backup = rota.clone();             // a deliberate second hammer
    let archived = rota;                   // moved: `rota` is now dead
    println!("{} smiths on the rota, {} on the backup", archived.len(), backup.len());
}
```

**A practitioner's secret.** When you find yourself typing `.clone()` to make a borrow-checker error go away, stop and ask who *should* own the thing. Most clones written to silence the compiler are a sign that a function should have taken a reference, or that a value should have been moved instead of kept. Clones are not sins (copying twelve names is nothing) but a clone inside a loop over the year's entries is a storeroom trip per entry. The other half of the secret is the opposite: derive `Copy` (and `Clone`, which `Copy` requires) for small, plain records with no owned contents, like our `Entry`. It removes a whole class of pointless move errors and costs nothing, because copying eight bytes is what the machine was going to do anyway. Do not derive it for big arrays you pass around often, though: a `[u8; 4096]` that is `Copy` gets silently copied, four thousand bytes at a time, every time you pass it.

```rust-exercise
//! task: Wekesa, Mutua, Kiprono and Mwangi share one flattening hammer. `announce` takes the rota by value, so calling it moves the list away, and `main` cannot count the smiths afterwards. Lend the rota to `announce` instead of giving it, so both lines print.
//! expect: Hammer rota: Wekesa -> Mutua -> Kiprono -> Mwangi
//! expect: 4 smiths share one hammer
//! hint: Make `announce` take `&[String]` and call it with `&rota`. A lent list comes back to its owner when the function returns.
fn announce(rota: Vec<String>) {
    println!("Hammer rota: {}", rota.join(" -> "));
}

fn main() {
    let rota: Vec<String> = ["Wekesa", "Mutua", "Kiprono", "Mwangi"]
        .iter()
        .map(|s| s.to_string())
        .collect();
    announce(rota);
    println!("{} smiths share one hammer", rota.len());
}
```

```rust-solution
fn announce(rota: &[String]) {
    println!("Hammer rota: {}", rota.join(" -> "));
}

fn main() {
    let rota: Vec<String> = ["Wekesa", "Mutua", "Kiprono", "Mwangi"]
        .iter()
        .map(|s| s.to_string())
        .collect();
    announce(&rota);
    println!("{} smiths share one hammer", rota.len());
}
```

There is a strange beauty in a language that takes the most ordinary act in programming, `let b = a`, and finds a moral question in it. Who holds this now? The answer Rust gives is the answer the hammer gives: one hand at a time, the passing is total, and what is merely known may be known by all. That rule was not invented in a laboratory. It was always true of hammers, and of cattle, and of land, and of the pot that passes round the chama every week from one member to the next and is never in two hands at once. Rust simply noticed that bytes on a shelf obey it too.

### Letter 16: On Borrowing and the Lent Chisel

Dear Reader,

Moving is honest, but a program that could only move would be exhausting. Every function that wanted to *look* at the chama's balances would have to take them and hand them back, as if Kamau had to give away his ledger book each time a member asked to see a page. In the last two letters we met the alternative, the borrow, written `&`. Now we must look at it properly, because the rule that governs borrowing is the single most important rule in Rust, and it is not a rule about memory at all. It is a rule about *change*.

There are two kinds of borrow:

- `&T`, a **shared reference**. You may read through it. Any number may exist at once.
- `&mut T`, an **exclusive reference**. You may read and change through it. While it exists, no other reference of either kind to the same thing may be used, and not even the owner may touch it.

People summarise this as "many readers or one writer", and the precise name for it is *aliasing XOR mutation*: a piece of memory may be reachable by many names, or it may be changed, but not both at the same moment. Here are both kinds at work on the chama's balance sheet, with the function signatures telling the truth about what each function does:

```rust
fn credit(paid: &mut [u64; 12], member: u8, amount: u64) {
    paid[(member - 1) as usize] += amount;
}

fn total(paid: &[u64; 12]) -> u64 {
    paid.iter().sum()
}

fn main() {
    let mut paid = [0u64; 12];
    for member in 1..=12 {
        credit(&mut paid, member, 1000);   // one writer at a time
    }
    let a = &paid;                         // many readers at once
    let b = &paid;
    println!("total {} = total {}", total(a), total(b));
}
```

A reader of `credit`'s signature knows, without reading its body, that it may change the balances; a reader of `total`'s knows it cannot. In C both would take `unsigned long *` and you would read the body, or the comments, or trust. (C's `const` helps, but it is a promise the callee makes and may cast away, not a guarantee the language enforces.)

**What the machine does.** Nothing at all, and that is the point. At run time `&paid` and `&mut paid` are the same thing: one address in a register. No lock is taken, no counter incremented. The rule is enforced entirely by the compiler, before the program exists. In fact the rule makes programs *faster*, because when the compiler knows that nobody else can see what a `&mut` points to, it may keep values in registers instead of reloading them from memory after every write. Rust passes exactly this knowledge on to LLVM, which C compilers can rarely assume (C's `restrict` keyword exists to ask for it by hand).

**Why the rule? Two disasters it prevents.** The first is the one every C and C++ programmer has met under some name. Suppose, while walking down the list of balances, you add to the list:

```rust
// does not compile
fn main() {
    let mut paid = vec![1000u64, 2000, 3000];
    for p in &paid {
        if *p > 1500 {
            paid.push(0);
        }
    }
}
```

```text
error[E0502]: cannot borrow `paid` as mutable because it is also borrowed as immutable
 --> src/main.rs:6:13
  |
4 |     for p in &paid {
  |              -----
  |              |
  |              immutable borrow occurs here
  |              immutable borrow later used here
5 |         if *p > 1500 {
6 |             paid.push(0);
  |             ^^^^^^^^^^^^ mutable borrow occurs here
```

Why should this be an error? Letter 13 told you: when a `Vec` grows past its capacity, `push` moves the goods to a bigger shelf and frees the old one. The loop is holding `p`, a pointer into the *old* shelf. After the push it points into freed memory. In C the same thing happens with `realloc`:

```c
#include <stdlib.h>

int main(void) {
    unsigned *paid = malloc(2 * sizeof *paid);
    if (paid == NULL) return 1;
    paid[0] = 1000; paid[1] = 2000;
    unsigned *first = &paid[0];
    unsigned *bigger = realloc(paid, 64 * sizeof *paid);   /* the array may move */
    if (bigger == NULL) { free(paid); return 1; }
    paid = bigger;
    *first = 0;          /* may write into freed memory: undefined behaviour */
    free(paid);
    return 0;
}
```

In C++ this is called *iterator invalidation*, and the standard library documents, operation by operation, which iterators each operation invalidates, leaving the programmer to remember. Rust's rule makes the whole category unwritable: while `p` borrows the list for reading, nobody may change the list. Law V, in its purest form.

The second disaster is the data race: two threads touching the same memory at the same time, at least one of them writing. Imagine Achieng's phone and Kamau's laptop, as two threads, each adding 1,000 to the same balance. Each reads 5,000, each adds 1,000, each writes 6,000, and a contribution has vanished. In C this is undefined behaviour, found (if you are lucky) by tools such as ThreadSanitizer; Go ships a race detector you run with `go run -race`, which finds races that actually happen during that run. In Rust, two threads holding `&mut` to the same balance is the same compile-time error as two `&mut` in one thread:

```text
error[E0499]: cannot borrow `paid` as mutable more than once at a time
```

and so safe Rust cannot express a data race at all. Letter 36 will show you threads; I tell you now so that you see the rule you are learning today is the same rule that will make them safe. One rule, two disasters, both gone.

**How long is a borrow?** Here is the fact that dissolves most fights with the borrow checker. A borrow lasts from where it is made to where it is *last used*, not to the end of the block. (Rust calls this non-lexical lifetimes.) So this is fine:

```rust
fn main() {
    let mut paid = vec![3000u64, 2000, 3000, 1000];
    let most = paid.iter().max().unwrap();
    println!("most so far: {}", most);    // last use of the shared borrow
    paid[3] += 2000;                      // so this exclusive borrow is allowed
    println!("{:?}", paid);
}
```

Swap the two middle lines and it is an error, because the shared borrow is still alive when you try to write. The fix is usually one of two moves: reorder so the reading finishes before the writing begins, or copy the small value *out* of the borrow, `let most = *paid.iter().max().unwrap();`, so that you hold a `u64` of your own and no borrow at all.

Now the isomorphism. Otieno has a cold chisel he has kept sharp for years; it cuts sheet steel for his boxes cleaner than any other on the row. It is his; he owns it. He can do two kinds of lending with it. He can call the apprentices over to *study* its edge, to see the angle of the bevel so they can grind their own: any number may gather and look at once, and while they look, nobody grinds that edge. Or he can lend it to Njeri to *cut* a run of hinge plates: then it is in one hand only, Njeri's, and Otieno himself cannot use it until it comes back; and nobody studies the edge while it is cutting, because what they would learn is an edge in the middle of changing. Those are the two borrows exactly. The study is `&`: many, read-only, and the thing must stay still. The cut is `&mut`: one, exclusive, and even the owner waits. And there is a third rule the row keeps without stating it: Otieno does not sell the chisel, or melt it down for a new one, while it is out on loan. That is Letter 14's rule that the owner may not move or drop a value while it is borrowed. The disaster the row avoids is the very disaster of the data race: an apprentice copying the bevel from a chisel that someone else is regrinding learns an angle that never existed, half the old edge and half the new. Memory written while it is read yields a value that was never true, and the craftsmen of Kamukunji guard against it with the same structure the compiler enforces, because the structure is not about chisels or bytes but about what it means to change a thing that others are relying on.

**A practitioner's secret.** When the borrow checker refuses you, look first for a borrow that lives longer than it needs to. Nine times in ten the fix is to end it sooner: copy out the small value you needed (`*`), finish the read before the write, or split the work into a read phase that collects what to change and a write phase that changes it. The tenth time, the compiler is telling you about a real bug, and you should thank it. A related trick worth keeping: when you need two exclusive references into one array, say Achieng's and Kamau's balances at once, the slice method `split_at_mut` hands you two non-overlapping `&mut` halves, and the compiler accepts it because they cannot overlap. (Letter 44 builds `split_at_mut` by hand with `unsafe`, and shows why it is sound.)

```rust-exercise
//! task: At the meeting Kamau notes the highest contribution so far, then Njeri brings her two late contributions (KSh 2000), and only then does he announce the highest-before-Njeri figure and the four balances. The starter keeps a shared borrow (`most`) alive across the write to Njeri's balance, and the compiler refuses. Make it compile and print the lines below, without moving the write.
//! expect: most paid before Njeri: 3000
//! expect: Achieng 3000
//! expect: Kamau 2000
//! expect: Otieno 3000
//! expect: Njeri 3000
//! hint: `paid.iter().max()` gives a reference into the list. Copy the number out with `*` so `most` is a plain `u64` and the borrow ends at once.
fn main() {
    let names = ["Achieng", "Kamau", "Otieno", "Njeri"];
    let mut paid: Vec<u64> = vec![3000, 2000, 3000, 1000];

    let most = paid.iter().max().unwrap();
    paid[3] += 2000; // Njeri's two late contributions

    println!("most paid before Njeri: {}", most);
    for (name, p) in names.iter().zip(&paid) {
        println!("{} {}", name, p);
    }
}
```

```rust-solution
fn main() {
    let names = ["Achieng", "Kamau", "Otieno", "Njeri"];
    let mut paid: Vec<u64> = vec![3000, 2000, 3000, 1000];

    let most = *paid.iter().max().unwrap();
    paid[3] += 2000; // Njeri's two late contributions

    println!("most paid before Njeri: {}", most);
    for (name, p) in names.iter().zip(&paid) {
        println!("{} {}", name, p);
    }
}
```

Think how much is resolved by one sentence, many readers or one writer. Iterators that point into freed memory, threads that lose a contribution between a read and a write, compilers that dare not keep a value in a register: three problems that look unrelated and turn out to be one problem, the problem of change observed while it happens. Otieno's chisel and the treasurer's balances obey the same law because change is the same thing everywhere. The rule was not imposed on the world by Rust's designers. They found it lying in the world, and made a compiler that could see it.

### Letter 17: On the Arena and the Scrap Pile

Dear Reader,

The last three letters gave you a tree-shaped world. Every value has one owner; owners can lend; borrows end. That shape fits most programs beautifully, which is why Rust can enforce it. But some data is not a tree. It is a *graph*: things that point at each other, sometimes in circles. The chama has one already. When a member borrows from the reserve, another member stands as guarantor, promising to pay if the borrower cannot. Baraka the apprentice borrows, and Kamau guarantees him. Kamau once borrowed too, and Achieng guaranteed him. If Baraka cannot pay, the treasurer looks to Kamau; if Kamau cannot, to Achieng. Worse, Otieno and Njeri, who are old friends, guarantee *each other*. That is a cycle, and the treasurer needs to see it, because two people guaranteeing each other is a promise resting on itself.

How do you hold such a thing in memory? This letter answers the question the way systems programmers have answered it for decades, with an idea so plain it is almost embarrassing, and which turns out to be the deepest thing in Part III.

**C answers with pointers, as always:**

```c
#include <stdio.h>

struct smith { const char *name; struct smith *guarantor; };

int main(void) {
    struct smith otieno = { "Otieno", NULL };
    struct smith njeri  = { "Njeri", &otieno };
    otieno.guarantor = &njeri;              /* a cycle: easy to write */
    printf("%s -> %s -> %s\n", njeri.name, njeri.guarantor->name,
           njeri.guarantor->guarantor->name);
    return 0;
}
```

Easy to write, and every danger of Letter 14 comes with it: if these structs were on the heap and Otieno left the chama and his struct were freed, Njeri's pointer would dangle, and no one would know. **Go** writes the same thing with pointers and lets the collector worry, which it does well; cycles are no problem for a tracing collector.

**Rust's first answer** is to reach for shared ownership with run-time checks, `Rc<RefCell<Smith>>`: a reference-counted pointer (`Rc`, many owners, freed when the count reaches zero) wrapping a cell that checks the borrow rules while the program runs instead of while it compiles (`RefCell`). It works:

```rust
use std::cell::RefCell;
use std::rc::Rc;

struct Smith {
    name: &'static str,
    guarantor: Option<Rc<RefCell<Smith>>>,
}

fn main() {
    let otieno = Rc::new(RefCell::new(Smith { name: "Otieno", guarantor: None }));
    let njeri = Rc::new(RefCell::new(Smith { name: "Njeri", guarantor: Some(Rc::clone(&otieno)) }));
    otieno.borrow_mut().guarantor = Some(Rc::clone(&njeri));   // the cycle
    println!("{} is held by {} owners", otieno.borrow().name, Rc::strong_count(&otieno));
    // When main ends, each still holds the other: the count never reaches zero,
    // and both are leaked. Breaking cycles needs Weak pointers.
}
```

But look at the cost. Every link is a heap allocation with a counter beside it. Every access does a run-time borrow check that can panic. The cycle leaks unless you remember to use `Weak` for one direction. The types are a mouthful, which Pike would take as a warning: when the plumbing is louder than the problem, the data structure is wrong. Rust experts reach for `Rc<RefCell<_>>` rarely. What they reach for instead is this.

**The arena.** Put all the smiths in one `Vec`. Refer to each smith not by a pointer but by its *position* in the `Vec`. Wrap the position in a small type so it cannot be confused with a shilling amount or a week number (Law V). That is all:

```rust
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Id(usize);

struct Arena<T> {
    items: Vec<T>,
}

impl<T> Arena<T> {
    fn new() -> Self {
        Arena { items: Vec::new() }
    }
    fn alloc(&mut self, item: T) -> Id {
        self.items.push(item);
        Id(self.items.len() - 1)
    }
    fn get(&self, id: Id) -> &T {
        &self.items[id.0]
    }
    fn get_mut(&mut self, id: Id) -> &mut T {
        &mut self.items[id.0]
    }
}

struct Smith {
    name: &'static str,
    guarantor: Option<Id>,
}

fn main() {
    let mut row = Arena::new();
    let achieng = row.alloc(Smith { name: "Achieng", guarantor: None });
    let kamau = row.alloc(Smith { name: "Kamau", guarantor: Some(achieng) });
    let baraka = row.alloc(Smith { name: "Baraka", guarantor: Some(kamau) });
    let otieno = row.alloc(Smith { name: "Otieno", guarantor: None });
    let njeri = row.alloc(Smith { name: "Njeri", guarantor: Some(otieno) });
    row.get_mut(otieno).guarantor = Some(njeri);   // the cycle, made with one assignment

    for start in [baraka, njeri] {
        let mut seen: Vec<Id> = Vec::new();
        let mut at = Some(start);
        let mut line = String::new();
        while let Some(id) = at {
            if seen.contains(&id) {
                line.push_str(" (a cycle)");
                break;
            }
            if !seen.is_empty() {
                line.push_str(" -> ");
            }
            line.push_str(row.get(id).name);
            seen.push(id);
            at = row.get(id).guarantor;
        }
        println!("{}", line);
    }
}
```

It prints:

```text
Baraka -> Kamau -> Achieng
Njeri -> Otieno (a cycle)
```

Notice what has happened. The arena owns every smith: one owner, one `Vec`, the tree-shaped world of the last three letters intact. The links are `Id`s, which are plain numbers, `Copy`, eight bytes, borrowing nothing. You can make cycles with a single assignment. The borrow checker has nothing to object to, because an `Id` is not a reference; it is a *claim to look something up later*, and the looking-up borrows the arena only for the moment of the lookup. When the arena goes out of scope the whole `Vec` is freed at once, cycles and all: no counts, no leaks. And a bad `Id` cannot become a dangling pointer: indexing out of bounds panics with a clear message instead of reading somebody else's memory.

**What the machine does, and why this is the deepest idea in Part III.** Here is the secret behind the curtain. The computer's memory *is* a giant array of bytes, and a pointer *is* an index into it. When C writes `njeri.guarantor->name`, the machine adds an offset to a number and loads from that position in the great array. When the arena writes `row.get(id).name`, the machine multiplies `id` by the size of a `Smith`, adds the `Vec`'s base address, and loads from that position. They are the same operation. An arena is a small, private address space, and an `Id` is an address within it, with three advantages over the real thing: it is bounds-checked, it can be made smaller than a pointer (a `u32` or even a `u8` index is often enough), and it *means the same thing tomorrow*. A pointer is only meaningful inside one run of one program; write it to disk and it is noise. An index can be stored, sent, and read back.

You have seen this already, without the name. The sixteen-byte record of Letter 12 does not store a pointer to Otieno. It stores byte `3`, Otieno's member id, an index into the chama's register of twelve. The paper ledger does the same: Kamau writes "3" in the member column when he is pressed for space, and everyone knows who that is. Databases do it with primary keys; game engines with entity ids; compilers with node numbers in their syntax trees; operating systems with file descriptors and process ids, small integers that index tables inside the kernel. Wherever data must outlive a single program or cross a boundary, the index replaces the pointer. It is the systems programmer's pointer.

The isomorphism is lying in the open at Kamukunji, between the sheds. The scrap pile, the drums and car panels and bed frames waiting to become pots and boxes, is useless as a heap; you cannot ask the pile for "the panel Otieno wanted". So pieces worth keeping are chalked with a number and stood in order along the wall, and the order sheet for a water tank says "join piece 14 to piece 9, brace with 22." No piece holds another physically. No piece is welded to its future partner while it waits. The link between two pieces is a number written on a sheet, and the sheet can be copied, carried to another shed, read aloud over the phone; pieces can reference each other in circles ("14 joins 9, 9 joins 22, 22 joins 14" is a perfectly good triangle) without any tangle of wire. The pile is the arena; the chalked numbers are the `Id`s; the order sheet is the graph. And the whole pile is cleared at once when the yard is cleaned, just as the arena drops all its items together. A smith did not need a theory of memory to arrive at this; he needed only a lot of heavy things that refer to each other, and the good sense not to tie them together with string.

**A practitioner's secret.** The arena's one weakness is the old bug of Letter 14 in a new coat. If you *remove* items from an arena and reuse their slots, an old `Id` may now point at a new occupant: the panel chalked 14 was used for a gate last week, and today a different panel stands at 14, so the order sheet silently joins the wrong steel. This is memory-*safe* (no undefined behaviour, the slot holds a real `Smith`) but it is still wrong. There are two standard cures. The simplest is the one in this letter: never remove; let the arena live as long as the job and free everything together, which suits a day's ledger, a parse, a compile. The other is the *generational index*: store a counter in each slot that increases every time the slot is reused, and make the `Id` carry both the index and the generation it expects, `struct Id { index: u32, generation: u32 }`; a lookup with a stale generation returns `None` instead of the wrong smith. You can write it yourself in a few dozen lines when you need it; there are crates that do it, but Pike's proverb applies: "A little copying is better than a little dependency."

```rust-exercise
//! task: The treasurer wants to see who stands behind Auma's loan. Auma is guaranteed by Baraka, Baraka by Kamau, Kamau by Achieng, and Achieng by nobody. The arena and its links are built for you; `chain` only records the first smith. Make `chain` follow the guarantor links to the end and return every name in order.
//! expect: Auma -> Baraka -> Kamau -> Achieng
//! expect: chain length 4
//! hint: Keep a variable `at: Option<Id>` starting at `Some(start)`. Loop with `while let Some(id) = at`, push the name, and set `at` to that smith's guarantor.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Id(usize);

struct Smith {
    name: &'static str,
    guarantor: Option<Id>,
}

struct Arena {
    items: Vec<Smith>,
}

impl Arena {
    fn alloc(&mut self, s: Smith) -> Id {
        self.items.push(s);
        Id(self.items.len() - 1)
    }
    fn get(&self, id: Id) -> &Smith {
        &self.items[id.0]
    }
}

fn chain(row: &Arena, start: Id) -> Vec<&'static str> {
    let mut names = Vec::new();
    names.push(row.get(start).name);
    names
}

fn main() {
    let mut row = Arena { items: Vec::new() };
    let achieng = row.alloc(Smith { name: "Achieng", guarantor: None });
    let kamau = row.alloc(Smith { name: "Kamau", guarantor: Some(achieng) });
    let baraka = row.alloc(Smith { name: "Baraka", guarantor: Some(kamau) });
    let auma = row.alloc(Smith { name: "Auma", guarantor: Some(baraka) });

    let names = chain(&row, auma);
    println!("{}", names.join(" -> "));
    println!("chain length {}", names.len());
}
```

```rust-solution
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Id(usize);

struct Smith {
    name: &'static str,
    guarantor: Option<Id>,
}

struct Arena {
    items: Vec<Smith>,
}

impl Arena {
    fn alloc(&mut self, s: Smith) -> Id {
        self.items.push(s);
        Id(self.items.len() - 1)
    }
    fn get(&self, id: Id) -> &Smith {
        &self.items[id.0]
    }
}

fn chain(row: &Arena, start: Id) -> Vec<&'static str> {
    let mut names = Vec::new();
    let mut at = Some(start);
    while let Some(id) = at {
        names.push(row.get(id).name);
        at = row.get(id).guarantor;
    }
    names
}

fn main() {
    let mut row = Arena { items: Vec::new() };
    let achieng = row.alloc(Smith { name: "Achieng", guarantor: None });
    let kamau = row.alloc(Smith { name: "Kamau", guarantor: Some(achieng) });
    let baraka = row.alloc(Smith { name: "Baraka", guarantor: Some(kamau) });
    let auma = row.alloc(Smith { name: "Auma", guarantor: Some(baraka) });

    let names = chain(&row, auma);
    println!("{}", names.join(" -> "));
    println!("chain length {}", names.len());
}
```

It is a lovely thing to discover that the pointer, the most feared tool in Ritchie's kit, was an index all along, and that the cure for its dangers is to remember this. Memory is a row of numbered places; a pointer is a number; an arena is a smaller row whose numbers we control. The smiths' wall of chalked scrap, the chama's member ids, the kernel's table of open files and the database's primary keys are all one idea, found again and again by people who had many things that needed to refer to one another. When you have learned to see it, you will find it everywhere, as patient and as simple as numbers on a wall.

### Letter 18: On Drop and the Banking of the Fire

Dear Reader,

Every letter in this Part has had a silent partner. In Letter 13 I said the `Vec` is freed "at the closing brace". In Letter 14 I said the owner frees once, "at the end of its scope". In Letter 15 a moved-from variable is "not freed". All this freeing happens without a line of code from you, and it is time to look at the mechanism directly, because it does far more than free memory. It is the most practical gift Rust gives a systems programmer: a guarantee that *the closing action always happens, exactly once, at a place you can point to*.

**The problem.** A program that touches the world acquires things that must be given back. Memory from the allocator. A file from the operating system, which allows each process only so many open at once. A lock that other threads are waiting for. A database transaction that must be either committed or rolled back. A network connection with a server at the other end holding resources for you. The acquiring is easy; you do it at the start, when you need the thing. The giving back is hard, because a function can be left in many ways: the normal end, an early `return`, an error halfway, a panic. Each exit must give back everything acquired so far, and nothing more.

**C's answer is discipline,** and the idiom C programmers settled on is the cleanup ladder, with `goto`, as you will find all through the Linux kernel:

```c
#include <stdio.h>
#include <stdlib.h>

int count_lines(const char *path) {
    int lines = -1;
    FILE *f = fopen(path, "r");
    if (f == NULL) goto out;
    char *buf = malloc(4096);
    if (buf == NULL) goto close_file;
    lines = 0;
    while (fgets(buf, 4096, f) != NULL) lines++;
    free(buf);
close_file:
    fclose(f);
out:
    return lines;
}
```

It is a good idiom. It is also entirely manual: add a third resource and you must add a rung to the ladder in the right place, and the compiler will not notice if you forget.

**Go's answer is `defer`,** which schedules a call to run when the surrounding function returns, however it returns:

```go
func countLines(path string) (int, error) {
	f, err := os.Open(path)
	if err != nil {
		return 0, err
	}
	defer f.Close()
	n := 0
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		n++
	}
	return n, sc.Err()
}
```

Much better: the closing is written beside the opening, where you will see it. But you must still remember to write it, and it runs at the end of the *function*, not the block; a `defer` inside a loop of a thousand files keeps all thousand open until the function ends.

**Rust's answer is that the type remembers.** A `File` knows how to close itself. When the variable that owns it goes out of scope, by any exit, the compiler calls its destructor, the `drop` method of the `Drop` trait, and that closes the file:

```rust
use std::fs::File;
use std::io::{self, BufRead, BufReader};

fn count_lines(path: &str) -> io::Result<usize> {
    let f = File::open(path)?;
    let mut n = 0;
    for line in BufReader::new(f).lines() {
        line?;          // an early return here still closes the file
        n += 1;
    }
    Ok(n)
}
```

There is no `close` anywhere, and none can be forgotten. The pattern has an ugly old name from C++, *Resource Acquisition Is Initialisation* (RAII), and a simple meaning: tie each resource to a value, and let the value's end be the resource's end.

**Order.** When several values end together, the order is fixed and worth memorising. Local variables are dropped in *reverse* order of declaration: last made, first unmade. A struct's fields are dropped in the order they are *declared*, after the struct's own `drop` runs. The elements of a `Vec` are dropped front to back. You can watch it happen, because `drop` is ordinary code you can write:

```rust
struct Forge {
    smith: &'static str,
}

impl Forge {
    fn light(smith: &'static str) -> Forge {
        println!("{} lights the forge", smith);
        Forge { smith }
    }
}

impl Drop for Forge {
    fn drop(&mut self) {
        println!("{} banks the fire", self.smith);
    }
}

fn main() {
    let _achieng = Forge::light("Achieng");
    let _wekesa = Forge::light("Wekesa");
    {
        let _baraka = Forge::light("Baraka");
        println!("Baraka finishes a pair of tongs");
    }   // Baraka's scope ends here
    println!("the row works on");
}   // Wekesa, then Achieng
```

```text
Achieng lights the forge
Wekesa lights the forge
Baraka lights the forge
Baraka finishes a pair of tongs
Baraka banks the fire
the row works on
Wekesa banks the fire
Achieng banks the fire
```

Why reverse order? Because later things may depend on earlier ones. A `BufWriter` made from a `File` must flush its buffer into the file *before* the file is closed; a lock guard made from a mutex must release the lock *before* the mutex is destroyed. Reverse order makes every dependency safe by construction, which is exactly how the stack of Letter 13 unwinds: last frame first.

**What the machine does.** There is no runtime machinery. At every point where a scope can end, including the hidden paths taken when a panic unwinds the stack, the compiler inserts calls to the drop code of every live value it owns. Values that were moved away are skipped, because they no longer own anything (Letter 15). If a value is moved only *sometimes*, say inside an `if`, the compiler keeps a small hidden boolean, a *drop flag*, to remember at run time whether it still needs dropping. That is the entire cost. And you may end a value early, by hand, with `drop(value)`, which is nothing more than a function that takes ownership and does nothing, so the value ends at its closing brace.

**Build: a guard for the cash tin.** The chama's cash lives, between meetings, in a locked tin that Achieng keeps. Opening it is a resource: while it is open, it must not be left open. Here is a *guard*, a value whose whole job is to be dropped:

```rust
struct CashTin {
    shillings: u64,
    open: bool,
    log: Vec<String>,
}

struct Opened<'a> {
    tin: &'a mut CashTin,
    who: &'static str,
}

impl CashTin {
    fn open(&mut self, who: &'static str) -> Opened<'_> {
        self.open = true;
        self.log.push(format!("{} opens the tin", who));
        Opened { tin: self, who }
    }
}

impl Opened<'_> {
    fn deposit(&mut self, amount: u64) {
        self.tin.shillings += amount;
    }
    fn withdraw(&mut self, amount: u64) -> Result<(), String> {
        if amount > self.tin.shillings {
            return Err(format!("the tin holds {}, not {}", self.tin.shillings, amount));
        }
        self.tin.shillings -= amount;
        Ok(())
    }
}

impl Drop for Opened<'_> {
    fn drop(&mut self) {
        self.tin.open = false;
        let line = format!("{} locks the tin at KSh {}", self.who, self.tin.shillings);
        self.tin.log.push(line);
    }
}

fn pay_out(tin: &mut CashTin, amount: u64) -> Result<(), String> {
    let mut opened = tin.open("Achieng");
    opened.withdraw(amount)?;     // if this fails, we return early, and the tin still locks
    Ok(())
}

fn main() {
    let mut tin = CashTin { shillings: 0, open: false, log: Vec::new() };
    {
        let mut opened = tin.open("Kamau");
        opened.deposit(12_000);
    }
    if let Err(why) = pay_out(&mut tin, 20_000) {
        println!("refused: {}", why);
    }
    pay_out(&mut tin, 12_000).unwrap();
    println!("open after all that: {}", tin.open);
    for line in &tin.log {
        println!("{}", line);
    }
}
```

```text
refused: the tin holds 12000, not 20000
open after all that: false
Kamau opens the tin
Kamau locks the tin at KSh 12000
Achieng opens the tin
Achieng locks the tin at KSh 12000
Achieng opens the tin
Achieng locks the tin at KSh 0
```

Notice that the `Opened` guard holds `&mut CashTin`, so while the tin is open nobody else can even read it (Letter 16), and that the refused withdrawal, which left `pay_out` early through `?`, still locked the tin. This is the shape of `MutexGuard`, of `File`, of database transactions in every serious Rust library. Once you have built one guard, you will recognise them everywhere.

Now the isomorphism. A smith who works hot metal ends his day the same way, whatever kind of day it was. Before he leaves, he banks his fire: rakes the charcoal together and buries it under ash, so it smoulders safely through the night instead of blowing sparks into the next shed, and so tomorrow's fire starts from living coals. The rule of the row is not "bank the fire when the work is finished". It is "whoever lit a fire banks it before leaving", and leaving may come from a finished order, a sudden rain, a call home, an outage that stops the grinder. That is `Drop` exactly: the closing action belongs to the thing that was opened, it is tied to the *leaving*, not to the reason for leaving, and so it happens on every path out. And the order follows the same logic as Rust's. If Baraka lit his small forge with coals carried from Wekesa's, Baraka's must be dealt with first, while Wekesa's is still there to take back what is left; the last lit is the first banked. A careless row learns its lesson through fire. A careful one builds the rule into the habit of the hand, so that nobody has to remember it. Rust builds it into the type, so that no one *can* forget it.

**A practitioner's secret.** Learn the difference between `let _guard = x;` and `let _ = x;`, because it has cost experienced programmers whole afternoons. A name that begins with an underscore, `_guard`, is a real binding that merely silences the "unused variable" warning: the value lives until the end of the scope. The lone underscore `_` is not a binding at all. If you write `let _ = tin.open("Kamau");`, the guard is created and dropped *in the same statement*: the tin is opened and locked again before the next line runs. With a mutex the effect is worse: `let _ = data.lock().unwrap();` takes the lock and releases it at once, protecting nothing. When a guard must live, give it a name. A second, smaller secret: leaking is *safe* in Rust. `std::mem::forget(value)` skips a value's drop entirely and is not `unsafe`, and the `Rc` cycle of Letter 17 leaks without any warning. Rust guarantees you will never free twice or use after free; it does not guarantee you will free at all. Guards are for correctness of the common path, and they are very good at it, but do not build an invariant that collapses if one destructor never runs.

```rust-exercise
//! task: Achieng, Kamau and Otieno light their forges in the morning. Kamau must leave early for the chama meeting at the bank, so his fire must be banked before the row works on; the other two bank theirs at the end of the day, last lit first banked. The starter lets all three wait for the end of `main`. Make Kamau bank his fire early, at the marked line.
//! expect: Achieng lights the forge
//! expect: Kamau lights the forge
//! expect: Otieno lights the forge
//! expect: Kamau banks the fire
//! expect: the row works on
//! expect: Otieno banks the fire
//! expect: Achieng banks the fire
//! hint: `drop(kamau);` ends Kamau's value at once and runs its `Drop`. The others still end in reverse order of declaration when `main` ends.
struct Forge {
    smith: &'static str,
}

impl Forge {
    fn light(smith: &'static str) -> Forge {
        println!("{} lights the forge", smith);
        Forge { smith }
    }
}

impl Drop for Forge {
    fn drop(&mut self) {
        println!("{} banks the fire", self.smith);
    }
}

fn main() {
    let _achieng = Forge::light("Achieng");
    let kamau = Forge::light("Kamau");
    let _otieno = Forge::light("Otieno");
    // Kamau leaves for the meeting here
    println!("the row works on");
}
```

```rust-solution
struct Forge {
    smith: &'static str,
}

impl Forge {
    fn light(smith: &'static str) -> Forge {
        println!("{} lights the forge", smith);
        Forge { smith }
    }
}

impl Drop for Forge {
    fn drop(&mut self) {
        println!("{} banks the fire", self.smith);
    }
}

fn main() {
    let _achieng = Forge::light("Achieng");
    let kamau = Forge::light("Kamau");
    let _otieno = Forge::light("Otieno");
    // Kamau leaves for the meeting here
    drop(kamau);
    println!("the row works on");
}
```

So ends Part III, and I hope you feel what it has built. A value lives in a place (Letter 13); a key to it is lent, never left dangling (Letter 14); the value passes whole from hand to hand (Letter 15); it is read by many or changed by one (Letter 16); when the world is a graph, numbers stand in for keys (Letter 17); and when the value's time is over, it closes itself, exactly once, on every road out (Letter 18). These six ideas are not six rules but one: every resource has one owner at a time, and the owner's story has an end. The smith who banks the fire he lit, whatever drove him from the bench, is living that one idea; so is the treasurer who locks the tin she opened. There is a grace in a discipline that the hand learns so well that it no longer needs remembering, and there is the same grace in a compiler that remembers for us.

---

## Part IV: Structure and State

### Letter 19: On Structs and the Ledger Page

Dear Reader,

Part III was about where values live and who holds them. Part IV is about what shape they have. A program for the chama cannot get far with loose integers and strings; a member is not a `u8` and a `String` and a `Vec<u16>` lying side by side on the bench, but one thing with several parts, and the program should say so. This letter is about the struct, the oldest and plainest way a programming language lets you say "these parts belong together". It will also give the book two small pieces that every later letter will use: the chama's register of members, and the habit of putting the rules beside the data they govern.

Kamau's ledger book is the right place to start. It is a hardback exercise book, and he has given each member a page. Every page is ruled the same way: the member's name across the top, their trade beneath it, then a row of boxes, one per week, ticked when the contribution comes in, and a column at the side for fines. Twelve pages, one ruling. Inside the front cover, in Kamau's careful hand, are the rules for reading a page: a tick is KSh 1,000; what a member has paid is the ticks times a thousand, plus the fines. That book is a struct, and its front cover is an `impl` block, and I want to show you exactly why.

**The register.** First, the chama's twelve members, with their trades, in the order of their ids. Ids are canon (Letter 12 stores them in a byte), so the order here is fixed for the rest of the book:

```rust
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"),
    ("Kamau", "sufurias"),
    ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"),
    ("Mutua", "wheelbarrows"),
    ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"),
    ("Kiprono", "water tanks"),
    ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"),
    ("Nyambura", "frying pans"),
    ("Baraka", "tools for the others"),
];

/// The name for a member id. The id must be 1..=12.
fn name_of(id: u8) -> &'static str {
    MEMBERS[id as usize - 1].0
}

/// The id for a member's name, if there is such a member.
fn id_of(name: &str) -> Option<u8> {
    for (i, (n, _)) in MEMBERS.iter().enumerate() {
        if *n == name {
            return Some(i as u8 + 1);
        }
    }
    None
}

fn main() {
    println!("{} is member {:?}", name_of(3), id_of("Otieno"));
    println!("{:?}", id_of("Juma"));
}
```

A table and two functions, and notice which of the two may fail. Every id from 1 to 12 has a name, so `name_of` returns a plain `&str` and states its precondition in its comment. Not every string is a member, so `id_of` returns `Option<u8>` and the caller must face the possibility of `None`. Law V: the signature tells the truth.

**The struct.** Now a page of the ledger:

```rust
const CONTRIBUTION: u64 = 1000;

#[derive(Debug, Clone, Default)]
struct Member {
    id: u8,
    name: String,
    trade: String,
    weeks_paid: Vec<u16>,
    fines: u64,
}

impl Member {
    /// A freshly ruled page. (Uses the register above; ids 1..=12.)
    fn new(id: u8, name: &str, trade: &str) -> Member {
        Member { id, name: name.to_string(), trade: trade.to_string(), ..Default::default() }
    }

    /// Read the page.
    fn total_paid(&self) -> u64 {
        self.weeks_paid.len() as u64 * CONTRIBUTION + self.fines
    }

    fn has_paid(&self, week: u16) -> bool {
        self.weeks_paid.contains(&week)
    }

    /// Write on the page.
    fn contribute(&mut self, week: u16) {
        self.weeks_paid.push(week);
    }

    fn fine(&mut self, amount: u64) {
        self.fines += amount;
    }

    /// Tear the page out and hand it over.
    fn leave(self) -> String {
        format!("{} leaves with KSh {} paid in", self.name, self.total_paid())
    }
}

fn main() {
    let mut otieno = Member::new(3, "Otieno", "debes and metal boxes");
    otieno.contribute(1);
    otieno.contribute(2);
    otieno.fine(50);
    println!("{:?}", otieno);
    println!("paid week 2? {}  week 3? {}", otieno.has_paid(2), otieno.has_paid(3));
    println!("{} ({}) has paid KSh {}", otieno.name, otieno.trade, Member::total_paid(&otieno));
    println!("{}", otieno.leave());
}
```

Several small pieces of syntax are doing honest work here. `Member { id, name: ..., ..Default::default() }` uses *field init shorthand* (`id` means `id: id`) and *struct update syntax* (fill every field not named from `Member::default()`, a blank page: zero, empty strings, an empty `Vec`). `#[derive(Debug, Clone, Default)]` asks the compiler to write three impls for us: printing with `{:?}`, deep copying with `.clone()`, and the blank page. Derive what you need, and derive `Debug` always; a struct you cannot print is a struct you cannot debug.

The functions inside `impl Member` with no `self` are *associated functions*, called with `Member::new(...)`; the rest are *methods*. And here is the lovely thing: the three ways a method can receive `self` are exactly the three relationships of Part III. `&self` borrows the page to read it (Letter 16, shared). `&mut self` borrows it to write on it (Letter 16, exclusive). `self` takes the page itself (Letter 15, a move), so after `otieno.leave()` the variable `otieno` is gone. The signature of each method tells you, before you read a line of its body, whether it looks, writes, or consumes. Rust did not invent three new concepts for methods; it reused the three it already had.

**What the machine does.** A method is an ordinary function whose first argument is the receiver. `otieno.total_paid()` and `Member::total_paid(&otieno)` compile to the same call (I wrote the second form in `main` to show you they are interchangeable). There is no hidden table, no object header, no runtime dispatch: `Member` in memory is just its five fields laid end to end, in whatever order the compiler finds tightest (Letter 10, `repr(Rust)`), and a method call is a jump to a known address with a pointer to those fields in the first argument register. Rust's dynamic dispatch exists (Letter 27), but you must ask for it by name.

**C and Go.** C had all of this except the grouping of rules with data:

```c
#include <stdint.h>
#include <stdio.h>

struct member {
    uint8_t id;
    const char *name;
    uint16_t weeks_paid;
    uint64_t fines;
};

uint64_t member_total_paid(const struct member *m) {
    return (uint64_t)m->weeks_paid * 1000 + m->fines;
}

int main(void) {
    struct member otieno = { 3, "Otieno", 2, 50 };
    printf("%s has paid %llu\n", otieno.name,
           (unsigned long long)member_total_paid(&otieno));
    return 0;
}
```

The convention of `module_verb(struct thing *)` is C's method, and it works; the Unix kernel is written that way. What C cannot say is whether `member_total_paid` will change the page; `const` is a promise the function may break with a cast. Go puts methods on types with *receivers*, and like Rust it lets the receiver be a value or a pointer:

```go
type Member struct {
	ID        uint8
	Name      string
	WeeksPaid []uint16
	Fines     uint64
}

func (m *Member) Contribute(week uint16) { m.WeeksPaid = append(m.WeeksPaid, week) }
func (m Member) TotalPaid() uint64      { return uint64(len(m.WeeksPaid))*1000 + m.Fines }
```

Go's trap is a value receiver on a method that writes: `func (m Member) Fine(n uint64) { m.Fines += n }` compiles, runs, and adds the fine to a *copy* that is thrown away. Rust's equivalent, a method taking `&self` that tries to write, does not compile at all: `cannot borrow ... as mutable, as it is behind a & reference`. You will meet that very message in the exercise.

Now the isomorphism, drawn out. Kamau did not invent his ledger's ruling for Otieno and then a different one for Njeri. He ruled one page, decided what columns it needed, and ruled every other page to match; that single decision about columns is the `struct` definition, a *type*, and each member's page is a *value* of it. He wrote the rules for reading a page inside the front cover, not on a separate sheet in a drawer, because rules kept apart from the thing they govern drift away from it; that is the `impl` block, which lives beside the struct and is found wherever the struct is found. He treats the book three ways. Most days members come to *look* at their pages, many at once, leaning over the table: `&self`. On contribution day he *writes*, and while his pen is on Njeri's page nobody else writes there: `&mut self`. And when a member leaves the chama, as happens, he tears the page out along the margin and gives it to her to keep, and it is no longer in the book: `self`. A blank page, freshly ruled, with every box empty, is `Default`. Every one of these acts was in the exercise book before it was in Rust, because they are what it means to keep a record of a person: a fixed shape, rules beside it, and a clear answer, at every moment, to "who is reading this, and who is writing?"

**A practitioner's secret.** Look again at `Member`: `id: u8`, `weeks_paid: Vec<u16>`, `fines: u64`. Nothing stops a tired programmer from writing `otieno.fine(3)` meaning "week 3", or passing a member id where a week is wanted. When a codebase grows, the cure costs nothing at run time: wrap each unit in its own *newtype*, `struct Shillings(u64);`, `struct Week(u16);`, `struct MemberId(u8);`. Each is exactly the size of the integer inside it (check with `size_of`), and the compiler will now refuse to mix them up. In this book we keep `Entry`'s fields as plain integers so they match the record of Letter 12 byte for byte and keep the code short; in a real ledger with many hands on it, I would wrap them, and I would expect to catch a bug in the first week.

```rust-exercise
//! task: Kamau records Otieno's contributions for weeks 1, 2 and 3 and a KSh 50 fine, then reads the page. The starter's `contribute` and `fine` methods receive the page by shared reference, so they cannot write on it, and the compiler refuses. Give the two writing methods the receiver that lets them write.
//! expect: Otieno (debes and metal boxes): 3 weeks, fines 50, paid KSh 3050
//! hint: A method that changes the page takes `&mut self`; one that only reads it takes `&self`. `main` already declares `otieno` with `let mut`.
const CONTRIBUTION: u64 = 1000;

#[derive(Debug, Default)]
struct Member {
    id: u8,
    name: String,
    trade: String,
    weeks_paid: Vec<u16>,
    fines: u64,
}

impl Member {
    fn new(id: u8, name: &str, trade: &str) -> Member {
        Member { id, name: name.to_string(), trade: trade.to_string(), ..Default::default() }
    }
    fn contribute(&self, week: u16) {
        self.weeks_paid.push(week);
    }
    fn fine(&self, amount: u64) {
        self.fines += amount;
    }
    fn total_paid(&self) -> u64 {
        self.weeks_paid.len() as u64 * CONTRIBUTION + self.fines
    }
}

fn main() {
    let mut otieno = Member::new(3, "Otieno", "debes and metal boxes");
    for week in 1..=3 {
        otieno.contribute(week);
    }
    otieno.fine(50);
    println!(
        "{} ({}): {} weeks, fines {}, paid KSh {}",
        otieno.name, otieno.trade, otieno.weeks_paid.len(), otieno.fines, otieno.total_paid()
    );
    let _ = otieno.id;
}
```

```rust-solution
const CONTRIBUTION: u64 = 1000;

#[derive(Debug, Default)]
struct Member {
    id: u8,
    name: String,
    trade: String,
    weeks_paid: Vec<u16>,
    fines: u64,
}

impl Member {
    fn new(id: u8, name: &str, trade: &str) -> Member {
        Member { id, name: name.to_string(), trade: trade.to_string(), ..Default::default() }
    }
    fn contribute(&mut self, week: u16) {
        self.weeks_paid.push(week);
    }
    fn fine(&mut self, amount: u64) {
        self.fines += amount;
    }
    fn total_paid(&self) -> u64 {
        self.weeks_paid.len() as u64 * CONTRIBUTION + self.fines
    }
}

fn main() {
    let mut otieno = Member::new(3, "Otieno", "debes and metal boxes");
    for week in 1..=3 {
        otieno.contribute(week);
    }
    otieno.fine(50);
    println!(
        "{} ({}): {} weeks, fines {}, paid KSh {}",
        otieno.name, otieno.trade, otieno.weeks_paid.len(), otieno.fines, otieno.total_paid()
    );
    let _ = otieno.id;
}
```

A struct is such a humble thing that it is easy to miss what it is: a decision, made once, about what a thing *is*, from which every later program about that thing follows. Kamau made that decision with a ruler and a pencil in an exercise book, and every member of the chama has trusted it since; Ritchie made it with `struct` in C, and the operating systems of the world are built of such decisions. Pike's fifth rule of programming, which Letter 28 will give you in his own words, says the same: choose the data well, and the algorithms follow. Rule the page well, and the arithmetic inside the front cover writes itself.

### Letter 20: On Enums and the Kinds of Entry

Dear Reader,

A struct says *and*: a member has a name *and* a trade *and* a list of weeks. There is a second way things are built, just as old and just as common, and most languages before the 1970s gave it no proper name: *or*. An entry in the chama's ledger is a contribution, *or* a payout, *or* a fine, *or* a loan, *or* a repayment. It is always exactly one of these, never two, never none, and what you may do with it depends on which. The struct is the product of its parts; this other thing is their *sum*, and a language that cannot express sums makes its programmers express them badly. This letter gives the chama its two most important types, `Kind` and `Entry`, which every letter from here to the end will use.

**The problem, in C.** Here is how a careful C programmer writes "a payment is cash, or M-Pesa, or a pledge to pay later", the *tagged union*:

```c
#include <stdint.h>

enum pay_tag { CASH, MPESA, PLEDGE };

struct payment {
    enum pay_tag tag;
    union {
        uint32_t cash;          /* valid only when tag == CASH  */
        char mpesa_code[11];    /* valid only when tag == MPESA */
    } as;
};

uint32_t shillings(const struct payment *p) {
    switch (p->tag) {
    case CASH:   return p->as.cash;
    case MPESA:  return 0;    /* look the code up elsewhere */
    case PLEDGE: return 0;
    }
    return 0;
}
```

The `union` overlays the two payloads in the same bytes, and the `tag` says which one is real. Everything important is in the comments. Nothing stops code from reading `p->as.cash` when the tag is `MPESA` and getting the first four characters of the M-Pesa code as a number. Nothing makes sure a new `case` is added everywhere when the chama starts accepting bank transfers. (Good C compilers will warn about an unhandled enum in a `switch` if you ask; the union access they cannot check.) Go, for its part, has no sum types at all. It offers named constants with `iota` for the tag, and interfaces with a type switch for the payloads; the type switch is safe, but the compiler does not check that you handled every case.

**Rust's answer** is the `enum`, which is a tagged union whose tag the compiler owns:

```rust
enum Payment {
    Cash(u32),
    Mpesa { code: String },
    Pledge,
}

fn shillings(p: &Payment) -> u32 {
    match p {
        Payment::Cash(amount) => *amount,
        Payment::Mpesa { code } => {
            println!("look up {} in the M-Pesa statement", code);
            0
        }
        Payment::Pledge => 0,
    }
}

fn main() {
    let week = [Payment::Cash(1000), Payment::Mpesa { code: "QK7T2M9XZ1".to_string() }, Payment::Pledge];
    let total: u32 = week.iter().map(shillings).sum();
    println!("cash in hand: {}", total);
    println!("a Payment is {} bytes", std::mem::size_of::<Payment>());
}
```

Each variant may carry its own data, a number, named fields, or nothing. The only way to reach the data is `match` (or its small cousin `if let`), which binds the payload *only inside the arm where the tag is right*: there is no way to write the C mistake of reading the cash field of an M-Pesa payment. And `match` must be **exhaustive**. Leave out a variant and the program does not compile; here is what the compiler says when the `Kind::name` method you will meet in a moment forgets the repayments:

```text
error[E0004]: non-exhaustive patterns: `Kind::Repay` not covered
  --> src/main.rs:12:15
   |
12 |         match self {
   |               ^^^^ pattern `Kind::Repay` not covered
```

That error is one of the great quiet gifts of the language. When the chama one day adds a sixth kind of entry, say a welfare payment to a member in hardship, the compiler will walk you to every `match` in the program that must learn about it. Nothing is forgotten, because forgetting does not compile.

**What the machine does.** An enum is laid out as a tag plus enough room for the largest payload, just like the C struct above, with one improvement. Where the payload has bit patterns that can never occur, the compiler hides the tag inside them, a trick called the *niche* optimisation. On my 64-bit machine with rustc 1.97, `Payment` above is 24 bytes, the same as the `String` inside it alone: the tag was tucked into values of the string's capacity that no real string can have. The most important case of this is `Option`. `Option<&T>` and `Option<Box<T>>` are exactly one pointer wide, with `None` stored as the null address that no real reference can hold. Rust has no null pointer in safe code, but it uses null, invisibly, to make "maybe a pointer" free. Representation before abstraction, Law I, and the abstraction costs nothing.

**The kinds of entry.** Now the chama's types. The kind of an entry carries no data, only which kind it is, so it is the simplest enum, a list of names; the order matters, because the binary record of Letter 12 stores the kind as a code byte, 0 to 4 in this order:

```rust
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }   // binary codes 0,1,2,3,4 in this order

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];

    /// The code byte of the binary record (Letter 12).
    fn code(self) -> u8 {
        self as u8
    }

    fn from_code(code: u8) -> Option<Kind> {
        match code {
            0 => Some(Kind::Contrib),
            1 => Some(Kind::Payout),
            2 => Some(Kind::Fine),
            3 => Some(Kind::Loan),
            4 => Some(Kind::Repay),
            _ => None,
        }
    }

    /// The word in the text ledger (Letter 5).
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }

    fn parse(word: &str) -> Option<Kind> {
        match word {
            "contrib" => Some(Kind::Contrib),
            "payout" => Some(Kind::Payout),
            "fine" => Some(Kind::Fine),
            "loan" => Some(Kind::Loan),
            "repay" => Some(Kind::Repay),
            _ => None,
        }
    }
}

fn main() {
    for k in Kind::ALL {
        assert_eq!(Kind::from_code(k.code()), Some(k));
        assert_eq!(Kind::parse(k.name()), Some(k));
        println!("{} {:?} {}", k.code(), k, k.name());
    }
    println!("{:?} {:?}", Kind::from_code(9), Kind::parse("gift"));
}
```

A fieldless enum's variants are numbered from 0 in the order written, which the language guarantees, so `self as u8` is the code. The reverse direction cannot be a cast, because most bytes are not kinds: `from_code(9)` must say `None`, and the signature, `Option<Kind>`, says so before you read the body. Parsing a word works the same way. The two `assert_eq!` lines are Kernighan's round-trip discipline from Letter 12 again: every kind survives code-and-back and word-and-back.

And the entry itself, a struct whose fields are exactly the first four of the record of Letter 12, in the same units:

```rust
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }   // binary codes 0,1,2,3,4 in this order

impl Kind {
    fn parse(word: &str) -> Option<Kind> {
        match word {
            "contrib" => Some(Kind::Contrib),
            "payout" => Some(Kind::Payout),
            "fine" => Some(Kind::Fine),
            "loan" => Some(Kind::Loan),
            "repay" => Some(Kind::Repay),
            _ => None,
        }
    }
}

const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

fn id_of(name: &str) -> Option<u8> {
    for (i, n) in NAMES.iter().enumerate() {
        if *n == name {
            return Some(i as u8 + 1);
        }
    }
    None
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

impl Entry {
    /// One line of the text ledger: `<week> <member-name> <kind> <amount>`.
    fn parse(line: &str) -> Option<Entry> {
        let mut fields = line.split_whitespace();
        let week = fields.next()?.parse().ok()?;
        let member = id_of(fields.next()?)?;
        let kind = Kind::parse(fields.next()?)?;
        let amount = fields.next()?.parse().ok()?;
        if fields.next().is_some() {
            return None; // a fifth field: not a ledger line
        }
        Some(Entry { week, member, kind, amount })
    }
}

fn main() {
    for line in ["2 Otieno fine 50", "1 Achieng payout 12000", "3 Juma contrib 1000", "4 Njeri gift 500"] {
        println!("{:<24} => {:?}", line, Entry::parse(line));
    }
    println!("an Entry is {} bytes; an Option<Entry> is {}",
             std::mem::size_of::<Entry>(), std::mem::size_of::<Option<Entry>>());
}
```

(In this one block I have used a bare list of names, `NAMES`, to keep it short; it is the first column of Letter 19's `MEMBERS`, and either serves.) The little `?` after each step of `Entry::parse` means "if this is `None`, return `None` from the whole function now"; it turns six nested `match`es into six lines, and Letter 31 will give it its full due with `Result`. `Entry` is `Copy`: eight bytes, no pointers, nothing to free, so it may be passed around as freely as an integer (Letter 15). And `Option<Entry>` is still eight bytes, because `Kind` has only five valid values in its byte and the compiler stores `None` in one of the other 251.

Now the isomorphism. Kamau's paper ledger has a column headed "type", and in it he writes one of five words, nothing else. He does not write "contrib and also a fine"; when Baraka pays late, that is two lines, a contribution and a fine. He does not write a sixth word because he felt like it; if the chama decides at a meeting to add welfare payments, the members vote, Kamau writes the new word in the list inside the front cover, and then he goes back through his own procedures, the monthly totals, the year-end summary, and adds a line for it in each. And the *meaning of the amount* depends on the word: 1,000 beside "contrib" is money in; 12,000 beside "payout" is money out; 2,000 beside "loan" is a debt of 2,200. A reader who adds the amount column without looking at the type column gets nonsense, which is precisely the C programmer reading the cash field of an M-Pesa payment. Every part of the Rust enum is there in the paper ledger: the closed list of words is the enum; one word per line is "exactly one variant"; the amount whose meaning depends on the word is the payload read only inside its arm; and Kamau walking his procedures after the meeting adds a word is the exhaustiveness check, done by hand. The compiler does that last walk for you, every time, without being asked.

**A practitioner's secret.** Resist the `_ =>` arm in a `match` over your own enums. It is tempting, because it makes the code shorter and quiets the compiler, but it also switches off exhaustiveness: when the sixth kind arrives, every `_` arm will silently swallow it, and the compiler will walk you past exactly the places you needed to change. Spell out every variant. Use `_` only where the set is truly open, as with the `u8` codes in `from_code`, where 251 values really are "anything else". A second secret, for the day you exchange these with C: a plain Rust enum's layout is the compiler's choice, so if a C program must read the tag directly, mark the enum `#[repr(u8)]`, which fixes it as one byte with exactly the codes you wrote.

```rust-exercise
//! task: Kamau totals a page of the ledger by kind, printing the five kinds in code order. The starter's `Kind::name` forgets the repayments, and the compiler refuses the non-exhaustive match. Add the missing arm so the program prints the five totals.
//! expect: contrib 2000
//! expect: payout 12000
//! expect: fine 100
//! expect: loan 100
//! expect: repay 110
//! hint: Every variant needs an arm: `Kind::Repay => "repay"`. Do not use `_ =>`; let the compiler keep you honest when a sixth kind arrives.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }   // binary codes 0,1,2,3,4 in this order

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];

    fn code(self) -> u8 {
        self as u8
    }

    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

fn main() {
    let page = [
        Entry { week: 2, member: 3, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 2, member: 4, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 2, member: 2, kind: Kind::Payout, amount: 12000 },
        Entry { week: 2, member: 5, kind: Kind::Fine, amount: 50 },
        Entry { week: 2, member: 6, kind: Kind::Fine, amount: 50 },
        Entry { week: 3, member: 12, kind: Kind::Loan, amount: 100 },
        Entry { week: 5, member: 12, kind: Kind::Repay, amount: 110 },
    ];
    let mut totals = [0u64; 5];
    for e in &page {
        totals[e.kind.code() as usize] += u64::from(e.amount);
    }
    for k in Kind::ALL {
        println!("{} {}", k.name(), totals[k.code() as usize]);
    }
}
```

```rust-solution
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }   // binary codes 0,1,2,3,4 in this order

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];

    fn code(self) -> u8 {
        self as u8
    }

    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

fn main() {
    let page = [
        Entry { week: 2, member: 3, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 2, member: 4, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 2, member: 2, kind: Kind::Payout, amount: 12000 },
        Entry { week: 2, member: 5, kind: Kind::Fine, amount: 50 },
        Entry { week: 2, member: 6, kind: Kind::Fine, amount: 50 },
        Entry { week: 3, member: 12, kind: Kind::Loan, amount: 100 },
        Entry { week: 5, member: 12, kind: Kind::Repay, amount: 110 },
    ];
    let mut totals = [0u64; 5];
    for e in &page {
        totals[e.kind.code() as usize] += u64::from(e.amount);
    }
    for k in Kind::ALL {
        println!("{} {}", k.name(), totals[k.code() as usize]);
    }
}
```

The struct and the enum, *and* and *or*, are the two ways anything is put together, and with only these two a programmer can describe every shape of data there is: a member is a name and a trade and a page; an entry is a contribution or a payout or a fine or a loan or a repayment; a payment is cash or a code or a promise. Logicians found these two long ago as the conjunction and the disjunction; the Yoruba trader with a sum of cowries and a choice of roads used both before either had a name. It is a quiet wonder that the whole variety of the world's records can be built from so little, and that a compiler can check, for every *or* we write, that we have remembered every road.

### Letter 21: On the Transaction Engine and the Treasurer's Rules

Dear Reader,

We have the pieces. Letter 19 gave us the register of members and the ledger page; Letter 20 gave us `Kind` and `Entry`. Now we build the heart of the whole platform, the thing every later letter will feed and query and store and serve: the *transaction engine*, a value of type `Chama` that holds the chama's books and changes them only by applying entries, one at a time, according to the chama's rules. Everything else in this book, the parsers, the stores, the log, the server, the rules language, exists to bring entries to this engine and carry its answers away.

Before any code, the rules, as the members agreed them at their first meeting:

- Each of the twelve members contributes **KSh 1,000** a week, so the **pot** is KSh 12,000.
- In week `w` the pot goes to member `((w - 1) % 12) + 1`, the rotation of Letter 4: week 1 to Achieng, week 2 to Kamau, week 13 to Achieng again.
- A late contribution carries a **fine of KSh 50**, which goes to the **reserve**.
- A member may **borrow from the reserve at 10% flat**, repaid within four weeks: borrow 2,000, repay 2,200.
- Money is whole shillings in unsigned integers. Never a float (Letter 9).

A rule that is only written down is a hope. A rule that the program *cannot* break is a guarantee. Law V says types tell the truth, and the engine is where that law earns its keep: we shall arrange things so that the chama's books can never be put into a state the rules forbid. The reserve can never go below zero. The pot can never be paid to the wrong member, or paid when it is short. A member cannot borrow while she still owes. A repayment cannot exceed the debt. If an entry would break any rule, the engine refuses it, says why, and leaves the books exactly as they were.

**The shape of the engine.** What must the treasurer know at any moment? For each member: how much they have contributed, how much they have received from the pot, and how much they owe on a loan. For the chama: how much is in the pot (collected and not yet paid out) and how much is in the reserve. Five things, and since members are numbered 1 to 12, three of them are arrays of twelve, indexed by `member - 1`, the arena idea of Letter 17 in its simplest form:

```text
 struct Chama                           (all amounts in whole shillings)
 +--------------------------------------+
 | paid      [u64; 12]   contributions  |   index = member id - 1
 | received  [u64; 12]   payouts        |   Achieng = 0, Kamau = 1, ... Baraka = 11
 | owes      [u64; 12]   loan + 10%     |
 | pot       u64                        |   collected, not yet paid out
 | reserve   u64                        |   fines + repayments - loans
 +--------------------------------------+
```

Entries carry `u32` amounts, as the record does; totals are `u64`, as the canon says, so that no sum of a chama's lifetime can overflow. The widening is written `u64::from(e.amount)`, which, unlike `as`, can only ever widen; the compiler will refuse it for a conversion that could lose bits.

The public face of the engine is small, because Pike was right that "the bigger the interface, the weaker the abstraction":

```text
 Chama::new() -> Chama                                   empty books
 fn apply(&mut self, e: &Entry) -> Result<(), String>    the only way to change them
 fn pot(&self) -> u64                                    what is in the pot
 fn reserve(&self) -> u64                                what is in the reserve
 fn balance(&self, member: u8) -> u64                    what this member has contributed
 fn received(&self, member: u8) -> u64                   what this member has been paid out
 fn owes(&self, member: u8) -> u64                       what this member owes on a loan
```

One way in, five ways to look. `apply` takes `&mut self` because it writes; the five accessors take `&self` because they only read (Letter 19). The accessors expect a valid member id, 1 to 12, as `name_of` does; `apply` checks the id, because entries come from outside, from a phone or a file or a network, and nothing from outside is trusted. And `apply` returns `Result<(), String>`: `Ok(())` when the entry is in the books, `Err(reason)` when it is refused. A `String` is a plain reason a person can read; Letter 31 will show how a growing program replaces it with a proper error type, and the engine will not need to change shape to accept that.

**The build.** Here is the whole engine, with the register and the types it needs, and a week of the chama's life to run through it. Type it in; it is the most important program in the book.

```rust
// The register of Letter 19: member id = position + 1.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"),
    ("Kamau", "sufurias"),
    ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"),
    ("Mutua", "wheelbarrows"),
    ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"),
    ("Kiprono", "water tanks"),
    ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"),
    ("Nyambura", "frying pans"),
    ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str {
    MEMBERS[id as usize - 1].0
}

fn id_of(name: &str) -> Option<u8> {
    for (i, (n, _)) in MEMBERS.iter().enumerate() {
        if *n == name {
            return Some(i as u8 + 1);
        }
    }
    None
}

// The rotation rule of Letter 4.
fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

// Kind and Entry, as Letter 20 defined them.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

impl Kind {
    fn parse(word: &str) -> Option<Kind> {
        match word {
            "contrib" => Some(Kind::Contrib),
            "payout" => Some(Kind::Payout),
            "fine" => Some(Kind::Fine),
            "loan" => Some(Kind::Loan),
            "repay" => Some(Kind::Repay),
            _ => None,
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

impl Entry {
    fn parse(line: &str) -> Option<Entry> {
        let mut fields = line.split_whitespace();
        let week = fields.next()?.parse().ok()?;
        let member = id_of(fields.next()?)?;
        let kind = Kind::parse(fields.next()?)?;
        let amount = fields.next()?.parse().ok()?;
        if fields.next().is_some() {
            return None;
        }
        Some(Entry { week, member, kind, amount })
    }
}

// The chama's rules.
const CONTRIBUTION: u64 = 1000;

struct Chama {
    paid: [u64; 12],     // contributions, per member
    received: [u64; 12], // payouts, per member
    owes: [u64; 12],     // loan plus 10%, not yet repaid, per member
    pot: u64,            // contributions collected and not yet paid out
    reserve: u64,        // fines and repayments, less loans
}

impl Chama {
    fn new() -> Chama {
        Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
    }

    fn apply(&mut self, e: &Entry) -> Result<(), String> {
        // Check everything first...
        if e.member < 1 || e.member > 12 {
            return Err(format!("no member {}", e.member));
        }
        if e.week == 0 {
            return Err("weeks are numbered from 1".to_string());
        }
        if e.amount == 0 {
            return Err("an entry of 0 shillings".to_string());
        }
        let i = (e.member - 1) as usize;
        let who = name_of(e.member);
        let amount = u64::from(e.amount);
        match e.kind {
            Kind::Contrib if amount != CONTRIBUTION => {
                return Err(format!("a contribution is {}, not {}", CONTRIBUTION, e.amount));
            }
            Kind::Payout if e.member != payee(e.week) => {
                return Err(format!("week {} pot goes to {}, not {}", e.week, name_of(payee(e.week)), who));
            }
            Kind::Payout if amount > self.pot => {
                return Err(format!("the pot holds {}, not {}", self.pot, amount));
            }
            Kind::Loan if self.owes[i] > 0 => {
                return Err(format!("{} still owes {}", who, self.owes[i]));
            }
            Kind::Loan if amount > self.reserve => {
                return Err(format!("the reserve holds {}, not {}", self.reserve, amount));
            }
            Kind::Repay if amount > self.owes[i] => {
                return Err(format!("{} owes {}, not {}", who, self.owes[i], amount));
            }
            _ => {}
        }
        // ...then move the money, which can no longer fail.
        match e.kind {
            Kind::Contrib => {
                self.paid[i] += amount;
                self.pot += amount;
            }
            Kind::Payout => {
                self.pot -= amount;
                self.received[i] += amount;
            }
            Kind::Fine => self.reserve += amount,
            Kind::Loan => {
                self.reserve -= amount;
                self.owes[i] = amount + amount / 10;
            }
            Kind::Repay => {
                self.owes[i] -= amount;
                self.reserve += amount;
            }
        }
        Ok(())
    }

    fn pot(&self) -> u64 { self.pot }
    fn reserve(&self) -> u64 { self.reserve }
    fn balance(&self, member: u8) -> u64 { self.paid[member as usize - 1] }
    fn received(&self, member: u8) -> u64 { self.received[member as usize - 1] }
    fn owes(&self, member: u8) -> u64 { self.owes[member as usize - 1] }
}

const WEEK_ONE: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Njeri contrib 1000
1 Mutua contrib 1000
1 Wekesa contrib 1000
1 Chebet contrib 1000
1 Kiprono contrib 1000
1 Auma contrib 1000
1 Mwangi contrib 1000
1 Nyambura contrib 1000
1 Kamau payout 12000
1 Achieng payout 12000
1 Baraka contrib 1000
1 Baraka fine 50
1 Achieng payout 12000
1 Otieno loan 2000
";

fn main() {
    let mut chama = Chama::new();
    for line in WEEK_ONE.lines() {
        match Entry::parse(line) {
            None => println!("unreadable: {}", line),
            Some(entry) => {
                if let Err(why) = chama.apply(&entry) {
                    println!("refused: {} ({})", line, why);
                }
            }
        }
    }
    println!("after week 1: pot {}, reserve {}", chama.pot(), chama.reserve());
    for id in [1u8, 2, 12] {
        println!("  {:<8} paid {:>4}  received {:>5}", name_of(id), chama.balance(id), chama.received(id));
    }

    // Later in the year, when late fines have built the reserve up to 3,000:
    chama.reserve = 3000;
    let otieno = id_of("Otieno").unwrap();
    chama.apply(&Entry { week: 20, member: otieno, kind: Kind::Loan, amount: 2000 }).unwrap();
    println!("Otieno borrows 2000: owes {}, reserve {}", chama.owes(otieno), chama.reserve());
    chama.apply(&Entry { week: 23, member: otieno, kind: Kind::Repay, amount: 2200 }).unwrap();
    println!("Otieno repays 2200: owes {}, reserve {}", chama.owes(otieno), chama.reserve());
}
```

It prints:

```text
refused: 1 Kamau payout 12000 (week 1 pot goes to Achieng, not Kamau)
refused: 1 Achieng payout 12000 (the pot holds 11000, not 12000)
refused: 1 Otieno loan 2000 (the reserve holds 50, not 2000)
after week 1: pot 0, reserve 50
  Achieng  paid 1000  received 12000
  Kamau    paid 1000  received     0
  Baraka   paid 1000  received     0
Otieno borrows 2000: owes 2200, reserve 1000
Otieno repays 2200: owes 0, reserve 3200
```

Read the week as a story, because it is one. Eleven members pay. Kamau, who is secretary and should know better, writes himself down for the payout; the engine refuses, naming the rightful payee. Achieng then claims the pot, but Baraka has not yet paid, the pot holds 11,000, and the engine refuses again: no payout from a short pot. Baraka arrives late, pays his 1,000 and his fine of 50; Achieng's claim now succeeds. Otieno asks to borrow 2,000, but the reserve holds only Baraka's 50, and the engine says so. Later in the year, when fines have built the reserve to 3,000 (the program sets it directly, standing in for months of late payers), Otieno borrows his 2,000, owes 2,200 at 10% flat, and repays it, leaving the reserve 200 richer than it was. Every number in that story is enforced, not hoped for.

**How `apply` works.** Look at its two halves. The first `match` uses *match guards*, `Kind::Payout if e.member != payee(e.week) =>`, an arm that matches only when the pattern fits *and* the condition holds. Each guarded arm is one rule of the chama, written as the thing it forbids, returning `Err` with the reason. The final `_ => {}` is the one place a wildcard is right (Letter 20's secret notwithstanding): it means "every other combination breaks no rule", and the second `match`, which is exhaustive with no wildcard, is where the kinds are counted. Only when every check has passed does the second `match` move any money. Because the checks are complete, the subtractions in the second half can never go below zero: `self.pot -= amount` runs only after `amount > self.pot` was ruled out. There is not a single `checked_sub` in the second half, and there need not be; the first half is the proof. (If you doubt the proof, debug builds would panic on an underflow, as Letter 8 showed, rather than wrap silently.)

**C and Go, briefly.** The C version of this engine is the same arithmetic with the rules as `if`s before the updates and a returned error code, and it works if every function that ever touches the struct's fields goes through it. Nothing makes them do so: any code anywhere may write `chama->reserve -= 5000;`. Go is better, because unexported (lower-case) fields cannot be touched from outside the package, and an `Apply(e Entry) error` method is idiomatic Go, where a refusal is an ordinary returned value (Letter 31 will make much of that idea). Rust has the same privacy, by module (Letter 30): once `Chama` lives in its own module with private fields, `apply` is not merely the *right* way to change the books but the *only* way, and the invariants hold for the whole program because they hold for one function. In this letter everything is in one file, which is why the demo can cheat and set `chama.reserve = 3000` directly; Letter 30 will close that door.

Now the isomorphism, the treasurer's rules. Achieng is treasurer because the members trust her, and they trust her because of how she handles money, not because of who she is. When a member comes for the pot, she does not count it out and then ask whether it is his week; she first checks the week against the rota written in the front of the book, then checks that the tin holds the full pot, and only then opens it and counts. If either check fails, the tin stays shut and nothing is written. There is never a moment when half the pot is in his hand and the other half in dispute, never a line in the book for a payment that did not happen. When someone asks to borrow, she checks the reserve's balance and whether they still owe, and only then lends. Her rules are the guarded arms; her order of work, all checks first and then the counting, is the two halves of `apply`; the closed tin when a check fails is the `Err` that leaves `self` untouched. And the reason the members trust the books is the same reason we can trust the engine: not that every entry presented is honest, but that no entry, honest or not, can make the books lie. The structure that makes a good treasurer is the structure that makes a good transaction engine, because both are answers to one question: how do you let many hands bring you money while guaranteeing that the record of it is always true?

**A practitioner's secret.** *Check everything, then change everything.* Never interleave validation with mutation. If `apply` added to `self.paid[i]` and only then discovered that the payout was for the wrong member, the `Err` would leave the books half-written, and every caller would have to know how to undo it. By doing all the checks first, `apply` becomes *atomic*: it either happens completely or not at all, and a refused entry is guaranteed to change nothing. Databases call this property the A of ACID, and they spend enormous effort on it; for a single in-memory engine you get it for free just by putting the `return Err` lines above the `+=` lines. The second half of the secret is Kernighan's: test the refusals, not only the successes. Every rule above deserves an entry that breaks it and a check that it was refused with the books unchanged. The successes test themselves every day the chama meets; the refusals are tested only on the day someone makes a mistake, which is exactly the day you need them to work.

```rust-exercise
//! task: In week 1 all twelve smiths pay their KSh 1000, Kamau claims the pot by mistake, Achieng claims it rightfully, and Otieno, who paid late, is fined KSh 50. The starter's engine pays the pot to anyone who asks, so Kamau walks off with it. Add the treasurer's rule to the `Payout` check: the pot goes only to the week's payee, and refuse anyone else with the reason shown.
//! expect: refused: week 1 pot goes to Achieng, not Kamau
//! expect: pot 0, reserve 50
//! expect: Achieng received 12000
//! expect: Kamau received 0
//! hint: Add an arm before the pot check: `Kind::Payout if e.member != payee(e.week) => return Err(format!("week {} pot goes to {}, not {}", e.week, name_of(payee(e.week)), name_of(e.member)))`.
const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

fn name_of(id: u8) -> &'static str {
    NAMES[id as usize - 1]
}

fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

struct Chama {
    paid: [u64; 12],
    received: [u64; 12],
    owes: [u64; 12],
    pot: u64,
    reserve: u64,
}

impl Chama {
    fn new() -> Chama {
        Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
    }

    fn apply(&mut self, e: &Entry) -> Result<(), String> {
        if e.member < 1 || e.member > 12 {
            return Err(format!("no member {}", e.member));
        }
        let i = (e.member - 1) as usize;
        let amount = u64::from(e.amount);
        match e.kind {
            Kind::Contrib if e.amount != 1000 => {
                return Err(format!("a contribution is 1000, not {}", e.amount));
            }
            // the treasurer's rule about who may take the pot goes here
            Kind::Payout if amount > self.pot => {
                return Err(format!("the pot holds {}, not {}", self.pot, amount));
            }
            Kind::Loan if self.owes[i] > 0 || amount > self.reserve => {
                return Err("no loan".to_string());
            }
            Kind::Repay if amount > self.owes[i] => {
                return Err("repays too much".to_string());
            }
            _ => {}
        }
        match e.kind {
            Kind::Contrib => {
                self.paid[i] += amount;
                self.pot += amount;
            }
            Kind::Payout => {
                self.pot -= amount;
                self.received[i] += amount;
            }
            Kind::Fine => self.reserve += amount,
            Kind::Loan => {
                self.reserve -= amount;
                self.owes[i] = amount + amount / 10;
            }
            Kind::Repay => {
                self.owes[i] -= amount;
                self.reserve += amount;
            }
        }
        Ok(())
    }

    fn pot(&self) -> u64 { self.pot }
    fn reserve(&self) -> u64 { self.reserve }
    fn received(&self, member: u8) -> u64 { self.received[member as usize - 1] }
}

fn main() {
    let mut chama = Chama::new();
    let mut week = Vec::new();
    for id in 1..=12 {
        week.push(Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 });
    }
    week.push(Entry { week: 1, member: 2, kind: Kind::Payout, amount: 12000 });
    week.push(Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 });
    week.push(Entry { week: 1, member: 3, kind: Kind::Fine, amount: 50 });

    for e in &week {
        if let Err(why) = chama.apply(e) {
            println!("refused: {}", why);
        }
    }
    println!("pot {}, reserve {}", chama.pot(), chama.reserve());
    for id in [1, 2] {
        println!("{} received {}", name_of(id), chama.received(id));
    }
    let _ = chama.paid;
}
```

```rust-solution
const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

fn name_of(id: u8) -> &'static str {
    NAMES[id as usize - 1]
}

fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

struct Chama {
    paid: [u64; 12],
    received: [u64; 12],
    owes: [u64; 12],
    pot: u64,
    reserve: u64,
}

impl Chama {
    fn new() -> Chama {
        Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
    }

    fn apply(&mut self, e: &Entry) -> Result<(), String> {
        if e.member < 1 || e.member > 12 {
            return Err(format!("no member {}", e.member));
        }
        let i = (e.member - 1) as usize;
        let amount = u64::from(e.amount);
        match e.kind {
            Kind::Contrib if e.amount != 1000 => {
                return Err(format!("a contribution is 1000, not {}", e.amount));
            }
            Kind::Payout if e.member != payee(e.week) => {
                return Err(format!("week {} pot goes to {}, not {}", e.week, name_of(payee(e.week)), name_of(e.member)));
            }
            Kind::Payout if amount > self.pot => {
                return Err(format!("the pot holds {}, not {}", self.pot, amount));
            }
            Kind::Loan if self.owes[i] > 0 || amount > self.reserve => {
                return Err("no loan".to_string());
            }
            Kind::Repay if amount > self.owes[i] => {
                return Err("repays too much".to_string());
            }
            _ => {}
        }
        match e.kind {
            Kind::Contrib => {
                self.paid[i] += amount;
                self.pot += amount;
            }
            Kind::Payout => {
                self.pot -= amount;
                self.received[i] += amount;
            }
            Kind::Fine => self.reserve += amount,
            Kind::Loan => {
                self.reserve -= amount;
                self.owes[i] = amount + amount / 10;
            }
            Kind::Repay => {
                self.owes[i] -= amount;
                self.reserve += amount;
            }
        }
        Ok(())
    }

    fn pot(&self) -> u64 { self.pot }
    fn reserve(&self) -> u64 { self.reserve }
    fn received(&self, member: u8) -> u64 { self.received[member as usize - 1] }
}

fn main() {
    let mut chama = Chama::new();
    let mut week = Vec::new();
    for id in 1..=12 {
        week.push(Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 });
    }
    week.push(Entry { week: 1, member: 2, kind: Kind::Payout, amount: 12000 });
    week.push(Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 });
    week.push(Entry { week: 1, member: 3, kind: Kind::Fine, amount: 50 });

    for e in &week {
        if let Err(why) = chama.apply(e) {
            println!("refused: {}", why);
        }
    }
    println!("pot {}, reserve {}", chama.pot(), chama.reserve());
    for id in [1, 2] {
        println!("{} received {}", name_of(id), chama.received(id));
    }
    let _ = chama.paid;
}
```

It is worth pausing on how little the engine is. Five fields, seven functions, two `match`es; a page of code. Yet it is a complete account of a financial institution's rules, the same rules that a chama of twelve smiths in Nairobi, a susu in Accra, an esusu in Ibadan and a stokvel in Soweto keep with a tin and an exercise book and a trusted treasurer. Those institutions have moved real savings among ordinary people for generations without a bank's vault or a court's seal, held together by rules every member can recite and a treasurer who will not break them. That those rules fit in a page of Rust is not a coincidence. Good rules are small. A thing that is right is usually short, and when a program and an institution turn out to have the same shape, it is because both were shaped by the same truth about money and trust.

### Letter 22: On Closures and the Instruction Slip

Dear Reader,

The engine of the last letter has its rules written into it: a fine is whatever the entry says, a contribution is 1,000, a loan costs 10%. But some rules the chama wants to *hand to* a piece of code rather than bake into it. Which members to remind on Saturday; how to compute a fine from the number of days late; what to do with each line that fails to parse. In each case one part of the program knows *how to walk through the work* and another part knows *what to do at each step*, and the second must be passed to the first. A function is a way to name a computation. A *closure* is a way to hand one over, together with the facts it needs.

Here is the problem in its smallest form. The chama's fine is 50 shillings. A function that computes a member's fine from how many days late they are needs that 50:

```rust
// does not compile
fn main() {
    let fine = 50u64;
    fn late_fine(days_late: u32) -> u64 {
        if days_late > 0 { fine } else { 0 }
    }
    println!("{}", late_fine(2));
}
```

```text
error[E0434]: can't capture dynamic environment in a fn item
 --> src/main.rs:5:28
  |
5 |         if days_late > 0 { fine } else { 0 }
  |                            ^^^^
  |
  = help: use the `|| { ... }` closure form instead
```

A `fn` is just code, an address in the program's text; it has nowhere to keep the `50`. The compiler's `help` is the whole lesson: use the closure form, `|args| body`, which may refer to the variables around it:

```rust
use std::mem::size_of_val;

fn main() {
    let fine = 50u64;
    let late_fine = |days_late: u32| if days_late > 0 { fine } else { 0 };  // borrows `fine`
    let slip = move |days_late: u32| if days_late > 0 { fine } else { 0 };  // copies `fine` in
    let double = |x: u64| x * 2;                                            // captures nothing

    println!("{} {} {}", late_fine(2), slip(0), double(25));
    println!("sizes: {} {} {}", size_of_val(&late_fine), size_of_val(&slip), size_of_val(&double));
}
```

```text
100 0 50
sizes: 8 8 0
```

**What the machine does.** That last line is Law I at work, and it tells you exactly what a closure is. `late_fine` is eight bytes: a pointer to `fine`, because it *borrows* it. `slip` is eight bytes: the `u64` itself, because `move` *copied* it in. `double` is zero bytes, because it captures nothing and so is pure code. For each closure the compiler writes a small anonymous struct holding whatever it captured, and a method that runs the body. Here, roughly, is what it builds for `late_fine`, written out by hand:

```rust
struct LateFine<'a> {
    fine: &'a u64,
}

impl<'a> LateFine<'a> {
    fn call(&self, days_late: u32) -> u64 {
        if days_late > 0 { *self.fine } else { 0 }
    }
}

fn main() {
    let fine = 50u64;
    let late_fine = LateFine { fine: &fine };
    println!("{}", late_fine.call(2));
}
```

That is all a closure is: a struct of captures plus one method, with a name you never see. Because it is a struct, everything in Part III applies to it: a closure that borrows `fine` holds a shared borrow for as long as it lives (Letter 16), a `move` closure owns what it captured (Letter 15), and when the closure is dropped its captures are dropped with it (Letter 18). And because each closure has its own type, a function that takes a closure as a generic parameter is compiled separately for each closure passed to it, and the call is usually inlined, so that `total_fines(&days, |d| ...)` compiles to the same machine code as a loop with the arithmetic written in.

**C and Go.** C has function pointers but no closures, so the C programmer builds the struct of captures by hand and passes it as an untyped `void *`, the "context" argument you will find in every C library with callbacks:

```c
#include <stdio.h>

typedef unsigned long (*rule_fn)(unsigned days_late, void *ctx);

static unsigned long flat_fine(unsigned days_late, void *ctx) {
    unsigned long fine = *(unsigned long *)ctx;
    return days_late > 0 ? fine : 0;
}

static unsigned long total_fines(const unsigned *days, int n, rule_fn rule, void *ctx) {
    unsigned long sum = 0;
    for (int i = 0; i < n; i++) sum += rule(days[i], ctx);
    return sum;
}

int main(void) {
    unsigned days[] = {0, 2, 0, 1};
    unsigned long fine = 50;
    printf("%lu\n", total_fines(days, 4, flat_fine, &fine));
    return 0;
}
```

Look closely and you will see a Rust closure taken apart: `flat_fine` is the method, `&fine` is the struct of captures, and the `void *` is the place where C's type system gives up; nothing checks that `ctx` really points to an `unsigned long`. Rust's closure is this same pair, glued together and typed. Go has real closures, and they capture variables *by reference*, with escape analysis moving the captured variables to the heap when the closure outlives the function:

```go
func makeFineRule(fine uint64) func(uint32) uint64 {
	return func(daysLate uint32) uint64 {
		if daysLate > 0 {
			return fine
		}
		return 0
	}
}
```

Go's closures are pleasant and the collector makes them safe. Their one famous trap, loop variables shared by every closure created in a loop, was fixed in Go 1.22 by giving each iteration its own variable. Rust never had that trap, because a closure that borrows the loop variable cannot outlive the iteration, and one that needs to must `move` it.

**Three kinds of closure.** The struct-and-method picture explains Rust's three closure traits at once, because the method can take its struct in the three ways of Letter 19:

- `Fn`: the method takes `&self`. The closure only *reads* its captures, so it may be called any number of times, even from several places at once. A fine rule is `Fn`.
- `FnMut`: the method takes `&mut self`. The closure *changes* its captures, a counter or a list it adds to, so it may be called many times but by one caller at a time.
- `FnOnce`: the method takes `self`. The closure *gives away* something it captured, so it can be called only once.

The compiler decides which traits a closure implements from what its body does, and a function that accepts a closure says which it needs. Here are all three in the chama's work:

```rust
fn total_fines<F: Fn(u32) -> u64>(days_late: &[u32], rule: F) -> u64 {
    let mut sum = 0;
    for &d in days_late {
        sum += rule(d);
    }
    sum
}

fn each_late<F: FnMut(&str)>(names: &[&str], days_late: &[u32], mut note: F) {
    for (name, &d) in names.iter().zip(days_late) {
        if d > 0 {
            note(name);
        }
    }
}

fn make_fine_rule(fine: u64) -> impl Fn(u32) -> u64 {
    move |days_late| if days_late > 0 { fine } else { 0 }
}

fn main() {
    let names = ["Achieng", "Kamau", "Otieno", "Njeri"];
    let days_late = [0, 2, 0, 1];

    let canon = make_fine_rule(50);                        // Fn: only reads what it holds
    println!("fines this week: {}", total_fines(&days_late, &canon));

    let mut late: Vec<String> = Vec::new();
    each_late(&names, &days_late, |name| late.push(name.to_string()));   // FnMut: changes what it captured
    println!("late: {}", late.join(", "));

    let pot = String::from("KSh 12000 from the tin");
    let hand_over = move || pot;                           // FnOnce: gives away what it captured
    println!("Achieng receives {}", hand_over());
}
```

Add a second `hand_over();` at the end and the compiler explains, in its own words: `closure cannot be invoked more than once because it moves the variable 'pot' out of its environment`. The pot cannot be handed over twice. Notice also `make_fine_rule`, a function that *returns* a closure: it must be a `move` closure, because the `fine` parameter dies when the function returns, and a closure that merely borrowed it would be the dangling key of Letter 14. `impl Fn(u32) -> u64` in the return type says "some closure type, which I will not name, that you may call with a `u32`".

Now the isomorphism, and it is a precise one. When Achieng needs a jiko liner made and must go out to buy sheet, she does not stand over Baraka; she writes him an instruction slip, a smaller thing than the order book of Letter 1: not a whole jiko described once for every jiko, but one job carrying its own measurements. "Cut a liner, 28 centimetres across, from the good sheet." The slip carries two things: an instruction, which is the code, and the measurements, which are the captured environment. A bare instruction with no measurements, "sweep the bench", is a plain function; it needs nothing from its surroundings. Now look at the different ways a slip can carry its measurements. One slip says "use the measurement on the board by my bench": it *refers* to something that stays where it is, and Achieng must not rub the board out while Baraka is working from it; that is a closure that borrows, `Fn` with a reference inside. Another slip has "28 cm" written on the slip itself, copied from the board, so Baraka may take it anywhere, to another shed or home overnight, and the board may be wiped; that is a `move` closure, and it is exactly the slip you must write when the job will outlive your presence, as `make_fine_rule` does. A third slip says "each time you finish one, add a tick on the tally sheet": it changes something it was given, so only one apprentice may hold it at a time; that is `FnMut`. And the last is a voucher, "collect the pot from Kamau and bring it here": once it has been used, the pot has moved and the voucher is spent; that is `FnOnce`. C's version of the slip is an instruction with a separate envelope of measurements that nobody has labelled, and the apprentice must guess what is inside. The kinds of slip were in use at Kamukunji long before Rust named them, because they are the only ways an instruction can carry what it needs: by pointing at it, by copying it, by being allowed to change it, or by taking it away.

**A practitioner's secret.** Accept closures as generics, `F: Fn(u32) -> u64` or `impl Fn(u32) -> u64`, which the compiler specialises and inlines; reach for `Box<dyn Fn(u32) -> u64>` only when you must keep *different* closures in one place, such as a list of rules chosen while the program runs, and accept the small cost of an indirect call (Letter 27 weighs it). And learn the small idiom that makes `move` closures pleasant: `move` moves *every* captured variable, so when you need to give a closure its own copy of something and keep the original, clone it into a new name *first*, `let name_for_thread = name.clone();`, and let the `move` closure capture the clone. You will use this daily once threads arrive in Letter 36.

```rust-exercise
//! task: The chama voted that a late contribution costs KSh 50, and Kamau keeps that number in `fine`. In week 3 Kamau was two days late and Njeri one. The starter writes the fine rule as a nested `fn`, which cannot see `fine`, and the compiler refuses. Rewrite the rule as a closure that captures `fine`, so the program prints each late member's fine and the week's total.
//! expect: Kamau is late: fine 50
//! expect: Njeri is late: fine 50
//! expect: week 3 fines: 100 to the reserve
//! hint: Replace the `fn late_fine` item with `let late_fine = |days: u32| if days > 0 { fine } else { 0 };`. The call sites stay the same.
fn main() {
    let fine: u64 = 50; // the chama's rule, as voted
    let names = ["Achieng", "Kamau", "Otieno", "Njeri"];
    let days_late = [0u32, 2, 0, 1];

    fn late_fine(days: u32) -> u64 {
        if days > 0 { fine } else { 0 }
    }

    let mut total = 0;
    for (name, &days) in names.iter().zip(&days_late) {
        let f = late_fine(days);
        if f > 0 {
            println!("{} is late: fine {}", name, f);
        }
        total += f;
    }
    println!("week 3 fines: {} to the reserve", total);
}
```

```rust-solution
fn main() {
    let fine: u64 = 50; // the chama's rule, as voted
    let names = ["Achieng", "Kamau", "Otieno", "Njeri"];
    let days_late = [0u32, 2, 0, 1];

    let late_fine = |days: u32| if days > 0 { fine } else { 0 };

    let mut total = 0;
    for (name, &days) in names.iter().zip(&days_late) {
        let f = late_fine(days);
        if f > 0 {
            println!("{} is late: fine {}", name, f);
        }
        total += f;
    }
    println!("week 3 fines: {} to the reserve", total);
}
```

What delights me about the closure is how it dissolves a distinction we thought was fundamental, between code and data. The slip in Baraka's hand is both: an instruction and the facts it needs, carried together as one object that can be handed on, kept, or spent. In the machine it is just a small struct and an address to jump to. In the workshop it is a scrap of paper with a measurement on it. In both, it is the same answer to the same need: to send a piece of your intention somewhere you will not be, with everything it requires to be carried out faithfully when you are gone.

### Letter 23: On Iterators and the Pipeline of Smiths

Dear Reader,

In Letter 5 we built `wc` and quoted Doug McIlroy's statement of the Unix philosophy: "Write programs that do one thing and do it well. Write programs to work together. Write programs to handle text streams, because that is a universal interface." Now I want to show you that Rust took the second sentence of that philosophy and moved it *inside* the language. The thing that lets small Unix programs work together, the pipe, has a direct descendant in Rust, the iterator, and once you see the family resemblance you will write better programs in both.

Here is a page of Kamau's ledger in the text format of Letter 5, saved as `ledger.txt`:

```text
2 Achieng contrib 1000
2 Kamau contrib 1000
2 Otieno contrib 1000
2 Otieno fine 50
2 Kamau payout 12000
3 Baraka contrib 1000
3 Baraka fine 50
3 Otieno contrib 1000
3 Otieno fine 50
```

Kamau wants to know who has been fined, and how often. A Unix user answers in one line, by joining five small tools that each do one thing:

```text
$ cat ledger.txt | grep ' fine ' | cut -d' ' -f2 | sort | uniq -c
   1 Baraka
   2 Otieno
```

`cat` produces lines; `grep` keeps the fine lines; `cut` keeps the second field, the name; `sort` brings equal names together; `uniq -c` counts each run. No tool knows about the others. Each reads a stream of lines and writes a stream of lines, and the shell connects them. Now the same thing in Rust:

```rust
const LEDGER: &str = "\
2 Achieng contrib 1000
2 Kamau contrib 1000
2 Otieno contrib 1000
2 Otieno fine 50
2 Kamau payout 12000
3 Baraka contrib 1000
3 Baraka fine 50
3 Otieno contrib 1000
3 Otieno fine 50
";

fn main() {
    let mut fined: Vec<&str> = LEDGER
        .lines()                                              // cat
        .filter(|line| line.contains(" fine "))               // grep ' fine '
        .filter_map(|line| line.split_whitespace().nth(1))    // cut -d' ' -f2
        .collect();
    fined.sort();                                             // sort
    for run in fined.chunk_by(|a, b| a == b) {                // uniq -c
        println!("{:>4} {}", run.len(), run[0]);
    }
}
```

It prints the same two lines. The resemblance is not decoration. Each stage is a small, general tool that knows nothing of the others; each takes a stream of items and yields a stream of items; and the program is the *composition*. Law III, composition before complexity, in its home.

**The small interface underneath.** Every stage above is an *iterator*, and an iterator is anything that implements this trait from the standard library, shown here in its essential form:

```text
trait Iterator {
    type Item;
    fn next(&mut self) -> Option<Self::Item>;
}
```

One method. Call `next`; get `Some(item)` while there are items, then `None`. That is the whole contract, and it is Pike's ideal of a small interface ("The bigger the interface, the weaker the abstraction") carried out to the letter. Everything else, `filter`, `map`, `take`, `sum`, `collect` and dozens more, is a *provided* method built on that one, which you get for free the moment you write `next`. Let us write one. The chama's rotation is an endless sequence of (week, payee) pairs, so it is naturally an iterator:

```rust
const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

/// The rotation of Letter 4, as an endless stream of (week, payee id).
struct Rotation {
    week: u16,
}

impl Iterator for Rotation {
    type Item = (u16, u8);
    fn next(&mut self) -> Option<(u16, u8)> {
        self.week += 1;
        let payee = ((self.week - 1) % 12 + 1) as u8;
        Some((self.week, payee))
    }
}

fn main() {
    for (week, id) in (Rotation { week: 0 }).skip(10).take(4) {
        println!("week {:>2}: {}", week, NAMES[id as usize - 1]);
    }
}
```

```text
week 11: Nyambura
week 12: Baraka
week 13: Achieng
week 14: Kamau
```

`Rotation` never returns `None`; it would go on forever (or, strictly, until the `u16` week overflowed, far beyond any chama's life). And yet the program finishes at once. That is because iterators are **lazy**.

**What the machine does.** An adaptor like `filter` or `map` does no work when you call it. It returns a small struct that *wraps* the iterator before it, holding the closure you gave it (Letter 22). Chain three adaptors and you have three nested structs; their type is something like `Take<Skip<Rotation>>` or `Map<Filter<Lines, F1>, F2>`. Nothing happens until something at the end of the chain calls `next`: a `for` loop, or a consumer such as `sum`, `count`, `collect`. Then the outermost struct asks the one inside it for an item, which asks the one inside it, down to the source; one item travels up through every stage, and only then is the next one fetched. Watch it:

```rust
fn main() {
    let weeks = (1..=3)
        .map(|w| {
            println!("  map sees week {}", w);
            w * 1000
        })
        .filter(|amount| {
            println!("  filter sees {}", amount);
            *amount > 1000
        });
    println!("nothing has happened yet");
    let total: u32 = weeks.sum();
    println!("total {}", total);
}
```

```text
nothing has happened yet
  map sees week 1
  filter sees 1000
  map sees week 2
  filter sees 2000
  map sees week 3
  filter sees 3000
total 5000
```

Item by item, pulled from the end. This is why `take(4)` on an endless rotation is safe: `take` simply stops asking after four. It is also why no intermediate `Vec` is built between stages: the only allocation in the fine-counting program is the one `collect` makes at the end, because `sort` needs everything at once. (`sort` is the one Unix tool in the pipeline that must read all its input before writing anything, and the Rust version has to stop and gather for exactly the same reason.)

And the cost? Because every closure has its own type and every adaptor is generic, the compiler sees the whole chain as one piece of concrete code and, in an optimised build, usually inlines it into a single loop, the loop you would have written by hand. The source's favourite example:

```rust
fn main() {
    let total: u32 = (1..=6).filter(|n| n % 2 == 0).map(|n| n * n).sum();

    let mut by_hand = 0;
    for n in 1..=6 {
        if n % 2 == 0 {
            by_hand += n * n;
        }
    }

    println!("{} {}", total, by_hand); // 4 + 16 + 36 = 56, both ways
}
```

Do not take "usually compiles to the same loop" on faith, from me or anyone; Law VI says measure, and Letter 46 will show you how to look at the generated assembly with `rustc -O --emit=asm` or the Compiler Explorer and see for yourself.

**C and Go.** C has no iterators; it has the `for` loop and pointer arithmetic, and every pipeline is written out by hand as one loop with the stages inlined in your head. That is efficient and, for a five-stage question, error-prone. Go's `for ... range` iterates over slices, maps, channels and strings, and since Go 1.23 it can range over functions too (the `iter.Seq` types), which brings Go much closer to Rust's model; but Go's standard library still offers few adaptors, and the idiomatic Go answer to Kamau's question is a loop with an `if`. That is not a weakness Go is ashamed of. Pike would say a plain loop is clear, and "Clear is better than clever." Rust's bet is that a chain of named stages, `filter`, `map`, `sum`, is *clearer* than a loop once you know the words, because each stage says what it does, and the compiler turns it back into the loop anyway.

Now the isomorphism, which the title already gives away. Walk the row at Kamukunji where debes are made. One smith cuts flat sheet from opened oil drums. The next rolls the sheet and seams it. The next fits and seams the base. The last fits the handle and checks for leaks. Each does one thing well and knows nothing of the others' tools; a piece passes from hand to hand; and nobody waits for the whole day's cutting to be finished before the rolling begins. That is the pipe, and that is the iterator chain: stages that compose because each takes one piece and hands on one piece. Now notice the thing Rust adds, which a good row also does: the work is driven from the *end*. When a customer at the front orders four debes, the finisher asks the smith who fits the bases for one, who asks the roller, who asks the cutter; when four are done, the asking stops, and no sheet is cut for debes nobody ordered. That is laziness, and `take(4)` is the customer's order. `filter` is the smith who sets aside a cracked sheet rather than passing it on; `map` is any smith who turns what he receives into something new; `collect` is the stack of finished debes at the front of the shed; and the one stage that must wait for everything, `sort`, is the smith who arranges the whole day's output by size and cannot begin until the last piece arrives. The row organised itself this way for the reason the iterator does: it is the arrangement in which small specialists compose, nothing is made that is not wanted, and nothing waits in a heap between benches.

**A practitioner's secret.** Because iterators are lazy, an adaptor whose result you throw away does nothing at all. The classic mistake is to use `map` for its side effects, updating a total inside the closure, and never consume the result. The compiler does warn you, in words worth knowing by heart:

```text
warning: unused `Map` that must be used
   = note: iterators are lazy and do nothing unless consumed
```

but a warning is easily lost among others. Keep a simple rule: `map` is for *transforming* items, and a chain should end in a consumer that uses them (`sum`, `collect`, `count`, `max`); when the point of the work is a side effect, end the chain with `for_each`, or better, write a plain `for` loop over the chain, which says "now do something with each" more loudly than any adaptor. The second secret: collect once, at the end. A `.collect::<Vec<_>>()` in the middle of a chain is a storeroom trip (Letter 13) that buys nothing unless the next stage really needs everything at once, as `sort` does.

```rust-exercise
//! task: Kamau wants each member's total contributions (contributions only, not fines or payouts) from a page of the text ledger, printed in member order for members who paid something. The starter builds a fine iterator chain that ends in `map`, which is lazy, so nothing is ever added and nothing prints. Make the last stage actually run.
//! expect: Achieng 2000
//! expect: Kamau 2000
//! expect: Otieno 1000
//! hint: Iterators do nothing unless consumed. Replace the last `.map(...)` with `.for_each(...)` (or turn the chain into a `for` loop) so each contribution is added to `totals`.
const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

const LEDGER: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Achieng payout 12000
2 Achieng contrib 1000
2 Kamau contrib 1000
2 Otieno fine 50
";

fn id_of(name: &str) -> Option<usize> {
    NAMES.iter().position(|n| *n == name)
}

fn main() {
    let mut totals = [0u64; 12];
    LEDGER
        .lines()
        .map(|line| line.split_whitespace().collect::<Vec<&str>>())
        .filter(|f| f.len() == 4 && f[2] == "contrib")
        .map(|f| {
            if let (Some(i), Ok(amount)) = (id_of(f[1]), f[3].parse::<u64>()) {
                totals[i] += amount;
            }
        });
    for (name, total) in NAMES.iter().zip(totals) {
        if total > 0 {
            println!("{} {}", name, total);
        }
    }
}
```

```rust-solution
const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

const LEDGER: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Achieng payout 12000
2 Achieng contrib 1000
2 Kamau contrib 1000
2 Otieno fine 50
";

fn id_of(name: &str) -> Option<usize> {
    NAMES.iter().position(|n| *n == name)
}

fn main() {
    let mut totals = [0u64; 12];
    LEDGER
        .lines()
        .map(|line| line.split_whitespace().collect::<Vec<&str>>())
        .filter(|f| f.len() == 4 && f[2] == "contrib")
        .for_each(|f| {
            if let (Some(i), Ok(amount)) = (id_of(f[1]), f[3].parse::<u64>()) {
                totals[i] += amount;
            }
        });
    for (name, total) in NAMES.iter().zip(totals) {
        if total > 0 {
            println!("{} {}", name, total);
        }
    }
}
```

There is a thread that runs from the shell of the 1970s to the iterator in your editor today, and I find it moving to follow it. McIlroy saw that programs should be small and should fit together through a common interface; the pipe made the interface a stream of lines; Rust made it a stream of anything, one method wide, checked by the compiler and compiled down to a loop. The same idea works on a row of debe-makers in Nairobi, where each smith takes one piece and hands on one piece, and the customer's order pulls the work through. A good idea does not belong to one medium. It belongs to the problem, and it is found again by everyone who solves the problem well.

### Letter 24: On the Query Engine and the Secretary's Questions

Dear Reader,

At every monthly meeting of the chama there comes a moment when the business is done and the questions begin. Who has not paid for this week? How much have the fines brought in since January? What has Otieno put in altogether? Who is carrying the biggest loan? Kamau, as secretary, answers them all from the ledger book, and he answers them in a particular way that I want you to notice, because it is the design of this letter's program. He does not keep a separate list of fines, another of loans, another for each member. He keeps *one* book, and for each question he reads that book *with the question in mind*: running his finger down the type column and stopping only at fines; or down the week column and stopping only at week 3; or both at once. Every answer comes from the same pages. And no question is answered until someone asks it.

Last letter gave us the tools to build exactly this: iterators, lazy and composable. Letter 20 gave us `Entry`. Now we put them together into a *query engine*: a handful of small functions, each a sieve that narrows a stream of entries, and a handful of folds that turn a stream into an answer. Pike's Rule 5 told us that if the data is right the algorithms will be self-evident, and you will see that the log of entries, one `Vec<Entry>`, is all the data a query engine needs.

**The sieves.** Each takes any iterator of entries and returns a narrower one. The key is the return type, `impl Iterator<Item = &'a Entry>`: "some iterator, whose exact type I will not name, that yields references to entries borrowed from the same log you gave me". Because the result is itself an iterator over the same kind of thing, the sieves *compose*: the output of one can be the input of another, in any order, as many as you like.

**The folds.** A fold consumes a stream and produces a value: a total, a count, a largest, a list. `sum`, `count`, `max_by_key` and `collect` are folds the standard library already provides; we add one, `total`, for shillings.

**The build.** Here is the engine, a month of the chama's log, and Kamau's questions:

```rust
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

fn name_of(id: u8) -> &'static str {
    NAMES[id as usize - 1]
}

// Sieves: each takes a stream of entries and hands on a narrower stream.
fn of_kind<'a>(entries: impl Iterator<Item = &'a Entry>, kind: Kind) -> impl Iterator<Item = &'a Entry> {
    entries.filter(move |e| e.kind == kind)
}

fn in_week<'a>(entries: impl Iterator<Item = &'a Entry>, week: u16) -> impl Iterator<Item = &'a Entry> {
    entries.filter(move |e| e.week == week)
}

fn by_member<'a>(entries: impl Iterator<Item = &'a Entry>, member: u8) -> impl Iterator<Item = &'a Entry> {
    entries.filter(move |e| e.member == member)
}

// Folds: each turns a stream into an answer.
fn total<'a>(entries: impl Iterator<Item = &'a Entry>) -> u64 {
    entries.map(|e| u64::from(e.amount)).sum()
}

/// Members with no contribution in the given week.
fn unpaid(log: &[Entry], week: u16) -> impl Iterator<Item = u8> + '_ {
    (1..=12u8).filter(move |&id| {
        let mine = by_member(in_week(log.iter(), week), id);
        of_kind(mine, Kind::Contrib).next().is_none()
    })
}

/// A month of the chama: weeks 1 to 3.
fn month() -> Vec<Entry> {
    let mut log = Vec::new();
    for week in 1..=3u16 {
        for member in 1..=12u8 {
            if week == 3 && (member == 2 || member == 4) {
                continue; // Kamau and Njeri have not yet paid for week 3
            }
            log.push(Entry { week, member, kind: Kind::Contrib, amount: 1000 });
        }
        if week < 3 {
            log.push(Entry { week, member: week as u8, kind: Kind::Payout, amount: 12000 });
        }
    }
    log.push(Entry { week: 2, member: 3, kind: Kind::Fine, amount: 50 });   // Otieno, late
    log.push(Entry { week: 2, member: 12, kind: Kind::Fine, amount: 50 });  // Baraka, late
    log.push(Entry { week: 3, member: 5, kind: Kind::Fine, amount: 50 });   // Mutua, late
    log.push(Entry { week: 3, member: 12, kind: Kind::Loan, amount: 100 }); // Baraka, for a file
    log.push(Entry { week: 3, member: 9, kind: Kind::Loan, amount: 50 });   // Auma, for solder
    log
}

fn main() {
    let log = month();

    let missing: Vec<&str> = unpaid(&log, 3).map(name_of).collect();
    println!("Who has not paid for week 3?  {}", missing.join(", "));

    println!("What have fines brought in?   KSh {}", total(of_kind(log.iter(), Kind::Fine)));

    let otieno = by_member(log.iter(), 3);
    println!("What has Otieno put in?       KSh {}", total(of_kind(otieno, Kind::Contrib)));

    let week2_in = total(of_kind(in_week(log.iter(), 2), Kind::Contrib));
    let week2_out = total(of_kind(in_week(log.iter(), 2), Kind::Payout));
    println!("Week 2, in and out?           KSh {} in, KSh {} out", week2_in, week2_out);

    if let Some(big) = of_kind(log.iter(), Kind::Loan).max_by_key(|e| e.amount) {
        println!("The largest loan?             {} borrowed KSh {}", name_of(big.member), big.amount);
    }
}
```

```text
Who has not paid for week 3?  Kamau, Njeri
What have fines brought in?   KSh 150
What has Otieno put in?       KSh 3000
Week 2, in and out?           KSh 12000 in, KSh 12000 out
The largest loan?             Baraka borrowed KSh 100
```

Read the queries in `main` aloud and you will hear Kamau's voice. "The contributions, in week 2, totalled." `total(of_kind(in_week(log.iter(), 2), Kind::Contrib))` says that, inside out. Each question is a composition of smaller questions, and no new function was needed for any of them. The most interesting is `unpaid`, because it composes sieves *inside* a sieve: for each member id from 1 to 12, it asks "the entries for this member, in this week, of kind contribution: is there even one?", and keeps the members for whom the answer is no. `.next().is_none()` is the cheapest possible way to ask "is this stream empty?": it pulls at most one item and stops. That is laziness paying its way: the moment Kamau's finger finds Achieng's week-3 contribution, it stops looking for more.

**What the machine does.** No query here allocates anything until a `collect` at the very end, and only the "who has not paid" question collects at all, into a `Vec` of at most twelve names. Every sieve is a small struct holding the iterator before it and a closure holding the value it filters on, a `Kind` (one byte), a week (two bytes), a member id (one byte). The whole stack of sieves for "contributions in week 2" is a few bytes on the bench (Letter 13) wrapping a pointer into the log, and the compiler, which knows every type in the chain, fuses it into one pass over the entries. The log itself is borrowed, never copied: each sieve yields `&Entry`, a reference into Kamau's one book. Running five questions over the log is five passes over a few hundred eight-byte entries, which on any machine you are likely to own is less time than it takes to read this sentence. When the log is a million entries long, you will want an index (Letter 28 builds one), and you will measure before you build it (Law VI).

**Why `move`?** Look at each sieve's closure: `move |e| e.kind == kind`. The closure is returned *out of* `of_kind` inside the `Filter` struct, and `kind` is a parameter of `of_kind` that dies when the function returns. A closure that merely borrowed `kind` would carry a dangling key (Letter 14), and the compiler refuses it:

```text
error[E0373]: closure may outlive the current function, but it borrows `kind`, which is owned by the current function
```

with the helpful note `to force the closure to take ownership of 'kind' (and any other referenced variables), use the 'move' keyword`. Since `Kind` is `Copy`, moving it is copying one byte into the slip (Letter 22). You will meet this error in the exercise, and now you know why it is right.

**C and Go.** In C each of Kamau's questions is its own loop, with the conditions written inline; composing two questions means writing a third loop with both conditions. That is fine for five questions and tiresome for fifty, and every loop is another chance for an off-by-one. Go would write the same loops, or (since Go 1.23) functions returning `iter.Seq[*Entry]` that can be composed much as ours are. And in SQL, which is what most of the world uses for questions like these, Kamau's question is `SELECT SUM(amount) FROM entries WHERE week = 2 AND kind = 'contrib'`. Look at the shape of that: a source, then sieves (`WHERE`), then a fold (`SUM`). Our query engine is the same shape, built from the language itself, with the compiler checking that every column exists and every comparison is between things of the same type. A database is, at its heart, this letter plus storage (Letters 26 and 35), indexes (Letter 28) and a language for writing the questions down (Letters 41 to 43).

Now let me draw out the isomorphism properly. Give Kamau a set of stencils, the kind a careful clerk or a teacher with a pile of mark sheets might cut for himself: strips of card with windows in them. One strip has a window that shows only the type column; laid against a page, it lets his eye run down and catch only the word "fine". Another has a window over the week column. Lay one stencil across the other and only the lines that pass through *both* windows are visible: fines in week 3. The stencils do not copy the book; they let him look at the book a certain way. They can be stacked in any order and the answer is the same. They can be carried from page to page. And a stencil laid on a book does nothing until he runs his finger down it. Every property of the query engine is in those strips of card: a sieve that borrows the log rather than copying it (`&'a Entry`), composition by stacking (`of_kind(in_week(...))`), order not mattering for filters, laziness (nothing read until the finger moves, `next` until the fold asks), and the fold itself, the running total he keeps in his head as his finger moves down. A question to a ledger has the same structure whether the ledger is paper or memory, because a question *is* a set of conditions on the record plus something to compute from what passes them; the stencil and the iterator are two ways of writing that structure down.

**A practitioner's secret.** Return iterators, not vectors, from query functions. A function that returns `Vec<&Entry>` has already decided, for every caller, to walk the whole log and allocate; a function that returns `impl Iterator<Item = &Entry>` lets the caller decide whether to `collect`, `count`, `sum`, take the first, or stop at `next().is_none()`. And when you write such a function in edition 2021 (this book's edition), learn the one extra mark it sometimes needs. A function like `unpaid`, which borrows the log and returns an iterator holding that borrow, must say so in its return type with `+ '_`; leave it off and rustc says `hidden type for 'impl Iterator<Item = u8>' captures lifetime that does not appear in bounds`, and suggests the fix. (Edition 2024 changed the rules so that the mark is usually unnecessary; you will see code written both ways, and now you know what the mark means: "this iterator borrows from my argument, so it cannot outlive it".)

```rust-exercise
//! task: Kamau answers three questions from weeks 4 to 6 of the log: who paid a contribution in week 4, what the fines brought in, and who took the largest loan. The sieve `of_kind` returns a closure that only borrows its `kind` parameter, which dies when the function returns, and the compiler refuses. Make the sieve own what it filters on, so all three answers print.
//! expect: paid in week 4: Achieng, Otieno, Mutua, Chebet
//! expect: total fines: 100
//! expect: largest loan: Kiprono 80
//! hint: Write the closure as `move |e| e.kind == kind`, as `in_week` already does. `Kind` is `Copy`, so moving it copies one byte into the closure.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

fn name_of(id: u8) -> &'static str {
    NAMES[id as usize - 1]
}

fn of_kind<'a>(entries: impl Iterator<Item = &'a Entry>, kind: Kind) -> impl Iterator<Item = &'a Entry> {
    entries.filter(|e| e.kind == kind)
}

fn in_week<'a>(entries: impl Iterator<Item = &'a Entry>, week: u16) -> impl Iterator<Item = &'a Entry> {
    entries.filter(move |e| e.week == week)
}

fn main() {
    let log = [
        Entry { week: 4, member: 1, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 4, member: 3, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 4, member: 5, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 4, member: 7, kind: Kind::Fine, amount: 50 },
        Entry { week: 4, member: 7, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 5, member: 2, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 5, member: 10, kind: Kind::Fine, amount: 50 },
        Entry { week: 5, member: 8, kind: Kind::Loan, amount: 80 },
        Entry { week: 5, member: 11, kind: Kind::Loan, amount: 20 },
        Entry { week: 6, member: 8, kind: Kind::Repay, amount: 88 },
    ];

    // 1. Who paid a contribution in week 4?
    let paid: Vec<&str> = of_kind(in_week(log.iter(), 4), Kind::Contrib).map(|e| name_of(e.member)).collect();
    println!("paid in week 4: {}", paid.join(", "));

    // 2. What have the fines brought in?
    let fines: u64 = of_kind(log.iter(), Kind::Fine).map(|e| u64::from(e.amount)).sum();
    println!("total fines: {}", fines);

    // 3. Who took the largest loan?
    if let Some(big) = of_kind(log.iter(), Kind::Loan).max_by_key(|e| e.amount) {
        println!("largest loan: {} {}", name_of(big.member), big.amount);
    }
}
```

```rust-solution
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const NAMES: [&str; 12] = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                           "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];

fn name_of(id: u8) -> &'static str {
    NAMES[id as usize - 1]
}

fn of_kind<'a>(entries: impl Iterator<Item = &'a Entry>, kind: Kind) -> impl Iterator<Item = &'a Entry> {
    entries.filter(move |e| e.kind == kind)
}

fn in_week<'a>(entries: impl Iterator<Item = &'a Entry>, week: u16) -> impl Iterator<Item = &'a Entry> {
    entries.filter(move |e| e.week == week)
}

fn main() {
    let log = [
        Entry { week: 4, member: 1, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 4, member: 3, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 4, member: 5, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 4, member: 7, kind: Kind::Fine, amount: 50 },
        Entry { week: 4, member: 7, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 5, member: 2, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 5, member: 10, kind: Kind::Fine, amount: 50 },
        Entry { week: 5, member: 8, kind: Kind::Loan, amount: 80 },
        Entry { week: 5, member: 11, kind: Kind::Loan, amount: 20 },
        Entry { week: 6, member: 8, kind: Kind::Repay, amount: 88 },
    ];

    // 1. Who paid a contribution in week 4?
    let paid: Vec<&str> = of_kind(in_week(log.iter(), 4), Kind::Contrib).map(|e| name_of(e.member)).collect();
    println!("paid in week 4: {}", paid.join(", "));

    // 2. What have the fines brought in?
    let fines: u64 = of_kind(log.iter(), Kind::Fine).map(|e| u64::from(e.amount)).sum();
    println!("total fines: {}", fines);

    // 3. Who took the largest loan?
    if let Some(big) = of_kind(log.iter(), Kind::Loan).max_by_key(|e| e.amount) {
        println!("largest loan: {} {}", name_of(big.member), big.amount);
    }
}
```

So Part IV closes with the chama's whole working life in view: a register and a ledger page (Letter 19), the kinds of entry and the entry itself (Letter 20), an engine that keeps the treasurer's rules (Letter 21), instruction slips for rules that are handed over (Letter 22), pipelines that carry entries from stage to stage (Letter 23), and now questions answered from one book without copying a line of it. Kamau has asked questions of his ledger for years with a finger and a strip of card, and every database in the world asks its questions in the same shape: a source, conditions, a fold. There is a deep economy in it. One book, kept well; many questions, asked lightly; each answer built from smaller answers. What we have found is not a trick of Rust but the grammar of asking, and it was there in the meeting under the tree before any of us came to write it down.

---

## Part V: Abstraction That Earns Its Keep

### Letter 25: On Traits and the Standard Fitting

Dear Reader,

By the end of the last Part we had the bones of the chama's software. Letter 20 gave us `Kind` and `Entry`, Letter 21 the engine `Chama` that applies an entry or refuses it, and Letter 24 the queries Kamau asks of the books. Every one of those pieces names concrete things: this struct, that vector, this string. Now a new kind of question arrives, and it arrives the way real questions do, from the members. Kamau wants the week's ledger printed on his screen. Achieng wants it saved to a file on her phone. Baraka, who is building the little ledger server you will meet in Letter 39, wants it sent down a network connection. And you, writing tests, want it collected in memory so you can compare it with what you expected. Four destinations. Must we write four functions that differ only in where the bytes go?

No. The problem is old, and its answer is the subject of this letter: agree on a fitting. Write the ledger once, to *anything that can take bytes*, and let each destination promise that it can.

**What the machine does.** A function call, at the bottom, is a jump to an address. If the address is fixed when the program is compiled, the function is fixed. To write a function that can send bytes to "any destination", the destination must carry with it the address of its own sending code. C programmers have done exactly this, by hand, for fifty years. The Unix kernel keeps, for every open file, a table of function pointers; reading a pipe and reading a disk file call different code through the same slot. In miniature:

```c
#include <stddef.h>

struct writer {
    void *self;                                        /* the destination's own state */
    long (*write)(void *self, const char *buf, size_t n);  /* its way of taking bytes */
};

void write_ledger(struct writer *w, const char *text, size_t n) {
    w->write(w->self, text, n);    /* an indirect call: jump to whatever address is in the slot */
}
```

Nothing checks that `self` matches the function in the slot; put a file's state beside a socket's function and C will happily jump. Go names the idea and checks it. An interface is a list of method signatures, and any type that has those methods satisfies it, without saying so:

```go
type Writer interface {
	Write(p []byte) (n int, err error)
}
```

Rust names it too, and calls it a **trait**. The difference from Go is that a type joins a trait by declaring it, in an `impl` block, so the promise is written down where you can find it. Here is the heart of the standard library's own writing trait, `std::io::Write`, trimmed to its essentials:

```rust
use std::io;

pub trait Write {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize>;
    fn flush(&mut self) -> io::Result<()>;
    // ...and provided methods built on those two: write_all, write_fmt, by_ref
}
```

Look at how little it asks. To be a `Write`, a type must do two things: take some bytes and say how many it took, and push out anything it is holding. Its sister `std::io::Read` asks even less, a single method, `fn read(&mut self, buf: &mut [u8]) -> io::Result<usize>`: fill this buffer as far as you can and tell me how far. Everything else a reader can do, `read_exact`, `read_to_end`, `read_to_string`, `bytes`, is written once, in the standard library, in terms of that one method, and every reader gets it free. This is why so much of the world fits these two traits: `File`, `TcpStream`, `Stdin` and `Stdout`, a `&[u8]` read from the front, a `Vec<u8>` written at the end, a `Cursor` over either. Rob Pike put the principle in the Go proverb that Letter 23 already leaned on for the iterator: "The bigger the interface, the weaker the abstraction." A trait with one method can be met by a thousand types. A trait with twenty methods will be met by two, and both of them badly.

**The build.** Two traits, then, will carry the chama's ledger out into the world. The first is `std::fmt::Display`, which says how a value looks to a person. Letter 20 gave `Kind` and `Entry` a `#[derive(Debug)]`, and `Debug` is for us, the programmers: it prints `Contrib` and `Entry { week: 1, member: 1, kind: Contrib, amount: 1000 }`. The text ledger of Letter 5 wants `1 Achieng contrib 1000`. The compiler cannot derive that, because only the treasurer knows what the human form of an entry is; so we write it, leaning on what earlier letters already built: Letter 19's `name_of` turns a member id into a name, and Letter 20's `Kind::name` gives each kind its ledger word. The second trait is `std::io::Write`, which says where the bytes go. We write the ledger function once, against the trait, and then hand it three different destinations, one of which we build ourselves.

```rust
use std::fmt;
use std::io::{self, Write};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

// Letter 19's register of members, and Letter 20's word for each kind.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

impl Kind {
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
}

impl fmt::Display for Kind {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.name())
    }
}

impl fmt::Display for Entry {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{} {} {} {}", self.week, name_of(self.member), self.kind, self.amount)
    }
}

/// A destination we build ourselves: it keeps nothing, it only counts.
struct Counter { bytes: usize, calls: usize }

impl Write for Counter {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.bytes += buf.len();
        self.calls += 1;
        Ok(buf.len())
    }
    fn flush(&mut self) -> io::Result<()> {
        Ok(())
    }
}

/// Written once. Works for a screen, a file, a socket, a Vec, a Counter.
fn write_ledger<W: Write>(out: &mut W, entries: &[Entry]) -> io::Result<()> {
    for e in entries {
        writeln!(out, "{}", e)?;
    }
    Ok(())
}

fn main() -> io::Result<()> {
    let week1 = [
        Entry { week: 1, member: 1, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 1, member: 2, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 },
        Entry { week: 2, member: 3, kind: Kind::Fine, amount: 50 },
    ];

    write_ledger(&mut io::stdout().lock(), &week1)?;     // to the screen

    let mut kept: Vec<u8> = Vec::new();
    write_ledger(&mut kept, &week1)?;                      // into memory

    let mut counter = Counter { bytes: 0, calls: 0 };
    write_ledger(&mut counter, &week1)?;                   // into our own fitting

    println!("kept {} bytes; counted {} bytes in {} calls to write",
             kept.len(), counter.bytes, counter.calls);
    Ok(())
}
```

It prints the four ledger lines, exactly as Kamau writes them in his book, and then:

```text
kept 84 bytes; counted 84 bytes in 32 calls to write
```

Read that last number twice; it is a small revelation. Four `writeln!` calls became thirty-two calls to `write` (on Rust 1.97, where I ran it; the exact count is the formatting machinery's business and not a promise), because the formatting machinery hands each piece to the writer as it goes: the week, a space, the name, a space, the kind, a space, the amount, the newline. On a `Vec` that costs almost nothing. On a file, where Letter 33 will show that every `write` can be a trip into the operating system, it would cost thirty-two trips for four lines. We built the `Counter` in twelve lines and it has already taught us something true about our program that no amount of staring at the source would have. That is what a good small fitting gives you: the freedom to put your own instrument in the line.

Notice, too, what we got without asking. Because `Entry` implements `Display`, it also has `to_string()`, given by a blanket rule in the standard library: every type that is `Display` is also `ToString`. Because `Counter` implements two methods of `Write`, it also has `write_all` and `write_fmt`, which is why `writeln!` works on it. A small trait with generous provided methods is the best bargain in programming: the implementer writes little, and the user gets much.

One rule keeps all of this honest, and you should know its name: the **orphan rule**. You may implement your own trait for any type, and any trait for your own type, but not someone else's trait for someone else's type. You may write `impl Display for Entry`, because `Entry` is yours. You may not write `impl Display for Vec<u8>`, because neither is. If two crates could each decide how a `Vec<u8>` displays, a program that used both would have two answers to one question. The rule guarantees one answer.

**The isomorphism.** Walk down the row at Kamukunji to Njeri's bench, where hinges and bolts are made, and then to Mwangi's, where gates and grilles are welded. Mwangi does not make hinges, and Njeri does not make gates, yet her hinges hang his gates every week. They have never sat down to agree on each gate. What they share is a fitting: a bolt of a size the hardware shops along the road stock, and holes drilled to take it. Mwangi drills his gate posts for that bolt; Njeri drills her hinge leaves for the same bolt; and so any of her hinges fits any of his gates, and a customer who buys a hinge from a stranger in Gikomba can hang it on a Mwangi gate too. The fitting is not a hinge and not a gate. It is a written agreement about one small thing, a hole and a thread, and both makers are free in everything else. Now read it again in Rust. The trait is the fitting: `Write` says "a hole that takes bytes", nothing more. `impl Write for Counter` is Njeri drilling her hinge to the standard: a public promise that this piece accepts the bolt. `fn write_ledger<W: Write>` is Mwangi's gate, built to hang *any* hinge drilled to the fitting, including ones not yet made. And the smallness is the whole point. A fitting that demanded the hinge also be a certain colour, a certain weight and a certain maker's would be met by one smith, and then it would not be a standard at all but a dependency. The bolt hole is so small a thing to honour that everyone honours it; that is why it composes. The jiko and the sufuria teach the same lesson at Achieng's bench: a jiko's top ring takes any pot whose base sits in it, from any maker, because the ring asks only one question of the pot.

**The practitioner's secret.** When you write a function that produces text or bytes, do not return a `String`; take a `W: Write` and write into it. A function that returns a `String` must build the whole thing in memory before anyone sees a byte, and it can only ever go where `String` goes. A function that takes a writer can write to standard output as it goes, to a file, to a socket, to a `Vec<u8>` in your tests, or to a counter that measures it, and the caller decides. Two details make this pleasant in practice. First, the standard library implements `Write` for `&mut W` whenever `W: Write`, so you can hand `&mut out` to one function after another without giving `out` away. Second, `std::io::sink()` is a writer that throws everything away, which is exactly what you want when timing the formatting without the printing.

**Your turn.** The exercise below gives the ledger a `Display` that leans on `Debug` for the kind, which is the most common way to get this wrong: it compiles, it runs, and it prints `Contrib` where the book says `contrib`.

```rust-exercise
//! task: Kamau's ledger book writes kinds in lowercase: `1 Achieng contrib 1000`. The program below prints `Contrib`, because Entry's Display borrows Kind's Debug. Give Kind its own Display, using the ledger word that Letter 20's `Kind::name` already knows, use it in Entry's Display, and keep write_ledger generic over any `Write`. The program writes the four entries into a Vec<u8>, prints it, and prints how many bytes it holds.
//! expect: 1 Achieng contrib 1000
//! expect: 1 Kamau contrib 1000
//! expect: 1 Achieng payout 12000
//! expect: 2 Otieno fine 50
//! expect: 84 bytes
//! hint: Write `impl fmt::Display for Kind` whose `fmt` is one line, `f.write_str(self.name())`. Then change `{:?}` to `{}` for the kind in Entry's Display.
use std::fmt;
use std::io::{self, Write};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

// Letter 19's register of members, and Letter 20's word for each kind.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

impl Kind {
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
}

impl fmt::Display for Entry {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{} {} {:?} {}", self.week, name_of(self.member), self.kind, self.amount)
    }
}

fn write_ledger<W: Write>(out: &mut W, entries: &[Entry]) -> io::Result<()> {
    for e in entries {
        writeln!(out, "{}", e)?;
    }
    Ok(())
}

fn main() {
    let entries = [
        Entry { week: 1, member: 1, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 1, member: 2, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 },
        Entry { week: 2, member: 3, kind: Kind::Fine, amount: 50 },
    ];
    let mut buf: Vec<u8> = Vec::new();
    write_ledger(&mut buf, &entries).unwrap();
    print!("{}", String::from_utf8(buf.clone()).unwrap());
    println!("{} bytes", buf.len());
}
```

```rust-solution
use std::fmt;
use std::io::{self, Write};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

// Letter 19's register of members, and Letter 20's word for each kind.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

impl Kind {
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
}

impl fmt::Display for Kind {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.name())
    }
}

impl fmt::Display for Entry {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{} {} {} {}", self.week, name_of(self.member), self.kind, self.amount)
    }
}

fn write_ledger<W: Write>(out: &mut W, entries: &[Entry]) -> io::Result<()> {
    for e in entries {
        writeln!(out, "{}", e)?;
    }
    Ok(())
}

fn main() {
    let entries = [
        Entry { week: 1, member: 1, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 1, member: 2, kind: Kind::Contrib, amount: 1000 },
        Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 },
        Entry { week: 2, member: 3, kind: Kind::Fine, amount: 50 },
    ];
    let mut buf: Vec<u8> = Vec::new();
    write_ledger(&mut buf, &entries).unwrap();
    print!("{}", String::from_utf8(buf.clone()).unwrap());
    println!("{} bytes", buf.len());
}
```

There is a quiet wonder in the bolt hole. Nobody owns it, nobody sells it, and yet it lets a hinge made on one bench hang a gate made on another, by people who never met, for a customer neither will see. A trait is that same humble thing raised into language: a promise so small that anyone can keep it, written down so plainly that the compiler can check it was kept. Out of a single method, `read`, a whole world of files and sockets and pipes becomes one world. The great systems are not held together by great interfaces. They are held together by small ones, honoured everywhere.

### Letter 26: On the Storage Engine and the Swappable Strongbox

Dear Reader,

In the last letter we met the trait as a fitting, and used two that the standard library already provides. Now we make one of our own, for the most important job in the chama's software: keeping the entries. Ask yourself where the entries should live, and you will find that the honest answer is "it depends, and it will change". While Baraka is writing tests, they should live in memory, where they vanish when the test ends. On Achieng's phone they must live in a file, as the 16-byte records of Letter 12, so that they survive the phone being switched off. One day they may live on a server, behind the socket of Letter 39, or in a write-ahead log, which Letter 35 will build. If the engine that applies entries knows which of these it is talking to, then every change of storage is a change of the engine, and the engine is the part of the program we least want to touch, because it holds the treasurer's rules.

So the problem this letter solves is separation. The engine must be able to say "keep this entry" and "give me back every entry", and not care in the least how either is done.

**The smallest storage contract.** What does the engine truly need from storage? Let us not guess; let us list what Letter 21's `Chama` does with entries. It applies them one at a time as they arrive, and when the program starts it must rebuild itself by applying every entry ever kept, in order. That is two operations: append one, and scan all. Nothing more. Not delete, for a ledger is never erased, only corrected by a further entry; not update, for the same reason; not search, for searching is the query engine's job and can be done over a scan. Here is the trait, and these exact two lines are what Letter 48 will assemble the platform around:

```rust
trait Store {
    fn append(&mut self, e: &Entry);
    fn scan(&self) -> Vec<Entry>;
}
```

`append` takes `&mut self` because keeping an entry changes the store. `scan` takes `&self` because reading the books does not change them, and Law IV asks us to say so: many may read a store at once; only one may write to it. `scan` returns an owned `Vec<Entry>`, so the engine can walk it without holding a borrow of the store. Notice what the trait does *not* promise: it does not promise that `append` can fail. Our first two stores live in memory, where it cannot. Letter 35's log lives on a disk, where it can, and there we will meet the honest version of the question; for now the small trait is the right one, by Law VII, because nothing yet has earned the extra weight of a `Result`.

**What the machine does.** We will write two stores and look at what each holds. The first, `MemStore`, keeps a `Vec<Entry>`: each `Entry` sits in memory in whatever layout the compiler chose for it (Letter 10 showed you how to ask with `size_of`). The second, `ByteStore`, keeps a flat `Vec<u8>` of the 16-byte records of Letter 12, one after another, exactly as they would sit in a file:

```text
ByteStore.bytes
offset  0                16               32               48
        | record 0       | record 1       | record 2       | record 3  ...
        |wk|m|k|amount|time  (16 bytes each, little-endian)

record i lives at bytes[16*i .. 16*i + 16]; the number of records is len / 16
```

`append` encodes and pushes sixteen bytes; `scan` walks the bytes sixteen at a time and decodes each record. The second store is slower than the first, a little, because it encodes and decodes; and it is far more useful, because those bytes can be written to disk as they stand. Here is the whole program: the trait, both stores, and a summary that only knows the trait.

```rust
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

impl Kind {   // the two Letter 20 methods this program needs
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

trait Store {
    fn append(&mut self, e: &Entry);
    fn scan(&self) -> Vec<Entry>;
}

// ---- the first strongbox: entries in memory --------------------------
struct MemStore { entries: Vec<Entry> }

impl Store for MemStore {
    fn append(&mut self, e: &Entry) {
        self.entries.push(*e);
    }
    fn scan(&self) -> Vec<Entry> {
        self.entries.clone()
    }
}

// ---- the second strongbox: Letter 12's 16-byte records ----------------
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }

const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

/// The engine's entry, stamped with a time, becomes the archive's record...
fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

/// ...and a record becomes an entry again, if its kind code means a kind.
fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

fn now() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}

struct ByteStore { bytes: Vec<u8> }

impl Store for ByteStore {
    fn append(&mut self, e: &Entry) {
        self.bytes.extend_from_slice(&encode(&to_record(e, now())));
    }
    fn scan(&self) -> Vec<Entry> {
        self.bytes
            .chunks_exact(RECORD_LEN)
            .map(|c| {
                let rec = decode(c.try_into().unwrap());
                to_entry(&rec).expect("a ByteStore holds only records it encoded")
            })
            .collect()
    }
}

// ---- the engine's side: it sees only the trait ------------------------
fn summary(store: &dyn Store) -> (usize, u64, u64) {
    let entries = store.scan();
    let (mut money_in, mut money_out) = (0u64, 0u64);
    for e in &entries {
        match e.kind {
            Kind::Contrib | Kind::Fine | Kind::Repay => money_in += e.amount as u64,
            Kind::Payout | Kind::Loan => money_out += e.amount as u64,
        }
    }
    (entries.len(), money_in, money_out)
}

fn main() {
    let mut week1 = Vec::new();
    for id in 1..=12u8 {
        week1.push(Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 });
    }
    week1.push(Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 });
    week1.push(Entry { week: 1, member: 3, kind: Kind::Fine, amount: 50 });

    let mut mem = MemStore { entries: Vec::new() };
    let mut bytes = ByteStore { bytes: Vec::new() };
    let stores: [&mut dyn Store; 2] = [&mut mem, &mut bytes];
    for store in stores {
        for e in &week1 {
            store.append(e);
        }
    }
    println!("mem:   {:?}", summary(&mem));
    println!("bytes: {:?}", summary(&bytes));
    println!("the byte store holds {} bytes", bytes.bytes.len());
}
```

It prints:

```text
mem:   (14, 12050, 12000)
bytes: (14, 12050, 12000)
the byte store holds 224 bytes
```

Fourteen entries, KSh 12,050 in (twelve contributions and Otieno's fine), KSh 12,000 out (Achieng's pot), the same from both stores, and 14 × 16 = 224 bytes in the second. The `summary` function was written once, against `&dyn Store`, and it cannot tell the boxes apart. That is the point.

Two small things in that program deserve a word. Letter 12's `Record` is the on-disk form, with the kind as a raw code byte and a time; Letter 20's `Entry` is the engine's form, with a real `Kind` and no time. The two small functions `to_record` and `to_entry` are the border between them, and this is where they belong: in the one store that writes bytes. `to_entry` returns an `Option`, because a code byte that is not 0 to 4 is not a kind (that is `Kind::from_code` saying so), and Law V says the type must admit it. Inside `ByteStore::scan` we then `expect` it, with a message stating *why* it cannot fail: only `append` ever writes these bytes, and `append` only writes what `encode` made. That is a claim about our own code, not about the world, and Letter 32 will argue that a broken claim about your own code is exactly when to panic. The day these bytes come from a disk instead, the claim stops being true, because disks lose power mid-write; and that is why Letter 35 adds a checksum before trusting them.

The second thing is the time. `ByteStore::append` stamps each record, through `to_record`, with the current Unix time, and yet the program's output is the same every run. The engine never sees the time, because `Entry` has no time field. The record keeps it for Kamau's audit, so he can ask when an entry was made; the books do not depend on it. Keeping what the engine needs separate from what the archive keeps is a small decision that saves large trouble.

**Choosing the box at run time.** Because the engine takes `&dyn Store`, the choice of store can be made while the program runs, from a command-line flag or a configuration line:

```rust
fn open_store(in_memory: bool) -> Box<dyn Store> {
    if in_memory {
        Box::new(MemStore { entries: Vec::new() })
    } else {
        Box::new(ByteStore { bytes: Vec::new() })
    }
}
```

And with Letter 21's engine in scope, loading the chama from any store, and recording through it, is as short as the idea:

```rust
fn load(store: &dyn Store) -> Result<Chama, String> {
    let mut chama = Chama::new();
    for e in store.scan() {
        chama.apply(&e)?;
    }
    Ok(chama)
}

fn record(chama: &mut Chama, store: &mut dyn Store, e: Entry) -> Result<(), String> {
    chama.apply(&e)?;      // the treasurer's rules first: a refused entry is never kept
    store.append(&e);
    Ok(())
}
```

Read the order in `record` closely. The engine checks the entry against the rules before the store keeps it, so the store only ever holds entries the rules accepted, and `load` will never meet one it must refuse. In Go you would write the same trait as an interface, `type Store interface { Append(e Entry); Scan() []Entry }`, and Go programmers have a saying that fits it well: define the interface where it is *used*, not where it is implemented. `Store` belongs to the engine. It says what the engine needs, and the stores come to it.

**The isomorphism.** A chama's money must sit somewhere between meetings, and chamas across Kenya have answered this in many ways. Some keep a steel cash box, of the kind Otieno makes from flattened drums, with a padlock from Chebet and the key with one official while the box stays with another. Some keep the money on an M-Pesa line registered to the group. Some open an account at a bank or a SACCO. Now read how a well-written chama constitution speaks of this. It does not say "the treasurer shall put the money in the green box under Otieno's bench". It says something like: the treasurer shall keep the group's money in a safe place agreed by the members, shall receive every contribution into it, and shall produce a full account of it when the members ask. Two duties: receive, and account for. That clause is the trait. The steel box, the M-Pesa line and the bank account are three implementations, each keeping the two promises in its own way: the box by counting notes in and out, the phone by its message history, the bank by its statement. And the meeting itself, which reads the account, checks it against the rules, and decides the payout, is the engine; it runs the same agenda whichever strongbox the money sits in this year. When the members vote to move from the box to the bank, they do not rewrite the agenda of their meetings. They swap the strongbox. The clause was small enough, two duties and no more, that any honest keeper could meet it, and that is precisely why the swap was cheap.

**The practitioner's secret.** Do not believe in a trait until it has a second implementation. A trait with one implementation is a guess about the future dressed as a design, and it usually guesses wrong: it carries methods that one store found easy and every other store will find awkward. Write the concrete thing first. When the second concrete thing arrives, look at what the two truly share, and make *that* the trait. Ours has two implementations already, and an exercise adds a third; that is the moment a trait earns its keep, by Law VII. A useful companion habit: write one test function that takes `&mut dyn Store`, puts entries in, and checks what comes out, and run it against every store you ever write. The trait then has a contract you can execute, not only one you can read.

**Your turn.** Some members still trust paper more than bytes, and they are not wrong to. Here you will build the third strongbox: a store that keeps Letter 5's text ledger, one line per entry, and give it to the same `summary`.

```rust-exercise
//! task: Kamau wants a third strongbox for the Kamukunji Smiths' Chama: a TextStore that keeps entries as Letter 5's text ledger lines, like `1 Achieng contrib 1000`. Its append is written; its scan panics. Write scan so it reads every line back into an Entry, using `id_of` for the name and `Kind::parse` for the kind word. The same summary must then report the same books from all three stores, and the program prints how many bytes of text the ledger holds.
//! expect: mem: 14 entries, in 12050, out 12000
//! expect: bytes: 14 entries, in 12050, out 12000
//! expect: text: 14 entries, in 12050, out 12000
//! expect: the text ledger holds 303 bytes
//! hint: Loop over `self.text.lines()`, `split_whitespace()` each into four fields, `parse()` the week and the amount, and look up the other two with `id_of(f[1])` and `Kind::parse(f[2])`. Every line here was written by append, so `unwrap` is a fair claim about your own code.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> { Kind::ALL.iter().copied().find(|k| k.name() == word) }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

trait Store {
    fn append(&mut self, e: &Entry);
    fn scan(&self) -> Vec<Entry>;
}

struct MemStore { entries: Vec<Entry> }
impl Store for MemStore {
    fn append(&mut self, e: &Entry) { self.entries.push(*e); }
    fn scan(&self) -> Vec<Entry> { self.entries.clone() }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }
const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

struct ByteStore { bytes: Vec<u8> }
impl Store for ByteStore {
    fn append(&mut self, e: &Entry) {
        self.bytes.extend_from_slice(&encode(&to_record(e, 0)));   // time 0 in this exercise
    }
    fn scan(&self) -> Vec<Entry> {
        self.bytes.chunks_exact(RECORD_LEN)
            .map(|c| to_entry(&decode(c.try_into().unwrap())).unwrap())
            .collect()
    }
}

struct TextStore { text: String }
impl Store for TextStore {
    fn append(&mut self, e: &Entry) {
        let line = format!("{} {} {} {}\n", e.week, name_of(e.member), e.kind.name(), e.amount);
        self.text.push_str(&line);
    }
    fn scan(&self) -> Vec<Entry> {
        todo!("read every line back into an Entry")
    }
}

fn summary(store: &dyn Store) -> String {
    let entries = store.scan();
    let (mut money_in, mut money_out) = (0u64, 0u64);
    for e in &entries {
        match e.kind {
            Kind::Contrib | Kind::Fine | Kind::Repay => money_in += e.amount as u64,
            Kind::Payout | Kind::Loan => money_out += e.amount as u64,
        }
    }
    format!("{} entries, in {}, out {}", entries.len(), money_in, money_out)
}

fn main() {
    let mut week1 = Vec::new();
    for id in 1..=12u8 {
        week1.push(Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 });
    }
    week1.push(Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 });
    week1.push(Entry { week: 1, member: 3, kind: Kind::Fine, amount: 50 });

    let mut mem = MemStore { entries: Vec::new() };
    let mut bytes = ByteStore { bytes: Vec::new() };
    let mut text = TextStore { text: String::new() };
    for e in &week1 {
        mem.append(e);
        bytes.append(e);
        text.append(e);
    }
    println!("mem: {}", summary(&mem));
    println!("bytes: {}", summary(&bytes));
    println!("text: {}", summary(&text));
    println!("the text ledger holds {} bytes", text.text.len());
}
```

```rust-solution
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> { Kind::ALL.iter().copied().find(|k| k.name() == word) }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

trait Store {
    fn append(&mut self, e: &Entry);
    fn scan(&self) -> Vec<Entry>;
}

struct MemStore { entries: Vec<Entry> }
impl Store for MemStore {
    fn append(&mut self, e: &Entry) { self.entries.push(*e); }
    fn scan(&self) -> Vec<Entry> { self.entries.clone() }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }
const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

struct ByteStore { bytes: Vec<u8> }
impl Store for ByteStore {
    fn append(&mut self, e: &Entry) {
        self.bytes.extend_from_slice(&encode(&to_record(e, 0)));   // time 0 in this exercise
    }
    fn scan(&self) -> Vec<Entry> {
        self.bytes.chunks_exact(RECORD_LEN)
            .map(|c| to_entry(&decode(c.try_into().unwrap())).unwrap())
            .collect()
    }
}

struct TextStore { text: String }
impl Store for TextStore {
    fn append(&mut self, e: &Entry) {
        let line = format!("{} {} {} {}\n", e.week, name_of(e.member), e.kind.name(), e.amount);
        self.text.push_str(&line);
    }
    fn scan(&self) -> Vec<Entry> {
        let mut out = Vec::new();
        for line in self.text.lines() {
            let f: Vec<&str> = line.split_whitespace().collect();
            out.push(Entry {
                week: f[0].parse().unwrap(),
                member: id_of(f[1]).unwrap(),
                kind: Kind::parse(f[2]).unwrap(),
                amount: f[3].parse().unwrap(),
            });
        }
        out
    }
}

fn summary(store: &dyn Store) -> String {
    let entries = store.scan();
    let (mut money_in, mut money_out) = (0u64, 0u64);
    for e in &entries {
        match e.kind {
            Kind::Contrib | Kind::Fine | Kind::Repay => money_in += e.amount as u64,
            Kind::Payout | Kind::Loan => money_out += e.amount as u64,
        }
    }
    format!("{} entries, in {}, out {}", entries.len(), money_in, money_out)
}

fn main() {
    let mut week1 = Vec::new();
    for id in 1..=12u8 {
        week1.push(Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 });
    }
    week1.push(Entry { week: 1, member: 1, kind: Kind::Payout, amount: 12000 });
    week1.push(Entry { week: 1, member: 3, kind: Kind::Fine, amount: 50 });

    let mut mem = MemStore { entries: Vec::new() };
    let mut bytes = ByteStore { bytes: Vec::new() };
    let mut text = TextStore { text: String::new() };
    for e in &week1 {
        mem.append(e);
        bytes.append(e);
        text.append(e);
    }
    println!("mem: {}", summary(&mem));
    println!("bytes: {}", summary(&bytes));
    println!("text: {}", summary(&text));
    println!("the text ledger holds {} bytes", text.text.len());
}
```

When the exercise passes, stop and look at what you have. Three utterly different ways of holding the same fourteen facts, a vector of structs, a strip of little-endian bytes and a page of human words, and one function that reads all three and cannot tell them apart. The engine, with the treasurer's rules inside it, never changed. This is what it feels like when an abstraction is cut along the true grain of the problem: the joint falls exactly where things are free to differ, and everything on either side of it stays still. The smiths did not invent that joint. Every group that has ever kept money in common found it, in a box, a phone or a bank: the duty to keep and the duty to account, and nothing else asked.

### Letter 27: On Generics and the Mould

Dear Reader,

You have now written "any" in two different ways, and I let it pass without comment. In Letter 25, the ledger writer was `fn write_ledger<W: Write>(out: &mut W, ...)`: a function with a type parameter, `W`, standing for any writer. In Letter 26, the summary was `fn summary(store: &dyn Store)`: a function with no type parameter at all, taking a reference to "some store, I know not which". Both accept many types. Both compile. A careful reader should be uneasy: if two tools do the same job, either one is redundant or they do not, in fact, do the same job. They do not. They are two different answers to one question, and the difference lives in the machine code. This letter opens the machine and shows you both, so that you choose between them by knowledge and not by habit.

**The question.** A function that works for many types must, at some point, run code that belongs to one particular type: `Vec<u8>`'s way of taking bytes, or `ByteStore`'s way of scanning. Who decides which code, and when? There are only two possible moments. The compiler can decide, while it builds the program, because it can see the type at every call. Or the running program can decide, at each call, by looking at the value it was handed. Generics are the first answer. `dyn Trait` is the second.

**Generics: one pattern, many castings.** When you write `write_ledger<W: Write>` and then call it with a `Vec<u8>` in one place and a `Counter` in another, the compiler does not produce one function. It produces two, `write_ledger::<Vec<u8>>` and `write_ledger::<Counter>`, each a complete, separate piece of machine code with the concrete type written in. This is called **monomorphization**, "making single-shaped": the many-shaped source becomes several single-shaped functions. In each copy, the call to `write` is a direct call to a known address, and the optimizer may go further and paste the callee's body right into the caller (inlining), and then simplify the two together as if you had written them as one. Generic code in Rust is therefore exactly as fast as code you would have written by hand for each type, because, in the binary, it *is* code written for each type. The cost is paid elsewhere: in compile time, because each copy must be built and optimized, and in the size of the binary, because each copy takes space.

Here is a small generic function the treasurer can use on anything with an order: the largest of a slice of values.

```rust
fn largest<T: PartialOrd + Copy>(items: &[T]) -> Option<T> {
    let mut best = *items.first()?;
    for &x in items {
        if x > best {
            best = x;
        }
    }
    Some(best)
}

fn main() {
    let loans: [u32; 3] = [2000, 5000, 1500];
    let names = ["Achieng", "Kamau", "Wekesa", "Baraka"];
    println!("{:?}", largest(&loans));     // Some(5000)
    println!("{:?}", largest(&names));     // Some("Wekesa"): strings order by bytes
    println!("{:?}", largest::<u16>(&[]));  // None: an empty book has no largest
}
```

The line `T: PartialOrd + Copy` is a **bound**: it says which fittings the type must have before the function will accept it. `PartialOrd` because we use `>`; `Copy` because we copy values out of the slice into `best`. Ask for nothing you do not use; every bound you add is a type someone cannot pass. And note the return type: `Option<T>`, because the largest of nothing is nothing, and Law V will not let us pretend otherwise. The compiler, reading `main`, builds `largest::<u32>`, `largest::<&str>` and `largest::<u16>`. Three castings from one pattern.

**`dyn`: one tool that adjusts.** Now the other way. A `&dyn Store` is not one pointer but two, side by side, and that is the whole secret of it:

```text
&dyn Store  (16 bytes on a 64-bit machine: a "fat" pointer)
+-----------------+-----------------+
| data pointer    | vtable pointer  |
+--------|--------+--------|--------+
         v                 v
   the ByteStore     vtable for <ByteStore as Store>   (one per type, made by the compiler)
   (its Vec<u8>)     +---------------------------+
                     | drop_in_place::<ByteStore>|
                     | size = 24, align = 8      |
                     | append -> ByteStore::append
                     | scan   -> ByteStore::scan |
                     +---------------------------+
```

The compiler writes, once for each type that implements the trait, a small table: the **vtable**, holding the address of each of the trait's methods for that type, along with the type's size, alignment and destructor. A call `store.scan()` through `&dyn Store` becomes: load the vtable pointer, load the `scan` slot from the table, jump to whatever address is there, passing the data pointer as `self`. One copy of `summary` exists in the binary, and it serves every store. The price is an indirect call whose target the processor must fetch before it can jump, and, more importantly in practice, a wall the optimizer cannot see through: it does not know which `scan` will run, so it cannot inline it. Let me show you the fat pointer rather than ask you to believe it:

```rust
use std::fmt::Display;
use std::mem::size_of;

fn main() {
    println!("&u32          {} bytes", size_of::<&u32>());
    println!("&dyn Display  {} bytes", size_of::<&dyn Display>());
    println!("Box<dyn Display> {} bytes", size_of::<Box<dyn Display>>());
    println!("&[u32]        {} bytes", size_of::<&[u32]>());   // also fat: pointer + length
}
```

On a 64-bit machine that prints 8, 16, 16 and 16. A slice reference is fat too, but its second word is a length rather than a table. You have been using fat pointers since your first `&str`, which is a pointer and a length too.

**The three languages side by side.** C has no generics, and its standard library shows both of C's workarounds. The `qsort` function sorts anything because it takes the element size and a comparison function pointer, a hand-built `dyn`:

```c
#include <stdlib.h>

static int by_amount(const void *a, const void *b) {
    unsigned x = *(const unsigned *)a, y = *(const unsigned *)b;
    return (x > y) - (x < y);
}

void sort_loans(unsigned *loans, size_t n) {
    qsort(loans, n, sizeof loans[0], by_amount);  /* every comparison: an indirect call */
}
```

The other workaround is the preprocessor macro, a crude monomorphization by text substitution, with no type checking at all. Go began with interfaces only, which work like `dyn`: an interface value is two words, a pointer to a type-and-method table and a pointer to the data. Since Go 1.18 Go also has type parameters, and its compiler takes a middle road between the two worlds: code is shared among types with the same underlying memory shape, and a hidden dictionary is passed for what still differs. Rust gives you both ends of the road and makes you say, at each place, which you mean. That is not fussiness. Both ends are real and both have prices, and a systems language should let you pay the one you choose.

**When each.** Reach for generics by default when the type is known where the function is called, as it is almost everywhere: the ledger writer, `largest`, the parsers of later letters. Reach for `dyn` when the choice truly happens at run time (the store chosen by a flag in Letter 26), when you need a collection of different types side by side (`Vec<Box<dyn Store>>`, three strongboxes in one list), or when a generic function is so large and called with so many types that its copies swell the binary and the build. And reach for neither when there is only one type. A function generic over `S: Store` that is only ever called with `ByteStore` is cleverness with no customer; write `&ByteStore` until the second customer arrives. Rob Pike's proverb is the right one here: "Clear is better than clever." Law VII asks every abstraction to earn its keep, and a type parameter is an abstraction.

**The isomorphism.** Go to the yards where scrap aluminium is melted down and poured into moulds of packed sand to make sufurias and lids. The caster owns a pattern: a carved shape of the pot. He packs sand around the pattern, lifts the pattern out, and pours the metal into the hollow it leaves. Each pour makes one solid pot, and the finished pot carries nothing of the pattern's generality; a 2-litre pot is simply a 2-litre pot, with no hinge or screw in it that would let it become a 5-litre one. If he needs pots of three sizes, he casts three times, and he spends metal and fire for each. That is a generic function: the source is the pattern, each type it is used with is a size, and the compiler is the caster who pours a separate, solid function for each, with nothing left to adjust and nothing to slow it down, paid for in metal (binary size) and fire (compile time). Now look in Baraka's apron, for he is the apprentice who makes the others' tools. He carries an adjustable spanner. It is one tool; it fits a nut of any size, including sizes nobody had in mind when it was forged; and at every single use he must turn the thumbscrew to read the nut and set the jaw. It is a little slower than a fixed spanner, and never quite as snug, but one tool serves the whole row. That is `dyn Trait`: one copy of the code, and at each call a small act of looking up (the vtable) to fit the value in hand. No smith thinks the mould is better than the spanner or the reverse. You cast what you will make many of, in known sizes; you carry the spanner for what you will meet.

**The practitioner's secret.** When a generic function is large, keep the generic part thin. The standard library does this itself: `std::fs::read` is generic over anything that can be seen as a path, but its body is a few lines that convert the argument and call an inner, non-generic function holding the real work:

```rust
use std::io;
use std::path::Path;

pub fn read_ledger<P: AsRef<Path>>(path: P) -> io::Result<Vec<u8>> {
    fn inner(path: &Path) -> io::Result<Vec<u8>> {
        // ...all the real work, compiled exactly once...
        std::fs::read(path)
    }
    inner(path.as_ref())
}
```

Callers keep the convenience of passing a `&str`, a `String` or a `PathBuf`; the binary keeps one copy of the work. When you suspect generics are bloating a build, measure before you change anything, as Law VI demands: the third-party tool `cargo llvm-lines` reports how many lines of intermediate code each generic function produced across all its copies, and the answer is often surprising in both directions.

**Your turn.**

```rust-exercise
//! task: The treasurer of the Kamukunji Smiths' Chama keeps asking the same question of different lists: the largest loan, the name that comes last in Kamau's alphabetical register, the latest week recorded. The function below only knows u32, so the program does not compile. Make `largest` generic, returning None for an empty list, so one pattern serves all three. The last line shows a thin and a fat pointer.
//! expect: largest loan: 5000
//! expect: last name in the register: Wekesa
//! expect: latest week: 13
//! expect: empty list: None
//! expect: &u32 is 8 bytes, &dyn Display is 16 bytes
//! hint: Give it a type parameter with two bounds, `fn largest<T: PartialOrd + Copy>(items: &[T]) -> Option<T>`. The body need not change except for the type names.
use std::fmt::Display;
use std::mem::size_of;

fn largest(items: &[u32]) -> Option<u32> {
    let mut best = *items.first()?;
    for &x in items {
        if x > best {
            best = x;
        }
    }
    Some(best)
}

fn main() {
    let loans: [u32; 3] = [2000, 5000, 1500];
    let names = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                 "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];
    let weeks: [u16; 4] = [1, 2, 13, 4];
    let none: [u32; 0] = [];
    println!("largest loan: {}", largest(&loans).unwrap());
    println!("last name in the register: {}", largest(&names).unwrap());
    println!("latest week: {}", largest(&weeks).unwrap());
    println!("empty list: {:?}", largest(&none));
    println!("&u32 is {} bytes, &dyn Display is {} bytes",
             size_of::<&u32>(), size_of::<&dyn Display>());
}
```

```rust-solution
use std::fmt::Display;
use std::mem::size_of;

fn largest<T: PartialOrd + Copy>(items: &[T]) -> Option<T> {
    let mut best = *items.first()?;
    for &x in items {
        if x > best {
            best = x;
        }
    }
    Some(best)
}

fn main() {
    let loans: [u32; 3] = [2000, 5000, 1500];
    let names = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                 "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];
    let weeks: [u16; 4] = [1, 2, 13, 4];
    let none: [u32; 0] = [];
    println!("largest loan: {}", largest(&loans).unwrap());
    println!("last name in the register: {}", largest(&names).unwrap());
    println!("latest week: {}", largest(&weeks).unwrap());
    println!("empty list: {:?}", largest(&none));
    println!("&u32 is {} bytes, &dyn Display is {} bytes",
             size_of::<&u32>(), size_of::<&dyn Display>());
}
```

I find it moving that the oldest trades already knew this distinction and lived by it, long before anyone wrote a compiler. The caster with his patterns and the apprentice with his adjustable spanner are both right; the whole skill is knowing which work is which. A language that offers both, and makes you name your choice, is a language that trusts you with the same judgement the smiths exercise every day. And under both lies something lovelier still: a single idea, "anything with this fitting", that can be honoured once at the forge or a thousand times at the bench, and still mean exactly the same thing.

### Letter 28: On Collections and the Right Container

Dear Reader,

Every question Kamau asked in Letter 24 was answered the same way: walk the whole list of entries from the first to the last and keep what matches. For one week of the chama that is fourteen entries and nobody would notice. But the books grow by a dozen or so lines a week, every week, for as long as the chama lives, and some questions are asked again and again: every meeting, for every member, "what has this person paid?" Walking the whole book twelve times to answer twelve questions is the kind of waste that is invisible on the first day and decisive in the third year. The fix is not a cleverer loop. The fix is to keep the entries, or an index to them, in a container whose shape makes the frequent question cheap.

Rob Pike wrote this down in 1989, in his *Notes on Programming in C*, as his fifth rule: "Data dominates. If you've chosen the right data structures and organized things well, the algorithms will almost always be self-evident." This letter is about choosing.

**What the machine does with each.** The standard library offers five containers you will use nearly every day. Each is a particular arrangement of memory, and the arrangement decides the price of every operation.

A `Vec<T>` you know from Letter 13: a pointer, a length and a capacity on the stack, and one unbroken run of `T`s on the heap. Finding the item at position `i` is one multiplication and one load; pushing at the end is cheap, because when the run fills up the `Vec` moves to a run twice as large, so the copying, spread over all the pushes, averages to a small constant. Searching for a value means looking at each in turn. And because the items lie side by side, the processor's cache, which fetches memory in lines of many bytes at once, brings in the next items for free as you walk. Never underestimate this last fact: for small collections, the plain walk along a `Vec` is very often faster than any cleverer structure, and only measurement can tell you where "small" ends on your machine.

A `VecDeque<T>` is a `Vec` bent into a ring. It keeps a run of memory and an index of where the front currently is; pushing at the back writes after the last item, popping from the front just moves the front index forward, and when either end reaches the edge of the run it wraps around to the other side.

```text
VecDeque with capacity 8, holding the payout queue 4 5 6 ... after three weeks:

 index:   0    1    2    3    4    5    6    7
        [ 12 | __ | __ | 4  | 5  | 6  | ...     ]      front = 3, wraps after 7
                     ^front moves right as members are paid; paid members rejoin at the back
```

A `HashMap<K, V>` turns the key into a number with a hash function, and uses that number to pick a slot in a table. Rust's standard table is laid out as an array of slots with a small control byte per slot, and it is probed in groups of slots at once; you do not need the details to use it, only the consequences. Finding, inserting and removing take, on average, a time that does not grow with the size of the map. The order in which a `HashMap` walks its keys is the order of the slots, which is the order of the hash values, which means *no order a person would recognise*. And by default Rust seeds its hash function with random keys, so that a stranger who sends your server thousands of keys chosen to collide cannot slow it to a crawl; the price is that the walk order can differ from one run to the next. Never print a `HashMap` in a report and expect the same report twice.

A `BTreeMap<K, V>` keeps its keys sorted, in a tree whose nodes each hold several keys side by side (up to eleven in the standard library's implementation), so that each step down the tree rules out most of the remaining keys while staying friendly to the cache. Finding a key costs a number of steps that grows with the logarithm of the size: twice the entries, one more step. In exchange it gives you what a hash map cannot: walking in sorted order, the first and last keys, and every key in a range.

A `HashSet<T>` is a `HashMap<T, ()>`: keys with nothing attached, for the question "is this one of them?". (`BTreeSet` is the sorted cousin.)

```text
container       find by key     add             order of walking    the chama uses it for
Vec<T>          scan, O(n)      at end, O(1)*   order of insertion  the entries, as they came
VecDeque<T>     scan, O(n)      both ends, O(1)* queue order         the payout rotation
HashMap<K,V>    O(1) average    O(1) average    none (random seed)  index: member -> entries
BTreeMap<K,V>   O(log n)        O(log n)        sorted by key       reports Kamau reads
HashSet<T>      O(1) average    O(1) average    none                "who has paid week 3?"
                                                                    (* averaged over many adds)
```

**Three languages.** C gives you arrays and nothing else; every hash table in a C program was written by someone, often by the author of that program, often more than once. Go gives you slices and a built-in `map`, and deliberately varies the order in which a `range` over a map visits keys, so that nobody can come to depend on one; for sorted output you collect the keys into a slice and sort it. Rust's standard library has all five, plus a binary heap, and the trade-offs are written in its documentation, which is well worth reading on any day you are choosing.

**The build.** Here is a small in-memory database for the chama: the primary list of entries, kept in arrival order as the ledger demands, and beside it an *index*: for each member, the positions of their entries. Then three questions, each answered by the container shaped for it.

```rust
use std::collections::{BTreeMap, HashMap, HashSet, VecDeque};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const MEMBERS: [(&str, &str); 12] = [   // Letter 19: (name, trade)
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

struct Db {
    entries: Vec<Entry>,                 // the primary list: every entry, in order
    by_member: HashMap<u8, Vec<usize>>,  // the index: member id -> positions in `entries`
}

impl Db {
    fn new() -> Db {
        Db { entries: Vec::new(), by_member: HashMap::new() }
    }
    fn insert(&mut self, e: Entry) {
        self.by_member.entry(e.member).or_default().push(self.entries.len());
        self.entries.push(e);
    }
    fn of(&self, member: u8) -> impl Iterator<Item = &Entry> + '_ {
        self.by_member
            .get(&member)
            .into_iter()
            .flatten()
            .map(move |&i| &self.entries[i])
    }
}

fn main() {
    let mut db = Db::new();
    let mut rotation: VecDeque<u8> = (1..=12).collect();
    for week in 1..=3u16 {
        for id in 1..=12u8 {
            if week == 3 && (id == 5 || id == 9) {
                continue; // Mutua and Auma have not paid week 3 yet
            }
            db.insert(Entry { week, member: id, kind: Kind::Contrib, amount: 1000 });
        }
        let payee = rotation.pop_front().unwrap();   // front of the queue is paid...
        rotation.push_back(payee);                   // ...and rejoins at the back
        db.insert(Entry { week, member: payee, kind: Kind::Payout, amount: 12000 });
    }

    // 1. Everything Kamau (id 2) has done, through the index: no full scan.
    let kamau: Vec<String> = db.of(2).map(|e| format!("w{} {:?} {}", e.week, e.kind, e.amount)).collect();
    println!("Kamau: {}", kamau.join(", "));

    // 2. Who has not paid week 3? A set of payers, then the members not in it.
    let paid: HashSet<u8> = db.entries.iter()
        .filter(|e| e.week == 3 && e.kind == Kind::Contrib)
        .map(|e| e.member)
        .collect();
    let unpaid: Vec<&str> = (1..=12u8).filter(|id| !paid.contains(id))
        .map(name_of)
        .collect();
    println!("not paid week 3: {}", unpaid.join(", "));

    // 3. Contributions per member, in alphabetical order for the meeting.
    let mut totals: BTreeMap<&str, u64> = BTreeMap::new();
    for e in db.entries.iter().filter(|e| e.kind == Kind::Contrib) {
        *totals.entry(name_of(e.member)).or_insert(0) += e.amount as u64;
    }
    for (name, total) in totals.range("A".."L") {
        println!("{:<8} {}", name, total);
    }
    println!("next in the rotation: {}", name_of(rotation[0]));
}
```

It prints:

```text
Kamau: w1 Contrib 1000, w2 Contrib 1000, w2 Payout 12000, w3 Contrib 1000
not paid week 3: Mutua, Auma
Achieng  3000
Auma     2000
Baraka   3000
Chebet   3000
Kamau    3000
Kiprono  3000
next in the rotation: Njeri
```

Look at what each container bought. The `HashMap` index answers "everything Kamau did" by visiting four entries, not all thirty-seven; the `HashSet` answers "has this member paid?" in one step per member; the `BTreeMap` gives the report in the order a person reads it, and its `range("A".."L")` gives the first half of the register without looking at the second; the `VecDeque` turns the rotation rule into two motions, pop the front and push the back. Notice also the `entry` API, `totals.entry(key).or_insert(0)`, which finds the slot once and lets you update it in place: the natural way to count anything with a map, in one lookup instead of a search followed by an insert. And notice what we did *not* do: we did not throw away the `Vec`. The primary list in arrival order is the truth; the index is a convenience derived from it, which can always be rebuilt by a scan. Keep that distinction sharp and your indexes can never disagree with your books for long.

**The isomorphism.** The Kamukunji row makes containers for a living, and no smith there would ask "which container is best?". He asks, "what will be done with the goods?". Kiprono's water tanks have a tap at the bottom, because water is drawn out where it settles, and a hole at the top, because rain comes in from above; the shape follows the two motions. Otieno's metal boxes for a hardware shop come with numbered compartments, because a shopkeeper reaches straight for compartment seven without lifting the lid of the other six: the `Vec`, cheap by position. The queue of jerrycans at a water point in a dry season is a `VecDeque`: people join at the back and are served from the front, and nobody inspects the middle. Kamau's register of members, ruled in alphabetical order with the first letters marked down the edge, is a `BTreeMap`: you find a name by opening near its letter and halving the distance, and when the meeting asks for the list, it is already in order. And the drawer of receipts in the treasurer's desk, where each receipt goes in the compartment that a quick rule on the payer's number decides, is a `HashMap`: fast to file and fast to find, but take out all the receipts and they come in an order nobody chose. The principle is the same in steel and in memory: **a container's shape makes some motions cheap and others dear, so the shape must be chosen from the motions.** Choose the motions first, the container follows. That is Pike's rule five, seen from the bench.

**The practitioner's secret.** When the keys are small whole numbers that you assign yourself, the right container is often no map at all. The chama's members have ids 1 to 12; a balance per member is `[u64; 12]`, indexed by `id - 1`. That array *is* a perfect hash table, with no hashing, no collisions, no random order, and its twelve numbers fit in a few cache lines. This is why Letter 17 gave arena handles as plain indices, and why so many fast programs keep their maps keyed by small integers and keep one separate table, a `Vec<String>` or Letter 19's `MEMBERS`, to turn the integers back into names at the edge. The general rule beneath it: before reaching for a `HashMap`, ask whether the key can be made into an index. Often it can.

**Your turn.**

```rust-exercise
//! task: For the Kamukunji Smiths' Chama meeting, Kamau wants what each member has paid in (contributions and fines), printed in alphabetical order, and then the first and last names in that order. The program below keeps the totals in a HashMap and asks it for its first and last keys, which a hash map cannot give, so it does not compile. Choose the container whose shape answers this question, and keep the rest of the program as it is.
//! expect: Achieng 2000
//! expect: Chebet 1000
//! expect: Kamau 2000
//! expect: Njeri 2000
//! expect: Otieno 2050
//! expect: first: Achieng, last: Otieno
//! hint: A BTreeMap keeps its keys sorted, walks them in order, and has `first_key_value()` and `last_key_value()`. Change the `use` line and the two places that name the type.
use std::collections::HashMap;

const LEDGER: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Njeri contrib 1000
1 Achieng payout 12000
2 Achieng contrib 1000
2 Kamau contrib 1000
2 Otieno fine 50
2 Otieno contrib 1000
2 Njeri contrib 1000
2 Chebet contrib 1000
2 Kamau payout 12000
";

fn main() {
    let mut paid_in: HashMap<&str, u64> = HashMap::new();
    for line in LEDGER.lines() {
        let f: Vec<&str> = line.split_whitespace().collect();
        if f[2] == "contrib" || f[2] == "fine" {
            *paid_in.entry(f[1]).or_insert(0) += f[3].parse::<u64>().unwrap();
        }
    }
    for (name, total) in &paid_in {
        println!("{} {}", name, total);
    }
    let first = paid_in.first_key_value().unwrap().0;
    let last = paid_in.last_key_value().unwrap().0;
    println!("first: {}, last: {}", first, last);
}
```

```rust-solution
use std::collections::BTreeMap;

const LEDGER: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Njeri contrib 1000
1 Achieng payout 12000
2 Achieng contrib 1000
2 Kamau contrib 1000
2 Otieno fine 50
2 Otieno contrib 1000
2 Njeri contrib 1000
2 Chebet contrib 1000
2 Kamau payout 12000
";

fn main() {
    let mut paid_in: BTreeMap<&str, u64> = BTreeMap::new();
    for line in LEDGER.lines() {
        let f: Vec<&str> = line.split_whitespace().collect();
        if f[2] == "contrib" || f[2] == "fine" {
            *paid_in.entry(f[1]).or_insert(0) += f[3].parse::<u64>().unwrap();
        }
    }
    for (name, total) in &paid_in {
        println!("{} {}", name, total);
    }
    let first = paid_in.first_key_value().unwrap().0;
    let last = paid_in.last_key_value().unwrap().0;
    println!("first: {}, last: {}", first, last);
}
```

There is a lesson here that reaches far past programming. The loop that answers Kamau's question did not change when we changed the container; only the cost of answering, and the order of the answer, changed. The intelligence was in the shape, not in the steps. Kiprono does not make water flow downward; he only puts the tap where water already wants to go. A well-chosen data structure works the same way: it puts the answer where the question already reaches, and the algorithm, as Pike promised, becomes self-evident.

### Letter 29: On Lifetimes and the Zero-Copy Parser

Dear Reader,

The text ledger of Letter 5 is the chama's common tongue: Kamau types it, `wc` counts it, the server of Letter 39 will receive it one line at a time, and the platform of Letter 48 will read a month of it at a sitting. Every one of those paths begins by **parsing**: turning a line of characters like `1 Achieng contrib 1000` into a value the program can reason about. We have parsed by hand already, splitting on spaces and calling `parse`. Now we build the parser properly, and in doing so we meet the feature of Rust that frightens newcomers most and deserves it least: the lifetime.

**The problem.** The obvious parsed form of a line owns its parts:

```rust
struct OwnedLine { week: u16, name: String, kind: String, amount: u32 }
```

To fill it, the parser must *copy* the name and the kind out of the input into fresh heap allocations, one or two per line. For the chama's weekly fourteen lines this costs nothing worth discussing, and I would not change it on that account alone; Law VI forbids optimizing what nobody has measured. But the question underneath is a representation question, and Law I says to know the bits first. The name `Achieng` is already sitting in memory, in the input buffer, seven bytes long. Why make a second copy of seven bytes we already have? Why not have the parsed line simply *point* at them?

**What the machine does.** A `&str` is two words: a pointer to the first byte, and a length. That is all. So a parsed line can be four small fields, two of which are numbers and one of which is a pointer-and-length into the original text:

```text
text: one String on the heap, as the ledger arrived
byte:  0   2         10         17
       1 _ A c h i e n g _ c o n t r i b _ 1 0 0 0 \n 1 _ K a m a u _ ...
           ^-----------^
           name = (pointer to byte 2, length 7)        nothing copied

Line { week: 1, name: --+, kind: Kind::Contrib, amount: 1000 }
                        |
                        +--> points into `text`, so `text` must still be there
```

This is a **zero-copy** parser: the only things it creates are small numbers and pointers; every piece of text in its output is a view into the input. The danger is plain from the drawing. The `Line` is only meaningful while `text` exists and is unchanged. If `text` is freed, the pointer points at memory that may soon hold something else.

**Three languages, three answers to the danger.** In C the classic tool is `strtok`, which walks a buffer, writes a `'\0'` over each separator, and hands back pointers into the buffer: zero-copy, fast, and entirely on your honour. Free the buffer while you still hold those pointers and the program carries on reading whatever the allocator puts there next. Nothing checks, ever. In Go, a substring shares the bytes of the string it was cut from, and the garbage collector keeps the whole original alive as long as any piece of it is still reachable: safe, but a seven-byte name that you keep for a week can keep a large input buffer alive for that week, and you will not see it in the source. Rust takes a third road. It writes the relationship *into the type*, and checks it before the program runs:

```rust
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Line<'a> {
    week: u16,
    name: &'a str,     // borrowed from the input: no copy
    kind: Kind,        // the word turned into one byte of meaning
    amount: u32,
}
```

Read `Line<'a>` aloud as "a line that borrows from some text that lives for a stretch called `'a`". The `'a` is a **lifetime parameter**: not a time on a clock, but a name for a region of the program during which a borrow is valid. Putting it on the struct says: whatever text this `Line` was cut from, the `Line` must not outlive it. The compiler will hold every `Line` to that, everywhere it goes.

**The build.** Here is the parser, with the two lookups it needs repeated from earlier letters so that the program stands alone: Letter 20's `Kind::parse`, from the ledger word to the kind, and Letter 19's `id_of`, from a member's name to their id. Compare it with Letter 20's `Entry::parse`, which went straight from a line to an owned `Entry`, turning the name into an id on the spot. That is exactly right when an entry is what you want. `Line<'a>` is for the moment before that: when you want to look at the line itself, as written, report a name the register does not know in the member's own spelling, or hand the text on, without paying for a copy.

```rust
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Line<'a> { week: u16, name: &'a str, kind: Kind, amount: u32 }

const MEMBERS: [(&str, &str); 12] = [   // Letter 19: (name, trade)
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

impl Kind {   // Letter 20's word for each kind, and the way back
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> { Kind::ALL.iter().copied().find(|k| k.name() == word) }
}

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

/// Parse one ledger line: `<week> <member-name> <kind> <amount>`. Nothing is copied.
fn parse_line(s: &str) -> Option<Line<'_>> {
    let mut fields = s.split_ascii_whitespace();
    let week = fields.next()?.parse().ok()?;
    let name = fields.next()?;
    let kind = Kind::parse(fields.next()?)?;
    let amount = fields.next()?.parse().ok()?;
    if fields.next().is_some() {
        return None; // a fifth field: not a ledger line
    }
    Some(Line { week, name, kind, amount })
}

impl Line<'_> {
    /// Cross the boundary: from a view of the text to a value that owns nothing borrowed.
    fn to_entry(&self) -> Option<Entry> {
        Some(Entry { week: self.week, member: id_of(self.name)?, kind: self.kind, amount: self.amount })
    }
}

fn main() {
    let text = String::from("1 Achieng contrib 1000\n1 Kamau contrib 1000\n2 Otieno fine 50\n");
    let lines: Vec<Line> = text.lines().filter_map(parse_line).collect();
    let base = text.as_ptr() as usize;
    for l in &lines {
        let at = l.name.as_ptr() as usize - base;
        println!("{:<8} at byte {:>2}, {} bytes long -> {:?}", l.name, at, l.name.len(), l.to_entry().unwrap());
    }
}
```

It prints:

```text
Achieng  at byte  2, 7 bytes long -> Entry { week: 1, member: 1, kind: Contrib, amount: 1000 }
Kamau    at byte 25, 5 bytes long -> Entry { week: 1, member: 2, kind: Contrib, amount: 1000 }
Otieno   at byte 46, 6 bytes long -> Entry { week: 2, member: 3, kind: Fine, amount: 50 }
```

The names sit at bytes 2, 25 and 46 *of the original text*. Nothing was copied; the parser handed back pointers into what it was given. The `?` operator, which you will meet properly in Letter 31, here means "if this is `None`, return `None` at once", so every way a line can be malformed (too few fields, a week that is not a number, an unknown kind, a fifth field) ends the parse with `None` and no panic.

**Where are the lifetimes?** You may notice I wrote `fn parse_line(s: &str) -> Option<Line<'_>>`, with only a `'_` and no `'a` at all. That is because Rust fills in the obvious case for you, by three rules called **lifetime elision**: each reference among the inputs gets its own lifetime; if there is exactly one input lifetime, it is given to every reference in the output; and if one of the inputs is `&self` or `&mut self`, its lifetime is given to the outputs. Our parser has one input reference, so the output borrows from it. Written out in full, the signature is:

```text
fn parse_line<'a>(s: &'a str) -> Option<Line<'a>>
```

"Give me text that lives for `'a`, and I will give you a line that borrows from it for no longer than `'a`." The `'_` in the short form is a polite marker that says "there is a borrow here, inferred by the rules", so the reader of the signature is not misled into thinking `Line` owns everything.

Now watch the compiler hold us to it. Here the text lives inside an inner block and the parsed line tries to escape the block. Put these lines in a `main` beneath the parser and the compiler answers as shown:

```rust
// Does not compile, and should not.
let line;
{
    let text = String::from("1 Achieng contrib 1000");
    line = parse_line(&text).unwrap();
}
println!("{}", line.name);
```

```text
error[E0597]: `text` does not live long enough
  --> src/main.rs:32:27
   |
31 |         let text = String::from("1 Achieng contrib 1000");
   |             ---- binding `text` declared here
32 |         line = parse_line(&text).unwrap();
   |                           ^^^^^ borrowed value does not live long enough
33 |     }
   |     - `text` dropped here while still borrowed
34 |     println!("{}", line.name);
   |                    --------- borrow later used here
```

Read the error as a story, for it is one: here the text was born; here you lent it to the parser; here it died; and here, after its death, you tried to read what you had borrowed. In C this program compiles and prints whatever happens to be in the freed memory. In Rust it does not compile. And there is a second guard, quieter: while any `Line` borrows from `text`, `text` cannot be changed either, because the lines hold a shared borrow and Letter 16's rule forbids a writer while readers remain. Nobody can `clear()` the ledger out from under a parsed line.

The most important thing to know about lifetimes is what they are *not*. They are not stored anywhere. They generate no instructions. The compiled program has no idea that `'a` ever existed; the `Line` in memory is exactly a `u16`, a pointer, a length, a one-byte kind and a `u32`, padded as Letter 10 taught. A lifetime is a proof the compiler checks and then throws away, the way a surveyor's calculations are not part of the wall.

**The isomorphism.** Among the manuscripts of Timbuktu are many commentaries: scholars writing about an earlier work, explaining it, disputing it, glossing it. A commentator who wants to discuss a passage has two choices. He can copy the passage out in full, which costs ink, paper and days, and makes a second text that may drift from the first. Or he can cite it: name the work, and point to the place. The citation is tiny, costs nothing, and is always exactly faithful, because it is not a copy but a pointer to the original. And it carries one condition, which every librarian understands: a citation is only worth something while the cited book is still in the library and still says what it said. If the source is lost or the page rewritten, the commentary's pointers point at nothing, or at the wrong words. So a library that lends a manuscript out must know which commentaries lean on it. That is the whole of lifetimes. `Line<'a>` is the commentary; `&'a str` is the citation, a pointer and a length into the source; `'a` is the stretch of time during which the source is on the shelf; and the borrow checker is the librarian who will not let a commentary leave the reading room after its source has been taken away, and will not let anyone rewrite a page while it is being cited. C is a library with no librarian. Go is a library that keeps every manuscript ever cited, forever, just in case. Rust is a library with a register of who cites what, checked before anyone is allowed in.

**The practitioner's secret.** A lifetime on a struct is contagious: anything that holds a `Line<'a>` must itself carry `'a`, and so on outward, until the borrow is tied to some piece of text that lives long enough. Used for short, local views, as here (parse, check, convert, discard), that is no burden at all, and it is fast. Used for long-lived state, it spreads through your program and makes every signature harder to read. So the experienced pattern is: **borrow at the edges, own in the core.** Parse into a borrowing `Line` where the text arrives; convert at once to an owning value at the boundary, as `to_entry` does; and let the engine and the store hold only owning values. Notice that `Entry` owns nothing borrowed at all, not even a `String`, because the name became a one-byte member id. Turning names into small numbers (Letter 28's secret again) is often the cleanest way to stop a lifetime from spreading. And when you find yourself fighting the borrow checker over a long-lived struct full of `&'a` fields, take it as a sign, not an obstacle: that data probably wants to be owned, or held as indices into an arena (Letter 17).

**Your turn.**

```rust-exercise
//! task: Baraka wrote a zero-copy parser for the Kamukunji Smiths' Chama ledger, but his `Line` struct holds a `&str` without saying what it borrows from, so it does not compile. Give `Line` a lifetime parameter and fix the parser's signature. The program then prints each parsed line as name, kind word and amount, and proves that no name was copied by checking that every name points inside the original text.
//! expect: Achieng contrib 1000
//! expect: Kamau contrib 1000
//! expect: Achieng payout 12000
//! expect: Otieno fine 50
//! expect: 4 lines parsed, every name borrowed: true
//! hint: Write `struct Line<'a> { ... name: &'a str, ... }`, and make the parser return `Option<Line<'_>>` (or spell it out: `fn parse_line<'a>(s: &'a str) -> Option<Line<'a>>`).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

struct Line {
    week: u16,
    name: &str,
    kind: Kind,
    amount: u32,
}

impl Kind {   // Letter 20's word for each kind, and the way back
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> { Kind::ALL.iter().copied().find(|k| k.name() == word) }
}

fn parse_line(s: &str) -> Option<Line> {
    let mut fields = s.split_ascii_whitespace();
    let week = fields.next()?.parse().ok()?;
    let name = fields.next()?;
    let kind = Kind::parse(fields.next()?)?;
    let amount = fields.next()?.parse().ok()?;
    if fields.next().is_some() {
        return None;
    }
    Some(Line { week, name, kind, amount })
}

fn borrowed_from(part: &str, whole: &str) -> bool {
    let start = whole.as_ptr() as usize;
    let p = part.as_ptr() as usize;
    p >= start && p + part.len() <= start + whole.len()
}

fn main() {
    let text = String::from("1 Achieng contrib 1000\n1 Kamau contrib 1000\n1 Achieng payout 12000\n2 Otieno fine 50\n");
    let lines: Vec<Line> = text.lines().filter_map(parse_line).collect();
    for l in &lines {
        println!("{} {} {}", l.name, l.kind.name(), l.amount);
    }
    let all = lines.iter().all(|l| borrowed_from(l.name, &text));
    println!("{} lines parsed, every name borrowed: {}", lines.len(), all);
}
```

```rust-solution
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

struct Line<'a> {
    week: u16,
    name: &'a str,
    kind: Kind,
    amount: u32,
}

impl Kind {   // Letter 20's word for each kind, and the way back
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> { Kind::ALL.iter().copied().find(|k| k.name() == word) }
}

fn parse_line<'a>(s: &'a str) -> Option<Line<'a>> {
    let mut fields = s.split_ascii_whitespace();
    let week = fields.next()?.parse().ok()?;
    let name = fields.next()?;
    let kind = Kind::parse(fields.next()?)?;
    let amount = fields.next()?.parse().ok()?;
    if fields.next().is_some() {
        return None;
    }
    Some(Line { week, name, kind, amount })
}

fn borrowed_from(part: &str, whole: &str) -> bool {
    let start = whole.as_ptr() as usize;
    let p = part.as_ptr() as usize;
    p >= start && p + part.len() <= start + whole.len()
}

fn main() {
    let text = String::from("1 Achieng contrib 1000\n1 Kamau contrib 1000\n1 Achieng payout 12000\n2 Otieno fine 50\n");
    let lines: Vec<Line> = text.lines().filter_map(parse_line).collect();
    for l in &lines {
        println!("{} {} {}", l.name, l.kind.name(), l.amount);
    }
    let all = lines.iter().all(|l| borrowed_from(l.name, &text));
    println!("{} lines parsed, every name borrowed: {}", lines.len(), all);
}
```

Consider what has happened in this letter. We asked the compiler to let us do the most dangerous thing in systems programming, hold pointers into a buffer we do not own, and it agreed, on one condition: that we tell it, in a single letter of syntax, what each pointer leans on. In return it checked every use, in every function, before the program ever ran, and then erased its own working so that the machine code is exactly what a careful C programmer would have written by hand. The proof costs nothing at run time and is never wrong. The scholars of Timbuktu kept their citations faithful with care and a good librarian; we keep ours with a theorem, checked a million times a day on machines all over the world, and that is a quiet kind of wonder.

### Letter 30: On Modules, Tests and the Workshop's Layout

Dear Reader,

Count what the chama's program has become. The record encoder of Letter 12, the `Kind` and `Entry` of Letter 20, the engine of Letter 21, the queries of Letter 24, the `Display` of Letter 25, the stores of Letter 26, the index of Letter 28, the parser of Letter 29. If you have been typing every program, as I asked in the Preface, you have several hundred lines, and if they all sit in one file, you have begun to feel it: you scroll to find things, you are not sure which function calls which, and when you change the parser you are not sure what else you broke. None of these troubles is about any single function. They are about *arrangement*: what lives beside what, who may reach into what, and how you know each part still works. Rust answers with three tools, and this letter is about all three: modules, for arranging; privacy, for fencing; and tests, for knowing.

**Modules: names in rooms.** A module is a named room for items: functions, structs, enums, traits, constants, and other modules. You make one with `mod`, and you refer to what is inside it with a path, `store::MemStore`, the way you write a directory path. Inside a module, everything is **private by default**: visible to the module itself and to modules nested inside it, invisible to everyone else. To let the outside reach an item, you mark it `pub`. This default is the opposite of C's and the opposite of what many newcomers expect, and it is right. A private item is a promise to nobody; you may rename it, split it, delete it, and only your own room is affected. A `pub` item is a promise to every caller, and promises are expensive to break. So you begin with no promises and add them one at a time, deliberately.

```rust
mod entry {
    #[derive(Clone, Copy, Debug, PartialEq, Eq)]
    pub enum Kind { Contrib, Payout, Fine, Loan, Repay }

    #[derive(Clone, Copy, Debug, PartialEq, Eq)]
    pub struct Entry { pub week: u16, pub member: u8, pub kind: Kind, pub amount: u32 }
}

mod chama {
    use crate::entry::{Entry, Kind};    // reach a sibling module by its path from the crate root

    pub struct Chama {                  // the type is public...
        paid: [u64; 12],                // ...but its fields are not
        received: [u64; 12],
        owes: [u64; 12],
        pot: u64,
        reserve: u64,
    }

    impl Chama {
        pub fn new() -> Chama {
            Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
        }

        pub fn reserve(&self) -> u64 {
            self.reserve
        }

        /// Letter 21's rules, cut down here to the two kinds this example needs.
        pub fn apply(&mut self, e: &Entry) -> Result<(), String> {
            if e.member < 1 || e.member > 12 {
                return Err(format!("no member {}", e.member));
            }
            let i = (e.member - 1) as usize;
            match e.kind {
                Kind::Contrib if e.amount == 1000 => {
                    self.paid[i] += 1000;
                    self.pot += 1000;
                }
                Kind::Contrib => return Err(format!("a contribution is 1000, not {}", e.amount)),
                Kind::Fine => self.reserve += e.amount as u64,
                _ => return Err("this cut-down engine knows only contrib and fine".to_string()),
            }
            Ok(())
        }
    }
}

use chama::Chama;
use entry::{Entry, Kind};

fn main() {
    let mut chama = Chama::new();
    chama.apply(&Entry { week: 2, member: 3, kind: Kind::Fine, amount: 50 }).unwrap();
    println!("reserve: KSh {}", chama.reserve());
    // chama.reserve = 3000;   // error[E0616]: field `reserve` of struct `Chama` is private
}
```

Look at the fields of `Chama`. The type is public, so `main` can make one and call its public methods, but every field is private. In Letter 21 we set `chama.reserve = 3000` directly, to stand for months of fines, and I promised that this letter would close that door. Here it is closed. Outside `mod chama`, the only way to change the reserve is through `apply`, and `apply` lets the reserve grow only from a fine. Uncomment the last line of `main` and the compiler answers `error[E0616]: field `reserve` of struct `Chama` is private`. Privacy here is not secrecy; it is an invariant enforced by the compiler. The reserve grows only from fines *because nothing outside the module can make it otherwise*, and the same fence, a private `entries` field in Letter 26's `MemStore`, would make the ledger append-only, since its only door would be `append`. That is Law V, "types tell the truth", extended from types to rooms.

On disk, a module named in `main.rs` with `mod store;` (a semicolon instead of a body) is looked for in `src/store.rs`, or in `src/store/mod.rs` if it has rooms of its own. The paths `crate::` (from the root of this crate), `super::` (the room around this one) and `self::` (this room) let code name things without guessing.

**Crates and the workspace.** A **crate** is what `rustc` compiles in one go: a library crate, whose root is `src/lib.rs` and which produces something other crates can use, or a binary crate, whose root is `src/main.rs` and which produces a program. A **package**, described by a `Cargo.toml`, can hold one library and any number of binaries, and the binaries use the library by the package's name, just as an outsider would. A **workspace** is a set of packages that are built together, sharing one `Cargo.lock` (so they agree on every dependency's version) and one `target` directory. This is the layout I recommend for the chama once it leaves the Playground for your own machine; the book itself keeps every program in a single file, so you can paste it and run it, but your own copy should grow into this shape:

```text
chama/                       a Cargo workspace: Cargo.toml says
|                            [workspace] members = ["chama-core", "chama-cli"]
+-- chama-core/              the library: the books and nothing but the books
|   +-- Cargo.toml
|   +-- src/
|       +-- lib.rs           pub mod record; pub mod entry; pub mod engine; pub mod store; pub mod parse;
|       +-- record.rs        Letter 12: the 16-byte record, encode and decode
|       +-- entry.rs         Letter 20: Kind, Entry
|       +-- engine.rs        Letter 21: Chama and its rules
|       +-- store.rs         Letter 26: Store, MemStore, ByteStore
|       +-- parse.rs         Letter 29: Line, parse_line
+-- chama-cli/               the tool: arguments, files, exit codes (Letters 32 and 33)
    +-- Cargo.toml           [dependencies] chama-core = { path = "../chama-core" }
    +-- src/main.rs
```

Compare the three languages. In C, a "module" is a pair of files by convention: a `.h` header that the preprocessor pastes, as text, into every file that includes it, and a `.c` file whose private functions are marked `static` so the linker hides them. It works, by discipline, and an `#include` in the wrong order can still break it. Go makes the directory the package, and decides visibility by the first letter of a name: `Append` is exported, `append` is not. Rust makes rooms explicit with `mod`, decides visibility with an explicit `pub`, and lets a crate's internal rooms be arranged however reads best, independent of what it exports.

One more proverb of Rob Pike's belongs here, because the moment you have `Cargo.toml` you will be tempted: "A little copying is better than a little dependency." Every crate you add brings its own code, its own dependencies, its own changes over time, and its own trust. Add a crate for real work you should not write yourself (cryptography, compression, an async runtime); for a ten-line helper, copy the ten lines and own them.

**Tests: the water in the tank.** Now the third tool. Brian Kernighan and P. J. Plauger wrote, in *The Elements of Programming Style*: "Everyone knows that debugging is twice as hard as writing a program in the first place. So if you're as clever as you can be when you write it, how will you ever debug it?" There are two answers, and a good programmer uses both. The first is Law II: do not be as clever as you can be. The second is to do some of the debugging *in advance*, while the program is fresh in your mind, by writing down what each part must do and having the machine check it every time anything changes. That is a test. In Rust, tests live beside the code they check:

```rust
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> {
        Kind::ALL.iter().copied().find(|k| k.name() == word)
    }
}

fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

#[cfg(test)]
mod tests {
    use super::*;     // the tests' room can see everything in the room around it, private or not

    #[test]
    fn every_kind_word_parses() {
        for k in Kind::ALL {
            assert_eq!(Kind::parse(k.name()), Some(k), "every word reads back as its kind");
        }
        assert_eq!(Kind::parse("Contrib"), None, "the ledger's words are lowercase");
    }

    #[test]
    fn the_pot_goes_round() {
        assert_eq!(payee(1), 1);    // Achieng
        assert_eq!(payee(12), 12);  // Baraka
        assert_eq!(payee(13), 1);   // Achieng again
    }
}
```

`#[cfg(test)]` means "compile this room only when testing", so the tests cost nothing in the program you ship. `#[test]` marks a function for the test runner. `cargo test` builds a special binary that runs every such function, each on its own thread, and reports which passed; an `assert_eq!` that fails panics with both values printed, and the panic marks that one test failed without stopping the others. Because the `tests` room sits inside the module it tests, `use super::*` lets it reach private items such as `Kind::parse` and `payee`: unit tests check the parts from the inside. Integration tests go in a `tests/` directory beside `src/`, each file compiled as a separate crate that sees only your `pub` items: they check the workshop from the road, as a customer would. And examples you write in `///` documentation comments are compiled and run by `cargo test` as well, so the examples in your documentation cannot silently go stale.

What should you test first? The things whose failure costs most and is seen least: the rotation rule, the 16-byte record's round trip (encode, decode, compare: Letter 12's discipline), the parser's handling of a bad line, and the store contract of Letter 26, written once against `&mut dyn Store` and run against every store. And when a bug is reported, write the test that shows the bug *before* fixing it; then you know the fix fixed it, and you know it can never quietly return.

**The isomorphism.** Walk the row at Kamukunji and look at how each smith's space is arranged, because nobody planned it and everybody arrived at the same answer. At the front of each shed, facing the lane, is the counter: finished hinges hung on a nail, sufurias stacked, a jiko or two to show. That is where a customer, or another smith, deals with this shed; it is the shed's `pub` face, and it is deliberately small and stable, because people come back expecting to find the same things there. Behind it are the anvil, the forge, the half-finished work, the offcuts, the private ways of doing things, which change from week to week and are nobody's business. A neighbour may buy a hinge at the counter; he may not walk round the back and take one off the anvil half-forged, and if he did, the hinge would not be right. Sheds nest into lanes and lanes into the whole row, as modules nest into crates and crates into a workspace, and the whole row shares one road and one water point as a workspace shares one lockfile and one build directory. Now the tests. Kiprono, before any water tank leaves his shed, fills it with water and lets it stand, and looks for the dark line of a seep along every seam. He does not trust his riveting because he is skilled; he trusts it because he has filled it. And he does it *in the shed*, before delivery, because a leak found on a customer's roof costs ten times a leak found on his own floor. That is a unit test, run where the work is made, from the inside, before anything leaves. When the customer's plumber connects the tank to the house and runs the taps, that is the integration test, from the road.

**The practitioner's secret.** Letter 4's secret, grown to the size of a crate: keep `main` thin. Put the books, the rules, the parsing and the storage in the library crate, where each function takes values and returns values and can be tested in a microsecond; let `main.rs` do only what must touch the outside world: read the arguments, open the files, call the library, print the result, choose the exit code. A program arranged this way is almost entirely testable without a terminal, a disk or a network, and the untested part is so short you can check it by reading. Letter 39 will do exactly this to the ledger server: the network code will be a few lines around a pure function `handle` that is tested with plain strings. Two small tricks with `cargo test` while you work: `cargo test rotation` runs only the tests whose names contain `rotation`, and `cargo test -- --nocapture` shows what your tests print instead of hiding it.

**Your turn.** The Playground runs your program, not your tests, so this exercise uses the module system directly, and lets the module run its own checks from the inside.

```rust-exercise
//! task: Baraka moved the Kamukunji Smiths' Chama totals into a `ledger` module with a `parse` room inside it, but the program no longer compiles: main cannot reach `total`, and cannot reach the `parse` room either. Decide what the module should promise to the outside and mark exactly those items `pub`; leave `amount_if` private, since only the module itself uses it. The module's own `self_check` still sees everything.
//! expect: contrib: 12000
//! expect: payout: 12000
//! expect: fine: 50
//! expect: Otieno's line is a fine of 50
//! expect: 3 checks passed
//! hint: An item is private unless marked `pub`. main calls `ledger::total`, `ledger::self_check` and `ledger::parse::fine_of`, so `total`, the `parse` module and `fine_of` must be `pub`; `self_check` already is.
mod ledger {
    mod parse {
        pub fn fine_of(line: &str) -> Option<u64> {
            let f: Vec<&str> = line.split_whitespace().collect();
            if f.len() == 4 && f[2] == "fine" { f[3].parse().ok() } else { None }
        }
    }

    fn amount_if(line: &str, kind: &str) -> Option<u64> {
        let f: Vec<&str> = line.split_whitespace().collect();
        if f.len() == 4 && f[2] == kind { f[3].parse().ok() } else { None }
    }

    fn total(text: &str, kind: &str) -> u64 {
        text.lines().filter_map(|l| amount_if(l, kind)).sum()
    }

    pub fn self_check() -> usize {
        let mut passed = 0;
        assert_eq!(amount_if("1 Kamau contrib 1000", "contrib"), Some(1000));
        passed += 1;
        assert_eq!(amount_if("1 Kamau contrib", "contrib"), None);
        passed += 1;
        assert_eq!(total("2 Otieno fine 50\n2 Chebet fine 50\n", "fine"), 100);
        passed += 1;
        passed
    }
}

const WEEK1: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Njeri contrib 1000
1 Mutua contrib 1000
1 Wekesa contrib 1000
1 Chebet contrib 1000
1 Kiprono contrib 1000
1 Auma contrib 1000
1 Mwangi contrib 1000
1 Nyambura contrib 1000
1 Baraka contrib 1000
1 Achieng payout 12000
1 Otieno fine 50
";

fn main() {
    for kind in ["contrib", "payout", "fine"] {
        println!("{}: {}", kind, ledger::total(WEEK1, kind));
    }
    if let Some(n) = ledger::parse::fine_of("1 Otieno fine 50") {
        println!("Otieno's line is a fine of {}", n);
    }
    println!("{} checks passed", ledger::self_check());
}
```

```rust-solution
mod ledger {
    pub mod parse {
        pub fn fine_of(line: &str) -> Option<u64> {
            let f: Vec<&str> = line.split_whitespace().collect();
            if f.len() == 4 && f[2] == "fine" { f[3].parse().ok() } else { None }
        }
    }

    fn amount_if(line: &str, kind: &str) -> Option<u64> {
        let f: Vec<&str> = line.split_whitespace().collect();
        if f.len() == 4 && f[2] == kind { f[3].parse().ok() } else { None }
    }

    pub fn total(text: &str, kind: &str) -> u64 {
        text.lines().filter_map(|l| amount_if(l, kind)).sum()
    }

    pub fn self_check() -> usize {
        let mut passed = 0;
        assert_eq!(amount_if("1 Kamau contrib 1000", "contrib"), Some(1000));
        passed += 1;
        assert_eq!(amount_if("1 Kamau contrib", "contrib"), None);
        passed += 1;
        assert_eq!(total("2 Otieno fine 50\n2 Chebet fine 50\n", "fine"), 100);
        passed += 1;
        passed
    }
}

const WEEK1: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Otieno contrib 1000
1 Njeri contrib 1000
1 Mutua contrib 1000
1 Wekesa contrib 1000
1 Chebet contrib 1000
1 Kiprono contrib 1000
1 Auma contrib 1000
1 Mwangi contrib 1000
1 Nyambura contrib 1000
1 Baraka contrib 1000
1 Achieng payout 12000
1 Otieno fine 50
";

fn main() {
    for kind in ["contrib", "payout", "fine"] {
        println!("{}: {}", kind, ledger::total(WEEK1, kind));
    }
    if let Some(n) = ledger::parse::fine_of("1 Otieno fine 50") {
        println!("Otieno's line is a fine of {}", n);
    }
    println!("{} checks passed", ledger::self_check());
}
```

Nobody drew a plan of the Kamukunji row, and yet every shed has a counter in front and a forge behind, because that arrangement is not a fashion; it is what the work demands once more than one person depends on it. The module system is that same discovery written into a language: a small, stable face toward everyone else, and freedom behind it. And the test is Kiprono's water, poured in before the tank leaves the shed, so that the smith's confidence rests on something he has seen rather than something he hopes. Arrangement and testing are humble arts. They are also the reason a program of ten thousand lines can be changed on a Tuesday afternoon without fear.

---

## Part VI: Honest Failure and the Operating System

### Letter 31: On Errors as Values and the Returned Order

Dear Reader,

The parser of Letter 29 has a weakness that you may already have felt. When a line is wrong, it returns `None`, and `None` says only "no". It does not say *which* field was wrong, or *what* was in it, or on *which* line. Picture Kamau at the end of the year, feeding six hundred lines of ledger into the program, and the program answering "597 entries". Three lines were dropped. Which three? Were they Mutua's contributions, or a mistyped fine, or a loan that will now never be repaid in the books? A program that fails silently is worse than one that does not run, because it is believed. So in this Part we turn to honest failure: how a program says what went wrong, to whom, and what happens next. We begin with the oldest question of the lot: what kind of thing is an error?

**Three traditions.** In C, an error is a signal on the side. A function returns a special value, `-1` or `NULL`, and puts the reason in a global integer called `errno`. Here is a careful C programmer parsing an amount:

```c
#include <errno.h>
#include <stdlib.h>

/* returns 0 on success and stores the amount in *out; returns -1 on failure */
int parse_amount(const char *s, unsigned long *out) {
    char *end;
    errno = 0;
    unsigned long n = strtoul(s, &end, 10);
    if (errno != 0 || end == s || *end != '\0')
        return -1;
    *out = n;
    return 0;
}
```

It works, but look at what it rests on. The caller may ignore the `-1`, and the compiler will not say a word. The value in `*out` is undefined after a failure, and nothing stops the caller from using it. And `errno` is shared: call one more library function before you read it, and the reason may be overwritten. The error is a chalk mark on a board in a busy workshop.

Go made a different choice. A function returns the error *alongside* the value, as an ordinary second result, and the convention is to check it at once:

```go
func parseAmount(s string) (uint32, error) {
	n, err := strconv.ParseUint(s, 10, 32)
	if err != nil {
		return 0, fmt.Errorf("bad amount %q: %w", s, err)
	}
	return uint32(n), nil
}
```

This is far better. The error is a value of type `error`, it carries its own message, and it can wrap the error beneath it (the `%w`) so the full story survives. Rob Pike summed up the philosophy in three words among his Go proverbs: "Errors are values." He meant something deeper than syntax. An error is not a special event that interrupts your program; it is data, like any other, that you can store, count, compare, wrap, collect into a list, and program with. Go's one weakness is that the value and the error both come back, so a hurried programmer can still write `n, _ := ...` and use `n` anyway.

Rust takes Pike's sentence and closes that last gap. A fallible function returns `Result<T, E>`, an enum you met in Letter 20's family of sum types:

```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

There is no value *and* an error. There is a value *or* an error, and the type will not give you the `T` until you have looked at which it is. You can look with `match`, with `if let`, with `unwrap` (which says "I am certain; panic if not", and is a claim Letter 32 will examine), or with the operator that makes the whole style bearable: `?`.

**What `?` does.** Written after an expression of type `Result`, `?` means: if it is `Ok(v)`, give me `v` and carry on; if it is `Err(e)`, return from this function at once with that error, converted into this function's error type. The compiler expands it into exactly this:

```text
// x?   becomes:
match x {
    Ok(v) => v,
    Err(e) => return Err(From::from(e)),
}
```

The `From::from` is the quiet genius. It lets a function that reads files and parses lines return one error type of its own, and have `?` convert the file system's errors and the parser's errors into it automatically, provided you have said how, once, with an `impl From`. In memory, a `Result` is an enum like any other: a tag saying which variant, and room for the larger of the two payloads; and when the error type has spare bit patterns the compiler can often hide the tag inside them, so that `Result<&T, ()>` is no larger than a pointer. Honesty costs little.

**The build.** Letter 20's `Entry::parse` answers with an `Option`, and Letter 29's `parse_line` did the same. Here is their honest successor, `parse_entry`, with an error type that names every way a line can be wrong and keeps the offending text so Kamau can see it. It leans on Letter 19's `id_of` and Letter 20's `Kind::parse`, repeated so the program stands alone.

```rust
use std::fmt;
use std::io::{self, BufRead};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const MEMBERS: [(&str, &str); 12] = [   // Letter 19: (name, trade)
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

impl Kind {   // Letter 20
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> {
        Kind::ALL.iter().copied().find(|k| k.name() == word)
    }
}

/// Every way one ledger line can be wrong, with the text that was wrong.
#[derive(Debug, PartialEq, Eq)]
enum ParseError {
    Fields(usize),      // not four fields; how many there were
    Week(String),
    Member(String),
    Kind(String),
    Amount(String),
}

impl fmt::Display for ParseError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ParseError::Fields(n) => write!(f, "expected 4 fields, found {}", n),
            ParseError::Week(s) => write!(f, "bad week {:?}", s),
            ParseError::Member(s) => write!(f, "unknown member {:?}", s),
            ParseError::Kind(s) => write!(f, "unknown kind {:?}", s),
            ParseError::Amount(s) => write!(f, "bad amount {:?}", s),
        }
    }
}

impl std::error::Error for ParseError {}

fn parse_entry(s: &str) -> Result<Entry, ParseError> {
    let f: Vec<&str> = s.split_ascii_whitespace().collect();
    if f.len() != 4 {
        return Err(ParseError::Fields(f.len()));
    }
    let week = f[0].parse().map_err(|_| ParseError::Week(f[0].to_string()))?;
    let member = id_of(f[1]).ok_or_else(|| ParseError::Member(f[1].to_string()))?;
    let kind = Kind::parse(f[2]).ok_or_else(|| ParseError::Kind(f[2].to_string()))?;
    let amount = f[3].parse().map_err(|_| ParseError::Amount(f[3].to_string()))?;
    Ok(Entry { week, member, kind, amount })
}

/// The error of the whole job: the reading can fail, or a line can.
#[derive(Debug)]
enum LedgerError {
    Io(io::Error),
    Parse { line: usize, err: ParseError },
}

impl From<io::Error> for LedgerError {
    fn from(e: io::Error) -> LedgerError {
        LedgerError::Io(e)
    }
}

impl fmt::Display for LedgerError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            LedgerError::Io(e) => write!(f, "reading the ledger: {}", e),
            LedgerError::Parse { line, err } => write!(f, "line {}: {}", line, err),
        }
    }
}

impl std::error::Error for LedgerError {}

fn read_ledger<R: BufRead>(r: R) -> Result<Vec<Entry>, LedgerError> {
    let mut out = Vec::new();
    for (i, line) in r.lines().enumerate() {
        let line = line?;                                   // io::Error -> LedgerError, by From
        if line.trim().is_empty() {
            continue;
        }
        let e = parse_entry(&line).map_err(|err| LedgerError::Parse { line: i + 1, err })?;
        out.push(e);
    }
    Ok(out)
}

fn main() {
    let good = "1 Achieng contrib 1000\n1 Kamau contrib 1000\n";
    let bad = "1 Achieng contrib 1000\n1 Kamau contrib 1000\n1 Otieno contrib 1O00\n";
    for text in [good, bad] {
        match read_ledger(text.as_bytes()) {
            Ok(entries) => println!("{} entries", entries.len()),
            Err(e) => eprintln!("chama: {}", e),
        }
    }
}
```

It prints `2 entries` to standard output and, on standard error, `chama: line 3: bad amount "1O00"`: a capital letter O where a zero should be, the oldest typo in bookkeeping, now caught, located and named. Notice the shape. Each step of `parse_entry` turns a vague failure (`Option`'s `None`, or the standard library's own parse error) into our precise one with `ok_or_else` or `map_err`, and then `?` sends it up. `read_ledger` reads from any `BufRead`, here a `&[u8]`, tomorrow a file, and has two kinds of failure: the reading itself (`?` converts the `io::Error` through our `From`), and a bad line, which it wraps with the line number, because the line number is something `parse_entry` cannot know and `read_ledger` can. Each layer adds what only it knows. That is how a good error message is built: not in one place, but on the way up.

Implementing `std::error::Error` (which requires `Debug` and `Display`) makes our errors citizens of the wider world: they can be boxed into `Box<dyn std::error::Error>` alongside anyone else's errors, and printed by code that has never heard of the chama. In the larger Rust world, two crates are used so widely for this that you should know their names: `thiserror` writes the `Display` and `From` impls for library error enums from attributes, and `anyhow` gives applications one convenient error type with context attached. Both are good. Neither is needed to understand the idea, and this book stays with std.

**Errors as values, really.** Pike's sentence has a consequence worth practising. Because an error is a value, you are not obliged to stop at the first one. `read_ledger` above stops at the first bad line, which is right when one bad line means the file is not a ledger at all. But Kamau checking a year's book wants *every* bad line at once, so that he can fix them in one sitting, not one per run. With errors as values that is a loop that puts the `Ok`s in one list and the `Err`s in another. The exercise asks you for exactly that.

**The isomorphism.** A customer comes to Mwangi's shed with an order slip for a gate: the width between the posts, the height, the pattern of the bars. Suppose the posts are four metres apart and the customer asked for a single leaf. A poor smith has three bad choices. He can make the single leaf anyway and deliver a gate that sags and will not close: the garbage value, returned as if it were good. He can throw up his hands, close the shed and go home: the crash, which loses every other order on the bench too. Or he can chalk "problem" on the board outside and hope someone notices before the board is wiped: `errno`. A good smith does none of these. He writes the reason on the order slip itself, "posts 4 m apart: this needs two leaves, please confirm", and sends the slip back up the chain to whoever can decide. The broker who brought the order adds his own line ("for the compound in Kariobangi, client wants it by Friday") and passes it on. The slip is one object with two possible states, *fulfilled* or *returned with a reason*, and nobody further up can mistake one for the other, because the reason is written on the very paper they are holding. That is `Result<Entry, ParseError>`: the slip that is either the order made or the order returned. `?` is the smith handing the slip back to the person who gave it to him, unchanged. `map_err` is the broker adding his line on the way up. And Pike's sentence is the reason the system works at all: the returned order is not an emergency or an insult. It is paperwork, handled like all other paperwork, by people who expect it.

**The practitioner's secret.** You may let `main` return a `Result`, as in `fn main() -> Result<(), Box<dyn std::error::Error>>`, and then use `?` freely inside it; when an error escapes, the program exits with status 1. But know exactly what it prints: `Error: ` followed by the error's **Debug** form, not its Display. For our bad line that is `Error: Parse { line: 3, err: Amount("1O00") }`, which is fine for a programmer and unkind to a treasurer. For a tool that people use, write a `run()` that returns the `Result`, and let `main` print the error with `{}` to standard error and choose the exit code itself. Letter 32 builds exactly that. And when you write messages, follow the convention the standard library itself keeps: lowercase, no full stop at the end, the specific thing that was wrong quoted, so that messages chain cleanly, `chama: line 3: bad amount "1O00"`, each layer's words joined by a colon.

**Your turn.**

```rust-exercise
//! task: Kamau typed seven lines of the Kamukunji Smiths' Chama ledger in a hurry. The parser below unwraps everything, so the program panics on the first bad line and Kamau learns nothing. Make `parse_entry` return `Result<Entry, ParseError>`, give every failure its own variant with the offending text, and in main collect every failure, not only the first: print each bad line's number and reason, then the count of good and bad lines and the shillings accepted.
//! expect: line 2: unknown member "Onyango"
//! expect: line 3: unknown kind "contribution"
//! expect: line 4: bad amount "1O00"
//! expect: line 5: expected 4 fields, found 3
//! expect: line 7: bad week "x"
//! expect: ok 2, bad 5, KSh 1050 accepted
//! hint: Check the field count first and return `Err(ParseError::Fields(n))`. For the others use `.map_err(|_| ParseError::Week(f[0].to_string()))?` and `.ok_or_else(|| ParseError::Member(f[1].to_string()))?`. In main, `match parse_entry(line)` and number lines with `enumerate()`, adding 1.
use std::fmt;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const MEMBERS: [(&str, &str); 12] = [   // Letter 19: (name, trade)
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

impl Kind {   // Letter 20
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> {
        Kind::ALL.iter().copied().find(|k| k.name() == word)
    }
}

#[derive(Debug, PartialEq, Eq)]
enum ParseError {
    Fields(usize),
    Week(String),
    Member(String),
    Kind(String),
    Amount(String),
}

impl fmt::Display for ParseError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ParseError::Fields(n) => write!(f, "expected 4 fields, found {}", n),
            ParseError::Week(s) => write!(f, "bad week {:?}", s),
            ParseError::Member(s) => write!(f, "unknown member {:?}", s),
            ParseError::Kind(s) => write!(f, "unknown kind {:?}", s),
            ParseError::Amount(s) => write!(f, "bad amount {:?}", s),
        }
    }
}

fn parse_entry(s: &str) -> Entry {
    let f: Vec<&str> = s.split_ascii_whitespace().collect();
    Entry {
        week: f[0].parse().unwrap(),
        member: id_of(f[1]).unwrap(),
        kind: Kind::parse(f[2]).unwrap(),
        amount: f[3].parse().unwrap(),
    }
}

const LEDGER: &str = "\
1 Achieng contrib 1000
1 Onyango contrib 1000
1 Kamau contribution 1000
1 Otieno contrib 1O00
2 Njeri fine
2 Njeri fine 50
x Mutua contrib 1000
";

fn main() {
    let (mut ok, mut total) = (0, 0u64);
    for line in LEDGER.lines() {
        let e = parse_entry(line);
        ok += 1;
        total += e.amount as u64;
    }
    println!("ok {}, bad 0, KSh {} accepted", ok, total);
}
```

```rust-solution
use std::fmt;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

const MEMBERS: [(&str, &str); 12] = [   // Letter 19: (name, trade)
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

impl Kind {   // Letter 20
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> {
        Kind::ALL.iter().copied().find(|k| k.name() == word)
    }
}

#[derive(Debug, PartialEq, Eq)]
enum ParseError {
    Fields(usize),
    Week(String),
    Member(String),
    Kind(String),
    Amount(String),
}

impl fmt::Display for ParseError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ParseError::Fields(n) => write!(f, "expected 4 fields, found {}", n),
            ParseError::Week(s) => write!(f, "bad week {:?}", s),
            ParseError::Member(s) => write!(f, "unknown member {:?}", s),
            ParseError::Kind(s) => write!(f, "unknown kind {:?}", s),
            ParseError::Amount(s) => write!(f, "bad amount {:?}", s),
        }
    }
}

fn parse_entry(s: &str) -> Result<Entry, ParseError> {
    let f: Vec<&str> = s.split_ascii_whitespace().collect();
    if f.len() != 4 {
        return Err(ParseError::Fields(f.len()));
    }
    let week = f[0].parse().map_err(|_| ParseError::Week(f[0].to_string()))?;
    let member = id_of(f[1]).ok_or_else(|| ParseError::Member(f[1].to_string()))?;
    let kind = Kind::parse(f[2]).ok_or_else(|| ParseError::Kind(f[2].to_string()))?;
    let amount = f[3].parse().map_err(|_| ParseError::Amount(f[3].to_string()))?;
    Ok(Entry { week, member, kind, amount })
}

const LEDGER: &str = "\
1 Achieng contrib 1000
1 Onyango contrib 1000
1 Kamau contribution 1000
1 Otieno contrib 1O00
2 Njeri fine
2 Njeri fine 50
x Mutua contrib 1000
";

fn main() {
    let (mut ok, mut bad, mut total) = (0, 0, 0u64);
    for (i, line) in LEDGER.lines().enumerate() {
        match parse_entry(line) {
            Ok(e) => {
                ok += 1;
                total += e.amount as u64;
            }
            Err(err) => {
                bad += 1;
                println!("line {}: {}", i + 1, err);
            }
        }
    }
    println!("ok {}, bad {}, KSh {} accepted", ok, bad, total);
}
```

What I love about this idea is its modesty. It adds no new machinery to the language: `Result` is an ordinary enum, `?` is a short way to write a `match`, and an error is a value like a number or a name. And yet, out of that modesty, a whole discipline follows: every failure is named, every name carries its evidence, every layer adds what it alone knows, and nothing is ever lost on the way up. The order slip that comes back with the reason written on it is not a defeat for the smith. It is the system working. A program built this way does not pretend; it tells you, precisely and kindly, exactly how the world fell short of what it expected, and then lets you decide.

### Letter 32: On Panic, Exit Codes and the Tool That Tells the Truth

Dear Reader,

Until now our programs have lived inside the Playground and spoken only to us. This letter sends the chama's software out into the world as a real command-line tool, `chama`, that the treasurer runs in a terminal and that other programs run in pipelines. A tool in that world does not just compute; it *reports*, and it reports on three separate channels that every Unix program has had since the 1970s. If it mixes them up, it lies, even when every number it prints is correct. So this letter is about telling the truth: when to crash and when to return an error, where results go and where complaints go, and what single number a program leaves behind when it ends.

**Two kinds of failure.** Letter 31 made errors into values. But not every failure deserves a value. There are two very different kinds, and the whole art is in telling them apart.

The first kind is *the world being the world*: Kamau mistypes a name, a file is missing, the disk is full, the network drops. These are not bugs. A correct program expects them, and must handle them, report them and carry on or stop cleanly. They are `Result`.

The second kind is *your own promise broken*: an index you computed yourself falls outside an array you sized yourself; a `ByteStore` that only your own `append` ever wrote contains a kind code of 9; the reserve your own engine maintains goes negative although every path that changes it checks first. These are bugs. The program has reached a state its author believed impossible, and nothing it computes from here can be trusted. For these Rust has **panic**. A panic prints a message to standard error, unwinds the stack of the current thread (running every `Drop` on the way, as Letter 18 described, so files are closed and locks released), and if it happens on the main thread, ends the program with exit status 101. `unwrap()` and `expect("...")` are panics waiting for a broken promise; every one of them in your code is a claim, "this cannot fail", and `expect`'s message should say *why* you believe it. Letter 26's `ByteStore::scan` is an honest example: the message names the invariant that makes failure impossible.

The rule, then: **Result for what the world does, panic for what you did.** Never panic on input. A tool that panics because the user typed `chama total --week three` has confused the two kinds, and has told the user that the program is broken when in fact the user only made a typo.

C has `abort()` and `assert()` for the second kind, and return codes for the first, and nothing to keep them apart. Go has `panic` and `recover`, and its community's strong custom is to use them almost never, returning `error` values instead; the custom is right, and Rust writes the same custom into its types.

**Three channels.** Every process on a Unix system is born holding three open files, numbered 0, 1 and 2: standard input, standard output, standard error. (Letter 33 will look at what those numbers really are.) The convention that makes pipelines possible is simple and absolute: **data goes to standard output, complaints go to standard error.** Consider what Kamau does with the tool:

```text
$ chama total --week 3 > week3.txt         the result goes to the file; a complaint would still appear on screen
$ chama total | sort -n                     sort receives only numbers, never "chama: bad week"
$ chama balance Auma 2> errors.log          the answer on screen, any complaint kept for later
```

If `chama` printed its error messages with `println!`, the first command would bury the complaint inside `week3.txt` where nobody looks, and the second would feed it to `sort` as if it were data. Doug McIlroy's description of the Unix philosophy, which Letter 5 quoted in full, asks us to "write programs to work together", and this separation is what working together requires. In Rust, `println!` writes to standard output and `eprintln!` to standard error. Use each for its own.

**One number at the end.** When a process ends it leaves its parent a small integer, the **exit status**: 0 means success, anything else means failure, and the shell shows it as `$?`. Scripts depend on it absolutely: `chama total && send-report` sends the report only if `chama` succeeded; `set -e` stops a script at the first failing command. A program that prints "error!" and exits 0 has lied to every script that will ever run it. Conventions beyond zero vary from tool to tool, so document yours; a widespread one, which `grep` and `diff` follow, keeps 1 for "the answer is no" and 2 for "something went wrong", and many tools use 2 for a usage error. `chama` will use 0 for success, 1 for a failure of the job (a bad ledger, a missing file), and 2 for a command line it cannot understand.

**Reading the command line by hand.** `std::env::args()` gives the program's arguments as `String`s; the first is the program's own name, as in C's `argv[0]`. Real tools often use a crate such as `clap` to parse them, and for a large interface that is sensible. But a small tool's arguments are a small grammar, and parsing them by hand is a fine exercise in the lessons of this Part: every way the input can be wrong must become a value, not a panic. Here is the C shape, the Go shape and the Rust shape of the same beginning:

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "usage: chama total [--week N] | chama balance NAME\n");
        return 2;
    }
    if (strcmp(argv[1], "total") == 0) {
        printf("12050\n");
        return 0;
    }
    fprintf(stderr, "chama: unknown command \"%s\"\n", argv[1]);
    return 2;
}
```

```go
package main

import (
	"fmt"
	"os"
)

func main() {
	if len(os.Args) < 2 {
		fmt.Fprintln(os.Stderr, "usage: chama total [--week N] | chama balance NAME")
		os.Exit(2)
	}
	fmt.Println("command:", os.Args[1])
}
```

And the Rust tool, whole, with a tiny ledger built in so that it has something true to say:

```rust
use std::env;
use std::process::ExitCode;

const USAGE: &str = "usage: chama total [--week N] | chama balance NAME";

const LEDGER: &str = "\
1 Achieng contrib 1000
1 Kamau contrib 1000
1 Auma contrib 1000
1 Achieng payout 3000
2 Kamau contrib 1000
2 Auma contrib 1000
2 Auma fine 50
";

#[derive(Debug, PartialEq, Eq)]
enum Command {
    Total { week: Option<u16> },
    Balance { name: String },
    Help,
}

fn parse_args(args: &[String]) -> Result<Command, String> {
    let mut it = args.iter().skip(1); // args[0] is the program's own name
    match it.next().map(String::as_str) {
        None => Err("no command given".to_string()),
        Some("-h") | Some("--help") => Ok(Command::Help),
        Some("total") => {
            let mut week = None;
            while let Some(flag) = it.next() {
                match flag.as_str() {
                    "--week" => {
                        let v = it.next().ok_or("--week needs a number")?;
                        week = Some(v.parse().map_err(|_| format!("bad week {:?}", v))?);
                    }
                    other => return Err(format!("unknown option {:?}", other)),
                }
            }
            Ok(Command::Total { week })
        }
        Some("balance") => match (it.next(), it.next()) {
            (Some(name), None) => Ok(Command::Balance { name: name.clone() }),
            _ => Err("balance needs exactly one NAME".to_string()),
        },
        Some(other) => Err(format!("unknown command {:?}", other)),
    }
}

/// Money paid in (contributions and fines) by the lines that match.
fn paid_in(keep: impl Fn(u16, &str) -> bool) -> u64 {
    let mut sum = 0;
    for line in LEDGER.lines() {
        let f: Vec<&str> = line.split_whitespace().collect();
        let week: u16 = f[0].parse().expect("the built-in ledger is well formed");
        if (f[2] == "contrib" || f[2] == "fine") && keep(week, f[1]) {
            sum += f[3].parse::<u64>().expect("the built-in ledger is well formed");
        }
    }
    sum
}

fn run(cmd: Command) -> ExitCode {
    match cmd {
        Command::Help => println!("{}", USAGE),
        Command::Total { week: None } => println!("{}", paid_in(|_, _| true)),
        Command::Total { week: Some(w) } => println!("{}", paid_in(|wk, _| wk == w)),
        Command::Balance { name } => println!("{}", paid_in(|_, n| n == name)),
    }
    ExitCode::SUCCESS
}

fn main() -> ExitCode {
    let args: Vec<String> = env::args().collect();
    match parse_args(&args) {
        Ok(cmd) => run(cmd),
        Err(msg) => {
            eprintln!("chama: {}", msg);
            eprintln!("{}", USAGE);
            ExitCode::from(2)
        }
    }
}
```

Built and run in a terminal, it behaves like this; I ran every line:

```text
$ ./chama total
5050
$ ./chama total --week 2; echo "status $?"
2050
status 0
$ ./chama balance Auma
2050
$ ./chama total --week three > out.txt; echo "status $?"
chama: bad week "three"
usage: chama total [--week N] | chama balance NAME
status 2
$ cat out.txt
$
```

The last two commands are the whole letter in miniature. The error went to the screen, not into `out.txt`, which is empty, as it should be: there was no data. And the status, 2, tells any script that something went wrong before any work was done. Notice also where the `expect`s are: on parsing the *built-in* ledger, a text that the program's own author wrote and that cannot change at run time. That is a claim about our own code, so a panic is the honest response if it is ever false. Every path from the user's typing, by contrast, ends in an `Err` with a message.

Notice, too, a detail of `parse_args`: the `?` after `ok_or("--week needs a number")` turns a `&str` into the function's `String` error, because the standard library provides `From<&str> for String`. Letter 31's `From` machinery is at work even in the smallest tool.

There is one trap in standard output that every Rust tool-maker meets sooner or later. Rust programs on Unix ignore the signal that would normally kill a process writing into a closed pipe, so the write fails with an error instead, and `println!` panics on any write error. Run a program that prints many lines into `head -1`, which closes the pipe after one line, and you will see, on standard error: `failed printing to stdout: Broken pipe (os error 32)`, and exit status 101. For a tool that may be piped into `head`, write to a locked standard output with `writeln!`, and when the error's kind is `std::io::ErrorKind::BrokenPipe`, stop quietly with success, because the reader has simply heard enough.

**The isomorphism.** At a weighbridge on the road out of a quarry, or at the scale where a cooperative weighs its members' produce, there is one person whose whole job is to tell the truth, and the job has exactly three channels. The weight goes on the ticket: printed, in the same place and the same form every time, so the next clerk can copy it into the books without reading anything else. That is standard output: data, in a fixed form, for the next stage. If the scale is out of calibration, or the lorry is not fully on the platform, the weigher does not write "scale faulty" on the ticket where the weight should be; he calls it out to the supervisor and the driver. That is standard error: complaints, to people, kept off the data path. And at the end, whatever else happened, he does one simple thing that everyone downstream depends on: he waves the lorry through, or he holds up his hand. That is the exit status: one signal, zero or not zero, that the next step in the chain acts on without reading anything. And there is the fourth case, the one the weigher hopes never to meet: the platform cracks under a lorry. He does not try to carry on weighing on a cracked platform and printing tickets that might be wrong. He stops the bridge at once and calls for the engineer. That is panic: not for a driver's mistake, which he handles every day with a word, but for the moment the instrument itself has failed.

**The practitioner's secret.** You will see `std::process::exit(2)` in many programs. Know what it does: it ends the process *immediately*, and no destructors run on the way out. If your program has a `BufWriter` around standard output or a file (Letter 33 will build exactly such a thing), whatever is still in its buffer is lost: the last lines of the report silently vanish, and only on the error path, which is the path least often tested. The safer shape is the one above: let `main` return `std::process::ExitCode`, and let the code fall out of `main` normally, so every value is dropped and every buffer flushed before the process ends. Reserve `process::exit` for the rare case where you mean "stop now, flush nothing", and when you do use it, flush first by hand.

**Your turn.**

```rust-exercise
//! task: Baraka's first argument parser for the `chama` tool indexes `args[1]`, `args[2]` and `args[3]` directly, so the tool panics when Achieng types just `chama`, or `chama total --week` with no number. A tool must never panic on what a person typed. Rewrite `parse_args` so every bad command line becomes an `Err` with a message, and the program prints, for each command line, either the parsed command or the exit code 2 with the message.
//! expect: chama total -> Total { week: None }
//! expect: chama total --week 3 -> Total { week: Some(3) }
//! expect: chama balance Auma -> Balance { name: "Auma" }
//! expect: chama --help -> Help
//! expect: chama -> exit 2: no command given
//! expect: chama total --week -> exit 2: --week needs a number
//! expect: chama total --week three -> exit 2: bad week "three"
//! expect: chama dance -> exit 2: unknown command "dance"
//! hint: Walk the arguments with an iterator, `let mut it = args.iter().skip(1);`, and match on `it.next().map(String::as_str)`, which is `None` when there is nothing left. For the week, `it.next().ok_or("--week needs a number")?` and then `parse()` with `map_err`.
#[derive(Debug, PartialEq, Eq)]
enum Command {
    Total { week: Option<u16> },
    Balance { name: String },
    Help,
}

fn parse_args(args: &[String]) -> Result<Command, String> {
    match args[1].as_str() {
        "-h" | "--help" => Ok(Command::Help),
        "total" => {
            if args.len() > 2 && args[2] == "--week" {
                Ok(Command::Total { week: Some(args[3].parse().unwrap()) })
            } else {
                Ok(Command::Total { week: None })
            }
        }
        "balance" => Ok(Command::Balance { name: args[2].clone() }),
        other => Err(format!("unknown command {:?}", other)),
    }
}

fn main() {
    let lines = [
        "chama total",
        "chama total --week 3",
        "chama balance Auma",
        "chama --help",
        "chama",
        "chama total --week",
        "chama total --week three",
        "chama dance",
    ];
    for line in lines {
        let args: Vec<String> = line.split(' ').map(String::from).collect();
        match parse_args(&args) {
            Ok(cmd) => println!("{} -> {:?}", line, cmd),
            Err(msg) => println!("{} -> exit 2: {}", line, msg),
        }
    }
}
```

```rust-solution
#[derive(Debug, PartialEq, Eq)]
enum Command {
    Total { week: Option<u16> },
    Balance { name: String },
    Help,
}

fn parse_args(args: &[String]) -> Result<Command, String> {
    let mut it = args.iter().skip(1);
    match it.next().map(String::as_str) {
        None => Err("no command given".to_string()),
        Some("-h") | Some("--help") => Ok(Command::Help),
        Some("total") => {
            let mut week = None;
            while let Some(flag) = it.next() {
                match flag.as_str() {
                    "--week" => {
                        let v = it.next().ok_or("--week needs a number")?;
                        week = Some(v.parse().map_err(|_| format!("bad week {:?}", v))?);
                    }
                    other => return Err(format!("unknown option {:?}", other)),
                }
            }
            Ok(Command::Total { week })
        }
        Some("balance") => match (it.next(), it.next()) {
            (Some(name), None) => Ok(Command::Balance { name: name.clone() }),
            _ => Err("balance needs exactly one NAME".to_string()),
        },
        Some(other) => Err(format!("unknown command {:?}", other)),
    }
}

fn main() {
    let lines = [
        "chama total",
        "chama total --week 3",
        "chama balance Auma",
        "chama --help",
        "chama",
        "chama total --week",
        "chama total --week three",
        "chama dance",
    ];
    for line in lines {
        let args: Vec<String> = line.split(' ').map(String::from).collect();
        match parse_args(&args) {
            Ok(cmd) => println!("{} -> {:?}", line, cmd),
            Err(msg) => println!("{} -> exit 2: {}", line, msg),
        }
    }
}
```

It is a small thing, a number left behind at the end and two streams kept apart. Yet it is the reason a shell script written by a stranger in 1985 can still run your program correctly today, without ever having heard of it. The Unix designers did not build a grand framework for programs to cooperate; they agreed on three channels and one number, and asked every program to be truthful on all four. Everything else followed. There is a kind of moral beauty in that: cooperation among strangers, built on nothing more than honest reporting, kept with discipline, by every tool, every time.

### Letter 33: On Files, Descriptors and the Unix Contract

Dear Reader,

We have been keeping the chama's books in a `Vec<u8>` and calling it a file. It was a good pretence, and the time has come to drop it. Achieng's phone will be switched off at night; when it is switched on in the morning the books must still be there, and the only thing that survives a switch-off is what was written to storage through the operating system. So in this letter we go down to where a program meets the machine's keeper, the kernel, and learn the contract between them. It is one of the great simplifications in the history of computing, and once you see it you will see it everywhere.

**The contract.** Unix makes one promise about input and output, and keeps it for nearly everything: *a file is a sequence of bytes, and you reach it through a small integer.* Not a sequence of records, not a sequence of lines, not a database: bytes, and their meaning is your business. And not a file name, once it is open, but a number, the **file descriptor**. Ask the kernel to open `ledger.bin`, and it hands back, say, 3. From then on, you say "read from 3" and "write to 3", and you never mention the name again. The same four operations serve almost everything the system can reach:

```text
open   name -> fd         (or the fd is inherited, or made by pipe(), socket(), accept())
read   fd, buffer, n -> how many bytes arrived (0 means the end)
write  fd, bytes, n  -> how many bytes were taken
close  fd
```

A disk file is an fd. The terminal is an fd. A pipe between two programs is a pair of fds. A network connection, in Letter 39, will be an fd. The three channels of Letter 32 are simply descriptors 0, 1 and 2, already open when a program starts, inherited from whoever started it; that is how the shell's `>` works: before starting `chama`, it opens the file and puts it in slot 1, and `chama` writes to 1 none the wiser. Remember the remark widely credited to Dennis Ritchie that the Preface quoted, about the simplicity of Unix that takes a genius to understand. This contract is the simplicity he meant. It is so small that it seems obvious, and its consequence is that a program written to read descriptor 0 can read a file, a keyboard, a pipe from another program or a network stream, without a line of change.

**What the machine does.** Each process has a table in the kernel, and the descriptor is an index into it. Each slot points at a kernel object describing an open file: where in the file the next read or write will happen, and how to reach the thing underneath, an inode on a disk, a pipe's buffer, a socket.

```text
process chama                        kernel
fd table                             open-file objects            the things themselves
+---+----------------+              +-------------------+
| 0 | --------------------------->  | terminal, pos -   | ----->  the keyboard and screen
| 1 | --------------------------->  | file, pos 4096    | ----->  week3.txt on the disk
| 2 | --------------------------->  | terminal, pos -   |
| 3 | --------------------------->  | file, pos 192     | ----->  ledger.bin on the disk
+---+----------------+              +-------------------+
```

A `read` or `write` is a **system call**: the program asks the processor to switch from user mode to kernel mode, the kernel checks the descriptor and the buffer, copies the bytes, and switches back. That crossing is many times more expensive than an ordinary function call. How many times depends on the machine and the kernel, and you should measure it on yours (on Linux, `strace -c ./chama` counts and times every system call a program makes) rather than trust any number I could give you. But its *kind* is certain: a program that crosses once per byte, or once per small piece, spends its life crossing.

**Three languages, one program.** Here is `cat`, which copies its input to its output, written three ways. First C, speaking the contract directly with the system calls:

```c
#include <unistd.h>

int main(void) {
    char buf[4096];
    ssize_t n;
    while ((n = read(0, buf, sizeof buf)) > 0)
        if (write(1, buf, n) != n)
            return 1;
    return n < 0 ? 1 : 0;
}
```

Go, where `*os.File` implements the one-method `io.Reader` and `io.Writer` interfaces:

```go
package main

import (
	"io"
	"os"
)

func main() {
	if _, err := io.Copy(os.Stdout, os.Stdin); err != nil {
		os.Exit(1)
	}
}
```

And Rust, where `Stdin` and `Stdout` implement the `Read` and `Write` traits of Letter 25, and `io::copy` is written once against those traits:

```rust
use std::io;

fn main() -> io::Result<()> {
    io::copy(&mut io::stdin().lock(), &mut io::stdout().lock())?;
    Ok(())
}
```

Look at how alike they are. C shows the machine: a buffer of 4,096 bytes, a loop of reads and writes, the return value checked because a write may take fewer bytes than offered. Go and Rust hide the loop inside a library function, but it is the same loop, and both libraries make the same choice, to move bytes in large pieces, because each piece is a crossing.

**Buffering.** `std::fs::File` in Rust is a thin wrapper around a descriptor, and it does *no* buffering: every `read` on a `File` is a `read` system call, every `write` a `write`. That is the right default for a building block, and the wrong thing to use directly for small pieces. Letter 25 showed that four `writeln!` calls became thirty-two calls to `write`; on a raw `File` that is thirty-two crossings for four lines. The remedy is a buffer: `BufWriter` gathers small writes in memory (8 KiB by default) and passes them to the inner writer in large pieces; `BufReader` reads a large piece at once and hands it out in small ones. Both are themselves `Write` and `Read`, so they slip into any place a writer or reader is expected. Here they are, with a counting wrapper of our own around the "file", so that we can see the crossings instead of imagining them:

```rust
use std::io::{self, BufWriter, Cursor, Read, Write};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

impl Kind {   // Letter 20
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
}

// Letter 12's record and Letter 26's border between it and Entry
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }
const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

/// Stands where the kernel would: counts every write that reaches it.
struct Calls<W> { inner: W, writes: usize }

impl<W: Write> Write for Calls<W> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.writes += 1;
        self.inner.write(buf)
    }
    fn flush(&mut self) -> io::Result<()> {
        self.inner.flush()
    }
}

fn save<W: Write>(w: &mut W, entries: &[Entry]) -> io::Result<()> {
    for e in entries {
        w.write_all(&encode(&to_record(e, 0)))?;
    }
    Ok(())
}

fn load<R: Read>(r: &mut R) -> io::Result<Vec<Entry>> {
    let mut out = Vec::new();
    let mut rec = [0u8; RECORD_LEN];
    loop {
        match r.read_exact(&mut rec) {
            Ok(()) => match to_entry(&decode(&rec)) {
                Some(e) => out.push(e),
                None => return Err(io::Error::new(io::ErrorKind::InvalidData, "unknown kind code")),
            },
            Err(e) if e.kind() == io::ErrorKind::UnexpectedEof => return Ok(out),
            Err(e) => return Err(e),
        }
    }
}

fn main() -> io::Result<()> {
    let week1: Vec<Entry> = (1..=12)
        .map(|id| Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 })
        .collect();

    let mut raw = Calls { inner: Cursor::new(Vec::new()), writes: 0 };
    save(&mut raw, &week1)?;
    println!("straight to the file: {} writes", raw.writes);

    let mut buffered = BufWriter::new(Calls { inner: Cursor::new(Vec::new()), writes: 0 });
    save(&mut buffered, &week1)?;
    let calls = buffered.into_inner().map_err(|e| e.into_error())?;   // flushes the buffer
    println!("through a BufWriter:  {} write", calls.writes);

    let mut file = calls.inner;
    file.set_position(0);                        // rewind, as a reader of a real file would
    let back = load(&mut file)?;
    println!("read back {} entries, {} bytes", back.len(), file.get_ref().len());
    Ok(())
}
```

```text
straight to the file: 12 writes
through a BufWriter:  1 write
read back 12 entries, 192 bytes
```

Twelve crossings became one. For twelve records you would never notice; for the year's six hundred, or a server answering many requests a second, it is the difference between a program that spends its time on the work and one that spends it at the border.

And here is the beauty of building on the traits. `save` and `load` were written against `Write` and `Read`. They have never heard of `Cursor`, and they do not need to. On Achieng's phone the same two functions run on a real file, unchanged:

```rust
// Added to the program above, beside save and load:
use std::fs::File;
use std::io::BufReader;

fn save_to_disk(path: &std::path::Path, entries: &[Entry]) -> io::Result<()> {
    let mut w = BufWriter::new(File::create(path)?);
    save(&mut w, entries)?;
    w.flush()?;              // report a failed final write here, instead of losing it in drop
    Ok(())
}

fn load_from_disk(path: &std::path::Path) -> io::Result<Vec<Entry>> {
    load(&mut BufReader::new(File::open(path)?))
}
```

Note the explicit `flush()`. A `BufWriter` does flush itself when it is dropped, but `Drop` cannot return an error, so a failure on that last write (a full disk, say) would vanish without a word. Flush by hand and the `?` reports it. Note too what `load` does with a file whose last record is cut short: `read_exact` reports `UnexpectedEof`, and `load` treats that the same as a clean end. That is a silent loss of a partial record, and it is acceptable only until Letter 35, where a power cut makes it the central problem.

**The isomorphism.** Look at how liquids move around Nairobi. Water from a borehole, paraffin for a lamp, cooking oil from a wholesaler, milk from a farm: nearly all of it travels in the same yellow 20-litre jerrycan. The boda boda rider who carries six of them does not care what is inside; the handcart pusher does not care; the man at the borehole tap and the shopkeeper decanting paraffin both fill and pour the same way. One container, one grip, one way to fill and one way to pour, and therefore every carrier in the city can carry every liquid. That is the Unix contract. The jerrycan is the file: a vessel of bytes whose contents are the owner's business, not the carrier's. Fill and pour are `write` and `read`. And the carriers who handle any jerrycan without asking what is in it are `cat`, `sort`, `wc`, `io::copy` and every program written against `Read` and `Write`. Now look at the cost. The expensive thing in carrying water is not the litres but the trips: the walk to the tap and back costs the same whether you carry a cup or a full jerrycan. Nobody fetches water a cup at a time. You fill the jerrycan at the tap and make one trip. A system call is the trip; the bytes are the litres; and a `BufWriter` is the jerrycan, filled to the brim before anyone walks.

**The practitioner's secret.** Never read a raw `File` in small pieces. The worst case is easy to write without noticing: `for b in file.bytes()` on an unbuffered `File` makes one system call *per byte*, because `bytes()` asks the reader for one byte at a time and a `File` passes every request straight to the kernel. The same loop over `BufReader::new(file)` makes one system call per eight kilobytes. And the mirror image for output: Rust's standard output is line-buffered, flushing at every newline, which is right for a person watching a terminal and slow for a program writing a hundred thousand lines into a pipe. For heavy output, lock it once and wrap it:

```rust
use std::io::{self, BufWriter, Write};

fn main() -> io::Result<()> {
    let mut out = BufWriter::new(io::stdout().lock());
    for week in 1..=52u32 {
        writeln!(out, "{} {}", week, (week - 1) % 12 + 1)?;   // week and payee id, for a year
    }
    out.flush()?;
    Ok(())
}
```

When in doubt, count. A wrapper like `Calls` takes ten lines; `strace -c` takes none. Law VI applies to the border with the kernel as much as anywhere.

**Your turn.**

```rust-exercise
//! task: Achieng's phone saves the Kamukunji Smiths' Chama week-one records through a BufWriter into a Cursor that stands for the file, and then reads them back to check. The save works, but the check reads back nothing. Find the bug: a reader starts where the last writer stopped. Fix it so the program reports the writes that reached the "file", the bytes on it, and the records read back.
//! expect: unbuffered: 12 write calls
//! expect: buffered: 1 write call
//! expect: 192 bytes on the shelf
//! expect: read back 12 records, KSh 12000
//! expect: first: week 1, member 1, Contrib, 1000
//! hint: After writing, the cursor's position is at the end, 192. Call `file.set_position(0)` before `load`, just as a program would rewind (seek to 0) a real file it had just written.
use std::io::{self, BufWriter, Cursor, Read, Write};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

impl Kind {   // Letter 20
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
}

// Letter 12's record and Letter 26's border between it and Entry
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }
const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

struct Calls<W> { inner: W, writes: usize }

impl<W: Write> Write for Calls<W> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.writes += 1;
        self.inner.write(buf)
    }
    fn flush(&mut self) -> io::Result<()> {
        self.inner.flush()
    }
}

fn save<W: Write>(w: &mut W, entries: &[Entry]) -> io::Result<()> {
    for e in entries {
        w.write_all(&encode(&to_record(e, 0)))?;
    }
    Ok(())
}

fn load<R: Read>(r: &mut R) -> io::Result<Vec<Entry>> {
    let mut out = Vec::new();
    let mut rec = [0u8; RECORD_LEN];
    loop {
        match r.read_exact(&mut rec) {
            Ok(()) => match to_entry(&decode(&rec)) {
                Some(e) => out.push(e),
                None => return Err(io::Error::new(io::ErrorKind::InvalidData, "unknown kind code")),
            },
            Err(e) if e.kind() == io::ErrorKind::UnexpectedEof => return Ok(out),
            Err(e) => return Err(e),
        }
    }
}

fn main() -> io::Result<()> {
    let week1: Vec<Entry> = (1..=12)
        .map(|id| Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 })
        .collect();

    let mut raw = Calls { inner: Cursor::new(Vec::new()), writes: 0 };
    save(&mut raw, &week1)?;
    println!("unbuffered: {} write calls", raw.writes);

    let mut buffered = BufWriter::new(Calls { inner: Cursor::new(Vec::new()), writes: 0 });
    save(&mut buffered, &week1)?;
    let calls = buffered.into_inner().map_err(|e| e.into_error())?;
    println!("buffered: {} write call", calls.writes);

    let mut file = calls.inner;
    println!("{} bytes on the shelf", file.get_ref().len());
    let back = load(&mut file)?;
    let total: u64 = back.iter().map(|e| e.amount as u64).sum();
    println!("read back {} records, KSh {}", back.len(), total);
    let e = back[0];
    println!("first: week {}, member {}, {:?}, {}", e.week, e.member, e.kind, e.amount);
    Ok(())
}
```

```rust-solution
use std::io::{self, BufWriter, Cursor, Read, Write};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

impl Kind {   // Letter 20
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
}

// Letter 12's record and Letter 26's border between it and Entry
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }
const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

struct Calls<W> { inner: W, writes: usize }

impl<W: Write> Write for Calls<W> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.writes += 1;
        self.inner.write(buf)
    }
    fn flush(&mut self) -> io::Result<()> {
        self.inner.flush()
    }
}

fn save<W: Write>(w: &mut W, entries: &[Entry]) -> io::Result<()> {
    for e in entries {
        w.write_all(&encode(&to_record(e, 0)))?;
    }
    Ok(())
}

fn load<R: Read>(r: &mut R) -> io::Result<Vec<Entry>> {
    let mut out = Vec::new();
    let mut rec = [0u8; RECORD_LEN];
    loop {
        match r.read_exact(&mut rec) {
            Ok(()) => match to_entry(&decode(&rec)) {
                Some(e) => out.push(e),
                None => return Err(io::Error::new(io::ErrorKind::InvalidData, "unknown kind code")),
            },
            Err(e) if e.kind() == io::ErrorKind::UnexpectedEof => return Ok(out),
            Err(e) => return Err(e),
        }
    }
}

fn main() -> io::Result<()> {
    let week1: Vec<Entry> = (1..=12)
        .map(|id| Entry { week: 1, member: id, kind: Kind::Contrib, amount: 1000 })
        .collect();

    let mut raw = Calls { inner: Cursor::new(Vec::new()), writes: 0 };
    save(&mut raw, &week1)?;
    println!("unbuffered: {} write calls", raw.writes);

    let mut buffered = BufWriter::new(Calls { inner: Cursor::new(Vec::new()), writes: 0 });
    save(&mut buffered, &week1)?;
    let calls = buffered.into_inner().map_err(|e| e.into_error())?;
    println!("buffered: {} write call", calls.writes);

    let mut file = calls.inner;
    println!("{} bytes on the shelf", file.get_ref().len());
    file.set_position(0);
    let back = load(&mut file)?;
    let total: u64 = back.iter().map(|e| e.amount as u64).sum();
    println!("read back {} records, KSh {}", back.len(), total);
    let e = back[0];
    println!("first: week {}, member {}, {:?}, {}", e.week, e.member, e.kind, e.amount);
    Ok(())
}
```

Sit with the contract for a moment before you move on. Four operations and a small integer. With them, a program written in 1975 to count lines can count the lines of a file, of a keyboard, of another program's output, of a stream arriving from the other side of the world, and it never learned that any of those things exist. The designers did not achieve that by foreseeing every device; they achieved it by refusing to know about any of them. The jerrycan does not know what it carries, and that ignorance is exactly what lets the whole city share it. There is a deep lesson in that for anyone who builds: the most powerful interface is often the one that promises least.

### Letter 34: On the Miniature Filesystem and the Numbered Shelves

Dear Reader,

Letter 33 handed a name, `ledger.bin`, to the kernel and received a number back, and I asked you to take the file on trust: a sequence of bytes that is somehow still there in the morning. But a disk does not know what a file is. A disk, or the flash chip in Achieng's phone, knows only *blocks*: numbered pieces of storage of a fixed size, which can be read and written whole. Between "block 4,812" and "the file called `ledger.bin`, 192 bytes long" stands a piece of software, the **file system**, and it is one of the most beautiful small machines in computing. The way to understand it is the way Kernighan and Pike would have you understand anything: build a small one. In this letter we build a working file system inside a `Vec` of 64-byte blocks, small enough to read in one sitting, with the same parts the real ones have.

**The problem.** We have a row of identical blocks and we want named files of any length. Three questions follow at once. Given a name, how do we find the file's description? Given the description, how do we find its bytes, which may be spread over several blocks? And how do we know which blocks are free? Every Unix file system answers with the same three structures, and they are worth learning by name, because the names appear in every system tool you will use.

The **superblock** sits at a known place, block 0, and describes the whole file system: a magic number that says "this is a file system of our kind", how many blocks there are, and where to find free space. The **inode** ("index node") describes one file: whether it is in use, how many bytes long it is, and which blocks hold its contents. It does *not* hold the file's name. Inodes are numbered, and they live together in an inode table. The **directory** maps names to inode numbers. And here is the stroke of genius in the Unix design: a directory is itself just a file whose contents are a list of (name, inode number) pairs. The name of a file is not part of the file. It is an entry in some other file.

**The layout.** Our disk has 16 blocks of 64 bytes: one kibibyte, a toy, but every byte in it has a job:

```text
block:   0             1               2                 3   4   5  ...  15
       +-------------+---------------+-----------------+---+---+---+ ... +---+
       | superblock  | inode table   | root directory  |   data blocks       |
       +-------------+---------------+-----------------+---+---+---+ ... +---+

superblock (block 0):  "CHFS"  [nblocks=16]  [next free data block]  ...zeros
inode, 8 bytes (8 of them fill block 1):
       [used] [size lo] [size hi] [blk] [blk] [blk] [blk] [spare]
directory entry, 16 bytes (4 of them fill block 2):
       [name, up to 15 bytes, zero padded ................] [inode + 1; 0 = empty slot]
```

A file may have up to four blocks, so at most 256 bytes; free space is found by a simple pointer in the superblock that only moves forward (a "bump allocator": we never free blocks, which keeps this letter short and is honest about it). Real file systems are this, grown up. The classic ext2 inode, for example, holds twelve direct block numbers like ours, then one block number that points to a block *full* of block numbers, then one that points to blocks of pointers to blocks of block numbers, and one more level after that, so small files are reached in one step and very large ones in a few. Its free space is tracked with bitmaps, one bit per block. But the three parts, and the way a name becomes bytes, are exactly what you are about to write.

**Why bytes, not structs.** A C programmer's first instinct is to declare a struct for the inode and copy it to and from the disk whole:

```c
#include <stdint.h>
#include <stdio.h>

struct inode {          /* meant to be the 8 bytes on our disk */
    uint8_t  used;
    uint16_t size;
    uint8_t  block[4];
    uint8_t  spare;
};

int main(void) {
    printf("sizeof(struct inode) = %zu\n", sizeof(struct inode));
    return 0;
}
```

It prints `sizeof(struct inode) = 10`, not 8. Letter 10 told you why: the compiler places a padding byte after `used` so that `size` sits at an even address, and another at the end so that an array of inodes keeps that alignment. Copy this struct to disk and the format is ten bytes, with two bytes of garbage, and with `size` in whatever byte order the machine happens to use (Letter 11). Real C file systems control this with packed attributes and explicit byte-order conversions. We take the plainer road, as in Letter 12: an on-disk format is a list of bytes at fixed offsets, written and read one field at a time with `to_le_bytes` and `from_le_bytes`. Law I: know the bits before you name the idea.

**The build.** Here is the file system: format, create, list, and one more operation that reveals the whole design, `link`.

```rust
const BS: usize = 64;          // bytes in a block
const NBLOCKS: usize = 16;     // blocks on the disk: 1 KiB in all
const INODES: usize = 8;       // block 1 holds 8 inodes of 8 bytes
const DIRENTS: usize = 4;      // block 2 holds 4 directory entries of 16 bytes
const FIRST_DATA: usize = 3;   // blocks 3..16 hold file contents

struct Disk {
    blocks: Vec<[u8; BS]>,
}

impl Disk {
    /// Make an empty file system: write the superblock, leave everything else zero.
    fn format() -> Disk {
        let mut blocks = vec![[0u8; BS]; NBLOCKS];
        blocks[0][0..4].copy_from_slice(b"CHFS");   // magic: "this is our file system"
        blocks[0][4] = NBLOCKS as u8;               // how many blocks
        blocks[0][5] = FIRST_DATA as u8;            // next free data block
        Disk { blocks }
    }

    fn create(&mut self, name: &str, data: &[u8]) -> Result<usize, String> {
        if name.is_empty() || name.len() > 15 {
            return Err(format!("bad name {:?}", name));
        }
        let need = (data.len() + BS - 1) / BS;      // blocks needed, rounded up
        if need > 4 {
            return Err("too big: a file has at most 4 blocks".to_string());
        }
        let next = self.blocks[0][5] as usize;
        if next + need > NBLOCKS {
            return Err("disk full".to_string());
        }
        let ino = (0..INODES).find(|&i| self.blocks[1][i * 8] == 0).ok_or("no free inode")?;
        let slot = self.free_slot()?;

        // 1. the contents, into fresh data blocks
        for (k, chunk) in data.chunks(BS).enumerate() {
            self.blocks[next + k][..chunk.len()].copy_from_slice(chunk);
        }
        // 2. the inode: [used, size lo, size hi, block, block, block, block, spare]
        let inode = &mut self.blocks[1][ino * 8..ino * 8 + 8];
        inode[0] = 1;
        inode[1..3].copy_from_slice(&(data.len() as u16).to_le_bytes());
        for k in 0..need {
            inode[3 + k] = (next + k) as u8;
        }
        // 3. the directory entry: the name, and which inode it means
        self.write_entry(slot, name, ino);
        // 4. the superblock: move the free pointer past what we used
        self.blocks[0][5] = (next + need) as u8;
        Ok(ino)
    }

    /// A second name for an existing file: a new directory entry, the same inode.
    fn link(&mut self, existing: &str, new_name: &str) -> Result<(), String> {
        let (_, ino, _) = self.list().into_iter().find(|(n, _, _)| n == existing)
            .ok_or(format!("no such file {:?}", existing))?;
        let slot = self.free_slot()?;
        self.write_entry(slot, new_name, ino);
        Ok(())
    }

    /// (name, inode number, size) for every file in the directory.
    fn list(&self) -> Vec<(String, usize, usize)> {
        let mut out = Vec::new();
        for d in 0..DIRENTS {
            let entry = &self.blocks[2][d * 16..d * 16 + 16];
            if entry[15] == 0 {
                continue;
            }
            let len = entry[..15].iter().position(|&b| b == 0).unwrap_or(15);
            let name = String::from_utf8_lossy(&entry[..len]).into_owned();
            let ino = (entry[15] - 1) as usize;
            let inode = &self.blocks[1][ino * 8..ino * 8 + 8];
            out.push((name, ino, u16::from_le_bytes([inode[1], inode[2]]) as usize));
        }
        out
    }

    fn free_slot(&self) -> Result<usize, String> {
        (0..DIRENTS).find(|&d| self.blocks[2][d * 16 + 15] == 0).ok_or("directory full".to_string())
    }

    fn write_entry(&mut self, slot: usize, name: &str, ino: usize) {
        let entry = &mut self.blocks[2][slot * 16..slot * 16 + 16];
        entry[..name.len()].copy_from_slice(name.as_bytes());
        entry[15] = ino as u8 + 1;
    }
}

fn main() {
    let mut disk = Disk::format();
    let week1 = "1 Achieng contrib 1000\n1 Kamau contrib 1000\n1 Achieng payout 12000\n";
    disk.create("week1.txt", week1.as_bytes()).unwrap();
    disk.create("rules.txt", b"if late then 50 else 0\n").unwrap();
    disk.link("week1.txt", "latest.txt").unwrap();
    for (name, ino, size) in disk.list() {
        println!("{:<11} inode {}  {:>3} bytes", name, ino, size);
    }
    println!("superblock: {:?} {} blocks, next free {}",
             std::str::from_utf8(&disk.blocks[0][0..4]).unwrap(),
             disk.blocks[0][4], disk.blocks[0][5]);
}
```

```text
week1.txt   inode 0   67 bytes
rules.txt   inode 1   23 bytes
latest.txt  inode 0   67 bytes
superblock: "CHFS" 16 blocks, next free 6
```

Follow `create` slowly, because its *order* matters as much as its steps. It writes the contents first, then the inode that describes them, then the directory entry that names the inode, and only last the superblock's free pointer. Ask what happens if the power fails between steps. If it fails after the contents but before the inode, some data blocks hold bytes that nothing points to, and the free pointer has not moved, so they will simply be overwritten next time: no harm. If it fails after the inode but before the directory entry, an inode is marked used with no name pointing at it, a leak, but no file is wrong. The dangerous order would be the reverse: a name pointing at an inode that does not yet describe its blocks, which a reader would follow into garbage. Real file systems think hard about exactly this, with ordered writes and journals; Letter 35 will take up the idea that sits under every journal.

And look at the listing. `week1.txt` and `latest.txt` both say inode 0. They are not two files; they are two *names* for one file, two directory entries pointing at the same inode. That is a **hard link**, exactly what the Unix command `ln week1.txt latest.txt` makes. Change the file's bytes through one name and the other sees the change, because there is nothing to see *but* the one inode. A real inode keeps a count of how many names point at it, and deleting a name (`rm`, which is the system call `unlink`) removes only the directory entry and decreases the count; the blocks are freed only when the count reaches zero and no process has the file open. Our toy omits the count and the deleting, honestly, and you can add both. On any Unix machine, `ls -i` prints the inode number beside each name, and `stat ledger.bin` shows the inode, the size, the block count and the link count: the very fields you just laid out by hand.

One operation is missing: reading a file back. That is your exercise, and it is the heart of the design: name to directory entry, entry to inode, inode to blocks, blocks to bytes, and then, the step people forget, cut to the size the inode records, because the last block is almost never full.

**The isomorphism.** Walk past the storeroom that Letter 13 made the heap, to the goods shed at the far end of the Kamukunji row, where the chama's members leave finished goods to wait for buyers who have ordered them. Inside are shelves, numbered 1 to 16, all the same size. Nobody writes customers' names on the shelves; the shelves are just numbered places. By the door hangs a register book, one numbered line per order, and each line says: in use or not, how many pieces, and which shelves hold them, "line 4: in use, 30 pieces, shelves 7 and 8". On the door itself is a board with customers' names, and beside each name only a register line number: "Mama Njoroge's school: line 4". Over the door is a painted sign: "16 shelves; next free shelf: 9". When a buyer comes, Kamau reads the board to find the line, the line to find the shelves, and fetches the goods. That goods shed is a file system. The numbered shelves are the blocks; the register is the inode table, and each line is an inode, which knows sizes and shelves but not names; the board is the directory, mapping names to lines; and the sign is the superblock. Now see the subtleties fall out of the structure. If a school's order is also being collected by its bursar, Kamau can write the bursar's name on the board pointing to the same line 4: two names, one order, a hard link. Rubbing a name off the board does not empty the shelves while another name still points to that line. And if he is careful, Kamau puts the goods on the shelves *before* writing the register line, and writes the line *before* putting the name on the board, so that a customer can never be sent to a line that points at empty shelves. The order of the steps is the safety of the store.

**The practitioner's secret.** A file system can be full while it has free space. On file systems that fix the number of inodes when they are created, as ext4 does, a program that writes huge numbers of tiny files (a mail queue, a cache, session files, a careless log rotation) can use every inode while most blocks are still empty, and then every attempt to create a file fails with "No space left on device", while `df` cheerfully reports gigabytes free. The command that reveals it is `df -i`, which counts inodes instead of bytes. The mirror-image mystery is also common: you delete a huge log file and the space does not come back. A process still has it open, so the inode's blocks cannot be freed; the name is gone but the file is not. Restart or signal the process and the space returns. Both puzzles are impossible to understand from the outside and obvious once you have built an inode table yourself.

**Your turn.**

```rust-exercise
//! task: Kamau's miniature file system for the Kamukunji Smiths' Chama can create files, give them a second name and list them, but `read` is not written. Write it: find the name in the directory, follow the entry to its inode, gather the inode's blocks in order, and cut the result to the size the inode records. The program then lists the directory and reads the file through its second name.
//! expect: week1.txt inode 0 67 bytes
//! expect: rules.txt inode 1 23 bytes
//! expect: latest.txt inode 0 67 bytes
//! expect: -- latest.txt --
//! expect: 1 Achieng contrib 1000
//! expect: 1 Kamau contrib 1000
//! expect: 1 Achieng payout 12000
//! expect: blocks used: 6 of 16
//! hint: `self.list()` already gives (name, inode, size); find the one whose name matches. The inode's bytes are `self.blocks[1][ino * 8..ino * 8 + 8]`, its block numbers are at offsets 3, 4, 5, 6, and you need `(size + BS - 1) / BS` of them. Append each whole block, then `truncate(size)`.
const BS: usize = 64;
const NBLOCKS: usize = 16;
const INODES: usize = 8;
const DIRENTS: usize = 4;
const FIRST_DATA: usize = 3;

struct Disk {
    blocks: Vec<[u8; BS]>,
}

impl Disk {
    fn format() -> Disk {
        let mut blocks = vec![[0u8; BS]; NBLOCKS];
        blocks[0][0..4].copy_from_slice(b"CHFS");
        blocks[0][4] = NBLOCKS as u8;
        blocks[0][5] = FIRST_DATA as u8;
        Disk { blocks }
    }

    fn create(&mut self, name: &str, data: &[u8]) -> Result<usize, String> {
        if name.is_empty() || name.len() > 15 {
            return Err(format!("bad name {:?}", name));
        }
        let need = (data.len() + BS - 1) / BS;
        if need > 4 {
            return Err("too big: a file has at most 4 blocks".to_string());
        }
        let next = self.blocks[0][5] as usize;
        if next + need > NBLOCKS {
            return Err("disk full".to_string());
        }
        let ino = (0..INODES).find(|&i| self.blocks[1][i * 8] == 0).ok_or("no free inode")?;
        let slot = self.free_slot()?;
        for (k, chunk) in data.chunks(BS).enumerate() {
            self.blocks[next + k][..chunk.len()].copy_from_slice(chunk);
        }
        let inode = &mut self.blocks[1][ino * 8..ino * 8 + 8];
        inode[0] = 1;
        inode[1..3].copy_from_slice(&(data.len() as u16).to_le_bytes());
        for k in 0..need {
            inode[3 + k] = (next + k) as u8;
        }
        self.write_entry(slot, name, ino);
        self.blocks[0][5] = (next + need) as u8;
        Ok(ino)
    }

    fn link(&mut self, existing: &str, new_name: &str) -> Result<(), String> {
        let (_, ino, _) = self.list().into_iter().find(|(n, _, _)| n == existing)
            .ok_or(format!("no such file {:?}", existing))?;
        let slot = self.free_slot()?;
        self.write_entry(slot, new_name, ino);
        Ok(())
    }

    fn list(&self) -> Vec<(String, usize, usize)> {
        let mut out = Vec::new();
        for d in 0..DIRENTS {
            let entry = &self.blocks[2][d * 16..d * 16 + 16];
            if entry[15] == 0 {
                continue;
            }
            let len = entry[..15].iter().position(|&b| b == 0).unwrap_or(15);
            let name = String::from_utf8_lossy(&entry[..len]).into_owned();
            let ino = (entry[15] - 1) as usize;
            let inode = &self.blocks[1][ino * 8..ino * 8 + 8];
            out.push((name, ino, u16::from_le_bytes([inode[1], inode[2]]) as usize));
        }
        out
    }

    fn read(&self, name: &str) -> Option<Vec<u8>> {
        todo!("directory entry -> inode -> blocks -> bytes, cut to size: {}", name)
    }

    fn free_slot(&self) -> Result<usize, String> {
        (0..DIRENTS).find(|&d| self.blocks[2][d * 16 + 15] == 0).ok_or("directory full".to_string())
    }

    fn write_entry(&mut self, slot: usize, name: &str, ino: usize) {
        let entry = &mut self.blocks[2][slot * 16..slot * 16 + 16];
        entry[..name.len()].copy_from_slice(name.as_bytes());
        entry[15] = ino as u8 + 1;
    }
}

fn main() {
    let mut disk = Disk::format();
    let week1 = "1 Achieng contrib 1000\n1 Kamau contrib 1000\n1 Achieng payout 12000\n";
    disk.create("week1.txt", week1.as_bytes()).unwrap();
    disk.create("rules.txt", b"if late then 50 else 0\n").unwrap();
    disk.link("week1.txt", "latest.txt").unwrap();
    for (name, ino, size) in disk.list() {
        println!("{} inode {} {} bytes", name, ino, size);
    }
    println!("-- latest.txt --");
    print!("{}", String::from_utf8(disk.read("latest.txt").unwrap()).unwrap());
    println!("blocks used: {} of {}", disk.blocks[0][5], NBLOCKS);
}
```

```rust-solution
const BS: usize = 64;
const NBLOCKS: usize = 16;
const INODES: usize = 8;
const DIRENTS: usize = 4;
const FIRST_DATA: usize = 3;

struct Disk {
    blocks: Vec<[u8; BS]>,
}

impl Disk {
    fn format() -> Disk {
        let mut blocks = vec![[0u8; BS]; NBLOCKS];
        blocks[0][0..4].copy_from_slice(b"CHFS");
        blocks[0][4] = NBLOCKS as u8;
        blocks[0][5] = FIRST_DATA as u8;
        Disk { blocks }
    }

    fn create(&mut self, name: &str, data: &[u8]) -> Result<usize, String> {
        if name.is_empty() || name.len() > 15 {
            return Err(format!("bad name {:?}", name));
        }
        let need = (data.len() + BS - 1) / BS;
        if need > 4 {
            return Err("too big: a file has at most 4 blocks".to_string());
        }
        let next = self.blocks[0][5] as usize;
        if next + need > NBLOCKS {
            return Err("disk full".to_string());
        }
        let ino = (0..INODES).find(|&i| self.blocks[1][i * 8] == 0).ok_or("no free inode")?;
        let slot = self.free_slot()?;
        for (k, chunk) in data.chunks(BS).enumerate() {
            self.blocks[next + k][..chunk.len()].copy_from_slice(chunk);
        }
        let inode = &mut self.blocks[1][ino * 8..ino * 8 + 8];
        inode[0] = 1;
        inode[1..3].copy_from_slice(&(data.len() as u16).to_le_bytes());
        for k in 0..need {
            inode[3 + k] = (next + k) as u8;
        }
        self.write_entry(slot, name, ino);
        self.blocks[0][5] = (next + need) as u8;
        Ok(ino)
    }

    fn link(&mut self, existing: &str, new_name: &str) -> Result<(), String> {
        let (_, ino, _) = self.list().into_iter().find(|(n, _, _)| n == existing)
            .ok_or(format!("no such file {:?}", existing))?;
        let slot = self.free_slot()?;
        self.write_entry(slot, new_name, ino);
        Ok(())
    }

    fn list(&self) -> Vec<(String, usize, usize)> {
        let mut out = Vec::new();
        for d in 0..DIRENTS {
            let entry = &self.blocks[2][d * 16..d * 16 + 16];
            if entry[15] == 0 {
                continue;
            }
            let len = entry[..15].iter().position(|&b| b == 0).unwrap_or(15);
            let name = String::from_utf8_lossy(&entry[..len]).into_owned();
            let ino = (entry[15] - 1) as usize;
            let inode = &self.blocks[1][ino * 8..ino * 8 + 8];
            out.push((name, ino, u16::from_le_bytes([inode[1], inode[2]]) as usize));
        }
        out
    }

    fn read(&self, name: &str) -> Option<Vec<u8>> {
        let (_, ino, size) = self.list().into_iter().find(|(n, _, _)| n == name)?;
        let inode = &self.blocks[1][ino * 8..ino * 8 + 8];
        let mut data = Vec::new();
        for k in 0..(size + BS - 1) / BS {
            data.extend_from_slice(&self.blocks[inode[3 + k] as usize]);
        }
        data.truncate(size);
        Some(data)
    }

    fn free_slot(&self) -> Result<usize, String> {
        (0..DIRENTS).find(|&d| self.blocks[2][d * 16 + 15] == 0).ok_or("directory full".to_string())
    }

    fn write_entry(&mut self, slot: usize, name: &str, ino: usize) {
        let entry = &mut self.blocks[2][slot * 16..slot * 16 + 16];
        entry[..name.len()].copy_from_slice(name.as_bytes());
        entry[15] = ino as u8 + 1;
    }
}

fn main() {
    let mut disk = Disk::format();
    let week1 = "1 Achieng contrib 1000\n1 Kamau contrib 1000\n1 Achieng payout 12000\n";
    disk.create("week1.txt", week1.as_bytes()).unwrap();
    disk.create("rules.txt", b"if late then 50 else 0\n").unwrap();
    disk.link("week1.txt", "latest.txt").unwrap();
    for (name, ino, size) in disk.list() {
        println!("{} inode {} {} bytes", name, ino, size);
    }
    println!("-- latest.txt --");
    print!("{}", String::from_utf8(disk.read("latest.txt").unwrap()).unwrap());
    println!("blocks used: {} of {}", disk.blocks[0][5], NBLOCKS);
}
```

Hold the whole machine in your mind for a moment: a sign, a register, a board and some numbered shelves, a kilobyte in all, and from them, named files of any length, two names for one thing, and a design that can be made safe against a power cut by nothing more than doing its steps in the right order. Every phone, laptop and server you will ever touch rests on this same arrangement, refined over fifty years but never replaced. The name you give a file is only a word on a board. Underneath it, patient and numbered, are the shelves, and that separation of the name from the thing named is one of the quiet great ideas of our craft.

### Letter 35: On the Write-Ahead Log and the Power Cut

Dear Reader,

Every builder in Kenya knows the moment. You are in the middle of something, the fan slows, the screen goes black, the room goes quiet, and somewhere down the road a transformer has given up for the evening. Kenya Power will restore it, in an hour or in the morning. The question that matters to a programmer is not when the power comes back but *what state the disk is in when it does.* Suppose Achieng's phone was writing the chama's records when its battery died, or Kamau's laptop was saving the books on mains power with no battery at all. A 16-byte record was half written. What does the program find in the morning, and what should it believe?

Until now, every program in this book has quietly assumed that a write either happens or does not. Letter 33's `load` even said so in code: a record cut short at the end of the file was treated as the end, without a word. That assumption is false, and this letter replaces it with one of the most important ideas in all of systems programming. Databases, file systems and message queues stand on it. It is called the **write-ahead log**, and it fits in sixty lines.

**What the machine actually does with a write.** When a program calls `write`, the kernel copies the bytes into its own memory, the page cache, and returns at once. The bytes are not on the storage yet. The kernel writes them out later, when it chooses, in pieces of its choosing, and the storage device may hold them in a cache of its own before they are truly kept. If the power fails in between, any of these can be true in the morning: the write never happened; part of it happened, a prefix of the bytes and then nothing; or the file grew in length but the new region holds zeros or old bytes instead of what you wrote. What you can never assume, after a power cut, is that the last thing you wrote is whole.

To *force* the bytes down, a program asks the kernel to synchronise the file. The kernel then writes out everything it holds for that file and asks the device to keep it, and only returns when that is done. The call is slow, because it waits for the storage, and it is the only honest way to say "this is now kept":

```c
/* C: write, then force it down */
if (write(fd, rec, 24) != 24 || fdatasync(fd) != 0) { /* not recorded */ }
```

```go
// Go
if _, err := f.Write(rec); err != nil { return err }
if err := f.Sync(); err != nil { return err }
```

```rust
// Rust: sync_data forces the contents; sync_all forces the contents and the metadata too
use std::fs::File;
use std::io::{self, Write};

fn append_durably(log: &mut File, rec: &[u8]) -> io::Result<()> {
    log.write_all(rec)?;   // into the kernel's page cache
    log.sync_data()?;      // and onto the storage itself, before anyone is told "done"
    Ok(())
}
```

**The idea.** A write-ahead log rests on two rules, and both are in its name.

*Write*: all changes go into one file, only ever by appending to its end. Nothing in the middle of the log is ever rewritten. If something is torn by a power cut, it can only be the last record, because it is the only one that was being written.

*Ahead*: a change is written to the log, and synchronised, *before* it is acted upon or announced. The books in memory, the reply to Kamau, the next step of anything: all come after the log holds the record. So the order of recording an entry is: check it against the treasurer's rules (the engine of Letter 21 refuses what is wrong, as Letter 26's `record` arranged); append it to the log and sync; apply it to the books in memory; and only then say "OK". If the power fails before the sync completes, nobody was told the entry was recorded, so nobody is misled when, in the morning, it is not there. If it fails after, the entry is in the log, and the morning will find it.

In the morning, the program rebuilds its state by **replaying** the log from the beginning: reading each record and applying it to a fresh engine, exactly as Letter 26's `load` replayed a store. The only new problem is the torn tail. Replay must recognise where the trustworthy records end, keep everything before that point, and cut off the rest.

**The format.** To recognise a torn record, each record carries two things before its contents: its length, and a checksum of its contents. This is the chama's log format, and Letter 48 will build on exactly this:

```text
one log record = 8-byte header + payload

offset  0         4         8                      8 + len
        | len u32 | sum u32 | payload (len bytes)   |
          little-endian       the 16-byte record of Letter 12, so len = 16 and a log record is 24 bytes

sum      = FNV-1a 32-bit hash of the payload bytes
sequence = a record's position in the log, counting from 1 (not stored: the log has no gaps)
```

The checksum is FNV-1a, a hash of a few lines that you will see below: start from a fixed number, and for each byte, mix the byte in with exclusive-or and multiply by a fixed prime. It is not a cryptographic hash and it is not the strongest error check there is; production logs usually use a CRC, which is better at catching the burst errors storage hardware produces. But it is simple enough to write from memory, it changes completely when any bit of the payload changes, and it is plenty to tell a whole record from a torn one. Notice one gift of this design: if a power cut leaves the tail full of zeros, the header reads as length 0 with checksum 0, and the FNV-1a hash of nothing is not zero, so replay rejects it.

**Replay, precisely.** Walk the log from the start. At each position: if fewer than eight bytes remain, the header was torn, stop. Read the length; if the payload would run past the end of the log, the payload was torn, stop. Compute the checksum of the payload; if it differs from the stored one, the record is damaged, stop. Otherwise the record is good: keep it and move past it. The position where you stopped is the length of the *valid prefix*, and everything after it is the torn tail.

```rust
use std::io::{self, Write};

fn fnv1a(bytes: &[u8]) -> u32 {
    let mut h: u32 = 0x811c_9dc5;                  // the FNV offset basis
    for &b in bytes {
        h ^= b as u32;
        h = h.wrapping_mul(0x0100_0193);           // the FNV prime, 16777619
    }
    h
}

/// Append one record: length, checksum, payload, in a single write.
fn wal_append<W: Write>(w: &mut W, payload: &[u8]) -> io::Result<()> {
    let mut rec = Vec::with_capacity(8 + payload.len());
    rec.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    rec.extend_from_slice(&fnv1a(payload).to_le_bytes());
    rec.extend_from_slice(payload);
    w.write_all(&rec)
}

/// Every whole record's payload, in order, and the length of the valid prefix.
fn wal_replay(log: &[u8]) -> (Vec<&[u8]>, usize) {
    let mut records = Vec::new();
    let mut pos = 0;
    while log.len() - pos >= 8 {
        let len = u32::from_le_bytes([log[pos], log[pos + 1], log[pos + 2], log[pos + 3]]) as usize;
        let sum = u32::from_le_bytes([log[pos + 4], log[pos + 5], log[pos + 6], log[pos + 7]]);
        let start = pos + 8;
        if len > log.len() - start {
            break;                                 // the payload was torn
        }
        let payload = &log[start..start + len];
        if fnv1a(payload) != sum {
            break;                                 // damaged: trust nothing from here on
        }
        records.push(payload);
        pos = start + len;
    }
    (records, pos)
}

fn main() -> io::Result<()> {
    let mut log: Vec<u8> = Vec::new();
    for id in 1..=3u8 {
        let mut rec = [0u8; 16];                   // a Letter 12 record: week 1, member id, contrib, 1000
        rec[0] = 1;
        rec[2] = id;
        rec[4..8].copy_from_slice(&1000u32.to_le_bytes());
        wal_append(&mut log, &rec)?;
    }
    println!("whole log: {:?}", wal_replay(&log).1);
    log.truncate(log.len() - 5);                   // the power fails 19 bytes into the last record
    let (recs, valid) = wal_replay(&log);
    println!("after the cut: {} records, valid prefix {} of {} bytes", recs.len(), valid, log.len());
    log.truncate(valid);                           // recovery: cut the torn tail away
    println!("recovered log: {} bytes", log.len());
    Ok(())
}
```

```text
whole log: 72
after the cut: 2 records, valid prefix 48 of 67 bytes
recovered log: 48 bytes
```

Notice that `wal_replay` returns `&[u8]` slices into the log, not copies: the zero-copy habit of Letter 29, and the lifetime rule that comes with it, since the payloads borrow from `log`. Notice too the careful arithmetic: `len > log.len() - start` cannot overflow, while the more obvious `start + len > log.len()` can, if a damaged header holds a huge length. A replay routine reads bytes that may be garbage; it must treat every number in them as an accusation, not a fact.

**Why you must cut the tail.** The `truncate(valid)` in that program is not tidiness. It is essential. Suppose you replay, find the torn record, and then carry on appending new entries after it, leaving the torn bytes in place. Tomorrow's replay will stop at the torn record *in the middle of the log*, and every entry written after it, a whole day of the chama's business, will be silently ignored for ever. On a real file the recovery step is `file.set_len(valid as u64)` followed by `sync_all`, before the first new append. Recovery is: replay, truncate to the valid prefix, sync, and only then open for business.

**Why this order makes the system correct.** Consider every moment the power can fail while recording one entry, and you will find that each leaves the system in a state it can recover from. Before the append: the entry was never recorded and never announced; Kamau sees no "OK" and enters it again in the morning. During the append: the tail is torn; replay cuts it off; same as before. After the sync but before the reply: the entry is in the log; replay applies it; in the morning it is in the books, and when Kamau tries to enter it again, the engine can tell him so. There is no moment where the books in the morning disagree with what anyone was told. That is what "durable" means, and it was bought with an append-only file, eight bytes of header, and the discipline of order.

**The isomorphism.** Kamau keeps the chama's paper ledger by a rule he learned from an older treasurer, and the rule is a write-ahead log. Before any money changes hands at a meeting, he writes the line in the book: the week, the name, the kind, the amount. Only when the line is written does Achieng count the notes into the box. And when the line is complete, and the money counted, he writes his initials at the end of it. Now the lights go out at Kamukunji in the middle of an evening's entries, and the meeting breaks up in the dark. In the morning Kamau opens the book and reads it from the top. Every line with his initials at its end is a line he finished: the money moved as written. The last line is half written, "4 Mutua contr", and has no initials. He does not guess how it was meant to end. He draws a line through it, and the meeting will enter it again properly. The book is the log, written only at its end. Writing the line *before* the money moves is "ahead". His initials are the checksum: the mark that can only be made once the line is whole. Reading from the top and stopping at the first line without initials is replay. Striking out the half line before writing anything new beneath it is the truncation of the torn tail; if he wrote below an unstruck half line, the next reader would not know where the trustworthy part ended. And the count of the money in the box, checked against the book in the morning, is the in-memory state rebuilt from the log: it is the book, not anyone's memory of the evening, that says what the box should hold.

**The practitioner's secret.** Sometimes you must replace a file whole rather than append to it: a snapshot of the chama's books after the log grows long, so that replay can start from the snapshot instead of from week 1. Never overwrite the old file in place; a power cut halfway leaves you with neither the old version nor the new. Instead: write the new contents to a temporary file in the same directory, `sync_all` it, then `std::fs::rename` it over the old name. On POSIX systems a rename within one file system is atomic: after a crash, the name refers either to the complete old file or to the complete new one, never to a mixture. Then, for full durability, open the directory itself and sync it, because the rename is a change to the directory, and the directory is a file too, as Letter 34 showed. And when syncing after every record is too slow, measure before you despair (Law VI), and then batch: gather the entries that arrive within a few milliseconds, append them all, sync once, and reply to all of them. Databases call this group commit, and it keeps the guarantee while paying for the slow sync once per batch instead of once per entry.

**Your turn.**

```rust-exercise
//! task: The lights went out at Kamukunji while Achieng's phone was logging the week-one entries of the Kamukunji Smiths' Chama: twelve contributions and Otieno's fine were logged, and the power failed in the middle of Achieng's payout record. The replay below trusts every length it reads, so it panics on the torn record, and it never checks a checksum, so it would also believe a damaged record. Make it stop at the first record that is incomplete or whose checksum does not match, and return the records before it and the length of the valid prefix. Then the program reports what was recovered, rebuilds the cash in hand, and tests a log with one flipped bit.
//! expect: log: 14 records, 336 bytes
//! expect: power cut: 13 records recovered, 312 good bytes, 10 torn bytes cut off
//! expect: in hand: KSh 12050, payouts made: 0
//! expect: bit flipped in record 5: 4 records recovered
//! hint: In the loop, after reading `len` and `sum`, `break` if `len > log.len() - start` (the payload was torn), and `break` if `fnv1a(payload) != sum` (it is damaged). Return `(records, pos)`, where `pos` only moves past records that passed both checks.
use std::io::{self, Write};

fn fnv1a(bytes: &[u8]) -> u32 {
    let mut h: u32 = 0x811c_9dc5;
    for &b in bytes {
        h ^= b as u32;
        h = h.wrapping_mul(0x0100_0193);
    }
    h
}

fn wal_append<W: Write>(w: &mut W, payload: &[u8]) -> io::Result<()> {
    let mut rec = Vec::with_capacity(8 + payload.len());
    rec.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    rec.extend_from_slice(&fnv1a(payload).to_le_bytes());
    rec.extend_from_slice(payload);
    w.write_all(&rec)
}

fn wal_replay(log: &[u8]) -> (Vec<&[u8]>, usize) {
    let mut records = Vec::new();
    let mut pos = 0;
    while log.len() - pos >= 8 {
        let len = u32::from_le_bytes([log[pos], log[pos + 1], log[pos + 2], log[pos + 3]]) as usize;
        let start = pos + 8;
        let payload = &log[start..start + len];
        records.push(payload);
        pos = start + len;
    }
    (records, pos)
}

// Letter 12's record, the payload of every log record
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }
const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

/// week, member id, kind code (0 contrib, 1 payout, 2 fine), amount; time left at 0
fn record(week: u16, member: u8, kind: u8, amount: u32) -> [u8; RECORD_LEN] {
    encode(&Record { week, member, kind, amount, time: 0 })
}

fn main() -> io::Result<()> {
    let mut log: Vec<u8> = Vec::new();
    for id in 1..=12u8 {
        wal_append(&mut log, &record(1, id, 0, 1000))?;   // contrib
    }
    wal_append(&mut log, &record(1, 3, 2, 50))?;          // Otieno's fine
    wal_append(&mut log, &record(1, 1, 1, 12000))?;       // Achieng's payout
    println!("log: {} records, {} bytes", wal_replay(&log).0.len(), log.len());

    let mut cut = log.clone();
    cut.truncate(log.len() - 14);                         // the power fails 10 bytes into the payout
    let (recs, valid) = wal_replay(&cut);
    println!("power cut: {} records recovered, {} good bytes, {} torn bytes cut off",
             recs.len(), valid, cut.len() - valid);
    let (mut in_hand, mut payouts) = (0u64, 0);
    for p in &recs {
        let r = decode((*p).try_into().unwrap());
        let amount = r.amount as u64;
        match r.kind {
            0 | 2 | 4 => in_hand += amount,               // contrib, fine, repay
            _ => { in_hand -= amount; payouts += 1; }     // payout, loan
        }
    }
    println!("in hand: KSh {}, payouts made: {}", in_hand, payouts);

    let mut damaged = log.clone();
    damaged[4 * 24 + 8 + 4] ^= 0b0000_0100;              // one bit of record 5's amount
    println!("bit flipped in record 5: {} records recovered", wal_replay(&damaged).0.len());
    Ok(())
}
```

```rust-solution
use std::io::{self, Write};

fn fnv1a(bytes: &[u8]) -> u32 {
    let mut h: u32 = 0x811c_9dc5;
    for &b in bytes {
        h ^= b as u32;
        h = h.wrapping_mul(0x0100_0193);
    }
    h
}

fn wal_append<W: Write>(w: &mut W, payload: &[u8]) -> io::Result<()> {
    let mut rec = Vec::with_capacity(8 + payload.len());
    rec.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    rec.extend_from_slice(&fnv1a(payload).to_le_bytes());
    rec.extend_from_slice(payload);
    w.write_all(&rec)
}

fn wal_replay(log: &[u8]) -> (Vec<&[u8]>, usize) {
    let mut records = Vec::new();
    let mut pos = 0;
    while log.len() - pos >= 8 {
        let len = u32::from_le_bytes([log[pos], log[pos + 1], log[pos + 2], log[pos + 3]]) as usize;
        let sum = u32::from_le_bytes([log[pos + 4], log[pos + 5], log[pos + 6], log[pos + 7]]);
        let start = pos + 8;
        if len > log.len() - start {
            break;
        }
        let payload = &log[start..start + len];
        if fnv1a(payload) != sum {
            break;
        }
        records.push(payload);
        pos = start + len;
    }
    (records, pos)
}

// Letter 12's record, the payload of every log record
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }
const RECORD_LEN: usize = 16;

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

/// week, member id, kind code (0 contrib, 1 payout, 2 fine), amount; time left at 0
fn record(week: u16, member: u8, kind: u8, amount: u32) -> [u8; RECORD_LEN] {
    encode(&Record { week, member, kind, amount, time: 0 })
}

fn main() -> io::Result<()> {
    let mut log: Vec<u8> = Vec::new();
    for id in 1..=12u8 {
        wal_append(&mut log, &record(1, id, 0, 1000))?;   // contrib
    }
    wal_append(&mut log, &record(1, 3, 2, 50))?;          // Otieno's fine
    wal_append(&mut log, &record(1, 1, 1, 12000))?;       // Achieng's payout
    println!("log: {} records, {} bytes", wal_replay(&log).0.len(), log.len());

    let mut cut = log.clone();
    cut.truncate(log.len() - 14);                         // the power fails 10 bytes into the payout
    let (recs, valid) = wal_replay(&cut);
    println!("power cut: {} records recovered, {} good bytes, {} torn bytes cut off",
             recs.len(), valid, cut.len() - valid);
    let (mut in_hand, mut payouts) = (0u64, 0);
    for p in &recs {
        let r = decode((*p).try_into().unwrap());
        let amount = r.amount as u64;
        match r.kind {
            0 | 2 | 4 => in_hand += amount,               // contrib, fine, repay
            _ => { in_hand -= amount; payouts += 1; }     // payout, loan
        }
    }
    println!("in hand: KSh {}, payouts made: {}", in_hand, payouts);

    let mut damaged = log.clone();
    damaged[4 * 24 + 8 + 4] ^= 0b0000_0100;              // one bit of record 5's amount
    println!("bit flipped in record 5: {} records recovered", wal_replay(&damaged).0.len());
    Ok(())
}
```

There is something almost moral in this design. It does not prevent the power from failing; nothing can. It does not try to be clever about guessing what a half-written record meant. It simply arranges, by the order of its steps and one small mark at the end of each record, that whatever happens, the truth can be recovered in the morning, and that nobody was ever told something the morning will contradict. Kamau's initials at the end of a line and four bytes of checksum after a length are the same humility: I will not claim what I have not finished. Systems that hold the savings of millions rest on exactly this, and you have now built it with your own hands.

---

## Part VII: Concurrency and the Network

### Letter 36: On Threads and the Many Smiths

Dear Reader,

Every program in this book so far has done one thing at a time. It read a line, then the next; it applied an entry, then the next; it wrote a record, then the next. The machine it ran on almost certainly did not have to work that way. The processor in a laptop, and in most phones sold today, has several cores, several complete engines for running instructions, and a program that does one thing at a time uses one of them while the rest sit idle. There are two reasons to want more. The first is *work*: Kamau's year-end audit, replaying years of the chama's log and checking every week against the rules, is a pile of independent pieces that could be done side by side. The second is *waiting*: the ledger server of Letter 39 will spend most of its life waiting for members' phones to send the next line, and while it waits for Achieng it should not keep Kamau waiting too. This Part, the last before the language inside the language, is about doing many things at once, safely. It begins with the oldest tool for it: the thread.

**What the machine does.** A **thread** is a path of execution through a program: its own instruction pointer, its own registers, and its own stack, Letter 13's bench, for its own function calls. What a thread does *not* have of its own is memory in general. All the threads of one process share the same heap, the same globals, the same open files. The kernel keeps a list of every runnable thread on the machine and decides, many times a second, which runs on which core, stopping one in the middle of whatever it was doing to let another run. That last fact is the source of every difficulty: a thread can be paused between any two instructions, and another thread can run in that gap and look at, or change, the same memory.

Starting a thread is a request to the kernel: allocate a stack (Rust's standard library asks for 2 MiB for each thread it spawns, unless you say otherwise), create the thread's record, and schedule it. That costs far more than a function call, so threads are for pieces of work worth that cost, not for each line of a ledger.

**The danger, in C.** Here are four threads, each adding one to a shared total a million times, so the answer should be four million:

```c
#include <pthread.h>
#include <stdio.h>

static long total = 0;

static void *count_lines(void *arg) {
    (void)arg;
    for (int i = 0; i < 1000000; i++)
        total += 1;                 /* load, add, store: three steps, not one */
    return NULL;
}

int main(void) {
    pthread_t t[4];
    for (int i = 0; i < 4; i++)
        pthread_create(&t[i], NULL, count_lines, NULL);
    for (int i = 0; i < 4; i++)
        pthread_join(t[i], NULL);
    printf("%ld\n", total);         /* 4000000 is what we meant */
    return 0;
}
```

On my machine, compiled without optimisation, three runs printed 1103649, 1072579 and 1073995. Not one was right, and no two agreed. `total += 1` is three steps for the processor, load the value, add one, store it back, and when two threads interleave those steps, both load the same old value, both add one, both store, and one of the additions vanishes. This is a **data race**: two threads touching the same memory at once, at least one of them writing, with nothing to order them. In C it is not merely a wrong answer; the language standard calls it undefined behaviour, which means the compiler may assume it never happens and produce code that fails in stranger ways still. And notice that C compiled this program without a murmur.

Go makes threads cheap. A goroutine, started with `go f()`, is a function run concurrently by Go's own scheduler, which multiplexes many goroutines onto a few OS threads and gives each a small stack that grows as needed; you can start thousands. But Go shares C's view of memory: two goroutines can still race on a shared variable, and the compiler will not stop them. Go's answer is a tool, `go run -race`, which detects races while a program runs, and a culture: give each goroutine its own piece of the answer to write.

```go
counts := make([]int, 2)
var wg sync.WaitGroup
for i := 0; i < 2; i++ {
	wg.Add(1)
	go func(i int) {
		defer wg.Done()
		counts[i] = len(lines[i*2 : i*2+2]) // each goroutine writes only its own slot
	}(i)
}
wg.Wait()
```

That is correct, by discipline. Rust's claim is stronger, and it is one of the reasons the language exists: in safe Rust, a data race does not compile.

**Threads in Rust.** `std::thread::spawn` takes a closure and runs it on a new OS thread, one Rust thread for one kernel thread, and returns a `JoinHandle`. Calling `join()` on the handle waits for the thread to finish and gives back the value its closure returned, or an `Err` if the thread panicked. There is one condition on the closure, and it is the whole story: it must be `'static`, owning everything it uses or using only things that live for ever, because a spawned thread may outlive the function that spawned it, and nothing it borrowed from that function's stack would still be there. So this does not compile:

```rust
// Does not compile, and should not.
use std::thread;

fn main() {
    let lines = vec!["1 Achieng contrib 1000", "1 Kamau contrib 1000"];
    let h = thread::spawn(|| lines.len());   // borrows `lines`; the thread might outlive it
    println!("{}", h.join().unwrap());
}
```

The compiler says that the closure may outlive the current function, but it borrows `lines`, and suggests `move` to give the thread ownership. That is one fix: move the data in. But often you want several threads to read pieces of the same data, and moving it into one would leave none for the others. For that, Rust has **scoped threads**, `std::thread::scope`, stable since Rust 1.63. Every thread spawned inside a scope is joined, automatically, before the scope ends, so the compiler knows they cannot outlive anything borrowed from outside it, and they may borrow freely.

Now let us try to write the C program's mistake in Rust, inside a scope where borrowing is allowed:

```rust
// Does not compile, and should not.
use std::thread;

fn main() {
    let lines = vec!["1 Achieng contrib 1000", "1 Kamau contrib 1000"];
    let mut total = 0;
    thread::scope(|s| {
        s.spawn(|| total += lines[0].len());
        s.spawn(|| total += lines[1].len());
    });
    println!("{}", total);
}
```

```text
error[E0499]: cannot borrow `total` as mutable more than once at a time
   --> src/main.rs:9:17
    |
  7 |     thread::scope(|s| {
    |                    - has type `&'1 Scope<'1, '_>`
  8 |         s.spawn(|| total += lines[0].len());
    |         -----------------------------------
    |         |       |  |
    |         |       |  first borrow occurs due to use of `total` in closure
    |         |       first mutable borrow occurs here
    |         argument requires that `total` is borrowed for `'1`
  9 |         s.spawn(|| total += lines[1].len());
    |                 ^^ ----- second borrow occurs due to use of `total` in closure
    |                 |
    |                 second mutable borrow occurs here
```

(I have left off the error's closing note, which points into the standard library's own definition of `spawn`.) Read it and recognise an old friend. This is Letter 16's rule, many readers or one writer, and it is the same rule here that it was there. Both threads may read `lines`, because shared borrows may be many. Only one may hold `&mut total`, because a mutable borrow must be unique. The data race of the C program is *exactly* two simultaneous mutable borrows, and the borrow checker was already refusing those before threads existed. Rust did not need a special rule for threads. It needed the rule it already had, applied honestly across them.

**Send and Sync, in a paragraph.** How does the compiler know which types may cross between threads at all? Through two marker traits that have no methods. A type is `Send` if it is safe to *move* it to another thread; it is `Sync` if it is safe for several threads to hold `&` references to it at once (precisely: `T` is `Sync` when `&T` is `Send`). The compiler works them out automatically from a type's fields: a struct of `Send` fields is `Send`. Nearly everything is both. The famous exception is `Rc`, the reference-counted pointer, whose count is updated with ordinary, non-atomic additions, exactly the `total += 1` of the C program; two threads cloning the same `Rc` would race on its count, so `Rc` is neither `Send` nor `Sync`, and `thread::spawn` demands `Send`. Try to move one into a thread and the compiler says, in so many words, `` `Rc<Vec<&str>>` cannot be sent between threads safely ``. Its thread-safe twin, `Arc`, updates its count with atomic instructions, and Letter 38 will use it.

**The build.** The year-end audit, then: split the ledger's lines into four chunks, give each chunk to a thread, let each thread count its lines and total the money in and out, and add up the four answers. Each thread borrows its own chunk, a `&[&str]` slice of the shared vector of lines, and *returns* its answer instead of writing into anything shared. That is the pattern to reach for first. Rob Pike's proverb for it, "Don't communicate by sharing memory, share memory by communicating", will be the theme of the next letter; here the communication is as simple as it can be: a return value, handed back through `join`.

**The isomorphism.** A school writes to the Kamukunji row ordering jikos for its kitchen, more than one smith could make by the date. Achieng, who makes jikos and is the treasurer besides, does not ask four smiths to work on one pile of sheet metal with four pairs of shears; they would cut across each other's lines and spoil the sheets. She divides the work: each smith gets his own stack of flattened drum sheet, counted out, and makes his share at his own bench. The drawing of the jiko, with its measurements, is pinned on the wall of the shed where all four can look at it as often as they like, because looking does not change it. Nobody is allowed to alter the drawing while the others are working from it. And at the end of the day Achieng stands at the door of the shed and does not lock it until every smith has come back and set his finished jikos down, so that she can count the four piles into one. That is a scoped thread, part for part. Each smith's own stack is a chunk, borrowed by one thread alone, which is why it can be cut freely. The drawing on the wall is a shared `&` borrow, readable by all, which is what `Sync` permits. The rule that nobody alters the drawing while others work from it is the borrow checker's "many readers or one writer". Achieng waiting at the door is the end of `thread::scope`, joining every thread before the borrowed things can go away; and a smith who wanted to carry a borrowed tool home overnight, past closing time, is a thread spawned with a borrow it cannot keep, which `thread::spawn` refuses. The C program is four smiths sharing one tally slate, each reading the number, adding his jikos in his head, and writing his sum over the others'.

**The practitioner's secret.** Match the number of threads to the machine, not to the work. `std::thread::available_parallelism()` tells you how many threads the program can usefully run at once (usually the number of cores it may use), and the right shape for a big job is that many threads, each taking a large chunk, not one thread per line or per entry, whose start-up costs would swamp the work. Then measure, as Law VI insists: for the 54 lines of this letter's exercise, four threads are certainly *slower* than one simple loop, because starting a thread costs more than adding fifty numbers. Threads pay when each one's share of the work is large. And when something goes wrong in a program with many threads, you will want to know which is which: `std::thread::Builder::new().name("audit-1".into()).spawn(...)` gives a thread a name that appears in panic messages and in debuggers.

**Your turn.**

```rust-exercise
//! task: For the year-end audit, Achieng splits the Kamukunji Smiths' Chama ledger for the first four weeks into four chunks and gives one to each of four smiths, Otieno, Njeri, Mutua and Wekesa, each counting on a thread of his or her own. The program uses `thread::spawn`, whose threads may outlive the ledger they borrow, so it does not compile. Use scoped threads, so each thread may borrow its chunk; collect the four answers in order, and print each smith's count and the totals.
//! expect: Otieno counted 14 lines: KSh 13000 in, KSh 12000 out
//! expect: Njeri counted 14 lines: KSh 12050 in, KSh 12000 out
//! expect: Mutua counted 14 lines: KSh 13000 in, KSh 12000 out
//! expect: Wekesa counted 12 lines: KSh 10050 in, KSh 12000 out
//! expect: all four: 54 lines, KSh 48100 in, KSh 48000 out
//! hint: Wrap the spawning and the joining in `thread::scope(|s| { ... })` and call `s.spawn(move || tally(chunk))` instead of `thread::spawn`. The scope's closure can return the collected results.
use std::thread;

const MEMBERS: [(&str, &str); 12] = [   // Letter 19: (name, trade)
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

/// One smith's share of the audit: (lines, money in, money out).
fn tally(lines: &[&str]) -> (usize, u64, u64) {
    let (mut money_in, mut money_out) = (0, 0);
    for line in lines {
        let f: Vec<&str> = line.split_whitespace().collect();
        let amount: u64 = f[3].parse().unwrap();
        match f[2] {
            "contrib" | "fine" | "repay" => money_in += amount,
            _ => money_out += amount,
        }
    }
    (lines.len(), money_in, money_out)
}

fn main() {
    let mut ledger = String::new();
    for week in 1..=4usize {
        for (name, _trade) in MEMBERS {
            ledger += &format!("{} {} contrib 1000\n", week, name);
        }
        if week == 2 {
            ledger += "2 Otieno fine 50\n";
        }
        if week == 4 {
            ledger += "4 Chebet fine 50\n";
        }
        ledger += &format!("{} {} payout 12000\n", week, name_of(((week - 1) % 12 + 1) as u8));
    }
    let lines: Vec<&str> = ledger.lines().collect();
    let size = (lines.len() + 3) / 4;
    let smiths = ["Otieno", "Njeri", "Mutua", "Wekesa"];

    let handles: Vec<_> = lines.chunks(size).map(|chunk| thread::spawn(move || tally(chunk))).collect();
    let results: Vec<(usize, u64, u64)> = handles.into_iter().map(|h| h.join().unwrap()).collect();

    let (mut n, mut money_in, mut money_out) = (0, 0, 0);
    for (smith, (lines, i, o)) in smiths.iter().zip(&results) {
        println!("{} counted {} lines: KSh {} in, KSh {} out", smith, lines, i, o);
        n += lines;
        money_in += i;
        money_out += o;
    }
    println!("all four: {} lines, KSh {} in, KSh {} out", n, money_in, money_out);
}
```

```rust-solution
use std::thread;

const MEMBERS: [(&str, &str); 12] = [   // Letter 19: (name, trade)
    ("Achieng", "jikos"), ("Kamau", "sufurias"), ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"), ("Mutua", "wheelbarrows"), ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"), ("Kiprono", "water tanks"), ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"), ("Nyambura", "frying pans"), ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str { MEMBERS[(id - 1) as usize].0 }

/// One smith's share of the audit: (lines, money in, money out).
fn tally(lines: &[&str]) -> (usize, u64, u64) {
    let (mut money_in, mut money_out) = (0, 0);
    for line in lines {
        let f: Vec<&str> = line.split_whitespace().collect();
        let amount: u64 = f[3].parse().unwrap();
        match f[2] {
            "contrib" | "fine" | "repay" => money_in += amount,
            _ => money_out += amount,
        }
    }
    (lines.len(), money_in, money_out)
}

fn main() {
    let mut ledger = String::new();
    for week in 1..=4usize {
        for (name, _trade) in MEMBERS {
            ledger += &format!("{} {} contrib 1000\n", week, name);
        }
        if week == 2 {
            ledger += "2 Otieno fine 50\n";
        }
        if week == 4 {
            ledger += "4 Chebet fine 50\n";
        }
        ledger += &format!("{} {} payout 12000\n", week, name_of(((week - 1) % 12 + 1) as u8));
    }
    let lines: Vec<&str> = ledger.lines().collect();
    let size = (lines.len() + 3) / 4;
    let smiths = ["Otieno", "Njeri", "Mutua", "Wekesa"];

    let results: Vec<(usize, u64, u64)> = thread::scope(|s| {
        let handles: Vec<_> = lines.chunks(size).map(|chunk| s.spawn(move || tally(chunk))).collect();
        handles.into_iter().map(|h| h.join().unwrap()).collect()
    });

    let (mut n, mut money_in, mut money_out) = (0, 0, 0);
    for (smith, (lines, i, o)) in smiths.iter().zip(&results) {
        println!("{} counted {} lines: KSh {} in, KSh {} out", smith, lines, i, o);
        n += lines;
        money_in += i;
        money_out += o;
    }
    println!("all four: {} lines, KSh {} in, KSh {} out", n, money_in, money_out);
}
```

The four smiths in that program never spoke to one another. Each took a piece of a shared ledger, which none of them could change, did his work at his own bench, and handed back his own answer, and the program that collected the answers could not have been written to race even by a careless hand, because the compiler would not accept it. Think how strange that is. For fifty years, the hardest bugs in systems programming have been the ones that appear one run in a thousand, on one machine, under load, and vanish when you look. Rust took the oldest rule of this book, that a thing may have many readers or one writer, and found that it was already the law that makes threads safe. The rule for a chisel lent across a bench turned out to be the rule for the cores of a processor. That the same small truth should govern both is, to me, one of the quiet wonders of the craft.

### Letter 37: On Channels and the Job Board

Dear Reader,

In the last letter four smiths worked at once, each on a chunk of the ledger, and when they were done we joined them and added up what they had found. That is the simplest shape of concurrency: split the work before anyone starts, wait until everyone stops. It is also the rarest shape in real life. In real life the work does not arrive all at once. Orders come in through the day; one job takes a minute and the next takes an hour; a smith who finishes early should not sit idle while another is buried. The question of this letter is how threads hand work to one another, and results back, while the work is still arriving.

Walk to the head of a Kamukunji row in the morning and you will often find the answer nailed to a post: a board where orders are written or pinned. "Twenty sufurias, size 10, for a school kitchen in Machakos." "Six window grilles, Eastleigh, by Friday." A smith who has finished his last job walks to the board, takes the next slip, and goes back to his bench. Nobody assigns the work; the board holds it, and whoever is free takes it. When a job is done, the finished pieces go to one place, the table at the end of the row where Achieng, the chama's treasurer, checks them against the order and collects the money. Work flows in through one channel and results flow out through another. That is exactly the machine we shall build.

**What problem a channel solves.** Two threads that must exchange data have two choices. They can share a piece of memory and take turns touching it, which is the subject of the next letter. Or one can *send* the data to the other, giving it up, so that at any moment exactly one thread holds it. Rob Pike put the preference into a proverb for Go, and it applies to Rust word for word: "Don't communicate by sharing memory, share memory by communicating." The value travels; ownership travels with it; nobody else can touch it on the way.

**What the machine does.** A channel is not magic. Underneath, it is a queue in memory, a little bookkeeping to make pushing and popping safe from several threads, and a way to put a waiting thread to sleep and wake it when something arrives. In C you build this yourself, and every systems programmer has, at least once, written the loop below: a mutex, a condition variable, and a ring buffer.

```c
pthread_mutex_lock(&q->lock);
while (q->len == 0)
    pthread_cond_wait(&q->nonempty, &q->lock);   /* sleep until a producer signals */
job = q->items[q->head];
q->head = (q->head + 1) % CAP;
q->len--;
pthread_mutex_unlock(&q->lock);
```

Every line of that is a chance to be wrong: forget the `while` and use `if`, and a spurious wakeup takes a job from an empty queue; forget to unlock on an early return, and the whole program freezes. Go builds the queue into the language. `make(chan Job)` gives you one, `jobs <- j` sends, `j := <-jobs` receives, `close(jobs)` says no more are coming, and `for j := range jobs` drains it. Rust puts it in the standard library, in `std::sync::mpsc`. The letters stand for *multiple producer, single consumer*: many threads may hold a `Sender`, exactly one holds the `Receiver`.

```text
   Sender (clone) ──┐
   Sender (clone) ──┼──►  [ queue in memory ]  ──►  Receiver
   Sender (clone) ──┘        a sleeping receiver is woken when a value arrives
```

`mpsc::channel()` gives you an unbounded queue: senders never wait. `mpsc::sync_channel(n)` gives you one that holds at most `n` values, and a sender who finds it full waits, which is how you stop a fast producer from burying a slow consumer. (Go's unbuffered channel is `sync_channel(0)`: every hand-over is a meeting.) Sending *moves* the value into the queue. After `tx.send(job)`, the variable `job` is gone from your scope, and the compiler will refuse any later use of it, so the old C bug of a producer scribbling on a buffer the consumer is still reading cannot be written.

How does the receiver know the work is over? Not by a special value, but by ownership. When the last `Sender` is dropped, the channel is closed; `recv()` then returns `Err`, and a `for` loop over `rx.iter()` simply ends. The end of the work is announced by the death of the last pen that could write to the board.

**The build: a job board for the chama.** Kamau keeps the paper ledger book, and at month end he wants each page totalled. Here is a small worker pool: one board of jobs, three smiths taking slips from it, one tray of results.

```rust
use std::sync::mpsc;
use std::sync::{Arc, Mutex};
use std::thread;

struct Job {
    page: u32,
    text: String,
}

fn total(text: &str) -> u64 {
    text.lines()
        .filter_map(|l| l.split_whitespace().nth(3))
        .filter_map(|a| a.parse::<u64>().ok())
        .sum()
}

fn main() {
    let (job_tx, job_rx) = mpsc::channel::<Job>();
    let (done_tx, done_rx) = mpsc::channel::<(u32, u64)>();
    let board = Arc::new(Mutex::new(job_rx)); // one board, many smiths reading it

    let mut smiths = Vec::new();
    for _ in 0..3 {
        let board = Arc::clone(&board);
        let done = done_tx.clone();
        smiths.push(thread::spawn(move || loop {
            let job = board.lock().unwrap().recv(); // take the next slip
            match job {
                Ok(job) => done.send((job.page, total(&job.text))).unwrap(),
                Err(_) => break, // board closed: go home
            }
        }));
    }
    drop(done_tx); // main keeps no pen for the results tray

    let pages = ["1 Achieng contrib 1000\n1 Kamau contrib 1000",
                 "1 Otieno contrib 1000\n1 Njeri contrib 1000",
                 "2 Otieno fine 50"];
    for (i, text) in pages.iter().enumerate() {
        job_tx.send(Job { page: i as u32 + 1, text: text.to_string() }).unwrap();
    }
    drop(job_tx); // no more slips: the board is closed

    let mut results: Vec<(u32, u64)> = done_rx.iter().collect();
    results.sort();
    for (page, sum) in &results {
        println!("page {page}: KSh {sum}");
    }
    for s in smiths {
        s.join().unwrap();
    }
}
```

It prints `page 1: KSh 2000`, `page 2: KSh 2000`, `page 3: KSh 50`. Read it slowly, because every line has a reason.

The job channel has one receiver, but three smiths want to take from it. Go's channels allow many receivers; the standard library's `mpsc` does not, so we put the receiver behind a `Mutex` and share it with an `Arc`. The lock is the next letter's subject; here it does one small job, making sure two smiths never pull the same slip. Notice the line `let job = board.lock().unwrap().recv();`. The lock is taken, `recv` waits for a slip, and at the semicolon the temporary guard is dropped and the board released, *before* the smith starts working. The work happens outside the lock. (Crates such as crossbeam offer channels with many receivers, and that is what many real pools use; a little copying is better than a little dependency, and for three smiths the standard library is enough.)

The results channel has many senders, which is what `mpsc` was made for: each smith gets his own clone of `done_tx`. Then main drops its own. Main drops `job_tx` when the last page is posted. Those two `drop` calls are the whole protocol of shutting down: when the board has no more writers, each smith's `recv` returns `Err` and he goes home; when every smith has gone home, every results sender is dropped, and `done_rx.iter()` ends.

Results come back in whatever order the smiths finish, which is to say in an order nobody can predict. That is why we `sort` before printing. A concurrent program that prints in the order things happened is a program whose output changes from run to run; a program that collects, orders and then prints is one you can test.

**The isomorphism.** The job board at the head of the row and the channel in memory are the same arrangement, part for part. The board decouples the customer who orders from the smith who makes: the customer does not need to know which smith is free, and the smith does not need to know who ordered. A slip taken from the board is gone from the board; no second smith can take it, just as a value received is gone from the queue and owned by one thread alone. The board can be left open all day, accepting slips as they come, or it can have room for only so many before the clerk says "come back tomorrow", which is the difference between `channel` and `sync_channel`. The finished-work table where Achieng sits is the results channel: many smiths deliver to it, one treasurer receives. And the day ends the same way in both: when the last person who could pin a new order has gone home, the smiths finish what they hold, see an empty board that nobody will fill, and close their sheds. Nobody rings a bell. The ending is a fact about who still holds a pen.

**A practitioner's secret.** Nearly every program that hangs forever on a channel hangs for one reason: somebody still holds a `Sender`. The classic is the one you will meet in the exercise. You clone a sender for each thread, which is right, and forget that `main` still holds the original. Every worker finishes and drops its clone, the queue is empty, and `rx.iter()` waits for a message from the one sender that will never send, because it belongs to the very thread that is waiting. When a channel program hangs, do not look at the receiver first. Count the senders, and find the one that is still alive.

A second trap lives in the job board itself. If you write the smith's loop as `while let Ok(job) = board.lock().unwrap().recv() { ... }`, it compiles and gives right answers, but in edition 2021 the temporary guard in a `while let` condition lives until the end of the loop body. The board stays locked while the smith works, and your three smiths quietly take turns, one at a time. Our `let job = ...;` ends the borrow at the semicolon. Same words, a different lifetime for the guard, and only one of the two lets three smiths work at once.

**Your turn.** The four pages of week 3 are given to four threads, one page each. The starter moves the one sender into the first thread and then tries to use it again.

```rust-exercise
//! task: Kamau has split week 3 of the Kamukunji Smiths' Chama ledger across four pages and given each page to its own thread. Each thread tallies contributions and fines on its page and sends (page, contrib, fines) back over a channel. The starter moves the single sender into the first thread, so it does not compile. Give each thread its own clone of the sender, close the channel properly so the receiving loop ends, collect the results, sort them by page, print one line per page, and then a line with the week's totals.
//! expect: page 1: contrib 4000 fines 0
//! expect: page 2: contrib 3000 fines 50
//! expect: page 3: contrib 3000 fines 100
//! expect: page 4: contrib 2000 fines 0
//! expect: week 3: contrib 12000 fines 150
//! hint: `let tx = tx.clone();` inside the loop, before the `move` closure. Then `drop(tx)` after the loop, or `rx.iter()` will wait forever for a message from main's own sender. Collect into a Vec and sort it: threads finish in any order.
use std::sync::mpsc;
use std::thread;

fn tally(text: &str) -> (u64, u64) {
    let (mut contrib, mut fines) = (0, 0);
    for line in text.lines() {
        let f: Vec<&str> = line.split_whitespace().collect();
        let amount: u64 = f[3].parse().unwrap();
        match f[2] {
            "contrib" => contrib += amount,
            "fine" => fines += amount,
            _ => {}
        }
    }
    (contrib, fines)
}

fn main() {
    let pages = [
        "3 Achieng contrib 1000\n3 Kamau contrib 1000\n3 Otieno contrib 1000\n3 Njeri contrib 1000",
        "3 Mutua contrib 1000\n3 Wekesa contrib 1000\n3 Wekesa fine 50\n3 Chebet contrib 1000",
        "3 Kiprono contrib 1000\n3 Auma contrib 1000\n3 Auma fine 50\n3 Mwangi contrib 1000\n3 Mwangi fine 50",
        "3 Nyambura contrib 1000\n3 Baraka contrib 1000\n3 Otieno payout 12000",
    ];
    let (tx, rx) = mpsc::channel();
    let mut handles = Vec::new();
    for (i, text) in pages.into_iter().enumerate() {
        handles.push(thread::spawn(move || {
            let (contrib, fines) = tally(text);
            tx.send((i + 1, contrib, fines)).unwrap();
        }));
    }
    for (page, contrib, fines) in rx.iter() {
        println!("page {page}: contrib {contrib} fines {fines}");
    }
    for h in handles {
        h.join().unwrap();
    }
}
```

```rust-solution
use std::sync::mpsc;
use std::thread;

fn tally(text: &str) -> (u64, u64) {
    let (mut contrib, mut fines) = (0, 0);
    for line in text.lines() {
        let f: Vec<&str> = line.split_whitespace().collect();
        let amount: u64 = f[3].parse().unwrap();
        match f[2] {
            "contrib" => contrib += amount,
            "fine" => fines += amount,
            _ => {}
        }
    }
    (contrib, fines)
}

fn main() {
    let pages = [
        "3 Achieng contrib 1000\n3 Kamau contrib 1000\n3 Otieno contrib 1000\n3 Njeri contrib 1000",
        "3 Mutua contrib 1000\n3 Wekesa contrib 1000\n3 Wekesa fine 50\n3 Chebet contrib 1000",
        "3 Kiprono contrib 1000\n3 Auma contrib 1000\n3 Auma fine 50\n3 Mwangi contrib 1000\n3 Mwangi fine 50",
        "3 Nyambura contrib 1000\n3 Baraka contrib 1000\n3 Otieno payout 12000",
    ];
    let (tx, rx) = mpsc::channel();
    let mut handles = Vec::new();
    for (i, text) in pages.into_iter().enumerate() {
        let tx = tx.clone();
        handles.push(thread::spawn(move || {
            let (contrib, fines) = tally(text);
            tx.send((i + 1, contrib, fines)).unwrap();
        }));
    }
    drop(tx);
    let mut results: Vec<(usize, u64, u64)> = rx.iter().collect();
    results.sort();
    let (mut all_c, mut all_f) = (0, 0);
    for (page, contrib, fines) in &results {
        println!("page {page}: contrib {contrib} fines {fines}");
        all_c += contrib;
        all_f += fines;
    }
    println!("week 3: contrib {all_c} fines {all_f}");
    for h in handles {
        h.join().unwrap();
    }
}
```

Look back at what we needed: a queue, a rule that a value has one owner at a time, and a rule that the work ends when the last writer leaves. Not one of these was invented for computers. They were worked out by every row of craftsmen that ever shared a stream of orders, and written down, long before there were threads, on a board nailed to a post in the sun. The machine had to learn what the workshop already knew, and when it learned it, the old bugs of shared buffers became sentences the compiler will not let you write.

### Letter 38: On Locks, Atomics and the Grinding Wheel

Dear Reader,

The last letter gave you Pike's proverb and a job board built on it: do not share, send. It is good advice, and you should take it first. But it is advice, not law, and the smiths of Kamukunji do share some things. Each smith owns his own hammers and tongs; nobody borrows another man's hammer without asking. Orders, as we saw, are passed from hand to hand and never shared at all. And yet at the end of the row there is one grinding wheel, and everyone uses it. There is one cashbox, and every contribution goes into it. There is one board with the chama's fine written on it, which everyone reads and only a meeting changes. Some things are owned, some are passed, and some must stay in one place while many hands reach for them. This letter is about the third kind, and about knowing which kind a thing is.

**What problem a lock solves.** Two threads add a fine to the chama's reserve at the same moment. Each one reads the reserve (say KSh 100), adds 50, and writes back 150. Both have done their work faithfully and the reserve says 150, when it should say 200. Fifty shillings have vanished, not because anyone stole them but because a read-add-write took three steps and another thread stepped in between them. This is a *data race*, and in C it is not merely a wrong answer: the C standard calls it undefined behaviour, which means the compiler may assume it never happens and optimise accordingly. Letter 36 showed you that safe Rust will not compile it at all. The question now is what to write instead.

There are two answers, and both come from the machine.

**What the machine does: atomics.** A processor can do some read-modify-write operations as one indivisible step. On x86-64, `lock xadd` adds to a memory location and no other core can see the location half-updated; on newer ARM cores there is `ldadd`, and on older ones a loop of load-exclusive and store-exclusive that retries if anybody touched the location in between. Rust exposes these as the atomic types in `std::sync::atomic`: `AtomicU64::fetch_add(50, Ordering::Relaxed)` compiles to one such instruction. No lock, no waiting, no sleeping thread, just a number that cannot be torn.

The `Ordering` argument is the price of admission, and I will be honest with you about it. Modern processors and compilers reorder memory operations for speed; an atomic tells them how much reordering is allowed *around* it. `Relaxed` says: make this one operation indivisible, and promise nothing about anything else. That is exactly right for a counter that nobody uses to decide when other data is ready. `Release` on a store and `Acquire` on the matching load say: everything I wrote before this store is visible to whoever sees the store; that is how one thread publishes data to another. `SeqCst` is the strongest, one global order for all such operations, and it is the safe choice when you are unsure. Whole books are written about the rest. For a counter, `Relaxed`; for anything subtler, prefer a lock or a channel, and leave hand-built lock-free structures to people who have read those books.

**What the machine does: a mutex.** An atomic protects one number. A mutex protects anything: a map of balances, a vector, the whole engine. Inside, the standard library's `Mutex` on Linux is itself built from an atomic word. Taking an uncontended lock is a single atomic compare-and-swap, no system call; only when the lock is already held does the thread ask the kernel to put it to sleep (the `futex` system call) until the holder releases it. So a lock is cheap when nobody is fighting over it and expensive when everybody is, which is the whole of its performance story in one sentence.

Now look at the same reserve protected in three languages.

```c
#include <pthread.h>

static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static unsigned long reserve = 0;      /* guarded by lock (we promise) */

void add_fine(unsigned long fine) {
    pthread_mutex_lock(&lock);
    reserve += fine;
    pthread_mutex_unlock(&lock);
}
```

```go
type Reserve struct {
	mu     sync.Mutex
	amount uint64 // guarded by mu
}

func (r *Reserve) AddFine(fine uint64) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.amount += fine
}
```

```rust
use std::sync::Mutex;

struct Reserve {
    amount: Mutex<u64>, // the shillings live inside the lock
}

impl Reserve {
    fn add_fine(&self, fine: u64) {
        let mut amount = self.amount.lock().unwrap(); // the guard
        *amount += fine;
    } // guard dropped here: unlocked
}

fn main() {
    let reserve = Reserve { amount: Mutex::new(0) };
    reserve.add_fine(50);
    println!("{}", reserve.amount.lock().unwrap());
}
```

Read the comments in the C and the Go: *guarded by lock*, *guarded by mu*. That relationship, which lock protects which data, exists only in a comment. Nothing stops a tired programmer at two in the morning from writing `reserve += 50` without the lock, and nothing will tell him until the books are wrong. In Rust the shillings are *inside* the mutex. There is no way to reach the `u64` except through `lock()`, which returns a guard, and the guard is the only thing that dereferences to the number. When the guard is dropped (Letter 18), the lock is released. This is Law IV, ownership before mutation, made into a type: you cannot change the thing without first holding it.

**The build: shared state for the server.** In the next letter many clients will talk to one ledger server at once, each on its own thread, and all of them must see one chama. Here is the shape, with the three tools each used where it fits.

```rust
use std::collections::HashMap;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex, RwLock};
use std::thread;

static REQUESTS: AtomicU64 = AtomicU64::new(0); // a single number: no lock at all

struct Shared {
    paid_in: Mutex<HashMap<&'static str, u64>>, // changed on every entry: one at a time
    fine: RwLock<u64>, // read on every entry, changed only at a meeting
}

fn record(shared: &Shared, name: &'static str, amount: u64, late: bool) {
    REQUESTS.fetch_add(1, Ordering::Relaxed);
    let fine = if late { *shared.fine.read().unwrap() } else { 0 }; // many readers at once
    *shared.paid_in.lock().unwrap().entry(name).or_insert(0) += amount + fine;
}

fn main() {
    let shared = Arc::new(Shared { paid_in: Mutex::new(HashMap::new()), fine: RwLock::new(50) });
    let arrivals = [("Achieng", false), ("Kamau", false), ("Otieno", true), ("Njeri", false)];
    let handles: Vec<_> = arrivals
        .into_iter()
        .map(|(name, late)| {
            let shared = Arc::clone(&shared);
            thread::spawn(move || record(&shared, name, 1000, late))
        })
        .collect();
    for h in handles {
        h.join().unwrap();
    }
    *shared.fine.write().unwrap() = 100; // the meeting raises the fine: one writer, readers wait

    let total: u64 = shared.paid_in.lock().unwrap().values().sum();
    println!("{} requests, KSh {total}", REQUESTS.load(Ordering::Relaxed));
}
```

It prints `4 requests, KSh 4050`. `Arc` (atomically reference-counted) lets four threads own the same `Shared`; its count is itself an atomic. The request counter is one number, so it is an atomic. The balances are a map that changes on every entry, so they sit in a `Mutex`. The fine is read on every late entry and written only when the members vote, so it sits in an `RwLock`, which lets any number of readers in together and makes a writer wait for them all to leave. In the next letter the whole `Chama` engine will sit in one `Arc<Mutex<Chama>>`, because its invariants (Letter 21) span several fields at once and must be checked and changed together.

**Deadlock.** Locks bring one danger that channels mostly avoid. Suppose the pot and the reserve have separate locks. A payout locks the pot, then the reserve. A repayment locks the reserve, then the pot.

```rust
use std::sync::Mutex;

struct Books {
    pot: Mutex<u64>,
    reserve: Mutex<u64>,
}

fn payout_topping_reserve(b: &Books) {
    let mut pot = b.pot.lock().unwrap();         // holds pot...
    let mut reserve = b.reserve.lock().unwrap(); // ...waits for reserve
    *pot -= 50;
    *reserve += 50;
}

fn repay_into_pot(b: &Books) {
    let mut reserve = b.reserve.lock().unwrap(); // holds reserve...
    let mut pot = b.pot.lock().unwrap();         // ...waits for pot
    *reserve -= 10;
    *pot += 10;
}

fn main() {
    let b = Books { pot: Mutex::new(12000), reserve: Mutex::new(100) };
    payout_topping_reserve(&b); // one after the other, on one thread, all is well;
    repay_into_pot(&b);         // on two threads at the same instant, both may wait forever
    println!("{} {}", b.pot.lock().unwrap(), b.reserve.lock().unwrap());
}
```

Run on two threads at the wrong instant, each holds one lock and waits for the other, forever. Rust's compiler does not catch this; no general compiler can. The cure is a rule the humans keep: every thread takes locks in one agreed order (pot before reserve, always), or the two fields live under one lock, which is usually simpler and is what our engine does.

**The isomorphism.** Look at how the row shares, and you will see the three tools and the rule for choosing among them. The grinding wheel at the end of the row is a mutex: one smith at the wheel at a time, the others waiting, and the work is done *at* the wheel, so the wheel and its use cannot be separated. That is Rust's `Mutex<T>`, where the data is inside the lock, as opposed to C's lock, which is a sign saying "in use" hung *beside* the wheel that any careless man may ignore. The chalk tally on the post by the gate, where each customer who enters gets one stroke, is an atomic: a single stroke cannot be half-made, nobody needs to stand in line to make it, and it counts one thing only. The board where the chama's fine is written is a read-write lock: the whole row may read it at once, and when the meeting changes the number, everyone waits while one hand wipes and rewrites it. And the narrow lane between two rows of sheds, where two handcarts loaded with drum sheet meet nose to nose and neither driver will back up, is a deadlock, cured in the lane exactly as in the program: by a rule everyone keeps (carts going in give way to carts coming out), not by cleverness in the moment.

When to share, then? When a thing moves through stages, pass it, and use a channel. When a thing must stay in one place and many need to touch it briefly, share it behind a lock, and hold the lock for as short a time as the work allows. When the thing is a single number, use an atomic. And when you are unsure, pass it: Pike's proverb is the default, and sharing is the exception you must be able to justify.

**A practitioner's secret.** The guard lives as long as the expression that holds it, and some expressions live longer than they look. `match shared.paid_in.lock().unwrap().get("Kamau") { ... }` keeps the lock held through *every arm* of the match. If one of those arms calls a function that locks `paid_in` again, the same thread now waits for itself. The standard library's `Mutex` is not re-entrant; its documentation says only that a second lock from the holding thread will not return (it may deadlock, it may panic). The habit that saves you: copy what you need out of the guard in its own statement, `let bal = *map.lock().unwrap().get(name).unwrap_or(&0);`, so the guard dies at the semicolon, and then make your decisions with the lock already released.

**Your turn.** Four threads tally four pages of week 4. The starter lets them all add to plain variables, which the compiler refuses.

```rust-exercise
//! task: Four threads each tally one page of week 4 of the Kamukunji Smiths' Chama ledger: every line is one entry, its fourth field is shillings, and a "fine" line means that member came late. The starter adds to plain local variables from all four threads at once, and the compiler refuses it. Make the entry counter and the shillings total atomics (AtomicU64 with fetch_add), put the list of late members inside a Mutex, and print the three results after the scope ends, with the late names sorted.
//! expect: entries: 14
//! expect: shillings: 12100
//! expect: late: Baraka, Mutua
//! hint: `use std::sync::atomic::{AtomicU64, Ordering};` and `std::sync::Mutex`. Atomics and a Mutex can be changed through a shared `&`, so the scoped threads can all borrow them. After the scope, `late.into_inner().unwrap()` gives back the Vec.
use std::thread;

fn main() {
    let pages = [
        "4 Achieng contrib 1000\n4 Kamau contrib 1000\n4 Otieno contrib 1000",
        "4 Njeri contrib 1000\n4 Mutua contrib 1000\n4 Mutua fine 50",
        "4 Wekesa contrib 1000\n4 Chebet contrib 1000\n4 Kiprono contrib 1000\n4 Auma contrib 1000",
        "4 Mwangi contrib 1000\n4 Nyambura contrib 1000\n4 Baraka contrib 1000\n4 Baraka fine 50",
    ];
    let mut entries = 0u64;
    let mut shillings = 0u64;
    let mut late: Vec<String> = Vec::new();
    thread::scope(|s| {
        for text in pages {
            s.spawn(|| {
                for line in text.lines() {
                    let f: Vec<&str> = line.split_whitespace().collect();
                    let amount: u64 = f[3].parse().unwrap();
                    entries += 1;
                    shillings += amount;
                    if f[2] == "fine" {
                        late.push(f[1].to_string());
                    }
                }
            });
        }
    });
    late.sort();
    println!("entries: {entries}");
    println!("shillings: {shillings}");
    println!("late: {}", late.join(", "));
}
```

```rust-solution
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;
use std::thread;

fn main() {
    let pages = [
        "4 Achieng contrib 1000\n4 Kamau contrib 1000\n4 Otieno contrib 1000",
        "4 Njeri contrib 1000\n4 Mutua contrib 1000\n4 Mutua fine 50",
        "4 Wekesa contrib 1000\n4 Chebet contrib 1000\n4 Kiprono contrib 1000\n4 Auma contrib 1000",
        "4 Mwangi contrib 1000\n4 Nyambura contrib 1000\n4 Baraka contrib 1000\n4 Baraka fine 50",
    ];
    let entries = AtomicU64::new(0);
    let shillings = AtomicU64::new(0);
    let late: Mutex<Vec<String>> = Mutex::new(Vec::new());
    thread::scope(|s| {
        for text in pages {
            s.spawn(|| {
                for line in text.lines() {
                    let f: Vec<&str> = line.split_whitespace().collect();
                    let amount: u64 = f[3].parse().unwrap();
                    entries.fetch_add(1, Ordering::Relaxed);
                    shillings.fetch_add(amount, Ordering::Relaxed);
                    if f[2] == "fine" {
                        late.lock().unwrap().push(f[1].to_string());
                    }
                }
            });
        }
    });
    let mut late = late.into_inner().unwrap();
    late.sort();
    println!("entries: {}", entries.load(Ordering::Relaxed));
    println!("shillings: {}", shillings.load(Ordering::Relaxed));
    println!("late: {}", late.join(", "));
}
```

There is a quiet marvel in that last program. The fourteen additions happened on four cores, in an order nobody chose and nobody could predict, and the total is exact every time, because underneath the words `fetch_add` the processor itself refused to let two hands make one stroke at once. The same rule that keeps a row of smiths from quarrelling at the grinding wheel is cut into the silicon, and the type system simply will not let you forget it is there.

### Letter 39: On Sockets and the Ledger Server

Dear Reader,

Until now the chama's software has lived on one machine. Achieng runs it on her phone, Kamau types into it at the end of each meeting, and if Mwangi wants to know whether his contribution for week 6 was recorded, he must find one of them and ask. A program that only its owner can reach is a notebook. The step from notebook to service is the step across a network: one program listens, others connect, and they exchange bytes. This letter takes that step. We shall build a ledger server that any member's phone can reach, speaking a protocol so plain you can type it by hand.

**What the machine does.** Two computers on a network are joined by layers, each solving one problem. The Internet Protocol (IP) moves *packets*, small envelopes of bytes, from one address to another, with no promise that they arrive, arrive once, or arrive in order. The Transmission Control Protocol (TCP), built on top, turns that unreliable post into a reliable *stream*: it numbers every byte, resends what is lost, discards what is duplicated, and hands bytes to the receiver in the order they were sent. Before any bytes flow, the two sides perform a three-way handshake (SYN, SYN-ACK, ACK) so each knows the other is there and agrees where the byte numbering starts. An address names a machine; a *port*, a number from 1 to 65535, names one program on it. The pair (address, port) at each end identifies one conversation.

The operating system gives programs this machinery through *sockets*, which are, in the Unix tradition of Letter 33, file descriptors: you `read` and `write` them like files. A server makes one socket, `bind`s it to a port, tells the kernel to `listen`, and then calls `accept` in a loop; each `accept` blocks until a client connects and returns a *new* socket for that one conversation, while the listening socket goes back to waiting for the next. In C you see every step:

```c
int lfd = socket(AF_INET, SOCK_STREAM, 0);
struct sockaddr_in addr = { .sin_family = AF_INET,
                            .sin_port = htons(7878),          /* network byte order: Letter 11 */
                            .sin_addr.s_addr = htonl(INADDR_ANY) };
bind(lfd, (struct sockaddr *)&addr, sizeof addr);
listen(lfd, 16);
for (;;) {
    int cfd = accept(lfd, NULL, NULL);   /* one new descriptor per client */
    serve(cfd);                          /* read requests, write replies, close(cfd) */
}
```

Every one of those calls can fail, and real C code checks each return value; I have left the checks out so you can see the bones. Go folds the four calls into two and gives each connection a goroutine:

```go
ln, err := net.Listen("tcp", ":7878")
if err != nil {
	log.Fatal(err)
}
for {
	conn, err := ln.Accept()
	if err != nil {
		continue
	}
	go serve(conn)
}
```

Rust's standard library is the same shape: `TcpListener::bind` does socket, bind and listen; `incoming()` is the accept loop as an iterator; each item is a `TcpStream` that implements `Read` and `Write` (Letter 25's small interfaces), so everything you learned about `BufReader` in Letter 33 applies to the network unchanged.

**One trap before the build.** TCP delivers a stream of bytes, not a sequence of messages. If a client writes `BAL Achieng` and then `BAL Kamau`, the server may receive `BAL Ach` in one read and `ieng\nBAL Kamau\n` in the next. The network keeps the order and loses nothing, but it does not keep your boundaries. Every protocol on TCP must therefore say where one message ends; this is called *framing*. Ours uses the oldest framing in Unix: a message is a line, and a line ends with `\n`. `BufReader::lines()` does the reassembly for us, gathering bytes until a newline arrives, however the network chopped them.

**The protocol.** The chama's server speaks three sentences:

```text
request                                   reply
BAL <name>                                OK <amount contributed>
ADD <week> <name> <kind> <amount>         OK
anything wrong                            ERR <reason>
```

One request per line, one reply per line, always in order. Notice that `ADD` carries exactly a ledger line from Letter 5, so anything that can produce the text ledger can feed the server. Notice too that the reply never says "maybe". Each request gets `OK` or `ERR` and a reason, so a client never has to guess. This is McIlroy's text stream as a universal interface again: you can test this server with `nc` (netcat) and your fingers, and a member with a basic phone and an SMS gateway could, in principle, speak it too.

**The build.** The most important decision is one you might not expect: the heart of the server has nothing to do with sockets. It is a pure function from the engine and a request line to a reply line.

```rust
fn handle(chama: &mut Chama, line: &str) -> String
```

Everything interesting (parsing, validation, applying entries, every `ERR` the server can say) lives in `handle`, and `handle` can be tested with a list of strings, no network, no threads, no ports. The socket code around it is thin plumbing that can be read in a minute and checked by eye. Here is that plumbing, with the engine of Letter 21 shared through the `Arc<Mutex<_>>` of Letter 38. (The tiny `Chama` and `handle` at the top are stand-ins so the program compiles by itself; the real engine is Letter 21's, and the real `handle` is the one in the exercise. `BAL` answers with the engine's `balance`, what the member has contributed.)

```rust
use std::io::{BufRead, BufReader, Write};
use std::net::{TcpListener, TcpStream};
use std::sync::{Arc, Mutex};
use std::thread;

struct Chama;
impl Chama { fn new() -> Chama { Chama } }
fn handle(_c: &mut Chama, _l: &str) -> String { "OK".into() }

fn serve(stream: TcpStream, chama: Arc<Mutex<Chama>>) -> std::io::Result<()> {
    let reader = BufReader::new(stream.try_clone()?);
    let mut writer = stream;
    for line in reader.lines() {
        let line = line?;
        let reply = {
            let mut chama = chama.lock().unwrap();
            handle(&mut chama, &line)
        }; // the lock is released here, before we write to a slow network
        writeln!(writer, "{reply}")?;
    }
    Ok(()) // the client hung up: lines() ended
}

fn main() -> std::io::Result<()> {
    let listener = TcpListener::bind("0.0.0.0:7878")?;
    let chama = Arc::new(Mutex::new(Chama::new()));
    for stream in listener.incoming() {
        let stream = stream?;
        let chama = Arc::clone(&chama);
        thread::spawn(move || {
            if let Err(e) = serve(stream, chama) {
                eprintln!("connection ended badly: {e}");
            }
        });
    }
    Ok(())
}
```

`try_clone` gives us a second handle on the same connection so one can be read through a buffer while the other is written. The block around `handle` holds the lock just long enough to apply one request and not one instant longer; writing to a client on a slow mobile connection could take seconds, and we will not make every other member wait for it. One thread per connection is the simplest model that works, and for a chama of twelve it is more than enough. (The next letter asks what happens when it is ten thousand.)

When I ran this server with the real handler and spoke to it with netcat, the conversation went like this. (I moved it to port 7979, because another program on my laptop already answered on 7878; a port is a door that only one listener can hold.)

```text
$ printf 'BAL Achieng\nADD 1 Achieng contrib 1000\nBAL Achieng\nADD 1 Kamau payout 12000\nPAY ME\n' | nc -w 1 127.0.0.1 7979
OK 0
OK
OK 1000
ERR week 1 pot goes to Achieng, not Kamau
ERR unknown request
```

The engine refused Kamau's payout because week 1's pot belongs to Achieng, and the server said so in one line. Law V (types tell the truth) has travelled across the network: the invariant is enforced in the engine, and the protocol simply reports it.

**The isomorphism.** Walk past the green-painted M-Pesa agent's kiosk that stands at the end of so many Kenyan rows, and you are looking at this program. The kiosk is at a fixed place everyone knows, which is the address; the window is where business is done, which is the port. The agent does not come to you; she waits, and when a customer steps up she attends to that customer, which is `accept`. The exchange has a fixed form: the customer states the kind of transaction, the number and the amount; the agent answers in a fixed form too, a confirmation or a refusal with a reason ("insufficient float", "wrong PIN"), and never a shrug. The confirmation SMS that follows has a known shape, line by line, so a customer's phone can read it as easily as the customer can. And behind the window, the agent's own book and float are one shared thing that every transaction touches, so she serves each request completely before she turns to the next: the lock around `handle`. A busy agent with a helper, each serving a customer while sharing one float, is the thread per connection. The kiosk works for the same reason the server works: the place is fixed, the sentences are fixed, the refusals are honest, and the book behind the window is protected from two hands writing at once.

**A practitioner's secret.** The secret of Letters 4 and 30, at the size of a server: keep the network at the edge and the logic in the middle. The temptation, when you first write a server, is to parse inside the read loop, validate between two `write` calls, and update state as bytes arrive. Then every bug needs a socket to reproduce and every test needs a port. Write `handle` first, as a pure function, test it with a hundred lines of requests, and let the socket layer be so boring there is nothing in it to get wrong. Real servers in the Rust world use crates like tokio and hyper for the plumbing; the good ones still keep this shape, with the protocol logic in plain functions that never see a socket.

**Your turn.** The exercise drives the handler with no socket at all, exactly as a test would.

```rust-exercise
//! task: Here is the ledger server's handler for the Kamukunji Smiths' Chama, without any socket, sitting on the engine of Letter 21 (copied whole). `handle(&mut Chama, &str) -> String` understands `BAL <name>`, answering with `balance`, what the member has contributed, but it answers every `ADD` with "ERR unknown request". Teach it `ADD <week> <name> <kind> <amount>`: parse the week (a whole number of at least 1, else "ERR bad week"), the member (else "ERR no such member"), the kind (else "ERR bad kind") and the amount (else "ERR bad amount"), then build an Entry, call `chama.apply`, and reply "OK", or "ERR " followed by the engine's own reason. Run the eleven requests below.
//! expect: ADD 1 Achieng contrib 1000 => OK
//! expect: ADD 1 Kamau contrib 1000 => OK
//! expect: ADD 1 Kamau fine 50 => OK
//! expect: BAL Kamau => OK 1000
//! expect: ADD 1 Kamau payout 2000 => ERR week 1 pot goes to Achieng, not Kamau
//! expect: ADD 1 Otieno contrib 500 => ERR a contribution is 1000, not 500
//! expect: ADD 1 Juma contrib 1000 => ERR no such member
//! expect: ADD 1 Otieno contrib elfu => ERR bad amount
//! expect: ADD 1 Otieno gift 1000 => ERR bad kind
//! expect: HELLO => ERR unknown request
//! expect: BAL Achieng => OK 1000
//! hint: Add an arm `["ADD", week, name, kind, amount] => { ... }` to the match on the slice of words. Inside it, `match week.parse::<u16>()` with a guard `Ok(w) if w >= 1`, then `id_of(name)`, `Kind::parse(kind)` and `amount.parse::<u32>()`, returning early with the ERR string on each failure, and finally `chama.apply(&Entry { week, member, kind, amount })`.
#![allow(dead_code)] // the engine of Letter 21 is copied whole; this program uses only part of it

// The register of Letter 19: member id = position + 1.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"),
    ("Kamau", "sufurias"),
    ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"),
    ("Mutua", "wheelbarrows"),
    ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"),
    ("Kiprono", "water tanks"),
    ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"),
    ("Nyambura", "frying pans"),
    ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str {
    MEMBERS[id as usize - 1].0
}

fn id_of(name: &str) -> Option<u8> {
    for (i, (n, _)) in MEMBERS.iter().enumerate() {
        if *n == name {
            return Some(i as u8 + 1);
        }
    }
    None
}

// The rotation rule of Letter 4.
fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

impl Kind {
    fn parse(word: &str) -> Option<Kind> {
        match word {
            "contrib" => Some(Kind::Contrib),
            "payout" => Some(Kind::Payout),
            "fine" => Some(Kind::Fine),
            "loan" => Some(Kind::Loan),
            "repay" => Some(Kind::Repay),
            _ => None,
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

// The chama's rules.
const CONTRIBUTION: u64 = 1000;

struct Chama {
    paid: [u64; 12],     // contributions, per member
    received: [u64; 12], // payouts, per member
    owes: [u64; 12],     // loan plus 10%, not yet repaid, per member
    pot: u64,            // contributions collected and not yet paid out
    reserve: u64,        // fines and repayments, less loans
}

impl Chama {
    fn new() -> Chama {
        Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
    }

    fn apply(&mut self, e: &Entry) -> Result<(), String> {
        // Check everything first...
        if e.member < 1 || e.member > 12 {
            return Err(format!("no member {}", e.member));
        }
        if e.week == 0 {
            return Err("weeks are numbered from 1".to_string());
        }
        if e.amount == 0 {
            return Err("an entry of 0 shillings".to_string());
        }
        let i = (e.member - 1) as usize;
        let who = name_of(e.member);
        let amount = u64::from(e.amount);
        match e.kind {
            Kind::Contrib if amount != CONTRIBUTION => {
                return Err(format!("a contribution is {}, not {}", CONTRIBUTION, e.amount));
            }
            Kind::Payout if e.member != payee(e.week) => {
                return Err(format!("week {} pot goes to {}, not {}", e.week, name_of(payee(e.week)), who));
            }
            Kind::Payout if amount > self.pot => {
                return Err(format!("the pot holds {}, not {}", self.pot, amount));
            }
            Kind::Loan if self.owes[i] > 0 => {
                return Err(format!("{} still owes {}", who, self.owes[i]));
            }
            Kind::Loan if amount > self.reserve => {
                return Err(format!("the reserve holds {}, not {}", self.reserve, amount));
            }
            Kind::Repay if amount > self.owes[i] => {
                return Err(format!("{} owes {}, not {}", who, self.owes[i], amount));
            }
            _ => {}
        }
        // ...then move the money, which can no longer fail.
        match e.kind {
            Kind::Contrib => {
                self.paid[i] += amount;
                self.pot += amount;
            }
            Kind::Payout => {
                self.pot -= amount;
                self.received[i] += amount;
            }
            Kind::Fine => self.reserve += amount,
            Kind::Loan => {
                self.reserve -= amount;
                self.owes[i] = amount + amount / 10;
            }
            Kind::Repay => {
                self.owes[i] -= amount;
                self.reserve += amount;
            }
        }
        Ok(())
    }

    fn pot(&self) -> u64 { self.pot }
    fn reserve(&self) -> u64 { self.reserve }
    fn balance(&self, member: u8) -> u64 { self.paid[member as usize - 1] }
    fn received(&self, member: u8) -> u64 { self.received[member as usize - 1] }
    fn owes(&self, member: u8) -> u64 { self.owes[member as usize - 1] }
}

fn handle(chama: &mut Chama, line: &str) -> String {
    let words: Vec<&str> = line.split_whitespace().collect();
    match words.as_slice() {
        ["BAL", name] => match id_of(name) {
            Some(id) => format!("OK {}", chama.balance(id)),
            None => "ERR no such member".to_string(),
        },
        _ => "ERR unknown request".to_string(),
    }
}

fn main() {
    let mut chama = Chama::new();
    let requests = [
        "ADD 1 Achieng contrib 1000",
        "ADD 1 Kamau contrib 1000",
        "ADD 1 Kamau fine 50",
        "BAL Kamau",
        "ADD 1 Kamau payout 2000",
        "ADD 1 Otieno contrib 500",
        "ADD 1 Juma contrib 1000",
        "ADD 1 Otieno contrib elfu",
        "ADD 1 Otieno gift 1000",
        "HELLO",
        "BAL Achieng",
    ];
    for req in requests {
        println!("{req} => {}", handle(&mut chama, req));
    }
}
```

```rust-solution
#![allow(dead_code)] // the engine of Letter 21 is copied whole; this program uses only part of it

// The register of Letter 19: member id = position + 1.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"),
    ("Kamau", "sufurias"),
    ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"),
    ("Mutua", "wheelbarrows"),
    ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"),
    ("Kiprono", "water tanks"),
    ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"),
    ("Nyambura", "frying pans"),
    ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str {
    MEMBERS[id as usize - 1].0
}

fn id_of(name: &str) -> Option<u8> {
    for (i, (n, _)) in MEMBERS.iter().enumerate() {
        if *n == name {
            return Some(i as u8 + 1);
        }
    }
    None
}

// The rotation rule of Letter 4.
fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

impl Kind {
    fn parse(word: &str) -> Option<Kind> {
        match word {
            "contrib" => Some(Kind::Contrib),
            "payout" => Some(Kind::Payout),
            "fine" => Some(Kind::Fine),
            "loan" => Some(Kind::Loan),
            "repay" => Some(Kind::Repay),
            _ => None,
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

// The chama's rules.
const CONTRIBUTION: u64 = 1000;

struct Chama {
    paid: [u64; 12],     // contributions, per member
    received: [u64; 12], // payouts, per member
    owes: [u64; 12],     // loan plus 10%, not yet repaid, per member
    pot: u64,            // contributions collected and not yet paid out
    reserve: u64,        // fines and repayments, less loans
}

impl Chama {
    fn new() -> Chama {
        Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
    }

    fn apply(&mut self, e: &Entry) -> Result<(), String> {
        // Check everything first...
        if e.member < 1 || e.member > 12 {
            return Err(format!("no member {}", e.member));
        }
        if e.week == 0 {
            return Err("weeks are numbered from 1".to_string());
        }
        if e.amount == 0 {
            return Err("an entry of 0 shillings".to_string());
        }
        let i = (e.member - 1) as usize;
        let who = name_of(e.member);
        let amount = u64::from(e.amount);
        match e.kind {
            Kind::Contrib if amount != CONTRIBUTION => {
                return Err(format!("a contribution is {}, not {}", CONTRIBUTION, e.amount));
            }
            Kind::Payout if e.member != payee(e.week) => {
                return Err(format!("week {} pot goes to {}, not {}", e.week, name_of(payee(e.week)), who));
            }
            Kind::Payout if amount > self.pot => {
                return Err(format!("the pot holds {}, not {}", self.pot, amount));
            }
            Kind::Loan if self.owes[i] > 0 => {
                return Err(format!("{} still owes {}", who, self.owes[i]));
            }
            Kind::Loan if amount > self.reserve => {
                return Err(format!("the reserve holds {}, not {}", self.reserve, amount));
            }
            Kind::Repay if amount > self.owes[i] => {
                return Err(format!("{} owes {}, not {}", who, self.owes[i], amount));
            }
            _ => {}
        }
        // ...then move the money, which can no longer fail.
        match e.kind {
            Kind::Contrib => {
                self.paid[i] += amount;
                self.pot += amount;
            }
            Kind::Payout => {
                self.pot -= amount;
                self.received[i] += amount;
            }
            Kind::Fine => self.reserve += amount,
            Kind::Loan => {
                self.reserve -= amount;
                self.owes[i] = amount + amount / 10;
            }
            Kind::Repay => {
                self.owes[i] -= amount;
                self.reserve += amount;
            }
        }
        Ok(())
    }

    fn pot(&self) -> u64 { self.pot }
    fn reserve(&self) -> u64 { self.reserve }
    fn balance(&self, member: u8) -> u64 { self.paid[member as usize - 1] }
    fn received(&self, member: u8) -> u64 { self.received[member as usize - 1] }
    fn owes(&self, member: u8) -> u64 { self.owes[member as usize - 1] }
}

fn handle(chama: &mut Chama, line: &str) -> String {
    let words: Vec<&str> = line.split_whitespace().collect();
    match words.as_slice() {
        ["BAL", name] => match id_of(name) {
            Some(id) => format!("OK {}", chama.balance(id)),
            None => "ERR no such member".to_string(),
        },
        ["ADD", week, name, kind, amount] => {
            let week: u16 = match week.parse() {
                Ok(w) if w >= 1 => w,
                _ => return "ERR bad week".to_string(),
            };
            let member = match id_of(name) {
                Some(id) => id,
                None => return "ERR no such member".to_string(),
            };
            let kind = match Kind::parse(kind) {
                Some(k) => k,
                None => return "ERR bad kind".to_string(),
            };
            let amount: u32 = match amount.parse() {
                Ok(a) => a,
                Err(_) => return "ERR bad amount".to_string(),
            };
            match chama.apply(&Entry { week, member, kind, amount }) {
                Ok(()) => "OK".to_string(),
                Err(reason) => format!("ERR {reason}"),
            }
        }
        _ => "ERR unknown request".to_string(),
    }
}

fn main() {
    let mut chama = Chama::new();
    let requests = [
        "ADD 1 Achieng contrib 1000",
        "ADD 1 Kamau contrib 1000",
        "ADD 1 Kamau fine 50",
        "BAL Kamau",
        "ADD 1 Kamau payout 2000",
        "ADD 1 Otieno contrib 500",
        "ADD 1 Juma contrib 1000",
        "ADD 1 Otieno contrib elfu",
        "ADD 1 Otieno gift 1000",
        "HELLO",
        "BAL Achieng",
    ];
    for req in requests {
        println!("{req} => {}", handle(&mut chama, req));
    }
}
```

Think of what has happened. A smith in Kamukunji types twenty-odd characters on a phone; they are cut into packets, numbered, carried across copper, fibre and radio by machines that know nothing of chamas, reassembled in order on Achieng's phone, read up to a newline, matched against three sentences, checked against the rotation rule, and answered in one line, usually faster than the smith can lift his eyes from the screen. Every layer does one thing and trusts the layer below to do its one thing. The whole Internet is the Kamukunji row writ large: small tools, each sharp, passing their work along.

### Letter 40: On Async and the Hand-Built Executor

Dear Reader,

The ledger server of the last letter gives each connection its own thread. For the twelve smiths of one Kamukunji row that is perfect: twelve threads, each asleep almost all the time, waiting for a phone to send a line. But suppose the software is good and spreads. Other chamas in other rows want it, then the market women's merry-go-rounds in Gikomba, then a savings group in every estate of Nairobi. Now the server holds ten thousand connections, and nearly every one of them is doing the same thing: nothing. Waiting for a slow phone on a weak signal to send its next line.

A thread is a heavy way to wait. Each spawned Rust thread reserves its own stack (by default, today, two mebibytes of address space, most of it never touched), the kernel keeps a record for it, and switching between threads costs a trip into the kernel. Ten thousand threads mostly asleep is ten thousand stacks and a scheduler working hard to wake the right one. The question of this letter is how to wait on many things with few threads, and what Rust's `async` and `await` really are underneath, which we shall find out by building the part most people never see: the executor.

**What the machine offers.** The operating system already knows how to wait on many things at once. Linux has `epoll`, the BSDs and macOS have `kqueue`, Windows has completion ports. You register many sockets with the kernel and then make one call that sleeps until *any* of them is ready, returning the list of the ready ones. A C server built this way has one thread and a loop:

```c
struct epoll_event events[64];
int ep = epoll_create1(0);
/* ... register each client socket with epoll_ctl(ep, EPOLL_CTL_ADD, fd, &ev) ... */
for (;;) {
    int n = epoll_wait(ep, events, 64, -1);   /* sleep until some socket is ready */
    for (int i = 0; i < n; i++)
        on_ready(events[i].data.fd);           /* advance that client's state by one step */
}
```

It is fast, and it is miserable to write, because `on_ready` must remember for every client where it was: half a line read, a reply half written, waiting for the engine. The programmer hand-builds a state machine per client, and every `if` that used to be a straight line of code becomes a `switch` on a saved state.

Go hides the whole thing. A goroutine starts with a small stack that grows as needed, and when one blocks on a socket the Go runtime parks it and registers the socket with its own netpoller, built on epoll or kqueue; when the socket is ready, the runtime wakes the goroutine. You write straight-line code with one goroutine per connection, and the runtime turns it into an event loop behind your back. That is a wonderful bargain, paid for with a runtime that is part of every Go program.

Rust chose a third path. The *compiler* writes the state machine for you, and *you* (or a library you choose) supply the loop that runs it.

**What a future is.** An `async fn` or an `async { }` block does not run when you call it. It returns a value, a *future*, that implements this trait from the standard library:

```text
pub trait Future {
    type Output;
    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;
}

pub enum Poll<T> { Ready(T), Pending }
```

To `poll` a future is to say: make as much progress as you can without waiting, then tell me either `Ready(value)` or `Pending`. A future that returns `Pending` makes one promise in return: it has arranged for the `Waker` found in `cx` to be called when it is worth polling again (when its socket is readable, its timer has fired, its message has arrived). The executor's whole job is to poll futures when they have been woken and to sleep when none have.

And `await`? Inside an async block, `x.await` means: poll `x`; if it is `Pending`, return `Pending` from *this* future too, remembering that we were waiting on `x`; when polled again, resume right there. The compiler turns each async block into an enum, one variant per place it can be suspended, holding exactly the local variables alive at that point. For a block that awaits two payments, roughly:

```text
async { let a = pay("Chebet").await; let b = pay("Kiprono").await; a + b }

becomes a state machine the compiler writes for you, something like:

enum PayBoth {
    Start,
    WaitingChebet  { fut: PayFuture },          // nothing else alive yet
    WaitingKiprono { a: u64, fut: PayFuture },  // a is kept across the wait
    Done,
}
```

This is the C programmer's hand-built state machine, written by the compiler, with the borrow checker watching every field. It is also why `poll` takes `Pin<&mut Self>`: such a state machine may hold a reference into its own fields (a borrow that lives across an `await`), and if the future were moved in memory after it started, that reference would point at the old place. `Pin` is a promise, checked by the type system, that once polled the future will not move again.

**The build: an executor by hand.** Here is a complete executor, enough to run any future that wakes itself properly. It runs one future on the current thread, polls it, and when the future says `Pending`, puts the thread to sleep until the waker is called.

```rust
use std::future::Future;
use std::pin::Pin;
use std::sync::Arc;
use std::task::{Context, Poll, Wake, Waker};
use std::thread::{self, Thread};

/// Waking this waker unparks the thread that is running block_on.
struct ThreadWaker(Thread);

impl Wake for ThreadWaker {
    fn wake(self: Arc<Self>) {
        self.0.unpark();
    }
}

/// Runs one future to completion on the current thread.
fn block_on<F: Future>(fut: F) -> F::Output {
    let mut fut: Pin<Box<F>> = Box::pin(fut); // pinned: it will never move again
    let waker = Waker::from(Arc::new(ThreadWaker(thread::current())));
    let mut cx = Context::from_waker(&waker);
    loop {
        match fut.as_mut().poll(&mut cx) {
            Poll::Ready(value) => return value,
            Poll::Pending => thread::park(), // sleep until someone calls wake
        }
    }
}

async fn pot(members: u64) -> u64 {
    members * 1000
}

fn main() {
    let total = block_on(async {
        let a = pot(12).await;
        a + 50
    });
    println!("{total}");
}
```

It prints `12050`. Twenty lines, and every piece of the machinery is visible. `Box::pin` puts the future on the heap and pins it there. The `Wake` trait (stable since Rust 1.51) lets us make a `Waker` from any type that knows how to wake something; ours unparks the thread. `thread::park` sleeps until an `unpark`, and if the `unpark` came first, `park` returns at once, so a wake that arrives before we sleep is never lost. That is the whole of `block_on`.

What does a real runtime such as tokio add? A *reactor*: a thread or a loop that owns an epoll (or kqueue, or completion port) handle, registers every socket the futures are waiting on, and calls the right waker when the kernel says a socket is ready. Timers. Async versions of `TcpStream` and friends whose futures register themselves with the reactor. And a scheduler that runs thousands of futures, each a *task*, across a few threads, stealing work from busy threads for idle ones. All of that is engineering on top of the twenty lines above. None of it changes the contract: poll, `Ready` or `Pending`, and a waker that is always called.

**The isomorphism.** Watch a Kamukunji smith with several pieces in the fire at once: a jiko door, two grate bars, a handle for one of Nyambura's frying pans. He does not stand over one piece staring at it until it is hot; that would be one thread per piece, and his fire would be full of smiths. He puts them all in the coals and goes about his work. Every so often he looks over (that is a poll), and a piece that is still dull grey goes back (`Pending`). When a piece reaches the colour he wants, its glow catches his eye across the shed; that glow is the waker, the signal that says "look at me now", and he does not need to keep checking a piece that has not glowed. He takes it out, works it until it needs heat again, and puts it back, remembering exactly which blows he has struck and which remain; that memory is the state machine the compiler writes for each future. The smith's round, from fire to anvil to fire, looking only at what has glowed, is the executor. And one smith tending many irons is precisely one thread running many futures: the work of many, with the hands of one, because most of the time every piece is simply waiting for heat.

**A practitioner's secret.** Never block inside a future. If an async function calls `std::thread::sleep`, or does a slow `std::fs` read, or holds a `std::sync::Mutex` across an `await`, it does not return `Pending` and let the executor move on; it sits on the executor's thread and every other task on that thread stops. It is the smith who, waiting for one piece, holds the tongs in the fire with both hands and lets every other piece burn. Use the runtime's own sleep and I/O (`tokio::time::sleep`, `tokio::fs`), and push truly blocking work to a thread made for it (`tokio::task::spawn_blocking`). The second secret is its mirror: a hand-written future that returns `Pending` without arranging for its waker to be called will never be polled again. The program does not crash. It simply waits forever, like an iron pushed to the back of the coals where its glow can never be seen.

**Your turn.** The exercise has a hand-written future that becomes ready after a fixed number of polls, waking itself each time, and an async block that awaits two of them in turn.

```rust-exercise
//! task: Chebet's and Kiprono's contributions arrive over a slow connection: each `Contribution` future is Ready only after a set number of polls, and wakes itself every time it says Pending. The async block awaits Chebet, then Kiprono, and adds them. The executor `block_on` also counts how many times it polled the outer future. As written it calls `poll` on the bare future, which does not compile: `poll` needs a pinned future. Pin it so the executor can poll it in a loop, and run it.
//! expect: Chebet: poll 1, pending
//! expect: Chebet: poll 2, ready
//! expect: Kiprono: poll 1, pending
//! expect: Kiprono: poll 2, pending
//! expect: Kiprono: poll 3, ready
//! expect: executor polled the outer future 4 times
//! expect: total: 2000
//! hint: `let mut fut = Box::pin(fut);` and then `fut.as_mut().poll(&mut cx)` inside the loop. The outer future is polled 4 times while its two inner futures are polled 5 times between them: the poll that finishes Chebet goes straight on to Kiprono's first.
use std::future::Future;
use std::pin::Pin;
use std::sync::Arc;
use std::task::{Context, Poll, Wake, Waker};
use std::thread::{self, Thread};

struct Contribution {
    name: &'static str,
    amount: u64,
    polls_needed: u32,
    polls: u32,
}

impl Future for Contribution {
    type Output = u64;
    fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<u64> {
        self.polls += 1;
        if self.polls < self.polls_needed {
            println!("{}: poll {}, pending", self.name, self.polls);
            cx.waker().wake_by_ref(); // "look at me again"
            Poll::Pending
        } else {
            println!("{}: poll {}, ready", self.name, self.polls);
            Poll::Ready(self.amount)
        }
    }
}

fn pay(name: &'static str, amount: u64, polls_needed: u32) -> Contribution {
    Contribution { name, amount, polls_needed, polls: 0 }
}

struct ThreadWaker(Thread);

impl Wake for ThreadWaker {
    fn wake(self: Arc<Self>) {
        self.0.unpark();
    }
}

fn block_on<F: Future>(fut: F) -> (F::Output, u32) {
    let mut fut = fut;
    let waker = Waker::from(Arc::new(ThreadWaker(thread::current())));
    let mut cx = Context::from_waker(&waker);
    let mut polls = 0;
    loop {
        polls += 1;
        match fut.poll(&mut cx) {
            Poll::Ready(value) => return (value, polls),
            Poll::Pending => thread::park(),
        }
    }
}

fn main() {
    let (total, polls) = block_on(async {
        let a = pay("Chebet", 1000, 2).await;
        let b = pay("Kiprono", 1000, 3).await;
        a + b
    });
    println!("executor polled the outer future {polls} times");
    println!("total: {total}");
}
```

```rust-solution
use std::future::Future;
use std::pin::Pin;
use std::sync::Arc;
use std::task::{Context, Poll, Wake, Waker};
use std::thread::{self, Thread};

struct Contribution {
    name: &'static str,
    amount: u64,
    polls_needed: u32,
    polls: u32,
}

impl Future for Contribution {
    type Output = u64;
    fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<u64> {
        self.polls += 1;
        if self.polls < self.polls_needed {
            println!("{}: poll {}, pending", self.name, self.polls);
            cx.waker().wake_by_ref(); // "look at me again"
            Poll::Pending
        } else {
            println!("{}: poll {}, ready", self.name, self.polls);
            Poll::Ready(self.amount)
        }
    }
}

fn pay(name: &'static str, amount: u64, polls_needed: u32) -> Contribution {
    Contribution { name, amount, polls_needed, polls: 0 }
}

struct ThreadWaker(Thread);

impl Wake for ThreadWaker {
    fn wake(self: Arc<Self>) {
        self.0.unpark();
    }
}

fn block_on<F: Future>(fut: F) -> (F::Output, u32) {
    let mut fut = Box::pin(fut);
    let waker = Waker::from(Arc::new(ThreadWaker(thread::current())));
    let mut cx = Context::from_waker(&waker);
    let mut polls = 0;
    loop {
        polls += 1;
        match fut.as_mut().poll(&mut cx) {
            Poll::Ready(value) => return (value, polls),
            Poll::Pending => thread::park(),
        }
    }
}

fn main() {
    let (total, polls) = block_on(async {
        let a = pay("Chebet", 1000, 2).await;
        let b = pay("Kiprono", 1000, 3).await;
        a + b
    });
    println!("executor polled the outer future {polls} times");
    println!("total: {total}");
}
```

There is something almost comic in how small the executor is, after all the talk of async runtimes as great machines. A loop, a poll, a park. The rest is the compiler doing, patiently and without error, the bookkeeping that C programmers did by hand for decades, and the waker carrying one bit of news, "look at me now", across the gap between the kernel and your code. One hand, many irons, nothing forgotten: the old craft of the forge, rediscovered in a language that can prove you kept your place in every piece.

---

## Part VIII: The Language Inside the Language

### Letter 41: On the Lexer and the Sorting of Scrap

Dear Reader,

At the chama's last meeting the members argued for an hour about the fine. Wekesa said fifty shillings was too little to make anyone punctual; Chebet said a smith delayed by a customer should not be punished like a smith who simply slept late; Achieng, who as treasurer must apply whatever they decide, said only that she wanted the rule written down so plainly that nobody could argue with it afterwards. Then Baraka, the apprentice, asked a question that changed the course of this book: why should the rule live inside the program at all? If the fine is written in Rust, then every time the members change their minds, somebody must change the code, rebuild it and reinstall it on Achieng's phone. If the fine is written as a *sentence* in a small language of its own, the members can change the sentence at the meeting and the program simply reads the new one.

That is the oldest trick in systems programming, and the most powerful: when the rules change more often than the machine, make the rules data. Kernighan and Pike built a little calculator language called hoc, chapter by chapter, in *The Unix Programming Environment*; K&R's own book builds a calculator in its fourth chapter and a recursive reader of C declarations in its fifth. Unix is full of little languages: the patterns of grep, the programs of awk, the scripts of sed, the format strings of printf. Each one lets a person say in one line what would take a page of C. In this part of the book we build one for the chama, in three steps, one letter each: the *lexer*, which turns characters into words; the *parser*, which turns words into the shape of a sentence; and the *interpreter*, which makes the sentence run.

**The language.** The rules language is tiny on purpose. It has whole numbers; names such as `late`, `amount` and `members`; the four arithmetic signs `+ - * /`; parentheses; the comparisons `<`, `>` and `==`; and the three keywords `if`, `then` and `else`. Truth is a number, as in C: a comparison gives 1 or 0, and `late` is a variable the program sets to 1 or 0. Three sentences show it all:

```text
members * 1000
if late then 50 else 0
if amount > 2000 then amount / 10 else 0
```

The first is the pot. The second is the fine. The third is a proposal Wekesa brought to the meeting: charge the 10% interest only on loans above two thousand shillings. Whether the chama adopts it is the members' business; that the program can *try* it before they vote is ours.

**What a lexer does.** Look at `if amount > 2000 then amount / 10 else 0` as the machine sees it: forty bytes, nothing more. Before anything can understand it, something must cut it into pieces and say what each piece is: here a keyword, here a name, here the number two thousand, here a sign. That something is the lexer (also called a scanner or tokenizer), and its output is a list of *tokens*:

```text
 if   amount   >   2000    then   amount   /   10    else   0
 ──   ──────   ─   ─────   ────   ──────   ─   ───   ────   ─
 If   Ident    Gt  Num     Then   Ident  Slash Num   Else   Num
     "amount"      2000          "amount"      10           0
```

The lexer knows nothing of grammar. It does not know that `then` must follow a condition, or that `/` needs something on each side. It only knows which characters belong together and what kind of thing they make. Spaces separate tokens and are then thrown away. A run of digits is one number. A run of letters is one word, and only *after* the whole word is read does the lexer look it up to see whether it is a keyword. Two characters, `==`, make one token, so on seeing `=` the lexer must peek one character ahead. Anything it does not recognise is an error, reported with its position, so the treasurer can see where she went wrong.

**C, Go and Rust.** In C a token is usually a struct with a tag and some fields that only matter for certain tags, the tagged union done by hand that Letter 20 warned about:

```c
enum kind { NUM, IDENT, PLUS, MINUS, STAR, SLASH, LPAREN, RPAREN,
            LT, GT, EQEQ, IF, THEN, ELSE };

struct token {
    enum kind kind;
    unsigned long num;   /* meaningful only when kind == NUM   */
    char name[32];       /* meaningful only when kind == IDENT */
};
```

Nothing stops C code from reading `name` on a `PLUS` token, and nothing stops a name of forty characters from overflowing `name[32]`. In Go, Pike gave a much-watched talk in 2011 on lexical scanning, describing the lexer Go's template package uses: each state of the scanner is a function that returns the next state, and the tokens are sent out on a channel to the parser, so lexer and parser run like two smiths in a pipeline. In Rust the token is an enum with data, and the compiler guarantees that a number is only ever read from a `Num` and a name only from an `Ident`. Law V again: the type tells the truth about what each token carries.

**The build.**

```rust
#[derive(Debug, Clone, PartialEq)]
enum Token {
    Num(u64),
    Ident(String),
    Plus, Minus, Star, Slash,
    LParen, RParen,
    Lt, Gt, EqEq,
    If, Then, Else,
}

fn lex(src: &str) -> Result<Vec<Token>, String> {
    let bytes = src.as_bytes();
    let mut tokens = Vec::new();
    let mut i = 0;
    while i < bytes.len() {
        let c = bytes[i];
        if c.is_ascii_whitespace() {
            i += 1; // spaces separate tokens and are then thrown away
        } else if c.is_ascii_digit() {
            let start = i;
            while i < bytes.len() && bytes[i].is_ascii_digit() {
                i += 1;
            }
            let n = src[start..i].parse().map_err(|_| format!("number too big at {start}"))?;
            tokens.push(Token::Num(n));
        } else if c.is_ascii_alphabetic() || c == b'_' {
            let start = i;
            while i < bytes.len() && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_') {
                i += 1;
            }
            tokens.push(match &src[start..i] {
                "if" => Token::If,
                "then" => Token::Then,
                "else" => Token::Else,
                word => Token::Ident(word.to_string()),
            });
        } else {
            let (token, width) = match (c, bytes.get(i + 1)) {
                (b'=', Some(b'=')) => (Token::EqEq, 2),
                (b'+', _) => (Token::Plus, 1),
                (b'-', _) => (Token::Minus, 1),
                (b'*', _) => (Token::Star, 1),
                (b'/', _) => (Token::Slash, 1),
                (b'(', _) => (Token::LParen, 1),
                (b')', _) => (Token::RParen, 1),
                (b'<', _) => (Token::Lt, 1),
                (b'>', _) => (Token::Gt, 1),
                _ => return Err(format!("unexpected '{}' at {i}", src[i..].chars().next().unwrap())),
            };
            tokens.push(token);
            i += width;
        }
    }
    Ok(tokens)
}

fn main() {
    println!("{:?}", lex("if amount > 2000 then amount / 10 else 0"));
}
```

It prints `Ok([If, Ident("amount"), Gt, Num(2000), Then, Ident("amount"), Slash, Num(10), Else, Num(0)])`.

A few things deserve a second look. The lexer walks *bytes*, not characters. Every character the language accepts is ASCII, and Letter 6 taught you that in UTF-8 an ASCII byte is always a whole character and never part of a longer one, so walking bytes is both fast and safe; the moment the lexer meets a byte it does not accept, it stops at a character boundary and reports the whole character, so a treasurer who types `late × 50` with a real multiplication sign is told `unexpected '×' at 5`, not shown a broken byte. The number is parsed into a `u64`, and a number too big to fit is an error, never a silent wrap (Letter 8). And `match (c, bytes.get(i + 1))` is one character of *lookahead*: the lexer peeks at the next byte without consuming it, which is all it needs to tell `==` from a lone `=`. A lone `=` is an error in this language; the treasurer who writes `members = 12` meant either a comparison or an assignment, and the language has no assignment, so it says so rather than guess.

**The isomorphism.** Scrap arrives at Kamukunji as a heap: flattened oil drums, the door of a matatu, a bed frame, bicycle rims, a tangle of bolts and wire. Nothing can be made from a heap. Before any smith lifts a hammer, the scrap is sorted: sheet into one pile, graded by thickness; rod and angle iron into another, by length; bolts into tins, by size; and what nobody can use is set aside. That sorting is a lexer, part for part. The sorter does not know what will be made from the sheet, a sufuria or a debe or a jiko door, just as the lexer does not know grammar; he only knows what kind of thing each piece is, and sometimes its measure, as `Num(50)` carries its kind and its value. He takes the longest piece that is one thing: a long bar is one bar, not two short ones, as `amount` is one word and `2000` one number, never `20` followed by `00`. Small pieces that belong together, a bolt and its nut, go into the same tin, as `=` and `=` become one `==`. And the piece he cannot classify he does not quietly throw into the sheet pile; he sets it aside and says where it came from, as the lexer reports the unknown character and its position. After sorting, every smith in the row can work faster, because nobody has to dig through a heap again. After lexing, the parser never sees a space, a digit or a byte, only tokens.

**A practitioner's secret.** Read the whole word first, then decide whether it is a keyword. A lexer that tries to recognise keywords as it goes, matching `i` then `f` and declaring an `If`, will one day meet a treasurer who names a variable `iflate` (and someone will), and turn it into the keyword `if` followed by the name `late`, producing a rule that parses and means something nobody wrote. Scanning the longest run of letters and only then looking it up in the keyword table, as our lexer does, is called *maximal munch*, and it is the reason `iflate` stays one honest name. The same principle tells you to check for `==` before `=`: longest match first, always.

**Your turn.** The starter lexer has forgotten its keyword table and does not know `==`.

```rust-exercise
//! task: The treasurer of the Kamukunji Smiths' Chama writes rules such as `if late then 50 else 0`. The starter lexer turns every word into an Ident, so the keywords if, then and else never appear, and it does not know the two-character token `==`. Add the keyword lookup (after reading the whole word) and the `==` case (one byte of lookahead), so that the seven rules below tokenize as shown, including the two honest errors and the name `iflate`.
//! expect: [If, Ident("late"), Then, Num(50), Else, Num(0)]
//! expect: [Ident("members"), Star, Num(1000)]
//! expect: [If, Ident("amount"), Gt, Num(2000), Then, Ident("amount"), Slash, Num(10), Else, Num(0)]
//! expect: [Ident("amount"), EqEq, Num(2000)]
//! expect: error: unexpected '=' at 8
//! expect: error: unexpected '×' at 5
//! expect: [Ident("iflate")]
//! hint: After the loop that reads a whole word, `match &src[start..i] { "if" => Token::If, "then" => Token::Then, "else" => Token::Else, word => Token::Ident(word.to_string()) }`. For `==`, add `(b'=', Some(b'=')) => (Token::EqEq, 2)` to the match on `(c, bytes.get(i + 1))`.
#[derive(Debug, Clone, PartialEq)]
enum Token {
    Num(u64),
    Ident(String),
    Plus, Minus, Star, Slash,
    LParen, RParen,
    Lt, Gt, EqEq,
    If, Then, Else,
}

fn lex(src: &str) -> Result<Vec<Token>, String> {
    let bytes = src.as_bytes();
    let mut tokens = Vec::new();
    let mut i = 0;
    while i < bytes.len() {
        let c = bytes[i];
        if c.is_ascii_whitespace() {
            i += 1;
        } else if c.is_ascii_digit() {
            let start = i;
            while i < bytes.len() && bytes[i].is_ascii_digit() {
                i += 1;
            }
            let n = src[start..i].parse().map_err(|_| format!("number too big at {start}"))?;
            tokens.push(Token::Num(n));
        } else if c.is_ascii_alphabetic() || c == b'_' {
            let start = i;
            while i < bytes.len() && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_') {
                i += 1;
            }
            tokens.push(Token::Ident(src[start..i].to_string()));
        } else {
            let (token, width) = match (c, bytes.get(i + 1)) {
                (b'+', _) => (Token::Plus, 1),
                (b'-', _) => (Token::Minus, 1),
                (b'*', _) => (Token::Star, 1),
                (b'/', _) => (Token::Slash, 1),
                (b'(', _) => (Token::LParen, 1),
                (b')', _) => (Token::RParen, 1),
                (b'<', _) => (Token::Lt, 1),
                (b'>', _) => (Token::Gt, 1),
                _ => return Err(format!("unexpected '{}' at {i}", src[i..].chars().next().unwrap())),
            };
            tokens.push(token);
            i += width;
        }
    }
    Ok(tokens)
}

fn main() {
    for rule in [
        "if late then 50 else 0",
        "members * 1000",
        "if amount > 2000 then amount / 10 else 0",
        "amount == 2000",
        "members = 12",
        "late × 50",
        "iflate",
    ] {
        match lex(rule) {
            Ok(tokens) => println!("{tokens:?}"),
            Err(e) => println!("error: {e}"),
        }
    }
}
```

```rust-solution
#[derive(Debug, Clone, PartialEq)]
enum Token {
    Num(u64),
    Ident(String),
    Plus, Minus, Star, Slash,
    LParen, RParen,
    Lt, Gt, EqEq,
    If, Then, Else,
}

fn lex(src: &str) -> Result<Vec<Token>, String> {
    let bytes = src.as_bytes();
    let mut tokens = Vec::new();
    let mut i = 0;
    while i < bytes.len() {
        let c = bytes[i];
        if c.is_ascii_whitespace() {
            i += 1;
        } else if c.is_ascii_digit() {
            let start = i;
            while i < bytes.len() && bytes[i].is_ascii_digit() {
                i += 1;
            }
            let n = src[start..i].parse().map_err(|_| format!("number too big at {start}"))?;
            tokens.push(Token::Num(n));
        } else if c.is_ascii_alphabetic() || c == b'_' {
            let start = i;
            while i < bytes.len() && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_') {
                i += 1;
            }
            tokens.push(match &src[start..i] {
                "if" => Token::If,
                "then" => Token::Then,
                "else" => Token::Else,
                word => Token::Ident(word.to_string()),
            });
        } else {
            let (token, width) = match (c, bytes.get(i + 1)) {
                (b'=', Some(b'=')) => (Token::EqEq, 2),
                (b'+', _) => (Token::Plus, 1),
                (b'-', _) => (Token::Minus, 1),
                (b'*', _) => (Token::Star, 1),
                (b'/', _) => (Token::Slash, 1),
                (b'(', _) => (Token::LParen, 1),
                (b')', _) => (Token::RParen, 1),
                (b'<', _) => (Token::Lt, 1),
                (b'>', _) => (Token::Gt, 1),
                _ => return Err(format!("unexpected '{}' at {i}", src[i..].chars().next().unwrap())),
            };
            tokens.push(token);
            i += width;
        }
    }
    Ok(tokens)
}

fn main() {
    for rule in [
        "if late then 50 else 0",
        "members * 1000",
        "if amount > 2000 then amount / 10 else 0",
        "amount == 2000",
        "members = 12",
        "late × 50",
        "iflate",
    ] {
        match lex(rule) {
            Ok(tokens) => println!("{tokens:?}"),
            Err(e) => println!("error: {e}"),
        }
    }
}
```

It is a small thing, a loop that sorts characters into piles. Yet every language you have ever used, every compiler and shell and browser, begins with exactly this loop, and the machine you are reading these words on ran one a moment ago to understand the page. The first act of understanding is not insight but sorting: seeing which marks belong together and what kind of thing they make. Whoever cut the notches of the Ishango bone and grouped them into counts was doing the same work.

### Letter 42: On the Parser and the Shape of a Sentence

Dear Reader,

The lexer of the last letter sorted the treasurer's rule into tokens, the way scrap is sorted into piles. But a pile of sorted pieces is not yet a jiko, and a list of tokens is not yet a meaning. Consider `50 + members * 1000`. The tokens are `Num(50) Plus Ident("members") Star Num(1000)`, in that order. Is this fifty added to the pot, giving 12,050? Or is it fifty-plus-twelve, times a thousand, giving 62,000? The tokens alone do not say. What says it is the *shape* of the sentence, which parts belong together, and finding that shape is the work of the parser.

Every speaker does this without thinking. A Swahili speaker who hears *kitabu kizuri kimepotea*, "the good book is lost", knows at once that *kizuri* (good) belongs to *kitabu* (book) and that *kimepotea* (is lost) says something about it, because all three carry the same *ki-* of the noun's class. Make it plural and every word changes together: *vitabu vizuri vimepotea*. The agreement is the grammar made visible; it tells the listener which words hang together, so no brackets are needed. A possessive chain does the same in a different way: *mtoto wa ndugu wa baba yangu*, the child of the brother of my father, is not a flat list of five words but a tree, with *baba yangu* inside *ndugu wa...*, inside *mtoto wa...*. The listener builds that tree as the words arrive, one at a time, left to right. A parser does exactly the same with tokens.

**The shape, written down.** For arithmetic, the agreement that tells us which parts belong together is *precedence*: multiplication and division bind tighter than addition and subtraction, and comparison binds loosest of all. So `50 + members * 1000` has this shape:

```text
        +                 (+ 50 (* members 1000))
       / \
     50   *
         / \
   members  1000
```

We can write the whole grammar of the rules language in five lines. Each line says what one kind of phrase is made of, and each lower line binds tighter than the one above it:

```text
expr    := 'if' expr 'then' expr 'else' expr  |  compare
compare := sum ( ('<' | '>' | '==') sum )?
sum     := product ( ('+' | '-') product )*
product := atom ( ('*' | '/') atom )*
atom    := NUMBER | NAME | '(' expr ')'
```

Read `sum` aloud: a sum is a product, followed by any number of plus-or-minus-and-another-product. Because a sum is made of products, and a product of atoms, the `*` is always gathered up before the `+` ever sees it. Precedence is not a table of numbers the parser consults; it is built into the shape of the grammar, the way noun class is built into Swahili words. Parentheses go back to the top, `'(' expr ')'`, which is why they can override everything.

**What the machine does: recursive descent.** The most direct way to turn such a grammar into a program is to write *one function per line*. `expr` calls `compare`, `compare` calls `sum`, `sum` calls `product`, `product` calls `atom`, and `atom`, on seeing a `(`, calls `expr` again: the recursion that gives the method its name, *recursive descent*. Each function looks at the next token, decides what to do, and returns a piece of tree. There is no magic and no generated table; you can read the parser and the grammar side by side. K&R's `dcl` program, which reads C declarations, is a recursive-descent parser; Go's own parser in the standard library is written by hand this way; so is the parser inside `rustc`. Tools that generate parsers from grammars exist (yacc in C's world, which Kernighan and Pike used for hoc), and for big languages they have their place, but a language the size of ours deserves a parser you can read in one sitting.

**The tree as a type.** The result of parsing is an *abstract syntax tree*: abstract because the parentheses and keywords are gone, leaving only the structure. In Rust it is an enum, and here we meet a rule from Letter 13 in new clothes. Try to write the tree naively:

```text
enum Expr {
    Num(u64),
    Bin(char, Expr, Expr),
}
```

and the compiler says:

```text
error[E0072]: recursive type `Expr` has infinite size
 --> src/main.rs:1:1
  |
1 | enum Expr {
  | ^^^^^^^^^
2 |     Num(u64),
3 |     Bin(char, Expr, Expr),
  |               ---- recursive without indirection
  |
help: insert some indirection (e.g., a `Box`, `Rc`, or `&`) to break the cycle
```

An `Expr` that contains two `Expr`s inline would need to be bigger than itself. A `Box<Expr>` is a pointer, eight bytes on a 64-bit machine, to a child on the heap, so every node has a known size and the tree can be as deep as the sentence needs. In C you would write `struct expr *left, *right;` and call `malloc` for every node and `free` for every node, and get one of them wrong sooner or later; in Rust, `Box` frees the whole tree when its root is dropped (Letter 18), node by node, with no code from you.

**The build.** Here is the parser, sitting on the lexer of Letter 41. Each function carries its grammar line as a comment.

```rust
// The Token enum and lex() of Letter 41 go here, unchanged.

#[derive(Debug, Clone, Copy, PartialEq)]
enum Op { Add, Sub, Mul, Div, Lt, Gt, Eq }

#[derive(Debug)]
enum Expr {
    Num(u64),
    Var(String),
    Bin(Op, Box<Expr>, Box<Expr>),
    If(Box<Expr>, Box<Expr>, Box<Expr>),
}

struct Parser {
    tokens: Vec<Token>,
    pos: usize,
}

impl Parser {
    fn peek(&self) -> Option<&Token> {
        self.tokens.get(self.pos)
    }

    fn next(&mut self) -> Option<Token> {
        let t = self.tokens.get(self.pos).cloned();
        self.pos += 1;
        t
    }

    fn expect(&mut self, want: Token) -> Result<(), String> {
        match self.next() {
            Some(t) if t == want => Ok(()),
            other => Err(format!("expected {want:?}, found {other:?}")),
        }
    }

    // expr := 'if' expr 'then' expr 'else' expr | compare
    fn expr(&mut self) -> Result<Expr, String> {
        if self.peek() == Some(&Token::If) {
            self.next();
            let cond = self.expr()?;
            self.expect(Token::Then)?;
            let yes = self.expr()?;
            self.expect(Token::Else)?;
            let no = self.expr()?;
            return Ok(Expr::If(Box::new(cond), Box::new(yes), Box::new(no)));
        }
        self.compare()
    }

    // compare := sum (('<' | '>' | '==') sum)?
    fn compare(&mut self) -> Result<Expr, String> {
        let left = self.sum()?;
        let op = match self.peek() {
            Some(Token::Lt) => Op::Lt,
            Some(Token::Gt) => Op::Gt,
            Some(Token::EqEq) => Op::Eq,
            _ => return Ok(left),
        };
        self.next();
        let right = self.sum()?;
        Ok(Expr::Bin(op, Box::new(left), Box::new(right)))
    }

    // sum := product (('+' | '-') product)*
    fn sum(&mut self) -> Result<Expr, String> {
        let mut left = self.product()?;
        loop {
            let op = match self.peek() {
                Some(Token::Plus) => Op::Add,
                Some(Token::Minus) => Op::Sub,
                _ => return Ok(left),
            };
            self.next();
            let right = self.product()?;
            left = Expr::Bin(op, Box::new(left), Box::new(right));
        }
    }

    // product := atom (('*' | '/') atom)*
    fn product(&mut self) -> Result<Expr, String> {
        let mut left = self.atom()?;
        loop {
            let op = match self.peek() {
                Some(Token::Star) => Op::Mul,
                Some(Token::Slash) => Op::Div,
                _ => return Ok(left),
            };
            self.next();
            let right = self.atom()?;
            left = Expr::Bin(op, Box::new(left), Box::new(right));
        }
    }

    // atom := NUM | IDENT | '(' expr ')'
    fn atom(&mut self) -> Result<Expr, String> {
        match self.next() {
            Some(Token::Num(n)) => Ok(Expr::Num(n)),
            Some(Token::Ident(name)) => Ok(Expr::Var(name)),
            Some(Token::LParen) => {
                let inner = self.expr()?;
                self.expect(Token::RParen)?;
                Ok(inner)
            }
            Some(t) => Err(format!("expected a number, a name or '(', found {t:?}")),
            None => Err("expected a number, a name or '(', found the end".to_string()),
        }
    }
}

fn parse(src: &str) -> Result<Expr, String> {
    let mut p = Parser { tokens: lex(src)?, pos: 0 };
    let e = p.expr()?;
    match p.peek() {
        None => Ok(e),
        Some(t) => Err(format!("unexpected {t:?} after the end of the rule")),
    }
}

impl std::fmt::Display for Expr {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        match self {
            Expr::Num(n) => write!(f, "{n}"),
            Expr::Var(name) => write!(f, "{name}"),
            Expr::Bin(op, l, r) => {
                let sym = match op {
                    Op::Add => "+", Op::Sub => "-", Op::Mul => "*", Op::Div => "/",
                    Op::Lt => "<", Op::Gt => ">", Op::Eq => "==",
                };
                write!(f, "({sym} {l} {r})")
            }
            Expr::If(c, y, n) => write!(f, "(if {c} {y} {n})"),
        }
    }
}

fn main() {
    let tree = parse("members * 1000 + 50").unwrap();
    println!("{tree}");
    println!("{tree:?}");
}
```

It prints `(+ (* members 1000) 50)` and then the same tree in Rust's debug form, `Bin(Add, Bin(Mul, Var("members"), Num(1000)), Num(50))`. The `Display` implementation writes trees in the bracketed prefix form of Lisp, operator first, because it shows the shape without any precedence rules at all: there is exactly one way to read `(+ 50 (* members 1000))`.

Look at the loop in `sum`. After reading one product it keeps going while it sees `+` or `-`, each time making the tree built *so far* the left child of the new node. That is what makes subtraction come out right. `12000 - 1000 - 50` must mean `(12000 - 1000) - 50`, which is 10,950. Had we written the rule the tempting way, `sum := product '-' sum`, the parser would build `12000 - (1000 - 50)`, which is 11,050, and the chama's books would be wrong by a hundred shillings with no error anywhere. The loop gives *left associativity*, which is what arithmetic means. The `if` rule recurses on `expr` for its three parts, so an `if` may sit inside another `if`, and a comparison is allowed only once per level, so `a < b < c` is an error rather than a puzzle.

Finally, `parse` checks that the whole input was used. A parser that reads `members * 1000 50`, builds the tree for `members * 1000`, and quietly ignores the `50` has not parsed the treasurer's rule; it has parsed a different, shorter rule, and that is worse than an error.

**The isomorphism.** The shape of a sentence and the shape of a parse tree are the same structure. A listener receives words one at a time, as the parser receives tokens; she does not wait for the end to begin building meaning, and neither does the parser. Swahili's noun-class agreement tells her which words bind together, as precedence tells the parser that `*` gathers its neighbours before `+` can. A possessive chain nests one phrase inside another, as `atom` nests an `expr` inside parentheses, and she follows the nesting without losing her place because each phrase is finished before the one around it continues, which is exactly the discipline of a recursive call that returns before its caller goes on. And when a sentence breaks the grammar, when a word arrives that no reading can fit, a native speaker does not quietly invent a meaning; she stops and asks, as our parser stops with `expected a number, a name or '(', found the end`. Grammar is the agreement that lets a stream of words become a shape in two minds at once. A parser is that agreement, written down so precisely that a machine can keep it.

**A practitioner's secret.** Write the grammar first, as comments, one line per rule, and only then write one function per line underneath. When the parser misbehaves, the bug is almost always a function that does not match its line. And watch for *left recursion*: a rule like `sum := sum '+' product` looks natural on paper, but a function for it calls itself first, before consuming any token, and recurses until the stack overflows. Every left-recursive rule becomes a loop, as `sum` and `product` are above. When your language grows many levels of operators, look up *Pratt parsing* (precedence climbing): the same idea, with the levels in a small table instead of one function each.

**Your turn.** The starter parser has one level for all four arithmetic signs, so it reads strictly left to right.

```rust-exercise
//! task: The Kamukunji Smiths' Chama treasurer's rules must be parsed with the right shape. In this starter (with the lexer folded small), `sum` treats + - * / all alike, so `50 + members * 1000` comes out as `(* (+ 50 members) 1000)`: fifty added to the member count, times a thousand. Split it into two levels, `sum` over `product` and `product` over `atom`, so that * and / bind tighter than + and -, and print the five trees below.
//! expect: (+ (* members 1000) 50)
//! expect: (+ 50 (* members 1000))
//! expect: (* members (+ 1000 50))
//! expect: (if (> amount 2000) (/ amount 10) 0)
//! expect: error: expected a number, a name or '(', found the end
//! hint: Make `sum` loop over `'+' | '-'` calling `self.product()` for each operand, and add a `product` function that loops over `'*' | '/'` calling `self.atom()`. Keep the loops: they give left associativity.
#[derive(Clone, Debug, PartialEq)]
enum Tok { Num(u64), Id(String), Sym(char), EqEq, If, Then, Else }

// The lexer of Letter 41, folded small.
fn lex(s: &str) -> Result<Vec<Tok>, String> {
    let b = s.as_bytes();
    let (mut out, mut i) = (Vec::new(), 0);
    while i < b.len() {
        let start = i;
        if b[i].is_ascii_whitespace() {
            i += 1;
        } else if b[i].is_ascii_digit() {
            while i < b.len() && b[i].is_ascii_digit() { i += 1; }
            out.push(Tok::Num(s[start..i].parse().map_err(|_| "number too big")?));
        } else if b[i].is_ascii_alphabetic() {
            while i < b.len() && b[i].is_ascii_alphanumeric() { i += 1; }
            out.push(match &s[start..i] {
                "if" => Tok::If, "then" => Tok::Then, "else" => Tok::Else,
                w => Tok::Id(w.to_string()),
            });
        } else if s[i..].starts_with("==") {
            out.push(Tok::EqEq);
            i += 2;
        } else if "+-*/()<>".contains(b[i] as char) {
            out.push(Tok::Sym(b[i] as char));
            i += 1;
        } else {
            return Err(format!("unexpected character at {i}"));
        }
    }
    Ok(out)
}

enum Expr {
    Num(u64),
    Var(String),
    Bin(char, Box<Expr>, Box<Expr>),
    If(Box<Expr>, Box<Expr>, Box<Expr>),
}

struct Parser { tokens: Vec<Tok>, pos: usize }

impl Parser {
    fn peek(&self) -> Option<&Tok> { self.tokens.get(self.pos) }

    fn eat(&mut self, want: &Tok) -> bool {
        if self.peek() == Some(want) { self.pos += 1; true } else { false }
    }

    fn need(&mut self, want: Tok) -> Result<(), String> {
        if self.eat(&want) { Ok(()) } else { Err(format!("expected {want:?}")) }
    }

    // expr := 'if' expr 'then' expr 'else' expr | compare
    fn expr(&mut self) -> Result<Expr, String> {
        if self.eat(&Tok::If) {
            let c = self.expr()?;
            self.need(Tok::Then)?;
            let y = self.expr()?;
            self.need(Tok::Else)?;
            let n = self.expr()?;
            return Ok(Expr::If(Box::new(c), Box::new(y), Box::new(n)));
        }
        self.compare()
    }

    // compare := sum (('<' | '>' | '==') sum)?
    fn compare(&mut self) -> Result<Expr, String> {
        let left = self.sum()?;
        let op = match self.peek() {
            Some(Tok::Sym('<')) => '<',
            Some(Tok::Sym('>')) => '>',
            Some(Tok::EqEq) => '=',
            _ => return Ok(left),
        };
        self.pos += 1;
        Ok(Expr::Bin(op, Box::new(left), Box::new(self.sum()?)))
    }

    // sum := atom (('+' | '-' | '*' | '/') atom)*
    fn sum(&mut self) -> Result<Expr, String> {
        let mut left = self.atom()?;
        while let Some(Tok::Sym(op @ ('+' | '-' | '*' | '/'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.atom()?));
        }
        Ok(left)
    }

    // atom := NUM | IDENT | '(' expr ')'
    fn atom(&mut self) -> Result<Expr, String> {
        let t = self.peek().cloned();
        self.pos += 1;
        match t {
            Some(Tok::Num(n)) => Ok(Expr::Num(n)),
            Some(Tok::Id(name)) => Ok(Expr::Var(name)),
            Some(Tok::Sym('(')) => {
                let inner = self.expr()?;
                self.need(Tok::Sym(')'))?;
                Ok(inner)
            }
            Some(t) => Err(format!("expected a number, a name or '(', found {t:?}")),
            None => Err("expected a number, a name or '(', found the end".to_string()),
        }
    }
}

fn parse(src: &str) -> Result<Expr, String> {
    let mut p = Parser { tokens: lex(src)?, pos: 0 };
    let tree = p.expr()?;
    match p.peek() {
        None => Ok(tree),
        Some(t) => Err(format!("unexpected {t:?} after the end of the rule")),
    }
}

fn show(e: &Expr) -> String {
    match e {
        Expr::Num(n) => n.to_string(),
        Expr::Var(name) => name.clone(),
        Expr::Bin('=', l, r) => format!("(== {} {})", show(l), show(r)),
        Expr::Bin(op, l, r) => format!("({op} {} {})", show(l), show(r)),
        Expr::If(c, y, n) => format!("(if {} {} {})", show(c), show(y), show(n)),
    }
}

fn main() {
    for rule in [
        "members * 1000 + 50",
        "50 + members * 1000",
        "members * (1000 + 50)",
        "if amount > 2000 then amount / 10 else 0",
        "members *",
    ] {
        match parse(rule) {
            Ok(tree) => println!("{}", show(&tree)),
            Err(e) => println!("error: {e}"),
        }
    }
}
```

```rust-solution
#[derive(Clone, Debug, PartialEq)]
enum Tok { Num(u64), Id(String), Sym(char), EqEq, If, Then, Else }

// The lexer of Letter 41, folded small.
fn lex(s: &str) -> Result<Vec<Tok>, String> {
    let b = s.as_bytes();
    let (mut out, mut i) = (Vec::new(), 0);
    while i < b.len() {
        let start = i;
        if b[i].is_ascii_whitespace() {
            i += 1;
        } else if b[i].is_ascii_digit() {
            while i < b.len() && b[i].is_ascii_digit() { i += 1; }
            out.push(Tok::Num(s[start..i].parse().map_err(|_| "number too big")?));
        } else if b[i].is_ascii_alphabetic() {
            while i < b.len() && b[i].is_ascii_alphanumeric() { i += 1; }
            out.push(match &s[start..i] {
                "if" => Tok::If, "then" => Tok::Then, "else" => Tok::Else,
                w => Tok::Id(w.to_string()),
            });
        } else if s[i..].starts_with("==") {
            out.push(Tok::EqEq);
            i += 2;
        } else if "+-*/()<>".contains(b[i] as char) {
            out.push(Tok::Sym(b[i] as char));
            i += 1;
        } else {
            return Err(format!("unexpected character at {i}"));
        }
    }
    Ok(out)
}

enum Expr {
    Num(u64),
    Var(String),
    Bin(char, Box<Expr>, Box<Expr>),
    If(Box<Expr>, Box<Expr>, Box<Expr>),
}

struct Parser { tokens: Vec<Tok>, pos: usize }

impl Parser {
    fn peek(&self) -> Option<&Tok> { self.tokens.get(self.pos) }

    fn eat(&mut self, want: &Tok) -> bool {
        if self.peek() == Some(want) { self.pos += 1; true } else { false }
    }

    fn need(&mut self, want: Tok) -> Result<(), String> {
        if self.eat(&want) { Ok(()) } else { Err(format!("expected {want:?}")) }
    }

    // expr := 'if' expr 'then' expr 'else' expr | compare
    fn expr(&mut self) -> Result<Expr, String> {
        if self.eat(&Tok::If) {
            let c = self.expr()?;
            self.need(Tok::Then)?;
            let y = self.expr()?;
            self.need(Tok::Else)?;
            let n = self.expr()?;
            return Ok(Expr::If(Box::new(c), Box::new(y), Box::new(n)));
        }
        self.compare()
    }

    // compare := sum (('<' | '>' | '==') sum)?
    fn compare(&mut self) -> Result<Expr, String> {
        let left = self.sum()?;
        let op = match self.peek() {
            Some(Tok::Sym('<')) => '<',
            Some(Tok::Sym('>')) => '>',
            Some(Tok::EqEq) => '=',
            _ => return Ok(left),
        };
        self.pos += 1;
        Ok(Expr::Bin(op, Box::new(left), Box::new(self.sum()?)))
    }

    // sum := product (('+' | '-') product)*
    fn sum(&mut self) -> Result<Expr, String> {
        let mut left = self.product()?;
        while let Some(Tok::Sym(op @ ('+' | '-'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.product()?));
        }
        Ok(left)
    }

    // product := atom (('*' | '/') atom)*
    fn product(&mut self) -> Result<Expr, String> {
        let mut left = self.atom()?;
        while let Some(Tok::Sym(op @ ('*' | '/'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.atom()?));
        }
        Ok(left)
    }

    // atom := NUM | IDENT | '(' expr ')'
    fn atom(&mut self) -> Result<Expr, String> {
        let t = self.peek().cloned();
        self.pos += 1;
        match t {
            Some(Tok::Num(n)) => Ok(Expr::Num(n)),
            Some(Tok::Id(name)) => Ok(Expr::Var(name)),
            Some(Tok::Sym('(')) => {
                let inner = self.expr()?;
                self.need(Tok::Sym(')'))?;
                Ok(inner)
            }
            Some(t) => Err(format!("expected a number, a name or '(', found {t:?}")),
            None => Err("expected a number, a name or '(', found the end".to_string()),
        }
    }
}

fn parse(src: &str) -> Result<Expr, String> {
    let mut p = Parser { tokens: lex(src)?, pos: 0 };
    let tree = p.expr()?;
    match p.peek() {
        None => Ok(tree),
        Some(t) => Err(format!("unexpected {t:?} after the end of the rule")),
    }
}

fn show(e: &Expr) -> String {
    match e {
        Expr::Num(n) => n.to_string(),
        Expr::Var(name) => name.clone(),
        Expr::Bin('=', l, r) => format!("(== {} {})", show(l), show(r)),
        Expr::Bin(op, l, r) => format!("({op} {} {})", show(l), show(r)),
        Expr::If(c, y, n) => format!("(if {} {} {})", show(c), show(y), show(n)),
    }
}

fn main() {
    for rule in [
        "members * 1000 + 50",
        "50 + members * 1000",
        "members * (1000 + 50)",
        "if amount > 2000 then amount / 10 else 0",
        "members *",
    ] {
        match parse(rule) {
            Ok(tree) => println!("{}", show(&tree)),
            Err(e) => println!("error: {e}"),
        }
    }
}
```

There is a quiet wonder in this. Five lines of grammar, five small functions, and a flat row of tokens rises into a tree with exactly the shape the treasurer meant, every time, for every sentence anyone will ever write in the language. The same principle that lets a child in Mombasa understand a sentence she has never heard before, that finite rules generate unbounded meaning, is the principle that lets the parser handle rules nobody has written yet. Language was always a machine for building trees; we have only taught the other machine to do it too.

### Letter 43: On the Interpreter and the Rule That Runs

Dear Reader,

We have sorted the treasurer's rule into tokens and raised the tokens into a tree. The tree has the right shape, but it does nothing yet; it is a rule written down, not a rule applied. This letter makes it run. Given the tree for `if late then 50 else 0` and the facts of a case (Otieno was late), it must produce a number (fifty shillings) or an honest error. The program that does this is an *interpreter*, and the surprise of this letter is how little of it there is.

**What problem it solves.** Rust is compiled before the chama ever meets. The rules are decided at the meeting. Something must stand between them: a program, compiled once, that takes rules written after it was built and carries them out faithfully. That is what every interpreter does, from the shell that runs your commands to the JavaScript engine in your browser. Ours is the smallest honest member of that family.

**What the machine does: walking the tree.** The tree is a recursive structure, so the evaluator is a recursive function with one arm for each kind of node. A number evaluates to itself. A name is looked up in an *environment*, a map from names to values that holds the facts of the case. A binary node evaluates its left child, then its right child, then combines the two. An `if` node evaluates its condition, and then evaluates *only one* of its two branches. That is the whole design, and it is called a *tree-walking interpreter* because it does exactly that: it walks from the root down to the leaves and carries values back up.

```text
eval( (if late 50 0) , {late: 1} )
  eval( late )            → look up "late"   → 1
  1 is not 0, so take the "then" branch
  eval( 50 )              → 50
                                             → 50
```

Two decisions shape the evaluator, and both come from earlier letters. The first is the number type. Money in this book is whole shillings in unsigned integers (Letter 9), so the language computes in `u64`. That means `1000 - 3000` has no answer, and Letter 8 taught us what to do with an arithmetic operation that has no answer: use `checked_sub` and say so, rather than wrap around to eighteen quintillion shillings. Every operation is checked; division by zero is an error; so is overflow. The second decision is that errors are values (Letter 31, and Pike's proverb "Errors are values."). The evaluator returns `Result<u64, String>`, and `?` carries a failure up from any depth of the tree to the treasurer's screen.

In C the evaluator would be a `switch` on the node's tag, with the same arms, and the checks for overflow written by hand, or, more often, not written at all. In Go it would be a type switch over node types, or a method `Eval(env)` on each node type through an interface. In Rust it is a `match` on the enum, and the compiler checks that every kind of node has an arm. Add a new kind of node to `Expr` next year and every `match` that forgot it becomes a compile error, which is what the exercise below will show you.

**The build.**

```rust
// Token, lex(), Op, Expr, Parser and parse() of Letters 41 and 42 go here, unchanged.

use std::collections::HashMap;

fn eval(e: &Expr, env: &HashMap<&str, u64>) -> Result<u64, String> {
    match e {
        Expr::Num(n) => Ok(*n),
        Expr::Var(name) => env
            .get(name.as_str())
            .copied()
            .ok_or(format!("unknown name '{name}'")),
        Expr::Bin(op, l, r) => {
            let a = eval(l, env)?;
            let b = eval(r, env)?;
            match op {
                Op::Add => a.checked_add(b).ok_or(format!("{a} + {b} overflows")),
                Op::Sub => a.checked_sub(b).ok_or(format!("{a} - {b} is below zero")),
                Op::Mul => a.checked_mul(b).ok_or(format!("{a} * {b} overflows")),
                Op::Div => a.checked_div(b).ok_or(format!("{a} / 0")),
                Op::Lt => Ok((a < b) as u64),
                Op::Gt => Ok((a > b) as u64),
                Op::Eq => Ok((a == b) as u64),
            }
        }
        Expr::If(cond, yes, no) => {
            if eval(cond, env)? != 0 {
                eval(yes, env)
            } else {
                eval(no, env)
            }
        }
    }
}

fn main() {
    let ledger = "3 Baraka loan 100\n3 Mutua loan 2500\n4 Otieno loan 1500\n";
    let rules = [("now", "amount / 10"), ("proposed", "if amount > 2000 then amount / 10 else 0")];
    for line in ledger.lines() {
        let f: Vec<&str> = line.split_whitespace().collect();
        let (name, amount): (&str, u64) = (f[1], f[3].parse().unwrap());
        let env = HashMap::from([("amount", amount)]);
        for (label, rule) in rules {
            let interest = parse(rule).and_then(|tree| eval(&tree, &env));
            match interest {
                Ok(i) => println!("{name} borrows {amount}, repays {} ({label})", amount + i),
                Err(e) => println!("{name}: rule failed: {e}"),
            }
        }
    }
}
```

Run with the lexer and parser of the last two letters above it, it prints:

```text
Baraka borrows 100, repays 110 (now)
Baraka borrows 100, repays 100 (proposed)
Mutua borrows 2500, repays 2750 (now)
Mutua borrows 2500, repays 2750 (proposed)
Otieno borrows 1500, repays 1650 (now)
Otieno borrows 1500, repays 1500 (proposed)
```

This is the moment Baraka imagined at the meeting. Three loan requests from the ledger run through two rules: the chama's rule today, 10% flat (`amount / 10`), and Wekesa's proposal, interest only above two thousand. Before anyone votes, the members can see exactly what the proposal would mean for each of them: Baraka, the apprentice, would pay nothing for his small loan; Mutua's large one would cost the same as now. The rules are text, the program did not change, and the argument at the next meeting will be about real numbers instead of guesses.

Look at the arm for `Expr::If`. It evaluates `cond`, and then calls `eval` on `yes` *or* on `no`, never both. This is not an optimisation; it is the meaning of `if`. The rule `if members == 0 then 0 else 12000 / members` is safe precisely because, when there are no members, the division is never evaluated. An `if` that evaluated both branches first, the way a function evaluates all its arguments, would divide by zero on exactly the case the rule was written to protect against.

**How fast is it, and what comes next.** A tree-walker follows a pointer for every node and makes a function call for every step. For a chama's rules, run a few hundred times a month, that cost is nothing at all, and Law VII says an abstraction must earn its keep: a faster design would cost complexity and buy nothing here. When interpreters must be fast, the usual next step is to *compile* the tree into a flat list of instructions for a small stack machine (push 50, push the value of `late`, multiply...) and run that list in a tight loop, which is what many scripting languages do; *Letters on the Universal Machine* shows WebAssembly, a stack machine of exactly that kind, designed so the step after that, into real machine code, is quick and safe. The shape of the pipeline stays the same: characters, tokens, tree, and then something that runs.

**The isomorphism.** Many chamas write a constitution, and when a dispute arises the members gather and apply it to the case before them, as communities across the continent have long gathered elders under a tree to hear a matter. Watch how such a hearing works and you are watching `eval`. The written rule is fixed before the case arrives, as the tree is parsed before the facts are known. The facts of this particular case (who, which week, how late, how much) are gathered and laid before the elders; that is the environment, and a fact nobody established cannot be used: if the rule speaks of lateness and no one has said whether Otieno was late, the elders do not assume he was on time; they ask. That is our `unknown name` error, and it is why the evaluator never defaults a missing variable to zero. The elders weigh the condition first and only then consider the consequence that follows from it; they do not deliberate a fine for a man they have just found was on time, as `eval` never touches the branch not taken. And the hearing ends in a verdict, a single definite outcome, or in an honest statement that the rule cannot be applied as written. The constitution is the tree; the facts are the environment; the hearing is the walk; the verdict is the value. A rule that runs is a rule applied to a case.

**A practitioner's secret.** Never let a missing name mean zero. It is tempting, when `env.get(name)` returns `None`, to use `unwrap_or(0)`, so that a rule with a typo still "works". Then the treasurer writes `if lates then 50 else 0`, every member is treated as punctual, the reserve stops growing, and nobody notices for a season. A language for money must fail loudly on a word it does not know. The same goes for arithmetic: checked operations, every time, so that an impossible amount stops the rule instead of entering the books.

**Your turn.** The starter evaluator handles numbers, names and arithmetic, but not `if`, and the compiler will tell you so.

```rust-exercise
//! task: The Kamukunji Smiths' Chama now runs its rules: `members * 1000` for the pot, `if late then 50 else 0` for the fine, `amount / 10` for loan interest, and Wekesa's proposal `if amount > 2000 then amount / 10 else 0`. The lexer and parser are given (folded small). The evaluator has no arm for `Expr::If`, so the match is not exhaustive and the program does not compile. Add the arm: evaluate the condition, and then evaluate only the branch it chooses (any value other than 0 means true). Then run the rules for the chama, for Otieno (late, borrowing 3000) and Njeri (on time, borrowing 1500), and the two rules that must fail honestly.
//! expect: pot: 12000
//! expect: share: 1000
//! expect: Otieno: fine 50, interest 300, proposal 300
//! expect: Njeri: fine 0, interest 150, proposal 0
//! expect: refund: error: 1000 - 3000 is below zero
//! expect: typo: error: unknown name 'lates'
//! hint: `Expr::If(cond, yes, no) => { if eval(cond, env)? != 0 { eval(yes, env) } else { eval(no, env) } }`. Do not evaluate both branches: `if members == 0 then 0 else 12000 / members` depends on it.
#[derive(Clone, Debug, PartialEq)]
enum Tok { Num(u64), Id(String), Sym(char), EqEq, If, Then, Else }

// The lexer of Letter 41, folded small.
fn lex(s: &str) -> Result<Vec<Tok>, String> {
    let b = s.as_bytes();
    let (mut out, mut i) = (Vec::new(), 0);
    while i < b.len() {
        let start = i;
        if b[i].is_ascii_whitespace() {
            i += 1;
        } else if b[i].is_ascii_digit() {
            while i < b.len() && b[i].is_ascii_digit() { i += 1; }
            out.push(Tok::Num(s[start..i].parse().map_err(|_| "number too big")?));
        } else if b[i].is_ascii_alphabetic() {
            while i < b.len() && b[i].is_ascii_alphanumeric() { i += 1; }
            out.push(match &s[start..i] {
                "if" => Tok::If, "then" => Tok::Then, "else" => Tok::Else,
                w => Tok::Id(w.to_string()),
            });
        } else if s[i..].starts_with("==") {
            out.push(Tok::EqEq);
            i += 2;
        } else if "+-*/()<>".contains(b[i] as char) {
            out.push(Tok::Sym(b[i] as char));
            i += 1;
        } else {
            return Err(format!("unexpected character at {i}"));
        }
    }
    Ok(out)
}

enum Expr {
    Num(u64),
    Var(String),
    Bin(char, Box<Expr>, Box<Expr>),
    If(Box<Expr>, Box<Expr>, Box<Expr>),
}

struct Parser { tokens: Vec<Tok>, pos: usize }

impl Parser {
    fn peek(&self) -> Option<&Tok> { self.tokens.get(self.pos) }

    fn eat(&mut self, want: &Tok) -> bool {
        if self.peek() == Some(want) { self.pos += 1; true } else { false }
    }

    fn need(&mut self, want: Tok) -> Result<(), String> {
        if self.eat(&want) { Ok(()) } else { Err(format!("expected {want:?}")) }
    }

    // expr := 'if' expr 'then' expr 'else' expr | compare
    fn expr(&mut self) -> Result<Expr, String> {
        if self.eat(&Tok::If) {
            let c = self.expr()?;
            self.need(Tok::Then)?;
            let y = self.expr()?;
            self.need(Tok::Else)?;
            let n = self.expr()?;
            return Ok(Expr::If(Box::new(c), Box::new(y), Box::new(n)));
        }
        self.compare()
    }

    // compare := sum (('<' | '>' | '==') sum)?
    fn compare(&mut self) -> Result<Expr, String> {
        let left = self.sum()?;
        let op = match self.peek() {
            Some(Tok::Sym('<')) => '<',
            Some(Tok::Sym('>')) => '>',
            Some(Tok::EqEq) => '=',
            _ => return Ok(left),
        };
        self.pos += 1;
        Ok(Expr::Bin(op, Box::new(left), Box::new(self.sum()?)))
    }

    // sum := product (('+' | '-') product)*
    fn sum(&mut self) -> Result<Expr, String> {
        let mut left = self.product()?;
        while let Some(Tok::Sym(op @ ('+' | '-'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.product()?));
        }
        Ok(left)
    }

    // product := atom (('*' | '/') atom)*
    fn product(&mut self) -> Result<Expr, String> {
        let mut left = self.atom()?;
        while let Some(Tok::Sym(op @ ('*' | '/'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.atom()?));
        }
        Ok(left)
    }

    // atom := NUM | IDENT | '(' expr ')'
    fn atom(&mut self) -> Result<Expr, String> {
        let t = self.peek().cloned();
        self.pos += 1;
        match t {
            Some(Tok::Num(n)) => Ok(Expr::Num(n)),
            Some(Tok::Id(name)) => Ok(Expr::Var(name)),
            Some(Tok::Sym('(')) => {
                let inner = self.expr()?;
                self.need(Tok::Sym(')'))?;
                Ok(inner)
            }
            Some(t) => Err(format!("expected a number, a name or '(', found {t:?}")),
            None => Err("expected a number, a name or '(', found the end".to_string()),
        }
    }
}

fn parse(src: &str) -> Result<Expr, String> {
    let mut p = Parser { tokens: lex(src)?, pos: 0 };
    let tree = p.expr()?;
    match p.peek() {
        None => Ok(tree),
        Some(t) => Err(format!("unexpected {t:?} after the end of the rule")),
    }
}

use std::collections::HashMap;

fn eval(e: &Expr, env: &HashMap<&str, u64>) -> Result<u64, String> {
    match e {
        Expr::Num(n) => Ok(*n),
        Expr::Var(name) => env.get(name.as_str()).copied().ok_or(format!("unknown name '{name}'")),
        Expr::Bin(op, l, r) => {
            let a = eval(l, env)?;
            let b = eval(r, env)?;
            match op {
                '+' => a.checked_add(b).ok_or(format!("{a} + {b} overflows")),
                '-' => a.checked_sub(b).ok_or(format!("{a} - {b} is below zero")),
                '*' => a.checked_mul(b).ok_or(format!("{a} * {b} overflows")),
                '/' => a.checked_div(b).ok_or(format!("{a} / 0")),
                '<' => Ok((a < b) as u64),
                '>' => Ok((a > b) as u64),
                _ => Ok((a == b) as u64),
            }
        }
    }
}

fn run(rule: &str, env: &HashMap<&str, u64>) -> String {
    match parse(rule).and_then(|tree| eval(&tree, env)) {
        Ok(value) => value.to_string(),
        Err(e) => format!("error: {e}"),
    }
}

fn main() {
    let fine = "if late then 50 else 0";
    let interest = "amount / 10";
    let proposal = "if amount > 2000 then amount / 10 else 0";

    let chama = HashMap::from([("members", 12)]);
    println!("pot: {}", run("members * 1000", &chama));
    println!("share: {}", run("if members == 0 then 0 else 12000 / members", &chama));

    for (name, late, amount) in [("Otieno", 1, 3000), ("Njeri", 0, 1500)] {
        let env = HashMap::from([("late", late), ("amount", amount)]);
        println!(
            "{name}: fine {}, interest {}, proposal {}",
            run(fine, &env),
            run(interest, &env),
            run(proposal, &env)
        );
    }
    println!("refund: {}", run("1000 - amount", &HashMap::from([("amount", 3000)])));
    println!("typo: {}", run("if lates then 50 else 0", &chama));
}
```

```rust-solution
#[derive(Clone, Debug, PartialEq)]
enum Tok { Num(u64), Id(String), Sym(char), EqEq, If, Then, Else }

// The lexer of Letter 41, folded small.
fn lex(s: &str) -> Result<Vec<Tok>, String> {
    let b = s.as_bytes();
    let (mut out, mut i) = (Vec::new(), 0);
    while i < b.len() {
        let start = i;
        if b[i].is_ascii_whitespace() {
            i += 1;
        } else if b[i].is_ascii_digit() {
            while i < b.len() && b[i].is_ascii_digit() { i += 1; }
            out.push(Tok::Num(s[start..i].parse().map_err(|_| "number too big")?));
        } else if b[i].is_ascii_alphabetic() {
            while i < b.len() && b[i].is_ascii_alphanumeric() { i += 1; }
            out.push(match &s[start..i] {
                "if" => Tok::If, "then" => Tok::Then, "else" => Tok::Else,
                w => Tok::Id(w.to_string()),
            });
        } else if s[i..].starts_with("==") {
            out.push(Tok::EqEq);
            i += 2;
        } else if "+-*/()<>".contains(b[i] as char) {
            out.push(Tok::Sym(b[i] as char));
            i += 1;
        } else {
            return Err(format!("unexpected character at {i}"));
        }
    }
    Ok(out)
}

enum Expr {
    Num(u64),
    Var(String),
    Bin(char, Box<Expr>, Box<Expr>),
    If(Box<Expr>, Box<Expr>, Box<Expr>),
}

struct Parser { tokens: Vec<Tok>, pos: usize }

impl Parser {
    fn peek(&self) -> Option<&Tok> { self.tokens.get(self.pos) }

    fn eat(&mut self, want: &Tok) -> bool {
        if self.peek() == Some(want) { self.pos += 1; true } else { false }
    }

    fn need(&mut self, want: Tok) -> Result<(), String> {
        if self.eat(&want) { Ok(()) } else { Err(format!("expected {want:?}")) }
    }

    // expr := 'if' expr 'then' expr 'else' expr | compare
    fn expr(&mut self) -> Result<Expr, String> {
        if self.eat(&Tok::If) {
            let c = self.expr()?;
            self.need(Tok::Then)?;
            let y = self.expr()?;
            self.need(Tok::Else)?;
            let n = self.expr()?;
            return Ok(Expr::If(Box::new(c), Box::new(y), Box::new(n)));
        }
        self.compare()
    }

    // compare := sum (('<' | '>' | '==') sum)?
    fn compare(&mut self) -> Result<Expr, String> {
        let left = self.sum()?;
        let op = match self.peek() {
            Some(Tok::Sym('<')) => '<',
            Some(Tok::Sym('>')) => '>',
            Some(Tok::EqEq) => '=',
            _ => return Ok(left),
        };
        self.pos += 1;
        Ok(Expr::Bin(op, Box::new(left), Box::new(self.sum()?)))
    }

    // sum := product (('+' | '-') product)*
    fn sum(&mut self) -> Result<Expr, String> {
        let mut left = self.product()?;
        while let Some(Tok::Sym(op @ ('+' | '-'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.product()?));
        }
        Ok(left)
    }

    // product := atom (('*' | '/') atom)*
    fn product(&mut self) -> Result<Expr, String> {
        let mut left = self.atom()?;
        while let Some(Tok::Sym(op @ ('*' | '/'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.atom()?));
        }
        Ok(left)
    }

    // atom := NUM | IDENT | '(' expr ')'
    fn atom(&mut self) -> Result<Expr, String> {
        let t = self.peek().cloned();
        self.pos += 1;
        match t {
            Some(Tok::Num(n)) => Ok(Expr::Num(n)),
            Some(Tok::Id(name)) => Ok(Expr::Var(name)),
            Some(Tok::Sym('(')) => {
                let inner = self.expr()?;
                self.need(Tok::Sym(')'))?;
                Ok(inner)
            }
            Some(t) => Err(format!("expected a number, a name or '(', found {t:?}")),
            None => Err("expected a number, a name or '(', found the end".to_string()),
        }
    }
}

fn parse(src: &str) -> Result<Expr, String> {
    let mut p = Parser { tokens: lex(src)?, pos: 0 };
    let tree = p.expr()?;
    match p.peek() {
        None => Ok(tree),
        Some(t) => Err(format!("unexpected {t:?} after the end of the rule")),
    }
}

use std::collections::HashMap;

fn eval(e: &Expr, env: &HashMap<&str, u64>) -> Result<u64, String> {
    match e {
        Expr::Num(n) => Ok(*n),
        Expr::Var(name) => env.get(name.as_str()).copied().ok_or(format!("unknown name '{name}'")),
        Expr::Bin(op, l, r) => {
            let a = eval(l, env)?;
            let b = eval(r, env)?;
            match op {
                '+' => a.checked_add(b).ok_or(format!("{a} + {b} overflows")),
                '-' => a.checked_sub(b).ok_or(format!("{a} - {b} is below zero")),
                '*' => a.checked_mul(b).ok_or(format!("{a} * {b} overflows")),
                '/' => a.checked_div(b).ok_or(format!("{a} / 0")),
                '<' => Ok((a < b) as u64),
                '>' => Ok((a > b) as u64),
                _ => Ok((a == b) as u64),
            }
        }
        Expr::If(cond, yes, no) => {
            if eval(cond, env)? != 0 {
                eval(yes, env)
            } else {
                eval(no, env)
            }
        }
    }
}

fn run(rule: &str, env: &HashMap<&str, u64>) -> String {
    match parse(rule).and_then(|tree| eval(&tree, env)) {
        Ok(value) => value.to_string(),
        Err(e) => format!("error: {e}"),
    }
}

fn main() {
    let fine = "if late then 50 else 0";
    let interest = "amount / 10";
    let proposal = "if amount > 2000 then amount / 10 else 0";

    let chama = HashMap::from([("members", 12)]);
    println!("pot: {}", run("members * 1000", &chama));
    println!("share: {}", run("if members == 0 then 0 else 12000 / members", &chama));

    for (name, late, amount) in [("Otieno", 1, 3000), ("Njeri", 0, 1500)] {
        let env = HashMap::from([("late", late), ("amount", amount)]);
        println!(
            "{name}: fine {}, interest {}, proposal {}",
            run(fine, &env),
            run(interest, &env),
            run(proposal, &env)
        );
    }
    println!("refund: {}", run("1000 - amount", &HashMap::from([("amount", 3000)])));
    println!("typo: {}", run("if lates then 50 else 0", &chama));
}
```

Stand back and look at the three letters together. A lexer that sorts, a parser that shapes, an evaluator that walks: perhaps two hundred lines of Rust, and the chama now has a language of its own, one the treasurer can write and the members can read aloud at a meeting and the phone can carry out without a single change to its code. This is what it means for a program to be general: not that it does everything, but that it can do things its maker never imagined, because it takes the rules as data. The smiths of Kamukunji make tools that make other things; we have just made a tool that makes rules run.

---

## Part IX: The Edge and the Whole

### Letter 44: On Unsafe and the Hot Metal

Dear Reader,

For forty-three letters the compiler has stood beside you like a master at an apprentice's shoulder, refusing what could hurt: the dangling reference, the second mutable borrow, the data race, the use after move. You may have begun to feel that Rust is a language in which dangerous things cannot be done. That is not quite true, and it is important that you know exactly how it is not true. Rust has a door marked `unsafe`, and behind it are a handful of operations the compiler cannot check. The standard library walks through that door constantly; so does every operating system binding, every allocator, every fast collection. This letter is about what lies behind the door, why it must exist, and the discipline that makes it safe to open.

**What problem unsafe solves.** The borrow checker is a proof system, and like every proof system it is conservative: it accepts only programs it can prove correct, and rejects some programs that are perfectly correct but whose correctness it cannot see. Here is one. Letter 36's threads, or any careful loop, often want two mutable views of one array at once, for example the first half and the second half of the chama's contribution list, so that fines can be written into both. The halves do not overlap; nothing could go wrong. Yet:

```rust
fn split_at_mut(v: &mut [u64], mid: usize) -> (&mut [u64], &mut [u64]) {
    (&mut v[..mid], &mut v[mid..])
}
```

```text
error[E0499]: cannot borrow `*v` as mutable more than once at a time
 --> src/main.rs:2:26
  |
1 | fn split_at_mut(v: &mut [u64], mid: usize) -> (&mut [u64], &mut [u64]) {
  |                    - let's call the lifetime of this reference `'1`
2 |     (&mut v[..mid], &mut v[mid..])
  |     ---------------------^--------
  |     |     |              |
  |     |     |              second mutable borrow occurs here
  |     |     first mutable borrow occurs here
  |     returning this value requires that `*v` is borrowed for `'1`
  |
  = help: use `.split_at_mut(position)` to obtain two mutable non-overlapping sub-slices
```

The compiler sees two mutable borrows of `v` and cannot see that the ranges are disjoint; reasoning about index arithmetic is beyond what the borrow checker does. Its own help message points to the standard library's `split_at_mut`, which exists precisely because somebody wrote it with `unsafe`, proved it correct by hand, and wrapped it in a safe signature so nobody else ever has to.

**What unsafe permits.** An `unsafe` block or function grants exactly five extra powers, and no others:

```text
1. dereference a raw pointer (*const T or *mut T)
2. call an unsafe function or method (including foreign functions: Letter 45)
3. read or write a mutable static variable
4. implement an unsafe trait (such as Send or Sync, by hand)
5. read the fields of a union
```

Notice what is *not* on the list. Unsafe does not switch off the borrow checker: references inside an unsafe block are checked exactly as they are outside it. It does not switch off type checking. It does not make integer overflow wrap or make bounds checks go away on ordinary indexing. It unlocks five operations whose correctness depends on facts the compiler cannot verify, and it moves the burden of proving those facts from the compiler to you.

A raw pointer is the C pointer of Letter 14, in Rust clothing: an address, which may be null, dangling, misaligned or aliased, and the type system makes no promise about it. *Creating* one is safe; `v.as_mut_ptr()` is an ordinary method. Only *dereferencing* it, reading or writing through it, requires `unsafe`, because only then can it do harm. In C every pointer is a raw pointer, and every line of a C program is, in this sense, inside an unsafe block. Go keeps such things in a package that is literally named `unsafe`, whose `unsafe.Pointer` lets you step outside the type system, and whose documentation warns that packages importing it may be non-portable and fall outside Go's compatibility promise. Rust's contribution is not to forbid the dangerous operations but to *mark* them, so that in a program of fifty thousand lines you can find, with one search, the forty where memory safety rests on a human's reasoning.

**The build: split_at_mut by hand.**

```rust
fn split_at_mut(v: &mut [u64], mid: usize) -> (&mut [u64], &mut [u64]) {
    let len = v.len();
    assert!(mid <= len, "mid {mid} is past the end ({len})");
    let p = v.as_mut_ptr();
    // SAFETY: p points to `len` initialised u64s that we hold uniquely (we have &mut v).
    // [0, mid) and [mid, len) do not overlap, and mid <= len was checked above,
    // so both slices are in bounds, disjoint, and live exactly as long as v's borrow.
    unsafe {
        (
            std::slice::from_raw_parts_mut(p, mid),
            std::slice::from_raw_parts_mut(p.add(mid), len - mid),
        )
    }
}

fn main() {
    let mut paid = [1000u64; 12]; // week 5, every member's contribution
    let (first, second) = split_at_mut(&mut paid, 6);
    first[2] += 50;  // Otieno's late fine, from the first half
    second[0] += 50; // Chebet's, from the second half, while first is still alive
    println!("{:?}", paid);
}
```

It prints `[1000, 1000, 1050, 1000, 1000, 1000, 1050, 1000, 1000, 1000, 1000, 1000]`. Otieno's fine went in through `first`, Chebet's through `second`, while both mutable slices were alive at once.

Read the comment that begins `// SAFETY:`. It is not decoration. It is the proof. `slice::from_raw_parts_mut` is an unsafe function whose documentation lists what the caller must guarantee: the pointer is valid for that many elements, properly aligned, the memory initialised, and not accessed through any other pointer while the slice lives. Our comment says why each condition holds here: we hold `&mut v`, so nobody else can touch it; the two ranges do not overlap; and the `assert!` before the block makes `mid <= len` true, so both slices are in bounds. Delete the `assert!` and the function still compiles, but now a safe caller can pass `mid = 20` and write past the end of the array, and the function has become *unsound*: safe on the outside, able to corrupt memory on the inside. The assert is not error handling. It is the part of the proof that the code itself enforces.

The convention is strong enough that tools enforce it. Clippy has a lint, `undocumented_unsafe_blocks`, that flags any `unsafe` block without a `// SAFETY:` comment, and an `unsafe fn` is expected to carry a `# Safety` section in its documentation saying what its callers must promise. And there is Miri, an interpreter for Rust's intermediate code that runs your tests (`cargo +nightly miri test`) and stops at undefined behaviour: reading uninitialised memory, using a pointer after its allocation is freed, breaking the aliasing rules. Miri cannot prove your code correct, but it catches many lies the moment they are told.

**The isomorphism.** At the forge, iron comes out of the fire at a heat that will take the skin off a hand, and the smith must work it there, at that heat, because cold iron will not bend. He does not refuse to touch hot metal; that would be refusing to be a smith. Instead the danger is confined. The hot work happens in one place, at the anvil, in a few deliberate moves, with tongs, and the smith knows before each move what must be true: the piece is gripped, the apprentice's hands are clear, the floor is dry. A master says these conditions aloud to an apprentice, and that spoken check is the `// SAFETY:` comment. Then look at what leaves the forge. One of Nyambura's frying pans was hot metal once; it reaches the customer with a riveted wooden handle, and the customer cooks for years without ever touching the dangerous part. That handle is the safe function around the unsafe block. The danger did not vanish; it was handled once, by someone who knew how, at the place where it had to be handled, and enclosed so that nobody downstream need think of it again. That is how the whole Rust standard library is built: `Vec`, `String`, `HashMap`, the channel of Letter 37 and the mutex of Letter 38 all have hot metal inside, and handles you can hold.

**A practitioner's secret.** Make the unsafe block small and the safe wrapper strict. The unsafe region should contain only the operations that need it, never the surrounding logic, so that the proof in the `SAFETY` comment covers a few lines you can check by eye. And put every check that the proof depends on (bounds, non-null, alignment) in the safe wrapper, *before* the block, where it runs for every caller. The question to ask of any unsafe code is not "does this work in my tests?" but "is there any safe code, anywhere, that could call this and cause undefined behaviour?" If the answer is yes, the bug is in the wrapper, even if no one has found the caller yet.

**Your turn.** Kamau has written a fine on the wrong line, and the fix uses raw pointers.

```rust-exercise
//! task: In the Kamukunji Smiths' Chama ledger, Kamau wrote Njeri's late fine on Otieno's line, so Otieno shows KSh 1050 and Njeri 1000. The starter swaps the two amounts through raw pointers but does it all in safe code, so it does not compile: dereferencing a raw pointer and calling `add` on one are unsafe. Make `swap_raw` an `unsafe fn` with a `# Safety` doc section saying what callers must promise, and call it from an `unsafe` block with a `// SAFETY:` comment explaining why the two pointers are valid.
//! expect: before: Otieno 1050, Njeri 1000
//! expect: after: Otieno 1000, Njeri 1050
//! expect: 4 members, KSh 4050 paid in
//! hint: `unsafe fn swap_raw(a: *mut u64, b: *mut u64)`; in an unsafe fn the body may dereference (on edition 2021). At the call: `let p = paid.as_mut_ptr(); unsafe { swap_raw(p.add(2), p.add(3)); }`: indices 2 and 3 are both below `paid.len()`.
fn swap_raw(a: *mut u64, b: *mut u64) {
    let tmp = *a;
    *a = *b;
    *b = tmp;
}

fn main() {
    let names = ["Achieng", "Kamau", "Otieno", "Njeri"];
    let mut paid: Vec<u64> = vec![1000, 1000, 1050, 1000];
    println!("before: Otieno {}, Njeri {}", paid[2], paid[3]);

    // Kamau wrote Njeri's late fine on Otieno's line: swap the two amounts back.
    let p = paid.as_mut_ptr();
    swap_raw(p.add(2), p.add(3));

    println!("after: Otieno {}, Njeri {}", paid[2], paid[3]);
    let total: u64 = paid.iter().sum();
    println!("{} members, KSh {} paid in", names.len(), total);
}
```

```rust-solution
/// Swaps the two shillings amounts that `a` and `b` point to.
///
/// # Safety
/// `a` and `b` must each point to a live, initialised u64 that nothing else
/// is reading or writing during the call. They may be equal.
unsafe fn swap_raw(a: *mut u64, b: *mut u64) {
    let tmp = *a;
    *a = *b;
    *b = tmp;
}

fn main() {
    let names = ["Achieng", "Kamau", "Otieno", "Njeri"];
    let mut paid: Vec<u64> = vec![1000, 1000, 1050, 1000];
    println!("before: Otieno {}, Njeri {}", paid[2], paid[3]);

    // Kamau wrote Njeri's late fine on Otieno's line: swap the two amounts back.
    let p = paid.as_mut_ptr();
    // SAFETY: 2 and 3 are both less than paid.len() (4), so p.add(2) and p.add(3) are in
    // bounds of one live allocation; `paid` is not touched any other way until the call returns.
    unsafe {
        swap_raw(p.add(2), p.add(3));
    }

    println!("after: Otieno {}, Njeri {}", paid[2], paid[3]);
    let total: u64 = paid.iter().sum();
    println!("{} members, KSh {} paid in", names.len(), total);
}
```

There is a kind of honesty here that is rare in engineering. Rust does not pretend that a computer can be programmed without danger; underneath every safe abstraction is a machine that will write wherever it is told. What Rust offers is a boundary you can see: the hot work marked, confined, explained in writing, and handed on with a handle. The safety of a million lines rests on a few hundred that someone proved by hand, and you can find every one of them. That is not the absence of risk. It is risk made accountable, which is the most any craft has ever achieved.

### Letter 45: On FFI and the Treaty with C

Dear Reader,

No program lives alone. The chama's software runs on Achieng's phone, whose operating system was written in C. It might one day need to read a fingerprint through a sensor library written in C, or print receipts through a driver written in C, or offer its rotation rule to a Python script Kamau's nephew wrote at the university, and Python, underneath, is a C program too. Fifty years after Ritchie, C is still the language in which the world's operating systems, libraries and runtimes expose themselves to one another. This letter is about how Rust speaks to it: the *foreign function interface*, FFI, and the agreement that makes it possible.

**What the machine does.** When one function calls another, both must agree on details the source code never mentions. Where do the arguments go: in which registers, or on the stack, and in what order? Where does the result come back? Which registers must the called function leave untouched? Who cleans up the stack? How is a struct laid out in memory, field by field, with what padding? On x86-64 Linux and macOS, for example, the first six integer or pointer arguments travel in the registers `rdi`, `rsi`, `rdx`, `rcx`, `r8` and `r9`, and an integer result comes back in `rax`; on 64-bit ARM the first eight go in `x0` to `x7` and the result comes back in `x0`. That whole set of agreements for one platform is called its *application binary interface*, its ABI, and the C ABI of each platform is the one every language knows how to speak.

Rust's own ABI is deliberately unspecified. The compiler is free to pass arguments however it likes and to reorder struct fields (Letter 10), which is part of why Rust code can be fast. So to talk to C, Rust must say explicitly, at every crossing: *this* function, *this* struct, follow C's rules. The words are `extern "C"` for functions and `#[repr(C)]` for types.

**Calling C from Rust.** The C library's `strlen` counts the bytes of a string up to the zero byte that ends it. Declaring it in Rust is a promise: there exists, somewhere the linker can find, a function with this name and this C signature.

```rust
use std::ffi::{c_char, CStr, CString};

extern "C" {
    // From the C library, <string.h>: size_t strlen(const char *s);
    fn strlen(s: *const c_char) -> usize;
}

fn main() {
    let name = CString::new("Kiprono").expect("no NUL inside a member's name");
    // SAFETY: name.as_ptr() is a valid, NUL-terminated string that outlives the call.
    let n = unsafe { strlen(name.as_ptr()) };
    println!("{n}");

    let literal: &CStr = c"Nyambura"; // a C string literal, NUL added by the compiler
    // SAFETY: as above; a literal lives for the whole program.
    println!("{}", unsafe { strlen(literal.as_ptr()) });
}
```

It prints `7` and `8`. Three things happened that deserve names.

First, the call is `unsafe`, the second of the five powers of Letter 44. The compiler cannot see inside `strlen`; it is trusting your declaration. If you had declared the return type wrongly, or the argument, it would believe you, and the program would do something undefined. Every foreign function is a claim the compiler cannot check, and so every call carries a `SAFETY` comment.

Second, strings had to be converted, because the two languages disagree about what a string *is*. A Rust `&str` is a pointer and a length (Letter 13), may contain a zero byte, and has no terminator. A C string is a pointer only; its length is found by walking until a zero byte. So Rust has two more types for the border: `CString`, an owned, heap-allocated, zero-terminated buffer you build from Rust data, and `CStr`, a borrowed view of one, which is what you get from C or from a `c"..."` literal. `CString::new` refuses a string that already contains a zero byte, because C would silently stop reading there: the name `Ach\0ieng` would arrive at the C side as `Ach`. Rust makes you decide what to do about that before you cross.

Third, `strlen` counts *bytes*, as Letter 6 taught. Give it the Amharic greeting ሰላም and it says 9, though a reader sees three characters. C and Rust agree here, as it happens; both count bytes. But the C side knows nothing about UTF-8 and never will, which is one more fact to carry across.

**Calling Rust from C.** The treaty runs both ways. Here is the canon rotation rule offered to any language that speaks C:

```rust
/// The canon rotation rule, offered to any language that speaks C.
/// Returns the member id paid in `week` (weeks count from 1), or 0 for week 0.
#[no_mangle]
pub extern "C" fn chama_payee(week: u32) -> u32 {
    if week == 0 {
        return 0;
    }
    (week - 1) % 12 + 1
}

/// An entry laid out exactly as C would lay it out.
#[repr(C)]
pub struct CEntry {
    pub week: u16,
    pub member: u8,
    pub kind: u8,
    pub amount: u32,
}

#[no_mangle]
pub extern "C" fn chama_entry_is_payout_ok(e: &CEntry) -> bool {
    e.kind == 1 && e.member as u32 == chama_payee(e.week as u32)
}
```

`#[no_mangle]` tells the compiler to keep the function's name exactly `chama_payee` in the compiled library, instead of the long encoded name Rust normally gives every symbol so that different crates can have functions with the same name. `extern "C"` gives it the C calling convention. `#[repr(C)]` on `CEntry` makes its layout exactly what a C compiler would produce for

```c
struct CEntry { uint16_t week; uint8_t member; uint8_t kind; uint32_t amount; };
```

eight bytes, fields in that order, so a C program can build one and pass a pointer across. Build the crate with `crate-type = ["cdylib"]` in `Cargo.toml` (or `"staticlib"`) and a C program can link it:

```c
#include <stdint.h>
#include <stdio.h>

uint32_t chama_payee(uint32_t week);   /* from the Rust library */

int main(void) {
    for (uint32_t w = 1; w <= 13; w += 6)
        printf("week %u pays member %u\n", w, chama_payee(w));
    return 0;
}
```

On my laptop that printed `week 1 pays member 1`, `week 7 pays member 7`, `week 13 pays member 1`: Achieng, Chebet, and Achieng again, the rotation computed in Rust and printed by C. (In edition 2024 the attribute is spelled `#[unsafe(no_mangle)]` and extern blocks are written `unsafe extern "C"`, to make the trust more visible still; this book uses edition 2021, where the forms above are correct.)

Go speaks the same treaty through cgo. A comment above `import "C"` holds C declarations, and Go calls them through the pseudo-package `C`:

```go
package main

// #include <stdlib.h>
// #include <string.h>
import "C"

import (
	"fmt"
	"unsafe"
)

func main() {
	cs := C.CString("Achieng") // malloc'd by C: Go's collector will not free it
	defer C.free(unsafe.Pointer(cs))
	fmt.Println(C.strlen(cs))
}
```

Python has `ctypes`, Java has JNI, and nearly every language you will meet has something like it. They all meet in the same place: the C ABI.

**The isomorphism.** Along the East African coast, traders whose first languages were many different ones did business for centuries in Swahili, and in much of the region they still do. A Kikuyu smith and a Luo trader in Nairobi may each speak their own language at home and meet in Swahili at the market. Swahili is the common tongue of the trade, the one both sides learned *for* the meeting. The C ABI is the Swahili of computing: Rust, Go, Python and Java each think in their own way at home, and when they must deal with one another, they meet in C. And like every market language, it comes with terms of trade that both parties must honour, a treaty. How a thing is measured (the layout of a struct, by `#[repr(C)]`). How the parties take turns (the calling convention, by `extern "C"`). How you know a message is finished (the zero byte at the end of a string). And, most important of all, whose goods are whose: memory allocated on one side of the border must be returned to the side that allocated it, as goods on credit go back to the trader who extended it, not to whoever happens to be standing nearby. Break any clause and the deal fails, not with an argument but with silent loss. The treaty has no court except your care.

**A practitioner's secret.** Never free memory with the wrong side's allocator. A `CString` that you hand to C with `into_raw()` must come back to Rust and be released with `CString::from_raw`; calling C's `free` on it is undefined behaviour, because Rust and C need not use the same allocator. The reverse holds too: a string `malloc`ed by a C library must be freed by that library's `free` (or whatever release function it documents), never by letting a Rust `Box` or `CString` drop it. Write the ownership rule into every FFI function's documentation, "caller frees with `chama_string_free`", because the type system cannot see across the border, and the next person to call your function will not be able to guess.

**Your turn.** Count the bytes of members' names with C's own `strlen`, and refuse the name that would be cut short.

```rust-exercise
//! task: Use the C library's `strlen` through FFI to count the bytes of names for the Kamukunji Smiths' Chama: Achieng, Chebet, the Amharic greeting ሰላም (which C counts in bytes), and a corrupted entry "Ach\0ieng" with a zero byte inside. The starter calls `strlen` outside an `unsafe` block, so it does not compile, and it unwraps `CString::new`, which would panic on the corrupted name. Make `c_len` return `Result<usize, String>`, turning a NulError into "refused: NUL at byte N" (use `nul_position()`), call `strlen` inside `unsafe` with a `// SAFETY:` comment, and print each result.
//! expect: "Achieng": strlen 7, chars 7
//! expect: "Chebet": strlen 6, chars 6
//! expect: "ሰላም": strlen 9, chars 3
//! expect: "Ach\0ieng": refused: NUL at byte 3
//! hint: `let c = CString::new(name).map_err(|e| format!("refused: NUL at byte {}", e.nul_position()))?;` then `Ok(unsafe { strlen(c.as_ptr()) })`. Keep `c` in its own variable: `let p = CString::new(name).unwrap().as_ptr();` would leave `p` pointing at a CString already dropped at the semicolon.
use std::ffi::{c_char, CString};

extern "C" {
    fn strlen(s: *const c_char) -> usize;
}

fn c_len(name: &str) -> usize {
    let c = CString::new(name).unwrap();
    strlen(c.as_ptr())
}

fn main() {
    for name in ["Achieng", "Chebet", "ሰላም", "Ach\0ieng"] {
        let n = c_len(name);
        println!("{:?}: strlen {}, chars {}", name, n, name.chars().count());
    }
}
```

```rust-solution
use std::ffi::{c_char, CString};

extern "C" {
    fn strlen(s: *const c_char) -> usize;
}

fn c_len(name: &str) -> Result<usize, String> {
    let c = CString::new(name).map_err(|e| format!("refused: NUL at byte {}", e.nul_position()))?;
    // SAFETY: c.as_ptr() points to a NUL-terminated buffer owned by `c`,
    // which lives until the end of this function, after strlen returns.
    Ok(unsafe { strlen(c.as_ptr()) })
}

fn main() {
    for name in ["Achieng", "Chebet", "ሰላም", "Ach\0ieng"] {
        match c_len(name) {
            Ok(n) => println!("{:?}: strlen {}, chars {}", name, n, name.chars().count()),
            Err(e) => println!("{:?}: {}", name, e),
        }
    }
}
```

Consider how strange and good this is. A function written in 1970s style, in a language older than most of the people reading this book, counts the bytes of an Amharic greeting for a Rust program about a Kenyan savings group, and the two understand each other perfectly because, long ago, they agreed on where the arguments go and how a string ends. No central authority enforces that agreement. It holds because everyone keeps it, the way a market language holds. Every program you will ever write stands on such treaties, kept silently, billions of times a second, by machines that have never met.

### Letter 46: On Measurement and the Speed of the Tool

Dear Reader,

Sooner or later someone will tell you that the chama's software is slow. Perhaps the server takes a moment too long to answer a `BAL`; perhaps replaying a year of the log at start-up keeps Achieng waiting on a cold morning. And the moment you hear it, a voice inside you will say where the slowness is. It will be confident. It will name a loop, or a data structure, or the network. And it will very often be wrong. This letter is about that voice, and about Law VI, the one that silences it: measure before you optimize.

Rob Pike set down the principle in his *Notes on Programming in C*, and I give it to you in his spirit rather than his words. His first rule: you cannot tell where a program will spend its time; bottlenecks turn up in surprising places, so do not guess and do not add a speed hack until you have shown that this is where the time goes. His second: measure; do not tune for speed until you have measured, and even then not unless one part of the program overwhelms the rest. Every experienced programmer has a story of a week spent making the wrong thing fast. The rules exist so you will have fewer.

**What the machine does.** Before you measure, know what kind of machine you are measuring, because modern processors are not the simple step-by-step engines of Letter 1. Three facts explain most surprises.

Memory is far slower than the processor, so the processor keeps small, fast copies of recently used memory in *caches*. It fetches memory not a byte at a time but in *cache lines*, blocks commonly 64 bytes long. Reading the next byte of a line already fetched is nearly free; reaching for memory that is not in any cache costs many times more than an arithmetic instruction. So data laid out contiguously, read in order (a `Vec` of 16-byte records from Letter 12, four to a line) is fast, and data scattered across the heap behind pointers (a linked list, a `Vec<Box<Entry>>`) is slow, for reasons no line of your source code shows.

The processor also guesses. At every `if` it predicts which way the branch will go and races ahead on the guess; when the guess is wrong it throws that work away and starts again. A branch that almost always goes one way (`if kind == Contrib` in a ledger that is mostly contributions) costs almost nothing; a branch that goes either way at random costs real time.

And every allocation is a trip to the heap. `String::from`, `to_string`, `clone` on a `String` or `Vec`, a `Vec` that grows: each asks the allocator for memory, which must search its free lists, perhaps ask the operating system, and later take the memory back. One trip is quick. A trip for every field of every line of a year's ledger is not.

**Measuring time.** The first thing to measure is whether you built the program in the mode you will run it. `cargo run` and `cargo build` produce a *debug* build: no optimisation, overflow checks on, fast to compile, made for finding bugs. `cargo build --release` turns the optimiser on. (The Playground runs this book's exercises in debug mode, which is one more reason the exercises never print timings.) Here is the simplest honest timing, with `std::time::Instant`:

```rust
use std::hint::black_box;
use std::time::Instant;

fn total(ledger: &str) -> u64 {
    ledger
        .lines()
        .filter_map(|l| l.split_whitespace().nth(3)?.parse::<u64>().ok())
        .sum()
}

fn main() {
    let ledger = "6 Wekesa contrib 1000\n".repeat(100_000);
    for round in 1..=5 {
        let start = Instant::now();
        let t = total(black_box(&ledger)); // black_box: don't let the optimiser skip the work
        let took = start.elapsed();
        eprintln!("round {round}: KSh {t} in {took:?}"); // timings to stderr, never to the data
    }
}
```

Three habits are built in. The work is repeated, because the first round pays for cold caches and the operating system's whims. The timings go to standard error, so they never mix with the program's data (Letter 32). And `std::hint::black_box` stops the optimiser from noticing that the result is computed from a constant and doing the work at compile time, or not at all, which would make your measurement a measurement of nothing. On one machine (my laptop, an Apple-silicon Mac, rustc 1.97), the debug build took about 50 milliseconds a round and the release build between 3 and 4. Your machine will give different numbers; the lesson is the ratio, and that the same source code can differ by an order of magnitude depending on one flag. Never report, or believe, a timing from a debug build.

When a timing tells you *that* something is slow but not *why*, use a profiler: `perf` on Linux, Instruments on macOS, or the flame graphs that both can feed. They sample the running program thousands of times a second and tell you which functions the time is actually in. And when you want to see what the compiler made of a hot function, ask it: `rustc -O --emit=asm src/main.rs` writes the machine code as text, and the Compiler Explorer at godbolt.org shows source and assembly side by side, line by line, for Rust, C and Go together. Reading the assembly for ten lines of your own code, once, will teach you more about the machine than any amount of guessing.

**Measuring what does not change: allocations.** Time is noisy; it changes with the weather on the machine. Some costs can be *counted* exactly instead, and allocations are the best of them. Rust lets you replace the global allocator with your own, so you can wrap the system allocator and count every trip to the heap:

```rust
use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

struct Counting;
static ALLOCS: AtomicUsize = AtomicUsize::new(0);

// SAFETY: we only count, and pass every request straight to the system allocator,
// which upholds GlobalAlloc's contract for us.
unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        ALLOCS.fetch_add(1, Ordering::Relaxed);
        System.alloc(layout)
    }
    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        System.dealloc(ptr, layout)
    }
}

#[global_allocator]
static GLOBAL: Counting = Counting;

fn main() {
    let before = ALLOCS.load(Ordering::Relaxed);
    let name = String::from("Wekesa"); // one trip to the heap
    let copy = name.clone();           // and another
    let after = ALLOCS.load(Ordering::Relaxed);
    println!("{} allocations for {name} and {copy}", after - before);
}
```

It prints `2 allocations for Wekesa and Wekesa`. Yes, writing an allocator is `unsafe`: the trait's methods are unsafe to implement because the rest of the program trusts them absolutely (Letter 44). Ours does nothing but count and pass the request along, which is why its `SAFETY` comment can be one sentence. With this counter you can ask a precise question of any function, "how many times did you go to the heap?", and get the same answer on every machine, every run. That is a measurement you can put in a test.

C has no standard way to do this, though you can interpose on `malloc` with linker tricks or use tools like Valgrind's massif. Go has `testing.AllocsPerRun` and the `-benchmem` flag of `go test`, which report allocations per operation, a mark of how much Go's designers care about the same number. Rust gives you the hook in the standard library and lets you build the counter yourself, in twenty lines.

**The isomorphism.** Nyambura's frying pans were taking too long, and everyone had an opinion. Too much hammering, said one; the wrong gauge of sheet, said another. Kamau, who keeps the ledger and trusts nothing he has not written down, sat by her bench for a day with a stopwatch on his phone and wrote down every step: cutting the disc, raising the bowl, trimming, fitting the handle, riveting. The hammering, which everyone had blamed, was quick. The time went somewhere nobody had looked: for every rivet, Nyambura walked to the storeroom at the end of the row and came back with one. Not a box; one rivet, each time. The fix was not to hammer faster. It was to bring a tin of rivets to the bench in the morning. That is this letter, part for part. The confident opinions are the voice that guesses. The stopwatch is `Instant`, and the written list of steps is the profile. The walk to the storeroom is the trip to the heap, an allocation (it is no accident that Letter 13 called the heap the storeroom and the stack the bench), and the tin of rivets at the bench is a buffer allocated once and reused, or a parser that borrows from the ledger instead of copying it. Nobody could have found that walk by thinking harder about hammering. It was found by measuring.

**A practitioner's secret.** Measure the thing you can count before the thing you can only time. Allocations, system calls (Letter 33's buffering was about exactly this), bytes copied, cache lines touched: these are numbers that do not change from run to run, and a test can assert them, so a change that quietly adds an allocation per line fails in review instead of in production. Time it afterwards, in release mode, more than once, to confirm the count was the cost. And when you have made something faster, keep the measurement. Speed that is not measured continuously is speed that will be lost the first time someone adds a harmless-looking `to_string()`.

**Your turn.** Two parsers, one answer, and an allocation counter to tell them apart.

```rust-exercise
//! task: Week 5 of the Kamukunji Smiths' Chama ledger has twelve contribution lines. A counting global allocator records every trip to the heap. `total_copying` copies each line's four fields into Strings in a Vec (5 allocations a line, 60 in all). `total_borrowing` is meant to read the same fields as borrowed slices of the ledger and allocate nothing, but the starter still copies the kind with `to_string()`, so it makes 12 allocations. Make it borrow every field, so both give the same total and the borrowing parser goes to the heap zero times.
//! expect: copying:   KSh 12000, 60 allocations
//! expect: borrowing: KSh 12000, 0 allocations
//! expect: same answer: true
//! hint: Compare `&str` with `&str`: `let kind = fields.next().unwrap();` and then `if kind == "contrib"`. Parsing a number from a `&str` does not allocate.
use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

struct Counting;
static ALLOCS: AtomicUsize = AtomicUsize::new(0);

unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        ALLOCS.fetch_add(1, Ordering::Relaxed);
        System.alloc(layout)
    }
    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        System.dealloc(ptr, layout)
    }
}

#[global_allocator]
static GLOBAL: Counting = Counting;

fn allocs() -> usize {
    ALLOCS.load(Ordering::Relaxed)
}

// Copies every field of every line into its own String.
fn total_copying(ledger: &str) -> u64 {
    let mut total = 0;
    for line in ledger.lines() {
        let fields: Vec<String> = line.split_whitespace().map(String::from).collect();
        if fields[2] == "contrib" {
            total += fields[3].parse::<u64>().unwrap();
        }
    }
    total
}

// Reads the same fields as borrowed slices of the ledger itself.
fn total_borrowing(ledger: &str) -> u64 {
    let mut total = 0;
    for line in ledger.lines() {
        let mut fields = line.split_whitespace();
        let (_week, _name) = (fields.next(), fields.next());
        let kind = fields.next().unwrap().to_string();
        let amount = fields.next().unwrap();
        if kind == "contrib" {
            total += amount.parse::<u64>().unwrap();
        }
    }
    total
}

fn main() {
    let names = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                 "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];
    let mut ledger = String::new();
    for name in names {
        ledger.push_str(&format!("5 {name} contrib 1000\n"));
    }

    let before = allocs();
    let a = total_copying(&ledger);
    let copying = allocs() - before;

    let before = allocs();
    let b = total_borrowing(&ledger);
    let borrowing = allocs() - before;

    println!("copying:   KSh {a}, {copying} allocations");
    println!("borrowing: KSh {b}, {borrowing} allocations");
    println!("same answer: {}", a == b);
}
```

```rust-solution
use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

struct Counting;
static ALLOCS: AtomicUsize = AtomicUsize::new(0);

unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        ALLOCS.fetch_add(1, Ordering::Relaxed);
        System.alloc(layout)
    }
    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        System.dealloc(ptr, layout)
    }
}

#[global_allocator]
static GLOBAL: Counting = Counting;

fn allocs() -> usize {
    ALLOCS.load(Ordering::Relaxed)
}

// Copies every field of every line into its own String.
fn total_copying(ledger: &str) -> u64 {
    let mut total = 0;
    for line in ledger.lines() {
        let fields: Vec<String> = line.split_whitespace().map(String::from).collect();
        if fields[2] == "contrib" {
            total += fields[3].parse::<u64>().unwrap();
        }
    }
    total
}

// Reads the same fields as borrowed slices of the ledger itself.
fn total_borrowing(ledger: &str) -> u64 {
    let mut total = 0;
    for line in ledger.lines() {
        let mut fields = line.split_whitespace();
        let (_week, _name) = (fields.next(), fields.next());
        let kind = fields.next().unwrap();
        let amount = fields.next().unwrap();
        if kind == "contrib" {
            total += amount.parse::<u64>().unwrap();
        }
    }
    total
}

fn main() {
    let names = ["Achieng", "Kamau", "Otieno", "Njeri", "Mutua", "Wekesa",
                 "Chebet", "Kiprono", "Auma", "Mwangi", "Nyambura", "Baraka"];
    let mut ledger = String::new();
    for name in names {
        ledger.push_str(&format!("5 {name} contrib 1000\n"));
    }

    let before = allocs();
    let a = total_copying(&ledger);
    let copying = allocs() - before;

    let before = allocs();
    let b = total_borrowing(&ledger);
    let borrowing = allocs() - before;

    println!("copying:   KSh {a}, {copying} allocations");
    println!("borrowing: KSh {b}, {borrowing} allocations");
    println!("same answer: {}", a == b);
}
```

There is humility in this letter, and a kind of freedom. The machine is too subtle to be understood by intuition alone: caches, predictions and allocators conspire to make the obvious answer wrong. But it is not too subtle to be *measured*, and measurement asks nothing of you but patience and honesty. Kamau with his stopwatch, counting each walk to the storeroom, needed no theory of metalwork to find what the experts missed. He needed only to look at what was really happening. That is the scientist's whole method, and it works as well at a Kamukunji bench as in a processor's caches.

### Letter 47: On Replication and the Two Ledgers

Dear Reader,

Everything the chama owns now lives on Achieng's phone: the engine, the log of Letter 35, the server of Letter 39. A phone is a small thing to trust with a year of twelve families' savings. It can be dropped in a ditch on Jogoo Road, left in a matatu, stolen, or simply die of age on a morning when the meeting is due. The log protects the books against a power cut; nothing yet protects them against the loss of the phone itself. The answer every serious system reaches is the one the chama reached long ago with paper: keep a second copy, somewhere else, kept up to date. Kamau's laptop shall be the replica. This letter is about keeping two ledgers in agreement across an unreliable network, and it turns out to rest on one idea: numbering.

**What the problem really is.** Copying a file once is easy. Keeping a copy *current*, while new entries arrive every week and the link between the two machines comes and goes, is not. Messages get lost. Messages get delivered twice, because the sender did not hear the acknowledgement and tried again. Messages arrive out of order. And for stretches of time the two machines cannot reach each other at all. A replication scheme must leave the replica correct after any mixture of these, not only when everything goes well.

**The design: ship the log, by sequence number.** We already have the right thing to ship. The write-ahead log of Letter 35 is the complete history of the chama, in order, and the engine of Letter 21 can rebuild the books from it by replaying entries one after another. So the primary (Achieng's phone) does not ship *balances*; it ships *log records*, each with its sequence number, which Letter 35 defined as the record's position in the log, counting from 1: the first entry ever written is 1, the next 2, and so on forever. Because the log is append-only, entry 41 is entry 41 for all time; its contents never change.

**What goes on the wire.** The primary ships Letter 35's log records exactly as they lie in its log, 24 bytes each, length, checksum and the 16-byte record of Letter 12, and puts one thing in front of each that the log itself does not hold: the sequence number.

```text
one shipped frame = 32 bytes

| seq u64 LE | len u32 LE | sum u32 LE | payload: the 16-byte record |
  8 bytes      └─────── Letter 35's log record, 24 bytes, unchanged ───────┘
```

Why does the wire need a number that the log on disk does without? On disk a record's number *is* its position: the log only grows at its end and has no gaps, so the forty-first record is entry 41, and writing the number down as well would only make a second copy that could one day disagree with the first. A shipment has no such guarantee. It may start anywhere, arrive twice, arrive after a later one, or lose its middle, so a record's place in a shipment says nothing about its place in the history, and the number must travel with it. The replica checks the checksum with the very `fnv1a` that `wal_replay` uses, judges the number, and, if the record is the next one, appends its 24 bytes unchanged to its own log. Kamau's log is then, byte for byte, a prefix of Achieng's, and if his laptop restarts, replaying its own log with `wal_replay` rebuilds both his books and his mark.

The replica keeps one number besides the books: `applied_up_to`, the highest sequence number it has applied, which is also the number of records in its own log. Every incoming entry is judged against that number, and there are exactly three cases.

```rust
#[derive(Debug, PartialEq)]
enum Action {
    Apply,       // the very next entry: write it in
    Skip,        // already have it: do nothing, say thank you
    Ask(u64),    // a hole: ask for the first missing number
}

fn decide(applied_up_to: u64, seq: u64) -> Action {
    if seq <= applied_up_to {
        Action::Skip
    } else if seq == applied_up_to + 1 {
        Action::Apply
    } else {
        Action::Ask(applied_up_to + 1)
    }
}

fn main() {
    // Kamau's laptop has entries 1 to 40.
    for seq in [38, 41, 44] {
        println!("entry {seq}: {:?}", decide(40, seq));
    }
}
```

It prints `entry 38: Skip`, `entry 41: Apply`, `entry 44: Ask(41)`. An entry at or below the mark is a duplicate; the replica already has it and does nothing at all. An entry exactly one above the mark is the next one; the replica applies it and moves the mark. An entry further ahead means something in between was lost; the replica refuses to skip the gap and asks for the first missing number. The primary, in turn, simply resends from whatever number the replica asks for. When the link comes back after a week of silence, the replica says "I have up to 40", and the primary ships 41 onwards.

That first case is the heart of the matter. Because a duplicate is recognised and ignored, applying the same shipment twice leaves the books exactly as applying it once. The word for that property is *idempotent*, from the Latin for "the same power": an operation you may repeat without changing the result. Idempotence is what makes the whole design forgiving. The primary need never be sure whether a shipment arrived; when in doubt, it sends again, and the replica's sequence check turns every doubt into harmless repetition. Retrying is safe, so retrying is the strategy.

In Go the decision is the same three branches, perhaps written as a `switch`:

```go
switch {
case seq <= r.appliedUpTo:
	// duplicate: ignore
case seq == r.appliedUpTo+1:
	r.apply(entry)
	r.appliedUpTo = seq
default:
	return r.appliedUpTo + 1 // ask for the gap
}
```

In C it is the same three `if`s over a `uint64_t`. There is nothing in replication that needs a clever language. What it needs is a clear idea of what is being numbered, and the discipline never to apply anything out of order.

**When the network splits.** Now the hard case. The link between Achieng's phone and Kamau's laptop breaks for a week; this is called a *network partition*. On Achieng's side, entries keep arriving. Kamau's laptop is still reachable by some members, perhaps through a different network. Should it accept new entries too?

If it does, there are now two ledgers being written independently. Entry 41 on the phone is Mutua's contribution; entry 41 on the laptop is Chebet's loan. When the link returns, the two histories disagree about what entry 41 *is*, and no amount of sequence-number checking can merge them, because the numbers themselves now mean different things. This is called *split brain*, and it is one of the classic disasters of distributed systems. The chama's rule, and ours, is the oldest cure: there is *one* treasurer's book. Only the primary accepts writes. During a partition the replica keeps answering `BAL` from what it has, which may be a week old but is never wrong about the past, and refuses `ADD`. The members can still read; only the treasurer writes. If Achieng's phone is truly lost, the members decide, as people, that Kamau's laptop is now the primary, and from that moment only it accepts writes. Choosing a new primary automatically and safely, without two machines both believing they are in charge, is what consensus algorithms such as Paxos and Raft were invented for; they are beautiful, and they are subtle, and when you need them you should use a carefully tested implementation rather than invent your own.

**A clock without clocks.** Sequence numbers work because one machine, the primary, hands them out. When several machines each produce events and you need to know which came before which, wall clocks are no help: phones drift, set themselves wrong, and change time zones on a bus to Kampala. In 1978 Leslie Lamport published a paper on time, clocks and the ordering of events in distributed systems, and gave the answer now called a *Lamport clock*. Each machine keeps a counter. It adds one for every event it records. Every message it sends carries the counter's value, and a machine receiving a message sets its own counter to the larger of its own and the message's, plus one. The result is that whenever one event could have influenced another, the first has the smaller number.

```rust
struct Lamport(u64);

impl Lamport {
    /// Something happened here: the clock moves on.
    fn tick(&mut self) -> u64 {
        self.0 += 1;
        self.0
    }
    /// A message arrived stamped `theirs`: jump past it.
    fn receive(&mut self, theirs: u64) -> u64 {
        self.0 = self.0.max(theirs) + 1;
        self.0
    }
}

fn main() {
    let (mut achieng, mut kamau) = (Lamport(0), Lamport(0));
    let sent = achieng.tick();         // Achieng records a contribution: 1
    achieng.tick();                    // and another: 2
    let got = kamau.receive(sent);     // Kamau receives the first: max(0, 1) + 1 = 2
    println!("sent at {sent}, received at {got}, Achieng now at {}", achieng.0);
}
```

It prints `sent at 1, received at 2, Achieng now at 2`. A Lamport clock does not tell you what time it is; it tells you what could have caused what, which is the thing a ledger actually needs.

**The isomorphism.** Before phones, the chama kept two ledgers in exactly this way, and many still do. Kamau writes the ledger book at the meeting, as he always has, and the book stays with the cash box in Achieng's keeping; afterwards Achieng reads it to him, line by line, while he copies it into a second book he keeps at home, numbering each line in the margin as he goes. If the copying is interrupted (the lamp runs out of paraffin, a customer calls), Kamau does not start again from the first page; he finds the last number in his margin and resumes from the next. If Achieng, unsure where they stopped, reads him a line he has already copied, he sees its number already in his margin and does not write it twice: idempotence, kept by a pencil. If she skips a line by mistake, he notices that 41 is followed by 43 and asks her for 42 before writing anything further. And there is a rule older than any of us that only the meeting's book may receive new entries; the home copy copies and never invents. In West Africa the susu collector who walks the market each day keeps the same discipline from the other side: the trader's card and the collector's book are two ledgers of one history, and their agreement rests on marks that cannot be made twice for the same day. The numbered margin is the sequence number; resuming from the last number is `applied_up_to`; refusing to write an entry already there is the duplicate check; asking for the missing line is the gap request; and the one book that may be written is the single primary. The machine added speed. It added nothing to the idea.

**A practitioner's secret.** Make every message safe to deliver twice, and you will never need to know whether a message was delivered once. Engineers new to networks try to build "exactly once" delivery, chasing acknowledgements of acknowledgements, and it cannot be done in general over a network that loses messages. What can be done is "at least once" delivery (keep resending until acknowledged) combined with an idempotent receiver, which together behave, as far as the books can tell, exactly like exactly-once. Payment systems use the same trick when they attach an idempotency key to a request: send it ten times, be charged once. The sequence number is our idempotency key.

**Your turn.** Ship a log to Kamau's laptop twice, out of order, with a gap, and show the books come out right. To keep your eyes on the numbers, the exercise ships each record already decoded, as a `(sequence, Entry)` pair, and keeps only the pot and the reserve; the frames above, checksum and all, are what the same loop receives on a real wire.

```rust-exercise
//! task: Achieng's phone ships the Kamukunji Smiths' Chama log, entries numbered 1 to 8, to Kamau's laptop in five shipments: entries 1-4; then 3-6 (she was unsure 3 and 4 arrived); then all of 1-6 again; then entry 8 alone (7 was lost); then 7-8. The starter's replica applies whatever it receives, so its pot and reserve grow with every duplicate. Make `receive` idempotent: skip any entry at or below `applied_up_to`, apply only the very next number, and on a gap stop and return the number to ask for. The replica must end up agreeing with the primary.
//! expect: shipment 1: applied 4, skipped 0 | up to 4, pot 3000, reserve 50
//! expect: shipment 2: applied 2, skipped 2 | up to 6, pot 5000, reserve 50
//! expect: shipment 3: applied 0, skipped 6 | up to 6, pot 5000, reserve 50
//! expect: shipment 4: applied 0, skipped 0, asks for 7 | up to 6, pot 5000, reserve 50
//! expect: shipment 5: applied 2, skipped 0 | up to 8, pot 6000, reserve 100
//! expect: replica matches primary: true
//! hint: Inside the loop: `if *seq <= self.applied_up_to { skipped += 1 } else if *seq == self.applied_up_to + 1 { apply, move the mark, applied += 1 } else { return (applied, skipped, Some(self.applied_up_to + 1)) }`.
#[allow(dead_code)] // the chama uses all five; this log needs only two
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[allow(dead_code)]
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

#[derive(Default, Debug, PartialEq)]
struct Books { pot: u64, reserve: u64 }

impl Books {
    fn apply(&mut self, e: &Entry) {
        let a = e.amount as u64;
        match e.kind {
            Kind::Contrib => self.pot += a,
            Kind::Payout => self.pot -= a,
            Kind::Fine | Kind::Repay => self.reserve += a,
            Kind::Loan => self.reserve -= a,
        }
    }
}

#[derive(Default)]
struct Replica { applied_up_to: u64, books: Books }

impl Replica {
    // Returns (applied, skipped, the sequence number to ask for if there is a gap).
    fn receive(&mut self, batch: &[(u64, Entry)]) -> (u32, u32, Option<u64>) {
        let (mut applied, mut skipped) = (0, 0);
        for (seq, entry) in batch {
            self.books.apply(entry);
            self.applied_up_to = *seq;
            applied += 1;
        }
        (applied, skipped, None)
    }
}

fn main() {
    let e = |member, kind, amount| Entry { week: 2, member, kind, amount };
    let log: Vec<(u64, Entry)> = vec![
        (1, e(1, Kind::Contrib, 1000)),
        (2, e(2, Kind::Contrib, 1000)),
        (3, e(3, Kind::Contrib, 1000)),
        (4, e(3, Kind::Fine, 50)),
        (5, e(4, Kind::Contrib, 1000)),
        (6, e(5, Kind::Contrib, 1000)),
        (7, e(5, Kind::Fine, 50)),
        (8, e(6, Kind::Contrib, 1000)),
    ];
    let mut primary = Books::default();
    for (_, entry) in &log {
        primary.apply(entry);
    }

    let shipments: [&[(u64, Entry)]; 5] = [&log[0..4], &log[2..6], &log[0..6], &log[7..8], &log[6..8]];
    let mut kamau = Replica::default();
    for (i, batch) in shipments.iter().enumerate() {
        let (applied, skipped, gap) = kamau.receive(batch);
        let ask = match gap {
            Some(seq) => format!(", asks for {seq}"),
            None => String::new(),
        };
        println!(
            "shipment {}: applied {applied}, skipped {skipped}{ask} | up to {}, pot {}, reserve {}",
            i + 1, kamau.applied_up_to, kamau.books.pot, kamau.books.reserve
        );
    }
    println!("replica matches primary: {}", kamau.books == primary);
}
```

```rust-solution
#[allow(dead_code)] // the chama uses all five; this log needs only two
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay }

#[allow(dead_code)]
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

#[derive(Default, Debug, PartialEq)]
struct Books { pot: u64, reserve: u64 }

impl Books {
    fn apply(&mut self, e: &Entry) {
        let a = e.amount as u64;
        match e.kind {
            Kind::Contrib => self.pot += a,
            Kind::Payout => self.pot -= a,
            Kind::Fine | Kind::Repay => self.reserve += a,
            Kind::Loan => self.reserve -= a,
        }
    }
}

#[derive(Default)]
struct Replica { applied_up_to: u64, books: Books }

impl Replica {
    // Returns (applied, skipped, the sequence number to ask for if there is a gap).
    fn receive(&mut self, batch: &[(u64, Entry)]) -> (u32, u32, Option<u64>) {
        let (mut applied, mut skipped) = (0, 0);
        for (seq, entry) in batch {
            if *seq <= self.applied_up_to {
                skipped += 1; // already in Kamau's book: do nothing
            } else if *seq == self.applied_up_to + 1 {
                self.books.apply(entry);
                self.applied_up_to = *seq;
                applied += 1;
            } else {
                return (applied, skipped, Some(self.applied_up_to + 1)); // a hole: stop and ask
            }
        }
        (applied, skipped, None)
    }
}

fn main() {
    let e = |member, kind, amount| Entry { week: 2, member, kind, amount };
    let log: Vec<(u64, Entry)> = vec![
        (1, e(1, Kind::Contrib, 1000)),
        (2, e(2, Kind::Contrib, 1000)),
        (3, e(3, Kind::Contrib, 1000)),
        (4, e(3, Kind::Fine, 50)),
        (5, e(4, Kind::Contrib, 1000)),
        (6, e(5, Kind::Contrib, 1000)),
        (7, e(5, Kind::Fine, 50)),
        (8, e(6, Kind::Contrib, 1000)),
    ];
    let mut primary = Books::default();
    for (_, entry) in &log {
        primary.apply(entry);
    }

    let shipments: [&[(u64, Entry)]; 5] = [&log[0..4], &log[2..6], &log[0..6], &log[7..8], &log[6..8]];
    let mut kamau = Replica::default();
    for (i, batch) in shipments.iter().enumerate() {
        let (applied, skipped, gap) = kamau.receive(batch);
        let ask = match gap {
            Some(seq) => format!(", asks for {seq}"),
            None => String::new(),
        };
        println!(
            "shipment {}: applied {applied}, skipped {skipped}{ask} | up to {}, pot {}, reserve {}",
            i + 1, kamau.applied_up_to, kamau.books.pot, kamau.books.reserve
        );
    }
    println!("replica matches primary: {}", kamau.books == primary);
}
```

Two books, two machines, a network that drops and repeats and reorders, and still the books agree, not by luck and not by vigilance but by a structure: a number in the margin and three rules about it. It is the same structure that lets a scribe copy a manuscript in Timbuktu across many evenings and lose nothing, and the same that lets a bank in Nairobi and its backup in another city hold one truth between them. Agreement between distant copies looks like a hard problem of engineering. Underneath, it is a problem of counting, and counting is something we have known how to do since the first notches on a bone.

### Letter 48: On the Platform and the Whole Workshop

Dear Reader,

It is the last Sunday of the month, and the Kamukunji Smiths' Chama is meeting in the shade at the end of the row. Achieng opens her phone. In past years this was the hour of the long argument: Kamau reading figures from the paper book, someone disputing a fine, someone else sure they had paid in week two, the treasurer adding columns twice. Today she reads out the month's books from a program that every one of them has watched being built, letter by letter, and when Wekesa asks how the reserve came to 210 shillings, Baraka, the apprentice, can answer, because he typed every piece of it. This letter assembles the whole workshop and walks once through it, from a line of text typed by Kamau to a reply on a member's phone.

**The map.** Here is every piece of the platform and the letter where it was made. Read it as a smith reads the row: each shed does one thing, and the work passes from one to the next.

| Piece | What it does | Letter |
|---|---|---|
| The register and the rotation | member ids, names, trades; `payee(week)` | 4, 19 |
| The text ledger | `<week> <name> <kind> <amount>`, one entry a line, countable with `wc` | 5 |
| Bytes and characters | why `len()` is bytes, why names in Ge'ez still work | 6 |
| Shillings as whole numbers | `u32` in records, `u64` for totals, never floats; checked arithmetic | 8, 9 |
| The 16-byte record | `Record`, `encode`, `decode`, little-endian, fixed places | 11, 12 |
| Boxes and the heap | the parse tree's children; what an allocation costs | 13, 46 |
| Ownership, borrowing, drop | who holds each piece of memory, and when it is released | 14 to 18 |
| `Kind` and `Entry` | what an entry is, as a type that cannot lie | 20 |
| The engine | `Chama::new()`, `apply(&Entry) -> Result<(), String>`, the invariants | 21 |
| Iterators and queries | totals, sieves, who has not paid | 23, 24 |
| The `Store` trait | `append` and `scan`; `to_record` and `to_entry` at the border; `load` and `record` | 26 |
| The zero-copy line | fields borrowed from the ledger text, copied only into an error | 29 |
| Modules | `mod chama` with private fields: `apply` is the only door into the books | 30 |
| Errors as values | `parse_entry` and `ParseError`; every refusal carried up with `?` and printed with a reason | 31, 32 |
| Files and the write-ahead log | `len \| sum \| payload`, FNV-1a, 24 bytes a record; `wal_append`, `wal_replay` stops at a tear | 33, 35 |
| Threads, channels, locks | the many smiths, the job board, the shared engine | 36, 37, 38 |
| The ledger server | `BAL` and `ADD`, a pure `handle`, one thread per client | 39 |
| Async | many waiting clients on few threads, when the chama grows | 40 |
| The rules language | lexer, parser, interpreter: fines and pots as sentences | 41, 42, 43 |
| Unsafe and FFI | the counting allocator; the rotation offered to C | 44, 45, 46 |
| Replication | Kamau's laptop, shipped the log, idempotent by sequence number | 47 |

And here is how the pieces stand in the flow of one entry:

```text
 Kamau types            rules (41-43)
 a ledger line ───┐     "if late then 50 else 0" ──► fine lines
     (5)          ▼                                       │
             parse_entry ─────────────────────────► Entry ◄┘
             (29, 31)   or ParseError, with a reason   (20)
                                                        │
                                        Chama::apply ◄──┘   refuses with a reason, or:
                                          (21, 26)
                                              │ accepted: record() appends
                                              ▼
                 log: [len 16][sum fnv1a][record (12)], 24 bytes   (26, 35)
                                              │
                    ┌─────────────────────────┼──────────────────────────┐
                    ▼                         ▼                          ▼
           replay after a power cut   ship to Kamau's laptop     handle("BAL Baraka")
                  (35)                       (47)                 → "OK 4000"  (39)
```

**The one decision that matters most.** Pike's fifth rule, which Letter 28 gave you in his words, begins: data dominates. Look at the map with that rule in mind and you will see that the platform is not really a collection of algorithms. It is a handful of data shapes (the text line, the `Entry`, the 16-byte record, the 24-byte log record, the protocol line, the parse tree) and small functions that turn one shape into the next. Once those shapes were fixed, each function nearly wrote itself.

There is one place, though, where the order of two lines decides whether the whole platform is honest, and it is worth staring at. It is Letter 26's `record`, exactly as that letter wrote it:

```rust
fn record(chama: &mut Chama, store: &mut dyn Store, e: Entry) -> Result<(), String> {
    chama.apply(&e)?; // the treasurer's rules first: a refused entry is never kept
    store.append(&e);
    Ok(())
}
```

The engine checks; only then is the entry written to the log; only then does the caller hear `OK`. Turn those two lines around and the log will contain entries the engine refused, a loan from an empty reserve, say. The live engine on Achieng's phone is still right, because it refused the loan. But the log is the chama's memory: it is what will be replayed after a power cut and shipped to Kamau's laptop, and every machine that replays it will meet an entry that should never have been written. The books are only as true as the log, and the log is only as true as the check before it. (Letter 35 put the order as: check, log and sync, apply, reply. Our `apply` checks and applies in one atomic step, so here the books in memory change a moment before the log does. Is that safe? Yes, on two conditions that hold here: the engine lives in memory, so a crash between the two lines loses both, and nobody hears `OK` until both are done. On a real file, where `append` can fail, a failed append must stop the program rather than reply, so that the next start replays the log, which is the truth, and the unlogged change in memory is forgotten.)

**The build.** The whole platform, every section labelled with its letter, is the exercise below: one file, std only, a little over five hundred lines, that types a month of Kamukunji entries as Kamau would, generates the late fines and the pot from the rules language, ingests every line through `parse_entry` and `record` into a `LogStore` (Letter 26's trait, kept in Letter 35's format), prints the chama's books, ships the log to Kamau's laptop and `load`s it there, cuts the power in the middle of the last write and recovers, and answers two requests through the server's handler. Some pieces are present in their smallest form: the log lives in a `Vec<u8>` rather than a file, because the Playground has no disk (Letter 33 showed that `File` and `Cursor<Vec<u8>>` are interchangeable behind `Write`, and on a real phone you would call `sync_data` after each append, as Letter 35 did, so the bytes reach the flash before you say `OK`); the server is the pure `handle` without its socket loop, which Letter 39 gave you whole; the threads and the async executor are not needed for one month of twelve smiths. A platform should contain what it needs and no more. Law VII: every abstraction must earn its keep.

Read the output when you run it. Sixty lines go in; two are refused, each with a reason in the words of the piece that refused it: Mutua's loan of 2,000 shillings, refused by the engine because at that moment the reserve holds only 100 (four late fines of 50, less the 100 lent to Baraka in week 3; Baraka then repays 110, and the month ends with 210 in the reserve); and a line for Juma, who is not a member of this chama, refused by the parser before the engine ever sees it (`unknown member "Juma"`, Letter 31's words). Every member has paid 4,000; the first four in the rotation have each received 12,000; nobody owes anything. The log holds fifty-eight records of twenty-four bytes each: eight of header and Letter 12's sixteen. Kamau's replica, loading it from nothing, agrees with the phone. A power cut that leaves the last write seven bytes short loses that record and nothing else: `wal_replay` stops at the tear, and the seventeen torn bytes are cut away before anything new is written. And `BAL Baraka` answers `OK 4000`.

**The isomorphism.** Follow one jiko through the Kamukunji row. A flattened oil drum is sorted from the scrap heap into the sheet pile. One smith cuts the body and the grate from it; another rolls the body and rivets the seam; another fits the legs and the door; another lines it with clay; the finished stove is checked against the order and goes to the customer, and the sale is written in the book. No single shed makes a jiko. The row does, because each shed takes in what the one before it puts out, in a form both understand: a sheet of a certain gauge, a body of a certain size, a stove that meets the order. That is the platform. The text line, the `Entry`, the 16-byte record and the 24-byte log record are the agreed forms that pass between sheds; each function is a smith who does one thing well; and the checking of the finished stove against the order before it is recorded is `record`, the engine's check before the log. The rule for the row is McIlroy's, which Letter 5 quoted and every letter since has obeyed: do one thing and do it well, and work together. The Kamukunji row was following it before Unix existed. A workshop is not a big machine. It is small sharp tools that fit together.

**A practitioner's secret.** In a system made of good parts, the bugs live in the seams. Each piece of this platform was tested in its own letter; the interesting failures now are between them: a record written before it was checked, a time field in seconds on one side and milliseconds on the other, a replica that applies what the primary refused. So test the seams. The most valuable line in the whole program is the one that replays the log into a fresh engine and compares it with the live one: `replica agrees: true`. It tests the encoder, the decoder, the framing, the checksum, the engine and the ordering of `record` all at once, and it costs nothing. When you build a system, find the comparison that can only come out true if every seam holds, and run it on every change.

**Your turn.** The integration, with one seam out of order.

```rust-exercise
//! task: This is the whole Kamukunji Smiths' Chama platform in one file, each section marked with the letter it came from. It parses a month of ledger lines with Letter 31's `parse_entry`, records each through Letter 26's `record` into a `Store` kept in Letter 35's log format, prints the books, ships the log to Kamau's replica, survives a torn write, and answers BAL requests. But someone turned `record` around: it appends each entry to the log before the engine has checked it, so Mutua's refused loan is written down, and Kamau's replica, loading the shipped log, meets it and refuses the whole log. Fix the seam: the engine must accept the entry before it is logged. Then the log holds only accepted entries and the replica agrees with the phone.
//! expect: 60 lines in, 2 rejected
//! expect: rejected 4 Mutua loan 2000: the reserve holds 100, not 2000
//! expect: rejected 4 Juma contrib 1000: unknown member "Juma"
//! expect: pot 0, reserve 210
//! expect: 1  Achieng  paid 4000 received 12000 owes 0
//! expect: 2  Kamau    paid 4000 received 12000 owes 0
//! expect: 3  Otieno   paid 4000 received 12000 owes 0
//! expect: 4  Njeri    paid 4000 received 12000 owes 0
//! expect: 5  Mutua    paid 4000 received 0 owes 0
//! expect: 6  Wekesa   paid 4000 received 0 owes 0
//! expect: 7  Chebet   paid 4000 received 0 owes 0
//! expect: 8  Kiprono  paid 4000 received 0 owes 0
//! expect: 9  Auma     paid 4000 received 0 owes 0
//! expect: 10 Mwangi   paid 4000 received 0 owes 0
//! expect: 11 Nyambura paid 4000 received 0 owes 0
//! expect: 12 Baraka   paid 4000 received 0 owes 0
//! expect: log: 58 records, 1392 bytes
//! expect: replica agrees: true
//! expect: after the power cut: 57 of 58 records recovered, 17 torn bytes cut off
//! expect: BAL Baraka => OK 4000
//! expect: BAL Juma => ERR no such member
//! hint: In `record`, call `chama.apply(&e)?;` first and `store.append(&e);` second, as Letter 26 wrote it. The `?` returns before the log is touched when the engine refuses.
// The Kamukunji Smiths' Chama: the whole workshop in one file, std only.
// Each section names the letter it came from.

// ---- Letters 4 and 19: the register and the rotation ---------------------
// The register of Letter 19: member id = position + 1.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"),
    ("Kamau", "sufurias"),
    ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"),
    ("Mutua", "wheelbarrows"),
    ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"),
    ("Kiprono", "water tanks"),
    ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"),
    ("Nyambura", "frying pans"),
    ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str {
    MEMBERS[id as usize - 1].0
}

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

// The rotation rule of Letter 4.
fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

// ---- Letter 20: what an entry is -----------------------------------------
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay } // binary codes 0,1,2,3,4 in this order

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> { Kind::ALL.iter().copied().find(|k| k.name() == word) }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

// ---- Letters 29 and 31: a ledger line, borrowed, then checked ------------
use std::fmt;

#[derive(Debug, PartialEq, Eq)]
enum ParseError {
    Fields(usize),
    Week(String),
    Member(String),
    Kind(String),
    Amount(String),
}

impl fmt::Display for ParseError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ParseError::Fields(n) => write!(f, "expected 4 fields, found {}", n),
            ParseError::Week(s) => write!(f, "bad week {:?}", s),
            ParseError::Member(s) => write!(f, "unknown member {:?}", s),
            ParseError::Kind(s) => write!(f, "unknown kind {:?}", s),
            ParseError::Amount(s) => write!(f, "bad amount {:?}", s),
        }
    }
}

// The fields are borrowed from the line (Letter 29); only an error copies them.
fn parse_entry(s: &str) -> Result<Entry, ParseError> {
    let f: Vec<&str> = s.split_ascii_whitespace().collect();
    if f.len() != 4 {
        return Err(ParseError::Fields(f.len()));
    }
    let week = f[0].parse().map_err(|_| ParseError::Week(f[0].to_string()))?;
    let member = id_of(f[1]).ok_or_else(|| ParseError::Member(f[1].to_string()))?;
    let kind = Kind::parse(f[2]).ok_or_else(|| ParseError::Kind(f[2].to_string()))?;
    let amount = f[3].parse().map_err(|_| ParseError::Amount(f[3].to_string()))?;
    Ok(Entry { week, member, kind, amount })
}

// ---- Letter 12: the 16-byte record ---------------------------------------
const RECORD_LEN: usize = 16;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

// ---- Letter 26: the store, and the border between entry and record -------
trait Store {
    fn append(&mut self, e: &Entry);
    fn scan(&self) -> Vec<Entry>;
}

fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

// ---- Letter 35: the write-ahead log --------------------------------------
// One log record: len u32 LE | sum u32 LE (FNV-1a of the payload) | payload.
// The payload is the 16-byte record, so every log record is 24 bytes.
use std::io::{self, Write};

fn fnv1a(bytes: &[u8]) -> u32 {
    let mut h: u32 = 0x811c_9dc5;
    for &b in bytes {
        h ^= b as u32;
        h = h.wrapping_mul(0x0100_0193);
    }
    h
}

fn wal_append<W: Write>(w: &mut W, payload: &[u8]) -> io::Result<()> {
    let mut rec = Vec::with_capacity(8 + payload.len());
    rec.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    rec.extend_from_slice(&fnv1a(payload).to_le_bytes());
    rec.extend_from_slice(payload);
    w.write_all(&rec)
}

fn wal_replay(log: &[u8]) -> (Vec<&[u8]>, usize) {
    let mut records = Vec::new();
    let mut pos = 0;
    while log.len() - pos >= 8 {
        let len = u32::from_le_bytes([log[pos], log[pos + 1], log[pos + 2], log[pos + 3]]) as usize;
        let sum = u32::from_le_bytes([log[pos + 4], log[pos + 5], log[pos + 6], log[pos + 7]]);
        let start = pos + 8;
        if len > log.len() - start {
            break; // the payload was torn
        }
        let payload = &log[start..start + len];
        if fnv1a(payload) != sum {
            break; // damaged: trust nothing from here on
        }
        records.push(payload);
        pos = start + len;
    }
    (records, pos)
}

// The log as a strongbox: Letter 26's two duties, kept in Letter 35's format.
// It lives in a Vec<u8> because the Playground has no disk; on a phone it is a
// File, and append ends with sync_data before anyone hears "OK".
struct LogStore { bytes: Vec<u8> }

impl Store for LogStore {
    fn append(&mut self, e: &Entry) {
        let time = 1_767_225_600 + (e.week as u64 - 1) * 604_800; // week 1 began on this second
        let payload = encode(&to_record(e, time));
        wal_append(&mut self.bytes, &payload).expect("a Vec<u8> never refuses a write");
    }
    fn scan(&self) -> Vec<Entry> {
        let (payloads, _) = wal_replay(&self.bytes); // stops at a torn tail
        payloads
            .iter()
            .map(|p| {
                let b: &[u8; RECORD_LEN] = (*p).try_into().expect("every payload is one record");
                to_entry(&decode(b)).expect("the log holds only records it encoded")
            })
            .collect()
    }
}

// ---- Letters 21 and 30: the engine, in a room of its own -----------------
mod chama {
    use crate::{name_of, payee, Entry, Kind};

    pub const CONTRIBUTION: u64 = 1000;

    pub struct Chama {
        paid: [u64; 12],     // contributions, per member
        received: [u64; 12], // payouts, per member
        owes: [u64; 12],     // loan plus 10%, not yet repaid, per member
        pot: u64,            // contributions collected and not yet paid out
        reserve: u64,        // fines and repayments, less loans
    }

    impl Chama {
        pub fn new() -> Chama {
            Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
        }

        pub fn apply(&mut self, e: &Entry) -> Result<(), String> {
            // Check everything first...
            if e.member < 1 || e.member > 12 {
                return Err(format!("no member {}", e.member));
            }
            if e.week == 0 {
                return Err("weeks are numbered from 1".to_string());
            }
            if e.amount == 0 {
                return Err("an entry of 0 shillings".to_string());
            }
            let i = (e.member - 1) as usize;
            let who = name_of(e.member);
            let amount = u64::from(e.amount);
            match e.kind {
                Kind::Contrib if amount != CONTRIBUTION => {
                    return Err(format!("a contribution is {}, not {}", CONTRIBUTION, e.amount));
                }
                Kind::Payout if e.member != payee(e.week) => {
                    return Err(format!("week {} pot goes to {}, not {}", e.week, name_of(payee(e.week)), who));
                }
                Kind::Payout if amount > self.pot => {
                    return Err(format!("the pot holds {}, not {}", self.pot, amount));
                }
                Kind::Loan if self.owes[i] > 0 => {
                    return Err(format!("{} still owes {}", who, self.owes[i]));
                }
                Kind::Loan if amount > self.reserve => {
                    return Err(format!("the reserve holds {}, not {}", self.reserve, amount));
                }
                Kind::Repay if amount > self.owes[i] => {
                    return Err(format!("{} owes {}, not {}", who, self.owes[i], amount));
                }
                _ => {}
            }
            // ...then move the money, which can no longer fail.
            match e.kind {
                Kind::Contrib => {
                    self.paid[i] += amount;
                    self.pot += amount;
                }
                Kind::Payout => {
                    self.pot -= amount;
                    self.received[i] += amount;
                }
                Kind::Fine => self.reserve += amount,
                Kind::Loan => {
                    self.reserve -= amount;
                    self.owes[i] = amount + amount / 10;
                }
                Kind::Repay => {
                    self.owes[i] -= amount;
                    self.reserve += amount;
                }
            }
            Ok(())
        }

        pub fn pot(&self) -> u64 { self.pot }
        pub fn reserve(&self) -> u64 { self.reserve }
        pub fn balance(&self, member: u8) -> u64 { self.paid[member as usize - 1] }
        pub fn received(&self, member: u8) -> u64 { self.received[member as usize - 1] }
        pub fn owes(&self, member: u8) -> u64 { self.owes[member as usize - 1] }
    }
}

use chama::Chama;

// ---- Letter 26: loading from any store, recording through one -----------
fn load(store: &dyn Store) -> Result<Chama, String> {
    let mut chama = Chama::new();
    for e in store.scan() {
        chama.apply(&e)?;
    }
    Ok(chama)
}

fn record(chama: &mut Chama, store: &mut dyn Store, e: Entry) -> Result<(), String> {
    store.append(&e);
    chama.apply(&e)?;
    Ok(())
}

// ---- Letters 41 to 43: the rules language --------------------------------
#[derive(Clone, Debug, PartialEq)]
enum Tok { Num(u64), Id(String), Sym(char), EqEq, If, Then, Else }

fn lex(s: &str) -> Result<Vec<Tok>, String> {
    let b = s.as_bytes();
    let (mut out, mut i) = (Vec::new(), 0);
    while i < b.len() {
        let start = i;
        if b[i].is_ascii_whitespace() {
            i += 1;
        } else if b[i].is_ascii_digit() {
            while i < b.len() && b[i].is_ascii_digit() { i += 1; }
            out.push(Tok::Num(s[start..i].parse().map_err(|_| "number too big")?));
        } else if b[i].is_ascii_alphabetic() {
            while i < b.len() && b[i].is_ascii_alphanumeric() { i += 1; }
            out.push(match &s[start..i] {
                "if" => Tok::If, "then" => Tok::Then, "else" => Tok::Else,
                w => Tok::Id(w.to_string()),
            });
        } else if s[i..].starts_with("==") {
            out.push(Tok::EqEq);
            i += 2;
        } else if "+-*/()<>".contains(b[i] as char) {
            out.push(Tok::Sym(b[i] as char));
            i += 1;
        } else {
            return Err(format!("unexpected character at {i}"));
        }
    }
    Ok(out)
}

enum Expr {
    Num(u64),
    Var(String),
    Bin(char, Box<Expr>, Box<Expr>),
    If(Box<Expr>, Box<Expr>, Box<Expr>),
}

struct Parser { tokens: Vec<Tok>, pos: usize }

impl Parser {
    fn peek(&self) -> Option<&Tok> { self.tokens.get(self.pos) }

    fn eat(&mut self, want: &Tok) -> bool {
        if self.peek() == Some(want) { self.pos += 1; true } else { false }
    }

    fn need(&mut self, want: Tok) -> Result<(), String> {
        if self.eat(&want) { Ok(()) } else { Err(format!("expected {want:?}")) }
    }

    // expr := 'if' expr 'then' expr 'else' expr | compare
    fn expr(&mut self) -> Result<Expr, String> {
        if self.eat(&Tok::If) {
            let c = self.expr()?;
            self.need(Tok::Then)?;
            let y = self.expr()?;
            self.need(Tok::Else)?;
            let n = self.expr()?;
            return Ok(Expr::If(Box::new(c), Box::new(y), Box::new(n)));
        }
        self.compare()
    }

    // compare := sum (('<' | '>' | '==') sum)?
    fn compare(&mut self) -> Result<Expr, String> {
        let left = self.sum()?;
        let op = match self.peek() {
            Some(Tok::Sym('<')) => '<',
            Some(Tok::Sym('>')) => '>',
            Some(Tok::EqEq) => '=',
            _ => return Ok(left),
        };
        self.pos += 1;
        Ok(Expr::Bin(op, Box::new(left), Box::new(self.sum()?)))
    }

    // sum := product (('+' | '-') product)*
    fn sum(&mut self) -> Result<Expr, String> {
        let mut left = self.product()?;
        while let Some(Tok::Sym(op @ ('+' | '-'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.product()?));
        }
        Ok(left)
    }

    // product := atom (('*' | '/') atom)*
    fn product(&mut self) -> Result<Expr, String> {
        let mut left = self.atom()?;
        while let Some(Tok::Sym(op @ ('*' | '/'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.atom()?));
        }
        Ok(left)
    }

    // atom := NUM | IDENT | '(' expr ')'
    fn atom(&mut self) -> Result<Expr, String> {
        let t = self.peek().cloned();
        self.pos += 1;
        match t {
            Some(Tok::Num(n)) => Ok(Expr::Num(n)),
            Some(Tok::Id(name)) => Ok(Expr::Var(name)),
            Some(Tok::Sym('(')) => {
                let inner = self.expr()?;
                self.need(Tok::Sym(')'))?;
                Ok(inner)
            }
            Some(t) => Err(format!("expected a number, a name or '(', found {t:?}")),
            None => Err("expected a number, a name or '(', found the end".to_string()),
        }
    }
}

fn parse(src: &str) -> Result<Expr, String> {
    let mut p = Parser { tokens: lex(src)?, pos: 0 };
    let tree = p.expr()?;
    match p.peek() {
        None => Ok(tree),
        Some(t) => Err(format!("unexpected {t:?} after the end of the rule")),
    }
}

use std::collections::HashMap;

fn eval(e: &Expr, env: &HashMap<&str, u64>) -> Result<u64, String> {
    match e {
        Expr::Num(n) => Ok(*n),
        Expr::Var(name) => env.get(name.as_str()).copied().ok_or(format!("unknown name '{name}'")),
        Expr::Bin(op, l, r) => {
            let a = eval(l, env)?;
            let b = eval(r, env)?;
            match op {
                '+' => a.checked_add(b).ok_or(format!("{a} + {b} overflows")),
                '-' => a.checked_sub(b).ok_or(format!("{a} - {b} is below zero")),
                '*' => a.checked_mul(b).ok_or(format!("{a} * {b} overflows")),
                '/' => a.checked_div(b).ok_or(format!("{a} / 0")),
                '<' => Ok((a < b) as u64),
                '>' => Ok((a > b) as u64),
                _ => Ok((a == b) as u64),
            }
        }
        Expr::If(cond, yes, no) => {
            if eval(cond, env)? != 0 {
                eval(yes, env)
            } else {
                eval(no, env)
            }
        }
    }
}

fn rule(src: &str, facts: &[(&'static str, u64)]) -> Result<u64, String> {
    eval(&parse(src)?, &facts.iter().cloned().collect())
}

// ---- Letter 39: the server's handler (no socket needed) ------------------
// BAL only: in the platform an ADD must go through `record`, so that it is logged.
fn handle(chama: &Chama, request: &str) -> String {
    match request.split_whitespace().collect::<Vec<_>>().as_slice() {
        ["BAL", name] => match id_of(name) {
            Some(id) => format!("OK {}", chama.balance(id)),
            None => "ERR no such member".to_string(),
        },
        _ => "ERR unknown request".to_string(),
    }
}

// ---- Letter 48: the workshop, assembled ----------------------------------
fn main() {
    // A month at Kamukunji, as Kamau would type it, with fines from the rules language.
    let late = [(2, "Otieno"), (3, "Wekesa"), (3, "Otieno"), (4, "Baraka")];
    let fine = rule("if late then 50 else 0", &[("late", 1)]).unwrap();
    let pot = rule("members * 1000", &[("members", 12)]).unwrap();
    let mut ledger = String::new();
    for week in 1..=4u16 {
        for (name, _) in MEMBERS {
            ledger += &format!("{week} {name} contrib 1000\n");
        }
        for (_, who) in late.iter().filter(|l| l.0 == week) {
            ledger += &format!("{week} {who} fine {fine}\n");
        }
        ledger += &format!("{week} {} payout {pot}\n", name_of(payee(week)));
        if week == 3 {
            ledger += "3 Baraka loan 100\n";
        }
    }
    ledger += "4 Mutua loan 2000\n4 Baraka repay 110\n4 Juma contrib 1000\n";

    // Every line: parse (Letter 31), then check and keep (Letter 26's record).
    let mut chama = Chama::new();
    let mut log = LogStore { bytes: Vec::new() };
    let mut rejected = Vec::new();
    for text in ledger.lines() {
        let result = parse_entry(text)
            .map_err(|e| e.to_string())
            .and_then(|e| record(&mut chama, &mut log, e));
        if let Err(why) = result {
            rejected.push(format!("{text}: {why}"));
        }
    }

    println!("{} lines in, {} rejected", ledger.lines().count(), rejected.len());
    for r in &rejected {
        println!("rejected {r}");
    }
    println!("pot {}, reserve {}", chama.pot(), chama.reserve());
    for id in 1..=12u8 {
        let (paid, got, owes) = (chama.balance(id), chama.received(id), chama.owes(id));
        println!("{:<2} {:<8} paid {} received {} owes {}", id, name_of(id), paid, got, owes);
    }
    let (records, _) = wal_replay(&log.bytes);
    println!("log: {} records, {} bytes", records.len(), log.bytes.len());

    // Kamau's laptop is shipped the log's bytes and loads from them (Letters 26 and 47).
    let shipped = LogStore { bytes: log.bytes.clone() };
    match load(&shipped) {
        Ok(kamau) => {
            let same = (1..=12u8).all(|id| {
                kamau.balance(id) == chama.balance(id)
                    && kamau.received(id) == chama.received(id)
                    && kamau.owes(id) == chama.owes(id)
            }) && kamau.pot() == chama.pot()
                && kamau.reserve() == chama.reserve();
            println!("replica agrees: {same}");
        }
        Err(why) => println!("replica refused the log: {why}"),
    }

    // The power goes off in the middle of the last write (Letter 35):
    // replay, and cut the torn tail away before anything new is appended.
    let mut torn = log.bytes[..log.bytes.len() - 7].to_vec();
    let (recovered, valid) = wal_replay(&torn);
    let (n, cut) = (recovered.len(), torn.len() - valid);
    torn.truncate(valid);
    println!("after the power cut: {} of {} records recovered, {} torn bytes cut off", n, records.len(), cut);

    for req in ["BAL Baraka", "BAL Juma"] {
        println!("{req} => {}", handle(&chama, req));
    }
}
```

```rust-solution
// The Kamukunji Smiths' Chama: the whole workshop in one file, std only.
// Each section names the letter it came from.

// ---- Letters 4 and 19: the register and the rotation ---------------------
// The register of Letter 19: member id = position + 1.
const MEMBERS: [(&str, &str); 12] = [
    ("Achieng", "jikos"),
    ("Kamau", "sufurias"),
    ("Otieno", "debes and metal boxes"),
    ("Njeri", "hinges and bolts"),
    ("Mutua", "wheelbarrows"),
    ("Wekesa", "charcoal grates"),
    ("Chebet", "padlocks"),
    ("Kiprono", "water tanks"),
    ("Auma", "tin lamps"),
    ("Mwangi", "gates and grilles"),
    ("Nyambura", "frying pans"),
    ("Baraka", "tools for the others"),
];

fn name_of(id: u8) -> &'static str {
    MEMBERS[id as usize - 1].0
}

fn id_of(name: &str) -> Option<u8> {
    MEMBERS.iter().position(|m| m.0 == name).map(|i| i as u8 + 1)
}

// The rotation rule of Letter 4.
fn payee(week: u16) -> u8 {
    ((week - 1) % 12 + 1) as u8
}

// ---- Letter 20: what an entry is -----------------------------------------
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind { Contrib, Payout, Fine, Loan, Repay } // binary codes 0,1,2,3,4 in this order

impl Kind {
    const ALL: [Kind; 5] = [Kind::Contrib, Kind::Payout, Kind::Fine, Kind::Loan, Kind::Repay];
    fn code(self) -> u8 { self as u8 }
    fn from_code(c: u8) -> Option<Kind> { Kind::ALL.get(c as usize).copied() }
    fn name(self) -> &'static str {
        match self {
            Kind::Contrib => "contrib",
            Kind::Payout => "payout",
            Kind::Fine => "fine",
            Kind::Loan => "loan",
            Kind::Repay => "repay",
        }
    }
    fn parse(word: &str) -> Option<Kind> { Kind::ALL.iter().copied().find(|k| k.name() == word) }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Entry { week: u16, member: u8, kind: Kind, amount: u32 }

// ---- Letters 29 and 31: a ledger line, borrowed, then checked ------------
use std::fmt;

#[derive(Debug, PartialEq, Eq)]
enum ParseError {
    Fields(usize),
    Week(String),
    Member(String),
    Kind(String),
    Amount(String),
}

impl fmt::Display for ParseError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ParseError::Fields(n) => write!(f, "expected 4 fields, found {}", n),
            ParseError::Week(s) => write!(f, "bad week {:?}", s),
            ParseError::Member(s) => write!(f, "unknown member {:?}", s),
            ParseError::Kind(s) => write!(f, "unknown kind {:?}", s),
            ParseError::Amount(s) => write!(f, "bad amount {:?}", s),
        }
    }
}

// The fields are borrowed from the line (Letter 29); only an error copies them.
fn parse_entry(s: &str) -> Result<Entry, ParseError> {
    let f: Vec<&str> = s.split_ascii_whitespace().collect();
    if f.len() != 4 {
        return Err(ParseError::Fields(f.len()));
    }
    let week = f[0].parse().map_err(|_| ParseError::Week(f[0].to_string()))?;
    let member = id_of(f[1]).ok_or_else(|| ParseError::Member(f[1].to_string()))?;
    let kind = Kind::parse(f[2]).ok_or_else(|| ParseError::Kind(f[2].to_string()))?;
    let amount = f[3].parse().map_err(|_| ParseError::Amount(f[3].to_string()))?;
    Ok(Entry { week, member, kind, amount })
}

// ---- Letter 12: the 16-byte record ---------------------------------------
const RECORD_LEN: usize = 16;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Record { week: u16, member: u8, kind: u8, amount: u32, time: u64 }

fn encode(r: &Record) -> [u8; RECORD_LEN] {
    let mut b = [0u8; RECORD_LEN];
    b[0..2].copy_from_slice(&r.week.to_le_bytes());
    b[2] = r.member;
    b[3] = r.kind;
    b[4..8].copy_from_slice(&r.amount.to_le_bytes());
    b[8..16].copy_from_slice(&r.time.to_le_bytes());
    b
}

fn decode(b: &[u8; RECORD_LEN]) -> Record {
    Record {
        week: u16::from_le_bytes([b[0], b[1]]),
        member: b[2],
        kind: b[3],
        amount: u32::from_le_bytes([b[4], b[5], b[6], b[7]]),
        time: u64::from_le_bytes(b[8..16].try_into().unwrap()),
    }
}

// ---- Letter 26: the store, and the border between entry and record -------
trait Store {
    fn append(&mut self, e: &Entry);
    fn scan(&self) -> Vec<Entry>;
}

fn to_record(e: &Entry, time: u64) -> Record {
    Record { week: e.week, member: e.member, kind: e.kind.code(), amount: e.amount, time }
}

fn to_entry(r: &Record) -> Option<Entry> {
    Some(Entry { week: r.week, member: r.member, kind: Kind::from_code(r.kind)?, amount: r.amount })
}

// ---- Letter 35: the write-ahead log --------------------------------------
// One log record: len u32 LE | sum u32 LE (FNV-1a of the payload) | payload.
// The payload is the 16-byte record, so every log record is 24 bytes.
use std::io::{self, Write};

fn fnv1a(bytes: &[u8]) -> u32 {
    let mut h: u32 = 0x811c_9dc5;
    for &b in bytes {
        h ^= b as u32;
        h = h.wrapping_mul(0x0100_0193);
    }
    h
}

fn wal_append<W: Write>(w: &mut W, payload: &[u8]) -> io::Result<()> {
    let mut rec = Vec::with_capacity(8 + payload.len());
    rec.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    rec.extend_from_slice(&fnv1a(payload).to_le_bytes());
    rec.extend_from_slice(payload);
    w.write_all(&rec)
}

fn wal_replay(log: &[u8]) -> (Vec<&[u8]>, usize) {
    let mut records = Vec::new();
    let mut pos = 0;
    while log.len() - pos >= 8 {
        let len = u32::from_le_bytes([log[pos], log[pos + 1], log[pos + 2], log[pos + 3]]) as usize;
        let sum = u32::from_le_bytes([log[pos + 4], log[pos + 5], log[pos + 6], log[pos + 7]]);
        let start = pos + 8;
        if len > log.len() - start {
            break; // the payload was torn
        }
        let payload = &log[start..start + len];
        if fnv1a(payload) != sum {
            break; // damaged: trust nothing from here on
        }
        records.push(payload);
        pos = start + len;
    }
    (records, pos)
}

// The log as a strongbox: Letter 26's two duties, kept in Letter 35's format.
// It lives in a Vec<u8> because the Playground has no disk; on a phone it is a
// File, and append ends with sync_data before anyone hears "OK".
struct LogStore { bytes: Vec<u8> }

impl Store for LogStore {
    fn append(&mut self, e: &Entry) {
        let time = 1_767_225_600 + (e.week as u64 - 1) * 604_800; // week 1 began on this second
        let payload = encode(&to_record(e, time));
        wal_append(&mut self.bytes, &payload).expect("a Vec<u8> never refuses a write");
    }
    fn scan(&self) -> Vec<Entry> {
        let (payloads, _) = wal_replay(&self.bytes); // stops at a torn tail
        payloads
            .iter()
            .map(|p| {
                let b: &[u8; RECORD_LEN] = (*p).try_into().expect("every payload is one record");
                to_entry(&decode(b)).expect("the log holds only records it encoded")
            })
            .collect()
    }
}

// ---- Letters 21 and 30: the engine, in a room of its own -----------------
mod chama {
    use crate::{name_of, payee, Entry, Kind};

    pub const CONTRIBUTION: u64 = 1000;

    pub struct Chama {
        paid: [u64; 12],     // contributions, per member
        received: [u64; 12], // payouts, per member
        owes: [u64; 12],     // loan plus 10%, not yet repaid, per member
        pot: u64,            // contributions collected and not yet paid out
        reserve: u64,        // fines and repayments, less loans
    }

    impl Chama {
        pub fn new() -> Chama {
            Chama { paid: [0; 12], received: [0; 12], owes: [0; 12], pot: 0, reserve: 0 }
        }

        pub fn apply(&mut self, e: &Entry) -> Result<(), String> {
            // Check everything first...
            if e.member < 1 || e.member > 12 {
                return Err(format!("no member {}", e.member));
            }
            if e.week == 0 {
                return Err("weeks are numbered from 1".to_string());
            }
            if e.amount == 0 {
                return Err("an entry of 0 shillings".to_string());
            }
            let i = (e.member - 1) as usize;
            let who = name_of(e.member);
            let amount = u64::from(e.amount);
            match e.kind {
                Kind::Contrib if amount != CONTRIBUTION => {
                    return Err(format!("a contribution is {}, not {}", CONTRIBUTION, e.amount));
                }
                Kind::Payout if e.member != payee(e.week) => {
                    return Err(format!("week {} pot goes to {}, not {}", e.week, name_of(payee(e.week)), who));
                }
                Kind::Payout if amount > self.pot => {
                    return Err(format!("the pot holds {}, not {}", self.pot, amount));
                }
                Kind::Loan if self.owes[i] > 0 => {
                    return Err(format!("{} still owes {}", who, self.owes[i]));
                }
                Kind::Loan if amount > self.reserve => {
                    return Err(format!("the reserve holds {}, not {}", self.reserve, amount));
                }
                Kind::Repay if amount > self.owes[i] => {
                    return Err(format!("{} owes {}, not {}", who, self.owes[i], amount));
                }
                _ => {}
            }
            // ...then move the money, which can no longer fail.
            match e.kind {
                Kind::Contrib => {
                    self.paid[i] += amount;
                    self.pot += amount;
                }
                Kind::Payout => {
                    self.pot -= amount;
                    self.received[i] += amount;
                }
                Kind::Fine => self.reserve += amount,
                Kind::Loan => {
                    self.reserve -= amount;
                    self.owes[i] = amount + amount / 10;
                }
                Kind::Repay => {
                    self.owes[i] -= amount;
                    self.reserve += amount;
                }
            }
            Ok(())
        }

        pub fn pot(&self) -> u64 { self.pot }
        pub fn reserve(&self) -> u64 { self.reserve }
        pub fn balance(&self, member: u8) -> u64 { self.paid[member as usize - 1] }
        pub fn received(&self, member: u8) -> u64 { self.received[member as usize - 1] }
        pub fn owes(&self, member: u8) -> u64 { self.owes[member as usize - 1] }
    }
}

use chama::Chama;

// ---- Letter 26: loading from any store, recording through one -----------
fn load(store: &dyn Store) -> Result<Chama, String> {
    let mut chama = Chama::new();
    for e in store.scan() {
        chama.apply(&e)?;
    }
    Ok(chama)
}

fn record(chama: &mut Chama, store: &mut dyn Store, e: Entry) -> Result<(), String> {
    chama.apply(&e)?; // the treasurer's rules first: a refused entry is never kept
    store.append(&e);
    Ok(())
}

// ---- Letters 41 to 43: the rules language --------------------------------
#[derive(Clone, Debug, PartialEq)]
enum Tok { Num(u64), Id(String), Sym(char), EqEq, If, Then, Else }

fn lex(s: &str) -> Result<Vec<Tok>, String> {
    let b = s.as_bytes();
    let (mut out, mut i) = (Vec::new(), 0);
    while i < b.len() {
        let start = i;
        if b[i].is_ascii_whitespace() {
            i += 1;
        } else if b[i].is_ascii_digit() {
            while i < b.len() && b[i].is_ascii_digit() { i += 1; }
            out.push(Tok::Num(s[start..i].parse().map_err(|_| "number too big")?));
        } else if b[i].is_ascii_alphabetic() {
            while i < b.len() && b[i].is_ascii_alphanumeric() { i += 1; }
            out.push(match &s[start..i] {
                "if" => Tok::If, "then" => Tok::Then, "else" => Tok::Else,
                w => Tok::Id(w.to_string()),
            });
        } else if s[i..].starts_with("==") {
            out.push(Tok::EqEq);
            i += 2;
        } else if "+-*/()<>".contains(b[i] as char) {
            out.push(Tok::Sym(b[i] as char));
            i += 1;
        } else {
            return Err(format!("unexpected character at {i}"));
        }
    }
    Ok(out)
}

enum Expr {
    Num(u64),
    Var(String),
    Bin(char, Box<Expr>, Box<Expr>),
    If(Box<Expr>, Box<Expr>, Box<Expr>),
}

struct Parser { tokens: Vec<Tok>, pos: usize }

impl Parser {
    fn peek(&self) -> Option<&Tok> { self.tokens.get(self.pos) }

    fn eat(&mut self, want: &Tok) -> bool {
        if self.peek() == Some(want) { self.pos += 1; true } else { false }
    }

    fn need(&mut self, want: Tok) -> Result<(), String> {
        if self.eat(&want) { Ok(()) } else { Err(format!("expected {want:?}")) }
    }

    // expr := 'if' expr 'then' expr 'else' expr | compare
    fn expr(&mut self) -> Result<Expr, String> {
        if self.eat(&Tok::If) {
            let c = self.expr()?;
            self.need(Tok::Then)?;
            let y = self.expr()?;
            self.need(Tok::Else)?;
            let n = self.expr()?;
            return Ok(Expr::If(Box::new(c), Box::new(y), Box::new(n)));
        }
        self.compare()
    }

    // compare := sum (('<' | '>' | '==') sum)?
    fn compare(&mut self) -> Result<Expr, String> {
        let left = self.sum()?;
        let op = match self.peek() {
            Some(Tok::Sym('<')) => '<',
            Some(Tok::Sym('>')) => '>',
            Some(Tok::EqEq) => '=',
            _ => return Ok(left),
        };
        self.pos += 1;
        Ok(Expr::Bin(op, Box::new(left), Box::new(self.sum()?)))
    }

    // sum := product (('+' | '-') product)*
    fn sum(&mut self) -> Result<Expr, String> {
        let mut left = self.product()?;
        while let Some(Tok::Sym(op @ ('+' | '-'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.product()?));
        }
        Ok(left)
    }

    // product := atom (('*' | '/') atom)*
    fn product(&mut self) -> Result<Expr, String> {
        let mut left = self.atom()?;
        while let Some(Tok::Sym(op @ ('*' | '/'))) = self.peek().cloned() {
            self.pos += 1;
            left = Expr::Bin(op, Box::new(left), Box::new(self.atom()?));
        }
        Ok(left)
    }

    // atom := NUM | IDENT | '(' expr ')'
    fn atom(&mut self) -> Result<Expr, String> {
        let t = self.peek().cloned();
        self.pos += 1;
        match t {
            Some(Tok::Num(n)) => Ok(Expr::Num(n)),
            Some(Tok::Id(name)) => Ok(Expr::Var(name)),
            Some(Tok::Sym('(')) => {
                let inner = self.expr()?;
                self.need(Tok::Sym(')'))?;
                Ok(inner)
            }
            Some(t) => Err(format!("expected a number, a name or '(', found {t:?}")),
            None => Err("expected a number, a name or '(', found the end".to_string()),
        }
    }
}

fn parse(src: &str) -> Result<Expr, String> {
    let mut p = Parser { tokens: lex(src)?, pos: 0 };
    let tree = p.expr()?;
    match p.peek() {
        None => Ok(tree),
        Some(t) => Err(format!("unexpected {t:?} after the end of the rule")),
    }
}

use std::collections::HashMap;

fn eval(e: &Expr, env: &HashMap<&str, u64>) -> Result<u64, String> {
    match e {
        Expr::Num(n) => Ok(*n),
        Expr::Var(name) => env.get(name.as_str()).copied().ok_or(format!("unknown name '{name}'")),
        Expr::Bin(op, l, r) => {
            let a = eval(l, env)?;
            let b = eval(r, env)?;
            match op {
                '+' => a.checked_add(b).ok_or(format!("{a} + {b} overflows")),
                '-' => a.checked_sub(b).ok_or(format!("{a} - {b} is below zero")),
                '*' => a.checked_mul(b).ok_or(format!("{a} * {b} overflows")),
                '/' => a.checked_div(b).ok_or(format!("{a} / 0")),
                '<' => Ok((a < b) as u64),
                '>' => Ok((a > b) as u64),
                _ => Ok((a == b) as u64),
            }
        }
        Expr::If(cond, yes, no) => {
            if eval(cond, env)? != 0 {
                eval(yes, env)
            } else {
                eval(no, env)
            }
        }
    }
}

fn rule(src: &str, facts: &[(&'static str, u64)]) -> Result<u64, String> {
    eval(&parse(src)?, &facts.iter().cloned().collect())
}

// ---- Letter 39: the server's handler (no socket needed) ------------------
// BAL only: in the platform an ADD must go through `record`, so that it is logged.
fn handle(chama: &Chama, request: &str) -> String {
    match request.split_whitespace().collect::<Vec<_>>().as_slice() {
        ["BAL", name] => match id_of(name) {
            Some(id) => format!("OK {}", chama.balance(id)),
            None => "ERR no such member".to_string(),
        },
        _ => "ERR unknown request".to_string(),
    }
}

// ---- Letter 48: the workshop, assembled ----------------------------------
fn main() {
    // A month at Kamukunji, as Kamau would type it, with fines from the rules language.
    let late = [(2, "Otieno"), (3, "Wekesa"), (3, "Otieno"), (4, "Baraka")];
    let fine = rule("if late then 50 else 0", &[("late", 1)]).unwrap();
    let pot = rule("members * 1000", &[("members", 12)]).unwrap();
    let mut ledger = String::new();
    for week in 1..=4u16 {
        for (name, _) in MEMBERS {
            ledger += &format!("{week} {name} contrib 1000\n");
        }
        for (_, who) in late.iter().filter(|l| l.0 == week) {
            ledger += &format!("{week} {who} fine {fine}\n");
        }
        ledger += &format!("{week} {} payout {pot}\n", name_of(payee(week)));
        if week == 3 {
            ledger += "3 Baraka loan 100\n";
        }
    }
    ledger += "4 Mutua loan 2000\n4 Baraka repay 110\n4 Juma contrib 1000\n";

    // Every line: parse (Letter 31), then check and keep (Letter 26's record).
    let mut chama = Chama::new();
    let mut log = LogStore { bytes: Vec::new() };
    let mut rejected = Vec::new();
    for text in ledger.lines() {
        let result = parse_entry(text)
            .map_err(|e| e.to_string())
            .and_then(|e| record(&mut chama, &mut log, e));
        if let Err(why) = result {
            rejected.push(format!("{text}: {why}"));
        }
    }

    println!("{} lines in, {} rejected", ledger.lines().count(), rejected.len());
    for r in &rejected {
        println!("rejected {r}");
    }
    println!("pot {}, reserve {}", chama.pot(), chama.reserve());
    for id in 1..=12u8 {
        let (paid, got, owes) = (chama.balance(id), chama.received(id), chama.owes(id));
        println!("{:<2} {:<8} paid {} received {} owes {}", id, name_of(id), paid, got, owes);
    }
    let (records, _) = wal_replay(&log.bytes);
    println!("log: {} records, {} bytes", records.len(), log.bytes.len());

    // Kamau's laptop is shipped the log's bytes and loads from them (Letters 26 and 47).
    let shipped = LogStore { bytes: log.bytes.clone() };
    match load(&shipped) {
        Ok(kamau) => {
            let same = (1..=12u8).all(|id| {
                kamau.balance(id) == chama.balance(id)
                    && kamau.received(id) == chama.received(id)
                    && kamau.owes(id) == chama.owes(id)
            }) && kamau.pot() == chama.pot()
                && kamau.reserve() == chama.reserve();
            println!("replica agrees: {same}");
        }
        Err(why) => println!("replica refused the log: {why}"),
    }

    // The power goes off in the middle of the last write (Letter 35):
    // replay, and cut the torn tail away before anything new is appended.
    let mut torn = log.bytes[..log.bytes.len() - 7].to_vec();
    let (recovered, valid) = wal_replay(&torn);
    let (n, cut) = (recovered.len(), torn.len() - valid);
    torn.truncate(valid);
    println!("after the power cut: {} of {} records recovered, {} torn bytes cut off", n, records.len(), cut);

    for req in ["BAL Baraka", "BAL Juma"] {
        println!("{req} => {}", handle(&chama, req));
    }
}
```

Look at what is in that file. Not a framework, not a database, not a single crate from outside the standard library: only the pieces you made, each small enough to understand completely, fitted together into something that keeps the savings of twelve families honest. Every byte it writes you can account for; every refusal it makes it can explain; every machine that holds a copy will agree with every other. In the Preface I quoted the saying widely attributed to Ritchie, that Unix is simple but that you have to be a genius to understand the simplicity. Perhaps the genius is not in any one part but in how plainly the parts fit. You did not need to be a genius. You needed only to build one piece at a time, and to know the bits before you named the idea.

---

## Epilogue: On the Smith Who Makes the Tools

Dear Reader,

We began with `hello, world`, two words printed by a program that did nothing else, and we end with a platform: a ledger, an engine, a log that survives the power cuts, a server, a language of its own, and a second machine that keeps a faithful copy of it all. Between the two lie forty-eight letters, and I want to use this last one not to teach anything new but to look back along the row, as a smith looks back at the day's work in the evening light, and to say what I hope you are carrying away.

**The seven laws, once more.** I told you in the Preface that the laws were a synthesis in the spirit of three masters, not words from their mouths. Now that you have built with them, they should read differently.

*Representation before abstraction.* You learned the bits before you named the ideas: a byte read as 200 or as -56, a shilling as a whole number because a float cannot hold a tenth, a record of sixteen bytes in fixed places. Every abstraction you built afterwards stood on representations you could draw on paper.

*Simplicity before cleverness.* The job board was a queue and two `drop` calls. The executor was a loop, a poll and a park. The interpreter was one `match`. Kernighan warned that debugging is twice as hard as writing, so that code written as cleverly as you can manage is code you cannot debug; you saw why in the hangs and the deadlocks, which were always somewhere clever.

*Composition before complexity.* No piece of the platform is large. Each takes one shape and returns another, and the whole is the pieces fitted end to end, a Unix pipeline, a Kamukunji row.

*Ownership before mutation.* Before changing anything you asked who holds it: the borrowed slice, the moved value, the shillings inside the mutex, the one treasurer's book that alone may be written.

*Types tell the truth.* The engine could not be made to pay the wrong member; the parser could not forget a kind of node; the token could not be read as a number unless it was one. Wrong states were not checked for. They were unwritable.

*Measure before you optimize.* Kamau's stopwatch found the walk to the storeroom that every opinion missed, and the allocation counter turned "probably fast" into a number a test can hold.

*Every abstraction must earn its keep.* We added a trait when two stores needed one engine, a language when the rules changed more often than the code, a replica when a phone became too small a thing to trust. We did not add an abstraction because it was fashionable, and the platform is small because of it.

Seven laws, and you will notice they are really one: see the thing as it is, and build no more than it needs.

**Baraka.** In the first letters Baraka was the apprentice of the row, the youngest member of the chama, the one who fetched rivets and swept the shed and made small tools for the others: a punch for Chebet's padlocks, a jig for bending Mwangi's grilles. He watched the program being built, and near the end it was he who asked the question that gave the chama its own language: why should the rules live inside the program at all? He was the one who could answer Wekesa at the meeting about the reserve, because he had typed the engine himself.

That is the whole meaning of the apprenticeship, at the forge or at the keyboard. An apprentice begins by using tools other people made. A smith is someone who makes his own: who, when no tool exists for the job in front of him, takes scrap and fire and makes one. The jua kali artisans of Kamukunji have been doing this for generations, turning oil drums and car panels into stoves, boxes, lamps and gates, not because someone handed them a factory but because they understood the metal well enough to make what they needed from what they had. The programs in this book were made the same way: std only, no crates, from the bytes up. Not because crates are bad (when you build for real you will use tokio and serde and clap, and you should), but because a builder who has made a channel, a parser and a replicated log by hand will use other people's versions as a smith uses another smith's tongs: knowing what is inside them, knowing when they will fail, and able to make a new pair if they break.

**Sovereignty.** There is a reason this library keeps returning to that idea. For most of the history of computing, Africa has been a continent of users: of software written elsewhere, for other people's problems, sold back at other people's prices. M-Pesa showed the world what happens when that changes, when people who understand a local need build the tool for it themselves, and the tool turns out to teach the world something. The chama, the susu, the esusu, the stokvel: these are institutions of savings and trust older than any bank, and they deserve software made by people who understand them from the inside. That software will not be written by people who can only use tools. It will be written by people who can make them.

Ritchie and Thompson made Unix in a small team. The machine on which you read this runs on the C they made, the files and pipes they imagined, the small sharp tools of their tradition, and on languages such as Go, made in part by the same hands, and Rust, made to keep C's promise of control without its dangers. None of it was handed down from heaven, and none of it is beyond you. Every piece is made of things you now understand: bytes, records, ownership, a loop over input, a function from one shape to the next.

**Where to go next.** If the bytes and the machine underneath held you, *Letters on the Universal Machine* will take you into WebAssembly, the stack machine that lets the code you write in Rust run safely in any browser, on any phone, offline. If the rules language made you want to write programs that write programs, *Letters on the Word That Writes Words* teaches Rust's macros, the language inside the language taken one step further. And if you want to understand, at depth, *why* ownership and borrowing are shaped the way they are, *Letters on the Ownership of Memory* is the companion to this book: it gives the reasons, as this one gave the bench. Read them in any order. Type every program.

**The last word.** At dusk in Kamukunji the hammers slow and stop, the fires are banked, and the row goes quiet. What remains on the benches is the day's work: pots, stoves, boxes, hinges, each one plain, each one made to do one thing well, each one the product of many hands passing work along. There is a beauty in that which needs no decoration, the beauty of a thing that is exactly what it should be. You have seen the same beauty in this book: in a sixteen-byte record whose every byte has its place, in a parser whose functions mirror its grammar line for line, in two ledgers on two machines that agree because of a number in the margin.

Euler, writing to his princess, kept returning to wonder that the world should be so ordered that a few simple laws, understood clearly, explain so much. I have felt that wonder writing these letters, and I hope you have felt it building with them. The same few principles govern the smith's row and the operating system, the chama's book and the replicated log, the grammar of a Swahili sentence and the shape of a parse tree. Such order was not invented by any of us; we found it, as the smiths found the ways of iron. And the One who made a world in which a few simple laws, understood clearly, let a young apprentice in a tin shed under a fierce sun build the tools his community needs, is worthy of our gratitude and our love.

Go and make something. Make it small, make it sharp, and make it fit.
