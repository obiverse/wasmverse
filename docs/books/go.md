# Letters on Plain Speech

### A Treatise on Go, from the Compiler's Strictness to the Goroutine's Patience

*In the manner of Euler's Letters to a German Princess*

---

## Preface

Dear Reader,

There is a kind of speaker every village knows. He is the elder who, in council, says little — and what little he says everyone remembers. He does not pile clause upon clause. He does not adorn his sentences with ornament. He speaks in short, declarative thoughts, each one settling on the audience like a stone on still water. When he finishes, the matter is clearer than before he began.

There is another kind of speaker. He is the eloquent one, the man of many languages, who quotes the poets and the proverbs, who turns each idea three times before letting it go. His speech is admirable; it is also exhausting; and after a long council, no one remembers what was decided.

The two speakers are not better or worse than each other — they have different gifts for different occasions — but the village that must build a granary before the rains *needs the elder of plain speech*. The work cannot wait for ornament; the meaning must be transmitted without ambiguity to many hands; the decisions must be remembered. Plain speech is not poor speech. It is the speech of consequence.

**Go** — the programming language created at Google by Robert Griesemer, Rob Pike, and Ken Thompson, released to the public in 2009 — is the elder of plain speech in the world of programming languages. Its design rejects ornament with deliberate severity. There are no class hierarchies. There are no exceptions. There are no generics until 2022, and even then in restrained form. There is no operator overloading, no implicit type conversion, no inheritance, no nullable types beyond a single `nil`, no method overloading, no constructors. What remains is a small, clear set of features that, mastered together, produce programs that almost any reader can follow.

The result of this severity is that Go became, in the decade and a half since its release, the language of the modern infrastructure layer. **Docker** is written in Go. **Kubernetes** is written in Go. **Terraform** is written in Go. **Prometheus**, **Grafana**, **CockroachDB**, **InfluxDB**, **Caddy**, **Hugo**, **Vault**, **Consul**, **etcd**, **MinIO**, and an enormous fraction of the cloud‑native ecosystem that runs the modern internet — all written in Go. The pattern is hard to miss: when a team needs to build a system that many other teams will read, modify, and run reliably at scale, they choose plain speech.

I shall explain Go to you in its entirety. We shall begin with the philosophy that produced its severity, and we shall climb through the language's features — types, functions, structs, interfaces, errors — to its crown jewel: **concurrency**, expressed through goroutines and channels in a style that traces back to Tony Hoare's *Communicating Sequential Processes* of 1978. We shall examine the standard library, the toolchain, the build system, and the production disciplines that have made Go the workhorse of the cloud. We shall close with the honest question: when does your problem want Go, and when does it want a different tool?

I will draw, as always, from the world beyond computing. The principles that govern Go are the principles of any guild that values *what works over what dazzles*. The blacksmith of Suame Magazine in Kumasi, who has forged the same well‑tested hinge a thousand times and refuses the temptation of a more elaborate design. The boatbuilder of Lamu, who carves the same lateen sail his grandfather carved because the design has proven itself against every wind. Go is built in this tradition. A truth that lives only in code is not yet understood.

By the end of these letters, you will not merely know how to write Go. You will understand why Go's authors chose to remove features other languages chose to add, why those choices produced the language that built the cloud, and why — for the African builder of services that must run reliably under load — Go offers a productivity that is the productivity of *not getting in your way*. The compiler is strict; the language is plain; the deployment is a single binary; the cloud runs on it.

Let us begin.

---

## Part I: The Why and the How

*On the discipline of simplicity, on the systems Go built, and on the toolchain*

---

### Letter 1: On Go and the Discipline of Simplicity

Dear Reader,

The language that immediately preceded Go in its niche was **Java**. Java had been the dominant language of server‑side software for fifteen years. It worked. It also accumulated, decade by decade, a vast surface: generics with elaborate type parameters, annotations with framework‑specific magic, dependency‑injection containers, AOP, design patterns whose intricate naming conventions filled entire books. A real Java codebase often required a junior engineer to spend weeks before they could *read* the code, let alone modify it.

The frustration with this state of affairs accumulated at Google, which ran an enormous Java codebase, alongside C++ and Python. In 2007, three engineers — Griesemer, Pike, and Thompson — sat in a Google meeting room and began sketching what would become Go. Their stated goal was a language that:

- Compiled quickly to a single static binary (no JVM, no dynamic dependencies).
- Ran efficiently as a long‑running server.
- Made concurrency natural and safe.
- Was *small enough that a developer could hold the whole language in their head*.

The last goal was the controversial one. Most language designers, when faced with a feature request, ask "can we add it?" Go's designers asked "must we add it?" The bias was always toward *not adding*. The result is a language that, by 2025, can be summarized completely in fewer than 100 pages of documentation — versus thousands for Java or C++.

The specific omissions are instructive:

**No classes.** Go has *structs* (data) and *methods* (functions associated with a type). No inheritance. No method overriding. Code reuse happens through composition (embedding one struct in another) and through interfaces.

**No exceptions.** Errors are *values* returned from functions, just like any other result. The famous `if err != nil` is the Go idiom.

**No implicit type conversion.** An `int32` is not assignable to an `int64` without an explicit cast. Compile errors catch the mistakes that other languages defer to runtime.

**No generics for many years.** Generics were added in Go 1.18 (2022) after intense community debate. The implementation is intentionally restrained.

**No null beyond `nil`.** No multiple null types, no nullability annotations, no Maybe/Optional wrapping. `nil` is the zero value for pointers, slices, maps, channels, interfaces. The language deals with it uniformly.

**No operator overloading.** `a + b` means addition for numbers and concatenation for strings; it does not call user code. You cannot write a complex‑number library where `c1 + c2` calls your method.

**No expression‑level conditionals.** No ternary `condition ? a : b`. You write an `if`. The language reads sentence by sentence.

The trade is real. Some operations that would be one line in Python or Ruby are five lines in Go. The verbosity is the price of explicitness. The benefit: any reader, opening a Go file for the first time, can predict what every line does without consulting documentation. The code reveals itself.

```go
// Read a file, parse JSON, return the result
package main

import (
    "encoding/json"
    "fmt"
    "os"
)

type Bale struct {
    SKU   string `json:"sku"`
    Yards int    `json:"yards"`
}

func main() {
    data, err := os.ReadFile("bales.json")
    if err != nil {
        fmt.Println("error:", err)
        os.Exit(1)
    }

    var bales []Bale
    if err := json.Unmarshal(data, &bales); err != nil {
        fmt.Println("error:", err)
        os.Exit(1)
    }

    for _, b := range bales {
        fmt.Println(b.SKU, b.Yards)
    }
}
```

Read this carefully. Twenty lines; no surprises. The imports are explicit. The struct is plain data with JSON tags. The reading is `os.ReadFile`, which returns `(data, err)`. The error is checked immediately. The parsing is `json.Unmarshal`. The error is checked again. The loop iterates. No metaclasses, no decorators, no reflection magic. Every line means exactly what it appears to mean.

The parallel: the **proverbs of the Akan elder** are not poetry; they are *consequence in compact form*. "*Tikoro nko agyina*" — one head does not constitute a council. The proverb is small. Its meaning is precise. A child can repeat it; an elder can apply it to a complex dispute; both arrive at the same understanding. Go is built in this idiom: small constructs; precise meanings; the same code legible to a junior and an architect.

In the next letter we shall examine the systems Go has produced — the evidence that plain speech, at scale, builds infrastructure that ornament cannot.

```go-exercise
//! task: Write `label`, a function with one job: say what a bale is. "DWP-016 16 yards" when there is cloth; when `Yards` is zero, return "DWP-016 out of stock" at once and go no further. No ternary, no cleverness — a sentence a junior and an architect read the same way.
//! expect: DWP-016 16 yards
//! expect: DWP-019 out of stock
//! hint: An early `if ... { return }` handles the empty bale; `fmt.Sprintf` writes the rest.
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func label(b Bale) string { panic("not yet") }

func main() {
	fmt.Println(label(Bale{SKU: "DWP-016", Yards: 16}))
	fmt.Println(label(Bale{SKU: "DWP-019"}))
}
```

```go-solution
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func label(b Bale) string {
	if b.Yards == 0 {
		return b.SKU + " out of stock"
	}
	return fmt.Sprintf("%s %d yards", b.SKU, b.Yards)
}

func main() {
	fmt.Println(label(Bale{SKU: "DWP-016", Yards: 16}))
	fmt.Println(label(Bale{SKU: "DWP-019"}))
}
```

---

### Letter 2: On the Systems Go Built

Dear Reader,

A language's character is best read in the artifacts it produces. Go, in the decade and a half since its release, has produced an extraordinary catalog. Let me list the systems written in Go that, taken together, constitute the modern cloud:

**Docker.** The container runtime that standardized software packaging. We saw it in our DevOps treatise.

**Kubernetes.** The orchestrator that became the default for cloud‑native deployment. We saw it in our Kubernetes treatise.

**Terraform.** The infrastructure‑as‑code tool that turned cloud configuration into versioned source.

**Prometheus.** The metrics database that observability runs on.

**Hugo.** The static site generator that powers a significant fraction of the world's documentation sites.

**CockroachDB.** A distributed SQL database that survives node and region failures.

**InfluxDB.** A time‑series database for metrics.

**Caddy.** A web server with automatic HTTPS.

**MinIO.** S3‑compatible object storage.

**Vault.** HashiCorp's secrets manager.

**Consul.** HashiCorp's service discovery and KV store.

**etcd.** The distributed key‑value store that backs Kubernetes itself.

**Grafana** (a substantial portion is Go, with TypeScript for the UI).

**Mattermost.** Open‑source team chat.

**syncthing.** Peer‑to‑peer file synchronization.

**rclone.** The "rsync for cloud storage."

**Drone.** A CI/CD platform.

**Gitea.** Self‑hosted git platform.

**The Tailscale wireguard mesh.**

**Cilium.** Kubernetes networking.

**Helm.** Kubernetes package manager.

This is not a random sample. These are the *load‑bearing pieces* of modern infrastructure. When an African startup deploys to AWS, the layers between their application and the silicon are written, predominantly, in Go. Their containers are built by Docker. Their cluster is run by Kubernetes. Their secrets are managed by Vault. Their monitoring is Prometheus. Their static assets are served by Caddy. Their files might be stored by MinIO. The infrastructure layer is Go's domain.

This is not a coincidence. Go's design optimizes precisely for the niche of *long‑running server software written by teams that read each other's code*. The combination of fast compilation, strict typing, native concurrency, garbage collection, a small standard library that ships everything an HTTP service needs, and a deployment model that produces a single static binary — together, these are an unusually good fit for the infrastructure category.

For the African builder, this matters in a specific way: the tools you depend on are written in this language. If you ever need to read the source code of Docker, of Kubernetes, of Prometheus — to debug, to extend, to contribute — you will be reading Go. Learning Go opens the doors of the infrastructure layer to your understanding.

For application development, Go is also a contender. It is not the most popular choice for CRUD web apps (where Django, Rails, and Node frameworks have more momentum), but for *services* — APIs, workers, processing pipelines, system daemons — it is among the most productive choices, particularly when scale is anticipated.

In the next letter we shall examine the **toolchain** — the tools that ship with Go and that enforce the language's discipline mechanically.

```go-exercise
//! task: The load-bearing pieces of the cloud are written in Go, and most of them begin as this: a stream of lines, a count. Write `countByStatus`: each line of a server's log is "METHOD PATH STATUS"; return how many lines carried each status. `main` already prints the counts in sorted order.
//! expect: 200 3
//! expect: 404 1
//! expect: 500 1
//! hint: `strings.Fields` splits a line on its spaces; the status is the third field, and a map from status to count does the rest.
package main

import (
	"fmt"
	"sort"
)

var log = []string{
	"GET /bales 200",
	"GET /bales/DWP-016 200",
	"POST /orders 500",
	"GET /bales/DWP-099 404",
	"GET /health 200",
}

func countByStatus(lines []string) map[string]int { panic("not yet") }

func main() {
	counts := countByStatus(log)
	statuses := make([]string, 0, len(counts))
	for s := range counts {
		statuses = append(statuses, s)
	}
	sort.Strings(statuses)
	for _, s := range statuses {
		fmt.Println(s, counts[s])
	}
}
```

```go-solution
package main

import (
	"fmt"
	"sort"
	"strings"
)

var log = []string{
	"GET /bales 200",
	"GET /bales/DWP-016 200",
	"POST /orders 500",
	"GET /bales/DWP-099 404",
	"GET /health 200",
}

func countByStatus(lines []string) map[string]int {
	counts := make(map[string]int)
	for _, line := range lines {
		fields := strings.Fields(line)
		if len(fields) < 3 {
			continue
		}
		counts[fields[2]]++
	}
	return counts
}

func main() {
	counts := countByStatus(log)
	statuses := make([]string, 0, len(counts))
	for s := range counts {
		statuses = append(statuses, s)
	}
	sort.Strings(statuses)
	for _, s := range statuses {
		fmt.Println(s, counts[s])
	}
}
```

---

### Letter 3: On the Toolchain and the Go Way

Dear Reader,

Most languages provide a compiler and expect the ecosystem to provide everything else: formatters, linters, package managers, test runners, build systems. The communities around C++ and JavaScript have produced ten different choices for each of these concerns, and a new project must adopt some subset.

Go ships these tools *in the box*. A Go installation includes:

**`go build`** — compiles your code into a single binary.

**`go run`** — compiles and runs in one step (for development).

**`go test`** — runs tests in any file ending in `_test.go`.

**`go fmt`** — formats your code. There is no debate about formatting; `gofmt` defines the canonical style, and every editor runs it on save. This eliminates a real category of unproductive argument from teams.

**`go vet`** — static analysis: finds common bugs (printf format mismatches, shadowed variables, ineffective assignments).

**`go mod`** — package and dependency management.

**`go doc`** — built‑in documentation viewer.

**`go pprof`** — profiling.

**`go get`** — fetches dependencies.

**`go install`** — compiles and installs binaries.

A new developer joining a Go project does not need to install Webpack, Babel, ESLint, Prettier, npm, yarn, Jest. They install Go and clone the repo. The tooling is uniform across all Go projects.

The cultural consequence is significant. The discipline of `go fmt` means every Go file looks like every other Go file. The two‑space versus four‑space wars do not exist. Single quotes versus double quotes do not exist. Bracket placement is fixed. The aesthetic disagreements that consume hours in other ecosystems are *not options* in Go. The energy is freed for actual programming.

The conventions extend to project structure:

```
    aminata-shop/
    ├── go.mod                      ← module definition
    ├── go.sum                      ← dependency hashes
    ├── main.go                     ← entry point
    ├── internal/                   ← private packages
    │   ├── server/
    │   │   └── server.go
    │   ├── stock/
    │   │   ├── stock.go
    │   │   └── stock_test.go
    │   └── db/
    │       └── db.go
    ├── cmd/                        ← multiple binaries (if any)
    │   └── shop-worker/
    │       └── main.go
    └── pkg/                        ← public packages (libraries)
        └── shopapi/
            └── client.go
```

The `internal/` convention is enforced by the compiler: code in `internal/` can only be imported by packages within the same module. `cmd/` holds multiple binaries when a project ships several. `pkg/` is for libraries intended to be imported by other projects.

This structure is not mandated, but it has become the de facto standard. When you open any Go project on GitHub, you find a similar layout. Learning *the Go way* — `gofmt`, the standard layout, the standard tooling — is most of becoming productive in Go.

The parallel: in the **disciplined Tswana cattle kraal**, the placement of every gate, every trough, every shelter follows a pattern handed down for centuries. A herder visiting from another village can find his way to the morning's milk in any kraal of any village. He does not need to be guided. The pattern is the shared language. Go's tooling and conventions are the digital kraal: a structure shared across every project; a new arrival finds her way immediately.

This concludes Part I. In Part II we shall begin the language itself — types, functions, structs, interfaces — that compose into the Go we have praised.

```go-exercise
//! task: `gofmt` has settled your brackets and `go vet` will check your format verbs; the one thing the toolchain cannot write is what a `Bale` says of itself. In `aminata-shop/internal/stock`, give `Bale` a `String() string` method so that `fmt.Println(bale)` reads "DWP-016 (16 yards)" instead of the bare struct.
//! expect: DWP-016 (16 yards)
//! expect: DWP-017 (12 yards)
//! hint: `fmt` looks for a method named exactly `String() string` on the value it prints — the `fmt.Stringer` interface — and uses it for `%v` and `Println`.
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func main() {
	stock := []Bale{{SKU: "DWP-016", Yards: 16}, {SKU: "DWP-017", Yards: 12}}
	for _, b := range stock {
		fmt.Println(b)
	}
}
```

```go-solution
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func (b Bale) String() string {
	return fmt.Sprintf("%s (%d yards)", b.SKU, b.Yards)
}

func main() {
	stock := []Bale{{SKU: "DWP-016", Yards: 16}, {SKU: "DWP-017", Yards: 12}}
	for _, b := range stock {
		fmt.Println(b)
	}
}
```

---

## Part II: The Language

*On types and variables, on functions and methods, on structs and interfaces, on errors as values*

---

### Letter 4: On Types, Variables, and the Strict Compiler

Dear Reader,

Go is statically and strongly typed. Every variable has a type known at compile time, and types are not automatically converted to one another. The compiler is your first reviewer.

```go
var name string = "Aminata"
var age int = 35
var price float64 = 120000.50
var inStock bool = true

// Short form
name := "Aminata"        // type inferred as string
age := 35                // int
price := 120000.50       // float64
inStock := true          // bool
```

The `:=` is the short variable declaration: declare and assign in one. It works only inside functions; at package level you use `var`.

The primitive types are few:

```
    bool                            ← true / false
    string                          ← immutable byte sequence (UTF-8)
    int / int8 / int16 / int32 / int64   ← signed integers
    uint / uint8 / uint16 / uint32 / uint64   ← unsigned integers
    byte                            ← alias for uint8
    rune                            ← alias for int32 (one Unicode code point)
    float32 / float64               ← floating point
    complex64 / complex128          ← complex numbers
```

`int` is platform‑sized (32 or 64 bits). For most code, use `int` and `float64` unless you have a reason to be specific.

Composite types:

```go
// Array — fixed size
var prices [5]float64

// Slice — variable size, backed by an array
prices := []float64{100, 200, 300}
prices = append(prices, 400)

// Map
inventory := map[string]int{
    "DWP-016": 16,
    "DWP-017": 12,
}
inventory["DWP-018"] = 8

// Struct — composite of named fields
type Bale struct {
    SKU   string
    Yards int
}

bale := Bale{SKU: "DWP-016", Yards: 16}
```

Slices and maps are reference types — passing them to a function passes a header, not a copy of the data. Arrays are value types — passing an array copies all elements. This distinction matters.

There is no automatic conversion:

```go
var i int32 = 5
var j int64 = i           // compile error
var j int64 = int64(i)    // explicit conversion required
```

This catches a class of bug — implicit narrowing, accidental overflow — that other languages defer to runtime. Combined with strict null handling (`nil` is the *only* null, and pointer/slice/map/interface types track when they are nil), the compiler catches many bugs other languages discover in production.

The discipline of Go variables:

**Declare close to use.** A variable used once should be declared on the line above. A variable used many times is declared at the top of its function. The Go convention is *narrow scope*.

**Prefer composite literals.** `Bale{SKU: "DWP-016"}` over fluent builders. The literal is the shape; what you see is what is constructed.

**Use blank identifier `_` to ignore values you do not need.** `_, err := f()` says "I want only the error."

```go-exercise
//! task: Aminata prices her cloth in CFA francs, and `CFA` is its own type, not a bare `int64`. Complete `total`: the price of `yards` of cloth at `perYard`. The compiler refuses `yards * perYard` as written — an `int` is not a `CFA` — so convert first, explicitly, as the strict compiler asks.
//! expect: 16 yards at 7500 CFA = 120000 CFA
//! hint: `CFA(yards)` makes an `int` into a `CFA`; then two values of the same type may multiply.
package main

import "fmt"

type CFA int64

const perYard CFA = 7500

func (c CFA) String() string { return fmt.Sprintf("%d CFA", int64(c)) }

func total(yards int, price CFA) CFA {
	return yards * price
}

func main() {
	yards := 16
	fmt.Printf("%d yards at %v = %v\n", yards, perYard, total(yards, perYard))
}
```

```go-solution
package main

import "fmt"

type CFA int64

const perYard CFA = 7500

func (c CFA) String() string { return fmt.Sprintf("%d CFA", int64(c)) }

func total(yards int, price CFA) CFA {
	return CFA(yards) * price
}

func main() {
	yards := 16
	fmt.Printf("%d yards at %v = %v\n", yards, perYard, total(yards, perYard))
}
```

---

### Letter 5: On Functions, Methods, and Receivers

Dear Reader,

A function in Go is a regular value. It has a name, parameters with types, return types, and a body.

```go
func add(a int, b int) int {
    return a + b
}

// Parameters of the same type can share the type declaration
func multiply(a, b int) int {
    return a * b
}

// Multiple return values — common in Go
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("division by zero")
    }
    return a / b, nil
}

// Named return values
func splitName(full string) (first, last string) {
    parts := strings.Split(full, " ")
    first = parts[0]
    if len(parts) > 1 {
        last = parts[len(parts)-1]
    }
    return        // returns first, last (named values)
}
```

Multiple return values are a defining feature. Go's idiom is `(result, error)` — the function returns either a valid result with nil error, or a zero result with a non‑nil error. The caller checks the error immediately.

A **method** is a function with a *receiver* — a type the function is associated with.

```go
type Bale struct {
    SKU   string
    Yards int
}

// Method on Bale
func (b Bale) IsLarge() bool {
    return b.Yards > 20
}

// Method on pointer to Bale — can modify the receiver
func (b *Bale) AddYards(n int) {
    b.Yards += n
}

// Usage
bale := Bale{SKU: "DWP-016", Yards: 16}
fmt.Println(bale.IsLarge())   // false
bale.AddYards(10)
fmt.Println(bale.Yards)       // 26
```

The receiver `(b Bale)` is a value receiver — the method gets a copy. The receiver `(b *Bale)` is a pointer receiver — the method gets a pointer and can modify the original. The Go convention: use pointer receivers when the method modifies the receiver or when the receiver is large; use value receivers for small immutable types.

Methods are not inheritance. Go has no inheritance. A struct can *embed* another struct, which gives the outer struct access to the inner's fields and methods:

```go
type Animal struct {
    Name string
}

func (a Animal) Greet() string {
    return "Hello from " + a.Name
}

type Dog struct {
    Animal           // embedded
    Breed string
}

dog := Dog{Animal: Animal{Name: "Rex"}, Breed: "Mastiff"}
fmt.Println(dog.Greet())   // "Hello from Rex"
fmt.Println(dog.Name)      // "Rex" — promoted field
```

This is *composition*, not inheritance. There is no method overriding; the embedded methods are simply available. To customize behavior, define a method on the outer type that shadows the inner's.

```go-exercise
//! task: `AddYards` is meant to change the bale, yet after `bale.AddYards(10)` the bale still has 16 yards and is still not large. The method receives a copy. Fix the receiver so the method works on the original, and leave `IsLarge` as it is — it reads, it need not write.
//! expect: false
//! expect: 26
//! expect: true
//! hint: A value receiver `(b Bale)` gets a copy; a pointer receiver `(b *Bale)` gets the address of the caller's bale.
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func (b Bale) IsLarge() bool {
	return b.Yards > 20
}

func (b Bale) AddYards(n int) {
	b.Yards += n
}

func main() {
	bale := Bale{SKU: "DWP-016", Yards: 16}
	fmt.Println(bale.IsLarge())
	bale.AddYards(10)
	fmt.Println(bale.Yards)
	fmt.Println(bale.IsLarge())
}
```

```go-solution
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func (b Bale) IsLarge() bool {
	return b.Yards > 20
}

func (b *Bale) AddYards(n int) {
	b.Yards += n
}

func main() {
	bale := Bale{SKU: "DWP-016", Yards: 16}
	fmt.Println(bale.IsLarge())
	bale.AddYards(10)
	fmt.Println(bale.Yards)
	fmt.Println(bale.IsLarge())
}
```

---

### Letter 6: On Structs and Plain Data

Dear Reader,

Structs are the way Go expresses composite data. They are plain: a list of named fields with types, no methods inside the struct, no inheritance, no constructors.

```go
type Bale struct {
    ID        int64
    SKU       string
    Name      string
    Yards     int
    Color     string
    InStock   bool
    Price     int       // CFA centimes
    CreatedAt time.Time
}
```

To construct:

```go
bale := Bale{
    SKU:   "DWP-016",
    Yards: 16,
    Price: 120000_00,    // underscore for readability
}
```

Fields not specified default to their zero value (0 for numbers, "" for strings, false for bools, nil for pointers/slices/maps).

Struct tags add metadata for libraries (JSON, database, validation):

```go
type Bale struct {
    SKU   string `json:"sku" db:"sku" validate:"required"`
    Yards int    `json:"yards" db:"yards" validate:"min=1"`
    Color string `json:"color,omitempty" db:"color"`
}
```

The `json:"sku"` tag tells `encoding/json` to use "sku" as the field name when marshaling. The `omitempty` says: omit this field if it is the zero value. The `db:"sku"` is consumed by `sqlx` for query mapping.

Structs are values. Assigning a struct copies all its fields. Passing a struct to a function copies it. This makes the data flow clear; no hidden aliasing.

For large structs or structs that need to be modified, use a pointer:

```go
func updateBale(b *Bale, newYards int) {
    b.Yards = newYards
}

bale := Bale{SKU: "DWP-016", Yards: 16}
updateBale(&bale, 14)
fmt.Println(bale.Yards)   // 14
```

The `&bale` takes the address; the function receives a pointer; modifications affect the original.

```go-exercise
//! task: A `Trader` is plain data: a name and, embedded, the `Stall` she trades from. Write `NewTrader` as a composite literal — no constructor ceremony, just the shape — so that Aminata's card reads from the promoted `Address` method and `%+v` shows every field, including the ones left at their zero value.
//! expect: Aminata — Adjamé, stall 14
//! expect: {Name:Aminata Stall:{Market:Adjamé Number:14} Debt:0}
//! hint: The embedded field is named after its type: `Trader{Name: name, Stall: Stall{Market: market, Number: number}}`.
package main

import "fmt"

type Stall struct {
	Market string
	Number string
}

func (s Stall) Address() string {
	return s.Market + ", stall " + s.Number
}

type Trader struct {
	Name string
	Stall
	Debt int // CFA, owed to the cloth wholesaler
}

func (t Trader) Card() string {
	return t.Name + " — " + t.Address()
}

func NewTrader(name, market, number string) Trader { panic("not yet") }

func main() {
	aminata := NewTrader("Aminata", "Adjamé", "14")
	fmt.Println(aminata.Card())
	fmt.Printf("%+v\n", aminata)
}
```

```go-solution
package main

import "fmt"

type Stall struct {
	Market string
	Number string
}

func (s Stall) Address() string {
	return s.Market + ", stall " + s.Number
}

type Trader struct {
	Name string
	Stall
	Debt int // CFA, owed to the cloth wholesaler
}

func (t Trader) Card() string {
	return t.Name + " — " + t.Address()
}

func NewTrader(name, market, number string) Trader {
	return Trader{
		Name:  name,
		Stall: Stall{Market: market, Number: number},
	}
}

func main() {
	aminata := NewTrader("Aminata", "Adjamé", "14")
	fmt.Println(aminata.Card())
	fmt.Printf("%+v\n", aminata)
}
```

---

### Letter 7: On Interfaces and Implicit Satisfaction

Dear Reader,

If structs are Go's data primitive, **interfaces** are Go's abstraction primitive. They are a list of method signatures. Any type that has all those methods *satisfies* the interface — implicitly. There is no `implements` keyword.

```go
type Writer interface {
    Write([]byte) (int, error)
}

type File struct {
    fd int
}

// File has a Write method, so File satisfies Writer.
// No declaration of intent required.
func (f File) Write(p []byte) (int, error) {
    return syscall.Write(f.fd, p)
}

func writeAll(w Writer, data []byte) error {
    _, err := w.Write(data)
    return err
}

f := File{fd: 1}
writeAll(f, []byte("hello"))
```

The function `writeAll` accepts any value with a `Write` method matching the signature. `File` qualifies. So does `bytes.Buffer`, `os.Stdout`, `net.Conn`, `gzip.Writer`. The same function works on all of them without modification.

This is **structural typing**. The interface defines *what behavior is required*; types satisfy it by *having that behavior*. The two sides do not need to know about each other. A library that defines `Writer` does not need to be modified to accept your custom type that happens to have a `Write` method.

The standard library is built on this principle. The `io.Reader` and `io.Writer` interfaces are ubiquitous:

```go
type Reader interface {
    Read(p []byte) (n int, err error)
}

type Writer interface {
    Write(p []byte) (n int, err error)
}
```

These two interfaces let you compose readers and writers freely. A gzip reader wraps a file reader. A buffered reader wraps any reader. A counting reader counts bytes through any reader. The pipe is universal because the interface is small.

The Go community's wisdom: **small interfaces compose better than large ones**. A function that needs `Read` should accept `io.Reader`, not `*os.File`. A function that needs `Close` should accept `io.Closer`, not the full file handle. Each function asks for the minimum behavior it requires.

Interfaces can be empty:

```go
type any = interface{}    // an alias in modern Go

// Function that accepts anything
func print(v any) {
    fmt.Println(v)
}
```

The empty interface is satisfied by every type. Used sparingly — for `fmt.Println`‑style functions or for generic containers when generics are insufficient. The type assertion `v.(string)` lets you recover the concrete type when you need it.

Since Go 1.18, **generics** allow you to parameterize functions and types over types:

```go
func Max[T cmp.Ordered](a, b T) T {
    if a > b {
        return a
    }
    return b
}

Max(3, 5)           // works for int
Max(1.5, 2.5)       // works for float64
Max("a", "b")       // works for string
```

Use generics when interfaces are insufficient (i.e., when you need *type relationships* between parameters, return values, or fields). For most code, interfaces and concrete types are clearer.

The parallel: in **traditional African pottery**, the wheel is not specialized to one shape. The same wheel, the same hands, can produce a water pot, a cooking pot, an oil jar, a storage jar. The *technique* — the throwing, the shaping, the firing — is the interface; the *vessel* — what kind of pot — is the implementation. Any potter who has the technique can produce any vessel her customer needs. Go's interfaces work this way: define the technique; any type with the technique satisfies; specialization happens at the type level.

```go-exercise
//! task: At Aminata's stall a customer may pay by Orange Money or in notes. `Payer` asks for one technique — `Pay(amount int) string` — and `OrangeMoney` already has it. `Cash` does not, so the compiler refuses to put it in the list. Give `Cash` the method; say nothing else — there is no `implements` to write.
//! expect: Orange Money 0708123456: 120000 CFA sent
//! expect: Cash: 120000 CFA counted
//! hint: Satisfaction is implicit: the moment `Cash` has a `Pay` with the right signature, it is a `Payer`.
package main

import "fmt"

type Payer interface {
	Pay(amount int) string
}

type OrangeMoney struct {
	Phone string
}

func (o OrangeMoney) Pay(amount int) string {
	return fmt.Sprintf("Orange Money %s: %d CFA sent", o.Phone, amount)
}

type Cash struct{}

func main() {
	payers := []Payer{OrangeMoney{Phone: "0708123456"}, Cash{}}
	for _, p := range payers {
		fmt.Println(p.Pay(120000))
	}
}
```

```go-solution
package main

import "fmt"

type Payer interface {
	Pay(amount int) string
}

type OrangeMoney struct {
	Phone string
}

func (o OrangeMoney) Pay(amount int) string {
	return fmt.Sprintf("Orange Money %s: %d CFA sent", o.Phone, amount)
}

type Cash struct{}

func (Cash) Pay(amount int) string {
	return fmt.Sprintf("Cash: %d CFA counted", amount)
}

func main() {
	payers := []Payer{OrangeMoney{Phone: "0708123456"}, Cash{}}
	for _, p := range payers {
		fmt.Println(p.Pay(120000))
	}
}
```

---

### Letter 8: On Errors as Values, Not Exceptions

Dear Reader,

The single feature of Go that most distinguishes it from languages like Java, Python, and C# is its handling of errors. Go has no exceptions. Functions that can fail return an `error` value alongside their result.

```go
result, err := DoSomething()
if err != nil {
    // handle the error
    return err
}
// use result
```

The `if err != nil` pattern is everywhere in Go code. Some critics find it tedious. Go's authors consider this a feature: errors are *visible*, *typed*, and *handled at the point of occurrence*. There is no hidden control flow that an exception might trigger somewhere distant from the call site.

```go
func loadConfig(path string) (*Config, error) {
    data, err := os.ReadFile(path)
    if err != nil {
        return nil, fmt.Errorf("reading config: %w", err)
    }

    var cfg Config
    if err := json.Unmarshal(data, &cfg); err != nil {
        return nil, fmt.Errorf("parsing config: %w", err)
    }

    if cfg.Database == "" {
        return nil, fmt.Errorf("config missing required field: database")
    }

    return &cfg, nil
}
```

Three error paths, each handled explicitly. The `%w` verb wraps the underlying error so the caller can `errors.Is` or `errors.As` to inspect it. The error message accumulates context as it propagates upward: `loading server config: parsing config: invalid character '}' looking for beginning of object key`.

The standard library provides:

```go
errors.New("simple error message")
errors.Is(err, sql.ErrNoRows)        // is this error (or wrapped) equal to that?
errors.As(err, &target)              // is this error of that type? extract it.
errors.Unwrap(err)                   // get the wrapped error
```

Custom error types:

```go
type ValidationError struct {
    Field string
    Reason string
}

func (e *ValidationError) Error() string {
    return fmt.Sprintf("%s: %s", e.Field, e.Reason)
}

// Use
err := &ValidationError{Field: "yards", Reason: "must be positive"}

// Caller can check
var verr *ValidationError
if errors.As(err, &verr) {
    fmt.Println("validation failed on:", verr.Field)
}
```

The discipline of error handling in Go is:

**Wrap at every layer.** Each function adds context with `fmt.Errorf("...: %w", err)`. By the time an error reaches the top, it carries the trace of where it originated.

**Handle errors immediately or return them.** Do not collect errors and handle them later (with rare exceptions). The pattern `if err != nil { return err }` is your friend.

**Reserve `panic` for programmer errors.** If a function panics, it should be because the caller violated a precondition (passed nil where non‑nil was required), not because of expected runtime conditions (file not found, network error). Panics propagate up the stack and crash the program; `recover` can catch them, but the Go style is: rare.

The parallel: a **traditional Mali grain merchant** does not hide a defect when she sells. If a bag of millet has stones in it, she shows the stones. The customer's response — "I will buy at a discount" or "I will pass" — depends on the visible defect. No exception is thrown that the customer must catch from a distant function. The defect is in the bag; the bag is in the customer's hand; the decision is at the point of sale. Go's errors are this visible defect: returned with the result, handled at the call site, traceable through every layer.

This concludes Part II. We have the language: types, functions, structs, interfaces, errors. In Part III we shall examine Go's most distinctive contribution: concurrency.

```go-exercise
//! task: The Mali grain merchant shows the stones in the bag; `load` hides them. It adds its context with `%v`, which flattens the `*ValidationError` into text, so the caller's `errors.As` can no longer find it. Wrap the error instead, so the message still reads the same and the defect is still in the bag.
//! expect: DWP-016 ok
//! expect: loading DWP-019: yards: must be positive
//! expect: validation failed on: yards
//! hint: The verb that wraps is `%w`; it keeps the original error reachable through `errors.Is`, `errors.As` and `errors.Unwrap`.
package main

import (
	"errors"
	"fmt"
)

type Bale struct {
	SKU   string
	Yards int
}

type ValidationError struct {
	Field  string
	Reason string
}

func (e *ValidationError) Error() string {
	return fmt.Sprintf("%s: %s", e.Field, e.Reason)
}

func check(b Bale) error {
	if b.Yards <= 0 {
		return &ValidationError{Field: "yards", Reason: "must be positive"}
	}
	return nil
}

func load(b Bale) error {
	if err := check(b); err != nil {
		return fmt.Errorf("loading %s: %v", b.SKU, err)
	}
	fmt.Println(b.SKU, "ok")
	return nil
}

func main() {
	for _, b := range []Bale{{SKU: "DWP-016", Yards: 16}, {SKU: "DWP-019"}} {
		err := load(b)
		if err == nil {
			continue
		}
		fmt.Println(err)
		var verr *ValidationError
		if errors.As(err, &verr) {
			fmt.Println("validation failed on:", verr.Field)
		} else {
			fmt.Println("the stones were hidden")
		}
	}
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
)

type Bale struct {
	SKU   string
	Yards int
}

type ValidationError struct {
	Field  string
	Reason string
}

func (e *ValidationError) Error() string {
	return fmt.Sprintf("%s: %s", e.Field, e.Reason)
}

func check(b Bale) error {
	if b.Yards <= 0 {
		return &ValidationError{Field: "yards", Reason: "must be positive"}
	}
	return nil
}

func load(b Bale) error {
	if err := check(b); err != nil {
		return fmt.Errorf("loading %s: %w", b.SKU, err)
	}
	fmt.Println(b.SKU, "ok")
	return nil
}

func main() {
	for _, b := range []Bale{{SKU: "DWP-016", Yards: 16}, {SKU: "DWP-019"}} {
		err := load(b)
		if err == nil {
			continue
		}
		fmt.Println(err)
		var verr *ValidationError
		if errors.As(err, &verr) {
			fmt.Println("validation failed on:", verr.Field)
		} else {
			fmt.Println("the stones were hidden")
		}
	}
}
```

---

## Part III: Concurrency — Go's Crown

*On goroutines, channels, and the coordination of parallel work*

---

### Letter 9: On Goroutines and the Light Threads

Dear Reader,

A modern server must handle thousands of simultaneous requests. The old approach — *thread per request* — has limits: operating system threads cost about 1 MB of stack each, so a server with 10,000 connections needs 10 GB just for stacks. The newer approach — *event loop, single thread* (Node.js, Python's asyncio) — sacrifices simplicity for efficiency, forcing the developer to compose programs out of callbacks or `async`/`await`.

Go's answer is **goroutines**. A goroutine is a *lightweight thread* managed by the Go runtime, not the operating system. They start at about 2 KB of stack and grow as needed. You can have *millions* of goroutines on a single machine. They are scheduled cooperatively by the Go runtime onto a small number of OS threads — typically one per CPU core.

You launch a goroutine with the `go` keyword:

```go
func main() {
    go sendEmail("aminata@shop.ci", "welcome")
    go logEvent("user.created")
    fmt.Println("main continues")
    // The main function may exit before the goroutines complete.
    // Use sync.WaitGroup or channels to coordinate.
}
```

`go f()` starts `f` in a new goroutine and returns immediately. The main function continues. The goroutines run concurrently — actually in parallel, on multi‑core machines.

This is the breakthrough. Concurrent programs in Go look almost identical to sequential programs. There is no `async`, no `await`, no Promise. You write a function. You decide whether to call it normally or with `go`. The runtime handles the rest.

```go
// Sequential — takes 3 seconds
processBale(b1)   // 1 second
processBale(b2)   // 1 second
processBale(b3)   // 1 second

// Concurrent — takes 1 second
go processBale(b1)
go processBale(b2)
go processBale(b3)
// wait somehow for completion
```

The trade is the coordination problem. With concurrent goroutines, you must answer: how do they share data? How do they signal completion? How do they exchange results? Go's answer is *channels*, and the Go philosophy is *"do not communicate by sharing memory; share memory by communicating."*

For simple coordination, the `sync.WaitGroup` is the workhorse:

```go
import "sync"

func main() {
    var wg sync.WaitGroup
    bales := []Bale{b1, b2, b3}

    for _, b := range bales {
        wg.Add(1)
        go func(bale Bale) {
            defer wg.Done()
            processBale(bale)
        }(b)
    }

    wg.Wait()    // blocks until all Done() calls
    fmt.Println("all done")
}
```

The WaitGroup is a counter. `Add(1)` increments; `Done()` decrements; `Wait()` blocks until zero. The `defer wg.Done()` ensures the counter decrements even if the goroutine panics.

A subtle but important point: the loop variable `b` is captured by the closure. In old Go (pre‑1.22), you had to pass `b` as an argument to the goroutine (as shown above) to avoid all goroutines seeing the final value. In Go 1.22+, the loop variable is scoped to each iteration, so the explicit pass is no longer required for correctness — but it remains good practice for clarity.

```go-exercise
//! task: Three bales, three seconds in sequence — or one second, side by side. Write `fanOut`: process every bale in its own goroutine, writing each result into its own slot of `out`, and wait for all of them with a `sync.WaitGroup` before returning. You will need to import "sync". `main` sorts the lines, so the order in which the goroutines finish does not matter.
//! expect: DWP-016: 16 yards
//! expect: DWP-017: 12 yards
//! expect: DWP-018: 8 yards
//! hint: `wg.Add(1)` before each `go`, `defer wg.Done()` first thing inside, `wg.Wait()` after the loop; pass `i` and `b` into the goroutine as arguments.
package main

import (
	"fmt"
	"sort"
)

type Bale struct {
	SKU   string
	Yards int
}

func processBale(b Bale) string {
	return fmt.Sprintf("%s: %d yards", b.SKU, b.Yards)
}

func fanOut(bales []Bale) []string { panic("not yet") }

func main() {
	bales := []Bale{{"DWP-016", 16}, {"DWP-017", 12}, {"DWP-018", 8}}
	out := fanOut(bales)
	sort.Strings(out)
	for _, line := range out {
		fmt.Println(line)
	}
}
```

```go-solution
package main

import (
	"fmt"
	"sort"
	"sync"
)

type Bale struct {
	SKU   string
	Yards int
}

func processBale(b Bale) string {
	return fmt.Sprintf("%s: %d yards", b.SKU, b.Yards)
}

func fanOut(bales []Bale) []string {
	var wg sync.WaitGroup
	out := make([]string, len(bales))
	for i, b := range bales {
		wg.Add(1)
		go func(i int, bale Bale) {
			defer wg.Done()
			out[i] = processBale(bale)
		}(i, b)
	}
	wg.Wait()
	return out
}

func main() {
	bales := []Bale{{"DWP-016", 16}, {"DWP-017", 12}, {"DWP-018", 8}}
	out := fanOut(bales)
	sort.Strings(out)
	for _, line := range out {
		fmt.Println(line)
	}
}
```

---

### Letter 10: On Channels and Communicating Sequential Processes

Dear Reader,

A **channel** is a typed conduit through which goroutines send and receive values. It is Go's idiomatic mechanism for goroutines to coordinate.

```go
ch := make(chan int)

// Send (blocks until receive)
go func() {
    ch <- 42
}()

// Receive (blocks until send)
value := <-ch
fmt.Println(value)   // 42
```

The arrow `<-` is the channel operation. `ch <- x` sends `x` into the channel. `<-ch` receives a value from the channel. Both operations block until a counterpart is ready.

This synchronization is the channel's signature feature. Two goroutines, communicating via an unbuffered channel, *synchronize* at the moment of exchange. The sender waits until a receiver is ready; the receiver waits until a sender is ready. The handshake is the synchronization primitive.

Channels can be **buffered**:

```go
ch := make(chan int, 3)   // buffer of 3

ch <- 1   // doesn't block (buffer has space)
ch <- 2   // doesn't block
ch <- 3   // doesn't block
ch <- 4   // BLOCKS (buffer full)
```

Buffered channels decouple sender and receiver. They are useful for *queue* patterns where producers run faster than consumers (or vice versa) but the variation is bounded.

A common pattern is the **worker pool**:

```go
func main() {
    jobs := make(chan Bale, 100)
    results := make(chan ProcessedBale, 100)

    // Launch 5 workers
    for w := 0; w < 5; w++ {
        go worker(jobs, results)
    }

    // Send jobs
    for _, b := range bales {
        jobs <- b
    }
    close(jobs)

    // Collect results
    for i := 0; i < len(bales); i++ {
        result := <-results
        fmt.Println(result)
    }
}

func worker(jobs <-chan Bale, results chan<- ProcessedBale) {
    for bale := range jobs {
        results <- process(bale)
    }
}
```

Five workers, all running in parallel, consuming from one queue and producing into another. The `for bale := range jobs` loop receives from the channel until it is closed. The `close(jobs)` signals "no more work"; the workers exit naturally.

Note the direction annotations: `<-chan Bale` is a receive‑only channel; `chan<- ProcessedBale` is a send‑only channel. These compile‑time constraints prevent a worker from accidentally sending to the jobs channel or receiving from the results channel.

This pattern — *producers, queue, workers, results queue* — is the bread and butter of concurrent Go programming. It scales: handle 100 jobs with 5 workers, or 10,000 jobs with 100 workers. The shape is the same.

The philosophy behind channels traces back to Tony Hoare's 1978 paper **Communicating Sequential Processes** (CSP). The idea: model a concurrent system as independent processes that communicate only through messages, not shared memory. CSP avoided the classic concurrent bugs (race conditions, deadlocks on shared state) by structurally preventing them. Go is the most successful production language built on CSP principles.

The parallel: the **trans‑Saharan caravan system** worked on CSP principles. Each caravan was an independent unit. They communicated through *messages* — letters, sealed pouches, oral instructions — passed at established meeting points. No caravan shared its inventory with another; each had its own, and the exchanges happened through deliberate, named events. The system scaled across thousands of miles of unmarked desert because the units were independent and the communication was explicit. Goroutines and channels are this discipline in software.

```go-exercise
//! task: A caravan loads the bales into a buffered channel; the warehouse receives them with `range` and keeps the tally. Run it and the program dies: "all goroutines are asleep". The caravan never said it was finished, so the warehouse waits at the meeting point forever. Add the one line that ends the conversation.
//! expect: bales: 3
//! expect: total: 36 yards
//! hint: `range` over a channel stops only when the channel is closed; the sender closes it when there is nothing more to send.
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func caravan(bales []Bale, jobs chan<- Bale) {
	for _, b := range bales {
		jobs <- b
	}
}

func warehouse(jobs <-chan Bale) (count, yards int) {
	for b := range jobs {
		count++
		yards += b.Yards
	}
	return
}

func main() {
	bales := []Bale{{"DWP-016", 16}, {"DWP-017", 12}, {"DWP-018", 8}}
	jobs := make(chan Bale, 2)
	go caravan(bales, jobs)
	count, yards := warehouse(jobs)
	fmt.Println("bales:", count)
	fmt.Printf("total: %d yards\n", yards)
}
```

```go-solution
package main

import "fmt"

type Bale struct {
	SKU   string
	Yards int
}

func caravan(bales []Bale, jobs chan<- Bale) {
	for _, b := range bales {
		jobs <- b
	}
	close(jobs)
}

func warehouse(jobs <-chan Bale) (count, yards int) {
	for b := range jobs {
		count++
		yards += b.Yards
	}
	return
}

func main() {
	bales := []Bale{{"DWP-016", 16}, {"DWP-017", 12}, {"DWP-018", 8}}
	jobs := make(chan Bale, 2)
	go caravan(bales, jobs)
	count, yards := warehouse(jobs)
	fmt.Println("bales:", count)
	fmt.Printf("total: %d yards\n", yards)
}
```

---

### Letter 11: On Select, Context, and the Coordination Primitives

Dear Reader,

Real concurrent programs need to wait on *multiple* channels at once, handle *cancellation* gracefully, and avoid *resource leaks* when work is no longer needed. Go provides two primitives: `select` and `context`.

**`select`** is a switch‑like statement for channel operations:

```go
select {
case msg := <-ch1:
    fmt.Println("from ch1:", msg)
case msg := <-ch2:
    fmt.Println("from ch2:", msg)
case ch3 <- "data":
    fmt.Println("sent on ch3")
case <-time.After(5 * time.Second):
    fmt.Println("timeout")
default:
    fmt.Println("no channel ready")
}
```

The select waits until one of the cases can proceed; if multiple are ready, it picks one at random. The `time.After` case is a common idiom for adding a timeout. The `default` case makes the select non‑blocking (no waiting; do something else if nothing is ready).

**`context.Context`** is Go's mechanism for cancellation and request‑scoped data. It is passed as the first parameter to functions that may need to be cancelled, that have a deadline, or that need to carry request‑scoped values (request ID, user identity).

```go
import "context"

func fetchBales(ctx context.Context) ([]Bale, error) {
    req, _ := http.NewRequestWithContext(ctx, "GET", "https://api/bales", nil)
    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()
    // ... parse and return
}

func main() {
    // Cancel after 5 seconds
    ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
    defer cancel()

    bales, err := fetchBales(ctx)
    if err != nil {
        // err might be a timeout if 5 seconds elapsed
        log.Fatal(err)
    }
    fmt.Println(bales)
}
```

The context is the *cancellation signal*. When the deadline expires (or `cancel()` is called), every function holding the context can stop its work — the HTTP request is aborted, the database query is cancelled, the long computation can check `ctx.Err()` and exit.

The convention: every server handler receives a context derived from the request. Every function that does I/O takes a context. The cancellation cascades through the call graph automatically.

For HTTP servers, this pattern is fundamental:

```go
func handler(w http.ResponseWriter, r *http.Request) {
    ctx := r.Context()    // tied to the request lifecycle

    bales, err := fetchBales(ctx)
    if err != nil {
        // If the client disconnected, ctx is cancelled,
        // and this branch may handle context.Canceled.
        http.Error(w, err.Error(), 500)
        return
    }

    json.NewEncoder(w).Encode(bales)
}
```

If the client disconnects, the request's context is cancelled. The database call notices and aborts. The work is not wasted on a client that is no longer listening.

This concludes Part III. We have goroutines, channels, select, and context. The full concurrency toolkit. In Part IV we shall examine the standard library — Go's batteries included.

```go-exercise
//! task: Two couriers, one message. Write `first`: a `select` over the two channels that returns "from the fast channel: " or "from the slow channel: " followed by whatever arrives — here the fast one already holds its pouch and the slow one never speaks. Then write `stopped`: report "cancelled: " and `ctx.Err()` if the context is done, or "still working" if it is not, without ever blocking.
//! expect: from the fast channel: Bamako pouch
//! expect: cancelled: context canceled
//! hint: `select { case msg := <-fast: ... case msg := <-slow: ... }` takes whichever is ready; a `default` case is how a select declines to wait, and a child of a cancelled parent is already done.
package main

import (
	"context"
	"fmt"
	"time"
)

func first(fast, slow <-chan string) string { panic("not yet") }

func stopped(ctx context.Context) string { panic("not yet") }

func main() {
	fast := make(chan string, 1)
	fast <- "Bamako pouch"
	slow := make(chan string)
	fmt.Println(first(fast, slow))

	parent, cancel := context.WithCancel(context.Background())
	cancel()
	ctx, cancelChild := context.WithTimeout(parent, time.Hour)
	defer cancelChild()
	fmt.Println(stopped(ctx))
}
```

```go-solution
package main

import (
	"context"
	"fmt"
	"time"
)

func first(fast, slow <-chan string) string {
	select {
	case msg := <-fast:
		return "from the fast channel: " + msg
	case msg := <-slow:
		return "from the slow channel: " + msg
	}
}

func stopped(ctx context.Context) string {
	select {
	case <-ctx.Done():
		return "cancelled: " + ctx.Err().Error()
	default:
		return "still working"
	}
}

func main() {
	fast := make(chan string, 1)
	fast <- "Bamako pouch"
	slow := make(chan string)
	fmt.Println(first(fast, slow))

	parent, cancel := context.WithCancel(context.Background())
	cancel()
	ctx, cancelChild := context.WithTimeout(parent, time.Hour)
	defer cancelChild()
	fmt.Println(stopped(ctx))
}
```

---

## Part IV: The Standard Library

*On net/http, on encoding/json, on sync and the shared state*

---

### Letter 12: On net/http and the Server in Twenty Lines

Dear Reader,

The Go standard library includes a complete HTTP server. No external framework is required for a working web service.

```go
package main

import (
    "encoding/json"
    "log"
    "net/http"
)

type Bale struct {
    SKU   string `json:"sku"`
    Yards int    `json:"yards"`
}

var bales = []Bale{
    {SKU: "DWP-016", Yards: 16},
    {SKU: "DWP-017", Yards: 12},
}

func main() {
    http.HandleFunc("/api/bales", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(bales)
    })

    log.Fatal(http.ListenAndServe(":8080", nil))
}
```

Twenty lines. A working HTTP server, on port 8080, serving JSON. No Express, no Django, no framework. The `net/http` package is the framework.

The pattern: `http.HandleFunc` registers a handler for a path. The handler receives a `ResponseWriter` (to send the response) and a `Request` (to read the input). The `ListenAndServe` starts the server.

For larger applications, the standard library is often enough; for the convenience of routing, middleware, and parameter parsing, lightweight frameworks like **chi**, **gin**, and **echo** add a small layer on top. Many Go services are built on `net/http` directly; the additional framework is optional.

The standard library's `http` package also includes a *client*:

```go
resp, err := http.Get("https://api.example.com/data")
if err != nil {
    return err
}
defer resp.Body.Close()

var data Bale
if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
    return err
}
```

GET, POST, custom requests, cookies, headers, redirects — all in the standard library. For most HTTP needs, no external client is required.

Three properties of `net/http` worth knowing:

**Each request is handled in its own goroutine.** Concurrency is automatic. Your handler can run for one millisecond or one minute; concurrent requests are unaffected.

**The default `ServeMux` is simple.** Path matching is exact or prefix. For complex routing (path parameters, regex, method matching), use a router like `chi` or `gorilla/mux`.

**Middleware composes through `http.Handler` wrapping.** A middleware is a function `func(http.Handler) http.Handler` that wraps another handler with new behavior (logging, authentication, etc.).

```go-exercise
//! task: The handler of the twenty-line server, without the port. Write `listBales` so it sets Content-Type to application/json and writes the bales as JSON (you will need `encoding/json`). `httptest.NewRecorder` stands in for the network: it is a ResponseWriter that remembers what it was given.
//! expect: 200 application/json
//! expect: [{"sku":"DWP-016","yards":16},{"sku":"DWP-017","yards":12}]
//! hint: The recorder is a ResponseWriter like any other; whatever you would do with the real one, do here, and read it back from w.Code, w.Header() and w.Body.
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
)

type Bale struct {
	SKU   string `json:"sku"`
	Yards int    `json:"yards"`
}

var bales = []Bale{
	{SKU: "DWP-016", Yards: 16},
	{SKU: "DWP-017", Yards: 12},
}

func listBales(w http.ResponseWriter, r *http.Request) {
	http.Error(w, "not yet", http.StatusNotImplemented)
}

func main() {
	req := httptest.NewRequest("GET", "/api/bales", nil)
	w := httptest.NewRecorder()

	listBales(w, req)

	fmt.Println(w.Code, w.Header().Get("Content-Type"))
	fmt.Print(w.Body.String())
}
```

```go-solution
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
)

type Bale struct {
	SKU   string `json:"sku"`
	Yards int    `json:"yards"`
}

var bales = []Bale{
	{SKU: "DWP-016", Yards: 16},
	{SKU: "DWP-017", Yards: 12},
}

func listBales(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(bales)
}

func main() {
	req := httptest.NewRequest("GET", "/api/bales", nil)
	w := httptest.NewRecorder()

	listBales(w, req)

	fmt.Println(w.Code, w.Header().Get("Content-Type"))
	fmt.Print(w.Body.String())
}
```

---

### Letter 13: On encoding/json and Data Interchange

Dear Reader,

JSON is the lingua franca of services. The Go standard library's `encoding/json` package handles marshaling (struct → JSON) and unmarshaling (JSON → struct) with struct tags controlling field names.

```go
type Bale struct {
    ID        int64     `json:"id"`
    SKU       string    `json:"sku"`
    Yards     int       `json:"yards"`
    Color     string    `json:"color,omitempty"`        // omit if zero
    InStock   bool      `json:"in_stock"`
    CreatedAt time.Time `json:"created_at"`
    Internal  string    `json:"-"`                       // never serialize
}

// Marshal
bale := Bale{ID: 1, SKU: "DWP-016", Yards: 16, InStock: true}
data, _ := json.Marshal(bale)
fmt.Println(string(data))
// {"id":1,"sku":"DWP-016","yards":16,"in_stock":true,"created_at":"0001-01-01T00:00:00Z"}

// Unmarshal
var b Bale
err := json.Unmarshal(data, &b)
```

The `json` tags are read by reflection at runtime. Performance is acceptable for most uses; for extreme performance, code generation libraries (`easyjson`) avoid reflection.

For streaming JSON (large lists, line‑delimited JSON, request/response bodies), use `json.NewEncoder` and `json.NewDecoder`:

```go
// Reading line-delimited JSON
dec := json.NewDecoder(reader)
for dec.More() {
    var bale Bale
    if err := dec.Decode(&bale); err != nil {
        return err
    }
    process(bale)
}
```

The encoder/decoder work on `io.Reader` and `io.Writer` — they compose with HTTP requests, files, network connections, gzip streams, anything that implements those interfaces. The composability of small interfaces, examined in Letter 7, pays off here.

The standard library also has `encoding/xml`, `encoding/csv`, `encoding/gob` (Go's native binary format), and `encoding/base64`, `encoding/hex`. The naming and shape are consistent across all of them: each provides Marshal/Unmarshal or Encoder/Decoder, all working through io interfaces.

```go-exercise
//! task: The Bale has no struct tags, so Marshal writes the Go names. Give each field its tag: snake_case keys (`id`, `sku`, `yards`, `in_stock`), a `color` that is omitted when empty, and an `Internal` note that never leaves the shop. Then Unmarshal must read the wire's `in_stock` back into the struct.
//! expect: {"id":1,"sku":"DWP-016","yards":16,"in_stock":true}
//! expect: DWP-017 indigo false
//! hint: Tags are read by reflection at runtime; `json:"-"` hides a field, `,omitempty` drops it when zero, and Unmarshal matches keys to tags before it matches them to names.
package main

import (
	"encoding/json"
	"fmt"
)

type Bale struct {
	ID       int64
	SKU      string
	Yards    int
	Color    string
	InStock  bool
	Internal string
}

func main() {
	bale := Bale{ID: 1, SKU: "DWP-016", Yards: 16, InStock: true, Internal: "bought at 900 per yard"}
	data, _ := json.Marshal(bale)
	fmt.Println(string(data))

	var b Bale
	wire := []byte(`{"id":2,"sku":"DWP-017","yards":12,"color":"indigo","in_stock":false}`)
	if err := json.Unmarshal(wire, &b); err != nil {
		fmt.Println("error:", err)
		return
	}
	fmt.Println(b.SKU, b.Color, b.InStock)
}
```

```go-solution
package main

import (
	"encoding/json"
	"fmt"
)

type Bale struct {
	ID       int64  `json:"id"`
	SKU      string `json:"sku"`
	Yards    int    `json:"yards"`
	Color    string `json:"color,omitempty"`
	InStock  bool   `json:"in_stock"`
	Internal string `json:"-"`
}

func main() {
	bale := Bale{ID: 1, SKU: "DWP-016", Yards: 16, InStock: true, Internal: "bought at 900 per yard"}
	data, _ := json.Marshal(bale)
	fmt.Println(string(data))

	var b Bale
	wire := []byte(`{"id":2,"sku":"DWP-017","yards":12,"color":"indigo","in_stock":false}`)
	if err := json.Unmarshal(wire, &b); err != nil {
		fmt.Println("error:", err)
		return
	}
	fmt.Println(b.SKU, b.Color, b.InStock)
}
```

---

### Letter 14: On sync, Mutex, and Shared State

Dear Reader,

The Go philosophy prefers communication over shared state. But sometimes shared state is unavoidable: a cache, a counter, a connection pool. The `sync` package provides the primitives.

**`sync.Mutex`** — mutual exclusion lock:

```go
type Counter struct {
    mu    sync.Mutex
    count int
}

func (c *Counter) Increment() {
    c.mu.Lock()
    defer c.mu.Unlock()
    c.count++
}

func (c *Counter) Value() int {
    c.mu.Lock()
    defer c.mu.Unlock()
    return c.count
}
```

Two goroutines calling `Increment` concurrently are serialized: one acquires the lock, runs, releases; the other then acquires. The `defer` ensures the unlock even if the function panics.

**`sync.RWMutex`** — multiple readers, one writer:

```go
type Cache struct {
    mu    sync.RWMutex
    items map[string]Bale
}

func (c *Cache) Get(key string) (Bale, bool) {
    c.mu.RLock()
    defer c.mu.RUnlock()
    bale, ok := c.items[key]
    return bale, ok
}

func (c *Cache) Set(key string, bale Bale) {
    c.mu.Lock()
    defer c.mu.Unlock()
    c.items[key] = bale
}
```

Many goroutines can read simultaneously (RLock); writes are exclusive. Useful when reads vastly outnumber writes.

**`sync.WaitGroup`** — we saw this in Letter 9.

**`sync.Once`** — runs a function exactly once across all goroutines:

```go
var (
    once sync.Once
    cfg  *Config
)

func getConfig() *Config {
    once.Do(func() {
        cfg = loadConfigFromDisk()
    })
    return cfg
}
```

A thousand goroutines calling `getConfig()` get the same result; the load function runs once.

**`sync.Map`** — concurrent map for specific access patterns (write‑once, read‑many; cache‑style). For general use, `map` + `RWMutex` is usually clearer.

**`atomic`** — lock‑free atomic operations for primitive types:

```go
import "sync/atomic"

var counter atomic.Int64

func main() {
    counter.Add(1)
    fmt.Println(counter.Load())
}
```

For simple counters, atomic operations are faster than a mutex; they translate to single CPU instructions.

The Go discipline of shared state: **prefer channels for communication; use mutexes for protecting data structures; use atomics for counters and flags**. The right tool depends on the access pattern; the discipline is to think about it explicitly rather than reaching for the most familiar primitive.

```go-exercise
//! task: A thousand goroutines each add a hundred yards to the shop's running total. Write `Increment` and `Value` so the count is guarded by the mutex. Without the lock, `c.count++` is three steps (read, add, write), and two goroutines interleaving them lose increments: run it unguarded with `go run -race` and the race detector will say so.
//! expect: 100000
//! hint: Lock, then `defer` the Unlock on the very next line, so the lock is released whatever happens after.
package main

import (
	"fmt"
	"sync"
)

type Counter struct {
	mu    sync.Mutex
	count int
}

func (c *Counter) Increment() {
	panic("not yet")
}

func (c *Counter) Value() int {
	panic("not yet")
}

func main() {
	var c Counter
	var wg sync.WaitGroup
	for g := 0; g < 1000; g++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := 0; i < 100; i++ {
				c.Increment()
			}
		}()
	}
	wg.Wait()
	fmt.Println(c.Value())
}
```

```go-solution
package main

import (
	"fmt"
	"sync"
)

type Counter struct {
	mu    sync.Mutex
	count int
}

func (c *Counter) Increment() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.count++
}

func (c *Counter) Value() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.count
}

func main() {
	var c Counter
	var wg sync.WaitGroup
	for g := 0; g < 1000; g++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := 0; i < 100; i++ {
				c.Increment()
			}
		}()
	}
	wg.Wait()
	fmt.Println(c.Value())
}
```

---

## Part V: Building Services

*On routing, on database access, on gRPC*

---

### Letter 15: On HTTP Routing and the Practical Server

Dear Reader,

For real applications, the standard library's routing is too primitive. The community has produced several routers; **chi** has become the most idiomatic for modern Go services. It is built on `net/http` (so it composes with any standard handler/middleware), adds path parameters and grouping, and stays close to the standard library's idioms.

```go
package main

import (
    "encoding/json"
    "log"
    "net/http"

    "github.com/go-chi/chi/v5"
    "github.com/go-chi/chi/v5/middleware"
)

func main() {
    r := chi.NewRouter()

    r.Use(middleware.Logger)
    r.Use(middleware.Recoverer)
    r.Use(middleware.Timeout(60 * time.Second))

    r.Route("/api", func(r chi.Router) {
        r.Get("/bales", listBales)
        r.Post("/bales", createBale)
        r.Get("/bales/{id}", getBale)
        r.Put("/bales/{id}", updateBale)
        r.Delete("/bales/{id}", deleteBale)
    })

    log.Fatal(http.ListenAndServe(":8080", r))
}

func getBale(w http.ResponseWriter, r *http.Request) {
    id := chi.URLParam(r, "id")
    bale, err := store.GetBale(r.Context(), id)
    if err != nil {
        http.Error(w, err.Error(), http.StatusNotFound)
        return
    }
    json.NewEncoder(w).Encode(bale)
}
```

The middleware chain is composable. Each middleware is `func(http.Handler) http.Handler`; chi calls them in order. The handler is plain `net/http`. Path parameters come from `chi.URLParam`. Context cancellation propagates from `r.Context()` to every downstream operation.

For a complete REST API with auth, validation, and database integration:

```go
// middleware/auth.go
func RequireAuth(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        token := r.Header.Get("Authorization")
        if !strings.HasPrefix(token, "Bearer ") {
            http.Error(w, "unauthorized", 401)
            return
        }
        user, err := verifyJWT(strings.TrimPrefix(token, "Bearer "))
        if err != nil {
            http.Error(w, "invalid token", 401)
            return
        }
        ctx := context.WithValue(r.Context(), "user", user)
        next.ServeHTTP(w, r.WithContext(ctx))
    })
}
```

The middleware verifies the JWT, attaches the user to the context, and forwards the request. Handlers downstream pull the user from the context:

```go
func createBale(w http.ResponseWriter, r *http.Request) {
    user := r.Context().Value("user").(*User)
    var bale Bale
    if err := json.NewDecoder(r.Body).Decode(&bale); err != nil {
        http.Error(w, err.Error(), 400)
        return
    }
    bale.OwnerID = user.ID
    if err := store.SaveBale(r.Context(), &bale); err != nil {
        http.Error(w, err.Error(), 500)
        return
    }
    w.WriteHeader(201)
    json.NewEncoder(w).Encode(bale)
}
```

This is the shape of a typical Go service. Less magic than Django, less boilerplate than Java Spring, more explicit than Express. Each piece is small and predictable.

```go-exercise
//! task: Since Go 1.22 the standard ServeMux knows methods and path parameters, so the shape of chi's routes can be written without chi. Fill in `newMux`: `GET /api/bales` answers `list`; `GET /api/bales/{id}` answers `bale ` followed by the id from `r.PathValue`; `POST /api/bales` answers 201 and `created`. The fourth request is the mux's own doing: when the path matches but the method does not, it answers 405 for you.
//! expect: GET /api/bales -> 200 list
//! expect: GET /api/bales/DWP-016 -> 200 bale DWP-016
//! expect: POST /api/bales -> 201 created
//! expect: DELETE /api/bales -> 405 Method Not Allowed
//! hint: The pattern is "METHOD /path/{name}"; write the status with w.WriteHeader before the body, and read the parameter with r.PathValue("id").
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
)

func newMux() *http.ServeMux {
	mux := http.NewServeMux()
	return mux
}

func main() {
	mux := newMux()
	for _, rq := range []struct{ method, path string }{
		{"GET", "/api/bales"},
		{"GET", "/api/bales/DWP-016"},
		{"POST", "/api/bales"},
		{"DELETE", "/api/bales"},
	} {
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, httptest.NewRequest(rq.method, rq.path, nil))
		fmt.Printf("%s %s -> %d %s\n", rq.method, rq.path, w.Code, strings.TrimSpace(w.Body.String()))
	}
}
```

```go-solution
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
)

func newMux() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/bales", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprint(w, "list")
	})
	mux.HandleFunc("GET /api/bales/{id}", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprint(w, "bale "+r.PathValue("id"))
	})
	mux.HandleFunc("POST /api/bales", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusCreated)
		fmt.Fprint(w, "created")
	})
	return mux
}

func main() {
	mux := newMux()
	for _, rq := range []struct{ method, path string }{
		{"GET", "/api/bales"},
		{"GET", "/api/bales/DWP-016"},
		{"POST", "/api/bales"},
		{"DELETE", "/api/bales"},
	} {
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, httptest.NewRequest(rq.method, rq.path, nil))
		fmt.Printf("%s %s -> %d %s\n", rq.method, rq.path, w.Code, strings.TrimSpace(w.Body.String()))
	}
}
```

---

### Letter 16: On Database Access — sql and sqlx

Dear Reader,

The `database/sql` package in the standard library is a generic interface for SQL databases. Drivers — `pq` for PostgreSQL, `go-sql-driver/mysql` for MySQL, `mattn/go-sqlite3` for SQLite — implement the interface and register themselves at import.

```go
import (
    "database/sql"
    _ "github.com/lib/pq"     // postgres driver
)

func main() {
    db, err := sql.Open("postgres", "host=localhost user=aminata dbname=shop sslmode=disable")
    if err != nil {
        log.Fatal(err)
    }
    defer db.Close()

    rows, err := db.QueryContext(ctx, "SELECT sku, yards FROM bales WHERE in_stock = $1", true)
    if err != nil {
        log.Fatal(err)
    }
    defer rows.Close()

    for rows.Next() {
        var sku string
        var yards int
        if err := rows.Scan(&sku, &yards); err != nil {
            log.Fatal(err)
        }
        fmt.Println(sku, yards)
    }
}
```

This is explicit and somewhat verbose. The `sqlx` package adds convenience without obscuring the SQL:

```go
import "github.com/jmoiron/sqlx"

type Bale struct {
    SKU   string `db:"sku"`
    Yards int    `db:"yards"`
}

db := sqlx.MustConnect("postgres", "...")

var bales []Bale
db.SelectContext(ctx, &bales, "SELECT sku, yards FROM bales WHERE in_stock = $1", true)

for _, b := range bales {
    fmt.Println(b.SKU, b.Yards)
}
```

The `db` struct tags map columns to fields. `SelectContext` runs the query and fills the slice. Much less boilerplate; the SQL remains explicit.

For more complex needs, ORMs exist: **GORM** is the most popular. The Go community is divided: some teams adopt GORM for productivity; others stay with plain SQL or sqlx for transparency and performance.

My recommendation for typical Go services: **sqlx with hand‑written SQL** for queries; **migrations through golang‑migrate or goose**; consider an ORM only if your application is so CRUD‑heavy that the boilerplate justifies the abstraction.

```go-exercise
//! task: There is no Postgres in this sandbox, so the shop's `Store` is an interface and `MemStore` keeps the bales in a map. Write `MemStore.GetBale`: return the bale when the SKU is there; when it is not, return an error that wraps `sql.ErrNoRows` with the SKU, so the caller's `errors.Is` still sees the sentinel through the wrapping.
//! expect: DWP-016 16 yards
//! expect: DWP-999 not in stock
//! hint: fmt.Errorf with the %w verb wraps; errors.Is unwraps, so the handler keeps working when the map becomes a real database.
package main

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
)

type Bale struct {
	SKU   string
	Yards int
}

type Store interface {
	GetBale(ctx context.Context, sku string) (Bale, error)
}

type MemStore struct {
	bales map[string]Bale
}

func (s *MemStore) GetBale(ctx context.Context, sku string) (Bale, error) {
	panic("not yet")
}

func main() {
	var store Store = &MemStore{bales: map[string]Bale{
		"DWP-016": {SKU: "DWP-016", Yards: 16},
		"DWP-017": {SKU: "DWP-017", Yards: 12},
	}}
	ctx := context.Background()
	for _, sku := range []string{"DWP-016", "DWP-999"} {
		bale, err := store.GetBale(ctx, sku)
		switch {
		case errors.Is(err, sql.ErrNoRows):
			fmt.Println(sku, "not in stock")
		case err != nil:
			fmt.Println("error:", err)
		default:
			fmt.Println(bale.SKU, bale.Yards, "yards")
		}
	}
}
```

```go-solution
package main

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
)

type Bale struct {
	SKU   string
	Yards int
}

type Store interface {
	GetBale(ctx context.Context, sku string) (Bale, error)
}

type MemStore struct {
	bales map[string]Bale
}

func (s *MemStore) GetBale(ctx context.Context, sku string) (Bale, error) {
	bale, ok := s.bales[sku]
	if !ok {
		return Bale{}, fmt.Errorf("bale %s: %w", sku, sql.ErrNoRows)
	}
	return bale, nil
}

func main() {
	var store Store = &MemStore{bales: map[string]Bale{
		"DWP-016": {SKU: "DWP-016", Yards: 16},
		"DWP-017": {SKU: "DWP-017", Yards: 12},
	}}
	ctx := context.Background()
	for _, sku := range []string{"DWP-016", "DWP-999"} {
		bale, err := store.GetBale(ctx, sku)
		switch {
		case errors.Is(err, sql.ErrNoRows):
			fmt.Println(sku, "not in stock")
		case err != nil:
			fmt.Println("error:", err)
		default:
			fmt.Println(bale.SKU, bale.Yards, "yards")
		}
	}
}
```

---

### Letter 17: On gRPC, Protocol Buffers, and Service Definitions

Dear Reader,

When Go services talk to other Go services (or to services in other languages), JSON over HTTP is the common choice. For higher performance and stricter typing, **gRPC** is the alternative — and it is widely used in the Go cloud ecosystem.

gRPC is Google's RPC framework. You define your service in a `.proto` file:

```protobuf
syntax = "proto3";
package shop;

option go_package = "aminata/shop/pb";

service BaleService {
  rpc ListBales(ListBalesRequest) returns (ListBalesResponse);
  rpc GetBale(GetBaleRequest) returns (Bale);
  rpc CreateBale(CreateBaleRequest) returns (Bale);
}

message Bale {
  string id = 1;
  string sku = 2;
  int32 yards = 3;
}

message ListBalesRequest {
  bool in_stock_only = 1;
}

message ListBalesResponse {
  repeated Bale bales = 1;
}
```

A code generator (`protoc` with the Go plugin) produces Go types and a server/client skeleton. You implement the server:

```go
type baleServer struct {
    pb.UnimplementedBaleServiceServer
    store *Store
}

func (s *baleServer) ListBales(ctx context.Context, req *pb.ListBalesRequest) (*pb.ListBalesResponse, error) {
    bales, err := s.store.ListBales(ctx, req.InStockOnly)
    if err != nil {
        return nil, err
    }
    resp := &pb.ListBalesResponse{}
    for _, b := range bales {
        resp.Bales = append(resp.Bales, &pb.Bale{Id: b.ID, Sku: b.SKU, Yards: int32(b.Yards)})
    }
    return resp, nil
}
```

And start the server:

```go
lis, _ := net.Listen("tcp", ":50051")
s := grpc.NewServer()
pb.RegisterBaleServiceServer(s, &baleServer{store: store})
s.Serve(lis)
```

The wire format is **Protocol Buffers** — binary, fast, smaller than JSON. The transport is HTTP/2 with multiplexing, streaming, and built‑in flow control. The client looks similar to a local function call:

```go
conn, _ := grpc.Dial("server:50051", grpc.WithTransportCredentials(insecure.NewCredentials()))
client := pb.NewBaleServiceClient(conn)

resp, err := client.ListBales(ctx, &pb.ListBalesRequest{InStockOnly: true})
```

For internal service‑to‑service communication, gRPC is faster, more efficient, and more typesafe than REST/JSON. For browser‑facing APIs, REST/JSON remains dominant (browsers can't speak HTTP/2 streaming natively without WebSockets).

The Go cloud ecosystem is gRPC‑heavy. Kubernetes uses gRPC internally. Many databases (CockroachDB, etcd) expose gRPC APIs. Learning gRPC for Go services pays back when you start composing services.

```go-exercise
//! task: Protocol Buffers' wire format is small enough to write by hand. Each field begins with a tag byte, `field<<3 | wireType`: strings are wire type 2 (tag, then the length as a varint, then the bytes) and int32 is wire type 0 (tag, then the value as a varint). Write `encodeBale` for the `message Bale { string id = 1; string sku = 2; int32 yards = 3; }` of the .proto, fields in tag order, using the `varint` given.
//! expect: 0a02623112074457502d3031361810
//! expect: 15 bytes as protobuf, 38 bytes as JSON
//! hint: Three fields, three appends: the tag for field 1 is 0x0a, for field 2 is 0x12, for field 3 is 0x18; the first two carry a length, the third carries the number itself.
package main

import (
	"encoding/hex"
	"encoding/json"
	"fmt"
)

type Bale struct {
	ID    string `json:"id"`
	SKU   string `json:"sku"`
	Yards int32  `json:"yards"`
}

// varint: seven bits per byte, low bits first, high bit set while more follow.
func varint(n uint64) []byte {
	var out []byte
	for n >= 0x80 {
		out = append(out, byte(n)|0x80)
		n >>= 7
	}
	return append(out, byte(n))
}

func encodeBale(b Bale) []byte {
	panic("not yet")
}

func main() {
	b := Bale{ID: "b1", SKU: "DWP-016", Yards: 16}
	wire := encodeBale(b)
	js, _ := json.Marshal(b)
	fmt.Println(hex.EncodeToString(wire))
	fmt.Printf("%d bytes as protobuf, %d bytes as JSON\n", len(wire), len(js))
}
```

```go-solution
package main

import (
	"encoding/hex"
	"encoding/json"
	"fmt"
)

type Bale struct {
	ID    string `json:"id"`
	SKU   string `json:"sku"`
	Yards int32  `json:"yards"`
}

// varint: seven bits per byte, low bits first, high bit set while more follow.
func varint(n uint64) []byte {
	var out []byte
	for n >= 0x80 {
		out = append(out, byte(n)|0x80)
		n >>= 7
	}
	return append(out, byte(n))
}

func encodeBale(b Bale) []byte {
	var out []byte
	out = append(out, 1<<3|2)
	out = append(out, varint(uint64(len(b.ID)))...)
	out = append(out, b.ID...)
	out = append(out, 2<<3|2)
	out = append(out, varint(uint64(len(b.SKU)))...)
	out = append(out, b.SKU...)
	out = append(out, 3<<3|0)
	out = append(out, varint(uint64(b.Yards))...)
	return out
}

func main() {
	b := Bale{ID: "b1", SKU: "DWP-016", Yards: 16}
	wire := encodeBale(b)
	js, _ := json.Marshal(b)
	fmt.Println(hex.EncodeToString(wire))
	fmt.Printf("%d bytes as protobuf, %d bytes as JSON\n", len(wire), len(js))
}
```

---

## Part VI: Production Discipline

*On testing, on modules, on profiling*

---

### Letter 18: On Testing — Table‑Driven and Subtests

Dear Reader,

Go's test framework is in the standard library. Tests live in `_test.go` files alongside the code they test. The testing package is small and direct.

```go
// bale.go
func IsLarge(yards int) bool {
    return yards > 20
}

// bale_test.go
func TestIsLarge(t *testing.T) {
    if !IsLarge(25) {
        t.Errorf("expected IsLarge(25) to be true")
    }
    if IsLarge(15) {
        t.Errorf("expected IsLarge(15) to be false")
    }
}
```

Run with `go test ./...`. The framework reports failures; passing tests are silent (or `-v` to see them all).

The Go community has a strong preference for **table‑driven tests**: the test data is a slice of cases, the test loops through them.

```go
func TestIsLarge(t *testing.T) {
    cases := []struct {
        name  string
        yards int
        want  bool
    }{
        {"small", 5, false},
        {"medium", 15, false},
        {"large", 25, true},
        {"boundary", 20, false},
        {"just over", 21, true},
    }

    for _, tc := range cases {
        t.Run(tc.name, func(t *testing.T) {
            got := IsLarge(tc.yards)
            if got != tc.want {
                t.Errorf("IsLarge(%d) = %v, want %v", tc.yards, got, tc.want)
            }
        })
    }
}
```

The `t.Run(name, fn)` creates a subtest. Failures are reported per case. The same test handles five inputs; adding a sixth is one line.

For HTTP handler tests, the `net/http/httptest` package provides a test server:

```go
func TestListBalesHandler(t *testing.T) {
    req := httptest.NewRequest("GET", "/api/bales", nil)
    w := httptest.NewRecorder()

    listBales(w, req)

    if w.Code != http.StatusOK {
        t.Errorf("status = %d, want 200", w.Code)
    }
    if !strings.Contains(w.Body.String(), "DWP-016") {
        t.Errorf("response missing expected SKU")
    }
}
```

For benchmarks, `Benchmark...` functions and `go test -bench=.`:

```go
func BenchmarkProcessBale(b *testing.B) {
    bale := Bale{SKU: "DWP-016", Yards: 16}
    for i := 0; i < b.N; i++ {
        ProcessBale(bale)
    }
}
```

The framework runs the loop enough times to get statistically meaningful timing. Output: `BenchmarkProcessBale-8    1000000    1234 ns/op`.

Coverage: `go test -cover`. Excellent default. The Go testing tooling is one of the most pleasant in any language.

```go-exercise
//! task: The table-driven test, run from main so you can watch it. Run it once as it stands: one case fails, and the message reads exactly as `go test` would print it. Fix `IsLarge` so the boundary holds (a bale of exactly twenty yards is not large), then add the fifth case the letter lists, `{"just over", 21, true}`. One line.
//! expect: PASS small
//! expect: PASS medium
//! expect: PASS large
//! expect: PASS boundary
//! expect: PASS just over
//! expect: 5 cases, 0 failed
//! hint: Read the FAIL line before touching anything; it names the input, what came out, and what was wanted, which is the whole point of the table.
package main

import "fmt"

func IsLarge(yards int) bool {
	return yards >= 20
}

func main() {
	cases := []struct {
		name  string
		yards int
		want  bool
	}{
		{"small", 5, false},
		{"medium", 15, false},
		{"large", 25, true},
		{"boundary", 20, false},
	}

	failed := 0
	for _, tc := range cases {
		got := IsLarge(tc.yards)
		if got != tc.want {
			failed++
			fmt.Printf("FAIL %s: IsLarge(%d) = %v, want %v\n", tc.name, tc.yards, got, tc.want)
			continue
		}
		fmt.Println("PASS", tc.name)
	}
	fmt.Printf("%d cases, %d failed\n", len(cases), failed)
}
```

```go-solution
package main

import "fmt"

func IsLarge(yards int) bool {
	return yards > 20
}

func main() {
	cases := []struct {
		name  string
		yards int
		want  bool
	}{
		{"small", 5, false},
		{"medium", 15, false},
		{"large", 25, true},
		{"boundary", 20, false},
		{"just over", 21, true},
	}

	failed := 0
	for _, tc := range cases {
		got := IsLarge(tc.yards)
		if got != tc.want {
			failed++
			fmt.Printf("FAIL %s: IsLarge(%d) = %v, want %v\n", tc.name, tc.yards, got, tc.want)
			continue
		}
		fmt.Println("PASS", tc.name)
	}
	fmt.Printf("%d cases, %d failed\n", len(cases), failed)
}
```

---

### Letter 19: On Modules, Versioning, and the Build

Dear Reader,

Go modules — introduced in Go 1.11 and stabilized in 1.13 — are how Go projects declare and manage dependencies. A module is a tree of Go packages with a `go.mod` file at its root.

```
// go.mod
module aminata/shop

go 1.22

require (
    github.com/go-chi/chi/v5 v5.0.10
    github.com/lib/pq v1.10.9
    github.com/jmoiron/sqlx v1.3.5
)
```

The `module` line is the module's import path (typically a URL). The `go` line is the minimum Go version. The `require` block lists dependencies with their semantic versions.

When you import a package not yet in `go.mod`, `go mod tidy` updates the file and downloads the dependency:

```bash
go get github.com/spf13/cobra@v1.7.0
go mod tidy
```

A `go.sum` file records cryptographic hashes of every dependency for integrity verification. Both files are committed to git.

Modules support **semantic versioning**. A v2 of a library is imported as `github.com/foo/bar/v2`; major version changes force an import path change, which forces a deliberate update. This avoids the "dependency hell" of silent major‑version breakage.

The `go build` command produces a single binary:

```bash
go build -o aminata-shop ./cmd/shop
./aminata-shop
```

The binary is statically linked (with rare exceptions for cgo). It has no runtime dependencies — no Python interpreter, no JVM, no shared libraries beyond the OS. Cross‑compile for any platform from any platform:

```bash
GOOS=linux GOARCH=amd64 go build -o aminata-shop ./cmd/shop
GOOS=darwin GOARCH=arm64 go build -o aminata-shop ./cmd/shop
GOOS=windows GOARCH=amd64 go build -o aminata-shop.exe ./cmd/shop
```

The binary is everything. Deployment is *copy the binary to the server, run it*. No environment setup. No `apt install`. No virtual environments. For Aminata's shop, the deployment script is two lines:

```bash
scp aminata-shop server:/usr/local/bin/
ssh server systemctl restart aminata-shop
```

This deployment simplicity is one of Go's most valuable properties. It is why so much of the cloud infrastructure is in Go: a single binary is the easiest thing to deploy.

```go-exercise
//! task: Three packages in Aminata's shop each ask for their own version of the same module; `go mod tidy` must pick one. Write `selectVersion`: return the highest version compared number by number (so v1.10.9 is newer than v1.9.0, whatever the alphabet says), and return the error shown when two requirements differ in major version, since a v2 is a different module with a different import path.
//! expect: github.com/go-chi/chi/v5: v5.0.10
//! expect: github.com/lib/pq: v1.10.9
//! expect: github.com/jmoiron/sqlx: v1.3.5 and v2.0.1 are different modules
//! hint: Sorting strings is the trap the starter falls into; parse first, then compare the three numbers in order, and check the first of them against the winner's before anything else.
package main

import (
	"fmt"
	"sort"
	"strconv"
	"strings"
)

// parse turns "v1.10.9" into [1 10 9].
func parse(v string) [3]int {
	var n [3]int
	for i, part := range strings.SplitN(strings.TrimPrefix(v, "v"), ".", 3) {
		n[i], _ = strconv.Atoi(part)
	}
	return n
}

func selectVersion(reqs []string) (string, error) {
	sorted := append([]string(nil), reqs...)
	sort.Strings(sorted)
	return sorted[len(sorted)-1], nil
}

func main() {
	mods := []struct {
		name string
		reqs []string
	}{
		{"github.com/go-chi/chi/v5", []string{"v5.0.8", "v5.0.10", "v5.0.9"}},
		{"github.com/lib/pq", []string{"v1.9.0", "v1.10.9", "v1.10.2"}},
		{"github.com/jmoiron/sqlx", []string{"v1.3.5", "v2.0.1"}},
	}
	for _, m := range mods {
		v, err := selectVersion(m.reqs)
		if err != nil {
			fmt.Println(m.name+":", err)
			continue
		}
		fmt.Println(m.name+":", v)
	}
}
```

```go-solution
package main

import (
	"fmt"
	"strconv"
	"strings"
)

// parse turns "v1.10.9" into [1 10 9].
func parse(v string) [3]int {
	var n [3]int
	for i, part := range strings.SplitN(strings.TrimPrefix(v, "v"), ".", 3) {
		n[i], _ = strconv.Atoi(part)
	}
	return n
}

func newer(a, b [3]int) bool {
	for i := 0; i < 3; i++ {
		if a[i] != b[i] {
			return a[i] > b[i]
		}
	}
	return false
}

func selectVersion(reqs []string) (string, error) {
	best := reqs[0]
	for _, r := range reqs[1:] {
		if parse(r)[0] != parse(best)[0] {
			return "", fmt.Errorf("%s and %s are different modules", best, r)
		}
		if newer(parse(r), parse(best)) {
			best = r
		}
	}
	return best, nil
}

func main() {
	mods := []struct {
		name string
		reqs []string
	}{
		{"github.com/go-chi/chi/v5", []string{"v5.0.8", "v5.0.10", "v5.0.9"}},
		{"github.com/lib/pq", []string{"v1.9.0", "v1.10.9", "v1.10.2"}},
		{"github.com/jmoiron/sqlx", []string{"v1.3.5", "v2.0.1"}},
	}
	for _, m := range mods {
		v, err := selectVersion(m.reqs)
		if err != nil {
			fmt.Println(m.name+":", err)
			continue
		}
		fmt.Println(m.name+":", v)
	}
}
```

---

### Letter 20: On Profiling, pprof, and the Tight Inner Loop

Dear Reader,

When a Go service is too slow, the standard library includes the profiler. Add one line:

```go
import _ "net/http/pprof"

// Then in main, somewhere:
go http.ListenAndServe("localhost:6060", nil)
```

The pprof endpoints are now exposed on port 6060. Use the `go tool pprof` command to fetch and analyze:

```bash
go tool pprof http://localhost:6060/debug/pprof/profile?seconds=30
```

Thirty seconds of CPU samples; interactive analysis:

```
(pprof) top
Showing nodes accounting for 4.83s, 96.60% of 5s total
      flat  flat%   sum%        cum   cum%
     2.34s 46.80% 46.80%      2.34s 46.80%  processBale
     1.21s 24.20% 71.00%      3.55s 71.00%  worker
     ...

(pprof) list processBale
   2.34s    2.34s    func processBale(b Bale) Result {
       .        .        ...
     85ms    85ms        compute(b.Yards)
   2.15s    2.15s        encode(b)
   ...
```

The profiler shows where time is spent, function by function, line by line. The same tooling profiles memory allocations, goroutine counts, lock contention. For optimization, this is the right starting point: *measure, then optimize*.

For memory: `go tool pprof http://localhost:6060/debug/pprof/heap`. For goroutines: `/debug/pprof/goroutine`. For mutex contention: `/debug/pprof/mutex` (enable with `runtime.SetMutexProfileFraction`).

This visibility is shipped in the standard library. No external profiler installation. No instrumentation library. The pprof endpoints are always there; you just enable them.

```go-exercise
//! task: The profile's `list processBale` put 2.15 of its 2.34 seconds on `encode`, and here is why: it is called once per cut, though the bale does not change between cuts. Measure, then optimize: move the encode above the loop so it runs once per bale. The total must not change; the count of calls must.
//! expect: total 494
//! expect: encode called 2 times
//! hint: Do not make encode faster; make it run less, which is what the profiler was telling you line by line.
package main

import (
	"fmt"
	"strconv"
)

type Bale struct {
	SKU   string
	Yards int
}

var encodes int

func encode(b Bale) []byte {
	encodes++
	return []byte(b.SKU + ":" + strconv.Itoa(b.Yards))
}

func processBale(b Bale) int {
	total := 0
	for cut := 1; cut <= b.Yards; cut++ {
		key := encode(b)
		total += len(key) + cut
	}
	return total
}

func main() {
	bales := []Bale{{SKU: "DWP-016", Yards: 16}, {SKU: "DWP-017", Yards: 12}}
	total := 0
	for _, b := range bales {
		total += processBale(b)
	}
	fmt.Println("total", total)
	fmt.Println("encode called", encodes, "times")
}
```

```go-solution
package main

import (
	"fmt"
	"strconv"
)

type Bale struct {
	SKU   string
	Yards int
}

var encodes int

func encode(b Bale) []byte {
	encodes++
	return []byte(b.SKU + ":" + strconv.Itoa(b.Yards))
}

func processBale(b Bale) int {
	total := 0
	key := encode(b)
	for cut := 1; cut <= b.Yards; cut++ {
		total += len(key) + cut
	}
	return total
}

func main() {
	bales := []Bale{{SKU: "DWP-016", Yards: 16}, {SKU: "DWP-017", Yards: 12}}
	total := 0
	for _, b := range bales {
		total += processBale(b)
	}
	fmt.Println("total", total)
	fmt.Println("encode called", encodes, "times")
}
```

---

## Part VII: The Boundary

*On when Go earns its place and when to choose otherwise*

---

### Letter 21: On Whether Go Wants Your Problem

Dear Reader,

Go is a tool for a specific class of work. It is not universal.

**Choose Go when:**
- You are building a network service that must handle many concurrent connections.
- You want a single static binary for deployment.
- Your team will read each other's code and benefit from Go's enforced simplicity.
- You need a CLI tool that runs everywhere.
- You are building infrastructure: orchestration, networking, observability, data pipelines.
- Performance matters but you don't need the absolute speed of C/C++/Rust.

**Choose differently when:**
- Your application is heavy on data science or ML — Python's ecosystem (Pandas, NumPy, PyTorch) is overwhelming.
- Your application is a typical web CRUD with admin and forms — Django ships in days, Go takes weeks.
- Your team has deep expertise in Java, C#, Python, or Node and would lose more in retraining than they gain in Go's properties.
- You need a very rich standard library of business‑logic helpers — Go's stdlib is small.
- You need lots of generics for advanced abstractions — Go's generics are intentionally constrained.

**Hybrid is common.** A Python data pipeline that hands off to a Go service for serving. A Django web app with a Go worker for high‑throughput tasks. The Go service can be small and focused; the rest of the system can be whatever fits best.

For Aminata's shop in our running example: Django for the web back‑office and content‑heavy parts; Go for the payment‑webhook processor that must handle bursty traffic with strict latency guarantees; Flutter for the customer mobile app; everything orchestrated by Kubernetes. Each technology used where it earns its place.

```go-exercise
//! task: The starter is the enthusiast's answer: Go for everything. Write `choose` as the letter decides, in this order: data science goes to Python; a web CRUD with admin and forms goes to Django; a phone app goes to Flutter; anything that must hold many concurrent connections or ship as one static binary goes to Go; and what remains stays in the language the team already knows.
//! expect: back-office: Django
//! expect: payment-webhooks: Go
//! expect: customer-app: Flutter
//! expect: sales-forecast: Python
//! expect: warehouse-cli: Go
//! expect: nightly-ledger: Java
//! hint: A chain of ifs in the letter's order, each returning early; the team's language is the fall-through, not a special case.
package main

import "fmt"

type Problem struct {
	Name         string
	DataScience  bool
	CrudForms    bool
	PhoneApp     bool
	ManyConns    bool
	SingleBinary bool
	TeamKnows    string
}

func choose(p Problem) string {
	return "Go"
}

func main() {
	shop := []Problem{
		{Name: "back-office", CrudForms: true, TeamKnows: "Python"},
		{Name: "payment-webhooks", ManyConns: true, TeamKnows: "Python"},
		{Name: "customer-app", PhoneApp: true, TeamKnows: "Python"},
		{Name: "sales-forecast", DataScience: true, TeamKnows: "Python"},
		{Name: "warehouse-cli", SingleBinary: true, TeamKnows: "Java"},
		{Name: "nightly-ledger", TeamKnows: "Java"},
	}
	for _, p := range shop {
		fmt.Printf("%s: %s\n", p.Name, choose(p))
	}
}
```

```go-solution
package main

import "fmt"

type Problem struct {
	Name         string
	DataScience  bool
	CrudForms    bool
	PhoneApp     bool
	ManyConns    bool
	SingleBinary bool
	TeamKnows    string
}

func choose(p Problem) string {
	if p.DataScience {
		return "Python"
	}
	if p.CrudForms {
		return "Django"
	}
	if p.PhoneApp {
		return "Flutter"
	}
	if p.ManyConns || p.SingleBinary {
		return "Go"
	}
	return p.TeamKnows
}

func main() {
	shop := []Problem{
		{Name: "back-office", CrudForms: true, TeamKnows: "Python"},
		{Name: "payment-webhooks", ManyConns: true, TeamKnows: "Python"},
		{Name: "customer-app", PhoneApp: true, TeamKnows: "Python"},
		{Name: "sales-forecast", DataScience: true, TeamKnows: "Python"},
		{Name: "warehouse-cli", SingleBinary: true, TeamKnows: "Java"},
		{Name: "nightly-ledger", TeamKnows: "Java"},
	}
	for _, p := range shop {
		fmt.Printf("%s: %s\n", p.Name, choose(p))
	}
}
```

---

### Letter 22: On the Boundary and the Engineer Who Crosses It

Dear Reader,

Go has been criticized for many things: the verbosity of error handling, the absence of features that other languages have, the simplicity that sometimes shades into limitation. These critiques are real. Go's response has been steady: *we accept the trade*. The language's goal is not to be expressive; it is to be *legible at scale*. By that measure, Go has been spectacularly successful.

The builder who completes this treatise can:
- Read any Go codebase, including the Kubernetes source, the Docker source, the Terraform source.
- Build a Go service from scratch with the standard library and a thin router.
- Run goroutines and coordinate them with channels.
- Deploy a Go binary to production with minimal infrastructure.
- Profile and optimize when needed.
- Choose Go for the workloads where it fits and reject it where it does not.

This is a professional capability, valuable on every continent, and especially leveraged for the African builder who must master many roles: the engineer who can write the API in Go, the worker in Go, and the CLI tool in Go, all from one mental model — has compressed several jobs into one skill.

```go-exercise
//! task: The shop's old ledger knows one thing: `legacyLog(line string)`. The new code speaks only to `io.Writer`, and the compiler refuses the crossing until the shapes match. Give `legacyWriter` a `Write(p []byte) (int, error)` method that hands each line to `legacyLog` (without its trailing newline) and reports the bytes taken, so that Fprintf and the JSON encoder cross the boundary without knowing it is there.
//! expect: [ledger] bale DWP-016 received, 16 yards
//! expect: [ledger] {"sku":"DWP-016","yards":16}
//! hint: One method is the whole adapter; the signature is io.Writer's, the body is a call to the old function, and the return is len(p), nil.
package main

import (
	"encoding/json"
	"fmt"
	"io"
)

type Bale struct {
	SKU   string `json:"sku"`
	Yards int    `json:"yards"`
}

// The old side of the boundary. It cannot change.
func legacyLog(line string) {
	fmt.Println("[ledger]", line)
}

// The adapter: a type with no fields and one method.
type legacyWriter struct{}

func main() {
	var w io.Writer = legacyWriter{}
	bale := Bale{SKU: "DWP-016", Yards: 16}
	fmt.Fprintf(w, "bale %s received, %d yards\n", bale.SKU, bale.Yards)
	json.NewEncoder(w).Encode(bale)
}
```

```go-solution
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"strings"
)

type Bale struct {
	SKU   string `json:"sku"`
	Yards int    `json:"yards"`
}

// The old side of the boundary. It cannot change.
func legacyLog(line string) {
	fmt.Println("[ledger]", line)
}

// The adapter: a type with no fields and one method.
type legacyWriter struct{}

func (legacyWriter) Write(p []byte) (int, error) {
	legacyLog(strings.TrimSuffix(string(p), "\n"))
	return len(p), nil
}

func main() {
	var w io.Writer = legacyWriter{}
	bale := Bale{SKU: "DWP-016", Yards: 16}
	fmt.Fprintf(w, "bale %s received, %d yards\n", bale.SKU, bale.Yards)
	json.NewEncoder(w).Encode(bale)
}
```

---

## Epilogue: On Plain Speech in a Loud World

Dear Reader,

We began with the elder of plain speech and the elder of ornament. We have spent twenty‑two letters examining the language that chose the elder of plain speech, and we have seen what that choice has produced: an entire generation of cloud infrastructure, written by teams across the world, in code that any new arrival can read in a week and contribute to within a month.

Go is not a language to fall in love with. It is a language to *trust*. It will not surprise you. It will not offer you a clever new feature that elegantly solves a problem you forgot you had. It will, instead, compile your program in under a second, ship it as a single binary, and run it on Linux, macOS, or Windows with the same behavior. It will report its errors visibly. It will run goroutines without ceremony. It will format itself. It will pass its tests. It will profile when asked. It will *do its job*.

For the African builder, this is exactly the right kind of tool for an important class of work. The cloud infrastructure that runs your applications is in Go. The CLI tools that automate your DevOps are in Go. The microservices that power your high‑traffic features can be in Go. The skill, once acquired, opens these doors. And the language's discipline — its severity, its small surface, its enforced consistency — produces code that your future self, and your colleagues, will thank you for.

I close, as I have closed every treatise, with awe at the deeper pattern. The same principle that lets the elder of plain speech build consensus in council — *say only what matters; say it the same way every time; let the meaning settle* — is the principle that lets a Go team build infrastructure at planetary scale. The same principle that lets the master blacksmith of Suame Magazine forge the same well‑tested hinge a thousand times — *one design, well known, repeatable, predictable* — is the principle that lets Go produce binaries that run identically on every Linux server in every datacenter on Earth.

May your compiles be fast. May your goroutines coordinate. May your binaries deploy with two commands. May your error checks catch the failures that matter, and your tests pass when they should.

Yours in the work,

— *Euler*
