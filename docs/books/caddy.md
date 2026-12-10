# Letters on the Gatekeeper

### A Treatise on Caddy, the Web Server That Keeps Its Own Keys, in the Tradition of Kernighan, Ritchie, Thompson and Pike

*In the manner of Euler's Letters to a German Princess*

---

## Preface

Dear Reader,

Someone asked me for a thing that sounds small and is not: "Give me a deep guide to Caddy, in the spirit of Rob Pike, Kernighan, Ritchie and Ken Thompson, so that I understand it well enough to master it, and even to rebuild it in my head and in any language." I have taken that last clause as the measure of this whole book. It is one thing to know which lines to type so that a web server answers. It is another to know why the lines are shaped the way they are, what the machine does when it reads them, and what you would have to build if the program vanished tomorrow and you had only a text editor and a compiler. The first kind of knowledge lets you follow a tutorial. The second lets you stand at the gate of your own servers and know, at every moment, what is happening there.

Let me tell you what Caddy is, in one breath, and then spend forty-nine letters earning the sentence. **Caddy is a web server written in Go that obtains and renews its own TLS certificates, takes its configuration as JSON through a small HTTP API on the machine itself, and is built out of small modules that each do one job.** It is the program that sits at the front of a computer on the internet, receives every request from every browser and phone, decides which of the programs behind it should answer, carries the request in and the answer out, and does all of this over encrypted connections whose keys it fetches and refreshes by itself. Its author, Matt Holt, began it in 2014 as a student at Brigham Young University; its second version, a complete rewrite, shipped on 4 May 2020; as I write, the current release is v2.11.9, published on 5 November 2026. It is licensed under Apache 2.0, and its README describes it today as "a project of ZeroSSL, an HID Global company."

Now the masters, because you will feel their hands on every page even where their names do not appear.

Ken Thompson wrote the first Unix at Bell Labs in 1969, and with Dennis Ritchie he built it into the operating system whose ideas now run under nearly every server on Earth, including the one this book will be about. Thompson's gift is directness. He is credited with the advice "When in doubt, use brute force", and the advice is deeper than it sounds: before you build a clever structure, build the plain one that works, and measure whether you need anything more. From Thompson we take the habit of writing the smallest program that does the real thing.

Dennis Ritchie made the C language, and with it the idea that a systems language should let you see the machine: here are the bytes, here is their address, here is how many there are. From Ritchie we take a question we will ask of every feature in Caddy: *what actually travels on the wire?* Before we talk about "a request", we will look at the bytes of one. Before we talk about "a certificate", we will hold one in our hands and check its signature.

Brian Kernighan wrote, with Ritchie, *The C Programming Language*, and with Rob Pike *The Unix Programming Environment* and *The Practice of Programming*. Kernighan's gift is clarity and the discipline of the small tool, tested. He gave us the warning that every engineer at a server's console at two in the morning should carry: "Everyone knows that debugging is twice as hard as writing a program in the first place. So if you're as clever as you can be when you write it, how will you ever debug it?" A web server is a program you will debug in the dark, under load, with customers waiting. Kernighan's warning is the reason Caddy's configuration is plain data you can print, and the reason this book will always show you how to print it.

Rob Pike worked on Unix and Plan 9 at Bell Labs, designed UTF-8 with Thompson, and then designed the Go language at Google with Robert Griesemer and Thompson. Caddy is written in Go, and it is written in a very Go way: small interfaces, many of them, composed. Pike's fifth rule of programming will stand over the whole book: "Data dominates. If you've chosen the right data structures and organized things well, the algorithms will almost always be self-evident." You will see that Caddy is, more than anything else, a data structure: one tree of JSON that describes everything the server does, and a small engine that brings the tree to life.

Behind all four stands the Unix philosophy, which Peter Salus summarized from Doug McIlroy's teaching in three lines: "Write programs that do one thing and do it well. Write programs to work together. Write programs to handle text streams, because that is a universal interface." A request passing through Caddy is a little pipeline of exactly this kind: each handler does one thing and hands the request on.

From these masters I have drawn seven laws. I must be plain with you: **these laws are my synthesis of how Caddy is built, written in the masters' spirit. They are not quotations, and neither Caddy's author nor the four masters wrote them down as a list.** Where I quote anyone directly, I quote exactly and say so. The letters will cite the laws by number.

```text
THE LAWS OF THE GATE

Law I.   Configuration is data.          JSON is the truth; the Caddyfile and every
                                          other format adapt to it.
Law II.  Small interfaces, many modules. (The bigger the interface, the weaker
                                          the abstraction.)
Law III. Load whole or not at all.       Provision the new config completely, then
                                          retire the old; a failure leaves the old
                                          one serving.
Law IV.  Safe by default.                HTTPS without being asked; the admin door
                                          only on localhost.
Law V.   Order is explicit.              Routes run in the order written; Caddyfile
                                          directives sort by a published list.
Law VI.  A request is a chain of hands.  Each handler does one job and passes to
                                          the next.
Law VII. Keep state in storage,          Certificates, locks and the last config
         not in the process.             live on disk, so any instance can pick up
                                          the work.
```

The words in the parenthesis of Law II are Pike's, from his Go proverbs of 2015: "The bigger the interface, the weaker the abstraction."

Now let me give you the picture that will carry us through the book, because a server is easier to understand when you can see a place where the same thing is done by people.

Go to Kumasi, to Manhyia Palace, the seat of the Asantehene. When a petitioner comes before an Asante chief, the petitioner does not address the chief directly. He speaks to the **okyeame** (plural *akyeame*), the royal linguist. The okyeame is no servant. He is a counsellor and spokesman of great learning, a master of proverb and of law, trusted with the chief's voice. He receives the petitioner's words, puts them into proper court speech, carries them into the presence of the chief and the elders, and brings the answer back out, again in a form fit for the listener. One voice stands at the gate; many people sit behind it. In his hand the okyeame carries the **akyeamepoma**, the linguist's staff, its finial covered in gold leaf and carved with a proverb. The staff shows everyone at the gathering whose voice he carries. A man who held no such staff, or held a staff of the wrong house, would not be heard.

This is Caddy, structurally, not as a figure of speech. The browser is the petitioner. The programs behind the server, the shop, the orders service, the relay, are the chief and the elders in the inner court. Caddy is the okyeame: it receives every petition at the gate, puts it into the form the inner court expects, carries it in, and carries the answer out. The TLS certificate is the akyeamepoma: the proof, carried in the hand and checked by every petitioner, that this voice truly speaks for `bonwire.example`. A certificate authority is the stool authority that grants staffs; the ACME protocol is the ceremony of the grant; renewal is the staff re-presented before it loses its force. The Caddyfile is plain speech; JSON is formal court speech; the adapter between them is the okyeame's own translation. Caddy's modules are the titled offices of the court, each with a full title like `http.handlers.reverse_proxy`. The admin API, listening only on the machine itself at `localhost:2019`, is the inner chamber where only the household speaks. A reload is changing the linguist on duty without stopping the durbar. The logs are the griot's record, the court's remembered word. And over the whole book stands the Adinkra symbol **Eban**, the fence: the compound wall with one gate in it, which is what a good server is.

Every letter will draw this isomorphism out in full for its own concept. Other African pictures will come too, the motor-park loaders of Kejetia for load balancing, a granary for storage, a market's toll gate for the questions a server asks of a request, but the court is the frame.

Now the people you will serve. In **Bonwire**, the kente-weaving village near Kumasi, there is a cooperative I shall call the **Bonwire Kente Weavers' Cooperative** (it is my invention; the village and its cloth are real). It has fourteen member weavers. They sell cloth whose names you will see in the shop's addresses: *adweneasa*, "my skill is exhausted", the cloth in which a weaver has used every pattern she knows; *Oyokoman*; *Sika Futuro*, gold dust; *Fathia Fata Nkrumah*. Their web presence is kept by **Efua Owusu**, a developer in Kumasi, on one Linux server she calls **dwa**, the Twi word for market. The server's public address is `203.0.113.10` (an address reserved for documentation, so nothing in this book points at a real machine). Here is what dwa serves, and what you will build with her across the letters:

```text
bonwire.example, www.bonwire.example  the shop: static files in /srv/bonwire/site
                                       (www redirects to the bare name)
api.bonwire.example                    the orders API: a Go program running as two
                                       copies, on localhost:9001 and localhost:9002,
                                       health check at /healthz
relay.bonwire.example                  a Nostr relay, speaking WebSockets, on localhost:7447
akosua-kente.example and friends       each weaver's own domain, pointed at dwa,
                                       served with certificates fetched on demand
ledger.dwa.internal                    the cooperative's private bookkeeping page on
                                       the office network, with the household's own seal
```

An order, as the orders API speaks it, looks like this: `{"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400}`.

All the domains in this book end in `.example`, a name reserved so that no book example can ever point at somebody's real site. **Where I write `bonwire.example`, write your own domain.** Where I write `203.0.113.10`, write your own server's address.

How should you read? With your hands, at a terminal. You need three things. First, a Caddy binary: on Debian or Ubuntu the official package (Letter 4 gives the exact commands) installs Caddy as a system service; on a Mac, Homebrew's `brew install caddy`; on Windows, Chocolatey's `choco install caddy`. Second, the Go toolchain, if you want to run the small programs in the letters on your own machine. Third, patience with bytes: when a letter shows you a request or a certificate, read it slowly, byte by byte, the way Ritchie would.

Each letter has the same skeleton, so you always know where you are. It asks a question. It shows the bytes or the mechanism. It shows the smallest Go program that does what Caddy does, often twenty lines. It shows where Caddy does it for real, with the path of the file in Caddy's source (the repository is `github.com/caddyserver/caddy`; every path I give is relative to it) so you can open it and read. It draws the court. It gives you a practitioner's secret, the thing people learn only after their first bad night. It states, under the words **To rebuild it in any language**, the one invariant a reimplementation in Rust or C or Python must keep. And then it says "Your turn."

The exercises are the spine of the learning. Each is one Go file that uses only the standard library, and together they build a small Caddy, a program I call *okyeame*: a request-line parser, a module registry, a lifecycle, a reload that keeps its sockets, a route compiler, a Caddyfile lexer, an ACME state machine, a reverse proxy with retries and health checks. Each file stands alone, so you can start anywhere. The reader in which you are reading this book compiles your answer on a Go sandbox in the browser and tells you when your output is exactly right; you do not need Go installed to do them. When a file needs the mini-Caddy types, a `Module`, a `Handler`, a `Route`, it uses the same names and shapes in every letter, and those shapes mirror real Caddy closely. Where real Caddy differs, the letter says so.

One more promise. Every fact I state about Caddy, a default, a flag, a directive, a number, I have checked against Caddy v2.11.9's source code, its documentation, or a running binary, on the day of writing. Every Caddyfile in this book has been passed through `caddy adapt` and `caddy fmt` on that binary. If something here disagrees with your Caddy, check your version with `caddy version`; the program will have moved, and the program is the authority.

Let us go to the gate.

---

## Part I: The Gate

### Letter 1: On the Web Server and the Okyeame

Dear Reader,

Before we speak of Caddy, let us agree on what a web server is, because Caddy is one kind of web server and you cannot understand the kind until you understand the thing.

A web server is a program that waits. It asks the operating system for a numbered door on the machine, a *port*, and says: send me anyone who knocks here. Then it sits, doing nothing at all, until a knock comes. When one comes, it accepts the visitor, reads what the visitor says, decides on an answer, writes the answer back, and either waits for the next words from the same visitor or closes the door. That is the whole of it. Four verbs: **listen, accept, read, answer.** Everything else in this book, the certificates, the modules, the reverse proxy, the configuration API, is an elaboration of one of those four verbs.

Let us see them without any library hiding them. Here is a complete web server in Go, built directly on the operating system's sockets through Go's `net` package. Type it in, run it with `go run main.go`, and point a browser or `curl` at `http://127.0.0.1:8080/cloth/adweneasa`.

```go
package main

import (
	"bufio"
	"fmt"
	"log"
	"net"
)

func main() {
	ln, err := net.Listen("tcp", "127.0.0.1:8080")
	if err != nil {
		log.Fatal(err)
	}
	for {
		conn, err := ln.Accept()
		if err != nil {
			continue
		}
		go func(c net.Conn) {
			defer c.Close()
			line, _ := bufio.NewReader(c).ReadString('\n')
			body := "Akwaaba. You asked: " + line
			fmt.Fprintf(c, "HTTP/1.1 200 OK\r\nContent-Length: %d\r\nConnection: close\r\n\r\n%s", len(body), body)
		}(conn)
	}
}
```

And here is what `curl -si http://127.0.0.1:8080/cloth/adweneasa` printed when I ran it:

```text
HTTP/1.1 200 OK
Content-Length: 51
Connection: close

Akwaaba. You asked: GET /cloth/adweneasa HTTP/1.1
```

Look at each verb in turn.

**Listen.** `net.Listen("tcp", "127.0.0.1:8080")` asks the kernel for a TCP socket bound to address 127.0.0.1, port 8080. Underneath, in C as Ritchie would have written it, this is three system calls: `socket`, `bind` and `listen`. After them, the kernel will accept TCP handshakes on that port on our behalf and keep the finished connections in a queue until we ask for them. If another program already holds the port, `bind` fails and our server dies at once with "address already in use". Remember that error; in Letter 12 we will see how Caddy changes its whole configuration without ever meeting it.

**Accept.** `ln.Accept()` takes one finished connection out of the kernel's queue and gives us a `net.Conn`, a two-way stream of bytes to one visitor. The loop around it is the waiting: accept, hand off, accept again, forever.

**Read.** We read up to the first newline. That line, `GET /cloth/adweneasa HTTP/1.1`, is called the *request line*, and it carries the three things every web request begins with: a method (what the visitor wants to do), a target (what they want it done to) and a version (which dialect of HTTP they speak). A real browser sends more lines after it, the headers, and we ignored them all. That is our first lie, and a server that lies about what it read will be punished for it; Letter 2 is about reading properly.

**Answer.** We write a status line, `HTTP/1.1 200 OK`, two headers, an empty line, and a body. The `\r\n` pairs are not decoration: HTTP/1.1 ends every line with a carriage return and a line feed, two bytes, a habit inherited from teleprinters, and the empty line is how the receiver knows the headers are finished. `Content-Length` tells the receiver how many bytes of body to expect, so it knows when the answer is complete.

Notice the `go` keyword. Each visitor is handled in its own goroutine, Go's cheap thread, so a slow visitor does not block the next one. This is one of the reasons Go is a good language for servers, and one of the reasons Caddy is written in it: a goroutine costs a few kilobytes, so one machine can hold tens of thousands of conversations at once without the program becoming a tangle of callbacks.

Twenty lines, and it is a web server. What, then, does a program like Caddy add? Let me list what our toy lacks, because the list is the table of contents of this book.

It does not read headers, so it cannot tell which website the visitor asked for when one machine serves several (Letter 2). It speaks only plain text on the wire, so anyone between the visitor and dwa, the café's Wi-Fi, a telecom's switch, can read and alter every byte (Letter 3, and all of Part VI). It has one answer, compiled in; to change it you must stop the program, losing every conversation in flight (Letters 5, 6 and 12). It cannot pass a request to another program, such as the cooperative's orders API, and carry the answer back (Part VII). It cannot serve a folder of files safely (Letter 24). It keeps no record of who came and what they were told (Letter 46). And it has no way to be extended except by editing its source (Part II).

The history of web servers is the history of adding those things. The first web server was written by Tim Berners-Lee at CERN in 1990, and it did little more than ours. The NCSA's server followed; when its development stalled, a group of administrators gathered the patches they had been sharing and in 1995 released them as the Apache HTTP Server, which went on to serve most of the web for a decade. Apache grew by modules loaded into the process, and by configuration files of its own grammar. In the 2000s Igor Sysoev wrote nginx to solve a different problem, holding very many idle connections at once with few threads, and it became the standard front door for large sites, configured with another grammar of its own. Both of them assumed that the administrator would obtain a certificate by hand, from a certificate authority, by email and payment, and install it in a file, and renew it by hand a year or two later, or forget to and watch the site break.

Caddy, begun in 2014, starts from a different assumption. Its README claims it was "the first web server to use HTTPS automatically and by default", and that is the heart of its difference: it treats the certificate as something the server fetches and renews itself, through an open protocol, without being asked. Around that heart its second version built three more ideas that the older servers lack: the whole configuration is one JSON document (Law I), it can be replaced while the server runs through an HTTP API on the machine itself, and the program is assembled from small modules with small interfaces (Law II). It is written in Go, compiled into a single binary with, in the README's words, "no external dependencies (not even libc)".

Where it lives: in Caddy, the four verbs are spread over a few files. Listening is in `listeners.go` and, on Unix, `listen_unix.go`, at the top of the repository. Accepting and reading are done by Go's own `net/http` server, which Caddy configures and wraps in `modules/caddyhttp/server.go`; the `Server` type there has a `ServeHTTP` method that every request in this book passes through. Answering is done by the handlers, which Part IV will open one by one.

Now let me draw the court, because it explains why this whole arrangement is shaped the way it is.

At Manhyia, the chief does not sit at the gate. He sits within, with his elders, and the business of the court flows to him through one person: the okyeame. A petitioner arrives. He does not wander in. He is received at an appointed place, the way a connection is accepted on an appointed port. He speaks, and the okyeame listens to the whole of it before acting, the way a server reads a whole request before answering. The okyeame does not answer from his own authority on matters that belong to the chief; he carries the words in, in proper form, and carries the answer out. Yet he is no mere messenger: he decides how the words are to be put, which elder must hear them, whether the petitioner has spoken in a form the court can receive at all. A petition spoken in insult or in gibberish is turned back at the gate, and the inner court never hears it. Our twenty-line server is an okyeame with no inner court: it answers everything itself, in one sentence. Caddy is the full office. It receives at the gate, judges whether the words are well formed, decides which elder must hear them, carries them in through a reverse proxy, carries the answer out, and keeps the petitioner from ever needing to know how many people sit inside or where. This is why the front-door server matters so much: every request from the whole internet passes through one voice, and the quality of that voice decides whether the court is safe.

**The practitioner's secret:** when a site misbehaves, always find out *which program is actually holding the port*. On Linux, `sudo ss -ltnp` lists every listening TCP socket and the program that owns it. Half the mysteries of a first deployment, "my Caddyfile is right but nothing changes", are an old nginx or Apache still holding port 80 or 443, or a second copy of Caddy started by hand while the system service also runs. Two okyeame at one gate is not a court; it is a quarrel.

**To rebuild it in any language:** a web server is a loop around four operations, listen on an address, accept a connection, read a complete request, write a complete response, with each connection handled independently so one slow visitor cannot stall the rest. Whatever language you use, keep those four steps separate and explicit, because every later feature attaches to exactly one of them.

Your turn. Our toy believed whatever the first line said. A real server must refuse a malformed petition at the gate. Write `parseRequestLine`, which splits `GET /cloth/adweneasa HTTP/1.1` into method, target and version, and rejects anything else with a short reason. The rules for this exercise: exactly three parts separated by single spaces; the method is one or more capital letters A to Z; the target starts with `/`; the version is `HTTP/1.0` or `HTTP/1.1` (HTTP/2 and HTTP/3 never send a textual request line, so a line claiming `HTTP/2.0` is a lie). The starting code uses `strings.Fields`, which forgives double spaces, and checks nothing else.

```go-exercise
//! task: Efua's server on dwa must turn back malformed petitions at the gate. Write parseRequestLine: split a request line on single spaces into exactly three parts (else "malformed request line"); the method must be one or more letters A-Z (else "bad method"); the target must start with "/" (else "bad target"); the version must be HTTP/1.0 or HTTP/1.1 (else "bad version"). Check in that order.
//! expect: ok GET /cloth/adweneasa HTTP/1.1
//! expect: 400 bad method
//! expect: 400 bad target
//! expect: 400 bad version
//! expect: 400 malformed request line
//! hint: strings.Split(line, " ") keeps empty parts where there were two spaces, so a double space gives four parts; then test each part in turn.
package main

import (
	"errors"
	"fmt"
	"strings"
)

// parseRequestLine reads the first line of a petition: METHOD TARGET VERSION.
func parseRequestLine(line string) (method, target, version string, err error) {
	parts := strings.Fields(line)
	if len(parts) != 3 {
		return "", "", "", errors.New("malformed request line")
	}
	return parts[0], parts[1], parts[2], nil
}

func main() {
	lines := []string{
		"GET /cloth/adweneasa HTTP/1.1",
		"get /cloth/adweneasa HTTP/1.1",
		"GET cloth/adweneasa HTTP/1.1",
		"GET /cloth/adweneasa HTTP/2.0",
		"GET  /cloth/adweneasa HTTP/1.1",
	}
	for _, l := range lines {
		m, t, v, err := parseRequestLine(l)
		if err != nil {
			fmt.Println("400", err)
			continue
		}
		fmt.Println("ok", m, t, v)
	}
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
	"strings"
)

// parseRequestLine reads the first line of a petition: METHOD TARGET VERSION.
func parseRequestLine(line string) (method, target, version string, err error) {
	parts := strings.Split(line, " ")
	if len(parts) != 3 {
		return "", "", "", errors.New("malformed request line")
	}
	method, target, version = parts[0], parts[1], parts[2]
	if method == "" {
		return "", "", "", errors.New("bad method")
	}
	for _, c := range method {
		if c < 'A' || c > 'Z' {
			return "", "", "", errors.New("bad method")
		}
	}
	if !strings.HasPrefix(target, "/") {
		return "", "", "", errors.New("bad target")
	}
	if version != "HTTP/1.0" && version != "HTTP/1.1" {
		return "", "", "", errors.New("bad version")
	}
	return method, target, version, nil
}

func main() {
	lines := []string{
		"GET /cloth/adweneasa HTTP/1.1",
		"get /cloth/adweneasa HTTP/1.1",
		"GET cloth/adweneasa HTTP/1.1",
		"GET /cloth/adweneasa HTTP/2.0",
		"GET  /cloth/adweneasa HTTP/1.1",
	}
	for _, l := range lines {
		m, t, v, err := parseRequestLine(l)
		if err != nil {
			fmt.Println("400", err)
			continue
		}
		fmt.Println("ok", m, t, v)
	}
}
```

Consider what you have touched in this letter. A kernel that keeps a queue of strangers at a numbered door; a loop that takes them one by one; a line of text with three words in it, the same three words a browser in Accra and a phone in Lagos and a crawler in a data centre all send, because they all agreed on them decades ago without ever meeting. Every web server ever written, from Berners-Lee's first to the one we are about to study, is those four verbs and that one line, made faithful. The court at Manhyia has kept its form for centuries for the same reason: a gate, a voice, a proper form of words. Nobody invented that order from nothing. It is what any gathering of many people around one authority must discover, and the web discovered it again.

---

### Letter 2: On HTTP and the Shape of a Petition

Dear Reader,

In the last letter our server read one line and threw the rest away. Let us now read the whole petition, because the rest is where most of the meaning lives, and because a server that misreads it can be fooled into anything.

Here is a complete HTTP/1.1 request, exactly as a browser sends it to dwa when someone in Takoradi opens the shop's page for the adweneasa cloth. I have shown each line ending as `\r\n` so you can see the bytes:

```text
GET /cloth/adweneasa HTTP/1.1\r\n
Host: bonwire.example\r\n
User-Agent: Mozilla/5.0 (Linux; Android 14)\r\n
Accept: text/html\r\n
Accept-Encoding: gzip, zstd\r\n
Connection: keep-alive\r\n
\r\n
```

It has three parts. The **request line**, which you parsed in Letter 1. The **headers**, one per line, each a name, a colon, and a value; names are case-insensitive, so `host:` and `Host:` mean the same. And an **empty line**, the two bytes `\r\n` alone, which says: the headers are finished. A `GET` has no body. A `POST`, the kind of request the orders API receives when a customer places an order, carries a body after the empty line, and announces its size in a `Content-Length` header, or sends it in pieces with `Transfer-Encoding: chunked`, each piece preceded by its length.

And here is the answer, as Caddy sends it. I ran `caddy respond --listen 127.0.0.1:18081 "Akwaaba from dwa"`, one of Caddy's built-in quick servers, and asked it for the cloth page with `curl -si`. These are the bytes that came back:

```text
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
Server: Caddy
Date: Thu, 10 Dec 2026 20:50:43 GMT
Content-Length: 16

Akwaaba from dwa
```

The same shape: a **status line** with the version, a three-digit status code and a reason phrase; headers; an empty line; the body. Count the body: A-k-w-a-a-b-a, space, f-r-o-m, space, d-w-a. Sixteen bytes. `Content-Length: 16`. Not sixteen letters; sixteen *bytes*. The difference will bite you in this letter's exercise.

Now the most important header of all for a server like Caddy: **`Host`**. In the early web, one IP address meant one website. When addresses grew scarce and servers grew strong, HTTP/1.1 made `Host` mandatory, so that a single machine at a single address could serve many sites, and pick the right one by reading the name the visitor typed. This is called *virtual hosting*. dwa has one address, `203.0.113.10`, and four names point at it in the Domain Name System: `bonwire.example`, `www.bonwire.example`, `api.bonwire.example`, `relay.bonwire.example`. When a request arrives, the TCP connection says nothing about which name the visitor used; it only knows the address. The `Host` header says which. A server that serves several sites must therefore read `Host` before it does anything else, and it must read it carefully: the value may carry a port (`bonwire.example:443`), and the name is case-insensitive (`Bonwire.Example` is the same site). Caddy does all of this for you; every site block in a Caddyfile turns into a route guarded by a host check, as you will see in Letter 5.

The **status codes** are a small language of their own, sorted by their first digit:

```text
1xx  informational   "wait, more is coming"           101 Switching Protocols (WebSockets)
2xx  success         "here is what you asked for"     200 OK, 204 No Content
3xx  redirection     "ask over there instead"         301, 302, 308; Location header says where
4xx  client error    "your petition is at fault"      400 Bad Request, 404 Not Found,
                                                      421 Misdirected Request, 431 headers too large
5xx  server error    "the court is at fault"          500, 502 Bad Gateway, 503, 504
```

Learn the difference between 4xx and 5xx with your whole body. A 4xx says the petitioner spoke wrongly; a 5xx says the court failed. When Caddy, acting as a reverse proxy, cannot reach the orders API at all, it answers 502 Bad Gateway: *I am well; the elder behind me did not answer.* That one code will save you hours of looking in the wrong place.

The redirect codes matter to us now. `301 Moved Permanently` and `308 Permanent Redirect` both say "this has moved for good"; the difference is that 308 forbids the client from changing a `POST` into a `GET` when it follows the redirect, while 301, for historical reasons, permits it. Caddy uses 308 for its own automatic redirect from `http://` to `https://`. Its `redir` directive, which you will write in Letter 5, sends 302 (temporary) unless you say `permanent`, which gives 301. These are three different numbers for three different situations, and the Caddy documentation is careful about them; so must we be.

Two limits Caddy enforces on the shape of a petition, because the internet sends malformed and malicious ones all day. Since v2.11.6 a request's headers may total at most 16 KiB; anything larger gets **431 Request Header Fields Too Large**. And header *names* containing an underscore or a dot are dropped before any handler sees them (underscores since 2.11.4, dots since 2.11.6), because some programs behind a proxy treat `X_Forwarded_For` as if it were `X-Forwarded-For`, and an attacker could use the confusion to forge a header the proxy thought it controlled. If one of your own programs truly needs such a header, the server options `expected_underscore_headers` and `expected_dot_headers` let it through by name.

Now **keep-alive**. Opening a TCP connection costs a round trip across the network, and opening a TLS connection on top of it costs more. So HTTP/1.1 keeps the connection open after a response by default; the browser may send its next request on the same connection, and the next. Our Letter 1 server sent `Connection: close` to say "this conversation is over". Caddy keeps idle connections open, and closes one that has said nothing for five minutes, its default `idle_timeout`. In HTTP/1.1, requests on one connection are answered strictly one after another, so a page with forty images either waits in line or opens several connections side by side.

That limit is why there are three versions of HTTP in use, and Caddy speaks all three. Here they are, one paragraph each.

**HTTP/1.1** is the text protocol you have been reading: lines, colons, `\r\n`. Your eyes can read it at a glance, and code gets it wrong in a hundred ways. One request at a time per connection.

**HTTP/2** keeps the meaning of HTTP, the methods, headers, status codes, but changes the bytes. Messages are cut into binary *frames*, each labelled with a stream number, so many requests and responses can be interleaved on one connection at once; headers are compressed against a table of ones already sent. Browsers speak HTTP/2 only over TLS, and so does Caddy by default (the cleartext variant, `h2c`, exists for special cases). This is why our `caddy respond` experiment above logged a warning: "HTTP/2 skipped because it requires TLS".

**HTTP/3** keeps the meaning again but leaves TCP altogether. It runs over QUIC, a transport built on UDP, with encryption built in, so that a lost packet on one stream does not stall the others, and so that a phone moving from Wi-Fi to mobile data can keep its connection. Caddy has served HTTP/3 by default since v2.6; its default `protocols` list is `h1 h2 h3`. It needs one thing from you: UDP port 443 must be open in your firewall, as well as TCP port 443. If it is closed, browsers quietly fall back to HTTP/2, and nothing breaks, but nothing is fast either.

All three versions carry the same petition. That is the sense in which HTTP is a *semantics*, a meaning, and its versions are *encodings* of the meaning. Caddy's handlers, which you will write in Part IV, see only the meaning: a method, a target, a `Host`, headers, a body. Which encoding brought it is a question for the gate, not for the inner court.

Here is the smallest Go program that does what this letter describes: read a whole request with the standard library, and dispatch on `Host`.

```go
package main

import (
	"fmt"
	"log"
	"net"
	"net/http"
	"strings"
)

func main() {
	sites := map[string]string{
		"bonwire.example":     "the shop",
		"api.bonwire.example": "the orders API",
	}
	h := func(w http.ResponseWriter, r *http.Request) {
		host := r.Host
		if h, _, err := net.SplitHostPort(host); err == nil {
			host = h
		}
		site, ok := sites[strings.ToLower(host)]
		if !ok {
			http.Error(w, "no such site", http.StatusNotFound)
			return
		}
		fmt.Fprintf(w, "%s answers %s %s\n", site, r.Method, r.URL.Path)
	}
	log.Fatal(http.ListenAndServe("127.0.0.1:8080", http.HandlerFunc(h)))
}
```

Try it with `curl -H 'Host: BONWIRE.example:8080' http://127.0.0.1:8080/cloth/oyokoman`. Go's `net/http` has read the request line, the headers and the body, enforced its own limits, and given us an `*http.Request` with `Host` already extracted. Caddy is built on exactly this package: it does not parse HTTP/1.1 by hand. It configures Go's server, adds an HTTP/3 server beside it, and puts its own handler on top.

Where it lives: `modules/caddyhttp/server.go` holds Caddy's `Server` type, whose fields you will meet in Letter 18: `listen`, `protocols`, `max_header_bytes`, the timeouts. Its `ServeHTTP` method is where a request decoded by Go's server first touches Caddy's code. The defaults for the timeouts and the header limit are set in `modules/caddyhttp/app.go`.

Now the court. A petition at Manhyia has a shape, and the shape is not decoration. The petitioner first names himself and his house, the way a request first names its method and target. Then come the particulars, who is concerned, what is sought, on whose behalf, each spoken in its accepted formula, the way headers each carry a name and a value. Then the petitioner falls silent, and the silence itself is meaningful: it tells the okyeame that the petition is complete and he may now carry it in. That silence is the empty line. Most important of all, the petitioner says *to whom* the petition is addressed, for a great court has many stools within it, the chief's, the queen mother's, the stools of the divisional chiefs, and one okyeame may stand at a gate through which petitions to several of them pass. The `Host` header is that address. And the answer comes back in its own fixed shape: first the judgment in a word, granted, refused, go elsewhere, the matter is beyond us today, which is the status code; then its particulars; then the substance. The okyeame's skill is to receive petitions spoken in many manners, quickly or slowly, plainly or in the newer forms, and to carry the same meaning in each, the way Caddy carries one petition whether it came by HTTP/1.1, HTTP/2 or HTTP/3.

**The practitioner's secret:** when something is wrong, look at the raw exchange before you look at your configuration. `curl -v https://bonwire.example/` prints the request lines prefixed with `>` and the response lines with `<`. Nine times in ten, the answer is written there: the status code you did not expect, a `Location` header pointing somewhere strange, a `Host` that is not the one you thought. Kernighan's rule applies with special force to network programs: print the data.

**To rebuild it in any language:** read the whole head of a request (request line, headers, empty line) before acting; treat header names and the host as case-insensitive, strip any port from `Host` before comparing names, enforce a limit on header size, and compute `Content-Length` in bytes of the encoded body, never in characters. Keep the meaning of a request separate from the version of HTTP that carried it.

Your turn. Efua's shop prices are in cedis, and the cedi sign `₵` is three bytes in UTF-8. Write `siteFor`, which picks a site by `Host` (lowercase, port removed), and `response`, which writes a complete HTTP/1.1 response with a correct `Content-Length`. The starting code compares hosts as they come, and counts characters instead of bytes.

```go-exercise
//! task: Write siteFor so "Bonwire.Example:443" finds the Bonwire shop: strip a port with net.SplitHostPort when there is one, then compare in lowercase. Fix response so Content-Length counts the bytes of the body, not its runes: the cedi sign ₵ is three bytes in UTF-8. An unknown host gets 404 "no site for <host>".
//! expect: "HTTP/1.1 200 OK\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: 37\r\n\r\nBonwire shop /cloth/adweneasa ₵2400"
//! expect: "HTTP/1.1 200 OK\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: 36\r\n\r\nBonwire shop /cloth/oyokoman ₵1800"
//! expect: "HTTP/1.1 404 Not Found\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: 24\r\n\r\nno site for evil.example"
//! hint: len(s) in Go is already the number of bytes; utf8.RuneCountInString counts characters.
package main

import (
	"fmt"
	"unicode/utf8"
)

var sites = map[string]string{
	"bonwire.example":     "Bonwire shop",
	"api.bonwire.example": "Bonwire orders",
}

var prices = map[string]string{
	"/cloth/adweneasa": "₵2400",
	"/cloth/oyokoman":  "₵1800",
}

// siteFor finds the site a Host header names.
func siteFor(host string) (string, bool) {
	name, ok := sites[host]
	return name, ok
}

// response writes a whole HTTP/1.1 response.
func response(status int, reason, body string) string {
	return fmt.Sprintf("HTTP/1.1 %d %s\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: %d\r\n\r\n%s",
		status, reason, utf8.RuneCountInString(body), body)
}

func answer(host, path string) string {
	name, ok := siteFor(host)
	if !ok {
		return response(404, "Not Found", "no site for "+host)
	}
	return response(200, "OK", name+" "+path+" "+prices[path])
}

func main() {
	fmt.Printf("%q\n", answer("Bonwire.Example:443", "/cloth/adweneasa"))
	fmt.Printf("%q\n", answer("bonwire.example", "/cloth/oyokoman"))
	fmt.Printf("%q\n", answer("evil.example", "/"))
}
```

```go-solution
package main

import (
	"fmt"
	"net"
	"strings"
)

var sites = map[string]string{
	"bonwire.example":     "Bonwire shop",
	"api.bonwire.example": "Bonwire orders",
}

var prices = map[string]string{
	"/cloth/adweneasa": "₵2400",
	"/cloth/oyokoman":  "₵1800",
}

// siteFor finds the site a Host header names: case does not matter, and a port is not part of the name.
func siteFor(host string) (string, bool) {
	if h, _, err := net.SplitHostPort(host); err == nil {
		host = h
	}
	name, ok := sites[strings.ToLower(host)]
	return name, ok
}

// response writes a whole HTTP/1.1 response; Content-Length counts bytes.
func response(status int, reason, body string) string {
	return fmt.Sprintf("HTTP/1.1 %d %s\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: %d\r\n\r\n%s",
		status, reason, len(body), body)
}

func answer(host, path string) string {
	name, ok := siteFor(host)
	if !ok {
		return response(404, "Not Found", "no site for "+host)
	}
	return response(200, "OK", name+" "+path+" "+prices[path])
}

func main() {
	fmt.Printf("%q\n", answer("Bonwire.Example:443", "/cloth/adweneasa"))
	fmt.Printf("%q\n", answer("bonwire.example", "/cloth/oyokoman"))
	fmt.Printf("%q\n", answer("evil.example", "/"))
}
```

Think of how much agreement is folded into that petition of seven lines. A browser written in California, a server written by a student in Utah and kept today by people on several continents, a phone in Takoradi, a machine in Kumasi: none of them consulted the others, and all of them know that a blank line ends the headers and that 404 means "not here". HTTP was not handed down from heaven, but its shape was found more than invented; a petition to a busy authority must name its addressee, state its particulars, mark its end, and receive a judgment in a word. Every court that ever stood had to find that shape, and the web found it again, in bytes.

---

### Letter 3: On TLS and the Linguist's Staff

Dear Reader,

Everything we have sent so far has travelled as plain text. That means every machine between the weaver's customer in Takoradi and dwa in Kumasi, the café's router, the mobile operator's equipment, any switch along the way, can read every byte, and, worse, can change them. It could alter the price of the adweneasa cloth in the page. It could insert a script that steals the customer's card number. It could pretend to *be* dwa, and receive the order itself. Today's browsers mark a plain `http://` page "Not secure", and they refuse many of their newer features to pages served without encryption. This letter is about the protocol that closes that hole, TLS, and about the object at its centre, the certificate, which I promised you is the okyeame's staff.

TLS must solve two problems at once: **secrecy** (no one between can read) and **authenticity** (the server is truly `bonwire.example`, not an impostor). Secrecy alone is not enough. If you whisper your secret perfectly to the wrong person, you have been perfectly betrayed.

Secrecy comes from key exchange. At the start of the connection, client and server each pick a random secret number, exchange public values derived from them, and each combine the other's public value with its own secret to arrive at the same shared key, which an eavesdropper who saw only the public values cannot compute. This is the Diffie-Hellman idea, and in TLS 1.3 it happens in the very first message each side sends. (Since v2.10 Caddy also offers, by default, a hybrid exchange called `x25519mlkem768` that mixes the classic elliptic-curve method with a newer one designed to resist future quantum computers.)

Authenticity comes from signatures and certificates, and here we must be exact.

A **key pair** is two numbers bound by mathematics: a private key, kept secret, and a public key, shown to everyone. With the private key you can make a *signature* over any bytes; with the public key anyone can check that signature, but nobody can make one. So if dwa signs the handshake with its private key, the customer's browser can check the signature with dwa's public key, and know that the other end holds the private key.

But how does the browser know which public key belongs to `bonwire.example`? Anyone can make a key pair and claim any name. This is what a **certificate** is for. A certificate is a small document that says, in effect: "The public key *K* belongs to the names `bonwire.example` and `www.bonwire.example`, from this date to that date," and it is signed by a **certificate authority**, a CA. The browser does not trust dwa; it trusts the CA, and the CA's signature vouches for dwa.

And how does the browser know the CA's public key? It ships with a list. Every operating system and browser carries a **trust store**, a few hundred root certificates of CAs that have passed audits. A root signs an intermediate certificate; the intermediate signs the server's certificate, the *leaf*; the server sends leaf and intermediate together, a **chain**, and the browser walks the chain up to a root it already holds:

```text
   trust store on the phone            sent by dwa in the handshake
  +----------------------+        +-------------------------+   +--------------------------+
  | root CA certificate  | signs  | intermediate certificate | signs| leaf: bonwire.example,    |
  | (self-signed, held   |------->| (issuer: the root)       |----->| www.bonwire.example;     |
  |  in advance)         |        +-------------------------+   | public key K; valid until |
  +----------------------+                                      +--------------------------+
```

The browser checks, for every link: the signature is valid; the dates include now; the certificate is allowed to do what it is doing (an intermediate may sign certificates, a leaf may not). For the leaf it checks one more thing, the most important: **the name the user typed is among the names in the certificate.** A perfectly valid certificate for `akosua-kente.example` is worthless for `bonwire.example`.

There is a puzzle hidden here. One server, dwa, holds several certificates, one per name or group of names. When a connection arrives, the encrypted session has not started yet, so the server cannot read the `Host` header to know which certificate to show. The answer is **SNI**, Server Name Indication: in its very first message, the ClientHello, the client names the host it wants, in the clear. The server reads that name and chooses the certificate. (Caddy since v2.10 also supports Encrypted ClientHello, which hides even this name, given a DNS provider to publish the needed records; that is a matter for later letters.)

Put together, a TLS 1.3 handshake looks like this:

```text
customer's phone                                          dwa (Caddy)
     |  ClientHello: SNI=bonwire.example, ALPN=[h2, http/1.1],   |
     |               key share, supported ciphers                |
     |---------------------------------------------------------->|
     |                       ServerHello: key share, cipher      |  (keys now shared;
     |              { Certificate: leaf + intermediate }         |   everything in braces
     |              { CertificateVerify: signature by key K }    |   is encrypted)
     |              { Finished }                                 |
     |<----------------------------------------------------------|
     |  checks chain to a trusted root, name in leaf,            |
     |  signature by K over the handshake                        |
     |  { Finished }                                             |
     |---------------------------------------------------------->|
     |  { GET /cloth/adweneasa HTTP/2 ... }                      |
```

Notice ALPN, Application-Layer Protocol Negotiation: the client lists the HTTP versions it speaks, and the server picks one inside the handshake. This is how HTTP/2 is chosen without an extra round trip.

Certificates do not last. Let's Encrypt, the free CA that Caddy uses by default, issues certificates valid for 90 days today, and it has announced that its default will fall to 64 days on 10 February 2027 and to 45 days on 16 February 2028. Short lives limit the damage of a stolen key, and they force automation: no one renews forty-five-day certificates by hand for long. This is the ground Caddy was built for, and Part VI is devoted to it.

Let me show you all of this with Go's standard library, which has a complete TLS implementation and certificate tools. This program makes a key pair, makes a certificate for `bonwire.example` signed by its own key (a *self-signed* certificate, which is its own little root), serves it over TLS on the loopback address, and shakes hands with it:

```go
staff, leaf := makeStaff("bonwire.example") // key pair + self-signed certificate
srv := httptest.NewUnstartedServer(handler)
srv.TLS = &tls.Config{Certificates: []tls.Certificate{staff}}
srv.StartTLS()

trust := x509.NewCertPool() // our private trust store...
trust.AddCert(leaf)          // ...holding exactly one root: our own certificate
conn, err := tls.Dial("tcp", srv.Listener.Addr().String(),
	&tls.Config{RootCAs: trust, ServerName: "bonwire.example"})
```

The `ServerName` field does two jobs: it is sent as SNI, and it is the name the client checks against the certificate. The full program is this letter's exercise, so I will not give it away here.

How does Caddy really do it? Go's `crypto/tls` does the handshake. Caddy's contribution is to decide, for each handshake, *which* certificate to present, and to make sure that certificate exists, is valid, and is renewed in time. It does that through a library by the same author, **certmagic**, which keeps an in-memory cache of certificates and gives Go's TLS server a `GetCertificate` function that looks up the SNI name in the cache. When you write a site address like `bonwire.example` in a Caddyfile, Caddy obtains a certificate for it from Let's Encrypt, stores it on disk, loads it into the cache, and presents it to every phone that asks for that name. When the name is not a public one, `localhost`, an IP address, or a name ending in `.internal` like the cooperative's `ledger.dwa.internal`, no public CA will vouch for it, so Caddy signs a certificate with its own local CA instead, which is trusted only by machines you tell to trust it.

Where it lives: the TLS app is in `modules/caddytls/`; the policy of which CA issues what, including the default issuers, is in `modules/caddytls/automation.go`. The certificate cache and the `GetCertificate` logic are in the certmagic repository (`github.com/caddyserver/certmagic`), in `certificates.go` and its neighbours. The local CA is in `modules/caddypki/ca.go`.

Now the staff. When the okyeame stands before a gathering, he holds the akyeamepoma, and everyone knows by it whose voice he carries. The staff is not his own invention: it was granted by the authority of the stool, and its gold-leafed finial bears a carving, a proverb, that belongs to that house. A stranger who wishes to be heard as the chief's voice must show the chief's staff, and a staff of another house, however fine, does not make him the voice of this one. Map it piece by piece. The certificate is the staff, carried in the hand and shown at the start of every audience, the way the certificate is shown in every handshake. The names in the certificate are the carving on the finial, the mark that says *which* house; a valid staff of the wrong house is refused, the way a valid certificate for the wrong name is refused. The private key is the okyeame's own person: the staff in a thief's hand is a stolen object, but only the true okyeame can speak the words that the signature proves. The CA is the stool authority that grants staffs, and the trust store is the common knowledge of the people: they know which authorities may grant staffs, because they have known it since before this okyeame was born. A self-signed certificate is a staff the okyeame carved himself; inside his own household, where everyone knows him, it may serve, and that is exactly the place of Caddy's local CA, the household's own seal. And a staff loses its force: the grant is for a season, and must be re-presented before the season ends.

**The practitioner's secret:** when a browser complains about a certificate, ask it what it was shown, not what you think you installed. `openssl s_client -connect 203.0.113.10:443 -servername bonwire.example -showcerts` prints the chain the server sent for that SNI name; change `-servername` and you may see a different certificate. Many "Caddy's certificate is wrong" reports are another machine answering on port 443, or a client that sent no SNI at all, so the server could not know which staff to show.

**To rebuild it in any language:** never write your own cryptography; use the platform's TLS library. Your server's job is to choose the certificate by the SNI name in the ClientHello, to send leaf plus intermediates as one chain, and to keep every certificate valid and renewed before expiry. A client's job is to verify the chain to a trusted root, the dates, and that the requested name is in the leaf. Skipping verification is not a shortcut; it removes the reason for TLS.

Your turn. The starting code makes a correct certificate and server, but its client sets `InsecureSkipVerify: true`, the most dangerous line in all of TLS: it accepts any staff from anyone, so a handshake asking for `akosua-kente.example` "succeeds" too. Fix `handshake` so it verifies properly against the trust pool you are given and the name you ask for.

```go-exercise
//! task: Efua made a self-signed staff for bonwire.example and served it over TLS on loopback. Fix handshake so the client trusts only the given pool and checks the requested name: use RootCAs and ServerName and remove InsecureSkipVerify. Asking for bonwire.example must succeed; asking for akosua-kente.example must fail (wrong carving); a client with an empty trust store must fail too.
//! expect: bonwire.example true
//! expect: akosua-kente.example false
//! expect: stranger trusts it: false
//! hint: tls.Config{RootCAs: trust, ServerName: serverName} verifies the chain and the name; tls.Dial returns an error when either check fails.
package main

import (
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"fmt"
	"io"
	"log"
	"math/big"
	"net/http"
	"net/http/httptest"
	"time"
)

// makeStaff makes a self-signed certificate for one name: the staff and the key that carries it.
func makeStaff(name string) (tls.Certificate, *x509.Certificate) {
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		panic(err)
	}
	tmpl := &x509.Certificate{
		SerialNumber:          big.NewInt(42),
		Subject:               pkix.Name{CommonName: name},
		DNSNames:              []string{name},
		NotBefore:             time.Now().Add(-time.Hour),
		NotAfter:              time.Now().Add(24 * time.Hour),
		KeyUsage:              x509.KeyUsageDigitalSignature | x509.KeyUsageCertSign,
		ExtKeyUsage:           []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth},
		BasicConstraintsValid: true,
		IsCA:                  true,
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	if err != nil {
		panic(err)
	}
	leaf, err := x509.ParseCertificate(der)
	if err != nil {
		panic(err)
	}
	return tls.Certificate{Certificate: [][]byte{der}, PrivateKey: key, Leaf: leaf}, leaf
}

// handshake dials the server and asks for serverName; true if the client accepts what it is shown.
func handshake(addr string, trust *x509.CertPool, serverName string) bool {
	conn, err := tls.Dial("tcp", addr, &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		return false
	}
	conn.Close()
	return true
}

func main() {
	staff, leaf := makeStaff("bonwire.example")
	srv := httptest.NewUnstartedServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {}))
	srv.Config.ErrorLog = log.New(io.Discard, "", 0)
	srv.TLS = &tls.Config{Certificates: []tls.Certificate{staff}}
	srv.StartTLS()
	defer srv.Close()

	trust := x509.NewCertPool()
	trust.AddCert(leaf)
	addr := srv.Listener.Addr().String()
	for _, name := range []string{"bonwire.example", "akosua-kente.example"} {
		fmt.Println(name, handshake(addr, trust, name))
	}
	fmt.Println("stranger trusts it:", handshake(addr, x509.NewCertPool(), "bonwire.example"))
}
```

```go-solution
package main

import (
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"fmt"
	"io"
	"log"
	"math/big"
	"net/http"
	"net/http/httptest"
	"time"
)

// makeStaff makes a self-signed certificate for one name: the staff and the key that carries it.
func makeStaff(name string) (tls.Certificate, *x509.Certificate) {
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		panic(err)
	}
	tmpl := &x509.Certificate{
		SerialNumber:          big.NewInt(42),
		Subject:               pkix.Name{CommonName: name},
		DNSNames:              []string{name},
		NotBefore:             time.Now().Add(-time.Hour),
		NotAfter:              time.Now().Add(24 * time.Hour),
		KeyUsage:              x509.KeyUsageDigitalSignature | x509.KeyUsageCertSign,
		ExtKeyUsage:           []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth},
		BasicConstraintsValid: true,
		IsCA:                  true,
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	if err != nil {
		panic(err)
	}
	leaf, err := x509.ParseCertificate(der)
	if err != nil {
		panic(err)
	}
	return tls.Certificate{Certificate: [][]byte{der}, PrivateKey: key, Leaf: leaf}, leaf
}

// handshake dials the server and asks for serverName; true only if the chain reaches
// a root in trust and the certificate carries serverName.
func handshake(addr string, trust *x509.CertPool, serverName string) bool {
	conn, err := tls.Dial("tcp", addr, &tls.Config{RootCAs: trust, ServerName: serverName})
	if err != nil {
		return false
	}
	conn.Close()
	return true
}

func main() {
	staff, leaf := makeStaff("bonwire.example")
	srv := httptest.NewUnstartedServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {}))
	srv.Config.ErrorLog = log.New(io.Discard, "", 0)
	srv.TLS = &tls.Config{Certificates: []tls.Certificate{staff}}
	srv.StartTLS()
	defer srv.Close()

	trust := x509.NewCertPool()
	trust.AddCert(leaf)
	addr := srv.Listener.Addr().String()
	for _, name := range []string{"bonwire.example", "akosua-kente.example"} {
		fmt.Println(name, handshake(addr, trust, name))
	}
	fmt.Println("stranger trusts it:", handshake(addr, x509.NewCertPool(), "bonwire.example"))
}
```

Stand back and look at what a handshake achieves. Two machines that have never met, on a network full of strangers, agree on a secret no listener can learn, and one of them proves its name through a chain of signatures that ends in a list of authorities the other has carried since it left the factory. It takes about one round trip across the ocean and a few thousand bytes. Underneath it lie numbers: points on a curve, a prime field, the plain fact that some operations are quick one way and practically impossible to reverse. Nobody made those facts true; mathematicians found them, as Euler found the properties of primes long before any machine needed them. The staff the okyeame carries is gold leaf over carved wood; ours is a signature over a few hundred bytes. Both work for the same reason: a people agreed on whom to trust, and a thing was made that only the trusted could make.

---

### Letter 4: On Caddy and the Single Binary

Dear Reader,

We have built a toy server, read a petition properly, and held a certificate in our hands. Now let me introduce the program itself: where it came from, what it is made of, how to get it onto dwa, and the four commands with which you can make it do real work before you have written a single line of configuration.

Caddy was begun in 2014 by Matthew Holt, who was then studying computer science at Brigham Young University in Utah. The README explains the name: the software "helps with the tedious, mundane tasks of serving the Web" and is "a single place for multiple things to be organized together", which is what a caddy is, a box that keeps small things in order, or a person who carries a golfer's clubs. The first public release, v0.5.0, came on 28 April 2015, and v1.0.0 on 24 April 2019. Note the name exactly: it is "Caddy", not "Caddy Server" or "CaddyServer", and it is a registered trademark of Stack Holdings GmbH. The project today, in the README's words, is "a project of ZeroSSL, an HID Global company", and the README advises companies that use it to buy a support contract through Ardan Labs. It is licensed under Apache 2.0, a permissive licence: you may use it, change it and ship it inside your own products, provided you keep the notices.

Then came the decision that makes this book possible. Caddy 2 was not an upgrade of Caddy 1; it was a **complete rewrite**, released as v2.0.0 on 4 May 2020. The rewrite introduced the four things that the rest of these letters explain: a native configuration in JSON, an administrative REST API through which that configuration can be read and replaced while the server runs, a module system through which every part of the server is a replaceable piece, and *config adapters* that turn friendlier formats, above all the Caddyfile, into that JSON. A Caddyfile written for version 1 does not work unchanged in version 2. The Go module path says so in its last two characters: `github.com/caddyserver/caddy/v2`.

The line has moved quickly since. v2.6 in September 2022 turned HTTP/3 on by default. v2.8 in May 2024 added ACME Renewal Information. v2.10 in April 2025 added Encrypted ClientHello and post-quantum key exchange. The 2.11 line began with v2.11.1 on 23 February 2026 (v2.11.0 was never published as a release, because a breakage in the build system interrupted it) and has reached v2.11.9, published on 5 November 2026, the version this book was checked against. Building it from source needs Go 1.26 or later; since v2.10 the project supports only the latest minor version of Go.

Why Go? Look back at Letter 1. A server spends its life waiting on thousands of sockets at once; Go's goroutines make each waiting conversation cheap and each one readable as straight-line code. Go's standard library has a production-grade HTTP server and a complete TLS implementation, both of which Caddy uses rather than reinventing. And Go compiles to a single executable file. The README puts it plainly: Caddy "runs anywhere with no external dependencies (not even libc)". There is no interpreter to install, no shared library to match, no runtime to keep updated beside it. You copy one file onto a machine and it runs. For a cooperative with one server and one developer, that is not a convenience; it is the difference between a system Efua can keep alive alone and one she cannot.

Here is how Efua installs it on dwa, which runs Debian. These are the commands from Caddy's installation page for stable releases:

```bash
sudo apt install --yes debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo chmod o+r /usr/share/keyrings/caddy-stable-archive-keyring.gpg
sudo chmod o+r /etc/apt/sources.list.d/caddy-stable.list
sudo apt update
sudo apt install caddy
```

The package does more than drop a file in `/usr/bin`. It creates a system user named `caddy`, installs a systemd service named `caddy` that runs `caddy run --environ --config /etc/caddy/Caddyfile` as that user, and starts it. It also installs a second, optional unit, `caddy-api`, for people who configure Caddy only through its API; it is not enabled, and you should never enable both. On a Mac, `brew install caddy` gets you the binary; on Windows, `choco install caddy`; in containers, the official image is `caddy`. Letter 47 treats the service, its directories and its permissions in full. For now, check what you have:

```bash
$ caddy version
v2.11.9 h1:bhZtcRKQOq0fuLvEgCdPYvUxXyGn9kzjG4lh2332DTE=
```

That second field is a checksum of the module that was built, so you can tell two builds of the same version apart.

Now let me show you that the binary is a whole toolbox before it is a server. Its commands, as registered in v2.11.9, fall into families: `run`, `start`, `stop` and `reload` control the process; `adapt`, `validate` and `fmt` work on configuration; `version`, `list-modules`, `build-info` and `environ` tell you about the binary; `storage` exports and imports the data directory; `trust` and `untrust` manage the local CA in your system's trust store; `hash-password` makes password hashes for basic authentication; and three commands are complete little servers in one line. Let us use those three, because they show the shape of everything else.

**`caddy file-server`** serves a folder:

```bash
caddy file-server --root /srv/bonwire/site --listen :8080 --browse
```

Open `http://203.0.113.10:8080/` and the shop's files appear; `--browse` adds a directory listing where there is no `index.html`. Add `--domain bonwire.example` instead of `--listen`, on a server where that name points at the machine, and Caddy will obtain a certificate for it and serve the folder over HTTPS. One line.

**`caddy respond`** answers every request with a fixed status and body:

```bash
caddy respond --listen 127.0.0.1:18081 "Akwaaba from dwa"
caddy respond --listen 127.0.0.1:18082 404
```

The final argument is read the way the command's help describes: if it is a three-digit number it is a status code, otherwise it is the body. The first line answers `200` with the greeting, which you saw on the wire in Letter 2; the second answers `404` with an empty body. It is the quickest stand-in for a program that is not written yet.

**`caddy reverse-proxy`** passes every request to another server and carries the answer back:

```bash
caddy reverse-proxy --from :8080 --to localhost:9001
```

I ran exactly this shape on a test machine, with a `caddy respond` standing in for the orders API, and asked for `/orders`. The answer came back from the backend through Caddy carrying a header the backend never wrote, `Via: 1.1 Caddy`, which Caddy adds on every proxied response since v2.10 so that a chain of proxies can be traced. Because `--from :8080` named a port and no hostname, Caddy logged "automatic HTTPS is completely disabled for server": with no name, there is nothing to get a certificate for. Give it `--from bonwire.example` and it will fetch one.

These one-liners are not a separate program bolted onto Caddy. Each builds, in memory, a JSON configuration of exactly the kind you will write by hand in Letter 6, and loads it. `caddy file-server` builds a server with a `file_server` handler; `caddy respond` builds one with a `static_response` handler; `caddy reverse-proxy` builds one with a `reverse_proxy` handler. The commands are written in the same modules as the handlers they configure. Law I already shows its face: whatever door you come in by, you arrive at the same JSON.

Two more commands you should know on the first day. `caddy list-modules` prints every module compiled into your binary; the standard build of v2.11.9 reports "Standard modules: 136", and Part II is about what those are. And `caddy environ` prints the directories Caddy will use for its data and configuration, its version, and **every environment variable of the process**. Read that last phrase twice. If the process's environment carries a database password or an API key, `caddy environ` prints it. Never paste its output into a chat or a public issue without reading it first.

Let us now build the smallest piece of Caddy itself, the handler behind `caddy respond`. In real Caddy, every HTTP handler implements an interface defined in `modules/caddyhttp/caddyhttp.go`:

```go
type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
```

Compare it with Go's own `http.Handler`, whose `ServeHTTP` returns nothing. Caddy's returns an `error`. That one word is a design decision with consequences across the whole server. In Go's standard library, a handler that fails must write the error response itself, and whoever called it cannot know it failed. In Caddy, a handler that fails returns the error, and the server decides what to do with it: log it, map it to a status code, hand it to an error route the administrator wrote (Letter 26). Pike's proverb is "Errors are values", and Caddy takes it literally: an error is something to be passed back up the chain and handled by the one who knows what to do, not something to be swallowed where it occurs.

The respond handler is the simplest possible `Handler`:

```go
type Respond struct {
	Status int
	Body   string
}

func (h Respond) ServeHTTP(w http.ResponseWriter, r *http.Request) error {
	status := h.Status
	if status == 0 {
		status = http.StatusOK
	}
	w.WriteHeader(status)
	_, err := w.Write([]byte(h.Body))
	return err
}
```

Make the zero value useful, says another of Pike's proverbs, and here it is: a `Respond{}` with nothing set answers 200 with an empty body, a sensible thing. Notice also how we test it: not with a network at all, but with `httptest.NewRecorder()`, a `ResponseWriter` that records what was written into memory. A handler is a function from a request to writes on a writer; to test it you need neither a socket nor a port.

Where it lives: the commands are registered in `cmd/commands.go` (and the `file-server`, `respond` and `reverse-proxy` commands are registered by the modules they configure). The handler interfaces are in `modules/caddyhttp/caddyhttp.go`. The real respond handler is the module `http.handlers.static_response`; the Caddyfile calls it `respond`. The program's entry point, if you build your own Caddy, is three lines that call `caddycmd.Main()` from the package `github.com/caddyserver/caddy/v2/cmd`; Letter 48 builds one.

Now the court. The okyeame's office is not a building or a set of instruments; it is a single person who carries the whole tradition in himself. He does not need to send to the next town for a book of proverbs before he can speak, nor wait for a scribe to arrive before an audience can begin. Wherever the chief sits in state, the okyeame stands ready, complete, with his staff in his hand. That is the single binary. Everything Caddy needs to serve the web, the HTTP server, the TLS machinery, the certificate client, the configuration engine, the API, the toolbox of commands, is inside the one file, as the whole art of court speech is inside the one linguist. And like a seasoned okyeame who can be sent, at short notice, to do a single small thing, to deliver one message at a funeral, to announce one decision at the market, Caddy's one-line commands let the whole office be sent to do one small task: serve this folder, give this answer, carry petitions to that door. The person is the same; the errand is small.

**The practitioner's secret:** install Caddy from the package for your system, not by copying a binary into place, and let the package's service run it. The package gives you the `caddy` user, the systemd unit with the right capabilities to bind ports 80 and 443 without running as root, the right home directory for certificates, and upgrades through `apt`. The command `caddy upgrade` exists, but it is experimental, replaces the binary on disk from Caddy's own build server, and does not restart anything; on a package install, use the package manager instead.

**To rebuild it in any language:** make the handler a function from (request, response writer) to an error, so failures travel back up to a caller who can decide; make the zero value of every handler do something sensible; and test handlers against an in-memory response recorder, not a network. Ship the result as one self-contained executable if your language allows it.

Your turn. Build the handler behind `caddy respond`, and the rule the command uses to read its last argument: a three-digit number is a status code, anything else is the body. The starting code treats any number as a status, so `2400`, the price of an adweneasa cloth, becomes the nonsense status 2400.

```go-exercise
//! task: Efua wants `respond` for dwa. Write fromArg so a final argument of exactly three digits becomes the status and anything else becomes the body, as `caddy respond` does; make Respond.ServeHTTP default a zero Status to 200, set the header Server: Caddy, then write status and body. Test each with httptest.NewRecorder.
//! expect: 200 Caddy "Akwaaba from dwa"
//! expect: 404 Caddy ""
//! expect: 200 Caddy "2400"
//! hint: Check len(arg) == 3 before strconv.Atoi; a Respond{} with Status 0 should answer http.StatusOK.
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"strconv"
)

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}

// Respond is the smallest handler: a fixed status and body.
type Respond struct {
	Status int
	Body   string
}

func (h Respond) ServeHTTP(w http.ResponseWriter, r *http.Request) error {
	panic("not yet")
}

// fromArg reads the last argument of `caddy respond`.
func fromArg(arg string) Respond {
	if n, err := strconv.Atoi(arg); err == nil {
		return Respond{Status: n}
	}
	return Respond{Body: arg}
}

func main() {
	var h Handler
	for _, arg := range []string{"Akwaaba from dwa", "404", "2400"} {
		h = fromArg(arg)
		rec := httptest.NewRecorder()
		if err := h.ServeHTTP(rec, httptest.NewRequest("GET", "/cloth/adweneasa", nil)); err != nil {
			fmt.Println("error:", err)
			continue
		}
		fmt.Printf("%d %s %q\n", rec.Code, rec.Header().Get("Server"), rec.Body.String())
	}
}
```

```go-solution
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"strconv"
)

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}

// Respond is the smallest handler: a fixed status and body.
type Respond struct {
	Status int
	Body   string
}

func (h Respond) ServeHTTP(w http.ResponseWriter, r *http.Request) error {
	status := h.Status
	if status == 0 {
		status = http.StatusOK
	}
	w.Header().Set("Server", "Caddy")
	w.WriteHeader(status)
	_, err := w.Write([]byte(h.Body))
	return err
}

// fromArg reads the last argument of `caddy respond` the way Caddy does:
// a 3-digit number is a status; anything else is the body.
func fromArg(arg string) Respond {
	if len(arg) == 3 {
		if n, err := strconv.Atoi(arg); err == nil {
			return Respond{Status: n}
		}
	}
	return Respond{Body: arg}
}

func main() {
	var h Handler
	for _, arg := range []string{"Akwaaba from dwa", "404", "2400"} {
		h = fromArg(arg)
		rec := httptest.NewRecorder()
		if err := h.ServeHTTP(rec, httptest.NewRequest("GET", "/cloth/adweneasa", nil)); err != nil {
			fmt.Println("error:", err)
			continue
		}
		fmt.Printf("%d %s %q\n", rec.Code, rec.Header().Get("Server"), rec.Body.String())
	}
}
```

A single file, a few tens of megabytes, and inside it a web server, a TLS stack, a client for certificate authorities across the world, a configuration engine, an API, and a toolbox. It was begun by one student and is kept today by many hands on several continents, and it runs the same on a Raspberry Pi in a Kumasi office and on a rack of machines in a data centre. That a whole office of the court can be carried in one person is the old genius of the okyeame; that a whole web server can be carried in one file is the same genius found again, in a compiler that resolves every dependency before the program ever leaves the workshop.

---

### Letter 5: On the First Caddyfile and the Few Lines of Speech

Dear Reader,

The one-line commands of the last letter each do one thing. Efua needs dwa to do several things at once: serve the shop, redirect the `www` name, carry orders to the API, carry the relay's WebSockets, and do all of it over HTTPS with certificates nobody has to remember to renew. For that she writes a **Caddyfile**, Caddy's own plain-speech configuration format. Here is the whole of it, the file that will stand at the centre of this book. (Where I write `bonwire.example`, write your own domain.)

```caddyfile
{
	email efua@bonwire.example
}

bonwire.example {
	root * /srv/bonwire/site
	file_server
	encode zstd gzip
}

www.bonwire.example {
	redir https://bonwire.example{uri} permanent
}

api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002 {
		lb_policy round_robin
		health_uri /healthz
	}
}

relay.bonwire.example {
	reverse_proxy localhost:7447
}
```

Twenty-two lines, and it configures four HTTPS sites, a permanent redirect, a load-balanced proxy with health checks, a WebSocket proxy, compression, and the automatic purchase and renewal of certificates for four names from two certificate authorities. Let me read it with you line by line, the way Kernighan would read a program aloud.

The first block, braces with no name before them, is the **global options** block. If it exists it must come first. It holds settings that apply to the whole server rather than to one site. Efua sets one: `email`. This email goes to the certificate authorities when Caddy opens an account with them, so they can warn her about problems. It has a second effect that many people do not know: since v2.8, Caddy's default issuers are Let's Encrypt alone *unless* an email is set, in which case ZeroSSL's ACME service is added as a fallback. Efua has set one, so dwa will try Let's Encrypt and, if that fails, ZeroSSL.

Then come four **site blocks**. Each begins with one or more *site addresses* and contains *directives*, one per line, each a word followed by its arguments, sometimes with a block of subdirectives in braces.

`bonwire.example { ... }` is the shop. Because the address is a public hostname with no scheme and no port, Caddy will serve it over HTTPS on port 443, obtain a certificate for it, and redirect plain HTTP on port 80 to HTTPS. Inside, three directives. `root * /srv/bonwire/site` sets the root folder for files; the `*` is a *matcher token* meaning "for all requests" (more on matchers in Letters 21 and 31). `file_server` serves static files from that root. `encode zstd gzip` compresses responses with Zstandard or gzip, whichever the browser accepts, preferring the one named first.

Now look carefully at the order. Efua wrote `file_server` before `encode`. Yet `encode` must wrap the file server, compressing what it writes, or it would compress nothing. Is her file wrong? It is not, and the reason is Law V: **within a site block, Caddy sorts the directives into a fixed, published order**, whatever order you write them in. In that order `root` comes before `encode`, and `encode` before `file_server`. You will see the sorted result in Letter 6, and Letter 23 prints the whole list. If you ever need your handlers to run exactly as written, wrap them in a `route` block, which is never reordered.

`www.bonwire.example { redir https://bonwire.example{uri} permanent }` sends anyone who comes by the `www` name to the bare name, keeping the rest of the address. `{uri}` is a *placeholder*: at request time it is replaced by the request's path and query, so `www.bonwire.example/cloth/adweneasa?colour=gold` goes to `https://bonwire.example/cloth/adweneasa?colour=gold`. The word `permanent` makes the status 301; without it, `redir` sends 302, a temporary redirect. And note that this site, too, gets its own certificate: the browser must complete a TLS handshake for `www.bonwire.example` before it can even receive the redirect.

`api.bonwire.example` is the orders API. `reverse_proxy localhost:9001 localhost:9002` carries each request to one of the two running copies of the orders program and carries the answer back. The block below it sets the load-balancing policy, `round_robin`, which takes the copies in turn (the default, if you set none, is `random`), and `health_uri /healthz`, which turns on *active health checks*: every thirty seconds, by default, Caddy asks each copy for `/healthz`, and stops sending customers to a copy that does not answer well. Part VII opens all of this.

`relay.bonwire.example { reverse_proxy localhost:7447 }` carries the Nostr relay. Nostr clients speak WebSockets, which begin as an ordinary HTTP request asking to *upgrade* the connection and then become a long-lived two-way channel. Caddy's reverse proxy recognizes the upgrade and holds the channel open, with no extra configuration.

Now let us use it. Save the file as `Caddyfile` (that exact name, capital C) in a folder and run, in that folder:

```bash
caddy run
```

With no `--config` flag, `caddy run` looks for a file named `Caddyfile` in the current directory and uses it; any file whose name begins with `Caddyfile` or ends with `.caddyfile` is read with the Caddyfile adapter automatically. `run` stays in the foreground and logs to the terminal; stop it with Ctrl-C, which shuts down gracefully. On dwa itself, Efua does not run it by hand. The package's service reads `/etc/caddy/Caddyfile`, so she puts the file there and asks the service to reload:

```bash
sudo systemctl reload caddy
```

Four more commands make up the working toolkit, and you should learn them in this order of use.

```bash
caddy fmt --overwrite Caddyfile             # tidy the file: tabs, spacing, braces
caddy adapt --config Caddyfile --pretty     # show the JSON this file becomes
caddy validate --config Caddyfile           # adapt AND provision it, without starting
caddy reload --config Caddyfile             # send it to the running Caddy
```

`caddy fmt` prints the file in its canonical form, indented with tabs; with `--overwrite` it rewrites the file in place. Without `--overwrite`, it exits with status 1 if the file was not already formatted, which makes it a check you can run before every commit. `caddy adapt` turns the Caddyfile into JSON and prints it; it is the single most useful command for understanding what you wrote, and Letter 6 is devoted to its output. `caddy validate` goes further: it adapts the file and then *provisions* the result, building every module and checking it, without starting any servers. A file can adapt without complaint and still fail validation. `caddy reload` sends the adapted configuration to the running Caddy through its admin API; if the new configuration fails to load, the old one keeps running (Letter 12 shows how), and the command prints the error.

A misspelt directive is caught before anything is sent. When I wrote `file_servr` and asked Caddy to reload, it answered, without touching the running server:

```text
adapting config using caddyfile: Caddyfile.bad:7: unrecognized directive: file_servr
```

with the file and line number. Every error in a Caddyfile carries both; the lexer records them for every token it cuts (Letter 27).

Now, the map I promised. Here is everything that happens, in order, when `caddy run` meets this Caddyfile, with the letter that explains each step. Keep it; it is the table of contents of the machine.

```text
caddy run
 |
 |- read ./Caddyfile; lex into tokens; parse blocks          Letters 27-29
 |- adapt: Caddyfile -> one JSON document                     Letters 6, 30, 31
 |     sites -> routes with host matchers; directives sorted  Letters 19, 23
 |
 |- load the JSON (strict: unknown fields are errors)         Letters 6, 8
 |     admin endpoint on localhost:2019                       Letters 14-17
 |     storage: the data directory                            Letter 36
 |     apps: http, tls  -> modules looked up by ID            Letters 7, 10
 |       each module: decode, Provision, Validate             Letters 8, 9, 11
 |     automatic HTTPS: collect the 4 names, plan certs,      Letter 32
 |       add a port-80 server that redirects with 308
 |- start apps: listen on :443 (TCP + UDP) and :80            Letters 12, 18
 |- swap in the new config; stop the old one, if any         Letter 12
 |- save the JSON to autosave.json                            Letter 17
 |
 |- in the background: obtain certificates                    Letters 33-36
 |     ACME account with efua@bonwire.example
 |     HTTP-01 or TLS-ALPN-01 challenges; Let's Encrypt,
 |     then ZeroSSL if needed; store in the data directory
 |     renew when a third of the lifetime is left            Letter 35
 |
 '- for every request: TLS handshake picks cert by SNI       Letter 38
       route by Host -> handler chain                         Letters 19-21
       file_server / redir / reverse_proxy                    Letters 24, 40-44
       logs, if you asked for them                            Letter 46
```

Look at the one fact that surprises people most: certificate management runs *in the background*. Caddy does not refuse to start until it has certificates; it starts, listens, and obtains them as fast as the certificate authorities allow, usually within seconds. If the first attempt fails, it retries with exponential backoff, at most a day between attempts, for up to thirty days.

Now let us build the core of what a site block *is*, in Go. When the Caddyfile has several sites on one port, each becomes a route guarded by a host matcher, and a request is given to the first route whose host matches. The adapter sorts the sites so this is safe: in `caddyconfig/httpcaddyfile/httptype.go`, site blocks are sorted with longer, more specific hostnames first, sites with wildcard hostnames after sites without, and **sites with no hostname at all, catch-alls, always last**. Then a request for any name finds its exact site before it could fall into a catch-all. Here is the heart of that, as a table lookup:

```go
type Site struct {
	Hosts []string // empty = catch-all
	Does  string
}

func pick(sites []Site, host string) string {
	host = strings.ToLower(stripPort(host))
	fallback := "nothing (empty 200)"
	for _, s := range sites {
		if len(s.Hosts) == 0 {
			fallback = s.Does // remember it, but keep looking for an exact name
			continue
		}
		if slices.Contains(s.Hosts, host) {
			return s.Does
		}
	}
	return fallback
}
```

What if nothing matches and there is no catch-all? In Caddy's HTTP server, a request that matches no route reaches the end of an empty chain; nothing writes a response, so Go sends an implicit `200` with an empty body, and the access log records it with the message `NOP`. On dwa that rarely matters, because a browser asking for an unknown name over HTTPS fails earlier, in the TLS handshake, when Caddy has no certificate to show for it.

Where it lives: the Caddyfile adapter is in `caddyconfig/httpcaddyfile/`; `httptype.go` turns site blocks into servers and routes, and `directives.go` holds the order of directives. The lexer and parser are in `caddyconfig/caddyfile/`. The commands `run`, `reload`, `fmt`, `validate` and `adapt` are in `cmd/commands.go`.

Now the court. A petitioner speaks in plain speech: his own words, in his own order, with his own emphasis. He does not know the formulas of the court, and he should not need to. The okyeame listens and renders the petition into proper court speech, in which every matter has its fixed place and its fixed formula. The petitioner might mention the gift he brings before he names the elder he wishes to see; the okyeame will put the naming first, because that is the order of the court. That is the Caddyfile and its sorting. Efua says, in her own order, "serve the files, and compress them"; Caddy puts the compression first, around the serving, because that is the order in which the handlers must stand. And when several petitioners stand at one gate addressed to several stools, the okyeame first sorts them by the stool each addresses, carrying each petition to its own house, and only a petitioner who names no house at all, or a house unknown at this gate, is received last by whoever keeps the general audience. The few lines of plain speech carry everything the court needs, because the okyeame, not the petitioner, holds the knowledge of form.

**The practitioner's secret:** make `caddy fmt` and `caddy validate` a habit before every reload, and keep your Caddyfile in version control. `caddy fmt` exiting with 1 catches a careless edit; `caddy validate` catches what adapting alone cannot, such as a module that refuses its settings. And if you find yourself writing a long Caddyfile with many repeated blocks, stop and read Letter 28 on snippets: twenty sites that differ in one word should be twenty lines, not two hundred.

**To rebuild it in any language:** a site block is a host-guarded route. Collect the sites that share a listener, sort them so that exact hostnames come before wildcard ones and hostless catch-alls come last, and give each request to the first site whose host matches, comparing lowercase names with the port removed.

Your turn. Efua's table of sites has a catch-all at the top, a page for any weaver's domain that has no site of its own yet. The starting code returns the first site that matches *or* has no hosts, so the catch-all swallows every request. Fix `pick` so exact names win, the catch-all is used only when no name matches, and a host given in capitals or with a port still finds its site.

```go-exercise
//! task: Efua's site table puts a catch-all (no Hosts) first. Fix pick so a request goes to the site whose Hosts contains its host exactly (lowercase, port stripped), and only when none matches to the catch-all; with no catch-all, answer "nothing (empty 200)", as Caddy's empty chain does.
//! expect: bonwire.example -> file_server /srv/bonwire/site
//! expect: WWW.Bonwire.example:443 -> redir https://bonwire.example{uri} permanent
//! expect: api.bonwire.example -> reverse_proxy localhost:9001 localhost:9002
//! expect: relay.bonwire.example -> reverse_proxy localhost:7447
//! expect: akosua-kente.example -> weavers' page
//! expect: ledger.dwa.internal -> nothing (empty 200)
//! hint: Remember the catch-all in a variable and keep looking; return it only after the loop ends.
package main

import (
	"fmt"
)

// Site is one site block: the hosts it answers for and what it does.
// A site with no hosts is a catch-all.
type Site struct {
	Hosts []string
	Does  string
}

// pick finds the site for a Host header.
func pick(sites []Site, host string) string {
	for _, s := range sites {
		if len(s.Hosts) == 0 {
			return s.Does
		}
		for _, h := range s.Hosts {
			if h == host {
				return s.Does
			}
		}
	}
	return "nothing (empty 200)"
}

func main() {
	sites := []Site{
		{Hosts: nil, Does: "weavers' page"},
		{Hosts: []string{"bonwire.example"}, Does: "file_server /srv/bonwire/site"},
		{Hosts: []string{"www.bonwire.example"}, Does: "redir https://bonwire.example{uri} permanent"},
		{Hosts: []string{"api.bonwire.example"}, Does: "reverse_proxy localhost:9001 localhost:9002"},
		{Hosts: []string{"relay.bonwire.example"}, Does: "reverse_proxy localhost:7447"},
	}
	for _, h := range []string{"bonwire.example", "WWW.Bonwire.example:443", "api.bonwire.example", "relay.bonwire.example", "akosua-kente.example"} {
		fmt.Printf("%s -> %s\n", h, pick(sites, h))
	}
	fmt.Printf("%s -> %s\n", "ledger.dwa.internal", pick(sites[1:], "ledger.dwa.internal"))
}
```

```go-solution
package main

import (
	"fmt"
	"net"
	"strings"
)

// Site is one site block: the hosts it answers for and what it does.
// A site with no hosts is a catch-all.
type Site struct {
	Hosts []string
	Does  string
}

// pick finds the site for a Host header: an exact name wins wherever it was written;
// the catch-all is used only when no name matches.
func pick(sites []Site, host string) string {
	if h, _, err := net.SplitHostPort(host); err == nil {
		host = h
	}
	host = strings.ToLower(host)
	fallback := "nothing (empty 200)"
	for _, s := range sites {
		if len(s.Hosts) == 0 {
			fallback = s.Does
			continue
		}
		for _, h := range s.Hosts {
			if h == host {
				return s.Does
			}
		}
	}
	return fallback
}

func main() {
	sites := []Site{
		{Hosts: nil, Does: "weavers' page"},
		{Hosts: []string{"bonwire.example"}, Does: "file_server /srv/bonwire/site"},
		{Hosts: []string{"www.bonwire.example"}, Does: "redir https://bonwire.example{uri} permanent"},
		{Hosts: []string{"api.bonwire.example"}, Does: "reverse_proxy localhost:9001 localhost:9002"},
		{Hosts: []string{"relay.bonwire.example"}, Does: "reverse_proxy localhost:7447"},
	}
	for _, h := range []string{"bonwire.example", "WWW.Bonwire.example:443", "api.bonwire.example", "relay.bonwire.example", "akosua-kente.example"} {
		fmt.Printf("%s -> %s\n", h, pick(sites, h))
	}
	fmt.Printf("%s -> %s\n", "ledger.dwa.internal", pick(sites[1:], "ledger.dwa.internal"))
}
```

Read the Caddyfile once more and count what it does not say. It does not say where to get a certificate, how to prove the domain is Efua's, where to keep the keys, when to renew, which port to redirect from, which HTTP versions to speak, how to sort the handlers, or what to do when one copy of the orders API falls ill and no one has configured a fallback. All of that is decided by defaults that were chosen with care, and that you can override when you need to. Twenty-two lines carry it because the knowledge is in the okyeame, not in the petition. That is the old wisdom of every good institution: the people should be able to speak plainly, and the office should know the forms.

---

### Letter 6: On JSON and the Court's Written Law

Dear Reader,

In the last letter I told you that Caddy sorts your directives, adds a redirect server, chooses certificate authorities, and much else, all by itself. A careful reader should be uneasy. How do you know what it really decided? Is there somewhere you can read the server's actual configuration, every decision, with nothing left to defaults you have to remember? There is, and it is the most important idea in the design of Caddy 2. It is Law I: **configuration is data. JSON is the truth; the Caddyfile and every other format adapt to it.**

Caddy's native configuration is a single JSON document. The Caddyfile is not read by the server at all. It is read by an *adapter*, a translator, which turns it into JSON, and the JSON is what Caddy loads. The Caddyfile adapter is registered in the source with one line, in `caddyconfig/httpcaddyfile/httptype.go`:

```go
caddyconfig.RegisterAdapter("caddyfile", caddyfile.Adapter{ServerType: ServerType{}})
```

and every adapter satisfies one tiny interface, from `caddyconfig/configadapters.go`:

```go
type Adapter interface {
	Adapt(body []byte, options map[string]any) ([]byte, []Warning, error)
}
```

Bytes in, bytes out, plus warnings and an error. The Caddyfile adapter is the only one in the standard build. Others exist as plugins written by the community, for nginx configuration, YAML, TOML, CUE and more, and all of them do the same thing: produce the one JSON format. The server underneath does not know, and does not care, which language you spoke.

Let us see the truth. Run this on the Bonwire Caddyfile from Letter 5:

```bash
caddy adapt --config Caddyfile --pretty
```

Here is the real output, from Caddy v2.11.9, in full. It is long; read it once quickly for its shape, and then we will walk through it:

```json
{
	"apps": {
		"http": {
			"servers": {
				"srv0": {
					"listen": [
						":443"
					],
					"routes": [
						{
							"match": [
								{
									"host": [
										"relay.bonwire.example"
									]
								}
							],
							"handle": [
								{
									"handler": "subroute",
									"routes": [
										{
											"handle": [
												{
													"handler": "reverse_proxy",
													"upstreams": [
														{
															"dial": "localhost:7447"
														}
													]
												}
											]
										}
									]
								}
							],
							"terminal": true
						},
						{
							"match": [
								{
									"host": [
										"www.bonwire.example"
									]
								}
							],
							"handle": [
								{
									"handler": "subroute",
									"routes": [
										{
											"handle": [
												{
													"handler": "static_response",
													"headers": {
														"Location": [
															"https://bonwire.example{http.request.uri}"
														]
													},
													"status_code": 301
												}
											]
										}
									]
								}
							],
							"terminal": true
						},
						{
							"match": [
								{
									"host": [
										"api.bonwire.example"
									]
								}
							],
							"handle": [
								{
									"handler": "subroute",
									"routes": [
										{
											"handle": [
												{
													"handler": "reverse_proxy",
													"health_checks": {
														"active": {
															"uri": "/healthz"
														}
													},
													"load_balancing": {
														"selection_policy": {
															"policy": "round_robin"
														}
													},
													"upstreams": [
														{
															"dial": "localhost:9001"
														},
														{
															"dial": "localhost:9002"
														}
													]
												}
											]
										}
									]
								}
							],
							"terminal": true
						},
						{
							"match": [
								{
									"host": [
										"bonwire.example"
									]
								}
							],
							"handle": [
								{
									"handler": "subroute",
									"routes": [
										{
											"handle": [
												{
													"handler": "vars",
													"root": "/srv/bonwire/site"
												},
												{
													"encodings": {
														"gzip": {},
														"zstd": {}
													},
													"handler": "encode",
													"prefer": [
														"zstd",
														"gzip"
													]
												},
												{
													"handler": "file_server",
													"hide": [
														"./Caddyfile"
													]
												}
											]
										}
									]
								}
							],
							"terminal": true
						}
					]
				}
			}
		},
		"tls": {
			"automation": {
				"policies": [
					{
						"subjects": [
							"relay.bonwire.example",
							"www.bonwire.example",
							"api.bonwire.example",
							"bonwire.example"
						],
						"issuers": [
							{
								"email": "efua@bonwire.example",
								"module": "acme"
							},
							{
								"ca": "https://acme.zerossl.com/v2/DV90",
								"email": "efua@bonwire.example",
								"module": "acme"
							}
						]
					}
				]
			}
		}
	}
}
```

Now read it slowly, because every question from the last letter is answered on this page.

**The tree.** At the top is `apps`, holding two apps, `http` and `tls`. The full top level of a Caddy config can hold four keys, `admin`, `logging`, `storage` and `apps`; the Caddyfile left the first three out, so they take their defaults. The HTTP app holds `servers`, here one server named `srv0`. The name is arbitrary; the Caddyfile adapter numbers its servers `srv0`, `srv1` and so on. The server listens on `:443`, every interface, port 443. So the path to everything that serves the shop is `apps.http.servers.srv0.routes`, and you will see paths like this one in the admin API in Part III.

**Sites became routes.** Each of the four site blocks became one route with a `match` on `host` and a `handle` holding one `subroute` handler, which holds the site's own routes inside. Each has `"terminal": true`, which means: once this route has matched, do not try the routes after it. So a site block is exactly the host-guarded table of Letter 5's exercise, written as data.

**The sorting.** The routes are not in the order Efua wrote them. `relay.bonwire.example` is first and `bonwire.example` last. This is the adapter's site sort: longer, more specific hostnames first, so that a short name or a catch-all can never shadow a longer one.

**The directive order.** Inside the shop's subroute, the handlers stand in the order `vars`, `encode`, `file_server`, not the order Efua typed. And `root` has become a handler called `vars`, which sets a variable named `root` that `file_server` later reads. The Caddyfile's `root` was never a handler of its own; it was a friendly name for setting a variable.

**Names change in translation.** `respond` and `redir` both became the module `static_response`; `redir` became a `static_response` with a `Location` header and `"status_code": 301`, because Efua wrote `permanent`. The placeholder `{uri}` became `{http.request.uri}`. That is important: `{uri}` is a Caddyfile shorthand, expanded by the adapter, and **in JSON you must write the full name**. If you write `{uri}` into a JSON config by hand, Caddy will send the literal text.

**The things you were not told.** `file_server` has a `hide` list holding the Caddyfile's own path (as you gave it on the command line), so that if you ever keep the Caddyfile inside the site's folder, Caddy will not serve it to the world. `encode` with formats `zstd gzip` has become two encodings and a preference order. And the `tls` app has an automation policy for all four names with two issuers, both `acme`, the second pointing at `https://acme.zerossl.com/v2/DV90`: there is the ZeroSSL fallback that the `email` option brought in, written down where you can see it.

What is still *not* in this JSON is also worth knowing. The port-80 redirect server is not here, nor the decision to use HTTP-01 or TLS-ALPN-01 challenges: those are added by automatic HTTPS when the config is loaded, from defaults. Defaults that live in code are not printed by `adapt`. If you want to pin one down, write it explicitly; explicit configuration always wins over automatic HTTPS.

Now, why is this design right? Remember Pike's Rule 5: "Data dominates. If you've chosen the right data structures and organized things well, the algorithms will almost always be self-evident." Caddy's designers chose to make the *configuration itself* the central data structure, one tree, and everything else follows. Because the config is a tree of plain data: any program in any language can generate it, from a Python script to a web form; any part of it can be addressed by a path and changed through the API (`/config/apps/http/servers/srv0/listen`); it can be diffed, versioned, stored and sent; two Caddy instances given the same JSON behave the same; and the server can compare a new config with the old one byte for byte, and skip a reload when nothing changed. Configuration formats that are languages, with conditionals and includes and variables evaluated by the server, cannot offer most of that. Caddy keeps the language (the Caddyfile, with its snippets and imports) at the edge, in an adapter, and keeps the core pure data.

One more property of the core: it is **strict**. When Caddy loads JSON, an unknown field is an error, not a silent no-op. If you write `"hidden"` where you meant `"hide"`, the load fails and tells you. A server that quietly ignores a misspelt security setting is a server that lies to you.

A small practical note: durations in Caddy's JSON may be written as strings in Go's syntax, `"30s"`, `"5m"`, plus `d` for days, as in `"90d"`. A bare number is read as nanoseconds, so `"interval": 30` means thirty billionths of a second, not thirty seconds. Use strings.

Here is how small the reading of this JSON is in Go. You need only the fields you care about; `encoding/json` ignores the rest when decoding into a struct (Caddy uses a strict decoder for the real thing, but to *read* a config, a lenient one is right):

```go
type Config struct {
	Apps struct {
		HTTP struct {
			Servers map[string]struct {
				Listen []string `json:"listen"`
			} `json:"servers"`
		} `json:"http"`
	} `json:"apps"`
}
```

Where it lives: the top-level `Config` type, with its fields `admin`, `logging`, `storage` and `apps`, is in `caddy.go` at the root of the repository. The adapter interface and registry are in `caddyconfig/configadapters.go`. The HTTP app's types (`App`, `Server`, `Route`) are in `modules/caddyhttp/app.go`, `server.go` and `routes.go`. The complete structure of the JSON, every field of every module, is documented on Caddy's website under the JSON documentation.

Now the court. Petitioners speak in plain speech, and the okyeame renders it into court speech; but court speech itself rests on something firmer, the customary law of the stool, the settled forms remembered and applied the same way for every petitioner. Plain speech varies with the speaker: one man says "the cloth", another "the kente", another names its pattern. The law does not vary. When a dispute arises over what was decided, nobody consults the petitioner's memory of his own words; they consult the settled form of the judgment. The JSON is that settled form. The Caddyfile is how Efua speaks; the JSON is what the court holds to be true. When she asks "what is dwa really doing?", the answer is never "what did I write in the Caddyfile?" but "what does `caddy adapt` say?", and better still, as you will learn in Letter 15, "what does the running server say at `/config/`?". Many petitioners may speak many dialects, a YAML adapter here, a Caddyfile there, a script that writes JSON directly; the court has one law, and every dialect is rendered into it before any judgment is made.

**The practitioner's secret:** when the Caddyfile does something you did not expect, do not stare at the Caddyfile. Run `caddy adapt --pretty` and read the JSON. The directive order, the placeholders, the matchers, the site sorting, the issuers: it is all written there in full. Most Caddyfile mysteries dissolve within a minute of reading the JSON, because the JSON has no defaults hidden in grammar.

**To rebuild it in any language:** define one configuration data structure for the whole server, serializable as a single document, and make every human-friendly format an adapter that outputs that document. Decode strictly (unknown fields are errors), address any part of the tree by a path, and let the core never see anything but the canonical form.

Your turn. Efua wants a quick report from any adapted config: each server's name, its listen addresses, and the hosts it answers for, sorted, so the report is the same on every run. I have added to the Bonwire config a second server, from a `:8080` site block that answers any host, and trimmed everything you do not need. The starting code decodes only part of the structure and prints a placeholder.

```go-exercise
//! task: Read the adapted JSON of dwa's config and print one line per server, servers sorted by name: the name, its listen addresses joined by commas, then every host from every route's match sets, sorted and joined by spaces, or "(any host)" when a server has no host matchers. Decode with encoding/json into structs that mirror apps.http.servers.<name>.listen and .routes[].match[].host.
//! expect: srv0 :443 api.bonwire.example bonwire.example relay.bonwire.example www.bonwire.example
//! expect: srv1 :8080 (any host)
//! hint: Go map iteration is random: collect the server names into a slice and sort.Strings it before printing.
package main

import (
	"encoding/json"
	"fmt"
)

// What `caddy adapt` made of the Bonwire Caddyfile plus a `:8080` site, trimmed to the parts we read.
const adapted = `{"apps":{"http":{"servers":{
	"srv1":{"listen":[":8080"],"routes":[{"handle":[{"handler":"static_response"}]}]},
	"srv0":{"listen":[":443"],"routes":[
		{"match":[{"host":["relay.bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true},
		{"match":[{"host":["www.bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true},
		{"match":[{"host":["api.bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true},
		{"match":[{"host":["bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true}]}}}}}`

type Config struct {
	Apps struct {
		HTTP struct {
			Servers map[string]Server `json:"servers"`
		} `json:"http"`
	} `json:"apps"`
}

type Server struct {
	Listen []string `json:"listen"`
}

func main() {
	var cfg Config
	if err := json.Unmarshal([]byte(adapted), &cfg); err != nil {
		fmt.Println("bad config:", err)
		return
	}
	for name, srv := range cfg.Apps.HTTP.Servers {
		fmt.Println(name, srv.Listen, "hosts: not yet")
	}
}
```

```go-solution
package main

import (
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

// What `caddy adapt` made of the Bonwire Caddyfile plus a `:8080` site, trimmed to the parts we read.
const adapted = `{"apps":{"http":{"servers":{
	"srv1":{"listen":[":8080"],"routes":[{"handle":[{"handler":"static_response"}]}]},
	"srv0":{"listen":[":443"],"routes":[
		{"match":[{"host":["relay.bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true},
		{"match":[{"host":["www.bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true},
		{"match":[{"host":["api.bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true},
		{"match":[{"host":["bonwire.example"]}],"handle":[{"handler":"subroute"}],"terminal":true}]}}}}}`

type Config struct {
	Apps struct {
		HTTP struct {
			Servers map[string]Server `json:"servers"`
		} `json:"http"`
	} `json:"apps"`
}

type Server struct {
	Listen []string `json:"listen"`
	Routes []struct {
		Match []struct {
			Host []string `json:"host"`
		} `json:"match"`
	} `json:"routes"`
}

func main() {
	var cfg Config
	if err := json.Unmarshal([]byte(adapted), &cfg); err != nil {
		fmt.Println("bad config:", err)
		return
	}
	var names []string
	for name := range cfg.Apps.HTTP.Servers {
		names = append(names, name)
	}
	sort.Strings(names)
	for _, name := range names {
		srv := cfg.Apps.HTTP.Servers[name]
		var hosts []string
		for _, r := range srv.Routes {
			for _, m := range r.Match {
				hosts = append(hosts, m.Host...)
			}
		}
		sort.Strings(hosts)
		if len(hosts) == 0 {
			hosts = []string{"(any host)"}
		}
		fmt.Println(name, strings.Join(srv.Listen, ","), strings.Join(hosts, " "))
	}
}
```

There is a quiet grandeur in this choice. The engineers could have made the server read a clever language, with conditionals and loops, and every Caddy would then have been as hard to understand as its most clever configuration. Instead they made the server read a tree, plain and complete, and let cleverness live outside, in adapters that anyone can replace. A tree of names and values is the oldest data structure there is; it is how a family is remembered, how a kingdom's offices are arranged, how a law is divided into articles and clauses. That the configuration of a modern web server should be, at bottom, the same shape as the remembered order of a court is not a coincidence. It is what order looks like when it is written down so that anyone can read it.

---

## Part II: The Court of Modules

### Letter 7: On Modules and the Titled Offices

Dear Reader,

In the JSON of the last letter, every object that *did* something carried a name: `"handler": "file_server"`, `"handler": "reverse_proxy"`, `"policy": "round_robin"`, `"module": "acme"`. Those names are not labels for a human reader. Each one is the name of a piece of code, compiled into the binary, that Caddy finds by that name and brings to life. These pieces are called **modules**, and this part of the book is about them, because they are how Caddy is built, how it is extended, and the reason it can be so many things at once without becoming a tangle.

Let us begin with what a module is in the source. Here is the whole of the core definition, from `modules.go` at the root of the repository:

```go
type Module interface{ CaddyModule() ModuleInfo }

type ModuleInfo struct {
	ID  ModuleID      // full name, e.g. "http.handlers.file_server"
	New func() Module // returns a pointer to a new, empty instance; no side effects
}

type ModuleID string // methods: Namespace() (all before the last dot), Name() (the last label)
```

A module is any Go type with one method, `CaddyModule`, which returns two things: the module's full name, its **ID**, and a function, `New`, that makes a fresh empty instance of it. That is all. Not "a handler", not "a TLS issuer", not "a storage backend": only something with a name that knows how to make another of itself. Look at the size of that interface. One method. Pike's proverb is "The bigger the interface, the weaker the abstraction", and the module interface is as small as an interface can be while still being useful. This is Law II, small interfaces, many modules, at its root.

The ID is a dotted name, and the dots are meaningful. Everything before the last dot is the **namespace**; the last label is the module's **name**. So `http.handlers.file_server` is the module named `file_server` in the namespace `http.handlers`. The source defines them exactly so:

```go
func (id ModuleID) Namespace() string {
	lastDot := strings.LastIndex(string(id), ".")
	if lastDot < 0 {
		return ""
	}
	return string(id)[:lastDot]
}
```

The namespace says *what kind of thing* a module is, and therefore which interface it must implement beyond `CaddyModule`. A module in `http.handlers` must be an HTTP middleware handler. A module in `http.matchers` must be a request matcher. A module in `tls.issuance` must be a certificate issuer. Here is part of the published table:

```text
namespace                                 a module there must implement
---------------------------------------   ---------------------------------------
(empty: the apps)                         caddy.App
http.handlers                             caddyhttp.MiddlewareHandler
http.matchers                             caddyhttp.RequestMatcher (or ...WithError)
http.encoders                             encode.Encoding + encode.Encoder
http.reverse_proxy.selection_policies     reverseproxy.Selector
http.reverse_proxy.transport              http.RoundTripper
tls.issuance                              certmagic.Issuer
tls.permission                            caddytls.OnDemandPermission
caddy.storage                             caddy.StorageConverter
caddy.logging.writers                     caddy.WriterOpener
dns.providers                             certmagic.DNSProvider
admin.api                                 caddy.AdminRouter
```

Notice the first row. The modules at the top of the tree, the **apps**, have an empty namespace: their IDs are single words, `http`, `tls`, `pki`, `events`. That is why the JSON's `apps` object has keys `http` and `tls`: those keys *are* module IDs. And notice that the names `caddy` and `admin` are reserved; no module may take them, because they name the core and the admin API.

How does Caddy know which modules exist? There is a registry: a map from ID to `ModuleInfo`, filled in when the program starts. Every module registers itself from a Go `init` function, which the Go runtime calls before `main`. The documentation's minimal module, the one called `Gizmo`, shows the whole pattern:

```go
package mymodule

import "github.com/caddyserver/caddy/v2"

func init() {
	caddy.RegisterModule(Gizmo{})
}

// Gizmo is an example; put your own type here.
type Gizmo struct {
}

// CaddyModule returns the Caddy module information.
func (Gizmo) CaddyModule() caddy.ModuleInfo {
	return caddy.ModuleInfo{
		ID:  "foo.gizmo",
		New: func() caddy.Module { return new(Gizmo) },
	}
}
```

To include a module in your Caddy, you import its package, and its `init` runs. That is the entire plugin mechanism. There is no loading of shared libraries at run time, no scanning of directories: a Caddy binary contains exactly the modules whose packages were imported when it was compiled. The standard build imports one package, `github.com/caddyserver/caddy/v2/modules/standard`, which in turn imports all the standard modules. A custom build adds a line or two more (Letter 48 shows xcaddy, the tool that writes those lines for you).

`RegisterModule` is short and strict. Here it is, from `modules.go`, exactly:

```go
func RegisterModule(instance Module) {
	mod := instance.CaddyModule()

	if mod.ID == "" {
		panic("module ID missing")
	}
	if mod.ID == "caddy" || mod.ID == "admin" {
		panic(fmt.Sprintf("module ID '%s' is reserved", mod.ID))
	}
	if mod.New == nil {
		panic("missing ModuleInfo.New")
	}
	if val := mod.New(); val == nil {
		panic("ModuleInfo.New must return a non-nil module instance")
	}

	modulesMu.Lock()
	defer modulesMu.Unlock()

	if _, ok := modules[string(mod.ID)]; ok {
		panic(fmt.Sprintf("module already registered: %s", mod.ID))
	}
	modules[string(mod.ID)] = mod
}
```

It *panics*. In Go, ordinary failures are returned as errors, and panics are reserved for programmer mistakes that should never reach a user. A duplicate module ID is exactly that: two pieces of code claiming the same name, discovered at program start, before any request is served. It is better that such a binary crash on its first breath, loudly, in the developer's terminal, than that it run for a month with one of the two modules silently shadowing the other. Notice also what `RegisterModule` does *not* check: the documentation asks that module IDs be `snake_case`, but the registry does not enforce it. Your exercise will be stricter.

And the lookup by namespace, `GetModules(scope string) []ModuleInfo`, returns the modules exactly one level below the scope, sorted, so that its output is the same on every run even though Go's maps iterate in random order. `http.handlers` is a namespace, not a module, so it never appears in such a list itself. `GetModules("http.handlers")` returns `http.handlers.file_server`, `http.handlers.reverse_proxy` and the rest, but not `http.handlers.foo.bar`, which is one level deeper.

You can see the registry from outside with `caddy list-modules`. On v2.11.9 the standard build ends its list with "Standard modules: 136". Here are the HTTP handlers from that list:

```text
http.handlers.acme_server
http.handlers.authentication
http.handlers.copy_response
http.handlers.copy_response_headers
http.handlers.encode
http.handlers.error
http.handlers.file_server
http.handlers.headers
http.handlers.intercept
http.handlers.invoke
http.handlers.log_append
http.handlers.map
http.handlers.metrics
http.handlers.push
http.handlers.request_body
http.handlers.reverse_proxy
http.handlers.rewrite
http.handlers.static_response
http.handlers.subroute
http.handlers.templates
http.handlers.timeouts
http.handlers.tracing
http.handlers.vars
```

Twenty-three offices for HTTP handling alone, each doing one thing. You know three of them already from the Bonwire JSON: `vars`, `file_server`, `static_response`, plus `encode`, `reverse_proxy` and `subroute`. The flags `--packages` and `--versions` show which Go package and version each module came from, `--skip-standard` hides the standard ones so you see only your plugins, and `--json` gives the list as data.

Why is this design good, and not merely tidy? Consider how the configuration and the modules meet. When Caddy reads `"handler": "file_server"` inside a route's `handle` list, it knows from the place in the tree that the namespace is `http.handlers`, so it looks up `http.handlers.file_server` in the registry, calls `New`, and decodes the rest of the JSON object into the instance. The core does not know what a file server is. It does not import the file server's package. It knows only names, namespaces and the one-method interface. That is why a third party can write a new handler, give it a new name in `http.handlers`, compile it in, and use it from JSON or a Caddyfile exactly as if it were built in: the core never needed to know. The same is true for a new load-balancing policy, a new DNS provider, a new place to store certificates. Every extension point in Caddy is a namespace, and every namespace is open.

Where it lives: `modules.go` holds `Module`, `ModuleInfo`, `ModuleID`, `RegisterModule`, `GetModule` and `GetModules`. The table of namespaces is in the documentation, under "Extending Caddy". The import of all standard modules is the package `modules/standard`. The `list-modules` command is in `cmd/commands.go`.

Now the court. An Asante court is not a crowd; it is an order of titled offices. There are the akyeame, the linguists; the *abrafo*, the executioners and enforcers of old; the drummers whose talking drums speak the court's messages over distance; the keepers of the stool; the treasury; the chiefs of the divisions, each with a title that names a function, a rank and a place in the order. An office is not the man who holds it. When a holder dies or is removed, the office remains, and a new holder is installed into it. The title says what the office does and to whom it answers; the holder fills it. Map this exactly. A module ID like `http.handlers.reverse_proxy` is a full title: the namespace `http.handlers` names the house and the kind of service owed, and the name `reverse_proxy` names the particular office. The registry is the court's remembered roll of offices, recited at every installation. The `New` function is the power to install a fresh holder in the office, and each config load installs fresh holders, so the office outlives any one of them. Two claimants to one title is a dispute that must be settled before the court can sit, and Caddy settles it the only safe way, by refusing to sit at all. And because every office answers to the order of the court through its title and not through private arrangement with the chief, a new office can be created, a new title granted, without rewriting the constitution of the court.

**The practitioner's secret:** before you trust a custom-built Caddy on a server, run `caddy list-modules --skip-standard --versions` on it and read what it says. It shows exactly which third-party modules are compiled in, from which packages, at which versions. It is the fastest way to discover that a build is missing the DNS provider you thought you included, or carries a plugin nobody remembers adding.

**To rebuild it in any language:** give every pluggable piece a dotted global name whose prefix (the namespace) determines the interface it must implement; keep a registry from name to constructor, filled once at startup; make duplicate names a fatal error at startup; and make the core look pieces up by name from the configuration, never by importing them directly.

Your turn. Build the registry of okyeame's offices. `RegisterModule` must panic on an empty ID, a reserved ID (`caddy` or `admin`), an ID with an empty label (two dots together) or a label that is not snake_case (lowercase letters, digits and underscores only), a missing `New`, and a duplicate. `GetModules` must return the modules exactly one level below a namespace, sorted by ID. The starting code checks nothing, lets a duplicate overwrite, and uses a prefix test that sweeps in anything that merely starts with the namespace.

```go-exercise
//! task: Efua is writing okyeame, a small Caddy. Make RegisterModule refuse (panic) an empty ID, a reserved ID ("caddy" or "admin"), an empty label, a label that is not snake_case, a nil New, or a duplicate ID, using the messages in validID and "module already registered: <id>". Make GetModules return modules whose Namespace() equals the scope exactly, sorted by ID; with scope "" it returns the apps.
//! expect: refused: module already registered: http.handlers.reverse_proxy
//! expect: refused: module ID 'http.handlers.BonwireWeaver' is not snake_case
//! expect: refused: module ID 'admin' is reserved
//! expect: refused: module ID 'http..handlers' has an empty label
//! expect: http.handlers.bonwire_weaver
//! expect: http.handlers.file_server
//! expect: http.handlers.reverse_proxy
//! expect: http.handlers.static_response
//! expect: apps: 2
//! hint: strings.Split on "." gives the labels; compare m.ID.Namespace() == scope rather than using a prefix test.
package main

import (
	"fmt"
	"sort"
	"strings"
)

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

// Namespace is everything before the last dot; Name is the last label.
func (id ModuleID) Namespace() string {
	i := strings.LastIndex(string(id), ".")
	if i < 0 {
		return ""
	}
	return string(id)[:i]
}

var modules = map[string]ModuleInfo{}

func validID(id ModuleID) error {
	return nil
}

// RegisterModule seats an office in the court. Like Caddy's, it panics on a duplicate.
func RegisterModule(m Module) {
	info := m.CaddyModule()
	if err := validID(info.ID); err != nil {
		panic(err.Error())
	}
	if info.New == nil {
		panic("missing ModuleInfo.New")
	}
	modules[string(info.ID)] = info
}

// GetModules lists the offices one level below a namespace, sorted.
func GetModules(scope string) []ModuleInfo {
	var out []ModuleInfo
	for _, m := range modules {
		if strings.HasPrefix(string(m.ID), scope) {
			out = append(out, m)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].ID < out[j].ID })
	return out
}

// office is a module whose ID is chosen when it is made.
type office struct{ id ModuleID }

func (o office) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: o.id, New: func() Module { return office{o.id} }}
}

func try(id ModuleID) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println("refused:", r)
		}
	}()
	RegisterModule(office{id})
}

func main() {
	for _, id := range []ModuleID{
		"http", "tls",
		"http.handlers.static_response", "http.handlers.file_server", "http.handlers.reverse_proxy",
		"http.handlers.reverse_proxy", "http.matchers.host",
		"http.handlers.bonwire_weaver", "http.handlers.BonwireWeaver", "admin", "http..handlers",
	} {
		try(id)
	}
	for _, m := range GetModules("http.handlers") {
		fmt.Println(m.ID)
	}
	fmt.Println("apps:", len(GetModules("")))
}
```

```go-solution
package main

import (
	"fmt"
	"sort"
	"strings"
)

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

// Namespace is everything before the last dot; Name is the last label.
func (id ModuleID) Namespace() string {
	i := strings.LastIndex(string(id), ".")
	if i < 0 {
		return ""
	}
	return string(id)[:i]
}

var modules = map[string]ModuleInfo{}

func validID(id ModuleID) error {
	if id == "" {
		return fmt.Errorf("module ID missing")
	}
	if id == "caddy" || id == "admin" {
		return fmt.Errorf("module ID '%s' is reserved", id)
	}
	for _, label := range strings.Split(string(id), ".") {
		if label == "" {
			return fmt.Errorf("module ID '%s' has an empty label", id)
		}
		for _, c := range label {
			if !(c >= 'a' && c <= 'z' || c >= '0' && c <= '9' || c == '_') {
				return fmt.Errorf("module ID '%s' is not snake_case", id)
			}
		}
	}
	return nil
}

// RegisterModule seats an office in the court. Like Caddy's, it panics on a duplicate.
func RegisterModule(m Module) {
	info := m.CaddyModule()
	if err := validID(info.ID); err != nil {
		panic(err.Error())
	}
	if info.New == nil {
		panic("missing ModuleInfo.New")
	}
	if _, ok := modules[string(info.ID)]; ok {
		panic(fmt.Sprintf("module already registered: %s", info.ID))
	}
	modules[string(info.ID)] = info
}

// GetModules lists the offices one level below a namespace, sorted.
func GetModules(scope string) []ModuleInfo {
	var out []ModuleInfo
	for _, m := range modules {
		if m.ID.Namespace() == scope {
			out = append(out, m)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].ID < out[j].ID })
	return out
}

// office is a module whose ID is chosen when it is made.
type office struct{ id ModuleID }

func (o office) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: o.id, New: func() Module { return office{o.id} }}
}

func try(id ModuleID) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println("refused:", r)
		}
	}()
	RegisterModule(office{id})
}

func main() {
	for _, id := range []ModuleID{
		"http", "tls",
		"http.handlers.static_response", "http.handlers.file_server", "http.handlers.reverse_proxy",
		"http.handlers.reverse_proxy", "http.matchers.host",
		"http.handlers.bonwire_weaver", "http.handlers.BonwireWeaver", "admin", "http..handlers",
	} {
		try(id)
	}
	for _, m := range GetModules("http.handlers") {
		fmt.Println(m.ID)
	}
	fmt.Println("apps:", len(GetModules("")))
}
```

The registry of a whole web server, then, is a map and a few rules about names. Behind its simplicity lies one of the deepest ideas in the making of large things: that order comes from naming, and that a well-named office can be filled by anyone fit for it, including people not yet born when the order was founded. The Asante court has kept its offices through centuries of change in the men who held them, because the offices were defined by title and duty, not by the persons. Caddy's modules are a small echo of that same discovery, made in a few hundred lines of Go: name the offices well, keep the roll, and the court can grow without breaking.

---

### Letter 8: On the Inline Key and the Sealed Letter

Dear Reader,

The registry of the last letter can make a fresh, empty file server on request. But Efua's config does not ask for an empty file server; it asks for one with a particular `hide` list, and for a `static_response` with status 301 and a `Location` header. Somewhere between the JSON text and the running server, Caddy must read a piece of JSON, discover which module it describes, make an instance of that module, and fill the instance with exactly the settings in the JSON. This letter is about how it does that, and the answer turns on one small type in Go's standard library and one small convention in Caddy's configuration.

The problem first. When Go decodes JSON into a struct, it needs to know the struct's type in advance. A route's `handle` field is a list of handlers, but *which* handlers? The first might be a `vars`, the second an `encode`, the third a `file_server`, each a different Go type with different fields. The type of each element is written *inside* the element, in its `"handler"` key. The decoder cannot know the type until it has read the data, and it cannot read the data into a typed value until it knows the type.

Go's answer is **`json.RawMessage`**. It is defined in `encoding/json` as nothing more than `[]byte`, with one special behaviour: when the decoder meets a field of type `json.RawMessage`, it does not decode it. It copies the raw bytes of that JSON value, unparsed, into the field, and moves on. Decoding is postponed. Here is the real `Route` type, from `modules/caddyhttp/routes.go`, with its comments removed:

```go
type Route struct {
	Group          string            `json:"group,omitempty"`
	MatcherSetsRaw RawMatcherSets    `json:"match,omitempty" caddy:"namespace=http.matchers"`
	HandlersRaw    []json.RawMessage `json:"handle,omitempty" caddy:"namespace=http.handlers inline_key=handler"`
	Terminal       bool              `json:"terminal,omitempty"`
	MatcherSets    MatcherSets         `json:"-"`
	Handlers       []MiddlewareHandler `json:"-"`
	// ... unexported fields
}
```

(I have aligned the fields as one block for reading; in the source they are spread out with their documentation.) Look at the pairs. `HandlersRaw` is a list of sealed, undecoded JSON values; `Handlers` is the list of live handler modules that will be built from them. `MatcherSetsRaw` and `MatcherSets` are the same pair for matchers. The `json:"-"` tag on the live fields means they never appear in JSON at all: the JSON holds the sealed letters, and the program holds the opened ones.

Now look at the second struct tag on the raw fields: `caddy:"namespace=http.handlers inline_key=handler"`. This is Caddy's convention, read by Caddy's own code through reflection. It says two things. First, the modules in this field belong to the namespace `http.handlers`, so a name like `file_server` means `http.handlers.file_server`. Second, the name of each module is found *inline*, inside the JSON object itself, under the key `handler`. That key is the **inline key**. In the Bonwire config you saw `"handler": "file_server"`; that is it.

Different places in the config use different inline keys, chosen to read naturally there. Routes' handlers use `handler`. Storage, certificate issuers and the on-demand permission use `module`. Log writers use `output`; log encoders use `format`; trusted-proxy IP sources use `source`; listener wrappers use `wrapper`. And some fields need no inline key at all, because they are *maps* whose keys are the module names: the matchers. A matcher set looks like `{"host": ["bonwire.example"], "path": ["/cloth/*"]}`, and the keys `host` and `path` are the module names `http.matchers.host` and `http.matchers.path`. That is the meaning of the `RawMatcherSets` type, a list of `caddy.ModuleMap`, which is `map[string]json.RawMessage`.

Here is what happens when Caddy opens one sealed letter with an inline key. The steps are in `modules.go` and `context.go`:

```text
raw: {"handler":"static_response","status_code":301,"headers":{"Location":["https://bonwire.example{http.request.uri}"]}}
 |
 |- decode into map[string]any; read tmp["handler"]  -> "static_response"
 |     (missing or empty -> error: module name not specified with key 'handler')
 |- delete tmp["handler"]; re-encode the rest         -> {"headers":{...},"status_code":301}
 |- look up "http.handlers" + "." + "static_response" in the registry
 |     (absent -> error: module not registered: http.handlers.static_response)
 |- val := info.New()                                 -> a fresh *StaticResponse
 |- StrictUnmarshalJSON(rest, val)                    -> unknown fields are errors
 |- Provision, Validate (Letter 9)
 '- return val; set the raw field to nil so the bytes can be freed
```

Why must the inline key be removed before decoding the rest? Because the decode is **strict**. Here is the function that does it, exactly:

```go
func StrictUnmarshalJSON(data []byte, v any) error {
	dec := json.NewDecoder(bytes.NewReader(data))
	dec.DisallowUnknownFields()
	err := dec.Decode(v)
	if jsonErr, ok := err.(*json.SyntaxError); ok {
		return fmt.Errorf("%w, at offset %d", jsonErr, jsonErr.Offset)
	}
	return err
}
```

`DisallowUnknownFields` makes any key in the JSON that has no matching struct field an error. The `StaticResponse` struct has no field called `handler`, so if the inline key were left in, every module would fail to load. The source comment in `getModuleNameInline` says exactly that: the key is removed "otherwise decoding it later will yield an error because the struct won't recognize it". And this strictness is what turns a typo into an error you can see. If Efua writes `"hidden"` instead of `"hide"` in a hand-written JSON config, the load fails with `json: unknown field "hidden"`, instead of quietly serving her private files.

The function that ties it together is one method on the context, with this signature:

```go
func (ctx Context) LoadModule(structPointer any, fieldName string) (any, error)
```

You give it a pointer to your struct and the *name* of the raw field, as a string, and it reads that field's `caddy` tag through reflection, finds the namespace and inline key, opens every sealed letter in the field, and returns the live modules. The shape of what it returns follows the shape of the field: a `json.RawMessage` gives one `any`; a `[]json.RawMessage` gives `[]any`; a `[][]json.RawMessage` gives `[][]any`; a `map[string]json.RawMessage` or `ModuleMap` gives `map[string]any`; a `[]map[string]json.RawMessage` gives `[]map[string]any`. So the route's own provisioning is one line, `ctx.LoadModule(r, "HandlersRaw")`, followed by a loop that asserts each returned value to `MiddlewareHandler`. The modules come back already provisioned and validated, and `LoadModule` sets the raw field to nil, so the garbage collector can free the bytes: once the letter is opened and its instructions carried out, the envelope is not kept.

Where it lives: `getModuleNameInline` and `StrictUnmarshalJSON` are in `modules.go`. `LoadModule`, `LoadModuleByID` and the reflection over the `caddy` tag are in `context.go`. The `Route` type with its raw and live fields is in `modules/caddyhttp/routes.go`.

Now let me name what is beautiful here, because it hides in plain sight. A plugin author who adds a new handler writes a plain Go struct with JSON tags. That is all they do for configuration. They never write a parser. They never register their fields anywhere. The struct *is* the schema; Go's JSON decoder is the parser; the inline key is the only convention to learn. Pike's Rule 5 again: the data structure is chosen so well that the algorithm, "read the name, find the type, decode the rest", is almost too obvious to write down.

Now the court. A great court receives sealed letters, from other chiefs, from the colonial office in its time, from the divisional heads. The okyeame who receives such a letter does not break the seal at the gate and read it aloud to everyone. He looks first at the outside: whose seal is this, and to which office of the court is it addressed? The address on the outside of the letter is the inline key, the one thing that may be read without opening it. By that address the letter is carried to the right office, the treasury, the keeper of the stool, the war chief, and only there is it opened, by the one who knows how to read its contents, because each office knows the forms of its own business and no other. The court does not need a single scribe who understands every kind of letter. It needs only that every letter carry its address on the outside, and that every office know its own forms. That is `json.RawMessage` and the inline key: the body of the letter stays sealed until it reaches the module whose struct knows its fields, and a letter that carries words the office does not recognize is returned as malformed, not half-obeyed.

**The practitioner's secret:** when you write JSON for Caddy by hand, or generate it from a program, take the field names from `caddy adapt` output or from the JSON documentation, never from memory. Because loading is strict, a wrong name fails loudly, which is good, but the error appears only when the config is loaded. Run `caddy validate --config caddy.json` before you `POST` anything to a production server, and you will catch every misspelt key on your own machine.

**To rebuild it in any language:** store each pluggable object in the config as an object with a type-name key (the inline key) or as a map keyed by type name. Load in two passes: first read only the type name, then remove it and decode the remainder into a fresh instance of the named type, with unknown fields as errors. Keep the raw bytes only until the live object is built.

Your turn. Write `loadInline`, the opening of a sealed letter. Given a namespace, an inline key and one raw JSON object, it must read the module name from the inline key, find the module in the registry, remove the key, and decode the rest strictly into a fresh instance. The six letters in `handle` include one with a misspelt field, one naming a module nobody has registered yet, and one with no address at all.

```go-exercise
//! task: Open the handle list of a Bonwire route. Write loadInline: decode raw into map[string]any, read the module name under key (error "module name not specified with key '<key>'" if missing), look up namespace+"."+name in the registry (error "module not registered: <id>"), delete the key, re-marshal the rest, and decode it with a json.Decoder that has DisallowUnknownFields into info.New() (wrap failures as "decoding <id>: <err>").
//! expect: 0: *main.Vars &map[root:/srv/bonwire/site]
//! expect: 1: *main.StaticResponse &{StatusCode:301 Headers:map[Location:[https://bonwire.example/]] Body:}
//! expect: 2: *main.FileServer &{Root: Hide:[/etc/caddy/Caddyfile]}
//! expect: 3: error: decoding http.handlers.file_server: json: unknown field "hidden"
//! expect: 4: error: module not registered: http.handlers.bonwire_weaver
//! expect: 5: error: module name not specified with key 'handler'
//! hint: json.NewDecoder(bytes.NewReader(rest)) then dec.DisallowUnknownFields() before dec.Decode(val); val is already a pointer, from New.
package main

import (
	"encoding/json"
	"fmt"
)

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

type Vars map[string]any

func (Vars) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.vars", New: func() Module { return new(Vars) }}
}

type StaticResponse struct {
	StatusCode int                 `json:"status_code,omitempty"`
	Headers    map[string][]string `json:"headers,omitempty"`
	Body       string              `json:"body,omitempty"`
}

func (StaticResponse) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.static_response", New: func() Module { return new(StaticResponse) }}
}

type FileServer struct {
	Root string   `json:"root,omitempty"`
	Hide []string `json:"hide,omitempty"`
}

func (FileServer) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.file_server", New: func() Module { return new(FileServer) }}
}

var registry = map[ModuleID]ModuleInfo{}

func register(m Module) { registry[m.CaddyModule().ID] = m.CaddyModule() }

// loadInline opens one sealed letter: read the inline key, find the office, take the key out,
// and decode the rest strictly into a fresh instance.
func loadInline(namespace, key string, raw json.RawMessage) (Module, error) {
	return nil, fmt.Errorf("not yet")
}

const handle = `[
	{"handler": "vars", "root": "/srv/bonwire/site"},
	{"handler": "static_response", "status_code": 301, "headers": {"Location": ["https://bonwire.example/"]}},
	{"handler": "file_server", "hide": ["/etc/caddy/Caddyfile"]},
	{"handler": "file_server", "hidden": ["/etc/caddy/Caddyfile"]},
	{"handler": "bonwire_weaver"},
	{"status_code": 200}
]`

func main() {
	register(Vars{})
	register(StaticResponse{})
	register(FileServer{})

	var raws []json.RawMessage
	if err := json.Unmarshal([]byte(handle), &raws); err != nil {
		fmt.Println(err)
		return
	}
	for i, raw := range raws {
		m, err := loadInline("http.handlers", "handler", raw)
		if err != nil {
			fmt.Printf("%d: error: %v\n", i, err)
			continue
		}
		fmt.Printf("%d: %T %+v\n", i, m, m)
	}
}
```

```go-solution
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
)

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

type Vars map[string]any

func (Vars) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.vars", New: func() Module { return new(Vars) }}
}

type StaticResponse struct {
	StatusCode int                 `json:"status_code,omitempty"`
	Headers    map[string][]string `json:"headers,omitempty"`
	Body       string              `json:"body,omitempty"`
}

func (StaticResponse) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.static_response", New: func() Module { return new(StaticResponse) }}
}

type FileServer struct {
	Root string   `json:"root,omitempty"`
	Hide []string `json:"hide,omitempty"`
}

func (FileServer) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.file_server", New: func() Module { return new(FileServer) }}
}

var registry = map[ModuleID]ModuleInfo{}

func register(m Module) { registry[m.CaddyModule().ID] = m.CaddyModule() }

// loadInline opens one sealed letter: read the inline key, find the office, take the key out,
// and decode the rest strictly into a fresh instance.
func loadInline(namespace, key string, raw json.RawMessage) (Module, error) {
	var tmp map[string]any
	if err := json.Unmarshal(raw, &tmp); err != nil {
		return nil, err
	}
	name, ok := tmp[key].(string)
	if !ok || name == "" {
		return nil, fmt.Errorf("module name not specified with key '%s'", key)
	}
	info, ok := registry[ModuleID(namespace+"."+name)]
	if !ok {
		return nil, fmt.Errorf("module not registered: %s.%s", namespace, name)
	}
	delete(tmp, key)
	rest, err := json.Marshal(tmp)
	if err != nil {
		return nil, err
	}
	val := info.New()
	dec := json.NewDecoder(bytes.NewReader(rest))
	dec.DisallowUnknownFields()
	if err := dec.Decode(val); err != nil {
		return nil, fmt.Errorf("decoding %s: %v", info.ID, err)
	}
	return val, nil
}

const handle = `[
	{"handler": "vars", "root": "/srv/bonwire/site"},
	{"handler": "static_response", "status_code": 301, "headers": {"Location": ["https://bonwire.example/"]}},
	{"handler": "file_server", "hide": ["/etc/caddy/Caddyfile"]},
	{"handler": "file_server", "hidden": ["/etc/caddy/Caddyfile"]},
	{"handler": "bonwire_weaver"},
	{"status_code": 200}
]`

func main() {
	register(Vars{})
	register(StaticResponse{})
	register(FileServer{})

	var raws []json.RawMessage
	if err := json.Unmarshal([]byte(handle), &raws); err != nil {
		fmt.Println(err)
		return
	}
	for i, raw := range raws {
		m, err := loadInline("http.handlers", "handler", raw)
		if err != nil {
			fmt.Printf("%d: error: %v\n", i, err)
			continue
		}
		fmt.Printf("%d: %T %+v\n", i, m, m)
	}
}
```

Think of what this mechanism allows. A configuration written in Kumasi can name a module written in São Paulo, compiled into a binary built in Nairobi, and the core of Caddy, written years before either, opens the sealed letter and hands it to the right office without ever having heard of it. The only shared knowledge is a convention about where the address goes. Postal systems discovered this long ago: the envelope must be readable by everyone along the way, and the letter by only one. Courts discovered it before the post. A convention that small, kept faithfully, is what lets strangers who never meet build one thing together.

---

### Letter 9: On Provisioning and the Oath of Office

Dear Reader,

We have made a fresh module and filled it with the settings from the JSON. Is it ready to serve? Not yet. The JSON gave it only what the administrator wrote. A file server given no root must still decide where its files are. A reverse proxy must open connection pools to its upstreams, parse its addresses, and start its health checks. A handler that writes logs must get a logger. And before any of it serves a customer, someone must check that the settings make sense together: a proxy with no upstreams, a duration that is negative, a root that is a relative path when the service runs in an unknown directory. This letter is about the steps between "decoded" and "serving", and the small interfaces Caddy uses to ask each module to take them.

Here are the three interfaces, exactly as they are defined in `modules.go`:

```go
type Provisioner interface {
	Provision(Context) error
}

type Validator interface {
	Validate() error
}

type CleanerUpper interface {
	Cleanup() error
}
```

Each has one method. None of them is required. A module implements the ones it needs and ignores the rest. A `static_response` with a fixed status and body has nothing to set up and nothing to check beyond what the decoder already did, so it may implement none of them.

**Provision** is setup. The module receives a `caddy.Context` (Letter 11), through which it can get a logger, reach the storage, load its own child modules (that is where `LoadModule` from the last letter is called), and look up other apps. It fills in defaults for anything the config left empty, compiles what can be compiled ahead of time (a regular expression, a list of networks), and acquires what it needs. The comment above `Provisioner` in the source asks that provisioning be fast, "imperceptible running time", and that any side effect, "creating global state, any other allocations which require garbage collection, opening files, starting goroutines etc.", be undone by implementing `CleanerUpper`.

**Validate** is the check. It runs after `Provision`, when defaults are filled in, so it checks the module as it will actually run, not as it was written. It must not change anything; it only answers "this is sound" or returns an error that says why not.

**Cleanup** is the undoing. It is called when the module is no longer needed: when its configuration is replaced by a new one, or when the server stops, or when loading it failed partway.

The order is fixed, and the documentation states it: **New → JSON decode → Provision → Validate → (the host module uses it) → Cleanup.** And here is the important part, from `LoadModuleByID` in `context.go`: if `Provision` fails, Caddy calls `Cleanup` (if the module has one) before returning the error, because "incomplete provisioning could have left state dangling"; and if `Validate` fails, Caddy also calls `Cleanup`, because "the module was already provisioned". The error messages are built in the same two places, so you will recognize them in your logs: a provisioning failure reads `provision <module>: <reason>`, and a validation failure reads `<module>: invalid configuration: <reason>`.

```text
 New()            fresh empty instance
   |
 decode JSON      strict: unknown fields are errors
   |
 Provision(ctx)   defaults, child modules, resources ----- error --> Cleanup(), refuse
   |
 Validate()       check the provisioned whole ---------- error --> Cleanup(), refuse
   |
 in office        used by its host module
   |
 Cleanup()        when the config is unloaded
```

How does Caddy call a method the module may not have? With Go's **type assertion** on an interface, which asks at run time "does this value also implement that interface?":

```go
if prov, ok := val.(Provisioner); ok {
	err = prov.Provision(ctx)
	// ...
}
```

This is the *optional interface* pattern, and it is one of the reasons Go's interfaces are so well suited to plugin systems. The module interface says only "you have a name"; the lifecycle interfaces say "you may also be set up, checked and cleaned up". A module opts in to each by implementing one method. No base class, no registration of hooks, no flags. Small interfaces, composed: Law II again.

There is a danger in optional interfaces, and Caddy's plugin authors guard against it with a small idiom. Suppose you write `func (m Middleware) Provision(ctx caddy.Context) error` with a value receiver where you meant a pointer receiver, or misspell `Provison`. Nothing fails to compile. The type assertion quietly returns `ok == false`, your provisioning never runs, and you discover it in production. The guard is to assert at compile time that your type implements the interfaces you intend. The documentation's example plugin, `visitor_ip`, ends with exactly this:

```go
var (
	_ caddy.Provisioner           = (*Middleware)(nil)
	_ caddy.Validator             = (*Middleware)(nil)
	_ caddyhttp.MiddlewareHandler = (*Middleware)(nil)
	_ caddyfile.Unmarshaler       = (*Middleware)(nil)
)
```

Each line declares a variable named `_`, which Go discards, of an interface type, initialized with a nil pointer of your type. If `*Middleware` does not implement `caddy.Provisioner`, the program does not compile. The cost at run time is nothing. These are called **interface guards**, and every module you write should have them.

Here is the smallest version of the whole lifecycle in plain Go, with our own interfaces (our `Provision` takes no context, because we have not built one yet):

```go
func load(name string, m any) error {
	if p, ok := m.(Provisioner); ok {
		if err := p.Provision(); err != nil {
			cleanup(m)
			return fmt.Errorf("provision %s: %v", name, err)
		}
	}
	if v, ok := m.(Validator); ok {
		if err := v.Validate(); err != nil {
			cleanup(m)
			return fmt.Errorf("%s: invalid configuration: %v", name, err)
		}
	}
	return nil
}
```

Notice what the strict ordering buys. Because `Validate` runs after `Provision`, a module can check its defaults, not only its input. Because `Cleanup` runs on every failure after `Provision` began, a module that opened something can be sure it will be closed. And because no module serves until *all* modules in the config have provisioned and validated, a configuration with one bad module never serves at all, which is the first half of Law III. The second half, keeping the old configuration serving while the new one is tried, is Letter 12.

Where it lives: the three interfaces are in `modules.go`. The lifecycle, including the cleanup on failure and the two error formats, is in `LoadModuleByID` in `context.go`. The interface guards and the `Provision`, `Validate` and `ServeHTTP` methods of a real module are in the documentation's "Extending Caddy" example, which Letter 48 builds and runs.

Now the court. No one becomes a chief, or a linguist of the court, by being named alone. There is the selection, and then there is the installation, and between them the candidate must be prepared: taught the history and the oaths, shown the regalia, given what belongs to the office. Then, before the assembled elders, he swears the oath of office, and the elders judge whether the oath was properly sworn, whether the candidate is fit, whether all is in order; only then is he installed. If, after he has been given the regalia and the keys of the stool room, the elders find him unfit, the regalia are taken back before anything else is done; nothing given to a rejected candidate is left with him. And when, years later, he leaves the office, he returns what was given. Map it. `New` is the selection of a person for a title. Decoding the JSON is giving him his instructions. `Provision` is the preparation: the regalia handed over, the knowledge given, the defaults of the office made his. `Validate` is the oath and the elders' judgment, which comes after the preparation because the elders judge the prepared man, not the raw candidate. `Cleanup` is the return of the regalia, whether at the end of a long tenure or immediately upon rejection. And the interface guard is the requirement, settled before the ceremony is ever held, that a candidate for a title be of the lineage from which that title is filled.

**The practitioner's secret:** when you write a module, put anything that can fail in `Provision` or `Validate`, never in `ServeHTTP`. A regular expression compiled in `Provision` fails once, at load time, with a clear message, and the old config keeps serving. The same expression compiled per request fails on every request, in front of customers, after the reload has already succeeded. Load time is the cheapest moment in a server's life to be wrong.

**To rebuild it in any language:** give every module optional setup, check and teardown steps, run them in the fixed order construct, decode, set up, check, use, tear down; if setup or check fails, run teardown at once and refuse the module; and let no module serve until every module of the same configuration has passed its check.

Your turn. Write `load`, the oath of office for okyeame's modules. Three Bonwire modules come to be installed: a file server that may be given no root (its `Provision` fills in `/srv/bonwire/site`) but must end up with an absolute root; a reverse proxy that opens a connection pool when provisioned, must have at least one upstream, and must close the pool if it is refused; and a `respond` that implements none of the interfaces. The starting code installs everyone without any ceremony.

```go-exercise
//! task: Write load for okyeame: print "load <name>"; if the module is a Provisioner, call Provision, and on error run cleanup and return "provision <name>: <err>"; then if it is a Validator, call Validate, and on error run cleanup and return "<name>: invalid configuration: <err>"; on success print "in office: <name>". Use type assertions for the optional interfaces; a module with none of them goes straight into office.
//! expect: load file_server
//! expect: provision file_server
//! expect: validate file_server
//! expect: in office: file_server
//! expect: load respond
//! expect: in office: respond
//! expect: load reverse_proxy
//! expect: provision reverse_proxy (open pool)
//! expect: validate reverse_proxy
//! expect: in office: reverse_proxy
//! expect: load file_server
//! expect: provision file_server
//! expect: validate file_server
//! expect: refused: file_server: invalid configuration: root "srv/bonwire" is not absolute
//! expect: load reverse_proxy
//! expect: provision reverse_proxy (open pool)
//! expect: validate reverse_proxy
//! expect: cleanup reverse_proxy (close pool)
//! expect: refused: reverse_proxy: invalid configuration: no upstreams
//! expect: root: /srv/bonwire/site
//! hint: if p, ok := m.(Provisioner); ok { ... } asks at run time whether m has a Provision method; cleanup(m) already does the same for CleanerUpper.
package main

import (
	"errors"
	"fmt"
	"strings"
)

type Provisioner interface{ Provision() error }
type Validator interface{ Validate() error }
type CleanerUpper interface{ Cleanup() error }

// FileServer gets a default root when given none; the root must be absolute.
type FileServer struct{ Root string }

func (f *FileServer) Provision() error {
	fmt.Println("provision file_server")
	if f.Root == "" {
		f.Root = "/srv/bonwire/site"
	}
	return nil
}

func (f *FileServer) Validate() error {
	fmt.Println("validate file_server")
	if !strings.HasPrefix(f.Root, "/") {
		return fmt.Errorf("root %q is not absolute", f.Root)
	}
	return nil
}

// Proxy opens a pool of connections when provisioned; it must close them if it is not used.
type Proxy struct{ Upstreams []string }

func (p *Proxy) Provision() error {
	fmt.Println("provision reverse_proxy (open pool)")
	return nil
}

func (p *Proxy) Validate() error {
	fmt.Println("validate reverse_proxy")
	if len(p.Upstreams) == 0 {
		return errors.New("no upstreams")
	}
	return nil
}

func (p *Proxy) Cleanup() error {
	fmt.Println("cleanup reverse_proxy (close pool)")
	return nil
}

// Respond needs no oath: it implements none of the optional interfaces.
type Respond struct{ Body string }

// cleanup undoes what Provision did, if the module knows how.
func cleanup(m any) {
	if c, ok := m.(CleanerUpper); ok {
		c.Cleanup()
	}
}

// load runs the oath of office: Provision, then Validate; if either fails, Cleanup.
func load(name string, m any) error {
	fmt.Println("load", name)
	return nil
}

var (
	_ Provisioner  = (*FileServer)(nil)
	_ Validator    = (*FileServer)(nil)
	_ Provisioner  = (*Proxy)(nil)
	_ Validator    = (*Proxy)(nil)
	_ CleanerUpper = (*Proxy)(nil)
)

func main() {
	fs := &FileServer{}
	steps := []struct {
		name string
		m    any
	}{
		{"file_server", fs},
		{"respond", &Respond{Body: "Akwaaba"}},
		{"reverse_proxy", &Proxy{Upstreams: []string{"localhost:9001", "localhost:9002"}}},
		{"file_server", &FileServer{Root: "srv/bonwire"}},
		{"reverse_proxy", &Proxy{}},
	}
	for _, s := range steps {
		if err := load(s.name, s.m); err != nil {
			fmt.Println("refused:", err)
		}
	}
	fmt.Println("root:", fs.Root)
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
	"strings"
)

type Provisioner interface{ Provision() error }
type Validator interface{ Validate() error }
type CleanerUpper interface{ Cleanup() error }

// FileServer gets a default root when given none; the root must be absolute.
type FileServer struct{ Root string }

func (f *FileServer) Provision() error {
	fmt.Println("provision file_server")
	if f.Root == "" {
		f.Root = "/srv/bonwire/site"
	}
	return nil
}

func (f *FileServer) Validate() error {
	fmt.Println("validate file_server")
	if !strings.HasPrefix(f.Root, "/") {
		return fmt.Errorf("root %q is not absolute", f.Root)
	}
	return nil
}

// Proxy opens a pool of connections when provisioned; it must close them if it is not used.
type Proxy struct{ Upstreams []string }

func (p *Proxy) Provision() error {
	fmt.Println("provision reverse_proxy (open pool)")
	return nil
}

func (p *Proxy) Validate() error {
	fmt.Println("validate reverse_proxy")
	if len(p.Upstreams) == 0 {
		return errors.New("no upstreams")
	}
	return nil
}

func (p *Proxy) Cleanup() error {
	fmt.Println("cleanup reverse_proxy (close pool)")
	return nil
}

// Respond needs no oath: it implements none of the optional interfaces.
type Respond struct{ Body string }

// cleanup undoes what Provision did, if the module knows how.
func cleanup(m any) {
	if c, ok := m.(CleanerUpper); ok {
		c.Cleanup()
	}
}

// load runs the oath of office: Provision, then Validate; if either fails, Cleanup.
func load(name string, m any) error {
	fmt.Println("load", name)
	if p, ok := m.(Provisioner); ok {
		if err := p.Provision(); err != nil {
			cleanup(m)
			return fmt.Errorf("provision %s: %v", name, err)
		}
	}
	if v, ok := m.(Validator); ok {
		if err := v.Validate(); err != nil {
			cleanup(m)
			return fmt.Errorf("%s: invalid configuration: %v", name, err)
		}
	}
	fmt.Println("in office:", name)
	return nil
}

var (
	_ Provisioner  = (*FileServer)(nil)
	_ Validator    = (*FileServer)(nil)
	_ Provisioner  = (*Proxy)(nil)
	_ Validator    = (*Proxy)(nil)
	_ CleanerUpper = (*Proxy)(nil)
)

func main() {
	fs := &FileServer{}
	steps := []struct {
		name string
		m    any
	}{
		{"file_server", fs},
		{"respond", &Respond{Body: "Akwaaba"}},
		{"reverse_proxy", &Proxy{Upstreams: []string{"localhost:9001", "localhost:9002"}}},
		{"file_server", &FileServer{Root: "srv/bonwire"}},
		{"reverse_proxy", &Proxy{}},
	}
	for _, s := range steps {
		if err := load(s.name, s.m); err != nil {
			fmt.Println("refused:", err)
		}
	}
	fmt.Println("root:", fs.Root)
}
```

The lifecycle of a module fits on an index card: made, instructed, prepared, examined, used, released. Yet it carries a hard-won wisdom: that preparation must come before judgment, that judgment must come before service, and that whatever was given must be returned when the office ends, whether in honour or in rejection. Human institutions learned this over centuries of installing chiefs and judges and priests. Software learned it over decades of servers that leaked file handles and half-started services. That both arrived at the same order is no accident. It is the shape any trustworthy installation must have, waiting to be found by anyone who asks how a stranger can be safely given power.

---

### Letter 10: On Apps and the Durbar of Departments

Dear Reader,

We have seen modules made, filled, prepared and sworn in. But a handler does not serve anything by itself; it waits inside a route, inside a server, for a request to be handed to it. Something must open the sockets, accept the connections, and call the handlers. Something else must obtain certificates on a schedule, whether or not any request arrives. These are not handlers; they are the departments that run. In Caddy they are called **apps**, and they are the top of the module tree. This letter is about what an app is, which apps the standard Caddy has, how they start and stop together, and how they find one another.

An app is a module that also implements this interface, from `caddy.go`:

```go
type App interface {
	Start() error
	Stop() error
}
```

Two methods. `Start` begins the app's work and must return promptly, leaving the work running in goroutines: the HTTP app opens its listeners and starts serving; the TLS app starts its certificate maintenance. `Stop` ends the work. The interface does not say how; each app knows its own business.

App modules live in the empty namespace, so their IDs are single words. In the standard build there are four:

```text
http     the HTTP servers: listeners, routes, handlers. Everything you have seen in the Bonwire JSON.
tls      certificates: automation policies, issuers, the certificate cache, on-demand decisions,
         session ticket keys, connection policies.
pki      the local certificate authorities, such as the one that signs ledger.dwa.internal.
events   a small event bus: modules emit events ("started", "healthy", "unhealthy", ...)
         and handlers can subscribe to them.
```

The top-level `apps` object in the JSON is a map from these IDs to their configs; that is why its type in `caddy.Config` is a `ModuleMap` tagged with an empty namespace:

```go
AppsRaw ModuleMap `json:"apps,omitempty" caddy:"namespace="`
```

A third party may add apps of its own, a TCP proxy, say, or a dynamic DNS updater. Each is a module in the empty namespace with `Start` and `Stop`, and Caddy runs it exactly as it runs `http`.

Now, departments of one court must work together. The HTTP app knows the hostnames of the sites, because they are in its routes; the TLS app knows how to obtain certificates. Automatic HTTPS needs both: it must take the names from the HTTP app's routes and give them to the TLS app to manage. How does one app reach another? Through the context, with this method:

```go
func (ctx Context) App(name string) (any, error)
```

`ctx.App("tls")` returns the TLS app of the configuration being loaded. If the TLS app has already been loaded and provisioned, it is returned; if not, it is loaded and provisioned on the spot, and if the configuration has no `tls` section at all, a TLS app with default settings is made. The HTTP app calls exactly this during its own provisioning, in `modules/caddyhttp/app.go`, so that it can hand its names to the TLS app. The internal certificate issuer, which signs certificates for names like `ledger.dwa.internal`, calls `ctx.App("pki")` in `modules/caddytls/internalissuer.go` to reach the local CA. A sibling method, `AppIfConfigured`, returns an app only if the configuration actually named it, for modules that want to cooperate with another app but not to conjure one into existence. The returned value is `any`, and the caller asserts it to the concrete type it expects, such as `*caddytls.TLS`. This is how departments that know nothing of each other's insides can still call on one another: by name, through the court, not by reaching into each other's rooms.

Now the order of a load, and here we must be exact, because this is where Law III begins to take shape in code. The function `run` in `caddy.go` does two things in sequence. First it calls `provisionContext`, which, among other things, **loads and provisions every app** named in the config. If any app fails to provision, nothing has started; the new configuration is abandoned and its context cancelled, which cleans up whatever was provisioned. Then, only if every app provisioned, it calls `Start` on each app. Here is the heart of it, exactly as written:

```go
started := make([]string, 0, len(ctx.cfg.apps))
for name, a := range ctx.cfg.apps {
	err := a.Start()
	if err != nil {
		// an app failed to start, so we need to stop
		// all other apps that were already started
		for _, otherAppName := range started {
			err2 := ctx.cfg.apps[otherAppName].Stop()
			if err2 != nil {
				err = fmt.Errorf("%v; additionally, aborting app %s: %v",
					err, otherAppName, err2)
			}
		}
		return fmt.Errorf("%s app module: start: %v", name, err)
	}
	started = append(started, name)
}
```

Read it closely, because three things in it are worth knowing.

First, `ctx.cfg.apps` is a Go map, and **Go maps iterate in random order**. So the apps of a Caddy config are started in no fixed order. You may not rely on `tls` starting before `http` or after. Each app must be written so that it can start whatever the order. This is a deliberate kind of humility in the design: since nobody promised an order, nobody can come to depend on one.

Second, if one app fails to start, the apps already started are stopped, so the new configuration never runs half-started. Real Caddy stops them in the order they were started. In our exercise we shall stop them in reverse, last started first, which is the more common discipline in systems that open things in layers (the same discipline as Go's `defer`, which runs in reverse). Both are correct here, because Caddy's apps do not depend on each other's start order; when you build systems whose parts *do* depend on each other, reverse order is the safe default.

Third, the error is wrapped with the app's name: `http app module: start: ...`. When a reload fails because port 80 is held by another program, this is the message you will see, nested inside the admin API's reply. I made it happen on a test machine, where something else held port 80, by asking a running Caddy to load a config whose site needed an HTTP listener there; `caddy reload` answered:

```text
caddy responded with error: HTTP 400: {"error":"loading config: loading new config: http app module: start: listening on :80: listen tcp :80: bind: address already in use"}
```

Each layer of the message is a layer of the code: the admin endpoint, the load, the new config, the app, its start, the listen, and finally the operating system's own words. Errors as values, wrapped at each level with what that level knows: that is how a message can lead you from the API to the system call in one line. And the most important fact about that failure is what it did *not* do: the old configuration was still serving the moment before, and it went on serving the moment after.

When a configuration is retired, normally or on shutdown, `unsyncedStop` in `caddy.go` calls `Stop` on each of its apps, again in map order, then cancels its context, which triggers every module's `Cleanup`. For the HTTP app, `Stop` means: stop accepting new connections, let in-flight requests finish, and close. How long it waits for them is the HTTP app's `grace_period`; its default is zero, which in Caddy means the grace period is *eternal*: Caddy waits as long as the requests take. (A service manager may not wait so patiently; the systemd unit that ships with the package gives Caddy five seconds to stop before it kills the process. Letter 47 returns to this.)

Here is the smallest version of "start everything or nothing":

```go
func startAll(names []string, apps map[string]App) error {
	var started []string
	for _, name := range names {
		if err := apps[name].Start(); err != nil {
			for i := len(started) - 1; i >= 0; i-- {
				apps[started[i]].Stop()
			}
			return fmt.Errorf("%s app module: start: %v", name, err)
		}
		started = append(started, name)
	}
	return nil
}
```

We pass the order in as a slice so that our output is the same on every run; Caddy, as you saw, does not promise one.

Where it lives: the `App` interface, `run`, `provisionContext` and `unsyncedStop` are in `caddy.go`. `Context.App` and `AppIfConfigured` are in `context.go`. The HTTP app is `modules/caddyhttp/app.go`; the TLS app is `modules/caddytls/tls.go`; the PKI app is in `modules/caddypki/`.

Now the court. A great durbar is not one person's affair. When the Asantehene sits in state, many departments of the court must be in their places together: the drummers, the horn-blowers, the umbrella-bearers, the akyeame with their staffs, the stool-carriers, the keepers of the regalia, the chiefs of the divisions with their own retinues. Each department knows its own work and begins it on the signal; none of them needs to know how the others do theirs. If the drummers need the horn-blowers to answer them, they call for them by their office, through the order of the court, not by walking into their ranks. And if, at the opening, one essential department cannot take its place, the stool-carriers have not come, say, the durbar is not held half-formed. Those who had already taken their places stand down, and the court keeps its previous order until the matter is set right; a ceremony that began half-made would be worse than one postponed. The apps are those departments. `Start` is taking one's place on the signal; `Stop` is standing down. `ctx.App("tls")` is the call for another department by its office. And the rule that a configuration either starts whole or is abandoned whole, with the previous one undisturbed, is the rule that the durbar is held complete or not at all.

**The practitioner's secret:** when a reload fails, read the error from the innermost colon outward. The last clause is the operating system or the library speaking (`bind: address already in use`, `permission denied`, `no such file or directory`); the clauses before it tell you which app and which step. Then remember that the failure changed nothing: dwa is still serving the old configuration, so you can fix the problem calmly instead of in a panic.

**To rebuild it in any language:** make the top-level components long-running services with start and stop; provision all of them before starting any; start them without relying on any order between them; if one fails to start, stop all that started and discard the new configuration; and let services find each other only by name through a shared context, which can create a needed service on demand.

Your turn. Start okyeame's departments for two configurations. The first starts cleanly. The second is tried while nginx still holds port 80, so the HTTP app refuses to start; the apps already started must be stopped, last started first, and the error must carry the app's name the way Caddy's does. The starting code returns the error but leaves the started apps running.

```go-exercise
//! task: Write startAll for okyeame: start each app in the given order; if one fails, stop every app already started, in reverse order (last started, first stopped), and return "<name> app module: start: <err>". If all start, return nil. Efua's second config fails because nginx holds port 80.
//! expect: -- the first durbar
//! expect: start pki
//! expect: start tls
//! expect: start http
//! expect: result: <nil>
//! expect: -- a new config, while nginx holds port 80
//! expect: start pki
//! expect: start tls
//! expect: start http failed: listening on :80: address already in use
//! expect: stop tls
//! expect: stop pki
//! expect: result: http app module: start: listening on :80: address already in use
//! hint: Keep a slice of the names already started; on failure, walk it from the end with for i := len(started) - 1; i >= 0; i--.
package main

import (
	"errors"
	"fmt"
)

type App interface {
	Start() error
	Stop() error
}

// department is an app that prints what it does; fail makes its Start refuse.
type department struct {
	name string
	fail error
}

func (d *department) Start() error {
	if d.fail != nil {
		fmt.Println("start", d.name, "failed:", d.fail)
		return d.fail
	}
	fmt.Println("start", d.name)
	return nil
}

func (d *department) Stop() error {
	fmt.Println("stop", d.name)
	return nil
}

// startAll opens the durbar: start each app in order; if one fails,
// stop those already started, the last-started first, and report the failure.
func startAll(names []string, apps map[string]App) error {
	var started []string
	for _, name := range names {
		if err := apps[name].Start(); err != nil {
			return fmt.Errorf("%s app module: start: %v", name, err)
		}
		started = append(started, name)
	}
	return nil
}

func main() {
	order := []string{"pki", "tls", "http"}

	fmt.Println("-- the first durbar")
	good := map[string]App{
		"pki":  &department{name: "pki"},
		"tls":  &department{name: "tls"},
		"http": &department{name: "http"},
	}
	fmt.Println("result:", startAll(order, good))

	fmt.Println("-- a new config, while nginx holds port 80")
	bad := map[string]App{
		"pki":  &department{name: "pki"},
		"tls":  &department{name: "tls"},
		"http": &department{name: "http", fail: errors.New("listening on :80: address already in use")},
	}
	fmt.Println("result:", startAll(order, bad))
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
)

type App interface {
	Start() error
	Stop() error
}

// department is an app that prints what it does; fail makes its Start refuse.
type department struct {
	name string
	fail error
}

func (d *department) Start() error {
	if d.fail != nil {
		fmt.Println("start", d.name, "failed:", d.fail)
		return d.fail
	}
	fmt.Println("start", d.name)
	return nil
}

func (d *department) Stop() error {
	fmt.Println("stop", d.name)
	return nil
}

// startAll opens the durbar: start each app in order; if one fails,
// stop those already started, the last-started first, and report the failure.
func startAll(names []string, apps map[string]App) error {
	var started []string
	for _, name := range names {
		if err := apps[name].Start(); err != nil {
			for i := len(started) - 1; i >= 0; i-- {
				apps[started[i]].Stop()
			}
			return fmt.Errorf("%s app module: start: %v", name, err)
		}
		started = append(started, name)
	}
	return nil
}

func main() {
	order := []string{"pki", "tls", "http"}

	fmt.Println("-- the first durbar")
	good := map[string]App{
		"pki":  &department{name: "pki"},
		"tls":  &department{name: "tls"},
		"http": &department{name: "http"},
	}
	fmt.Println("result:", startAll(order, good))

	fmt.Println("-- a new config, while nginx holds port 80")
	bad := map[string]App{
		"pki":  &department{name: "pki"},
		"tls":  &department{name: "tls"},
		"http": &department{name: "http", fail: errors.New("listening on :80: address already in use")},
	}
	fmt.Println("result:", startAll(order, bad))
}
```

Four departments, each knowing only its own work and the names of the others, and between them they keep a market's web presence encrypted, routed and alive, without any of them holding the whole picture. That is how every large undertaking that lasts is arranged: not by one mind that knows everything, but by departments with clear duties, a common way of calling on each other, and a rule that the whole begins together or not at all. The durbar at Kumasi and the configuration on dwa obey the same law because both are answers to the same question, how many independent parts can act as one, and there are not many good answers to that question.

---

### Letter 11: On the Context and the Sweeping of the Courtyard

Dear Reader,

Twice now I have mentioned "the context" without explaining it: modules receive it in `Provision`, apps find each other through it, and "cancelling" it triggers `Cleanup`. This letter is about that object, because it is the thread on which a whole configuration's life is strung, and because the pattern it embodies, *everything acquired during a lifetime is released when the lifetime ends*, is one of the most useful you will ever learn.

Start with Go's own `context.Context`, from the standard library. It is an interface for carrying three things across function calls and goroutines: a **cancellation signal** (a channel, `Done()`, that is closed when the work should stop), an optional **deadline**, and a small bag of **request-scoped values**. You make a cancellable context with `context.WithCancel(parent)` or, since Go 1.20, `context.WithCancelCause(parent)`, which also records *why* it was cancelled; you get back the new context and a function that cancels it. Cancelling a parent cancels all its children. Any goroutine that holds the context can `select` on `ctx.Done()` and stop its work when the channel closes. This is how a Go program tells a tree of goroutines, all at once, "this work is over".

Caddy builds its own `Context` on top of that. Here is the relevant part of its definition: `caddy.Context` embeds `context.Context`, so it *is* a Go context and can be passed anywhere one is expected, and it adds methods and private fields of its own. The methods you will use most:

```text
ctx.App(name)                    get another app (Letter 10)
ctx.LoadModule(struct, field)    open the sealed letters in a field (Letter 8)
ctx.Logger()                     a structured logger named for the calling module
ctx.Storage()                    the configured storage (certificates, locks; Letter 36)
ctx.OnCancel(func())             run this function when the context is cancelled
ctx.OnExit(func(context.Context)) run this when the process exits
```

The central rule is this: **every configuration load gets a new context, and that context is cancelled when that configuration is unloaded.** When Efua reloads dwa's config, the new config is provisioned in a fresh context; when the new one is running, the old context is cancelled. Cancellation closes its `Done()` channel, so any goroutine of the old config that was watching it stops; it runs every function registered with `OnCancel`; and it calls `Cleanup` on every module instance that was loaded in that context and implements `CleanerUpper`.

That last part is subtle and elegant. How does the context know which modules to clean up? Because every module is loaded *through* the context. `LoadModuleByID`, after a module has provisioned and validated successfully, records it in the context's own list of instances:

```go
ctx.moduleInstances[id] = append(ctx.moduleInstances[id], val)
```

and the cancel function that `NewContextWithCause` builds walks the cleanup functions and then those instances:

```go
wrappedCancel := func(cause error) {
	cancel(cause)

	for _, f := range ctx.cleanupFuncs {
		f()
	}

	for modName, modInstances := range newCtx.moduleInstances {
		for _, inst := range modInstances {
			if cu, ok := inst.(CleanerUpper); ok {
				err := cu.Cleanup()
				if err != nil {
					log.Printf("[ERROR] %s (%p): cleanup: %v", modName, inst, err)
				}
			}
		}
	}
}
```

(That is exactly the source, from `context.go`.) Notice two honest details. The `OnCancel` functions run in the order they were registered. The module instances are kept in a map, so they are cleaned up in no fixed order. Real Caddy can afford this because its modules are written not to depend on each other's cleanup order. In our exercise, as in most code you will write, we shall run cleanups in *reverse* order of registration, the last thing opened being the first thing closed, because when one resource is built on another (a listener on a log file, a lock on a storage connection), reverse order is the order that never pulls the floor out from under something still standing. Go's `defer` statement works the same way, for the same reason.

The context's lifetime is what makes failed loads clean. Recall from Letter 10: if provisioning fails halfway, or an app fails to start, the new context is cancelled. Everything that was opened under it, every module that provisioned successfully before the failure, every `OnCancel` registered along the way, is swept up. Nothing of the failed config remains. And the old config, which has its own context that nobody cancelled, keeps running untouched. Two configurations can exist side by side in one process precisely because each has its own context, and each context knows exactly what belongs to it.

Here is the smallest version, in plain Go: a context that records cleanups and runs them once, in reverse, when cancelled.

```go
type Context struct {
	context.Context
	cleanups []func()
	cancel   context.CancelCauseFunc
	swept    bool
}

func (c *Context) OnCancel(f func()) { c.cleanups = append(c.cleanups, f) }

func (c *Context) Cancel(cause error) {
	if c.swept {
		return
	}
	c.swept = true
	c.cancel(cause)
	for i := len(c.cleanups) - 1; i >= 0; i-- {
		c.cleanups[i]()
	}
}
```

The `swept` flag matters. Cancellation may be requested twice: once because a load failed, and again by a deferred call on the way out. Go's own cancel functions are safe to call twice; ours must be too, or a listener would be closed twice, and a lock released that someone else may by then hold.

Where it lives: `caddy.Context`, `NewContext`, `NewContextWithCause`, `OnCancel`, `LoadModule` and `LoadModuleByID` are in `context.go`. Where a config's context is created and where it is cancelled, on success and on failure, is in `caddy.go`, in `provisionContext`, `run` and `unsyncedStop`.

Now the court. When a great gathering is held in the palace courtyard, much is brought out for it: the state umbrellas are raised, the stools set in their places, mats laid, drums carried from their house, the regalia brought from the treasury. Each department that brings something out knows what it brought, and when the gathering ends, a rule older than anyone present governs what happens next: the courtyard is swept, and everything that came out goes back. The umbrellas are lowered and furled, the drums returned to their house, the regalia counted back into the treasury. It is done in the reverse of the setting out, for the umbrella cannot be stored until the stool beneath it is lifted, and the treasury cannot be shut until the last item of regalia is inside. And if a gathering is called off after the preparations began, because a messenger arrived with news that ended it, the same sweeping happens at once, over whatever had been set out so far. Nothing is left lying in the courtyard for the next gathering to stumble over. The context is the gathering's lifetime; `OnCancel` is each department noting what it carried out; cancellation is the sweeping; and the rule that a gathering called off midway is swept as completely as one that ran to its end is the reason a failed configuration leaves no trace in Caddy.

**The practitioner's secret:** if you write a module that starts a goroutine, give that goroutine the module's context and make it return when `ctx.Done()` closes. A goroutine that ignores the context outlives its configuration. After a hundred reloads you have a hundred of them, each holding memory, some still writing logs about upstreams that no longer exist. This is the most common leak in Caddy plugins, and it is prevented by one `select`.

**To rebuild it in any language:** give each configuration load its own lifetime object; acquire every resource through it, registering how to release that resource; when the configuration is retired, or its load fails at any point, release everything registered under it, exactly once; and never let one configuration's lifetime release another's resources.

Your turn. Build okyeame's context and use it for a load that fails. The load opens a log file, the storage and a listener on `:443`, registering the undo for each, and then fails at the listener on `:80`. Cancelling must close the three in reverse order, exactly once, even though `Cancel` is called a second time afterwards, and the cause of the cancellation must be retrievable with `context.Cause`. The starting code closes in the order of opening, and closes everything again on the second call.

```go-exercise
//! task: Make okyeame's Context.Cancel sweep the courtyard: the first call cancels the Go context with its cause and runs the recorded cleanups in reverse order of registration (last opened, first closed); any later call does nothing. Efua's load fails at "listener :80" after opening three things.
//! expect: open log file
//! expect: open storage
//! expect: open listener :443
//! expect: close listener :443
//! expect: close storage
//! expect: close log file
//! expect: load failed: listener :80: failed
//! expect: cause: listener :80: failed
//! expect: done: true
//! hint: Use the swept field as a guard at the top of Cancel, then walk c.cleanups from len-1 down to 0.
package main

import (
	"context"
	"errors"
	"fmt"
)

// Context is one config's lifetime: a Go context plus the sweeping to do when it ends.
type Context struct {
	context.Context
	cleanups []func()
	cancel   context.CancelCauseFunc
	swept    bool
}

func NewContext(parent context.Context) *Context {
	c, cancel := context.WithCancelCause(parent)
	return &Context{Context: c, cancel: cancel}
}

// OnCancel records something to undo when this context ends.
func (c *Context) OnCancel(f func()) { c.cleanups = append(c.cleanups, f) }

// Cancel ends the context once: the last thing opened is the first thing closed.
func (c *Context) Cancel(cause error) {
	c.cancel(cause)
	for _, f := range c.cleanups {
		f()
	}
}

// load opens what a config needs, recording each undo, and fails at the step named fail.
func load(ctx *Context, steps []string, fail string) error {
	for _, s := range steps {
		if s == fail {
			return fmt.Errorf("%s: failed", s)
		}
		fmt.Println("open", s)
		name := s
		ctx.OnCancel(func() { fmt.Println("close", name) })
	}
	return nil
}

func main() {
	ctx := NewContext(context.Background())
	steps := []string{"log file", "storage", "listener :443", "listener :80"}
	if err := load(ctx, steps, "listener :80"); err != nil {
		ctx.Cancel(err)
		fmt.Println("load failed:", err)
		fmt.Println("cause:", context.Cause(ctx))
	}
	ctx.Cancel(errors.New("again"))
	fmt.Println("done:", ctx.Err() != nil)
}
```

```go-solution
package main

import (
	"context"
	"errors"
	"fmt"
)

// Context is one config's lifetime: a Go context plus the sweeping to do when it ends.
type Context struct {
	context.Context
	cleanups []func()
	cancel   context.CancelCauseFunc
	swept    bool
}

func NewContext(parent context.Context) *Context {
	c, cancel := context.WithCancelCause(parent)
	return &Context{Context: c, cancel: cancel}
}

// OnCancel records something to undo when this context ends.
func (c *Context) OnCancel(f func()) { c.cleanups = append(c.cleanups, f) }

// Cancel ends the context once: the last thing opened is the first thing closed.
func (c *Context) Cancel(cause error) {
	if c.swept {
		return
	}
	c.swept = true
	c.cancel(cause)
	for i := len(c.cleanups) - 1; i >= 0; i-- {
		c.cleanups[i]()
	}
}

// load opens what a config needs, recording each undo, and fails at the step named fail.
func load(ctx *Context, steps []string, fail string) error {
	for _, s := range steps {
		if s == fail {
			return fmt.Errorf("%s: failed", s)
		}
		fmt.Println("open", s)
		name := s
		ctx.OnCancel(func() { fmt.Println("close", name) })
	}
	return nil
}

func main() {
	ctx := NewContext(context.Background())
	steps := []string{"log file", "storage", "listener :443", "listener :80"}
	if err := load(ctx, steps, "listener :80"); err != nil {
		ctx.Cancel(err)
		fmt.Println("load failed:", err)
		fmt.Println("cause:", context.Cause(ctx))
	}
	ctx.Cancel(errors.New("again"))
	fmt.Println("done:", ctx.Err() != nil)
}
```

There is a moral beauty in a program that cleans up after itself completely, even when it fails. It is the quality we admire in a good host, a good craftsman, a good guest: to leave the place as it was found, so the next one can begin without first undoing your mess. The court learned it because gatherings are many and the courtyard is one. Caddy learned it because configurations are many and the process is one. A web server that has been reloaded ten thousand times and holds nothing it should have let go is a small monument to that old courtesy.

---

### Letter 12: On Reload and the Linguist Changed Mid-Durbar

Dear Reader,

We have arrived at the feature that, more than any other, makes Caddy pleasant to run: you can change its entire configuration while it is serving, without dropping a connection, and if the new configuration is bad, nothing changes at all. Efua can add a weaver's site, change the orders API's ports, or swap the file server's root in the middle of the Saturday rush, and no customer will see an error. This letter puts together everything Part II has built, modules, provisioning, apps, contexts, and adds the last piece: how a listening socket survives the change of configuration.

First, the ways to ask for a reload. All of them end in the same function.

```text
caddy reload --config /etc/caddy/Caddyfile      adapts the file, POSTs the JSON to /load
sudo systemctl reload caddy                      runs the unit's ExecReload, which is
                                                 caddy reload --config /etc/caddy/Caddyfile --force
curl -H "Content-Type: application/json" \
  --data-binary @caddy.json localhost:2019/load  the admin API directly (Part III)
kill -USR1 <pid>                                 only if the config was loaded from a file
                                                 on the command line and not changed through
                                                 the API since; otherwise ignored
```

And one that does *not* work: `kill -HUP`. Administrators of older servers reach for it by habit. Caddy logs SIGHUP as "not implemented" and ignores it. Use `caddy reload`.

Here is what happens when the new JSON arrives, step by step, in `caddy.go`:

```text
1. Compare: is the new JSON byte-identical to the running JSON?
     yes -> "config is unchanged"; do nothing (unless forced:
            caddy reload --force, or the API header Cache-Control: must-revalidate)
2. Decode strictly into a new Config.
3. provisionContext: a NEW context; open logs; load storage;
   load and provision every app and, through them, every module.
     failure -> cancel the new context (Cleanup everything it made);
                the old config never noticed. Return the error.
4. Start every app of the new config.
     failure -> stop the apps that started, cancel the new context;
                the old config is still serving. Return the error.
5. The new config is now running. Make it current.
6. unsyncedStop(old): Stop each old app; cancel the old context (Cleanup).
7. Autosave the new JSON (Letter 17).
```

Look at steps 4 to 6 together, because this is Law III, **load whole or not at all**: the new configuration is *fully* provisioned and *started* before anything of the old one is stopped. For a moment, two configurations are alive in one process. If anything fails before step 5, the new one is swept away and the old one goes on; that is the whole of "rollback". There is no separate rollback code, no restoring of a backup. Nothing was ever changed until everything was ready. The documentation states the promise plainly: "If the new config fails for any reason, the old config is rolled back into place without downtime."

But step 4 hides a puzzle that should trouble you. The old config is listening on `:443`. The new config also wants to listen on `:443`. In Letter 1 we learned that a second `bind` to a port already held fails with "address already in use". So how can the new config start while the old one still holds the port?

Caddy uses two mechanisms, depending on the platform. **On Unix systems** (Linux, macOS and the BSDs, though not Solaris), it sets the socket option `SO_REUSEPORT` on its listeners, which permits a second socket to bind an address and port that another socket already holds; the new config binds its own socket beside the old one, and when the old one closes, the kernel stops giving it new connections. **On other platforms**, such as Windows, it does not open a second socket at all: the new config is given the *same* socket as the old one, wrapped so that when the old config "closes" it, the close is faked, and the real socket is closed only when no config is using it any more.

On every platform, Caddy keeps count. Listeners are held in a package-level pool, `listenerPool`, keyed by network address, of a type called `UsagePool`, from `usagepool.go`:

```go
type UsagePool struct{...}
func NewUsagePool() *UsagePool
func (up *UsagePool) LoadOrNew(key any, construct Constructor) (value any, loaded bool, err error)
func (up *UsagePool) LoadOrStore(key, val any) (value any, loaded bool)
func (up *UsagePool) Delete(key any) (deleted bool, err error)
type Constructor func() (Destructor, error)
type Destructor interface { Destruct() error }
```

A usage pool is a map from a key, here a network address, to a value and a **reference count**. `LoadOrNew` either finds the value already under that key, adds one to its count, and returns it with `loaded == true`, or calls the constructor to make it, stores it with a count of one, and returns `loaded == false`. `Delete` subtracts one; when the count reaches zero, it removes the entry and calls the value's `Destruct`, which for a listener means really closing the socket. Here is the real `Delete`, with its lock handling:

```go
func (up *UsagePool) Delete(key any) (deleted bool, err error) {
	up.Lock()
	upv, ok := up.pool[key]
	if !ok {
		up.Unlock()
		return false, nil
	}
	refs := upv.refs.Add(-1)
	if refs == 0 {
		delete(up.pool, key)
		up.Unlock()
		upv.RLock()
		val := upv.value
		upv.RUnlock()
		if destructor, ok := val.(Destructor); ok {
			err = destructor.Destruct()
		}
		deleted = true
	} else {
		up.Unlock()
		if refs < 0 {
			panic(fmt.Sprintf("deleted more than stored: %#v (usage: %d)",
				upv.value, upv.refs.Load()))
		}
	}
	return deleted, err
}
```

Notice two things. The destructor runs *after* the pool's lock is released, so a slow close does not block every other config operation. And a count that goes below zero is a panic, because it can only mean a bug: someone released a listener they never held.

Follow a reload of dwa through the pool. The old config holds `:443` and `:80`. The new one, which Efua has now written, keeps `:443` and adds `:8443` for a staging site, and no longer needs `:80` (imagine she has turned off the HTTP redirects for some test).

```text
                         :443          :80           :8443
old config starts        open (1)      open (1)
new config starts        reuse (2)                   open (1)
old config stops         (1)           close         (1)
                         ^ the socket never closed; no connection was refused
```

The socket on `:443` was never closed. Its count went from one to two and back to one. A customer opening the shop during the reload was accepted by the same kernel queue the whole time. The socket on `:80`, which only the old config wanted, closed exactly when its last user let go.

What happens to requests already in flight on the old configuration when it stops? Its HTTP servers are told to shut down gracefully: they stop accepting new connections, and each existing request is allowed to finish. The HTTP app's `grace_period` bounds how long this may take; its default of zero means "as long as it takes". Two kinds of connection need special mention. Long-lived WebSocket connections, like those of the Nostr relay at `relay.bonwire.example`, are **closed on reload by default**; the reverse proxy's `stream_close_delay` setting lets them live on for a while after a reload so that not every client reconnects at the same instant. And certificate operations in progress, an ACME order half-way through, are aborted by a reload; the new configuration's certificate management takes up the work.

Other modules use the same pool idea for their own shared state. A module whose instances overlap during a reload (the old instance is still running while the new one is provisioned) must not, for example, open two connection pools to the same database or start two background timers for the same job. The documentation says it directly: during a reload, new module instances are started before old ones stop, so instances overlap; use `caddy.UsagePool` for shared global state.

Where it lives: the reload sequence is in `caddy.go` (`changeConfig`, `unsyncedDecodeAndRun`, `run`, `unsyncedStop`). The usage pool is `usagepool.go`. The listener pool and the network-address types are in `listeners.go`; the `SO_REUSEPORT` code is in `listen_unix.go`; the shared, fake-closing listener for other platforms is in `listen.go`. The signals are handled in `sigtrap.go` and `sigtrap_posix.go`.

Now the court. During a long durbar, the okyeame on duty may need to be relieved: the gathering has run for hours, or another linguist with knowledge of a particular matter must speak. The court does not stop the durbar for this. The chief does not rise, the drummers do not fall silent, the petitioners waiting in line are not sent home. The new linguist is prepared away from the centre, instructed in the matters at hand, given his staff; he comes to stand beside the one on duty, and for a moment there are two linguists at the chief's side. Only when the new one is ready to speak does the old one hand over and withdraw. The staff, the symbol of the office, need not even change hands; it is the same office continuing, the same voice of the same stool. A petition that the old linguist had begun to carry, he finishes carrying before he withdraws. And if the new linguist, on arriving, proves unready, if he does not know the matter or cannot speak the proverbs, he is not put on duty: the one already speaking continues, and the gathering never knew that a change was attempted. Map it exactly. The new configuration provisioned in its own context is the new linguist prepared apart. The moment when both configurations run is the two linguists side by side. The listening socket whose reference count goes from one to two and back is the staff that never changes hands, because the gate itself never closes. In-flight requests finished by the old servers are petitions the old linguist carries to their end. And a failed reload, swept away while the old configuration serves on, is the unready linguist who is never put on duty.

**The practitioner's secret:** never apply a configuration change by stopping and starting Caddy. `caddy stop` followed by `caddy start` drops every connection, closes every socket, and if the new config is broken, leaves you with no server at all. `caddy reload` (or `systemctl reload caddy`) keeps the sockets, keeps the old config serving if the new one fails, and tells you why. And remember that an identical config is not reloaded; if you need Caddy to re-read a certificate file that changed on disk while the config did not, use `caddy reload --force`.

**To rebuild it in any language:** build the new configuration completely, in its own lifetime, before touching the old; start it while the old still runs; share sockets between the two through a reference-counted pool keyed by address, closing a socket only when its count reaches zero; then stop the old configuration gracefully and release its references. If any step before the switch fails, discard the new configuration and leave the old one exactly as it was.

Your turn. Build okyeame's usage pool and use it to run Efua's reload. `LoadOrNew` must reuse a value already in the pool and count the new user; `Delete` must count down and destroy the value only when its last user lets go. The starting code destroys the listener on the first `Delete`, so the old config's stopping would close `:443` under the new config's feet.

```go-exercise
//! task: Make okyeame's UsagePool reference-counted so dwa can reload without closing its sockets. LoadOrNew already counts; fix Delete so it subtracts one from the entry's refs and only when refs reaches zero removes the entry and calls Destruct (outside the lock), returning deleted=true; otherwise it returns false. The old config holds :443 and :80; the new one holds :443 and :8443.
//! expect: old config starts
//! expect: open :443
//! expect: open :80
//! expect: new config starts
//! expect: reuse :443
//! expect: open :8443
//! expect: :443 held by 2
//! expect: :80 held by 1
//! expect: :8443 held by 1
//! expect: old config stops
//! expect: close :80
//! expect: :443 held by 1
//! expect: :8443 held by 1
//! expect: new config stops
//! expect: close :443
//! expect: close :8443
//! expect: listeners left: 0
//! hint: Decrement e.refs first; if it is still above zero, unlock and return false; only at zero delete the key and call e.value.Destruct().
package main

import (
	"fmt"
	"sort"
	"sync"
)

type Destructor interface{ Destruct() error }
type Constructor func() (Destructor, error)

type entry struct {
	refs  int
	value Destructor
}

// UsagePool counts how many configs hold each value; the value dies when the count reaches zero.
type UsagePool struct {
	mu   sync.Mutex
	pool map[any]*entry
}

func NewUsagePool() *UsagePool { return &UsagePool{pool: map[any]*entry{}} }

func (up *UsagePool) LoadOrNew(key any, construct Constructor) (value any, loaded bool, err error) {
	up.mu.Lock()
	defer up.mu.Unlock()
	if e, ok := up.pool[key]; ok {
		e.refs++
		return e.value, true, nil
	}
	v, err := construct()
	if err != nil {
		return nil, false, err
	}
	up.pool[key] = &entry{refs: 1, value: v}
	return v, false, nil
}

func (up *UsagePool) Delete(key any) (deleted bool, err error) {
	up.mu.Lock()
	e, ok := up.pool[key]
	if !ok {
		up.mu.Unlock()
		return false, nil
	}
	delete(up.pool, key)
	up.mu.Unlock()
	return true, e.value.Destruct()
}

// listener stands in for a socket on dwa.
type listener struct{ addr string }

func (l *listener) Destruct() error {
	fmt.Println("close", l.addr)
	return nil
}

func listen(pool *UsagePool, addr string) {
	_, loaded, _ := pool.LoadOrNew(addr, func() (Destructor, error) {
		fmt.Println("open", addr)
		return &listener{addr}, nil
	})
	if loaded {
		fmt.Println("reuse", addr)
	}
}

func (up *UsagePool) report() {
	var keys []string
	for k := range up.pool {
		keys = append(keys, k.(string))
	}
	sort.Strings(keys)
	for _, k := range keys {
		fmt.Printf("%s held by %d\n", k, up.pool[k].refs)
	}
}

func main() {
	pool := NewUsagePool()
	old := []string{":443", ":80"}
	next := []string{":443", ":8443"}

	fmt.Println("old config starts")
	for _, a := range old {
		listen(pool, a)
	}
	fmt.Println("new config starts")
	for _, a := range next {
		listen(pool, a)
	}
	pool.report()
	fmt.Println("old config stops")
	for _, a := range old {
		pool.Delete(a)
	}
	pool.report()
	fmt.Println("new config stops")
	for _, a := range next {
		pool.Delete(a)
	}
	fmt.Println("listeners left:", len(pool.pool))
}
```

```go-solution
package main

import (
	"fmt"
	"sort"
	"sync"
)

type Destructor interface{ Destruct() error }
type Constructor func() (Destructor, error)

type entry struct {
	refs  int
	value Destructor
}

// UsagePool counts how many configs hold each value; the value dies when the count reaches zero.
type UsagePool struct {
	mu   sync.Mutex
	pool map[any]*entry
}

func NewUsagePool() *UsagePool { return &UsagePool{pool: map[any]*entry{}} }

func (up *UsagePool) LoadOrNew(key any, construct Constructor) (value any, loaded bool, err error) {
	up.mu.Lock()
	defer up.mu.Unlock()
	if e, ok := up.pool[key]; ok {
		e.refs++
		return e.value, true, nil
	}
	v, err := construct()
	if err != nil {
		return nil, false, err
	}
	up.pool[key] = &entry{refs: 1, value: v}
	return v, false, nil
}

func (up *UsagePool) Delete(key any) (deleted bool, err error) {
	up.mu.Lock()
	e, ok := up.pool[key]
	if !ok {
		up.mu.Unlock()
		return false, nil
	}
	e.refs--
	if e.refs > 0 {
		up.mu.Unlock()
		return false, nil
	}
	delete(up.pool, key)
	up.mu.Unlock()
	return true, e.value.Destruct()
}

// listener stands in for a socket on dwa.
type listener struct{ addr string }

func (l *listener) Destruct() error {
	fmt.Println("close", l.addr)
	return nil
}

func listen(pool *UsagePool, addr string) {
	_, loaded, _ := pool.LoadOrNew(addr, func() (Destructor, error) {
		fmt.Println("open", addr)
		return &listener{addr}, nil
	})
	if loaded {
		fmt.Println("reuse", addr)
	}
}

func (up *UsagePool) report() {
	var keys []string
	for k := range up.pool {
		keys = append(keys, k.(string))
	}
	sort.Strings(keys)
	for _, k := range keys {
		fmt.Printf("%s held by %d\n", k, up.pool[k].refs)
	}
}

func main() {
	pool := NewUsagePool()
	old := []string{":443", ":80"}
	next := []string{":443", ":8443"}

	fmt.Println("old config starts")
	for _, a := range old {
		listen(pool, a)
	}
	fmt.Println("new config starts")
	for _, a := range next {
		listen(pool, a)
	}
	pool.report()
	fmt.Println("old config stops")
	for _, a := range old {
		pool.Delete(a)
	}
	pool.report()
	fmt.Println("new config stops")
	for _, a := range next {
		pool.Delete(a)
	}
	fmt.Println("listeners left:", len(pool.pool))
}
```

A reload is a small miracle of coordination, and it is built from nothing grander than a counter. One number per socket, incremented when a configuration takes hold of it and decremented when one lets go, and suddenly a server can change its entire mind while thousands of conversations pass through its gate without a stumble. The court discovered long ago that an office can outlast the person in it, and that the change of persons need never interrupt the office, if the new one is ready before the old one steps back. Caddy discovered the same thing in a few hundred lines of Go. The gate stays open. The voice continues. Only the speaker changes.

## Part III: The Inner Chamber

### Letter 13: On Reading the Source and the Map of the Palace

Dear Reader,

For twelve letters we have stood in the courtyard. We watched the okyeame receive petitions at the gate, we learned the titled offices of the court, we saw how a new linguist takes the staff in the middle of a durbar without the drums stopping. All of that we saw from outside, as a visitor sees a palace: by its behaviour. Now I want to take you inside the walls. Not because you must memorize the floor plan, but because a builder who has walked the corridors once never again treats the building as magic.

There is a habit that Kernighan and Pike teach, in *The Practice of Programming* and in everything they wrote together: when you want to understand a program, read it. Not the documentation about it, not a blog post about the documentation, but the program. Documentation drifts; the source is what runs. We have already caught the docs in small disagreements with the code (the docs still tell plugin writers to "use `caddy.Listen*()`", and there is no such package-level function in v2.11.9). The source never disagrees with itself in that way, because it is the thing itself.

But a repository of a few hundred files is a palace of many rooms, and a visitor who wanders without a plan sees only doors. So in this letter I will give you a map, and then we will follow one petitioner, one HTTP request, from the moment Caddy starts to the moment bytes leave for the browser. When you have walked that path once, every other path in the code is a side corridor off a hall you already know.

**The first thing Caddy says about itself**

Run `caddy help` and read the first paragraph. It is the most honest sentence in the project:

```text
Caddy is an extensible server platform written in Go.

At its core, Caddy merely manages configuration. Modules are plugged
in statically at compile-time to provide useful functionality.
```

*At its core, Caddy merely manages configuration.* Hold on to that sentence, because it tells you how the palace is laid out. The core package, the one at the root of the repository, knows nothing about HTTP, nothing about TLS, nothing about files. It knows how to read a JSON document, how to find the modules the document names, how to bring them to life in order, how to start them, and how to replace them with new ones without dropping a single connection. Everything you think of as "the web server" lives in modules, in rooms off the main hall.

**The map**

Here is the repository at tag v2.11.9 (module path `github.com/caddyserver/caddy/v2`), drawn as the palace it is. I show only the rooms we will enter in this book.

```text
github.com/caddyserver/caddy/v2
│
├── cmd/caddy/main.go        the gatehouse: 3 imports and func main
├── cmd/                     the CLI: run, reload, adapt, fmt, list-modules ...
│   ├── main.go              caddycmd.Main()
│   └── commands.go          every subcommand registered here
│
├── caddy.go                 THE CORE: Config, Load, Run, the swap of configs
├── modules.go               the registry: RegisterModule, GetModule, ModuleID
├── context.go               caddy.Context: LoadModule, App, OnCancel
├── admin.go                 the inner chamber: the admin API on :2019
├── listeners.go, listen*.go network addresses and the shared listener pool
├── usagepool.go             reference-counted shared state
├── replacer.go              the {placeholder} engine
├── storage.go               where the data and config directories are
│
├── caddyconfig/
│   ├── load.go              the /load and /adapt endpoints
│   ├── configadapters.go    the Adapter interface
│   ├── caddyfile/           lexer.go, parse.go, dispenser.go, formatter.go
│   └── httpcaddyfile/       the Caddyfile → JSON translator for HTTP
│       ├── directives.go    the directive order list
│       └── builtins.go      root, redir, tls, handle, route ...
│
└── modules/
    ├── standard/imports.go  the list of everything in the standard build
    ├── caddyhttp/           the http app: app.go, server.go, routes.go,
    │   ├── fileserver/       matchers.go, caddyhttp.go, replacer.go ...
    │   ├── reverseproxy/
    │   └── rewrite/ encode/ headers/ templates/ ...
    ├── caddytls/            the tls app: automation, issuers, on-demand
    ├── caddypki/            the pki app: the internal CA
    ├── caddyevents/         the events app
    ├── filestorage/         the default storage module
    ├── logging/             writers, encoders, filters
    └── metrics/             the /metrics admin route
```

Three files at the root carry most of the weight. `caddy.go` is about thirteen hundred lines; `admin.go` about fifteen hundred; `modules.go` under four hundred. The whole HTTP server, in `modules/caddyhttp/server.go`, is under seventeen hundred. These are not small, but they are not vast either. A patient reader can hold the core of Caddy in an afternoon.

**The gatehouse has three lines of substance**

Open `cmd/caddy/main.go`. Strip the licence comment and this is what remains:

```go
package main

import (
	_ "time/tzdata"

	caddycmd "github.com/caddyserver/caddy/v2/cmd"

	// plug in Caddy modules here
	_ "github.com/caddyserver/caddy/v2/modules/standard"
)

func main() {
	caddycmd.Main()
}
```

That is the whole program. Look at the underscore imports. In Go, `import _ "pkg"` means "load this package for its side effects only": run its `init()` functions, use none of its names. And what do the `init()` functions of every module package do? You know from Letter 7: they call `caddy.RegisterModule`. So the line `_ ".../modules/standard"` is the entire act of *appointing the court*. Open `modules/standard/imports.go` and you find nothing but more underscore imports: caddyhttp's standard set, caddytls, caddypki, the ACME server, filestorage, logging, metrics, events. Each of those packages, when loaded, writes its offices into the registry. By the time `main` runs, the registry holds 136 modules, and Caddy has not yet read a single byte of configuration.

This is also why a custom build is so small a thing. xcaddy generates a `main.go` with one more underscore import, your plugin's package, and compiles. The gatehouse grows by one line. The palace grows by one room.

**Following one petitioner**

Now let us walk. Efua types `caddy run --config /etc/caddy/Caddyfile` on dwa, and a moment later a weaver in Bonwire opens `https://bonwire.example/cloth/adweneasa` on her phone. Here is the path through the code, as a numbered walk. I give the file for each step so you can open it beside this letter.

```text
 START-UP (once per config)
 1  cmd/caddy/main.go        main() → caddycmd.Main()
 2  cmd/main.go, commands.go cobra finds "run"; reads the file; the name
                             "Caddyfile" picks the caddyfile adapter
 3  caddyconfig/httpcaddyfile  Caddyfile → JSON (Letter 30 will open this room)
 4  caddy.go                 Load(json) → changeConfig → unsyncedDecodeAndRun:
                             strip "@id" fields, strict unmarshal into Config
 5  caddy.go                 provisionContext: new Context, logs, storage,
                             admin server, then ctx.App(name) for every app
 6  context.go               LoadModule: registry lookup, New(), unmarshal,
                             Provision, Validate (Letters 8 and 9)
 7  modules/caddyhttp/app.go Provision: for each server, compile its routes
                             into ONE handler chain: srv.Routes.Compile(...)
 8  caddy.go                 run: Start() each app
 9  modules/caddyhttp/app.go Start: for each server, for each listen address,
                             parse it, Listen, serve; certificates managed
                             in the background by the tls app

 ONE REQUEST (every time)
10  net/http                 accept, TLS handshake, parse request bytes
11  modules/caddyhttp/server.go  Server.ServeHTTP: make a Replacer for this
                             request, prepareRequest puts it (and vars, and
                             the route-group map) into the request context
12  server.go                call primaryHandlerChain
13  modules/caddyhttp/routes.go  wrapRoute: for each route in order, check
                             matchers; if they match, run its handlers
14  the handlers             vars (root) → encode → file_server, each one
                             ServeHTTP(w, r, next) error
15  server.go                if a handler returned an error, run the
                             server's errors routes (handle_errors)
16  server.go                write the access log line if logging is on
```

Steps 1 to 9 happen once for each configuration. Steps 10 to 16 happen for every request, thousands of times a second on a busy day. Notice how much work has been moved out of the per-request path. The routes were compiled into a chain at step 7. The modules were decoded and provisioned at step 6. When the weaver's request arrives, almost nothing is decided fresh: the chain is already built; the request walks it.

**The smallest program that does what this does**

Here is the whole shape of it in Go, stripped to the bone, so that you can see the skeleton before the flesh. A registry filled by `init()`; a config that names modules; a load that provisions them; a start; a serve.

```go
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}

var registry = map[string]func() Handler{}

type hello struct{ Body string }

func (h *hello) ServeHTTP(w http.ResponseWriter, r *http.Request) error {
	_, err := fmt.Fprintln(w, h.Body)
	return err
}

func init() { registry["static_response"] = func() Handler { return new(hello) } }

func main() {
	cfg := []byte(`{"handler":"static_response","Body":"akwaaba from dwa"}`)
	var head struct{ Handler string }
	json.Unmarshal(cfg, &head)
	h := registry[head.Handler]()
	json.Unmarshal(cfg, h)
	http.ListenAndServe("localhost:8080", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if err := h.ServeHTTP(w, r); err != nil {
			http.Error(w, err.Error(), 500)
		}
	}))
}
```

Thirty lines, and every room of the palace is in it as a sketch: `init` registers; the config names a module by an inline key; the loader decodes into a fresh instance; the server calls a handler that returns an error. Real Caddy differs in scale, not in kind. It adds the module ID's namespaces, provisioning, the chain of middleware, and the careful swap from old configuration to new. But if you ever lose your way in the real source, come back to these thirty lines and ask, "which of these lines am I looking at the grown-up form of?"

**How to read a large program, the Bell Labs way**

Kernighan and Pike's advice for reading other people's code comes down to a few habits, and I give them to you in my own words, as a paraphrase, not as their sentences.

First, *start from the data*. Pike's Rule 5 says it exactly: "Data dominates. If you've chosen the right data structures and organized things well, the algorithms will almost always be self-evident." In Caddy, open `caddy.go` and read `type Config struct` before you read any function. Then open `modules/caddyhttp/routes.go` and read `type Route struct`. Once you know the shapes, the functions mostly write themselves in your head.

Second, *follow one thing end to end* rather than surveying everything shallowly. We did that above with one request. Do it again with one reload, from `caddy reload` in `cmd/commands.go` to `POST /load` in `caddyconfig/load.go` to `changeConfig` in `caddy.go`.

Third, *use the tools that know the code better than you do*. `grep -rn "func RegisterModule" .` finds the registry in a second. `go doc github.com/caddyserver/caddy/v2 Context` prints the methods of the context. `caddy list-modules --packages` tells you which Go package each office lives in. And the tests (`*_test.go`) are executable documentation: `admin_test.go` shows you, by example, what each admin verb is supposed to do.

Fourth, *distrust comments a little and code not at all*. In `routes.go` there is a comment that begins "TODO: Update this comment". The maintainers know their comments drift; you should too.

**The palace and the map of Manhyia**

Think of how a visitor learns Manhyia Palace in Kumasi. He does not learn it room by room. He learns it as a sequence: the outer gate where petitioners wait, the courtyard where the okyeame receives them, the inner court where the ɔhene sits with the elders, the private chambers where only the household goes, the stores and treasuries at the back. Once he knows the sequence that a petition travels, every room has a place in it. The stool room is "the place behind the inner court". The linguists' quarters are "the place the okyeame comes from before he takes the staff".

Caddy's repository has exactly this structure, and for the same reason: because it was organized around the movement of a petition. The gatehouse is `cmd/caddy/main.go`, where the court is appointed by underscore imports. The courtyard is `modules/caddyhttp/server.go`, where each request is received and given its own replacer, the way the okyeame gives each petition his full attention. The inner court is the chain of routes and handlers, where the real work of answering happens. The private chambers are `admin.go`, which we enter in the next letter, where only the household may speak. The treasury at the back is storage: certificates and keys, the staffs not currently in use. A visitor who knows the sequence can be dropped in any room and say where he is. That is what I want for you in the source of Caddy.

**The practitioner's secret:** when Caddy surprises you, the fastest path to the truth is usually `caddy adapt --config Caddyfile --pretty` followed by a grep in the source for the module named in the JSON. The adapter shows you which offices your plain speech appointed; the `"handler"` value tells you the module's name; `grep -rn '"http.handlers.file_server"' modules/` takes you to the exact `CaddyModule()` method, and the struct right above it is the complete list of fields that module accepts. Experienced Caddy people read the JSON struct tags the way a lawyer reads a statute. The Caddyfile is a convenience; the struct is the law.

Here is a second secret, smaller: `caddy list-modules` is itself a map of the palace. Its output is one module ID per line, then a blank line and a count. Every ID tells you its namespace (everything before the last dot) and its name (the last label). Group the lines by namespace and you have the floor plan: 23 offices in `http.handlers` in the standard build, 17 in `http.matchers`, two encoders, four apps with no namespace at all. You will build exactly that grouping in this letter's exercise.

**To rebuild it in any language:** keep the core ignorant of the work. The core must know only how to read a document, look up named parts in a registry, construct and initialize them in order, start them, and swap a running set for a new one. Every protocol, every handler and every storage backend must be a part that registers itself, so that "the standard build" is nothing more than a list of parts, and a custom build is the same list with one more line.

**Your turn.** Efua has run `caddy list-modules` on a test build for the cooperative and saved part of the output. She wants a floor plan: each namespace with the number of modules in it, sorted by namespace name, with apps (whose IDs have no dot, so their namespace is empty) shown as `(app)`, and a final total. The summary lines Caddy prints (blank lines and the `Standard modules:` / `Non-standard modules:` counts) are not modules and must be skipped.

```go-exercise
//! task: Write `namespace(id)` (everything before the last dot; "" if there is no dot) and `floorPlan(listing)`, which skips blank lines and the "modules:" summary lines, counts modules per namespace, and returns lines "<namespace> <count>" sorted by namespace, with "" shown as "(app)", followed by "total <n>".
//! expect: (app) 3
//! expect: admin.api 2
//! expect: caddy.adapters 1
//! expect: http.encoders 2
//! expect: http.handlers 5
//! expect: http.matchers 2
//! expect: total 15
//! hint: strings.LastIndex(id, ".") finds the cut; strings.TrimSpace a line, skip it if it is empty or contains "modules:"; sort the namespace keys before printing.
package main

import (
	"fmt"
	"strings"
)

const listing = `admin.api.load
admin.api.metrics
caddy.adapters.caddyfile
http
http.encoders.gzip
http.encoders.zstd
http.handlers.encode
http.handlers.file_server
http.handlers.reverse_proxy
http.handlers.static_response
http.matchers.host
http.matchers.path
pki
tls

  Standard modules: 14

http.handlers.bonwire_weaver

  Non-standard modules: 1
`

func namespace(id string) string {
	return strings.Split(id, ".")[0] // wrong: the namespace is everything before the LAST dot
}

func floorPlan(listing string) []string {
	panic("not yet")
}

func main() {
	for _, line := range floorPlan(listing) {
		fmt.Println(line)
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

const listing = `admin.api.load
admin.api.metrics
caddy.adapters.caddyfile
http
http.encoders.gzip
http.encoders.zstd
http.handlers.encode
http.handlers.file_server
http.handlers.reverse_proxy
http.handlers.static_response
http.matchers.host
http.matchers.path
pki
tls

  Standard modules: 14

http.handlers.bonwire_weaver

  Non-standard modules: 1
`

func namespace(id string) string {
	i := strings.LastIndex(id, ".")
	if i < 0 {
		return ""
	}
	return id[:i]
}

func floorPlan(listing string) []string {
	counts := map[string]int{}
	total := 0
	for _, line := range strings.Split(listing, "\n") {
		id := strings.TrimSpace(line)
		if id == "" || strings.Contains(id, "modules:") {
			continue
		}
		counts[namespace(id)]++
		total++
	}
	names := make([]string, 0, len(counts))
	for ns := range counts {
		names = append(names, ns)
	}
	sort.Strings(names)
	var out []string
	for _, ns := range names {
		label := ns
		if label == "" {
			label = "(app)"
		}
		out = append(out, fmt.Sprintf("%s %d", label, counts[ns]))
	}
	return append(out, fmt.Sprintf("total %d", total))
}

func main() {
	for _, line := range floorPlan(listing) {
		fmt.Println(line)
	}
}
```

Here is what I find wonderful in this. The whole of a modern web server, with its certificates and proxies and compression and logs, begins as a file whose `main` function has one line, and a list of imports whose only purpose is to let each office announce itself. The palace is not built by a master plan that names every room; it is built by each room declaring that it exists, and a core humble enough to say only, "I manage configuration." Great systems so often look like this when you finally walk inside: a small, quiet centre, and around it many rooms, each doing one thing, each found by its name.
### Letter 14: On the Admin Endpoint and the Inner Chamber

Dear Reader,

In Letter 12 we watched a new configuration replace an old one while the server kept answering. I told you then what happens inside the swap. I did not tell you how the new configuration gets in. A running program is a closed thing: it has its memory, its sockets, its goroutines, and nothing from outside can touch them unless the program itself opens a door. Every long-running server must answer the question, *through which door do I accept new orders?*

The old answers are files and signals. nginx and Apache read a file at start-up and re-read it when you send them a signal. Caddy can read a file at start-up too. But its real answer, the one the whole design of version 2 is built around, is a small HTTP server inside the big one: **the admin endpoint**, listening by default on `localhost:2019`. Every change to a running Caddy passes through that door. When you type `caddy reload`, the command does not touch the running process directly; it adapts your Caddyfile to JSON and sends it as an HTTP request to `POST /load`. When you type `caddy stop`, it sends `POST /stop`. The command line is only a client of the inner chamber.

**The bytes at the door**

Start Caddy with no configuration at all (`caddy run` in an empty directory) and the admin endpoint is the only thing listening. Speak to it:

```bash
curl -s localhost:2019/config/
```

```text
null
```

The configuration is empty, and the chamber says so in JSON. Now load something. Here is a two-line Caddyfile saved as `hello.Caddyfile`:

```caddyfile
:8080 {
	respond "akwaaba"
}
```

```bash
curl -s -X POST localhost:2019/load \
	-H "Content-Type: text/caddyfile" \
	--data-binary @hello.Caddyfile
curl -s localhost:8080
curl -s localhost:2019/config/
```

```text
akwaaba
{"apps":{"http":{"servers":{"srv0":{"listen":[":8080"],"routes":[{"handle":[{"body":"akwaaba","handler":"static_response"}]}]}}}}}
```

Look at three things. First, the `Content-Type` chose the adapter: `text/caddyfile` means "run the caddyfile adapter on this body first"; `application/json` means "this is already the native tongue". Second, what came back from `/config/` is JSON, not Caddyfile. The chamber remembers only the law, never the plain speech it was translated from (Law I). Third, the `--data-binary` flag. If you write `-d @hello.Caddyfile` instead, curl strips the newlines, and the Caddyfile collapses into one line. I tried it, and the chamber answered with a syntax error about an `unexpected token`. It is the single most common mistake people make at this door.

Now send it something broken:

```bash
printf ':8081 {\n\tbogus_dir x\n}\n' > broken.Caddyfile
curl -s -i -X POST localhost:2019/load \
	-H "Content-Type: text/caddyfile" --data-binary @broken.Caddyfile
curl -s localhost:8080
```

```text
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"error":"adapting config using caddyfile adapter: Caddyfile:2: unrecognized directive: bogus_dir"}
akwaaba
```

The chamber refused, said why in JSON, and the old court is still answering `akwaaba`. That is Law III seen from the outside: load whole or not at all.

**The endpoints**

Here is the complete set of doors in the standard build, as the docs and the source give them:

```text
POST   /load                  replace the whole config (blocks until done)
POST   /adapt                 translate to JSON, load nothing
POST   /stop                  stop gracefully and EXIT the process
GET    /config/[path]         read the config at a path (Letter 15)
POST|PUT|PATCH|DELETE /config/[path]   change it (Letter 15)
       /id/<id>/...           the same, reached by "@id" (Letter 16)
GET    /pki/ca/<id>           the internal CA (default id: local)
GET    /pki/ca/<id>/certificates
GET    /reverse_proxy/upstreams   each upstream: address, num_requests, fails
GET    /metrics               Prometheus metrics
       /debug/pprof/..., /debug/vars   Go profiling and expvar
```

A detail worth noticing, because it is Law II at work: most of these doors are modules. `caddy list-modules` begins with `admin.api.load`, `admin.api.metrics`, `admin.api.pki` and `admin.api.reverse_proxy`. Only `/config/`, `/id/` and `/stop` are built into `admin.go` itself. The `/load` and `/adapt` doors live in `caddyconfig/load.go`, registered as the module `admin.api.load`. A plugin can add its own door to the chamber by registering a module in the `admin.api` namespace that implements one tiny interface:

```go
type AdminRouter interface {
	Routes() []AdminRoute
}
type AdminRoute struct {
	Pattern string
	Handler AdminHandler
}
```

The request body is limited to 100 MB. That is far more than any honest configuration needs, and it keeps a confused client from filling memory.

**Who may enter**

Now the important part. A door that accepts new orders for the whole server is the most dangerous door in the building. Whoever can `POST /load` can make your server say anything to anyone. So Caddy guards it in three ways, and each is Law IV: safe by default.

*The first guard is the address.* `localhost:2019` binds to the loopback interface. Packets from the network cannot reach it at all. Only programs running on dwa itself can knock. You can change the address with the `admin` global option, or move the door onto a Unix socket, where file permissions decide who may knock:

```caddyfile
{
	admin unix//run/caddy/admin.sock
}

:8080 {
	respond "akwaaba"
}
```

Or close it entirely with `admin off`. But know the price: with the door closed, `caddy reload` and `caddy stop` have nothing to talk to, and you can only change the configuration by restarting the process. The environment variable `CADDY_ADMIN` sets the default address too (some packages use it), though an address written in the config always wins.

*The second guard is the Host check.* "Only programs on dwa" sounds safe, but there is a famous hole. Efua also runs Caddy on her own laptop while she develops the shop, so her laptop has an admin endpoint on `localhost:2019` too, and on the same machine runs her browser. Now she visits a malicious web page. That page's JavaScript cannot read `localhost` directly (the browser's same-origin rule forbids it), but the attacker controls the DNS for his own domain, say `evil.example`. He makes `evil.example` resolve first to his server, serves the page, then changes the DNS answer to `127.0.0.1`. The page now makes requests to `http://evil.example:2019/load`, which the browser considers same-origin, and which actually arrive at the admin endpoint. This is called *DNS rebinding*. The defence is simple: such a request carries `Host: evil.example:2019`. The admin endpoint compares the Host header against a list of allowed hosts, and refuses anything else with 403. I tried it:

```bash
curl -s -H 'Host: dwa.example:2019' localhost:2019/config/
```

```text
{"error":"host not allowed: dwa.example:2019"}
```

When you do not set `origins`, the allowed hosts for a loopback listener are `localhost:2019`, `[::1]:2019` and `127.0.0.1:2019`, compared without regard to letter case. The check is skipped for Unix and file-descriptor sockets, where there is no Host to forge.

*The third guard is the Origin check.* A browser that sends a cross-site request labels it with an `Origin` header. If that header is present and does not name an allowed origin, the chamber refuses, even if you never asked it to enforce origins:

```bash
curl -s -H 'Origin: http://evil.example' localhost:2019/config/
```

```text
{"error":"client is not allowed to access from origin 'http://evil.example'"}
```

Set `enforce_origin` and the chamber goes further: it *requires* an Origin header on every request, and emits CORS headers for the allowed ones. That is how you safely put a browser-based admin page in front of Caddy:

```caddyfile
{
	admin localhost:2019 {
		origins localhost:2019 dwa.lan:2019
		enforce_origin
	}
}

:8080 {
	respond "akwaaba"
}
```

Read `serveHTTP` on `adminHandler` in `admin.go` and you find the guards in this order. A request asking to upgrade to a WebSocket is refused with 400. A request whose `Sec-Fetch-Mode` says `no-cors` (a browser trick for sending cross-site requests without the usual checks) is refused with 400; the 2.11.1 release fixed a CVE in exactly this area. An `Origin` of the literal string `null` is refused with 400. Then the Host check (403). Then, if origins are enforced or an `Origin` or `Sec-Fetch-Mode` header is present, the Origin check (403). Only then does the request reach the mux and its handlers.

**The smallest program that does what this does**

```go
package main

import (
	"io"
	"net/http"
	"strings"
)

var config = []byte("null")
var allowed = []string{"localhost:2019", "[::1]:2019", "127.0.0.1:2019"}

func guard(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ok := false
		for _, a := range allowed {
			ok = ok || strings.EqualFold(r.Host, a)
		}
		if !ok {
			http.Error(w, "host not allowed: "+r.Host, http.StatusForbidden)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /config/", func(w http.ResponseWriter, r *http.Request) { w.Write(config) })
	mux.HandleFunc("POST /load", func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(io.LimitReader(r.Body, 100<<20))
		config = body // real Caddy provisions and starts it first, and keeps the old one on failure
	})
	http.ListenAndServe("localhost:2019", guard(mux))
}
```

It is not safe for concurrent use, it does not validate, and it does not swap modules. But the shape is the shape of `admin.go`: a loopback listener, a guard in front, and a few handlers that read and replace one document.

**Where it lives:** `admin.go` holds the admin server, the default address (`DefaultAdminListen`, `localhost:2019`), the Host and Origin checks (`checkHost`, `checkOrigin`), and the built-in routes `/config/`, `/id/` and `/stop`. `caddyconfig/load.go` holds `/load` and `/adapt`. `cmd/commands.go` and `cmd/commandfuncs.go` hold `caddy reload` and `caddy stop`, which are HTTP clients of these doors; their `--address` flag tells them where the door is when it is not where the config says.

**The inner chamber of the palace**

In the Asante court the petitioner never walks into the chief's private rooms. He stands in the courtyard and speaks to the okyeame. But behind the courtyard there are chambers where the household itself takes counsel: where the chief and his closest elders decide which linguist will hold the staff tomorrow, which elders will sit at the durbar, what the court's answer will be on the matters still pending. A stranger who wanders toward those rooms is stopped long before he reaches them, not because he has said anything wrong, but because of who he is and where he came from. The guards at that inner door do not listen to the content of his words first. They ask first: are you of the household?

The admin endpoint is this inner chamber, and its three guards ask exactly that question, in that order. The loopback address is the wall: strangers from the network are not even in the same building. The Host check asks, "did you come through our own door, or did you come by a borrowed name?" That is the DNS-rebinding defence, and it is the same as recognizing that a man who claims to be a household member but arrived by the market road is not one. The Origin check asks, "who sent you?" A browser tells the truth about the page that sent it, and a page from outside the household is turned back. Only after these questions does anyone listen to what the visitor wants to change. And what he can change is everything: which offices exist, which linguist holds the staff, what the court says. That is why the chamber is guarded and the courtyard is open. The courtyard, the public sites on 443, must welcome every petitioner; the chamber must welcome almost none.

**The practitioner's secret:** the address of the inner chamber is itself part of the configuration it guards. Load a config whose `admin.listen` is `localhost:24719`, then `DELETE /config/` to unload everything, and the admin endpoint does not stay on 24719. It goes back to the default, `localhost:2019`, because the config that named 24719 is gone. I watched it happen, in the log: `admin endpoint started ... address localhost:2019`, then `stopped previous server ... address localhost:24719`. So if you run Caddy with a non-default admin address, set it in the environment as well (`CADDY_ADMIN`), so that the fallback is the address you meant, and give `caddy reload` and `caddy stop` the `--address` flag when they cannot read it from your config file. And one more: on a shared machine, a Unix socket with tight file permissions is a better wall than loopback, because every local user can reach loopback.

**To rebuild it in any language:** put the control plane on its own listener, bound to loopback or a Unix socket by default, never to all interfaces. Before reading any request body, check the Host header against an explicit allow-list (case-insensitive), refuse any request whose Origin names a site not on the list, and refuse browser tricks such as WebSocket upgrades and `no-cors` fetches. Make every write a whole-config replacement that either fully succeeds or leaves the running config untouched, and answer errors in a structured form a program can read.

**Your turn.** Efua is writing a small health dashboard for dwa that talks to the admin endpoint, and she wants to understand exactly which of her requests the chamber will let through. Write the guard. The listener is `localhost:2019`, so the allowed hosts are `localhost:2019`, `[::1]:2019` and `127.0.0.1:2019`, and an Origin is allowed when its host part (after `http://` or `https://`) is one of them. Apply the checks in Caddy's order: WebSocket upgrade, then `Origin: null`, then Host, then Origin (only when an Origin header is present).

```go-exercise
//! task: Write `admit(host, origin, upgrade string) string` returning "200 ok", "400 websocket connections aren't allowed", "400 invalid origin 'null'", "403 host not allowed: <host>" or "403 client is not allowed to access from origin '<origin>'", applying the checks in Caddy's order; an empty origin means no Origin header. Compare hosts case-insensitively.
//! expect: 200 ok
//! expect: 200 ok
//! expect: 403 host not allowed: dwa.bonwire.example:2019
//! expect: 403 client is not allowed to access from origin 'http://evil.example'
//! expect: 200 ok
//! expect: 400 invalid origin 'null'
//! expect: 400 websocket connections aren't allowed
//! hint: strings.EqualFold compares without case; strip the scheme with strings.TrimPrefix twice; check the Upgrade header first, then "null", then the Host, and the Origin only if it is not empty.
package main

import (
	"fmt"
	"strings"
)

var allowed = []string{"localhost:2019", "[::1]:2019", "127.0.0.1:2019"}

func isAllowed(host string) bool {
	for _, a := range allowed {
		if host == a { // wrong: hosts must be compared without regard to case
			return true
		}
	}
	return false
}

func admit(host, origin, upgrade string) string {
	if !isAllowed(host) {
		return "403 host not allowed: " + host
	}
	return "200 ok" // wrong: the Origin, null and WebSocket checks are missing
}

func main() {
	fmt.Println(admit("localhost:2019", "", ""))
	fmt.Println(admit("LOCALHOST:2019", "", ""))
	fmt.Println(admit("dwa.bonwire.example:2019", "", ""))
	fmt.Println(admit("localhost:2019", "http://evil.example", ""))
	fmt.Println(admit("127.0.0.1:2019", "http://localhost:2019", ""))
	fmt.Println(admit("localhost:2019", "null", ""))
	fmt.Println(admit("localhost:2019", "", "websocket"))
	_ = strings.EqualFold
}
```

```go-solution
package main

import (
	"fmt"
	"strings"
)

var allowed = []string{"localhost:2019", "[::1]:2019", "127.0.0.1:2019"}

func isAllowed(host string) bool {
	for _, a := range allowed {
		if strings.EqualFold(host, a) {
			return true
		}
	}
	return false
}

func admit(host, origin, upgrade string) string {
	if strings.Contains(upgrade, "websocket") {
		return "400 websocket connections aren't allowed"
	}
	if origin == "null" {
		return "400 invalid origin 'null'"
	}
	if !isAllowed(host) {
		return "403 host not allowed: " + host
	}
	if origin != "" {
		originHost := strings.TrimPrefix(strings.TrimPrefix(origin, "https://"), "http://")
		if !isAllowed(originHost) {
			return "403 client is not allowed to access from origin '" + origin + "'"
		}
	}
	return "200 ok"
}

func main() {
	fmt.Println(admit("localhost:2019", "", ""))
	fmt.Println(admit("LOCALHOST:2019", "", ""))
	fmt.Println(admit("dwa.bonwire.example:2019", "", ""))
	fmt.Println(admit("localhost:2019", "http://evil.example", ""))
	fmt.Println(admit("127.0.0.1:2019", "http://localhost:2019", ""))
	fmt.Println(admit("localhost:2019", "null", ""))
	fmt.Println(admit("localhost:2019", "", "websocket"))
	_ = strings.EqualFold
}
```

Think about what this little door makes possible. A server that once had to be stopped and restarted to learn anything new now listens, on a quiet port that only its own household can reach, for a single JSON document that describes its whole being, and it can become a different server in the time it takes to answer one request. The security of that door is not one clever trick but three plain questions asked in order: are you inside the wall, did you come by our own name, who sent you. A court that asks those three questions of everyone who approaches the inner chamber can afford to keep its courtyard open to the whole world.
### Letter 15: On Config Paths and the Map of the Court

Dear Reader,

The `/load` door of the last letter replaces everything at once. That is right when Efua has edited her Caddyfile and wants the whole court to follow it. But think of a smaller need. The orders API has grown, and she starts a third copy of it on `localhost:9003`. She wants the proxy to know about the new elder. Must she send the entire configuration again, every site and every certificate setting, to change one list by one item?

She need not. The admin endpoint treats the configuration as a tree that can be addressed, part by part, with URL paths, and it lets her read and change any branch with the ordinary verbs of HTTP. This is the `/config/` door, and in this letter we will learn it so exactly that you can write it yourself, which you will.

**A configuration is a tree, and a path walks it**

Recall from Letter 6 that the native configuration is one JSON document. JSON has only a few shapes: objects (maps from names to values), arrays (ordered lists), and scalars (strings, numbers, booleans, null). Any value inside the document can be reached by a sequence of steps: a name for each object you enter, an index for each array. Write the steps with slashes between them and you have a path.

Here is the Bonwire API site, adapted from the Caddyfile of Letter 5 and trimmed to its bones:

```json
{
  "apps": {
    "http": {
      "servers": {
        "srv0": {
          "listen": [":443"],
          "routes": [
            {
              "match": [{ "host": ["api.bonwire.example"] }],
              "handle": [
                {
                  "handler": "reverse_proxy",
                  "upstreams": [
                    { "dial": "localhost:9001" },
                    { "dial": "localhost:9002" }
                  ]
                }
              ]
            }
          ]
        }
      }
    }
  }
}
```

The path to the second upstream's address is:

```text
/config/apps/http/servers/srv0/routes/0/handle/0/upstreams/1/dial
         └──┘ └──┘ └─────┘ └──┘ └────┘ │ └────┘ │ └───────┘ │ └──┘
         name name  name   name  name  idx name idx  name   idx name
```

`/config/` is the root of the tree. After it, a name steps into an object, a number steps into an array. A `GET` on that path returns `"localhost:9002"`, as JSON.

**The five verbs, exactly**

HTTP gives us `GET`, `POST`, `PUT`, `PATCH` and `DELETE`. Caddy gives each a precise meaning on the tree, and the meanings differ depending on whether the last step lands in an object or in an array. These are the rules, as the docs state them and as I confirmed against the running binary:

```text
GET    /config/path   read the value; the response carries
                      Etag: "<path> <hash>"

POST   on an array    APPEND the payload as a new last element
       on an object   CREATE OR REPLACE the key
       path/...       with an array payload: append EVERY element

PUT    at an index    INSERT before that index (index = length appends)
       on an object   STRICTLY CREATE: 409 if the key already exists

PATCH  index or key   STRICTLY REPLACE: the key or index must exist (404)

DELETE index or key   remove it; DELETE /config/ unloads everything
                      but keeps the process running
```

Here they are on dwa, against a running Caddy. (I ran these with the admin on a high port, so as not to disturb anything; on your machine it is `localhost:2019`.) Start with a server listening on `:8080`:

```bash
A=localhost:2019/config/apps/http/servers/shop/listen
curl -s $A
curl -s -X POST  -H 'Content-Type: application/json' -d '":8081"' $A
curl -s -X PUT   -H 'Content-Type: application/json' -d '":8082"' $A/0
curl -s $A
curl -s -X DELETE $A/2
curl -s -X POST  -H 'Content-Type: application/json' -d '[":8084",":8085"]' $A/...
curl -s $A
```

```text
[":8080"]
[":8082",":8080",":8081"]
[":8082",":8080",":8084",":8085"]
```

The POST appended `:8081`; the PUT at index 0 inserted `:8082` in front; the DELETE of index 2 removed `:8081`; the POST to `listen/...` with an array appended both new elements. And every one of those calls was a full reload: Caddy took the changed tree, provisioned it as a new configuration, started it, and retired the old one. The listeners that stayed the same were carried across by the pool you built in Letter 12.

Now the strict verbs:

```bash
curl -s -X PUT -H 'Content-Type: application/json' \
	-d '{"listen":[":8083"]}' localhost:2019/config/apps/http/servers/shop
curl -s -X PATCH -H 'Content-Type: application/json' \
	-d '"10s"' localhost:2019/config/apps/http/grace_period
```

```text
{"error":"[/config/apps/http/servers/shop] key already exists: shop"}
{"error":"[/config/apps/http/grace_period] key does not exist: grace_period"}
```

The first came back with status 409 Conflict, the second with 404 Not Found. PUT refuses to overwrite; PATCH refuses to create. When you mean "this must be new", say PUT; when you mean "this must already be there", say PATCH; when you do not care, say POST. The verbs carry your intention, and the server holds you to it.

One more behaviour of PUT deserves notice. If the path passes through object keys that do not exist yet, PUT creates them as empty objects on the way down. So `PUT /config/apps/http/servers/office` with a server object creates the `office` server even though nothing was there, and a `PUT` deep into an empty config builds the branches it needs. POST and PATCH do not build branches.

**What happens to a bad change**

The tree is not checked for meaning while it is edited. The edit is applied to the raw tree, and then the whole tree is loaded as a new configuration, which means it goes through strict decoding, provisioning and validation like any other. If that fails, the raw tree is restored from the previous good copy and the running server is untouched:

```bash
curl -s -X PUT -H 'Content-Type: application/json' -d '"wat"' \
	localhost:2019/config/apps/http/bogus
```

```text
{"error":"loading new config: loading http app module: decoding module config: http: json: unknown field \"bogus\""}
```

The http app has no field called `bogus`, strict unmarshalling refused it, and the site kept answering as before. The tree editing is dumb on purpose. It knows only maps, arrays and scalars. All knowledge of what the values *mean* stays in the modules, which judge the whole result. That division is why the editing code is short enough to read in one sitting.

One more refinement: if the edit leaves the configuration byte-for-byte identical to what is running (say you POST the same `grace_period` that is already set), Caddy logs `config is unchanged` and does no reload at all. Send the header `Cache-Control: must-revalidate` to force one anyway.

**The smallest program that does what this does**

The heart of `/config/` is one function in `admin.go`, `unsyncedConfigAccess`. It takes a method, a path, and a body, and walks a tree of `map[string]any` and `[]any`, the shapes `encoding/json` produces when you decode into `any`. Here is its skeleton, in my words:

```text
parts := split(trim(path, "/"), "/")
if last part is "..."  → ellipsis = true, drop it
ptr := root
for i, part in parts:
    if ptr is an object:
        if ptr[part] is an array AND it is the second-to-last step:
            idx := last part (POST ignores it)
            do the ARRAY form of the verb on ptr[part]; stop
        if this is the last step:
            do the OBJECT form of the verb on ptr[part]; stop
        if PUT and ptr[part] is missing: ptr[part] = new object
        ptr = ptr[part]
    if ptr is an array:
        ptr = ptr[atoi(part)]       (out of bounds is an error)
    otherwise: "invalid traversal path"
```

Notice the curious case in the middle: when the next step is an array and that array is where we will act, the code stops one step early. The reason is a Go detail that teaches something general. Appending to a slice can produce a *new* slice header; if you appended to a copy you had stepped into, the parent object would still point at the old slice. So the code keeps hold of the parent map and assigns the new slice back into it: `v[part] = append(arr, val)`. Whatever language you rebuild this in, ask the same question: when I change a list, does the thing that holds the list see the change?

**Where it lives:** `admin.go` holds `handleConfig` (the HTTP side: reading the body, computing the Etag, choosing the verb) and `unsyncedConfigAccess` (the tree walk above). `caddy.go` holds `changeConfig`, which takes the write lock, checks `If-Match` (the next letter), calls the tree walk, re-encodes the whole tree, compares it with the running bytes, indexes `@id` fields, and calls `unsyncedDecodeAndRun` to load it, restoring the old tree on failure.

**The map of the court**

At a durbar, a stranger who wants to send word to a particular elder does not shout across the courtyard. He asks the okyeame, and the okyeame knows where everyone sits: the ɔhene on his stool, to his right the Krontihene, then the chiefs of the wings, each in his place, and behind each chief his own linguist, his own drummers, his own attendants in their rows. To reach the second drummer of the Akwamuhene, you do not need a name for him. You need a route through the court: this wing, this chief, his drummers, the second one. The court's arrangement is itself the address.

A config path is exactly this kind of address. `apps/http/servers/srv0/routes/0/handle/0/upstreams/1` says: the http department, the first server, its first route, the first office in that route, its second elder. The five verbs are the five things the okyeame can be asked to do with a place in the court. *Tell me who sits there* is GET. *Seat one more at the end of that row* is POST to an array. *Seat this one before the first* is PUT at index 0. *Seat a new chief in an empty place, but never displace one who is already seated* is PUT on an object, and the 409 is the court's refusal to unseat a chief by mistake. *Replace the one who sits there, who must already be there* is PATCH. *Let him withdraw* is DELETE. And then, after any change, the whole arrangement is reviewed before the durbar continues; if the new arrangement would offend the court's law, the old seating is restored as if nothing had been asked.

**The practitioner's secret:** POST to an object path quietly replaces whatever was there, which makes it the most forgiving verb and also the most dangerous one in a script. If your automation means "add an upstream", POST to the `upstreams` array; if it means "this route must not exist yet", use PUT so that a second run of the script fails loudly with 409 instead of silently overwriting. Experienced operators choose the strict verb whenever the script has an expectation, because a 409 or a 404 is the cheapest bug report you will ever get. And remember that the shorthand placeholders of the Caddyfile, like `{path}`, do not exist in the JSON you send here. Write `{http.request.uri.path}` in anything you PATCH in; I sent `"patched {path}"` once and Caddy served those exact eleven characters.

**To rebuild it in any language:** represent the live config as a generic tree of objects, arrays and scalars; address any node by a slash-separated path of keys and indices; give the five verbs these exact meanings (GET read; POST append to arrays, create-or-replace on objects, `...` to append many; PUT insert at index or strictly create; PATCH strictly replace; DELETE remove); apply every edit to the tree, then load the whole edited tree as a new config, and if loading fails, restore the previous tree so that what you report is always what is running.

**Your turn.** Efua's script for adding the third copy of the orders API does several things to the `srv0` listen list and the http app. Implement the verbs on a generic JSON tree, following Caddy's rules, and run her sequence. Print `ok` for a successful change, the read value for a GET (encoded as JSON), and for a failure the status and the message.

```go-exercise
//! task: Implement `access(root map[string]any, method, path string, body string) (string, error)` on a tree decoded from JSON: GET returns the JSON of the value; POST appends to arrays (with a trailing "..." it appends every element of an array body) and creates-or-replaces object keys; PUT inserts at an array index (index == len appends) or creates a key, failing with "409 key already exists: <key>"; PATCH replaces an existing index or key, failing with "404 key does not exist: <key>"; DELETE removes an index or key. Paths start with "/config/". Run Efua's sequence.
//! expect: GET listen -> [":443"]
//! expect: POST listen ok
//! expect: PUT listen/0 ok
//! expect: GET listen -> [":80",":443",":8443"]
//! expect: PUT srv0 -> 409 key already exists: srv0
//! expect: PATCH grace_period -> 404 key does not exist: grace_period
//! expect: PUT grace_period ok
//! expect: PATCH listen/1 ok
//! expect: DELETE listen/2 ok
//! expect: POST listen/... ok
//! expect: GET http -> {"grace_period":"10s","servers":{"srv0":{"listen":[":80",":4443",":9001",":9002"]}}}
//! hint: Walk the parts; when ptr[part] is an array and i == len(parts)-2, act on it there and assign the new slice back into the parent map with ptr[part] = ...; when i == len(parts)-1, act on the object key.
package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"strings"
)

func access(root map[string]any, method, path, body string) (string, error) {
	return "", errors.New("501 not yet")
}

func main() {
	var root map[string]any
	json.Unmarshal([]byte(`{"config":{"apps":{"http":{"servers":{"srv0":{"listen":[":443"]}}}}}}`), &root)
	const p = "/config/apps/http/"
	steps := []struct{ method, path, body, label string }{
		{"GET", p + "servers/srv0/listen", "", "listen"},
		{"POST", p + "servers/srv0/listen", `":8443"`, "listen"},
		{"PUT", p + "servers/srv0/listen/0", `":80"`, "listen/0"},
		{"GET", p + "servers/srv0/listen", "", "listen"},
		{"PUT", p + "servers/srv0", `{"listen":[":8080"]}`, "srv0"},
		{"PATCH", p + "grace_period", `"10s"`, "grace_period"},
		{"PUT", p + "grace_period", `"10s"`, "grace_period"},
		{"PATCH", p + "servers/srv0/listen/1", `":4443"`, "listen/1"},
		{"DELETE", p + "servers/srv0/listen/2", "", "listen/2"},
		{"POST", p + "servers/srv0/listen/...", `[":9001",":9002"]`, "listen/..."},
		{"GET", "/config/apps/http", "", "http"},
	}
	for _, s := range steps {
		out, err := access(root, s.method, s.path, s.body)
		switch {
		case err != nil:
			fmt.Printf("%s %s -> %v\n", s.method, s.label, err)
		case out != "":
			fmt.Printf("%s %s -> %s\n", s.method, s.label, out)
		default:
			fmt.Printf("%s %s ok\n", s.method, s.label)
		}
	}
	_ = strings.Split
}
```

```go-solution
package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"strconv"
	"strings"
)

func access(root map[string]any, method, path, body string) (string, error) {
	var val any
	if body != "" {
		if err := json.Unmarshal([]byte(body), &val); err != nil {
			return "", err
		}
	}
	parts := strings.Split(strings.Trim(path, "/"), "/")
	ellipsis := parts[len(parts)-1] == "..."
	if ellipsis {
		parts = parts[:len(parts)-1]
	}
	var ptr any = root
	for i, part := range parts {
		switch v := ptr.(type) {
		case map[string]any:
			if arr, ok := v[part].([]any); ok && i == len(parts)-2 {
				idx := 0
				if method != "POST" {
					n, err := strconv.Atoi(parts[len(parts)-1])
					if err != nil || n < 0 || n > len(arr) || (method != "PUT" && n == len(arr)) {
						return "", errors.New("400 array index out of bounds")
					}
					idx = n
				}
				switch method {
				case "GET":
					b, _ := json.Marshal(arr[idx])
					return string(b), nil
				case "POST":
					v[part] = append(arr, val)
				case "PUT":
					arr = append(arr, nil)
					copy(arr[idx+1:], arr[idx:])
					arr[idx] = val
					v[part] = arr
				case "PATCH":
					arr[idx] = val
				case "DELETE":
					v[part] = append(arr[:idx], arr[idx+1:]...)
				}
				return "", nil
			}
			if i == len(parts)-1 {
				_, exists := v[part]
				switch method {
				case "GET":
					b, _ := json.Marshal(v[part])
					return string(b), nil
				case "POST":
					if arr, ok := v[part].([]any); ok {
						if ellipsis {
							more, ok := val.([]any)
							if !ok {
								return "", errors.New("400 final element is not an array")
							}
							v[part] = append(arr, more...)
						} else {
							v[part] = append(arr, val)
						}
					} else {
						v[part] = val
					}
				case "PUT":
					if exists {
						return "", errors.New("409 key already exists: " + part)
					}
					v[part] = val
				case "PATCH":
					if !exists {
						return "", errors.New("404 key does not exist: " + part)
					}
					v[part] = val
				case "DELETE":
					if !exists {
						return "", errors.New("404 key does not exist: " + part)
					}
					delete(v, part)
				}
				return "", nil
			}
			if v[part] == nil && method == "PUT" {
				v[part] = map[string]any{}
			}
			ptr = v[part]
		case []any:
			n, err := strconv.Atoi(part)
			if err != nil || n < 0 || n >= len(v) {
				return "", errors.New("400 array index out of bounds: " + part)
			}
			ptr = v[n]
		default:
			return "", errors.New("400 invalid traversal path at: " + strings.Join(parts[:i+1], "/"))
		}
	}
	return "", nil
}

func main() {
	var root map[string]any
	json.Unmarshal([]byte(`{"config":{"apps":{"http":{"servers":{"srv0":{"listen":[":443"]}}}}}}`), &root)
	const p = "/config/apps/http/"
	steps := []struct{ method, path, body, label string }{
		{"GET", p + "servers/srv0/listen", "", "listen"},
		{"POST", p + "servers/srv0/listen", `":8443"`, "listen"},
		{"PUT", p + "servers/srv0/listen/0", `":80"`, "listen/0"},
		{"GET", p + "servers/srv0/listen", "", "listen"},
		{"PUT", p + "servers/srv0", `{"listen":[":8080"]}`, "srv0"},
		{"PATCH", p + "grace_period", `"10s"`, "grace_period"},
		{"PUT", p + "grace_period", `"10s"`, "grace_period"},
		{"PATCH", p + "servers/srv0/listen/1", `":4443"`, "listen/1"},
		{"DELETE", p + "servers/srv0/listen/2", "", "listen/2"},
		{"POST", p + "servers/srv0/listen/...", `[":9001",":9002"]`, "listen/..."},
		{"GET", "/config/apps/http", "", "http"},
	}
	for _, s := range steps {
		out, err := access(root, s.method, s.path, s.body)
		switch {
		case err != nil:
			fmt.Printf("%s %s -> %v\n", s.method, s.label, err)
		case out != "":
			fmt.Printf("%s %s -> %s\n", s.method, s.label, out)
		default:
			fmt.Printf("%s %s ok\n", s.method, s.label)
		}
	}
	_ = strings.Split
}
```

There is a lovely economy here. Five verbs that every web programmer already knows, a path syntax that is nothing but the names written down in order, and a tree that knows only three shapes: with those, any part of a living server can be read and changed, one branch at a time, while it serves. The editing knows nothing about what a reverse proxy is or what a listener does; the judging of meaning is left entirely to the modules, who judge the whole result at once. When the parts of a system are this cleanly separated, a few dozen lines can give you power over all of it, and the court can be rearranged seat by seat without ever interrupting the durbar.
### Letter 16: On @id and the Elder Called by Name

Dear Reader,

The paths of the last letter are exact, and exactness has a cost. To add an upstream to the orders API, Efua's script had to know that the API's proxy lives at `routes/0/handle/0`. That is true today. But suppose next month she adds a route in front of it, perhaps a small handler that answers `/healthz` itself. Now the proxy is at `routes/1/handle/0`, and her script, still faithfully POSTing to `routes/0/handle/0/upstreams`, either fails or, worse, changes the wrong office. A path that depends on position breaks when positions change.

Courts solved this long ago. You do not send word to "the third elder from the left". You send word to the Gyaasehene, by title, and whoever arranges the seating, the message reaches him. Caddy offers the same thing, in one small field.

**The `@id` field**

Anywhere in the JSON configuration, inside any object, you may add a field named `@id` with a string (or number) value:

```json
{
  "apps": {
    "http": {
      "servers": {
        "srv0": {
          "listen": [":443"],
          "routes": [
            {
              "match": [{ "host": ["api.bonwire.example"] }],
              "handle": [
                {
                  "@id": "orders_api",
                  "handler": "reverse_proxy",
                  "upstreams": [
                    { "dial": "localhost:9001" },
                    { "dial": "localhost:9002" }
                  ]
                }
              ]
            }
          ]
        }
      }
    }
  }
}
```

Now that object has a name, and the admin endpoint gives you a second door into the tree, `/id/`, that starts at the named object instead of at the root:

```bash
curl -s localhost:2019/id/orders_api/upstreams
curl -s -X POST -H 'Content-Type: application/json' \
	-d '{"dial":"localhost:9003"}' localhost:2019/id/orders_api/upstreams
curl -s localhost:2019/id/orders_api/upstreams
```

```text
[{"dial":"localhost:9001"},{"dial":"localhost:9002"}]
[{"dial":"localhost:9001"},{"dial":"localhost:9002"},{"dial":"localhost:9003"}]
```

Every verb of the last letter works the same way through `/id/`. The only difference is where the walk begins. Efua's script now says "the orders API's upstreams", and it will keep saying the right thing however the routes around it are rearranged. And `GET /reverse_proxy/upstreams` confirms that the running proxy knows its third elder: it lists `localhost:9003` with `num_requests` and `fails` both at 0.

**How it works: an index and a rewrite**

There is no magic in this, and the mechanism is worth seeing because it is so small.

Every time the configuration changes, `changeConfig` in `caddy.go` walks the entire raw tree with a function called `indexConfigObjects`. Whenever it meets an object with an `@id` field, it records the ID and the path it found it at, in a map from ID to path:

```text
walk(value, path):
    if value is an object:
        for each key k:
            if k == "@id":
                id := the value as a string (numbers are formatted)
                if id already in index: error "duplicate ID ..."
                index[id] = path
            else:
                walk(value[k], path + "/" + k)
    if value is an array:
        for each i: walk(value[i], path + "/" + i)
```

For the config above, the index holds one entry:

```text
orders_api  →  /config/apps/http/servers/srv0/routes/0/handle/0
```

When a request arrives at `/id/orders_api/upstreams`, `handleConfigID` in `admin.go` splits the path, takes the second segment as the ID, looks it up, and *rewrites the request's own path*: the expanded path, followed by whatever came after the ID. `/id/orders_api/upstreams` becomes `/config/apps/http/servers/srv0/routes/0/handle/0/upstreams`. Then it returns a special internal error that tells the admin mux to route the request again from the top, and the ordinary `/config/` handler serves it. The `/id/` door is a few lines that translate a name into a place and then step aside.

Two more details complete the picture.

The ID must be unique in the whole config. Add a second object with `"@id": "orders_api"` and the change is refused before anything is loaded:

```text
{"error":"indexing config: duplicate ID 'orders_api' found at /config/apps/http/servers/srv0/routes/0/handle/0 and /config/apps/http/servers/srv0/routes/0/handle/1"}
```

And the `@id` fields are never seen by the modules. Remember from Letter 6 that Caddy decodes its configuration strictly: an unknown field is an error. A reverse proxy has no field called `@id`, so before decoding, `RemoveMetaFields` strips every `@id` out of the JSON bytes with a regular expression. The names exist for the admin endpoint and for you; the offices never hear them. That is why the field begins with `@`: it is a different kind of thing from every real field, a label on the configuration rather than part of it.

If no object carries the ID, you get a clear refusal:

```text
{"error":"unknown object ID 'weaver'"}
```

with status 404, and a request to `/id/` with no ID at all is a 400, "request path is missing object ID".

**Two hands on the same tree**

Names solve the problem of moving positions. There is a second problem they do not solve, and the admin endpoint has an answer for it too.

Suppose Efua's deployment script and her monitoring script both talk to the chamber. The deployment script reads the upstreams list, decides to replace the third entry, and sends a PATCH. But in the moment between its read and its write, the monitoring script removed a sick upstream, and the list shifted. The PATCH lands on whatever is now third. Each script was correct alone. Together they made a mistake neither would have made, because each acted on a picture of the tree that was no longer true.

This is the oldest problem in shared state, and HTTP has a standard answer for it, called a conditional request. Every `GET` on `/config/` or `/id/` returns an `Etag` header:

```text
Etag: "/config/apps/http/servers/srv0/routes/0/handle/0/upstreams 5d639dbf6ac265f2"
```

It holds two things: the full path you read (the `/id/` path already expanded), and a hash of the value at that path. When you write, send the Etag back in an `If-Match` header. Caddy takes its write lock, recomputes the hash of what is at that path *now*, and compares. If they differ, someone changed it since you looked, and you get:

```text
HTTP/1.1 412 Precondition Failed

{"error":"If-Match header did not match current config hash"}
```

and nothing is changed. I sent the same If-Match twice: the first PATCH succeeded, which changed the value and so its hash; the second, carrying the now-stale Etag, was refused with 412. The script that gets a 412 does the honest thing: read again, decide again, write again. This is called optimistic concurrency: you do not lock the tree while you think, you only check, at the moment of writing, that the tree is still the one you thought about.

The hash is xxHash, a fast non-cryptographic hash. It is there to detect change, not to resist forgery; the guards at the chamber door already decided who may write at all.

**What a name survives, and what it does not**

A name is only as durable as the JSON that carries it. I tested its limits on a running server, so that you meet them on my machine and not on dwa.

First, the index is rebuilt after every change, from the tree as it now stands, so a name lives exactly as long as the object that holds it. When I sent `DELETE /id/orders_api`, the proxy went, and the very next `GET /id/orders_api` was a 404, `unknown object ID 'orders_api'`. The route that had held the proxy was still there, with an empty `handle` list. Nothing complained, because a route with no handlers is a lawful route; a request that reaches it gets the empty 200 of Letter 19. Deleting an office by name removes the office, not the seat it sat in.

Second, and this is the one that bites: a replacement must carry its own name. I sent a PATCH to `/id/orders_api` with a complete new proxy object, `{"handler":"reverse_proxy","upstreams":[...]}`, and it succeeded. Then `/id/orders_api` was a 404. The PATCH had replaced the whole object, the new object had no `@id` field, and the index rebuilt after the change found nothing by that name. A `GET /id/orders_api` shows you the remedy: the object comes back with its `"@id"` inside it, because the admin endpoint keeps the raw tree, labels and all, and strips them only from the copy it hands to the modules. So a script that replaces a named object should read it, change what it must, and write back what it read, name included.

Third, a name exists only in JSON. When I loaded a Caddyfile through `/load`, every `@id` vanished, because the configuration the adapter produced carried none. Names and Caddyfiles therefore do not mix well. If Efua's scripts depend on `/id/orders_api`, then either her configuration is JSON kept by the API (the mode the next letter calls `caddy-api.service`), or every reload of the Caddyfile quietly removes the names her scripts rely on, and they fail with 404 until someone notices. That 404 is at least honest; it is far better than a script that kept a stale position and changed the wrong office.

**The smallest program that does what this does**

```go
package main

import (
	"fmt"
	"path"
	"strings"
)

func index(v any, at string, idx map[string]string) error {
	switch t := v.(type) {
	case map[string]any:
		for k, child := range t {
			if k == "@id" {
				id := fmt.Sprint(child)
				if prev, dup := idx[id]; dup {
					return fmt.Errorf("duplicate ID '%s' found at %s and %s", id, prev, at)
				}
				idx[id] = at
				continue
			}
			if err := index(child, path.Join(at, k), idx); err != nil {
				return err
			}
		}
	case []any:
		for i, child := range t {
			if err := index(child, path.Join(at, fmt.Sprint(i)), idx); err != nil {
				return err
			}
		}
	}
	return nil
}

func resolve(idPath string, idx map[string]string) (string, bool) {
	parts := strings.Split(idPath, "/") // "", "id", "<id>", rest...
	expanded, ok := idx[parts[2]]
	return path.Join(append([]string{expanded}, parts[3:]...)...), ok
}
```

Two functions: one builds the index, one rewrites a path. Everything else is the `/config/` machinery you already wrote.

**Where it lives:** `caddy.go`: `indexConfigObjects` builds the index, `rawCfgIndex` holds it, `changeConfig` checks `If-Match` and rebuilds the index after each successful change, and `RemoveMetaFields` strips the `@id` fields before decoding. `admin.go`: `handleConfigID` resolves `/id/` paths, `makeEtag` and `etagHasher` produce the Etag.

**The elder called by title**

At Manhyia the seating of a great durbar is not fixed forever. When a new division chief is enstooled, when a delegation from another state is received, the rows are rearranged, and an elder who sat third from the stool may now sit fifth. If a message for him were addressed by position, it would go astray. So it is addressed by title: for the Krontihene, for the Gyaasehene, for the chief linguist. The okyeame carries a living index in his head, from each title to the place its holder occupies today, and when the seating changes, his index changes with it. A messenger who knows the title never needs to know the seating.

And a well-run court has a second custom, for the case where two messengers carry contradictory words about the same matter. An elder who brings a decision to the okyeame says, in effect: "I speak about the matter as it stood when I left the inner chamber." If the okyeame knows that the matter has changed since then, he does not deliver the stale decision. He sends the elder back to take counsel again. The `@id` is the title; the index is the okyeame's knowledge of the seating; the Etag is "the matter as it stood when I last saw it", and the 412 is the polite instruction to go back and look again.

**The practitioner's secret:** put an `@id` on every object your automation touches, and on nothing else. The IDs are a contract between your config and your scripts; a config dotted with IDs no one uses is noise, and an ID removed by a careless edit breaks a script far away. Choose names that describe the role, not the position or the value (`orders_api`, not `route_1` or `proxy_9001`), because the role is the thing that stays true. And use `If-Match` for every read-decide-write script, even if today only one script talks to the chamber. Tomorrow there will be two, and the bug they cause together will look like a ghost.

**To rebuild it in any language:** after every successful config change, walk the whole raw tree and build a map from each `@id` value to its full path, refusing duplicates; serve `/id/<id>/rest` by replacing the prefix with the mapped path and handling it exactly like `/config/`; strip the `@id` fields before handing the config to the code that interprets it. For concurrency, give every read an Etag made of the path and a hash of the value there, and refuse with 412 any write whose `If-Match` no longer matches the current hash, checked under the same lock as the write.

**Your turn.** Efua has tagged three offices in the Bonwire config: the shop's route, the orders API proxy, and the relay proxy (to which a colleague gave the numeric ID `7`). Build the index, print it sorted by ID, resolve some `/id/` paths, and then show that a config with two objects called `shop` is refused. Caddy walks object keys in Go's random map order; to make your output the same on every run, walk them in sorted order.

```go-exercise
//! task: Write `index(v, at, idx)` that records every "@id" (strings as-is, numbers with %v) to its path, walking object keys in sorted order and arrays in index order, and fails on a duplicate with "duplicate ID '<id>' found at <first> and <second>"; and `resolve(p, idx)` that turns "/id/<id>/rest..." into the expanded "/config/..." path, failing with "400 request path is missing object ID" or "404 unknown object ID '<id>'".
//! expect: 7 -> /config/apps/http/servers/srv0/routes/2/handle/0
//! expect: orders_api -> /config/apps/http/servers/srv0/routes/1/handle/0
//! expect: shop -> /config/apps/http/servers/srv0/routes/0
//! expect: /id/orders_api/upstreams/1/dial -> /config/apps/http/servers/srv0/routes/1/handle/0/upstreams/1/dial
//! expect: /id/7 -> /config/apps/http/servers/srv0/routes/2/handle/0
//! expect: /id/weaver -> 404 unknown object ID 'weaver'
//! expect: /id/ -> 400 request path is missing object ID
//! expect: duplicate ID 'shop' found at /config/apps/http/servers/srv0/routes/0 and /config/apps/http/servers/srv0/routes/1/handle/0
//! hint: sort.Strings the keys of each object before visiting them; path.Join builds child paths; in resolve, strings.Split("/id/x/y", "/") gives "", "id", "x", "y".
package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"path"
	"sort"
	"strings"
)

func index(v any, at string, idx map[string]string) error {
	return errors.New("not yet")
}

func resolve(p string, idx map[string]string) (string, error) {
	return strings.Replace(p, "/id/", "/config/", 1), nil // wrong: ignores the index
}

const cfg = `{"apps":{"http":{"servers":{"srv0":{"routes":[
 {"@id":"shop","handle":[{"handler":"file_server"}]},
 {"handle":[{"@id":"orders_api","handler":"reverse_proxy","upstreams":[{"dial":"localhost:9001"},{"dial":"localhost:9002"}]}]},
 {"handle":[{"@id":7,"handler":"reverse_proxy","upstreams":[{"dial":"localhost:7447"}]}]}
]}}}}}`

const dup = `{"apps":{"http":{"servers":{"srv0":{"routes":[
 {"@id":"shop","handle":[{"handler":"file_server"}]},
 {"handle":[{"@id":"shop","handler":"reverse_proxy"}]}
]}}}}}`

func main() {
	var tree any
	json.Unmarshal([]byte(cfg), &tree)
	idx := map[string]string{}
	if err := index(tree, "/config", idx); err != nil {
		fmt.Println(err)
	}
	ids := make([]string, 0, len(idx))
	for id := range idx {
		ids = append(ids, id)
	}
	sort.Strings(ids)
	for _, id := range ids {
		fmt.Println(id, "->", idx[id])
	}
	for _, p := range []string{"/id/orders_api/upstreams/1/dial", "/id/7", "/id/weaver", "/id/"} {
		out, err := resolve(p, idx)
		if err != nil {
			fmt.Println(p, "->", err)
		} else {
			fmt.Println(p, "->", out)
		}
	}
	var bad any
	json.Unmarshal([]byte(dup), &bad)
	fmt.Println(index(bad, "/config", map[string]string{}))
	_ = path.Join
}
```

```go-solution
package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"path"
	"sort"
	"strings"
)

func index(v any, at string, idx map[string]string) error {
	switch t := v.(type) {
	case map[string]any:
		keys := make([]string, 0, len(t))
		for k := range t {
			keys = append(keys, k)
		}
		sort.Strings(keys)
		for _, k := range keys {
			if k == "@id" {
				var id string
				switch val := t[k].(type) {
				case string:
					id = val
				case float64:
					id = fmt.Sprintf("%v", val)
				default:
					return fmt.Errorf("%s: @id field must be a string or number", at)
				}
				if prev, ok := idx[id]; ok {
					return fmt.Errorf("duplicate ID '%s' found at %s and %s", id, prev, at)
				}
				idx[id] = at
				continue
			}
			if err := index(t[k], path.Join(at, k), idx); err != nil {
				return err
			}
		}
	case []any:
		for i := range t {
			if err := index(t[i], path.Join(at, fmt.Sprint(i)), idx); err != nil {
				return err
			}
		}
	}
	return nil
}

func resolve(p string, idx map[string]string) (string, error) {
	parts := strings.Split(p, "/")
	if len(parts) < 3 || parts[2] == "" {
		return "", errors.New("400 request path is missing object ID")
	}
	id := parts[2]
	expanded, ok := idx[id]
	if !ok {
		return "", fmt.Errorf("404 unknown object ID '%s'", id)
	}
	return path.Join(append([]string{expanded}, parts[3:]...)...), nil
}

const cfg = `{"apps":{"http":{"servers":{"srv0":{"routes":[
 {"@id":"shop","handle":[{"handler":"file_server"}]},
 {"handle":[{"@id":"orders_api","handler":"reverse_proxy","upstreams":[{"dial":"localhost:9001"},{"dial":"localhost:9002"}]}]},
 {"handle":[{"@id":7,"handler":"reverse_proxy","upstreams":[{"dial":"localhost:7447"}]}]}
]}}}}}`

const dup = `{"apps":{"http":{"servers":{"srv0":{"routes":[
 {"@id":"shop","handle":[{"handler":"file_server"}]},
 {"handle":[{"@id":"shop","handler":"reverse_proxy"}]}
]}}}}}`

func main() {
	var tree any
	json.Unmarshal([]byte(cfg), &tree)
	idx := map[string]string{}
	if err := index(tree, "/config", idx); err != nil {
		fmt.Println(err)
	}
	ids := make([]string, 0, len(idx))
	for id := range idx {
		ids = append(ids, id)
	}
	sort.Strings(ids)
	for _, id := range ids {
		fmt.Println(id, "->", idx[id])
	}
	for _, p := range []string{"/id/orders_api/upstreams/1/dial", "/id/7", "/id/weaver", "/id/"} {
		out, err := resolve(p, idx)
		if err != nil {
			fmt.Println(p, "->", err)
		} else {
			fmt.Println(p, "->", out)
		}
	}
	var bad any
	json.Unmarshal([]byte(dup), &bad)
	fmt.Println(index(bad, "/config", map[string]string{}))
	_ = path.Join
}
```

What strikes me most is how little it takes to give a living structure stable names. One reserved field, one walk that builds an index, one rewrite of a path, and every office in the court can be called by title no matter how the seating changes; add one hash and one header, and two hands can work on the same tree without either undoing the other's work unseen. These are not inventions peculiar to Caddy. They are the same answers that libraries found for books that move between shelves, and that every careful court found for elders who move between seats: name the thing for what it is, not for where it happens to be, and before you act on what you saw, make sure it is still what you saw.
### Letter 17: On Persistence and the Remembered Word

Dear Reader,

We have spent three letters changing a living court through its inner chamber: loading whole configurations, editing branches by path, calling offices by name. All of that happened in memory. Now ask the uncomfortable question. At three in the morning the power fails at dwa, as power sometimes fails in Kumasi, and the server comes back twenty minutes later on the generator. Caddy starts again. Which configuration does it start with?

If Efua made every change by editing `/etc/caddy/Caddyfile` and running `caddy reload`, the answer is plain: the file. But on Tuesday she added the third orders API upstream through `/id/orders_api/upstreams`, and the file knows nothing about it. Is the third elder lost?

This letter is about the court's memory: where Caddy writes down the configuration it is running, how to bring it back, and the one decision every operator must make about which record is the truth.

**The autosave**

After every successful load, whether it came from `caddy run --config`, from `caddy reload`, from `POST /load`, or from a single PATCH under `/config/`, Caddy writes the complete JSON of the new configuration to a file called `autosave.json`, with file mode 0600 so that only Caddy's own user can read it. I watched it on a test machine: after a `POST /load`, the file appeared, and the log said:

```text
{"level":"info","msg":"autosaved config (load with --resume flag)","file":".../caddy/autosave.json"}
```

The file lives in Caddy's *configuration directory*, which is not the same as its data directory on most systems:

```text
where Caddy runs              autosave.json is in
────────────────────────────  ─────────────────────────────────────────
$XDG_CONFIG_HOME is set       $XDG_CONFIG_HOME/caddy/
Linux, as a normal user       ~/.config/caddy/
Linux, the systemd package    /var/lib/caddy/.config/caddy/
                              (the caddy user's HOME is /var/lib/caddy)
Docker (official image)       /config/caddy/   (XDG_CONFIG_HOME=/config)
macOS                         ~/Library/Application Support/Caddy/
Windows                       %AppData%\Caddy\
```

`caddy environ` prints the exact path as `caddy.ConfigAutosavePath`. Be careful with it: `caddy environ` also prints every environment variable of the process, and on a production machine those often include secrets. Read its output on the server; do not paste it into a chat or an issue.

Three details from the source are worth knowing. The file is written only *after* the new configuration has started and the old one has been stopped, so it never holds a configuration that failed to load. What is written is the JSON as it was given, before the `@id` fields were stripped, so your names survive in it. And if the new configuration is byte-for-byte the same as the running one, there is no reload and therefore no new write.

**Bringing it back: `--resume`**

To start from the remembered word instead of from a file, run:

```bash
caddy run --resume
```

On my test machine, after stopping Caddy and starting it this way, the log said `resuming from last configuration` and the site answered exactly as before the stop. `--resume` takes priority over `--config`: if you give both, Caddy warns that it is ignoring `--config` and resumes. And if there is no autosave file yet, `--resume` is not an error; Caddy falls back to the `--config` you gave, which makes `--resume` safe on the very first boot.

**Turning it off**

Sometimes you do not want a second copy of your configuration on disk. Perhaps it contains secrets you would rather keep only in your deployment system, or perhaps you want the file to be the only truth. Then say so, in the Caddyfile:

```caddyfile
{
	persist_config off
}

bonwire.example {
	root * /srv/bonwire/site
	file_server
}
```

which adapts to the JSON `"admin": {"config": {"persist": false}}`. With that set, loads still work exactly as before; only the write to `autosave.json` is skipped.

**The one decision: where is the truth?**

Now the heart of the letter. Caddy can be told what to be in two ways, a file and the API, and it can remember what it was told in two places, the file and the autosave. If you mix them carelessly, you will one day lose a change and not know why. So the Caddy project ships *two* systemd units, and the choice between them is the choice of a single source of truth:

```text
caddy.service      the FILE is the truth
                   ExecStart=/usr/bin/caddy run --environ --config /etc/caddy/Caddyfile
                   ExecReload=/usr/bin/caddy reload --config /etc/caddy/Caddyfile --force

caddy-api.service  the API is the truth; the autosave is its memory
                   ExecStart=/usr/bin/caddy run --environ --resume
```

Enable one, never both. With `caddy.service`, you change the Caddyfile and run `sudo systemctl reload caddy`, and on every boot Caddy reads the Caddyfile again. Any change you made through the API lives only until the next reload or reboot, when the file overwrites it. That is not a bug; it is what "the file is the truth" means. With `caddy-api.service`, you change Caddy only through the admin endpoint (perhaps from your own deployment tool), and on every boot Caddy resumes from the autosave. The Caddyfile, if you have one, is not read at all.

Here is the trap drawn out, because it catches people:

```text
Mon  Efua runs caddy.service with the Caddyfile (2 upstreams)
Tue  she POSTs localhost:9003 to /id/orders_api/upstreams   → 3 upstreams,
     autosave.json updated
Wed  she edits the Caddyfile to fix a typo in the shop block,
     sudo systemctl reload caddy                             → 2 upstreams!
     the reload sent the WHOLE Caddyfile to /load; the API change is gone
```

Nothing failed. Every step did exactly what it was told. The configuration from the file replaced the configuration in memory, as a configuration load always does. The only mistake was having two sources of truth.

There is a related subtlety with signals. Since 2.11.1, sending SIGUSR1 to Caddy reloads the configuration, but *only* if it was originally loaded from a file on the command line and has not since been changed through the API. If the API has touched it, SIGUSR1 is ignored with a warning, precisely to avoid the Wednesday trap above. And SIGHUP, which reloads nginx, does nothing to Caddy at all; it is logged and ignored.

Finally, a third way exists for large fleets: Caddy can *pull* its configuration. The `admin.config.load` field names a config loader module (the standard build has `caddy.config_loaders.http`, which fetches the config from a URL). Then the truth lives on some other server. A pulled config cannot itself pull another one unless it sets a positive `load_delay`; that guard stops a configuration from loading itself in an endless loop.

**Two mornings after a power cut**

Let me put these rules through the two mornings that matter. I tried both on a test machine, and the results are worth knowing before the generator ever starts at dwa.

The first morning: Caddy is the API kind, started as `caddy-api.service` starts it, with `--resume` and no `--config` at all, and there is no autosave yet, because the machine is new. Caddy does not fail. The log says `no autosave file exists`, then `admin endpoint started`, then `serving initial configuration`, and the initial configuration is empty: an admin endpoint on `localhost:2019` and nothing else. No site answers. That is correct, since nobody has told the court anything, but it means that under `caddy-api.service` the first act on a new machine must be a `POST /load` from your deployment tool. The usual way to make that first load is to start from the Caddyfile you already have: `caddy adapt --config /etc/caddy/Caddyfile` prints the JSON, and that JSON, sent to `/load` with `curl --data-binary`, becomes the first word the griot keeps. From then on the Caddyfile is a template you do not read again.

The second morning is subtler. Efua once ran with autosave on, so an `autosave.json` sits in the configuration directory. Later she decides the file should be the only truth and adds `persist_config off`. I did exactly that: loaded a configuration with persistence on, then loaded a new one with `persist_config off`. The new one served, and the old `autosave.json` was still there, untouched, holding the earlier configuration. Turning persistence off stops future writes; it does not erase what was already remembered. Then I stopped Caddy and started it with `--resume`. It logged `resuming from last configuration` and served the *old* configuration, the one I had replaced. A stale griot is still a griot, and `--resume` believes him.

So when you change modes, clear away what the old mode left. Moving from `caddy-api.service` to `caddy.service`, the stale file does no immediate harm, because that unit never resumes; delete it anyway, so that nobody runs `caddy run --resume` by hand during an outage and brings back last season's court. And turning persistence off under `caddy-api.service` is a contradiction: that unit has no other memory, so after the next reboot it will either resume something old or start empty.

**The smallest program that does what this does**

```go
package main

import (
	"bytes"
	"encoding/json"
	"os"
)

type Config struct {
	Admin *struct {
		Config *struct {
			Persist *bool `json:"persist,omitempty"`
		} `json:"config,omitempty"`
	} `json:"admin,omitempty"`
	Apps map[string]json.RawMessage `json:"apps,omitempty"`
}

var running []byte

func load(raw []byte, autosavePath string) error {
	if bytes.Equal(raw, running) {
		return nil // "config is unchanged"
	}
	var cfg Config
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&cfg); err != nil {
		return err // the old config keeps running; nothing is saved
	}
	// ... provision and start the new config, stop the old ...
	running = raw
	if cfg.Admin == nil || cfg.Admin.Config == nil || cfg.Admin.Config.Persist == nil || *cfg.Admin.Config.Persist {
		return os.WriteFile(autosavePath, raw, 0o600)
	}
	return nil
}
```

Notice the order of events, which is the whole lesson: decide, then run, then retire the old, and only then remember. Memory comes last because memory must only ever hold what actually ran.

**Where it lives:** `storage.go` defines `ConfigAutosavePath` as `autosave.json` inside `AppConfigDir()`, and `AppConfigDir` and `AppDataDir` with their per-platform rules. `caddy.go`, in `unsyncedDecodeAndRun`, writes the autosave after the swap, honouring `admin.config.persist`, and refuses recursive pulled configs. `cmd/commandfuncs.go` implements `--resume`, including the fallback to `--config` when there is no autosave.

**The griot and the remembered word**

In the courts of the Mande world, and in the Asante court in its own way, the word of the court was kept not on paper but in memory, by people whose office was to remember. The griot does not decide what the king says. He keeps what the king said, exactly, so that when a dispute arises years later about what was granted, to whom, on what terms, the court can recall the word rather than argue about it. And a careful court knows that a remembered word is only useful if there is one rememberer whose account is the account. If two griots keep different versions of the same grant, the court has not two memories but none, because every dispute now becomes a dispute about which griot to believe.

The autosave is the court's griot, and the lesson of the two systemd units is the lesson of the single rememberer. Under `caddy.service`, the written Caddyfile is the charter, and the griot's account is a convenience that the charter overrules at every reading. Under `caddy-api.service`, there is no charter; the griot's account *is* the law, and on waking the court recites it and carries on. Both are sound. What is unsound is to let the charter be read aloud on Wednesday when the griot has been keeping additions since Tuesday: the reading wipes the additions, and nobody did anything wrong except fail to decide whose word was the word. And notice when the griot speaks: only after the new arrangement has been seated and the old one released. A griot who recited a decree that never took effect would be worse than no griot at all.

**The practitioner's secret:** decide your source of truth on the first day and write it on the wall, literally, in a comment at the top of the Caddyfile or in the server's README: "This server is configured by FILE; API changes are temporary," or "This server is configured by API; the Caddyfile here is only a starting template." Then back up the matching thing. If the file is the truth, keep the Caddyfile in version control. If the API is the truth, back up `autosave.json` along with the data directory, because it is the only complete record of what the server is. And in Docker, mount `/config` as well as `/data`; without it the autosave vanishes with the container, and `--resume` resumes nothing.

**To rebuild it in any language:** after each configuration has fully started and the previous one has been stopped, write the configuration exactly as received (with its labels) to a well-known file readable only by the server's user, unless the configuration itself says not to; skip the write when nothing changed; on start-up, offer a "resume" mode that loads that file in preference to any other source, and falls back quietly when it does not exist. Document that file-driven and API-driven operation are two different modes, and give each its own service definition.

**Your turn.** Simulate a week of changes to dwa through the API and watch what the griot remembers. Each change is a complete config (as `/load` would receive it). Apply Caddy's rules: identical bytes and no force means `unchanged`; a config with an unknown top-level field is `rejected` and nothing changes; otherwise it is `loaded`, and it is `saved` unless its `admin.config.persist` is `false`. At the end, print what the autosave file holds, and what a `--resume` would start with.

```go-exercise
//! task: Write `(s *Server) change(raw string, force bool) string` that returns "unchanged" (same bytes as running, not forced), "rejected: <decode error>" (strict decode fails; nothing changes), "loaded, saved" or "loaded, not saved" (persist explicitly false). Only a loaded config with persist not false updates s.autosave. Then print the autosave and what --resume would start.
//! expect: Mon loaded, saved
//! expect: Tue unchanged
//! expect: Wed rejected: json: unknown field "adminn"
//! expect: Thu loaded, saved
//! expect: Fri loaded, not saved
//! expect: Sat loaded, saved
//! expect: autosave: {"apps":{"http":{"grace_period":"10s"}}}
//! expect: resume: {"apps":{"http":{"grace_period":"10s"}}}
//! hint: json.NewDecoder(strings.NewReader(raw)) with DisallowUnknownFields gives the strict decode; check bytes equality first, persist last.
package main

import (
	"encoding/json"
	"fmt"
	"strings"
)

type Config struct {
	Admin *struct {
		Config *struct {
			Persist *bool `json:"persist,omitempty"`
		} `json:"config,omitempty"`
	} `json:"admin,omitempty"`
	Apps map[string]json.RawMessage `json:"apps,omitempty"`
}

type Server struct {
	running  string
	autosave string
}

func (s *Server) change(raw string, force bool) string {
	s.running = raw
	s.autosave = raw // wrong: no unchanged check, no strict decode, ignores persist
	return "loaded, saved"
}

func main() {
	week := []struct {
		day   string
		raw   string
		force bool
	}{
		{"Mon", `{"apps":{"http":{"grace_period":"5s"}}}`, false},
		{"Tue", `{"apps":{"http":{"grace_period":"5s"}}}`, false},
		{"Wed", `{"adminn":{},"apps":{"http":{"grace_period":"7s"}}}`, false},
		{"Thu", `{"apps":{"http":{"grace_period":"10s"}}}`, false},
		{"Fri", `{"admin":{"config":{"persist":false}},"apps":{"http":{"grace_period":"20s"}}}`, false},
		{"Sat", `{"apps":{"http":{"grace_period":"10s"}}}`, true},
	}
	s := &Server{}
	for _, d := range week {
		fmt.Println(d.day, s.change(d.raw, d.force))
	}
	fmt.Println("autosave:", s.autosave)
	resumed := &Server{}
	resumed.change(s.autosave, false)
	fmt.Println("resume:", resumed.running)
	_ = strings.NewReader
}
```

```go-solution
package main

import (
	"encoding/json"
	"fmt"
	"strings"
)

type Config struct {
	Admin *struct {
		Config *struct {
			Persist *bool `json:"persist,omitempty"`
		} `json:"config,omitempty"`
	} `json:"admin,omitempty"`
	Apps map[string]json.RawMessage `json:"apps,omitempty"`
}

type Server struct {
	running  string
	autosave string
}

func (s *Server) change(raw string, force bool) string {
	if raw == s.running && !force {
		return "unchanged"
	}
	var cfg Config
	dec := json.NewDecoder(strings.NewReader(raw))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&cfg); err != nil {
		return "rejected: " + err.Error()
	}
	s.running = raw
	persist := cfg.Admin == nil || cfg.Admin.Config == nil ||
		cfg.Admin.Config.Persist == nil || *cfg.Admin.Config.Persist
	if !persist {
		return "loaded, not saved"
	}
	s.autosave = raw
	return "loaded, saved"
}

func main() {
	week := []struct {
		day   string
		raw   string
		force bool
	}{
		{"Mon", `{"apps":{"http":{"grace_period":"5s"}}}`, false},
		{"Tue", `{"apps":{"http":{"grace_period":"5s"}}}`, false},
		{"Wed", `{"adminn":{},"apps":{"http":{"grace_period":"7s"}}}`, false},
		{"Thu", `{"apps":{"http":{"grace_period":"10s"}}}`, false},
		{"Fri", `{"admin":{"config":{"persist":false}},"apps":{"http":{"grace_period":"20s"}}}`, false},
		{"Sat", `{"apps":{"http":{"grace_period":"10s"}}}`, true},
	}
	s := &Server{}
	for _, d := range week {
		fmt.Println(d.day, s.change(d.raw, d.force))
	}
	fmt.Println("autosave:", s.autosave)
	resumed := &Server{}
	resumed.change(s.autosave, false)
	fmt.Println("resume:", resumed.running)
	_ = strings.NewReader
}
```

Consider how much safety comes from the order of four small acts. Decide whether the new word is lawful; seat it; release the old; and only then let the griot remember. Swap any two of them and the court can wake one morning to recite a decree that never took effect, or forget one that did. A server that keeps its own memory this carefully can lose its power, its process, even its whole machine, and come back speaking exactly the words it last spoke. That is not a small thing to ask of a program, and it is done here with a single file and the discipline to write it last.
## Part IV: The HTTP App

### Letter 18: On Servers, Listeners and the Gates of the Compound

Dear Reader,

We have finished our tour of the inner chamber, where the court decides what it will be. Now we walk out into the part of the palace that the public sees, the part that does the work for which the whole court exists: answering petitions. In Caddy that part is one app among the four in the standard build, the `http` app, and it is by far the largest room in the palace. Part IV of these letters walks through it from the outer wall inward: the gates (this letter), the order of petitions (routes), the chain of hands (middleware), the questions asked at the gate (matchers), the substitution of names (placeholders), the protocol of precedence (directive order), and two of the offices that answer most petitions in the world, the file server and its second door, `try_files`.

We begin at the wall, because before anything can be answered, something must be listening.

**What a listener is**

In Letter 1 we wrote a server from `net.Listen` in twenty lines. Recall what the call did. It asked the operating system for a socket bound to an address and a port, and told the kernel to queue incoming connections on it. That socket is a gate in the compound wall. Nobody gets in except through a gate, and each gate is at a definite place: an interface (which network card, or all of them, or only loopback) and a port number.

A web server usually needs several gates. Port 443 for HTTPS over TCP. Port 443 again over UDP, for HTTP/3, which runs over QUIC. Port 80 for plain HTTP, if only to redirect people to 443. Perhaps a private port on loopback for an internal service. Each is a separate socket, and a misplaced one is a security hole or a silent failure.

**Servers in the http app**

The http app's JSON holds a map of named *servers*:

```json
{
  "apps": {
    "http": {
      "http_port": 80,
      "https_port": 443,
      "servers": {
        "srv0": {
          "listen": [":443"],
          "routes": []
        }
      }
    }
  }
}
```

A server, in Caddy's sense, is a set of listen addresses that share one set of routes and one set of settings (timeouts, protocols, logs, TLS connection policies). The names are yours to choose; the Caddyfile adapter names them `srv0`, `srv1` and so on, in order, and the automatic HTTPS redirects get a server of their own called `remaining_auto_https_redirects`. `http_port` and `https_port` (defaults 80 and 443) tell Caddy which ports mean "HTTP" and "HTTPS" when it decides about certificates and redirects; they do not by themselves open anything.

In the Caddyfile you rarely write listen addresses. The site addresses imply them: `bonwire.example` means "HTTPS, so port 443", and the adapter gathers every site on the same port into one server. That is why the whole Bonwire Caddyfile of Letter 5, with its four sites, adapts to a single `srv0` listening on `:443`; when it starts, automatic HTTPS adds the redirect server on `:80` by itself. When you do want to say which interface to listen on, the `bind` directive says it, and the `servers` global option tunes a server's settings by its listen address. Here is a Caddyfile that names the public server and gives the office page a loopback-only gate:

```caddyfile
{
	servers :443 {
		name public
		timeouts {
			read_header 10s
			idle 2m
		}
		protocols h1 h2 h3
	}
}

bonwire.example {
	respond "akwaaba"
}

:8080 {
	bind 127.0.0.1 [::1]
	respond "office only"
}
```

Adapt it and look only at the servers' settings (I have removed the routes):

```text
public {"listen": [":443"], "read_header_timeout": 10000000000, "idle_timeout": 120000000000, "protocols": ["h1", "h2", "h3"]}
srv0   {"listen": ["127.0.0.1:8080", "[::1]:8080"]}
```

Two things to notice. The `bind` produced two listen addresses for one site, one for each loopback family. And the durations came out as plain integers. In Caddy's JSON a duration may be a string in Go's syntax (`"10s"`, `"2m"`, with `d` also allowed for a day) or a bare integer, and **a bare integer means nanoseconds**. Ten seconds is ten thousand million nanoseconds. If you ever write `"idle_timeout": 120` in JSON thinking it means two minutes, you have asked for 120 nanoseconds.

**The grammar of a network address**

Every `listen` entry, every admin address, every upstream `dial` in Caddy is written in one small grammar, the *network address*:

```text
[network/]address

network   tcp (the default), tcp4, tcp6, udp, udp4, udp6,
          ip, ip4, ip6, unix, unixgram, unixpacket, fd, fdgram

address   host              dwa
          host:port         localhost:2019
          :port             :443          (all interfaces)
          [ipv6%zone]:port  [::1]:8080
          :start-end        :8000-8010    (a range: eleven ports)
          /path/to/socket   with unix networks: unix//run/caddy/admin.sock
          /path|0200        a unix socket with its file mode
          a number          with fd networks: a socket handed over by systemd
```

The parser that reads it is short enough to show whole in outline. It is `SplitNetworkAddress` and `ParseNetworkAddressWithDefaults` in `listeners.go`:

```text
1. Cut at the FIRST "/". If there was one, the left side, trimmed and
   lower-cased, is the network. For unix* and fd* networks, the whole
   right side is the host (a path or a number); there is no port.
2. Otherwise split host and port with net.SplitHostPort. If that fails
   (usually "missing port"), strip [ ] and retry with a dummy port, so
   "dwa" gives host "dwa" and no port.
3. If no network was given, use the default ("tcp").
4. If there is a port, cut it at "-": start and end. Each must be a
   16-bit unsigned number; end must not be less than start; the span
   must not exceed 65535 ports.
5. Return NetworkAddress{Network, Host, StartPort, EndPort}.
```

The result type is plain data, in Pike's spirit:

```go
type NetworkAddress struct {
	Network   string
	Host      string
	StartPort uint
	EndPort   uint
}
```

A single port has `StartPort == EndPort`. No port at all is `0, 0`. A range is the two ends, and `ListenAll` opens one socket for each port in it, closing every one it opened if any of them fails, so that a range is bound whole or not at all. (Law III appears even here, at the smallest scale.)

To open a socket from a plugin you do not call `net.Listen` yourself, and, though older docs say otherwise, there is no package-level `caddy.Listen` function in v2.11.9. You parse, then ask the address to listen:

```go
na, err := caddy.ParseNetworkAddress("tcp/localhost:9010")
if err != nil {
	return err
}
ln, err := na.Listen(ctx, 0, net.ListenConfig{})
```

The second argument, `0`, is the offset into the port range. Going through the address rather than `net.Listen` matters because of the pool you built in Letter 12. On Unix systems Caddy sets `SO_REUSEPORT`, so the new configuration's socket can bind the same address while the old configuration still holds it, and a reference count in the pool tracks who is using what. On Windows and Solaris, where that option is not available in the same form, Caddy shares one real socket and fakes the `Close` of the old configuration until the count reaches zero. Either way, a reload never leaves a moment in which the port is closed.

**What each gate speaks, and how patiently**

A server has a list of protocols. The default is `["h1","h2","h3"]`: HTTP/1.1, HTTP/2 and HTTP/3 are all on, and have been since v2.6.0 in 2022. HTTP/2 (`h2`) runs only over TLS; its cleartext form, `h2c`, is used only when you name it; and enabling either requires `h1`. HTTP/3 runs over QUIC on UDP, on the HTTPS port, so a firewall that opens only TCP 443 silently disables it; open UDP 443 too (in Docker, publish `443:443/udp`). On a plain-HTTP test server you will see the log say `HTTP/3 skipped because it requires TLS`, which is correct.

And each gate has its patience, the timeouts. These are the defaults in v2.11.9:

```text
idle_timeout            5m    a kept-alive connection with no request
read_header_timeout     1m    to receive the request headers
read_idle_timeout       1m    a stall while reading the body
write_idle_timeout      1m    a stall while writing the response
read_timeout            none  the whole request, start to end
write_timeout           none  the whole response
max_header_bytes        16 KiB larger headers get 431
```

The idle timeouts (new in 2.11.6) reset on every successful read or write; only a stall trips them, so a slow but steady download from a weaver's phone on a weak signal is never cut off, while a connection that stops talking altogether is. That is the right patience for the internet as it is in most of Africa: slow is fine, silent is not. The 16 KiB header limit is also new in 2.11.6 (it was Go's 1 MB before), and so is a piece of hardening worth knowing: request header names containing an underscore (since 2.11.4) or a dot (since 2.11.6) are dropped, because different programs disagree about whether `X_Real_IP` and `X-Real-IP` are the same header, and that disagreement has been used in attacks. If a backend truly needs such a header, list it in `expected_underscore_headers` or `expected_dot_headers`.

**The smallest program that does what this does**

```go
package main

import (
	"fmt"
	"net"
	"net/http"
	"time"
)

func main() {
	mux := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "you came in by %s\n", r.Context().Value(http.LocalAddrContextKey))
	})
	for _, addr := range []string{"127.0.0.1:8080", "[::1]:8080"} {
		ln, err := net.Listen("tcp", addr)
		if err != nil {
			panic(err)
		}
		srv := &http.Server{Handler: mux, ReadHeaderTimeout: time.Minute, IdleTimeout: 5 * time.Minute, MaxHeaderBytes: 16 << 10}
		go srv.Serve(ln)
	}
	select {}
}
```

Two gates, one shared set of routes (here a single handler), one set of patience. That is a Caddy server in miniature: many listeners, one handler chain.

**Where it lives:** `listeners.go` holds `NetworkAddress`, `ParseNetworkAddress`, `SplitNetworkAddress`, `ListenAll` and the `listenerPool`; `listen_unix.go` sets `SO_REUSEPORT`; `listen.go` has the shared-listener fallback. `modules/caddyhttp/app.go` holds the http app (`http_port`, `https_port`, `grace_period`, the default timeouts, and `Start`, which opens every server's listeners); `modules/caddyhttp/server.go` holds the `Server` struct with every field listed above.

**The gates of the compound**

An Asante palace compound, like any great compound in West Africa, is walled, and the wall has few openings, each with its purpose. The main gate faces the public road, and through it come petitioners, visitors, the whole town on a durbar day. A side gate opens toward the household's own quarters, used by family and servants, never by strangers. A back gate leads to the stores and is opened when goods arrive. Each gate is a fixed place in the wall; each has a keeper; each keeper knows which court that gate leads into, and how long to wait for a visitor who stands in the gateway without speaking before closing it.

A Caddy server is a court with its gates. The listen addresses are the openings in the wall, each at a definite place: `:443` is the main gate onto the public road, open on every interface; `127.0.0.1:8080` is a side gate opening only onto the household's own ground, unreachable from the road. A port range is a row of identical gates built together, and the rule that they are opened all together or not at all is the mason's rule that you do not leave half a gateway in a wall. The protocols are the languages the keeper at that gate speaks. The timeouts are the keeper's patience: he waits a minute for a visitor to state his business (`read_header_timeout`), five minutes for a known visitor who has paused between errands (`idle_timeout`), and he does not hurry anyone who is speaking slowly, only one who has fallen silent. And the 16 KiB limit is the keeper's rule that a petition must fit on what a man can carry; whoever arrives with a cartload of papers is turned away at the gate with a 431 before the court spends a moment on him.

**The practitioner's secret:** when a site works from the server itself but not from outside, the answer is nearly always at the gate, not in the routes. Check three things in order: what Caddy is actually listening on (`ss -ltnp` and `ss -lunp` on Linux, looking for `caddy` on `:443` TCP *and* UDP), what the firewall lets through (cloud providers often have a second firewall outside the machine), and whether a `bind` or a `default_bind` has quietly restricted the interface. And when you write listen addresses by hand in JSON, write the network explicitly for anything unusual (`udp/:443`, `unix//run/caddy/admin.sock`); the default `tcp` is right for nearly everything, but "nearly" is where outages live.

**To rebuild it in any language:** define one textual grammar for network addresses (an optional network before the first slash, then host and optional port or port range, or a path for local sockets) and parse it into plain data with explicit start and end ports; use that one parser everywhere an address appears. Group listeners into servers that share one handler chain and one set of settings. Make every listener a shared, reference-counted resource keyed by its address, so that a new configuration can take over a socket without it ever being closed. Bound header size and stall time by default; do not bound total request time by default.

**Your turn.** Efua is auditing every address that appears in the cooperative's configs, and she wants a parser that agrees with Caddy's. Write it.

```go-exercise
//! task: Write `parse(addr string) (Addr, error)` following Caddy's rules: cut the network at the first "/" (lower-cased; default "tcp"); for "unix" networks the rest is the host and there is no port; otherwise use net.SplitHostPort, and on failure retry with the brackets trimmed and a dummy port to get a host with no port; a port may be "start-end" (each parsed with strconv.ParseUint(s, 10, 16)); fail with "invalid start port: <err>" or "end port must not be less than start port".
//! expect: :443 -> tcp host="" ports 443-443 (1)
//! expect: localhost:2019 -> tcp host="localhost" ports 2019-2019 (1)
//! expect: udp/:443 -> udp host="" ports 443-443 (1)
//! expect: [::1]:8080 -> tcp host="::1" ports 8080-8080 (1)
//! expect: TCP4/203.0.113.10:80 -> tcp4 host="203.0.113.10" ports 80-80 (1)
//! expect: :8000-8010 -> tcp host="" ports 8000-8010 (11)
//! expect: unix//run/caddy/admin.sock -> unix host="/run/caddy/admin.sock" no port
//! expect: dwa -> tcp host="dwa" no port
//! expect: :9010-9001 -> error: end port must not be less than start port
//! expect: :http -> error: invalid start port: strconv.ParseUint: parsing "http": invalid syntax
//! hint: strings.Cut(addr, "/") finds the network; net.SplitHostPort(net.JoinHostPort(strings.Trim(a, "[]"), "0")) recovers a host with no port; strings.Cut(port, "-") finds a range.
package main

import (
	"fmt"
	"net"
	"strconv"
	"strings"
)

type Addr struct {
	Network   string
	Host      string
	StartPort uint
	EndPort   uint
}

func parse(addr string) (Addr, error) {
	host, port, err := net.SplitHostPort(addr) // wrong: no network, no ranges, no unix, no bare host
	if err != nil {
		return Addr{}, err
	}
	p, _ := strconv.Atoi(port)
	return Addr{Network: "tcp", Host: host, StartPort: uint(p), EndPort: uint(p)}, nil
}

func main() {
	for _, in := range []string{":443", "localhost:2019", "udp/:443", "[::1]:8080", "TCP4/203.0.113.10:80",
		":8000-8010", "unix//run/caddy/admin.sock", "dwa", ":9010-9001", ":http"} {
		a, err := parse(in)
		switch {
		case err != nil:
			fmt.Printf("%s -> error: %v\n", in, err)
		case a.StartPort == 0 && a.EndPort == 0:
			fmt.Printf("%s -> %s host=%q no port\n", in, a.Network, a.Host)
		default:
			fmt.Printf("%s -> %s host=%q ports %d-%d (%d)\n", in, a.Network, a.Host, a.StartPort, a.EndPort, a.EndPort-a.StartPort+1)
		}
	}
	_ = strings.Cut
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
	"net"
	"strconv"
	"strings"
)

type Addr struct {
	Network   string
	Host      string
	StartPort uint
	EndPort   uint
}

func parse(addr string) (Addr, error) {
	network := ""
	a := addr
	if before, after, found := strings.Cut(addr, "/"); found {
		network = strings.ToLower(strings.TrimSpace(before))
		a = after
	}
	if network == "" {
		network = "tcp"
	}
	if strings.HasPrefix(network, "unix") {
		return Addr{Network: network, Host: a}, nil
	}
	host, port, err := net.SplitHostPort(a)
	if err != nil {
		host, _, err = net.SplitHostPort(net.JoinHostPort(strings.Trim(a, "[]"), "0"))
		if err != nil {
			return Addr{}, err
		}
		port = ""
	}
	if port == "" {
		return Addr{Network: network, Host: host}, nil
	}
	before, after, found := strings.Cut(port, "-")
	if !found {
		after = before
	}
	start, err := strconv.ParseUint(before, 10, 16)
	if err != nil {
		return Addr{}, fmt.Errorf("invalid start port: %v", err)
	}
	end, err := strconv.ParseUint(after, 10, 16)
	if err != nil {
		return Addr{}, fmt.Errorf("invalid end port: %v", err)
	}
	if end < start {
		return Addr{}, errors.New("end port must not be less than start port")
	}
	return Addr{Network: network, Host: host, StartPort: uint(start), EndPort: uint(end)}, nil
}

func main() {
	for _, in := range []string{":443", "localhost:2019", "udp/:443", "[::1]:8080", "TCP4/203.0.113.10:80",
		":8000-8010", "unix//run/caddy/admin.sock", "dwa", ":9010-9001", ":http"} {
		a, err := parse(in)
		switch {
		case err != nil:
			fmt.Printf("%s -> error: %v\n", in, err)
		case a.StartPort == 0 && a.EndPort == 0:
			fmt.Printf("%s -> %s host=%q no port\n", in, a.Network, a.Host)
		default:
			fmt.Printf("%s -> %s host=%q ports %d-%d (%d)\n", in, a.Network, a.Host, a.StartPort, a.EndPort, a.EndPort-a.StartPort+1)
		}
	}
	_ = strings.Cut
}
```

There is something quietly beautiful in a single grammar that names every opening a program can have into the world: a port on every interface, a port on one, a row of ports, a file on disk that is a door, a number handed down by the system that started you. One small parser, used everywhere, turns all of them into the same four fields, and from those four fields a server can open its gates, share them across reloads, and close them only when no one needs them any longer. The wall of the compound is drawn once, in plain data, and every gate in it is known by its place.
### Letter 19: On Routes and the Order of Petitions

Dear Reader,

A gate is open, and a petition has come through it. The okyeame now faces the question that every court faces a thousand times a day: what is to be done with *this* petition? A request for the shop's front page, a call to the orders API, a weaver's phone opening a WebSocket to the relay, a scanner probing for `/wp-admin` on a site that has never run WordPress. Each needs a different answer, and the server must decide which answer quickly, predictably, and in a way that the person who wrote the configuration can predict by reading it.

Caddy's answer is the *route*, and the discipline that governs routes is the fifth Law of the Gate: **order is explicit. Routes run in the order written.**

**What a route is**

A route is a small piece of data with three parts and one modifier:

```json
{
  "group": "",
  "match": [ { "host": ["api.bonwire.example"] } ],
  "handle": [ { "handler": "reverse_proxy", "upstreams": [ { "dial": "localhost:9001" } ] } ],
  "terminal": true
}
```

`match` is a list of matcher sets: the questions this route asks of a request (Letter 21 opens them). `handle` is a list of handlers: the offices that act if the questions are answered yes. `terminal` says: if this route matched, no later route may run. `group` names a set of routes of which at most one may run. A server's `routes` is a list of these, in order.

Here is the rule for a list of routes, stated as exactly as I can:

```text
For a request R and routes r0, r1, r2, ... in order:
  for each route ri:
      if ri is in a group that has already had a match: skip it
      if none of ri's matcher sets matches R:         skip it
      mark ri's group (if any) as matched
      add ri's handlers, in order, to the chain
      if ri is terminal: stop looking at later routes
  the chain ends in an empty handler that writes nothing
```

Every route whose matchers say yes contributes its handlers, and the handlers of all the matching routes are joined into **one chain**, in the order the routes are written. That is the deep idea, and it surprises people who expect "first match wins". In Caddy, the first match does not win; every match joins, until a terminal route or a group says stop.

Why join rather than choose? Because most real configurations are layers. Efua wants a header on every response from the shop, compression on most of them, and a file server at the bottom. Those are three routes, or three handlers in one route, and the request should pass through all of them. "First match wins" would force her to repeat the header handler in every branch. Joining lets each concern be written once.

**How the Bonwire Caddyfile becomes routes**

Adapt the canonical Caddyfile of Letter 5 and you see this structure for every site (I show one, abridged from the real adapter output):

```json
{
  "match": [ { "host": ["bonwire.example"] } ],
  "handle": [
    {
      "handler": "subroute",
      "routes": [
        {
          "handle": [
            { "handler": "vars", "root": "/srv/bonwire/site" },
            { "handler": "encode", "encodings": { "gzip": {}, "zstd": {} }, "prefer": ["zstd", "gzip"] },
            { "handler": "file_server", "hide": ["./Caddyfile"] }
          ]
        }
      ]
    }
  ],
  "terminal": true
}
```

Each site block becomes one top-level route: matched by host, marked terminal, and holding a `subroute` handler whose own routes are the site's directives. Terminal, because once a request has been matched to `bonwire.example`, it must never fall through into `api.bonwire.example`'s handlers. The `subroute` is itself a handler that contains a list of routes and runs the same algorithm inside: routes all the way down. (Notice also that the `root` directive became a `vars` handler that sets `root`. The file server reads it later. Several directives are not what their names suggest; Letter 23 lists them.)

The four sites of the Bonwire file become four such terminal routes in one server's list. A request for `relay.bonwire.example` walks the list: the shop's route asks "is the host `bonwire.example`?" and is told no, so it is skipped; and so on until the relay's route says yes, adds its subroute, and, being terminal, ends the walk.

**What happens when nothing matches**

Suppose a request arrives at dwa for `Host: kumasi-news.example`, a name dwa does not serve. No route matches. The chain consists only of the empty handler at the end, which writes nothing. Go's HTTP server, seeing a handler return without writing, sends **status 200 with an empty body**. In the access log the line says `NOP` with status 0. This surprises everyone once. It is not an error; it is the faithful result of "no office was asked to answer". If you want a different answer for strangers, write a catch-all site (`:443` or `http://`) with a `respond` or `abort` at the end.

**Groups: one of these, but only one**

Sometimes you want "first match wins" after all. Efua's shop has a special section, `/cloth/*`, served by a templating handler, and everything else served as plain files. She wants exactly one of the two. Matching and joining would give her both for `/cloth/...` (the special handler and then the general one). The tool for this is the `group`: put both routes in the same group, and once one of them has matched, the others in that group are skipped without even running their matchers.

In the Caddyfile you never write group names; you write `handle` blocks, and the adapter puts sibling `handle` blocks in one group. Adapt a site that has a `handle_path /api/*` block followed by a bare `handle` block, and both routes come out carrying the same `"group": "group2"` (the adapter numbers the groups it invents). The fallback `handle` with no matcher catches everything the first did not. Letter 23 returns to this, because `handle` is how you get "first match wins" in a language whose default is "every match joins".

**The machine: compiled once, matched per request**

Now the mechanism, which is elegant. You might expect the server to walk the routes for each request and build a fresh list of handlers. It does not quite. At provision time, `RouteList.Compile` in `modules/caddyhttp/routes.go` turns the whole list of routes into a single `Handler` by wrapping, back to front:

```go
func (routes RouteList) Compile(next Handler) Handler {
	mid := make([]Middleware, 0, len(routes))
	for _, route := range routes {
		mid = append(mid, wrapRoute(route))
	}
	stack := next
	for _, middleware := range slices.Backward(mid) {
		stack = middleware(stack)
	}
	return stack
}
```

`wrapRoute(route)` returns a function that, given "the rest of the chain", returns a handler that does this at request time: if the route's group is already satisfied, call the rest; if the matchers say no, call the rest; otherwise mark the group, and run this route's own handlers, whose `next` is the rest of the chain (or, if the route is terminal, the empty handler, so that nothing after it runs). So the "joining" is not a list built per request. It is a chain of closures built once, where each route decides at the moment a request passes whether to step aside or to step in. Matching is deferred to request time; structure is fixed at load time. Pike's Rule 5 again: choose the right structure (a chain of wrapped handlers) and the algorithm (route a request) becomes self-evident.

**Where it lives:** `modules/caddyhttp/routes.go` holds `Route`, `RouteList`, `Compile`, `wrapRoute` and `MatcherSet`; `modules/caddyhttp/subroute.go` holds the `subroute` handler; `modules/caddyhttp/caddyhttp.go` holds `emptyHandler`; `modules/caddyhttp/app.go` compiles each server's routes in `Provision` with `srv.Routes.Compile(emptyHandler)`.

**The smallest program that does what this does**

```go
type Route struct {
	Match    func(*http.Request) bool
	Handlers []string
	Terminal bool
	Group    string
}

func plan(routes []Route, r *http.Request) []string {
	var chain []string
	done := map[string]bool{}
	for _, rt := range routes {
		if rt.Group != "" && done[rt.Group] {
			continue
		}
		if rt.Match != nil && !rt.Match(r) {
			continue
		}
		if rt.Group != "" {
			done[rt.Group] = true
		}
		chain = append(chain, rt.Handlers...)
		if rt.Terminal {
			break
		}
	}
	return chain
}
```

This builds the list rather than the chain of closures, which is the right way to *understand* routing and the wrong way to *run* it fast. You will write the full version in the exercise.

**The order of petitions at the court**

When the okyeame receives a petition at the Asante court, he does not hand it to the first elder who might have an interest in it and forget the rest. A matter about land passes through several hands in a fixed order: the okyeame puts it in proper speech; the elder of that quarter hears whether it concerns his people; the elder responsible for land hears it; and the chief gives the answer. Each of them is consulted because the matter concerns him, and the order of consultation is the court's custom, known to all, not improvised for each case. A matter that concerns no one in particular still passes through the okyeame, and if no elder claims it, the petitioner is sent away with nothing said, which is itself an answer.

That is a route list. Each route is an elder with a question (does this concern me?) and a part to play if it does. Every elder whose question is answered yes plays his part, in the order of the court's custom, which is the order written. A terminal route is the custom that once the chief has spoken on a matter, no one after him speaks on it. A group is a set of elders who share one responsibility, such as two judges of the same quarter: whichever of them is consulted first takes the case, and the other does not hear it. And the empty answer for a petition no one claims is the 200 with nothing in it: the court received you, and had nothing to say.

**The practitioner's secret:** when you are unsure what a request will pass through, do not guess from the Caddyfile. Adapt it and read the routes in order, asking of each, for your one request: group already taken? matchers yes or no? terminal? Write the resulting chain down on paper. It takes two minutes and is never wrong, whereas guessing from the Caddyfile is wrong whenever directive sorting (Letter 23) has moved something. And when a request returns an empty 200 that you did not expect, the first suspect is always "nothing matched": the host is not what you think (a port in it, a `www.` missing), or the path matcher is exact where you meant a prefix.

**To rebuild it in any language:** represent routes as data (matcher sets, a list of handlers, a terminal flag, an optional group); compile the list once into a chain where each route, at request time, either steps aside (group taken or no match) or runs its handlers with the rest of the chain as their next; mark groups in per-request state so that at most one route per group runs; make terminal routes end the chain; end every chain in an empty handler that writes nothing.

**Your turn.** Here is the inside of the `bonwire.example` site as Efua has grown it: a route that sets the root for everything, a health check that answers alone, a cache header for the cloth pages, and a group of two (the orders API under `/api/*`, and everything else to the file server). Plan the chain for each request.

```go-exercise
//! task: Write `plan(routes, method, path)` returning the handler names the request passes through: skip a route whose group is already taken or whose matchers do not match (no matchers = match all; path patterns are exact, or a prefix when they end in "*"); mark its group; append its handlers; stop after a terminal route.
//! expect: GET /cloth/adweneasa -> vars headers file_server
//! expect: GET /api/orders/ord-0042 -> vars rewrite reverse_proxy
//! expect: GET /healthz -> vars static_response
//! expect: GET /api -> vars file_server
//! expect: POST /cloth/oyokoman -> vars headers file_server
//! hint: Keep a map of taken groups for this one request; a route with no Paths matches everything; strings.HasSuffix(p, "*") means compare with strings.HasPrefix.
package main

import (
	"fmt"
	"strings"
)

type Route struct {
	Paths    []string // any one may match; empty = match every request
	Handlers []string
	Terminal bool
	Group    string
}

func pathMatch(pattern, path string) bool {
	if strings.HasSuffix(pattern, "*") {
		return strings.HasPrefix(path, strings.TrimSuffix(pattern, "*"))
	}
	return pattern == path
}

func plan(routes []Route, method, path string) []string {
	for _, r := range routes {
		for _, p := range r.Paths {
			if pathMatch(p, path) {
				return r.Handlers // wrong: first match wins, nothing joins
			}
		}
	}
	return nil
}

func main() {
	site := []Route{
		{Handlers: []string{"vars"}},
		{Paths: []string{"/healthz"}, Handlers: []string{"static_response"}, Terminal: true},
		{Paths: []string{"/cloth/*"}, Handlers: []string{"headers"}},
		{Paths: []string{"/api/*"}, Handlers: []string{"rewrite", "reverse_proxy"}, Group: "g1"},
		{Handlers: []string{"file_server"}, Group: "g1"},
	}
	for _, req := range [][2]string{{"GET", "/cloth/adweneasa"}, {"GET", "/api/orders/ord-0042"},
		{"GET", "/healthz"}, {"GET", "/api"}, {"POST", "/cloth/oyokoman"}} {
		fmt.Println(req[0], req[1], "->", strings.Join(plan(site, req[0], req[1]), " "))
	}
}
```

```go-solution
package main

import (
	"fmt"
	"strings"
)

type Route struct {
	Paths    []string // any one may match; empty = match every request
	Handlers []string
	Terminal bool
	Group    string
}

func pathMatch(pattern, path string) bool {
	if strings.HasSuffix(pattern, "*") {
		return strings.HasPrefix(path, strings.TrimSuffix(pattern, "*"))
	}
	return pattern == path
}

func matches(r Route, path string) bool {
	if len(r.Paths) == 0 {
		return true
	}
	for _, p := range r.Paths {
		if pathMatch(p, path) {
			return true
		}
	}
	return false
}

func plan(routes []Route, method, path string) []string {
	var chain []string
	taken := map[string]bool{}
	for _, r := range routes {
		if r.Group != "" && taken[r.Group] {
			continue
		}
		if !matches(r, path) {
			continue
		}
		if r.Group != "" {
			taken[r.Group] = true
		}
		chain = append(chain, r.Handlers...)
		if r.Terminal {
			break
		}
	}
	return chain
}

func main() {
	site := []Route{
		{Handlers: []string{"vars"}},
		{Paths: []string{"/healthz"}, Handlers: []string{"static_response"}, Terminal: true},
		{Paths: []string{"/cloth/*"}, Handlers: []string{"headers"}},
		{Paths: []string{"/api/*"}, Handlers: []string{"rewrite", "reverse_proxy"}, Group: "g1"},
		{Handlers: []string{"file_server"}, Group: "g1"},
	}
	for _, req := range [][2]string{{"GET", "/cloth/adweneasa"}, {"GET", "/api/orders/ord-0042"},
		{"GET", "/healthz"}, {"GET", "/api"}, {"POST", "/cloth/oyokoman"}} {
		fmt.Println(req[0], req[1], "->", strings.Join(plan(site, req[0], req[1]), " "))
	}
}
```

Look at what we have: a list of plain records, each with a question and a part to play, read in the order written, every yes joining the chain, a terminal flag to say "here the matter ends", a group name to say "only one of us". From those few ideas comes every arrangement a web server needs, from a single static site to a dozen applications behind one address, and a reader of the configuration can predict, by reading top to bottom, exactly what will happen to any petition. Explicit order is a humble virtue. It is also the reason a court of many offices can be trusted: everyone can see, before the petition is spoken, the path it will take.
### Letter 20: On Middleware and the Chain of Hands

Dear Reader,

In the last letter we saw that the handlers of all matching routes are joined into one chain. I used the word "chain" as if its meaning were obvious. It is not, and the exact meaning is the most important idea in the whole HTTP app. So in this letter we slow down and look at a single link: what a handler receives, what it may do, what it gives to the next, and what comes back to it. When you understand one link completely, you understand every handler Caddy has and every one you will ever write.

**One signature**

Here is the interface every handler in the `http.handlers` namespace implements, exactly as it is written in `modules/caddyhttp/caddyhttp.go`:

```go
type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}

type HandlerFunc func(http.ResponseWriter, *http.Request) error

type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}
```

Compare it with the standard library's `http.Handler`, which you met in Letter 1: `ServeHTTP(http.ResponseWriter, *http.Request)`, no third argument, no return value. Caddy changes two things, and each change is a decision worth understanding.

*The third argument, `next`.* A middleware handler receives the rest of the chain as a value. It may call `next.ServeHTTP(w, r)` to pass the request on, or it may not. If it does not, the chain ends at this handler: it is the one that answers. That single choice, call next or not, divides all handlers into two kinds. The ones that usually pass the request on (`headers`, `encode`, `vars`, `rewrite`) are middleware in the narrow sense. The ones that usually answer and stop (`file_server`, `reverse_proxy`, `static_response`) are responders. But it is the same interface for both; the difference is only in what the code does.

*The return value, `error`.* In the standard library, a handler that fails must write the error response itself, and the code above it never learns that anything went wrong. In Caddy, a handler that fails returns an error, and the error travels back up the chain to the server. "Errors are values," says the Go proverb, and here the proverb is architecture: because errors are returned rather than written, the server can decide, in one place, how to answer every error of every handler. That one place is the server's `errors` routes, which the Caddyfile calls `handle_errors` (Letter 26). To say *which* error, a handler wraps it with a status code:

```go
return caddyhttp.Error(http.StatusNotFound, err)
```

and the server reads the status from the `HandlerError` that comes back.

**Down and up**

Here is the picture I want you to carry. A request flows *down* the chain, from the first handler to the last. The response flows back *up*, through the same handlers in reverse, as each `next.ServeHTTP` call returns.

```text
            request goes DOWN                     response comes UP
                    │                                     ▲
   ┌────────────────▼─────────────────┐                   │
   │ headers   set Cache-Control      │ ─ returns ────────┘
   │           next.ServeHTTP(w2, r) ─┼──┐
   └──────────────────────────────────┘  │
   ┌─────────────────────────────────────▼┐
   │ encode    w2 = a compressing writer  │ ─ flushes and closes the compressor
   │           next.ServeHTTP(w2, r) ─────┼──┐
   └──────────────────────────────────────┘  │
   ┌─────────────────────────────────────────▼┐
   │ file_server  open file, write to w2      │ ─ returns nil (or an Error 404)
   │              (does not call next)        │
   └──────────────────────────────────────────┘
```

A handler can act at three moments: before calling next (on the way down: set a header, rewrite the path, check a password), by *wrapping the writer* it passes to next (so that whatever the later handlers write passes through it: compression, header deferral, response capture), and after next returns (on the way up: log, clean up, inspect the error). The `encode` handler is the clearest example of the second kind. It does not compress anything itself on the way down. It hands the next handler a `ResponseWriter` that compresses whatever is written into it, and when next returns, it finishes the compressed stream.

This is why the source comment in `routes.go` says that `encode` must come *before* `file_server` in the chain: the compressor must already be wrapped around the writer when the file server writes. If `encode` came after `file_server`, it would never run, because `file_server` does not call next. Order in a chain is not decoration; it is meaning.

**Building the chain backwards**

How do you turn a list of `MiddlewareHandler`s into one `Handler`? You cannot build it front to back, because each handler needs to know its `next`, and the next one does not exist yet. So you build it back to front, starting from the end. This is the same trick as `RouteList.Compile` of the last letter, one level down:

```go
type Middleware func(Handler) Handler

func wrap(mh MiddlewareHandler) Middleware {
	return func(next Handler) Handler {
		return HandlerFunc(func(w http.ResponseWriter, r *http.Request) error {
			return mh.ServeHTTP(w, r, next)
		})
	}
}

func chain(handlers []MiddlewareHandler, last Handler) Handler {
	h := last
	for i := len(handlers) - 1; i >= 0; i-- {
		h = wrap(handlers[i])(h)
	}
	return h
}
```

Start with `last` (Caddy's `emptyHandler`). Wrap it with the last handler: now you have a `Handler` that runs the last handler with `emptyHandler` as next. Wrap *that* with the second-to-last, and so on. When you finish, you hold one `Handler` that, when called, runs the first handler, whose `next` runs the second, whose `next` runs the third. In Caddy this is `wrapMiddleware` in `routes.go`, and the loop over `slices.Backward(route.middleware)` inside `wrapRoute`.

There is one subtlety in the real code that teaches something about closures. `wrapMiddleware` and `wrapRoute` are separate functions rather than inline closures in a loop, and the comment above `wrapRoute` says why: "it is vital that this wrapping takes place in its own stack frame so as to not overwrite the reference to the intended route by looping and changing the reference each time." In older Go, a closure created inside a loop captured the loop variable itself, not its value at that moment, and every closure saw the last value. Go 1.22 changed loop variables to be per-iteration, but the habit of wrapping in a separate function is still the clearest way to say "this closure belongs to this handler and no other".

**A real handler, from the docs**

Here is the heart of the example handler in the Caddy documentation's guide to extending Caddy, the one that writes the visitor's IP address. I built it against v2.11.9; it compiles and registers as `http.handlers.visitor_ip`:

```go
func (m Middleware) ServeHTTP(w http.ResponseWriter, r *http.Request, next caddyhttp.Handler) error {
	m.w.Write([]byte(r.RemoteAddr))
	return next.ServeHTTP(w, r)
}
```

It does its one job (write the address to its configured output) and passes the request on, returning whatever the rest of the chain returns. That last detail matters: a middleware that calls next must return next's error, not swallow it, or the server will never learn that the file server failed. In a chain, the right handling of an error you did not cause is to pass it up.

**Where it lives:** `modules/caddyhttp/caddyhttp.go` holds `Handler`, `HandlerFunc`, `MiddlewareHandler`, `Middleware` and `emptyHandler`; `modules/caddyhttp/routes.go` holds `wrapMiddleware` and the per-route compilation in `wrapRoute`; `modules/caddyhttp/errors.go` holds `Error` and `HandlerError`; `modules/caddyhttp/server.go` receives the error at the top of the chain and runs the server's error routes.

**The chain of hands at the court**

At an Asante durbar, a petition does not leap from the petitioner to the chief. It passes through hands. The okyeame receives it and casts it in proper court speech. If the matter belongs to a division, the division's own linguist receives it from him and adds what his chief must know. The elder of the matter hears it. Finally it reaches the one who will answer. And then the answer travels back *out through the same hands, in reverse order*: the elder adds his counsel to it, the division's linguist puts it in the form his people will understand, and the okyeame, last, speaks it to the petitioner in the courtyard, perhaps with the proverb that makes it memorable. Each hand has its moment on the way in and its moment on the way out. Some hands only carry; one hand answers. And if the answer is "this cannot be granted", that refusal travels back through the same hands as any other answer, so that each can do with it what custom requires, and the okyeame can speak it properly.

That is `ServeHTTP(w, r, next) error` exactly. The way in is the code before `next.ServeHTTP`; the way out is the code after it returns. Casting the answer into proper speech on the way out is wrapping the writer, as `encode` does. The elder who answers and does not pass the matter further is the responder that does not call next. And the refusal travelling back as a value, through every hand, to be spoken properly at the gate, is the returned error carried up to the server's `handle_errors`. The petitioner sees one answer. Behind it is a chain of hands, each of which did one thing, in a known order, twice.

The kente weavers of Bonwire would recognize it too. A strip of cloth passes through several hands before it is a garment: the spinner, the dyer, the weaver on the narrow loom, the one who sews the strips edge to edge. No one does all of it; each knows exactly what he receives and what he hands on. Law VI, *a request is a chain of hands; each handler does one job and passes to the next*, is old wisdom in a new loom.

**The practitioner's secret:** most "my header disappeared" bugs are about the moment a handler acts. A `header` directive sets response headers *on the way down*, before the responder runs; if the responder (or the upstream behind `reverse_proxy`) then sets the same header, the later write wins. That is why the `header` directive has the `>` prefix and the `defer` keyword, which wait and apply the header on the way up, after the responder has written its own; and for headers coming back from a proxied backend, `header_down` inside `reverse_proxy` is the right tool. When a header misbehaves, ask: on the way down, or on the way up?

**To rebuild it in any language:** make every handler take the request, a response writer, and the rest of the chain, and return an error value; build the chain once, from the last handler to the first, by wrapping; let middleware act before calling next, by wrapping the writer it passes on, and after next returns; let responders answer without calling next; carry errors, with their status codes, back up the chain to one place that decides how to answer them.

**Your turn.** Trace a request through Efua's shop chain: a `log` handler that records the final outcome, `encode`, `headers`, and the `file_server`. Every handler prints when it enters and when it exits. The file server answers 200 for `/cloth/adweneasa` and returns an error with status 404 for anything else; the log handler, on the way out, prints the status it saw: 200 if no error came back, or the error's status.

```go-exercise
//! task: Write `chain(handlers, last)` that builds the chain back to front so the first handler runs first, each receiving the rest as `next`; then run two requests and let the log handler print "exit log status=200" or, when an error comes back, "exit log error=<status>".
//! expect: enter log
//! expect: enter encode
//! expect: enter headers
//! expect: enter file_server
//! expect: exit file_server
//! expect: exit headers
//! expect: exit encode
//! expect: exit log status=200
//! expect: enter log
//! expect: enter encode
//! expect: enter headers
//! expect: enter file_server
//! expect: exit file_server
//! expect: exit headers
//! expect: exit encode
//! expect: exit log error=404
//! hint: Start with h := last and loop i from len(handlers)-1 down to 0, setting h to a HandlerFunc that calls handlers[i].ServeHTTP(w, r, the previous h); capture the previous h in a local variable.
package main

import (
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
)

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}

type HandlerError struct{ Status int }

func (e HandlerError) Error() string { return fmt.Sprint(e.Status) }

type pass struct{ name string }

func (p pass) ServeHTTP(w http.ResponseWriter, r *http.Request, next Handler) error {
	fmt.Println("enter", p.name)
	err := next.ServeHTTP(w, r)
	fmt.Println("exit", p.name)
	return err
}

type logH struct{}

func (logH) ServeHTTP(w http.ResponseWriter, r *http.Request, next Handler) error {
	fmt.Println("enter log")
	err := next.ServeHTTP(w, r)
	var he HandlerError
	if errors.As(err, &he) {
		fmt.Println("exit log error=" + he.Error())
	} else {
		fmt.Println("exit log status=200")
	}
	return err
}

type fileServer struct{}

func (fileServer) ServeHTTP(w http.ResponseWriter, r *http.Request, next Handler) error {
	fmt.Println("enter file_server")
	defer fmt.Println("exit file_server")
	if r.URL.Path != "/cloth/adweneasa" {
		return HandlerError{Status: 404}
	}
	w.WriteHeader(200)
	return nil
}

var empty Handler = HandlerFunc(func(http.ResponseWriter, *http.Request) error { return nil })

func chain(handlers []MiddlewareHandler, last Handler) Handler {
	return HandlerFunc(func(w http.ResponseWriter, r *http.Request) error {
		for _, h := range handlers { // wrong: calls each with the end of the chain as next
			if err := h.ServeHTTP(w, r, last); err != nil {
				return err
			}
		}
		return nil
	})
}

func main() {
	h := chain([]MiddlewareHandler{logH{}, pass{"encode"}, pass{"headers"}, fileServer{}}, empty)
	for _, p := range []string{"/cloth/adweneasa", "/cloth/unknown"} {
		h.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest("GET", p, nil))
	}
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
)

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}

type HandlerError struct{ Status int }

func (e HandlerError) Error() string { return fmt.Sprint(e.Status) }

type pass struct{ name string }

func (p pass) ServeHTTP(w http.ResponseWriter, r *http.Request, next Handler) error {
	fmt.Println("enter", p.name)
	err := next.ServeHTTP(w, r)
	fmt.Println("exit", p.name)
	return err
}

type logH struct{}

func (logH) ServeHTTP(w http.ResponseWriter, r *http.Request, next Handler) error {
	fmt.Println("enter log")
	err := next.ServeHTTP(w, r)
	var he HandlerError
	if errors.As(err, &he) {
		fmt.Println("exit log error=" + he.Error())
	} else {
		fmt.Println("exit log status=200")
	}
	return err
}

type fileServer struct{}

func (fileServer) ServeHTTP(w http.ResponseWriter, r *http.Request, next Handler) error {
	fmt.Println("enter file_server")
	defer fmt.Println("exit file_server")
	if r.URL.Path != "/cloth/adweneasa" {
		return HandlerError{Status: 404}
	}
	w.WriteHeader(200)
	return nil
}

var empty Handler = HandlerFunc(func(http.ResponseWriter, *http.Request) error { return nil })

func wrap(mh MiddlewareHandler, next Handler) Handler {
	return HandlerFunc(func(w http.ResponseWriter, r *http.Request) error {
		return mh.ServeHTTP(w, r, next)
	})
}

func chain(handlers []MiddlewareHandler, last Handler) Handler {
	h := last
	for i := len(handlers) - 1; i >= 0; i-- {
		h = wrap(handlers[i], h)
	}
	return h
}

func main() {
	h := chain([]MiddlewareHandler{logH{}, pass{"encode"}, pass{"headers"}, fileServer{}}, empty)
	for _, p := range []string{"/cloth/adweneasa", "/cloth/unknown"} {
		h.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest("GET", p, nil))
	}
}
```

Three lines of interface, and the whole of a web server's behaviour hangs from them: a request, a writer, the rest of the chain, and an error to give back. Out of that one shape come compression and authentication, rewriting and proxying, logging and caching, each written by a different hand, often years apart, none needing to know what the others do, all composing because each agrees to the same small contract. "The bigger the interface, the weaker the abstraction," Pike said, and here is the converse proven: an interface this small is strong enough to carry the whole court, and a petition can pass through a dozen hands and come back out, answered, as one voice at the gate.
### Letter 21: On Matchers and the Questions at the Gate

Dear Reader,

Every route asks a question of each request before it acts: does this concern me? We have treated that question as a black box for two letters. Now we open it, because the questions are where most configurations go wrong, and because they are asked with a precision that rewards study. A matcher that is slightly too wide lets strangers into a room meant for the household; one slightly too narrow turns away the people the room was built for. Both mistakes are silent.

**The interface of a question**

A matcher in Caddy is a module in the `http.matchers` namespace, and its interface is one method:

```go
type RequestMatcher interface {
	Match(*http.Request) bool
}
```

Newer matchers implement a variant that can also report an error, for questions that might fail to be asked at all (a file system that cannot be read, an expression that cannot be evaluated):

```go
type RequestMatcherWithError interface {
	MatchWithError(*http.Request) (bool, error)
}
```

Look at how small that is. A question takes a request and answers yes or no. It may not change the request. It may not write a response. It knows nothing of routes or handlers. That narrowness is what lets the standard build carry seventeen of them, each written separately, and lets you combine them without any of them knowing about the others:

```text
host          method         path           path_regexp     query
header        header_regexp  protocol       tls             remote_ip
client_ip     not            expression     file            vars
vars_regexp   url_pattern
```

`url_pattern`, which matches with the WHATWG URL Pattern syntax that browsers use, is the newest, added in 2.11.6.

**AND, OR, and OR again**

A route's `match` field is a list of matcher *sets*. Each set is an object whose keys are matcher names. The rule has three parts, and you must hold all three:

```text
"match": [                                        OR across the sets
  { "method": ["POST"], "path": ["/orders", "/orders/*"] },
     └──── AND within a set ───┘   └── OR within one matcher's values ──┘
  { "path": ["/healthz"] }
]
```

Within one set, every matcher must say yes: method is POST *and* path is one of these. Across sets, any one set saying yes is enough. And inside a single matcher, a list of values is an OR: the path is `/orders` *or* starts with `/orders/`. An empty `match` (or none at all) matches everything. So the route above runs for `POST /orders/ord-0042` (first set: both yes) and for `GET /healthz` (second set), but not for `GET /orders/ord-0042` (first set: method no; second set: path no).

In code, real Caddy's `MatcherSet` is a list of matchers and its `Match` returns false at the first no; `MatcherSets` (the list of sets) returns true at the first set that matches. It is the logic of a formula in what logicians call disjunctive normal form: an OR of ANDs. Every combination of yes-or-no questions can be written in that form, which is why this little structure is enough for any route you will ever need.

In the Caddyfile, a named matcher is one set:

```caddyfile
api.bonwire.example {
	@orders {
		method POST
		path /orders /orders/*
	}
	@outsiders {
		path /internal/*
		not remote_ip private_ranges
	}
	@json `{http.request.header.Content-Type} == 'application/json'`

	respond @outsiders 403
	reverse_proxy @orders localhost:9001 localhost:9002
	header @json X-Bonwire-Format json
}
```

`@orders` adapts to exactly the first set above, `{"method":["POST"],"path":["/orders","/orders/*"]}`. `@outsiders` is a set of two: the path is under `/internal/`, *and* the `not` matcher says yes, which it does when the matchers inside it say no, here when the client's address is *not* in the private ranges. (`private_ranges` is shorthand for `192.168.0.0/16 172.16.0.0/12 10.0.0.0/8 127.0.0.1/8 fd00::/8 ::1`; I watched the adapter expand it.) `@json` uses the `expression` matcher, which evaluates a CEL expression, the Common Expression Language; the shorthand form needs exactly one quoted or backticked argument, and placeholders may appear inside it. Since 2.11.8, writing two `expression` lines in one set is an error: combine them with `&&`.

**The path matcher, exactly**

Of all the questions, the path is the one people get wrong, so here are its rules without softening.

*It is exact.* `path /cloth` matches `/cloth` and nothing else. Not `/cloth/`, not `/cloth/adweneasa`. On my test server, `handle_path /api/*` did not catch a request for `/api`; the shop's fallback answered it.

*A trailing `*` is a prefix match, and it is a prefix of characters, not of path segments.* `/cloth/*` matches `/cloth/adweneasa` and `/cloth/` but not `/cloth`. And `/cloth*` matches `/cloth`, `/cloth/adweneasa`, and also `/clothes` and `/clothing-sale`. The classic version of this trap is `/api*` matching `/apiary`. If you mean "this directory and everything in it", write both: `path /cloth /cloth/*`.

*A leading `*` is a suffix match*: `*.json` matches `/api/orders.json`. *A `*` at both ends is a substring match*: `*kente*` matches `/cloth/kente-strip`. *A `*` anywhere else makes it a glob*, matched with Go's `path.Match`, where `*` matches any run of characters except `/`: `/cloth/*/photo` matches `/cloth/oyokoman/photo` but not `/cloth/a/b/photo`. These shortcuts apply only when the stars are exactly where described; if a pattern has a star at the end *and* one in the middle, the whole pattern is treated as a glob.

*It ignores case.* `/cloth/*` matches `/CLOTH/KENTE`; I sent that request and the matcher said yes. RFC 9110 says paths are case-sensitive, and Caddy deliberately disagrees, as the source comment explains, "to mitigate security issues related to differences between operating systems". A file system on macOS or Windows may treat `/ADMIN` and `/admin` as the same file; a matcher that did not would let `/ADMIN` slip past a rule meant to guard `/admin`. If you truly need case-sensitive matching, use `path_regexp`.

*It cleans the path first.* `..` segments are resolved, and repeated slashes are merged unless the pattern itself contains `//`. On my test server, `path /admin` matched `//admin`, and it matched `/cloth/x/../../admin`. Without this, `//admin` would be the oldest trick for walking around a rule.

*A `%` in the pattern compares in escaped space*: `/caf%C3%A9` matches the escaped form of the path, and the special wildcard `%*` matches a span while keeping it escaped. You will rarely need this; know that it exists.

**The other questions, briefly**

`host` compares the Host header, without case, with `*` standing for exactly one label: `*.bonwire.example` matches `api.bonwire.example` but not `bonwire.example` or `a.b.bonwire.example`. `method` is a list of verbs. `header` checks a field's presence or value (with `*` wildcards in the value). `query` checks query parameters. `protocol` checks `http`, `https`, `grpc`, or a version such as `http/2+`.

Then two that look alike and are not. `remote_ip` is the address of the *immediate peer*, the machine that opened the TCP connection. `client_ip` is the address of the *real client*, which may be different if Caddy sits behind a load balancer or a CDN: it is taken from headers such as `X-Forwarded-For`, but **only if you have told Caddy which proxies to trust** with `trusted_proxies`. Without that, `client_ip` is the same as `remote_ip`, because trusting a header anyone can write would let any visitor claim to be your office network.

**The smallest program that does what this does**

```go
type Matcher interface{ Match(*http.Request) bool }
type MatcherSet []Matcher
type MatcherSets []MatcherSet

func (s MatcherSet) Match(r *http.Request) bool {
	for _, m := range s {
		if !m.Match(r) {
			return false
		}
	}
	return true
}

func (ss MatcherSets) Match(r *http.Request) bool {
	if len(ss) == 0 {
		return true
	}
	for _, s := range ss {
		if s.Match(r) {
			return true
		}
	}
	return false
}
```

Twenty lines for the whole logic of combination. Everything else is the individual questions, each small and separate.

**Where it lives:** `modules/caddyhttp/caddyhttp.go` holds the two matcher interfaces; `modules/caddyhttp/routes.go` holds `MatcherSet` and `MatcherSets`; `modules/caddyhttp/matchers.go` holds `MatchPath` (with the case, cleaning and wildcard rules above, in `MatchWithError`), `MatchHost`, `MatchMethod`, `MatchHeader`, `MatchQuery`, `MatchNot` and others; `modules/caddyhttp/ip_matchers.go` holds `remote_ip` and `client_ip`; `modules/caddyhttp/celmatcher.go` holds `expression`.

**The questions at the gate**

At the gate of a chief's compound on a busy day, the gatekeepers do not ask every visitor the same single question. They ask a short series, and the series depends on where the visitor wants to go. For the main courtyard on a durbar day: is it a durbar day? Then anyone may enter. For the inner court: are you an elder, *and* are you summoned today? Both, or you wait. For the household quarters: are you of the household, *or* are you the herbalist who was sent for, *or* are you carrying water for the kitchen? Any one of those, and you pass. And a wise gatekeeper asks his questions about the visitor as he *is*, not as he describes himself: a man who says "I am from the household" but arrived by the market road is asked again.

That is the matcher's logic exactly. A set of questions that must all be answered yes is an AND: elder and summoned. A list of sets, any of which suffices, is an OR: household, or herbalist, or water carrier. The path matcher's cleaning of `//admin` and `/x/../admin` is the gatekeeper looking at where the visitor actually stands, not at the roundabout way he describes the route he took. Its disregard of case is the gatekeeper recognizing the same man whether he gives his name loudly or softly. And the rule that `client_ip` believes `X-Forwarded-For` only from trusted proxies is the rule that a visitor's account of where he came from is believed only when it is carried by a messenger the court already knows.

**The practitioner's secret:** when a matcher does not do what you expect, test it in isolation with `respond`, before anything else is involved. Put a throwaway site on a high port with one named matcher and two `respond` lines, the matched one saying "yes" and a bare one saying "no", and fire `curl` at it with exactly the path, method and headers you care about, including `--path-as-is` when you want to test `..` and `//`. That is how I checked every path rule in this letter, and it takes three minutes. Matchers are pure functions of the request; test them like pure functions.

**To rebuild it in any language:** make each matcher a pure yes-or-no function of the request; combine them as an OR of ANDs (a list of sets, every matcher in a set must say yes, any set suffices, no sets means yes); for paths, lower-case, clean `..` and repeated slashes before comparing, and support exact, trailing-star prefix, leading-star suffix, both-ends substring, and glob; never trust a client-supplied address header unless the immediate peer is a configured trusted proxy.

**Your turn.** Efua is about to put the cooperative's photo pages and order API behind matchers, and wants to be certain what her path patterns mean. Write the path matcher with Caddy's rules, then the set logic, and test both.

```go-exercise
//! task: Write `pathMatch(pattern, p)`: lower-case both; clean p with path.Clean (keep a trailing "/"); "*" matches all; stars at both ends (exactly two) = substring; exactly one star at the start = suffix; exactly one at the end = prefix; otherwise path.Match. Then `anySet(sets, method, p)`: OR across sets, AND within a set (Method "" = any method; Paths empty = any path, else OR of patterns).
//! expect: /cloth/* /cloth -> false
//! expect: /cloth/* /cloth/adweneasa -> true
//! expect: /cloth* /clothes -> true
//! expect: /cloth /CLOTH -> true
//! expect: *.json /api/orders.json -> true
//! expect: *kente* /cloth/kente-strip -> true
//! expect: /cloth/*/photo /cloth/oyokoman/photo -> true
//! expect: /cloth/*/photo /cloth/a/b/photo -> false
//! expect: /admin //admin -> true
//! expect: /api/* /api/../admin -> false
//! expect: POST /orders/ord-0042 -> true
//! expect: GET /orders/ord-0042 -> false
//! expect: GET /healthz -> true
//! hint: strings.Count(pattern, "*") tells you which special case applies; path.Clean("//admin") is "/admin"; check the both-ends case before the one-star cases.
package main

import (
	"fmt"
	"path"
	"strings"
)

type Set struct {
	Method string
	Paths  []string
}

func pathMatch(pattern, p string) bool {
	return strings.HasPrefix(p, strings.TrimSuffix(pattern, "*")) // wrong: no case, no cleaning, no suffix or glob
}

func anySet(sets []Set, method, p string) bool {
	panic("not yet")
}

func main() {
	for _, c := range [][2]string{{"/cloth/*", "/cloth"}, {"/cloth/*", "/cloth/adweneasa"}, {"/cloth*", "/clothes"},
		{"/cloth", "/CLOTH"}, {"*.json", "/api/orders.json"}, {"*kente*", "/cloth/kente-strip"},
		{"/cloth/*/photo", "/cloth/oyokoman/photo"}, {"/cloth/*/photo", "/cloth/a/b/photo"},
		{"/admin", "//admin"}, {"/api/*", "/api/../admin"}} {
		fmt.Println(c[0], c[1], "->", pathMatch(c[0], c[1]))
	}
	orders := []Set{{Method: "POST", Paths: []string{"/orders", "/orders/*"}}, {Paths: []string{"/healthz"}}}
	for _, r := range [][2]string{{"POST", "/orders/ord-0042"}, {"GET", "/orders/ord-0042"}, {"GET", "/healthz"}} {
		fmt.Println(r[0], r[1], "->", anySet(orders, r[0], r[1]))
	}
	_ = path.Match
}
```

```go-solution
package main

import (
	"fmt"
	"path"
	"strings"
)

type Set struct {
	Method string
	Paths  []string
}

func clean(p string) string {
	c := path.Clean(p)
	if c != "/" && strings.HasSuffix(p, "/") {
		c += "/"
	}
	return c
}

func pathMatch(pattern, p string) bool {
	pattern = strings.ToLower(pattern)
	p = clean(strings.ToLower(p))
	if pattern == "*" {
		return true
	}
	stars := strings.Count(pattern, "*")
	if stars == 2 && strings.HasPrefix(pattern, "*") && strings.HasSuffix(pattern, "*") {
		return strings.Contains(p, pattern[1:len(pattern)-1])
	}
	if stars == 1 && strings.HasPrefix(pattern, "*") {
		return strings.HasSuffix(p, pattern[1:])
	}
	if stars == 1 && strings.HasSuffix(pattern, "*") {
		return strings.HasPrefix(p, pattern[:len(pattern)-1])
	}
	ok, _ := path.Match(pattern, p)
	return ok
}

func (s Set) match(method, p string) bool {
	if s.Method != "" && !strings.EqualFold(s.Method, method) {
		return false
	}
	if len(s.Paths) == 0 {
		return true
	}
	for _, pat := range s.Paths {
		if pathMatch(pat, p) {
			return true
		}
	}
	return false
}

func anySet(sets []Set, method, p string) bool {
	if len(sets) == 0 {
		return true
	}
	for _, s := range sets {
		if s.match(method, p) {
			return true
		}
	}
	return false
}

func main() {
	for _, c := range [][2]string{{"/cloth/*", "/cloth"}, {"/cloth/*", "/cloth/adweneasa"}, {"/cloth*", "/clothes"},
		{"/cloth", "/CLOTH"}, {"*.json", "/api/orders.json"}, {"*kente*", "/cloth/kente-strip"},
		{"/cloth/*/photo", "/cloth/oyokoman/photo"}, {"/cloth/*/photo", "/cloth/a/b/photo"},
		{"/admin", "//admin"}, {"/api/*", "/api/../admin"}} {
		fmt.Println(c[0], c[1], "->", pathMatch(c[0], c[1]))
	}
	orders := []Set{{Method: "POST", Paths: []string{"/orders", "/orders/*"}}, {Paths: []string{"/healthz"}}}
	for _, r := range [][2]string{{"POST", "/orders/ord-0042"}, {"GET", "/orders/ord-0042"}, {"GET", "/healthz"}} {
		fmt.Println(r[0], r[1], "->", anySet(orders, r[0], r[1]))
	}
	_ = path.Match
}
```

The whole art of the gate is in this: many small questions, each answering only yes or no, each knowing nothing of the others, combined by two plain rules, all of these or any of those. From that, a server can express "the office network may read the ledger, the world may read the shop, POST only to the orders API, and nobody reaches `/internal` from outside" without a line of procedural code. Boole showed in 1854 that all of reasoning about yes and no could be built from AND, OR and NOT; a century and a half later, every petition that reaches a Caddy server is sorted by the same three words, asked at the gate in the order written, by questions so small that each can be checked by hand.
### Letter 22: On Placeholders and the Replacer

Dear Reader,

A configuration is written once, before any request arrives. Yet much of what we want a server to say depends on the request: redirect `www.bonwire.example/cloth/adweneasa` to `bonwire.example/cloth/adweneasa`, *with the same path*; tell the orders API which weaver's site the request came in on; log the client's address; name a file after today's date. The configuration needs words that stand for things not yet known, which are filled in at the moment they become known. Caddy calls these words *placeholders*, and the engine that fills them in the *replacer*.

You have met them already. The canonical Caddyfile's `www` site says:

```caddyfile
www.bonwire.example {
	redir https://bonwire.example{uri} permanent
}
```

and `{uri}` becomes, for each request, the request's path and query. This letter is about exactly how.

**The syntax and the names**

A placeholder is a name in braces: `{http.request.method}`. The name is a dotted path, like a module ID, and it is looked up in the replacer at the moment the string is used. There are two families.

*Global placeholders* work anywhere a field accepts placeholders:

```text
{env.*}           an environment variable, e.g. {env.HOSTNAME}
{file.*}          the contents of a file
{system.hostname} {system.slash} {system.os} {system.arch} {system.wd}
{time.now}  {time.now.http}  {time.now.rfc3339}  {time.now.unix}
{time.now.unix_ms}  {time.now.common_log}  {time.now.year}
```

*HTTP placeholders* exist only while a request is being handled. A selection:

```text
{http.request.method}         GET
{http.request.uri}            /cloth/adweneasa?colour=gold
{http.request.uri.path}       /cloth/adweneasa
{http.request.uri.path.0}     cloth          (segments, 0-based)
{http.request.uri.query.colour}  gold
{http.request.host}           www.bonwire.example
{http.request.host.labels.0}  example        (0-based from the RIGHT)
{http.request.host.labels.2}  www
{http.request.remote.host}    the peer's IP address
{http.request.header.User-Agent}
{http.request.orig_uri}       the URI before any internal rewrite
{http.vars.*}                 values set by the vars handler
{http.error.status_code}      inside error handling
```

Notice the host labels: they count from the right, because the right end of a domain name is the stable end. `example` is always label 0 for a `.example` name; what lies to the left varies.

**The Caddyfile shorthands, and why JSON refuses them**

Those names are long, so the Caddyfile offers short forms: `{uri}`, `{path}`, `{host}`, `{method}`, `{query}`, `{remote_host}`, `{labels.1}`, `{header.User-Agent}`, `{query.colour}`, `{vars.weaver}`, `{err.status_code}`, and others. Here is the thing to understand about them: **they are expanded by the Caddyfile adapter, at parse time.** The running server never sees a shorthand. Watch:

```caddyfile
bonwire.example {
	root * {$BONWIRE_ROOT:/srv/bonwire/site}
	header X-Served-By {env.HOSTNAME}
	respond /whoami "{method} {path} for {host}, label 1 is {labels.1}"
}
```

`caddy adapt` turns the `respond` into:

```json
{ "handler": "static_response",
  "body": "{http.request.method} {http.request.uri.path} for {http.request.host}, label 1 is {http.request.host.labels.1}" }
```

Every shorthand has become its full name. Now, if you write config in JSON, or send it through the admin API (Letters 14 to 16), no adapter runs, and so no shorthand is expanded. Write `{path}` in a PATCH and the server looks up a placeholder literally named `path`, finds none, and, in a response body, leaves the text alone. I sent `"patched {path}"` to a running server and it served the eleven characters `patched {path}` back to me. In JSON, always write the full names.

**Two kinds of environment variable**

The same Caddyfile shows the other distinction that confuses everyone. `{$BONWIRE_ROOT:/srv/bonwire/site}` (with a dollar sign) is not a placeholder at all. It is substituted by the Caddyfile *lexer*, before parsing even begins, from the environment of the process running the adapter. It may have a default after a colon. It may expand to several words, or even several lines. In the adapted JSON there is no trace of it: with the variable unset I got `"root":"/srv/bonwire/site"`, and with `BONWIRE_ROOT=/srv/test` I got `"root":"/srv/test"`.

`{env.HOSTNAME}` (no dollar sign) *is* a placeholder. It passes through the adapter untouched, `"X-Served-By": ["{env.HOSTNAME}"]`, and is looked up at runtime, in the environment of the running server, each time the header is set. It has **no default syntax**: `{env.HOSTNAME:dwa}` does not mean "dwa if unset". And it works only in fields that support placeholders, which is most string fields in handlers but not every field everywhere.

```text
                   {$VAR}  {$VAR:default}          {env.VAR}
when replaced      parse time (adapter)            request time (replacer)
whose environment  the process running the adapter the running server
defaults           yes, after a colon              no
in JSON            not available                   yes
```

When should you use which? `{$VAR}` for things that shape the configuration itself: a domain name, a root directory, a port, an upstream address. `{env.VAR}` for values you want read fresh, or in JSON configs that never pass through the adapter.

**The replacer, exactly**

Now the engine. Every request gets its own `*caddy.Replacer`, created at the top of `Server.ServeHTTP` and put into the request's context, where any handler can fetch it:

```go
repl := r.Context().Value(caddy.ReplacerCtxKey).(*caddy.Replacer)
```

The replacer holds a small map of values that handlers set (`repl.Set("http.vars.weaver", "Kwaku")`), and a list of *provider functions* that compute values on demand. The HTTP placeholders are such a provider: `{http.request.uri.path}` is not computed when the request arrives, but only if some string actually asks for it. For a request that uses no placeholders, the cost is nothing.

Its replacement methods differ only in what they do with two awkward cases, the *unknown* placeholder (a name no one recognizes) and the *empty* one (recognized, but its value is the empty string):

```go
func (r *Replacer) ReplaceAll(input, empty string) string    // unknown → empty string
func (r *Replacer) ReplaceKnown(input, empty string) string  // unknown → left as written
func (r *Replacer) ReplaceOrErr(input string, errOnEmpty, errOnUnknown bool) (string, error)
```

In all of them, a known placeholder whose value is empty is replaced by the `empty` argument. Each handler chooses the method that suits it. The `respond` handler leaves unknown placeholders in place: my test site answered `known=GET unknown=[{http.request.nonsense}]`.

The scanning itself is a careful little loop in `replacer.go`, and it is worth knowing in full because escapes depend on it:

```text
for each position i in the input:
    if the character before i is "\" and input[i] is "{" or "}":
        drop the backslash, keep the brace as text; continue
    if input[i] is not "{": continue
    find the next "}" after i; if none: this "{" is just text; continue
    while the "}" found is preceded by "\": look for the next "}"
    key = the text between the braces
    look key up:
        unknown and ReplaceKnown → leave "{key}" as text; continue
        unknown and ReplaceAll   → treat as empty
    write the value (or `empty` if the value is "")
    continue after the "}"
```

So `\{` and `\}` are how you write a literal brace in a string that the replacer will see. This matters most for JSON bodies: a `respond` with the body `\{"weavers":14\}` produces `{"weavers":14}`, while an unescaped `{"weavers":14}` would make the replacer try to look up a placeholder named `"weavers":14`. (It would find none and, in `respond`, leave it as written; but in a field that uses `ReplaceAll` it would vanish.) A `{` with no closing `}` is left as text. And to guard against hostile input, the loop gives up with an error if it meets more than a hundred unclosed braces, because that pattern of input once made it slow.

**A worked case: blanks that come back empty**

Efua wants a small diagnostic page that repeats back what the replacer saw, so that when a weaver reports "the colour filter does nothing", she can ask the gate rather than guess. I set up the same thing on a test port:

```caddyfile
http://localhost:34020 {
	respond /colour "colour=[{query.colour}] label2=[{labels.2}] ip=[{client_ip}] seg=[{path.1}]"
}
```

`caddy adapt` turned every shorthand into its full name, as you now expect, with one that deserves a second look: `{client_ip}` became `{http.vars.client_ip}`. The real client's address is not read straight off the connection. The server works it out for each request (from forwarded headers only when `trusted_proxies` allows it) and keeps it among the request's variables, and the shorthand points there.

Then I asked for `/colour`, with no query, from the machine itself. The answer was `colour=[] label2=[] ip=[::1] seg=[]`. Read it slowly. `{query.colour}` was a known name with an empty value, since the request carried no `colour`. `{labels.2}` asked for the third label from the right of `localhost`, which has only one. `{path.1}` asked for the second segment of a one-segment path. Each came back as nothing, with no error and no warning. A placeholder whose value does not exist is not a failure; it is an empty string, silently.

In a response body that is usually what you want. It is dangerous wherever the string builds something that must be whole. Suppose Efua wrote a redirect for weavers' subdomains as `redir https://bonwire.example/weaver/{labels.2}`. A request for the apex, which has no third label, would be sent to `/weaver/`, a page that exists and shows the wrong thing. Before you trust a placeholder in a redirect, in a header sent to the orders API, or in a file path, send the gate a request that lacks the value and look at what it builds.

The same experiment taught one more thing. A request for `/colour/x?colour=gold` got an empty 200, not a filled-in line. The placeholder was blameless: the `respond` never ran, because `/colour` is an exact path (Letter 21) and `/colour/x` is not `/colour`. When a placeholder seems to do nothing, first make sure the hand holding it was called at all.

**Where it lives:** `replacer.go` (the core) holds `Replacer`, `NewReplacer`, `Set`, `Get`, `ReplaceAll`, `ReplaceKnown`, `ReplaceOrErr`, `Map`, the global placeholders, and the scanning loop `replace`. `modules/caddyhttp/replacer.go` holds `addHTTPVarsToReplacer`, the provider for every `{http.request.*}` name. `modules/caddyhttp/server.go` creates the per-request replacer. `caddyconfig/httpcaddyfile/shorthands.go` expands the Caddyfile shorthands, and `caddyconfig/caddyfile/lexer.go` substitutes `{$VAR}`.

**The names spoken in the court**

The okyeame does not compose a new speech for every petitioner. Much of court speech is formula, fixed phrases handed down, with places in them for what changes. "The one who comes from ___ with a matter concerning ___ greets the stool." The formula is fixed; the blanks are filled at the moment of speaking, from what the okyeame has that moment been told by this petitioner. Some blanks the okyeame fills from what he sees (where the man is standing, whom he came with); some from what the household tells him that morning (who is sitting today). And if a formula calls for a name that no one has told him, a careful okyeame does not invent one. Depending on the occasion, he either passes over the blank in silence or speaks the formula as written so that the elders notice the gap.

That is the replacer. The formula is the configuration string; the blanks are placeholders; filling them at the moment of speaking is runtime replacement, from what the request brings (`{http.request.*}`), from the household's own memory (`{env.*}`, `{system.*}`), from what earlier hands have noted down for this petition (`{http.vars.*}`). Passing over an unknown blank in silence is `ReplaceAll`; speaking it as written is `ReplaceKnown`. And the Caddyfile shorthands are the court's abbreviations that the okyeame's apprentice expands when he writes the formula into the court's book of law: by the time it is written down formally, in JSON, there are no abbreviations left, and a formula written directly into the book in abbreviated form is not understood at all.

**The practitioner's secret:** when a placeholder "does nothing", check three things in this order. Is it a Caddyfile shorthand in a JSON or API config (write the full name)? Is the field one that supports placeholders at all (most handler string fields do; some fields are read once at provision time and do not)? Is it a parse-time `{$VAR}` that was empty in the environment of the *adapter*, which, under systemd, is the service's environment and not your shell's? The `--environ` flag on `caddy run` prints the environment at start-up, which settles the third question at once; remember that it prints secrets too.

**To rebuild it in any language:** give each request its own replacer holding set values and lazy providers; scan strings for `{name}` with backslash escapes for literal braces, leaving unclosed braces as text; offer both "unknown becomes empty" and "unknown stays as written", and a separate default for known-but-empty values; keep parse-time substitution (with defaults) in the config language's lexer and runtime lookup (without defaults) in the replacer, and make the adapter expand every shorthand so that the native config contains only full names.

**Your turn.** Efua wants to build a small status line for the shop's `/whoami` page and a JSON body for the cooperative's directory, and she needs to know exactly what the replacer will do with each. Write the scanning loop.

```go-exercise
//! task: Write `replace(input string, vals map[string]string, keepUnknown bool, empty string) string` following Caddy's loop: "\{" and "\}" become literal braces; a "{" with no closing "}" stays as text; a closing "}" preceded by "\" does not close; a known key is replaced by its value (or by `empty` if the value is ""); an unknown key is kept as written when keepUnknown, else treated as empty.
//! expect: GET /cloth/adweneasa
//! expect: weaver=[-]
//! expect: x=[]
//! expect: x=[{http.request.nonsense}]
//! expect: json: {"host":"bonwire.example"}
//! expect: unclosed {http.request.method
//! expect: label bonwire
//! hint: Keep a lastWrite cursor into the input; on an escape, write input[lastWrite:i-1] and set lastWrite = i; on a placeholder, write input[lastWrite:i], the value, then set lastWrite = end+1 and i = end.
package main

import (
	"fmt"
	"strings"
)

func replace(input string, vals map[string]string, keepUnknown bool, empty string) string {
	for k, v := range vals { // wrong: no escapes, no unknown rule, no empty rule
		input = strings.ReplaceAll(input, "{"+k+"}", v)
	}
	return input
}

func main() {
	vals := map[string]string{
		"http.request.method":        "GET",
		"http.request.uri.path":      "/cloth/adweneasa",
		"http.request.host":          "bonwire.example",
		"http.request.host.labels.1": "bonwire",
		"http.vars.weaver":           "",
	}
	fmt.Println(replace("{http.request.method} {http.request.uri.path}", vals, false, ""))
	fmt.Println(replace("weaver=[{http.vars.weaver}]", vals, false, "-"))
	fmt.Println(replace("x=[{http.request.nonsense}]", vals, false, ""))
	fmt.Println(replace("x=[{http.request.nonsense}]", vals, true, ""))
	fmt.Println(replace(`json: \{"host":"{http.request.host}"\}`, vals, true, ""))
	fmt.Println(replace("unclosed {http.request.method", vals, false, ""))
	fmt.Println(replace("label {http.request.host.labels.1}", vals, false, ""))
}
```

```go-solution
package main

import (
	"fmt"
	"strings"
)

func replace(input string, vals map[string]string, keepUnknown bool, empty string) string {
	if !strings.ContainsAny(input, "{}") {
		return input
	}
	var sb strings.Builder
	last := 0
	for i := 0; i < len(input); i++ {
		if i > 0 && input[i-1] == '\\' && (input[i] == '{' || input[i] == '}') {
			sb.WriteString(input[last : i-1])
			last = i
			continue
		}
		if input[i] != '{' {
			continue
		}
		end := strings.Index(input[i:], "}") + i
		if end < i {
			continue
		}
		unclosed := false
		for end > 0 && end < len(input)-1 && input[end-1] == '\\' {
			next := strings.Index(input[end+1:], "}")
			if next < 0 {
				unclosed = true
				break
			}
			end += next + 1
		}
		if unclosed {
			continue
		}
		key := input[i+1 : end]
		val, known := vals[key]
		if !known && keepUnknown {
			continue
		}
		sb.WriteString(input[last:i])
		if val == "" {
			val = empty
		}
		sb.WriteString(val)
		last = end + 1
		i = end
	}
	sb.WriteString(input[last:])
	return sb.String()
}

func main() {
	vals := map[string]string{
		"http.request.method":        "GET",
		"http.request.uri.path":      "/cloth/adweneasa",
		"http.request.host":          "bonwire.example",
		"http.request.host.labels.1": "bonwire",
		"http.vars.weaver":           "",
	}
	fmt.Println(replace("{http.request.method} {http.request.uri.path}", vals, false, ""))
	fmt.Println(replace("weaver=[{http.vars.weaver}]", vals, false, "-"))
	fmt.Println(replace("x=[{http.request.nonsense}]", vals, false, ""))
	fmt.Println(replace("x=[{http.request.nonsense}]", vals, true, ""))
	fmt.Println(replace(`json: \{"host":"{http.request.host}"\}`, vals, true, ""))
	fmt.Println(replace("unclosed {http.request.method", vals, false, ""))
	fmt.Println(replace("label {http.request.host.labels.1}", vals, false, ""))
}
```

I find it remarkable that so much of a server's apparent intelligence comes from this one modest device: a fixed sentence with blanks in it, and a way to fill the blanks from the moment. The redirect that keeps your path, the log line that names your client, the header that tells a backend which weaver's domain was asked for, all are the same act of filling a formula, done lazily so that it costs nothing when unused, with a careful rule for every awkward case. Human courts have spoken in formulas with blanks for as long as there have been courts. Here the formula is written once, by Efua, in Kumasi, and spoken correctly a million times, to strangers she will never meet, each hearing his own name in it.
### Letter 23: On Directive Order and the Protocol of Precedence

Dear Reader,

Two letters ago I told you that routes run in the order written. That is true of routes in JSON. It is *not* true of directives in a Caddyfile, and the gap between those two statements has cost more people more hours than any other feature of Caddy. So this letter is about precedence: who speaks before whom when the Caddyfile does not say, why Caddy decided that, and the three tools you have for taking the order into your own hands.

**The surprise**

Here is a Caddyfile that Efua might write on a tired evening, adding things as she thinks of them:

```caddyfile
bonwire.example {
	file_server
	respond /healthz 200
	header Cache-Control "public, max-age=3600"
	root * /srv/bonwire/site
	redir /kente /cloth/adweneasa permanent
	encode
	reverse_proxy /api/* localhost:9001
	respond /cloth/* "cloth hall"
	respond /cloth/adweneasa "adweneasa"
	respond "akwaaba"
}
```

If routes ran in the order written, `file_server` would come first and answer every request, and nothing after it would ever run. But adapt it and look at the routes inside the site's subroute, in order (I print each route's matcher and handlers from the real output):

```text
(all)                    vars(root)  headers
path /kente              static_response   (the redir: 301, Location)
(all)                    encode
path /cloth/adweneasa    static_response "adweneasa"
path /healthz            static_response 200
path /cloth/*            static_response "cloth hall"
(all)                    static_response "akwaaba"
path /api/*              reverse_proxy
(all)                    file_server
```

The adapter has *sorted* the directives. `root` and `header` came first, then `redir`, then `encode`, then the `respond`s (and among them, the most specific path first), then `reverse_proxy`, and `file_server` last. For most of this file, the sorting rescued Efua from herself: the root is set before the file server needs it, the compressor wraps the writer before anything writes, the redirect happens before any responder can answer.

But look at the seventh line. `respond "akwaaba"` has no matcher, so it matches everything, and `respond` sorts before `reverse_proxy` and `file_server`. Since a `respond` does not call next, every request that reaches it ends there. The API proxy and the file server will never run. The sorting did exactly what it promises; the file is still wrong. Nobody can read this Caddyfile top to bottom and know that, unless they know the order.

**The order, and why it is what it is**

The order is a published list, `defaultDirectiveOrder` in `caddyconfig/httpcaddyfile/directives.go`. Here it is in full, as it stands in v2.11.9, with the source's own grouping:

```text
tracing

map  vars  fs  root                  set variables others will read
log_append  skip_log  log_skip  log_name  log_level

header  copy_response_headers  request_body  timeouts

redir

method  rewrite  uri  try_files      change the request before anyone answers

basicauth  basic_auth  forward_auth  request_header
encode  push  intercept  templates   middleware; some wrap the response

invoke  handle  handle_path  route   routing and dispatching

abort  error  copy_response  respond handlers that usually answer
metrics  reverse_proxy  php_fastcgi  file_server  acme_server
```

(`skip_log` and `basicauth` are deprecated spellings of `log_skip` and `basic_auth`; `copy_response_headers` and `copy_response` are used only inside a `reverse_proxy`'s `handle_response`.)

Read it as a story of a request, and it makes sense. First, *note things down* that later hands will need: variables, the root, which log to use. Then *shape the response's headers* and set limits on the request. Then *redirect* if the client is at the wrong address entirely, before any work is done. Then *rewrite* the request into the form the server's answerers expect (`rewrite`, `uri`, `try_files`). Then *check the petitioner* (authentication). Then *prepare to transform the answer* (`encode`, `templates`, which wrap the writer). Then *dispatch* into blocks. And finally, *answer*: abort, error, respond, proxy, serve a file. Every directive sits where a careful person would put it if asked "at what stage of handling a request does this belong?" The list is Law V's second clause: *Caddyfile directives sort by a published list*.

Not every directive is in the list. `bind`, `tls`, `log`, `import` and `handle_errors` are not HTTP handlers at all; they configure the server, the certificates, the logs, the file, the error routes. Named matchers are not handlers either.

**The finer rules of the sort**

Within the sort there are a few more rules, from the docs' description of the sorting algorithm and from `sortRoutes` in the source:

```text
1. Different directives: by their position in the list.
2. The same directive, each with a single path matcher: the more
   specific path first. Compare the paths with a trailing * removed:
   longer first; if equal, the one without * first; if the same
   length, alphabetically.
3. The same directive, one with a matcher and one without:
   the one with a matcher first. (So a bare respond is a fallback.)
4. vars and log_level reverse rule 2, so the most specific is applied
   LAST and wins.
5. Otherwise (named matchers, several paths): keep the file's order.
   The sort is stable.
6. The contents of a route block are never reordered.
```

That explains the `respond`s in the example: `/cloth/adweneasa` (16 characters) before `/healthz` (8) before `/cloth/*` (7, once the star is removed) before the bare one.

**Taking the order into your own hands**

Three tools.

*`route`* says: run these in exactly the order I wrote them. Inside a `route { }` block nothing is sorted. The block itself sorts as one unit, at its position in the list.

*`handle`* says: of these sibling blocks, run only the first whose matcher matches. Each `handle` block becomes a route in one *group* (Letter 19), and inside each block the directives are sorted as usual. A `handle` with no matcher is the fallback. This is the tool for "this part of the site is the API, that part is the shop", and it is how you would fix Efua's file:

```caddyfile
bonwire.example {
	encode
	handle_path /api/* {
		reverse_proxy localhost:9001
	}
	handle /healthz {
		respond 200
	}
	handle {
		root * /srv/bonwire/site
		file_server
	}
}
```

*`handle_path`* is `handle` plus a strip of the matched prefix. It takes exactly one inline path matcher (never a named one), and compiles to a route in the group whose first handler is a `rewrite` with `strip_path_prefix`. On my test server, `handle_path /api/*` received `/api/orders/ord-0042` and the handler inside saw the path `/orders/ord-0042`, while `{http.request.orig_uri}` still said `/api/orders/ord-0042`. The remaining path always begins with `/`. And a request for `/api` alone did not match `/api/*` at all, by the exactness of Letter 21, and fell to the fallback `handle`.

And a fourth tool belongs to the global options: `order`. Directives that come from plugins have no position in the list, and Caddy refuses to guess. Using one bare gives an error, word for word:

```text
directive 'visitor_ip' is not an ordered HTTP handler, so it cannot be used here - try placing within a route block or using the order global option
```

So you either wrap it in `route`, or you give it a place (this Caddyfile, like the error above, needs a Caddy built with the docs' example plugin, as Letter 48 shows):

```caddyfile
{
	order visitor_ip before respond
}

:8080 {
	visitor_ip stdout
	respond "hi"
}
```

`order <directive> first|last|before|after <other>` inserts it into the list for this Caddyfile. A plugin can also register a default position for itself with `httpcaddyfile.RegisterDirectiveOrder`, but only relative to a *standard* directive.

**Directives are not modules**

One more thing the sort makes visible: a directive's name is not always the name of the module it produces. `root` becomes the `vars` handler with a key `root`. `respond` becomes `static_response`, and so does `redir`, with a `Location` header and a status. `header` becomes `headers`. `handle` and `route` become `subroute`. `basic_auth` becomes `authentication` with the `http_basic` provider. When you read adapted JSON to understand an order, translate back through this little dictionary.

**Where it lives:** `caddyconfig/httpcaddyfile/directives.go` holds `defaultDirectiveOrder`, `RegisterDirectiveOrder`, and `sortRoutes`; `caddyconfig/httpcaddyfile/builtins.go` holds the built-in directives such as `root`, `redir`, `handle`, `handle_path` and `route`; `caddyconfig/httpcaddyfile/options.go` parses the `order` global option.

**The protocol of precedence at the durbar**

At a great Asante durbar, nobody decides on the day who speaks first. There is a protocol, old and known to all: the order in which the divisions arrive and take their places, the order in which chiefs greet the Asantehene, who pours libation before the speeches, when the drums speak and when they fall silent, when gifts are presented and when the matter of the day is heard. A newly enstooled chief does not need to be told on the day where he stands in the procession; his title tells the court his place in the protocol. And this protocol is not arbitrary. It encodes what must happen before what: the ancestors are called before the living speak; greetings come before business; the matter is heard before it is answered.

The directive order is the court's protocol of precedence. Each directive's name is its title, and its title fixes its place: `root` with those who prepare, `redir` with those who turn away the misdirected at the outset, `encode` with those who will shape the answer, `respond` and `file_server` with those who answer. Efua may list her offices in any order in her Caddyfile, as a host may list his guests in any order on a scrap of paper, and the protocol seats them properly. But a protocol also has its consequences. Seat a speaker who answers every matter (a bare `respond`) ahead of the elders who answer particular matters, and those elders will sit through the whole durbar without ever being asked to speak. `route` is the rare occasion when the host announces "today we will proceed in the order I give", and the protocol yields. `handle` is the custom of separate audiences, where a petitioner is shown to one hall or another and is heard in that hall alone. And `order` is the formal act by which a new office, created by a plugin, is given its place in the protocol, because a court does not seat a newcomer by guessing.

**The practitioner's secret:** write your Caddyfiles in roughly the published order even though you do not have to, and put any bare responder (`respond`, `file_server`, `reverse_proxy` with no matcher) inside a `handle` block as soon as a site has more than one answerer. Then the file reads in the order it runs, and the class of bug in this letter's opening example cannot happen silently. When you inherit a Caddyfile you did not write, run `caddy adapt --pretty` on it and read the subroutes top to bottom before you change anything. The adapted JSON is the only text that shows you the true order.

**To rebuild it in any language:** if your configuration language lets people write handlers in any order, publish one fixed order list that follows the life of a request (note, shape, redirect, rewrite, authenticate, wrap, dispatch, answer), sort stably by it, break ties between same-named handlers by path specificity, refuse to place unknown handlers rather than guessing, and provide an escape (a block whose contents are never reordered), an exclusive-choice block, and a global way to insert new names into the list.

**Your turn.** Efua wants a tool that shows her, without running Caddy, the order her shop's directives will really run in. Write the sort, using the real order list. Each directive has at most one path matcher (`*` means "every request", shown in the output but treated as no matcher for sorting). A directive not in the list must produce Caddy's error. Then give `bonwire_weaver`, a plugin directive, a place with `order bonwire_weaver before respond` and sort again.

```go-exercise
//! task: Write `sortDirectives(ds, order)`: return Caddy's error for any directive not in `order`; otherwise stable-sort by position, and for the same directive: both with a single path → compare paths without a trailing "*" (if equal, shorter i.e. no "*" first; else longer first; equal length → alphabetical), else one with a matcher before one without. Then `insertBefore(order, dir, other)`.
//! expect: root *
//! expect: header
//! expect: redir /kente
//! expect: encode
//! expect: respond /cloth/adweneasa
//! expect: respond /healthz
//! expect: respond /cloth/*
//! expect: respond
//! expect: reverse_proxy /api/*
//! expect: file_server
//! expect: directive 'bonwire_weaver' is not an ordered HTTP handler, so it cannot be used here - try placing within a route block or using the order global option
//! expect: with order: bonwire_weaver, respond /healthz, file_server
//! hint: Build a map from directive name to index; sort.SliceStable with a less function that first compares positions, then path specificity; "*" and "" both count as no matcher.
package main

import (
	"fmt"
	"sort"
	"strings"
)

var defaultOrder = []string{
	"tracing", "map", "vars", "fs", "root", "log_append", "skip_log", "log_skip", "log_name", "log_level",
	"header", "copy_response_headers", "request_body", "timeouts", "redir",
	"method", "rewrite", "uri", "try_files",
	"basicauth", "basic_auth", "forward_auth", "request_header", "encode", "push", "intercept", "templates",
	"invoke", "handle", "handle_path", "route",
	"abort", "error", "copy_response", "respond", "metrics", "reverse_proxy", "php_fastcgi", "file_server", "acme_server",
}

type Directive struct {
	Name string
	Path string // "" or "*" = no path matcher
}

func (d Directive) String() string { return strings.TrimSpace(d.Name + " " + d.Path) }

func sortDirectives(ds []Directive, order []string) ([]Directive, error) {
	sort.SliceStable(ds, func(i, j int) bool { return ds[i].Name < ds[j].Name }) // wrong: alphabetical
	return ds, nil
}

func insertBefore(order []string, dir, other string) []string {
	return append(order, dir) // wrong: puts it last, not before other
}

func main() {
	shop := []Directive{{"file_server", ""}, {"respond", "/healthz"}, {"header", ""}, {"root", "*"},
		{"redir", "/kente"}, {"encode", ""}, {"reverse_proxy", "/api/*"}, {"respond", "/cloth/*"},
		{"respond", "/cloth/adweneasa"}, {"respond", ""}}
	sorted, err := sortDirectives(shop, defaultOrder)
	if err != nil {
		fmt.Println(err)
	}
	for _, d := range sorted {
		fmt.Println(d)
	}
	weaver := []Directive{{"file_server", ""}, {"respond", "/healthz"}, {"bonwire_weaver", ""}}
	if _, err := sortDirectives(append([]Directive(nil), weaver...), defaultOrder); err != nil {
		fmt.Println(err)
	}
	custom := insertBefore(append([]string(nil), defaultOrder...), "bonwire_weaver", "respond")
	sorted, err = sortDirectives(weaver, custom)
	if err != nil {
		fmt.Println(err)
		return
	}
	names := make([]string, len(sorted))
	for i, d := range sorted {
		names[i] = d.String()
	}
	fmt.Println("with order:", strings.Join(names, ", "))
}
```

```go-solution
package main

import (
	"fmt"
	"sort"
	"strings"
)

var defaultOrder = []string{
	"tracing", "map", "vars", "fs", "root", "log_append", "skip_log", "log_skip", "log_name", "log_level",
	"header", "copy_response_headers", "request_body", "timeouts", "redir",
	"method", "rewrite", "uri", "try_files",
	"basicauth", "basic_auth", "forward_auth", "request_header", "encode", "push", "intercept", "templates",
	"invoke", "handle", "handle_path", "route",
	"abort", "error", "copy_response", "respond", "metrics", "reverse_proxy", "php_fastcgi", "file_server", "acme_server",
}

type Directive struct {
	Name string
	Path string // "" or "*" = no path matcher
}

func (d Directive) String() string { return strings.TrimSpace(d.Name + " " + d.Path) }

func (d Directive) path() string {
	if d.Path == "*" {
		return ""
	}
	return d.Path
}

func sortDirectives(ds []Directive, order []string) ([]Directive, error) {
	pos := map[string]int{}
	for i, name := range order {
		pos[name] = i
	}
	for _, d := range ds {
		if _, ok := pos[d.Name]; !ok {
			return nil, fmt.Errorf("directive '%s' is not an ordered HTTP handler, so it cannot be used here - try placing within a route block or using the order global option", d.Name)
		}
	}
	sort.SliceStable(ds, func(i, j int) bool {
		if ds[i].Name != ds[j].Name {
			return pos[ds[i].Name] < pos[ds[j].Name]
		}
		ip, jp := ds[i].path(), ds[j].path()
		if ip != "" && jp != "" {
			it, jt := strings.TrimSuffix(ip, "*"), strings.TrimSuffix(jp, "*")
			if it == jt {
				return len(ip) < len(jp)
			}
			if len(it) == len(jt) {
				return it < jt
			}
			return len(it) > len(jt)
		}
		return ip != "" && jp == ""
	})
	return ds, nil
}

func insertBefore(order []string, dir, other string) []string {
	for i, name := range order {
		if name == other {
			out := append([]string(nil), order[:i]...)
			out = append(out, dir)
			return append(out, order[i:]...)
		}
	}
	return order
}

func main() {
	shop := []Directive{{"file_server", ""}, {"respond", "/healthz"}, {"header", ""}, {"root", "*"},
		{"redir", "/kente"}, {"encode", ""}, {"reverse_proxy", "/api/*"}, {"respond", "/cloth/*"},
		{"respond", "/cloth/adweneasa"}, {"respond", ""}}
	sorted, err := sortDirectives(shop, defaultOrder)
	if err != nil {
		fmt.Println(err)
	}
	for _, d := range sorted {
		fmt.Println(d)
	}
	weaver := []Directive{{"file_server", ""}, {"respond", "/healthz"}, {"bonwire_weaver", ""}}
	if _, err := sortDirectives(append([]Directive(nil), weaver...), defaultOrder); err != nil {
		fmt.Println(err)
	}
	custom := insertBefore(append([]string(nil), defaultOrder...), "bonwire_weaver", "respond")
	sorted, err = sortDirectives(weaver, custom)
	if err != nil {
		fmt.Println(err)
		return
	}
	names := make([]string, len(sorted))
	for i, d := range sorted {
		names[i] = d.String()
	}
	fmt.Println("with order:", strings.Join(names, ", "))
}
```

It is a strange and fine thing that a list of forty words, fixed in one file of the source, carries so much accumulated judgement: that variables must be set before they are read, that redirects must happen before work is done, that the compressor must wrap the writer before anyone writes, that answerers come last. Each position is a small lesson someone learned the hard way, written down once so that no one need learn it again. The court's protocol of precedence is the same kind of thing: generations of experience about what must come before what, made into a custom so plain that a newly arrived chief knows his place by his title alone. Order, made explicit and published, is how a community of strangers can cooperate without having to agree, each time, on who goes first.
### Letter 24: On the Storeroom and the File Server

Dear Reader,

We have spent five letters on the machinery that decides *who* answers a request. Now let us watch one of the answerers at work, the oldest and most common of them all: the file server. Most of the web, even today, is files. The Bonwire shop is a directory of HTML pages, photographs of cloth, a stylesheet and a little JavaScript, sitting in `/srv/bonwire/site` on dwa. The job of the file server is to take a path from a stranger and hand back the right file from that directory, and *only* from that directory, quickly, correctly, and in a way that lets browsers and phones avoid downloading what they already have.

It sounds like the simplest job in the server. It is the job where the most famous security mistakes in the history of the web were made.

**The plain case**

The canonical Caddyfile serves the shop with two directives:

```caddyfile
bonwire.example {
	root * /srv/bonwire/site
	file_server
	encode zstd gzip
}
```

`root` sets the variable `root` (it adapts to a `vars` handler, as Letter 23 showed), and `file_server` reads it. On my test machine, with a tiny site, here is what came back for the front page:

```text
HTTP/1.1 200 OK
Accept-Ranges: bytes
Content-Length: 17
Content-Type: text/html; charset=utf-8
Etag: "dnhcmskqc4pg-h"
Last-Modified: Thu, 10 Dec 2026 20:52:32 GMT
Server: Caddy
Vary: Accept-Encoding

<h1>Bonwire</h1>
```

Every header there is doing work. `Content-Type` came from the file's extension. `Last-Modified` is the file's modification time. The `Etag` is Caddy's own fingerprint of the file, and it is worth decoding because it shows how cheap a good idea can be: it is the modification time in nanoseconds written in base 36, a hyphen, and the size in base 36. `h` is 17 in base 36, the file's 17 bytes. No hashing of the contents, no reading of the file; two numbers the file system already knows. When the browser comes back later it sends `If-None-Match: "dnhcmskqc4pg-h"`, and if the file has not changed, Caddy answers:

```text
HTTP/1.1 304 Not Modified
```

with no body at all. On a phone in Bonwire paying for every megabyte, that is the difference between the cloth photographs costing money once and costing money every visit.

`Accept-Ranges: bytes` announces that the client may ask for part of a file. I asked for the first nine bytes of a text file:

```bash
curl -s -i -H 'Range: bytes=0-8' https://bonwire.example/cloth/adweneasa.txt
```

```text
HTTP/1.1 206 Partial Content
Content-Range: bytes 0-8/22
Content-Length: 9

adweneasa
```

That is what lets a video player seek, and lets a download that dropped halfway on a weak signal resume where it stopped instead of starting again. Caddy did not write the logic for 304 and 206 itself: once it has chosen the file, it hands it to Go's `http.ServeContent`, which knows the rules of conditional and range requests. "A little copying is better than a little dependency," says the Go proverb, but a standard library you already depend on is no dependency at all.

**Directories, indexes, and the canonical slash**

When the path names a directory, the file server looks inside it for an *index file*. The defaults are `index.html` and then `index.txt`; the `index` subdirective changes the list. And it insists on a canonical form of the URL: a directory's URL ends in `/`, a file's does not. On the test machine, with a `cloth/index.html` present:

```text
GET /cloth          → 308 Permanent Redirect, Location: /cloth/
GET /cloth/         → 200, the contents of cloth/index.html
```

Why redirect rather than quietly serve the index? Because relative links inside `cloth/index.html` (an `<img src="adweneasa.jpg">`) are resolved by the browser against the URL it is showing. At `/cloth` the browser would look for `/adweneasa.jpg`; at `/cloth/` it looks for `/cloth/adweneasa.jpg`. The slash is not cosmetic; it decides what every relative link means. The same rule works backwards: a request for a *file* with a trailing slash is redirected to the form without it. If the directory has no index file and `browse` is off, the answer is 404. (`disable_canonical_uris` turns the redirects off, and they are also skipped when the last element of the path was rewritten internally, since the client never saw the rewritten form and a redirect could loop.)

**The storeroom wall: path traversal**

Now the dangerous part. The request path is chosen by the stranger. The file to open is computed by joining it to the root. Suppose the stranger asks for:

```text
GET /cloth/../../../etc/passwd
```

A naive join gives `/srv/bonwire/site/cloth/../../../etc/passwd`, and the operating system, which resolves `..` faithfully, opens `/etc/passwd`. This is *path traversal*, and servers fell to it for decades. Caddy's answer is a single function in `modules/caddyhttp/caddyhttp.go`:

```go
func SanitizedPathJoin(root, reqPath string) string {
	if root == "" {
		root = "."
	}

	relPath := path.Clean("/" + reqPath)[1:] // clean path and trim the leading /
	if relPath != "" && !filepath.IsLocal(relPath) {
		// path is unsafe (see https://github.com/golang/go/issues/56336#issuecomment-1416214885)
		return root
	}

	path := filepath.Join(root, filepath.FromSlash(relPath))
	// ... re-add a trailing slash if reqPath had one ...
	return path
}
```

Read the trick in the first line. Before cleaning, it puts a `/` in front of the request path. `path.Clean` treats the result as an absolute path, and in an absolute path, `..` at the top can go no higher: `path.Clean("/cloth/../../../etc/passwd")` is `/etc/passwd`. Trim the leading slash and you have `etc/passwd`, which is then joined *under* the root: `/srv/bonwire/site/etc/passwd`, which does not exist. The stranger asked to leave the storeroom and was handed, at most, a shelf inside it. Then, as a second guard, `filepath.IsLocal` refuses anything that is still not a plain relative path (on Windows there are reserved names and drive letters that cleaning alone would not catch), and in that case returns the root itself. I sent exactly this request with `curl --path-as-is` (so that curl would not clean it first) and got a 404.

The second wall is `hide`. Some files sit inside the root but must never be served: a `.env` with the orders API's database password, a backup `index.html.bak`, the Caddyfile itself. `hide` takes a list of names or patterns; a name without a slash hides every file or directory with that name anywhere under the root, while an entry with a slash is a file-system path that hides only that one file (and a relative one is read from Caddy's working directory, not from the site root, so prefer absolute paths there). When you use `file_server` in a Caddyfile, the adapter adds the Caddyfile's own path to `hide` for you, which you can see in any adapted output (`"hide": ["./Caddyfile"]`). A hidden file is answered with 404, not 403, so its existence is not confirmed to anyone who guesses.

**The other subdirectives**

```caddyfile
bonwire.example {
	root * /srv/bonwire/site
	file_server {
		index index.html
		hide .env *.bak
		precompressed zstd br gzip
	}
	file_server /archive/* browse
}
```

`precompressed` serves a sibling file that is already compressed, `adweneasa.jpg.zst`, `.br` or `.gz`, when the client accepts that encoding, in the order you list. This is the only way to serve Brotli from a standard Caddy build: there is no Brotli *encoder*, but a file you compressed with Brotli ahead of time can be served as is. `browse` makes a directory with no index show a listing (and, since 2.11.9, a plain-text listing to a client that asks for `text/plain`). `status` forces a status code; `pass_thru` makes a missing file call the next handler instead of answering 404; `fs` reads from a different file system module than the disk. And for a quick look at a directory there is the one-liner from Letter 4, `caddy file-server --root /srv/bonwire/site --listen :8080 --browse`.

**Where it lives:** `modules/caddyhttp/fileserver/staticfiles.go` holds `FileServer`, its `ServeHTTP` (index search, hide checks, canonical redirects, precompressed variants, the call to `http.ServeContent`), `calculateEtag`, `fileHidden`, and `defaultIndexNames = []string{"index.html", "index.txt"}`; `modules/caddyhttp/fileserver/caddyfile.go` parses the directive; `modules/caddyhttp/caddyhttp.go` holds `SanitizedPathJoin`; `modules/caddyhttp/fileserver/browse.go` builds listings.

**The smallest program that does what this does**

```go
func serveFile(w http.ResponseWriter, r *http.Request, root string) {
	rel := path.Clean("/" + r.URL.Path)[1:]
	if rel != "" && !filepath.IsLocal(rel) {
		http.NotFound(w, r)
		return
	}
	name := filepath.Join(root, filepath.FromSlash(rel))
	if info, err := os.Stat(name); err == nil && info.IsDir() {
		name = filepath.Join(name, "index.html")
	}
	f, err := os.Open(name)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	defer f.Close()
	info, _ := f.Stat()
	http.ServeContent(w, r, info.Name(), info.ModTime(), f)
}
```

Clean under a slash, refuse the non-local, join under the root, find the index, hand the rest to `ServeContent`. Everything else in Caddy's file server is refinement around this skeleton.

**The storeroom of the palace**

Behind the public courts of a great palace lie the storerooms: cloth for ceremonies, regalia, the stool's treasures, foodstuffs for the household. When the court must give something out (a cloth to be worn at a funeral, gifts for a visiting delegation), a petitioner does not walk into the storeroom and help himself. He names what he wants to the keeper of the stores, and the keeper goes in and brings it out. The keeper knows three rules without being told. First, he fetches only from his own storeroom: if a petitioner says "the cloth that is two rooms beyond your store, through the wall", the keeper does not break through the wall; he looks on his own shelves, finds nothing by that name, and says so. Second, some things in the store are not for giving out, whatever the petitioner calls them, and for those the keeper says only "there is no such thing here", because "it exists but you may not have it" tells the asker too much. Third, if asked for "the cloths of the Oyokoman clan" he does not hand over the whole shelf; he brings the bundle with its wrapping and label on top, the index, so that what is inside can be found.

That keeper is the file server. The storeroom wall is `SanitizedPathJoin`: a request to climb out with `..` is answered from inside the store. The things not given out are `hide`, answered as absent with a 404. The bundle with its label is the index file, and the keeper's insistence that the bundle be asked for as a bundle (`/cloth/`, with its slash) so that its labels make sense is the canonical redirect. And the keeper who, seeing a regular visitor return for a cloth he already has, says "you have this one, unchanged since you took it", is the 304: the cheapest answer is the one that sends nothing.

**The practitioner's secret:** keep the root directory *only* for things meant to be public, and treat `hide` as a seat belt, not a lock. Deploy the shop as a build output into its own folder (`/srv/bonwire/site`) rather than serving a project directory that also holds `.git`, `.env`, `node_modules` and the build scripts; then a mistake in `hide` exposes nothing. And when a site serves stale files after a deploy, remember the ETag is made of modification time and size: a deploy tool that preserves old timestamps while changing contents of the same length (some do) will produce the same ETag, and browsers will keep the old file. Touching the files on deploy fixes it.

**To rebuild it in any language:** clean the request path as if it were absolute (prefix a slash), strip the slash, refuse anything not purely local, and join it under the root; check a hide list against every path component and answer hidden files as missing; for a directory, look for index files in order, redirecting to a trailing slash when one is found and the URL lacks it, and away from a trailing slash for files; set Last-Modified and an ETag derived from modification time and size; support conditional (304) and range (206) requests, ideally by delegating to a well-tested library routine.

**Your turn.** Efua wants to test her storeroom rules before the shop's new cloth catalogue goes live. The site is held in an in-memory file system (Go's `fstest.MapFS`) under `site`. Write the decision the file server makes for each request.

```go-exercise
//! task: Write `decide(fsys, root, reqPath, hide)`: clean as path.Clean("/"+reqPath)[1:] (re-adding a trailing "/" if reqPath had one), join under root; any path component in `hide` → "404"; missing → "404"; a directory: find index.html then index.txt (none → "404"); if found and reqPath lacks a trailing "/" → "308 -> <reqPath>/", else "200 <file>"; a file requested with a trailing "/" → "308 -> <reqPath without the slash>"; otherwise "200 <file>".
//! expect: GET / -> 200 site/index.html
//! expect: GET /cloth -> 308 -> /cloth/
//! expect: GET /cloth/ -> 200 site/cloth/index.html
//! expect: GET /cloth/adweneasa.txt -> 200 site/cloth/adweneasa.txt
//! expect: GET /cloth/adweneasa.txt/ -> 308 -> /cloth/adweneasa.txt
//! expect: GET /.env -> 404
//! expect: GET /orders/ -> 404
//! expect: GET /cloth/../../../etc/passwd -> 404
//! expect: GET /notes/ -> 200 site/notes/index.txt
//! hint: fs.Stat(fsys, name) tells you if a path exists and whether it is a directory; strings.Split the cleaned relative path on "/" to check each component against the hide list.
package main

import (
	"fmt"
	"io/fs"
	"path"
	"strings"
	"testing/fstest"
)

func decide(fsys fs.FS, root, reqPath string, hide []string) string {
	name := path.Join(root, reqPath) // wrong: no cleaning under "/", no hide, no index, no canonical slash
	if _, err := fs.Stat(fsys, name); err != nil {
		return "404"
	}
	return "200 " + name
}

func main() {
	fsys := fstest.MapFS{
		"site/index.html":           {Data: []byte("<h1>Bonwire</h1>")},
		"site/cloth/index.html":     {Data: []byte("<h1>Cloth</h1>")},
		"site/cloth/adweneasa.txt":  {Data: []byte("adweneasa: 2400 cedis")},
		"site/.env":                 {Data: []byte("DB_PASSWORD=secret")},
		"site/orders/ord-0042.json": {Data: []byte(`{"id":"ord-0042"}`)},
		"site/notes/index.txt":      {Data: []byte("weavers' notes")},
		"etc/passwd":                {Data: []byte("root:x:0:0")},
	}
	for _, p := range []string{"/", "/cloth", "/cloth/", "/cloth/adweneasa.txt", "/cloth/adweneasa.txt/",
		"/.env", "/orders/", "/cloth/../../../etc/passwd", "/notes/"} {
		fmt.Println("GET", p, "->", decide(fsys, "site", p, []string{".env"}))
	}
	_ = strings.Split
}
```

```go-solution
package main

import (
	"fmt"
	"io/fs"
	"path"
	"strings"
	"testing/fstest"
)

func decide(fsys fs.FS, root, reqPath string, hide []string) string {
	rel := path.Clean("/" + reqPath)[1:]
	for _, part := range strings.Split(rel, "/") {
		for _, h := range hide {
			if part == h {
				return "404"
			}
		}
	}
	name := root
	if rel != "" {
		name = path.Join(root, rel)
	}
	info, err := fs.Stat(fsys, name)
	if err != nil {
		return "404"
	}
	slash := strings.HasSuffix(reqPath, "/")
	if info.IsDir() {
		for _, index := range []string{"index.html", "index.txt"} {
			candidate := path.Join(name, index)
			if st, err := fs.Stat(fsys, candidate); err == nil && !st.IsDir() {
				if !slash {
					return "308 -> " + reqPath + "/"
				}
				return "200 " + candidate
			}
		}
		return "404"
	}
	if slash {
		return "308 -> " + strings.TrimSuffix(reqPath, "/")
	}
	return "200 " + name
}

func main() {
	fsys := fstest.MapFS{
		"site/index.html":           {Data: []byte("<h1>Bonwire</h1>")},
		"site/cloth/index.html":     {Data: []byte("<h1>Cloth</h1>")},
		"site/cloth/adweneasa.txt":  {Data: []byte("adweneasa: 2400 cedis")},
		"site/.env":                 {Data: []byte("DB_PASSWORD=secret")},
		"site/orders/ord-0042.json": {Data: []byte(`{"id":"ord-0042"}`)},
		"site/notes/index.txt":      {Data: []byte("weavers' notes")},
		"etc/passwd":                {Data: []byte("root:x:0:0")},
	}
	for _, p := range []string{"/", "/cloth", "/cloth/", "/cloth/adweneasa.txt", "/cloth/adweneasa.txt/",
		"/.env", "/orders/", "/cloth/../../../etc/passwd", "/notes/"} {
		fmt.Println("GET", p, "->", decide(fsys, "site", p, []string{".env"}))
	}
	_ = strings.Split
}
```

The file server teaches a lesson I find moving every time I meet it: the most important line of defence in a whole server is a single slash, placed in front of a stranger's words before they are cleaned, so that "go up" can never mean "go out". Around that one character stand a few more plain rules, a list of things not to give, a label on every bundle, two numbers that tell a returning visitor he already has what he came for. None is clever. Together they let a cooperative of weavers in a village outside Kumasi hand its catalogue to the whole world, safely, from a single folder on a single machine, and they let a phone on a weak signal take only what it does not already hold.
### Letter 25: On try_files and the Second Door

Dear Reader,

The file server of the last letter answers a simple question: is there a file at this path? But many sites need a softer question: is there a file at this path, and *if not, where should I look instead?* Efua's cooperative is about to get a second site, an order-tracking page written as a single-page application: one `index.html`, a bundle of JavaScript under `/assets/`, and all the "pages" (`/orders/ord-0042`, `/weavers/Kwaku`) drawn by that JavaScript in the browser. There is no file called `orders/ord-0042` on disk, and there never will be. Yet when a weaver bookmarks that address and opens it tomorrow, the server must send `index.html`, so that the JavaScript can start and draw the order. A plain file server would answer 404.

The tool for this is `try_files`, and to understand it properly we first need to understand three ways of changing where a request goes, because `try_files` is built from one of them.

**Three ways to change a request's destination**

*`redir` sends the client to another address.* The server answers with a 3xx status and a `Location` header; the browser makes a *new* request to the new address, and the address bar changes. On my test server, `redir /old /new` produced:

```text
HTTP/1.1 302 Found
Location: /new
```

Note the 302. The default for `redir` is `temporary`, which is 302; `permanent` is 301; you may give any 3xx number, and for 308 you must write `308`. (The automatic HTTP-to-HTTPS redirect, by contrast, is 308. Two different redirects, two different defaults; people confuse them constantly.) Use `redir` when the *client* should learn the new address: a moved page, a canonical domain, the `www` site of the canonical Caddyfile.

*`rewrite` changes the request inside the server.* The client never knows. `rewrite /kente /cloth/adweneasa` makes every later handler see the path `/cloth/adweneasa`, while the browser's address bar still says `/kente`. The original stays available as `{http.request.orig_uri}`. A rewrite costs no round trip. Use it when the server's internal layout differs from the public addresses it wants to offer.

*`uri` edits the request's URI in small, specific ways*: `strip_prefix`, `strip_suffix`, `replace <find> <replacement> [limit]`, `path_regexp`, and `query` to add, set or delete query parameters. It is a rewrite with a scalpel rather than a replacement.

Here is a small trap that joins this letter to Letter 23. I put these three lines in one site:

```caddyfile
:8080 {
	uri strip_prefix /shop
	rewrite /kente /cloth/adweneasa
	respond "{path}"
}
```

and asked for three paths:

```text
/shop/cloth/oyokoman  →  /cloth/oyokoman     (the prefix was stripped)
/kente                →  /cloth/adweneasa    (rewritten)
/shop/kente           →  /kente              (stripped, but NOT rewritten!)
```

Why was `/shop/kente` not rewritten after the prefix came off? Because in the directive order, `rewrite` comes *before* `uri`. The rewrite looked at `/shop/kente`, which did not match `/kente`, and passed; then `uri` stripped the prefix. The file reads top to bottom one way and runs another way. If you need the strip first, put both in a `route` block.

**try_files: a rewrite with a question attached**

`try_files` is a rewrite, gated by a question to the file system. You give it a list of candidates, and it rewrites the request to the first candidate that exists. For a single-page application:

```caddyfile
track.bonwire.example {
	root * /srv/bonwire/track
	try_files {path} {path}/ /index.html
	file_server
}
```

Read the list as a sentence: "if there is a file at the requested path, use it; otherwise, if there is a directory there, use it; otherwise, use `/index.html`." Adapt it, and you see exactly what it is made of:

```json
{
  "match": [ { "file": { "try_files": ["{http.request.uri.path}", "{http.request.uri.path}/", "/index.html"] } } ],
  "handle": [ { "handler": "rewrite", "uri": "{http.matchers.file.relative}" } ]
}
```

A route whose matcher is the `file` matcher, asking about the candidates, and whose handler is a `rewrite` to `{http.matchers.file.relative}`, a placeholder that the file matcher sets to the candidate it found. Law II in miniature: no new machinery, only a matcher and a rewrite composed. On my test server, with an `index.html`, an `assets/main.js` and a `cloth/` directory containing an index:

```text
/assets/main.js  →  /assets/main.js   (the file exists)
/orders/42       →  /index.html       (nothing there: the fallback)
/cloth           →  /cloth/           (not a file, but a directory)
/cloth/          →  /cloth/
```

and in every case `{http.request.orig_uri}` still held what the browser asked for, so the JavaScript, and the access log, can see the real address.

Three details of the rules are often missed, and all of them matter.

*A candidate is strict about what kind of thing it names.* A candidate that does not end in `/` matches only a *file*; a candidate that ends in `/` matches only a *directory*. So `{path}` for `/cloth`, where `cloth` is a directory, does not match; `{path}/` does. (The second half of the rule, that a trailing `/` matches only a directory, holds since 2.11.8.) That is why the single-page pattern lists both `{path}` and `{path}/`.

*`=404` (or any `=<code>`) as a candidate answers with that status* if the search reaches it. `try_files {path} =404` means "serve only files that exist, and say 404 immediately otherwise", without any later handler getting a chance. On my test server it gave 200 for `/assets/main.js`, and 404 for both `/missing` and `/assets` (a directory, which `{path}` without a slash does not match).

*If no candidate matches and there is no `=<code>`*, nothing is rewritten, and the request continues unchanged to the next handler, where the file server will usually answer 404.

`try_files` also takes a `policy`. The default, `first_exist`, is what we have described. `first_exist_fallback` treats the last candidate as matching even without looking, which saves a disk check for the fallback. `smallest_size`, `largest_size` and `most_recently_modified` choose among the candidates that exist by those measures.

**The great example: php_fastcgi**

The most elaborate use of these pieces is a single directive that hides several. `php_fastcgi localhost:9000` expands, in the adapter, into a `route` with three parts:

```text
1. a 308 redirect that adds a trailing slash to a directory that
   holds an index.php (canonical URIs, as in Letter 24)
2. try_files {path} {path}/index.php index.php
      with policy first_exist_fallback and split_path .php
3. reverse_proxy to the PHP server, for paths matching *.php,
      with transport fastcgi { split .php }
```

Read that slowly and you can see how a WordPress or Laravel site works behind Caddy: every request that is not a real static file is rewritten to `index.php` (the front controller), and every `.php` path is handed over the FastCGI protocol to PHP. It is `try_files` and `reverse_proxy` composed into one word. If you run PHP sites, run at least v2.11.9: the 2.11.8 and 2.11.9 releases carried several FastCGI security fixes, and 2.11.9 also fixed a regression in finding `/wp-admin/`'s index.

**Where it lives:** `modules/caddyhttp/fileserver/matcher.go` holds the `file` matcher, `MatchFile`, its policies, the strict file-or-directory check (`strictFileExists`), and the `=<code>` handling; `modules/caddyhttp/fileserver/caddyfile.go` turns `try_files` into a route with the matcher and a rewrite; `modules/caddyhttp/rewrite/rewrite.go` holds the `rewrite` handler, which also implements `uri` and `handle_path`'s prefix strip; `caddyconfig/httpcaddyfile/builtins.go` holds `redir`; `modules/caddyhttp/reverseproxy/fastcgi/` holds the FastCGI transport and the `php_fastcgi` expansion.

**The smallest program that does what this does**

```go
func tryFiles(fsys fs.FS, reqPath string, candidates []string) (string, int) {
	for _, c := range candidates {
		if strings.HasPrefix(c, "=") {
			code, _ := strconv.Atoi(c[1:])
			return "", code
		}
		c = strings.ReplaceAll(c, "{path}", reqPath)
		name := strings.TrimSuffix(path.Clean("/" + c)[1:], "/")
		info, err := fs.Stat(fsys, name)
		if err == nil && info.IsDir() == strings.HasSuffix(c, "/") {
			return c, 0
		}
	}
	return reqPath, 0
}
```

Fill in the placeholder, clean under the root, ask the file system, insist that a slash means a directory and no slash means a file, stop at the first yes. You will make it exact in the exercise.

**The second door**

A petitioner arrives at the palace asking to see the Bantamahene on a matter of land. The okyeame checks: is the Bantamahene sitting in court today? If so, the petitioner is shown in. If not, is there a chamber where the Bantamahene's people keep his matters, where a deputy can receive it? If so, he is shown there. If neither, the matter is brought before the general court, which receives everything that has no more particular home. The petitioner walks through only one door, and he is never told about the doors that were tried and found empty. That is `try_files`: a list of doors tried in order, the first open one taken, the general court as the last resort. And notice the custom about what a door may be: a man asked for by name must be a man, not a household; a household asked for must be a household. That is the rule of the trailing slash.

The okyeame's other two powers in this letter are also familiar to any court. Sometimes the right answer is to tell the petitioner, "the matter you bring belongs at Bantama, not here; go there": he leaves and makes the journey himself, and he knows where he went. That is `redir`. And sometimes the okyeame says nothing to the petitioner about it, but carries the matter quietly to the elder whose business it truly is, using the court's internal name for it rather than the name the petitioner used, and brings back the answer as if it came from the door the petitioner knocked on. That is `rewrite`. The difference between the two, whether the petitioner learns of the second address, is the whole difference between a redirect and a rewrite.

**The practitioner's secret:** for a single-page application, put the API under its own prefix and route it *before* the fallback, or the fallback will swallow it. If `/api/orders` does not exist as a file, `try_files {path} /index.html` will happily rewrite it to `/index.html` and your JavaScript will receive HTML where it expected JSON. The clean pattern is:

```caddyfile
track.bonwire.example {
	handle /api/* {
		reverse_proxy localhost:9001 localhost:9002
	}
	handle {
		root * /srv/bonwire/track
		try_files {path} /index.html
		file_server
	}
}
```

Each `handle` is a separate audience (Letter 23); the API never reaches the `try_files`. And remember that a fallback to `index.html` means your server will never return 404 for a mistyped address in that site; the application itself must draw its own "not found" page.

**To rebuild it in any language:** implement "try files" as a matcher plus an internal rewrite, not as a special handler; expand placeholders in each candidate, sanitize it under the root, and accept it only if it exists and its kind matches its spelling (trailing slash for directories, none for files); stop at the first match, support `=<code>` to end with a status, and leave the request untouched if nothing matches; keep the original URI available after any internal rewrite, and keep redirects (which the client sees) clearly separate from rewrites (which it does not).

**Your turn.** Efua is testing two configurations for the tracking site against an in-memory copy of its files: the single-page pattern `try_files {path} {path}/ /index.html`, and a strict one, `try_files {path} =404`. Write `tryFiles` with Caddy's rules and print what each request becomes.

```go-exercise
//! task: Write `tryFiles(fsys, root, reqPath, candidates) (string, int)`: for each candidate, "=<code>" returns that code; otherwise replace "{path}" with reqPath, clean it as path.Clean("/"+c)[1:] under root, and accept it if it exists and (it ends in "/" and is a directory, or does not and is a file), returning the candidate path (cleaned, with its trailing "/" kept); if none match, return reqPath unchanged and 0.
//! expect: spa /assets/main.js -> /assets/main.js
//! expect: spa /orders/42 -> /index.html
//! expect: spa /cloth -> /cloth/
//! expect: spa /cloth/ -> /cloth/
//! expect: strict /assets/main.js -> /assets/main.js
//! expect: strict /missing -> 404
//! expect: strict /assets -> 404
//! expect: none /missing -> /missing
//! hint: fs.Stat(fsys, path.Join(root, rel)) answers both "exists?" and "directory?"; compare info.IsDir() with strings.HasSuffix(candidate, "/").
package main

import (
	"fmt"
	"io/fs"
	"path"
	"strconv"
	"strings"
	"testing/fstest"
)

func tryFiles(fsys fs.FS, root, reqPath string, candidates []string) (string, int) {
	for _, c := range candidates {
		c = strings.ReplaceAll(c, "{path}", reqPath)
		if _, err := fs.Stat(fsys, path.Join(root, c)); err == nil {
			return c, 0 // wrong: ignores =404 and the file-or-directory rule
		}
	}
	return reqPath, 0
}

func main() {
	fsys := fstest.MapFS{
		"track/index.html":       {Data: []byte("<div id=app></div>")},
		"track/assets/main.js":   {Data: []byte("console.log('akwaaba')")},
		"track/cloth/index.html": {Data: []byte("<h1>cloth</h1>")},
	}
	run := func(label, p string, candidates []string) {
		to, code := tryFiles(fsys, "track", p, candidates)
		if code != 0 {
			fmt.Println(label, p, "->", code)
			return
		}
		fmt.Println(label, p, "->", to)
	}
	spa := []string{"{path}", "{path}/", "/index.html"}
	for _, p := range []string{"/assets/main.js", "/orders/42", "/cloth", "/cloth/"} {
		run("spa", p, spa)
	}
	strict := []string{"{path}", "=404"}
	for _, p := range []string{"/assets/main.js", "/missing", "/assets"} {
		run("strict", p, strict)
	}
	run("none", "/missing", []string{"{path}"})
	_ = strconv.Atoi
}
```

```go-solution
package main

import (
	"fmt"
	"io/fs"
	"path"
	"strconv"
	"strings"
	"testing/fstest"
)

func tryFiles(fsys fs.FS, root, reqPath string, candidates []string) (string, int) {
	for _, c := range candidates {
		if strings.HasPrefix(c, "=") {
			code, err := strconv.Atoi(c[1:])
			if err == nil {
				return "", code
			}
		}
		c = strings.ReplaceAll(c, "{path}", reqPath)
		wantDir := strings.HasSuffix(c, "/")
		rel := path.Clean("/" + c)[1:]
		info, err := fs.Stat(fsys, path.Join(root, rel))
		if err != nil || info.IsDir() != wantDir {
			continue
		}
		to := "/" + rel
		if wantDir && to != "/" {
			to += "/"
		}
		return to, 0
	}
	return reqPath, 0
}

func main() {
	fsys := fstest.MapFS{
		"track/index.html":       {Data: []byte("<div id=app></div>")},
		"track/assets/main.js":   {Data: []byte("console.log('akwaaba')")},
		"track/cloth/index.html": {Data: []byte("<h1>cloth</h1>")},
	}
	run := func(label, p string, candidates []string) {
		to, code := tryFiles(fsys, "track", p, candidates)
		if code != 0 {
			fmt.Println(label, p, "->", code)
			return
		}
		fmt.Println(label, p, "->", to)
	}
	spa := []string{"{path}", "{path}/", "/index.html"}
	for _, p := range []string{"/assets/main.js", "/orders/42", "/cloth", "/cloth/"} {
		run("spa", p, spa)
	}
	strict := []string{"{path}", "=404"}
	for _, p := range []string{"/assets/main.js", "/missing", "/assets"} {
		run("strict", p, strict)
	}
	run("none", "/missing", []string{"{path}"})
	_ = strconv.Atoi
}
```

What I love in `try_files` is that it is not really a feature at all. It is a question (does this file exist?) and an action (change the path), two pieces that already existed, composed by a few lines of adapter into something that makes every modern web application possible to host from a plain directory. Redirect, rewrite, try: three ways of saying "not here, but there", each with its own honesty about who learns of the second door. A server built of small parts can grow new powers without growing new machinery, the way a court with wise customs can meet a new kind of petition by combining old ones, and the petitioner, shown through the right door, never needs to know how many doors were tried on his behalf.

### Letter 26: On Errors, Encoding and the Second Hearing

Dear Reader,

Every letter of this part so far has followed a petition that went well. A request arrived, the routes matched, the hands of the chain passed it inward, a file was found or a backend answered, and the answer flowed back out. But a gate that only knows how to say yes is not yet a gate. Petitioners ask for cloth that was never woven. A backend falls silent. A file is missing from the storeroom. Today we ask two questions that turn out to be one question. What does Caddy do when a hand in the chain fails? And how can a hand change the answer on its way back out, compressing it, without the hands further in knowing anything about it?

Both answers rest on the same small idea, and it is an idea Go gave Caddy for free: an error is a value, and a response writer is an interface. Pike put the first half in a proverb, "Errors are values." The second half is the reason Caddy can wrap one writer in another as a weaver wraps a finished cloth for carrying.

Let us begin with the bytes, as always.

**What a failure looks like on the wire**

When Efua's shop has no page for `/cloth/sika-futuro`, the petitioner's browser receives something like this:

```text
HTTP/1.1 404 Not Found
Content-Type: text/html; charset=utf-8
Content-Length: 55
Vary: Accept-Encoding

<h1>Not here</h1><p>This cloth is not on our loom.</p>
```

The status line says 404. The body is a page Efua wrote. Nothing in these bytes says *how* the server decided to send them, and that is the point: the petitioner must receive a courteous, well-formed answer whatever went wrong inside. The question is how a server arranges that, when the hand that discovered the problem (the file server, deep in the chain) is not the hand that should decide what the refusal looks like.

**Errors travel up the chain as values**

You met Caddy's handler signature in Letter 20. It differs from Go's `net/http` in one word:

```go
type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}
```

That `error` return is the whole mechanism. When `file_server` cannot find a file, it does not write a 404 page itself. It returns an error value that carries a status code, made with the helper `caddyhttp.Error(statusCode int, err error) HandlerError`. The value climbs back up through every hand that called it. Each hand may look at it, wrap it, or pass it on unchanged, because to a Go function an error is only a return value. At the top of the chain the server receives it.

The `HandlerError` type in Caddy's source has four fields:

```go
type HandlerError struct {
	Err        error // the original error value and message
	StatusCode int   // the HTTP status code to associate with this error

	ID    string // generated; for identifying this error in logs
	Trace string // produced from call stack
}
```

`Err` is the cause. `StatusCode` is the status the failing hand recommends. `ID` is a short random string, so that the line in the log and the page the petitioner sees can name the same occurrence. `Trace` records which function, file and line produced it. If the error that reaches the top is not a `HandlerError` at all, a plain `errors.New("the shuttle broke")`, the server treats it as a 500.

Now the server must decide. Here is the decision, in the order Caddy makes it:

```text
  chain returns err
        |
        v
  restore the original method and URI  (rewrites made inside are undone)
        |
        v
  put the error into the request's context and replacer:
     {http.error.status_code}  {http.error.status_text}
     {http.error.message}      {http.error.trace}  {http.error.id}
        |
        +-- the server has error routes? ---- no ----> write the bare status, log it
        |
       yes
        |
        v
  run the error routes as a second chain, with the same writer
        |
        +-- they succeed -> the response is theirs; log the error at debug level
        |
        +-- they fail too -> log both errors, write the first error's status
```

The error routes are ordinary routes. They live in the server's JSON under `errors.routes`, and they are compiled into a handler chain exactly as the main routes are (Law VI: a request is a chain of hands; the second hearing is another chain). In the Caddyfile you write them with `handle_errors`.

**The Bonwire shop gets a second hearing**

Here is Efua's shop site from Letter 5, grown with two error blocks:

```caddyfile
bonwire.example {
	root * /srv/bonwire/site
	file_server
	encode zstd gzip

	handle_errors 404 {
		rewrite * /404.html
		file_server
	}

	handle_errors {
		respond "{err.status_code} {err.status_text}"
	}
}
```

Read it as the court would. The first `handle_errors` takes only 404s: it rewrites the request to `/404.html` and serves that file. The second has no codes, so it is the fallback, tried last, and it answers any other error with a line of text built from placeholders. `{err.status_code}` is the Caddyfile shorthand for `{http.error.status_code}`. Codes may be written as `404`, or as `4xx` and `5xx` for whole classes; the first matching block in file order wins, and a block with no codes waits until the others have declined.

Run `caddy adapt` on that file and look under the server for the second chain, in `errors.routes`. Like the main routes, it is wrapped the way Letter 30 will describe: one terminal route matching the host `bonwire.example`, holding a `subroute`. Inside that subroute are the two error blocks. This is the real output of that inner list:

```json
"routes": [
  {
    "match": [
      {
        "expression": "{http.error.status_code} in [404]"
      }
    ],
    "handle": [
      {
        "handler": "subroute",
        "routes": [
          {
            "group": "group0",
            "handle": [
              {
                "handler": "rewrite",
                "uri": "/404.html"
              }
            ]
          },
          {
            "handle": [
              {
                "handler": "file_server",
                "hide": ["./Caddyfile"]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "handle": [
      {
        "handler": "subroute",
        "routes": [
          {
            "handle": [
              {
                "body": "{http.error.status_code} {http.error.status_text}",
                "handler": "static_response"
              }
            ]
          }
        ]
      }
    ]
  }
]
```

Notice three things. The status codes became a CEL `expression` matcher over a placeholder: the adapter did not invent a special mechanism for error codes, it reused the matcher you met in Letter 21. The shorthand `{err.status_code}` was expanded to its full name, as Letter 22 promised, because JSON knows no shorthands. And the 404 page is served by an ordinary `file_server`. When I ran this on a test port and asked for a missing cloth, the answer came back `404 Not Found` with Efua's page as its body: the file server in the error route kept the error's status rather than sending 200, which is what a petitioner's browser and a search engine both need to see.

One subtlety bites people. **A 502 or 500 that a backend *sends* is not an error in this sense.** When `reverse_proxy` receives a 500 from the orders API, the proxy did its job: it carried an answer. No hand returned an error value, so `handle_errors` never runs. Errors are values returned by hands in Caddy's own chain, not statuses written by someone else. To rewrite an upstream's failure response you use `handle_response` inside `reverse_proxy`: it matches the upstream's answer by `status` or `header`, and inside it `replace_status` changes the code or `copy_response` passes the answer on. Letter 40 shows where it sits in the relay's round trip.

**Encoding: changing the answer on its way out**

Now the other half of the letter. Efua's shop pages are text, and text compresses well; a 30 KB page of HTML may travel as 6 KB. The `encode` directive does that. With no arguments it offers zstd and gzip, preferring zstd, and it leaves small responses alone: the default `minimum_length` is 512 bytes. The standard build has only these two encoders, and no Brotli encoder at all, a fact worth repeating because so many people type `encode br` and wonder why it fails.

How can one hand compress what another hand writes, when the writing hand (`file_server`) knows nothing about compression? The answer is the second half of our opening idea: `http.ResponseWriter` is an interface with three methods.

```go
type ResponseWriter interface {
	Header() http.Header
	Write([]byte) (int, error)
	WriteHeader(statusCode int)
}
```

Any value with those three methods is a response writer. So `encode`, when its turn comes on the way in, wraps the writer it was given in a writer of its own, and passes *that* to the next hand. Every byte `file_server` writes goes through `encode`'s `Write` first. Here is the smallest Go program that shows the trick, a wrapper that upper-cases everything written through it:

```go
type shout struct{ http.ResponseWriter }

func (s shout) Write(p []byte) (int, error) {
	return s.ResponseWriter.Write(bytes.ToUpper(p))
}

func loud(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		next.ServeHTTP(shout{w}, r)
	})
}
```

Embedding the original writer gives the wrapper `Header` and `WriteHeader` for free; it overrides only `Write`. Replace `bytes.ToUpper` with a zstd encoder and you have the heart of `encode`.

**Why the header must wait**

There is a catch, and it is the most instructive thing in `encode`'s source. A compressed response must carry `Content-Encoding: zstd` in its headers, and it must *not* carry the original `Content-Length`, because the length has changed. But headers go out before the body. When `file_server` calls `WriteHeader(200)`, the encoder does not yet know whether it will compress: that depends on the `Content-Type` and on whether the body is longer than 512 bytes, and it has not seen the body.

So Caddy's encoding writer *defers* the header. Its `WriteHeader` only remembers the status. The real decision happens at the first `Write`, when the first bytes of body are in hand:

```text
file_server                      encode's writer                     the wire
-----------                      ---------------                     --------
WriteHeader(200)  ------------>  remember 200; send nothing
Write(first 8 KB) ------------>  body > 512 bytes? type matches?
                                   yes: set Content-Encoding: zstd
                                        delete Content-Length
                                        delete Accept-Ranges
                                        add Vary: Accept-Encoding
                                        append "-zstd" to a strong ETag
                                   now send status + headers  ---->  HTTP/1.1 200 OK ...
                                   compress the 8 KB          ---->  (zstd frames)
Write(next 8 KB)  ------------>  compress                     ---->  (zstd frames)
```

I watched this on the real binary. A 1 KB page asked for with `Accept-Encoding: gzip, zstd` came back with `Content-Encoding: zstd` and its ETag changed from `"dnhcm0oh0a96-sf"` to `"dnhcm0oh0a96-sf-zstd"`. The 55-byte error page came back uncompressed, but still with `Vary: Accept-Encoding`, so that a cache between Kumasi and the petitioner knows the answer could differ for a client that accepts other encodings. The ETag suffix matters too: the compressed bytes are a different representation from the plain ones, and a strong ETag must say so. When the browser later sends the tag back in `If-None-Match`, `encode` strips its own suffix before the request goes inward, so the file server can still recognize its tag.

And the two halves of this letter meet in one line of `encode`'s `ServeHTTP`: if the hands further in return an error, `encode` disables encoding for this response. The error routes are about to write a fresh answer through the same writer, and a half-started compressed stream would corrupt it.

**The court: the second hearing**

At Manhyia the okyeame carries a petition inward. Suppose the elders cannot grant it: the land in question is not the chief's to give, or the person named has died. No elder walks out to the gate to shout "no" at the petitioner. The refusal travels back up the same path the petition went in, as a *matter* to be reported, carrying its reason: the land belongs to another stool. At the gate the okyeame does not repeat the raw words of the inner chamber. The court has settled forms for answering a petition that cannot be granted, and the okyeame chooses the form that fits the reason, puts it into proper court speech, and delivers it. If no settled form fits, he gives the plainest courteous answer. If something goes wrong even then, he still sends the petitioner away with a clear word rather than silence.

That is `handle_errors` to the letter. The failing hand returns a value carrying its reason (the `HandlerError` with its status). The value climbs back up the chain of hands. The server, standing at the gate, holds a list of settled forms (the error routes), each with a question attached (`{err.status_code} in [404]`), and the first form whose question fits is used, with the reason available to fill in the words. With no forms at all, the bare status goes out. If the form itself fails, both failures are written in the griot's record and the first status goes out anyway. And note what the court does *not* do: when the chief himself sends out a harsh answer, the okyeame carries it faithfully; that is a reply, not a failure of the court. So with a backend's own 500.

Encoding has its court image too. A finished kente strip is long; for the journey to Accra it is folded and wrapped. The weaver does not fold as he weaves; a carrier folds at the door. And the carrier must decide how to wrap before he ties the label on the bundle, but he cannot decide until he has seen how much cloth there is and what kind: a single small strip is handed over as it is. So he waits, looks at the first length of cloth, and only then writes "folded" on the label and sends the bundle. The weaver never learns the cloth travelled folded.

**Where it lives:** the `HandlerError` type and `caddyhttp.Error` are in `modules/caddyhttp/errors.go`. The second hearing, the code that restores the original request, sets the `{http.error.*}` placeholders and runs `errors.routes`, is in `modules/caddyhttp/server.go`. The encoding writer and its deferred header are in `modules/caddyhttp/encode/encode.go`; the Caddyfile defaults (`zstd gzip` when none are named) are in `encode/caddyfile.go`.

**The practitioner's secret:** put `encode` *before* the handlers whose output it should compress, and remember that the directive order does this for you in a site block (Letter 23 put `encode` well above `file_server` and `reverse_proxy`). Inside a `route` block, where nothing is reordered, writing `encode` after `file_server` means `file_server` has already answered by the time `encode` would wrap the writer; the response goes out uncompressed and nothing complains. The second secret: when a `handle_errors` block serves a page with `file_server`, the page keeps the error's status. If you see 200s for missing pages in your logs, you have probably written a `respond` with an explicit 200, or answered from outside the error routes.

**To rebuild it in any language:** handlers must be able to *return* failure as a value distinct from *writing* a response; the server must catch that value at the top, restore the original request, expose the status, message and an occurrence ID to a second, separately configured chain, and fall back to the bare status if there is none or it fails. Any response transformer must wrap the writer, defer the status line until it has seen enough body to decide, and only then fix the headers (encoding, length, `Vary`, validators). A failure in the inner chain must switch the transformer off.

Your turn. The exercise builds the two wrappers of this letter in miniature: a writer that remembers the status and size passing through it, the way Caddy's access logger knows what was sent, and the server's second hearing.

```go-exercise
//! task: Efua wants the shop on dwa to give a second hearing to failed petitions, as Caddy does. Complete `recorder` so it remembers the status (200 when the body is written before any status) and counts body bytes, the way an access log's wrapper does. Then complete `serve`: run the chain; if it returns an error, find the status (a HandlerError's StatusCode, or 500 for a plain error), put it in the request header X-Err-Status, and run the error route; if there is no error route, or the error route itself fails, write the bare status.
//! expect: /cloth/adweneasa -> 200 32B "Adweneasa: my skill is exhausted"
//! expect: /cloth/sika-futuro -> 404 37B "Not on our loom. Try /cloth/adweneasa"
//! expect: /crash -> 500 0B ""
//! hint: errors.As(err, &he) finds a HandlerError inside err; a recorder whose status is still 0 at the first Write is a 200.
package main

import (
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
)

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

// HandlerError carries a status with an error, like caddyhttp.HandlerError.
type HandlerError struct {
	StatusCode int
	Err        error
}

func (e HandlerError) Error() string { return fmt.Sprintf("HTTP %d: %v", e.StatusCode, e.Err) }

// recorder wraps the ResponseWriter and should remember the status
// (200 if the body is written first) and the number of body bytes.
type recorder struct {
	http.ResponseWriter
	status int
	size   int
}

func (rr *recorder) WriteHeader(code int) {
	rr.ResponseWriter.WriteHeader(code)
}

func (rr *recorder) Write(p []byte) (int, error) {
	return rr.ResponseWriter.Write(p)
}

// serve should run the chain and, on error, run errRoute with the status
// in the request header X-Err-Status. If errRoute is nil or fails, write
// the status bare (500 for an error that carries no status).
func serve(w http.ResponseWriter, r *http.Request, chain, errRoute Handler) {
	chain.ServeHTTP(w, r)
}

var loom = map[string]string{"adweneasa": "Adweneasa: my skill is exhausted", "oyokoman": "Oyokoman: the royal cloth"}

var shop = HandlerFunc(func(w http.ResponseWriter, r *http.Request) error {
	if r.URL.Path == "/crash" {
		return errors.New("the shuttle broke")
	}
	name := strings.TrimPrefix(r.URL.Path, "/cloth/")
	body, ok := loom[name]
	if !ok {
		return HandlerError{StatusCode: 404, Err: fmt.Errorf("no cloth %q", name)}
	}
	fmt.Fprint(w, body)
	return nil
})

var errPage = HandlerFunc(func(w http.ResponseWriter, r *http.Request) error {
	if r.Header.Get("X-Err-Status") == "404" {
		w.WriteHeader(404)
		fmt.Fprint(w, "Not on our loom. Try /cloth/adweneasa")
		return nil
	}
	return errors.New("no page for this error")
})

func main() {
	for _, path := range []string{"/cloth/adweneasa", "/cloth/sika-futuro", "/crash"} {
		rec := httptest.NewRecorder()
		w := &recorder{ResponseWriter: rec}
		serve(w, httptest.NewRequest("GET", path, nil), shop, errPage)
		fmt.Printf("%s -> %d %dB %q\n", path, w.status, w.size, rec.Body.String())
	}
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
)

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

// HandlerError carries a status with an error, like caddyhttp.HandlerError.
type HandlerError struct {
	StatusCode int
	Err        error
}

func (e HandlerError) Error() string { return fmt.Sprintf("HTTP %d: %v", e.StatusCode, e.Err) }

// recorder wraps the ResponseWriter and remembers what passed through it.
type recorder struct {
	http.ResponseWriter
	status int
	size   int
}

func (rr *recorder) WriteHeader(code int) {
	if rr.status == 0 {
		rr.status = code
	}
	rr.ResponseWriter.WriteHeader(code)
}

func (rr *recorder) Write(p []byte) (int, error) {
	if rr.status == 0 {
		rr.status = http.StatusOK
	}
	n, err := rr.ResponseWriter.Write(p)
	rr.size += n
	return n, err
}

// serve runs the main chain; if it returns an error, it runs the error
// route with the status in the request header X-Err-Status (our stand-in
// for {http.error.status_code}); with no error route it writes the status bare.
func serve(w http.ResponseWriter, r *http.Request, chain, errRoute Handler) {
	err := chain.ServeHTTP(w, r)
	if err == nil {
		return
	}
	status := http.StatusInternalServerError
	var he HandlerError
	if errors.As(err, &he) {
		status = he.StatusCode
	}
	if errRoute == nil {
		w.WriteHeader(status)
		return
	}
	r.Header.Set("X-Err-Status", fmt.Sprint(status))
	if err2 := errRoute.ServeHTTP(w, r); err2 != nil {
		w.WriteHeader(status)
	}
}

var loom = map[string]string{"adweneasa": "Adweneasa: my skill is exhausted", "oyokoman": "Oyokoman: the royal cloth"}

var shop = HandlerFunc(func(w http.ResponseWriter, r *http.Request) error {
	if r.URL.Path == "/crash" {
		return errors.New("the shuttle broke")
	}
	name := strings.TrimPrefix(r.URL.Path, "/cloth/")
	body, ok := loom[name]
	if !ok {
		return HandlerError{StatusCode: 404, Err: fmt.Errorf("no cloth %q", name)}
	}
	fmt.Fprint(w, body)
	return nil
})

var errPage = HandlerFunc(func(w http.ResponseWriter, r *http.Request) error {
	if r.Header.Get("X-Err-Status") == "404" {
		w.WriteHeader(404)
		fmt.Fprint(w, "Not on our loom. Try /cloth/adweneasa")
		return nil
	}
	return errors.New("no page for this error")
})

func main() {
	for _, path := range []string{"/cloth/adweneasa", "/cloth/sika-futuro", "/crash"} {
		rec := httptest.NewRecorder()
		w := &recorder{ResponseWriter: rec}
		serve(w, httptest.NewRequest("GET", path, nil), shop, errPage)
		fmt.Printf("%s -> %d %dB %q\n", path, w.status, w.size, rec.Body.String())
	}
}
```

Think how little machinery this took. One extra word, `error`, in a method signature, and one interface of three methods that anyone may implement. From those two choices come custom error pages, compression, access logs that know every status and byte count, and a dozen other hands that change the answer without the inner hands knowing. The court found long ago that a petition and its answer should pass through the same gate and the same voice, whatever was decided inside; Go's designers found that the same is true of a function's result and its failure. When two such old truths line up so exactly, I suspect we are not inventing them but finding them.

## Part V: The Spoken Order

### Letter 27: On the Lexer and the Cutting of Words

Dear Reader,

We have spent many letters inside the formal law: the JSON tree, its modules, its routes and handlers. Efua rarely writes that law by hand. She writes a Caddyfile, a few lines of plain speech, and Caddy turns it into law. This part of the book follows that translation from the first byte to the last brace, so that you could write it yourself. And every translation begins in the same humble place: before you can understand a sentence, you must know where its words begin and end.

That job has a name. A *lexer* (or scanner, or tokenizer) reads a stream of characters and cuts it into *tokens*, the smallest pieces that mean anything to the next stage. It does not know what `reverse_proxy` means or whether `lb_policy` belongs inside it. It knows only how to cut. Every compiler you have used has one: the C compiler's first act on your program is to cut `int main(void)` into `int`, `main`, `(`, `void`, `)`. Ken Thompson and Dennis Ritchie's tools at Bell Labs were full of small lexers, and in 2011 Rob Pike gave a well-known talk on writing one in Go, in which each state of the scanner is a function that returns the next state. The Caddyfile's lexer is smaller than any of those, and it is worth learning exactly, rule by rule, because the rules are what you type.

**The input, as bytes**

Here is a small Caddyfile for the shop, chosen to touch every rule:

```caddyfile
# the shop, on dwa
bonwire.example {
	header X-Cloth "Sika \"Futuro\"" # a note
	respond /price `{"cloth":"adweneasa","cedis":2400}`
	respond /about <<TXT
		Akwaaba.
		We weave in Bonwire.
		TXT 200
	redir /old#top /new
}
```

It passes `caddy adapt` and `caddy fmt`. To the lexer it is a sequence of characters, including tabs and newlines, and it must produce this list. I took the list from Caddy's own lexer, run over that exact file:

```text
line  text
   2  bonwire.example
   2  {
   3  header
   3  X-Cloth
   3  Sika "Futuro"
   4  respond
   4  /price
   4  {"cloth":"adweneasa","cedis":2400}
   5  respond
   5  /about
   5  Akwaaba.⏎We weave in Bonwire.
   8  200
   9  redir
   9  /old#top
   9  /new
  10  }
```

Sixteen tokens from ten lines. The first line vanished entirely. The quotes around `Sika "Futuro"` are gone but the inner quotes survive. The JSON inside the backticks came through untouched. Three lines of heredoc became one token with a newline inside it (I have drawn the newline as ⏎), and its indentation is gone. The `#` in `/old#top` did not start a comment. And every token knows its line. Let us see why, rule by rule.

**The token**

In Caddy's source a token is a small struct. Its exported fields are three:

```go
type Token struct {
	File string
	Line int
	Text string
	// ...unexported: which quote enclosed it, the heredoc marker,
	// the import chain and snippet name it came from
}

func Tokenize(input []byte, filename string) ([]Token, error)
```

`Text` is the word. `File` and `Line` say where it came from, so that an error can say `at Caddyfile:3`. The unexported fields record whether the token was quoted, which matters more than you would guess: since Caddy 2.11.6 a quoted `"{"` is an ordinary argument, while a bare `{` opens a block. The lexer remembers the quoting so the parser can tell them apart.

**Rule 1: whitespace separates words, and lines count**

A token is a run of characters that are not whitespace. Spaces, tabs and newlines all end a token, and a run of them is the same as one. A carriage return is ignored entirely, so a Caddyfile written on Windows lexes the same as one written on Linux. A byte-order mark at the very start of the file is discarded.

Newlines do one more thing: they add one to the line counter. This is not a convenience for error messages. **In the Caddyfile, the line is grammar.** A directive's arguments are the tokens that follow it *on the same line*; the next line starts the next directive. When the dispenser (Letter 29) asks for "the next argument", it compares line numbers. So when the lexer counts lines it is producing syntax, not decoration.

There is one way to continue a line. A backslash immediately before a newline joins the next line to this one, and the tokens on the continued line keep the line number where the directive began. I checked this against the real binary: `reverse_proxy localhost:9001 \` followed by `localhost:9002` on the next line gives both upstreams to one `reverse_proxy`. Be warned that `caddy fmt` does not keep the continued line's indentation, so a file that uses it will not be `fmt`-clean; most people write a block instead.

**Rule 2: `#` starts a comment only at the start of a token**

A `#` begins a comment when it is the first character of a token, that is, at the start of a line or after whitespace. The comment runs to the end of the line. A `#` in the middle of a token is an ordinary character. That is why `/old#top` survives, and why URLs with fragments do not need quoting. In the example, `# a note` after the header's value is a comment because it stands after a space.

**Rule 3: double quotes hold spaces, and only `\"` is an escape**

A token that begins with `"` runs until the next unescaped `"`. Inside, spaces and newlines are part of the token (a quoted token may span lines, and the line counter still advances). The quotes themselves are not part of `Text`.

The escape rule is narrower than most languages. Inside double quotes, `\"` becomes `"`. **Every other backslash is kept as it is.** `"a\d"` is the four characters `a\d`, and `"a\\b"` keeps both backslashes. I confirmed both with `caddy adapt`: the header `"a \"b\" c\d"` arrives in the JSON as `a "b" c\d`. This is deliberate. Caddyfile values are full of regular expressions and Windows paths, where backslashes mean something to the *next* reader; the lexer leaves them alone.

A quote only opens a quoted token at the start of a token. `say"hi"` is one bare word containing two quote characters.

**Rule 4: backticks quote with no escapes at all**

A token that begins with a backtick runs to the next backtick, and nothing inside is special: no escapes, no comments, quotes kept. This is the form for JSON bodies and CEL expressions, where double quotes are everywhere:

```caddyfile
bonwire.example {
	@wholesale `{query.wholesale} == "yes"`
	respond @wholesale "Call the cooperative for wholesale prices"
}
```

The cost is that a backtick-quoted token cannot contain a backtick. When you need one, use a heredoc.

**Rule 5: heredocs for long text**

A token beginning with `<<` and followed directly by a newline opens a *heredoc*. The characters after `<<` are the marker. It must be made of ASCII letters, digits, `-` and `_`; `<<<` is an error. Everything after that newline is the body, read as-is, until the marker appears again. Then three things happen:

1. The whitespace in front of the closing marker, on its own line, is taken as the indentation to remove. It is stripped from the front of every body line. A body line that does not begin with exactly that whitespace is an error ("mismatched leading whitespace").
2. The newline before the closing marker is removed, so the body does not end in a newline.
3. Tokens after the closing marker on the same line are further arguments. In our example `TXT 200` closes the heredoc and passes `200` to `respond` as its status, and `200` is recorded on line 8, the closing line.

So the three indented lines

```text
		Akwaaba.
		We weave in Bonwire.
		TXT 200
```

become the body `Akwaaba.⏎We weave in Bonwire.` with status 200. The heredoc token itself is recorded on line 5, where `<<TXT` stood.

If you need a literal `<<` at the start of a word, write `\<<`.

Now the edge case I promised, which I found by testing the real binary and which the documentation does not dwell on. Caddy's lexer, inside a heredoc, watches every character for the marker; it does not wait for a line that contains only the marker. The marker ends the heredoc **wherever it appears**. So this body:

```text
	respond <<END
		The END of the cloth
		END
```

ends at the word `END` in the middle of the first line. The heredoc is cut short, and `of`, `the` and `cloth` become stray arguments; `caddy adapt` rejects the file with "wrong argument count or unexpected line ending after 'cloth'". Choose a marker that cannot appear in your text: `HTML`, `JSON` and `TXT` are common, and for a page that might mention any of them, something like `BONWIRE_END` is safer.

**Rule 0: environment variables come before all of this**

One thing happens before the lexer sees a single character. Caddy replaces every `{$NAME}` and `{$NAME:default}` in the raw text with the variable's value (or the default), and only then lexes the result. Because it happens to the text, a variable may expand to several tokens, to several lines, or to nothing at all. Letter 28 will make much of this; for now remember the order: substitute, then cut.

**The smallest lexer, and Caddy's**

The rules fit in one loop over the characters, with a few boolean flags for "inside quotes", "inside backticks", "inside a heredoc" and "inside a comment". Caddy's `next()` function is exactly that: one `for` loop reading a rune at a time, appending to a slice of runes called `val`, and returning a token when whitespace (or a closing quote, or a completed marker) ends it. In 2.11.9 it matches heredoc markers incrementally, with the prefix table of the Knuth-Morris-Pratt algorithm, and the comment beside that code says why in plain words: comparing the whole tail of the body after every character would cost time in proportion to the body times the marker. Kernighan's line about debugging being twice as hard as writing is the reason to keep a lexer this plain: when a Caddyfile misbehaves, this is the code you will want to read at night.

**Where it lives:** `caddyconfig/caddyfile/lexer.go` in the Caddy repository: the `Token` type, `Tokenize`, the `next()` loop and `finalizeHeredoc`, which strips the indentation.

**The court: cutting the petitioner's words**

At the gate of Manhyia a petitioner speaks in a stream: breaths, pauses, a proverb quoted whole, perhaps a long recitation of a lineage. Before the okyeame can put any of it into court speech he must hear it as words. He knows where a word ends: at a pause. He knows that a proverb quoted from the elders must be carried *whole*, its inner words untouched, even if it has pauses inside it; that is the quoted token. He knows that when the petitioner says "the elders say", and then something with its own marks of quotation inside it, he must keep those marks exactly; that is the backtick, which holds anything. When a lineage is to be recited, petitioner and linguist agree on how the recitation will end, and the okyeame listens until he hears those closing words; everything before them is one recitation, however many breaths it takes. If the agreed closing words happen to be spoken in the middle of the lineage, the recitation ends there, and the rest is heard as stray words. A wise petitioner chooses closing words no lineage contains. An aside to a companion, "this is a note for myself", is not part of the petition, but only if it begins as its own utterance; the same sound inside a name is part of the name. And the okyeame remembers in which breath each word was spoken, because in this court a breath is a sentence: the words of one breath belong to the one request it opened.

The structure is the same in both: a stream, a rule for boundaries, a few kinds of enclosure that suspend the boundaries, and a count of lines that is itself part of the meaning.

**The practitioner's secret:** when a Caddyfile value contains spaces, quotes or braces, pick the enclosure by what is *inside* it. Spaces only: double quotes. Double quotes inside (JSON, CEL): backticks. Backticks inside, or many lines: a heredoc with a marker the text cannot contain. And when `caddy adapt` reports an error at a line that looks innocent, look *upward* for an unclosed quote or heredoc: the lexer will happily swallow many lines into one token, and the first sign of trouble appears far below the cause.

**To rebuild it in any language:** your lexer must cut on whitespace; count lines and attach the starting line to every token, because the parser groups arguments by line; begin a comment only at the start of a token; treat `"` (with `\"` the sole escape) and backtick (no escapes) as enclosures that suspend whitespace; implement heredocs that end at the first appearance of the marker and strip the closing marker's indentation; remember whether each token was quoted, so a quoted `{` is not a brace; and run `{$ENV}` substitution on the raw text before any of it.

Your turn. Write the lexer. The heredoc's indentation stripping is given to you as a helper; everything else is yours. The program lexes the Caddyfile above and must print the same sixteen tokens Caddy's own lexer printed, then catch a heredoc whose body is indented less than its closing marker.

```go-exercise
//! task: Write the Caddyfile lexer for the okyeame. Tokens are separated by whitespace; a newline adds one to the line. `#` starts a comment only at the start of a token and runs to the end of the line. A token starting with `"` runs to the next unescaped `"`: `\"` becomes `"`, any other backslash is kept. A token starting with a backtick runs to the next backtick with no escapes. A word `<<MARKER` followed directly by a newline opens a heredoc that ends where the marker next appears; pass the body to the `heredoc` helper, which strips the closing marker's indentation. Every token records the line on which it began; quoted text and heredocs that span lines still advance the count.
//! expect: 2 "bonwire.example"
//! expect: 2 "{"
//! expect: 3 "header"
//! expect: 3 "X-Cloth"
//! expect: 3 "Sika \"Futuro\""
//! expect: 4 "respond"
//! expect: 4 "/price"
//! expect: 4 "{\"cloth\":\"adweneasa\",\"cedis\":2400}"
//! expect: 5 "respond"
//! expect: 5 "/about"
//! expect: 5 "Akwaaba.\nWe weave in Bonwire."
//! expect: 8 "200"
//! expect: 9 "redir"
//! expect: 9 "/old#top"
//! expect: 9 "/new"
//! expect: 10 "}"
//! expect: error: line 2: mismatched leading whitespace in heredoc <<END
//! hint: Walk a []rune with an index; decide the kind of token from its first character, and remember the line where it started before you read it.
package main

import (
	"fmt"
	"strings"
	"unicode"
)

var _ = unicode.IsSpace

type Token struct {
	File string
	Line int
	Text string
}

func isMarker(s string) bool {
	if s == "" {
		return false
	}
	for _, c := range s {
		if !(c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c >= '0' && c <= '9' || c == '-' || c == '_') {
			return false
		}
	}
	return true
}

// heredoc strips the closing marker's indentation from every line of body;
// line is the line of the <<MARKER token.
func heredoc(body, marker string, line int) (string, error) {
	last := strings.LastIndex(body, "\n")
	pad := body[last+1 : len(body)-len(marker)]
	lines := strings.Split(body[:last+1], "\n")
	var out []string
	for n, l := range lines[:len(lines)-1] {
		if l == "" {
			out = append(out, "")
			continue
		}
		if !strings.HasPrefix(l, pad) {
			return "", fmt.Errorf("line %d: mismatched leading whitespace in heredoc <<%s", line+1+n, marker)
		}
		out = append(out, l[len(pad):])
	}
	return strings.Join(out, "\n"), nil
}

// Tokenize cuts input into tokens. This version splits on whitespace and
// nothing more: it knows no comments, quotes, backticks or heredocs.
func Tokenize(input, file string) ([]Token, error) {
	var toks []Token
	for n, l := range strings.Split(input, "\n") {
		for _, w := range strings.Fields(l) {
			toks = append(toks, Token{File: file, Line: n + 1, Text: w})
		}
	}
	return toks, nil
}

func main() {
	caddyfile := "# the shop, on dwa\n" +
		"bonwire.example {\n" +
		"\theader X-Cloth \"Sika \\\"Futuro\\\"\" # a note\n" +
		"\trespond /price `{\"cloth\":\"adweneasa\",\"cedis\":2400}`\n" +
		"\trespond /about <<TXT\n" +
		"\t\tAkwaaba.\n" +
		"\t\tWe weave in Bonwire.\n" +
		"\t\tTXT 200\n" +
		"\tredir /old#top /new\n" +
		"}\n"
	toks, err := Tokenize(caddyfile, "Caddyfile")
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	for _, t := range toks {
		fmt.Printf("%d %q\n", t.Line, t.Text)
	}
	_, err = Tokenize("respond <<END\n\tcloth\n\t\tEND\n", "Caddyfile")
	fmt.Println("error:", err)
}
```

```go-solution
package main

import (
	"fmt"
	"strings"
	"unicode"
)

type Token struct {
	File string
	Line int
	Text string
}

func isMarker(s string) bool {
	if s == "" {
		return false
	}
	for _, c := range s {
		if !(c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c >= '0' && c <= '9' || c == '-' || c == '_') {
			return false
		}
	}
	return true
}

// heredoc strips the closing marker's indentation from every line of body;
// line is the line of the <<MARKER token.
func heredoc(body, marker string, line int) (string, error) {
	last := strings.LastIndex(body, "\n")
	pad := body[last+1 : len(body)-len(marker)]
	lines := strings.Split(body[:last+1], "\n")
	var out []string
	for n, l := range lines[:len(lines)-1] {
		if l == "" {
			out = append(out, "")
			continue
		}
		if !strings.HasPrefix(l, pad) {
			return "", fmt.Errorf("line %d: mismatched leading whitespace in heredoc <<%s", line+1+n, marker)
		}
		out = append(out, l[len(pad):])
	}
	return strings.Join(out, "\n"), nil
}

func Tokenize(input, file string) ([]Token, error) {
	src := []rune(input)
	var toks []Token
	line := 1
	i := 0
	for i < len(src) {
		ch := src[i]
		if ch == '\n' {
			line++
			i++
			continue
		}
		if unicode.IsSpace(ch) {
			i++
			continue
		}
		if ch == '#' { // a comment: only at the start of a token
			for i < len(src) && src[i] != '\n' {
				i++
			}
			continue
		}
		start := line
		var val []rune
		switch ch {
		case '"':
			i++
			for ; i < len(src) && src[i] != '"'; i++ {
				if src[i] == '\\' && i+1 < len(src) && src[i+1] == '"' {
					i++ // \" is a quote; any other backslash stays
				}
				if src[i] == '\n' {
					line++
				}
				val = append(val, src[i])
			}
			i++ // the closing quote
		case '`':
			i++
			for ; i < len(src) && src[i] != '`'; i++ {
				if src[i] == '\n' {
					line++
				}
				val = append(val, src[i])
			}
			i++
		default:
			for i < len(src) && !unicode.IsSpace(src[i]) {
				val = append(val, src[i])
				i++
			}
			word := string(val)
			if strings.HasPrefix(word, "<<") && i < len(src) && src[i] == '\n' {
				marker := word[2:]
				if strings.HasPrefix(marker, "<") || !isMarker(marker) {
					return nil, fmt.Errorf("line %d: bad heredoc marker %q", line, marker)
				}
				i++ // the newline after <<MARKER
				line++
				var body []rune
				for i < len(src) && !strings.HasSuffix(string(body), marker) {
					if src[i] == '\n' {
						line++
					}
					body = append(body, src[i])
					i++
				}
				if !strings.HasSuffix(string(body), marker) {
					return nil, fmt.Errorf("line %d: incomplete heredoc <<%s", start, marker)
				}
				text, err := heredoc(string(body), marker, start)
				if err != nil {
					return nil, err
				}
				val = []rune(text)
			}
		}
		toks = append(toks, Token{File: file, Line: start, Text: string(val)})
	}
	return toks, nil
}

func main() {
	caddyfile := "# the shop, on dwa\n" +
		"bonwire.example {\n" +
		"\theader X-Cloth \"Sika \\\"Futuro\\\"\" # a note\n" +
		"\trespond /price `{\"cloth\":\"adweneasa\",\"cedis\":2400}`\n" +
		"\trespond /about <<TXT\n" +
		"\t\tAkwaaba.\n" +
		"\t\tWe weave in Bonwire.\n" +
		"\t\tTXT 200\n" +
		"\tredir /old#top /new\n" +
		"}\n"
	toks, err := Tokenize(caddyfile, "Caddyfile")
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	for _, t := range toks {
		fmt.Printf("%d %q\n", t.Line, t.Text)
	}
	_, err = Tokenize("respond <<END\n\tcloth\n\t\tEND\n", "Caddyfile")
	fmt.Println("error:", err)
}
```

Consider what you have built: perhaps eighty lines that decide, for every Caddyfile anyone will ever write, where each word begins and ends. Everything Efua will later see work (a certificate obtained, an order relayed to the API, a weaver's domain served) passes first through this loop, one character at a time. The petitioner's breath, the proverb kept whole, the recitation that ends at its agreed words: people solved the problem of hearing speech exactly long before anyone wrote a scanner, and the scanner, written plainly, turns out to be the same solution.

### Letter 28: On Snippets and the Borrowed Proverb

Dear Reader,

The lexer of the last letter gave us a flat list of words with line numbers. Before anyone asks what those words *mean*, the Caddyfile parser does a second, purely mechanical job: it rearranges the list. It lifts out the global options, finds the site blocks, removes snippet definitions and splices their words in wherever they are imported, reads other files in, fills in arguments. Only after all this cutting and pasting does the adapter of Letter 30 see the result. Today we study that cutting and pasting, because it is where repetition goes to die, and because it is the place where most people first meet the difference between *when Caddy reads your file* and *when Caddy answers a request*. That difference is the most important idea in this letter.

**The shape of a Caddyfile**

A Caddyfile has a fixed outline:

```text
{                          <- global options block: optional, and if present, FIRST
	email efua@bonwire.example
}

(shop-defaults) {          <- a snippet: a named piece of text, defined once
	encode
}

bonwire.example {          <- site blocks: addresses, then directives in braces
	import shop-defaults
	file_server
}
```

The global options block has no address in front of it. It must come first, because the parser decides "this is global configuration" by its position: a block with no keys anywhere else is an error ("server block without any key is global configuration, and if used, it must be first"). Global options set things that belong to the whole process rather than one site: `email` for the ACME account, `admin` for the admin address, `order` to place a plugin's directive, `servers` for listener tuning, `on_demand_tls`, `storage`, `local_certs` and the rest, all listed under "Global options" in Caddy's documentation.

Then come site blocks. Each begins with one or more addresses, separated by spaces or commas, and a brace. If the Caddyfile has only one site, the braces may be left out entirely; that is why the one-line `localhost` plus `respond "hello"` examples work. With two sites or more, braces are required.

**Snippets**

A snippet is a site block whose "address" is a name in parentheses. It defines nothing on its own. It is a piece of text with a name, waiting to be pasted. Here is the Bonwire configuration with the shop's habits pulled into a snippet, and the API's upstreams into another:

```caddyfile
{
	email {$BONWIRE_EMAIL:efua@bonwire.example}
}

(shop-defaults) {
	encode
	header Cache-Control "public, max-age={args[0]}"
}

(upstreams) {
	reverse_proxy {args[:]}
}

bonwire.example {
	import shop-defaults 3600
	root * /srv/bonwire/site
	file_server
}

api.bonwire.example {
	import upstreams localhost:9001 localhost:9002
}
```

`import shop-defaults 3600` is replaced, token for token, by the snippet's contents, with every `{args[0]}` replaced by `3600`. `import upstreams localhost:9001 localhost:9002` uses the variadic form: a token that is exactly `{args[:]}` becomes one token per argument, so the `reverse_proxy` line receives both upstreams. Ranges such as `{args[1:]}` take a slice of the arguments. When I adapted this file, the shop's subroute came out with `vars` (that is `root`), then `headers` with `public, max-age=3600`, then `encode`, then `file_server`. Look at that order: the header line came out *above* `encode`, although in the snippet it was written below. The imported directives were pasted in first and then sorted with everything else by the directive order of Letter 23. A snippet is text, not a sealed unit; once pasted, its lines are lines like any others.

Four rules about snippets, each of which I confirmed against the real binary:

1. **Define before use.** The parser collects snippets as it reads, top to bottom. Import a snippet defined further down the file and Caddy will look for a *file* of that name instead: `File to import not found: later, at late.Caddyfile:2`.
2. **Snippets may import snippets, but not in a circle.** Caddy keeps a graph of what imports what, and a cycle is refused: `a cycle of imports exists between cyc.Caddyfile:b and cyc.Caddyfile:a`.
3. **`import` works almost anywhere** a line can start: at the top level, inside a site block, inside a directive's block. It cannot be an argument of another directive.
4. **Snippets can receive a block.** Since 2.9, an `import` line may carry a braced block of its own, which the snippet refers to as `{block}`. The feature is marked experimental; use it knowing it may change.

**Importing files**

If the name after `import` is not a snippet, it is a file path, or a glob pattern:

```caddyfile
{
	email efua@bonwire.example
}

(shop-defaults) {
	encode
	header Cache-Control "public, max-age={args[0]}"
}

import sites/*.caddyfile
```

A relative path is resolved against the directory of the file that contains the `import`, not against wherever you happened to run `caddy`. A glob may hold only one wildcard. When the pattern's last part begins with `*`, files whose names begin with a dot are skipped, so an editor's hidden swap file does not become configuration. A plain path that matches nothing is an error; a glob that matches nothing is only a warning, so a fresh server with an empty `sites/` directory still starts. And snippets defined in the main file are visible inside the imported files: I put `bonwire.example { import shop-defaults 3600 ... }` in `sites/shop.caddyfile`, and it adapted with the snippet applied.

This is how Efua will run the weavers' sites when there are many of them: one main Caddyfile with the global options and the shared snippets, and a directory with one small file per site.

**Two kinds of variable, two kinds of time**

Now the idea I promised. The Caddyfile has two ways to read an environment variable, and they are not two spellings of one thing. They happen at different times.

`{$NAME}` is replaced **when the Caddyfile is read**, before lexing, as Letter 27 said: Caddy scans the raw text, replaces `{$NAME}` with the variable's value, and lexes the result. `{$NAME:default}` gives a default for an unset variable. Because the replacement is textual, the value can be anything, even several tokens or several lines, and it can appear anywhere, even in a site address or a directive name.

`{env.NAME}` is a **runtime placeholder**. The adapter leaves it in the JSON untouched, and the replacer of Letter 22 fills it in when a handler uses it, for each request. It works only in fields that accept placeholders, and it has no default syntax.

Here is the difference on the real binary. This file:

```caddyfile
:18081 {
	respond "parse time: {$LOOM_COUNT:14} / run time: {env.LOOM_COUNT}"
}
```

adapted with `LOOM_COUNT=12` in the environment gives the body

```text
parse time: 12 / run time: {env.LOOM_COUNT}
```

and adapted with no `LOOM_COUNT` gives `parse time: 14 / run time: {env.LOOM_COUNT}`. The first half was decided on the desk where the Caddyfile was adapted; it is frozen into the JSON. The second half is still a question, to be asked of whatever environment the running Caddy has when a petition arrives.

This matters more than it looks. If you adapt a Caddyfile on your laptop and send the JSON to dwa's admin API, every `{$...}` was answered by *your laptop's* environment. If Caddy runs under systemd, its environment is the one in the unit file, not your shell's: a `{$BONWIRE_EMAIL}` that works when you type `caddy run` may be empty under `systemctl start caddy`. And `{env.SECRET}` in a `respond` body will show the secret to anyone who asks, at runtime, while `{$SECRET}` would have written it into the autosaved JSON on disk. Neither is a place for secrets you do not mean to publish.

**What the parser does, step by step**

Here is the whole job of the parse stage, in order, for one file:

```text
raw bytes
   |  replace {$NAME} and {$NAME:default}               (text level)
   v
tokens                                                  (Letter 27)
   |  read the first block; no keys? -> global options
   |  for each following block:
   |     "(name)" ->  record a snippet; emit nothing
   |     "&(name)" -> record a named route (experimental, used with invoke)
   |     otherwise -> a site block: addresses, then its segments
   |  inside any block, at the start of a line:
   |     "import X args..." -> X a snippet?  splice its tokens
   |                          else glob files, lex each, splice
   |                          fill {args[N]}, expand {args[:]} and {block}
   |                          record the edge in the import graph; refuse cycles
   v
server blocks: [ {keys: [bonwire.example], segments: [[root * ...], [file_server], ...]}, ... ]
```

Each *segment* is one directive and its tokens, including any block. The result is still only words, grouped. No module has been chosen, no JSON written. That is the adapter's work.

The splicing has one detail that pleases me. Imported tokens remember where they came from: each carries its own file and line, plus an "import chain" naming the import line that brought it in. So an error in a snippet is reported at the snippet's line, with the chain attached, and you can find both the faulty line and the place that pasted it.

**Where it lives:** the lexer and parser are in `caddyconfig/caddyfile/` in the Caddy repository (the lexer in `lexer.go`, the parser beside it in `parse.go`, the arguments replacement in `importargs.go`). The structural rules of this letter are described on the documentation's Caddyfile concepts page.

**The court: the borrowed proverb**

In Akan speech the most respected way to say a thing is often to borrow it. The okyeame does not compose a fresh sentence for every occasion; he reaches for a proverb the whole court knows, and fits it to the matter at hand. "Tikoro nko agyina": one head does not go into council. One proverb, said once in the court's memory, used a hundred times, each time with the names of the people in the present dispute. That is a snippet with arguments: the words fixed once, the slots filled at the moment of use. And because a proverb is spoken *into* the present speech, it becomes part of that speech; the court hears it in the order of the whole address, not as a sealed parcel. So with the imported directives, sorted among the rest.

Some proverbs refer to others, and an okyeame who answered "as the proverb says" with a proverb that itself said "as the first proverb says" would be going round the courtyard forever; the court would stop him. A proverb nobody has yet spoken in this court cannot be borrowed; the okyeame would go looking for it in the written records instead, and find nothing.

The two kinds of variable are two kinds of knowledge. Before the durbar opens, certain things are settled and announced: who sits on the stool, which elders are present. Those are spoken into the proceedings once, at the start, and never asked again; if they were wrong, they stay wrong until the next durbar. That is `{$NAME}`. Other things must be asked at the moment of each petition: what time is it, who is at the gate. The okyeame asks them fresh each time. That is `{env.NAME}`, and every runtime placeholder.

**The practitioner's secret:** when a Caddyfile behaves differently under systemd than in your terminal, run `caddy adapt --config /etc/caddy/Caddyfile --pretty` *as the service would*, in its environment, and read the JSON. Every `{$...}` has been answered there, in plain sight. An empty string where you expected a value means the service never saw the variable. (The packaged systemd unit runs `caddy run --environ`, which prints the environment as the Caddy process sees it before starting, so it lands in the journal; remember that this includes every secret in it.)

**To rebuild it in any language:** substitute `{$NAME[:default]}` in the raw text before lexing; treat a first block without keys as global options; record `(name)` blocks as token lists in file order, so use before definition fails; replace `import` lines by splicing tokens, from snippets first and files second, with arguments filled in per token and `{args[:]}` expanded into several tokens; track an import graph and refuse cycles; keep each token's own file and line and add the import chain, so errors point to both places. Leave `{env.NAME}` and every other placeholder alone: they belong to runtime.

Your turn. You will write the two parse-time steps that make Efua's snippet file work: environment substitution on the raw text, and snippet expansion on the tokens. A whitespace lexer and the argument filler are given, so the task is the splicing itself.

```go-exercise
//! task: Efua keeps the shop's habits in snippets. Write the two parse-time steps that make them work. `expandEnv` replaces `{$NAME}` and `{$NAME:default}` in the raw text before lexing (the variable if set, else the default, else nothing). `expand` walks the tokens: it removes each snippet definition `(name) { ... }`, remembering its inner tokens, and replaces each `import name args...` line with those tokens, filling `{args[N]}` inside any token and turning a token that is exactly `{args[:]}` into one token per argument. An import of an unknown name fails as Caddy does.
//! expect: {
//! expect: email efua@bonwire.example
//! expect: }
//! expect: bonwire.example {
//! expect: encode
//! expect: header Cache-Control public,max-age=3600
//! expect: file_server
//! expect: }
//! expect: api.bonwire.example {
//! expect: reverse_proxy localhost:9001 localhost:9002
//! expect: }
//! expect: error: File to import not found: websocket, at Caddyfile:2
//! hint: A snippet definition is a token "(name)" followed by "{"; count braces to find its end. The import's arguments are the tokens on the import's own line.
package main

import (
	"fmt"
	"strconv"
	"strings"
)

type Token struct {
	File string
	Line int
	Text string
}

// expandEnv should replace {$NAME} and {$NAME:default} in the raw text,
// before lexing: the value if NAME is set, else the default, else nothing.
func expandEnv(text string, env map[string]string) string {
	return text
}

// lex is a whitespace-only lexer: enough for this exercise.
func lex(text, file string) []Token {
	var toks []Token
	for n, l := range strings.Split(text, "\n") {
		for _, w := range strings.Fields(l) {
			toks = append(toks, Token{file, n + 1, w})
		}
	}
	return toks
}

// replaceArgs fills {args[N]} inside a token's text.
func replaceArgs(text string, args []string) string {
	for i, a := range args {
		text = strings.ReplaceAll(text, "{args["+strconv.Itoa(i)+"]}", a)
	}
	return text
}

// expand should remove snippet definitions "(name) { ... }" and replace each
// "import name args..." line with the snippet's tokens: {args[N]} filled in,
// {args[:]} standing alone becoming one token per argument. An unknown name
// is the error "File to import not found: NAME, at FILE:LINE".
func expand(toks []Token) ([]Token, error) {
	return toks, nil
}

func show(toks []Token) {
	var line []string
	for i, t := range toks {
		if i > 0 && t.Line != toks[i-1].Line {
			fmt.Println(strings.Join(line, " "))
			line = nil
		}
		line = append(line, t.Text)
	}
	if len(line) > 0 {
		fmt.Println(strings.Join(line, " "))
	}
}

func main() {
	caddyfile := `{
	email {$BONWIRE_EMAIL:efua@bonwire.example}
}
(shop-defaults) {
	encode
	header Cache-Control public,max-age={args[0]}
}
(upstreams) {
	reverse_proxy {args[:]}
}
bonwire.example {
	import shop-defaults {$SHOP_TTL:600}
	file_server
}
api.bonwire.example {
	import upstreams localhost:9001 localhost:9002
}`
	env := map[string]string{"SHOP_TTL": "3600"}
	toks, err := expand(lex(expandEnv(caddyfile, env), "Caddyfile"))
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	show(toks)
	_, err = expand(lex("relay.bonwire.example {\n\timport websocket\n}", "Caddyfile"))
	fmt.Println("error:", err)
}
```

```go-solution
package main

import (
	"fmt"
	"strconv"
	"strings"
)

type Token struct {
	File string
	Line int
	Text string
}

// expandEnv replaces {$NAME} and {$NAME:default} in the raw text, before lexing.
func expandEnv(text string, env map[string]string) string {
	var b strings.Builder
	for {
		i := strings.Index(text, "{$")
		if i < 0 {
			break
		}
		j := strings.Index(text[i:], "}")
		if j < 0 {
			break
		}
		name, def, hasDef := strings.Cut(text[i+2:i+j], ":")
		val, ok := env[name]
		if !ok && hasDef {
			val = def
		}
		b.WriteString(text[:i])
		b.WriteString(val)
		text = text[i+j+1:]
	}
	b.WriteString(text)
	return b.String()
}

// lex is a whitespace-only lexer: enough for this exercise.
func lex(text, file string) []Token {
	var toks []Token
	for n, l := range strings.Split(text, "\n") {
		for _, w := range strings.Fields(l) {
			toks = append(toks, Token{file, n + 1, w})
		}
	}
	return toks
}

// replaceArgs fills {args[N]} inside a token's text.
func replaceArgs(text string, args []string) string {
	for i, a := range args {
		text = strings.ReplaceAll(text, "{args["+strconv.Itoa(i)+"]}", a)
	}
	return text
}

// expand removes snippet definitions and replaces each import with the
// snippet's tokens, arguments filled in.
func expand(toks []Token) ([]Token, error) {
	snippets := map[string][]Token{}
	var out []Token
	for i := 0; i < len(toks); i++ {
		t := toks[i]
		if strings.HasPrefix(t.Text, "(") && strings.HasSuffix(t.Text, ")") && i+1 < len(toks) && toks[i+1].Text == "{" {
			name := t.Text[1 : len(t.Text)-1]
			depth, j := 1, i+2
			var body []Token
			for ; j < len(toks); j++ {
				switch toks[j].Text {
				case "{":
					depth++
				case "}":
					depth--
				}
				if depth == 0 {
					break
				}
				body = append(body, toks[j])
			}
			snippets[name] = body
			i = j
			continue
		}
		if t.Text == "import" && i+1 < len(toks) {
			name := toks[i+1].Text
			var args []string
			j := i + 2
			for ; j < len(toks) && toks[j].Line == t.Line; j++ {
				args = append(args, toks[j].Text)
			}
			body, ok := snippets[name]
			if !ok {
				return nil, fmt.Errorf("File to import not found: %s, at %s:%d", name, t.File, t.Line)
			}
			for _, s := range body {
				if s.Text == "{args[:]}" {
					for _, a := range args {
						out = append(out, Token{s.File, s.Line, a})
					}
					continue
				}
				out = append(out, Token{s.File, s.Line, replaceArgs(s.Text, args)})
			}
			i = j - 1
			continue
		}
		out = append(out, t)
	}
	return out, nil
}

func show(toks []Token) {
	var line []string
	for i, t := range toks {
		if i > 0 && t.Line != toks[i-1].Line {
			fmt.Println(strings.Join(line, " "))
			line = nil
		}
		line = append(line, t.Text)
	}
	if len(line) > 0 {
		fmt.Println(strings.Join(line, " "))
	}
}

func main() {
	caddyfile := `{
	email {$BONWIRE_EMAIL:efua@bonwire.example}
}
(shop-defaults) {
	encode
	header Cache-Control public,max-age={args[0]}
}
(upstreams) {
	reverse_proxy {args[:]}
}
bonwire.example {
	import shop-defaults {$SHOP_TTL:600}
	file_server
}
api.bonwire.example {
	import upstreams localhost:9001 localhost:9002
}`
	env := map[string]string{"SHOP_TTL": "3600"}
	toks, err := expand(lex(expandEnv(caddyfile, env), "Caddyfile"))
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	show(toks)
	_, err = expand(lex("relay.bonwire.example {\n\timport websocket\n}", "Caddyfile"))
	fmt.Println("error:", err)
}
```

There is a lesson in how small this is. The Caddyfile has no functions, no loops, no conditionals, and it does not need them: reuse comes from pasting words, and the pasting is done before the meaning is considered, so it can never surprise the meaning. The court found the same economy in its proverbs, a few hundred sentences that, borrowed and filled with the names of the day, can say almost anything that needs to be said. Speech that is reused well grows wiser with use; it does not grow longer.

### Letter 29: On the Dispenser and the Reading of Arguments

Dear Reader,

After the lexer and the parser of the last two letters, Efua's Caddyfile has become a list of site blocks, and each site block a list of *segments*: one segment per directive, holding that directive's tokens and the tokens of its block. The segment for her API looks like this:

```text
line 2   reverse_proxy  localhost:9001  {
line 3   to             localhost:9002
line 4   lb_policy      round_robin
line 5   health_uri     /healthz
line 6   }
```

Now someone has to understand it. Who? Not the parser. The parser does not know that `lb_policy` takes one argument and `to` takes many, or that `health_uri` must begin with a slash. Only the `reverse_proxy` module knows the words of its own office. So Caddy does something that compiler writers will recognize at once: instead of writing one grammar for the whole language, it gives each directive a *cursor* over its own tokens and lets the directive read them as it pleases. That cursor is the `Dispenser`, and how it moves is the subject of this letter.

**No grammar file, only a cursor**

There is a long tradition of describing languages with a grammar file and generating the parser from it; Stephen Johnson's yacc came out of Bell Labs in the 1970s for exactly that purpose. There is an equally long tradition, which Kernighan and Pike favour in their books, of writing the parser by hand: one function per construct, reading tokens and deciding. The Caddyfile takes the second road to its end. There is no grammar for the whole file. There is a tiny structural grammar (blocks, lines, braces), and then every directive is a little hand-written parser that receives a dispenser and pulls tokens.

The contract is one method:

```go
type Unmarshaler interface {
	UnmarshalCaddyfile(d *Dispenser) error
}
```

Any module that implements it can be configured from a Caddyfile. Law II in its purest form: the bigger the interface, the weaker the abstraction, and this one has a single method that takes a cursor and returns an error.

**How the cursor moves**

The dispenser holds the tokens, a cursor (starting *before* the first token), and a nesting count. Its methods fall into three families. These are the real names from `caddyconfig/caddyfile/dispenser.go`:

```text
movement   Next()  Prev()  NextArg()  NextLine()  NextBlock(initialNesting)  Nesting()
values     Val()  ValRaw()  ScalarVal()  Line()  File()  Token()
           Args(&a, &b)  AllArgs(...)  RemainingArgs()  CountRemainingArgs()
           NextSegment()  NewFromNextSegment()  Reset()
errors     ArgErr()  SyntaxErr(expected)  EOFErr()  Err(msg)  Errf(format, ...)  WrapErr(err)
```

Three of them carry almost all the weight, and each is defined by the line numbers the lexer worked so hard to keep.

`Next()` moves to the next token, wherever it is. It is used once at the start, to step onto the directive's own name.

`NextArg()` moves to the next token **only if it is on the same line**, and refuses to step onto an opening `{`: a block is not an argument. When it returns false the cursor has not moved. This is how a directive reads "the rest of my line".

`NextBlock(n)` is the clever one. Called on a line that ends with `{`, it steps inside the block and onto the first token of the first line; called again, it moves to the first token of the next line; when it reaches the matching `}`, it returns false. The argument `n` is the nesting level the block started at, so the loop knows which closing brace is its own even if subdirectives open blocks of their own. The idiom is always the same:

```go
for d.NextBlock(0) {
	switch d.Val() {
	case "lb_policy":
		// ...
	}
}
```

Here is the cursor walking over Efua's segment, step by step:

```text
call                      cursor on          returns
d.Next()                  reverse_proxy      true      (step onto the name)
d.RemainingArgs()         localhost:9001     [localhost:9001]  (stops before "{")
d.NextBlock(0)            to                 true      (consumed "{", nesting 1)
  d.RemainingArgs()       localhost:9002     [localhost:9002]
d.NextBlock(0)            lb_policy          true
  d.NextArg()             round_robin        true
d.NextBlock(0)            health_uri         true
  d.NextArg()             /healthz           true
d.NextBlock(0)            }                  false     (nesting back to 0)
```

Notice what `NextBlock` does *not* do: it does not skip to the next line. It moves to the next *token*. If a subdirective leaves one of its arguments unread, the next call to `NextBlock` lands on that argument and offers it to the `switch` as though it were a subdirective. Hold on to that; it is this letter's practitioner's secret.

**The real `reverse_proxy` reads its block**

Here is the start of the real `UnmarshalCaddyfile` for `reverse_proxy`, from Caddy 2.11.9, trimmed to the cases we need:

```go
d.Next() // consume the directive name
for _, up := range d.RemainingArgs() {
	err := appendUpstream(up)
	if err != nil {
		return fmt.Errorf("parsing upstream '%s': %w", up, err)
	}
}

for d.NextBlock(0) {
	switch d.Val() {
	case "to":
		args := d.RemainingArgs()
		if len(args) == 0 {
			return d.ArgErr()
		}
		// ...append each upstream...

	case "lb_policy":
		if !d.NextArg() {
			return d.ArgErr()
		}
		if h.LoadBalancing != nil && h.LoadBalancing.SelectionPolicyRaw != nil {
			return d.Err("load balancing selection policy already specified")
		}
		name := d.Val()
		modID := "http.reverse_proxy.selection_policies." + name
		unm, err := caddyfile.UnmarshalModule(d, modID)
		// ...
	}
}
```

It is ordinary Go: a loop, a switch, an early return on every mistake. Kernighan would recognize it. And look at `lb_policy`. The directive reads the policy's *name*, builds the module ID `http.reverse_proxy.selection_policies.round_robin`, and then hands the dispenser itself to `caddyfile.UnmarshalModule`, which creates that module and calls *its* `UnmarshalCaddyfile`. The `round_robin` module reads whatever arguments belong to it. `reverse_proxy` does not need to know that the `cookie` policy takes a cookie name and a secret, or that `weighted_round_robin` takes a list of weights. Each office parses its own words. This is the module system of Part II reaching down into the syntax: a Caddyfile is parsed by the same tree of modules that will later run it.

**Errors that point at the line**

When something is wrong, the directive returns an error made by the dispenser, and the dispenser adds the place. `ArgErr()` produces the message you have probably already seen:

```text
wrong argument count or unexpected line ending after 'lb_policy', at Caddyfile:3
```

`Errf` formats any message and appends `, at FILE:LINE`; if the token came through an `import`, it appends the import chain too, so a mistake inside a snippet names both the snippet's line and the line that imported it. I typed both of these mistakes into real files and these are the real messages, wrapped by the adapter with the directive's name:

```text
parsing caddyfile tokens for 'reverse_proxy': wrong argument count or unexpected line ending after 'lb_policy', at Caddyfile.bad:3
parsing caddyfile tokens for 'reverse_proxy': unrecognized subdirective lb_polcy, at Caddyfile.bad2:3
```

Rob Pike's proverb "Errors are values" is visible here in a small way. The error is built at the moment the parser knows *what* is wrong and *where* (the dispenser's current token carries the file and line), and then it is only returned, upward, unchanged, until the command line prints it.

**From directive to handler: the Helper**

How does a directive's parser get called at all? A module registers its Caddyfile name in `init()`. For an HTTP handler the usual call is

```go
httpcaddyfile.RegisterHandlerDirective("visitor_ip", parseCaddyfile)
```

with a function of type `func(h httpcaddyfile.Helper) (caddyhttp.MiddlewareHandler, error)`. `Helper` embeds the `*caddyfile.Dispenser`, so `h.Next()` and `h.NextArg()` work on it directly, and adds what a directive needs to know about its surroundings: the global options, the named matchers of the site, a warnings list. `RegisterHandlerDirective` also deals with the optional matcher token for you: if the token after the directive's name is `*`, a path beginning with `/`, or an `@name`, it is taken as the matcher, removed, and the remaining tokens are what your parser sees. The documentation's example plugin, which we will build in Letter 48, reads its one argument in three lines:

```go
d.Next() // consume directive name
if !d.NextArg() {
	return d.ArgErr()
}
m.Output = d.Val()
```

**Three mistakes, and which of them the dispenser can see**

The dispenser reads exactly what the lexer gave it and nothing more, so it is worth knowing which mistakes it can catch and which it cannot. I tried three on the real binary, each one I have seen in somebody's Caddyfile.

The first is a brace on its own line, the habit of programmers who write C with the opening brace below the `if`:

```text
api.bonwire.example {
	reverse_proxy localhost:9001
	{
		lb_policy round_robin
	}
}
```

The adapter refused it before any directive saw a token: `Unexpected '{' on a new line; did you mean to place the '{' on the previous line?, at Caddyfile.brace:3`. A `{` belongs to the line it ends. On a line of its own it has no directive to open, and the parser knows it.

The second is an argument pushed onto the next line: `health_uri` alone, and `/healthz` on the line below. `NextArg` looks for the argument on the same line, finds the line ended, and the subdirective answers `wrong argument count or unexpected line ending after 'health_uri', at Caddyfile.split:3`. Again the dispenser could see the mistake, because it had a rule (same line) and the input broke it.

The third is the dangerous one. Efua wanted only the order paths proxied, and wrote the matcher at the end of the line:

```caddyfile
api.bonwire.example {
	reverse_proxy localhost:9001 /orders/*
}
```

No error. `caddy validate` said `Valid configuration`. And `caddy adapt` showed what had happened: the upstreams were `localhost:9001` and `orders/*:80`. The matcher token is recognized only where `RegisterHandlerDirective` looks for it, immediately after the directive's name. Anywhere else `/orders/*` is an ordinary argument, and `reverse_proxy` reads every argument on its first line as an upstream address, and made what it could of this one, port included. The dispenser did its work perfectly. It handed the directive its tokens in order, and the directive had no rule that this token broke. A parser can refuse only what its grammar forbids, and "a word you meant as something else" is forbidden by no grammar.

The fix is the order the documentation gives, `reverse_proxy /orders/* localhost:9001`, which adapts to a route with the matcher `{"path":["/orders/*"]}` and one upstream. The lesson is wider. `caddy validate` tells you that every directive could read its words, not that the words mean what you meant. After any change, read the adapted JSON of the part you changed. It takes a minute, and it shows you the server's understanding rather than your own.

**Where it lives:** the dispenser is `caddyconfig/caddyfile/dispenser.go`; the `Unmarshaler` interface is in `caddyconfig/caddyfile/adapter.go`; `RegisterDirective`, `RegisterHandlerDirective` and the `Helper` type are in `caddyconfig/httpcaddyfile/directives.go`. Every standard module's own `UnmarshalCaddyfile` lives next to the module; the `reverse_proxy` one above is in `modules/caddyhttp/reverseproxy/caddyfile.go`.

**The court: the matter handed to each office**

When a long petition reaches the inner court, it is not read aloud in one piece to everyone. The okyeame divides it. The part about land goes to the elder who keeps the stool lands; the part about a marriage goes to the one who knows the lineages. Each elder receives only his portion, and reads it according to the customs of his office: the land elder knows that a boundary is named by two trees and a stream, the lineage elder that a claim names a mother and her mother. Neither needs to know the other's customs. If the land elder finds that a boundary names only one tree, he does not send the whole petition back with a vague complaint; he says, "in the third sentence, the boundary is incomplete." And if an elder hands part of his portion on to a junior office (the land elder giving the question of the stream to the one who keeps the rivers), the junior reads that part by *his* customs.

The dispenser is that division of the petition. The segment is the portion handed to one office. `NextArg` is the office reading the rest of one sentence; `NextBlock` is reading the sub-matters one by one; the nesting count keeps the elder from reading past the end of his portion into someone else's. `ArgErr` is "in the third sentence, something is missing." And `UnmarshalModule` is the land elder passing the river question to the river office, which reads it by its own customs. Structure first, then each office with its own small grammar: courts and parsers both arrived at it because no single person can hold every custom.

**The practitioner's secret:** when Caddy tells you "unrecognized subdirective" and names a word that is not a subdirective at all, look at the line before. It almost always means some subdirective took fewer arguments than you gave it, and `NextBlock` offered your extra word to the `switch`. I wrote `health_uri /healthz extra` into a real file and Caddy answered `unrecognized subdirective extra, at rp2.Caddyfile:3`. The same mistake on `lb_policy round_robin extra` produced instead "wrong argument count ... after 'extra'", because the `round_robin` module reads its own arguments and noticed one too many. If you write a plugin, finish every subdirective by checking that nothing is left on the line (`if d.NextArg() { return d.ArgErr() }`), and your users will get the second, kinder message.

**To rebuild it in any language:** give each directive a cursor over its own tokens with three moves (next token; next token on the same line, never a block opener; next line inside the block opened on this line, tracking nesting) and an error constructor that attaches the current token's file, line and import chain. Let directives hand the same cursor to sub-modules by ID. Keep the structural grammar (blocks, lines, braces) in one place and every directive's grammar in its module.

Your turn. You will build the dispenser's two hard moves and then write `reverse_proxy`'s reader with them. Four petitions go through it: Efua's full block, the relay's one-liner, and two mistakes, which must produce Caddy's own messages.

```go-exercise
//! task: Give the okyeame a dispenser, the cursor Caddy hands to every directive. Write `NextArg` (the next token, but only on the same line, and never a "{"), `NextBlock` (step through the first token of each line in the block opened on the current line, keeping count of nesting, false at the closing brace), and then `UnmarshalCaddyfile` for Efua's `reverse_proxy`: upstreams from the directive's own line, then `to`, `lb_policy` and `health_uri` from its block, with Caddy's own error messages.
//! expect: upstreams=[localhost:9001 localhost:9002] lb_policy="round_robin" health_uri="/healthz"
//! expect: upstreams=[localhost:7447] lb_policy="" health_uri=""
//! expect: error: wrong argument count or unexpected line ending after 'lb_policy', at Caddyfile:3
//! expect: error: unrecognized subdirective lb_polcy, at Caddyfile:2
//! hint: nextOnSameLine is already written; NextArg is nextOnSameLine plus a step back when the token is "{". In UnmarshalCaddyfile, d.RemainingArgs() after d.Next() gives the upstreams.
package main

import (
	"fmt"
	"strings"
)

type Token struct {
	File string
	Line int
	Text string
}

func lex(text string) []Token {
	var toks []Token
	for n, l := range strings.Split(text, "\n") {
		for _, w := range strings.Fields(l) {
			toks = append(toks, Token{"Caddyfile", n + 1, w})
		}
	}
	return toks
}

type Dispenser struct {
	tokens  []Token
	cursor  int
	nesting int
}

func NewDispenser(toks []Token) *Dispenser { return &Dispenser{tokens: toks, cursor: -1} }

func (d *Dispenser) Next() bool {
	if d.cursor < len(d.tokens)-1 {
		d.cursor++
		return true
	}
	return false
}

func (d *Dispenser) Val() string { return d.tokens[d.cursor].Text }

func (d *Dispenser) Errf(format string, args ...any) error {
	t := d.tokens[d.cursor]
	return fmt.Errorf("%s, at %s:%d", fmt.Sprintf(format, args...), t.File, t.Line)
}

func (d *Dispenser) ArgErr() error {
	return d.Errf("wrong argument count or unexpected line ending after '%s'", d.Val())
}

// nextOnSameLine advances if the next token is on the current token's line.
func (d *Dispenser) nextOnSameLine() bool {
	if d.cursor < 0 {
		d.cursor++
		return true
	}
	if d.cursor >= len(d.tokens)-1 || d.tokens[d.cursor+1].Line != d.tokens[d.cursor].Line {
		return false
	}
	d.cursor++
	return true
}

// NextArg should load the next token if it is on the same line;
// an opening brace "{" is not an argument (step back and say false).
func (d *Dispenser) NextArg() bool {
	return false
}

func (d *Dispenser) RemainingArgs() []string {
	var args []string
	for d.NextArg() {
		args = append(args, d.Val())
	}
	return args
}

// NextBlock should move to the first token of each line inside the block
// that opens on the current line, tracking nesting, and return false at the
// block's closing brace (or at once if no "{" ends the current line).
func (d *Dispenser) NextBlock(initial int) bool {
	return false
}

type ReverseProxy struct {
	Upstreams []string
	LBPolicy  string
	HealthURI string
}

// UnmarshalCaddyfile should read upstreams from the directive's line, then
// the subdirectives to, lb_policy and health_uri from its block. A missing
// argument is d.ArgErr(); an unknown subdirective is
// d.Errf("unrecognized subdirective %s", d.Val()).
func (rp *ReverseProxy) UnmarshalCaddyfile(d *Dispenser) error {
	d.Next() // the directive name
	return nil
}

func main() {
	inputs := []string{
		"reverse_proxy localhost:9001 {\n\tto localhost:9002\n\tlb_policy round_robin\n\thealth_uri /healthz\n}",
		"reverse_proxy localhost:7447",
		"reverse_proxy localhost:9001 {\n\tto localhost:9002\n\tlb_policy\n}",
		"reverse_proxy localhost:9001 {\n\tlb_polcy round_robin\n}",
	}
	for _, in := range inputs {
		var rp ReverseProxy
		if err := rp.UnmarshalCaddyfile(NewDispenser(lex(in))); err != nil {
			fmt.Println("error:", err)
			continue
		}
		fmt.Printf("upstreams=%v lb_policy=%q health_uri=%q\n", rp.Upstreams, rp.LBPolicy, rp.HealthURI)
	}
}
```

```go-solution
package main

import (
	"fmt"
	"strings"
)

type Token struct {
	File string
	Line int
	Text string
}

func lex(text string) []Token {
	var toks []Token
	for n, l := range strings.Split(text, "\n") {
		for _, w := range strings.Fields(l) {
			toks = append(toks, Token{"Caddyfile", n + 1, w})
		}
	}
	return toks
}

type Dispenser struct {
	tokens  []Token
	cursor  int
	nesting int
}

func NewDispenser(toks []Token) *Dispenser { return &Dispenser{tokens: toks, cursor: -1} }

func (d *Dispenser) Next() bool {
	if d.cursor < len(d.tokens)-1 {
		d.cursor++
		return true
	}
	return false
}

func (d *Dispenser) Val() string { return d.tokens[d.cursor].Text }

func (d *Dispenser) Errf(format string, args ...any) error {
	t := d.tokens[d.cursor]
	return fmt.Errorf("%s, at %s:%d", fmt.Sprintf(format, args...), t.File, t.Line)
}

func (d *Dispenser) ArgErr() error {
	return d.Errf("wrong argument count or unexpected line ending after '%s'", d.Val())
}

// nextOnSameLine advances if the next token is on the current token's line.
func (d *Dispenser) nextOnSameLine() bool {
	if d.cursor < 0 {
		d.cursor++
		return true
	}
	if d.cursor >= len(d.tokens)-1 || d.tokens[d.cursor+1].Line != d.tokens[d.cursor].Line {
		return false
	}
	d.cursor++
	return true
}

// NextArg loads the next token on the same line; an opening brace is not an argument.
func (d *Dispenser) NextArg() bool {
	if !d.nextOnSameLine() {
		return false
	}
	if d.Val() == "{" {
		d.cursor--
		return false
	}
	return true
}

func (d *Dispenser) RemainingArgs() []string {
	var args []string
	for d.NextArg() {
		args = append(args, d.Val())
	}
	return args
}

// NextBlock moves to the first token of each line inside the block that
// opens on the current line, and returns false at its closing brace.
func (d *Dispenser) NextBlock(initial int) bool {
	if d.nesting > initial {
		if !d.Next() {
			return false
		}
		switch d.Val() {
		case "}":
			d.nesting--
		case "{":
			d.nesting++
		}
		return d.nesting > initial
	}
	if !d.nextOnSameLine() {
		return false
	}
	if d.Val() != "{" {
		d.cursor--
		return false
	}
	d.Next()
	if d.Val() == "}" {
		return false
	}
	d.nesting++
	return true
}

type ReverseProxy struct {
	Upstreams []string
	LBPolicy  string
	HealthURI string
}

func (rp *ReverseProxy) UnmarshalCaddyfile(d *Dispenser) error {
	d.Next() // the directive name
	rp.Upstreams = d.RemainingArgs()
	for d.NextBlock(0) {
		switch d.Val() {
		case "to":
			args := d.RemainingArgs()
			if len(args) == 0 {
				return d.ArgErr()
			}
			rp.Upstreams = append(rp.Upstreams, args...)
		case "lb_policy":
			if !d.NextArg() {
				return d.ArgErr()
			}
			rp.LBPolicy = d.Val()
		case "health_uri":
			if !d.NextArg() {
				return d.ArgErr()
			}
			rp.HealthURI = d.Val()
		default:
			return d.Errf("unrecognized subdirective %s", d.Val())
		}
	}
	return nil
}

func main() {
	inputs := []string{
		"reverse_proxy localhost:9001 {\n\tto localhost:9002\n\tlb_policy round_robin\n\thealth_uri /healthz\n}",
		"reverse_proxy localhost:7447",
		"reverse_proxy localhost:9001 {\n\tto localhost:9002\n\tlb_policy\n}",
		"reverse_proxy localhost:9001 {\n\tlb_polcy round_robin\n}",
	}
	for _, in := range inputs {
		var rp ReverseProxy
		if err := rp.UnmarshalCaddyfile(NewDispenser(lex(in))); err != nil {
			fmt.Println("error:", err)
			continue
		}
		fmt.Printf("upstreams=%v lb_policy=%q health_uri=%q\n", rp.Upstreams, rp.LBPolicy, rp.HealthURI)
	}
}
```

It is a strange and lovely thing that the whole Caddyfile, a language thousands of people write every day, has no grammar written down anywhere as a single document. It has a lexer of a few hundred lines, a parser that knows only braces and imports, and then a hundred small readers, each knowing the words of one office. The language is the sum of its offices. When you add a plugin, you do not ask anyone to change the grammar; you bring your own reader, and the language grows by one office. That is how a court grows too: not by rewriting its law, but by creating a new stool with its own customs, and teaching the okyeame to hand it the matters that are its own.

### Letter 30: On the Adapter and the Translation into Law

Dear Reader,

We have cut Efua's Caddyfile into words, pasted in its snippets, and handed each directive its own words to read. Now comes the moment the whole Spoken Order exists for: turning plain speech into the court's written law, the JSON of Letter 6. Law I said it plainly: configuration is data, JSON is the truth, and every other format adapts to it. Today we watch the adaptation happen, from site blocks to servers, so that when you read `caddy adapt` output you can say, for every brace in it, which line of the Caddyfile put it there and why.

**The interface, and the one adapter in the box**

A config adapter is any value with this method:

```go
type Adapter interface {
	Adapt(body []byte, options map[string]any) ([]byte, []Warning, error)
}
```

Bytes in, JSON bytes out, with a list of warnings and an error. The standard build registers exactly one, in `caddyconfig/httpcaddyfile/httptype.go`:

```go
caddyconfig.RegisterAdapter("caddyfile", caddyfile.Adapter{ServerType: ServerType{}})
```

Read that line twice, because it says something about the design. The generic `caddyfile.Adapter` knows how to lex and parse any Caddyfile into server blocks (Letters 27 to 29). What those blocks *mean* is delegated to a `ServerType`, and the HTTP server type is the only one there is. The Caddyfile syntax and the HTTP meaning are separate pieces, joined by a small interface. Third parties have written adapters for nginx configs, YAML, TOML, CUE and others; each produces the same JSON, and from that point on Caddy cannot tell which one you used.

You will notice that `caddy adapt` and `caddy run --config Caddyfile` and `POST /load` with `Content-Type: text/caddyfile` all go through this same function. There is one translation, and every road leads to it.

**The pipeline**

Here is what the HTTP server type's `Setup` does with the parsed server blocks, in the order the source does it:

```text
server blocks (from the parser)
  |
  | 1. evaluate the global options block   -> options map (email, admin, order, servers ...)
  | 2. pull out named routes  &(name)
  | 3. replace placeholder shorthands      {path} -> {http.request.uri.path}, {host} -> ...
  | 4. per site: collect @matcher definitions (Letter 31)
  | 5. per site: run each directive's registered function
  |        -> a pile of ConfigValues, each with a Class:
  |           "route" (a handler, with its matcher), "tls.cert_issuer",
  |           "tls.connection_policy", "custom_log", "bind", ...
  | 6. map each site address to the listener addresses it needs
  | 7. consolidate: one "pairing" per listener, sorted by listener string
  | 8. per pairing, build a server:
  |        sort sites, most specific host first
  |        per site: sort its "route" pile by directive order (Letter 23),
  |                  wrap it in a subroute, put a host matcher in front,
  |                  mark it terminal
  | 9. build the http app, then the tls app and pki app from the piles
  |10. logging, admin, storage from global options
  v
caddy.Config  ->  JSON
```

Step 5 deserves a word. A directive's function does not write JSON into a tree. It returns *values with a class*, which are thrown onto the site's pile. `root * /srv/bonwire/site` returns a route value holding a `vars` handler. `tls internal` returns a value of class `tls.cert_issuer`. Only later, when the server type builds the apps, does it gather the piles: the "route" values become routes in the HTTP app, the `tls.*` values become automation policies in the TLS app. Pike's Rule 5, "Data dominates," is visible here: once the piles are the right shape, the building is a sequence of plain loops.

**Addresses become listeners**

Each site address is parsed into scheme, host, port and (deprecated) path. The port it listens on follows a short rule:

```text
address                          listener   why
bonwire.example                  :443       a hostname: HTTPS, on https_port
http://status.bonwire.example    :80        the http:// scheme: http_port
:8080                            :8080      explicit port, no host
localhost:8080                   :8080      explicit port, with a host
```

A `bind` directive in the site, if present, puts host IPs in front of the port (`127.0.0.1:443`); without one, the listener has no host part and accepts on every interface.

Then the sites are grouped by listener, and each group becomes one server. The servers are named `srv0`, `srv1`, and so on, in the **sorted order of their listener strings**. Strings, not numbers: `":443"` sorts before `":80"`, because the character `4` comes before `8`, and `":80"` before `":8080"`. So in almost every Caddyfile with ordinary sites, `srv0` is the HTTPS server. This is not a rule anyone wrote down; it falls out of `sort.Strings`. The names themselves carry no meaning (Letter 18 said server names are arbitrary), but now you can predict them.

**Sites become routes, most specific first**

Within one server, the sites must be tried in an order, because the HTTP app tries routes in order (Law V). The adapter sorts them by their most specific host, using a small measure from the source:

```go
func specificity(s string) int {
	l := len(s) - strings.Count(s, "*")
	// ...and placeholders {...} do not count either
	return l
}
```

Longer hosts come first. Any site with a wildcard host comes after every site without one, however long. A site with no host at all (a catch-all like `:443` or `http://`) comes last. Ties keep the order of the file: the sort is stable. When I adapted the canonical Bonwire Caddyfile, the routes of `srv0` came out in this order:

```text
relay.bonwire.example   (21 characters)
www.bonwire.example     (19, written before api)
api.bonwire.example     (19)
bonwire.example         (15)
```

Each site then becomes one route of a fixed shape. Here is the real output for a site with one `respond`:

```json
{
  "match": [{ "host": ["relay.bonwire.example"] }],
  "handle": [
    {
      "handler": "subroute",
      "routes": [
        { "handle": [{ "body": "relay", "handler": "static_response" }] }
      ]
    }
  ],
  "terminal": true
}
```

Three parts, three reasons. The `host` matcher holds every hostname in the site's address list, so `bonwire.example, www.bonwire.example { ... }` yields one route matching both. The `subroute` handler holds the site's own routes, built from its directives in directive order, so a site is a little world of its own. And `"terminal": true` means that once a request has entered this site, no later site is considered, whatever happens inside: site blocks in a Caddyfile do not cascade into one another. That last property is the Caddyfile's semantics, written into JSON with one boolean.

There is one exception to the shape, which you will see in small configs. When a server has exactly one site and that site has no host (a lone `:8080 { ... }`), the wrapping would be pointless, so the adapter puts the site's routes directly into the server. I adapted

```caddyfile
bonwire.example, www.bonwire.example {
	respond "shop"
}

*.weavers.bonwire.example {
	respond "weaver"
}

relay.bonwire.example {
	respond "relay"
}

http://status.bonwire.example {
	respond "up"
}

:8080 {
	respond "dwa health"
}
```

and got three servers: `srv0` on `:443` with routes for relay, then the shop's two hosts, then the weavers' wildcard; `srv1` on `:80` with the status site; and `srv2` on `:8080` whose single route is `{"handle":[{"body":"dwa health","handler":"static_response"}]}`, with no matcher, no subroute and no terminal flag. That exact output is what this letter's exercise must reproduce.

**What the adapter does not do**

Look at the adapted canonical Caddyfile for a listener on port 80. There is none. Efua's sites are all HTTPS, so the adapter wrote one server on `:443`. And yet when Caddy runs that JSON, port 80 answers, redirecting to HTTPS. Who added it? Not the adapter. Automatic HTTPS, at the moment the config is *loaded*, inspects the servers, finds the hostnames, arranges certificates and adds a server for the redirects (named `remaining_auto_https_redirects` if no user server already listens on port 80). That is Letter 32's subject. The lesson here is about boundaries: the adapter translates what you said and nothing more, so that the JSON is a faithful record of your words. Behaviour that should apply to *any* config, however written, lives in the apps, not in the adapter. If it lived in the adapter, a config written in JSON by hand, or produced by the YAML adapter, would behave differently from the same config written as a Caddyfile.

Global options do reach the JSON, through the apps they belong to. Efua's `email efua@bonwire.example` became a TLS automation policy for her hostnames with two `acme` issuers, Let's Encrypt and ZeroSSL, both carrying the email (that is the default pair when an email is set; Letter 32 explains why). A site with `tls internal` became a policy whose issuer is `{"module": "internal"}` for that site's names.

**Where it lives:** `caddyconfig/httpcaddyfile/httptype.go` holds `Setup`, the server building and the sort by specificity; `addresses.go` beside it maps addresses to listeners and consolidates them; `tlsapp.go` and `pkiapp.go` build the TLS and PKI apps from the piles; `directives.go` holds the registry of directive functions and the directive order. The generic part, `caddyfile.Adapter`, is in `caddyconfig/caddyfile/adapter.go`, and the adapter interface itself in `caddyconfig/configadapters.go`.

**The court: plain speech into court speech**

The okyeame's real art is translation. A petitioner says, in plain words, "I am Kwaku from Bonwire, about the cloth, and also my cousin at the second gate has the same matter." The okyeame does not carry those words in as they were said. He recasts them in the formal speech of the court, which has fixed forms: whose petition it is, at which gate it was received, which elder it concerns, how the matter is to be heard. He groups the petitions by the gate they came through. He arranges them so that the most particular matter is heard before the general one, so that "the cloth of Kwaku's lineage" is heard before "cloth in general", and a matter addressed to "anyone at all" is heard last of all. And he wraps each petition in the formula that closes it, so that once the court has taken up Kwaku's matter, it does not drift into the next man's.

He also does not add to what was said. If the court has a standing custom, say that every petitioner who arrives at the wrong gate is courteously redirected to the right one, that custom is applied by the court itself, to every petition however it arrived. The okyeame who wrote the custom into each translation would make petitions brought in some other way behave differently. The plain speech is the Caddyfile; the court speech is the JSON; the gate is the listener; the arrangement by particularity is the sort by specificity; the closing formula is `"terminal": true`; and the standing customs are the apps, which do their work when the law is loaded.

**The practitioner's secret:** keep `caddy adapt --pretty` in your hand like a dictionary. Whenever a Caddyfile does something you did not expect, adapt it and read the JSON: the route order, the matchers, the terminal flags and the TLS policies are all there in plain sight, and the JSON cannot be ambiguous. Then, if the JSON is right and the behaviour is still wrong, you know the problem is at runtime (certificates, upstreams, the network), not in your Caddyfile. That one habit cuts most Caddy debugging in half.

**To rebuild it in any language:** separate syntax (blocks, tokens) from meaning (a server type); let each directive return typed values rather than mutate a tree; map each site key to listener addresses (scheme and explicit port first, the HTTPS port for hostnames); group by listener and name servers deterministically; sort sites by host specificity with wildcards and catch-alls last, stably; give each site one terminal route of host matcher plus subroute, with the site's handlers sorted by the directive order; build the other apps from their piles; and leave runtime behaviour, above all automatic HTTPS, to the apps.

Your turn. Write the server-building heart of the adapter. The five sites above come in already parsed, each with its addresses and a `respond` body. Your JSON must match, character for character, what the real `caddy adapt` printed.

```go-exercise
//! task: Write the heart of the Caddyfile adapter for dwa. Given parsed site blocks, group them into servers by listener (a hostname listens on :443, an http:// address on :80, an explicit :port on that port; use each site's first key), name the servers srv0, srv1, ... in sorted listener order, sort each server's sites as Caddy does (catch-all last, wildcard hosts after plain ones, then the longest host first, keeping file order on ties), and give each site one terminal route: a host matcher holding every host of the site, and a subroute holding its respond handler. A catch-all site alone on its listener is not wrapped. Your JSON must equal what caddy adapt printed for the same five sites.
//! expect: srv0 {"listen":[":443"],"routes":[{"match":[{"host":["relay.bonwire.example"]}],"handle":[{"handler":"subroute","routes":[{"handle":[{"body":"relay","handler":"static_response"}]}]}],"terminal":true},{"match":[{"host":["bonwire.example","www.bonwire.example"]}],"handle":[{"handler":"subroute","routes":[{"handle":[{"body":"shop","handler":"static_response"}]}]}],"terminal":true},{"match":[{"host":["*.weavers.bonwire.example"]}],"handle":[{"handler":"subroute","routes":[{"handle":[{"body":"weaver","handler":"static_response"}]}]}],"terminal":true}]}
//! expect: srv1 {"listen":[":80"],"routes":[{"match":[{"host":["status.bonwire.example"]}],"handle":[{"handler":"subroute","routes":[{"handle":[{"body":"up","handler":"static_response"}]}]}],"terminal":true}]}
//! expect: srv2 {"listen":[":8080"],"routes":[{"handle":[{"body":"dwa health","handler":"static_response"}]}]}
//! hint: sort.Strings orders ":443" before ":80" before ":8080"; sort.SliceStable keeps file order for equal hosts; the helpers longest and specificity are already written.
package main

import (
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

// Site is a parsed site block: its addresses and the body it responds with.
type Site struct {
	Keys []string
	Body string
}

type Route struct {
	Match    []map[string][]string `json:"match,omitempty"`
	Handle   []map[string]any      `json:"handle,omitempty"`
	Terminal bool                  `json:"terminal,omitempty"`
}

type Server struct {
	Listen []string `json:"listen"`
	Routes []Route  `json:"routes"`
}

// parseAddress returns the host and the port a site key listens on.
func parseAddress(key string) (host, port string) {
	port = "443"
	if rest, ok := strings.CutPrefix(key, "http://"); ok {
		key, port = rest, "80"
	}
	if h, p, ok := strings.Cut(key, ":"); ok {
		return h, p
	}
	return key, port
}

func specificity(host string) int { return len(host) - strings.Count(host, "*") }

// longest returns a site's most specific host, and whether any key is a
// wildcard or catch-all.
func longest(s Site) (string, bool) {
	var best string
	wild := false
	for _, k := range s.Keys {
		h, _ := parseAddress(k)
		if h == "" || strings.Contains(h, "*") {
			wild = true
		}
		if specificity(h) > specificity(best) {
			best = h
		}
	}
	return best, wild
}

// adapt should group sites by listener (":" + port of the first key), name
// servers srv0, srv1, ... in sorted listener order, sort each server's sites
// (catch-all last, wildcards after plain hosts, then longer host first,
// stable), and make one terminal route per site: a host matcher and a
// subroute holding the respond handler. A catch-all site alone in its
// server is not wrapped: its handler becomes the route.
// This version puts every site on :443, in file order.
func adapt(sites []Site) map[string]Server {
	srv := Server{Listen: []string{":443"}}
	for _, s := range sites {
		respond := map[string]any{"handler": "static_response", "body": s.Body}
		srv.Routes = append(srv.Routes, Route{Match: []map[string][]string{{"host": s.Keys}}, Handle: []map[string]any{respond}})
	}
	return map[string]Server{"srv0": srv}
}

func main() {
	sites := []Site{
		{[]string{"bonwire.example", "www.bonwire.example"}, "shop"},
		{[]string{"*.weavers.bonwire.example"}, "weaver"},
		{[]string{"relay.bonwire.example"}, "relay"},
		{[]string{"http://status.bonwire.example"}, "up"},
		{[]string{":8080"}, "dwa health"},
	}
	servers := adapt(sites)
	var names []string
	for n := range servers {
		names = append(names, n)
	}
	sort.Strings(names)
	for _, n := range names {
		b, _ := json.Marshal(servers[n])
		fmt.Println(n, string(b))
	}
}
```

```go-solution
package main

import (
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

// Site is a parsed site block: its addresses and the body it responds with.
type Site struct {
	Keys []string
	Body string
}

type Route struct {
	Match    []map[string][]string `json:"match,omitempty"`
	Handle   []map[string]any      `json:"handle,omitempty"`
	Terminal bool                  `json:"terminal,omitempty"`
}

type Server struct {
	Listen []string `json:"listen"`
	Routes []Route  `json:"routes"`
}

// parseAddress returns the host and the port a site key listens on.
func parseAddress(key string) (host, port string) {
	port = "443"
	if rest, ok := strings.CutPrefix(key, "http://"); ok {
		key, port = rest, "80"
	}
	if h, p, ok := strings.Cut(key, ":"); ok {
		return h, p
	}
	return key, port
}

func specificity(host string) int { return len(host) - strings.Count(host, "*") }

// longest returns a site's most specific host, and whether any key is a
// wildcard or catch-all.
func longest(s Site) (string, bool) {
	var best string
	wild := false
	for _, k := range s.Keys {
		h, _ := parseAddress(k)
		if h == "" || strings.Contains(h, "*") {
			wild = true
		}
		if specificity(h) > specificity(best) {
			best = h
		}
	}
	return best, wild
}

func adapt(sites []Site) map[string]Server {
	byListen := map[string][]Site{}
	for _, s := range sites {
		_, port := parseAddress(s.Keys[0])
		ln := ":" + port
		byListen[ln] = append(byListen[ln], s)
	}
	var listens []string
	for ln := range byListen {
		listens = append(listens, ln)
	}
	sort.Strings(listens)

	servers := map[string]Server{}
	for i, ln := range listens {
		group := byListen[ln]
		sort.SliceStable(group, func(a, b int) bool {
			ha, wa := longest(group[a])
			hb, wb := longest(group[b])
			if specificity(ha) == 0 {
				return false
			}
			if specificity(hb) == 0 {
				return true
			}
			if wa != wb {
				return wb
			}
			return specificity(ha) > specificity(hb)
		})
		srv := Server{Listen: []string{ln}}
		for _, s := range group {
			respond := map[string]any{"handler": "static_response", "body": s.Body}
			var hosts []string
			for _, k := range s.Keys {
				if h, _ := parseAddress(k); h != "" {
					hosts = append(hosts, h)
				}
			}
			if len(hosts) == 0 && len(group) == 1 {
				srv.Routes = append(srv.Routes, Route{Handle: []map[string]any{respond}})
				continue
			}
			r := Route{Terminal: true, Handle: []map[string]any{{
				"handler": "subroute",
				"routes":  []Route{{Handle: []map[string]any{respond}}},
			}}}
			if len(hosts) > 0 {
				r.Match = []map[string][]string{{"host": hosts}}
			}
			srv.Routes = append(srv.Routes, r)
		}
		servers[fmt.Sprintf("srv%d", i)] = srv
	}
	return servers
}

func main() {
	sites := []Site{
		{[]string{"bonwire.example", "www.bonwire.example"}, "shop"},
		{[]string{"*.weavers.bonwire.example"}, "weaver"},
		{[]string{"relay.bonwire.example"}, "relay"},
		{[]string{"http://status.bonwire.example"}, "up"},
		{[]string{":8080"}, "dwa health"},
	}
	servers := adapt(sites)
	var names []string
	for n := range servers {
		names = append(names, n)
	}
	sort.Strings(names)
	for _, n := range names {
		b, _ := json.Marshal(servers[n])
		fmt.Println(n, string(b))
	}
}
```

It moves me that the output of all this machinery fits on a page. A file Efua can read aloud in a minute becomes a tree of a few dozen objects, and every one of them can be traced to a line she wrote, and every one of the rules that placed it can be stated in a sentence: group by gate, most particular first, close each matter, add nothing that was not said. Translators of the formal speech of courts have worked by rules like these for as long as there have been courts. Good translation was never a matter of cleverness. It was a matter of keeping every word, putting each where it belongs, and adding nothing.

### Letter 31: On Named Matchers and the Short Speech

Dear Reader,

Letter 21 taught you what matchers are in the formal law: modules in the `http.matchers` namespace, gathered into sets that are AND'ed inside and OR'ed across, each set a question put to a request at the gate. In JSON a matcher set is written out in full, every time. Plain speech would never survive that. If Efua had to write `{"path": ["/orders", "/orders/*"], "method": ["GET", "POST"]}` beside every directive that cared about orders, her Caddyfile would be as long as the JSON it replaces. So the Caddyfile has a short speech for matchers: a token after the directive's name, and a way to give a question a name and ask it by that name. This letter is about that short speech, how the adapter reads it, and the traps it hides.

**The token after the directive**

Every handler directive may carry one matcher token, directly after its name. The adapter reads that token by four rules, and only four:

```text
token after the directive    meaning
*                            match every request (no matcher at all)
/anything                    a path matcher with that one pattern
@name                        the matcher set defined under that name in this site
anything else                not a matcher: it is the directive's first argument
```

That is the whole of it, and it explains a dozen puzzles. `respond /price "2400 cedis"` has a matcher; `respond "2400 cedis"` has none, and its first token is the body. `file_server browse` has no matcher, because `browse` begins neither with `/` nor `@`. And an inline matcher can only ever be a *path*: inline path matchers must start with `/`, and for anything else (a method, a header, a host, a query) you must give the question a name. `reverse_proxy *.php localhost:9000` does not match PHP files: `*.php` begins with neither `/` nor `@`, so it is read as an upstream address. I adapted that line, and Caddy accepted it without complaint, producing two upstreams, `localhost:9000` and one with the dial address `*.php:80`, which no machine will ever answer. You would write `@php path *.php` and then `reverse_proxy @php ...`.

Remember too that the path matcher is exact (Letter 21): `/orders` matches only `/orders`, which is why Efua writes both `/orders` and `/orders/*`.

**Naming a question**

A named matcher is defined with a token beginning with `@`, in one of three forms. Here is the API site of the Bonwire cooperative, now asking real questions:

```caddyfile
api.bonwire.example {
	@orders {
		path /orders /orders/*
		method GET POST
	}
	@wholesale `{query.wholesale} == "yes"`

	handle @wholesale {
		respond "Call the cooperative for wholesale prices" 403
	}
	handle @orders {
		reverse_proxy localhost:9001 localhost:9002 {
			lb_policy round_robin
			health_uri /healthz
		}
	}
	handle {
		respond "No such door at the orders API" 404
	}
}
```

The **block form**, `@orders { ... }`, puts one matcher per line. Different matchers in the block are AND'ed: a request must have an orders path *and* be a GET or a POST. Values on one line are OR'ed: `method GET POST` is GET or POST. If the same matcher appears on two lines, the adapter does not overwrite one with the other; it concatenates their tokens and lets the matcher module read them together, so

```text
@cloth {
	path /cloth/*
	path /bolt/*
}
```

becomes one `path` matcher with both patterns, `["/cloth/*", "/bolt/*"]`, which is an OR. I checked this with the real binary.

The **one-line form**, `@orders path /orders /orders/*`, is the block form with a single matcher, written on the name's own line.

The **expression shorthand** is a named matcher whose first token after the name is *quoted*: the adapter assumes it is a CEL expression and builds an `expression` matcher. Backticks are the natural quotes, since CEL is full of double quotes. Adapted, `@wholesale` becomes:

```json
{
  "expression": {
    "expr": "{http.request.uri.query.wholesale} == \"yes\"",
    "name": "wholesale"
  }
}
```

The shorthand `{query.wholesale}` was expanded to its full name. And the matcher received a `name`, the definition's name without its `@`. That name is used by matchers that capture: write `@cloth path_regexp ^/cloth/([a-z-]+)$` and the captured group is available as `{re.cloth.1}`. I ran exactly that, with `respond @cloth "You asked for {re.cloth.1}"`, and a request for `/cloth/sika-futuro` was answered `You asked for sika-futuro`.

**Rules of definition**

Four rules, each from the adapter's source and each confirmed on the binary:

1. **A name is defined once per site.** A second definition fails: `matcher is defined more than once: @cloth`.
2. **Names belong to their site block.** A matcher defined in `bonwire.example` cannot be used in `api.bonwire.example`; the use fails with `unrecognized matcher name: @orders`. A definition outside any site block is refused outright ("cannot define a matcher outside of a site block"). To share a definition, put it in a snippet and import it into each site.
3. **Definitions are gathered before directives are read.** The adapter makes one pass over the site's segments collecting every `@` definition, then a second pass running the directives. So a definition may appear below the directive that uses it; I put `@wholesale` at the very bottom of a test site and it worked. (Good style still puts definitions at the top, where a reader looks for them.)
4. **One `expression` per set.** Since 2.11.8, two `expression` lines in one named matcher are an error. Combine them with `&&`.

**OR across different matchers**

A named matcher is *one* matcher set, so everything in it is AND'ed. How do you say "the health path, *or* any DELETE"? Not with two lines in a block; that would be AND. The tool is the expression matcher, which can call the other matchers as functions and combine them with CEL's `||`:

```caddyfile
http://localhost:18082 {
	@either `path('/healthz') || method('DELETE')`
	respond @either "either"
}
```

I ran this: `/healthz` with GET and `/x` with DELETE were both answered "either"; `/x` with GET fell through.

And a warning learned the hard way, at my desk while writing this letter. My first draft of the wholesale question was ``@big `{query.qty} > 10` ``, which looks reasonable. On the real server every request that reached it, with or without `qty`, failed with a 500 and the log line `evaluating expression ... no such overload`. A placeholder in CEL gives a *string*, and CEL will not compare a string with the number 10. Worse, the error is not "no match": it is a failed request. Compare strings with strings, as `{query.wholesale} == "yes"` does, or convert with care, and test every expression against a request that lacks the value.

**Named matchers and directive order**

Letter 23 gave the directive sorting rules. One of them bears repeating here because named matchers are where it bites: *directives with a named matcher keep their file order*, and different directives still sort by the global order. Look at this short Caddyfile, which reads well and is wrong:

```caddyfile
api.bonwire.example {
	@orders path /orders /orders/*
	reverse_proxy @orders localhost:9001 localhost:9002
	respond "No such door at the orders API" 404
}
```

Efua meant "orders go to the API; everything else gets a 404". But `respond` comes before `reverse_proxy` in the directive order, and the `respond` here has no matcher. When I adapted it, the site's first route was the bare `respond` with status 404, and the proxy route came second. `respond` answers and does not call the next hand, so every request, orders included, gets the 404. The cure is the `handle` form in the Bonwire API site above: `handle` blocks are mutually exclusive (only the first that matches runs), the ones with named matchers keep their file order, and the matcher-less `handle` sorts last, so the 404 is truly the fallback. When you mean "this, else that", say `handle`.

**How the adapter reads a definition**

In the source, the definition is parsed with the dispenser of Letter 29. The core is this loop:

```go
tokensByMatcherName := make(map[string][]caddyfile.Token)
for nesting := d.Nesting(); d.NextArg() || d.NextBlock(nesting); {
	matcherName := d.Val()
	tokensByMatcherName[matcherName] = append(tokensByMatcherName[matcherName], d.NextSegment()...)
}
```

`d.NextArg() || d.NextBlock(nesting)` is a small trick that handles both forms at once: on the one-line form the matcher name is the next argument on the `@` line; on the block form it is the first token of each line in the block. Each matcher's tokens are collected under its name, then each matcher *module* (`http.matchers.path`, `http.matchers.method`...) is created by ID and handed its tokens through its own `UnmarshalCaddyfile`. The adapter does not know how to parse a method list or a header pattern; the module does. Law II again: each office reads its own words.

**Where it lives:** `parseMatcherDefinitions` and `matcherSetFromMatcherToken` are in `caddyconfig/httpcaddyfile/httptype.go`. Each matcher's own Caddyfile reader sits beside the matcher in `modules/caddyhttp/` (for example the path, method, host and header matchers in `matchers.go`).

**The court: the short speech of the gate**

An okyeame who receives petitioners all day develops a short speech with the gatekeepers. Instead of repeating, every time, "any petitioner from the Bonwire weavers who comes on a market day and is not carrying a complaint", he says once, at the start of the day, "when I say *the weavers*, I mean that." From then on "the weavers go to the inner court" is a full instruction. That is a named matcher: a question defined once, with its conditions all required together, and then asked by name. Some questions are so simple they need no name: "whoever comes by the north path" can be said directly, and in the Caddyfile only the path question can be asked without a name. A name defined at one gate means nothing at another gate unless both were told; and if the okyeame says "the weavers" twice with two meanings, the gatekeepers will stop him, as Caddy does. Some instructions say "either this or that": "anyone asking after health, or anyone coming to remove something". Those are not lists of requirements but a sentence of their own, and at Caddy's gate such a sentence is written in CEL.

**The practitioner's secret:** when a named matcher seems never to match, adapt the file and look at the matcher set in the JSON: you will see at once whether your two lines were AND'ed when you meant OR, or whether a path lacks its `/*`. And when a site answers *every* request the same way, look for a directive without a matcher that sorts before the one you meant to run; then rewrite the site with `handle` blocks.

**To rebuild it in any language:** read the token after a directive by four rules (`*`, `/path`, `@name`, otherwise an argument); collect a site's definitions before its directives, reject duplicates and uses from other sites; parse each definition by grouping tokens by matcher name (one-line or block form), concatenating repeats, and handing each group to that matcher's own parser; treat a quoted first token as an expression and give it the definition's name; make the set AND across matchers and OR within one matcher's values.

Your turn. You will write the adapter's reader for named matchers and for the matcher token. The four definitions include one mistake, which must be caught with Caddy's own words.

```go-exercise
//! task: Teach the okyeame Efua's short speech for matchers. Write `define`, which turns one named-matcher definition into a matcher set: the block form (one matcher per line), the one-line form (`@orders path /orders /orders/*`), and the expression shorthand (a backtick token right after the name). Repeated matcher names add to the same list, and a name defined twice is an error. Then write `fromToken`, which reads the token after a directive's name the way the Caddyfile adapter does.
//! expect: @cloth {"method":["GET","HEAD"],"path":["/cloth/*","/bolt/*"]}
//! expect: @orders {"path":["/orders","/orders/*"]}
//! expect: @wholesale {"expression":{"expr":"{query.wholesale} == \"yes\"","name":"wholesale"}}
//! expect: error: matcher is defined more than once: @cloth
//! expect: * -> all requests
//! expect: /price -> {"path":["/price"]}
//! expect: @orders -> {"path":["/orders","/orders/*"]}
//! expect: @nope -> error: unrecognized matcher name: @nope
//! expect: akwaaba -> not a matcher
//! hint: Group the tokens after the name by their Line; the first token of each group is the matcher name. Token.Quoted tells you a backtick token.
package main

import (
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

type Token struct {
	Line   int
	Text   string
	Quoted bool
}

// lex cuts on whitespace; a backtick token runs to the next backtick.
func lex(text string) []Token {
	var toks []Token
	for n, l := range strings.Split(text, "\n") {
		for l = strings.TrimSpace(l); l != ""; l = strings.TrimSpace(l) {
			if l[0] == '`' {
				end := strings.Index(l[1:], "`") + 1
				toks = append(toks, Token{n + 1, l[1:end], true})
				l = l[end+1:]
				continue
			}
			w, rest, _ := strings.Cut(l, " ")
			toks = append(toks, Token{n + 1, w, false})
			l = rest
		}
	}
	return toks
}

type MatcherSet map[string]any

// enc writes JSON as Caddy prints it: sorted keys, no HTML escaping.
func enc(v any) string {
	var b strings.Builder
	e := json.NewEncoder(&b)
	e.SetEscapeHTML(false)
	e.Encode(v)
	return strings.TrimSpace(b.String())
}

// define should parse one named-matcher segment into defs: a second
// definition of a name is the error "matcher is defined more than once: NAME";
// a quoted token right after the name is an expression matcher
// {"expr": ..., "name": NAME without @}; otherwise each line (inside the
// braces, or the rest of the name's line) is a matcher name and its values,
// and repeated matcher names add their values to the same list.
func define(seg []Token, defs map[string]MatcherSet) error {
	defs[seg[0].Text] = MatcherSet{}
	return nil
}

// fromToken should interpret the token after a directive's name:
// "*" is "all requests", a token starting with "/" is a path matcher,
// "@name" is a defined set (or "error: unrecognized matcher name: @name"),
// and anything else is "not a matcher".
func fromToken(tok string, defs map[string]MatcherSet) string {
	return "not a matcher"
}

func main() {
	segments := []string{
		"@cloth {\n\tpath /cloth/*\n\tpath /bolt/*\n\tmethod GET HEAD\n}",
		"@orders path /orders /orders/*",
		"@wholesale `{query.wholesale} == \"yes\"`",
		"@cloth host bonwire.example",
	}
	defs := map[string]MatcherSet{}
	var errs []error
	for _, s := range segments {
		if err := define(lex(s), defs); err != nil {
			errs = append(errs, err)
		}
	}
	var names []string
	for n := range defs {
		names = append(names, n)
	}
	sort.Strings(names)
	for _, n := range names {
		fmt.Println(n, enc(defs[n]))
	}
	for _, err := range errs {
		fmt.Println("error:", err)
	}
	for _, tok := range []string{"*", "/price", "@orders", "@nope", "akwaaba"} {
		fmt.Println(tok, "->", fromToken(tok, defs))
	}
}
```

```go-solution
package main

import (
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

type Token struct {
	Line   int
	Text   string
	Quoted bool
}

// lex cuts on whitespace; a backtick token runs to the next backtick.
func lex(text string) []Token {
	var toks []Token
	for n, l := range strings.Split(text, "\n") {
		for l = strings.TrimSpace(l); l != ""; l = strings.TrimSpace(l) {
			if l[0] == '`' {
				end := strings.Index(l[1:], "`") + 1
				toks = append(toks, Token{n + 1, l[1:end], true})
				l = l[end+1:]
				continue
			}
			w, rest, _ := strings.Cut(l, " ")
			toks = append(toks, Token{n + 1, w, false})
			l = rest
		}
	}
	return toks
}

type MatcherSet map[string]any

// enc writes JSON as Caddy prints it: sorted keys, no HTML escaping.
func enc(v any) string {
	var b strings.Builder
	e := json.NewEncoder(&b)
	e.SetEscapeHTML(false)
	e.Encode(v)
	return strings.TrimSpace(b.String())
}

// define parses one named-matcher segment into defs.
func define(seg []Token, defs map[string]MatcherSet) error {
	name := seg[0].Text
	if _, ok := defs[name]; ok {
		return fmt.Errorf("matcher is defined more than once: %s", name)
	}
	set := MatcherSet{}
	defs[name] = set
	rest := seg[1:]
	if len(rest) > 0 && rest[0].Quoted && rest[0].Line == seg[0].Line {
		set["expression"] = map[string]string{"expr": rest[0].Text, "name": name[1:]}
		return nil
	}
	if len(rest) > 0 && rest[0].Text == "{" { // block form: drop the braces
		rest = rest[1 : len(rest)-1]
	}
	for i := 0; i < len(rest); {
		j := i + 1
		for j < len(rest) && rest[j].Line == rest[i].Line {
			j++
		}
		matcher := rest[i].Text
		vals, _ := set[matcher].([]string)
		for _, t := range rest[i+1 : j] {
			vals = append(vals, t.Text)
		}
		set[matcher] = vals
		i = j
	}
	return nil
}

// fromToken interprets the token after a directive's name.
func fromToken(tok string, defs map[string]MatcherSet) string {
	switch {
	case tok == "*":
		return "all requests"
	case strings.HasPrefix(tok, "/"):
		return enc(MatcherSet{"path": []string{tok}})
	case strings.HasPrefix(tok, "@"):
		set, ok := defs[tok]
		if !ok {
			return "error: unrecognized matcher name: " + tok
		}
		return enc(set)
	}
	return "not a matcher"
}

func main() {
	segments := []string{
		"@cloth {\n\tpath /cloth/*\n\tpath /bolt/*\n\tmethod GET HEAD\n}",
		"@orders path /orders /orders/*",
		"@wholesale `{query.wholesale} == \"yes\"`",
		"@cloth host bonwire.example",
	}
	defs := map[string]MatcherSet{}
	var errs []error
	for _, s := range segments {
		if err := define(lex(s), defs); err != nil {
			errs = append(errs, err)
		}
	}
	var names []string
	for n := range defs {
		names = append(names, n)
	}
	sort.Strings(names)
	for _, n := range names {
		fmt.Println(n, enc(defs[n]))
	}
	for _, err := range errs {
		fmt.Println("error:", err)
	}
	for _, tok := range []string{"*", "/price", "@orders", "@nope", "akwaaba"} {
		fmt.Println(tok, "->", fromToken(tok, defs))
	}
}
```

There is an old observation that a community's shortest words are its most used: the things said a hundred times a day wear down to a syllable. The Caddyfile's short speech for matchers is that wearing-down made deliberate. The full question exists, in the law, in every detail; the short form is only a name for it, agreed in advance and valid in one place. Every efficient human institution has such a vocabulary, from the market's hand signals to the court's formulae, and every one of them works for the same reason this one does: a name is cheap to say, and the meaning behind it was settled once, carefully, where everyone could see it.

## Part VI: The Staff That Renews Itself

### Letter 32: On Automatic HTTPS and the Unasked Gift

Dear Reader,

Look again at the canonical Bonwire Caddyfile. Nowhere does it mention a certificate, a key, port 80, a redirect, Let's Encrypt or TLS. And yet when Efua starts Caddy on dwa, within a minute every one of her hostnames has a certificate from a public authority, port 80 is answering with redirects to HTTPS, and the certificates will renew themselves for as long as the machine runs. She asked for none of it. The README makes the claim that Caddy was "the first web server to use HTTPS automatically and by default", and Law IV of this book, *safe by default*, rests more on this feature than on any other. In this part we study the staff: how Caddy obtains it, proves its right to it, renews it, stores it, and makes its own. We begin with the decision that starts everything: *for which names, and when?*

**When it switches on**

Automatic HTTPS is not a step in the Caddyfile adapter. Letter 30 showed that the adapted JSON for Efua's sites contains one server on `:443` and no TLS settings beyond her email. The gift is given later, by the HTTP app, when the config is *loaded*, and it is given to any config, however it was written. It switches on when Caddy knows a hostname or IP address that it serves. It learns those names from:

```text
a Caddyfile site address                     bonwire.example { ... }
a host matcher at the TOP level of a route   "match": [{"host": ["bonwire.example"]}]
the --domain / --from flags of the CLI       caddy file-server --domain bonwire.example
the "automate" certificate loader            names listed for automation in the tls app
```

Note "top level". A host matcher buried inside a subroute does not count, which is why the Caddyfile adapter is careful to put the site's hosts on the outer, terminal route (Letter 30) and why it wraps a lone site in a subroute when a host matcher appears inside it: an inner host matcher is a way to *exclude* names from certificate management.

It is prevented by:

```text
auto_https off                               explicit disabling
no hostnames or IPs anywhere                 nothing to name
a server listening only on the HTTP port     you chose plain HTTP
an http:// address                           you chose plain HTTP
certificates you loaded yourself             (unless ignore_loaded_certs)
```

And above all, **it never overrides explicit configuration.** If you write a `tls` directive with your own certificate files, or your own automation policy, or a server with its own TLS connection policies, automatic HTTPS fills in only what you left empty. It is a default, not a dictator.

I watched it decide on a test machine, with the HTTP port moved to 18080 and the HTTPS port to 18443 so as not to disturb anything. One site was `bonwire.example:18080` and another `ledger.dwa.internal, 127.0.0.1`. The log said, in order:

```text
server is listening only on the HTTP port, so no automatic HTTPS will be applied to this server
server is listening only on the HTTPS port but has no TLS connection policies; adding one to enable TLS
enabling automatic HTTP->HTTPS redirects
enabling automatic TLS certificate management   domains: ["ledger.dwa.internal","127.0.0.1"]
```

Four lines, four decisions: leave the plain-HTTP server alone; turn TLS on for the HTTPS server; add redirects; manage certificates for exactly two names.

**What it does**

For every qualifying name in every server it does three things.

First, it arranges a certificate: it adds the name to an automation policy, which means the certificate will be obtained, then renewed, in the background. **Startup does not wait for it.** Caddy begins serving at once; a TLS handshake for a name cannot succeed until that name's certificate is in hand, but the process is up and every other name is served.

Second, it gives the HTTPS server a TLS connection policy if it has none, so that it actually speaks TLS.

Third, it arranges redirects. On the HTTP port it answers every request for those names with a **308 Permanent Redirect** to the same URL on `https://`. Here is the reply I received on the test machine for `ledger.dwa.internal`:

```text
HTTP/1.1 308 Permanent Redirect
Connection: close
Location: https://ledger.dwa.internal/cloth/adweneasa
Server: Caddy
Content-Length: 0
```

308, not 301 or 302: a 308 tells the browser to repeat the *same* method with the same body at the new address, so a POST stays a POST. (Do not confuse it with the `redir` directive, whose default is 302 and whose `permanent` is 301.) If you have no server of your own on port 80, the redirects get a server of their own, named `remaining_auto_https_redirects`. If you do, the redirect routes are added to yours, after your host-matched routes and before any catch-all you wrote.

One more observation from the test machine: when I asked the admin API for `GET /config/apps/http/servers`, it showed only `srv0`, my server. The redirect server and the added policies are not written back into your config. They are derived from it each time it loads, which is exactly why the gift applies equally to every config: it is a function of the config, not an edit to it.

**Which names get which kind of certificate**

Not every name can have a certificate from a public authority. Let's Encrypt cannot issue a certificate for `localhost`, because anyone in the world has a `localhost`; nor for `ledger.dwa.internal`, a name that exists only on the cooperative's office network. For those, Caddy uses its own internal authority instead (Letter 37). The sorting goes in three steps, and the first two are in certmagic, the library Caddy uses for certificates.

Step one: *can any certificate name this at all?* The name must be non-empty, must not start or end with a dot, must contain a wildcard only as a whole left-most label (`*.bonwire.example`, or `*` alone), and must not contain spaces, quotes, brackets or other punctuation. `sub.*.bonwire.example` and `foo*.bonwire.example` fail here, and get nothing.

Step two: *could a public authority certify it?* No, if it is internal: `localhost`, anything ending in `.localhost`, `.local`, `.internal` or `.home.arpa`, or a private or loopback IP address. No, if it is a wildcard with more than one `*`, or a wildcard on fewer than three labels. Otherwise, yes.

Step three is Caddy's own: an IP address of any kind, even a public one like dwa's `203.0.113.10`, goes to the internal authority when you have not configured issuers yourself, because the default public issuers do not issue certificates for IP addresses. The comment in the source says exactly that.

So for Efua:

```text
bonwire.example, www., api., relay.     public  (Let's Encrypt and ZeroSSL)
akosua-kente.example                    public  (on demand, Letter 39)
ledger.dwa.internal                     internal
203.0.113.10                            internal
localhost                               internal
```

And a name ending in `.ts.net` is a special case: its certificate comes from the local Tailscale daemon, not from an ACME authority.

**Which public authority**

The default issuers come from one function in Caddy's TLS app, `caddytls.DefaultIssuers(userEmail)`. It returns Let's Encrypt's ACME issuer always, and ZeroSSL's ACME endpoint (`https://acme.zerossl.com/v2/DV90`) **only if an email is set.** Before Caddy 2.8 both were always used; since 2.8, because ZeroSSL's free ACME endpoint requires an email, a config without one uses Let's Encrypt alone. Efua's global `email efua@bonwire.example` puts both in her policy, in that order: if Let's Encrypt cannot issue, Caddy tries ZeroSSL. If you set `acme_ca` yourself, that CA is used alone, with no fallback.

When issuance fails, Caddy does not give up quickly, and it does not hammer the authority. It retries once, then switches challenge type, then tries the next issuer, then backs off exponentially, never waiting more than a day between attempts, for up to 30 days. While retrying against Let's Encrypt it switches to Let's Encrypt's *staging* endpoint, so that failures do not use up production rate limits, and it limits itself to 10 attempts per ACME account per 10 seconds.

**What the gift needs from you**

For a public certificate, four things must be true, and Caddy cannot make them true for you:

```text
1. DNS:      bonwire.example has an A (or AAAA) record pointing at dwa, 203.0.113.10
2. Ports:    80 and 443 on dwa are reachable from the internet
3. Binding:  Caddy may bind ports 80 and 443 (the systemd unit grants CAP_NET_BIND_SERVICE)
4. Storage:  the data directory is writable and persistent
```

Most failed first runs are one of these four. A cloud firewall that opens 443 but not 80; a DNS record still pointing at an old server; a Docker container started without a volume for `/data`, so every restart begins again with no certificates and no account. Letter 36 will say more about that last one.

Wildcards need one more thing. Let's Encrypt issues wildcard certificates only through the DNS challenge, so `*.bonwire.example` needs a DNS provider plugin, which is not in the standard build (Letter 34). And since Caddy 2.10, if you configure a wildcard, its certificate is used for the individual subdomains it covers instead of fetching a separate certificate for each.

**Where it lives:** the activation, the redirect server and the sorting into public and internal are in `modules/caddyhttp/autohttps.go`; the redirect status (308) is set there too. `DefaultIssuers` is in `modules/caddytls/automation.go`. The name tests `SubjectQualifiesForCert`, `SubjectQualifiesForPublicCert` and `SubjectIsInternal` are in certmagic's `certificates.go`.

**The court: the unasked gift**

At Manhyia no okyeame goes out to the gate without his staff. He does not apply for it before each durbar; it is the custom of the court that whoever is appointed to speak at the gate is issued the staff that shows whose voice he carries, and that the staff is renewed before its authority fades. The appointment carries the staff with it. That is the gift being unasked: you named the gate (`bonwire.example`), and the custom supplies the rest.

But the custom has its limits, and they are exactly Caddy's. The stool authority grants staffs only for gates the whole kingdom can see: no staff bearing the court's seal is issued for a door inside a private compound, because the kingdom cannot vouch for what it cannot see; for such doors the household makes its own seal, honoured only inside the compound (the internal CA). The custom never overrides an explicit arrangement: if a gate already holds a staff given by some other authority, the court does not take it away to issue its own. A gate where the petitioners have been told to speak plainly in the open (`http://`) gets no staff. And a petitioner who comes to the outer gate is not left standing there: a gatekeeper walks him, with the very same petition, to the gate where the okyeame with the staff stands. That is the 308: same petition, same words, a better gate.

**The practitioner's secret:** before you blame Caddy for a certificate that will not come, run the four checks from outside your network: does the name resolve to your server (`dig +short bonwire.example`), does `curl -I http://bonwire.example/` reach your Caddy (you should see a 308), does port 443 answer, and does the Caddy user own its data directory? And while you are testing a new server, point it at Let's Encrypt's staging endpoint with the global option `acme_ca https://acme-staging-v02.api.letsencrypt.org/directory`; staging certificates are not trusted by browsers, but staging's rate limits are generous, and your production limits stay untouched until everything works.

**To rebuild it in any language:** derive, at load time and from the loaded config alone, the set of names each server answers to (site addresses and top-level host matchers); skip servers that listen only on the HTTP port and names the user configured explicitly; classify each name as uncertifiable, internal or public by the rules above; put public names under issuers in order (Let's Encrypt, then ZeroSSL when an email is known) and internal ones under a local CA; enable TLS on HTTPS servers; and serve 308 redirects on the HTTP port for every managed name, placed after the user's host routes and before their catch-all. Never write any of this back into the user's config.

Your turn. Write the classifier that automatic HTTPS runs over Efua's addresses before anything else happens.

```go-exercise
//! task: Before dwa serves a single request, automatic HTTPS decides, for every site address, whether to fetch a public certificate, make one from the internal CA, or do nothing. Write `classify` for Caddyfile site addresses, with the default issuers and http_port 80. In order: an http:// address is skipped; an address with no hostname is skipped; an address on port 80 is skipped; a name that cannot be certified at all is skipped; an IP address or an internal name (localhost, .localhost, .local, .internal, .home.arpa) gets an internal certificate; a wildcard that is not exactly one left-most "*." label on a name of three or more labels gets an internal certificate; everything else is public.
//! expect: bonwire.example          public
//! expect: akosua-kente.example     public
//! expect: *.bonwire.example        public
//! expect: http://bonwire.example   none (http:// address)
//! expect: :8080                    none (no hostname)
//! expect: bonwire.example:80       none (HTTP port only)
//! expect: localhost:8443           internal
//! expect: ledger.dwa.internal      internal
//! expect: 203.0.113.10             internal
//! expect: *.*.bonwire.example      internal
//! expect: sub.*.bonwire.example    none (name cannot be certified)
//! hint: net.SplitHostPort separates "localhost:8443"; net.ParseIP recognizes an IP; the helpers qualifiesForCert and isInternal are written for you.
package main

import (
	"fmt"
	"net"
	"strings"
)

var _ = net.ParseIP

// qualifiesForCert: can any certificate name this subject?
func qualifiesForCert(s string) bool {
	return strings.TrimSpace(s) != "" &&
		!strings.HasPrefix(s, ".") && !strings.HasSuffix(s, ".") &&
		(!strings.Contains(s, "*") || strings.HasPrefix(s, "*.") || s == "*") &&
		!strings.ContainsAny(s, "()[]{}<> \t\n\"\\!@#$%^&|;'+=")
}

// isInternal: names and addresses no public CA will certify.
func isInternal(s string) bool {
	s = strings.ToLower(s)
	for _, suffix := range []string{".localhost", ".local", ".internal", ".home.arpa"} {
		if strings.HasSuffix(s, suffix) {
			return true
		}
	}
	return s == "localhost"
}

// classify should say what automatic HTTPS does for one Caddyfile site
// address, with http_port 80 and the default issuers: "public",
// "internal", or "none (reason)" with one of the reasons
// "http:// address", "no hostname", "HTTP port only",
// "name cannot be certified".
func classify(addr string) string {
	return "public"
}

func main() {
	for _, a := range []string{
		"bonwire.example",
		"akosua-kente.example",
		"*.bonwire.example",
		"http://bonwire.example",
		":8080",
		"bonwire.example:80",
		"localhost:8443",
		"ledger.dwa.internal",
		"203.0.113.10",
		"*.*.bonwire.example",
		"sub.*.bonwire.example",
	} {
		fmt.Printf("%-24s %s\n", a, classify(a))
	}
}
```

```go-solution
package main

import (
	"fmt"
	"net"
	"strings"
)

// qualifiesForCert: can any certificate name this subject?
func qualifiesForCert(s string) bool {
	return strings.TrimSpace(s) != "" &&
		!strings.HasPrefix(s, ".") && !strings.HasSuffix(s, ".") &&
		(!strings.Contains(s, "*") || strings.HasPrefix(s, "*.") || s == "*") &&
		!strings.ContainsAny(s, "()[]{}<> \t\n\"\\!@#$%^&|;'+=")
}

// isInternal: names and addresses no public CA will certify.
func isInternal(s string) bool {
	s = strings.ToLower(s)
	for _, suffix := range []string{".localhost", ".local", ".internal", ".home.arpa"} {
		if strings.HasSuffix(s, suffix) {
			return true
		}
	}
	return s == "localhost"
}

// classify says what automatic HTTPS does for one Caddyfile site address,
// with http_port 80 and the default issuers.
func classify(addr string) string {
	if strings.HasPrefix(addr, "http://") {
		return "none (http:// address)"
	}
	addr = strings.TrimPrefix(addr, "https://")
	host, port := addr, ""
	if h, p, err := net.SplitHostPort(addr); err == nil {
		host, port = h, p
	}
	if host == "" {
		return "none (no hostname)"
	}
	if port == "80" {
		return "none (HTTP port only)"
	}
	if !qualifiesForCert(host) {
		return "none (name cannot be certified)"
	}
	if net.ParseIP(host) != nil || isInternal(host) {
		return "internal"
	}
	if strings.Contains(host, "*") && (strings.Count(host, "*") != 1 || strings.Count(host, ".") < 2) {
		return "internal"
	}
	return "public"
}

func main() {
	for _, a := range []string{
		"bonwire.example",
		"akosua-kente.example",
		"*.bonwire.example",
		"http://bonwire.example",
		":8080",
		"bonwire.example:80",
		"localhost:8443",
		"ledger.dwa.internal",
		"203.0.113.10",
		"*.*.bonwire.example",
		"sub.*.bonwire.example",
	} {
		fmt.Printf("%-24s %s\n", a, classify(a))
	}
}
```

Think about what this decision did to the web. For twenty years, HTTPS was a thing you applied for, paid for, installed by hand and forgot to renew, and so most of the web went without it. Then a few people asked a different question: what if the secure way were the way that happens when you do nothing? Let's Encrypt made certificates free and automatic to obtain; Caddy made them automatic to *want*. The rule that achieved it fits in a page: name the gate, and the custom supplies the staff. The safest habits of any community are the ones nobody has to remember, because they are built into the way things are done.

### Letter 33: On ACME and the Ceremony of the Staff

Dear Reader,

Automatic HTTPS decided, in the last letter, that `bonwire.example` and `www.bonwire.example` should have a certificate from a public authority. Now Caddy must go and get one. There is no person at Let's Encrypt to telephone, no form to fill in, no payment. There is a protocol, ACME (Automatic Certificate Management Environment), published in 2019 as RFC 8555, and a conversation of perhaps a dozen HTTPS requests that ends with a certificate in Caddy's storage. This letter walks through that conversation message by message, as a ceremony with fixed steps, because once you have seen the steps you can debug any failure by asking which step it failed at.

In Caddy the ceremony is carried out by certmagic, and certmagic speaks the protocol through a small library by Caddy's author, `github.com/mholt/acmez/v3` (version 3.1.7 is the one certmagic 0.25.6 requires). Its code quotes the RFC section by section in its comments, which makes it an excellent companion to read beside this letter.

**The shape of the conversation**

Here is the whole ceremony for Efua's two names, from a fresh start:

```text
Caddy                                              ACME server (Let's Encrypt)
-----                                              ---------------------------
GET  directory                          ---------> 
                                        <--------- { newNonce, newAccount, newOrder,
                                                     revokeCert, keyChange, renewalInfo, meta }
HEAD newNonce                           ---------> 
                                        <--------- Replay-Nonce: n1
POST newAccount   (signed with jwk)     ---------> { termsOfServiceAgreed, contact }
                                        <--------- 201, Location: <account URL>   Replay-Nonce: n2
POST newOrder     (signed, kid)         ---------> { identifiers: bonwire.example, www.bonwire.example }
                                        <--------- order: pending, authorizations [A1, A2], finalize URL
POST A1  (POST-as-GET)                  ---------> 
                                        <--------- authz: pending, challenges [http-01, tls-alpn-01, dns-01]
   ...prepare the proof for one challenge (Letter 34)...
POST <challenge URL>  {}                ---------> "I am ready; come and check"
                                        <--------- challenge: processing
                     the server checks bonwire.example from outside
POST A1  (POST-as-GET, polling)         ---------> 
                                        <--------- authz: valid
   ...the same for A2 (www)...
POST <order URL>  (POST-as-GET)         ---------> 
                                        <--------- order: ready
POST finalize   { csr }                 ---------> 
                                        <--------- order: processing (then valid, certificate URL)
POST <certificate URL>  (POST-as-GET)   ---------> 
                                        <--------- application/pem-certificate-chain
```

Every arrow on the left is an HTTPS request to the ACME server. Every one but the first two is a POST, and every POST is signed. Let us take the pieces in turn.

**The directory: one URL to learn all the others**

A client needs to know one URL only. For Let's Encrypt's production service it is `https://acme-v02.api.letsencrypt.org/directory`; for its staging service, `https://acme-staging-v02.api.letsencrypt.org/directory`; for ZeroSSL, `https://acme.zerossl.com/v2/DV90`. A GET to it returns a JSON object naming the URL of each operation. acmez's `Directory` type lists the fields exactly:

```go
type Directory struct {
	NewNonce    string         `json:"newNonce"`
	NewAccount  string         `json:"newAccount"`
	NewOrder    string         `json:"newOrder"`
	NewAuthz    string         `json:"newAuthz,omitempty"`
	RevokeCert  string         `json:"revokeCert"`
	KeyChange   string         `json:"keyChange"`
	RenewalInfo string         `json:"renewalInfo,omitempty"` // RFC 9773
	Meta        *DirectoryMeta `json:"meta,omitempty"`
}
```

This is Law I in another man's house: the server describes itself as data, and the client follows the data rather than hard-coding paths. That is why one ACME client can talk to Let's Encrypt, ZeroSSL, a company's private CA, or Caddy's own `acme_server` (Letter 37) without change.

**Signed requests: JWS**

ACME does not use passwords or API keys. Each account *is* a key pair, generated by the client, and every POST is signed with the account's private key, in the JSON Web Signature format (JWS). The body of every POST looks like this:

```json
{
  "protected": "<base64url of the protected header>",
  "payload":   "<base64url of the request JSON>",
  "signature": "<base64url of the signature over protected.payload>"
}
```

sent with `Content-Type: application/jose+json`. The protected header, before encoding, holds four things, and acmez builds it as a plain string in this order:

```text
{"alg":"ES256","kid":"<account URL>","nonce":"<a fresh nonce>","url":"<the URL being posted to>"}
```

`alg` names the signature algorithm (`ES256` for a P-256 key, `RS256` for RSA). Then exactly one of `jwk` or `kid`: when creating an account, the server does not yet know the key, so the header carries the public key itself as a JWK; from then on it carries `kid`, the account's URL, and the server looks the key up. `url` repeats the URL the request is sent to, inside the signature, so that a signed request cannot be replayed against a different endpoint. And `nonce`, which deserves its own paragraph.

**Nonces: words that can be spoken once**

An attacker who records a signed request ("finalize this order", "revoke this certificate") must not be able to send it again. So every signed request carries a *nonce*, a value the server issued and will accept exactly once. The client gets its first nonce with a HEAD request to `newNonce`; after that, every response from the server carries a fresh one in its `Replay-Nonce` header, ready for the next request. If the client uses a stale or reused nonce, the server answers with an error of type `urn:ietf:params:acme:error:badNonce`, and that error response itself carries a new nonce, so the client retries with it. acmez does exactly this automatically.

**POST-as-GET**

Because every request must be signed, even reading a resource (an order, an authorization, the certificate) is done with a POST whose payload is empty: the RFC calls it POST-as-GET. It looks odd until you see the reason: the server can tell which account is asking, and refuse to show one account's orders to another.

**Account, order, authorizations**

The account is created once and kept. In Caddy's storage it lives under `acme/<issuer>/users/<email or "default">/`, holding the private key and the registration. Efua's ACME account, with her email, is stored there on dwa; if the storage is lost, Caddy creates a new account and starts again, which works but wastes rate limits and orphans the old account.

An *order* asks for a certificate for a list of identifiers. The server answers with an order object: a status, an expiry, the identifiers, a list of *authorization* URLs (one per identifier the account has not recently proved), a `finalize` URL, and later a `certificate` URL. On renewal, Caddy can add a `replaces` field naming the old certificate; that comes from ACME Renewal Information (RFC 9773), which Letter 35 will explain. An order may also name a *profile*, a newer extension; Let's Encrypt's `shortlived` profile, for example, issues certificates for 6 days. Caddy sets no profile by default.

Each *authorization* says: before I issue for `bonwire.example`, prove you control it. It carries a list of *challenges*, each a different way to prove it (HTTP-01, TLS-ALPN-01, DNS-01), each with its own URL and a random `token`. The client needs to satisfy only one challenge per authorization. Choosing and satisfying a challenge is the whole of Letter 34. For now: Caddy prepares the proof, POSTs `{}` to the challenge's URL to say "ready", and the server goes and checks from the outside. The client polls the authorization until it is `valid` or `invalid`.

**The states**

Here is the part this letter's exercise builds. Orders and authorizations move through a small set of states, defined in RFC 8555 §7.1.6. acmez's `orderIsFinished` function quotes the RFC's meaning for each order state:

```text
order:   pending --(every authorization valid)--> ready --(finalize with CSR)--> processing --> valid
            |                                                                         (certificate URL set)
            +--(any authorization invalid, or expiry)--> invalid

authorization:   pending --(a challenge succeeds)--> valid
                    |
                    +--(the challenge fails)------> invalid
```

"pending": the server does not believe the client has fulfilled the requirements. "ready": the requirements are met; submit a finalization request. "processing": the certificate is being issued; ask again later. "valid": the certificate is issued; download it. "invalid": "the certificate will not be issued. Consider this order process abandoned." The two final states, valid and invalid, never change. Finalizing an order that is not ready is refused with a 403 and the error type `orderNotReady`.

**Finalize: the CSR**

When the order is ready, the client sends the *certificate signing request*: a small signed document saying "here is the public key I want certified, and here are the names". The key in the CSR is the *certificate's* key, not the account key; they are different keys with different jobs. The payload is one field:

```json
{ "csr": "<base64url of the CSR in DER form>" }
```

acmez notes, with the RFC, that this is base64url without headers, "different from PEM". Before sending it, acmez checks that the names in the CSR match the order's identifiers exactly, because a mismatch would only be refused by the server later.

**Download**

When the order is valid, a POST-as-GET to its `certificate` URL returns the chain as `application/pem-certificate-chain`: the leaf certificate for Efua's names, followed by the intermediate that signed it. Caddy writes it to storage under `certificates/<issuer>/<name>/`, with the private key and a small JSON file of metadata beside it, and from that moment every TLS handshake for `bonwire.example` can present it.

**What Caddy adds to the ceremony**

certmagic wraps this conversation in some care of its own, all of it in your favour. Before an ACME transaction it tests that storage is writable, so that a certificate is never obtained only to be lost. It holds a lock in storage while obtaining (Letter 36), so two Caddy instances sharing storage do not both order the same certificate. It limits itself to 10 attempts per account per 10 seconds. On failure it retries with backoff, switching to staging for Let's Encrypt as Letter 32 described. And a config reload aborts transactions in flight, which is one reason not to reload in a tight loop while a certificate is being obtained.

**Where it lives:** the issuer that runs the ceremony is certmagic's `acmeissuer.go`, with the client set-up in `acmeclient.go` and accounts in `account.go`. The protocol itself is in acmez: `client.go` (`ObtainCertificate`, which runs order, challenges, finalize and download), and in its `acme/` directory, `order.go` (states and finalize), `jws.go` (signing), `http.go` (nonces and retries), `authorization.go`, `challenge.go` and `certificate.go`.

**The court: the ceremony of the grant**

No okyeame carves his own staff and declares it valid. The staff's authority comes from the stool, and the stool grants it in a ceremony with fixed steps, the same every time, so that no one can say afterwards that the staff was improperly given. The household first presents itself to the stool authority and is recognized, with its own seal: that is the account, and its key pair. Thereafter every message the household sends to the authority is sealed, and the seal is checked: a message without the household's seal, or under another household's seal, is ignored (the JWS). Each message must also carry the token the authority's attendant handed back with its last reply, and each token is honoured once only, so that a message overheard and repeated by a stranger is worthless (the nonce). The household asks for a staff for named gates (the order). For each gate the authority answers, "Show us that this gate is yours", and names the forms of proof it will accept (the authorization and its challenges). The household prepares one proof for each gate and says "we are ready"; the authority sends its own messenger to look, from outside, with its own eyes. When every gate is proved, the household presents the design of the staff it wishes to carry, sealed (the CSR); the carvers work (processing); and the finished staff, together with the authority's own token of standing that vouches for it (the intermediate), is handed over (the certificate chain). If any proof fails, the request is abandoned entire, and the household must begin a new one.

The ceremony is slow and exacting by design. What makes it bearable is that the okyeame does not perform it by hand: the household has a steward, certmagic, who knows every step and performs them all without being asked.

**The practitioner's secret:** when a certificate will not come, read Caddy's log for the *step* that failed, because each step fails differently. An error fetching the directory is a network or DNS problem on dwa's side. An `accountDoesNotExist` or a rejected account means storage was lost or the key changed. An authorization that goes `invalid` is almost always a challenge the authority could not complete from outside: wrong DNS, a closed port 80, a firewall that blocks the authority's validation servers; the problem document in the log names the URL it tried and what it got. A `rateLimited` error means stop and wait (and use staging next time). And `orderNotReady` at finalize means a client bug, not yours.

**To rebuild it in any language:** keep an account key pair and its account URL in persistent storage; learn every endpoint from the directory; sign every POST as JWS with `alg`, `nonce`, `url` and either `jwk` (account creation) or `kid`; take each response's `Replay-Nonce` for the next request and retry once on `badNonce`; read resources with POST-as-GET; drive the order through pending, ready, processing and valid, polling with backoff, abandoning on invalid; finalize with a base64url DER CSR whose names equal the order's identifiers; and store the downloaded chain with its key before using it.

Your turn. You will be the server's side of the ceremony: the state machine for an order and its authorizations, as RFC 8555 defines it. Efua orders a certificate for two names; a weaver's domain fails its proof.

```go-exercise
//! task: Run the ceremony of the staff as Let's Encrypt's side sees it. Write `apply`, the ACME order state machine of RFC 8555: authorizations go from pending to valid or invalid; when every authorization is valid the order becomes ready; one invalid authorization makes the whole order invalid; finalize (sending the CSR) is accepted only when the order is ready and moves it to processing; issuing the certificate makes it valid; valid and invalid are final. Efua orders a certificate for bonwire.example and www, and a weaver's domain fails its challenge.
//! expect: start: order pending [bonwire.example:pending www.bonwire.example:pending]
//! expect: finalize: error: 403 orderNotReady: order is pending
//! expect: valid bonwire.example: order pending [bonwire.example:valid www.bonwire.example:pending]
//! expect: valid www.bonwire.example: order ready [bonwire.example:valid www.bonwire.example:valid]
//! expect: finalize: order processing [bonwire.example:valid www.bonwire.example:valid]
//! expect: issued: order valid [bonwire.example:valid www.bonwire.example:valid]
//! expect: finalize: error: order is valid; nothing more can happen
//! expect: start: order pending [akosua-kente.example:pending]
//! expect: invalid akosua-kente.example: order invalid [akosua-kente.example:invalid]
//! expect: valid akosua-kente.example: error: order is invalid; nothing more can happen
//! hint: Split the event with strings.Cut(event, " "). Check the final states first, then switch on the kind; after a "valid", loop over all authorizations to decide whether the order is ready.
package main

import (
	"fmt"
	"strings"
)

type Authz struct {
	Identifier string
	Status     string // pending, valid, invalid
}

type Order struct {
	Status string // pending, ready, processing, valid, invalid
	Authzs []*Authz
}

func (o *Order) String() string {
	var parts []string
	for _, a := range o.Authzs {
		parts = append(parts, a.Identifier+":"+a.Status)
	}
	return "order " + o.Status + " [" + strings.Join(parts, " ") + "]"
}

// apply should move the order by one event, as an ACME server would
// (RFC 8555 §7.1.6). Events: "valid NAME" and "invalid NAME" settle a
// pending authorization; all valid makes the order ready, one invalid makes
// it invalid. "finalize" turns ready into processing, and anything else into
// the error "403 orderNotReady: order is STATUS". "issued" turns processing
// into valid. A valid or invalid order refuses every event with
// "order is STATUS; nothing more can happen".
func (o *Order) apply(event string) error {
	return nil
}

func newOrder(names ...string) *Order {
	o := &Order{Status: "pending"}
	for _, n := range names {
		o.Authzs = append(o.Authzs, &Authz{Identifier: n, Status: "pending"})
	}
	return o
}

func run(o *Order, events ...string) {
	fmt.Println("start:", o)
	for _, e := range events {
		if err := o.apply(e); err != nil {
			fmt.Printf("%s: error: %v\n", e, err)
			continue
		}
		fmt.Printf("%s: %s\n", e, o)
	}
}

func main() {
	run(newOrder("bonwire.example", "www.bonwire.example"),
		"finalize",
		"valid bonwire.example",
		"valid www.bonwire.example",
		"finalize",
		"issued",
		"finalize")
	run(newOrder("akosua-kente.example"),
		"invalid akosua-kente.example",
		"valid akosua-kente.example")
}
```

```go-solution
package main

import (
	"fmt"
	"strings"
)

type Authz struct {
	Identifier string
	Status     string // pending, valid, invalid
}

type Order struct {
	Status string // pending, ready, processing, valid, invalid
	Authzs []*Authz
}

func (o *Order) String() string {
	var parts []string
	for _, a := range o.Authzs {
		parts = append(parts, a.Identifier+":"+a.Status)
	}
	return "order " + o.Status + " [" + strings.Join(parts, " ") + "]"
}

// apply moves the order by one event, as an ACME server would (RFC 8555 §7.1.6).
func (o *Order) apply(event string) error {
	kind, ident, _ := strings.Cut(event, " ")
	if o.Status == "invalid" || o.Status == "valid" {
		return fmt.Errorf("order is %s; nothing more can happen", o.Status)
	}
	switch kind {
	case "valid", "invalid":
		if o.Status != "pending" {
			return fmt.Errorf("order is %s; authorizations are settled", o.Status)
		}
		for _, a := range o.Authzs {
			if a.Identifier != ident {
				continue
			}
			if a.Status != "pending" {
				return fmt.Errorf("authorization for %s is already %s", ident, a.Status)
			}
			a.Status = kind
			if kind == "invalid" {
				o.Status = "invalid"
				return nil
			}
			for _, b := range o.Authzs {
				if b.Status != "valid" {
					return nil
				}
			}
			o.Status = "ready"
			return nil
		}
		return fmt.Errorf("no authorization for %s", ident)
	case "finalize":
		if o.Status != "ready" {
			return fmt.Errorf("403 orderNotReady: order is %s", o.Status)
		}
		o.Status = "processing"
	case "issued":
		if o.Status != "processing" {
			return fmt.Errorf("order is %s, not processing", o.Status)
		}
		o.Status = "valid"
	default:
		return fmt.Errorf("unknown event %q", kind)
	}
	return nil
}

func newOrder(names ...string) *Order {
	o := &Order{Status: "pending"}
	for _, n := range names {
		o.Authzs = append(o.Authzs, &Authz{Identifier: n, Status: "pending"})
	}
	return o
}

func run(o *Order, events ...string) {
	fmt.Println("start:", o)
	for _, e := range events {
		if err := o.apply(e); err != nil {
			fmt.Printf("%s: error: %v\n", e, err)
			continue
		}
		fmt.Printf("%s: %s\n", e, o)
	}
}

func main() {
	run(newOrder("bonwire.example", "www.bonwire.example"),
		"finalize",
		"valid bonwire.example",
		"valid www.bonwire.example",
		"finalize",
		"issued",
		"finalize")
	run(newOrder("akosua-kente.example"),
		"invalid akosua-kente.example",
		"valid akosua-kente.example")
}
```

When I first read RFC 8555, what struck me was not its complexity but its manners. Every message is signed, so no one can speak for you. Every message carries a word that can be used once, so no one can repeat you. Every claim to a name is checked by the authority's own messenger, from outside, so no one can merely assert. And the whole exchange is described as states and transitions so plain that a dozen lines of Go can enforce them. Humanity has built ceremonies like this for as long as authority has been delegated, with seals and witnesses and tokens that can be spent once; the protocol is that old wisdom, made fast enough to run on every web server in the world, unattended, for as long as they run.

### Letter 34: On Challenges and the Proof at the Door

Dear Reader,

In the ceremony of the last letter there was one step I passed over quickly: the authority says "prove that `bonwire.example` is yours", and Caddy proves it. Everything else in ACME is bookkeeping around that moment. How can a machine in Kumasi prove to a machine in another country that it controls a name, without either side trusting the other? The answer is a small piece of cryptography and three ways of showing it, and it is short enough to compute by hand. By the end of this letter you will have computed, with real hashes, the exact strings Caddy would show Let's Encrypt for Efua's shop.

**What "control" means**

A certificate says: whoever holds this private key may speak for `bonwire.example`. The authority cannot know who *owns* a name in a legal sense. What it can check is that whoever is asking for the certificate also controls something only the name's controller could control: what the name's web server says on port 80, what it presents on port 443, or what the name's DNS says. Each of those is a *challenge type*. The authority gives a random value, the asker places a value derived from it where the authority can look, and the authority looks, from outside, over the public internet.

But if the asker places only the random value the authority gave, a thief who saw the value could place it for his own account. So the value placed must bind together two things: the authority's random token *and* the account that is asking. That binding is the *key authorization*.

**The thumbprint of a key**

The account is a public key, and the binding needs a short, fixed string that identifies it. RFC 7638 defines one: the *JWK thumbprint*. You write the public key as a JSON Web Key, keeping only its required members, in a canonical form, and hash it. For an elliptic-curve key like Efua's (P-256), the required members are four, and the canonical form puts them in lexicographic order of their names, with no whitespace at all:

```text
{"crv":"P-256","kty":"EC","x":"<base64url of X>","y":"<base64url of Y>"}
```

`crv` before `kty` before `x` before `y`: alphabetical, not the order people usually write (`kty` first). For an RSA key the members are `e`, `kty`, `n`, in that order. The thumbprint is the SHA-256 of those exact bytes, encoded in base64url without padding: 43 characters. acmez, the ACME library under Caddy, writes the JWK with a format string in precisely this order, and a comment above it says "Field order is important. See https://tools.ietf.org/html/rfc7638#section-3.3".

Why so strict? Because two programs, written in different languages by people who never met, must produce *the same bytes* from the same key, or their hashes differ and the proof fails. JSON normally allows any member order and any whitespace; for hashing, all that freedom must be removed. RFC 7638 publishes an example RSA key whose thumbprint is `NzbLsXh8uDCcd-6MNwXF4W_7noWXFZAfHkxZsRGC9Xs`; the exercise checks your canonical form against it before using it on Efua's key.

**The key authorization**

With a thumbprint, the binding is one line:

```text
keyAuthorization = token + "." + thumbprint(accountKey)
```

The token is the authority's random value for this challenge. The thumbprint is the asker's account. A thief who copies the token cannot produce Efua's key authorization without Efua's account key; and when he asks with his own account, the authority computes the key authorization with *his* thumbprint, which will not match what Efua's server shows. And since the authority already knows the account's public key from the signed requests, it can compute the expected value itself.

For Efua's fixed key in this letter's exercise and a token of `LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0`, the thumbprint is `PsYlW_L6Ol7reCw7vJx9insg7HjFnrZ1O41aPzMWJuY`, and so the key authorization is:

```text
LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0.PsYlW_L6Ol7reCw7vJx9insg7HjFnrZ1O41aPzMWJuY
```

I computed those with the exercise's solution and then again with an independent implementation, the `golang.org/x/crypto/acme` package's `JWKThumbprint` and `HTTP01ChallengeResponse`; both gave the same strings.

**Three doors for the proof**

Now, where is the key authorization shown? That is what distinguishes the three challenge types.

**HTTP-01, on port 80.** The authority makes a plain HTTP request:

```text
GET /.well-known/acme-challenge/LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0 HTTP/1.1
Host: bonwire.example
```

and expects the body to be the key authorization, exactly. Caddy answers this on its HTTP port before any of your routes run: the path prefix `/.well-known/acme-challenge` is handled by certmagic. This is one reason automatic HTTPS needs port 80 open even though your sites are HTTPS. HTTP-01 cannot prove a wildcard name.

**TLS-ALPN-01, on port 443.** The authority opens a TLS connection to `bonwire.example:443`, offering a special application protocol named `acme-tls/1` in the ALPN extension of its ClientHello. A server solving the challenge answers with a special self-signed certificate for the name, carrying a critical extension called `acmeIdentifier` (OID 1.3.6.1.5.5.7.1.31) whose value is the SHA-256 of the key authorization. The authority checks that hash and closes the connection; no HTTP is spoken. Caddy builds that certificate on the fly when the `acme-tls/1` handshake arrives (acmez's `TLSALPN01ChallengeCert`, defined by RFC 8737). This proof needs only port 443. It also cannot prove a wildcard.

**DNS-01, in the DNS.** The asker publishes a TXT record:

```text
_acme-challenge.bonwire.example.  TXT  "QXrYxVkatfxjcEUHsPbAGQt3Jyt3CTcbytyRmiITyxI"
```

whose value is base64url(SHA-256(key authorization)). The authority looks it up. This proof needs no open port at all, works for servers behind firewalls, and is **the only challenge Let's Encrypt accepts for wildcard names**. It needs the ability to change DNS records automatically, so Caddy needs a DNS provider plugin for Efua's DNS host; none are in the standard build. They live under `github.com/caddy-dns/` and are added with `xcaddy` or `caddy add-package`.

Here is the comparison:

```text
            where             port   wildcards   needs
HTTP-01     a URL path        80     no          port 80 reachable from outside
TLS-ALPN-01 a TLS handshake   443    no          port 443 reachable from outside
DNS-01      a TXT record      none   yes         a DNS provider plugin and API credentials
```

**How Caddy chooses**

By default HTTP-01 and TLS-ALPN-01 are both enabled. Caddy picks one at random for an authorization, and learns over time which one works for this server, preferring it afterwards. If one fails, it tries the other before giving up on the authorization. When you enable DNS-01, the other two are disabled by default, since a server that needs DNS-01 usually cannot be reached on 80 or 443.

In JSON the settings sit in the ACME issuer under `challenges`, with keys `http`, `tls-alpn` (with a hyphen) and `dns`. In the Caddyfile you would enable DNS for one site with `tls { dns <provider> ... }`, or for all sites with the global `acme_dns` or `dns` option. If your DNS host is awkward to automate, `_acme-challenge.bonwire.example` may be a CNAME pointing into a zone you can automate, and `dns_challenge_override_domain` tells Caddy where to write.

**Proof in a cluster**

One detail shows how well this was thought through. Suppose Efua someday runs two Caddy instances behind one address, sharing storage (Letter 36). Instance A orders the certificate, but the authority's HTTP request for the token arrives at instance B. B never received the challenge. certmagic handles it: before telling the authority it is ready, the solving instance writes the challenge details into shared storage (under a `challenge_tokens` key for the issuer), and any instance that receives a request for `/.well-known/acme-challenge/...` checks storage for the token and answers. The source's comment says it in one sentence: "the only two requirements for cluster operation are sharing sync and storage". Law VII, keep state in storage and not in the process, makes even the proof portable.

**A worked case: the week port 80 was closed**

Let me put the three doors to work at dwa. One week the cooperative's internet provider, tidying its network, began dropping inbound connections to port 80 at its router, and told nobody. Port 443 was untouched. What happens to Efua's certificates?

Nothing happens to them, and the reason is in the defaults above. When `api.bonwire.example` came due for renewal, Caddy picked a challenge at random. Suppose it picked HTTP-01: the authority's messenger knocked on port 80, found no one, and the authorization failed. Caddy's rule on failure is to retry once, then switch challenge type, then try the next issuer, and only then back off (Letter 32). So the next attempt went through TLS-ALPN-01 on 443 and succeeded, and Caddy, which learns which challenge works for a server, preferred that one afterwards. The renewal arrived on time.

What did break was quieter. Every customer who typed `http://bonwire.example` reached port 80, the port of the automatic redirect, and waited for a connection that never came. The two default challenges are redundancy for *issuance*, not for your visitors; watch port 80 for its own sake.

The second thing to understand is how often the proof will be asked for. An authority that has seen Efua prove control of a name may accept that proof again for a while without a new challenge: the *authorization* is reused. Let's Encrypt has published how that reuse will shrink: from 2027-02-10 an authorization is reused for 10 days, and from 2028-02-16 for 7 hours. Put that beside the lifetimes of the next letter. With certificates renewed every few weeks and authorizations remembered for hours, nearly every renewal will need a fresh proof at the door. A server that was reachable on the day it was set up, and later lost both doors behind a new firewall, used to fail only at the first ceremony after its old authorizations lapsed; soon it will fail at every ceremony. Reachability from outside is no longer a step you take once. It is a property you keep, like a correct clock and a writable disk.

And the ledger? `ledger.dwa.internal` never faces any of this. Its staff comes from the household's own seal (Letter 37), and no outside messenger is sent to a door the outside world cannot reach.

**Where it lives:** the challenge strings are in acmez's `acme/challenge.go` (`HTTP01ResourcePath`, `DNS01TXTRecordName`, `DNS01KeyAuthorization`), the thumbprint in `acme/jws.go` (`jwkEncode`, `jwkThumbprint`), the TLS-ALPN certificate in `tlsalpn01.go`. In certmagic, `httphandlers.go` answers HTTP-01 requests, `solvers.go` holds the solvers including the distributed one, and `handshake.go` serves the TLS-ALPN certificate. Caddy's `ChallengesConfig` is in `modules/caddytls/automation.go`.

**The court: the proof at the door**

When the stool authority must decide whether a gate truly belongs to the household that asks for a staff, it does not accept the household's word, and it does not send a letter to the household (the household could answer any letter). It sends its own messenger to the gate itself, with a sign: a phrase chosen fresh that morning. "When my messenger comes, let him find this phrase, joined with your household's mark, written on the gate." Only someone who controls the gate can write on it. The phrase alone would not do: a passer-by who overheard it could write it on a gate he does not own, for a household he favours. Joined with the household's mark, which only that household can make and which the authority already knows from the household's seal, the writing proves both things at once: this gate, this household.

The gate has more than one face. The messenger may read the writing on the outer door (HTTP-01, port 80), or ask the okyeame standing at the inner door to show it in a special greeting reserved for messengers (TLS-ALPN-01), or consult the town's register of who answers for which compound, where a household may enter a line (DNS-01). Only the register can speak for every compound in a whole quarter at once (a wildcard), because no messenger can visit every door of a quarter. And when a household keeps several gates staffed by different linguists, they share one record book, so whichever linguist the messenger meets can find the phrase and show it.

**The practitioner's secret:** most failed challenges are failed *reachability*, not failed cryptography. Test from outside your network, as the authority will: `curl -i http://bonwire.example/.well-known/acme-challenge/test` should reach *your* Caddy (a 404 from Caddy is fine; a timeout or someone else's server is not). An IPv6 AAAA record pointing at a machine that does not serve the name is a classic: the authority may try IPv6 first and fail. And never put anything in front of Caddy on port 80 that redirects `/.well-known/acme-challenge/` elsewhere.

**To rebuild it in any language:** compute the account key's JWK with only the required members in lexicographic order and no whitespace (EC: crv, kty, x, y with coordinates padded to the curve size; RSA: e, kty, n), hash with SHA-256, base64url without padding; form the key authorization as `token.thumbprint`; serve it as the exact body of `/.well-known/acme-challenge/<token>` on port 80, or as the SHA-256 inside a critical `acmeIdentifier` extension of a self-signed certificate offered only to `acme-tls/1` handshakes on 443, or as base64url(SHA-256) in the TXT record `_acme-challenge.<name>`; put pending challenges in shared storage so any instance can answer.

Your turn. Efua's account key is fixed in this exercise, made from a seed, so the answers are the same on every machine. Compute the thumbprint, the key authorization and the DNS value, and check your canonical JSON against RFC 7638's own published example first.

```go-exercise
//! task: Prove Efua's control of bonwire.example the way certmagic does. Her ACME account key is fixed here (made from a seed) so the answers never change. Write the RFC 7638 JWK thumbprint (the required members only, in lexicographic order, no whitespace, SHA-256, base64url without padding), the key authorization (token, a dot, the thumbprint), and the DNS-01 TXT value (base64url of SHA-256 of the key authorization). The first line checks your canonical form against RFC 7638's own published example.
//! expect: RFC 7638 example: NzbLsXh8uDCcd-6MNwXF4W_7noWXFZAfHkxZsRGC9Xs
//! expect: jwk: {"crv":"P-256","kty":"EC","x":"gIdqFrPSjuKklWwX6QcSTE2QteTFdjMCgih7evNQlqU","y":"gnJ6WcvbLxKa1rFrosEHPFNCxWG4lza7sVEFAvrnHuQ"}
//! expect: thumbprint: PsYlW_L6Ol7reCw7vJx9insg7HjFnrZ1O41aPzMWJuY
//! expect: http-01: GET /.well-known/acme-challenge/LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0
//! expect: http-01 body: LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0.PsYlW_L6Ol7reCw7vJx9insg7HjFnrZ1O41aPzMWJuY
//! expect: dns-01: _acme-challenge.bonwire.example TXT QXrYxVkatfxjcEUHsPbAGQt3Jyt3CTcbytyRmiITyxI
//! hint: For an EC key the members are crv, kty, x, y in that order; base64.RawURLEncoding has no padding; sha256.Sum256 returns an array, so slice it with [:].
package main

import (
	"crypto/ecdh"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
)

var b64 = base64.RawURLEncoding

// jwkP256 should be the account key's public JWK with only the required
// members, in lexicographic order and without whitespace (RFC 7638 §3).
// This version writes them in the order people usually type them.
func jwkP256(pub []byte) string {
	x, y := pub[1:33], pub[33:65] // pub is 0x04 || X || Y
	return fmt.Sprintf(`{"kty": "EC", "crv": "P-256", "x": "%s", "y": "%s"}`, b64.EncodeToString(x), b64.EncodeToString(y))
}

// thumbprint should be base64url(SHA-256(the canonical JWK)), unpadded.
func thumbprint(jwk string) string {
	return b64.EncodeToString([]byte(jwk))[:43]
}

// keyAuthorization joins the challenge token and the account key's thumbprint.
func keyAuthorization(token, thumb string) string { return token }

// dnsValue is what goes in the _acme-challenge TXT record: base64url(SHA-256(keyAuth)).
func dnsValue(keyAuth string) string {
	return keyAuth
}

func main() {
	// RFC 7638's own example RSA key, to prove the canonical form.
	n := "0vx7agoebGcQSuuPiLJXZptN9nndrQmbXEps2aiAFbWhM78LhWx4cbbfAAtVT86zwu1RK7aPFFxuhDR1L6tSoc_BJECPebWKRXjBZCiFV4n3oknjhMstn64tZ_2W-5JsGY4Hc5n9yBXArwl93lqt7_RN5w6Cf0h4QyQ5v-65YGjQR0_FDW2QvzqY368QQMicAtaSqzs8KJZgnYb9c7d0zgdAZHzu6qMQvRL5hajrn1n91CbOpbISD08qNLyrdkt-bFTWhAI4vMQFh6WeZu0fM4lFd2NcRwr3XPksINHaQ-G_xBniIqbw0Ls1jF44-csFCur-kEgU8awapJzKnqDKgw"
	fmt.Println("RFC 7638 example:", thumbprint(`{"e":"AQAB","kty":"RSA","n":"`+n+`"}`))

	// Efua's account key, fixed so the answers never change.
	seed := sha256.Sum256([]byte("Bonwire Kente Weavers' Cooperative, account key"))
	key, err := ecdh.P256().NewPrivateKey(seed[:])
	if err != nil {
		panic(err)
	}
	jwk := jwkP256(key.PublicKey().Bytes())
	thumb := thumbprint(jwk)
	token := "LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0"
	ka := keyAuthorization(token, thumb)

	fmt.Println("jwk:", jwk)
	fmt.Println("thumbprint:", thumb)
	fmt.Println("http-01: GET /.well-known/acme-challenge/" + token)
	fmt.Println("http-01 body:", ka)
	fmt.Println("dns-01: _acme-challenge.bonwire.example TXT", dnsValue(ka))
}
```

```go-solution
package main

import (
	"crypto/ecdh"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
)

var b64 = base64.RawURLEncoding

// jwkP256 is the account key's public JWK with only the required members,
// in lexicographic order and without whitespace (RFC 7638 §3).
func jwkP256(pub []byte) string {
	x, y := pub[1:33], pub[33:65] // pub is 0x04 || X || Y
	return fmt.Sprintf(`{"crv":"P-256","kty":"EC","x":"%s","y":"%s"}`, b64.EncodeToString(x), b64.EncodeToString(y))
}

// thumbprint is base64url(SHA-256(the canonical JWK)).
func thumbprint(jwk string) string {
	sum := sha256.Sum256([]byte(jwk))
	return b64.EncodeToString(sum[:])
}

// keyAuthorization joins the challenge token and the account key's thumbprint.
func keyAuthorization(token, thumb string) string { return token + "." + thumb }

// dnsValue is what goes in the _acme-challenge TXT record: base64url(SHA-256(keyAuth)).
func dnsValue(keyAuth string) string {
	sum := sha256.Sum256([]byte(keyAuth))
	return b64.EncodeToString(sum[:])
}

func main() {
	// RFC 7638's own example RSA key, to prove the canonical form.
	n := "0vx7agoebGcQSuuPiLJXZptN9nndrQmbXEps2aiAFbWhM78LhWx4cbbfAAtVT86zwu1RK7aPFFxuhDR1L6tSoc_BJECPebWKRXjBZCiFV4n3oknjhMstn64tZ_2W-5JsGY4Hc5n9yBXArwl93lqt7_RN5w6Cf0h4QyQ5v-65YGjQR0_FDW2QvzqY368QQMicAtaSqzs8KJZgnYb9c7d0zgdAZHzu6qMQvRL5hajrn1n91CbOpbISD08qNLyrdkt-bFTWhAI4vMQFh6WeZu0fM4lFd2NcRwr3XPksINHaQ-G_xBniIqbw0Ls1jF44-csFCur-kEgU8awapJzKnqDKgw"
	fmt.Println("RFC 7638 example:", thumbprint(`{"e":"AQAB","kty":"RSA","n":"`+n+`"}`))

	// Efua's account key, fixed so the answers never change.
	seed := sha256.Sum256([]byte("Bonwire Kente Weavers' Cooperative, account key"))
	key, err := ecdh.P256().NewPrivateKey(seed[:])
	if err != nil {
		panic(err)
	}
	jwk := jwkP256(key.PublicKey().Bytes())
	thumb := thumbprint(jwk)
	token := "LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0"
	ka := keyAuthorization(token, thumb)

	fmt.Println("jwk:", jwk)
	fmt.Println("thumbprint:", thumb)
	fmt.Println("http-01: GET /.well-known/acme-challenge/" + token)
	fmt.Println("http-01 body:", ka)
	fmt.Println("dns-01: _acme-challenge.bonwire.example TXT", dnsValue(ka))
}
```

Sit for a moment with how little is being exchanged. No passport, no signature on paper, no phone call: a forty-three character token, a forty-three character fingerprint of a key, a dot between them, and an authority that looks for that string at a door only the name's keeper can write on. From that, a stranger on another continent can vouch to every browser on Earth that this server speaks for this name. The proof is perfect not because anyone is trusted, but because everything that matters has been made checkable. That is the deepest idea in all of public-key cryptography, and here it is, small enough to compute in a browser.

### Letter 35: On Renewal and the Staff That Grows Old

Dear Reader,

A certificate is not a deed of ownership; it is a lease. Efua's certificate for `bonwire.example` says, in two fields, the first and the last moment it may be trusted: `NotBefore` and `NotAfter`. After `NotAfter`, every browser in the world will refuse it, with a full-page warning that sends her customers away. So the certificate must be replaced before then, every time, forever, without anyone remembering to do it. This letter is about *when* Caddy replaces it, a rule that fits in one line, and about why the lines are getting shorter every year.

**Why leases, and why short ones**

Why do certificates expire at all? Because the world changes after they are issued. A key may be stolen; a domain may be sold to someone else; a company may be wound up. Revocation, the mechanism for cancelling a certificate early, has never worked well on the web: browsers mostly cannot afford to ask, during every handshake, whether a certificate has been cancelled. Let's Encrypt turned off its OCSP responders, the online service that answered that question, on 2025-08-06; it publishes revocations only in lists (CRLs) now, and its certificates carry no OCSP address for Caddy to staple. The dependable way to limit the damage of a stale certificate is to make sure no certificate lives long. A certificate that lives 45 days can be wrong for at most 45 days.

So lifetimes are shrinking, and Let's Encrypt has published the dates:

```text
today          90 days   ("classic" profile)
2026-05-13     45 days available on request ("tlsserver" profile)
2027-02-10     classic becomes 64 days; an authorization is reused for 10 days
2028-02-16     classic becomes 45 days; an authorization is reused for 7 hours
               ("shortlived" profile: 6 days, on request)
```

Shorter lifetimes are only bearable if renewal is automatic and reliable. That is the bargain Let's Encrypt made with the world, and Caddy keeps its side of it.

**The rule: renew when a third remains**

Every 10 minutes, certmagic's maintenance loop looks at every managed certificate in its cache and asks one question: does this need renewing now? The basic answer is a ratio. The *renewal window* is the last part of the certificate's lifetime, and its size is the `renewal_window_ratio`, by default **one third**. When the current time enters that last third, the certificate is renewed.

Here is the function, from certmagic's `certificates.go`, almost exactly:

```go
func currentlyInRenewalWindow(notBefore, notAfter time.Time, renewalWindowRatio float64) bool {
	if notAfter.IsZero() {
		return false
	}
	lifetime := notAfter.Sub(notBefore)
	if renewalWindowRatio == 0 {
		renewalWindowRatio = DefaultRenewalWindowRatio
	}
	renewalWindow := time.Duration(float64(lifetime) * renewalWindowRatio)
	renewalWindowStart := notAfter.Add(-renewalWindow)
	return time.Now().After(renewalWindowStart)
}
```

Seven lines, and every one plain. The `notAfter` passed in is not quite the field from the certificate. It comes through a small function, `expiresAt`, which adds back one second: the time fields in a certificate have one-second resolution, so a certificate whose `NotAfter` reads 07:59:59 is valid until the end of that second, which is 08:00:00. So a certificate whose `NotAfter` is written one second short of a round number has exactly that round lifetime. Such care with one second is the mark of code written by people who have been bitten.

So, for a 90-day certificate issued to Efua at 08:00 UTC on 2026-12-10:

```text
NotBefore            2026-12-10 08:00:00
NotAfter             2027-03-10 07:59:59      expiresAt: 2027-03-10 08:00:00
lifetime             90 days
renewal window       the last 30 days
renew from           2027-02-08 08:00          (day 60)
```

And the same rule over the coming lifetimes:

```text
lifetime    window          renew from (issued at NotBefore)
90 days     last 30 days    day 60
64 days     last 21d 8h     day 42 and 16 hours
45 days     last 15 days    day 30
 6 days     last 2 days     day 4
```

Let's Encrypt's own advice, for clients that do not use ARI, is to renew at about two-thirds of the lifetime. One third remaining *is* two-thirds elapsed: Caddy's default already agrees with it at every lifetime, without anyone changing a setting.

**ARI: the authority's own advice**

A fixed ratio has one weakness. Sometimes the authority knows something the client does not: that it must revoke a batch of certificates next Tuesday because of a mistake in issuance, or that it would like renewals spread out to avoid a stampede. For that there is ACME Renewal Information (ARI), RFC 9773, supported by Caddy since 2.8. The ACME directory names a `renewalInfo` endpoint; for each certificate the client asks it, and the authority answers with a *suggested window*:

```json
{
  "suggestedWindow": {
    "start": "2027-01-20T00:00:00Z",
    "end":   "2027-01-21T00:00:00Z"
  }
}
```

and a `Retry-After` header saying when to ask again. The client picks a random moment inside the window (randomness spreads a thousand clients across the window instead of all renewing at its first second) and renews then. When it orders the replacement, it names the old certificate in the order's `replaces` field, so the authority knows the request is a renewal and not a new demand.

certmagic combines ARI with the ratio in a fixed order, and the order is the design:

```text
1. ARI has selected a time, and now is past (selected time - one check interval)  -> renew  ("ari")
2. ARI says not yet, but we are in the last 1/20 of the lifetime                  -> renew  ("emergency")
3. the configured ratio says so (last 1/3 by default)                              -> renew  ("ratio")
4. last 1/50 of the lifetime, or less than 5 check intervals (50 minutes) left    -> renew  ("imminent")
5. otherwise                                                                       -> wait
```

Read it carefully, because it encodes a principle: **ARI can only make renewal earlier, never later.** If ARI suggests a time before the last third, step 1 renews early. If ARI suggests a time *after* the ratio's window opens, step 3 renews anyway. Step 2 is belt and braces for a configured ratio smaller than 1/20: the source's comment says the expiry date is always given heed, so that a bug in ARI, on either side, can never take a site down. The subtraction of one check interval in step 1 is there because the loop wakes only every ten minutes; renewing at the last wake-up *before* the selected time is closer to the authority's wish than renewing at the first wake-up after it. And step 4 protects certificates with very short lifetimes, or a misconfigured ratio: whatever else, renew when fifty minutes remain.

**What happens while renewing**

Renewal is the ceremony of Letter 33 again, under the same storage lock as obtaining (Letter 36), so two instances sharing storage do not both renew. The old certificate keeps being served until the new one is in storage and in the cache; then the swap is immediate, and connections already open continue undisturbed. If renewal fails, Caddy retries with the backoff of Letter 32, up to a day between attempts, and the old certificate, still valid, keeps working. A failure at day 60 of a 90-day certificate leaves thirty days of retries before anyone's browser notices, which is why the window is a third and not a tenth: the window is the margin for things going wrong.

Efua can change the ratio, globally with the `renewal_window_ratio` option or per site in the `tls` directive. She should not need to.

**The margin in days, and the clock that measures it**

The ratio keeps the *proportion* of the margin constant. It cannot keep its *length*. Read the rule again as days of grace, the time Caddy has to keep retrying before a browser sees an expired certificate:

```text
lifetime   ratio window (1/3)   ARI emergency (1/20)   imminent (1/50)
90 days    30 days              4 days 12 h            1 day 19 h 12 m
64 days    21 days 8 h          3 days 4 h 48 m        1 day 6 h 43 m
45 days    15 days              2 days 6 h             21 h 36 m
 6 days     2 days              7 h 12 m               2 h 52 m
```

Thirty days of margin covers almost any trouble: a DNS mistake noticed next week, a firewall change, a long holiday. Fifteen days still covers a fortnight. But on the six-day `shortlived` profile the whole margin is two days, which is one long weekend in which the authority has an outage, or dwa's line is down, and the certificate has expired by Monday. Short lifetimes are safer for the web and less forgiving for the operator. Choose a short profile only when you have monitoring that would reach a person well within the margin.

The other thing the rule depends on is in its last line: `time.Now()`. Every decision in this letter compares the certificate's dates with dwa's own clock. Picture the morning after a long power cut in Kumasi, on a small machine whose clock battery has died. It boots believing it is some day long past. To that clock every certificate is young, no window is open, and Caddy renews nothing, while the real calendar runs on toward `NotAfter`. A clock that runs ahead makes the opposite mistake: renewals too early and, if it runs far enough, certificates that look expired while they are still good. Caddy cannot detect either; like every program, it trusts the operating system's clock. So keep dwa's clock synchronized from the network (on a systemd machine, `timedatectl` reports whether it is), and after any long outage check the date before you check anything else.

**Where it lives:** in certmagic, `certificates.go` holds `certNeedsRenewal`, `currentlyInRenewalWindow` and `expiresAt`; `maintain.go` holds the maintenance loop and the constants `DefaultRenewCheckInterval` (10 minutes) and `DefaultRenewalWindowRatio` (1/3); the ARI client is acmez's `acme/ari.go`. ARI can be switched off through certmagic's `Config`, in `config.go`.

**The court: the staff re-presented**

The linguist's staff does not keep its force forever. In our court, by the custom of this book, it must be re-presented to the stool authority and renewed before its season ends, and the household does not wait for the last day to do it. The steward of the household keeps a count: when two-thirds of the staff's season has passed, he begins the renewal, leaving the last third as a margin, because the authority's carvers may be busy, a messenger may be delayed on the road, the ceremony may need to be repeated. Throughout, the okyeame at the gate goes on carrying the old staff, whose force is undiminished until the season's very end, and the moment the new staff arrives it is put into his hand. No petitioner ever sees a gate without a staff.

Sometimes the authority sends word ahead: "re-present your staff in the week after the festival", because it must recall a whole batch of staffs carved by a careless hand, or because it wishes the households to come in turns rather than all at once. A wise steward obeys such word when it asks him to come *earlier* than his count; but if the word were to ask him to wait past the margin he keeps, he trusts his count over the message, because a message can be mistaken and the end of a season cannot. And the steward checks his count each time he passes the storeroom, every ten minutes, so the renewal begins within minutes of its due time, whatever else is happening in the house.

**The practitioner's secret:** you can see exactly when Caddy will renew. The certificate is a file in storage: on a systemd install, `/var/lib/caddy/.local/share/caddy/certificates/acme-v02.api.letsencrypt.org-directory/bonwire.example/bonwire.example.crt`. Run `openssl x509 -in <that file> -noout -dates`, take a third of the lifetime off `notAfter`, and you have the date. If you monitor certificates from outside, alert when fewer than about 20 percent of the lifetime remains, not one third; between one third and one fifth, Caddy is retrying, and that is normal; below that, something has been failing for days and needs a human.

**To rebuild it in any language:** wake on a fixed interval (Caddy uses 10 minutes) and, for each certificate, compute expiry as NotAfter plus the rest of its last second; renew if an ARI-selected time less one interval has passed, if within the last 1/20 when ARI is in use, if within the configured window (default the last third), or if within the last 1/50 or five intervals; renew under a storage lock, keep serving the old certificate until the new one is stored, retry with capped backoff, and send `replaces` with ARI.

Your turn. Compute the renewal dates for the lifetimes Let's Encrypt has announced, then make four decisions about Efua's 90-day certificate, two with an ARI window and two without.

```go-exercise
//! task: Compute when dwa's staffs must be re-presented. Write `expiresAt` (NotAfter has one-second resolution, so add the second back), `windowStart` (the last `ratio` of the lifetime from NotBefore to expiry) and `needsRenewal` in certmagic's order: ARI's selected time less one 10-minute check interval; with ARI, the emergency last 1/20; the default last 1/3; finally the last 1/50 or under five check intervals. The program prints renewal dates for Let's Encrypt's 90-, 64- and 45-day lifetimes and a 6-day short-lived certificate, then four decisions for Efua's 90-day certificate.
//! expect: classic 90d: expires 2027-03-10 08:00, renew from 2027-02-08 08:00
//! expect: classic 64d: expires 2027-04-15 08:00, renew from 2027-03-25 00:00
//! expect: classic 45d: expires 2028-04-01 08:00, renew from 2028-03-17 08:00
//! expect: shortlived 6d: expires 2026-12-16 08:00, renew from 2026-12-14 08:00
//! expect: 2027-01-20 13:00 ari=true: false (not yet)
//! expect: 2027-01-20 13:25 ari=true: true (ari)
//! expect: 2027-02-08 07:59 ari=false: false (not yet)
//! expect: 2027-02-08 08:01 ari=false: true (ratio)
//! hint: lifetime := expiresAt(notAfter).Sub(notBefore); the window is time.Duration(float64(lifetime) * ratio) before expiry.
package main

import (
	"fmt"
	"time"
)

const checkInterval = 10 * time.Minute // certmagic's DefaultRenewCheckInterval

// expiresAt should account for NotAfter's one-second resolution: a
// certificate is valid until the end of its NotAfter second.
func expiresAt(notAfter time.Time) time.Time {
	return notAfter
}

// windowStart should be the moment the last `ratio` of the lifetime
// (from notBefore to expiresAt) begins.
func windowStart(notBefore, notAfter time.Time, ratio float64) time.Time {
	return notAfter
}

// needsRenewal should follow certmagic's order: ARI's selected time first
// (less one check interval) -> "ari"; then, with ARI, the last 1/20 ->
// "emergency"; then the last 1/3 -> "ratio"; then the last 1/50 or less than
// five check intervals left -> "imminent"; otherwise false, "not yet".
func needsRenewal(now, notBefore, notAfter, ariSelected time.Time) (bool, string) {
	return false, "not yet"
}

func at(s string) time.Time {
	t, err := time.Parse("2006-01-02 15:04", s)
	if err != nil {
		panic(err)
	}
	return t
}

func main() {
	certs := []struct {
		name string
		nb   time.Time
		days int
	}{
		{"classic 90d", at("2026-12-10 08:00"), 90},
		{"classic 64d", at("2027-02-10 08:00"), 64},
		{"classic 45d", at("2028-02-16 08:00"), 45},
		{"shortlived 6d", at("2026-12-10 08:00"), 6},
	}
	for _, c := range certs {
		na := c.nb.AddDate(0, 0, c.days).Add(-time.Second) // NotAfter, one second short
		fmt.Printf("%s: expires %s, renew from %s\n", c.name,
			expiresAt(na).Format("2006-01-02 15:04"), windowStart(c.nb, na, 1.0/3).Format("2006-01-02 15:04"))
	}
	nb := at("2026-12-10 08:00")
	na := nb.AddDate(0, 0, 90).Add(-time.Second)
	ari := at("2027-01-20 13:30")
	for _, q := range []struct {
		now string
		ari time.Time
	}{
		{"2027-01-20 13:00", ari},
		{"2027-01-20 13:25", ari},
		{"2027-02-08 07:59", time.Time{}},
		{"2027-02-08 08:01", time.Time{}},
	} {
		ok, why := needsRenewal(at(q.now), nb, na, q.ari)
		fmt.Printf("%s ari=%v: %v (%s)\n", q.now, !q.ari.IsZero(), ok, why)
	}
}
```

```go-solution
package main

import (
	"fmt"
	"time"
)

const checkInterval = 10 * time.Minute // certmagic's DefaultRenewCheckInterval

// expiresAt: NotAfter has one-second resolution, so a certificate is
// valid until the end of that second.
func expiresAt(notAfter time.Time) time.Time {
	return notAfter.Truncate(time.Second).Add(time.Second)
}

// windowStart is when the last `ratio` of the lifetime begins.
func windowStart(notBefore, notAfter time.Time, ratio float64) time.Time {
	exp := expiresAt(notAfter)
	lifetime := exp.Sub(notBefore)
	return exp.Add(-time.Duration(float64(lifetime) * ratio))
}

// needsRenewal follows certmagic's order: ARI's selected time first (less one
// check interval), then the emergency 1/20 window, then the configured ratio,
// then the last 1/50 or the last five check intervals.
func needsRenewal(now, notBefore, notAfter, ariSelected time.Time) (bool, string) {
	if !ariSelected.IsZero() {
		if now.After(ariSelected.Add(-checkInterval)) {
			return true, "ari"
		}
		if now.After(windowStart(notBefore, notAfter, 1.0/20)) {
			return true, "emergency"
		}
	}
	if now.After(windowStart(notBefore, notAfter, 1.0/3)) {
		return true, "ratio"
	}
	if now.After(windowStart(notBefore, notAfter, 1.0/50)) || expiresAt(notAfter).Sub(now) < 5*checkInterval {
		return true, "imminent"
	}
	return false, "not yet"
}

func at(s string) time.Time {
	t, err := time.Parse("2006-01-02 15:04", s)
	if err != nil {
		panic(err)
	}
	return t
}

func main() {
	certs := []struct {
		name string
		nb   time.Time
		days int
	}{
		{"classic 90d", at("2026-12-10 08:00"), 90},
		{"classic 64d", at("2027-02-10 08:00"), 64},
		{"classic 45d", at("2028-02-16 08:00"), 45},
		{"shortlived 6d", at("2026-12-10 08:00"), 6},
	}
	for _, c := range certs {
		na := c.nb.AddDate(0, 0, c.days).Add(-time.Second) // NotAfter, one second short
		fmt.Printf("%s: expires %s, renew from %s\n", c.name,
			expiresAt(na).Format("2006-01-02 15:04"), windowStart(c.nb, na, 1.0/3).Format("2006-01-02 15:04"))
	}
	nb := at("2026-12-10 08:00")
	na := nb.AddDate(0, 0, 90).Add(-time.Second)
	ari := at("2027-01-20 13:30")
	for _, q := range []struct {
		now string
		ari time.Time
	}{
		{"2027-01-20 13:00", ari},
		{"2027-01-20 13:25", ari},
		{"2027-02-08 07:59", time.Time{}},
		{"2027-02-08 08:01", time.Time{}},
	} {
		ok, why := needsRenewal(at(q.now), nb, na, q.ari)
		fmt.Printf("%s ari=%v: %v (%s)\n", q.now, !q.ari.IsZero(), ok, why)
	}
}
```

There is a quiet discipline in a rule like "renew when a third remains". It does not trust luck, and it does not trust memory; it trusts arithmetic and a clock. And because it is arithmetic, it scales without effort from one shop's certificate to millions, from ninety days to six. The authorities are shortening the leases precisely because rules like this one have made renewal a thing that happens, not a thing someone must do. A society that renews its trust often, cheaply, by habit, is safer than one that grants it once and hopes; the old courts knew it, and so, it turns out, does the web.

### Letter 36: On Storage, Locks and the Shared Granary

Dear Reader,

Everything Caddy has earned in the last four letters is fragile until it is written down. An ACME account key, made once and recognized by Let's Encrypt; a certificate and its private key, obtained through a ceremony that is rate-limited; the root key of the internal authority, which Efua's office computers have been told to trust. If these lived only in the memory of the running process, every restart would throw them away and begin the ceremonies again. So Caddy keeps them in *storage*, and this letter is about that storage: what is in it, how it is laid out, and how two Caddy instances can share it without stepping on each other. It is the letter of Law VII: keep state in storage, not in the process, so that any instance can pick up the work.

**What is in the granary**

When I ran Caddy on a test machine with two internal names, `ledger.dwa.internal` and `127.0.0.1`, its data directory afterwards held exactly these files:

```text
autosave.json                                        the last loaded config (Letter 17)
instance.uuid                                        this installation's identity
last_clean.json                                      when storage was last tidied
certificates/local/ledger.dwa.internal/ledger.dwa.internal.crt
certificates/local/ledger.dwa.internal/ledger.dwa.internal.key
certificates/local/ledger.dwa.internal/ledger.dwa.internal.json
certificates/local/127.0.0.1/127.0.0.1.crt
certificates/local/127.0.0.1/127.0.0.1.key
certificates/local/127.0.0.1/127.0.0.1.json
pki/authorities/local/root.crt
pki/authorities/local/root.key
pki/authorities/local/intermediate.crt
pki/authorities/local/intermediate.key
```

(On that machine the config directory and the data directory were the same folder, so `autosave.json` appeared beside the rest.) Every file was created with mode 0600, readable by the Caddy user alone.

On dwa, with public certificates too, the layout grows by a pattern you can predict:

```text
certificates/<issuer>/<name>/<name>.crt|.key|.json    one folder per certificate
acme/<issuer>/users/<email or "default">/...            the ACME account: key and registration
ocsp/...                                                stapled OCSP responses, when a CA offers them
locks/<name>.lock                                       locks held right now
pki/authorities/<ca id>/                                each internal CA's root and intermediate
```

The `<issuer>` part is the authority's directory URL turned into a folder name: host plus path, with `/` replaced by `-`, so Let's Encrypt's production certificates live under `acme-v02.api.letsencrypt.org-directory`, and certificates from the internal CA under `local`. A wildcard's `*` is written as `wildcard_`, so `*.bonwire.example` lives in `wildcard_.bonwire.example`. The `.json` beside each certificate records the names it covers and any data the issuer wanted kept; for ARI it is where the selected renewal time is remembered.

**Where the granary is**

The default storage module is `caddy.storage.file_system`, rooted at Caddy's data directory, which depends on the platform:

```text
$XDG_DATA_HOME set        $XDG_DATA_HOME/caddy          (any OS)
Linux, BSD                $HOME/.local/share/caddy
macOS                     $HOME/Library/Application Support/Caddy
Windows                   %AppData%\Caddy
nothing resolvable        ./caddy
```

The packaged systemd service runs as the user `caddy` with `HOME=/var/lib/caddy`, so on dwa the granary is `/var/lib/caddy/.local/share/caddy`. The official Docker image sets `XDG_DATA_HOME=/data`, so it is `/data/caddy` in a container, and **`/data` must be a volume**, or every new container starts with an empty granary: new account, new certificates, new local root that no machine trusts. The documentation puts it in one line that deserves to be framed: "The data directory must not be treated as a cache."

To put the granary elsewhere, use the global `storage` option. This Caddyfile

```caddyfile
{
	storage file_system /srv/granary/caddy
}

:32001 {
	respond "ok"
}
```

adapts to the top-level JSON `"storage": {"module": "file_system", "root": "/srv/granary/caddy"}`. Storage is a module like any other, so other backends (databases, object stores, key-value services) can be plugged in by third parties, and Caddy will not know the difference. To move a granary from one backend to another there is `caddy storage export` and `caddy storage import`, which stream a tarball and can be piped together; the command is marked experimental, and should be run as the user that owns the files.

**The interface: eight methods**

What does a backend have to do? certmagic defines it, and it is small:

```go
type Storage interface {
	Locker
	Store(ctx context.Context, key string, value []byte) error
	Load(ctx context.Context, key string) ([]byte, error)
	Delete(ctx context.Context, key string) error
	Exists(ctx context.Context, key string) bool
	List(ctx context.Context, path string, recursive bool) ([]string, error)
	Stat(ctx context.Context, key string) (KeyInfo, error)
}

type Locker interface {
	Lock(ctx context.Context, name string) error
	Unlock(ctx context.Context, name string) error
}
```

Keys are slash-separated paths, values are bytes. That is all: a key-value store with listing and two lock methods. Nothing in it knows what a certificate is. Law II once more: a small interface means that a file system, a database table and a bucket in a cloud store can all be granaries.

**Why locks**

Suppose Efua grows, and puts a second Caddy, call it `dwa-2`, beside `dwa`, both serving the same names and both pointed at the same storage. Both see that `bonwire.example` needs a certificate. Without coordination, both would run the ceremony, both would spend a place in Let's Encrypt's rate limits, and both would write a certificate, one overwriting the other. The documentation's promise is that instances sharing storage coordinate certificate management automatically, and the lock is how.

Before obtaining or renewing, certmagic takes a lock named for the operation and the name: `issue_cert_bonwire.example`. On the test machine the log said, in order, `acquiring lock`, `lock acquired`, `obtaining certificate`, `certificate obtained successfully`, `releasing lock`. And here is the step that makes it correct, from certmagic's `obtainCert`, after the lock is held:

```go
// check if obtain is still needed -- might have been obtained during lock
if cfg.storageHasCertResourcesAnyIssuer(ctx, name) {
	log.Info("certificate already exists in storage", zap.String("identifier", name))
	return nil
}
```

The instance checked storage *before* asking for the lock, found nothing, and then waited. While it waited, the other instance may have finished. So it looks again. A lock alone does not prevent duplicate work; a lock plus a second look does. This pattern, check, lock, check again, is old and universal, and you will find it wherever careful people share anything.

**How a lock on files works**

A distributed lock must answer a hard question: what if the holder dies? The file-system storage answers it with time. Taking the lock means creating `locks/issue_cert_bonwire.example.lock` with an operation that fails if the file already exists, so exactly one creator wins. The file holds two timestamps, `created` and `updated`. While the holder works, a background routine rewrites `updated` every **5 seconds**. Another instance that finds the file reads it: if `updated` is recent, it waits and tries again every second; if `updated` is more than **10 seconds** old (twice the refresh interval), the holder has stopped refreshing, which means it has crashed or hung, so the lock is *stale*, and the waiter deletes it and takes it.

```text
t=0     dwa creates the lock file             updated=0
t=3     dwa-2 finds it, refreshed 3s ago      waits, polls every second
t=5     dwa refreshes                         updated=5
t=10    dwa refreshes                         updated=10
t=12    dwa crashes
t=20    dwa-2: refreshed 10s ago              not yet stale (must be MORE than 10)
t=21    dwa-2: refreshed 11s ago              stale: delete, create, proceed
```

The source is honest about the limits of this. A comment beside the stale case says that locking "becomes imperfect if lock files are stale": a holder that was not dead but only very slow (a disk stalled for twelve seconds) could find its lock taken. The authors chose a simple rule that never loops forever over a perfect rule that sometimes does. The second look in storage limits the harm of the rare overlap. There is also care for a quirk of slow disks: a lock file that reads as empty is retried a few times, a quarter second apart, before it is treated as abandoned.

And when Caddy is asked to quit at once with SIGQUIT, it first tries to remove its own locks, so that its partner does not have to wait out the ten seconds.

**One machine, two granaries**

The commonest storage accident needs no second server. It needs one server and one hurried command. Efua, chasing a problem late at night, stops the service and runs Caddy by hand to watch its log:

```bash
sudo caddy run --config /etc/caddy/Caddyfile
```

Read the table of locations again. The granary lies under `$HOME`, and under `sudo` the home directory is normally root's, not the `caddy` user's. So this Caddy opens a second granary, `/root/.local/share/caddy`, finds it empty, makes a new ACME account, and orders a fresh certificate for every name, spending places in Let's Encrypt's rate limits on certificates the real service will never see. Then, when she "repairs" things by copying those files into `/var/lib/caddy` as root, they arrive owned by root with mode 0600, as every file in the granary is, and the `caddy` user can no longer read its own keys.

Two habits prevent both accidents. First, on a machine where Caddy runs as a service, watch the service instead of replacing it: its log is in the journal, `journalctl -u caddy --no-pager | less +G`, with everything a hand-run Caddy would have shown you. (Running it by hand as the `caddy` user would usually fail to start, since the permission to bind ports 80 and 443 is granted by the unit's `AmbientCapabilities`, not by the binary.) When you want to know which granary a given way of starting Caddy would open, ask without starting it: `sudo -u caddy -H caddy environ`, where `-H` sets `HOME` to the caddy user's `/var/lib/caddy`, prints the line `caddy.AppDataDir`. Remember that `caddy environ` prints every environment variable too, secrets included, so read it on the server and paste it nowhere. Second, when ownership has gone wrong, let Caddy tell you: before any ACME transaction it tests that its storage is writable, so a granary it cannot write fails loudly at the start of the ceremony instead of after a certificate has been paid for. The cure is `sudo chown -R caddy:caddy /var/lib/caddy` and a restart.

The same discipline carries over to the day dwa gets a partner. Two instances share a granary only if they resolve the *same* storage: the same directory on a shared disk, or the same backend named in the global `storage` option. Two machines that each use their own default directory share nothing, and will each order every certificate, however carefully their locks are written.

**Where it lives:** the `Storage` and `Locker` interfaces and the key layout (`KeyBuilder`, with its `Safe` function that makes names into file names) are in certmagic's `storage.go`; the file-system backend, with its lock files, the 5-second refresh and the stale rule, in `filestorage.go`; the lock-and-look-again in `config.go` (`obtainCert`). In Caddy, the data directories are in `storage.go` at the top of the repository, and the storage module is loaded early in every config load (`caddy.go`), so that the TLS app finds it ready.

**The court: the shared granary**

A village keeps its seed grain not in each farmer's house but in a granary, raised on stones against damp and rats, because the seed is the village's future and must outlast any one household's misfortunes. Whoever comes to plant draws from it; whoever harvests puts back. The okyeame's staffs and seals are kept the same way: not in the linguist's hand, which may fall ill, but in the court's storeroom, so that whichever linguist is on duty can take up the staff.

When two linguists serve the same gate, they share the storeroom, and the storeroom needs a rule for the moments when both would reach for the same task. The rule is a marker at the door: whoever begins re-presenting the staff for the north gate hangs his cloth on the peg, and re-hangs it fresh every little while, so that it is plainly being worn. The other, finding a cloth on the peg, waits, and checks again a moment later. If he finds a cloth that has not been touched for a long while, he knows its owner has been called away or fallen ill, and he takes it down and begins the task himself. And whenever he is finally free to start, he looks first on the shelf: if the new staff is already there, brought back while he waited, he does nothing. That is the lock file, the five-second refresh, the ten-second staleness, and the look again in storage, in the oldest form there is.

**The practitioner's secret:** back up the data directory, and treat its keys as secrets. The most valuable files are `acme/.../users/...` (your account), `pki/authorities/local/root.key` (if anyone trusts your internal CA) and the certificates' `.key` files. Certificates themselves can be obtained again; a lost root key means re-trusting a new root on every office machine. And if two Caddy instances must share certificates, give them *one* storage, not two copies kept in sync by a script: the locks only work when both see the same lock files at the same moment.

**To rebuild it in any language:** define storage as a key-value store with list, stat and two lock methods; lay keys out by issuer, then name, with names made file-safe; persist account keys, certificates, keys, metadata and CA material before using them; implement locks as atomic create-if-absent records with a timestamp the holder refreshes on a fixed interval, treat a lock older than twice that interval as stale, poll while waiting, and after acquiring a lock always look in storage again before doing the work.

Your turn. Two Caddy instances share one granary and both want `bonwire.example`. Finish the lock's stale rule and the look-again, and watch both endings: the one where `dwa` finishes, and the one where it falls while holding the lock.

```go-exercise
//! task: Two Caddy instances on dwa share one granary of storage and both want the certificate for bonwire.example. Finish certmagic's file-lock rules on a simulated clock: in `TryLock`, a lock whose holder has not refreshed it for more than 10 seconds is stale and may be taken over (holders refresh every 5 seconds); and in `simulate`, after taking the lock, look in storage again, because the other instance may have finished while you waited. In the first run dwa finishes; in the second it crashes while holding the lock.
//! expect: -- dwa finishes
//! expect: t=0 dwa: acquired
//! expect: t=2 dwa-2: waiting, held by dwa, refreshed 2s ago
//! expect: t=4 dwa: certificate stored, lock released
//! expect: t=4 dwa-2: acquired
//! expect: t=4 dwa-2: certificate already exists in storage, lock released
//! expect: -- dwa crashes
//! expect: t=0 dwa: acquired
//! expect: t=3 dwa-2: waiting, held by dwa, refreshed 3s ago
//! expect: t=12 dwa: crashed
//! expect: t=21 dwa-2: took stale lock of dwa (refreshed 11s ago)
//! expect: t=25 dwa-2: certificate stored, lock released
//! hint: Compare now-m.Updated with staleness; a stale lock is deleted and recreated with the new owner. The second check is one if on g.certs right after the lock is taken.
package main

import "fmt"

const (
	freshness = 5  // seconds between refreshes of a held lock
	staleness = 10 // a lock not refreshed for more than this is stale
)

type lockMeta struct {
	Owner            string
	Created, Updated int // seconds on the simulated clock
}

// Granary is shared storage: lock files and certificates, seen by every instance.
type Granary struct {
	locks map[string]*lockMeta
	certs map[string]bool
}

// TryLock should take the lock if it is free ("acquired") or stale: not
// refreshed for more than `staleness` seconds ("took stale lock of OWNER
// (refreshed Ns ago)"). Otherwise it reports "held by OWNER, refreshed Ns ago".
// This version never considers a lock stale.
func (g *Granary) TryLock(name, owner string, now int) (bool, string) {
	if m, ok := g.locks[name]; ok {
		return false, fmt.Sprintf("held by %s, refreshed %ds ago", m.Owner, now-m.Updated)
	}
	g.locks[name] = &lockMeta{owner, now, now}
	return true, "acquired"
}

func (g *Granary) Refresh(name, owner string, now int) {
	if m, ok := g.locks[name]; ok && m.Owner == owner {
		m.Updated = now
	}
}

func (g *Granary) Unlock(name, owner string) {
	if m, ok := g.locks[name]; ok && m.Owner == owner {
		delete(g.locks, name)
	}
}

// instance obtains a certificate the way certmagic does: lock, check storage
// again, obtain (taking `work` seconds), store, unlock. crashAt < 0 means never.
type instance struct {
	name           string
	start, crashAt int
	work           int
	holding        bool
	since          int
	waited, done   bool
}

func simulate(g *Granary, insts []*instance, until int) {
	const lock = "issue_cert_bonwire.example"
	for t := 0; t <= until; t++ {
		for _, in := range insts {
			if in.done || t < in.start {
				continue
			}
			if t == in.crashAt {
				fmt.Printf("t=%d %s: crashed\n", t, in.name)
				in.done = true
				continue
			}
			if in.holding {
				if t-in.since == in.work {
					g.certs["bonwire.example"] = true
					g.Unlock(lock, in.name)
					fmt.Printf("t=%d %s: certificate stored, lock released\n", t, in.name)
					in.done = true
				} else if (t-in.since)%freshness == 0 {
					g.Refresh(lock, in.name, t)
				}
				continue
			}
			ok, msg := g.TryLock(lock, in.name, t)
			if !ok {
				if !in.waited {
					fmt.Printf("t=%d %s: waiting, %s\n", t, in.name, msg)
					in.waited = true
				}
				continue
			}
			fmt.Printf("t=%d %s: %s\n", t, in.name, msg)
			// TODO: like certmagic, check storage again now that you hold the lock:
			// if the certificate is already there, release the lock and stop
			// ("certificate already exists in storage, lock released").
			in.holding, in.since = true, t
		}
	}
}

func newGranary() *Granary {
	return &Granary{locks: map[string]*lockMeta{}, certs: map[string]bool{}}
}

func main() {
	fmt.Println("-- dwa finishes")
	simulate(newGranary(), []*instance{
		{name: "dwa", start: 0, crashAt: -1, work: 4},
		{name: "dwa-2", start: 2, crashAt: -1, work: 4},
	}, 30)
	fmt.Println("-- dwa crashes")
	simulate(newGranary(), []*instance{
		{name: "dwa", start: 0, crashAt: 12, work: 20},
		{name: "dwa-2", start: 3, crashAt: -1, work: 4},
	}, 30)
}
```

```go-solution
package main

import "fmt"

const (
	freshness = 5  // seconds between refreshes of a held lock
	staleness = 10 // a lock not refreshed for more than this is stale
)

type lockMeta struct {
	Owner            string
	Created, Updated int // seconds on the simulated clock
}

// Granary is shared storage: lock files and certificates, seen by every instance.
type Granary struct {
	locks map[string]*lockMeta
	certs map[string]bool
}

// TryLock takes the lock if it is free or stale; otherwise it reports the holder.
func (g *Granary) TryLock(name, owner string, now int) (bool, string) {
	if m, ok := g.locks[name]; ok {
		if now-m.Updated <= staleness {
			return false, fmt.Sprintf("held by %s, refreshed %ds ago", m.Owner, now-m.Updated)
		}
		delete(g.locks, name) // stale: its holder stopped refreshing
		g.locks[name] = &lockMeta{owner, now, now}
		return true, fmt.Sprintf("took stale lock of %s (refreshed %ds ago)", m.Owner, now-m.Updated)
	}
	g.locks[name] = &lockMeta{owner, now, now}
	return true, "acquired"
}

func (g *Granary) Refresh(name, owner string, now int) {
	if m, ok := g.locks[name]; ok && m.Owner == owner {
		m.Updated = now
	}
}

func (g *Granary) Unlock(name, owner string) {
	if m, ok := g.locks[name]; ok && m.Owner == owner {
		delete(g.locks, name)
	}
}

// instance obtains a certificate the way certmagic does: lock, check storage
// again, obtain (taking `work` seconds), store, unlock. crashAt < 0 means never.
type instance struct {
	name           string
	start, crashAt int
	work           int
	holding        bool
	since          int
	waited, done   bool
}

func simulate(g *Granary, insts []*instance, until int) {
	const lock = "issue_cert_bonwire.example"
	for t := 0; t <= until; t++ {
		for _, in := range insts {
			if in.done || t < in.start {
				continue
			}
			if t == in.crashAt {
				fmt.Printf("t=%d %s: crashed\n", t, in.name)
				in.done = true
				continue
			}
			if in.holding {
				if t-in.since == in.work {
					g.certs["bonwire.example"] = true
					g.Unlock(lock, in.name)
					fmt.Printf("t=%d %s: certificate stored, lock released\n", t, in.name)
					in.done = true
				} else if (t-in.since)%freshness == 0 {
					g.Refresh(lock, in.name, t)
				}
				continue
			}
			ok, msg := g.TryLock(lock, in.name, t)
			if !ok {
				if !in.waited {
					fmt.Printf("t=%d %s: waiting, %s\n", t, in.name, msg)
					in.waited = true
				}
				continue
			}
			fmt.Printf("t=%d %s: %s\n", t, in.name, msg)
			if g.certs["bonwire.example"] {
				g.Unlock(lock, in.name)
				fmt.Printf("t=%d %s: certificate already exists in storage, lock released\n", t, in.name)
				in.done = true
				continue
			}
			in.holding, in.since = true, t
		}
	}
}

func newGranary() *Granary {
	return &Granary{locks: map[string]*lockMeta{}, certs: map[string]bool{}}
}

func main() {
	fmt.Println("-- dwa finishes")
	simulate(newGranary(), []*instance{
		{name: "dwa", start: 0, crashAt: -1, work: 4},
		{name: "dwa-2", start: 2, crashAt: -1, work: 4},
	}, 30)
	fmt.Println("-- dwa crashes")
	simulate(newGranary(), []*instance{
		{name: "dwa", start: 0, crashAt: 12, work: 20},
		{name: "dwa-2", start: 3, crashAt: -1, work: 4},
	}, 30)
}
```

It is humbling how much of reliable computing comes down to a peg, a cloth and a clock. No consensus protocol, no leader election, no network of witnesses: a file that only one can create, a timestamp kept fresh, and the humility to look on the shelf once more before working. Engineers rediscover these rules in every generation and in every material, from granaries to databases, because they are not inventions of any one culture or machine. They are what sharing requires.

### Letter 37: On the Internal CA and the Household's Own Seal

Dear Reader,

Not every door of the Bonwire cooperative faces the street. The bookkeeping page, where the treasurer records each weaver's sales and the cooperative's share, lives at `ledger.dwa.internal`, a name that exists only on the office network. No public authority will certify it: Let's Encrypt cannot check a name it cannot see, and the `.internal` ending tells everyone the name is private. Yet the ledger carries money and names, and it deserves encryption as much as the shop does. Letter 32 said such names go to Caddy's *internal* certificate authority. This letter opens it up: what a certificate authority is, how Caddy builds one of its own, how the chain of trust from root to leaf is checked, and what you must do so that the office's computers believe it.

**A certificate authority is a key and a habit**

Strip away the ceremony and a certificate authority is two things: a private key whose signatures someone has agreed to trust, and a habit of signing only what it has checked. Letter 3 showed the mechanics: a certificate is a public key plus names plus dates, signed by an issuer; to check it, you check the signature with the issuer's public key, then check the issuer's certificate the same way, and so on up the chain, until you reach a certificate you trust *already*, because it is in your trust store. That last certificate is a *root*, and it is signed by itself. Its trustworthiness comes from nowhere inside the chain; it comes from the decision, made by you or by your operating system's makers, to put it in the store.

So any program can be a certificate authority. What makes Let's Encrypt's certificates work everywhere is not its software but the fact that its roots are in every browser's store. Caddy's local authority works only where you have installed its root. That is the whole difference, and it is exactly the right difference for a door inside the compound.

**The shape of Caddy's local authority**

The first time Caddy needs an internal certificate, its `pki` app creates an authority with the id `local` and the name "Caddy Local Authority". It is built on the libraries of Smallstep, a company that makes certificate tooling. I let it do this on a test machine, with a site for `ledger.dwa.internal`, and then read the certificates it made with `openssl x509`. Here is what I found, and it matches the constants in Caddy's source:

```text
ROOT          CN = Caddy Local Authority - 2026 ECC Root        (self-signed)
              valid 3600 days   (24h × 30 × 12 × 10, "about ten years")
              Basic Constraints: critical, CA:TRUE, pathlen:1
              Key Usage: critical, Certificate Sign, CRL Sign
                  |
                  | signs
                  v
INTERMEDIATE  CN = Caddy Local Authority - ECC Intermediate
              valid 7 days
              Basic Constraints: critical, CA:TRUE, pathlen:0
              Key Usage: critical, Certificate Sign, CRL Sign
                  |
                  | signs
                  v
LEAF          subject empty; SAN (critical): DNS:ledger.dwa.internal
              valid 12 hours
              Key Usage: critical, Digital Signature
              Extended Key Usage: TLS Web Server Authentication, TLS Web Client Authentication
              key: ECDSA P-256; signature: ecdsa-with-SHA256
```

The root's name is made from a template, `{pki.ca.name} - {time.now.year} ECC Root`, so it carries the year it was created. The intermediate's template has no year. The leaf has no subject name at all, only a Subject Alternative Name: browsers have ignored the subject's common name for host names for years and look only at the SAN, so Smallstep leaves the subject empty and marks the SAN critical.

Read the `pathlen` numbers carefully, because they are the authority's own safeguard. `pathlen:1` on the root says: at most one more CA may stand below me. `pathlen:0` on the intermediate says: no CA may stand below me; I sign only leaves. Even if the intermediate's key were stolen, a certificate it signed claiming to be a CA would be refused by every verifier, because the chain would break the intermediate's limit.

**Why three levels and such short lives**

Why not sign leaves with the root directly? Because the root's key is the precious thing. It is used once a week, to sign a new intermediate, and otherwise sits in storage. The intermediate does the daily work, and lives only seven days: if it were ever stolen, it would be useless within a week. Leaves live twelve hours, so a stolen leaf key is useless by tomorrow. Caddy checks the authority every 10 minutes and renews the intermediate when 20 percent of its life remains (about a day and nine hours before it expires), and the leaves are renewed by the same renewal rule as any certificate (Letter 35), a third of their life before the end, so roughly every eight hours.

One more rule ties the levels together. A leaf must never outlive the certificate that signed it, because after the intermediate expires, the leaf's chain cannot be verified. Caddy's internal issuer clamps it: if twelve hours from now is later than the intermediate's `NotAfter`, the leaf's lifetime is cut to end at that moment, and the log says "cert lifetime would exceed issuer NotAfter, clamping lifetime". The exercise reproduces this.

All of it lives in storage (Letter 36): `pki/authorities/local/root.crt`, `root.key`, `intermediate.crt` and `intermediate.key`, each readable by the Caddy user alone. The leaf's `.crt` file in `certificates/local/ledger.dwa.internal/` holds two certificates, the leaf and the intermediate, so that a client receives the chain up to (but not including) the root it must already trust.

**Asking for it**

There are two ways to send a site to the internal authority. Per site, with `tls internal`:

```caddyfile
ledger.dwa.internal {
	tls internal
	root * /srv/bonwire/ledger
	file_server
}
```

Strictly, `.internal` names would go to the local authority without being told, by Letter 32's rules; Efua writes `tls internal` anyway, because a reader of the file should not have to remember the rules to know where the certificate comes from. Adapted, the directive becomes a TLS automation policy for the site's names with the issuer `{"module": "internal"}`. Globally, the `local_certs` option makes the internal authority the issuer for every site, which is what you want on a development laptop where nothing should touch a public CA. And the `acme_server` directive goes one step further: it makes Caddy itself an ACME server, so other machines on the office network can get certificates from the household's authority by the same ceremony Letter 33 described.

**Teaching the office to trust the seal**

A certificate from the local authority is worth nothing to a browser that does not trust its root. On first use, Caddy tries to install the root into the system's trust stores, which may ask for an administrator's password. On a server like dwa, where no one is watching, that is unwelcome; the global option `skip_install_trust` (`"install_trust": false` in JSON) turns it off, and `caddy trust` and `caddy untrust` do it by hand when you choose. I ran my test with `skip_install_trust`, and Caddy said so plainly in its log: "root certificate trust store installation disabled; unconfigured clients may show warnings".

But dwa is not the machine whose browser opens the ledger. The treasurer's laptop is. So Efua must carry the *root certificate* (never the key) from dwa to each office machine and install it there. She can copy `pki/authorities/local/root.crt` from the data directory, or ask the admin API on dwa for it: `GET /pki/ca/local` describes the authority, and `GET /pki/ca/local/certificates` returns its chain. Then on each machine she adds that one file to the trust store. It is valid for about ten years; when Caddy eventually makes a new root, she does it again.

Notice what she is doing. She is deciding, for the cooperative's own machines, to trust a key the cooperative controls. That is the honest scope of an internal CA: inside the compound, by the household's own decision, and nowhere else.

**Where it lives:** the authority, its default names (`defaultRootCommonName`, `defaultIntermediateCommonName`) and lifetimes (`defaultRootLifetime`, `defaultIntermediateLifetime`) are in `modules/caddypki/ca.go`; its maintenance loop in `modules/caddypki/maintain.go`; the admin endpoints in `modules/caddypki/adminapi.go`; the `caddy trust` commands in `modules/caddypki/command.go`. The issuer that signs leaves, with its 12-hour default and the clamping, is `modules/caddytls/internalissuer.go`. The ACME server is `modules/caddypki/acmeserver/`.

**The court: the household's own seal**

A great household has matters that never go before the stool authority: the accounts of its own storehouse, the arrangements between its own members. For these it does not ask for the court's staff, which it could not obtain and should not use. It makes its own seal. The head of the household keeps the great seal locked away and uses it rarely, only to authorize a steward's seal for the season; the steward's seal does the daily work of marking the storehouse tallies, and is replaced every few days, so a lost one is soon worthless; and the tallies themselves are marked fresh each morning and evening. The steward's seal carries a sign that it may authorize no other seal; the great seal, a sign that only one seal may stand beneath it.

Inside the compound this seal is honoured completely, because the members of the household have been shown it and have agreed to honour it. A stranger in the market would not know it from any other mark, and would be right not to trust it. That is not a weakness of the household's seal; it is its definition. The internal CA is the household's seal, `tls internal` is the decision to use it at a door, and installing the root on the treasurer's laptop is showing the great seal to a member of the household.

**The practitioner's secret:** in Docker, the local authority's root lives in `/data/caddy/pki/authorities/local/`. If `/data` is not a volume, every new container makes a *new* root, and every machine you taught to trust the old one shows warnings again. If you ever see warnings return on machines that used to trust your internal sites, check whether the root's year in its common name has changed, and why.

**To rebuild it in any language:** generate a self-signed root (CA, path length 1, cert-sign and CRL-sign usage, long life) and store its key; sign a short-lived intermediate with it (CA, path length 0) and renew that intermediate well before expiry; sign leaves with the intermediate, SAN-only, server and client authentication, hours-long, clamped never to outlive the intermediate; serve leaf plus intermediate in the handshake; expose the root for distribution, and install it into trust stores only when the operator agrees.

Your turn. Build the household's seal with Go's real `crypto/x509`: a root, an intermediate and a leaf shaped like Caddy's, then verify the leaf as the treasurer's browser would, as a stranger's would, for the wrong name, after twelve hours, and once near the end of the intermediate's week.

```go-exercise
//! task: Build the household's own seal for ledger.dwa.internal, shaped as Caddy's local CA is: a root valid 3600 days that may have one CA below it, an intermediate valid 7 days that may have none, and a 12-hour leaf. Complete `caTemplate` (key usage for signing certificates and CRLs, basic constraints marking a CA, the path length) and `leafTemplate` (clamp the leaf so it never outlives its issuer). The program then verifies the leaf with the real crypto/x509: trusted, untrusted, for the wrong name, after 12 hours, and a leaf issued near the intermediate's end.
//! expect: Caddy Local Authority - 2026 ECC Root: 3600 days, CA, max path 1
//! expect: Caddy Local Authority - ECC Intermediate: 7 days, CA, max path 0
//! expect: leaf ledger.dwa.internal: 12h0m0s
//! expect: at 09:00: ok: ledger.dwa.internal <- Caddy Local Authority - ECC Intermediate <- Caddy Local Authority - 2026 ECC Root
//! expect: root not trusted: refused: unknown authority
//! expect: wrong name: refused: wrong name
//! expect: at 21:00: refused: expired or not yet valid
//! expect: leaf issued 2026-12-17 02:00: 6h0m0s (clamped to the intermediate)
//! hint: Set BasicConstraintsValid and IsCA, MaxPathLen, and MaxPathLenZero when the length is 0; KeyUsageCertSign|KeyUsageCRLSign; for the leaf, if from+life is after issuer.NotAfter, use issuer.NotAfter.
package main

import (
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/x509"
	"crypto/x509/pkix"
	"errors"
	"fmt"
	"math/big"
	"time"
)

var serial int64

// issue signs a certificate for template with the parent's key (self-signed
// when parent is nil) and returns it parsed, with its new key.
func issue(tmpl *x509.Certificate, parent *x509.Certificate, parentKey *ecdsa.PrivateKey) (*x509.Certificate, *ecdsa.PrivateKey) {
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		panic(err)
	}
	serial++
	tmpl.SerialNumber = big.NewInt(serial)
	if parent == nil {
		parent, parentKey = tmpl, key
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, parent, &key.PublicKey, parentKey)
	if err != nil {
		panic(err)
	}
	cert, err := x509.ParseCertificate(der)
	if err != nil {
		panic(err)
	}
	return cert, key
}

// caTemplate should describe a CA certificate: it may sign certificates and
// CRLs, its basic constraints say it is a CA, and pathLen limits how many
// CAs may stand below it (0 must be stated explicitly with MaxPathLenZero).
// This version describes an ordinary certificate.
func caTemplate(cn string, from time.Time, life time.Duration, pathLen int) *x509.Certificate {
	return &x509.Certificate{
		Subject:   pkix.Name{CommonName: cn},
		NotBefore: from,
		NotAfter:  from.Add(life),
	}
}

// leafTemplate should be a server certificate for name that never outlives
// its issuer: clamp NotAfter to issuer.NotAfter, as Caddy's internal issuer does.
func leafTemplate(name string, from time.Time, life time.Duration, issuer *x509.Certificate) *x509.Certificate {
	return &x509.Certificate{
		DNSNames:    []string{name},
		NotBefore:   from,
		NotAfter:    from.Add(life),
		KeyUsage:    x509.KeyUsageDigitalSignature,
		ExtKeyUsage: []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth, x509.ExtKeyUsageClientAuth},
	}
}

func check(leaf, inter, root *x509.Certificate, name string, at time.Time) string {
	roots := x509.NewCertPool()
	if root != nil {
		roots.AddCert(root)
	}
	inters := x509.NewCertPool()
	inters.AddCert(inter)
	chains, err := leaf.Verify(x509.VerifyOptions{DNSName: name, Roots: roots, Intermediates: inters, CurrentTime: at})
	var ua x509.UnknownAuthorityError
	var inv x509.CertificateInvalidError
	var hn x509.HostnameError
	switch {
	case err == nil:
		c := chains[0]
		return fmt.Sprintf("ok: %s <- %s <- %s", c[0].DNSNames[0], c[1].Subject.CommonName, c[2].Subject.CommonName)
	case errors.As(err, &ua):
		return "refused: unknown authority"
	case errors.As(err, &inv) && inv.Reason == x509.Expired:
		return "refused: expired or not yet valid"
	case errors.As(err, &hn):
		return "refused: wrong name"
	}
	return "refused: " + err.Error()
}

func main() {
	start := time.Date(2026, 12, 10, 8, 0, 0, 0, time.UTC)
	day := 24 * time.Hour
	root, rootKey := issue(caTemplate("Caddy Local Authority - 2026 ECC Root", start, day*30*12*10, 1), nil, nil)
	inter, interKey := issue(caTemplate("Caddy Local Authority - ECC Intermediate", start, 7*day, 0), root, rootKey)
	leaf, _ := issue(leafTemplate("ledger.dwa.internal", start, 12*time.Hour, inter), inter, interKey)

	for _, c := range []*x509.Certificate{root, inter} {
		fmt.Printf("%s: %d days, CA, max path %d\n", c.Subject.CommonName, int(c.NotAfter.Sub(c.NotBefore)/day), c.MaxPathLen)
	}
	fmt.Printf("leaf %s: %v\n", leaf.DNSNames[0], leaf.NotAfter.Sub(leaf.NotBefore))

	fmt.Println("at 09:00:", check(leaf, inter, root, "ledger.dwa.internal", start.Add(time.Hour)))
	fmt.Println("root not trusted:", check(leaf, inter, nil, "ledger.dwa.internal", start.Add(time.Hour)))
	fmt.Println("wrong name:", check(leaf, inter, root, "bonwire.example", start.Add(time.Hour)))
	fmt.Println("at 21:00:", check(leaf, inter, root, "ledger.dwa.internal", start.Add(13*time.Hour)))

	late, _ := issue(leafTemplate("ledger.dwa.internal", start.Add(6*day+18*time.Hour), 12*time.Hour, inter), inter, interKey)
	fmt.Printf("leaf issued 2026-12-17 02:00: %v (clamped to the intermediate)\n", late.NotAfter.Sub(late.NotBefore))
}
```

```go-solution
package main

import (
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/x509"
	"crypto/x509/pkix"
	"errors"
	"fmt"
	"math/big"
	"time"
)

var serial int64

// issue signs a certificate for template with the parent's key (self-signed
// when parent is nil) and returns it parsed, with its new key.
func issue(tmpl *x509.Certificate, parent *x509.Certificate, parentKey *ecdsa.PrivateKey) (*x509.Certificate, *ecdsa.PrivateKey) {
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		panic(err)
	}
	serial++
	tmpl.SerialNumber = big.NewInt(serial)
	if parent == nil {
		parent, parentKey = tmpl, key
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, parent, &key.PublicKey, parentKey)
	if err != nil {
		panic(err)
	}
	cert, err := x509.ParseCertificate(der)
	if err != nil {
		panic(err)
	}
	return cert, key
}

func caTemplate(cn string, from time.Time, life time.Duration, pathLen int) *x509.Certificate {
	return &x509.Certificate{
		Subject:               pkix.Name{CommonName: cn},
		NotBefore:             from,
		NotAfter:              from.Add(life),
		KeyUsage:              x509.KeyUsageCertSign | x509.KeyUsageCRLSign,
		BasicConstraintsValid: true,
		IsCA:                  true,
		MaxPathLen:            pathLen,
		MaxPathLenZero:        pathLen == 0,
	}
}

// leafTemplate is a server certificate for name, clamped so it never
// outlives its issuer, as Caddy's internal issuer does.
func leafTemplate(name string, from time.Time, life time.Duration, issuer *x509.Certificate) *x509.Certificate {
	end := from.Add(life)
	if end.After(issuer.NotAfter) {
		end = issuer.NotAfter
	}
	return &x509.Certificate{
		DNSNames:    []string{name},
		NotBefore:   from,
		NotAfter:    end,
		KeyUsage:    x509.KeyUsageDigitalSignature,
		ExtKeyUsage: []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth, x509.ExtKeyUsageClientAuth},
	}
}

func check(leaf, inter, root *x509.Certificate, name string, at time.Time) string {
	roots := x509.NewCertPool()
	if root != nil {
		roots.AddCert(root)
	}
	inters := x509.NewCertPool()
	inters.AddCert(inter)
	chains, err := leaf.Verify(x509.VerifyOptions{DNSName: name, Roots: roots, Intermediates: inters, CurrentTime: at})
	var ua x509.UnknownAuthorityError
	var inv x509.CertificateInvalidError
	var hn x509.HostnameError
	switch {
	case err == nil:
		c := chains[0]
		return fmt.Sprintf("ok: %s <- %s <- %s", c[0].DNSNames[0], c[1].Subject.CommonName, c[2].Subject.CommonName)
	case errors.As(err, &ua):
		return "refused: unknown authority"
	case errors.As(err, &inv) && inv.Reason == x509.Expired:
		return "refused: expired or not yet valid"
	case errors.As(err, &hn):
		return "refused: wrong name"
	}
	return "refused: " + err.Error()
}

func main() {
	start := time.Date(2026, 12, 10, 8, 0, 0, 0, time.UTC)
	day := 24 * time.Hour
	root, rootKey := issue(caTemplate("Caddy Local Authority - 2026 ECC Root", start, day*30*12*10, 1), nil, nil)
	inter, interKey := issue(caTemplate("Caddy Local Authority - ECC Intermediate", start, 7*day, 0), root, rootKey)
	leaf, _ := issue(leafTemplate("ledger.dwa.internal", start, 12*time.Hour, inter), inter, interKey)

	for _, c := range []*x509.Certificate{root, inter} {
		fmt.Printf("%s: %d days, CA, max path %d\n", c.Subject.CommonName, int(c.NotAfter.Sub(c.NotBefore)/day), c.MaxPathLen)
	}
	fmt.Printf("leaf %s: %v\n", leaf.DNSNames[0], leaf.NotAfter.Sub(leaf.NotBefore))

	fmt.Println("at 09:00:", check(leaf, inter, root, "ledger.dwa.internal", start.Add(time.Hour)))
	fmt.Println("root not trusted:", check(leaf, inter, nil, "ledger.dwa.internal", start.Add(time.Hour)))
	fmt.Println("wrong name:", check(leaf, inter, root, "bonwire.example", start.Add(time.Hour)))
	fmt.Println("at 21:00:", check(leaf, inter, root, "ledger.dwa.internal", start.Add(13*time.Hour)))

	late, _ := issue(leafTemplate("ledger.dwa.internal", start.Add(6*day+18*time.Hour), 12*time.Hour, inter), inter, interKey)
	fmt.Printf("leaf issued 2026-12-17 02:00: %v (clamped to the intermediate)\n", late.NotAfter.Sub(late.NotBefore))
}
```

What moves me in this design is its modesty. The household's seal does not pretend to be the kingdom's. It is trusted exactly as far as the people who chose to trust it, and its keys are given lives so short that their loss would hardly matter. Public certificate authorities rest on the same mathematics, enlarged by agreements among browser makers into trust that spans the planet; the cooperative's authority rests on the treasurer's decision to install one file. The structure is identical, root, intermediate, leaf, signatures all the way up, and only the circle of agreement differs. Trust, it turns out, is not a property of a key. It is a decision about one, made by people, and the mathematics faithfully carries that decision as far as it was meant to go.

## Part VII: The Okyeame Who Relays

### Letter 38: On SNI and the Choosing of the Staff

Dear Reader,

In Part VI we watched the staffs being made. Letter 33 walked through the ceremony of ACME, Letter 34 the proofs at the door, Letter 35 the renewal of a staff that grows old, Letter 36 the granary where the staffs are kept, and Letter 37 the household's own seal for names the world will never see. By now dwa, Efua's server at 203.0.113.10, holds a small bundle of certificates: one for `bonwire.example`, one for `www.bonwire.example`, one for `api.bonwire.example`, one for `relay.bonwire.example`, and one from the internal authority for `ledger.dwa.internal`. All of them answer on the same address and the same port, 443.

So here is the question this letter must answer, and it is sharper than it looks. A browser in Accra opens a TCP connection to 203.0.113.10, port 443. Before a single byte of HTTP passes, before any `Host:` header exists, the TLS handshake must begin, and the server's first real act in that handshake is to show a certificate. Which one? The server knows only an IP address and a port, and five different names share both. If it shows the staff for `api.bonwire.example` to a browser that wanted `bonwire.example`, the browser will refuse, rightly, and the weavers lose a sale.

The answer is a field in the very first message the client sends. Let us look at the bytes before we name the thing, as Ken Thompson would want.

**The bytes on the wire.** A TLS connection opens with the client's ClientHello. It travels inside a TLS record, and in TLS 1.2 and 1.3 alike it is sent in the clear, because no keys exist yet. Stripped to the parts we need, it looks like this:

```text
TLS record header
  16                      content type 22: handshake
  03 01                   legacy record version
  02 00                   length of what follows
Handshake header
  01                      handshake type 1: ClientHello
  00 01 fc                length
ClientHello body
  03 03                   legacy version
  <32 random bytes>       client random
  <session id>            
  <cipher suites>         the ciphers the client can speak
  <compression methods>   
  <extensions ...>
     00 00                extension type 0: server_name
     00 18                extension length
       00 16              server name list length
       00                 name type 0: host_name
       00 13              name length 19
       61 70 69 2e 62 6f 6e 77 69 72 65 2e 65 78 61 6d 70 6c 65
                          "api.bonwire.example"
     00 10 ...            extension 16: ALPN ("h2", "http/1.1")
     ...                  supported groups, key shares, signature algorithms
```

That extension, type zero, is Server Name Indication, SNI, defined in RFC 6066. The client writes the hostname it means to reach, as plain ASCII, into its first message. The server reads it before choosing anything. The RFC allows only DNS hostnames here, not IP addresses, which is why a client that connects to a bare IP sends no SNI at all, a case we will meet again below.

Notice what this means. The name of the house you are visiting is announced at the gate, in a voice anyone on the road can hear. A network observer cannot read your HTTP, but it can read `api.bonwire.example` in the ClientHello. Caddy 2.10 added Encrypted ClientHello (ECH), which hides the true name inside an encrypted inner hello and shows only a public name outside; it needs a DNS provider module to publish its keys in DNS, and since 2.11 Caddy rotates those keys on its own. ECH is the future of this field. For now, read SNI as a public announcement, because for most of the world's handshakes it still is one.

**The smallest Go program that chooses.** Go's `crypto/tls` gives the server a hook for exactly this moment. A `tls.Config` may carry a function, `GetCertificate`, which the library calls during each handshake with a `*tls.ClientHelloInfo`. Its `ServerName` field is the SNI value. Whatever certificate the function returns is the one the client sees.

```go
package main

import (
	"crypto/tls"
	"log"
	"net/http"
	"strings"
)

func main() {
	staffs := map[string]*tls.Certificate{} // filled from disk at start
	cfg := &tls.Config{
		GetCertificate: func(hello *tls.ClientHelloInfo) (*tls.Certificate, error) {
			if c, ok := staffs[strings.ToLower(hello.ServerName)]; ok {
				return c, nil
			}
			return nil, nil // nil, nil: let the library fall back
		},
	}
	srv := &http.Server{Addr: ":8443", TLSConfig: cfg}
	log.Fatal(srv.ListenAndServeTLS("", ""))
}
```

Twenty lines, and every multi-name HTTPS server in the world is a refinement of them. Three refinements matter. First, names are case-insensitive in DNS, so the lookup must normalize: `API.Bonwire.Example` is the same house. Second, some certificates cover a family of names through a wildcard, and the lookup must find them. Third, the function runs inside every handshake, so it must be fast and must never block on slow work unless that work is unavoidable.

**The wildcard rule.** A certificate for `*.bonwire.example` covers `api.bonwire.example` and `relay.bonwire.example`. It does not cover `bonwire.example` itself, and it does not cover `x.api.bonwire.example`. The star stands for exactly one label, the left-most one. Letter 32 gave you the same rule from the other side: Caddy accepts `*.example.com` as a name it will manage, but not `sub.*.example.com`, not `foo*.example.com`, and not `*.*.example.com`. One star, one label, at the left.

Efua does not use a wildcard today, and she has a good reason. Let's Encrypt grants wildcard certificates only through the DNS-01 challenge, and DNS-01 needs a DNS provider plugin that the standard Caddy build does not include. With five names, five separate certificates obtained over HTTP-01 and TLS-ALPN-01 cost her nothing. If the cooperative one day grows to forty subdomains she may build Caddy with her DNS provider's module and take a wildcard. When she does, Caddy 2.10 and later will use that configured wildcard for the individual subdomains it covers, instead of fetching a separate certificate for each, unless she asks otherwise with `force_automate`.

**How Caddy really does it.** Caddy hands the handshake to certmagic, the certificate library that lives beside it. The `tls.Config` that Caddy's HTTP servers use carries certmagic's `GetCertificate`, and the heart of it is a function named `getCertificateFromCache`. Here is its logic, read from the source and drawn as a ladder:

```text
ClientHello arrives
   │
   ├─ normalize ServerName (lowercase, trimmed)
   │
   ├─ SNI empty?
   │     ├─ try a certificate for the local IP the client connected to
   │     └─ try default_sni, if configured
   │
   └─ SNI present?
         ├─ exact match in the cache                 api.bonwire.example
         └─ replace labels with * from the left:     *.bonwire.example
                                                     *.*.example
                                                     *.*.*
            and look each candidate up exactly
   │
   ├─ still nothing? try fallback_sni, if configured
   │
   └─ nothing at all: on-demand may obtain one (Letter 39); otherwise the
      handshake fails: "no certificate available for '<name>'"
```

Look at the wildcard step closely, because it is cleverer than my twenty-line program. certmagic does not parse wildcards at all. It turns the *requested name* into candidate wildcard names and looks each one up as an ordinary string key. A certificate for `*.bonwire.example` sits in the cache under that very string. The request `api.bonwire.example` produces the candidate `*.bonwire.example` on the first step and finds it. The request `x.api.bonwire.example` produces `*.api.bonwire.example`, then `*.*.bonwire.example`, and neither string is the name of any certificate Caddy would ever hold, so the one-label rule falls out of the data without a line of special logic. That is Pike's Rule 5 in a dozen lines: "Data dominates. If you've chosen the right data structures and organized things well, the algorithms will almost always be self-evident."

The empty-SNI branch deserves a sentence. Old clients, some health checkers, and anything that connects to `https://203.0.113.10/` send no name. Caddy first looks for a certificate issued for the IP address itself (the internal CA can issue those, as Letter 32 said of addresses like `127.0.0.1`), then for the name you set with the global option `default_sni`. The rarer `fallback_sni` serves a client that sends one name but will accept a certificate for another, a situation some CDNs create.

Two more facts about speed. The cache is in memory; the handshake reads from it and does not touch the disk on the ordinary path. certmagic goes to storage during a handshake only when on-demand TLS is enabled or when the cache is nearly full (ninety percent of a configured capacity), so the common case is a map lookup under a read lock. And the same `GetCertificate` hook does one more job you met in Letter 34: when a CA connects to prove a TLS-ALPN-01 challenge, the ClientHello asks for the special protocol `acme-tls/1`, and certmagic answers with the challenge certificate instead of a real one. One door, two kinds of visitor, told apart by what they say in the first message.

Where it lives: `handshake.go` in github.com/caddyserver/certmagic, functions `GetCertificate`, `getCertificateFromCache` and `getCertDuringHandshake`.

**What the Caddyfile says about it.** Almost nothing, and that is the point. Every site address in Efua's Caddyfile becomes a name in the cache; SNI selection needs no directive. The few knobs that exist are global:

```caddyfile
{
	email efua@bonwire.example
	default_sni bonwire.example
	servers {
		strict_sni_host on
	}
}

bonwire.example {
	root * /srv/bonwire/site
	file_server
}

api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002
}
```

`default_sni bonwire.example` tells Caddy which staff to show a client that names no house. `strict_sni_host on` adds a check after the handshake: the request's `Host` header must match the name the client gave in its ClientHello. The source explains why this exists. Without it, a client could send a harmless SNI, receive the harmless certificate, and then put a different, restricted name in its `Host` header on the same connection. When some sites demand client certificates and others do not, that gap matters; Caddy turns the check on for you when client authentication is configured, and lets you turn it on yourself.

**The court.** Picture the gate of Manhyia Palace on a day when several courts sit at once: the Asantehene's own, and the courts of divisional chiefs who have come to Kumasi for the occasion. A petitioner arrives. Before he may say one word of his case, the gatekeeper asks the only question that matters at the threshold: *whose court do you seek?* The answer is spoken aloud in the open forecourt, where anyone standing near can hear it. That is the ClientHello's server name: public, first, and before the substance. The okyeame on duty holds not one staff but a bundle, each akyeamepoma carved with the proverb of a particular stool, and he chooses the staff that matches the name he has heard. He does not choose by the petitioner's face or the road he came by; he chooses by the name. If he raises the wrong staff, the petitioner, who knows which proverb belongs to which stool, turns away, as a browser turns away from a certificate for the wrong name. Some staffs are made for a whole household rather than one chief: they may be raised for any member of that house, the sons, but not the grandsons, and not the head of the house himself, who has his own. That is the wildcard, one generation deep. And when a petitioner arrives who cannot name a court at all, the okyeame raises the staff he has been told to raise by default, because a gate must answer something. The structure is the same in both places: *the name comes first, the name selects the authority, and the authority must be shown before the speech begins.*

**The practitioner's secret:** when a browser complains about the wrong certificate, the fault is almost never in Caddy's choosing. It is in what was asked. Test the gate with the name spelled out, exactly as a browser would send it, and you will see which staff comes back:

```bash
openssl s_client -connect 203.0.113.10:443 -servername api.bonwire.example </dev/null 2>/dev/null \
	| openssl x509 -noout -subject -ext subjectAltName
```

Change `-servername` and watch the answer change; drop it and you see what clients without SNI get. With curl, `--resolve api.bonwire.example:443:203.0.113.10` makes curl send the right SNI to an address before DNS points there, which is how you test a new server before you move the domain. Nine times in ten, the "wrong certificate" is a DNS record still pointing at the old server, or a load balancer in front that ends TLS itself and never passes the name through.

**To rebuild it in any language:** the certificate must be chosen inside the handshake, from the ClientHello's server name, before any HTTP exists. Normalize the name to lowercase; look it up exactly; then look up wildcard candidates made by replacing labels from the left with `*`, each as an exact string key; then fall back to a configured default for clients that send no name. Keep the lookup in memory behind a read lock, so that a handshake never waits on disk unless it must obtain or load something new. In Rust, rustls offers the same hook as a `ResolvesServerCert` trait whose `resolve` method receives the ClientHello; in C, OpenSSL's servername callback (`SSL_CTX_set_tlsext_servername_callback`) is the place; in Python, `ssl.SSLContext.sni_callback`. The language changes; the moment does not.

**Your turn.** Build the gate's choosing for real. The program below makes two self-signed staffs, one for `bonwire.example` and one for `*.bonwire.example`, and runs a real TLS listener on the loopback address. Then it performs four real handshakes, each announcing a different server name, and prints the name on the certificate that came back. The `lookup` function is incomplete: it knows only exact names. Teach it the wildcard rule.

```go-exercise
//! task: Efua is testing dwa's gate. Two staffs are in the cache: bonwire.example and *.bonwire.example. Four petitioners announce themselves in their ClientHello: bonwire.example, API.bonwire.example (shouting), relay.bonwire.example, and x.api.bonwire.example. The starter already lowercases and tries an exact match; add the wildcard that replaces exactly the left-most label. The handshake for x.api.bonwire.example must be refused, because a star covers one label only.
//! expect: bonwire.example -> bonwire.example
//! expect: API.bonwire.example -> *.bonwire.example
//! expect: relay.bonwire.example -> *.bonwire.example
//! expect: x.api.bonwire.example -> refused
//! hint: After the exact lookup fails, find the first "." in the name and look up "*" + name[i:].
package main

import (
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"errors"
	"fmt"
	"math/big"
	"strings"
	"time"
)

// staff makes a self-signed certificate for one name, standing in for
// a certificate Caddy obtained by ACME.
func staff(name string) tls.Certificate {
	key, _ := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	tmpl := &x509.Certificate{
		SerialNumber: big.NewInt(1),
		Subject:      pkix.Name{CommonName: name},
		DNSNames:     []string{name},
		NotBefore:    time.Now().Add(-time.Hour),
		NotAfter:     time.Now().Add(time.Hour),
	}
	der, _ := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	return tls.Certificate{Certificate: [][]byte{der}, PrivateKey: key}
}

// cache holds the staffs by the name they were granted for.
var cache = map[string]*tls.Certificate{}

// lookup finds the staff for a server name.
func lookup(name string) (*tls.Certificate, error) {
	name = strings.ToLower(name)
	if c, ok := cache[name]; ok {
		return c, nil
	}
	return nil, errors.New("no certificate for " + name)
}

func main() {
	for _, n := range []string{"bonwire.example", "*.bonwire.example"} {
		c := staff(n)
		cache[n] = &c
	}
	ln, _ := tls.Listen("tcp", "127.0.0.1:0", &tls.Config{
		GetCertificate: func(hello *tls.ClientHelloInfo) (*tls.Certificate, error) {
			return lookup(hello.ServerName)
		},
	})
	defer ln.Close()
	go func() {
		for {
			c, err := ln.Accept()
			if err != nil {
				return
			}
			go func() { c.(*tls.Conn).Handshake(); c.Close() }()
		}
	}()
	for _, sni := range []string{"bonwire.example", "API.bonwire.example", "relay.bonwire.example", "x.api.bonwire.example"} {
		conn, err := tls.Dial("tcp", ln.Addr().String(), &tls.Config{ServerName: sni, InsecureSkipVerify: true})
		if err != nil {
			fmt.Println(sni, "-> refused")
			continue
		}
		fmt.Println(sni, "->", conn.ConnectionState().PeerCertificates[0].Subject.CommonName)
		conn.Close()
	}
}
```

```go-solution
package main

import (
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"errors"
	"fmt"
	"math/big"
	"strings"
	"time"
)

// staff makes a self-signed certificate for one name, standing in for
// a certificate Caddy obtained by ACME.
func staff(name string) tls.Certificate {
	key, _ := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	tmpl := &x509.Certificate{
		SerialNumber: big.NewInt(1),
		Subject:      pkix.Name{CommonName: name},
		DNSNames:     []string{name},
		NotBefore:    time.Now().Add(-time.Hour),
		NotAfter:     time.Now().Add(time.Hour),
	}
	der, _ := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	return tls.Certificate{Certificate: [][]byte{der}, PrivateKey: key}
}

// cache holds the staffs by the name they were granted for.
var cache = map[string]*tls.Certificate{}

// lookup finds the staff for a server name: the exact name first,
// then a wildcard that replaces exactly one (the left-most) label.
func lookup(name string) (*tls.Certificate, error) {
	name = strings.ToLower(name)
	if c, ok := cache[name]; ok {
		return c, nil
	}
	if i := strings.Index(name, "."); i > 0 {
		if c, ok := cache["*"+name[i:]]; ok {
			return c, nil
		}
	}
	return nil, errors.New("no certificate for " + name)
}

func main() {
	for _, n := range []string{"bonwire.example", "*.bonwire.example"} {
		c := staff(n)
		cache[n] = &c
	}
	ln, _ := tls.Listen("tcp", "127.0.0.1:0", &tls.Config{
		GetCertificate: func(hello *tls.ClientHelloInfo) (*tls.Certificate, error) {
			return lookup(hello.ServerName)
		},
	})
	defer ln.Close()
	go func() {
		for {
			c, err := ln.Accept()
			if err != nil {
				return
			}
			go func() { c.(*tls.Conn).Handshake(); c.Close() }()
		}
	}()
	for _, sni := range []string{"bonwire.example", "API.bonwire.example", "relay.bonwire.example", "x.api.bonwire.example"} {
		conn, err := tls.Dial("tcp", ln.Addr().String(), &tls.Config{ServerName: sni, InsecureSkipVerify: true})
		if err != nil {
			fmt.Println(sni, "-> refused")
			continue
		}
		fmt.Println(sni, "->", conn.ConnectionState().PeerCertificates[0].Subject.CommonName)
		conn.Close()
	}
}
```

Run it and notice that the handshake for `x.api.bonwire.example` fails on the client side even though your code ran on the server side. The server's refusal travels back as a TLS alert, and the client's `Dial` returns an error. Nothing else was exchanged: no HTTP, no headers, no cookies. The petitioner was turned away at the threshold, before the case was ever heard.

Stand back and see how small the hinge is. One field of nineteen bytes, written by the client in the first message it ever sends, lets a single machine in Kumasi speak with the authority of five different names, each proven by a different chain of signatures reaching back to a root that the browser in Accra already trusts. The name comes first; the name selects the authority; the authority is shown before a word of the case is spoken. It is the oldest protocol of every court on earth, and somebody had to write it down as extension type zero so that machines could keep it too.

### Letter 39: On On-Demand TLS and the Stranger at the Gate

Dear Reader,

The last letter ended with a failure we treated as correct: a petitioner announced a name for which the okyeame held no staff, and the gate refused him. For a server whose names are all written in its configuration, that is the right answer. But the Bonwire cooperative has a problem that the configuration cannot hold.

Akosua, one of the fourteen weavers, has bought her own domain, `akosua-kente.example`, because her customers in London and Houston remember her name better than the cooperative's. Kwaku wants `kwaku-weaves.example`. Next month two more weavers will want theirs, and the month after, perhaps a weaver will let her domain lapse and someone else will buy it. Efua could add each name to the Caddyfile and reload, every time, forever. Or she could teach the gate to recognize a stranger, ask the household whether this stranger belongs, and have a staff made on the spot. That second way is on-demand TLS, and this letter is about doing it without letting the whole world in.

**The mechanism.** Recall the ladder from Letter 38. A ClientHello arrives naming `akosua-kente.example`; the cache has no certificate for it, exact or wildcard. With ordinary configuration the handshake fails there. With on-demand TLS enabled, certmagic takes three more steps inside the handshake, while the browser waits:

```text
ClientHello: SNI = akosua-kente.example
   │
   ├─ in the memory cache?               yes → serve it (and renew if due)
   │
   ├─ another handshake already fetching this name?
   │                                     yes → wait for that one (up to 2 min)
   │
   ├─ does the name qualify at all?       empty, a dot at either end, a misplaced *,
   │                                     forbidden characters → refuse
   │
   ├─ ASK PERMISSION                      GET http://localhost:9001/domains/allowed?domain=akosua-kente.example
   │                                     2xx → allowed; anything else → refuse
   │
   ├─ in storage already (another instance, or before a restart)?
   │                                     yes → load it into the cache, serve it
   │
   └─ obtain it now by ACME (Letters 33–34), store it, load it, serve it
                                         (the browser waits; a timeout of 180 s guards the wait)
```

Everything after the first line runs only for names not yet in the cache, so the cost is paid once per name, not once per visitor. The second step is a small piece of good manners: if fifty browsers open fifty connections to a brand-new name in the same second, only one handshake does the work and the other forty-nine wait for its result, so the CA sees one order, not fifty.

The step that matters is the fourth. Read what would happen without it. Anyone in the world can point any DNS name at 203.0.113.10; DNS is not Efua's to control. A mischievous person could create ten thousand names under a domain he owns, point them all at dwa, and open a connection to each. Without a gate on the gate, dwa would dutifully order ten thousand certificates from Let's Encrypt, fill its disk, and run the cooperative's ACME account into the CA's rate limits, so that when the real `bonwire.example` certificate came due for renewal, the CA would say no. On-demand TLS without permission is an open invitation to spend someone else's credit.

The Caddy authors decided that this mistake should be impossible to make by accident. Since the permission requirement was tightened, a configuration that enables on-demand TLS without an `ask` endpoint or a permission module does not load. I tried it on purpose with this Caddyfile:

```caddyfile
https:// {
	tls {
		on_demand
	}
	respond "Akwaaba"
}
```

and `caddy validate` refused it with:

```text
on-demand TLS cannot be enabled without a permission module to prevent abuse; please refer to documentation for details
```

This is Law IV, safe by default, applied to the most dangerous switch in the whole TLS app. (Two narrow exceptions exist in the source: when the only issuer is the internal CA, which costs nobody anything, and when certificates come from an explicit external manager. Neither applies to Efua.)

**The ask endpoint.** The permission is a plain HTTP question. Caddy sends `GET` to the URL you give, adding one query parameter, `domain`, holding the name from the ClientHello. If the answer's status is any 2xx, Caddy proceeds; any other status, or a failure to connect, denies the certificate and fails the handshake. The body is ignored. Reading the source tells us two more details worth knowing: the request has a ten-second timeout, and redirects are not followed, so an ask endpoint that answers `301` is a refusal, not a pointer.

Efua already runs the orders API on `localhost:9001`, and that program already knows the weavers, so the question goes there. In Go the endpoint is a handful of lines:

```go
// in the orders API: does this domain belong to one of our weavers?
http.HandleFunc("/domains/allowed", func(w http.ResponseWriter, r *http.Request) {
	d := strings.ToLower(r.URL.Query().Get("domain"))
	if _, ok := weaverDomains[d]; !ok { // loaded from the cooperative's database
		http.NotFound(w, r)
		return
	}
	w.WriteHeader(http.StatusNoContent) // 204 is a 2xx: allowed
})
```

Keep three properties. It must answer fast, because a browser is waiting inside a handshake. It must answer from data the cooperative controls (a table of weavers' domains, kept by the people who know who the weavers are), never from something an outsider can influence, like "does this name resolve to us?", which any stranger can arrange. And it must listen only on localhost, because it is a question from the gate to the household, not a public service.

**The Caddyfile.** The global option holds the restriction; a site block switches the feature on. For the weavers' domains Efua uses the catch-all address `https://`, which means "any name, over HTTPS", so the block catches every stranger who is not one of the named sites:

```caddyfile
{
	email efua@bonwire.example
	on_demand_tls {
		ask http://localhost:9001/domains/allowed
	}
}

bonwire.example {
	root * /srv/bonwire/site
	file_server
}

https:// {
	tls {
		on_demand
	}
	reverse_proxy localhost:9001 localhost:9002
}
```

The weavers' pages are served by the orders API itself, which reads the `Host` header to know whose shop to show, so `https://` proxies there. Named site blocks still win for their own names, because the adapter puts host-matched routes before the catch-all.

Run `caddy adapt --pretty` on that file and look at what the adapter made of `ask`. In the TLS app's automation section you will find:

```json
"on_demand": {
	"permission": {
		"endpoint": "http://localhost:9001/domains/allowed",
		"module": "http"
	}
}
```

The Caddyfile word `ask` became a module: `tls.permission.http`, with an `endpoint`. In JSON the old field `ask` is deprecated since 2.8 in favour of this `permission` module, and giving both at once is an error. The Caddyfile kept the short word because people know it. This is Law II at work: "permission to issue" is a small interface, `caddytls.OnDemandPermission`, and the HTTP question is one module that implements it. Someone who keeps weavers' domains in Redis could write a permission module that asks Redis instead, and Caddy's core would never know the difference.

The same adapt output shows one more thing. The automation policy for the catch-all carries both issuers, Let's Encrypt and ZeroSSL's ACME endpoint, because Efua set `email` (without an email, since 2.8, only Let's Encrypt would be there). A stranger's certificate is made by the same ceremony as any other.

Where it lives: `modules/caddytls/ondemand.go` in Caddy (the `PermissionByHTTP` module and its `CertificateAllowed` method), and `handshake.go` in certmagic (`getCertDuringHandshake`, `checkIfCertShouldBeObtained`, `obtainOnDemandCertificate`).

**The cost you accept.** The first visitor to `akosua-kente.example` waits while dwa asks the API, talks to the CA, proves control of the name, and receives the certificate. That is seconds, sometimes more. Every later visitor is served from the cache. If the CA is unreachable at that moment, the first visitor's handshake fails, and the next attempt tries again. Efua accepts this because the alternative, editing the Caddyfile by hand for every weaver, fails more often and more quietly. She also makes the first visit hers rather than a customer's: when the API records a new weaver's domain, it runs `curl -sI https://akosua-kente.example/` once from the office, so the staff is made before any customer arrives.

There is a further consequence worth stating plainly. Each on-demand certificate is renewed like any other, on the schedule of Letter 35, and kept in storage like any other, under the layout of Letter 36. If Akosua lets her domain go and Efua removes it from the API's table, the ask endpoint will refuse it from then on, but a certificate already in storage stays there until it expires. Permission governs issuance, not memory.

**The court.** A durbar is under way at the palace, and a stranger arrives at the gate. He names a house the gatekeeper has never been told of: "I come for Akosua's household." The okyeame does not turn him away out of hand, and he does not wave him through either. He sends a runner inward, by the household's own path, with one question: *is Akosua of this household?* The runner comes back with yes or no, and the okyeame acts on nothing else: not the stranger's fine cloth, not his insistence, not the fact that he has found his way to the gate, because anyone can find his way to a gate. If the answer is yes, the okyeame sends for a staff to be made for that house through the proper ceremony, and the stranger waits while it is done; the next petitioner who names Akosua's house finds the staff already in the okyeame's hand. If the answer is no, the stranger is refused at the threshold, and the stool authority that grants staffs is never troubled with his request. A gate that granted a staff to every name shouted at it would soon find the stool authority refusing to grant staffs at all. The structure is the same in both places: *a name the gate does not know is decided by the household, asked by a private path, before any authority outside is troubled.*

**The practitioner's secret:** test the ask endpoint before you trust it, from the machine Caddy runs on, exactly as Caddy will call it:

```bash
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:9001/domains/allowed?domain=akosua-kente.example'
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:9001/domains/allowed?domain=evil.example'
```

The first must print a 2xx code and the second must not. Then test it a third way that most people forget: stop the orders API and ask again. Caddy treats a failed ask as a refusal, which is the safe answer, but it means that while the API is down, no new weaver's certificate can be made. Existing certificates keep working, because they are already in the cache. If your ask endpoint lives in a program you restart often, you have tied the birth of new staffs to that program's uptime; know it, and keep the endpoint small.

**To rebuild it in any language:** an on-demand issuer must decide inside the handshake, in this order: serve from the cache if present; collapse concurrent requests for the same new name into one; refuse names that cannot qualify; ask a permission oracle the server operator controls, and treat any non-success, timeout or network error as a refusal; load from shared storage before obtaining; obtain, store, then serve. Refuse to start at all if on-demand is enabled with no permission oracle. The oracle's question is the name; its answer is a single bit.

**Your turn.** Build the gate's decision with a real ask endpoint: an `httptest` server standing in for Efua's orders API. It allows two weavers' domains and answers 204, which is a 2xx. The starting `decide` treats only 200 as permission, so it wrongly refuses Akosua. Fix the rule, and make sure the second visit to Akosua's domain (shouted in capitals) is served from the cache without troubling the API again.

```go-exercise
//! task: dwa meets four strangers: akosua-kente.example, Akosua-Kente.example (the same house, shouted), evil.example, and kwaku-weaves.example. Efua's ask endpoint answers 204 No Content for weavers' domains and 404 for anything else. Fix decide so that any 2xx status means "issue", the name is lowercased before the cache is consulted, and a cached name never calls the ask endpoint. Print each decision and the number of ask calls.
//! expect: akosua-kente.example: ask -> issue
//! expect: Akosua-Kente.example: cached
//! expect: evil.example: ask -> refuse
//! expect: kwaku-weaves.example: ask -> issue
//! expect: ask calls: 3
//! hint: Caddy's rule is resp.StatusCode < 200 || resp.StatusCode > 299 means refuse.
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
)

var asks int

// gate decides whether dwa may obtain a staff for a stranger's name.
type gate struct {
	ask   string          // Efua's ask endpoint
	cache map[string]bool // names that already hold a staff
}

func (g *gate) decide(name string) string {
	name = strings.ToLower(name)
	if g.cache[name] {
		return "cached"
	}
	resp, err := http.Get(g.ask + "?domain=" + url.QueryEscape(name))
	if err != nil {
		return "ask -> refuse"
	}
	resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return "ask -> refuse"
	}
	g.cache[name] = true
	return "ask -> issue"
}

func main() {
	members := map[string]bool{"akosua-kente.example": true, "kwaku-weaves.example": true}
	api := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		asks++
		if r.URL.Path != "/domains/allowed" || !members[r.URL.Query().Get("domain")] {
			http.NotFound(w, r)
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}))
	defer api.Close()
	g := &gate{ask: api.URL + "/domains/allowed", cache: map[string]bool{}}
	for _, n := range []string{"akosua-kente.example", "Akosua-Kente.example", "evil.example", "kwaku-weaves.example"} {
		fmt.Printf("%s: %s\n", n, g.decide(n))
	}
	fmt.Println("ask calls:", asks)
}
```

```go-solution
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
)

var asks int

// gate decides whether dwa may obtain a staff for a stranger's name.
type gate struct {
	ask   string          // Efua's ask endpoint
	cache map[string]bool // names that already hold a staff
}

func (g *gate) decide(name string) string {
	name = strings.ToLower(name)
	if g.cache[name] {
		return "cached"
	}
	resp, err := http.Get(g.ask + "?domain=" + url.QueryEscape(name))
	if err != nil {
		return "ask -> refuse"
	}
	resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode > 299 {
		return "ask -> refuse"
	}
	g.cache[name] = true
	return "ask -> issue"
}

func main() {
	members := map[string]bool{"akosua-kente.example": true, "kwaku-weaves.example": true}
	api := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		asks++
		if r.URL.Path != "/domains/allowed" || !members[r.URL.Query().Get("domain")] {
			http.NotFound(w, r)
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}))
	defer api.Close()
	g := &gate{ask: api.URL + "/domains/allowed", cache: map[string]bool{}}
	for _, n := range []string{"akosua-kente.example", "Akosua-Kente.example", "evil.example", "kwaku-weaves.example"} {
		fmt.Printf("%s: %s\n", n, g.decide(n))
	}
	fmt.Println("ask calls:", asks)
}
```

Three ask calls for four strangers: the cache spared the household one question. On a busy day with a thousand visitors to Akosua's shop, it spares the household nine hundred and ninety-nine.

Consider what the cooperative has gained. Fourteen weavers, each with a name of her own, each proven to every browser on earth by a certificate that nobody at Bonwire ever requested by hand, each made at the moment it was first needed and renewed without being remembered. And the whole arrangement is held safe by one question, asked by a private path, answered from a table the cooperative keeps. Openness and safety are not opposites here. The gate can afford to be generous to strangers precisely because the household, and only the household, decides who is family.

### Letter 40: On the Reverse Proxy and the Relayed Word

Dear Reader,

Until now the gate has done its own work: it has served files from the storeroom (Letter 24), answered with fixed words (Letter 4), and chosen staffs (Letters 38 and 39). But the most valuable thing behind Efua's gate is not a file. It is the orders API, a Go program that knows every cloth, every weaver and every cedi owed, running as two copies on `localhost:9001` and `localhost:9002`. Those programs listen only on the loopback address. No browser on earth can reach them directly. Every order a customer places must pass through Caddy, which carries it in, waits for the answer, and carries the answer out.

This is the reverse proxy, the handler named `reverse_proxy`, module `http.handlers.reverse_proxy`, and it is the busiest office in most Caddy deployments. Part VII is about it. This letter is about the single round trip: what is carried, what is changed, what is left behind at the gate.

**Why "reverse".** A forward proxy acts for the client: an office network sends all its browsing through one, and the websites see the proxy. A reverse proxy acts for the server: the world sends its requests to one address, and the proxy decides which program behind it should answer. The client believes it is talking to `api.bonwire.example`. It never learns that the answer came from port 9002 on the same machine.

**The bytes, before and after.** I ran Caddy 2.11.9 on a test port in front of a tiny program that prints every header it receives, and sent it a request crafted to show what the proxy does. Here is what the client sent:

```text
GET /orders/ord-0042 HTTP/1.1
Host: api.bonwire.example
User-Agent: curl/8.7.1
Accept: */*
X-Forwarded-For: 6.6.6.6
Connection: X-Weaver-Token
X-Weaver-Token: abc
X_Secret: 1
```

And here is what the program behind Caddy received:

```text
GET /orders/ord-0042 HTTP/1.1
Host: api.bonwire.example
User-Agent: curl/8.7.1
Accept: */*
Via: 1.1 Caddy
X-Forwarded-For: ::1
X-Forwarded-Host: api.bonwire.example
X-Forwarded-Proto: http
Accept-Encoding: gzip
```

Read the two side by side; each difference is a decision.

- `Host` passed through unchanged. For a plain-HTTP upstream, Caddy forwards the client's `Host`, so the orders API can tell which site was asked for. (For an `https://` upstream, since 2.11 Caddy rewrites `Host` to the upstream's own host and port automatically, because a TLS server elsewhere expects its own name; the old incantation `header_up Host {upstream_hostport}` is no longer needed.)
- `X-Forwarded-For: 6.6.6.6` was thrown away and replaced by the address Caddy actually saw, `::1`, because I connected from the same machine. The client claimed to have come through a proxy at 6.6.6.6; Caddy had no reason to believe it.
- `X-Forwarded-Host` and `X-Forwarded-Proto` were added, telling the program the original host and whether the client spoke HTTP or HTTPS. On the real site the value is `https`.
- `Connection: X-Weaver-Token` and `X-Weaver-Token` both vanished. The `Connection` header names headers meant only for this one hop, and a proxy must remove them.
- `X_Secret` vanished too. Since 2.11.4, Caddy drops request header names containing underscores (and since 2.11.6, dots), and the danger such names carry is plain: a backend that treats `X_Secret` and `X-Secret` as one name (CGI-style environments turn both into `HTTP_X_SECRET`) can be handed a header that a check in front of it never recognised. The server option `expected_underscore_headers` lets a named exception through.
- `Via: 1.1 Caddy` was added: the protocol version of the hop and who relayed it. Caddy has sent `Via` since 2.10.
- `Accept-Encoding: gzip` was added by Caddy's HTTP transport, because the client sent none; the transport then handles the compressed answer itself. The transport option `compression off` stops this.

When I stopped the program behind Caddy and asked again, the client received `502 Bad Gateway`: the gate could not reach the inner court, and said so.

**Hop-by-hop and end-to-end.** HTTP divides headers into two kinds. End-to-end headers, like `Accept`, `Cookie` and `Content-Type`, belong to the conversation between the client and the final server, and a proxy must carry them. Hop-by-hop headers belong to one connection only: `Connection`, `Keep-Alive`, `Proxy-Connection`, `Proxy-Authenticate`, `Proxy-Authorization`, `TE`, `Trailer`, `Transfer-Encoding`, `Upgrade`, and any header the `Connection` header names. If a proxy forwarded `Keep-Alive: timeout=5`, it would be telling the backend about a connection the backend is not part of. Caddy's list, a variable named `hopHeaders`, adds one more, `Alt-Svc`, which advertises alternative services for one connection's origin and would mislead if relayed.

Two small exceptions show how carefully the list is applied. If the client sent `TE: trailers`, Caddy keeps exactly that value, because it means "I can receive trailers", and Caddy can. And if the request is an upgrade, as a WebSocket handshake is, Caddy strips everything and then puts back `Connection: Upgrade` and the `Upgrade` header, because without them the backend cannot agree to switch protocols. Letter 44 is about that line.

**The smallest Go program that relays.** Go's standard library contains a reverse proxy, and for one upstream it is a few lines:

```go
package main

import (
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
)

func main() {
	orders, _ := url.Parse("http://localhost:9001")
	rp := &httputil.ReverseProxy{
		Rewrite: func(pr *httputil.ProxyRequest) {
			pr.SetURL(orders)    // send it to the inner court
			pr.Out.Host = pr.In.Host // keep the Host the client asked for
			pr.SetXForwarded()   // X-Forwarded-For, -Host, -Proto from what we saw
		},
	}
	log.Fatal(http.ListenAndServe(":8080", rp))
}
```

`Rewrite` receives the incoming request and the outgoing copy; the library strips hop-by-hop headers itself and, with `Rewrite`, never trusts incoming `X-Forwarded-*` unless you copy them across. The exercise at the end asks you to write that stripping and those headers by hand, so you will know what the library is doing for you.

**How Caddy really does it.** Caddy's handler is larger, because it does what that program cannot: many upstreams, load balancing, health, retries, streaming, rewriting. Its round trip runs in this order:

```text
ServeHTTP(w, r, next)
  │
  ├─ prepareRequest     clone the request; strip Connection-named and hop-by-hop
  │                     headers (keep TE: trailers; restore Upgrade if upgrading);
  │                     addForwardedHeaders: X-Forwarded-For / -Proto / -Host,
  │                     trusting prior values only from trusted_proxies; add Via
  │
  ├─ loop (Letter 43):
  │    ├─ select an upstream by policy among healthy ones     (Letters 41, 42)
  │    ├─ apply header_up, rewrite the URL to the upstream
  │    ├─ transport.RoundTrip(req)                             the "http" transport
  │    └─ on failure: count it, decide whether to try again
  │
  ├─ handle_response routes, if any matched the response
  │
  └─ copy the response: strip hop-by-hop from it, apply header_down,
     write status and headers, stream the body (Letter 44)
```

Where it lives: `modules/caddyhttp/reverseproxy/reverseproxy.go` (`prepareRequest`, `addForwardedHeaders`, the `hopHeaders` list) and `httptransport.go` beside it, in github.com/caddyserver/caddy.

**Whom to believe.** The `X-Forwarded-For` header is a chain of testimony: each proxy appends the address it received the request from. The last link is the only one the receiving proxy saw with its own eyes. Every earlier link was written by somebody else. Caddy's rule is strict: incoming `X-Forwarded-*` values are ignored unless the immediate peer is in `trusted_proxies`. If it is, Caddy keeps the prior chain and appends; if not, Caddy writes a chain of one. Efua's dwa is the edge of her network; nothing sits in front of it, so she sets no trusted proxies and every client's claim is discarded, as we saw with `6.6.6.6`.

If one day the cooperative puts dwa behind another proxy, say a load balancer on the office network at `10.0.0.2`, she will tell Caddy to believe that one machine, using the server-level global option (the recommended place, so that `client_ip` matching and logs also see the real client):

```caddyfile
{
	email efua@bonwire.example
	servers {
		trusted_proxies static 10.0.0.2/32
	}
}

api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002 {
		header_up X-Bonwire-Gate dwa
		header_down -Server
	}
}
```

Two subdirectives appear there. `header_up` changes the request on its way to the upstream; `header_down` changes the response on its way back. Both take the form `[+|-]<field> [<value|regexp> [<replacement>]]`: a bare field with a value sets it, `+` adds, `-` deletes, and three arguments replace by pattern. Here Efua stamps every relayed request with the name of the gate, and removes any `Server` header the orders API sends, so the world learns nothing about what runs inside.

**Upstream addresses.** The things you list after `reverse_proxy` are dial addresses, not URLs. `localhost:9001`, `[::1]:9001`, `http://localhost:9001`, `https://orders.example`, `h2c://127.0.0.1:9001`, `unix//run/orders.sock`, and ranges like `localhost:9001-9002` are all allowed. Paths and queries are not: `localhost:9001/api` is an error, because a proxy's job is to choose where to dial, and changing the path is the job of `rewrite`, `uri` or `handle_path`. Schemes may not be mixed in one handler.

**The court.** Inside Manhyia the chief does not hear petitioners at the gate, and petitioners do not walk into the inner court. The okyeame stands between. A woman from Bonwire comes with a complaint about a debt. She speaks; the okyeame listens, and then he carries her matter inward, re-spoken in proper court form. Look at what he carries and what he leaves. He carries the substance of her case, whole and undistorted, as a proxy carries the end-to-end headers and the body. He does not carry her asides to him, "speak softly, I am tired", "wait while I fetch my brother", because those were words for the gate, not for the chief: those are the hop-by-hop headers. He tells the chief what he himself knows about her, "she came from Bonwire, on foot, this morning", and that testimony the chief can trust, because the okyeame saw it: that is `X-Forwarded-For` written from the connection's own address. But if she says "the Bantamahene's linguist already heard my case and sends me on", the okyeame does not repeat that as fact unless that linguist is one he knows and trusts; a stranger's claim to have been vouched for is only a claim. And when the chief answers, the okyeame carries the judgement out in the same faithful way, keeping back only what was said for the inner court alone. The structure is the same in both places: *the relay carries the substance whole, drops what belonged to the outer conversation, and adds only what it witnessed itself.*

**The practitioner's secret:** behind a reverse proxy, every request your program receives comes from the proxy. `r.RemoteAddr` in Efua's orders API is always `127.0.0.1` or `::1`. A rate limiter keyed on `RemoteAddr` will throttle the whole world as one client; a log of client addresses will show one address all day. The program must read `X-Forwarded-For`, and here is the half people miss: it may trust that header only because nobody but Caddy can reach it. If the orders API listened on `0.0.0.0:9001`, anyone could connect to it directly and write whatever `X-Forwarded-For` they liked. Bind upstreams to `localhost` (or a private network the proxy alone can reach), and the header becomes trustworthy by construction.

**To rebuild it in any language:** a reverse proxy must copy the request, remove every hop-by-hop header and every header named in `Connection` (restoring `Connection: Upgrade` and `Upgrade` when the client asked to switch protocols), compute `X-Forwarded-For`, `-Proto` and `-Host` from what it observed directly, and keep prior values only when the immediate peer is a configured trusted proxy. It passes `Host` through for plain upstreams and sets it to the upstream's own name for TLS upstreams. It dials an upstream address, never a URL with a path. On a dial failure it answers 502. It strips hop-by-hop headers from the response as well before copying it out.

**Your turn.** Write the relay by hand, then send a real request through it to a real backend. The backend, an `httptest` server standing in for the orders API, prints every header it heard, sorted. The starting `relay` forwards the client's headers untouched, so the inner court hears the petitioner's asides and believes his claim about `6.6.6.6`. Fix it.

```go-exercise
//! task: A customer at 198.51.100.7 asks api.bonwire.example over HTTPS for order ord-0042. Her request carries a forged X-Forwarded-For: 6.6.6.6, a Keep-Alive header, and a Connection header naming X-Weaver-Token. Make relay strip every header named in Connection and every hop-by-hop header, then set X-Forwarded-For to the address the gate saw, X-Forwarded-Proto from whether the request came over TLS, X-Forwarded-Host from the Host, and Via to "1.1 okyeame". The court must hear only what the expected output shows.
//! expect: court heard Host: api.bonwire.example
//! expect: court heard Accept: application/json
//! expect: court heard Via: 1.1 okyeame
//! expect: court heard X-Forwarded-For: 198.51.100.7
//! expect: court heard X-Forwarded-Host: api.bonwire.example
//! expect: court heard X-Forwarded-Proto: https
//! expect: petitioner got 200 {"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400}
//! hint: Delete the Connection-named headers before deleting Connection itself; net.SplitHostPort(r.RemoteAddr) gives the address the gate saw.
package main

import (
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"sort"
	"strings"
)

var hopByHop = []string{"Alt-Svc", "Connection", "Keep-Alive", "Proxy-Connection", "Proxy-Authenticate",
	"Proxy-Authorization", "Te", "Trailer", "Transfer-Encoding", "Upgrade"}

// relay carries the petition from the gate to the inner court and the answer back.
func relay(upstream string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		out, _ := http.NewRequest(r.Method, "http://"+upstream+r.URL.RequestURI(), r.Body)
		out.Header = r.Header.Clone()
		out.Host = r.Host // the Host passes through to a plain-HTTP upstream

		// TODO: strip what belongs to this hop; write what the gate witnessed.

		resp, err := http.DefaultTransport.RoundTrip(out)
		if err != nil {
			w.WriteHeader(http.StatusBadGateway)
			return
		}
		defer resp.Body.Close()
		for k, vs := range resp.Header {
			for _, v := range vs {
				w.Header().Add(k, v)
			}
		}
		w.WriteHeader(resp.StatusCode)
		io.Copy(w, resp.Body)
	})
}

func main() {
	orders := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var names []string
		for k := range r.Header {
			if k != "Accept-Encoding" && k != "User-Agent" {
				names = append(names, k)
			}
		}
		sort.Strings(names)
		fmt.Println("court heard Host:", r.Host)
		for _, k := range names {
			fmt.Printf("court heard %s: %s\n", k, r.Header.Get(k))
		}
		io.WriteString(w, `{"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400}`)
	}))
	defer orders.Close()

	req := httptest.NewRequest("GET", "https://api.bonwire.example/orders/ord-0042", nil)
	req.RemoteAddr = "198.51.100.7:52114"
	req.Header.Set("X-Forwarded-For", "6.6.6.6")
	req.Header.Set("Connection", "X-Weaver-Token")
	req.Header.Set("X-Weaver-Token", "kwaku-secret")
	req.Header.Set("Keep-Alive", "timeout=5")
	req.Header.Set("Accept", "application/json")

	rec := httptest.NewRecorder()
	relay(strings.TrimPrefix(orders.URL, "http://")).ServeHTTP(rec, req)
	fmt.Println("petitioner got", rec.Code, rec.Body.String())
}
```

```go-solution
package main

import (
	"fmt"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"net/textproto"
	"sort"
	"strings"
)

var hopByHop = []string{"Alt-Svc", "Connection", "Keep-Alive", "Proxy-Connection", "Proxy-Authenticate",
	"Proxy-Authorization", "Te", "Trailer", "Transfer-Encoding", "Upgrade"}

// relay carries the petition from the gate to the inner court and the answer back.
func relay(upstream string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		out, _ := http.NewRequest(r.Method, "http://"+upstream+r.URL.RequestURI(), r.Body)
		out.Header = r.Header.Clone()
		out.Host = r.Host // the Host passes through to a plain-HTTP upstream

		// 1. Headers named in Connection, then the hop-by-hop headers, stay at this hop.
		for _, v := range out.Header.Values("Connection") {
			for _, f := range strings.Split(v, ",") {
				out.Header.Del(textproto.TrimString(f))
			}
		}
		for _, h := range hopByHop {
			out.Header.Del(h)
		}
		// 2. The petitioner cannot vouch for itself: no trusted proxies, so
		// incoming X-Forwarded-* are dropped and rewritten from what the gate saw.
		ip, _, _ := net.SplitHostPort(r.RemoteAddr)
		out.Header.Set("X-Forwarded-For", ip)
		proto := "http"
		if r.TLS != nil {
			proto = "https"
		}
		out.Header.Set("X-Forwarded-Proto", proto)
		out.Header.Set("X-Forwarded-Host", r.Host)
		out.Header.Set("Via", fmt.Sprintf("%d.%d okyeame", r.ProtoMajor, r.ProtoMinor))

		resp, err := http.DefaultTransport.RoundTrip(out)
		if err != nil {
			w.WriteHeader(http.StatusBadGateway)
			return
		}
		defer resp.Body.Close()
		for k, vs := range resp.Header {
			for _, v := range vs {
				w.Header().Add(k, v)
			}
		}
		w.WriteHeader(resp.StatusCode)
		io.Copy(w, resp.Body)
	})
}

func main() {
	orders := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var names []string
		for k := range r.Header {
			if k != "Accept-Encoding" && k != "User-Agent" {
				names = append(names, k)
			}
		}
		sort.Strings(names)
		fmt.Println("court heard Host:", r.Host)
		for _, k := range names {
			fmt.Printf("court heard %s: %s\n", k, r.Header.Get(k))
		}
		io.WriteString(w, `{"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400}`)
	}))
	defer orders.Close()

	req := httptest.NewRequest("GET", "https://api.bonwire.example/orders/ord-0042", nil)
	req.RemoteAddr = "198.51.100.7:52114"
	req.Header.Set("X-Forwarded-For", "6.6.6.6")
	req.Header.Set("Connection", "X-Weaver-Token")
	req.Header.Set("X-Weaver-Token", "kwaku-secret")
	req.Header.Set("Keep-Alive", "timeout=5")
	req.Header.Set("Accept", "application/json")

	rec := httptest.NewRecorder()
	relay(strings.TrimPrefix(orders.URL, "http://")).ServeHTTP(rec, req)
	fmt.Println("petitioner got", rec.Code, rec.Body.String())
}
```

My relay signs its `Via` as `okyeame`; the real one, you saw above, signs as `Caddy`. Everything else your relay now does, Caddy does on every request to `api.bonwire.example`, many times a second, without anyone at the cooperative thinking about it.

When you look at a running website you see one thing: a name, a page, an answer. Behind it stands a relay, and behind the relay a program that has never once spoken to the outside world, yet answers it all day. The relay's whole art is fidelity: carry the substance whole, leave the gate's business at the gate, and testify only to what you saw. The same three rules make a good okyeame, a good courier, a good translator and a good witness. That a few hundred lines of Go can keep them as faithfully as a trained linguist of the Asante court is not a small thing. It is the reason the inner court can stay inner.

### Letter 41: On Load Balancing and the Choice of Elder

Dear Reader,

In the last letter the relay carried one petition to one program. Efua runs two. The orders API runs as two copies, one on `localhost:9001` and one on `localhost:9002`, and the canonical Caddyfile from Letter 5 has always listed both:

```caddyfile
api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002 {
		lb_policy round_robin
		health_uri /healthz
	}
}
```

Why two? Not for speed: a Go program on a modest server can answer thousands of order lookups a second, far more than fourteen weavers' customers will ask. Efua runs two for continuity. When she deploys a new version of the API, she restarts one copy while the other keeps answering. When a bug crashes one copy at three in the morning, the other is still standing when the first customer in Houston wakes. Two copies turn a crash from an outage into a log line.

But two copies raise a question that one never did: *for this request, which one?* That question is load balancing, and the answer is a policy. This letter is about the policies Caddy offers, how each one chooses, and which one Efua should want.

**The shape of the question.** Every policy in Caddy is a module in the namespace `http.reverse_proxy.selection_policies`, and every one implements a single method. Here is the interface, exactly as it stands in the source:

```go
type Selector interface {
	Select(UpstreamPool, *http.Request, http.ResponseWriter) *Upstream
}
```

One method; three inputs; one answer. The pool is the list of upstreams. The request is there so a policy can look at the client's address, a header, a cookie or the URI. The response writer is there for exactly one policy, `cookie`, which must be able to set a cookie on the way out. The answer is one upstream, or `nil` when none is available. Law II, small interfaces and many modules, could have no plainer example: twelve policies ship in the standard build, and the reverse proxy knows none of them by name.

Each policy also obeys one shared rule. An upstream may be chosen only if it is *available*, which in the source means two things: it is healthy (Letter 42 explains how Caddy decides), and it is not full, which matters only if you have set a maximum number of concurrent requests per upstream. A policy that finds no available upstream returns `nil`, and the reverse proxy answers the client `503 Service Unavailable` with the error "no upstreams available".

**The policies.** Here is the full list in the standard build of 2.11.9, with what each one does:

| Policy | How it chooses |
|---|---|
| `random` | any available upstream, at random. **The default.** |
| `random_choose <n>` | picks n at random, then the least loaded of those |
| `first` | the first available upstream in the order you listed them |
| `round_robin` | each upstream in turn |
| `weighted_round_robin <weights...>` | in turn, but some get more turns (weights are non-negative integers) |
| `least_conn` | the upstream with the fewest requests in flight right now |
| `ip_hash` | a hash of the immediate peer's address |
| `client_ip_hash` | a hash of the real client's address (needs `trusted_proxies`) |
| `uri_hash` | a hash of the request URI |
| `query [key]` | a hash of one query parameter's value |
| `header [field]` | a hash of one header's value |
| `cookie [<name> [<secret>]]` | sticky by cookie, default name `lb` |

Read the table as three families. The first family does not look at the request at all: `random`, `random_choose`, `first`, `round_robin`, `weighted_round_robin`, `least_conn`. These spread load. The second family hashes something about the request: `ip_hash`, `client_ip_hash`, `uri_hash`, `query`, `header`. These make the *same* key land on the *same* upstream every time, which matters when an upstream keeps something in memory for that key. The third, `cookie`, is stickiness you can see: the first response sets a cookie naming the chosen upstream, and later requests carrying the cookie go back to it. The policies `query`, `header` and `cookie` each take an optional block `{ fallback <policy> }` for requests that carry no key; the default fallback is `random`.

**How round robin really turns.** I read the source to see exactly how `round_robin` takes turns, and found a detail worth knowing. It keeps one counter, shared by every request, and on each request it *adds one first* and then picks the upstream at that position modulo the pool size:

```go
func (r *RoundRobinSelection) Select(pool UpstreamPool, _ *http.Request, _ http.ResponseWriter) *Upstream {
	n := uint32(len(pool))
	if n == 0 {
		return nil
	}
	for range n {
		robin := r.robin.Add(1)
		host := pool[robin%n]
		if host.Available() {
			return host
		}
	}
	return nil
}
```

Since the counter starts at zero and is incremented before use, the very first request after a load goes to the *second* upstream, `localhost:9002`, then 9001, then 9002. It makes no difference to fairness, but it surprises people who test with two requests and expect 9001 first. Notice also the loop: if the upstream whose turn it is has fallen ill, the policy moves the counter on and tries the next, at most once around the circle. And notice `r.robin.Add(1)`: an atomic add, because many requests choose at once and a plain `n++` would lose turns.

**How least_conn breaks ties.** `least_conn` walks the pool, counting each available upstream's requests in flight, and keeps the lowest. When two upstreams tie, which is the common case on a quiet server where both have zero, it does not always take the first; it takes a reservoir sample, so each tied upstream is equally likely to win. Without that, a quiet server would send every request to 9001 and leave 9002 idle until the moment the load arrived.

**How the hashing policies stay stable.** Suppose you hashed the client's address and took the result modulo the number of upstreams. With two upstreams, half the clients go to each. Now 9001 falls ill and the pool, for selection, has one member. Modulo one, every client goes to 9002, which is right. But when 9001 recovers, the modulus changes back and *every* client is reshuffled, including the half whose upstream never changed. With ten upstreams, losing one moves about nine clients in ten. For a cache, that is a cold start across the whole fleet.

Caddy's hashing policies use Highest Random Weight hashing, also called rendezvous hashing, which avoids this. The idea fits in one sentence: for each request, score *every* available upstream by hashing the upstream's address together with the key, and pick the highest score. The source says it plainly in a comment, "important to hash key and server together":

```go
func hostByHashing(pool []*Upstream, s string) *Upstream {
	var highestHash uint64
	var upstream *Upstream
	for _, up := range pool {
		if !up.Available() {
			continue
		}
		h := hash(up.String() + s) // important to hash key and server together
		if h > highestHash {
			highestHash = h
			upstream = up
		}
	}
	return upstream
}
```

Now see what happens when an upstream disappears. Each key's scores for the *other* upstreams do not change, because each score depends only on that upstream and that key. A key whose winner was 9002 still finds 9002 the winner. Only the keys whose winner was the missing upstream move, and each moves to its own second-highest score. Losing one of ten upstreams now moves one client in ten, the theoretical minimum. Caddy uses the xxhash function for the scores; the exercise below uses FNV-1a from Go's standard library instead, which keeps the same property.

Where it lives: `modules/caddyhttp/reverseproxy/selectionpolicies.go` (every policy and `hostByHashing`) and `hosts.go` (`Available`, `Healthy`, `Full`), in github.com/caddyserver/caddy.

**Which policy for Bonwire?** The orders API keeps nothing per client in memory; every order lives in the cooperative's database. So hashing gains nothing, and stickiness would only make one copy work harder when a busy customer clicks a great deal. Any spreading policy will do. `round_robin` is what Efua chose: predictable, fair, and visible in the logs, where requests alternate cleanly between the two copies. `least_conn` would serve her equally well and would be better if some requests were slow (a month-end report, say) while others were quick, because it steers new work away from the copy that is busy with the slow ones. The default, `random`, would also be fine; the law of large numbers makes it fair within a few hundred requests.

`first` is a different kind of tool. With `lb_policy first`, every request goes to 9001 as long as 9001 is available, and to 9002 only when 9001 is not. That is primary and standby, not balancing. It has one trap: `first` can only fail over if Caddy *knows* 9001 is ill, so it needs health checks to work. Without them, every upstream is presumed healthy forever and `first` means "always 9001", even while 9001 is down. The next letter is about how Caddy knows.

A Caddyfile can carry alternatives as comments while you decide; every line below adapts:

```caddyfile
{
	email efua@bonwire.example
}

api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002 {
		# the default is random; Efua takes turns
		lb_policy round_robin
		# lb_policy least_conn
		# lb_policy ip_hash
		# lb_policy first
		# lb_policy weighted_round_robin 3 1
		# lb_policy cookie bonwire_lb
		health_uri /healthz
	}
}
```

**The motor park and the court.** Stand in Kejetia, the great lorry park of Kumasi, and watch the loaders. Passengers arrive for Accra; several buses are loading. The loader's policy is almost always *first*: fill the bus at the head of the line, then the next. That is `lb_policy first`, and it works because the loader can see which bus is full and which has broken down; without his eyes, the policy would keep filling a bus with no engine. But the court is the truer picture of this letter. When the Asantehene sits, matters are heard by elders as well as by the chief, and a sensible okyeame does not carry every petition to the same elder. He takes them in turn, so no elder is worn out while another dozes: round robin. Or he notices which elder already has three cases before him and brings the new one to the elder with none: least connections. But some matters are not interchangeable. A land dispute from one family should go back to the elder who heard that family's last dispute, who remembers the boundaries and the grievances; sending it elsewhere would force a new elder to learn the whole history. So for those, the okyeame lets the family's name decide the elder, and he chooses in such a way that if one elder falls ill, only that elder's families are reassigned, and nobody else's case moves: that is rendezvous hashing. The structure is the same in both places: *when the work is interchangeable, spread it; when the work has memory, send it where the memory is; and never send it to an elder who cannot hear.*

**The practitioner's secret:** watch the balance, do not assume it. The admin endpoint shows the reverse proxy's view of every upstream it knows, including how many requests each has in flight and how many recent failures it carries:

```bash
curl -s localhost:2019/reverse_proxy/upstreams
```

On a test server with one upstream down, mine answered:

```json
[{"address":"localhost:19101","num_requests":0,"fails":1},{"address":"localhost:19102","num_requests":0,"fails":0}]
```

If `num_requests` for one copy is always far above the other, your policy is not doing what you think, or one copy is slower than its twin, which is worth knowing for its own sake.

**To rebuild it in any language:** a selection policy is a pure function of the pool, the request, and (for round robin) one shared counter: given the upstreams in configured order, return one *available* upstream or none. Available means healthy and below its concurrency limit. Increment shared counters atomically. Break ties in least-connections randomly, not by position. For any policy that keys on part of the request, score each available upstream by hashing the upstream's identity concatenated with the key, and pick the maximum, so that removing one upstream moves only that upstream's keys. When no upstream is available, the proxy answers 503.

**Your turn.** Implement four of Caddy's policies over Efua's two copies, then make one of them fall ill and see who moves. The starting program's `first` ignores health, so it keeps sending work to a sick elder. Fix it, and read the output carefully: when 9001 falls ill, the customer at 203.0.113.50 moves to 9002, but the customer at 198.51.100.7, who was already on 9002, does not move at all.

```go-exercise
//! task: Two copies of the orders API answer for api.bonwire.example. 9001 has 3 requests in flight, 9002 has 1. Implement round_robin the way Caddy does (add one to the counter, then pick), least_conn, ip_hash by rendezvous hashing (FNV-1a 64 of dial+ip, highest wins), and first, each skipping elders that are ill. The starter's first ignores health. Make 9001 fall ill and watch who moves; then both, and every policy must answer none.
//! expect: round_robin: localhost:9002 localhost:9001 localhost:9002 localhost:9001
//! expect: least_conn: localhost:9002
//! expect: ip_hash 198.51.100.7: localhost:9002
//! expect: ip_hash 203.0.113.50: localhost:9001
//! expect: first: localhost:9001
//! expect: first, 9001 ill: localhost:9002
//! expect: ip_hash 203.0.113.50, 9001 ill: localhost:9002
//! expect: ip_hash 198.51.100.7, 9001 ill: localhost:9002
//! expect: round_robin, both ill: none
//! hint: first returns the first upstream with Healthy set, not p[0].
package main

import (
	"fmt"
	"hash/fnv"
)

type Upstream struct {
	Dial     string
	Healthy  bool
	Requests int // requests in flight right now
}

type pool []*Upstream

// roundRobin keeps a turn counter and skips elders who are ill.
type roundRobin struct{ n int }

func (rr *roundRobin) pick(p pool) *Upstream {
	for i := 0; i < len(p); i++ {
		rr.n++ // Caddy adds first, then picks: the first turn goes to the second elder
		u := p[rr.n%len(p)]
		if u.Healthy {
			return u
		}
	}
	return nil
}

func leastConn(p pool) *Upstream {
	var best *Upstream
	for _, u := range p {
		if u.Healthy && (best == nil || u.Requests < best.Requests) {
			best = u
		}
	}
	return best
}

// ipHash is rendezvous (highest random weight) hashing: every upstream
// gets a score for this key; the highest healthy score wins.
func ipHash(p pool, ip string) *Upstream {
	var best *Upstream
	var top uint64
	for _, u := range p {
		if !u.Healthy {
			continue
		}
		h := fnv.New64a()
		h.Write([]byte(u.Dial + ip)) // hash the upstream and the key together
		if s := h.Sum64(); best == nil || s > top {
			best, top = u, s
		}
	}
	return best
}

func first(p pool) *Upstream {
	return p[0]
}

func name(u *Upstream) string {
	if u == nil {
		return "none"
	}
	return u.Dial
}

func main() {
	a := &Upstream{Dial: "localhost:9001", Healthy: true, Requests: 3}
	b := &Upstream{Dial: "localhost:9002", Healthy: true, Requests: 1}
	p := pool{a, b}

	rr := &roundRobin{}
	fmt.Print("round_robin:")
	for i := 0; i < 4; i++ {
		fmt.Print(" ", name(rr.pick(p)))
	}
	fmt.Println()
	fmt.Println("least_conn:", name(leastConn(p)))
	fmt.Println("ip_hash 198.51.100.7:", name(ipHash(p, "198.51.100.7")))
	fmt.Println("ip_hash 203.0.113.50:", name(ipHash(p, "203.0.113.50")))
	fmt.Println("first:", name(first(p)))

	a.Healthy = false // 9001 has fallen ill
	fmt.Println("first, 9001 ill:", name(first(p)))
	fmt.Println("ip_hash 203.0.113.50, 9001 ill:", name(ipHash(p, "203.0.113.50")))
	fmt.Println("ip_hash 198.51.100.7, 9001 ill:", name(ipHash(p, "198.51.100.7")))
	b.Healthy = false
	fmt.Println("round_robin, both ill:", name(rr.pick(p)))
}
```

```go-solution
package main

import (
	"fmt"
	"hash/fnv"
)

type Upstream struct {
	Dial     string
	Healthy  bool
	Requests int // requests in flight right now
}

type pool []*Upstream

// roundRobin keeps a turn counter and skips elders who are ill.
type roundRobin struct{ n int }

func (rr *roundRobin) pick(p pool) *Upstream {
	for i := 0; i < len(p); i++ {
		rr.n++ // Caddy adds first, then picks: the first turn goes to the second elder
		u := p[rr.n%len(p)]
		if u.Healthy {
			return u
		}
	}
	return nil
}

func leastConn(p pool) *Upstream {
	var best *Upstream
	for _, u := range p {
		if u.Healthy && (best == nil || u.Requests < best.Requests) {
			best = u
		}
	}
	return best
}

// ipHash is rendezvous (highest random weight) hashing: every upstream
// gets a score for this key; the highest healthy score wins.
func ipHash(p pool, ip string) *Upstream {
	var best *Upstream
	var top uint64
	for _, u := range p {
		if !u.Healthy {
			continue
		}
		h := fnv.New64a()
		h.Write([]byte(u.Dial + ip)) // hash the upstream and the key together
		if s := h.Sum64(); best == nil || s > top {
			best, top = u, s
		}
	}
	return best
}

func first(p pool) *Upstream {
	for _, u := range p {
		if u.Healthy {
			return u
		}
	}
	return nil
}

func name(u *Upstream) string {
	if u == nil {
		return "none"
	}
	return u.Dial
}

func main() {
	a := &Upstream{Dial: "localhost:9001", Healthy: true, Requests: 3}
	b := &Upstream{Dial: "localhost:9002", Healthy: true, Requests: 1}
	p := pool{a, b}

	rr := &roundRobin{}
	fmt.Print("round_robin:")
	for i := 0; i < 4; i++ {
		fmt.Print(" ", name(rr.pick(p)))
	}
	fmt.Println()
	fmt.Println("least_conn:", name(leastConn(p)))
	fmt.Println("ip_hash 198.51.100.7:", name(ipHash(p, "198.51.100.7")))
	fmt.Println("ip_hash 203.0.113.50:", name(ipHash(p, "203.0.113.50")))
	fmt.Println("first:", name(first(p)))

	a.Healthy = false // 9001 has fallen ill
	fmt.Println("first, 9001 ill:", name(first(p)))
	fmt.Println("ip_hash 203.0.113.50, 9001 ill:", name(ipHash(p, "203.0.113.50")))
	fmt.Println("ip_hash 198.51.100.7, 9001 ill:", name(ipHash(p, "198.51.100.7")))
	b.Healthy = false
	fmt.Println("round_robin, both ill:", name(rr.pick(p)))
}
```

The two elders are now chosen as Caddy chooses them. Change the in-flight counts and watch `least_conn` follow; add a third upstream to the pool and check that, of the clients you hash, only about a third move to it.

A web server is a small thing, and choosing between two copies of a program seems a smaller one. Yet inside that choice sit three different ideas of fairness: take turns, help the least burdened, and keep each matter with the one who remembers it. Rendezvous hashing, described by Thaler and Ravishankar in the late 1990s for caching on the early web, gives the third idea a precise form: let every elder bid for every case by the same rule, and the highest bid wins, so that when one elder leaves, only his cases are reheard. Fairness, here, turned out to be a matter of arithmetic, and the arithmetic turned out to be kind.

### Letter 42: On Health Checks and the Elder Who Has Fallen Ill

Dear Reader,

The last letter ended on a warning. Every policy chooses only among upstreams that are *available*, and available begins with *healthy*. But who decides that an upstream is healthy? If nobody does, every upstream is presumed healthy forever, and the policy `first` will send every request to a copy of the orders API that crashed an hour ago. The choice of elder is only as good as the knowledge of which elders can hear.

This letter is about that knowledge. Caddy gathers it in two ways, and they are worth separating clearly, because people confuse them, and because one of the most common beliefs about Caddy is wrong: **health checks are not on by default.** Neither kind runs until you ask for it.

**Two ways to know.** You can learn whether someone is well by asking them, at intervals, whether or not you need them at that moment. Or you can notice, while doing real business with them, that they have stopped answering. The first is an *active* health check; the second is a *passive* one. They have different costs and different blind spots.

```text
ACTIVE                                       PASSIVE
a timer, every health_interval               real requests, as they happen
  │                                            │
  ├─ GET http://localhost:9001/healthz         ├─ request to 9001 fails
  │   (health_method, health_headers ...)      │   (dial error, or a status in
  │                                            │    unhealthy_status, or slower
  ├─ answer within health_timeout?             │    than unhealthy_latency)
  ├─ status as health_status expects?          │
  ├─ body matching health_body, if set?        ├─ fails += 1
  │                                            ├─ after fail_duration: fails -= 1
  ├─ health_fails failures in a row → ill      │
  └─ health_passes passes in a row → well      └─ ill while fails >= max_fails
```

Active checks cost a little traffic all the time and find a dead upstream before any customer does. Passive checks cost nothing extra, but a customer's request is always the one that discovers the failure. Most production configurations use both: active to notice, passive to react within a single request.

**Active checks, field by field.** You enable them with `health_uri` (a path to request) or `health_port` (a different port to request it on). Everything else has a default:

| Caddyfile | Default | Meaning |
|---|---|---|
| `health_uri` | none | path and query to request; enables active checks |
| `health_port` | the upstream's port | a different port to check on; also enables them |
| `health_interval` | 30s | how often |
| `health_timeout` | 5s | how long to wait for an answer |
| `health_passes` | 1 | consecutive passes before an ill upstream is well again |
| `health_fails` | 1 | consecutive failures before a well upstream is ill |
| `health_method` | GET | the HTTP method |
| `health_status` | 200 | expected status; may be a class like `2xx` |
| `health_body` | none | a regular expression the body must match |
| `health_headers { }` | none | headers to send with the check |
| `health_follow_redirects` | off | whether to follow 3xx |
| `health_request_body` | none | a body to send |
| `health_upstream` | none | check a different address entirely |

Two limits deserve emphasis. Active checks are **not run for dynamic upstreams** (Letter 45), because a list that changes every minute has no stable members to check. And since 2.11.6, health state belongs to each handler's configuration: two `reverse_proxy` blocks that happen to list the same upstream keep separate opinions of it.

**Passive checks, field by field.** You enable them with `fail_duration`, and **only** with a positive `fail_duration`: without it, no failure is ever counted, whatever `max_fails`, `unhealthy_status` or `unhealthy_latency` say.

| Caddyfile | Default | Meaning |
|---|---|---|
| `fail_duration` | 0 (off) | how long to remember each failure |
| `max_fails` | 1 | remembered failures at which an upstream is ill |
| `unhealthy_status` | none | response statuses that count as failures, e.g. `5xx` |
| `unhealthy_latency` | none | responses slower than this count as failures |
| `unhealthy_request_count` | none | in-flight requests at which an upstream counts as full, and is skipped |

A failure, by default, is a request that could not be completed: the dial failed, or the round trip broke. A backend that answers `500 Internal Server Error` has, from the proxy's point of view, answered; unless you list `5xx` in `unhealthy_status`, its errors are faithfully relayed and never counted against it.

**How Caddy forgets.** The passive mechanism is so small that it is worth reading whole. When a request to an upstream fails, the handler calls `countFailure`. That function does two things: it adds one to the upstream's failure count *now*, and it starts a goroutine that sleeps for `fail_duration` and then subtracts one:

```go
// count failure immediately
err := upstream.Host.countFail(1)
...
// forget it later
go func(host *Host, failDuration time.Duration) {
	...
	timer := time.NewTimer(failDuration)
	select {
	case <-h.ctx.Done():
		...
	case <-timer.C:
	}
	err := host.countFail(-1)
	...
}(upstream.Host, failDuration)
```

And the test of health, in `hosts.go`, is one comparison:

```go
func (u *Upstream) Healthy() bool {
	healthy := u.healthy()
	if healthy && u.healthCheckPolicy != nil {
		healthy = u.Host.Fails() < u.healthCheckPolicy.MaxFails
	}
	...
	return healthy
}
```

So an upstream is ill while the number of failures in the last `fail_duration` is **at least** `max_fails`, and it recovers by itself, with no probe, as old failures expire. There is no list of timestamps, no sliding window object, no sweeper; there is a counter and a timer per failure. Notice too the `case <-h.ctx.Done()`: when a config is unloaded, its context is cancelled (Letter 11), and the forgetting goroutines end with it. Sweeping the courtyard again.

Where it lives: `modules/caddyhttp/reverseproxy/healthchecks.go` (the `ActiveHealthChecks` and `PassiveHealthChecks` structs, `countFailure`, the active checker) and `hosts.go` (`Healthy`, `Available`), in github.com/caddyserver/caddy.

**Efua's configuration.** The canonical Caddyfile has carried `health_uri /healthz` since Letter 5. Here is the fuller block she runs now, with both kinds of check:

```caddyfile
{
	email efua@bonwire.example
}

api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002 {
		lb_policy round_robin

		# active: ask each elder how he is, every 10 seconds
		health_uri /healthz
		health_interval 10s
		health_timeout 2s
		health_status 2xx
		health_fails 2
		health_passes 1

		# passive: remember failures with real petitions for 30 seconds
		fail_duration 30s
		max_fails 3
		unhealthy_status 5xx
		unhealthy_latency 5s
	}
}
```

And here is what `caddy adapt --pretty` makes of the health part, because the JSON teaches two small things:

```json
{
  "active": {
    "expect_status": 2,
    "fails": 2,
    "interval": 10000000000,
    "passes": 1,
    "timeout": 2000000000,
    "uri": "/healthz"
  },
  "passive": {
    "fail_duration": 30000000000,
    "max_fails": 3,
    "unhealthy_latency": 5000000000,
    "unhealthy_status": [
      5
    ]
  }
}
```

The durations became integers of nanoseconds (in JSON, a bare integer duration means nanoseconds; Letter 6). And `2xx` became the single digit `2`, while `5xx` became `[5]`: in this JSON, a one-digit status stands for its whole class. The Caddyfile says it the way people say it; the JSON says it the way the code compares it.

**What `/healthz` should say.** The health endpoint is a contract between the proxy and the program, and Efua wrote hers with care. It answers `200` when the process can do its job, which for the orders API means one thing: it can reach the cooperative's database. It does not check the CA, the payment provider or the weather in Bonwire, because none of those is something Caddy could route around by choosing the other copy. A health check should answer the question the load balancer can act on: *should requests go to this copy rather than the other?* If both copies share one database and the database is down, both will report ill, and Caddy will answer `503` rather than relay a slow failure. That is the honest answer.

**Events.** When an upstream changes state, Caddy emits an event, `healthy` or `unhealthy`, carrying the host in `{event.data.host}`. The events app (Letter 10) can route these to handlers, so that a falling elder can raise an alarm instead of waiting to be found in a log.

**The court.** An Asante court has elders who sit with the chief and hear matters with him, and an okyeame who must know, at every moment, which of them can hear a case today. He learns it two ways. Each morning, and again at intervals through a long durbar, he sends a boy to each elder's place: "Nana, are you well? Will you sit today?" If an elder sends no answer twice running, the okyeame stops bringing him petitions; one good answer and he is back in the rotation. That is the active check: a small, steady cost, and nobody's case is ever the one to discover the illness. But the okyeame also notices in the ordinary course of business. If he carries a case to an elder and the elder does not respond, he remembers it. Once, he forgives; three times within the half hour, and he treats that elder as ill and takes cases elsewhere. And as the half hour passes, the old failures fade from his reckoning one by one, so that an elder who was merely dozing is restored without ceremony, without anyone needing to declare him well. The structure is the same in both places: *ask at intervals to find illness early; count failures in real work to react at once; and let failures expire, so that recovery needs no ceremony.*

**The practitioner's secret:** with only one upstream, health checks cannot save a request; they can only change the error. If `relay.bonwire.example` has a single relay process on `localhost:7447` and it dies, a request without health checks gets `502 Bad Gateway` after a failed dial; with health checks, Caddy knows the upstream is ill and answers `503 Service Unavailable` ("no upstreams available") at once. That is still useful, because 503 says "try later" and 502 says "something is broken", and your monitoring can tell them apart. But the real cure for a single point of failure is a second copy, not a better check. Health checks are a way to choose; with nothing to choose between, there is nothing for them to do.

**To rebuild it in any language:** keep, per upstream, a consecutive pass and fail tally from active probes, and a failure count from real requests. An active probe that fails `fails` times in a row marks the upstream ill; `passes` successes in a row mark it well. Each real failure increments the count and schedules its own decrement after `fail_duration`; the upstream is ill while the count is at least `max_fails`. Do nothing passive unless `fail_duration` is positive. Cancel the probes and the pending decrements when the configuration that owns them is unloaded. Health is an input to selection, never a decision made inside a policy.

**Your turn.** Simulate the okyeame's passive reckoning with a clock you control. Efua's settings are `fail_duration 30s` and `max_fails 3`. The orders API on 9001 fails at 0s, 10s and 25s, and the program checks its health at several moments. The starting `healthy` uses the wrong comparison, so the elder stays in the rotation one failure too long. Fix it so that it matches Caddy's `Fails() < MaxFails`.

```go-exercise
//! task: The copy of the orders API on 9001 fails real requests at t=0s, 10s and 25s. With fail_duration 30s and max_fails 3, report after each event how many failures are remembered and whether the elder is healthy or ill. A failure is remembered while now < failedAt + fail_duration. The starter's healthy compares with <= and keeps the elder healthy at three failures. Fix it. Also show that with fail_duration 0, passive checks are off and a failure changes nothing.
//! expect: t=0s  fail=true  remembered=1 healthy
//! expect: t=10s fail=true  remembered=2 healthy
//! expect: t=20s fail=false remembered=2 healthy
//! expect: t=25s fail=true  remembered=3 ill
//! expect: t=29s fail=false remembered=3 ill
//! expect: t=31s fail=false remembered=2 healthy
//! expect: t=56s fail=false remembered=0 healthy
//! expect: fail_duration 0: true
//! hint: Caddy says healthy = Fails() < MaxFails.
package main

import (
	"fmt"
	"time"
)

// passive remembers each failure for fail_duration, then forgets it,
// the way Caddy counts a failure up and schedules its count down.
type passive struct {
	failDuration time.Duration
	maxFails     int
	fails        []time.Duration // when each remembered failure happened
}

func (p *passive) forget(now time.Duration) {
	kept := p.fails[:0]
	for _, t := range p.fails {
		if now < t+p.failDuration {
			kept = append(kept, t)
		}
	}
	p.fails = kept
}

func (p *passive) fail(now time.Duration) {
	if p.failDuration <= 0 { // passive checks are off unless fail_duration > 0
		return
	}
	p.forget(now)
	p.fails = append(p.fails, now)
}

func (p *passive) healthy(now time.Duration) bool {
	p.forget(now)
	return len(p.fails) <= p.maxFails
}

func main() {
	elder := &passive{failDuration: 30 * time.Second, maxFails: 3}
	events := []struct {
		at   time.Duration
		fail bool
	}{
		{0 * time.Second, true},
		{10 * time.Second, true},
		{20 * time.Second, false},
		{25 * time.Second, true},
		{29 * time.Second, false},
		{31 * time.Second, false},
		{56 * time.Second, false},
	}
	for _, e := range events {
		if e.fail {
			elder.fail(e.at)
		}
		state := "healthy"
		if !elder.healthy(e.at) {
			state = "ill"
		}
		fmt.Printf("t=%-3v fail=%-5v remembered=%d %s\n", e.at, e.fail, len(elder.fails), state)
	}
	off := &passive{maxFails: 1}
	off.fail(0)
	fmt.Println("fail_duration 0:", off.healthy(0))
}
```

```go-solution
package main

import (
	"fmt"
	"time"
)

// passive remembers each failure for fail_duration, then forgets it,
// the way Caddy counts a failure up and schedules its count down.
type passive struct {
	failDuration time.Duration
	maxFails     int
	fails        []time.Duration // when each remembered failure happened
}

func (p *passive) forget(now time.Duration) {
	kept := p.fails[:0]
	for _, t := range p.fails {
		if now < t+p.failDuration {
			kept = append(kept, t)
		}
	}
	p.fails = kept
}

func (p *passive) fail(now time.Duration) {
	if p.failDuration <= 0 { // passive checks are off unless fail_duration > 0
		return
	}
	p.forget(now)
	p.fails = append(p.fails, now)
}

func (p *passive) healthy(now time.Duration) bool {
	p.forget(now)
	return len(p.fails) < p.maxFails
}

func main() {
	elder := &passive{failDuration: 30 * time.Second, maxFails: 3}
	events := []struct {
		at   time.Duration
		fail bool
	}{
		{0 * time.Second, true},
		{10 * time.Second, true},
		{20 * time.Second, false},
		{25 * time.Second, true},
		{29 * time.Second, false},
		{31 * time.Second, false},
		{56 * time.Second, false},
	}
	for _, e := range events {
		if e.fail {
			elder.fail(e.at)
		}
		state := "healthy"
		if !elder.healthy(e.at) {
			state = "ill"
		}
		fmt.Printf("t=%-3v fail=%-5v remembered=%d %s\n", e.at, e.fail, len(elder.fails), state)
	}
	off := &passive{maxFails: 1}
	off.fail(0)
	fmt.Println("fail_duration 0:", off.healthy(0))
}
```

Look at the line for t=31s. Nobody probed the elder; nobody declared him well. The failure from t=0s passed out of memory, the count fell below three, and the okyeame began bringing him petitions again. Recovery happened by forgetting.

There is something humane in that design. A system that remembered every failure forever would never trust anything again; a system that remembered none would keep sending petitions to an elder who cannot hear. Caddy remembers each failure for exactly as long as you tell it to, and then lets it go, and a sick process that has recovered is welcomed back without a hearing. The arithmetic of forgiveness, it turns out, is a counter and a timer, and the elders of every good court have always known how to keep both.

### Letter 43: On Retries and the Patient Messenger

Dear Reader,

Picture the moment Efua deploys a new version of the orders API. She stops the copy on 9001, replaces the binary, starts it again. For two or three seconds, 9001 is not listening. The active health check from Letter 42 runs every ten seconds, so for up to ten seconds Caddy may still believe 9001 is well. A customer in Houston whose request happens to be chosen for 9001 in that window gets `502 Bad Gateway`, and decides to buy her kente elsewhere.

Nothing was wrong with the cooperative's capacity. 9002 was standing the whole time, idle, ready. The request failed only because it was sent to the wrong elder and nobody tried the other one. Retrying is the cure, and this letter is about it, including the one case where retrying is not a cure but a disease.

**Off unless asked.** By default, Caddy's reverse proxy makes exactly one attempt. `lb_retries` is 0 and `lb_try_duration` is 0, and with both at zero the proxy never tries again, whatever happened. Like health checks, retries are a decision you make, not one made for you. This is deliberate, and by the end of the letter you will see why.

**The three settings.**

| Caddyfile | JSON (`load_balancing`) | Default | Meaning |
|---|---|---|---|
| `lb_try_duration` | `try_duration` | 0 | keep trying for up to this long |
| `lb_try_interval` | `try_interval` | 250ms (when try_duration > 0) | wait this long between attempts |
| `lb_retries` | `retries` | 0 | try again at most this many times |
| `lb_retry_match` | `retry_match` | none | which requests may be retried after a connection was made |

`lb_try_duration` and `lb_retries` may be used alone or together; when both are set, whichever runs out first ends the trying.

**The decision, as Caddy writes it.** After every failed attempt, the proxy calls one function, `tryAgain`, and does what it says. It is short enough to read whole, and it is the most important function in this letter:

```go
func (lb LoadBalancing) tryAgain(ctx caddy.Context, start time.Time, retries int, proxyErr error, req *http.Request, logger *zap.Logger) bool {
	// no retries are configured
	if lb.TryDuration == 0 && lb.Retries == 0 {
		return false
	}

	// if we've tried long enough, break
	if lb.TryDuration > 0 && time.Since(start) >= time.Duration(lb.TryDuration) {
		return false
	}

	// if we've reached the retry limit, break
	if lb.Retries > 0 && retries >= lb.Retries {
		return false
	}

	// if the error occurred while dialing (i.e. a connection
	// could not even be established to the upstream), then it
	// should be safe to retry, since without a connection, no
	// HTTP request can be transmitted; ...
	if proxyErr != nil {
		...
		if !isDialError && !isRetryableResponse && (!isHandlerError || !errors.Is(herr, errNoUpstream)) {
			if lb.RetryMatch == nil && req.Method != "GET" {
				// by default, don't retry requests if they aren't GET
				return false
			}
			... evaluate lb.RetryMatch against the request ...
		}
	}

	// fast path; if the interval is zero, we don't need to wait
	if lb.TryInterval == 0 {
		return true
	}

	// otherwise, wait and try the next available host
	... wait TryInterval, unless the config is unloaded first ...
}
```

Read it as a ladder of four questions:

```text
attempt failed
  │
  ├─ 1. are retries configured at all?            no  → give up
  ├─ 2. has try_duration passed since the start?   yes → give up
  ├─ 3. have we used up lb_retries?                yes → give up
  ├─ 4. what kind of failure was it?
  │      ├─ dial failed (no connection made)              → may retry
  │      ├─ no upstream was available                      → may retry
  │      └─ failed AFTER connecting (request may have arrived)
  │            ├─ no lb_retry_match: retry only GET
  │            └─ lb_retry_match set: retry if it matches
  │
  └─ wait try_interval, then the loop picks an upstream again
```

**Why dial failures are always safe.** If the TCP connection to 9001 was refused, not one byte of the customer's request reached 9001. Nothing happened there. Sending the request to 9002 instead cannot cause anything to happen twice. The comment in the source says it in one sentence: without a connection, no HTTP request can be transmitted. This is the deploy case from the first paragraph, and it is the case retries were made for.

**Why "no upstream available" is retryable too.** Look again at the exception in the fourth question: an error that wraps `errNoUpstream` is let through. This is the error the proxy makes when the selection policy finds every upstream ill or full. With `lb_try_duration 5s`, a request that arrives while *both* copies are restarting does not fail at once; it waits, trying every 250 milliseconds, for up to five seconds, for an elder to become available. If Efua restarts both copies in quick succession, customers see a short pause instead of an error page. That is a gift worth knowing about; I have met people who ran Caddy for years without noticing it.

**Why other failures are retried only for GET.** Now suppose the connection to 9001 *succeeded*, Caddy wrote the whole request, and then the connection broke before a response came back. Did 9001 receive the request? Probably. Did it act on it? Perhaps. If the request was `GET /orders/ord-0042`, it doesn't matter: asking again changes nothing, so Caddy may ask 9002. But if the request was `POST /orders` with a new order for an adweneasa cloth worth 2,400 cedis, 9001 may already have written `ord-0043` to the database before the connection broke. Send the same POST to 9002 and Kwaku will be asked to weave two cloths for a customer who paid for one. HTTP calls a method *idempotent* when repeating it has the same effect as doing it once. GET is idempotent by definition; POST is not. Caddy's default, retry only GET after a connection was made, is the safe reading of that definition.

`lb_retry_match` widens the default deliberately. If Efua's API treats `PUT /orders/ord-0042` as "set this order to exactly this state", which is idempotent, she may let Caddy retry PUT as well:

```caddyfile
api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002 {
		lb_retries 2
		lb_retry_match {
			method GET PUT
		}
		request_buffers 64KiB
	}
}
```

The matcher is an ordinary request matcher (Letter 21), so it can test method, path, headers, or a CEL expression; an expression may also consult `{rp.status_code}` to retry on certain upstream statuses. Writing `method GET PUT` explicitly matters: once you give `lb_retry_match`, it replaces the built-in "GET only" rule rather than adding to it.

**Bodies must be kept to be resent.** A GET has no body. A PUT does, and a request body is a stream: once Caddy has read it to send to 9001, it is gone, unless somebody kept a copy. The `request_buffers` subdirective tells Caddy to read the body into a buffer before proxying, up to the size given; in the source, a body that was buffered whole is replayed from the buffer on each attempt. Without buffering there is no copy to replay, so a body that 9001 had already begun to read cannot be sent whole to 9002. So whenever you retry methods with bodies, buffer them, and choose a size larger than your largest legitimate request.

**The time budget.** Retries spend the customer's time, and you should know how much. Each attempt is bounded by the transport's timeouts. The default `dial_timeout` is 3 seconds: a connection to a host that is not refusing but not answering either (a firewall dropping packets, a machine half-dead) takes three seconds to fail. With `lb_try_duration 5s`, the arithmetic goes: attempt one fails at 3s; 3s is less than 5s, so wait 250ms and try again; attempt two fails at 6.25s; that is past 5s, so give up. The customer waited six and a quarter seconds for an error. `lb_try_duration` is a limit on *starting* new attempts, not on the total time, and the exercise below makes you compute it exactly.

Efua's choice for the orders API is the duration form:

```caddyfile
{
	email efua@bonwire.example
}

api.bonwire.example {
	reverse_proxy localhost:9001 localhost:9002 {
		lb_policy round_robin
		lb_try_duration 5s
		lb_try_interval 250ms
		health_uri /healthz
		fail_duration 30s
	}
}
```

With these lines, the deploy that began this letter costs no customer anything: a request sent to 9001 while it restarts fails to dial in a millisecond, is counted as a passive failure, and is sent to 9002 a quarter of a second later. The customer sees a response a quarter second slower than usual. The log shows it, too: the placeholder `{http.reverse_proxy.retries}` holds the number of retries actually performed for each request.

Where it lives: `modules/caddyhttp/reverseproxy/reverseproxy.go` in github.com/caddyserver/caddy: the proxy loop in `ServeHTTP` and `proxyLoopIteration`, and the decision in `LoadBalancing.tryAgain`.

**The court.** An okyeame sends a messenger into the inner court with a petition for the elder who sits that day. The messenger reaches the elder's door and finds it barred: the elder has stepped out. Has anything happened? Nothing. The elder heard not a word. So the messenger may, without a moment's doubt, carry the same petition to the next elder: a dial failure, safe to retry. Or he reaches the court and finds no elder sitting at all; the okyeame tells him to wait by the door a little and look again, and for a time he does, because an elder may return at any moment: no upstream available, retried while the time allows. But suppose instead the messenger was admitted, spoke the petition in full, and then the elder was called away before giving an answer. Now the messenger must think. If the petition was a question, "Nana, what is owed on Kwaku's cloth?", he may put the same question to another elder; asking twice changes nothing. If the petition was a command, "Nana, record that the cooperative will pay Kwaku 2,400 cedis", he must not deliver it again elsewhere, because the first elder may already have given the order, and the treasury would pay twice. A patient messenger is not one who tries forever; he is one who knows which errands can be repeated. The structure is the same in both places: *what never arrived may always be resent; what may have arrived may be resent only if saying it twice means the same as saying it once.*

**The practitioner's secret:** retries hide failures, and hidden failures grow. A configuration with retries and no health checks will happily send every third request to a dead upstream, fail to dial, and retry it elsewhere, adding a little latency to a third of your traffic forever while every dashboard stays green. Pair retries with passive health checks (`fail_duration`), so that the failed attempt also marks the elder ill and later requests stop going there. And log the retries: a sudden rise in `{http.reverse_proxy.retries}` is often the first sign that a copy of your program is sick, long before anything fails outright.

**To rebuild it in any language:** wrap the attempt in a loop that, after each failure, asks: are retries configured; has the try duration elapsed since the first attempt began; has the retry count been reached; and was the failure one that left the request undelivered (a dial failure or no available upstream), or, if it may have been delivered, does the request match the retry rule (by default, the GET method only)? Sleep the try interval between attempts and abandon the wait when the configuration is unloaded. Re-select the upstream on every attempt, so that health learned from the failure is used at once. Replay the body only from a complete buffer.

**Your turn.** Write `tryAgain` and run the patient messenger through seven errands with a clock you control. A refused dial takes no time; a dial to a hung host takes the full `dial_timeout` of 3s; a connection that breaks after the request was sent takes 40ms; a good answer takes 20ms. The starting `tryAgain` forgets the rule about requests that may have arrived, so it sends a POST twice.

```go-exercise
//! task: With Efua's settings (lb_try_duration 5s, lb_try_interval 250ms), run seven errands. Implement tryAgain exactly as Caddy's ladder: no retries configured → stop; elapsed >= TryDuration → stop; retries >= Retries (when set) → stop; a failure after connecting ("broken") is retried only for GET; a dial failure is always retryable. Each retry adds TryInterval to the clock. The starter retries the broken POST, which would record Kwaku's order twice.
//! expect: GET refused then ok:   tries=2 ok at 270ms
//! expect: POST broken:           tries=1 gave up at 40ms
//! expect: POST refused then ok:  tries=2 ok at 270ms
//! expect: GET broken then ok:    tries=2 ok at 310ms
//! expect: GET always hung:       tries=2 gave up at 6.25s
//! expect: defaults, GET refused: tries=1 gave up at 0s
//! expect: lb_retries 2, refused: tries=3 gave up at 0s
//! hint: Add: if end != "dial" && method != "GET" { return false } before the final return true.
package main

import (
	"fmt"
	"time"
)

type LoadBalancing struct {
	TryDuration time.Duration // lb_try_duration
	TryInterval time.Duration // lb_try_interval
	Retries     int           // lb_retries
}

// An outcome of one attempt: how long it took and how it ended.
type attempt struct {
	took time.Duration
	end  string // "ok", "dial" (no connection made), "broken" (failed after connecting)
}

// tryAgain decides, after a failed attempt, whether the messenger walks again.
func (lb LoadBalancing) tryAgain(elapsed time.Duration, retries int, end, method string) bool {
	if lb.TryDuration == 0 && lb.Retries == 0 {
		return false
	}
	if lb.TryDuration > 0 && elapsed >= lb.TryDuration {
		return false
	}
	if lb.Retries > 0 && retries >= lb.Retries {
		return false
	}
	return true
}

func proxy(lb LoadBalancing, method string, plan []attempt) string {
	var clock time.Duration
	retries := 0
	for i := 0; ; i++ {
		a := plan[i%len(plan)]
		clock += a.took
		if a.end == "ok" {
			return fmt.Sprintf("tries=%d ok at %v", i+1, clock)
		}
		if !lb.tryAgain(clock, retries, a.end, method) {
			return fmt.Sprintf("tries=%d gave up at %v", i+1, clock)
		}
		retries++
		clock += lb.TryInterval
	}
}

func main() {
	efua := LoadBalancing{TryDuration: 5 * time.Second, TryInterval: 250 * time.Millisecond}
	refused := attempt{0, "dial"}
	hung := attempt{3 * time.Second, "dial"} // dial_timeout is 3s
	broken := attempt{40 * time.Millisecond, "broken"}
	ok := attempt{20 * time.Millisecond, "ok"}

	fmt.Println("GET refused then ok:  ", proxy(efua, "GET", []attempt{refused, ok}))
	fmt.Println("POST broken:          ", proxy(efua, "POST", []attempt{broken, ok}))
	fmt.Println("POST refused then ok: ", proxy(efua, "POST", []attempt{refused, ok}))
	fmt.Println("GET broken then ok:   ", proxy(efua, "GET", []attempt{broken, ok}))
	fmt.Println("GET always hung:      ", proxy(efua, "GET", []attempt{hung}))
	fmt.Println("defaults, GET refused:", proxy(LoadBalancing{}, "GET", []attempt{refused, ok}))
	fmt.Println("lb_retries 2, refused:", proxy(LoadBalancing{Retries: 2}, "GET", []attempt{refused}))
}
```

```go-solution
package main

import (
	"fmt"
	"time"
)

type LoadBalancing struct {
	TryDuration time.Duration // lb_try_duration
	TryInterval time.Duration // lb_try_interval
	Retries     int           // lb_retries
}

// An outcome of one attempt: how long it took and how it ended.
type attempt struct {
	took time.Duration
	end  string // "ok", "dial" (no connection made), "broken" (failed after connecting)
}

// tryAgain decides, after a failed attempt, whether the messenger walks again.
func (lb LoadBalancing) tryAgain(elapsed time.Duration, retries int, end, method string) bool {
	if lb.TryDuration == 0 && lb.Retries == 0 {
		return false
	}
	if lb.TryDuration > 0 && elapsed >= lb.TryDuration {
		return false
	}
	if lb.Retries > 0 && retries >= lb.Retries {
		return false
	}
	if end != "dial" && method != "GET" {
		return false
	}
	return true
}

func proxy(lb LoadBalancing, method string, plan []attempt) string {
	var clock time.Duration
	retries := 0
	for i := 0; ; i++ {
		a := plan[i%len(plan)]
		clock += a.took
		if a.end == "ok" {
			return fmt.Sprintf("tries=%d ok at %v", i+1, clock)
		}
		if !lb.tryAgain(clock, retries, a.end, method) {
			return fmt.Sprintf("tries=%d gave up at %v", i+1, clock)
		}
		retries++
		clock += lb.TryInterval
	}
}

func main() {
	efua := LoadBalancing{TryDuration: 5 * time.Second, TryInterval: 250 * time.Millisecond}
	refused := attempt{0, "dial"}
	hung := attempt{3 * time.Second, "dial"} // dial_timeout is 3s
	broken := attempt{40 * time.Millisecond, "broken"}
	ok := attempt{20 * time.Millisecond, "ok"}

	fmt.Println("GET refused then ok:  ", proxy(efua, "GET", []attempt{refused, ok}))
	fmt.Println("POST broken:          ", proxy(efua, "POST", []attempt{broken, ok}))
	fmt.Println("POST refused then ok: ", proxy(efua, "POST", []attempt{refused, ok}))
	fmt.Println("GET broken then ok:   ", proxy(efua, "GET", []attempt{broken, ok}))
	fmt.Println("GET always hung:      ", proxy(efua, "GET", []attempt{hung}))
	fmt.Println("defaults, GET refused:", proxy(LoadBalancing{}, "GET", []attempt{refused, ok}))
	fmt.Println("lb_retries 2, refused:", proxy(LoadBalancing{Retries: 2}, "GET", []attempt{refused}))
}
```

Two lines deserve a second look. "GET always hung" gave up at 6.25 seconds although the try duration was 5: the second attempt began at 3.25s, inside the budget, and was allowed to run its full three seconds. And "defaults, GET refused" gave up after one try although 9002 stood ready: that is what Caddy does when you have not asked for retries.

The idea at the bottom of this letter is older than computers. Merchants on the trans-Saharan routes knew it, and so does every market woman in Kejetia who has sent a boy to collect a debt: a message that did not arrive may be sent again, and a message that did arrive must not be acted on twice. HTTP wrote the idea down as a property of methods, and Caddy wrote it into a dozen lines of `tryAgain`. When you configure retries well, you are not only making a website more reliable. You are encoding, in a few words of a Caddyfile, the difference between asking and commanding, which every honest messenger has always had to keep.

### Letter 44: On Streaming and the Open Line

Dear Reader,

Every exchange we have followed so far has had the shape of a petition: a request goes in, an answer comes out, and the matter is closed. The relay in Letter 40 could afford to receive the answer in pieces, gather a little of it, and pass it on, because the answer had an end and the petitioner was waiting for the whole of it.

Behind `relay.bonwire.example` lives a different kind of program. It is a Nostr relay on `localhost:7447`, which the cooperative uses to announce new cloths to its followers: when Kwaku finishes an Oyokoman, a signed note goes out, and every client subscribed to the cooperative's key receives it within a second. A Nostr client does not ask and leave. It opens a WebSocket, sends a subscription, and then *keeps the connection open*, for minutes or hours, receiving events whenever they happen and sending its own. There is no "whole answer" to wait for. The line stays open, and words flow both ways whenever either side has something to say.

This letter is about how Caddy carries such conversations: first the gentler case, responses that arrive in pieces over time; then the strong case, a connection that stops being HTTP altogether.

**Buffering and flushing.** When the reverse proxy copies a response body from the upstream to the client, it writes through a buffer, and by default it does not force the buffer out after every write. For an ordinary page this is right: fewer, larger writes are cheaper, and nobody notices a few milliseconds. For a response whose whole point is timeliness, it is wrong: a stream of price updates or log lines that sits in a buffer until the buffer fills is a stream that arrives in lumps.

The subdirective `flush_interval` controls this. A positive duration flushes periodically; `-1` disables buffering and flushes after every write, the low-latency mode. You often need not set it, because Caddy recognizes streaming responses and flushes them immediately on its own: responses with `Content-Type: text/event-stream` (Server-Sent Events), responses marked `Incremental: ?1` (the RFC 10036 header, honoured since 2.11.7), responses whose length is unknown, and some HTTP/2 cases. The source says it plainly: for those, writes are flushed to the client immediately, and the `flush_interval` you set is ignored.

**The upgrade.** A WebSocket begins as an ordinary HTTP/1.1 request that asks to stop being HTTP. These are the bytes a Nostr client sends to open the line, using the example key from RFC 6455:

```text
GET / HTTP/1.1
Host: relay.bonwire.example
Connection: Upgrade
Upgrade: websocket
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13
```

And this is the relay's answer:

```text
HTTP/1.1 101 Switching Protocols
Connection: Upgrade
Upgrade: websocket
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```

Status `101` means: from the next byte on, this TCP connection carries a different protocol. The accept value proves the server understood the request (it is a hash of the client's key and a fixed string defined in the RFC), and after it, the connection carries WebSocket frames, small binary envelopes that either side may send at any time. HTTP is over; the line is open.

Now look at the request through the eyes of Letter 40. `Connection` and `Upgrade` are hop-by-hop headers. A proxy that stripped them, as a proxy must, would deliver to the relay a plain GET with no request to switch, and the relay would answer with a `400` or a web page, not a `101`. This is why Caddy's `prepareRequest` does a small, careful dance, which I quote from the source:

```go
reqUpgradeType := upgradeType(req.Header)
removeConnectionHeaders(req.Header)

// Remove hop-by-hop headers to the backend. ...
for _, h := range hopHeaders {
	...
	delete(req.Header, h)
}

// After stripping all the hop-by-hop connection headers above, add back any
// necessary for protocol upgrades, such as for websockets.
if reqUpgradeType != "" {
	req.Header["Connection"] = []string{"Upgrade"}
	req.Header["Upgrade"] = []string{reqUpgradeType}
}
```

Note the order: *remember* the upgrade, *strip* everything, *restore* exactly the two headers the upgrade needs, in a canonical form. Anything else the client put in its `Connection` header, `keep-alive` for instance, stays stripped. `upgradeType` returns the `Upgrade` value only when `Connection` contains the token `upgrade`; an `Upgrade` header without that token is not a request to switch, and is dropped like any other hop-by-hop header.

**The tunnel.** When the upstream answers `101`, Caddy's job changes. It writes the `101` to the client, then takes both raw connections, the client's and the upstream's, out of HTTP's hands (in Go this is called *hijacking* the connection), and copies bytes between them in both directions until either side closes. Caddy no longer parses anything; it does not know what a Nostr event is, nor a WebSocket frame. It holds the two ends of a pipe. Each direction uses a buffer of 32 KiB by default, which `stream_buffer_size` can change.

```text
Nostr client                    Caddy (dwa)                     relay :7447
     │  GET / Upgrade: websocket  │                                 │
     │──────────────────────────▶ │ strip hop-by-hop, restore       │
     │                            │ Connection: Upgrade, Upgrade    │
     │                            │───────────────────────────────▶ │
     │                            │ ◀─────────── 101 Switching ──── │
     │ ◀──────── 101 Switching ── │                                 │
     │                            │  hijack both connections        │
     │ ══════ frames ═══════════▶ │ ══════ copy ══════════════════▶ │
     │ ◀═════ frames ════════════ │ ◀═════ copy ═══════════════════ │
     │          ... minutes or hours ...                            │
```

Where it lives: `modules/caddyhttp/reverseproxy/streaming.go` (`handleUpgradeResponse` and the copying) and `reverseproxy.go` (`upgradeType`, the restore in `prepareRequest`), in github.com/caddyserver/caddy.

**What a reload does to an open line.** Here the reverse proxy meets Law III. When Efua reloads Caddy, the new configuration is provisioned and started, and then the old one is stopped and its context cancelled (Letter 12). Ordinary requests in flight finish under the old configuration's grace period. But a WebSocket opened under the old configuration has no natural end; it could stay open for a day. So by default, **when the configuration that opened a WebSocket is unloaded, Caddy closes the WebSocket.** Every Nostr client connected to the relay is disconnected at every reload, and every one of them reconnects at once.

That last phrase is the danger. A few hundred clients reconnecting in the same second is called a *thundering herd*, and it can hurt a small relay more than the reload ever could. Caddy offers two subdirectives for long-lived streams:

- `stream_close_delay`: when the configuration is unloaded, keep its streams open for this long before closing them. The source's own comment recommends it "to avoid a thundering herd of reconnecting clients". With a delay of five minutes, clients drift away over time as they naturally reconnect, instead of all at once.
- `stream_timeout`: close any stream that has been open longer than this, whatever happens. A ceiling, not a delay; useful to make sure no connection lives forever.

Efua's relay block:

```caddyfile
{
	email efua@bonwire.example
}

relay.bonwire.example {
	reverse_proxy localhost:7447 {
		flush_interval -1
		stream_timeout 24h
		stream_close_delay 5m
	}
}
```

`flush_interval -1` makes any non-WebSocket response from the relay (Nostr relays also answer plain HTTP requests for their information document) go out without delay. `stream_close_delay 5m` spares the relay a herd at every reload. `stream_timeout 24h` ensures that every connection is renewed at least once a day, so that no client is still talking through a configuration from last week.

**The court.** Most matters at the palace are petitions: the petitioner speaks, the okyeame renders it in court speech, carries it in, brings the judgement out, and the matter is closed. But some occasions are not petitions. When two families sit before the elders to negotiate a marriage, or when emissaries of two stools must talk through a long night, the okyeame does not translate each sentence into a separate errand. He arranges at the start, in proper form, that the conversation shall be held; that is the upgrade request and the `101`. Once it is agreed, he stands aside at the door and keeps it open, and the two parties speak to each other as they will, each word passing through the doorway without being rephrased or delayed; that is the tunnel, bytes copied both ways without inspection. Yet he does not leave. He stands at the door because he is responsible for it, and when the court changes its okyeame at the turn of the day, the new linguist does not slam the door on a conversation in progress. He lets it run a while, so that the parties may finish their sentences and part in good order, rather than sending every party in every room out into the courtyard at the same instant. The structure is the same in both places: *an agreed conversation is set up in proper form, then carried without interference, and ended gently when the gatekeepers change.*

**The practitioner's secret:** two of them, both learned the hard way. First, a WebSocket that works when you connect to the relay directly but fails through Caddy is almost never Caddy's fault; it is usually something between the client and Caddy (an old corporate proxy, or a CDN with WebSockets switched off) stripping the upgrade headers. Test from the server itself with `curl -i -N -H 'Connection: Upgrade' -H 'Upgrade: websocket' -H 'Sec-WebSocket-Version: 13' -H 'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==' https://relay.bonwire.example/` and look for `101`. Second, a relay behind a proxy sees every connection come from `::1`. Many Nostr relays rate-limit by client address; configure yours to read `X-Forwarded-For` (Letter 40), or one noisy client will get the whole world limited.

**To rebuild it in any language:** before stripping hop-by-hop headers, record whether `Connection` contains the token `upgrade` and, if so, the `Upgrade` value; after stripping, restore exactly `Connection: Upgrade` and that `Upgrade` value. When the upstream answers 101, write it to the client, take both raw connections out of the HTTP machinery, and copy bytes in both directions until either side closes. Track every open tunnel under the configuration that created it, and when that configuration is unloaded, close them, after a configurable delay. Flush streaming responses (event streams, unknown lengths) after every write.

**Your turn.** Write `prepare`, the header surgery for an open line. The program feeds it two requests: a WebSocket handshake for `relay.bonwire.example`, and a plain request for `api.bonwire.example` that carries an `Upgrade` header *without* `Connection: upgrade`, which is not a request to switch. The starting `prepare` strips correctly but never restores the upgrade, so the relay would never see a request to open the line.

```go-exercise
//! task: Write prepare so that it records the upgrade type (only when Connection lists the token "upgrade", in any case), deletes every header named in Connection and every hop-by-hop header, and then, if an upgrade was asked for, restores exactly "Connection: Upgrade" and the Upgrade value. The plain api request's stray Upgrade header must vanish. The starter never restores the upgrade.
//! expect: relay | Connection: Upgrade
//! expect: relay | Sec-Websocket-Key: dGhlIHNhbXBsZSBub25jZQ==
//! expect: relay | Sec-Websocket-Version: 13
//! expect: relay | Upgrade: websocket
//! expect: api   | Accept: application/json
//! hint: Call upgradeType(h) before you delete anything; Caddy remembers, strips, then restores.
package main

import (
	"fmt"
	"net/http"
	"net/textproto"
	"sort"
	"strings"
)

var hopByHop = []string{"Alt-Svc", "Connection", "Keep-Alive", "Proxy-Connection", "Proxy-Authenticate",
	"Proxy-Authorization", "Te", "Trailer", "Transfer-Encoding", "Upgrade"}

// upgradeType returns the protocol asked for, if Connection lists "upgrade".
func upgradeType(h http.Header) string {
	for _, v := range h.Values("Connection") {
		for _, f := range strings.Split(v, ",") {
			if strings.EqualFold(textproto.TrimString(f), "upgrade") {
				return h.Get("Upgrade")
			}
		}
	}
	return ""
}

// prepare strips what belongs to this hop alone, but keeps the request
// to open a line when the petitioner asked for one.
func prepare(in http.Header) http.Header {
	h := in.Clone()
	for _, v := range h.Values("Connection") {
		for _, f := range strings.Split(v, ",") {
			h.Del(textproto.TrimString(f))
		}
	}
	for _, name := range hopByHop {
		h.Del(name)
	}
	return h
}

func show(title string, h http.Header) {
	var names []string
	for k := range h {
		names = append(names, k)
	}
	sort.Strings(names)
	for _, k := range names {
		fmt.Printf("%s %s: %s\n", title, k, h.Get(k))
	}
}

func main() {
	ws := http.Header{}
	ws.Set("Connection", "keep-alive, Upgrade")
	ws.Set("Upgrade", "websocket")
	ws.Set("Keep-Alive", "timeout=5")
	ws.Set("Sec-Websocket-Key", "dGhlIHNhbXBsZSBub25jZQ==")
	ws.Set("Sec-Websocket-Version", "13")
	show("relay |", prepare(ws))

	plain := http.Header{}
	plain.Set("Connection", "keep-alive")
	plain.Set("Keep-Alive", "timeout=5")
	plain.Set("Upgrade", "websocket") // Upgrade without Connection: upgrade is not a request to switch
	plain.Set("Accept", "application/json")
	show("api   |", prepare(plain))
}
```

```go-solution
package main

import (
	"fmt"
	"net/http"
	"net/textproto"
	"sort"
	"strings"
)

var hopByHop = []string{"Alt-Svc", "Connection", "Keep-Alive", "Proxy-Connection", "Proxy-Authenticate",
	"Proxy-Authorization", "Te", "Trailer", "Transfer-Encoding", "Upgrade"}

// upgradeType returns the protocol asked for, if Connection lists "upgrade".
func upgradeType(h http.Header) string {
	for _, v := range h.Values("Connection") {
		for _, f := range strings.Split(v, ",") {
			if strings.EqualFold(textproto.TrimString(f), "upgrade") {
				return h.Get("Upgrade")
			}
		}
	}
	return ""
}

// prepare strips what belongs to this hop alone, but keeps the request
// to open a line when the petitioner asked for one.
func prepare(in http.Header) http.Header {
	h := in.Clone()
	up := upgradeType(h)
	for _, v := range h.Values("Connection") {
		for _, f := range strings.Split(v, ",") {
			h.Del(textproto.TrimString(f))
		}
	}
	for _, name := range hopByHop {
		h.Del(name)
	}
	if up != "" {
		h.Set("Connection", "Upgrade")
		h.Set("Upgrade", up)
	}
	return h
}

func show(title string, h http.Header) {
	var names []string
	for k := range h {
		names = append(names, k)
	}
	sort.Strings(names)
	for _, k := range names {
		fmt.Printf("%s %s: %s\n", title, k, h.Get(k))
	}
}

func main() {
	ws := http.Header{}
	ws.Set("Connection", "keep-alive, Upgrade")
	ws.Set("Upgrade", "websocket")
	ws.Set("Keep-Alive", "timeout=5")
	ws.Set("Sec-Websocket-Key", "dGhlIHNhbXBsZSBub25jZQ==")
	ws.Set("Sec-Websocket-Version", "13")
	show("relay |", prepare(ws))

	plain := http.Header{}
	plain.Set("Connection", "keep-alive")
	plain.Set("Keep-Alive", "timeout=5")
	plain.Set("Upgrade", "websocket") // Upgrade without Connection: upgrade is not a request to switch
	plain.Set("Accept", "application/json")
	show("api   |", prepare(plain))
}
```

Notice what the relay will *not* receive: the client's `keep-alive` token and its `Keep-Alive: timeout=5`. Those described the client's connection to dwa, which is not the relay's business. The relay receives only what it needs to say yes to the line.

A WebSocket is a small miracle of protocol design. It begins as the most ordinary thing on the web, a GET request, passes through every proxy, firewall and gateway that understands HTTP, and then, with one status code, becomes something HTTP never was: a line open in both directions, as long as both sides wish. The proxy's part is humble. It must know enough to recognize the request, carry it faithfully, and then step aside, holding the door, for hours if need be. Many of the deepest things in engineering are like this: knowing exactly when to stop interpreting, and having the discipline to stand aside.

### Letter 45: On Dynamic Upstreams and the Census of Elders

Dear Reader,

Every upstream we have proxied to so far was named in the configuration: `localhost:9001`, `localhost:9002`, `localhost:7447`. To change the list, Efua edits the Caddyfile and reloads. For one server with two copies of one program, that is perfect. The list changes twice a year, and Law I is honoured: the configuration says exactly what the gate will do.

But the cooperative is growing. Ama, Efua's cousin who studied at KNUST, has offered to run a second machine at her office in Adum, and the orders API may soon run on both machines, with copies coming and going as Ama scales them. Then the list of upstreams is no longer a fact Efua writes down once; it is a fact that changes, maintained by someone else, in another place. Writing it into the Caddyfile would mean reloading Caddy every time a copy starts or stops. There must be a way for the gate to *ask* who is sitting in the inner court today.

That way is dynamic upstreams, and it ends Part VII with the question of where the list of elders comes from.

**Static and dynamic.** The reverse proxy has two ways to know its upstreams. The familiar one is the `upstreams` field in JSON, the addresses after `reverse_proxy` in the Caddyfile: fixed at load time, provisioned once, health-checked if you ask. The other is the `dynamic_upstreams` field, which holds a module in the namespace `http.reverse_proxy.upstreams`. Such a module implements one interface, `reverseproxy.UpstreamSource`, whose job is to answer, for each request, the question "who are the upstreams right now?" The proxy calls it at the start of every attempt, and the policy of Letter 41 then chooses among the answer.

The standard build has three sources: `srv`, which reads DNS SRV records; `a`, which reads A and AAAA records; and `multi`, which combines several sources into one list.

**SRV records, from the bytes.** DNS has a record type made for exactly this question. An SRV record, defined in RFC 2782, names a service and says where it runs. Its owner name has three parts, the service, the protocol and the domain, each service and protocol label starting with an underscore; its data has four fields. If Ama publishes the orders API in her internal DNS, the records might read:

```text
_orders._tcp.dwa.internal.  60  IN  SRV  10  60  9001  orders-a.dwa.internal.
_orders._tcp.dwa.internal.  60  IN  SRV  10  40  9002  orders-b.dwa.internal.
_orders._tcp.dwa.internal.  60  IN  SRV  20   0  9003  backup.dwa.internal.
                            TTL           │   │    │     └ target host
                                          │   │    └ port
                                          │   └ weight
                                          └ priority
```

The rules for using them are in the RFC. Lower **priority** is preferred absolutely: a client must try every target at priority 10 before any target at priority 20. Within one priority, **weight** shares the load in proportion: a target with weight 60 should receive about sixty percent of first attempts, one with weight 40 about forty percent. The RFC also gives the procedure for turning weights into an order, and it is a lovely small algorithm. Put the zero-weight records first; add up the weights; draw a random number from 0 to the sum; walk the records keeping a running total, and take the first whose running total reaches the number; remove it, and repeat with the rest. Weight 0 means "rarely": placed first, a zero-weight record is taken only when the draw is exactly zero, a small chance, as the RFC intends.

Go's resolver does all of this for you: `net.LookupSRV` returns the records "sorted by priority and randomized by weight within a priority", in the words of its documentation. Caddy's `srv` source calls the resolver's `LookupSRV` and turns each record into an upstream with the target and port as its dial address; its source comment says the returned upstreams are sorted by priority and weight. The exercise asks you to write that ordering yourself, with the random draws handed to you so the output is fixed.

**A records.** Not every system publishes SRV records. Container platforms often publish one name with many A records, one per running copy, all on the same port. The `a` source reads them: give it a name and a port, and each address returned becomes an upstream. Its option `versions ipv4` or `versions ipv6` restricts the lookup to one family.

**The cache and the census.** A DNS lookup on every request would be slow and rude to the DNS server. Both sources cache their answer and refresh it at an interval, the `refresh` option, one minute by default. The `srv` source has one more option worth knowing, `grace_period`: if a refresh fails, keep using the stale list for up to this long rather than failing requests. And when a request fails and is retried (Letter 43), the proxy gives a caching source the chance to forget its cached list for that request, so that a retry may see a fresher census; the source code calls this `ResetCache`.

Here is a Caddyfile that uses both sources. It adapts cleanly, and in a real deployment the names would resolve in the cooperative's internal DNS:

```caddyfile
{
	email efua@bonwire.example
}

api.bonwire.example {
	reverse_proxy {
		dynamic srv _orders._tcp.dwa.internal {
			refresh 30s
		}
		lb_policy round_robin
		lb_try_duration 5s
		fail_duration 30s
	}
}

relay.bonwire.example {
	reverse_proxy {
		dynamic a relay.dwa.internal 7447 {
			refresh 1m
			versions ipv4
		}
	}
}
```

No addresses follow `reverse_proxy` on its own line; the `dynamic` subdirective supplies them. Adapted, the first handler carries:

```json
"dynamic_upstreams": {
	"name": "_orders._tcp.dwa.internal",
	"refresh": 30000000000,
	"source": "srv"
}
```

When the SRV source is given the whole name, as here, it looks that name up directly; the JSON fields `service`, `proto` and `name` let you give the three parts separately instead.

**What you give up.** Dynamic upstreams buy flexibility at a price you must know before you pay it. **Active health checks are not run for dynamic upstreams.** The list may change every thirty seconds, so there is no fixed set of elders to send the boy to each morning. Passive health checks still work, because they count failures of real requests against whichever upstream received them, which is why Efua's block above sets `fail_duration` and `lb_try_duration`: a copy that has died but not yet left DNS is marked ill after a failure, and the request is retried elsewhere. The source of truth for health, in a dynamic world, becomes the thing that publishes the census: if Ama's platform removes a dead copy from DNS promptly, Caddy follows within one refresh.

**Asking the gate what it knows.** Whether its upstreams are static or dynamic, the reverse proxy reports what it currently believes on the admin endpoint, at `/reverse_proxy/upstreams`, which we used in Letter 41. Each entry gives the `address`, the `num_requests` in flight, and the passive `fails` currently remembered. With dynamic upstreams, this is the quickest way to see whether Caddy's census agrees with the platform's.

Where it lives: `modules/caddyhttp/reverseproxy/upstreams.go` (`SRVUpstreams`, `AUpstreams`, `MultiUpstreams`) and `admin.go` (the `/reverse_proxy/upstreams` route), in github.com/caddyserver/caddy.

**A different kind of upstream: FastCGI.** Not every program behind a gate speaks HTTP. PHP applications usually run under PHP-FPM, which speaks FastCGI, an older protocol for passing requests to long-running workers. Caddy reaches them with the same reverse proxy and a different *transport*: the transport is the module in `http.reverse_proxy.transport` that performs the round trip, an `http.RoundTripper`, and the standard build has two, `http` and `fastcgi`. The selection policies, health checks and retries of this Part all work unchanged over either.

The directive `php_fastcgi` is a good final lesson in reading what the Caddyfile really means, because it is not one handler but an expansion. Suppose the cooperative ran a small PHP forum:

```caddyfile
forum.bonwire.example {
	root * /srv/bonwire/forum
	php_fastcgi unix//run/php/php-fpm.sock
	file_server
}
```

`caddy adapt` shows that the one line became three routes. First, a `308` redirect that adds a trailing slash when a directory holding `index.php` is requested without one. Second, a `rewrite` gated by a `file` matcher with `try_files` set to `{http.request.uri.path}`, `{http.request.uri.path}/index.php` and `index.php`, using the policy `first_exist_fallback` and `split_path .php`, so that pretty URLs end up at the front controller. Third, a `reverse_proxy` matched to paths `*.php`, dialing `unix//run/php/php-fpm.sock` with `"transport": {"protocol": "fastcgi", "split_path": [".php"]}`. Everything else falls through to `file_server`. One word of Caddyfile, a dozen lines of JSON, and the court's law is written out in full. If you run PHP behind Caddy, run 2.11.9 or later: 2.11.8 and 2.11.9 carry several FastCGI security fixes.

**The court.** In the old days a court did not always know, from one season to the next, which elders would be sitting. Elders travelled to their farms, fell ill, came back from funerals in other towns. A wise okyeame did not carve the list of sitting elders into his staff. He kept close to whoever kept the census, the household official who knew who had arrived and who had gone, and he asked that official at intervals: who sits today? Between the asking, he used the answer he had, and if the official could not be found one morning, he used yesterday's answer a little longer rather than close the court. The census also carried precedence: senior elders heard matters first, and among elders of equal rank, the more experienced received more of them, in proportion. Only when every senior elder was occupied or absent did a matter go to the junior bench. That is an SRV record set read faithfully: priority as rank, weight as a share, refresh as the interval of asking, grace period as yesterday's list kept a little longer. And because the okyeame no longer knew in advance who would sit, he could not send the boy round each morning to every elder by name; he learned of illness only from the matters that went unanswered, the passive check. The structure is the same in both places: *when the inner court changes, the gate stops memorizing it and asks the census keeper, at intervals, trusting rank first and sharing by weight within it.*

**The practitioner's secret:** when a dynamic upstream misbehaves, compare three censuses: what DNS says (`dig +short SRV _orders._tcp.dwa.internal` from the Caddy machine, using the same resolver Caddy uses), what Caddy believes (`curl -s localhost:2019/reverse_proxy/upstreams`), and what is really running. A difference between the first and the second is a refresh you have not waited for or a resolver mismatch; a difference between the first and the third is the platform's fault, and no Caddy setting will fix it. The commonest mistake is a DNS TTL far longer than Caddy's refresh, or the opposite: Caddy can only be as current as the answers it is given.

**To rebuild it in any language:** separate *where the upstream list comes from* from *how one is chosen*. A source returns the current list for a request; cache it with a refresh interval, optionally serve a stale list for a grace period when a refresh fails, and let a retry invalidate the cache. For SRV, order by ascending priority, and within a priority draw by weight exactly as RFC 2782 prescribes, with zero weights placed first. Do not run active probes against members of a changing list; rely on passive counting and on the publisher to remove dead members.

**Your turn.** Write the RFC 2782 ordering for the orders API's three SRV records. The random numbers are given as `draws` so the answer is fixed: with a draw of 30, `orders-a` (weight 60) wins first place; with a draw of 75, `orders-b` (weight 40) does. The backup at priority 20 must always come last. The starting `order` sorts by priority and then by weight, largest first, which ignores the draw: it gives every customer the same order and sends `orders-b` none of the first attempts it is owed.

```go-exercise
//! task: Order Ama's SRV records the way RFC 2782 (and Go's resolver) does: ascending priority; within one priority, put zero weights first, then repeatedly take sum of weights, n = next draw mod (sum+1), walk the group with a running total, pick the first whose total >= n, remove it, and repeat. Print the order for a first draw of 30 and for a first draw of 75. The starter sorts by weight instead of drawing.
//! expect: draw 30: orders-a.dwa.internal.:9001 orders-b.dwa.internal.:9002 backup.dwa.internal.:9003
//! expect: draw 75: orders-b.dwa.internal.:9002 orders-a.dwa.internal.:9001 backup.dwa.internal.:9003
//! hint: The running total for orders-a is 60, for orders-b 100; a draw of 75 passes orders-a and stops at orders-b.
package main

import (
	"fmt"
	"sort"
)

type SRV struct {
	Target   string
	Port     uint16
	Priority uint16
	Weight   uint16
}

// order sorts by priority (lowest first) and, within one priority, draws
// by weight as RFC 2782 says. draws stands in for the random numbers.
func order(recs []SRV, draws []int) []SRV {
	sort.SliceStable(recs, func(i, j int) bool {
		if recs[i].Priority != recs[j].Priority {
			return recs[i].Priority < recs[j].Priority
		}
		return recs[i].Weight > recs[j].Weight
	})
	return recs
}

func main() {
	recs := []SRV{
		{"backup.dwa.internal.", 9003, 20, 0},
		{"orders-a.dwa.internal.", 9001, 10, 60},
		{"orders-b.dwa.internal.", 9002, 10, 40},
	}
	for _, draws := range [][]int{{30, 0}, {75, 0}} {
		fmt.Print("draw ", draws[0], ":")
		for _, r := range order(append([]SRV(nil), recs...), draws) {
			fmt.Printf(" %s:%d", r.Target, r.Port)
		}
		fmt.Println()
	}
}
```

```go-solution
package main

import (
	"fmt"
	"sort"
)

type SRV struct {
	Target   string
	Port     uint16
	Priority uint16
	Weight   uint16
}

// order sorts by priority (lowest first) and, within one priority, draws
// by weight as RFC 2782 says. draws stands in for the random numbers.
func order(recs []SRV, draws []int) []SRV {
	sort.SliceStable(recs, func(i, j int) bool { return recs[i].Priority < recs[j].Priority })
	var out []SRV
	for i := 0; i < len(recs); {
		j := i
		for j < len(recs) && recs[j].Priority == recs[i].Priority {
			j++
		}
		group := append([]SRV(nil), recs[i:j]...)
		// zero weights first, so they have a small chance only when nothing else is left
		sort.SliceStable(group, func(a, b int) bool { return group[a].Weight == 0 && group[b].Weight != 0 })
		for len(group) > 0 {
			sum := 0
			for _, r := range group {
				sum += int(r.Weight)
			}
			n := 0
			if sum > 0 && len(draws) > 0 {
				n, draws = draws[0]%(sum+1), draws[1:]
			}
			run := 0
			for k, r := range group {
				run += int(r.Weight)
				if run >= n {
					out = append(out, r)
					group = append(group[:k], group[k+1:]...)
					break
				}
			}
		}
		i = j
	}
	return out
}

func main() {
	recs := []SRV{
		{"backup.dwa.internal.", 9003, 20, 0},
		{"orders-a.dwa.internal.", 9001, 10, 60},
		{"orders-b.dwa.internal.", 9002, 10, 40},
	}
	for _, draws := range [][]int{{30, 0}, {75, 0}} {
		fmt.Print("draw ", draws[0], ":")
		for _, r := range order(append([]SRV(nil), recs...), draws) {
			fmt.Printf(" %s:%d", r.Target, r.Port)
		}
		fmt.Println()
	}
}
```

Run the solution with many random draws instead of two fixed ones, count how often each target comes first, and you will find sixty and forty percent, as Ama's weights asked. The backup never comes first while either priority-10 record exists.

This ends the part of the book about relaying. We began it with a nineteen-byte name in a ClientHello and end it with a census kept in DNS. Between them the okyeame learned to choose a staff by name, to admit a stranger by the household's word, to carry a petition faithfully, to choose an elder fairly, to notice illness and forgive it, to retry what may be retried, to hold a line open, and now to ask who is sitting. Each was a small idea, a few dozen lines at its heart. Put together, they let one machine in Kumasi stand between the whole world and a court whose members it does not even need to know by name. That is the quiet power of composition: no single office is impressive, and the court they make together is.

## Part VIII: The Record, the New Office and the Rebuilding

### Letter 46: On Logs, Metrics and the Griot's Record

Dear Reader,

Part VII taught the gate to relay. Part VIII asks three last questions of a working gate. How does it remember what it did? How is it kept running, year after year, on a real machine? And how would you build a new office in it, or build the whole court again from nothing? We begin with memory.

A web server that works perfectly and remembers nothing is a server you cannot trust, because the day it stops working perfectly you will have nothing to look at. Efua learned this in the cooperative's first month, when a customer in Lagos said her order "disappeared", and the only evidence was the customer's word. Since then, every request to every Bonwire site is written down. This letter is about how Caddy writes, what it writes, and how to read it back.

**Two records, not one.** Caddy keeps two kinds of log, and they answer different questions.

The **runtime log** (Caddy's own diary) records what the process does: configuration loaded, certificate obtained, upstream unhealthy, admin request received. It is always on. By default it goes to the logger named `default`, at level INFO and above, to **standard error**, and its format depends on where standard output goes: human-readable console lines when you run Caddy in a terminal, JSON lines when you don't. Under systemd that means JSON, read with `journalctl -u caddy`. The global option `debug` lowers the level to DEBUG, which is where you will find, for example, every ask to the on-demand permission endpoint (Letter 39) and every upstream choice the proxy makes.

The **access log** records the petitions themselves: one line per request, with who asked, what, and what was answered. It is **off unless you ask for it**, site by site, with the `log` directive. Many newcomers run Caddy for weeks wondering where the access log is. There is none until a `log` line appears in a site block.

**One line of the record.** Here is a real access-log line, written by Caddy 2.11.9 on a test port when I requested `/cloth/adweneasa` with the `Host` set to `bonwire.example`. I have broken it across lines; Caddy writes it as one:

```json
{"level":"info","ts":1796935918.915073,"logger":"http.log.access.log0",
 "msg":"handled request",
 "request":{"remote_ip":"::1","remote_port":"54160","client_ip":"::1",
            "proto":"HTTP/1.1","method":"GET","host":"bonwire.example",
            "uri":"/cloth/adweneasa",
            "headers":{"User-Agent":["curl/8.7.1"],"Accept":["*/*"]}},
 "bytes_read":0,"user_id":"","duration":0.000032042,"size":9,"status":200,
 "resp_headers":{"Server":["Caddy"],"Content-Type":["text/plain; charset=utf-8"]}}
```

Every field earns its place. `ts` is a Unix timestamp in seconds with a fraction. `logger` names the access logger; the Caddyfile adapter numbers them `log0`, `log1` and so on, one per site that asks for a log. `request` holds the petition: `remote_ip` is the immediate peer, `client_ip` the real client (the same unless `trusted_proxies` says otherwise, Letter 40), then the protocol, method, host, URI and request headers. `duration` is the time to handle the request, in **seconds** as a float. `size` is the bytes of response body written; `status` the status sent; `resp_headers` the response headers. `user_id` is filled when an authentication handler identified a user.

This is structured logging: not a sentence for a person to read, but a record with named fields for a program to query. Caddy's logging is built on zap, a Go logging library designed to write such records without allocating memory on the hot path, which matters when a busy server writes thousands of lines a second.

**Where the record goes.** A `log` directive names a writer and an encoder. Writers (`caddy.logging.writers.*`) are `stdout`, `stderr`, `discard`, `file` and `net`. Encoders (`caddy.logging.encoders.*`) are `console`, `json`, `filter`, `append` and `journald`. Efua writes each site's record to its own file, in JSON, and she removes things the record must not keep:

```caddyfile
{
	email efua@bonwire.example
	metrics {
		per_host
	}
}

api.bonwire.example {
	log {
		output file /var/log/caddy/api.log {
			roll_size 100MiB
			roll_keep 10
			roll_keep_for 90d
		}
		format filter {
			request>headers>Authorization delete
			request>headers>Cookie delete
			request>remote_ip ip_mask 24 64
			request>client_ip ip_mask 24 64
			wrap json
		}
	}
	log_skip /healthz
	reverse_proxy localhost:9001 localhost:9002
}
```

The `filter` encoder walks named fields (the `>` separates levels of nesting) and applies a filter to each before handing the line to the wrapped encoder, here `json`. `delete` removes the field; `ip_mask 24 64` keeps only the first 24 bits of an IPv4 address and the first 64 of an IPv6 one, so the record says "a customer in this network" rather than "this customer". The cooperative does not need to keep its customers' passwords or session cookies, and the record should not be a liability if it is ever stolen. The other filters in the standard build are `cookie`, `hash`, `multi_regexp`, `query`, `regexp`, `rename`, `replace` and `set_cookie`.

`log_skip /healthz` keeps one kind of petition out of the record. Caddy's own active health checks (Letter 42) go straight to the upstreams and never pass through the site, but the cooperative also pays an outside uptime service to fetch `https://api.bonwire.example/healthz` every ten seconds, and 8,640 lines a day of "still well" would bury the lines that matter. Its companions are `log_append` (add a field, even a request or response body since 2.11), `log_name` (send a site's lines to a named logger) and `log_level` (new in 2.11.8).

**Rolling.** A file that grows forever fills the disk. The `file` writer rolls: when the file reaches `roll_size` it is renamed with a timestamp, compressed, and a new file begun. The defaults, from the source, are generous and sensible:

| Option | Default |
|---|---|
| `roll_size` | 100 MiB |
| `roll_keep` | 10 files (`-1` disables rolling) |
| `roll_keep_for` (JSON `roll_keep_days`) | 90 days |
| compression | gzip (`roll_compression none|gzip|zstd`, since 2.11.2) |
| file mode | 0600 |

Since 2.11, rolling can also happen by time, with `roll_interval` or `roll_at`. Note the file mode: the log is readable only by its owner, because it contains things about people.

**How the adapter wires it.** In JSON, logs are not attached to sites; they are a separate tree, `logging.logs`, and a site points into it by logger name. When I adapted the final Bonwire Caddyfile, the adapter produced a log `log0` that *includes* `http.log.access.log0`, and it changed the `default` log to *exclude* that name, so the access lines go to their file and not also to standard error. Law I again: the Caddyfile's one `log` block became two related entries in the court's written law, and you can read both with `caddy adapt --pretty`.

**Metrics: the count instead of the story.** A log is a story: this request, then that one. Sometimes you need a count instead: how many requests per second, how many errors, how long the slowest one percent took. Those are metrics, and Caddy exposes them in the Prometheus text format on the admin endpoint at `/metrics`, which is always there and always includes Caddy's admin and Go runtime metrics. The HTTP server's own metrics must be switched on, with the global `metrics` option as above (or `"metrics": {}` on the http app in JSON); `per_host` adds a `host` label so `api.bonwire.example` and `bonwire.example` are counted apart. The names to know are:

```text
caddy_http_requests_total                 requests handled
caddy_http_requests_in_flight             requests being handled now
caddy_http_request_errors_total           requests that ended in a handler error
caddy_http_request_duration_seconds       a histogram of request durations
caddy_http_request_size_bytes             a histogram of request sizes
caddy_http_response_size_bytes            a histogram of response sizes
caddy_http_response_duration_seconds      a histogram of time to first byte of response
caddy_reverse_proxy_upstreams_healthy     1 or 0 per upstream
caddy_admin_http_requests_total           requests to the admin endpoint
```

`curl -s localhost:2019/metrics | grep caddy_http_requests_total` is the quickest health check of a whole site you will ever type.

Where it lives: `logging.go` and `modules/logging/` (writers, encoders, filters; `filewriter.go` for rolling) and `modules/caddyhttp/metrics.go`, in github.com/caddyserver/caddy.

**Reading the record.** A log you never read is a diary in a locked box. Because every line is JSON, standard tools read it. With `jq`, the status codes of the API for one day:

```bash
jq -r 'select(.request.host == "api.bonwire.example") | .status' /var/log/caddy/api.log | sort | uniq -c
```

And the slowest requests:

```bash
jq -r '[.duration, .request.uri] | @tsv' /var/log/caddy/api.log | sort -rn | head
```

Averages lie about latency. If ninety-nine requests take 30 milliseconds and one takes 3 seconds, the average is about 60 milliseconds, which describes no request that ever happened. Percentiles tell the truth: the 95th percentile (p95) is the duration that 95 percent of requests beat. The simplest definition, the *nearest-rank* method, is: sort the durations, and take the one at position ⌈0.95 × n⌉, counting from one. With twenty requests, that is the nineteenth; with sixteen, it is the sixteenth, the slowest of all, which is exactly why one bad request shows up so clearly in a small sample.

**The griot.** In the courts of the Mande world, and in their echoes across West Africa, the griot (jeli) keeps the court's memory: the genealogies, the judgements, the deeds and their dates, recited exactly, so that a dispute decades later can be settled by what was said and done. An Asante court keeps its own remembrancers, the drummers and the stool's elders, but the griot is the purest picture of what a record is for. He does not record everything said in the palace in a single undifferentiated stream. He keeps the chief's own deeds apart from the cases heard; he records each case by its parts (who came, from where, with what matter, what was decided, how long it took); he leaves out what the court has ruled must not be repeated, a family's private shame, as a filter deletes a cookie; and he does not recite every greeting at the gate, as `log_skip` leaves out the health checks. When asked "how many land cases this season, and how many went against the claimant?", he counts from his memory, which is the metric drawn from the record. The structure is the same in both places: *two records, one of the court's own acts and one of the petitions heard; each petition kept by its named parts; secrets left out on purpose; and counts drawn from the record when a count is what is asked.*

**The practitioner's secret:** turn on the access log *before* you need it. The request you most want to see is always the one that happened yesterday, and a log turned on today cannot show it. Then, on day one, check three things: that the log file is being written where you expect (`ls -l /var/log/caddy/`), that it is owned by the `caddy` user and readable only by it, and that the disk it lives on has room for `roll_size × roll_keep` per site, compressed. Ten files of 100 MiB, times four sites, is a disk budget you should choose rather than discover.

**To rebuild it in any language:** keep two streams: the process's own events and one record per handled request. Write the request record after the response is complete, as one structured object with named fields (time, peer and client address, method, host, URI, selected headers, status, bytes written, duration in seconds). Apply field filters before encoding, never after. Write through a rolling writer that rotates by size or time, compresses old files and deletes beyond a count or an age, with owner-only permissions. Expose counters and histograms in a standard text format on a local endpoint, labelled by host when asked.

**Your turn.** Be the griot's apprentice. The program holds twenty lines of Efua's access log, trimmed to the fields we need but otherwise in Caddy's shape. Parse them, count the statuses for each host, and compute each host's p95 duration by nearest rank. The starting `p95` is unfinished.

```go-exercise
//! task: Parse twenty Caddy access-log lines (JSON, one per line). For each host (sorted), print the count of each status code (sorted) and the p95 of duration by nearest rank: sort the durations in seconds and take the element at index ceil(0.95*n)-1, printed in whole milliseconds. One request to the API hung on a dead upstream for the full 3s dial timeout and came back 502; see where it lands.
//! expect: api.bonwire.example 200=14 201=1 502=1 p95=3000ms
//! expect: bonwire.example 200=3 404=1 p95=3ms
//! hint: math.Ceil(0.95*float64(len(d))) gives the 1-based rank; subtract one for the index.
package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

// The griot's record: Caddy access-log lines, trimmed to the fields we read.
const record = `{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/cloth/adweneasa"},"duration":0.0021,"size":5120,"status":200}
{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/cloth/oyokoman"},"duration":0.0018,"size":4800,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0042"},"duration":0.034,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders"},"duration":0.052,"size":0,"status":201}
{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/favicon.ico"},"duration":0.0009,"size":0,"status":404}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0043"},"duration":0.029,"size":70,"status":200}
{"level":"error","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders"},"duration":3.0004,"size":0,"status":502}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0044"},"duration":0.031,"size":72,"status":200}
{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/"},"duration":0.0030,"size":9100,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0045"},"duration":0.027,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0046"},"duration":0.033,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0047"},"duration":0.041,"size":69,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0048"},"duration":0.030,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0049"},"duration":0.038,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0050"},"duration":0.036,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0051"},"duration":0.044,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0052"},"duration":0.025,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0053"},"duration":0.048,"size":72,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0054"},"duration":0.039,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0055"},"duration":0.035,"size":71,"status":200}`

type entry struct {
	Request struct {
		Host string `json:"host"`
	} `json:"request"`
	Duration float64 `json:"duration"` // seconds
	Status   int     `json:"status"`
}

// p95 by nearest rank.
func p95(d []float64) float64 {
	panic("not yet")
}

func main() {
	counts := map[string]map[int]int{}
	durs := map[string][]float64{}
	sc := bufio.NewScanner(strings.NewReader(record))
	for sc.Scan() {
		var e entry
		if err := json.Unmarshal(sc.Bytes(), &e); err != nil {
			continue
		}
		if counts[e.Request.Host] == nil {
			counts[e.Request.Host] = map[int]int{}
		}
		counts[e.Request.Host][e.Status]++
		durs[e.Request.Host] = append(durs[e.Request.Host], e.Duration)
	}
	var hosts []string
	for h := range counts {
		hosts = append(hosts, h)
	}
	sort.Strings(hosts)
	for _, h := range hosts {
		var codes []int
		for c := range counts[h] {
			codes = append(codes, c)
		}
		sort.Ints(codes)
		fmt.Print(h)
		for _, c := range codes {
			fmt.Printf(" %d=%d", c, counts[h][c])
		}
		fmt.Printf(" p95=%.0fms\n", p95(durs[h])*1000)
	}
}
```

```go-solution
package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"math"
	"sort"
	"strings"
)

// The griot's record: Caddy access-log lines, trimmed to the fields we read.
const record = `{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/cloth/adweneasa"},"duration":0.0021,"size":5120,"status":200}
{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/cloth/oyokoman"},"duration":0.0018,"size":4800,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0042"},"duration":0.034,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders"},"duration":0.052,"size":0,"status":201}
{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/favicon.ico"},"duration":0.0009,"size":0,"status":404}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0043"},"duration":0.029,"size":70,"status":200}
{"level":"error","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders"},"duration":3.0004,"size":0,"status":502}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0044"},"duration":0.031,"size":72,"status":200}
{"level":"info","logger":"http.log.access.log0","msg":"handled request","request":{"host":"bonwire.example","uri":"/"},"duration":0.0030,"size":9100,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0045"},"duration":0.027,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0046"},"duration":0.033,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0047"},"duration":0.041,"size":69,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0048"},"duration":0.030,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0049"},"duration":0.038,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0050"},"duration":0.036,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0051"},"duration":0.044,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0052"},"duration":0.025,"size":71,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0053"},"duration":0.048,"size":72,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0054"},"duration":0.039,"size":70,"status":200}
{"level":"info","logger":"http.log.access.log1","msg":"handled request","request":{"host":"api.bonwire.example","uri":"/orders/ord-0055"},"duration":0.035,"size":71,"status":200}`

type entry struct {
	Request struct {
		Host string `json:"host"`
	} `json:"request"`
	Duration float64 `json:"duration"` // seconds
	Status   int     `json:"status"`
}

// p95 by nearest rank: sort, then take the ceil(0.95*n)-th value.
func p95(d []float64) float64 {
	sort.Float64s(d)
	return d[int(math.Ceil(0.95*float64(len(d))))-1]
}

func main() {
	counts := map[string]map[int]int{}
	durs := map[string][]float64{}
	sc := bufio.NewScanner(strings.NewReader(record))
	for sc.Scan() {
		var e entry
		if err := json.Unmarshal(sc.Bytes(), &e); err != nil {
			continue
		}
		if counts[e.Request.Host] == nil {
			counts[e.Request.Host] = map[int]int{}
		}
		counts[e.Request.Host][e.Status]++
		durs[e.Request.Host] = append(durs[e.Request.Host], e.Duration)
	}
	var hosts []string
	for h := range counts {
		hosts = append(hosts, h)
	}
	sort.Strings(hosts)
	for _, h := range hosts {
		var codes []int
		for c := range counts[h] {
			codes = append(codes, c)
		}
		sort.Ints(codes)
		fmt.Print(h)
		for _, c := range codes {
			fmt.Printf(" %d=%d", c, counts[h][c])
		}
		fmt.Printf(" p95=%.0fms\n", p95(durs[h])*1000)
	}
}
```

Look at the API's line. Fifteen of its sixteen requests took between 25 and 52 milliseconds; its p95 is three full seconds. That is not a flaw in the arithmetic. It is the record telling Efua, as plainly as a number can, that one customer waited three seconds for an error, and that the dial timeout, not the program, was the cause. The average would have hidden it.

Every civilization that lasted has kept a record, and the ones that lasted longest kept it best: the griots of Mali reciting seven centuries of lineage, the scribes of Timbuktu copying judgements into manuscripts that survive today. A web server's log is a humble member of that family, written by a machine in a format no griot would recognize. But its purpose is theirs exactly: that what was done can be known afterwards, by someone who was not there, without relying on anyone's word. A gate that keeps such a record has a memory; and a court with a memory can be fair.

### Letter 47: On Production and the Running Compound

Dear Reader,

A configuration that passes `caddy adapt` is a design. A gate that has served the Bonwire cooperative every day for two years, through power cuts, kernel updates, a full disk and three Caddy upgrades, is a compound. This letter is about the difference: the unglamorous arrangements around the process that decide whether the gate is still standing next season. Kernighan and Pike called this part of the craft "the practice of programming", and it is where most of the real failures live.

**One process, under a keeper.** In development you type `caddy run` and watch it. In production, something must start Caddy when the machine boots, restart it if it dies, stop it gracefully when asked, and keep its output. On Linux that something is systemd. Do not use `caddy start` for this: it backgrounds the process and returns, which is handy in a terminal and wrong under a service manager, which wants to supervise the process itself.

The official packages install a unit named `caddy.service`. These are the lines that matter, as the cooperative's machine has them:

```ini
[Service]
Type=notify
User=caddy
Group=caddy
ExecStart=/usr/bin/caddy run --environ --config /etc/caddy/Caddyfile
ExecReload=/usr/bin/caddy reload --config /etc/caddy/Caddyfile --force
TimeoutStopSec=5s
LimitNOFILE=1048576
PrivateTmp=true
ProtectSystem=full
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
```

Read each line as a decision someone made for you.

- `Type=notify`: Caddy tells systemd when it is actually ready, so `systemctl start caddy` returns only once the configuration has loaded.
- `User=caddy`, `Group=caddy`: Caddy does not run as root. A flaw in any module reaches only what the `caddy` user can reach.
- `ExecStart=... run --environ --config /etc/caddy/Caddyfile`: the configuration lives at `/etc/caddy/Caddyfile`. `--environ` prints the environment at start, into the journal; more on that danger below.
- `ExecReload=... reload ... --force`: `systemctl reload caddy` runs `caddy reload`, which posts the file to the admin endpoint's `/load` (Letter 14). `--force` reloads even if the file is unchanged, which matters when you replaced a certificate file the Caddyfile names but did not touch the Caddyfile itself.
- `TimeoutStopSec=5s`: when stopping, systemd waits five seconds and then kills. Caddy's own `grace_period` defaults to *forever*, waiting for every connection to finish; under this unit, forever means five seconds. If you set a `grace_period`, set it below this, or raise this to match.
- `LimitNOFILE=1048576`: every open connection is a file descriptor, and the usual default limit is far too low for a busy gate. This one is generous on purpose.
- `PrivateTmp=true`, `ProtectSystem=full`: Caddy gets its own `/tmp`, and most of the system's directories are read-only to it.
- `AmbientCapabilities=CAP_NET_BIND_SERVICE`: the one root privilege a web server truly needs, binding ports below 1024 (80 and 443), granted without running as root. `CAP_NET_ADMIN` lets Caddy adjust socket buffer sizes, which HTTP/3 benefits from.

There is a second unit, `caddy-api.service`, for people who configure Caddy only through the admin API; it runs `caddy run --environ --resume`, starting from the last autosaved configuration (Letter 17). Use one or the other, **never both**: two Caddys will fight for the same ports and the same storage. Efua uses `caddy.service`, because her Caddyfile in `/etc/caddy`, kept in git, is the single source of truth.

To change the unit, never edit the packaged file (an upgrade would overwrite it). Run `sudo systemctl edit caddy`, which creates an override. To replace `ExecStart`, the override must first clear it with an empty `ExecStart=` line, then set the new one; systemd adds `ExecStart` lines together otherwise. Logs live in the journal: `journalctl -u caddy --no-pager | less +G` jumps to the end.

**Where the compound keeps its things.** The package's `caddy` user has its home at `/var/lib/caddy`, so the two directories of Letter 36 land here:

```text
/etc/caddy/Caddyfile                          the configuration (yours; in git)
/var/lib/caddy/.local/share/caddy/            the data directory (Caddy's; BACK IT UP)
    certificates/<issuer>/<name>/<name>.crt|.key|.json
    acme/<issuer>/users/<email>/<user>.key|.json      the ACME account
    pki/authorities/local/root.crt|.key, intermediate.crt|.key
    ocsp/ ...   locks/ ...   last_clean.json
/var/lib/caddy/.config/caddy/autosave.json    the last loaded config (Letter 17)
/var/log/caddy/                               access logs, if you write them there
```

The Caddy documentation is blunt about the data directory: "The data directory must not be treated as a cache." It holds private keys, the ACME account that the CA knows the cooperative by, and the internal CA's root key, which every office laptop that trusts `ledger.dwa.internal` trusts. Lose the certificates and Caddy will obtain new ones (and may hit rate limits doing so); lose the internal CA and every device that trusted it must be told to trust a new one.

**Backups.** So back the data directory up, and back it up as a secret. Everything in it is worth keeping except `locks/`, whose files are promises about a moment (Letter 36: a lock is stale after ten seconds), and worthless after a restore. Efua's nightly job is one line:

```bash
sudo tar --exclude='caddy/locks' -C /var/lib/caddy/.local/share -czf /root/backup/caddy-data-$(date +%F).tgz caddy
```

and the archive is encrypted before it leaves dwa, because it holds five `.key` files that would let anyone impersonate the cooperative. Caddy also has a `caddy storage` command for exporting and importing storage contents through whatever storage module is configured; `caddy help storage` shows its flags. To restore, stop Caddy, put the directory back with the `caddy` user as owner, start Caddy: it finds its certificates, its account and its CA exactly where it left them.

**Opening the gate's walls.** Automatic HTTPS needs ports 80 and 443 reachable from the internet: 80 for the HTTP-01 challenge and the redirect, 443 for TLS-ALPN-01 and the site itself. HTTP/3 has been on by default since 2.6, and it runs over **UDP** 443. A firewall that opens TCP 443 only leaves HTTP/3 silently unused: browsers try it, fail, and fall back to HTTP/2, a little slower. On Ubuntu with ufw:

```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 443/udp
```

The admin endpoint at `localhost:2019` must stay closed to the world; it already listens only on localhost (Law IV), so the firewall need not mention it.

**Signals.** `systemctl reload caddy` is the reload. `kill -HUP` is **not**: Caddy logs SIGHUP and ignores it, which surprises everyone who comes from nginx. SIGUSR1 reloads only if the config was loaded from a file on the command line and has not been changed through the API since; otherwise it is ignored with a warning. SIGINT and SIGTERM shut down gracefully; SIGQUIT exits at once after trying to clean up its locks.

**The safe change.** Every change to the production Caddyfile follows the same three steps, and Efua has never once taken the site down with a typo since adopting them:

```bash
caddy fmt --overwrite /etc/caddy/Caddyfile
caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

`validate` adapts *and provisions* the configuration without starting it, so it catches more than `adapt` does: an unreadable certificate file, an unwritable log directory, an on-demand block without `ask`. And even if a bad configuration slips through, Law III stands behind the reload: the old configuration keeps serving until the new one has fully started.

**Upgrades.** If you installed from a package repository, upgrade with the package manager, then make sure the running process is the new one (`sudo systemctl restart caddy` if in doubt). `caddy upgrade` exists, and `caddy add-package` for adding plugins, but they are marked experimental, they replace the binary on disk by downloading from caddyserver.com's build server, and they **do not restart Caddy**: the old process keeps running the old code until you restart it. After any upgrade, check `caddy version` and `caddy list-modules` before you trust it. Read the release notes first: Caddy 2.11.6, for example, lowered the request-header limit from Go's 1 MB to 16 KiB, so a site whose customers carry enormous cookies would start answering `431`.

**Docker.** If dwa ran Caddy in a container, the rules carry over with two new traps. The official image keeps its data in `/data` (it sets `XDG_DATA_HOME=/data`, so the data directory is `/data/caddy`) and its config in `/config`. **Mount `/data` as a volume**, or every container rebuild throws away the certificates and the CA. And publish UDP 443, or HTTP/3 is lost:

```yaml
services:
  caddy:
    image: caddy:2.11.9
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
      - "443:443/udp"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
      - caddy_data:/data
      - caddy_config:/config
volumes:
  caddy_data:
  caddy_config:
```

Inside a container, `localhost` means the container itself, so `reverse_proxy localhost:9001` reaches nothing; proxy to the other service by its compose name and its *internal* port, such as `orders:9001`. Reload with `docker compose exec -w /etc/caddy caddy caddy reload`.

**A warning about `--environ`.** Both the systemd unit and `caddy environ` print every environment variable. If you pass an API token to a DNS plugin through the environment, it is now in the journal, readable by anyone who can read logs. Never paste the output of `caddy environ` into a forum or a chat without removing secrets first.

Where it lives: the unit files are in github.com/caddyserver/dist (`init/caddy.service`); the data-directory logic is `storage.go` in github.com/caddyserver/caddy; the signal handling is `sigtrap_posix.go`.

**The compound.** An Asante chief's compound is not only a palace; it is an arrangement that outlives any one day's business. Its walls have a gate that opens to the road and doors that do not. Its storerooms hold what cannot be replaced, the stool regalia, the gold weights, the staffs themselves, and those rooms have their own keepers and their own keys, separate from the people who receive visitors. Somebody's task is to see that the gate opens at dawn and is barred at night, and to send for help when the gatekeeper falls ill; that is the service manager. The wall has one public gate and the household door faces inward; that is the firewall and the admin endpoint on localhost. The storeroom is kept, inventoried and copied into memory against fire, because if it burns, the authority of the stool goes with it; that is the data directory and its backups. And when a new gatekeeper takes up his post, the household does not tear down the gate to install him; he is presented, sworn and set to work while the old one steps aside: the reload, and the upgrade done with care. The structure is the same in both places: *the gate is one office among many arrangements, and the arrangements, keeping, guarding, copying and succession, are what make the gate last.*

**The practitioner's secret:** practise the restore, not only the backup. Once a quarter, Efua copies the latest archive to a spare machine, unpacks it under a fresh `caddy` user, points a copy of the Caddyfile at test ports, and runs `caddy validate`. A backup you have never restored is a hope, not a backup; the day you need it is not the day to learn that the archive was empty because the job ran as a user who could not read the directory.

**To rebuild it in any language:** a production gate must run as an unprivileged user granted only the right to bind low ports; start under a supervisor that it notifies when ready; reload on command without restarting; shut down gracefully within the supervisor's stop timeout; keep all durable state (keys, accounts, CA, certificates, last configuration) in one directory that is backed up as a secret; and refuse to treat that directory as disposable. Its configuration file is the source of truth, validated by provisioning before every reload.

**Your turn.** Before you back anything up, know where it is. Write the two functions certmagic uses to name the storage keys, `safe` and `issuerKey`, and compute where Efua's certificate and ACME account key live in her data directory. Then walk a listing of the directory and count what to back up and what is secret. The starting `safe` forgets to lowercase, so it disagrees with certmagic about ZeroSSL's path and about Efua's email.

```go-exercise
//! task: Mirror certmagic's storage keys. safe(s) lowercases and trims, replaces " "→"_", "+"→"_plus_", "*"→"wildcard_", ":"→"-", ".."→"", then removes anything not a word character, @, . or -. issuerKey(ca) is the URL's host plus "-" and its path with slashes made hyphens and trimmed. Print the key path for bonwire.example from Let's Encrypt, for akosua-kente.example from ZeroSSL, and Efua's account key (account file name = the part of the email before @). Then count files to back up (everything but locks/) and secrets (.key files).
//! expect: certificates/acme-v02.api.letsencrypt.org-directory/bonwire.example/bonwire.example.key
//! expect: certificates/acme.zerossl.com-v2-dv90/akosua-kente.example/akosua-kente.example.key
//! expect: acme/acme-v02.api.letsencrypt.org-directory/users/efua@bonwire.example/efua.key
//! expect: back up 9 of 10 files, 5 secret
//! hint: Safe begins with strings.ToLower; ZeroSSL's path /v2/DV90 must come out as v2-dv90.
package main

import (
	"fmt"
	"net/url"
	"path"
	"regexp"
	"strings"
)

var unsafeRE = regexp.MustCompile(`[^\w@.-]`)

// safe mirrors certmagic's KeyBuilder.Safe: one clean path component.
func safe(s string) string {
	s = strings.TrimSpace(s)
	s = strings.NewReplacer(" ", "_", "+", "_plus_", "*", "wildcard_", ":", "-", "..", "").Replace(s)
	return unsafeRE.ReplaceAllLiteralString(s, "")
}

// issuerKey mirrors certmagic's ACMEIssuer.issuerKey: host plus path, slashes made hyphens.
func issuerKey(ca string) string {
	u, err := url.Parse(ca)
	if err != nil {
		return ca
	}
	key := u.Host
	if p := strings.Trim(strings.NewReplacer("/", "-", `\`, "-").Replace(u.Path), "-"); p != "" {
		key += "-" + p
	}
	return key
}

func siteKey(ca, domain string) string {
	return path.Join("certificates", safe(issuerKey(ca)), safe(domain), safe(domain)+".key")
}

func accountKey(ca, email string) string {
	user := email
	if at := strings.Index(email, "@"); at > 0 {
		user = email[:at]
	}
	return path.Join("acme", safe(issuerKey(ca)), "users", safe(email), safe(user)+".key")
}

func main() {
	le := "https://acme-v02.api.letsencrypt.org/directory"
	zs := "https://acme.zerossl.com/v2/DV90"
	fmt.Println(siteKey(le, "bonwire.example"))
	fmt.Println(siteKey(zs, "akosua-kente.example"))
	fmt.Println(accountKey(le, "Efua@bonwire.example"))

	// dwa's data directory, as `find . -type f` lists it under /var/lib/caddy/.local/share/caddy
	listing := []string{
		siteKey(le, "bonwire.example"),
		strings.TrimSuffix(siteKey(le, "bonwire.example"), ".key") + ".crt",
		strings.TrimSuffix(siteKey(le, "bonwire.example"), ".key") + ".json",
		siteKey(zs, "akosua-kente.example"),
		accountKey(le, "efua@bonwire.example"),
		"pki/authorities/local/root.crt",
		"pki/authorities/local/root.key",
		"pki/authorities/local/intermediate.key",
		"locks/issue_cert_bonwire.example.lock",
		"last_clean.json",
	}
	keep, secret := 0, 0
	for _, f := range listing {
		if strings.HasPrefix(f, "locks/") {
			continue // a lock is a promise about this moment, worthless after a restart
		}
		keep++
		if strings.HasSuffix(f, ".key") {
			secret++
		}
	}
	fmt.Printf("back up %d of %d files, %d secret\n", keep, len(listing), secret)
}
```

```go-solution
package main

import (
	"fmt"
	"net/url"
	"path"
	"regexp"
	"strings"
)

var unsafeRE = regexp.MustCompile(`[^\w@.-]`)

// safe mirrors certmagic's KeyBuilder.Safe: one clean path component.
func safe(s string) string {
	s = strings.TrimSpace(strings.ToLower(s))
	s = strings.NewReplacer(" ", "_", "+", "_plus_", "*", "wildcard_", ":", "-", "..", "").Replace(s)
	return unsafeRE.ReplaceAllLiteralString(s, "")
}

// issuerKey mirrors certmagic's ACMEIssuer.issuerKey: host plus path, slashes made hyphens.
func issuerKey(ca string) string {
	u, err := url.Parse(ca)
	if err != nil {
		return ca
	}
	key := u.Host
	if p := strings.Trim(strings.NewReplacer("/", "-", `\`, "-").Replace(u.Path), "-"); p != "" {
		key += "-" + p
	}
	return key
}

func siteKey(ca, domain string) string {
	return path.Join("certificates", safe(issuerKey(ca)), safe(domain), safe(domain)+".key")
}

func accountKey(ca, email string) string {
	user := email
	if at := strings.Index(email, "@"); at > 0 {
		user = email[:at]
	}
	return path.Join("acme", safe(issuerKey(ca)), "users", safe(strings.ToLower(email)), safe(user)+".key")
}

func main() {
	le := "https://acme-v02.api.letsencrypt.org/directory"
	zs := "https://acme.zerossl.com/v2/DV90"
	fmt.Println(siteKey(le, "bonwire.example"))
	fmt.Println(siteKey(zs, "akosua-kente.example"))
	fmt.Println(accountKey(le, "Efua@bonwire.example"))

	// dwa's data directory, as `find . -type f` lists it under /var/lib/caddy/.local/share/caddy
	listing := []string{
		siteKey(le, "bonwire.example"),
		strings.TrimSuffix(siteKey(le, "bonwire.example"), ".key") + ".crt",
		strings.TrimSuffix(siteKey(le, "bonwire.example"), ".key") + ".json",
		siteKey(zs, "akosua-kente.example"),
		accountKey(le, "efua@bonwire.example"),
		"pki/authorities/local/root.crt",
		"pki/authorities/local/root.key",
		"pki/authorities/local/intermediate.key",
		"locks/issue_cert_bonwire.example.lock",
		"last_clean.json",
	}
	keep, secret := 0, 0
	for _, f := range listing {
		if strings.HasPrefix(f, "locks/") {
			continue // a lock is a promise about this moment, worthless after a restart
		}
		keep++
		if strings.HasSuffix(f, ".key") {
			secret++
		}
	}
	fmt.Printf("back up %d of %d files, %d secret\n", keep, len(listing), secret)
}
```

Every path you printed is one Caddy really writes. The lock name is real too: certmagic names the lock for obtaining a certificate `issue_cert_` followed by the name, and the file storage adds `.lock`. Five of the nine files to keep are private keys: more than half of what the gate must remember is secret.

It is natural to admire the clever parts of a system, the handshake that chooses a staff by name, the hashing that moves only one elder's cases. It is harder, and more important, to admire the dull parts: a unit file whose every line is a lesson someone learned in an outage, a directory that must be copied every night, a firewall rule for a protocol that falls back so gracefully that you would never know it was missing. Great compounds were not great because their gates were beautiful. They were great because, generation after generation, somebody barred the gate at night, kept the storeroom, and trained the next keeper. The same is asked of us.

### Letter 48: On Plugins and the New Office

Dear Reader,

In Part II we met the court's offices: modules with full titles like `http.handlers.reverse_proxy`, registered at start-up, loaded by name from JSON, provisioned, validated, cleaned up. Every letter since has used offices that ship with Caddy, 136 of them in the standard build of 2.11.9. Now the cooperative wants one that does not exist.

Efua's idea is small and useful. Every cloth page on the shop, `/cloth/adweneasa`, `/cloth/oyokoman`, should carry the name of the weaver who made it, in a response header the front end can read, and a request for a cloth that weaver does not make should be refused before it reaches the file server. She could do this with `header` and `@matchers` in the Caddyfile, but the list of weavers and cloths changes, and the logic will grow. She wants a new office in the court: a handler called `bonwire_weaver`.

This letter shows how a real Caddy plugin is made, from the exact code in Caddy's own documentation, compiled against v2.11.9. Then it shows the one trap every plugin author meets, and how to step around it.

**A module is a type that can name itself.** Here is the smallest Caddy module there is, exactly as the documentation's quick start shows it:

```go
package mymodule

import "github.com/caddyserver/caddy/v2"

func init() {
	caddy.RegisterModule(Gizmo{})
}

// Gizmo is an example; put your own type here.
type Gizmo struct {
}

// CaddyModule returns the Caddy module information.
func (Gizmo) CaddyModule() caddy.ModuleInfo {
	return caddy.ModuleInfo{
		ID:  "foo.gizmo",
		New: func() caddy.Module { return new(Gizmo) },
	}
}
```

Three things, and you have met each before. A type. A method, `CaddyModule`, that returns its full title (`foo.gizmo`: namespace `foo`, name `gizmo`) and a constructor that returns a pointer to a fresh, empty instance with no side effects. And an `init` function that hands an instance to `caddy.RegisterModule`, which panics on a duplicate ID (Letter 7). Build this into Caddy and `caddy list-modules` shows `foo.gizmo`. It does nothing, because nothing asks the namespace `foo` for anything. A module is useful only in a namespace that something loads from.

**The namespace decides the interface.** The namespace is a contract: whatever loads from it expects a particular interface. For HTTP handlers the namespace is `http.handlers` and the interface is `caddyhttp.MiddlewareHandler`, the three-argument `ServeHTTP(w, r, next)` of Letter 20. Here are a few rows of the table in Caddy's documentation:

| Namespace | Expected interface |
|---|---|
| (empty: apps) | `caddy.App` |
| `http.handlers` | `caddyhttp.MiddlewareHandler` |
| `http.matchers` | `caddyhttp.RequestMatcher` or `RequestMatcherWithError` |
| `http.reverse_proxy.selection_policies` | `reverseproxy.Selector` |
| `http.reverse_proxy.upstreams` | `reverseproxy.UpstreamSource` |
| `tls.permission` | `caddytls.OnDemandPermission` |
| `dns.providers` | `certmagic.DNSProvider` |
| `caddy.logging.writers` | `caddy.WriterOpener` |

Every office in Part VII lives in one of those rows. A new load-balancing policy is a module in `http.reverse_proxy.selection_policies` with one `Select` method. A new way to decide on-demand permission is a module in `tls.permission`. Law II, small interfaces and many modules, is what makes the court extensible without anyone touching its core.

**A real handler.** The documentation's full example is a handler named `visitor_ip` that writes each visitor's address to standard output or standard error. We extracted it verbatim and compiled it with Go 1.26 against Caddy v2.11.9; `caddy list-modules` showed `http.handlers.visitor_ip`. Here it is whole, because every line teaches:

```go
package visitorip

import (
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/caddyserver/caddy/v2"
	"github.com/caddyserver/caddy/v2/caddyconfig/caddyfile"
	"github.com/caddyserver/caddy/v2/caddyconfig/httpcaddyfile"
	"github.com/caddyserver/caddy/v2/modules/caddyhttp"
)

func init() {
	caddy.RegisterModule(Middleware{})
	httpcaddyfile.RegisterHandlerDirective("visitor_ip", parseCaddyfile)
}

// Middleware implements an HTTP handler that writes the
// visitor's IP address to a file or stream.
type Middleware struct {
	// The file or stream to write to. Can be "stdout"
	// or "stderr".
	Output string `json:"output,omitempty"`

	w io.Writer
}

// CaddyModule returns the Caddy module information.
func (Middleware) CaddyModule() caddy.ModuleInfo {
	return caddy.ModuleInfo{
		ID:  "http.handlers.visitor_ip",
		New: func() caddy.Module { return new(Middleware) },
	}
}

// Provision implements caddy.Provisioner.
func (m *Middleware) Provision(ctx caddy.Context) error {
	switch m.Output {
	case "stdout":
		m.w = os.Stdout
	case "stderr":
		m.w = os.Stderr
	default:
		return fmt.Errorf("an output stream is required")
	}
	return nil
}

// Validate implements caddy.Validator.
func (m *Middleware) Validate() error {
	if m.w == nil {
		return fmt.Errorf("no writer")
	}
	return nil
}

// ServeHTTP implements caddyhttp.MiddlewareHandler.
func (m Middleware) ServeHTTP(w http.ResponseWriter, r *http.Request, next caddyhttp.Handler) error {
	m.w.Write([]byte(r.RemoteAddr))
	return next.ServeHTTP(w, r)
}

// UnmarshalCaddyfile implements caddyfile.Unmarshaler.
func (m *Middleware) UnmarshalCaddyfile(d *caddyfile.Dispenser) error {
	d.Next() // consume directive name

	// require an argument
	if !d.NextArg() {
		return d.ArgErr()
	}

	// store the argument
	m.Output = d.Val()
	return nil
}

// parseCaddyfile unmarshals tokens from h into a new Middleware.
func parseCaddyfile(h httpcaddyfile.Helper) (caddyhttp.MiddlewareHandler, error) {
	var m Middleware
	err := m.UnmarshalCaddyfile(h.Dispenser)
	return m, err
}

// Interface guards
var (
	_ caddy.Provisioner           = (*Middleware)(nil)
	_ caddy.Validator             = (*Middleware)(nil)
	_ caddyhttp.MiddlewareHandler = (*Middleware)(nil)
	_ caddyfile.Unmarshaler       = (*Middleware)(nil)
)
```

Walk through it with the whole book behind you.

- **The data.** `Output` is the module's configuration, with a JSON tag; it is what appears in the config as `{"handler": "visitor_ip", "output": "stdout"}`, the inline key `handler` naming the module (Letter 8). The unexported field `w` is *state*, built during provisioning and never serialized. Configuration in exported, tagged fields; state in unexported ones. That one convention is how Caddy can turn any module back into JSON.
- **The two registrations in `init`.** `RegisterModule` makes the office exist. `httpcaddyfile.RegisterHandlerDirective` teaches the Caddyfile adapter a word for it: when the adapter meets `visitor_ip`, it calls `parseCaddyfile`. The "Handler" in that function's name means the adapter handles the optional matcher token for you (Letter 31), so `visitor_ip /cloth/* stdout` works without a line of your code.
- **The lifecycle.** `Provision` turns configuration into state: the string `stdout` becomes the writer `os.Stdout`. `Validate` checks the result. If either returns an error, the config load fails and, by Law III, the old config keeps serving. These are the optional interfaces of Letter 9, discovered by type assertion.
- **The work.** `ServeHTTP` writes the address and calls `next.ServeHTTP(w, r)`, passing the petition to the next hand in the chain (Law VI). It returns the next handler's error, so errors flow back up the chain to `handle_errors`.
- **The Caddyfile.** `UnmarshalCaddyfile` reads tokens through the dispenser of Letter 29: `d.Next()` consumes the directive name, `d.NextArg()` moves to the argument on the same line, `d.ArgErr()` builds a good error message with the file and line, `d.Val()` is the token's text.
- **The guards.** The `var ( _ caddy.Provisioner = (*Middleware)(nil) ... )` block costs nothing at run time. It asks the compiler to prove that `*Middleware` implements each interface. Misspell `Provision` as `Provison` and the build fails on that line, instead of Caddy silently skipping your provisioning, which it would otherwise do, because optional interfaces are discovered, not required.

Notice one subtlety, a fine point of Go. `Provision`, `Validate` and `UnmarshalCaddyfile` have pointer receivers, because they modify the struct. `ServeHTTP` has a value receiver, because it only reads. `New` returns a pointer, so when Caddy loads the module from JSON, the pointer has all four methods. And `parseCaddyfile` returns the value `m`, which is fine there, because the adapter only needs to marshal it to JSON; the instance that serves requests is always made fresh by `New`, decoded, and provisioned.

Where it lives: the example is in Caddy's documentation ("Extending Caddy"); the functions it calls are in `modules.go` (`RegisterModule`), `caddyconfig/httpcaddyfile/directives.go` (`RegisterHandlerDirective`, `RegisterDirectiveOrder`), and `caddyconfig/caddyfile/dispenser.go`, in github.com/caddyserver/caddy.

**Building Caddy with the new office.** Go has no run-time plugin loading worth trusting, so a Caddy plugin is compiled in. The main package of a custom build is three imports and one call; this is what xcaddy writes for you:

```go
package main

import (
	caddycmd "github.com/caddyserver/caddy/v2/cmd"

	_ "github.com/caddyserver/caddy/v2/modules/standard"
	_ "example.com/yourplugin"
)

func main() {
	caddycmd.Main()
}
```

The blank imports run each package's `init`, which registers its modules. That is the whole plugin system: Go's own package initialization. With xcaddy installed, the same build is one command (printed here with the line continuation that the documentation's multi-line example is missing):

```bash
xcaddy build \
    --with github.com/caddyserver/nginx-adapter \
    --with github.com/caddyserver/ntlm-transport@v0.1.1
```

`xcaddy list-modules` and `xcaddy run` make a temporary build for trying things. In Docker, the builder image does it in a first stage:

```Dockerfile
FROM caddy:2.11.9-builder AS builder
RUN xcaddy build --with example.com/bonwireweaver
FROM caddy:2.11.9
COPY --from=builder /usr/bin/caddy /usr/bin/caddy
```

**The trap: an office without precedence.** Now put the new directive in a Caddyfile next to a standard one:

```caddyfile
{
	order visitor_ip before respond
}

bonwire.example {
	visitor_ip stdout
	respond "Akwaaba"
}
```

That adapts, and the handler list comes out as `visitor_ip` then `static_response`. Now delete the global `order` line and adapt again. With our build of Caddy, the adapter refuses, with this exact message:

```text
directive 'visitor_ip' is not an ordered HTTP handler, so it cannot be used here - try placing within a route block or using the order global option
```

Letter 23 explained why. The Caddyfile does not run directives in the order you write them; it sorts them by a published list, from `tracing` and `map` at the top to `file_server` and `acme_server` at the bottom, so that `encode` always wraps `file_server` and `redir` always runs before `reverse_proxy`, whatever order you typed. A plugin's directive is not in that list. The adapter does not guess where it belongs, because a wrong guess would be a silent bug, and Law V says order is explicit. So it stops and tells you the two ways out. The first is the global option you saw: `order visitor_ip before respond` (or `after`, or `first`, or `last`). The second is a `route` block, inside which directives are never reordered and run as written:

```caddyfile
bonwire.example {
	route {
		visitor_ip stdout
		respond "Akwaaba"
	}
}
```

A plugin author can spare users both, by declaring a default position in `init`:

```go
httpcaddyfile.RegisterDirectiveOrder("visitor_ip", httpcaddyfile.Before, "respond")
```

It accepts only `Before` or `After`, and only relative to a *standard* directive; naming another plugin's directive panics, because two plugins positioning themselves relative to each other could disagree. The documentation's example does not call it, which is why every reader who copies that example meets the error above. The function is marked experimental, but it is the courteous thing to do.

**The court.** When a chief creates a new office (a stool for a new division, say, or a new linguist for a particular kind of matter), creating it is not enough. The office must have a title by which it is called, and that title must be registered with those who keep the court's roll; that is `RegisterModule` with its full ID. The officeholder must swear an oath and receive his regalia before he may act; that is provisioning and validation. And, most often forgotten, the office must be given a place in the order of precedence: at a durbar, who walks before whom, who speaks before whom. An office with no place in the precedence cannot walk in and stand wherever it likes, because the order of a durbar is a statement of the court's law, and the master of ceremonies will stop him at the edge of the procession and ask, "Where do you stand?" The answer can be given by the chief for this one occasion, "he walks before the drummers" (the `order` option), or the office can be placed inside a group that keeps its own internal order as written (the `route` block), or the office's precedence can be fixed once, at its creation, in the court's permanent roll (`RegisterDirectiveOrder`). The structure is the same in both places: *a new office needs a registered title, an oath, and a place in the order of precedence, and the court will not guess the last one for you.*

**The practitioner's secret:** test a plugin in JSON before you write its Caddyfile parsing. Write the handler, register it, build with `xcaddy`, and load a three-line JSON config through the admin API (`curl localhost:2019/load -H 'Content-Type: application/json' --data-binary @test.json`). If the JSON works, the module is right and any remaining bug is in `UnmarshalCaddyfile`; if the JSON fails, no Caddyfile would have worked. Law I is a debugging method as well as a design: the JSON is the truth, so test the truth first.

**To rebuild it in any language:** a plugin system needs four things. A registry mapping full IDs to constructors, filled before configuration loads (Go uses `init`; Rust can use a crate like `inventory` or explicit registration in `main`; C uses a static table or constructor attributes; Python uses entry points or import-time registration). A rule that the ID's namespace selects the interface the loader expects. A lifecycle of construct, decode, provision, validate, clean up. And, for any syntax that orders things, a refusal to place an unknown name without an explicit position.

**Your turn.** Build the `bonwire_weaver` office in the mini court. The registry, the dispenser and the handler are there; the directive's Caddyfile parsing is not. Write `UnmarshalCaddyfile` for the syntax `bonwire_weaver <name> { cloth <slug...> }`, then watch the program show you the order trap and its fix in miniature, and serve two cloth requests through the new office.

```go-exercise
//! task: Write UnmarshalCaddyfile for Efua's new office: consume the directive name with d.Next(), require one argument (the weaver's name) with d.NextArg() or return d.ArgErr(), then loop with for d.NextBlock(0) and read the subdirective cloth, whose remaining arguments on its line are the cloth slugs; any other subdirective is an error "unknown subdirective '<x>'". The program then shows the registered module, the parsed weaver, the error for a bare directive, the order error and its fix, and two requests through the handler.
//! expect: http.handlers.bonwire_weaver
//! expect: weaver: Kwaku [adweneasa oyokoman] <nil>
//! expect: bare word: Caddyfile:1 - wrong argument count after 'bonwire_weaver'
//! expect: no order: directive 'bonwire_weaver' is not an ordered HTTP handler, so it cannot be used here - try placing within a route block or using the order global option
//! expect: order bonwire_weaver before respond: header bonwire_weaver file_server
//! expect: GET /cloth/adweneasa -> body="cloth" X-Weaver="Kwaku" err=<nil>
//! expect: GET /cloth/kete -> body="" X-Weaver="" err=404
//! hint: Inside the NextBlock loop, d.Val() is the subdirective; for d.NextArg() { ... } collects the slugs on its line.
package main

import (
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"sort"
	"strings"
)

// ---- the court's machinery, as in earlier letters ----

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}

type Token struct {
	File string
	Line int
	Text string
}

var registry = map[ModuleID]ModuleInfo{}

func RegisterModule(m Module) {
	info := m.CaddyModule()
	if _, dup := registry[info.ID]; dup {
		panic("module already registered: " + string(info.ID))
	}
	registry[info.ID] = info
}

// tokenize is enough of a lexer for this letter: words split by whitespace.
func tokenize(src string) []Token {
	var toks []Token
	for i, line := range strings.Split(src, "\n") {
		for _, w := range strings.Fields(line) {
			toks = append(toks, Token{"Caddyfile", i + 1, w})
		}
	}
	return toks
}

type Dispenser struct {
	toks    []Token
	cur     int
	nesting int
}

func NewDispenser(t []Token) *Dispenser { return &Dispenser{toks: t, cur: -1} }

func (d *Dispenser) Next() bool {
	if d.cur+1 >= len(d.toks) {
		return false
	}
	d.cur++
	return true
}
func (d *Dispenser) Val() string { return d.toks[d.cur].Text }
func (d *Dispenser) NextArg() bool {
	if d.cur+1 >= len(d.toks) || d.toks[d.cur+1].Line != d.toks[d.cur].Line || d.toks[d.cur+1].Text == "{" {
		return false
	}
	d.cur++
	return true
}
func (d *Dispenser) NextBlock(initial int) bool {
	if d.nesting > initial {
		if !d.Next() {
			return false
		}
		if d.Val() == "}" {
			d.nesting--
			return false
		}
		return true
	}
	if !d.Next() || d.Val() != "{" {
		return false
	}
	d.nesting++
	return d.NextBlock(initial)
}
func (d *Dispenser) ArgErr() error {
	return fmt.Errorf("%s:%d - wrong argument count after '%s'", d.toks[d.cur].File, d.toks[d.cur].Line, d.Val())
}

// ---- the new office ----

type Weaver struct {
	Name  string
	Cloth []string
}

func (Weaver) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.bonwire_weaver", New: func() Module { return new(Weaver) }}
}

// UnmarshalCaddyfile reads:  bonwire_weaver <name> { cloth <slug...> }
func (w *Weaver) UnmarshalCaddyfile(d *Dispenser) error {
	panic("not yet")
}

func (w Weaver) ServeHTTP(rw http.ResponseWriter, r *http.Request, next Handler) error {
	if slug, ok := strings.CutPrefix(r.URL.Path, "/cloth/"); ok {
		for _, c := range w.Cloth {
			if c == slug {
				rw.Header().Set("X-Weaver", w.Name)
				return next.ServeHTTP(rw, r)
			}
		}
		return errors.New("404")
	}
	return next.ServeHTTP(rw, r)
}

func init() { RegisterModule(Weaver{}) }

// ---- directive order, as the adapter applies it ----

var standardOrder = []string{"header", "redir", "encode", "respond", "reverse_proxy", "file_server"}

func sortDirectives(dirs []string, order []string) ([]string, error) {
	rank := map[string]int{}
	for i, d := range order {
		rank[d] = i
	}
	for _, d := range dirs {
		if _, ok := rank[d]; !ok {
			return nil, fmt.Errorf("directive '%s' is not an ordered HTTP handler, so it cannot be used here - try placing within a route block or using the order global option", d)
		}
	}
	out := append([]string(nil), dirs...)
	sort.SliceStable(out, func(i, j int) bool { return rank[out[i]] < rank[out[j]] })
	return out, nil
}

// orderBefore applies the global option `order <dir> before <std>`.
func orderBefore(order []string, dir, std string) []string {
	var out []string
	for _, d := range order {
		if d == std {
			out = append(out, dir)
		}
		out = append(out, d)
	}
	return out
}

func main() {
	var ids []string
	for id := range registry {
		ids = append(ids, string(id))
	}
	sort.Strings(ids)
	fmt.Println(strings.Join(ids, " "))

	w := registry["http.handlers.bonwire_weaver"].New().(*Weaver)
	err := w.UnmarshalCaddyfile(NewDispenser(tokenize("bonwire_weaver Kwaku {\n\tcloth adweneasa oyokoman\n}")))
	fmt.Println("weaver:", w.Name, w.Cloth, err)

	bad := new(Weaver)
	fmt.Println("bare word:", bad.UnmarshalCaddyfile(NewDispenser(tokenize("bonwire_weaver"))))

	site := []string{"file_server", "bonwire_weaver", "header"}
	_, err = sortDirectives(site, standardOrder)
	fmt.Println("no order:", err)
	sorted, _ := sortDirectives(site, orderBefore(standardOrder, "bonwire_weaver", "respond"))
	fmt.Println("order bonwire_weaver before respond:", strings.Join(sorted, " "))

	shop := HandlerFunc(func(rw http.ResponseWriter, r *http.Request) error {
		fmt.Fprint(rw, "cloth")
		return nil
	})
	for _, p := range []string{"/cloth/adweneasa", "/cloth/kete"} {
		rec := httptest.NewRecorder()
		err := w.ServeHTTP(rec, httptest.NewRequest("GET", "https://bonwire.example"+p, nil), shop)
		fmt.Printf("GET %s -> body=%q X-Weaver=%q err=%v\n", p, rec.Body.String(), rec.Header().Get("X-Weaver"), err)
	}
}
```

```go-solution
package main

import (
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"sort"
	"strings"
)

// ---- the court's machinery, as in earlier letters ----

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}

type Token struct {
	File string
	Line int
	Text string
}

var registry = map[ModuleID]ModuleInfo{}

func RegisterModule(m Module) {
	info := m.CaddyModule()
	if _, dup := registry[info.ID]; dup {
		panic("module already registered: " + string(info.ID))
	}
	registry[info.ID] = info
}

// tokenize is enough of a lexer for this letter: words split by whitespace.
func tokenize(src string) []Token {
	var toks []Token
	for i, line := range strings.Split(src, "\n") {
		for _, w := range strings.Fields(line) {
			toks = append(toks, Token{"Caddyfile", i + 1, w})
		}
	}
	return toks
}

type Dispenser struct {
	toks    []Token
	cur     int
	nesting int
}

func NewDispenser(t []Token) *Dispenser { return &Dispenser{toks: t, cur: -1} }

func (d *Dispenser) Next() bool {
	if d.cur+1 >= len(d.toks) {
		return false
	}
	d.cur++
	return true
}
func (d *Dispenser) Val() string { return d.toks[d.cur].Text }
func (d *Dispenser) NextArg() bool {
	if d.cur+1 >= len(d.toks) || d.toks[d.cur+1].Line != d.toks[d.cur].Line || d.toks[d.cur+1].Text == "{" {
		return false
	}
	d.cur++
	return true
}
func (d *Dispenser) NextBlock(initial int) bool {
	if d.nesting > initial {
		if !d.Next() {
			return false
		}
		if d.Val() == "}" {
			d.nesting--
			return false
		}
		return true
	}
	if !d.Next() || d.Val() != "{" {
		return false
	}
	d.nesting++
	return d.NextBlock(initial)
}
func (d *Dispenser) ArgErr() error {
	return fmt.Errorf("%s:%d - wrong argument count after '%s'", d.toks[d.cur].File, d.toks[d.cur].Line, d.Val())
}

// ---- the new office ----

type Weaver struct {
	Name  string
	Cloth []string
}

func (Weaver) CaddyModule() ModuleInfo {
	return ModuleInfo{ID: "http.handlers.bonwire_weaver", New: func() Module { return new(Weaver) }}
}

// UnmarshalCaddyfile reads:  bonwire_weaver <name> { cloth <slug...> }
func (w *Weaver) UnmarshalCaddyfile(d *Dispenser) error {
	d.Next() // consume the directive name
	if !d.NextArg() {
		return d.ArgErr()
	}
	w.Name = d.Val()
	for d.NextBlock(0) {
		switch d.Val() {
		case "cloth":
			for d.NextArg() {
				w.Cloth = append(w.Cloth, d.Val())
			}
		default:
			return fmt.Errorf("unknown subdirective '%s'", d.Val())
		}
	}
	return nil
}

func (w Weaver) ServeHTTP(rw http.ResponseWriter, r *http.Request, next Handler) error {
	if slug, ok := strings.CutPrefix(r.URL.Path, "/cloth/"); ok {
		for _, c := range w.Cloth {
			if c == slug {
				rw.Header().Set("X-Weaver", w.Name)
				return next.ServeHTTP(rw, r)
			}
		}
		return errors.New("404")
	}
	return next.ServeHTTP(rw, r)
}

func init() { RegisterModule(Weaver{}) }

// ---- directive order, as the adapter applies it ----

var standardOrder = []string{"header", "redir", "encode", "respond", "reverse_proxy", "file_server"}

func sortDirectives(dirs []string, order []string) ([]string, error) {
	rank := map[string]int{}
	for i, d := range order {
		rank[d] = i
	}
	for _, d := range dirs {
		if _, ok := rank[d]; !ok {
			return nil, fmt.Errorf("directive '%s' is not an ordered HTTP handler, so it cannot be used here - try placing within a route block or using the order global option", d)
		}
	}
	out := append([]string(nil), dirs...)
	sort.SliceStable(out, func(i, j int) bool { return rank[out[i]] < rank[out[j]] })
	return out, nil
}

// orderBefore applies the global option `order <dir> before <std>`.
func orderBefore(order []string, dir, std string) []string {
	var out []string
	for _, d := range order {
		if d == std {
			out = append(out, dir)
		}
		out = append(out, d)
	}
	return out
}

func main() {
	var ids []string
	for id := range registry {
		ids = append(ids, string(id))
	}
	sort.Strings(ids)
	fmt.Println(strings.Join(ids, " "))

	w := registry["http.handlers.bonwire_weaver"].New().(*Weaver)
	err := w.UnmarshalCaddyfile(NewDispenser(tokenize("bonwire_weaver Kwaku {\n\tcloth adweneasa oyokoman\n}")))
	fmt.Println("weaver:", w.Name, w.Cloth, err)

	bad := new(Weaver)
	fmt.Println("bare word:", bad.UnmarshalCaddyfile(NewDispenser(tokenize("bonwire_weaver"))))

	site := []string{"file_server", "bonwire_weaver", "header"}
	_, err = sortDirectives(site, standardOrder)
	fmt.Println("no order:", err)
	sorted, _ := sortDirectives(site, orderBefore(standardOrder, "bonwire_weaver", "respond"))
	fmt.Println("order bonwire_weaver before respond:", strings.Join(sorted, " "))

	shop := HandlerFunc(func(rw http.ResponseWriter, r *http.Request) error {
		fmt.Fprint(rw, "cloth")
		return nil
	})
	for _, p := range []string{"/cloth/adweneasa", "/cloth/kete"} {
		rec := httptest.NewRecorder()
		err := w.ServeHTTP(rec, httptest.NewRequest("GET", "https://bonwire.example"+p, nil), shop)
		fmt.Printf("GET %s -> body=%q X-Weaver=%q err=%v\n", p, rec.Body.String(), rec.Header().Get("X-Weaver"), err)
	}
}
```

The mini court's error message is word for word the real one; the mini dispenser's `ArgErr` is simpler than Caddy's, which writes a fuller sentence with the file and line. Everything else is the same shape: a title in a registry, a parser that reads tokens through a dispenser, a handler that does one thing and passes the petition on, and an adapter that refuses to guess precedence.

Pause on how little the core of Caddy had to know about Efua's idea. Nobody at Caddy will ever hear of Bonwire, of Kwaku, of adweneasa cloth. Yet a dozen lines of `init` and four small methods let her office take its place in the court beside `reverse_proxy` and `file_server`, loaded by the same machinery, provisioned by the same lifecycle, ordered by the same law. This is what the masters meant when they praised small interfaces: not that small things are pretty, but that they leave room. A court whose offices are defined by what they must do, and not by who may hold them, can welcome offices its founders never imagined. That is how a court outlives its founders.

### Letter 49: On Rebuilding Caddy and the Plain Specification

Dear Reader,

The Preface made you a promise: that by the end you would understand Caddy so well you could rebuild it, in your head and in any language. Forty-eight letters have laid the stones one at a time. This letter sets them together into a single plan, written so that it does not depend on Go, on Caddy's source, or on me. It is the specification a team in Accra could hand to a programmer in Nairobi who has never seen Caddy, and get back a gate that behaves like it.

Kernighan and Pike taught that a specification is the shortest description from which a correct program follows. So this letter is mostly lists. Each item is a rule a rebuilder must keep, with the letter that explained why. Then it says how the plan maps onto Rust, C and Python. Then it shows the final Bonwire Caddyfile, everything the cooperative's gate now does, in one file. And the exercise is the whole court in miniature: a JSON configuration loaded into modules, routes compiled into a chain, a proxy to a real backend, and a reload that replaces the law without stopping the durbar.

**Part 1. The data model (Laws I and VII).**

1. The configuration is one JSON document. Its top level has four keys: `admin`, `logging`, `storage`, `apps`. `apps` is a map from app name to that app's configuration (`http`, `tls`, `pki`, `events`, or any registered app). (Letter 6.)
2. Decoding is strict: an unknown field is an error, never ignored. Before decoding, remove every `"@id"` field and remember the path where each was found, for the admin API. (Letters 6, 16.)
3. Durations in configuration accept Go duration syntax plus `d` for days; a bare integer means nanoseconds. (Letter 6.)
4. Every other format (the Caddyfile, YAML, nginx syntax) is an *adapter*: a pure function from bytes to that JSON, plus warnings. Adapters never configure anything themselves. (Letters 6, 30.)
5. All durable state (certificates, keys, ACME accounts, the internal CA, locks) lives in a storage module, by default a directory; nothing durable lives only in memory. Any two instances sharing storage must coordinate through its locks. (Letters 36, 47.)

**Part 2. The module system (Law II).**

6. A module has a full ID, `namespace.name`, in snake_case; the namespace is everything before the last dot. Apps have an empty namespace. (Letter 7.)
7. A registry maps IDs to constructors. Registration happens before any configuration loads, and a duplicate ID is a fatal programming error. (Letter 7.)
8. A namespace defines the interface its modules must implement: `http.handlers` → middleware handler; `http.matchers` → request matcher; and so on. (Letter 48.)
9. A field that holds a module names it either by map key (a map of name → raw JSON) or by an *inline key* inside the object (`"handler": "file_server"`). The loader looks up `namespace.name`, constructs, strictly decodes the rest of the object, and runs the lifecycle. (Letter 8.)
10. Lifecycle: construct (no side effects) → decode → provision (may load child modules, open resources) → validate → use → clean up. If provision or validate fails, clean up what was built. Optional steps are discovered by checking which interfaces the instance implements. (Letter 9.)

**Part 3. Load and reload (Law III).**

11. Every configuration load gets a fresh context. Modules register cleanups on it; cancelling it runs them, in reverse. (Letter 11.)
12. To load: decode; open logs; load storage; load and provision every app; then start every app. Apps may load other apps through the context, on demand. Do not depend on a fixed start order. (Letters 10, 12.)
13. If any app fails to start, stop those already started, cancel the new context, and return the error. The old configuration has not been touched and keeps serving. (Letter 12.)
14. Only when every new app has started: make the new configuration current, then stop the old apps and cancel the old context. (Letter 12.)
15. Listeners survive reloads: share sockets through a reference-counted pool keyed by address, so the new configuration binds what the old still holds, and the socket closes only when the last user lets go. (Letter 12.)
16. A configuration byte-identical to the current one is not reloaded unless forced. After a successful load, save the JSON (mode 0600) so it can be resumed. (Letters 12, 17.)

**Part 4. The admin endpoint (Law IV).**

17. Listen on `localhost:2019` by default. Refuse requests whose `Host` is not an allowed origin (403), and refuse a mismatching `Origin` header, to defeat DNS rebinding. (Letter 14.)
18. `POST /load` replaces the whole configuration, choosing an adapter from `Content-Type`, and answers only after the reload has succeeded or failed. `POST /stop` exits. `POST /adapt` adapts without loading. (Letter 14.)
19. `/config/<path>` reads and edits the tree: GET reads; POST appends to arrays and creates-or-replaces objects; PUT inserts into arrays and strictly creates; PATCH strictly replaces; DELETE removes. Every change is a full load of the changed tree. `/id/<id>/...` is `/config/` at the object that carried that `@id`. Concurrency: `ETag` on reads, `If-Match` on writes, 412 on mismatch. (Letters 15, 16.)

**Part 5. The HTTP app (Laws V and VI).**

20. The app has named servers; each listens on network addresses of the form `network/host:port`, with port ranges and unix sockets allowed. (Letter 18.)
21. A server has an ordered list of routes. A route has matcher sets, a handler list, an optional group and a terminal flag. (Letter 19.)
22. Matching: within a matcher set, every matcher must match (AND); across the sets, any one may (OR); a route with no sets matches everything. Within one matcher, several values are OR'ed. (Letter 21.)
23. For each request, walk the routes in order; for each matching route, append its handlers to one list; within a group, only the first matching route counts; stop after a matching terminal route. (Letters 19, 23.)
24. Build the chain backwards from an empty final handler, each handler receiving the next. A handler does its one job and calls next, or answers and does not. A request that reaches the empty handler gets 200 with an empty body. (Letters 19, 20.)
25. Handlers return errors. An error with a status triggers the server's error routes (`handle_errors`), which run as a second, separate chain. An upstream's error *response* is not an error. (Letter 26.)
26. Path matching is exact and case-insensitive after cleaning the path; `*` is a glob, most often a suffix (`/api/*`), and `/foo/*` does not match `/foo`. Host matching compares lowercase names, and `*` in a host stands for one label. (Letter 21.)
27. A per-request replacer resolves `{a.b.c}` placeholders from request data, variables and global sources (`env`, `system`, `time`). `\{` escapes a brace. Unknown placeholders are left alone or emptied according to the caller's choice. There are no runtime defaults. (Letter 22.)
28. Hardening defaults: a 16 KiB request-header limit (431 beyond it); header names with underscores or dots dropped unless expected; idle and header timeouts set; protocols h1, h2 and h3. (Letter 18.)

**Part 6. The Caddyfile (Law I's servant).**

29. Lexer: tokens are separated by whitespace; `"..."` quotes with `\"` escapes; backticks quote raw; heredocs `<<MARKER` end at a line holding the marker, whose indentation is stripped from every line; `#` starts a comment at line start or after whitespace; each token records file and line. `{$VAR}` and `{$VAR:default}` are substituted before lexing. (Letters 27, 28.)
30. Structure: an optional global options block first; then site blocks, each a list of addresses and a block of directives; snippets `(name)` used by `import name args...`, with `{args[N]}` substituted; named matchers `@name` defined inside the site that uses them. (Letters 28, 31.)
31. Dispenser: a cursor over tokens with `Next`, `NextArg` (same line only), `NextBlock`, `Val`, and error helpers carrying file and line. Each directive's parser consumes only its own tokens. (Letter 29.)
32. Adapter: parse addresses; group sites into servers by listen port (named `srv0`, `srv1`, …); give each site a route matched on its hosts, marked terminal, whose handler is a subroute of the site's directives; sort the directives by the published order, with the documented exceptions; refuse any handler directive that has no order and is not inside a `route`. Expand Caddyfile-only shorthand placeholders (`{path}`, `{host}` …) into full ones. (Letters 22, 23, 30, 48.)

**Part 7. Certificates (Laws IV and VII).**

33. Automatic HTTPS: collect every host name the HTTP routes serve (site addresses, top-level host matchers). Skip it if disabled, if there are no names, if a server listens only on the HTTP port, or if certificates were loaded manually for those names. Names that qualify publicly get a public CA; localhost, `.local`, `.internal`, IPs and the like get the internal CA. Add a 308 redirect from HTTP to HTTPS. Never override explicit configuration. (Letter 32.)
34. Issuers: Let's Encrypt by default; ZeroSSL's ACME as a second issuer only when an email is configured. On failure: retry, switch challenge, try the next issuer, back off up to a day between tries for up to 30 days. Certificate management runs in the background and never blocks start-up. (Letters 32, 33.)
35. ACME: account by JWS-signed requests with nonces; order; authorizations; challenges (HTTP-01 on 80, TLS-ALPN-01 on 443, DNS-01 through a provider module), each proven with the key authorization `token.thumbprint`; finalize with a CSR; download. (Letters 33, 34.)
36. Renewal: check every 10 minutes; renew when one-third of the lifetime remains, or at the ACME server's ARI-suggested time; always renew in the last fiftieth. (Letter 35.)
37. Storage layout: `certificates/<issuer-key>/<name>/<name>.crt|.key|.json`, `acme/<issuer-key>/users/<email>/...`, `locks/<name>.lock`, `pki/authorities/<id>/...`; names made safe by a fixed rule. Locks are refreshed every 5 seconds and stale after 10. (Letters 36, 47.)
38. Handshake: choose the certificate from the ClientHello's server name: exact, then wildcard candidates, then defaults (Letter 38). On-demand issuance only with a permission oracle; refuse to load without one (Letter 39).
39. Internal CA: a root (about ten years), an intermediate (7 days), leaves (12 hours), renewed automatically; the root installed into trust stores on request. (Letter 37.)

**Part 8. The reverse proxy (Part VII).**

40. Prepare: copy the request; strip hop-by-hop headers and those named in `Connection`; restore `Connection: Upgrade` and `Upgrade` for upgrades; set `X-Forwarded-For/-Proto/-Host` from what was observed, trusting prior values only from trusted proxies; add `Via`; pass `Host` for plain upstreams, rewrite it for TLS upstreams. (Letters 40, 44.)
41. Select: get the upstream list (static, or from a dynamic source with a refresh interval); choose one available upstream by policy; none available → 503. (Letters 41, 45.)
42. Health: active probes at an interval with pass and fail thresholds; passive counting of real failures, each forgotten after `fail_duration`; ill while failures ≥ `max_fails`. (Letter 42.)
43. Retry: only when configured; dial failures and "none available" always retryable; other failures only for GET unless a retry matcher says otherwise; stop when the duration or count is exhausted; wait the interval between tries. (Letter 43.)
44. Respond: strip hop-by-hop headers from the response; apply response header operations; stream the body, flushing immediately for streaming responses; for 101, tunnel both connections and close them, after an optional delay, when their configuration is unloaded. (Letters 40, 44.)
45. Log each request as one structured record after it completes, through filters, to a rolling writer. (Letter 46.)

Forty-five rules. Keep them and you have Caddy's behaviour; keep them in small modules behind small interfaces and you have Caddy's design.

**In Rust.** The JSON is `serde_json::Value` for the raw tree and `serde` structs with `#[serde(deny_unknown_fields)]` for strict decoding. A module is a trait object: `trait Module { fn id(&self) -> &'static str; }` plus per-namespace traits like `trait MiddlewareHandler: Send + Sync { fn serve(&self, req: Request, next: &dyn Handler) -> Result<Response, HandlerError>; }`, and the registry is a `HashMap<&'static str, fn() -> Box<dyn Any>>` filled in `main` or through a crate that collects registrations at link time. The current configuration lives behind an atomic pointer to an `Arc<Config>` (the `arc-swap` crate is the usual choice), so a reload is one store and in-flight requests keep their old `Arc` until they finish, which gives you Law III for free. Serve HTTP with hyper on tokio; choose certificates with rustls's `ResolvesServerCert`; the internal CA with `rcgen`. Rust's ownership makes the cleanup rules of Part 3 natural: dropping the old configuration's last `Arc` runs its destructors.

**In C.** A module is a struct of function pointers (a hand-written vtable: `provision`, `validate`, `cleanup`, `serve`) plus a `void *` to its own state, and the registry is a static table of `{id, constructor}` pairs, or one filled by `__attribute__((constructor))` functions, which is exactly how Go's `init` behaves. Parse JSON with a small library (cJSON, jansson) and reject unknown keys yourself. Keep the configuration in a reference-counted struct; each connection takes a reference when it starts and releases it when done; a reload builds the new struct completely, swaps a pointer atomically, and releases the old one. Serve with an event loop (epoll, kqueue, or libuv), and choose certificates in OpenSSL's servername callback. C will make you write the cleanup ladder of Letter 11 by hand, with `goto` labels in reverse order, which is the honest way to see it.

**In Python.** A module is a class; the namespace interface is an abstract base class; registration is a decorator, `@register("http.handlers.static_response")`, that stores the class in a dictionary at import time, and importing a plugin package registers its modules, as Go's blank import does. Strict decoding is a dataclass built from the dictionary with a check that no keys remain. Serve with `asyncio`; a handler is an `async def serve(self, request, next)`; the chain is built backwards from a final coroutine that returns an empty 200. Reload by building the new route table and rebinding one module-level name; assignment of a reference is atomic, and requests in flight keep the table they started with. `ssl.SSLContext.sni_callback` is the handshake hook. Python will be slower than Go by a wide margin, and it will be the clearest of the three to read, which makes it the best language in which to rebuild Caddy *first*.

**The final Bonwire Caddyfile.** Here is everything the cooperative's gate does, grown from the canonical file of Letter 5. It passes `caddy fmt` and `caddy adapt` on Caddy 2.11.9:

```caddyfile
{
	email efua@bonwire.example
	on_demand_tls {
		ask http://localhost:9001/domains/allowed
	}
	metrics
}

(griot) {
	log {
		output file /var/log/caddy/{args[0]}.log {
			roll_size 100MiB
			roll_keep 10
		}
		format json
	}
}

bonwire.example {
	import griot shop
	root * /srv/bonwire/site
	file_server
	encode zstd gzip
}

www.bonwire.example {
	redir https://bonwire.example{uri} permanent
}

api.bonwire.example {
	import griot api
	reverse_proxy localhost:9001 localhost:9002 {
		lb_policy round_robin
		lb_try_duration 5s
		lb_try_interval 250ms
		health_uri /healthz
		health_interval 10s
		health_timeout 2s
		fail_duration 30s
		max_fails 3
	}
}

relay.bonwire.example {
	import griot relay
	reverse_proxy localhost:7447 {
		flush_interval -1
		stream_timeout 24h
		stream_close_delay 5m
	}
}

ledger.dwa.internal {
	tls internal
	@outside not remote_ip private_ranges
	respond @outside 403
	root * /srv/bonwire/ledger
	file_server
}

https:// {
	import griot weavers
	tls {
		on_demand
	}
	reverse_proxy localhost:9001 localhost:9002 {
		lb_policy round_robin
		health_uri /healthz
	}
}
```

Read it as a map of the book. The global block holds the identity the CAs know the cooperative by (Letter 32), the household's answer to strangers (Letter 39) and the switch for metrics (Letter 46). The snippet `(griot)` is the record, written once and imported per site with the site's name as `{args[0]}` (Letters 28, 46). The shop is a storeroom with compression (Letters 24, 26). `www` redirects permanently, with 301, because `permanent` says so (Letter 25). The API is two elders, chosen in turn, checked actively and passively, retried for five seconds (Letters 41 to 43). The relay holds its lines open and closes them gently (Letter 44). The ledger carries the household's own seal and refuses anyone outside the private ranges (Letter 37). And the catch-all admits weavers' domains by the household's word (Letter 39). When adapted, the TLS app has three automation policies: one for the four public names with both ACME issuers, one for `ledger.dwa.internal` with the internal issuer, and one, with no subjects and `on_demand` set, for every stranger the ask endpoint approves, and the Caddyfile's `ask` has become a `permission` module of type `http`. Sites are grouped into one server, `srv0`, listening on `:443`, with the host-matched routes before the catch-all.

**Before it validates.** The `(griot)` snippet writes to `/var/log/caddy`, and that directory must exist, writable by the user Caddy runs as, before this file will validate or load. Caddy tries to create it itself (with mode 0700), but under the packaged service Caddy runs as the user `caddy`, only root may create directories in `/var/log`, and the attempt ends in `mkdir /var/log/caddy: permission denied`. So create it once, owned by `caddy`, and then validate as `caddy`, with `-H` so that it sees the service's home and therefore the service's granary:

```bash
sudo install -d -o caddy -g caddy -m 0750 /var/log/caddy
sudo -u caddy -H caddy validate --config /etc/caddy/Caddyfile
```

The second line should print `Valid configuration`. Validate as `caddy` and not as yourself or as root, because `caddy validate` does more than adapt: it provisions every module, and provisioning a file log opens the file, creating `shop.log`, `api.log`, `relay.log` and `weavers.log`, mode 0600, for whoever ran the command. Run it as yourself and it fails with `permission denied`. Run it with plain `sudo` and it passes, leaving four files owned by root that the service cannot open at its next reload; should that happen, `sudo chown caddy:caddy /var/log/caddy/*.log` repairs it. On a laptop, point the snippet at a directory of your own while you experiment. Here is the difference between adapting and provisioning, in one error: `caddy adapt` only translates, so it passes anywhere, while `caddy validate` and `caddy run` build the real offices, and a real office needs a real room.

**The court.** When a court's elders grow old, the wise ones do not only judge; they teach the young the *reasons* for the court's ways, so that if every elder died in one season the court could be rebuilt from what the young remember. A palace can burn and be rebuilt on the same plan, and it is the same palace, because the plan, not the timber, is the palace. The okyeame's art likewise is not in any one staff, which can be re-carved, or any one linguist, who can be replaced mid-durbar; it is in the rules of the office: speak for one voice to many, carry the substance whole, show the authority before speaking, keep the record, defer to the household on strangers. Hand those rules to a new generation, in a new town, with new timber, and you have the same court. The structure is the same in both places: *a system is its specification; the code, like the timber, is one realization of it, and can be made again.*

**The practitioner's secret:** before you rebuild Caddy, rebuild one path through it end to end, badly. Thompson's advice, "When in doubt, use brute force", applies here exactly: a linear scan of routes, a map for the registry, a mutex around the config pointer, no TLS at all. Get a JSON document to load, a request to match, a chain to run, a backend to answer and a reload to swap, all in one file. Only then make each piece real. People who start with the TLS automation or the Caddyfile lexer build beautiful parts that never meet. The exercise below is that first, brute-force path.

**To rebuild it in any language:** keep the forty-five rules above; and above all keep the three that hold the others up. The JSON configuration is the only truth. Everything is a module behind a small interface, found by name. A new configuration is built completely before it replaces the old, and replaces it in one atomic step.

**Your turn.** Here is the whole court in one file. The registry holds two matchers (`host`, `path`) and two handlers (`static_response`, `reverse_proxy`), using the mini types from the start of the book exactly. `provision` decodes a JSON configuration shaped like Caddy's, loads every matcher and handler by namespace and inline key, strictly, and provisions them; the admin handler's `/load` swaps the routes in only after provisioning succeeds. The gate serves real requests through the chain, and the reverse proxy reaches a real `httptest` backend. Two pieces are missing, the two at the heart of Part IV: `MatcherSets.Match` (AND within a set, OR across sets, empty matches all) and `compile` (walk the routes, gather handlers of matching routes, stop after a terminal one, build the chain backwards from an empty handler). Write them, and watch a bad configuration and a misspelled one be refused while the old law keeps serving, and then a good new one take over.

```go-exercise
//! task: Complete the mini Caddy. Write (sets MatcherSets) Match: true if there are no sets; otherwise true if any set has every matcher matching. Write compile: for each route whose MatcherSets match, append its Handlers; break after a matching Terminal route; then build the chain backwards, starting from a HandlerFunc that does nothing, each MiddlewareHandler wrapped so it receives the next. The program loads v1 through POST /load, serves three requests (the last matches no route, so it gets an empty 200), refuses a config with no upstreams and one with a misspelled field (the old routes keep serving), then loads v2, which closes the API.
//! expect: POST /load -> 200
//! expect: GET http://bonwire.example/ -> 200 Akwaaba to Bonwire
//! expect: GET http://api.bonwire.example/orders/ord-0042 -> 200 {"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400} via api.bonwire.example
//! expect: GET http://api.bonwire.example/healthz -> 200
//! expect: POST /load -> 400 {"error":"http.handlers.reverse_proxy: no upstreams"}
//! expect: POST /load -> 400 {"error":"http.handlers.static_response: json: unknown field \"bodi\""}
//! expect: GET http://api.bonwire.example/orders/ord-0042 -> 200 {"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400} via api.bonwire.example
//! expect: POST /load -> 200
//! expect: GET http://api.bonwire.example/orders/ord-0042 -> 503 the court is in recess
//! hint: Build the chain from the last handler to the first, copying mh and n into new variables inside the loop so each closure keeps its own.
package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"sync/atomic"
)

// ---- the data model (Law I) and the module system (Law II) ----

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}

type RequestMatcher interface{ Match(*http.Request) bool }
type MatcherSet []RequestMatcher
type MatcherSets []MatcherSet

type Route struct {
	MatcherSets MatcherSets
	Handlers    []MiddlewareHandler
	Terminal    bool
}

type Provisioner interface{ Provision() error }

var registry = map[ModuleID]ModuleInfo{}

func RegisterModule(m Module) { registry[m.CaddyModule().ID] = m.CaddyModule() }

// strict decodes JSON and refuses unknown fields, as Caddy does.
func strict(raw []byte, v any) error {
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.DisallowUnknownFields()
	return dec.Decode(v)
}

// load finds the module by namespace+name, decodes it strictly, provisions it.
func load(namespace, name string, raw []byte) (Module, error) {
	info, ok := registry[ModuleID(namespace+"."+name)]
	if !ok {
		return nil, fmt.Errorf("unknown module: %s.%s", namespace, name)
	}
	m := info.New()
	if err := strict(raw, m); err != nil {
		return nil, fmt.Errorf("%s: %v", info.ID, err)
	}
	if p, ok := m.(Provisioner); ok {
		if err := p.Provision(); err != nil {
			return nil, fmt.Errorf("%s: %v", info.ID, err)
		}
	}
	return m, nil
}

// ---- modules: two matchers, two handlers ----

type MatchHost []string

func (MatchHost) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.matchers.host", func() Module { return new(MatchHost) }}
}
func (m MatchHost) Match(r *http.Request) bool {
	host := strings.ToLower(r.Host)
	if i := strings.LastIndex(host, ":"); i >= 0 {
		host = host[:i]
	}
	for _, h := range m {
		if strings.ToLower(h) == host {
			return true
		}
	}
	return false
}

type MatchPath []string

func (MatchPath) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.matchers.path", func() Module { return new(MatchPath) }}
}
func (m MatchPath) Match(r *http.Request) bool {
	p := strings.ToLower(r.URL.Path)
	for _, pat := range m {
		pat = strings.ToLower(pat)
		if strings.HasSuffix(pat, "*") && strings.HasPrefix(p, strings.TrimSuffix(pat, "*")) || p == pat {
			return true
		}
	}
	return false
}

type StaticResponse struct {
	StatusCode int    `json:"status_code"`
	Body       string `json:"body"`
}

func (StaticResponse) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.handlers.static_response", func() Module { return new(StaticResponse) }}
}
func (s *StaticResponse) ServeHTTP(w http.ResponseWriter, r *http.Request, _ Handler) error {
	code := s.StatusCode
	if code == 0 {
		code = 200
	}
	w.WriteHeader(code)
	io.WriteString(w, s.Body)
	return nil
}

type ReverseProxy struct {
	Upstreams []struct {
		Dial string `json:"dial"`
	} `json:"upstreams"`
	next int
}

func (ReverseProxy) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.handlers.reverse_proxy", func() Module { return new(ReverseProxy) }}
}
func (p *ReverseProxy) Provision() error {
	if len(p.Upstreams) == 0 {
		return errors.New("no upstreams")
	}
	return nil
}
func (p *ReverseProxy) ServeHTTP(w http.ResponseWriter, r *http.Request, _ Handler) error {
	up := p.Upstreams[p.next%len(p.Upstreams)].Dial // round_robin
	p.next++
	out, _ := http.NewRequest(r.Method, "http://"+up+r.URL.RequestURI(), r.Body)
	out.Host = r.Host
	out.Header.Set("X-Forwarded-Host", r.Host)
	resp, err := http.DefaultTransport.RoundTrip(out)
	if err != nil {
		w.WriteHeader(http.StatusBadGateway)
		return nil
	}
	defer resp.Body.Close()
	w.WriteHeader(resp.StatusCode)
	io.Copy(w, resp.Body)
	return nil
}

func init() {
	for _, m := range []Module{MatchHost{}, MatchPath{}, StaticResponse{}, ReverseProxy{}} {
		RegisterModule(m)
	}
}

// ---- load: decode, provision everything, then swap (Law III) ----

type rawConfig struct {
	Apps struct {
		HTTP struct {
			Servers map[string]struct {
				Routes []struct {
					Match    []map[string]json.RawMessage `json:"match"`
					Handle   []json.RawMessage            `json:"handle"`
					Terminal bool                         `json:"terminal"`
				} `json:"routes"`
			} `json:"servers"`
		} `json:"http"`
	} `json:"apps"`
}

var current atomic.Pointer[[]Route]

func provision(body []byte) ([]Route, error) {
	var cfg rawConfig
	if err := strict(body, &cfg); err != nil {
		return nil, err
	}
	var routes []Route
	for _, srv := range cfg.Apps.HTTP.Servers { // one server in this letter
		for _, rr := range srv.Routes {
			var rt Route
			rt.Terminal = rr.Terminal
			for _, set := range rr.Match {
				var ms MatcherSet
				for name, raw := range set {
					m, err := load("http.matchers", name, raw)
					if err != nil {
						return nil, err
					}
					ms = append(ms, m.(RequestMatcher))
				}
				rt.MatcherSets = append(rt.MatcherSets, ms)
			}
			for _, raw := range rr.Handle {
				var fields map[string]json.RawMessage
				json.Unmarshal(raw, &fields)
				var name string
				json.Unmarshal(fields["handler"], &name) // the inline key
				delete(fields, "handler")
				rest, _ := json.Marshal(fields)
				h, err := load("http.handlers", name, rest)
				if err != nil {
					return nil, err
				}
				rt.Handlers = append(rt.Handlers, h.(MiddlewareHandler))
			}
			routes = append(routes, rt)
		}
	}
	return routes, nil
}

// ---- serving: compile matching routes into one chain (Laws V and VI) ----

func (sets MatcherSets) Match(r *http.Request) bool {
	panic("not yet")
}

func compile(routes []Route, r *http.Request) Handler {
	panic("not yet")
}

var gate = http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
	compile(*current.Load(), r).ServeHTTP(w, r)
})

var admin = http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" || r.URL.Path != "/load" {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	body, _ := io.ReadAll(r.Body)
	routes, err := provision(body)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		fmt.Fprintf(w, `{"error":%q}`, err.Error())
		return
	}
	current.Store(&routes) // only now does the new linguist take the staff
})

func petition(target string) string {
	u, _ := url.Parse(target)
	rec := httptest.NewRecorder()
	r := httptest.NewRequest("GET", target, nil)
	r.Host = u.Host
	gate.ServeHTTP(rec, r)
	return fmt.Sprintf("GET %s -> %d %s", target, rec.Code, rec.Body.String())
}

func post(cfg string) string {
	rec := httptest.NewRecorder()
	admin.ServeHTTP(rec, httptest.NewRequest("POST", "http://localhost:2019/load", strings.NewReader(cfg)))
	return fmt.Sprintf("POST /load -> %d %s", rec.Code, rec.Body.String())
}

func main() {
	orders := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, `{"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400} via %s`, r.Header.Get("X-Forwarded-Host"))
	}))
	defer orders.Close()
	dial := strings.TrimPrefix(orders.URL, "http://")

	v1 := `{"apps":{"http":{"servers":{"srv0":{"routes":[
	 {"match":[{"host":["bonwire.example"]}],"handle":[{"handler":"static_response","body":"Akwaaba to Bonwire"}],"terminal":true},
	 {"match":[{"host":["api.bonwire.example"],"path":["/orders/*"]}],"handle":[{"handler":"reverse_proxy","upstreams":[{"dial":"` + dial + `"}]}],"terminal":true}
	]}}}}}`
	bad := strings.Replace(v1, `"upstreams":[{"dial":"`+dial+`"}]`, `"upstreams":[]`, 1)
	typo := strings.Replace(v1, `"body"`, `"bodi"`, 1)
	v2 := strings.Replace(v1, `{"handler":"reverse_proxy","upstreams":[{"dial":"`+dial+`"}]}`,
		`{"handler":"static_response","status_code":503,"body":"the court is in recess"}`, 1)

	fmt.Println(post(v1))
	fmt.Println(petition("http://bonwire.example/"))
	fmt.Println(petition("http://api.bonwire.example/orders/ord-0042"))
	fmt.Println(petition("http://api.bonwire.example/healthz"))
	fmt.Println(post(bad))
	fmt.Println(post(typo))
	fmt.Println(petition("http://api.bonwire.example/orders/ord-0042"))
	fmt.Println(post(v2))
	fmt.Println(petition("http://api.bonwire.example/orders/ord-0042"))
}
```

```go-solution
package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"sync/atomic"
)

// ---- the data model (Law I) and the module system (Law II) ----

type ModuleID string
type ModuleInfo struct {
	ID  ModuleID
	New func() Module
}
type Module interface{ CaddyModule() ModuleInfo }

type Handler interface {
	ServeHTTP(http.ResponseWriter, *http.Request) error
}
type HandlerFunc func(http.ResponseWriter, *http.Request) error

func (f HandlerFunc) ServeHTTP(w http.ResponseWriter, r *http.Request) error { return f(w, r) }

type MiddlewareHandler interface {
	ServeHTTP(http.ResponseWriter, *http.Request, Handler) error
}

type RequestMatcher interface{ Match(*http.Request) bool }
type MatcherSet []RequestMatcher
type MatcherSets []MatcherSet

type Route struct {
	MatcherSets MatcherSets
	Handlers    []MiddlewareHandler
	Terminal    bool
}

type Provisioner interface{ Provision() error }

var registry = map[ModuleID]ModuleInfo{}

func RegisterModule(m Module) { registry[m.CaddyModule().ID] = m.CaddyModule() }

// strict decodes JSON and refuses unknown fields, as Caddy does.
func strict(raw []byte, v any) error {
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.DisallowUnknownFields()
	return dec.Decode(v)
}

// load finds the module by namespace+name, decodes it strictly, provisions it.
func load(namespace, name string, raw []byte) (Module, error) {
	info, ok := registry[ModuleID(namespace+"."+name)]
	if !ok {
		return nil, fmt.Errorf("unknown module: %s.%s", namespace, name)
	}
	m := info.New()
	if err := strict(raw, m); err != nil {
		return nil, fmt.Errorf("%s: %v", info.ID, err)
	}
	if p, ok := m.(Provisioner); ok {
		if err := p.Provision(); err != nil {
			return nil, fmt.Errorf("%s: %v", info.ID, err)
		}
	}
	return m, nil
}

// ---- modules: two matchers, two handlers ----

type MatchHost []string

func (MatchHost) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.matchers.host", func() Module { return new(MatchHost) }}
}
func (m MatchHost) Match(r *http.Request) bool {
	host := strings.ToLower(r.Host)
	if i := strings.LastIndex(host, ":"); i >= 0 {
		host = host[:i]
	}
	for _, h := range m {
		if strings.ToLower(h) == host {
			return true
		}
	}
	return false
}

type MatchPath []string

func (MatchPath) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.matchers.path", func() Module { return new(MatchPath) }}
}
func (m MatchPath) Match(r *http.Request) bool {
	p := strings.ToLower(r.URL.Path)
	for _, pat := range m {
		pat = strings.ToLower(pat)
		if strings.HasSuffix(pat, "*") && strings.HasPrefix(p, strings.TrimSuffix(pat, "*")) || p == pat {
			return true
		}
	}
	return false
}

type StaticResponse struct {
	StatusCode int    `json:"status_code"`
	Body       string `json:"body"`
}

func (StaticResponse) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.handlers.static_response", func() Module { return new(StaticResponse) }}
}
func (s *StaticResponse) ServeHTTP(w http.ResponseWriter, r *http.Request, _ Handler) error {
	code := s.StatusCode
	if code == 0 {
		code = 200
	}
	w.WriteHeader(code)
	io.WriteString(w, s.Body)
	return nil
}

type ReverseProxy struct {
	Upstreams []struct {
		Dial string `json:"dial"`
	} `json:"upstreams"`
	next int
}

func (ReverseProxy) CaddyModule() ModuleInfo {
	return ModuleInfo{"http.handlers.reverse_proxy", func() Module { return new(ReverseProxy) }}
}
func (p *ReverseProxy) Provision() error {
	if len(p.Upstreams) == 0 {
		return errors.New("no upstreams")
	}
	return nil
}
func (p *ReverseProxy) ServeHTTP(w http.ResponseWriter, r *http.Request, _ Handler) error {
	up := p.Upstreams[p.next%len(p.Upstreams)].Dial // round_robin
	p.next++
	out, _ := http.NewRequest(r.Method, "http://"+up+r.URL.RequestURI(), r.Body)
	out.Host = r.Host
	out.Header.Set("X-Forwarded-Host", r.Host)
	resp, err := http.DefaultTransport.RoundTrip(out)
	if err != nil {
		w.WriteHeader(http.StatusBadGateway)
		return nil
	}
	defer resp.Body.Close()
	w.WriteHeader(resp.StatusCode)
	io.Copy(w, resp.Body)
	return nil
}

func init() {
	for _, m := range []Module{MatchHost{}, MatchPath{}, StaticResponse{}, ReverseProxy{}} {
		RegisterModule(m)
	}
}

// ---- load: decode, provision everything, then swap (Law III) ----

type rawConfig struct {
	Apps struct {
		HTTP struct {
			Servers map[string]struct {
				Routes []struct {
					Match    []map[string]json.RawMessage `json:"match"`
					Handle   []json.RawMessage            `json:"handle"`
					Terminal bool                         `json:"terminal"`
				} `json:"routes"`
			} `json:"servers"`
		} `json:"http"`
	} `json:"apps"`
}

var current atomic.Pointer[[]Route]

func provision(body []byte) ([]Route, error) {
	var cfg rawConfig
	if err := strict(body, &cfg); err != nil {
		return nil, err
	}
	var routes []Route
	for _, srv := range cfg.Apps.HTTP.Servers { // one server in this letter
		for _, rr := range srv.Routes {
			var rt Route
			rt.Terminal = rr.Terminal
			for _, set := range rr.Match {
				var ms MatcherSet
				for name, raw := range set {
					m, err := load("http.matchers", name, raw)
					if err != nil {
						return nil, err
					}
					ms = append(ms, m.(RequestMatcher))
				}
				rt.MatcherSets = append(rt.MatcherSets, ms)
			}
			for _, raw := range rr.Handle {
				var fields map[string]json.RawMessage
				json.Unmarshal(raw, &fields)
				var name string
				json.Unmarshal(fields["handler"], &name) // the inline key
				delete(fields, "handler")
				rest, _ := json.Marshal(fields)
				h, err := load("http.handlers", name, rest)
				if err != nil {
					return nil, err
				}
				rt.Handlers = append(rt.Handlers, h.(MiddlewareHandler))
			}
			routes = append(routes, rt)
		}
	}
	return routes, nil
}

// ---- serving: compile matching routes into one chain (Laws V and VI) ----

func (sets MatcherSets) Match(r *http.Request) bool {
	if len(sets) == 0 {
		return true
	}
	for _, set := range sets {
		ok := true
		for _, m := range set {
			if !m.Match(r) {
				ok = false
				break
			}
		}
		if ok {
			return true
		}
	}
	return false
}

func compile(routes []Route, r *http.Request) Handler {
	var hs []MiddlewareHandler
	for _, rt := range routes {
		if !rt.MatcherSets.Match(r) {
			continue
		}
		hs = append(hs, rt.Handlers...)
		if rt.Terminal {
			break
		}
	}
	var next Handler = HandlerFunc(func(http.ResponseWriter, *http.Request) error { return nil })
	for i := len(hs) - 1; i >= 0; i-- {
		mh, n := hs[i], next
		next = HandlerFunc(func(w http.ResponseWriter, r *http.Request) error { return mh.ServeHTTP(w, r, n) })
	}
	return next
}

var gate = http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
	compile(*current.Load(), r).ServeHTTP(w, r)
})

var admin = http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" || r.URL.Path != "/load" {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	body, _ := io.ReadAll(r.Body)
	routes, err := provision(body)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		fmt.Fprintf(w, `{"error":%q}`, err.Error())
		return
	}
	current.Store(&routes) // only now does the new linguist take the staff
})

func petition(target string) string {
	u, _ := url.Parse(target)
	rec := httptest.NewRecorder()
	r := httptest.NewRequest("GET", target, nil)
	r.Host = u.Host
	gate.ServeHTTP(rec, r)
	return fmt.Sprintf("GET %s -> %d %s", target, rec.Code, rec.Body.String())
}

func post(cfg string) string {
	rec := httptest.NewRecorder()
	admin.ServeHTTP(rec, httptest.NewRequest("POST", "http://localhost:2019/load", strings.NewReader(cfg)))
	return fmt.Sprintf("POST /load -> %d %s", rec.Code, rec.Body.String())
}

func main() {
	orders := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, `{"id":"ord-0042","cloth":"adweneasa","weaver":"Kwaku","cedis":2400} via %s`, r.Header.Get("X-Forwarded-Host"))
	}))
	defer orders.Close()
	dial := strings.TrimPrefix(orders.URL, "http://")

	v1 := `{"apps":{"http":{"servers":{"srv0":{"routes":[
	 {"match":[{"host":["bonwire.example"]}],"handle":[{"handler":"static_response","body":"Akwaaba to Bonwire"}],"terminal":true},
	 {"match":[{"host":["api.bonwire.example"],"path":["/orders/*"]}],"handle":[{"handler":"reverse_proxy","upstreams":[{"dial":"` + dial + `"}]}],"terminal":true}
	]}}}}}`
	bad := strings.Replace(v1, `"upstreams":[{"dial":"`+dial+`"}]`, `"upstreams":[]`, 1)
	typo := strings.Replace(v1, `"body"`, `"bodi"`, 1)
	v2 := strings.Replace(v1, `{"handler":"reverse_proxy","upstreams":[{"dial":"`+dial+`"}]}`,
		`{"handler":"static_response","status_code":503,"body":"the court is in recess"}`, 1)

	fmt.Println(post(v1))
	fmt.Println(petition("http://bonwire.example/"))
	fmt.Println(petition("http://api.bonwire.example/orders/ord-0042"))
	fmt.Println(petition("http://api.bonwire.example/healthz"))
	fmt.Println(post(bad))
	fmt.Println(post(typo))
	fmt.Println(petition("http://api.bonwire.example/orders/ord-0042"))
	fmt.Println(post(v2))
	fmt.Println(petition("http://api.bonwire.example/orders/ord-0042"))
}
```

Count what that one file contains: a registry, strict decoding with inline keys, provisioning that can refuse, an admin endpoint whose `/load` is all-or-nothing, matcher sets with AND and OR, routes with terminal flags, a chain of hands built backwards, a static responder, a round-robin reverse proxy with forwarded headers, and a reload that never drops the old law until the new one is whole. It is about three hundred and thirty lines. Real Caddy is many thousands, because it does all of this concurrently, securely, quickly and for every case; but its *shape* is the shape you have now written yourself.

When Euler wrote his letters to a German princess, he did not hope she would compute planetary orbits; he hoped she would see why they must be as they are, so that nothing in the heavens would seem arbitrary to her again. That has been my hope for you with this gate. A web server that obtains its own certificates, reloads without a dropped request and relays the world to a court it hides is not magic, and it is not even very complicated. It is a few laws, kept faithfully, by many small offices that each do one thing. You know the laws now. You could raise the gate again from nothing, in any town, in any tongue, and it would be the same gate.

## Epilogue: On the Gate and the Open Road

Dear Reader,

We began at a gate, and we end at one. In the first letter a program accepted a connection, read a line, and answered; in the last, you built a court in miniature that loads its law from JSON, refuses bad law without dropping good, and relays a petition to a chief it hides. Between them stood forty-seven letters, and every one of them, if you look back, was an argument for one of seven laws. Let me set them down once more, now that you have seen each one at work.

**I. Configuration is data.** JSON is the truth; the Caddyfile and every other format adapt to it. You saw it when `caddy adapt` turned a short Caddyfile into a tree of routes, when a shorthand like `{path}` worked in the Caddyfile and failed in JSON, when the word `ask` became a `permission` module. A system whose configuration is data can be inspected, diffed, generated, stored and replayed. A system whose configuration is a program can only be run.

**II. Small interfaces, many modules.** "The bigger the interface, the weaker the abstraction." A selection policy is one method; a handler is one method; a matcher is one method. Because of that, twelve policies, dozens of handlers and the `bonwire_weaver` office could all take their places in the court without the core knowing any of their names.

**III. Load whole or not at all.** Provision the new configuration completely, then retire the old; a failure leaves the old one serving. You watched it refuse a reverse proxy with no upstreams and a field spelled `bodi`, while the cooperative's orders kept flowing. It is the law that lets a person change a running system without fear, which is the only way systems are ever improved.

**IV. Safe by default.** HTTPS without being asked; the admin door only on localhost; on-demand certificates refused until the household can be asked; header names that could deceive dropped at the gate. The safest setting is the one nobody has to remember.

**V. Order is explicit.** Routes run in the order written; directives sort by a published list; a plugin's directive with no place in that list is stopped at the edge of the procession and asked where it stands. Nothing about the order of the court is left to guessing, because a guess that is right today is a bug tomorrow.

**VI. A request is a chain of hands.** Each handler does one job and passes to the next: match, rewrite, compress, relay, answer. The request flows down the chain and the response flows up it. Composition, not cleverness, is what makes the whole.

**VII. Keep state in storage, not in the process.** Certificates, locks, accounts and the last configuration live on disk, so any instance, or the same instance after a restart, can pick up the work. A process is a moment; storage is the compound's memory.

Seven laws. You could write them on a card. And yet from them follows nearly everything a web server must do to stand at the edge of the internet, alone, for years, keeping its own keys.

Now let me return once more to Manhyia. The okyeame stands at the gate with the akyeamepoma in his hand, its gold-leafed finial carved with a proverb. He is not the chief, and he is not a servant. He is the counsellor through whom the court speaks to the world and the world to the court: one voice at the gate, many people behind it. He shows his staff before he speaks, so that no one need take his word on trust; he chooses the staff by the name of the court the petitioner seeks; he asks the household before he admits a stranger; he carries each petition in whole, leaves the asides at the gate, and testifies only to what he saw; he chooses which elder hears a matter, notices when an elder falls ill, and forgives when the elder recovers; he knows which errands may be run twice; he holds a door open for a long conversation and closes it gently when the court changes its linguist; and behind him the griot keeps the record. When his turn ends, a new okyeame takes the staff mid-durbar, and the court does not stop. Every one of those sentences is a letter of this book, and every one of them was true of a good okyeame long before anybody wrote a line of Go.

That is the deepest thing I hoped to show you. The structure of a web server was not invented in 2014 at Brigham Young University, nor in 1991 at CERN. It was discovered there, in new material. People who had to stand between a court and a crowd worked out its principles centuries earlier, because the problem is the same problem: how one trusted voice can speak for many to many, without lying, without being overwhelmed, and without ever closing the gate. Matt Holt and the Caddy authors wrote those principles in a language machines can keep. You now hold them in a language you can keep.

So here is the open road. You can run Caddy in production tomorrow, on a machine in Kumasi or Kisumu or Kano, for a cooperative or a clinic or a school, and you will know what every line of its Caddyfile means and what it becomes in JSON. When it surprises you, you will know where to look: the adapted JSON, the admin endpoint, the access log, the source file named in the letter. And if you ever need a gate that Caddy is not, you can build one, in Rust or C or Python or a language not yet invented, from forty-five rules and seven laws, starting, as Thompson would, with brute force and a single path, and growing it one small office at a time.

The Eban, the fence, is the symbol of this book: the compound wall that protects what is inside and has one gate in it. Adinkra teaches that the fence is not built to shut the world out. It is built so that the home inside can be a home, safe and orderly, and so that the gate, when it opens, opens with dignity. A web server is such a fence. Its whole purpose is that the small, precious thing behind it, fourteen weavers and their cloth, can meet the whole world and come to no harm.

Look once more at what has been made possible. A woman in Bonwire weaves adweneasa on a loom whose patterns are older than any nation on the map. A customer on the other side of the earth asks to see it, and between them, in less time than a heartbeat, a chain of signatures proves the cooperative's name, a handshake chooses the right staff, a relay carries the petition to a program that has never faced the world, and the answer returns, every byte accounted for, every step recorded. The mathematics that makes the signature unforgeable, the protocols that let two strangers agree, the patience that renews a certificate nobody remembers: none of it was made by us. We found it, the way the first weavers found that threads crossed at right angles hold. It was always there, waiting, orderly and generous, for anyone willing to learn its laws.

Walk out through the gate now. The road is open, and you know how gates are made.
