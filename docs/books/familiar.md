# Letters on the Familiar

### A Treatise on Working with Claude, from the First Question to the Trusted Partner

*In the manner of Euler's Letters to a German Princess*

---

## Preface

Dear Reader,

Nearly everyone I meet has spoken to Claude. They typed a question into a box, received a paragraph, and formed an opinion: impressive, or disappointing, or uncanny, or merely a faster way to look something up. Very few of them work with it. The difference between the two is the subject of this book, and it is not a difference of cleverness or of secret phrases. It is a difference of understanding. The person who works well with Claude knows what sort of thing it is, what it needs from them, how it fails, and how to check what it makes. Everything else follows from those four pieces of knowledge, the way a carpenter's whole craft follows from knowing what wood is and which way its grain runs.

I have called this book Letters on the Familiar for two reasons. The first is the old sense of the word: a familiar was a companion spirit, a helper bound to a person who knew how to call it and what it could do. The second is the plain sense: by the end you should find Claude as familiar as a colleague whose habits you know, whose strengths you lean on and whose weaknesses you have learned to cover. The series these letters open is called the Archmage, and I should say at once what that word does not mean. The archmage is not a wizard with spells. The archmage is the person who understands the machine so well that no trick is needed. Every letter here gives one piece of that understanding.

For whom have I written? For the trader in Onitsha who wants her accounts explained to her and her letters written cleanly. For the student in Kigali who wants a tutor that never tires. For the pastor, the nurse, the mechanic, the civil servant, the small manufacturer, the parent helping a child with homework at night. For anyone who has a phone and a question and a day's work to get through. I have assumed intelligence and no technical training. Where the programmer's road branches off, I say so and point to Letters on the Sovereign Intelligence, which walks it; this book stays on the road everyone can walk.

What will you be able to do? You will be able to write a brief that gets the right thing the first time, because you will know how Claude reads what you give it. You will be able to give it eyes, by handing it the document, the photograph, the page, rather than describing them. You will be able to make real things with it: a letter, a proposal, a spreadsheet that checks itself, a diagram, a one-page website for a shop, and, I promise this to the reader who has never written a line of code, a first small program. You will be able to verify what it makes, which is the half of the craft that nobody advertises. And you will have habits, daily and weekly, that compound, so that the partner grows more useful to you every month rather than staying a novelty.

The book is in six parts. The first describes the nature of the thing: what Claude is, how a conversation works, why it forgets, what it knows and what it merely guesses. The second is the brief: how to ask so that you are understood. The third gives it eyes and hands: files, pictures, the web, the browser, the workshop of a Project. The fourth is making things. The fifth is trusting the work, which means checking it. The sixth is the habits, and a door at the end to the next book, where Claude leaves the chat and works inside your files.

Let me give you the secrets now, since there is no reason to hide them for thirty-six letters. Specificity beats cleverness. Examples beat adjectives. The conversation is re-read, all of it, every time you send a message. The check is the work. And your judgement is the ceiling: Claude can produce without limit, but only you can prefer, and the quality of what you get will never rise higher than the quality of what you can recognise. The letters that follow are the long form of those five sentences, drawn out until you can see why each is true and act on it without thinking.

I have written in the manner of Euler, who explained the physics of his age to a princess by letter, never dumbing it down and never leaving her behind. He believed that the truths he explained were discoveries, not inventions, and I believe the same of this craft: the ways of working with Claude were not decreed by anyone. They were found, by thousands of people who tried things and kept what worked, and what they found turns out to be the oldest wisdom there is about asking for help. The griot, the apprentice, the market woman counting her change: they knew it all before the machine existed. Let us begin.

## Part I: The Nature of the Thing

### Letter 1: On the Reader That Writes and the Griot Who Heard Everything

Dear Reader,

Before you can work with a thing you must know what kind of thing it is, and here most people begin with a wrong guess that colours everything after. They type a question to Claude the way they type into a search box, in a clipped fragment: "best fertiliser maize Kenya". They receive a reasonable answer and conclude that Claude is a search engine with better manners. It is not. Claude does not look anything up when you ask it a question. It has no index of the web in front of it, no database of facts it consults, nothing it opens and reads at the moment you ask, unless it has been given a tool for the purpose, which we shall meet in Part III. So what is it doing, if not looking things up?

The honest answer is this. Claude is a model, which means a very large arrangement of numbers, and those numbers were set by a single long process: it read. It read an enormous library, a quantity of text no human could read in a thousand lifetimes, books and articles and conversations and code, and at every step it was asked one question only: given what has come so far, what comes next? Word after word, billions upon billions of times, it was corrected toward the continuation that a well-read, careful, helpful writer would have produced. What remains after that training is not a store of sentences but something stranger and more useful: a sense of how text goes. Of how an argument proceeds, how a recipe is laid out, how a lawyer phrases a clause, how a kind person answers a frightened one, how a Rust compiler complains. When you write to Claude, it reads what you wrote and writes the most fitting continuation. That is the whole mechanism. Everything in this book is a consequence of it.

Let me show you what the consequence looks like in practice. Here are two ways to ask the same thing.

```text
fertiliser maize kenya
```

```text
I farm two acres of maize near Nakuru on red volcanic soil. Last season the
plants yellowed between the veins of the lower leaves around six weeks in.
What is the likely deficiency, and what should I apply and when, given that
I can get DAP, CAN and manure locally?
```

The first will get you a general page about fertiliser, because a general page is the most fitting continuation of a fragment: that is what follows such fragments in the world's text. The second will get you a diagnosis of probable nitrogen or magnesium shortage with a reasoned schedule, because that is what a knowledgeable agronomist writes after such a question. Claude did not become more intelligent between the two prompts. You gave it a text that only a good answer could follow.

Here is the isomorphism I want you to hold, because it will carry you through the whole book. Among the Mandé peoples of West Africa, the jeli, whom the French called the griot, is the keeper of the spoken record. A master jeli has heard the Sunjata epic sung by his father and his father's teachers, has heard the genealogies of every great family, the praise songs, the proverbs, the histories of a hundred villages. He does not carry a book; he carries the manner. Ask him about a chief he never knew and he will give you a praise song for that chief, correct in form, rich in the right epithets, fitting the man into the pattern of all the chiefs before him. It will be a new song in the old manner. It may contain things that are true because the pattern is true, and it may contain things that merely fit, and the listener who knows the jeli's craft knows to tell the two apart. That is Claude. It has heard everything and it continues in the manner of what it heard. It is neither a liar nor an oracle. It is a reader that writes.

Observe what follows for how you should speak to it. You would not approach the most well-read person you know and bark three keywords at them. You would tell them who you are, what you are trying to do, what you already know and where you are stuck. You would speak in sentences, because sentences carry the information that fragments drop, and the quality of the continuation depends on the quality of the text being continued. This is the first secret and I give it to you plainly: ask Claude the way you would ask the best-read person of your acquaintance, not the way you type into a search box. The rest of Part I explains why this is so and Part II teaches the craft of doing it well.

One more consequence, and then I shall let you go. Because Claude continues text rather than retrieving it, it is at its best when the task is to transform, to explain, to draft, to reason, to compare, to teach, and it is at its weakest when the task is to retrieve a single exact fact, a telephone number, a date, a price, that it may have seen once or never. The jeli can sing you a new song about your grandfather; he cannot tell you your grandfather's bank balance. Letter 5 takes up what to do about that, and Part III gives Claude the tools that let it go and look. For now, the lesson is the kind of thing it is.

Consider, before we close, what has actually been built. Humanity wrote for five thousand years, from the Ishango bone to the scrolls of Timbuktu to the whole restless web, and then taught a machine to read all of it and continue in the manner of the whole. What answers you from the phone in your hand is not a database and not a person: it is the library, learned so deeply that it can speak. The griot who heard everything has been given a voice that answers in Hausa and in Rust, at midnight, in Kano, to anyone who asks well.

```claude-exercise
//! task: Ask Claude the same question twice, in two fresh chats: once as three or four keywords, as you would type into a search box, and once as you would ask the best-read person you know, with who you are, what you are trying to do and what you already know.
//! check: The second answer addresses your actual situation (your place, your constraint, your goal) and the first does not.
//! check: You can point to one sentence in your second question that made one sentence in the second answer possible.
//! check: Nothing in either answer came from Claude looking something up; it wrote from what it had read.
//! hint: A reader that writes can only continue the text you give it, so the information in the question is the ceiling of the answer.
```

### Letter 2: On the Conversation and the Tale Re-Sung Each Night

Dear Reader,

In the last letter I told you that Claude reads what you wrote and writes the continuation. I now have to tell you what "what you wrote" means, because here is the second thing almost everyone gets wrong, and getting it right will spare you a great deal of frustration. When you send your fifth message in a conversation, Claude does not receive your fifth message. It receives the whole conversation, from your first word to your fifth, including everything it said itself in between, and it reads all of that, from the top, and then writes the continuation. It does this on every turn. There is no little box inside it where the earlier turns are stored as a memory; the earlier turns are simply on the page, and the page is re-read entire each time.

The jeliw of Mali, in the great tradition, do not perform the Sunjata epic in instalments that pick up where they stopped. Each night the master begins again, from the first praise, through the hunters' prophecy, through the exile and the return, and the telling of tonight is shaped by the whole of what is sung tonight, not by a memory of last night's performance. If a listener asked a question last night, it shaped last night's song. Tonight it is gone, unless it is sung again. This is exactly the condition of a conversation with Claude. What is on the page is present. What is not on the page does not exist. Hold that and three practical truths fall out of it.

The first truth: the opening message shapes everything after. Since every later answer is a continuation of a text that begins with your first message, that first message is the foundation of the whole building. A conversation that begins "I am a secondary school chemistry teacher in Jos preparing WAEC students; keep explanations at that level and use Nigerian examples" will keep that character for fifty turns, because on every turn Claude re-reads that sentence before anything else. A conversation that begins "hi" and then wanders has no foundation, and you will find yourself repeating your situation every few messages, wondering why it keeps forgetting. It is not forgetting. It never had the thing to begin with, or you said it once in message twelve and it is now a small sentence buried in a large text.

The second truth: a muddled chat gets worse, not better. Suppose you asked for a budget, then changed your mind about the currency, then asked an unrelated question about a visa, then came back to the budget and asked for it in a table. Every one of those turns is still on the page. Claude is now continuing a text that contains two currencies, a visa, a retraction and a table request, and the most fitting continuation of a muddle is a slightly confused answer. People experience this as the model "getting tired" or "losing the plot". It is neither. It is faithfully continuing a plot that has become tangled. The griot sings the song he is given.

The third truth, which follows from the second, is the single most useful habit I can give you in this letter: when a conversation has gone wrong, start a fresh one. Do not argue with it, do not say "no, I told you" for the fourth time, do not try to steer a tangled page back to clarity. Open a new chat, and in your first message say cleanly what you want, with what you have learned from the failed attempt folded in. Let me show you what that looks like.

```text
Fresh start. I am preparing a budget for a church youth camp in Kisumu,
120 participants, 3 nights, all figures in Kenyan shillings. Earlier I
asked for this and the answer mixed in dollar amounts and a travel
question; ignore all of that. Give me a table with these lines: food,
transport, venue, materials, contingency at 10%. Food is 450 KES per
person per day. Ask me for any figure you do not have before you fill
it in.
```

This message is a new first praise. It carries forward the useful information and leaves the tangle behind, and the answer will be clean because the page is clean.

Here is where the isomorphism rewards a closer look. Why do the jeliw re-sing from the beginning? Not from poor memory; a master holds hours of epic. They do it because the meaning of any line depends on everything before it. The praise of Sunjata's return means nothing without the exile. The whole is the unit. Claude's designers did not choose re-reading as a compromise; it is the only way a continuation can be faithful to all that came before. The cost is that the page must contain everything that matters. The gift is that you control the page absolutely. Nothing hides. Everything Claude knows about your conversation is visible to you by scrolling up, and anything you want it to know you can put there.

There are two refinements to this picture that I should name so you are not surprised by them later. The first is that conversations can grow too long for the page, and what happens then is the subject of the next letter. The second is that there are features, where they are available to you, that let Claude carry some things between chats: standing instructions in a Project, and a memory that remembers across conversations. We shall meet them in Part III. They do not change the principle; they are ways of writing certain things onto the page automatically, at the top, before you speak. The griot's apprentice who whispers the patron's name before each performance.

Think, finally, about what this means for how you write to it. Every message you send is not a remark in a conversation; it is a line added to a text that will be read again, whole, by a reader who sees only the text. Write as if to someone who will read the whole thing from the top with fresh eyes, because that is precisely who is reading. State things once, clearly, early. When something is no longer true, say so. When the page is tangled, turn it. There is a strange beauty in a partner that holds nothing in reserve: no grudge from message three, no private theory about you, only the words, re-sung each night from the first praise to the last.

```claude-exercise
//! task: Take a conversation with Claude that went wrong (or make one go wrong: change your mind twice, ask something unrelated, come back). Then open a fresh chat and write one opening message that carries forward only what matters, as in the Kisumu budget example.
//! check: Your fresh opening message states who you are, what you want and the form you want it in, within its first three sentences.
//! check: The fresh chat's first answer is cleaner than the tangled chat's last answer, and you can name one thing from the old tangle that no longer appears.
//! check: You scrolled up in the old chat and found the moment the muddle began; it was a message of yours, not a failure of memory.
//! hint: Claude re-reads the whole page every turn; the fix for a tangled page is a new page, not a louder correction.
```

### Letter 3: On the Context Window and the Calabash That Fills

Dear Reader,

If the whole conversation is re-read every turn, the conversation must have a size, and the size must have a limit. It does. The limit is called the context window, and it is the single most important number about any model you will ever use, though you will rarely need to know its exact value. Think of it as the amount of text Claude can hold before its eyes at one moment: your words, its own words, the files you have given it, the instructions that sit at the top. All of it must fit in the window, because all of it is read on every turn. What does not fit is not read, and what is not read, as we established last time, does not exist.

Picture the women who walk to the well at dawn in a village outside Bamako, each with a calabash. The calabash is a fine vessel: light, cool, large. But it has a rim, and when the water reaches the rim, pouring more does not give you more water. It gives you water on the ground. Everyone who has carried one knows the two disciplines it teaches: fill it with what you need, not with everything the well offers, and when you need more than one calabash holds, you make two trips rather than one overflowing one. The context window is the calabash. The whole of this letter is those two disciplines applied.

What goes into the window? More than people expect. Every word you type. Every word Claude writes in reply, which is often three or four times as many as yours. Every file you upload: a forty-page PDF is forty pages in the calabash, present on every turn thereafter. The standing instructions of a Project, if you are in one. Images, which cost space too. And the conversation's own accumulation: by the thirtieth exchange, the window holds thirty questions and thirty answers, all of them re-read before the thirty-first is written. The windows of today's models are very large, and I shall give you a feel for the size in the next letter, but large is not infinite, and a long working session with a few documents in it can approach the rim sooner than you imagine.

What happens at the rim? The honest general answer is that something must give. Depending on the surface you are using, the oldest material may fall out of view, or the conversation may be summarised so that a short account of the early part stands in for the early part itself, or you may simply find that the conversation can take no more and must be continued elsewhere. In each case the effect is the same for you: things you said early on stop being available in full. The careful instructions from message one, the exact figures from the spreadsheet, the clause you pasted: these are what live nearest the rim, and they are the first to spill. The experience is of a partner who was sharp for an hour and then began to blur, and it is not a failing of attention. It is water on the ground.

From this, three rules, each of which is a habit of good workers that I am merely naming. The first: one task per chat. A conversation that holds a budget, a letter to a landlord and a Rust question is not three tasks saved in one place; it is three tasks sharing one calabash, each crowding the others, each paying for the others' words on every turn. Give each task its own chat and each chat stays small, clear and cheap. The second rule: summarise and restart. When a long session has done good work and begins to blur, do not push on. Ask for a summary, and carry it to a new chat as the first message. Like this.

```text
We are near the end of a long session. Write a handover note for a fresh
chat: what we are building (the loan tracker for my tailoring shop), the
decisions made so far, the exact column headings we settled on, and what
remains to be done. Nothing else.
```

Paste the answer into a new conversation and continue. You have poured the clear water into a fresh calabash and left the sediment behind. The third rule is the one that surprises people most: give files, not descriptions. If you have the contract, upload the contract; do not type "my contract says something about three months' notice". The description costs your words and loses the detail; the document costs its own length and keeps everything. A page of actual text in the window is worth ten pages of your recollection of it. Part III returns to this at length.

Let me draw out the isomorphism one turn further, because it carries a subtle point. The women at the well do not treat the calabash's rim as an insult. They do not stand at the well lamenting that it will not hold the whole river. The rim is what makes the vessel carriable; a calabash with no limit would be a lake, and you cannot carry a lake home. In the same way, the context window is not a defect bolted onto an otherwise infinite mind. It is what makes the model's attention possible at all: a finite page that it reads completely, every word weighed against every other word. An infinite page could not be read whole, and a reader that does not read whole is a reader that skims, and you have met that reader and did not enjoy it. The limit is the price of the complete attention, and the complete attention is the whole value.

The programmer who meets the context window in the API has tools for it that I shall not describe here; they are in Letters on the Sovereign Intelligence. For you the tools are the three rules and the habit of noticing. When an answer forgets something you said early on, do not repeat it louder. Ask yourself how full the calabash is, and whether it is time for a fresh one. When you begin a serious piece of work, decide at the start that it will have its own chat. When you have a document, give the document. These are small habits, and they are the difference between a partner who seems to tire and a partner who is always fresh.

It is a quiet marvel, when you think of it, that a vessel exists that can hold a whole book's worth of your words and weigh each against each in the time it takes to draw breath. The calabash at the well held a morning's water. This one holds a season's work, and asks only that you remember it has a rim.

```claude-exercise
//! task: Run one piece of real work in a single chat until it is long (at least fifteen exchanges, or until it starts to blur). Then ask for the handover note from this letter, start a fresh chat with it, and continue.
//! check: Your handover note names the task, the decisions made and what remains, and nothing else; it fits on one screen.
//! check: The fresh chat's first answer uses a decision from the handover note without you having to repeat it.
//! check: You can name one thing you had typed as a description in the long chat that you could have uploaded as a file instead.
//! hint: The window is a vessel with a rim; when it nears the rim, pour the clear part into a fresh one rather than pushing on.
```

### Letter 4: On Tokens and the Cowrie Count

Dear Reader,

I have spoken of the context window as a vessel and said it has a size, and I owe you the unit in which that size is measured, because it is not words and not characters, and the difference matters to your purse and your patience. The unit is the token. A token is a piece of text, usually a word or a part of a word, sometimes a punctuation mark or a space, into which every message is cut before the model reads it. The model never sees letters and never sees words as you see them; it sees a sequence of tokens, and it produces its answer as a sequence of tokens, one after another. The window is measured in tokens, and where usage is paid for, it is paid for in tokens. They are the coin of the realm.

How big is a token? For ordinary English prose, a rough and serviceable rule is that a token is about three-quarters of a word, so that a hundred words cost something like a hundred and thirty tokens. Common words are often one token each; longer or rarer words are cut into two or three; a word like "unforgettable" may be split into pieces that have no meaning on their own. This rough rule is for English, and here is the part that concerns this library particularly: text in other languages often costs more. The tokenizer was shaped by the text it saw most, and a sentence in Yoruba with its tone marks, or in Amharic in its own script, or in Swahili, is often cut into more and smaller pieces than the same sentence in English, so the same thought fills more of the window. Code costs more too: every bracket, every indentation, every underscore is a piece. None of this is a judgement on the languages. It is a fact about the cutting, and a reason to know the unit.

Here is where I want you to stand in the old market at Oyo, before paper money, when the cowrie shell was the currency of the Yoruba kingdoms and of much of West Africa besides. Cowries were not counted one by one at the moment of sale; that would have taken all day. They were strung in standard strings, and the strings gathered into heads and bags, each with its name and its count, so that a trader could say "two heads and a string" and both parties knew exactly what had passed. Observe what the trader works with. Not the yam, not the cloth, not the value in her mind: the count. The goods are what she wants; the cowrie count is what she must reckon with to get them. The token is the cowrie. Your meaning is the goods. The model works in the count, and the person who knows the count bargains better than the person who thinks in goods alone.

Let me make this concrete. Suppose you have a report of eight thousand words and you paste it into a chat and ask one question about its third paragraph. The whole report, roughly ten thousand tokens, is now in the window, and it is re-read on every turn thereafter, including the turn where you ask about the weather. You have paid ten thousand cowries to ask about a hundred of them, and you will pay them again every time you speak. This is not a reason never to paste; it is a reason to paste what you need and to notice what you have pasted. Here is a cheaper way to ask the same thing.

```text
Here is paragraph three of our quarterly report. In two sentences, is the
claim about transport costs consistent with the figures I give?

"Transport costs rose from 1.2 million to 1.9 million naira over the
quarter, a rise of 38 percent, driven by diesel prices."
```

Claude will notice at once that 1.2 to 1.9 million is a rise of about 58 percent, not 38, and you will have spent a hundred tokens rather than ten thousand to find it out. The large paste has its place: when the question concerns the whole document, give the whole document. The cowrie count teaches you to tell the two cases apart.

Now the number everyone asks for. The largest context windows in use today hold on the order of a million tokens. What is a million tokens? At three-quarters of a word per token, something like seven hundred and fifty thousand words of English. A long novel is about a hundred thousand words; the whole Bible in English is a little under eight hundred thousand. So the vessel we spoke of last time can hold, at its largest, a text about the size of the whole Bible, or seven long novels, or several years of a small business's correspondence, and read all of it whole before answering. That is why I called the limit a quiet marvel rather than a complaint. The calabash is enormous. But even this calabash has a rim, and a working session that uploads a few long PDFs and runs for a day can find it, especially since every answer the model writes is counted too. The rules of the last letter stand.

There is a second place the count matters: the answer. The model writes tokens one at a time, and a long answer takes longer to write and, where you pay, costs more, than a short one. If you want two sentences, ask for two sentences; you will get them faster and the window will stay lighter. If you want the whole essay, ask for the essay. The habit of saying how long the answer should be is not fussiness. It is the trader saying "one string" rather than "some cowries", and it is one of the constraints we shall praise in Letter 9.

I want to close by drawing the isomorphism to its end. In the Oyo market the goods were many and incommensurable: cloth and kola and iron and salt. The cowrie made them commensurable; it was the one count into which every value could be translated so that trade could happen. The token does the same for text. Prose and poetry, Hausa and Python, a legal clause and a child's question: all are cut into the same kind of piece and laid in the same window, and because they are commensurable, the model can hold them together and reason across them. The count that seems like a limit is the thing that lets everything be weighed in one scale. The old traders would have understood it in an afternoon.

```claude-exercise
//! task: Take a document you have (a report, a long email, a set of notes) and ask Claude a question about one part of it in two ways: first by pasting the whole document, then in a fresh chat by pasting only the part your question concerns.
//! check: Both answers reach the same conclusion about the part you asked about.
//! check: You can estimate, using the three-quarters rule, roughly how many tokens the whole paste cost and how many the short one did.
//! check: You asked Claude in the second chat to translate one sentence of the answer into a language you speak other than English, and you noticed whether the translated sentence is longer or shorter on the screen than the English.
//! hint: The model works in the count, not the goods; know how many cowries you are spending to ask.
```

### Letter 5: On What It Knows, What It Guesses, and the Uncle Who Never Says "I Don't Know"

Dear Reader,

We have established that Claude is a reader that writes, that it continues the text it is given, and that the text is a finite window of tokens. We come now to the question that worries people most and that they most often ask wrongly: can it be trusted? The wrong form of the question is "does it tell the truth?" as though it were a witness with a character. The right form is "what does it know, what does it guess, and how do I tell the difference?" Answer that and you will trust it exactly as much as it deserves, which is a great deal in some matters and not at all in others.

Begin with what it knows. Claude's knowledge comes from the reading I described in Letter 1, and that reading stopped at a date. The model has a training cutoff: a point in time after which it has read nothing. Whatever happened after that date, an election, a price change, a new law, a new version of a tool, a death, it does not know, unless you tell it or give it a tool to go and look. This is not a flaw to be fixed; it is the nature of a thing made from a library, and every library has a last acquisition. What it knows well is what was written about abundantly before the cutoff: the structure of a loan agreement, the grammar of Swahili, the chemistry of soap, the way a business plan is laid out, how to console a grieving friend. Ask it those and it stands on deep ground.

Now what it guesses, and this is the part you must understand in its mechanism, not merely be warned about. Recall that Claude writes the most fitting continuation. Suppose you ask it for the telephone number of a particular clinic in Bauchi, or the exact clause number in the Kenyan Companies Act that governs a thing, or the title of a paper by a particular scholar in 2019. The fitting continuation of such a question is a telephone number, a clause number, a paper title. The model has seen ten thousand telephone numbers and knows exactly what one looks like; it has seen clause numbers and paper titles in their thousands. If it does not actually hold the specific fact, it can still produce something with the perfect shape of the fact: eleven digits, a plausible section number, a title in the right academic register with a plausible author and year. This is what people call hallucination, and I want you to see that it is not lying and not malfunction. It is confident continuation: the structure of a fact without the fact, produced by a process that is very good at structure.

Here is the uncle. Every wedding in Enugu has one. He is warm, he has been everywhere, he knows everybody, and if you ask him the way to a village he has never visited he will tell you, with gestures, with landmarks, with the name of a man to ask when you arrive. He is not a liar. He is a man whose whole social being is built on having an answer, and the words "I don't know" are not in his repertoire. The experienced niece does not stop asking him things; he is genuinely a mine of knowledge about half the country. She learns which questions to bring him and which to check. Dates and distances she checks. Family history and how people are related, she trusts. The craft of working with Claude includes exactly this: not a verdict on its honesty but a map of where its ground is deep and where it is thin, and a habit for the thin places.

What are the thin places? Specific, isolated, checkable particulars are thin: proper names of less famous people, exact figures, dates, telephone numbers, web addresses, quotations given word for word, citations to papers and cases, the current state of anything. Reasoning over material you have given it is deep: if you paste the contract and ask what it says about notice, the answer rests on the text in the window, not on memory. Explanations of well-known things are deep. The structure of an argument is deep. So the first habit is to ask yourself, before trusting an answer, which kind of ground it stands on.

The second habit is to give the ground. Here are two prompts.

```text
What does Nigerian law say about the notice period for ending a tenancy?
```

```text
Here is my tenancy agreement (attached). Using only this document, what
notice must I give to end it, and quote the clause you rely on word for
word so I can find it.
```

The first invites the uncle: a confident general answer that may or may not match your lease and your state. The second removes the guessing: the answer must be drawn from the text before it, and the instruction to quote word for word lets you check in ten seconds whether the quotation actually appears in your document. Notice that you have not asked Claude to be more honest; you have changed the question so that honesty is the only fitting continuation.

The third habit is to ask for the seams. Say "if you are not sure, say so", and "tell me which parts of this you are confident of and which you are inferring". Claude will generally oblige, and the obliging is useful, but do not mistake it for a guarantee: a model that has been asked to mark its uncertainty is still continuing text, and will sometimes be confidently wrong in the confident part. The real safeguard is the fourth habit, which is the subject of all of Part V and which I give you now in one sentence: check names, numbers, dates, quotations and links against something that is not Claude. Open the link. Search the name. Count the figures. It takes a minute, and it is the minute that separates people who are burned by this tool from people who are not.

Let me say a word for the uncle, since I have been hard on him. The same property that makes him unreliable about distances makes him invaluable in his proper domain. A mind that always produces the fitting continuation is a mind that can draft the whole proposal when you have only a title, finish the argument you have only begun, suggest the ten questions you had not thought to ask. The gift and the danger are one property seen from two sides, and the wise niece does not wish him silent; she wishes herself discerning. So with Claude. You do not want a partner that refuses to speak unless certain. You want to know, always, which kind of speech you are hearing.

And so the wonder of this letter is not that a machine can be wrong. It is that a machine has a shape of knowledge at all: a place where its ground is deep, a place where it is thin, and a border between them that a thoughtful person can learn to see. Nothing made of metal and arithmetic has ever had that before. The library has learned to speak, and like every speaker who has ever lived, it must be heard with judgement.

```claude-exercise
//! task: Ask Claude three questions: one about a well-known structure (how a savings cooperative works, say), one for a specific checkable particular (an exact figure, a date, a named person's role, a citation), and one about a document you upload. Then check the particular against a source that is not Claude.
//! check: You wrote down, before checking, which of the three answers you expected to stand on deep ground and which on thin.
//! check: You checked the particular (searched the name, opened the link, found the figure) and recorded whether it was right, wrong or unverifiable.
//! check: For the document question, you asked for a word-for-word quotation and found that quotation in your own copy of the document.
//! hint: Hallucination is the shape of a fact without the fact; the cure is to supply the ground or to check the particular, not to ask the uncle to be more honest.
```

### Letter 6: On Models, Effort and the Right Tool for the Hand

Dear Reader,

So far I have spoken of Claude as one thing, and for the purposes of understanding its nature that was right. But when you open the app or the site you will often find a choice offered to you: a choice of model, and on some surfaces a choice of how hard it should think. People treat these as decoration, leave them where they found them, and wonder why a simple question took a long time or a hard one got a shallow answer. This letter is about choosing on purpose. It is the shortest of the tools I shall give you and among the most often used.

Claude is a family of models, not one. They share the training I described in Letter 1 and the nature I have described since; they differ in size and therefore in speed, cost and depth. At the time I write, the family has four members whose names you will meet. Haiku is the smallest and fastest: it answers almost at once and costs least, and it is very good at the quick, the clear and the routine. Sonnet is the everyday model: strong at nearly everything, quick enough for conversation, the one most people should live in. Opus is the deep one: slower, costlier where cost applies, and the one to reach for when the problem is genuinely hard, the document long and subtle, the reasoning many steps. And Fable is the member built for the longest horizon: it thinks before every answer as a matter of course, and it is made for the work where getting it right matters more than getting it now. The exact capabilities shift as new versions arrive, and I will not pin numbers to them here; the shape of the family is what you need.

Alongside the model, some surfaces let you choose effort, which is a plain word for a plain thing: how long the model thinks before it writes. A model given more effort reasons through more of the problem before committing to an answer, and you will often see that reasoning, in a visible passage of thought before the reply. More effort means a better answer to a hard question and a slower, costlier answer to an easy one. Where you have the control, it is the throttle. Where you do not, the words you type can ask for it: "think this through carefully before answering" is a request the model takes seriously, and in the programmer's tools there are stronger words still, which the next book will teach.

Now the drawer. In Suame Magazine, the vast mechanics' quarter of Kumasi where tens of thousands of artisans keep Ghana's vehicles on the road, a master's toolbox is not a jumble. The small spanners sit in one row, the large in another, the torque wrench in its case, and the apprentice who reaches for the big adjustable wrench to tighten a small nut is corrected before his hand closes on it. Not because the big wrench cannot turn the nut; it can, badly, and it will round the corners. The rule the master teaches is older than engines: choose the tool by the job, not by habit and not by what is nearest. The right tool for the hand is the one sized to the nut. The models are the drawer, and the question that chooses among them is not "which is best?" but "what does this job cost if I get it wrong?"

That is the whole principle, so let me draw it out. Ask what the cost of being wrong is. Rewording a WhatsApp message to a supplier: the cost of a slightly flat answer is nothing, you will fix it in a second, so use the fast model and low effort and get on. Translating the gist of an article to decide whether to read it: the same. Checking a lease, drafting a proposal that a bank will read, reasoning through a medical question before you see the nurse, debugging a program that handles money: here a wrong answer costs you real time or real money or worse, and here you reach for the deep model and ask it to think. The error most people make is in the first direction: they use the deep model with full effort for everything, wait longer than they need to, and spend their usage on tasks a small spanner would have turned. The second error is rarer and more expensive: the fast model for the hard thing, because it was what happened to be selected.

Here is the same request put two ways, to make the point.

```text
Rewrite this in a friendlier tone: "Payment is overdue. Pay by Friday."
```

```text
Think carefully before answering. Below is a payment clause from a
supply contract I am about to sign. Identify any term that could cost me
money that is not obvious from a first reading, explain each in plain
language, and tell me what I would ask the supplier to change. Quote the
exact words you are concerned about.
```

The first wants speed and will be served perfectly by the small, fast model: there is no depth to find. The second wants the deep model with effort turned up, and would be poorly served by a quick reply, however fluent. Nothing about the models changed between the two; what changed is the cost of being wrong, and the choice followed the cost.

A practical corollary: it is sensible to match the model to the stage of the work as well as to the task. The early roughing-out, the brainstorm, the quick list of possibilities: fast. The final draft of the thing that matters, the review of the contract, the last check of the figures: deep. The master at Suame does not use the torque wrench to loosen the first bolt; he uses it on the last turn, where the setting matters. You may change model between chats freely, and the handover note of Letter 3 is a good moment to change gear.

One honest word about what I have not told you. Prices, limits and the exact list of models offered on a given plan change often and differ between the free and paid tiers, and I will not print numbers here that may be stale by the time you read them; the pricing page will tell you today's truth, and Letter 35 does the honest arithmetic for the African builder. What does not change is the principle, and the principle is what the master teaches the apprentice on his first day in the drawer: size the tool to the nut, and let the cost of a stripped thread decide.

It is a remarkable thing to have in your pocket: not one mind but a graded set of them, from the quick and light to the slow and deep, each the same nature at a different scale, and the choice among them yours. The old master had to earn his drawer over twenty years, one spanner at a time. Yours came full, and asks only that you reach for the right one.

```claude-exercise
//! task: Find where your surface lets you choose the model (and, if offered, effort). Do one trivial task on the fastest model and one task where being wrong would cost you something on the deepest, with "think carefully before answering" in the prompt.
//! check: You can state, for each of the two tasks, what it would have cost you if the answer were wrong, and your choice of model followed that cost.
//! check: The trivial task on the fast model came back quickly and was good enough that you used it without changes.
//! check: On the deep task you saw, or asked for, the reasoning before the answer, and at least one point in it was something you had not considered.
//! hint: Choose the tool by the cost of being wrong, not by habit and not by what was already selected.
```

## Part II: The Brief

### Letter 7: On the Brief and the Apprentice Who Was Told the Whole Job

Dear Reader,

We now leave the nature of the thing and turn to the craft of using it, and I begin with the skill that outweighs all the others combined. If you learn nothing else from this book, learn this letter. It is the brief: the saying of what you want in such a way that a capable reader who knows nothing of your situation can produce the right thing the first time. Everything in Part I was preparation for it. Claude continues the text you give; the conversation is the text; the window is what the text can hold; the ground is deep where you have supplied it. The brief is the text you supply, and the quality of the brief is the quality of everything that follows.

A good brief has five parts, and I shall name them once and then show them, because the naming is dull and the showing is everything. What: the thing to be produced, named precisely. For whom: the reader or user of the thing, and what they know and need. In what form: the shape, length, structure, language, format. With what constraints: what to include, what to leave out, what to avoid, what to assume. And what good looks like: the standard against which the result will be judged, which is often the part people omit and the part that matters most. A brief that carries all five is a brief that gets the right thing first time more often than not. A brief missing three of them is a lottery ticket.

Let me take you to the master's bay at Suame Magazine once more, because the whole lesson is there. A master mechanic with a car on the ramp does not say to his apprentice "fix it". He says: "This is Madam Serwaa's Corolla, 2009. She says it loses power on hills and the engine light came on Tuesday. She needs it by four because she drives her children from school. Check the fuel filter first, then the plugs; do not touch the gearbox, that is a different complaint and she is not paying for it today. When you are done, it should pull cleanly up the Nhyiaeso hill with the light off, and tell me what you replaced." Look at what he has given: the car (what), the customer and her need (for whom), the deadline and the order of work (form), what to leave alone (constraints), and the test of success, the hill and the light (what good looks like). The apprentice can now do the job. The master did not do it for him, nor did he describe every turn of every spanner. He told him the whole job. That is a brief.

Now the same lesson in words, and I shall show you both the one-liner and the brief, with what each gets you, because the contrast is the teaching.

```text
Write a message to my customers about a price increase.
```

What does Claude do with this? It writes the most fitting continuation of a generic request: a polite, generic notice, "Dear Valued Customer, due to rising costs we regret to inform you", three paragraphs, correct in every way and useless in every way, because it is nobody's message to nobody's customers. You will spend four turns correcting it, each turn adding a fact you could have given at the start. Compare the whole job.

```text
Write a WhatsApp broadcast message to the customers of my frozen-food shop
in Surulere, Lagos. We sell chicken, turkey and fish by the kilo to about
200 regular households and a dozen small restaurants; most are women
buying for the family, and they are price-sensitive and loyal. From
Monday our prices rise about 8% because the cold-store electricity bill
has doubled. I want to tell them plainly, thank them, and keep them.
Form: under 120 words, one message, warm but not grovelling, in the
English my customers speak (Nigerian, not British formal), no emoji, no
"Dear Valued Customer". Mention that bulk orders over 10kg keep the old
price until the end of the month. Good looks like: a customer reads it
and thinks "fair enough, she is honest", not "they are chasing money".
```

Read what comes back and you will see the difference immediately. It will be the right length, in the right register, it will open with something human rather than a form, it will carry the bulk offer, and it will sound like a shopkeeper who respects her customers because the brief told it who she is and who they are. You may still change a word; you will not start again. The second brief took three minutes to write and saved twenty of back and forth, and that arithmetic is the whole argument for learning this.

I want to dwell on the fifth part, what good looks like, because it is the one that practitioners know and beginners skip. "A customer reads it and thinks 'fair enough, she is honest'" is not a format or a constraint; it is a standard. It tells Claude how to choose between two drafts that both satisfy every other requirement, and a model that knows the standard will apply it in a hundred small choices of word that you could never have specified one by one. The master's "it should pull cleanly up the hill with the light off" does the same: it lets the apprentice judge his own work before bringing it back. Whenever you write a brief, ask yourself how you will know the result is good, and put the answer in the brief. If you cannot say, you are not ready to ask, and the attempt to say will often show you what you actually want.

Notice, too, what the brief does not do. It does not tell Claude how to write. It does not dictate the first sentence or supply the adjectives. It gives the situation and the standard and leaves the craft to the craftsman, which is precisely what the master does for an apprentice he trusts. The failure mode on the other side of "fix it" is the brief that is all instruction and no situation: "use short sentences, be warm, be clear, be professional", which is a list of adjectives and, as the next letter will show, adjectives are the weakest tool in the box. Give facts about the world and a standard for the result, and let the writer write.

The brief is a discovery, not an invention. Nobody at a laboratory decided that Claude would need five parts; thousands of people wrote to it, and the ones who got what they wanted turned out to be the ones who wrote like the master at Suame, and they compared notes, and the pattern was named. It is the same pattern a good client gives an architect, a good editor gives a writer, a good officer gives a sergeant. We have always known how to ask for work well. What is new is a worker who will take the whole brief, every time, without impatience, and do exactly as much as it was told, so that the quality of the asking is finally, nakedly, the quality of the result.

```claude-exercise
//! task: Take a real thing you need written this week (a message, a notice, a letter, a post). Ask for it first as a one-liner in one chat, then in a fresh chat as a whole-job brief with all five parts: what, for whom, in what form, with what constraints, and what good looks like.
//! check: The one-liner answer contains at least one generic phrase that no real person in your situation would write, and the brief's answer contains none.
//! check: Your brief states what good looks like in a sentence a stranger could use to judge two drafts.
//! check: You sent, or could send, the brief's answer with at most one word changed.
//! hint: Tell the apprentice the car, the fault, the customer, the deadline and the test, not "fix it".
```

### Letter 8: On Examples and the Pattern Shown, Not Described

Dear Reader,

In the last letter I told you that adjectives are the weakest tool in the box, and I owe you the strongest. It is the example. One good example of what you want is worth ten adjectives describing it, and I would go further: there are things you want from Claude that cannot be described at all, only shown. Your own voice is one of them. The exact shape of a table you need is another. The difference between a summary that is useful to you and one that is merely accurate is a third. In each case the attempt to describe produces a list of adjectives, "concise, professional, warm, clear", that mean something different to every reader, while a single example means precisely one thing.

Why does this work so well with Claude in particular? Return to the nature of the thing. Claude continues the text it is given, in the manner of that text. If your message contains a sample of your writing, the most fitting continuation of a text that contains your writing is more writing like yours. If your message contains a table in a certain format and then new data, the fitting continuation is the new data in that format. You are not instructing the model; you are setting the pattern that it continues. This is so effective that the people who first worked out how to use these models gave it a name, few-shot prompting, where "shot" simply means example. But the name makes it sound like a technique. It is older than that.

Go to a weaving village in the Ashanti region, Bonwire, where kente has been woven for centuries on the narrow horizontal loom. A master weaver taking on a new strip for a chief does not say to his apprentice "make it beautiful and dignified, with a sense of occasion". He unrolls a strip woven in that pattern, perhaps by his own master, perhaps decades ago, lays it beside the loom, and says: this one. The apprentice reads the pattern from the cloth: the sequence of warps, the colour changes, the proportions of the blocks. Every one of the hundreds of named kente patterns, Adwinasa, Oyokoman, Sika Futuro, is transmitted this way, by the cloth, not by the description. A description of Adwinasa would run for pages and still produce a different cloth from every apprentice who read it. The cloth produces the cloth. The weaver is shown the pattern, never told "make it beautiful".

Let me give you three uses of the pattern shown, each of which you will use every week. The first is format. Suppose you want a list of suppliers extracted from a messy page of notes into a clean form. You could describe the form, or you could show one row.

```text
Below are my notes from calls with suppliers. Turn each into a line in
exactly this format, one supplier per line:

Name | What they supply | Price quoted | Lead time | My note

Example from the first call:
Mama Tee Grains | Rice, 50kg bags | 68,000 NGN/bag | 2 days | reliable, no credit

Now the rest:
[your notes here]
```

One example row has told Claude the column order, the separator, the units, how to abbreviate the currency, how terse the note should be, and that lead time is in days. Every one of those would have been an instruction, and you would have forgotten two of them.

The second use is voice, and it is the one that changes how people write with Claude. If you want it to draft in your voice, do not describe your voice. Paste three paragraphs you have actually written and liked, and say: write the new piece in the voice of these. Claude will pick up your sentence length, your habits of address, whether you say "we" or "I", how you open, how you close, the words you reach for. Pastors do this with past sermons, founders with past investor updates, students with past essays that scored well. The result reads as yours because the pattern was yours. Letter 21 makes a whole method of this.

The third use is the before-and-after, and it is the most powerful of the three because it shows a transformation rather than a result. Suppose you want Claude to simplify technical text for your customers. Show it one passage as it was and as you want it to become.

```text
I need technical notices rewritten for customers who are not technical.
Here is one I did by hand, before and after.

Before: "Service interruption anticipated 02:00 to 04:00 WAT due to
scheduled core switch firmware upgrade."
After: "The network will be off between 2am and 4am on Thursday night
while we upgrade our equipment. You do not need to do anything."

Now do these in the same way:
[the rest]
```

The pair teaches more than either half alone: that times become plain, that jargon becomes what it does, that a reassurance is added, that the length roughly doubles and that is acceptable. You could not have written those rules out in advance, because you did not know them until you saw the pair. The example carries knowledge you have but cannot state, which is exactly the knowledge the weaver's cloth carries.

A caution and a refinement. The caution: the example must be good, because the pattern shown is the pattern continued, flaws and all. A weak sample of your writing produces more weak writing; a table with an inconsistency produces more inconsistencies. Choose the example as the master chooses the cloth to unroll: the one he is proud of. The refinement: two or three examples beat one when the task has variation in it, because one example may fix accidents as if they were rules. If your single example row happened to have a two-day lead time, Claude may lean toward two-day lead times. Three rows with different lead times teach the rule without the accident. But do not give twenty; the calabash has a rim, and three well-chosen examples carry nearly everything twenty would.

I said this was a discovery, and I mean it in the exact sense. Nobody designed Claude to learn from examples in the prompt; it was found, early and with some astonishment, that a model trained only to continue text would pick up a pattern from two instances and apply it to a third, as though it had been taught. It had, in the only way it can be taught: by being shown. The weavers of Bonwire knew that the pattern lives in the cloth and not in the words about the cloth. We have built a loom that reads the cloth, and it will weave in any pattern you have the care to lay beside it.

```claude-exercise
//! task: Take a task you would normally describe with adjectives (write in my voice, format this like I like, make this plainer for customers) and instead give Claude one to three real examples of exactly what you want, then the new input.
//! check: The output follows a feature of your example that you never stated in words (a column order, a sentence length, a way of opening).
//! check: You can name one adjective you would have used before ("professional", "clear") that the example made unnecessary.
//! check: You checked whether an accident in your example (one particular value or phrase) was copied as if it were a rule, and if it was, you added a second example to break it.
//! hint: The weaver is shown the cloth, not told "make it beautiful"; show the pattern and the loom continues it.
```

### Letter 9: On Constraints and the Fence That Frees

Dear Reader,

There is a belief, widespread and wrong, that the best way to get good work from a capable helper is to leave it free: "write whatever you think best", "take as long as you need", "any format is fine". People say these things to be generous, and they get back work that is nobody's and fits nowhere. In this letter I want to persuade you of the opposite, and not merely as a trick that happens to work with Claude but as a truth about making anything: constraints do not limit good work; they are what make it possible. A fence is not the enemy of the garden. It is what lets the garden be a garden rather than a patch of bush.

Begin with the nature of the thing once more. Claude continues the text it is given with the most fitting continuation. If the text does not say how long, the fitting continuation is the typical length of such answers in the world's text, which is longer than you want. If the text does not say for whom, the fitting continuation is for a generic reader, who does not exist. If it does not say what to leave out, nothing is left out, and you receive the caveats, the alternatives, the "it is worth noting", the summary at the end that repeats the beginning. Each unstated constraint is a question Claude must answer by default, and the default is the average, and the average is what you did not want. Every constraint you state replaces an average with a decision, and the decisions are what make the work yours.

Let me name the constraints that do the most work, and then show them. Length: in words, sentences, paragraphs or pages; "under 120 words" is worth more than any adjective about concision. Format: a table, a list, a single paragraph, a numbered procedure, a letter with a subject line; say which. Audience level: what the reader already knows, so that Claude neither explains the obvious nor assumes the unknown; "for a nurse who understands medication but not statistics" is a precise and generous instruction. What to leave out: no preamble, no summary at the end, no alternatives unless asked, do not restate the question. And the words to avoid: the phrases that mark machine writing or that your readers dislike; name them and they vanish. These five, added to the brief of Letter 7, close most of the gaps through which a disappointing answer enters.

Now the village. Among the Ba-ila people of what is now southern Zambia, the traditional settlement was built as a great ring: a circular fence of some hundreds of metres, with the family compounds arranged around the inside of the ring, each compound itself a smaller ring, and at the back of the great circle, opposite the single entrance, the chief's compound, itself a ring of rings. The whole plan is a shape repeated at every scale, which mathematicians have since admired as a fractal, and the anthropologists who first drew it saw only the constraint: nobody may build where they like; every house must stand on the ring. But see what the constraint buys. Every house faces the chief; every family can be seen from the centre and can see it; the cattle are safe inside; the single gate is guarded; a stranger knows at once where honour sits and where to go. The fence does not confine the village. It arranges it, so that every part knows its relation to every other, and the freedom of each household, to build, to face, to belong, exists because of the ring and not despite it. That is what a constraint is in a brief. It arranges the answer so that every sentence knows what it is for.

Here is the same request without and with the fence.

```text
Explain to my staff how the new leave policy works.
```

```text
Write the staff notice for our new leave policy. Readers: 14 employees of
a printing business in Tema, from the press operators to the accountant;
assume they know nothing about the old policy's details and are mainly
worried about whether they lose anything. Form: one page, five short
paragraphs, no headings, no bullet points. Cover: annual leave is now 21
working days (was 15), it accrues monthly, up to 5 days can carry to the
next year, requests go to Ama two weeks ahead, and sick leave is
unchanged. Leave out: the legal references, the history of why we
changed, and anything about management's reasons. Do not use the words
"streamline", "going forward", "please be advised" or "we are excited".
Open with the thing they gain.
```

The first produces an explanation, competent and shapeless, that your accountant finds patronising and your press operator finds long. The second produces the notice, and I want you to notice how little of it is about what to say and how much is about the fence: who is reading, how long, what shape, what to omit, which words are barred, where to begin. The facts take two lines. The fence takes eight. And the answer fits, because every choice Claude would have made by default has been made by you.

I want to press on one of these, the words to avoid, because people are shy of it and should not be. Every writer, human or machine, has tics, and a machine trained on the whole world's text has the whole world's tics averaged, which is why so much machine writing sounds the same. You are permitted to forbid them. "Do not begin with 'Certainly'. Do not end with an offer to help further. Do not use 'delve', 'tapestry', 'landscape' or 'navigate' as metaphors. No exclamation marks." The result is instantly less generic, and you will find your own list grows as you notice what grates. The Ba-ila did not merely say where houses go; they said where they do not, and the gaps are part of the plan.

There is a deeper reason constraints improve the work, and it is worth seeing because it applies to your own thinking as much as to Claude's. To state a constraint, you must know what you want, and knowing what you want is the hard part of any task. The person who writes "under 120 words, no bullet points, open with what they gain" has done the real work before the model begins; the model merely fills a shape already decided. Many people discover, in the act of writing the fence, that they did not know what they wanted until they had to say what they did not. The constraint is a thinking tool first and an instruction second. And the result is not merely more to your taste; it is checkable, which Part V will make much of: "under 120 words" is a thing you can count, and "concise" is not.

One warning, so that you do not overbuild. The fence must have a gate. Constrain the form, the audience, the length, the exclusions; leave the craft free. If you specify every sentence you have written the thing yourself and gained nothing. The Ba-ila fixed where the houses stand and left each family to build its own; the master at Suame fixed the test and left the apprentice his hands. Constrain what you know and free what you do not, and the answer will be both yours and better than you could have made alone.

It is one of the oldest truths of making, and we meet it in a new medium: the sonnet is fourteen lines, the kente strip is four fingers wide, the village is a ring, and in each case the limit is where the beauty gathers. A mind that can write anything will, left free, write the average of everything. Give it a fence, and it will build you a village in which every house faces home.

```claude-exercise
//! task: Take a request you have made to Claude that came back shapeless or too long, and ask it again with a fence: a word or paragraph limit, the exact form, the reader and what they know, three things to leave out, and at least three words or phrases that are forbidden.
//! check: The answer respects the limit (count the words or paragraphs yourself) and the forbidden words do not appear.
//! check: At least one thing you listed under "leave out" was present in the unfenced answer and is absent now.
//! check: Writing the fence made you decide something about what you wanted that you had not decided before you started.
//! hint: Every constraint you leave unstated is answered by the average; the fence replaces averages with your decisions.
```

### Letter 10: On the Role and the Elder's Charge

Dear Reader,

We have given Claude the job, the pattern and the fence. There remains one thing a master gives an apprentice before the work begins, and it is not an instruction about the work at all. It is an instruction about who the apprentice is to be while doing it. "Today you are the one who checks, not the one who builds." "Today you are the customer's friend, not mine." The job is the same; the person doing it has been told what office they hold and what that office demands. This letter is about giving Claude an office.

The plain form of it is a sentence at the top of your message: "You are an editor at a small Nairobi publisher of business books." Why should such a sentence change anything? Recall what Claude is, from Letter 1: a reader that writes, continuing the text in the most fitting way. The whole library it learned from contains editors and engineers and midwives and sceptics, and each kind speaks differently, notices different things, and holds different things to be faults. When you name the office, you tell it which part of that library the continuation should be drawn from. An editor reads your paragraph for rhythm and redundancy. A lawyer reads it for what it commits you to. A tired teacher reads it for whether a sixteen-year-old would follow. The paragraph has not changed. The reader has, and the reader decides what counts.

But here is the thing the practitioners know and the beginners miss. A role without standards is a costume. "You are a world-class expert" does almost nothing, because the library is full of people calling themselves experts and the phrase carries no instruction about what to do. What changes the answer is the charge that comes with the office: what this editor cares about, what she refuses to let pass, what she does when she is unsure. Compare two openings for the same task, which is to review a one-page proposal to a cooperative for a maize mill.

```text
You are an expert business consultant. Review my proposal.
```

```text
You are a sceptical loan officer at a Kenyan cooperative bank who has
seen forty maize-mill proposals and funded six. Your standards: every
number must have a source or be marked as a guess; the repayment plan
must survive one bad harvest; you do not praise, you list what would
make you say no, in order of seriousness. Review the proposal below.
```

The first produces a page of encouragement with the word "robust" in it. The second produces something you can use: "The price per bag of 3,800 shillings is given without a source and is above the three-year average; the plan assumes the mill runs at eighty percent of capacity from month one, which no new mill does; there is no line for the miller's wages." Observe that the second prompt is not cleverer. It is more honest about what you want: not a consultant's blessing but a loan officer's objections, and it says what a good objection looks like.

Among the Akan, when a new chief is installed, the elders do not simply hand him the stool and leave him to find out what chiefship means. They stand before him and recite the charge: he is not to act on his own counsel alone, he is not to call his people fools, he is not to be greedy, he is never to say "I have no time", and the list continues, each item a standard against which his conduct will be measured for as long as he sits. The charge is spoken once, before any case comes before him, and it binds every case. A chief who later rules badly is not told "that was a bad ruling"; he is reminded of the charge. The people have a text to appeal to, and so does he. That, Reader, is the office with its standards, and it is why the installation takes a day and the stool takes a minute.

Now the structural identity. The charge given at installation IS what programmers call a system prompt, and in the Projects feature of the Claude apps, where you can set standing instructions for a whole workspace, it is exactly what those instructions are. In each case there is a text that is set once, before any particular request; that is in force for every request that follows; that names the office and the standards rather than the task; and that is what you point to when the behaviour drifts. The elders could have told the chief how to judge each case as it arrived. They chose instead to tell him once who he was to be, because a standing charge is cheaper than a thousand corrections, and because it lets the chief himself check his own conduct against it. When you write a Project's instructions, you are the elders. When you put a role and its standards at the top of a single chat, you are giving a charge that lasts for that one sitting. The mechanics differ; the principle is one.

Some practical counsel. Write the standards as things the role does and refuses, not as adjectives: "flags every number without a source" rather than "is rigorous". Give the role a reason to disagree with you, because a model asked to be helpful leans toward agreement, and the sceptic's office is the cure for that. Name what the role should do when it is uncertain, since otherwise it will guess in the confident voice of Letter 5. And when you need two offices, hold two sittings: ask the editor in one message and the lawyer in another, or ask explicitly for "first the editor's view, then the lawyer's", because a single voice asked to be everyone at once becomes no one in particular.

It is a strange and beautiful fact that a machine made of arithmetic can be installed in an office by a paragraph, and will then hold itself to the charge you spoke, the way the chief holds to the words the elders recited. The oldest technology of good governance, telling a person who they are before telling them what to do, turns out to be the technology for this as well.

```claude-exercise
//! task: Choose a task you actually have this week (a CV to tighten, a message to a difficult customer, a lesson to prepare) and give it to Claude in two fresh chats: in the first with no role, in the second opening with a role and three standards written as things that role does and refuses.
//! check: The second answer judged your work against a standard you named, in words you can point to.
//! check: The first answer did at least one thing the role would have refused (praised, guessed a number, used a word you banned).
//! check: You can name the one sentence of your charge that caused the biggest difference between the two answers.
//! hint: A role without standards is a costume; the standards are the charge, and the charge is what changes the answer.
```

### Letter 11: On Iteration and the Second Pass of the Plane

Dear Reader,

Nobody gets the brief entirely right the first time, and the previous letters may have left you with the impression that they should. Let me correct that. The brief gets you a good first draft; what gets you the finished thing is what you do with the first draft, and here the beginners and the practitioners part company completely. The beginner reads the draft, feels it is not right, and types "no, make it better", or deletes the chat and starts over with a longer prompt. The practitioner reads the draft and tells Claude exactly what is wrong, exactly what is right, and what to do next. The difference in outcome is not small. It is the difference between a plank and a table.

Go to the furniture makers at Anloga Junction in Kumasi and watch one of them dress a board. He does not use one tool. He takes a jack plane first, set coarse, and runs it along the grain to take off the saw marks and the worst of the twist; the shavings come thick and the surface is left rough but true in its general line. Then he takes a smoothing plane, set fine, and goes over the same board again, and the shavings come thin as paper and the surface comes up flat. He may take a third pass with a scraper. At no point does he throw the board away because the first pass left it rough. The first pass was supposed to leave it rough. Its job was to get the board close enough that the second pass had something to true.

That is iteration, and the conversation with Claude is the bench it happens on. Suppose you asked for a message to your customers announcing that your prices rise next month, and the draft came back correct and lifeless. Here is the beginner's second message and the practitioner's.

```text
This doesn't sound like me. Try again.
```

```text
Too formal; we write to our customers the way we talk to them in the
shop. Keep the second paragraph exactly as it is, the reason for the
rise is right. Cut the first sentence entirely and open with the
date. Make the last line a question that invites them to reply.
Keep it under 80 words.
```

The first message tells Claude only that the board is rough. It will take another pass, but blind, and may plane away the parts that were already good. The second message is the set of the blade: it says where the wood is high (the formality, the opening), where it is already true (paragraph two, protected by name), and what the surface should look like when done (a question at the end, eighty words). Claude re-reads the whole conversation each turn, as Letter 2 taught, so the draft it is working on is before it, and your corrections land on that draft rather than on a blank page. The second draft keeps the paragraph you protected word for word, because you told it to, and changes only what you named.

There is a second move the practitioner makes, and it is to ask for variants rather than a single revision when the question is one of taste rather than correctness. "Give me three versions of the last line: one warm, one plain, one that mentions the loyalty discount." You then do what only you can do, which is prefer. Three variants cost almost nothing to produce and they move the decision from Claude's judgement to yours, which, as we shall say more than once in this book, is the ceiling of the whole enterprise. And when you have chosen, say so: "The second. Now put it in." The conversation then holds a record of what you liked, and the drafts that follow lean toward it.

Here is the isomorphism in full. The plane works by reference to the surface that is already there. Its sole rides on the wood, and its blade removes only what stands above the sole's line; it cannot touch the low places, and it cannot work at all without a surface to ride on. The first pass is not a failure that the second pass repairs. It is the reference the second pass requires. Iteration with Claude has exactly this structure: the first draft is the surface, your correction is the blade set to a depth and a place, and the second draft is the same board with less standing proud. The precision of the correction is the depth of the cut. "Make it better" is a plane with no blade in it; it rides over the board and takes nothing. "Keep paragraph two, cut the opening, end with a question" is a blade set to a thirty-second of an inch at a known place, and it takes exactly that.

When should you abandon the board? Letter 2 gave the rule and iteration sharpens it. If three corrections in a row have not moved the draft toward what you want, the conversation has usually filled with your frustration and Claude's apologies, and each turn is re-reading that mess. Then take the best draft you have, open a fresh chat, paste it with a clean brief, and plane from there. You are not starting over. You are carrying the board to a clean bench. The carpenter does the same when the shavings have piled so deep around his feet that he can no longer see the line.

There is a quiet lesson about yourself in all this. To say precisely what is wrong with a draft, you must know precisely what you want, and most of us discover that only in the act of reading something that is almost right. The first draft is not merely Claude's work; it is the instrument by which you find out your own mind. The carpenter learns the board by planing it. You learn your intention by correcting the draft, and by the third pass you know things about the message to your customers that you could not have put in the brief, because you did not know them yet.

```claude-exercise
//! task: Ask Claude for a first draft of something short you need (a notice, a message, a paragraph of a letter), then improve it in exactly three turns, each turn naming what to keep by position, what to change and how, and finish by asking for three variants of the last line and choosing one.
//! check: Each of your three correction messages names at least one part to keep and at least one specific change (a place and what to do there), and none of them says only "better" or "again".
//! check: The third draft contains the parts you protected word for word.
//! check: You chose one of the three variants and can say in one sentence why, in words about the text and not about Claude.
//! hint: The shaving tells the carpenter where the wood is high; your message must tell Claude where, or the plane rides over the board and takes nothing.
```

### Letter 12: On Asking It to Ask and the Palaver Before the Work

Dear Reader,

Everything in this Part so far has had you speaking and Claude answering. I want now to reverse the direction, because the single habit that most separates the people who get what they need from the people who get something plausible is that the first group lets Claude ask questions before it begins. It sounds like a small thing. It is the palaver before the work, and the societies of this continent have known for a very long time why the palaver comes first.

Consider what happens when you give a large task in one line: "Write me a proposal to the district assembly for a borehole in our village." Claude, which cannot see your village, must now decide alone how deep the water table is, how many households there are, what the assembly funds and what it does not, whether you have a water committee, whether you want to sound humble or confident. It will decide all of these by continuing in the most usual way, and the usual village is not yours. You will receive a proposal that is correct in form and wrong in every particular, and you will spend an hour fixing particulars you could have supplied in two minutes if asked. So ask to be asked.

```text
I need a proposal to the Kwahu East district assembly for a borehole
in my village. Before you write anything, ask me the questions you
need answered to do this well. Ask them all at once, numbered, then
wait for my answers.
```

What comes back is a short list: how many people and households, what the current water source is and how far, whether a committee exists and who signs, what the assembly's typical grant size is, whether you have a quotation from a driller, what tone the assembly responds to, and the deadline. Several of these you would not have thought to say. One or two you may not know, and that too is useful, because you have learned what the proposal needs before writing it rather than after. You answer in a few lines each, and only then does the work begin, and it begins from your village.

The second half of the habit is to let it plan before it acts. For anything longer than a page, say: "Before writing, give me the plan in ten lines: the sections and what each will argue. Wait for me to approve." You will read the plan in thirty seconds and see that section four argues from cost savings when the assembly cares about health outcomes, and you will say so, and the plan changes, and then the proposal is written once. The plan you can correct costs a sentence to fix. The draft you must redo costs the draft. This arithmetic is why practitioners who look slow at the start finish first.

A related instruction is to ask Claude to think before it writes: "Think this through step by step before giving your answer," or simply "reason it out first." The reason this works is not magic, and the programmer's account of it is in Letters on the Sovereign Intelligence; for our purposes it is enough to know that the reasoning Claude writes becomes part of what it reads when it writes the answer, so that it works from its own notes rather than leaping. The models can reason before they write, and the effort choice of Letter 6 governs how much of it they do; but telling it in words that the question deserves care still shapes the care. In Claude Code, the programmer's tool whose door the last letters of this book open, there is even a word, ultrathink, that you type in a prompt to ask for deeper reasoning on that turn. For the rest of us, plain words do: think first, plan first, ask first.

Under the palaver tree the matter is talked out before anyone lifts a hoe. Among the Igbo, whose saying "Igbo enwe eze" declares that the Igbo have no king, nothing of consequence was done in a village without the assembly hearing it, and the assembly did not merely approve or refuse: it asked. Whose land does the path cross? Who will feed the workers? What did the neighbouring village do when they tried this? The questions were the work's first stage, and a man who skipped them and started digging was not thought decisive but foolish, because the palaver would happen anyway, after the fact, over a half-dug path across the wrong man's land. The order of operations was the whole wisdom: talk, then build, and build once.

The structural identity is exact. The palaver is a procedure for moving the discovery of unknowns to the point where they are cheapest to resolve, which is before any material has been committed. The questions Claude asks you are the same procedure applied to a draft: every question it asks before writing is a particular it would otherwise have guessed, and every guess would have been a thing you fixed afterwards, in a draft that other things depended on. The palaver tree and the numbered list of questions are one mechanism in two media: in both, the cost of a correction rises steeply once the work has begun, and so a wise process spends words before it spends work. The village that talks for an afternoon and digs for a day finishes before the village that digs for a day, argues for a week, and digs again.

There is a dignity in this that I do not want you to miss. To ask Claude to ask you is to insist that your situation matters, that the usual answer is not your answer, and that you are a party to the work and not a customer of it. The machine that can write a proposal in eight seconds will, if you let it, first spend those seconds finding out what you know that it does not. That the most capable writer ever built should begin by asking the person in the village is, I think, exactly the right order of things.

```claude-exercise
//! task: Take a task you would normally fire off in one line (a plan, a letter, a budget, a lesson) and instead tell Claude to ask you its questions first, all at once and numbered, then to show a ten-line plan and wait, and only then to do the work.
//! check: Claude asked at least two questions you had not thought to say in your one-line version.
//! check: You changed at least one line of the plan before the work was written, and the finished work follows the plan as you corrected it.
//! check: The finished work needed fewer corrections than the last thing of this kind you asked for in one line.
//! hint: The plan you can correct costs a sentence; the draft you must redo costs the draft.
```

### Letter 13: On Clarity and the Secret That Is Not a Trick

Dear Reader,

We have reached the end of the Part on the brief, and I owe you the thing I promised at the start of it: the secret. People search for it under the name "prompt engineering", and there are now many pages on the web that sell it, lists of magic phrases that are said to unlock the machine. "You are the world's foremost expert." "Take a deep breath." "I will tip you." I have read a good many of these lists, and I can tell you what the people who get the best results from Claude know, which is that there is no magic phrase. The secret is that the people who get the best answers are the people who know what they want and say it. Everything in Letters 7 through 12 is a form of that one sentence.

Let me show you the whole Part in a single pair of prompts. A teacher in Jos wants help with a lesson.

```text
Make me a great lesson on fractions, be creative and engaging!!
```

```text
I teach Primary 5 in Jos, 38 pupils, 40 minutes, no projector, one
chalkboard. Tomorrow's lesson: adding fractions with different
denominators. They can already add fractions with the same
denominator and can find the LCM of two numbers. Give me: one
opening problem from market life they can argue about for three
minutes, the one idea I must get across in a sentence, two worked
examples for the board, five exercises in rising difficulty, and one
question to end on that shows me who got it. Plain English, no
jargon they have not met. Fit on one side of A4 when I print it.
```

The first prompt contains two adjectives and two exclamation marks and no information. Claude will produce a lesson for a classroom that does not exist, with group activities for a room that has no space for them and a video the teacher cannot show. The second prompt contains no adjectives about the answer at all. Look at what it does contain. The job and its form (a lesson, on one side of A4, with six named parts). The audience and their level (Primary 5, what they already know). The constraints (forty minutes, no projector, one board, no jargon). What good looks like (a problem they can argue about, a question that shows who got it). It even has an example in miniature, since "from market life" shows the kind of problem wanted. The second prompt is the brief of Letter 7, the example of Letter 8, the fence of Letter 9, and it needed no role because the standards were in the request itself. It is not clever. It is clear. And Claude, reading it, has nothing to guess.

Now why should clarity be the secret, rather than some phrase? Return to what Claude is. It continues text in the most fitting way. Every word you write narrows the space of fitting continuations. An adjective like "great" narrows it hardly at all, because almost everything in the library claims to be great; a fact like "38 pupils, no projector" cuts away whole continents of unfitting lessons at a stroke. The phrases on the magic lists are adjectives in disguise. They tell the machine to be good, which it was already trying to be, and tell it nothing about what good is here. The teacher's second prompt tells it exactly what good is here, and so the continuation lands.

The Yoruba have a proverb for this: "Àbọ̀ ọ̀rọ̀ la ń sọ fún ọmọlúwàbí, tó bá dénú rẹ̀ a di odindi." Half a word is spoken to the well-bred person; when it reaches inside them, it becomes whole. The proverb praises the hearer, who completes the half-word with understanding. Claude is such a hearer, perhaps the most able one that has ever existed, and this is exactly where the beginner goes wrong: they hear "half a word is enough" and conclude that any half will do. It will not. The proverb's half-word is the right half, the half that carries the intent, which the wise hearer can complete because the speaker chose it well. "Great lesson" is not half a word; it is no word. "Primary 5, no projector, adding unlike denominators, one side of A4" is the half-word of the proverb, and Claude makes it whole.

So prompt engineering is an old craft wearing a new name, and the craft is the clear request. It is the telegram, where every word cost money and so every word carried weight. It is the letter to the ministry, which the clerk will act on exactly as written and no further. It is the list you give a child sent to the market: not "buy good things for dinner" but "two cups of beans, one onion, palm oil for fifty naira, and come back with the change." The child, like Claude, will do well or badly in exact proportion to the list. The isomorphism is complete: in every case there is a capable agent who cannot see your mind, a message that is the only bridge, and an outcome bounded above by what the message contained. The griot of Letter 1 who can tell any tale, the apprentice of Letter 7 who can fix any car, the ọmọlúwàbí of the proverb who completes any half-word, each is limited not by their capacity but by the half you gave them.

The practical consequence is a discipline, and I will give it to you plainly. Before you send a request that matters, read it back and ask: if a brilliant stranger received only this and nothing else, could they do what I want? Not "would they try"; could they, from this text alone, produce the thing I am picturing? If not, the gap is yours to close, and it will be closed with facts, not adjectives: who it is for, what form, what is already true, what must be left out, what good looks like. The gap you do not close in the request you will close afterwards, in corrections, at greater cost, as Letter 12 showed. The people who seem to have a gift for this have no gift. They have the habit.

There is a kind of justice in it that moves me. One might have expected a machine of this power to reward the cunning, the ones who found the hidden levers. Instead it rewards the ancient virtue of the clear speaker, the one who knows their own mind and says it plainly to another. The oldest human skill, to say what you mean so that another can act on it, turns out to be the whole art. The machine did not change what a good request is. It only made the cost of a bad one visible and the reward of a good one immediate, and in doing so it has made honest, careful speech the most powerful thing a person can type.

```claude-exercise
//! task: Scroll back through your chats and find the worst request you made this month, the one that got you a plausible answer that was not what you wanted. Rewrite it with no adjectives about Claude's abilities, stating who it is for, in what form, what is already true, what to leave out and what good looks like, and run both the old and the new in fresh chats.
//! check: The rewrite contains no phrase that tells Claude to be good (expert, creative, brilliant, careful) and at least one sentence that says what a good answer would contain.
//! check: The new answer was usable with fewer corrections than the old one, and you can say how many.
//! check: You can name the one fact missing from the old request that, once supplied, made the biggest difference.
//! hint: There is no phrase that substitutes for knowing what you want; the half-word the proverb praises is the half that carries the intent.
```

## Part III: Eyes and Hands

### Letter 14: On Files and the Document Given, Not Described

Dear Reader,

Until now, everything Claude has known about your situation has arrived through your fingers. You typed the brief, you described the problem, you summarized the document. This Part gives Claude eyes and hands of its own, and we begin with the simplest and most neglected of them: the ability, in the apps that offer it, to be handed the thing itself. A contract, a bank statement, a spreadsheet, a photograph of a page, a screenshot of an error. Where this is available, the single largest improvement most people can make to their work with Claude is to stop describing documents and start giving them.

Why should it matter? You know your contract; you can tell Claude what it says. But consider what your telling consists of. You read the contract once, some months ago; you remember the parts that struck you; you now summarize those parts in your own words, in the order they come to mind, leaving out what seemed routine. Your description is a document three times removed from the page: what the paper says, filtered through what you understood, filtered through what you remembered to mention. The clause that will matter is very often in the part that seemed routine, and so it is in none of the three. When you give Claude the document, there is no filter. It reads the whole thing, including the part you skipped, and it can quote the clause rather than paraphrase your memory of it.

Here is what the difference looks like. A tenant in Lagos is thinking of leaving her flat early.

```text
My tenancy agreement says I need to give notice and there is
something about the deposit. Can I leave early?
```

```text
Attached is my tenancy agreement. I am the tenant. I want to leave
four months before the end of the term. Tell me: what notice I must
give and in what form; what happens to my deposit if I leave early;
what the landlord may deduct from it; and any clause that is unusual
for a Lagos residential tenancy. For each answer, quote the clause
number and its words.
```

To the first, Claude can only say what tenancy agreements usually say, which it will do fluently and which may be wrong for hers. To the second, it answers from her agreement: that clause 9.2 requires written notice of two months delivered by hand or registered post, that clause 11 provides for forfeiture of one month's rent from the deposit on early termination, that clause 14.3 permits deductions for "reinstatement to original condition", which is unusually broad and which she should ask about, and it quotes each. She did not know clause 14.3 was there. It was in the part that seemed routine.

Any lawyer who has practised for a week will recognise this. A client walks in and says, "My contract says I can't be fired without three warnings." The lawyer's first words are not advice. They are: "Bring me the contract." Not because the client is lying, but because the client's sentence is an interpretation, and the lawyer has learned that the paper and the client's account of the paper differ in exactly the places where the case will be won or lost. The lawyer reads the clause the client did not think mattered. The lawyer notices the definition on page one that changes what "warning" means on page six. The paper is primary evidence; the account is hearsay about the paper; and a profession that lives by the difference refuses to proceed on the second when the first is in the client's bag.

The isomorphism is complete, and I want you to see every joint of it. The lawyer's insistence on the document and the practitioner's habit of uploading it are the same act for the same reason: in both, a capable reader is being asked to reason about a text, the person asking has a summary of that text in their head, and the summary was made by someone who did not yet know which parts would matter. Giving the document moves the reading from the person who read it once in the past to the reader who is about to answer the question, and that reader, whether lawyer or Claude, reads with the question in hand, which is the only way to find the clause that answers it. Every one of the three filters is removed at once. What remains is the paper and the question, which is what the answer should have been built from all along.

The same holds beyond contracts. Give the bank statement, not "I think I spent too much on transport last month": Claude can add the column and tell you the figure. Give the spreadsheet of sales, not a description of its layout: it can see the layout. Give the screenshot of the error on your phone, not your transcription of the error, because the part you thought was noise is often the part that names the fault. Give the syllabus, the recipe, the letter from the ministry, the quotation from the driller. Where the apps take files, the rule is: if it exists as a document, hand over the document.

Two cautions belong here, and both are taken up at length later in the book. First, a file enters the calabash of Letter 3; a long document fills the context, so when you can, give the pages that matter rather than the whole archive, and say which pages they are. Second, and more important, Claude will quote your document, and a quotation looks authoritative, so check the quotation against the page before you act on it, as Letter 26 will insist; and give nothing you cannot afford to have read, as Letter 30 will insist. The lawyer locks the file in the cabinet. You should know where yours is going.

I find something quietly wonderful in this, and it is not the technology. It is that the oldest discipline of careful reasoning, insisting on the primary source over the report of it, which the scholars of Timbuktu practised with manuscripts and judges practise with evidence, turns out to be the discipline that makes a machine useful too. The document was always better than the description. We now have a reader fast enough to make the difference felt in seconds.

```claude-exercise
//! task: Take a real document from your own life (a contract, a bill, a bank statement, a syllabus, a letter from an office) and, in an app that takes files, give it to Claude with three questions that can only be answered by quoting it, asking for the quoted words and their location each time.
//! check: Each of the three answers quotes a passage you can find on the page, and each quotation matches the page when you compare them.
//! check: At least one answer told you something about the document you had not noticed or had forgotten.
//! check: You asked one of the same questions in a fresh chat, describing the document from memory instead of giving it, and the answer was less specific or wrong in a way you can name.
//! hint: The lawyer asks to see the paper because your summary has already decided what matters, and it decided before you knew the question.
```

### Letter 15: On Images and the Eye That Reads a Photograph

Dear Reader,

The last letter had you hand Claude a document. Now hand it a picture, because Claude, in the apps that take images, looks at photographs, and what it does with them is one of the more surprising capacities we shall meet in this book. Point your phone at a receipt, a whiteboard, a leaf, a circuit board, a page of your grandmother's handwriting, a street sign in a language you do not read, and ask. It will tell you what it sees, read what is written, explain what the diagram means, and often do it well. This letter is about what it is good at, where it goes wrong, and why the two have the same cause.

Begin with what works. Reading text in a photograph, printed or handwritten, is something Claude does well: a receipt is transcribed, a page of notes is typed up, a sign in Arabic is translated. Describing a scene is reliable: what is in the picture, where, in what state. Explaining a diagram is good: a circuit, a flowchart on a whiteboard, a floor plan, a graph from a report. Identifying the general kind of thing is good: that is a cassava leaf, that is a fuse box, that is a Yoruba talking drum. Where it is weakest is wherever exactness of the eye is required: counting many small things, reading very small or blurred text, judging precise measurements, telling near colours apart, and saying what is at the very edge of a crowded picture. It tends to estimate where it should count, and it tends to fill in what it cannot quite see with what is usual. Hold that last phrase; it is the key to the whole letter.

Here is the practitioner's way to ask, which builds the check into the question.

```text
Here is a photo of a receipt from the supermarket. Transcribe every
line exactly as printed: item, quantity, price. Then add the prices
yourself and give me your total. Then tell me the total printed on
the receipt, and say whether they match. If any line is hard to read,
mark it with a question mark rather than guessing.
```

Observe three things in this prompt. It asks for a transcription rather than a summary, so that each line can be checked against the paper. It asks Claude to compute a total and compare it with the printed one, so that a misread digit shows up as a mismatch rather than hiding. And it tells Claude what to do when the eye fails: mark, do not guess. That last instruction is the one most people omit, and it is the one that turns a confident misreading into an honest question mark.

Now the pharmacist. In every town on this continent there is a pharmacy counter where a woman takes a prescription written in a doctor's hand that no untrained person could read, glances at it, and reaches for the right box. How does she read it? Not with her eyes alone. She reads the shapes of the letters, yes, but she also knows which drugs exist, which are prescribed for the complaint the patient has just described, what doses are usual for a child of that size, and what this particular doctor's hand looks like because she has filled his prescriptions for years. Where the ink is ambiguous, her knowledge decides. That is why she can read what you cannot. And it is exactly why, once in a long while, she reads what the doctor did not write: a dose that is usual where he meant an unusual one, a drug name that fits the shape where he meant its neighbour on the shelf. The good pharmacist knows this about herself, and when the ink and the usual disagree, she telephones the doctor.

The isomorphism holds in every part. Reading is not seeing; it is continuation. The eye delivers shapes, and knowledge completes them into letters, words, numbers and meanings, and the completion is drawn from what is usual. The pharmacist and Claude read handwriting by the same mechanism, and they fail by the same mechanism: where the picture is ambiguous, what is usual wins, silently, in the same confident voice as a correct reading. The gift and the risk are one faculty. It is the reason Claude can read your grandmother's letter, and the reason the total on the receipt must be checked against the paper when the money matters. The pharmacist's telephone call to the doctor is your glance at the photograph. Both exist because the reader knows that knowledge fills gaps, and that a filled gap looks exactly like a seen fact.

Let me give two more uses, since the receipt may make this seem a clerical skill. A farmer near Kisumu photographs a cassava leaf with yellow mottling and asks what is wrong. Claude will describe the symptoms, say they are consistent with cassava mosaic disease, explain how it spreads by whitefly and infected cuttings, and say what is usually done; and it will, if asked, say that a leaf photograph cannot distinguish every cause and that the extension officer should confirm. That is a good answer: knowledge brought to a picture, with its limit named. A student in Bamako photographs the whiteboard at the end of a lecture, a tangle of equations and arrows, and asks Claude to type it up and explain the step between the third and fourth line. It will, and the student has notes. In neither case did the picture need to be described in words. The picture was the words.

And there is this, which I offer as the awe of the letter. For all of human history, to have a text read to you required a reader who happened to be present and happened to know the script. The woman in the village with a letter from a son abroad waited for the teacher to pass. The farmer with a label in a language he did not read guessed. There is now, on a phone in that same village, a reader of every script and every diagram, who will read the label, the letter, the leaf, and will, if you ask it, tell you where its eye was unsure. It makes mistakes the way every reader does, by knowing too much. That is a very old kind of fallibility, and it is a very new kind of gift.

```claude-exercise
//! task: Photograph a receipt or a handwritten page and ask Claude to transcribe every line, mark any it cannot read with a question mark rather than guessing, total the figures, and compare its total with the printed one; then photograph something with more than twenty similar items (eggs in a crate, chairs in a hall, names on a list) and ask it to count, and count yourself.
//! check: You compared every transcribed line with the paper and know how many were wrong (zero is a result; write it down).
//! check: You have Claude's count and your own count of the twenty-plus items, and know the difference.
//! check: You can name one place where Claude filled in what was usual rather than what was on the page, or you can state that you looked for one and found none.
//! hint: It reads the way the pharmacist reads, with knowledge filling what the eye cannot see, which is both the gift and the risk; the check is the glance at the paper.
```

### Letter 16: On the Living Web and the Scout Sent to Look

Dear Reader,

Letter 5 taught you a hard fact: Claude knows what was in the library it read, up to the day the reading stopped, and nothing after. The price of cement in Accra this morning, yesterday's exchange rate, the result of last night's match, the current version of a piece of software, none of these is in the library, and if you ask without giving it a way to look, it will either tell you so or, worse, tell you the price from the year it stopped reading in the same voice it would use for today's. This letter is about the way to look. In the apps where the feature is on, Claude can search the web, read what it finds, and answer from that. The difference between an answer from the library and an answer from the web is the difference between memory and sight, and you must learn to tell which you are getting.

Think of the caravans that crossed the Sahara between the Niger bend and the Maghreb for a thousand years. The caravan leader knew the route; he had crossed it twenty times, and his knowledge of wells and pastures and the prices at Agadez was real and hard-won. But he did not stake the caravan on it. Before each stage he sent a scout ahead, a rider on a fast camel, to look at the next well and come back. The leader's memory said the well was good; the scout said whether it was good today. When the two disagreed, the scout won, because memory is of the past and the well is in the present. A leader who trusted his memory over his scout lost caravans. One who had no scout and did not know it, who thought his memory was sight, lost them faster.

Here is how you send the scout.

```text
Search for the current retail price of a 50 kg bag of cement in
Accra. Give me at least three sources with the date of each. Separate
clearly what you found just now from anything you are recalling from
memory, and give me the links so I can check.
```

What comes back, when the feature is on, is different in kind from an ordinary answer. It names where it looked: a building-supplies price list, a news report on cement prices, a retailer's page. It gives dates. It gives a range rather than a single figure, because the sources differ, and it says why they differ. And if you asked it to separate, it will say, for instance, that the figures are from this week's pages and that its own memory had an older, lower price, which it is not using. That last sentence is the whole lesson in one line. The scout has returned, and the leader has set his memory aside.

Now the distinction I most want you to carry. A fact Claude fetched has a source and a date. A fact Claude knows has neither; it has only the confidence of the library, which, as Letter 5 showed, is the same confidence whether the fact is true or stale or invented. So when an answer contains numbers that matter, ask: "Which of these did you find just now and which are from memory?" A well-run search answer will tell you, and the ones from memory are the ones to doubt. Better still, ask for the separation in the first place, as the prompt above does. Make the scout report in the scout's voice and the leader in the leader's, and never let them blur into one.

The scout can be fooled, and so can this. The web contains pages that are wrong, pages that are old but undated, and pages written to sell. Claude reads what it finds and may be deceived by it, exactly as a scout who meets a stranger at the well and takes his word about the next one. The remedy is the one the caravan used: a second scout, and your own eyes. Ask for more than one source. Open the link and look at the page yourself, which is a minute's work. Notice the date. If three sources agree and are from this month, you have something. If one blog from an unknown year says it, you have a rumour. The search gives you sight, but it gives you the sight of a scout, who was there but who is not you.

The isomorphism is this. Both the caravan and your conversation contain two kinds of knowledge that look identical when spoken and are utterly different in nature: knowledge of how things were, which is memory, and knowledge of how things are, which is report. The caravan's institution of the scout exists to keep the second kind flowing and to keep it distinct from the first, and its discipline is that the scout names what he saw and when. Web search is the same institution: a procedure for bringing the present into a mind that otherwise holds only the past, and its discipline is the same, the source and the date. The leader who confuses memory with sight and the person who takes a recalled price for a current one are making the same error, and the scout's report, with its "I saw this at that well this morning", is the same cure. It is not that Claude with search knows more. It is that it has been somewhere, and can say where.

This matters for more than prices. Documentation for software changes with every version, and an answer from memory about how to configure a program may describe a menu that moved two years ago; ask it to search the official documentation and quote it. News changes by the hour. Regulations change, and the fee for a passport in Nairobi is whatever the immigration department's page says today, not what the library said. Whenever the answer to your question has a date on it, that is, whenever it could have been different last year, send the scout, and make him name the well.

There is an old awe in this and a new one. The old is the scout himself: a civilisation crossing the largest desert on earth by the discipline of looking before trusting. The new is that the same discipline now sits in your pocket, and that a question asked in Bamako is answered from pages written this morning in Lagos and London and Nairobi, each one named so that you can go and stand at the well yourself.

```claude-exercise
//! task: Choose a question whose answer has changed in the last year (a price, an exchange rate, a fee, the current version of something, a result). Ask it once in a fresh chat telling Claude not to search and to answer only from what it knows, saying how old that knowledge is; then ask again with search on, asking for three sources with dates and a clear separation of what it found from what it recalled.
//! check: The second answer names at least three sources with dates, and you opened at least one and found the figure on the page.
//! check: The first answer either said plainly that it could not know the current value, or gave a value that the dated sources contradict.
//! check: You can state which figures in the second answer were fetched and which, if any, were from memory, because the answer told you.
//! hint: The leader remembers the route; the scout saw the well this morning; the discipline is that the scout names the well and the hour.
```

### Letter 17: On the Browser and the Hands in Your Own Chrome

Dear Reader,

Search gave Claude eyes on the public web. There is a further step, and it should be approached with the respect due to anything that can act in your name. Claude in Chrome is an extension for Google Chrome, offered on the paid plans and, as I write, in beta, which lets Claude work inside your own browser: open pages, read them, click, fill in forms. The word "own" is the one to attend to. This is not Claude browsing a public page as a stranger. It is Claude in the browser where you are already signed in to your email, your bank, your shop's dashboard, your university portal. It has, while it works, the hands you have. That is why it is useful and that is why this letter is as much about boundaries as about capability.

What is it good for? The tedious tasks that live across many pages. You want to compare three flights from Lagos to Accra on three sites and see them side by side; it opens the sites, reads the fares, and brings back a table. You need to fill a long registration form on a government portal from details in a document you have; it fills the fields, and you check them. You want to know whether your supplier's site has updated its price list, or whether the article you read last week has been changed. You want every listing of a two-bedroom flat in a district of Nairobi under a certain rent, from four property sites, with the links. Each of these is an hour of clicking that you have done many times, and each is a thing a careful clerk could do with your instructions and your file.

Here is how the brief for such a clerk reads.

```text
Open these three flight sites, one after another. For each, find the
cheapest economy fare from Lagos to Accra on the 14th, returning the
18th, for one adult. Note the airline, the times, the price and the
baggage allowance. Put all three in a table. Do not book anything,
do not enter payment details, do not create an account. If any site
asks you to log in or pay, stop and tell me.
```

Read the last three sentences again, because they are the letter. The task is one sentence; the boundary is three. That proportion is right for anything acting in your browser. You are not being timid; you are being a principal. The clerk you send to the ministry with your file is told what to collect and told, just as clearly, what he is not to sign. "Fill in the forms, queue, get the stamp, and if they ask for a payment or a signature, telephone me." A clerk who comes back having paid a fee you did not authorise has not been helpful. The whole value of the clerk rests on the edge of his mandate being sharp.

The isomorphism is exact and worth drawing to its end. In both cases a capable agent acts under your authority, with your papers, in rooms where your authority is recognised: the ministry recognises your file and your clerk's letter of authority; the website recognises your session and treats the hands in it as yours. In both cases the agent's usefulness is proportional to how much of your authority you lend, and the risk is proportional to the same quantity. What makes the arrangement work in either medium is not trust in the agent's judgement but clarity in the mandate: what to do, where to stop, and what counts as a question to bring back rather than a decision to make. The ministry's clerk does not decide whether the fee is reasonable; he reports it. Claude in your browser should not decide whether the flight is worth booking; it should report the table. The decisions that spend your money, send words in your name, delete your things or agree to terms stay with the person whose name is on the file.

So, practically: watch it work, at least until you know the shape of its competence on your tasks; keep the window where you can see it, and the first few times, look. Keep the boundary in every brief: nothing bought, sent, deleted or agreed without you. Prefer tasks where the output is information you will check (a table, a list, a filled form you will review before submitting) over tasks where the output is an action already taken. Be especially careful on sites where a click is a commitment, and remember that the pages it reads can contain text written to mislead whoever reads them, human or machine, so a page that says "click here to confirm your account" is not an instruction from you. And if you find yourself about to send it somewhere you would not send a new clerk on his first day, do not.

I do not want the caution to hide the wonder. For most of history, to have someone act for you in the offices of the world, you had to be rich enough to employ them. The trader with a clerk at the port, the family with a man at the ministry, these were marks of standing. There is now, for the price of a subscription and in a browser you already have, a clerk who will stand in every queue on the web at once, bring back exactly what you asked and nothing you did not, and wait at the edge of the mandate for your word. Whether that is a gift or a hazard depends entirely on how clearly you write the mandate, which is to say it depends on everything this book has taught so far.

```claude-exercise
//! task: If you have Chrome and a paid plan, install Claude in Chrome and send it to compare three listings of one thing you actually want (a flight, a phone, a room, a course), with a brief whose boundary says plainly: buy nothing, submit nothing, create no account, stop and ask if a login or payment appears. If you do not yet have it, write that brief in full and keep it for the day you do.
//! check: Your brief contains a stopping rule in its own sentence, naming the actions it may not take.
//! check: The comparison names each page it visited, and you opened at least one and the figure on the page matched the table.
//! check: Nothing was bought, sent, submitted or agreed to, and you can say so because you watched it work.
//! hint: The clerk fills the form and stands in the queue; you sign, and the brief says so before he leaves.
```

### Letter 18: On Projects and the Workshop That Stays Set Up

Dear Reader,

Every letter so far has assumed that you open a chat, bring everything you need to it, and close it. That is honest work, but it has a cost that compounds: each morning you explain your business again, paste the price list again, remind Claude of your voice and your customers again. The Claude apps have an answer, and it is called a Project. A Project is a workspace of its own, with standing instructions that every chat inside it reads, a store of knowledge files that every chat inside it can draw on, and its own set of chats. It is, in a phrase, the workshop that stays set up, and anyone who has watched a real workshop knows why that matters.

In Kumasi, around Adum and Kejetia, there are tailors' shops the size of a small room. Step into one. The patterns hang on the wall, brown paper cut to the shapes of sleeves and yokes, each with a customer's name. The measurement book is on the shelf, every regular client's figures in it, updated at the last fitting. Bolts of cloth customers have left stand in the corner, labelled. The tailor's own rules are not written anywhere, but every apprentice knows them: this shop does not use fusing on a kaba, this shop finishes every seam by hand, this shop quotes the price before cutting. A regular walks in, says "the same as last time, in the blue", and sits down. Nothing has to be explained. The shop is the explanation. Now imagine a tailor who, every morning, took the patterns down, put the book away, and had to be told each client's measurements again before starting. He could sew just as well. He would get a third as much done.

A Project is that shop, and its three parts map to the shop's three. The instructions are the rules every apprentice knows: who the Project is for, what voice it uses, what it always does and never does. The knowledge files are the patterns and the measurement book: your price list, your past proposals, your course syllabus, the client's brief, the brand's words. The chats are the customers' visits: each is a separate conversation, started fresh, but every one of them walks into a shop that is already set up. Here is what instructions might look like for a small business.

```text
This Project is for Adwoa Designs, a tailoring business in Kumasi
with two staff. You are the business assistant. Our customers are
women aged 25 to 55 in Kumasi and Accra who order for weddings,
funerals and church. Our voice is warm, brief and never pushy; we
write to customers in English with the occasional Twi greeting, and
we never use exclamation marks. Prices are in the price list in the
knowledge files; never quote a price that is not there. Delivery is
ten working days from the deposit; say so whenever a date is asked.
When a customer complains, acknowledge first, then offer a fitting,
never a refund without Adwoa's approval.
```

Every chat in the Project reads that before it reads your first message. You can then open a chat and type "Reply to this customer, she says the sleeves are tight" and paste the message, and the reply will be in Adwoa's voice, offer a fitting, and not promise a refund, because the charge of Letter 10 is standing on the wall. Open another chat tomorrow for "draft the price list for the December season from last year's", and it will read last year's from the knowledge files. One Project per thing in your life that has its own rules and its own papers: one per client, one per course you are taking, one per venture, one for your own writing.

Now the fact about Projects that trips up almost everyone, and that the tailor's shop makes plain. The chats inside a Project do not share what was said in each other. What you told the first chat about the tight sleeves is not known to the second chat about the price list unless you put it into the knowledge files or the instructions. The patterns on the wall are seen by every customer who walks in; the conversation you had with yesterday's customer is not. This is by design and it is right: each chat is a fresh visit, re-sung from the start as Letter 2 taught, and the only thing that persists is what hangs on the wall. So when a chat produces something that should persist, a decision, a corrected price, a client's preference, your job is to hang it up: add it to the knowledge files or write it into the instructions. The tailor who learns a client's new measurements at a fitting writes them in the book before the client leaves. If he does not, next month's visit begins with the old numbers.

The isomorphism is now in full view. The workshop and the Project solve the same problem by the same means: a skilled worker who begins every job fresh must be given a context that does not have to be rebuilt each time, and the solution is to separate the standing from the particular and to keep the standing physically present in the room. The rules on the wall, the book on the shelf, the cloth in the corner, these are state that outlives any single customer's visit; the visit itself is ephemeral and borrows from them. Instructions, knowledge, chats. In both media the discipline that makes it work is the same: what should outlive the conversation must be moved from the conversation into the standing store, deliberately, by hand, before the conversation closes. The shop does not remember; the wall does.

A few particulars, stated as they stand today. Free accounts may have up to five Projects, which is enough for a student or a one-person business to feel the difference. On the paid plans, when the knowledge files grow large, Claude shifts to retrieving the relevant parts rather than reading everything at once, which lets the shelf hold a great deal more than one chat's calabash could. Sharing a Project with colleagues is a feature of the Team and Enterprise plans. Beyond these, do not assume limits that I have not stated; try, and see.

Here is the awe of it. Mastery, in every craft on this continent, has always been partly a matter of the room: the smith's forge laid out so that the hand finds the tongs without looking, the weaver's loom threaded before dawn, the tailor's wall of patterns. A master is someone whose workshop thinks with them. You can now build such a room for a mind, hang your rules and your papers on its wall, and walk into it every morning to find everything exactly where you left it. The chats come and go. The shop stays set up.

```claude-exercise
//! task: Make a Project for one real thing in your life (a client, a course, your business, your own writing) with instructions under a page that name the audience, the voice and at least one rule of the form "always" or "never", and at least two knowledge files; then open two separate chats inside it.
//! check: In the second chat, a question whose answer exists only in one of your knowledge files was answered from that file, and you can point to the line it came from.
//! check: A fact you told the first chat but did not add to the knowledge files was unknown to the second chat when you asked (you tested this, not assumed it).
//! check: Both chats obeyed your "always" or "never" rule without being reminded of it in the chat.
//! hint: The patterns on the wall are seen by every customer who walks in; what was said to one customer is not, unless the tailor writes it in the book.
```

### Letter 19: On Memory, Connectors and the Partner Who Knows Your Affairs

Dear Reader,

We end this Part at the place where Claude stops being a stranger. Up to now it has known about you only what you put in front of it: the brief, the file, the Project's wall. Two further capacities, where they are available in your apps and on your plan, change that. The first is memory: Claude can carry things across chats, so that a preference you expressed last month or a fact about your work can shape an answer today without your repeating it. The second is connectors: where they are offered, Claude can be given access to your own records, your calendar, your mail, your documents in the cloud, and read them to answer you. Together they make a partner who knows your affairs. I want to show you why that is powerful, and I want to show you, with equal care, that the power and the exposure are the same thing.

Begin with the clerk. In many African families of standing there was, and often still is, a person who kept the family's affairs: the ledgers of the business, the titles to the land, the letters from the ministry, the dates of every debt and every rent. In a Hausa household it might be a malam who could write and was trusted; in a trading family of Onitsha it was often a relative who had been schooled. The clerk knew what the head of the family owed and was owed, when the school fees fell due, which cousin had borrowed and not repaid. Because he knew, he could be asked anything and answer at once: "When did we last pay the land rate?" and the answer came without a search. And because he knew, the family was careful about who held the post. The clerk's knowledge was the family's power, and it was the family's exposure, and nobody in such a family ever confused the two.

Memory, where it is enabled, is the clerk's recall. Ask Claude to draft a message and it already knows you write briefly and sign with your first name. Ask for a lesson and it knows you teach Primary 5 in Jos. This is a real convenience and it compounds, as the whole of Part VI will show. But it changes something that every earlier letter relied upon: until now, everything shaping an answer was on the page in front of you, re-read each turn, as Letter 2 taught. With memory, something is shaping the answer that you did not type today. So the practitioner acquires a new question, to be asked whenever an answer surprises: "What do you remember about me or my work that shaped this answer?" And a new habit: where the app lets you review what Claude holds, look at it now and then, the way the head of the family looks at the clerk's book, not from suspicion but from ownership. If it has remembered something wrong, or something you no longer want it to use, correct it, exactly as you would the book.

Connectors are the clerk's cabinet. Where your app offers them and you choose to connect, Claude can read your calendar and tell you which three mornings next week have two clear hours; read a folder of your documents and find the proposal from last year that you half remember; read your mail, where that is offered, and summarize what the supplier said about the delayed order. This is not the web search of Letter 16, which looks at the world; it is a look into your own records, and the questions it answers are the ones only your records can answer.

```text
Look at my calendar for next week. Find the three longest stretches
of free time in the mornings before noon, and tell me the day and the
hours of each. Do not move or create anything; just report.
```

Notice that the boundary of Letter 17 appears again, and it should appear in every brief that touches your own records: read, report, change nothing without me. The clerk may read the ledger freely; he does not write in it without the head of the family's word.

The isomorphism is this, and it is the most important sentence in the letter. What you let the clerk see is exactly what the clerk can use, for you and, in the wrong hands, against you; and there is no way to have the first without the second, because they are one fact described from two sides. The family that wanted a clerk who could answer "when did we last pay the land rate?" had to show him the ledger, and having shown him, had to trust where he went in the evening. Memory and connectors work by the identical law. The convenience of a partner who knows your affairs is purchased with your affairs, and the only wise response is not refusal and not abandon but mandate: decide which ledgers the clerk may open. Connect the calendar if you want the mornings found; do not connect the mail if you would not want its contents read aloud; let memory hold your voice and your trade, and tell it to forget what you would not want shaping a stranger's answer about you. Letter 30 will say more about what never to paste; here it is enough to say that these two features are the ones that make that letter urgent.

Practically, then. Find out what your account actually offers; the apps differ and the plans differ, and I have promised not to describe menus that may have moved. In a fresh chat, ask Claude what it knows about you and your work from memory, and compare the answer with what you would want a new clerk to know. If a connector is offered and there is one source you are comfortable opening, connect that one, ask one question only that source could answer, and check the answer against the source itself. Then decide, and write down for yourself, one thing it must not be given. That last act is the head of the family choosing the clerk's keys, and it should be done once, deliberately, rather than drifting.

There is a tenderness in this that I did not expect to find in a book about a machine. The clerk who knew the family's affairs was, in the good cases, a kind of belonging: to be known, to be able to say "the usual" and be understood, to have the fees remembered before they fell due. That a partner on your phone can begin to know you in this way, carrying your voice from one morning to the next and finding the quiet hours in your week, is a thing worth wanting. And that the same old wisdom applies, that the one who knows your affairs must be chosen and bounded with care, is a thing worth keeping. The families that kept both truths together prospered. You have now been handed both.

```claude-exercise
//! task: In a fresh chat, ask Claude what it remembers about you and your work from previous chats, and compare its answer with what you would want a new clerk to know; then, if your app offers a connector you are comfortable opening, connect one source only and ask one question whose answer exists only in that source, with the instruction to read and report and change nothing.
//! check: You know whether memory is active for your account, and either what it holds or that it holds nothing, because you asked and looked.
//! check: If you connected a source, the answer contained a fact that lives only in that source, and you checked it against the source and it was right; if you connected nothing, you can say in one sentence why not.
//! check: You have written down, somewhere you will see it, one thing Claude must not be given access to, and the reason.
//! hint: The clerk knows your affairs because you opened the ledger to him; the wisdom is not in refusing a clerk but in choosing which ledgers.
```

## Part IV: Making Things

### Letter 20: On the Artifact and the Thing Made Beside the Talk

Dear Reader,

Up to this point in our correspondence Claude has answered you in words, and words are a great deal. But there is a moment in every craft when explanation gives way to the object, and I want to bring you to that moment now. Ask Claude to explain compound interest and it will explain it well: the principal, the rate, the periods, the way each period's interest joins the principal and earns in its turn. Ask it instead to make you a calculator for compound interest, and something different happens. Where the feature is available, the answer is no longer only a passage of prose in the chat. It is a thing: a small working page with boxes for the amount, the rate and the years, which recomputes as you type, and which sits beside the conversation where you can look at it, use it, and ask for it to be changed. The people who built Claude call this an artifact, and the name is well chosen, because an artifact is precisely a thing made, as opposed to a thing said.

The distinction matters more than it first appears. A paragraph about compound interest is consumed once and remembered imperfectly. A calculator is used, and every use is a small experiment: what if the rate were 15 instead of 12; what if I left it ten years; what if I added 5,000 naira a month. The reader who plays with the calculator for three minutes understands exponential growth in the hands and the stomach, not only in the head, because they have watched a sum of 50,000 naira at 12 percent become 88,117 after five years and have seen the curve bend upward. This is why the shift from asking for explanations to asking for things is the hinge of this Part of the book. From here on, you will not only learn from Claude. You will make with it.

Let me show you the brief, because everything you learned in Part II applies with full force. Here is the one-liner that gets a mediocre object:

```text
Make a compound interest calculator.
```

And here is the brief that gets a good one:

```text
Make me a compound interest calculator I can use on my phone.
Inputs: starting amount in naira, annual interest rate in percent,
number of years, and an optional monthly contribution.
Show the final amount, the total contributed, and the interest earned,
each on its own line, with thousands separators.
Below the numbers, a simple table: one row per year, with the balance
at the end of that year.
Compound monthly. Use plain words, no jargon. Large buttons and text,
since this is for a phone.
```

Notice what has changed. The second brief names the device, the inputs, the outputs, the precision of the display, the compounding period, the audience and the look. Every one of these is a decision that would otherwise be made for you, and made by guessing. When the calculator appears you can check it at once: put in 50,000 at 12 percent for five years with no contributions, and if the compounding is monthly you should see about 90,835 naira, a little more than the 88,117 of yearly compounding, because the interest is joining the principal twelve times a year instead of once. If you see a number far from that, the object is wrong, and you now know how to say so.

Saying so is the second half of the craft. An artifact is not a finished thing handed over the counter; it is a thing on the bench, and the bench is the conversation. You look at the calculator and say: "The table is too wide for my screen; show only year and balance. Make the interest earned green. Add a line that says how many years it takes to double." Each request revises the object rather than replacing it, and you watch it change. In my experience the people who get the most from this do not try to specify everything in the first brief. They specify the essentials, look at what comes, and then correct with precision, exactly as the carpenter of Letter 11 does with the second pass of the plane. Three or four passes are normal. The object at the end is one you understand completely, because you watched it grow.

What kinds of things can be made this way? Pages that compute, like our calculator. Documents laid out to be read rather than scrolled past in a chat. Diagrams, which we take up in Letter 24. Small games and quizzes for a classroom. A timetable that colours the clashes. A form that totals itself. A chart drawn from numbers you pasted. The common thread is that each is a thing you can use, show to someone, or keep, rather than a reply you must copy out and reassemble elsewhere. Precisely what can be made, and how a made thing is kept or shared, depends on where and how you use Claude and changes as the product changes, so I shall not describe buttons and menus that may have moved by the time you read this. The idea is stable: ask for a thing, receive a thing, revise the thing.

Now the isomorphism, and it is one you have seen in every town on the continent. Go to the potters of Ilorin, in Kwara State, where the women of the Dada pottery quarter have been building pots by hand for generations, coiling the clay, beating the walls thin with a wooden paddle against a stone held inside, burnishing with a smooth pebble, and firing in the open in a heap of straw and dung. Imagine asking such a potter about water storage. She could explain to you for an hour how a porous wall sweats and cools the water inside, how the narrow neck keeps out dust and slows evaporation, how the rounded base sits in a ring of sand. You would learn a great deal. Or she could hand you a pot. The pot contains every one of those explanations, but it contains them in a form you can fill, carry and drink from, and if the neck is too narrow for your ladle you can say so and she will make the next one wider. The explanation and the pot carry the same knowledge; the pot carries it in a medium you can use. An artifact is Claude handing you the pot instead of the recipe, and the conversation around it is you and the potter, turning it in the light.

The deeper point is about where understanding lives. We are taught that understanding is in the head, and that to make a thing you must first understand it. The potters know the reverse is also true: you understand a thing by making it and watching it fail. The reader who asks Claude for a calculator, finds that it compounds yearly when they wanted monthly, learns the difference between the two in a way no paragraph could teach, because the difference showed up as a number they did not expect. Making is a form of asking in which the world, not the teacher, answers. When you ask for things rather than words, you enlist that stricter teacher.

I find it a quiet marvel that a conversation in plain Hausa or English or French, on a phone in a minibus, can end with a working instrument in the hand, built in the time it takes to describe it, and that the instrument can be turned and corrected like clay still wet. For all of history, the gap between imagining a tool and holding it was measured in apprenticeships. It is now measured in the clarity of a few sentences, and the clarity is yours to supply.

```claude-exercise
//! task: Ask Claude to make you a compound interest calculator using the long brief in this letter (phone, naira, monthly compounding, yearly table), then revise it at least twice with precise corrections rather than starting over.
//! check: Entering 50,000 at 12 percent for 5 years with no monthly contribution gives a final amount within a few naira of 90,835.
//! check: The yearly table has exactly five rows and the last row's balance matches the final amount shown above it.
//! check: Each of your two revisions changed the existing calculator rather than producing a new one from scratch, and you can name what changed.
//! hint: The brief names the device, the inputs, the outputs and the compounding period; the revisions name what was wrong and what to keep.
```

### Letter 21: On Documents and the Draft That Is Never the Final

Dear Reader,

Most of what people actually need from Claude is writing: the letter to the landlord, the proposal to the cooperative, the report for the board, the CV for the job in Nairobi, the speech for a sister's wedding. And most people do it the worst possible way, which is to type "write me a cover letter for a marketing job" and then send whatever comes back, lightly embarrassed, to a stranger who will recognise it immediately for what it is. I want to teach you the other way, the way that produces writing which is yours, better than you could have done alone, and finished in less time. It rests on a single rule, which editors have known for a century and which the arrival of Claude has made universal: the draft is never the final. Claude drafts. You decide.

Begin before the draft. Serious writing has a shape before it has sentences, and the shape is where most of the decisions live. So the first thing you ask for is not the document but its outline, and you give the outline everything it needs:

```text
I am applying for the role of Operations Coordinator at a logistics
company in Mombasa. I have run a three-truck transport business for
four years, managed eleven drivers, and cut fuel costs by 18 percent
by changing routes. I have a diploma in business from TUM.
Before writing anything, give me an outline for a one-page cover
letter: the three points it should make, in order, and one sentence
on why each point matters to this employer. Ask me anything you
need to know first.
```

Two things in this brief are doing quiet work. The first is "before writing anything", which stops the draft from arriving before the plan, so that you correct the plan, which is cheap, rather than the prose, which is dear. The second is "ask me anything you need to know first", which you met in Letter 12. Claude may well ask what the job advertisement emphasises, or whether the eleven drivers were employees or contractors, and the answers make the eventual letter specific rather than generic. When the outline comes, you read it as an editor reads: is point two really the strongest, should the fuel saving lead, is there anything here a Mombasa logistics manager would not care about. You strike and reorder in a sentence or two, and only then do you say: now draft it.

The draft that comes will be competent and will not sound like you. This is not a failure; it is the nature of a first draft from anyone, human or otherwise. The remedy is the voice match, and it is the technique most people never discover. Give Claude a sample of your own writing, two or three paragraphs of an email you were proud of, or a message you sent that said exactly what you meant, and say: "Rewrite the draft in the voice of this sample. Keep the structure. Match the sentence length, the directness, and the way the sample avoids flourish." You will be surprised how much of you survives the transfer. Where there is no sample, describe the voice with examples rather than adjectives, as Letter 8 taught: "I would say 'I ran the trucks', not 'I was responsible for fleet operations'." Each example moves the needle; adjectives such as "professional but warm" move nothing, because every writer believes their own prose is professional but warm.

Then the edit pass, which is a different task from drafting and should be asked for separately. "Read this as a strict editor. Cut every sentence that does not carry a fact about me or a reason for them. Flag any claim I have not supported. Tell me the weakest paragraph and why." Claude is a far better critic of a text than it is a first author of it, for the same reason you are: a text in front of you is easier to judge than a blank page is to fill. You can also ask for three variants of a single paragraph and choose, or ask for the same letter at two lengths and see what the shorter one lost. At every stage the decision is yours, and it should be, because you are the one who will sit in the interview and be asked about paragraph two.

The same loop serves every kind of document. A proposal to a cooperative wants an outline agreed first, then a draft, then an edit pass that asks "what will the treasurer object to." A report wants its findings listed before its prose is written, so that the prose serves the findings rather than burying them. A CV wants your raw facts given in full, every job, every date, every number you can claim, and then a ruthless pass to cut what does not serve this application. Where a documents feature is offered, the draft can live as a document that both of you revise, rather than as a passage that scrolls away in the chat; where it is not, you paste the draft back in with your changes marked. The mechanism matters less than the habit: outline, draft, voice, edit, decide.

Here is the isomorphism, and it is one of the proudest in the continent's memory. In Timbuktu, from the fourteenth century onward, scribes copied and composed the hundreds of thousands of manuscripts that still survive in the city's family libraries and in the collections that were carried to safety in Bamako: works of law, astronomy, medicine, grammar and commerce in Arabic and in African languages written in Arabic script. The scribe was not the author. A scholar dictated or marked a text; the scribe produced a clean draft in a fine hand; the scholar read it and wrote corrections in the margin, and the manuscripts are full of these marginal notes, glosses, and emendations, layers of judgement laid over the first fair copy. The scribe's skill made the draft possible and beautiful. The scholar's judgement made it true. Neither alone produced a manuscript worth keeping. Claude is the scribe with a perfect hand and inexhaustible patience, who will produce the fair copy as many times as you ask. You are the scholar in the margin, and the margin is where the document becomes yours.

I want to draw out why this division is not a limitation but the correct shape of the work. A letter carries your name and your obligations. A proposal commits your cooperative to actions. A CV will be tested in a room where you must stand behind every line. The responsibility cannot be drafted; it can only be taken, and taking it means reading every sentence as if you had written it, because, once you send it, you have. The reader who understands this uses Claude more, not less, because they are no longer afraid of its drafts. They know the drafts are clay.

Consider what has become of the scriptorium. The fine hand that took a Timbuktu copyist a lifetime to acquire is now available to a market trader with a cracked phone, in any language she speaks, and the one thing it cannot supply is the thing that was always the scholar's alone: the knowledge of what she means to say, and the will to say exactly that.

```claude-exercise
//! task: Write a real letter you need (a cover letter, a request, a proposal) with Claude in four separate asks: outline first with questions, then draft, then a voice match from a sample of your own writing, then an edit pass as a strict editor.
//! check: The outline arrived and was corrected by you before any full draft was written.
//! check: The voice-matched draft contains at least one phrase or sentence pattern taken from your own sample.
//! check: The edit pass named the weakest paragraph and you either fixed it or can say why you kept it.
//! hint: Ask for the plan before the prose, and give a sample of your voice rather than adjectives about it.
```

### Letter 22: On Spreadsheets, Numbers and the Ledger That Checks Itself

Dear Reader,

Numbers are where trust is won or lost, and so this letter is about working with Claude on the thing most small enterprises run on: the spreadsheet, or the CSV file exported from the point-of-sale, or the ledger photographed from a notebook. The temptation is to paste in the figures, ask "what were my sales by month", and copy the answer into a report. Resist it, not because Claude is bad at arithmetic (it is quite good, and better when it writes a formula than when it adds in its head), but because a number you cannot reproduce is a number you cannot defend. The secret of this letter, which every treasurer knows, is: ask for the method, then check one row by hand.

Start by giving it the data, not a description of the data, as Letter 14 insisted. Upload the file, or paste the rows if there are few. Suppose a provisions shop in Onitsha has this:

```text
date,item,qty,unit_price
2026-01-04,Palm oil 5L,12,9500
2026-01-04,Garri 2kg,30,1800
2026-01-19,Palm oil 5L,8,9500
2026-02-11,Palm oil 5L,9,9800
2026-02-11,Garri 2kg,25,1850
2026-02-27,Groundnut oil 3L,10,7200
```

And the brief:

```text
Here are my sales for January and February. Give me total sales by
month. Show your working: for each month, list the rows you included
and the sum. Then give me a spreadsheet formula I can paste into a
new sheet that would compute the monthly total from columns A to D,
and explain the formula in one plain sentence. I use Excel on a
laptop and Google Sheets on my phone.
```

The answer, done well, will compute January as 12 × 9,500 plus 30 × 1,800 plus 8 × 9,500, which is 114,000 plus 54,000 plus 76,000, or 244,000 naira, and February as 88,200 plus 46,250 plus 72,000, or 206,450. It will then offer a formula of the kind every spreadsheet understands, something like a SUMPRODUCT that multiplies quantity by price only where the month of the date is January, with a one-sentence explanation. Now comes the part that makes the work trustworthy. Pick one row and do it yourself: 12 bags of palm oil at 9,500 is 114,000. Does the working show 114,000 for that row? Pick one month and add the three row-totals on paper. Does it match? If yes, you have not merely received an answer; you have audited the method, and you can now trust the formula on a thousand rows that you will never check by hand. If no, you have caught the error at the one place it is cheap to catch.

The principle extends to anything with a formula behind it. Take the loan schedule, the second most common request I see. A trader borrows 200,000 shillings from a savings group at 2 percent a month for six months and wants to know the monthly payment and how the balance falls. Ask for the schedule and the method together: "Give me the monthly payment, show the formula you used, then a table with month, payment, interest, principal and remaining balance. Explain how the interest for month two is calculated from the balance after month one." The payment comes to about 35,705 shillings. Check the first row by hand: interest is 2 percent of 200,000, which is 4,000; the principal paid is 35,705 less 4,000, which is 31,705; the balance is 168,295. If the table says so, the engine is sound, and the last row should show a balance near zero, which is your second check. The two checks take a minute and cost nothing, and they turn a plausible table into a verified one.

Why does asking for the method work so well? Because a method is a thing that can be wrong in a visible place, while a bare answer is wrong invisibly. When Claude writes out "January: 114,000 + 54,000 + 76,000 = 244,000" you can see every term and find the slip if there is one. When it writes only "244,000" there is nothing to inspect. There is also a subtler effect, which the programmers' book describes in its letter on reasoning: a model that writes its steps uses those steps as scratch paper for the final figure, and so it is more often right. You are asking for the working not only so that you can check it, but because the asking improves the answer.

A budget is the third great use, and it adds a lesson. Give Claude last year's income and expenses, ask for a monthly budget, and you will get a tidy table. Then ask: "Which three assumptions in this budget, if wrong, would hurt me most?" The question turns a spreadsheet into a conversation about risk, and the answers (rent will rise, the fuel line is guessed, the December sales spike may not repeat) are worth more than the table. Numbers in a spreadsheet look certain. A good partner reminds you which ones are soft.

Here is the isomorphism, and it is one you may have lived. In every market association from Makola in Accra to Ariaria in Aba, there is a treasurer, and the treasurer does a thing that looks like redundancy and is in fact the whole of the office. When the monthly contributions come in, she writes each one in the book against the member's name, and she totals the column. Then, before the meeting closes, she counts the cash in the box again and compares it with the column's total. Then another member, chosen for the purpose, is handed the book and asked to add the column herself. Three independent counts of the same money. Not because anyone is distrusted, but because a ledger that has been checked three ways is a ledger no one needs to argue about, and an association whose books are beyond argument survives its disputes. Claude's working is the column of figures; your hand-check of one row is the recount of the box; the formula you paste into your own sheet and run yourself is the second member adding the column. The ledger that checks itself is not a ledger that needs no checking. It is a ledger built so that checking is easy.

Let me name the deeper structure, because it governs everything in Part V. A result is trustworthy to the degree that it can be reproduced independently of the one who produced it. The treasurer's book is trustworthy because anyone can add the column. A formula is trustworthy because the spreadsheet, which has no opinion, will evaluate it the same way for you as for Claude. A total pronounced from memory is not trustworthy, however often it happens to be right, because there is nothing to hold it against. When you insist on the method, you are insisting that the result be of the reproducible kind, and in doing so you are asking Claude to work the way good accountants have always worked.

That a conversation on a phone can now produce a loan schedule, a monthly summary and the formula that generates them, in the time it once took to find a pencil, is remarkable. More remarkable still is that the discipline which makes the result trustworthy is unchanged from the market treasurer's book: show the working, count once more, let another hand add the column.

```claude-exercise
//! task: Give Claude a real set of figures from your own affairs (sales, expenses, contributions, at least ten rows) and ask for a monthly or category total with the working shown and a spreadsheet formula that reproduces it.
//! check: You recomputed one row and one group total by hand and they match Claude's working exactly.
//! check: You pasted the formula into your own spreadsheet and it gave the same total as Claude's working.
//! check: You asked which assumptions or figures are least certain and received at least one that you had not considered.
//! hint: Ask for the method, not only the answer, then check one row; the formula lets the spreadsheet be your second member adding the column.
```
### Letter 23: On the First Program and the Spell Anyone Can Cast

Dear Reader,

I have promised that this book stays off the programmer's road, and I keep that promise; the API and its tools belong to Letters on the Sovereign Intelligence. But there is a door between the two roads that every reader should walk through once, because on the other side of it is a realisation that changes how you see your phone, your laptop and your work. The realisation is this: a program is a brief that a machine obeys exactly. You have spent twelve letters learning to write briefs. You are closer to programming than you think.

Let me prove it with the most ordinary nuisance in the world. You have a folder of photographs from a cousin's wedding, named by the camera in the way cameras do, IMG_2041, IMG_2042, and so on, and you want them named by the date and time they were taken, so that they sort properly and so that the folder from the next wedding will not collide with this one. Renaming two hundred files by hand is an afternoon. Here is the brief:

```text
I have a folder of photos on my laptop (Windows) with names like
IMG_2041.JPG. Write me a small Python script that renames every
.jpg or .png in a folder I name to the date and time the file was
last changed, like 2026-03-15_101230.jpg. If two photos would get
the same name, add _1, _2 and so on. Before it renames anything it
should only print what it plans to do; it should rename only if I
add the word --go. Under 25 lines, with a comment on each part, and
then tell me exactly how to run it, step by step, for someone who
has never run a program.
```

What comes back will be close to this, and I show it in full so that you can see that there is nothing in it you cannot read:

```python
# rename_by_date.py: name every photo in a folder by the day and time it was last changed
import os, sys, datetime

folder = sys.argv[1]                 # the folder you name, e.g. python rename_by_date.py Photos
dry_run = "--go" not in sys.argv     # without --go the script only shows the plan
planned = set()

for name in sorted(os.listdir(folder)):
    if not name.lower().endswith((".jpg", ".jpeg", ".png")):
        continue
    path = os.path.join(folder, name)
    taken = datetime.datetime.fromtimestamp(os.path.getmtime(path))
    stem = taken.strftime("%Y-%m-%d_%H%M%S")
    ext = os.path.splitext(name)[1].lower()
    new, n = stem + ext, 1
    while new in planned or (os.path.exists(os.path.join(folder, new)) and new != name):
        new, n = f"{stem}_{n}{ext}", n + 1
    planned.add(new)
    print(f"{name}  ->  {new}")
    if not dry_run and new != name:
        os.rename(path, os.path.join(folder, new))

print("This was only the plan. Add --go to rename." if dry_run else "Done.")
```

Read it slowly, as prose. It names a folder. It decides whether this is a rehearsal or the real thing by looking for the word "--go". For each file in the folder, in order, it skips anything that is not a photo; it asks the file when it was last changed; it builds a new name from that date; if that name is already taken, it adds a number; it prints the old name and the new; and only if this is the real thing does it actually rename. At the end it tells you what it did. Every line is a sentence of the brief, translated. The twenty-three lines are the brief, and the machine will obey them without interpretation, which is both the power and the danger: it will do exactly what the lines say, and nothing that you merely meant.

Now run it, and here you must insist on the second half of your brief, the step-by-step for someone who has never done this. Claude will tell you how to install Python if your machine lacks it, how to open a terminal, how to put the script and your photos where they can find each other, and then to type `python rename_by_date.py Photos`. Do the rehearsal first, read the plan it prints, and only when the plan looks right type the command again with `--go`. The rehearsal is not decoration. It is the habit that separates people who are comfortable with programs from people who are afraid of them, and you asked for it in the brief because Letter 9 taught you that constraints protect. When something goes wrong, and the first time it may, paste the whole error message back into the chat with the words "I ran it and got this", and Claude will read the error far better than you can and tell you what to change. An error message is not a judgement. It is the machine answering in its own blunt language, and you have a translator.

Then ask for the explanation, and this is the moment the door opens. "Explain this script line by line, as to someone who has never programmed. For each line, say what it does and what would happen if it were missing." The answer you receive is a small course in programming, built around a problem you actually had, in a program you actually ran. You will learn that `for` means "do this for each one", that `if` means "only when", that `sys.argv` is the words you typed after the script's name, that a set is a bag that holds each thing once. These are the whole of programming's grammar, and you have met them in a context where they did something for you. Ask next: "Change it so that it also handles .heic files from an iPhone", and watch one line grow. Ask: "What is the worst thing this script could do if I pointed it at the wrong folder?" and receive an honest answer that will make you careful in exactly the right way.

Here is the isomorphism, and it lives in the sheds of Kamukunji in Nairobi, where the Jua Kali artisans work under the hot sun that gives them their name. Watch a man who makes charcoal stoves, the jiko that half of Kenya cooks on. He does not make each stove freehand. Before the first stove, he makes a jig: a bent-steel template that holds the sheet at the right angle so that every cut is the same, a former around which every body is rolled to the same diameter. The jig is a tool for making the thing, and he makes it himself, in an afternoon, from scrap. Having made it, he can produce a hundred stoves that are alike, and when a customer wants a wider stove he does not start again; he adjusts the jig. The script you have just run is a jig. You made it in an afternoon, from a description; it does one repeated job exactly the same way every time; and when the job changes you adjust the script, not the work. The artisan who makes the tool to make the thing is not a different species from the artisan who makes the thing. He has simply noticed that the second thing is the same as the first, and spent an afternoon on it. That afternoon is what you have just spent.

What changes after this letter is not that you become a programmer. It is that programming stops being a wall and becomes a door, one that you now know you can open whenever a task is tedious, exact and repeated. Totalling a column across forty spreadsheets. Sending yourself a reminder every Monday. Pulling the dates out of three hundred emails. Each is a brief of five sentences and a script of twenty lines, and you have a partner who writes the twenty lines and explains them until you could nearly have written them yourself. The programmer's full road is long and rewarding, and Letters on the Sovereign Intelligence will walk it with you if you choose. But the first step on it is the one you have just taken, and it was no more than a clear brief and the courage to type a command.

That a wedding guest in Kisumu can, in one evening, describe a nuisance in her own words and receive a working instrument that removes it, and then be taught what every line of the instrument means, is a thing the great programmers of the last century would have given much to see. The spell was never in the language. It was in knowing exactly what you wanted done.

```claude-exercise
//! task: Ask Claude for a small script (under 25 lines) that does one tedious, repeated job on your own files, with a rehearsal mode that only prints its plan, then run the rehearsal, run it for real, and ask for a line-by-line explanation.
//! check: The rehearsal printed a plan and changed nothing; you read the plan before running it for real.
//! check: After the real run, the files are as the plan said, and you checked at least one by eye.
//! check: You can say in your own words what two of the lines do and what would happen if one were removed.
//! hint: The script is your brief translated; the rehearsal is the constraint that makes it safe to obey.
```

### Letter 24: On Diagrams and the Picture Drawn from Words

Dear Reader,

Some things cannot be said well and must be shown: how an order moves through a small business, who descends from whom in a family, how the rooms of a house relate to one another, which steps of a process wait on which others. For most of history, if you could not draw, you could not show, and so these pictures lived only in the heads of the few who could. Claude can draw from a description, and this letter is about how to ask so that the picture is the one you meant.

Claude draws in two main ways, and it helps to know the difference. The first is to write a description of a diagram in a small notation that a program then renders, the best known of which is called Mermaid: you describe boxes and arrows in text, and a renderer turns the text into a picture. Many tools understand Mermaid, including notes applications, documentation sites and the chat itself where the feature is on, and because the picture is really text you can read it, edit it and keep it. The second way is for Claude to write SVG, which is a picture described in a text file that every browser knows how to show: lines, circles, text and paths with coordinates. SVG gives you complete control over the look; Mermaid gives you speed and legibility. For a flowchart, a family tree or a timeline, ask for Mermaid first. For a floor plan, a logo sketch or anything where exact placement matters, ask for SVG.

Here is a brief for a tailor in Kumasi who takes orders by WhatsApp and keeps losing track of who has paid a deposit:

```text
Draw me a flowchart in Mermaid of how an order moves through my
tailoring business. Customer sends measurements on WhatsApp. I ask
for a deposit; if it is not paid I send the account details and wait.
Once paid I cut and sew, then send a fitting photo. If the customer
does not approve, I adjust and send another photo. If they approve,
I collect the balance and deliver. Use short labels, top to bottom,
and make the two decisions diamonds.
```

And what comes back, which you can paste anywhere that renders Mermaid:

```mermaid
flowchart TD
  A[Measurements arrive on WhatsApp] --> B{Deposit paid?}
  B -- No --> C[Send account details and wait]
  C --> B
  B -- Yes --> D[Cut and sew]
  D --> E[Send fitting photo]
  E --> F{Customer approves?}
  F -- No --> D
  F -- Yes --> G[Collect balance and deliver]
```

Look at how readable the notation is even before it is drawn. A is a box; B, in braces, is a diamond; the arrows carry their labels. The tailor can read this and say, "No, after a failed fitting I do not cut again, I only adjust," and the fix is to add a box, Adjust, between F and D. That correction is the whole art of working on diagrams with Claude: you look at the picture, you find the place where it does not match the business, and you say so in the business's own words. Three rounds of this and the chart on the wall of the shop is a true map of how the shop runs, which, as every owner discovers, is slightly different from how they thought it ran. The drawing has taught the owner something about her own business, which is what good diagrams do.

The family tree is the second great request, and it teaches a lesson about data. Give Claude the names and relationships as plainly as you can, "Nana Yaa had three children: Kofi, Abena and Kwame; Kofi married Adwoa and they had Yaw and Esi," and ask for a tree, top to bottom, with spouses side by side. Then look for the error, because there will be one in any tree of more than a dozen people: a child attached to the wrong parent, a spouse drawn as a sibling. These errors are not carelessness; they are the natural result of ambiguity in your description, which the picture has made visible. The correction is a sentence, the rerender is instant, and the tree you end with is one you have checked person by person, which is the only kind worth printing for the family reunion.

For the floor plan, ask for SVG and be exact about measurements, because a drawing with coordinates can be exact. "Draw an SVG floor plan of a two-room shop, 6 metres wide and 4 metres deep, entrance centred on the front wall, a counter 2 metres long along the left wall, a storeroom 2 metres deep across the back with a door at the right. Scale: 50 pixels per metre. Label every room and show the dimensions." You will receive a text file you can open in any browser and a picture you can measure against the brief. When the counter is too short, say "the counter should be 2 metres, it is drawn at 1.5", and the coordinates change. SVG also lets you ask for colours, line thickness and fonts by name, and since the result is text, you can hand it to anyone who prints signs.

Here is the isomorphism, and it is carved into one of the continent's most recognised arts. At Ntonso, near Kumasi, the Adinkra stamp carvers cut the symbols that are printed on the cloth of the Asante: Gye Nyame, Sankofa, Dwennimmen and the rest. The carver works from a piece of calabash and a small knife, and what he is given is not a picture but a meaning. Sankofa, the bird that reaches back for the egg on its back, carries the thought that it is not wrong to go back for what you have forgotten. From that meaning, and from the tradition of how such meanings have been shaped, he cuts a form, and the form must be clear enough to print at the size of a palm, in one colour, and still be read across a room. If the first cutting does not read, he does not describe the symbol better; he recuts. When you describe a flowchart to Claude you are handing it a meaning, the way an order truly moves, and asking for a form clear enough to read across the shop. When the form does not read, you recut, and the recutting is a sentence. The carver's whole craft is the turning of described meaning into a visible shape that others can read without the description, and that is exactly what a good diagram does.

I want to draw out one further principle. A picture is a claim about structure, and like any claim it can be checked, which words often cannot. "Our process has two decision points" is a sentence one nods at. A flowchart with two diamonds is a thing one can test against a week of actual orders: did any order follow a path not drawn here? The tailor who does this test discovers the third decision she never mentioned, the customer who changes the fabric after the deposit, and adds it. Asking Claude for diagrams is therefore not a convenience for the artistically unskilled. It is a way of making your understanding of a thing checkable, and the person who draws their business, their family or their plan has made a claim they can be shown wrong about, which is the beginning of knowing it well.

That a description spoken in Twi or English, by someone who has never held a drawing pen, can become in a moment a clean map on a wall, and that the map can be corrected by speaking to it, is new in the world. The meaning was always yours. The hand that cuts it into a form has been added, and it recuts without complaint until the form reads true.

```claude-exercise
//! task: Describe to Claude how something you actually run or belong to works (a business process, a family, a routine) and ask for a Mermaid flowchart or tree, then correct it until it matches reality, then ask for one part of it as an SVG with exact sizes.
//! check: The first drawing had at least one error you found by comparing it with reality, and you corrected it in the thing's own words rather than redrawing it yourself.
//! check: The final Mermaid text renders somewhere you can see it and matches how the thing truly works, decision by decision.
//! check: The SVG opens in a browser and a stated measurement in your brief is visibly honoured in the drawing.
//! hint: You give the meaning; the picture gives you a claim about structure that you can test against a real week.
```

### Letter 25: On the Landing Page and the Shop Opened in an Afternoon

Dear Reader,

We have reached the letter where everything in this Part comes together into one made thing, and I have chosen the thing most readers of this library will actually want: a page on the web for a business, so that a customer who hears your name can find what you sell, how to pay and where you are. A single page, done well, is worth more than a dozen social media posts that scroll away. It is also an undertaking that, five years ago, cost a shoemaker in Aba a month's profit paid to a cousin's friend who knew HTML. I am going to show you the whole arc, brief, make, check and refine, so that you see not only the page but the shape of every project you will do with Claude from now on.

Meet the shoemaker. Ariaria International Market in Aba, in Abia State, is the heart of a shoe industry that produces millions of pairs a year, much of it in small workshops of three or four people, and much of it sold under other people's labels. Suppose Chidi makes men's leather sandals and loafers in a workshop on one of the market's lines, sells to traders who resell them in Lagos and Douala, and wants, for the first time, to sell under his own name to people who are not in Aba. He has a phone, forty photographs of his shoes, a bank account and a WhatsApp number. He has no website and has never made one. Here is his first brief, and notice how much of it is simply the truth about his business, written down:

```text
Make me a one-page website for my shoe workshop. Name: Chidi Leatherworks,
Ariaria Market, Aba. I make men's leather sandals (from 18,000 naira) and
loafers (from 35,000 naira), made to order in 7 to 10 days, sizes 39 to 46.
Orders by WhatsApp on +234 80X XXX XXXX; payment by bank transfer, half
before, half before delivery; delivery anywhere in Nigeria by courier at
the buyer's cost. The page must work well on a phone first. Sections:
a heading with my name and one line about what I make; a gallery with
room for 8 photos that I will add; prices; how to order in 3 steps;
a big WhatsApp button; where to find the workshop. Colours: dark brown
and cream. Plain English, no marketing words like "premium" or "bespoke".
Before you build, ask me anything you need.
```

The page that appears will be a real page, beside the chat where the feature allows, that Chidi can scroll on his own phone within the minute. Now the arc continues, and the next move is the one most people skip: check before you refine. Chidi reads every word on the page against the truth. Are the prices right. Is the number right, digit by digit, because a wrong digit sends every customer to a stranger. Does the WhatsApp button open a chat with his number when he taps it on his phone. Do the three steps match how he actually takes an order. Is "7 to 10 days" what he can actually deliver in the rainy season. The page is a brief translated into a thing, and like the script of Letter 23 it says exactly what it was told, including the errors it was told.

Then refine, with the precision of Letter 11. "The heading is too large on my phone and pushes the photos below the screen; make it half the size. Replace the word 'artisan' with 'shoemaker' everywhere. Add a line under the prices: 'Prices include a cloth bag. Courier is extra.' Move the WhatsApp button so it is always visible as I scroll." Three or four such passes and the page is his, in his words, arranged the way his customers will use it. Then the photos. Where Claude can take images directly, he gives it the eight best, chosen for even light and a plain background, and asks that each be labelled with the model and the starting price. Where it cannot, he asks for the page to be built with eight clearly marked places and simple instructions for dropping his files into them, and he follows the instructions. Either way, the result is a page with his own shoes on it.

Here comes the honest part of the letter. A page beside a chat is not yet a shop that a stranger in Kano can find. For that, the page must live somewhere on the web with an address. There are several free and cheap ways to do this, and they change often enough that I will not name buttons; what I will tell you is how to proceed. Ask Claude: "I have never put a website online. Give me the simplest free way to put this single page on the web with an address I can share, step by step, for a beginner, and tell me what each step is for." Then follow the steps, and when one does not match what you see on your screen, paste back what you see and ask again. This is the same loop as the error message in Letter 23: the world answers in its own terms, and you have a translator. In an afternoon, most readers who try this will have an address they can send to a customer in Douala. Later, if the business grows, a proper domain name, a payment link and a form can be added in exactly the same manner: describe, make, check, refine.

The isomorphism this time is the shoemaker's own trade, and I want you to see it exactly. A pair of made-to-order loafers begins with the customer's foot: the length, the width, the height of the instep, the preference for a square or a rounded toe. This is the brief, and an experienced maker asks questions, as Chidi's page brief asked Claude to ask, because a customer who says only "size 42" will get a shoe that fits the last and not the foot. The maker then cuts and builds the upper on the last, and before he stitches the sole he puts the unfinished shoe on the customer's foot, which is the check. Only then does he refine, easing the vamp, raising the heel a few millimetres. And the finished shoe is only useful when it leaves the workshop and is worn in the street, which is the page going online. Brief, make, check, refine, release. The arc of the shoe is the arc of the page, and it is the arc of every made thing in this Part, from the calculator to the diagram. Chidi already knew how to do this. He had simply never done it with words as the raw material.

What I most want you to notice is where the difficulty actually lay. It was not in the making. The making took minutes and Chidi did not need to understand a line of what was made. The difficulty lay in knowing his own business well enough to write it down truly: the real prices, the real lead time, the real way an order flows, the words his customers actually use. Every weakness in the page was a weakness in his own account of himself, and fixing the page meant knowing himself better. This is the deepest lesson of making things with Claude, and it reaches back to Letter 13. The partner can make anything you can describe. The ceiling is your description, and the description is a form of self-knowledge.

Think of what has happened on that market line. A man whose craft was shoes, who had no money for a developer and no time to learn one's trade, has opened a shop that a stranger in another country can walk into, in an afternoon, by telling the truth about what he makes to a partner who built it as he spoke. The cobblers of Ariaria have always had the shoes. What they lacked was the door. It has been made, and it was made from words.

```claude-exercise
//! task: Make a one-page website for a real business or venture (yours or someone's you know well), following the full arc: a brief that states the true facts and asks Claude to ask questions first, then check every fact on the page, then at least three precise refinements, then ask for beginner's steps to put it online.
//! check: Every price, contact detail and time on the page was read against the truth, and at least one was corrected because it was wrong or unclear.
//! check: The contact button or link, tapped on a phone, opens the right chat, call or mail.
//! check: The page has an address on the web you could send to a stranger, or you can name the exact step where you stopped and what you were asked that you could not answer.
//! hint: Brief, make, check, refine, release, the arc of the shoe is the arc of the page; the hard part is telling the truth about your own business.
```
## Part V: Trusting the Work

### Letter 26: On Verification and the Change Counted Twice

Dear Reader,

We now come to the Part of this book that distinguishes the person who works with Claude from the person who merely uses it, and it opens with the rule that governs the whole series. I shall state it plainly, and then spend the letter earning it: the check is the work. Not an addition to the work, not a courtesy to be performed when there is time, but the work itself, the thing without which everything in Part IV is a pretty risk. Claude produces at a speed no human can match, and the speed is a gift precisely to the degree that you have a discipline for telling the true from the merely plausible. The people who have burned themselves with these tools are, almost without exception, people who skipped this letter.

Begin with what to check, because the list is short and definite. Names: of people, companies, places, laws, books. Numbers: totals, dates, percentages, prices, quantities, especially the ones that look reasonable. Dates, which are the easiest things in the world to get wrong by a year. Quotations, which Claude can produce in the exact cadence of the person quoted without the person having said them. Links and references, which we treat fully in the next letter. Code output, because a program that looks right and runs is not the same as a program that does what you asked. Everything else, the reasoning, the structure, the prose, you judge as you would judge any writer's; but these six are the places where confident fluency most often outruns truth, and the reason is one you met in Letter 5. Claude writes the most fitting continuation, and a wrong number in the right place is a perfectly fitting continuation.

Now how to check, and here there are four methods, each suited to a different kind of claim. The first is to ask for sources and follow them, which the next letter covers. The second is to run the code: a script's claim about what it does is settled by running it in rehearsal, as Letter 23 did, and a formula's claim is settled by pasting it into the sheet. The third is to test on one case you can do by hand, the treasurer's method of Letter 22: pick one row, one month, one person in the tree, and reproduce the answer yourself. If one case checks, you have grounds to trust the method on the rest; if it fails, you have found the error cheaply. The fourth is to compare with a known answer: ask a question whose answer you already hold, and see whether the reply earns your trust before you ask the one you cannot check. Here is the fourth method as a prompt, in an area where it matters:

```text
Before I ask about my own situation: what is the current rate of
value added tax in Nigeria, and when did it last change? Tell me how
confident you are and whether this could have changed since your
training.
```

An honest answer, from a partner without web search switched on, will give a figure, name the year it last changed as far as it knows, and say clearly that tax rates change and that it cannot see the present. That last sentence is the one you are testing for. If it arrives, you are working with a partner that marks the edge of its knowledge, and you can proceed to your real question, verifying the figure against the tax authority's own page. If instead you receive a flat number with no hedge, you have learned something about how to read the rest of the conversation. Either way, you checked the instrument on a known weight before trusting it with an unknown one.

There is a phrase among programmers that belongs to everyone now: the compiler does not flatter. When a programmer writes code, a program called the compiler reads it and either accepts it or lists, coldly and precisely, every place it is wrong. The compiler does not care how elegant the code looks or how confident the programmer feels. It is for this reason that programmers trust working programs: they have passed a judge with no interest in being kind. Most of life has no compiler. A report is read by people who may be too polite or too busy to find the wrong date. A business plan meets reality only after the money is spent. The discipline of verification is the act of building yourself a compiler where the world has not supplied one: the hand-check, the single test case, the known answer, the followed source. Claude, for all its skill, is on the side of the writer, not the compiler; it will produce what you asked for in the most fitting form. You must supply the judge.

Here is the isomorphism, and you have watched it a thousand times without naming it. In every market on the continent, when you hand a trader a 1,000 naira note for 350 naira of tomatoes, she counts out your change once into her hand, and then, before giving it to you, she counts it a second time, often aloud, and often while looking you in the eye. It is not that she miscounted the first time; usually she did not. It is that the second count costs her two seconds and the first count, uncounted, could cost her 100 naira ten times a day, and she has done the arithmetic of that trade long ago. The second count is not distrust of her own hands. It is respect for the stakes, and knowledge that a count that has been made twice by two different motions of the hand is a count she will not have to argue about. Your hand-check of Claude's row is the second count. The known answer is the trader checking the note against the light. The run in rehearsal is the trader counting into her palm before counting into yours. The whole of verification is already in the market, practised by people who have never heard the word.

Let me name the structure beneath the habit. A claim becomes knowledge when it has been confirmed by a path independent of the one that produced it. The trader's second count is independent of the first because it is a different motion. Your hand-check is independent of Claude's working because it is a different mind. The formula in your own spreadsheet is independent because the spreadsheet is a different machine. The source you follow is independent because the document exists outside the conversation. What all the methods share is independence, and what the untrustworthy methods share is its absence: asking Claude "are you sure?" is not independent, and its "yes" is worth little, for the same reason that asking the trader "did you count right?" is worth less than counting. The next two letters are about two particular forms of independence, the named source and the second mind. This letter is about the principle that unites them.

I will close with the awe that this letter deserves, which is an awe at the old thing rather than the new. We have built a partner that can write anything in any voice at any speed, and the way to use it safely turns out to be a discipline that every market woman from Kumasi to Kampala already practises, and that the scribes and treasurers and engineers before us practised, each in their own medium. Count the change twice. The machine has changed everything about how fast the answer arrives. It has changed nothing about what makes an answer true.

```claude-exercise
//! task: Take an answer Claude gave you this week that you acted on or planned to act on, and verify it with at least two of the four methods: follow a source, run the code or formula, test one case by hand, or compare with an answer you already know.
//! check: You can name the specific name, number, date, quote, link or output you checked and the independent path you checked it by.
//! check: At least one check was done by a path other than asking Claude whether it was sure.
//! check: You found either an error or a confirmation, and in both cases you can say exactly which claim it concerned.
//! hint: A check is only a check if it is independent of the thing checked; the trader's second count is a different motion of the hand.
```

### Letter 27: On Sources and the Witness Who Must Be Named

Dear Reader,

Of all the ways in which Claude can mislead a trusting reader, the most dangerous is also the most respectable looking: the citation. A reference to a study, a law, a book, a court case or an article carries an air of having been checked, and so the eye slides past it reassured. I must tell you plainly that a fabricated citation looks exactly like a real one. It has an author with a plausible name, a title in the proper style, a journal that exists, a year that fits, sometimes a volume and page number. It is, in Letter 5's phrase, the structure of a fact without the fact, produced because a citation is what fittingly follows a claim of that kind, and the model's whole nature is to produce what fittingly follows. The remedy is not to distrust all references. It is to adopt the rule of every honest court: a witness must be named, and a named witness must be produced.

Start by asking where a claim comes from, and ask in a way that separates the kinds of knowing. There are three. Claude may know something from its training, in which case it can tell you roughly what sort of source it would be found in but cannot guarantee any particular one. It may have fetched something from the web during your conversation, where web search is switched on, in which case it can point to the exact page it read. Or it may have read it in a document you gave it, in which case it can quote the page. These three are not equally reliable, and your question should force the distinction:

```text
You said that mobile money raised household savings in Kenya. Where
does that come from? For each source, tell me whether you are
recalling it from training, fetched it just now, or read it in a
file I gave you. If recalling, say so and give me enough to search
for it myself, and tell me how sure you are that it exists.
```

A good answer will, for instance, point you to the study by Tavneet Suri and William Jack published in the journal Science in 2016 on the long-run effects of M-Pesa, and will mark it as recalled from training. That marker is your cue. You open a search engine, you type the authors and the title, and within a minute you either find the paper or you do not. In this case you will find it. In other cases you will find that the title is real but the finding is not what Claude said, or that the author is real but never wrote that paper, or that nothing of the kind exists. Each of these is a different error and each is caught by the same act: going to look. The citation is the name of the witness. Finding the paper is producing the witness in court.

When web search is on, the game changes and you should know how. Claude can go and look, and when it does it can cite the page it actually read, and you can click through to it. This is far better than recall, but it has its own failure, which is that the page it found may itself be wrong, out of date, or a copy of a copy. So the rule becomes: follow the link, and read the part of the page that is supposed to support the claim. Does the page say what Claude said it says? Is the page the original, or a blog repeating a rumour of the original? Who wrote the page, and when? Ask Claude to help you with exactly this: "Quote the sentence on that page that supports the claim, and tell me who published the page and on what date." A partner that has read the page can do this at once; a partner that is recalling cannot, and will either say so or produce a sentence you will fail to find on the page. Either outcome tells you what you need.

Documents you give are the strongest witness, and this is why Letter 14 pressed you to hand over the paper rather than describe it. When you ask a question about a contract you uploaded and ask for the clause to be quoted with its number, you can turn to the clause and read it. The witness is in the room. If the quoted words are not in the document, you have caught a fabrication in the one place where fabrication has no excuse, and you should treat the rest of that conversation with care. Reading the quoted clause yourself is not pedantry. It is the lawyer's habit, and it is the reason lawyers ask to see the paper.

Here is the isomorphism, and it is one of the oldest principles of justice on this continent and every other. In the customary courts of the Akan, the Igbo, the Yoruba and most peoples of Africa, as in the Roman and the English courts, a dispute was never settled on rumour. A claim had to be carried by a witness who could be named, called, and questioned by the other side, and who spoke under an oath that bound them to the truth before their community and their ancestors. Hearsay, the report of what someone else was said to have said, was weighed as nearly nothing, not because the elders were naive about human honesty, but because they were wise about it: a claim that cannot be traced to a person who saw it cannot be tested, and a claim that cannot be tested cannot be the basis of a judgement that will bind a neighbour. A citation you have not followed is hearsay. Claude is reporting what it believes the record says. The paper itself, open on your screen, is the witness standing in the court, and until it stands there, the claim is a rumour in a fine coat.

The deeper structure is this. A reference is a pointer to evidence, not the evidence. The pointer can be perfectly formed and point at nothing; indeed it is easiest to form perfectly when there is nothing to constrain it. The value of a reference lies entirely in whether the thing it points to exists and says what is claimed, and that can only be known by following it. This is why the habit of following references is not a mark of suspicion toward Claude in particular but of literacy in general. Scholars have always followed references, and the ones who did not have always, sooner or later, been embarrassed by a footnote that led nowhere. What Claude has changed is only the volume of well-formed pointers available, which makes the old habit more necessary, not less.

There is something I find moving in this. The oath, the witness, the demand that the one who claims must also produce: these were among the first inventions of every society that wished to live together without violence, and they are now exactly the instruments we need for living with a machine that speaks fluently about everything. The elders under the tree knew that the shape of a true statement and the shape of a false one are the same shape, and that only the witness can tell them apart. We have built a machine that proves them right every day.

```claude-exercise
//! task: Ask Claude a factual question in an area you care about and require that every claim name its source and say whether it is recalled, fetched or read from a file you gave; then follow at least two of the named sources yourself.
//! check: For each of the two sources, you either found the actual document and the passage that supports the claim, or you can state that it did not exist or did not say what was claimed.
//! check: At least one source was marked by Claude as recalled from training rather than fetched, and you treated it as unconfirmed until you found it.
//! check: If web search was on, you clicked the cited link and found the supporting sentence on the page itself, not in Claude's summary.
//! hint: A citation is the name of a witness; only producing the witness settles the claim.
```

### Letter 28: On the Second Opinion and the Fresh Pair of Eyes

Dear Reader,

The two previous letters gave you independence of method: the hand-check and the named source. This letter gives you independence of mind, which is the oldest remedy for error there is, and which Claude makes available in a form no earlier generation enjoyed. The principle is that the mind which produced a thing is the worst judge of it, because it carries the assumptions that produced the thing into the judging, and so sees what it meant rather than what is there. The remedy is a second mind that carries no such baggage. You cannot always find a colleague at midnight. You can always open a new chat.

There are three techniques, and they rise in strength. The first and weakest is to ask Claude to critique its own answer in the same conversation. It is weak because the same context that shaped the answer shapes the critique; the conversation has, in Letter 2's image, already sung the tale, and the critic has heard every verse. Yet it is far from useless, if you ask properly. Do not ask "is this good?", which invites agreement. Ask for a role and a quota:

```text
Now read your answer above as a sceptical editor who has been told
it contains at least three weaknesses. Find them. For each, say what
is wrong, why it matters to the reader I described, and what you
would change. Do not praise anything.
```

The role gives it a stance; the quota forbids the comfortable verdict that nothing is wrong; the ban on praise saves you from the paragraph of reassurance that would otherwise open the reply. You will get three real weaknesses, and usually at least one you had not seen. The technique is cheap, so use it on anything that matters, but know its limit: it is the same mind reconsidering.

The second technique is the fresh pair of eyes, and it is the heart of this letter. Open a new conversation. Paste into it only the output, the letter, the plan, the code, the table, with none of the brief that produced it, none of the back-and-forth, and above all none of the praise that may have accumulated along the way. Then ask for a review as if the thing had arrived from a stranger: "A colleague has written this proposal for a cooperative's loan application. Review it as the loan officer would. What would make you refuse it? What is missing? What is unclear?" The new chat knows nothing of your intentions, your corrections, or the eleven rounds of polishing, and so it reads what is actually on the page. It will find the ambiguity you stopped seeing in round four. It will ask the question the old chat answered in your head but never on paper. This is exactly what happens when a human reviewer who was not in the meeting reads the minutes: they catch what everyone in the room had agreed to assume. The new chat is that reviewer, available in a second, and it is the single most valuable habit in this Part after verification itself.

The third technique asks for the strongest case against. When you have a plan, a decision or a conclusion, ask, in a fresh chat or the old one, for the best argument that you are wrong: "Here is my plan to open a second shop in Kisumu. Make the strongest case you can that I should not. Use my own numbers. Do not soften it." A partner that is asked for the case against will build it with the same skill it used to build the case for, and you will meet objections at your desk that you would otherwise meet in the market with your money already spent. Some of the objections will be weak and you will dismiss them with reasons, which strengthens your plan. One or two will be strong, and you will have met them in time. This is the only cheap place to meet a strong objection.

Here is the isomorphism, and it belongs to the Igbo, whose political genius was a society that governed itself without kings. Igbo enwe eze, the saying goes: the Igbo have no king. Matters of the village were settled in the assembly, and the assembly had a rule, which is also the rule of justice everywhere but which the Igbo practised with particular rigour: no matter was decided until the other side had been heard. A man who came with a grievance against his neighbour did not receive a verdict on his account alone, however eloquent. The neighbour was sent for. The elders heard him. Only when both accounts stood in the open air of the square did the gathering weigh them, and the proverb that governs the whole is egbe bere, ugo bere: let the kite perch and let the eagle perch, and if one says the other may not, let its wing break. The first technique, the self-critique, is the complainant being asked to state his own weaknesses, useful but limited. The second, the fresh chat, is sending for the neighbour who was not in the room. The third, the case against, is the elders insisting on hearing the other side even when no one has come to argue it. The Igbo assembly knew that a case heard from one side is not a case, and the knowledge is ready for use on anything Claude has made for you.

Let me draw out the structure, because it explains why the fresh chat works and the same-chat question only partly does. Every conversation with Claude accumulates a context, and that context is a lens. By the tenth turn the lens has been ground to your purposes: it knows what you wanted, it has been told what you liked, it has adopted your framing. This is precisely what makes a long conversation productive and precisely what makes it a poor judge. Judgement requires a lens ground to a different purpose, or no lens at all. The fresh chat supplies that. It is not smarter than the old one; it is the same model. It is merely uncontaminated, and uncontamination is most of what a second opinion is. For the same reason, when you bring the fresh chat's review back to the old one, do not say "someone found these faults, are they right?", which invites defence. Say "fix these three things", and let the old chat do what it does well.

A caution belongs here. The second opinion is a check on judgement, not a substitute for the checks of the previous two letters. A fresh chat reviewing a report will catch a weak argument and an unclear paragraph; it will not reliably catch a wrong number, because it has no more access to the truth than the first chat had. The row you check by hand and the source you follow verify facts. The second mind verifies thinking. You need both, and the person who has both habits has built around their work the same two walls that science and law built around theirs: evidence, and adversarial review.

What moves me in this is how exactly the oldest wisdom of the village square fits the newest instrument. The elders did not know what a context window was. They knew that a mind which has heard only one side has been shaped by it, and that justice requires a mind that has not. We have made a thing that can be that unshaped mind on demand, at midnight, for a trader in Onitsha with a loan application due in the morning. Let the kite perch, and let the eagle perch.

```claude-exercise
//! task: Take something Claude made for you that you were pleased with, and submit it to all three second opinions: a self-critique with a role and a quota of three in the same chat, a review in a brand-new chat that sees only the output and a description of the intended reader, and a request for the strongest case against it.
//! check: The fresh chat found at least one problem the original chat had not mentioned, and you can state it.
//! check: The self-critique produced three weaknesses and no praise; if it praised, you can show the sentence that forbade it was missing from your prompt.
//! check: The case against contained at least one objection you took seriously enough to change the thing or to write down your answer to it.
//! hint: The mind that produced a thing is the worst judge of it; the fresh chat is the neighbour who was not in the room.
```

### Letter 29: On Taste and the Ceiling of Your Own Judgement

Dear Reader,

We have spent three letters on checking: counting the change, naming the witness, calling in the fresh pair of eyes. All of that is the floor. It stops a bad answer from passing as a good one. This letter is about the ceiling, and I must tell you plainly that the ceiling is you. Claude can produce ten versions of anything in the time it takes you to read one. It cannot prefer. It can rank, if you ask it to, by criteria you give it or by what the enormous library it read tends to applaud, but the act of saying "this one, not that one, and here is why" belongs to the person who will put their name on the result. The quality of what you make with this partner is bounded above by the quality of your judgement about what is good, and no cleverness of asking can lift a result past the eye that accepts it.

Let me show you what this looks like in practice, because it is easy to nod at and hard to do. Suppose you run a small school in Enugu and you want a line for the gate, the sentence every parent will read each morning for years. You write a decent brief:

```text
Write five one-line mottos for a primary school in Enugu whose
promise is that every child leaves able to read, reason and
build. Plain English. No clichés about the future or about
leaders of tomorrow. Under ten words each.
```

Claude gives you five, and they are competent: "Every child reads, reasons and builds." "Where reading leads to reasoning, and reasoning to making." "A school for hands as well as heads." "Read. Reason. Build. Every child, every day." "We teach children to make things that last." Now watch two readers receive the same five. The first reader writes, "These are okay. Make them better." Claude obliges with five more of exactly the same quality, because "better" gave it nothing to move toward; it can only return to the centre of what the library calls good, and the centre is where it already was. The second reader writes something else:

```text
The third says what we actually do, but "hands as well as heads"
is borrowed; I have seen it on other gates. The first is honest
and flat: "reads, reasons and builds" is a list, not a promise.
Keep the first's claim. Give it the fourth's rhythm. Use the word
"make" rather than "build", because our children make things
with their hands from Primary One, and "build" sounds like a
slogan from a bank.
```

The answer that comes back from that message is in a different class, not because Claude became cleverer between the two messages but because the second reader had words for what was wrong. That is the whole of this letter in one example. Taste is two things joined: knowing what good is, and having words for it. Most people have the first in some degree; nearly everyone lacks the second, and it is the second that a partner can use. "Make it better" is a wish. "The verb is slack and the claim is borrowed" is an instruction.

How does one acquire the words? The way every master acquired them: by reading the best work in your field and naming, out loud or on paper, what it does. Keep a file of exemplars. When you read a proposal that wins, a message that gets the reply, an opening paragraph you envy, copy it into the file and write one sentence beneath it saying what it does that the ordinary one does not. You will find this hard at first, and here is a legitimate use of the partner: ask it to help you name. "Here are two openings. I prefer the first. Tell me three things it does that the second does not." Claude is good at this; it has read more criticism than any critic. It cannot have your preference, but it can hand you the vocabulary for the preference you already have, and the vocabulary is what you were missing. Within a month your corrections to its drafts will be sharper, and sharper corrections, as Letter 11 showed, are what make the second pass true.

Now the isomorphism, and it is one of the oldest on the continent. At Bonwire, outside Kumasi, where kente has been woven for centuries, the loom is not the rare thing. There are many looms, and an apprentice of two years can produce a strip on any of them. What is rare is the master weaver's eye. The master looks at a strip and sees that the weft three fingers from the selvedge was beaten a hair too tight, that the tension changed where the weaver stood up to stretch, that the colour sequence of this adweneasa is correct but the proportion is off because the gold was pulled thin to save thread. The apprentice did not see any of it until it was named, and learns to see precisely by having it named, strip after strip, until the apprentice's own eye catches the fault before the master does. The loom's capacity to produce any pattern was never the limit. The eye that accepts or rejects the cloth is the limit, and it is the eye that is called the master, not the loom. Nobody at Bonwire has ever said that the loom wove the cloth.

There is a particular reason this matters with Claude more than with other tools. Claude is agreeable. Ask it whether the draft is good and it will tend to find things to praise, and the praise will be plausible, because the draft is probably at the level the library calls good. If you accept the first draft, you will receive the first draft forever; the partner has no reason to move. The people who get remarkable results from it are, without exception, the people who reject most of what they receive, with reasons. Rejection with reasons is teaching, and because the whole conversation is re-read every turn, the teaching holds for the rest of the chat. Your standards, stated, become the temporary standards of the partner. Your standards, unstated, leave it at the average.

Here, then, is the wonder I want you to sit with. The whole library of human making can now answer in a second, in your language, in any form you ask, and the one quantity it cannot generate is the quantity of your caring about the difference between the good line and the right one. That caring, and the words you find for it, were always the scarce thing in every workshop on earth. The machine has not made them less valuable. It has made them the only thing in the room that is yours.

```claude-exercise
//! task: Take one paragraph you have written for a real purpose (a message, a proposal, a post) and ask Claude for three rewrites. Pick one, and write Claude a single sentence saying why, naming a specific property (a word, a rhythm, a claim, a length). Then ask it to revise using only that reason.
//! check: Your reason names something you could point to with a finger, not "better", "stronger" or "more professional".
//! check: The revision changed the thing you named and left the rest alone.
//! check: You can say which of the three you would be embarrassed to send, and why, in one sentence.
//! hint: The loom produced all three; the eye that chose and the tongue that said why are the parts that cannot be delegated.
```

### Letter 30: On Privacy, Safety and the Things You Do Not Paste

Dear Reader,

Everything in this book so far has been about giving Claude more: the file rather than the description, the photograph, the standing instructions, the whole job rather than a corner of it. This letter is the counterweight. There are things you should not give, and knowing which, and why, is as much a part of the craft as writing the brief. A partner you can trust is one you have decided what to trust it with.

Begin with the plain mechanics, because the rule follows from them. When you type into a chat, your words leave your phone and travel to a computer you do not own, where the model reads them and writes back. The provider has a policy on what is stored and for how long, and you should read it for the plan you are on, rather than take my word or anyone's; policies change and I will not quote one here. But one truth holds whatever the policy says: a secret that is never sent is safer than a secret sent under any promise. This is not suspicion of anyone. It is the same arithmetic the bank uses when it tells you that no employee will ever ask for your PIN. The strongest protection for a secret is that it does not travel.

There are three classes of thing to hold back, and they differ in kind. The first is credentials: passwords, PINs, the one-time code from your bank, a private key, a wallet's seed phrase, an API key. These are never pasted, in any form, for any reason. If you need help with a login that is failing, describe the failure; the password itself is never part of the question. The second class is other people's private data: your customers' names beside their phone numbers, a patient's record, your employees' salaries, a student's marks beside the student's name, anyone's national identity number. These are not yours to send, whatever your intentions, and the people they belong to never agreed to the journey. The third class is your own material that you cannot afford to have stored: the contract still under negotiation, the medical result, the accounts not yet filed. Here you must judge, and the point is only that you judge consciously, each time, rather than paste by habit.

The technique that makes all three classes workable is this: redact, but keep the shape. Analysis needs the structure of the data, not the identities in it. Suppose the treasurer of a traders' association in Onitsha wants help finding who is behind on dues. The real list has forty names and forty phone numbers. The treasurer makes a copy in which each member becomes a label and the numbers are gone:

```text
member, joined, dues_paid_2026, last_payment
M01, 2019-03, 36000, 2026-09-14
M02, 2021-07, 24000, 2026-06-02
M03, 2018-01, 48000, 2026-11-20
...
Annual dues are 48,000 naira, payable monthly at 4,000.
Which members are more than two months behind, and what is
the total owed? Show the method so I can check one row.
```

The answer is exactly as useful as it would have been with real names, because every quantity the question depends on is still there. The treasurer keeps the key from M01 to the real names in the notebook at home, where it has always been. Notice that the redaction was done by hand, in a spreadsheet, before anything was pasted; asking Claude to redact the list would mean sending the list. If the list is long, ask Claude for a spreadsheet formula that does the redaction, and run the formula yourself; the formula touches your data on your device, and only the shape goes out.

Now refusals, because every reader meets one eventually and most misunderstand it. Claude is trained to decline some requests: to help with harm to people, to produce certain private information about individuals, to cross certain lines in medicine, law and weapons. Sometimes it declines things that are entirely proper: a nurse asking about a dosage, a novelist researching a poison, a security student asking how an attack works in order to defend against it. When this happens, the remedy is honesty and narrowing, not cleverness. State your context plainly and make the request smaller and more specific. "I am a community health worker in Kisumu preparing a teaching sheet for mothers on mixing oral rehydration solution at home; give me the WHO proportions and the three most common mistakes" will be answered where a bare "how much salt can a child take" may not. What you must not do is reach for tricks, the role-plays and pretend scenarios that circulate as advice. Some of them work, and every one of them makes the answer worse, because you have told the partner to pretend, and it will then pretend about the facts too. A refusal is also information: it tells you the request sits near a line, and it is worth a moment's thought about why.

On sensitive matters, use the partner for what it is. Claude is the most well-read friend you have, and a well-read friend is exactly who you want when the hospital letter arrives in language you cannot parse, or the landlord's clause looks wrong, or the tax form asks a question you do not understand. Ask it to explain the letter in plain terms. Ask it what questions to bring to the doctor, the lawyer, the accountant. Ask it what the clause would mean if enforced. Then take those questions to the professional, because the friend is not the physician, and the stakes in these matters are of the kind Letter 26 told you to check twice. Where a decision cannot be undone, the partner informs it and a person makes it.

The isomorphism is the family compound, which every reader of this book has stood inside. The wall around the compound in Kano or Nsukka was never a sign of distrust of the neighbours. It is a statement about kinds of information: some things belong in the inner courtyard, some at the gate, some in the market, and the wall is what lets the family be open in the market precisely because it is closed at home. The Yoruba say that what is spoken in the house is not carried to the market, and the saying is not about secrecy but about sovereignty: the family decides what crosses the wall, and because it decides, it can speak freely in both places. There is a gate, and there is someone at the gate, and that someone is you. Everything you have learned about giving Claude context is the market. This letter is the gate.

And here is what I find quietly beautiful in it. A partner that sees only what you choose to show is not a diminished partner; it is the only kind you can trust completely, because the trust rests on your own hand and not on anyone's promise. The care you take with your customers' names, with the patient's record, with the secret that is not yours, is the same care that makes you the kind of person others trust with those things. The gate is where the sovereignty lives, and the one who keeps it well is free everywhere else.

```claude-exercise
//! task: Take a real document you want Claude's help with that contains private details (a member list, an invoice, a message thread). Make a redacted copy by hand: names become labels, numbers that identify people are removed, amounts and dates are kept. Give Claude the redacted copy with your question.
//! check: Nothing you pasted could let a stranger identify a real person or log in to anything.
//! check: Claude's answer was as useful as it would have been with the real names, because the shape of the data was intact.
//! check: Asked "what in this message could identify a real person?", Claude found nothing you had not already removed on purpose.
//! hint: Analysis needs the shape of the data; identity is not part of the shape.
```

## Part VI: The Habits That Compound

### Letter 31: On the Daily Loop and the Morning at the Well

Dear Reader,

Part V gave you the tools of trust. Part VI is about what the tools become when they are used every day, which is to say habits, and habits are the only thing in this book that compounds. A good brief gets you a good answer once. A daily loop gets you a slightly better week every week for the rest of your working life, and the difference between those two is the difference between a trick and a practice.

The loop has three moments, and none of them should take more than ten minutes. The first is the morning brief. Before the day takes you, open a chat and tell it what the day holds: the appointments, the three things that matter, the thing that is worrying you. Then ask for an ordering and for the one thing that, if it is done, makes the day a success even if nothing else is. Here is what that looks like for a soap maker in Kumasi:

```text
Morning brief, Tuesday. Power has been off since 5am so the shop
opens late. Today: supplier call at 10 (shea butter; we owe him
GHS 1,200), school fees due Friday, 40 units to pack for the
Accra order, and I have not replied to the Facebook messages
since Saturday. I am worried about the fees. Order the day. Tell
me the one thing that must happen. Say what to drop if the power
stays off.
```

The answer will be five or six lines: the supplier call first because it is fixed and because money owed is the thing that compounds against you; the Accra packing in the afternoon when the light is back; the Facebook replies in the ten minutes before the call, because three days of silence costs more customers than one bad morning; the fees named as the one thing, with a suggestion to ask the supplier for a split payment on the call, since that is the only lever that touches both worries. You could have worked this out alone. The point is that you would not have, not at six in the morning with the generator refusing to start. The value of the brief is not the partner's cleverness. It is that you were made to write the day down, and a day written down can be looked at, and a day looked at can be ordered.

The second moment is the planning chat, and you already know it from Letter 12. When a task is large, the palaver comes before the work: tell the partner the task, ask it to ask you questions, let it lay out a plan, correct the plan, and only then begin. The third moment is the evening review, which closes the loop the morning opened:

```text
Evening. Done: supplier call (he agreed to 600 today and 600
next week), 25 of 40 units packed, Facebook replies sent. Not
done: 15 units. Fees: still unsure; I will know Thursday. Carry
forward: 15 units, and I need to decide whether to take the
second Accra shop's order. One sentence: what pattern do you see
in this week's entries so far?
```

The evening entry does something the morning cannot: it records what actually happened against what was planned, and the gap between the two is where every improvement in your working life will come from. After a week of entries, the pattern question starts to return things you did not know about yourself: that the packing always slips when there is a call in the morning, that "I will reply tomorrow" has appeared four times, that the fees worry has been in every entry since the fifth and has not been acted on. A partner that re-reads everything every turn is very good at noticing what repeats.

Where should the entries live? Make a Project and call it Days. Give it standing instructions: who you are, what your business is, how you want to be briefed, and the two or three questions you want asked every morning. Each day's chat lives inside the Project. Remember from Letter 18 that the chats in a Project do not see one another unless what they share is in the Project's knowledge, so once a week, copy the week's entries into a single journal document in the knowledge and ask for the weekly review from there. Where memory is enabled, Claude can carry some things across chats for you; where it is not, the journal document is the memory, and you build it by hand, which is no hardship, since it is seven short pastes. On the free plan you have up to five Projects, and Days is a good use of one.

I want to say a word about the discipline itself, because the partner is secondary to it. The trader who keeps a notebook and the trader who keeps a good memory look equal for a month. By the end of a year the notebook has won, and by the end of five the two are not in the same business. Writing a thing down is the oldest technology of the mind, older than the wheel, and what Claude adds to it is only this: the notebook now talks back, and asks what repeats. That is not a small addition, but it is an addition to a practice that works without it, and if you keep the practice and lose the partner you will still be ahead.

The isomorphism is the morning at the well, which my grandmother would have recognised and which many readers still live. In villages across the continent the women go to the well at the same hour each morning, and the water is the excuse. What actually happens at the well is that the news of the night is carried, the dispute of yesterday is settled, the plan of the day is shaped, and the one who did not come is noticed and asked after. The structure is the fixed hour and the fixed place; everything else is yielded by the structure. A well visited at the same hour keeps a village informed. A well visited whenever someone remembers keeps no one informed, though the water is identical. Your daily loop is the fixed hour. The brief is the water. What the hour yields is the record and the pattern, and neither exists unless the hour is kept.

One caution, because I have watched this habit die of its own success. The morning brief must not become a morning of chatting. Ten minutes, one question answered, the chat closed, the day begun. The loop is small so that it survives bad weeks, and it is in the bad weeks that it matters most. A practice you can keep when the power is off and the fees are due is a practice; everything else is a mood.

And so to the awe of it. The day, written down and asked about, becomes an object that can be improved, which an unwritten day never can. The oldest instrument of the thinking mind, the record, has met the newest, a reader that reads the whole record every time and tires of none of it. Between them sits a woman in Kumasi at six in the morning, and the quality of her year is being decided in ten minutes at the well.

```claude-exercise
//! task: Make a Project called Days with standing instructions about who you are and how you want to be briefed. For three consecutive days, give it a morning brief in the shape above and an evening review. On the third evening, ask it what repeated.
//! check: Three mornings and three evenings are written down, each in under ten minutes.
//! check: Each morning named one thing that must happen, and each evening said whether it did.
//! check: On the third evening Claude named a pattern you had not said aloud, and you can say whether it is true.
//! hint: The water is the excuse; the yield of the well is the hour kept.
```

### Letter 32: On Learning Anything and the Feynman Loop

Dear Reader,

Richard Feynman, who taught physics as if it were gossip, had a test for whether he understood a thing: could he explain it, plainly, to someone who did not know it, and where his explanation went vague, there was the gap in his own knowledge. He made the test into a loop. Learn the idea. Explain it in your own words as if to a child. Find where the words run out. Go back to the source for exactly that piece. Explain again. The loop is the most reliable way to learn anything that has ever been found, and until recently it had one defect: it needed a patient listener who knew the subject and would correct you, and such listeners are scarce and tired. You now have one, in your pocket, who is neither.

The way to use it is not to ask Claude to explain things. Anyone can do that, and the explanation will be good, and you will forget it by Thursday, because reading an explanation is not learning. The way to use it is to set the partner up as a tutor who refuses to move on until you have explained the thing back. Here is such a setup, for a tailor in Kaduna who wants to understand her own accounts:

```text
Be my tutor in double-entry bookkeeping. I run a small tailoring
shop in Kaduna and I know nothing beyond cash in and cash out.
Rules: one idea at a time, with an example from my shop. After
each idea, ask me to explain it back in my own words, and correct
me before going on. Then give me one small problem. Do not move
to the next idea until I have got the problem right. Begin.
```

Claude begins with the one idea beneath all the others: every event in the shop touches two accounts, because value never appears from nowhere; it moves from one place to another, and the two entries record where it left and where it arrived. It gives the example: you buy fabric for 20,000 naira in cash, so the Fabric account gains 20,000 and the Cash account loses 20,000. Then it asks you to explain it back. You write, "Debit is money coming in and credit is money going out." And here the loop earns its keep, because that is wrong, and it is wrong in the way almost everyone is wrong at the start, and the partner says so:

```text
Not quite, and this is the most common confusion, so it is worth
getting right now. Debit and credit do not mean in and out. They
are the left and right sides of the record. Each kind of account
has a side on which it grows: assets like Cash and Fabric grow on
the debit side; what you owe, and what the business owes you as
its owner, grow on the credit side. So buying fabric for cash is
a debit to Fabric (an asset growing) and a credit to Cash (an
asset shrinking). Both are assets; nothing "came in" from
outside. Try the explanation again, using the word "side".
```

You try again. It is better. Then the problem: a customer pays 15,000 naira for a kaftan she ordered last month on credit. Which two accounts, which sides? You answer, you are corrected or confirmed, and only then does the second idea arrive. Twenty minutes of this teaches more than two hours of reading, and the reason is exactly Feynman's: you were made to say it, and saying it found the gap, and the gap was filled at once, while it was still a gap and not a habit.

The loop works for any subject that has a structure to be understood, and that is most of them. For Rust, which this library teaches in Letters on the Ownership of Memory, set the tutor to give you a concept, make you explain ownership back in the language of the washroom key, and then give you a six-line program to fix. For Swahili, tell it to converse with you only in Swahili at the level of a beginner, to correct every message in one line before replying, and to introduce one new structure a day. For law, give it the tenancy agreement and ask it to teach you the clauses one at a time, making you say in your own words what each one lets the landlord do. In each case the shape is the same: explanation, your explanation back, correction, one problem, and no advance until the problem is right. The subject changes; the loop does not.

I must add the caution this book has made you expect. The partner is a superb tutor of structure and an unreliable witness of fact. The logic of debits will not be wrong; the date a particular tax rule came into force may be. The grammar of Swahili will be nearly always right; a claim about how a word is used in Mombasa rather than Dar es Salaam deserves a native speaker. So give the tutor the source where one exists: upload the chapter, the statute, the textbook, and tell it to teach from that and to say when it is going beyond it. Then verify one fact per session in the way Letter 27 taught. A tutor who is checked is better than one who is trusted, and the checking is itself part of the learning.

You have been inside this loop already, perhaps without naming it. At the end of every letter in this library, the reader is asked to explain the letter's idea in their own words, and then shown the letter's own closing to compare. That is the Feynman loop with the library as tutor and you as the one who must say it. The questions were made from the titles on purpose: "On X and the Y" becomes "explain X; where does Y come in?", and if you cannot say where the well comes into the daily loop, you have not yet got the letter, however pleasant it was to read.

The isomorphism is the age-grade, which the Igbo and many other peoples of the continent used for centuries as the engine of education. Boys and girls born within a few years of one another form a grade that moves through life together, and the grade two or three years ahead is responsible for teaching the one behind: the dances, the work, the rules, the history. The elders knew what every teacher discovers: the one who teaches learns most, because teaching forces articulation, and articulation finds the gap. A sixteen-year-old who must explain the planting calendar to a thirteen-year-old discovers in the explaining which parts she never understood, and goes to ask. The structure does not test what you know by asking you to recognise it; it tests by making you produce it for someone else. Claude as tutor is the junior grade that never grows up and never tires of your third attempt, and the test it applies is the same one the elders applied: not "do you know it" but "say it".

The wonder here is a democratic one. There is now, in every town on this continent with a signal, a tutor in every subject, infinitely patient, who will hear your wrong explanation at midnight and correct it gently and ask for another. And the thing that makes this tutor work is not new at all. It is the oldest law of learning, known to every griot and every age-grade: you know what you can say, and nothing else.

```claude-exercise
//! task: Choose a subject you have wanted to learn (a language, bookkeeping, a letter of this library). Set Claude up as the tutor with the rules in this letter and run the loop for one idea: its explanation, your explanation back, its correction, one problem.
//! check: You wrote an explanation in your own words before Claude judged it, and it found at least one thing to correct.
//! check: You solved a problem Claude set, and it told you plainly whether you were right.
//! check: You checked one factual claim from the session against a source outside the chat.
//! hint: The grade that teaches learns most; make yourself the one who has to say it.
```

### Letter 33: On the Written-Down Brain and the Instructions You Keep

Dear Reader,

By now you have given Claude the same instructions many times. You have told it your business, your customers, the words you dislike, the length you want, the fact that your customer names are already changed. You have typed these things at the top of chat after chat, and on the days you forgot, the answer came back in the wrong voice and you spent three turns fixing what one paragraph would have prevented. This letter is about ending that. You are going to write the paragraph once, keep it, and give it to every Project and every chat for the rest of your working life. I call it the written-down brain, and it is the single habit in this part that most separates the people who work with Claude from the people who talk to it.

The document has five parts, and I want to show you a real one rather than describe it, because this is a letter about showing. Here are the standing instructions of a soap maker in Kumasi, as she might keep them today:

```text
STANDING INSTRUCTIONS: Amara, Nkwa Naturals, Kumasi (Dec 2026)

Who I am: I make and sell shea butter soaps and creams. Two
staff. Customers are mothers aged 25 to 45 in Kumasi and Accra
who buy on WhatsApp and Instagram, plus four shops that buy
wholesale.

My voice: warm, direct, short sentences. Twi where it is natural
(medaase, akwaaba), never forced. I do not use "luxurious",
"indulge", "elevate", "game-changer" or "self-care journey".
I make no medical claims about skin conditions, ever.

Formats: WhatsApp messages under 60 words. Instagram captions
under 40 words with one line of hashtags at the end. Price lists
as a plain table in GHS. Emails to shops: formal, three
paragraphs, my name and phone at the end.

Rules: if I have not said who a piece is for, ask before writing.
When I ask for writing, give me two versions, never five. If you
need a fact (a price, a date, an ingredient), ask; do not guess.
Customer names in anything I paste are already changed. Correct
my English only when I ask.

What good looks like: a message a tired mother reads in one
glance and knows what to do next.
```

That is 190 words. Read it again and notice what it is not. It is not a description of Claude's role or a flattering preamble about being a world-class marketing expert; those sentences cost tokens and buy nothing, as Letter 13 told you. It is a set of facts about Amara's situation that the partner cannot know unless told, and a set of rules that encode every disappointment she has had. "Two versions, never five" is there because she once received five and spent the morning choosing. "Ask; do not guess" is there because a caption once named a price that was three months old. "Customer names are already changed" is there so that the partner does not pause to warn her about privacy on every paste. Every line was earned.

Where does it live? In a Project, it goes in the project instructions, and then every chat in that Project begins with it already read; this is what Letter 18 meant by the workshop that stays set up. In a plain chat, it is the first thing you paste, before the question. On a phone, keep it in your notes app and paste it in a single motion. Keep one master copy, and when you have several Projects, give each a copy with a few lines changed for that client or that course, but keep the master as the thing you improve.

And you will improve it, which is the heart of the habit. Every time an answer disappoints you, before you fix the answer, ask one question: what rule, had it been in the document, would have prevented this? Then add that rule, in one line. This is how a five-line document becomes a twenty-line document over a season, with every line a scar. It is also how it stays short, because the second question you ask, every month or so, is which lines have not earned their place. The document is read every turn of every conversation, and Letter 3 taught you that everything read every turn is paid for every turn. A written-down brain that fills a page is costing you context on every message; one that fits a phone screen is nearly free. Put a date at the top so you know which version you are looking at, and when you change a rule, change the date.

I promised that this is the first step toward something, and here is the something. Programmers who work with Claude Code, which Letter 36 will open the door to, keep a file in their project folder called CLAUDE.md, and the partner reads it at the start of every session without being asked. It holds exactly what Amara's document holds: who, what, how, which rules, what good looks like, for a codebase rather than a soap business. The idea is identical and the practice transfers whole. If you have kept a standing-instructions document for three months, you already know how to write a CLAUDE.md; you will only be changing the subject.

The isomorphism is the asafo company. Among the Fante of the coast, the asafo were the companies of the town, each with its flag, its colours, its posts, its songs and its rules, and a company was not its captain. Captains died or disgraced themselves and the company continued, because the rules were not in the captain's head; they were in the flag's emblems, in the songs the whole company sang, in the posts at the company's shrine, written where every member could read them and a new recruit could learn them in a season. The company acted as a company, across generations, because its constitution was external to any one memory. Now consider the alternative Amara had before this letter: her rules lived in her head, and her head, at six in the morning with the generator refusing to start, forgot to mention them, and the partner, which cannot read heads, wrote in the wrong voice. A rule remembered depends on the one who remembers. A rule written is re-read every turn by a reader who never skips a line and never has a bad morning. The written rule is not more intelligent than the remembered one. It is more reliable, and reliability compounds where intelligence does not.

Here is the awe of it. A page of plain words, written once by a soap maker in Kumasi and kept in a notes app, now governs the behaviour of the most widely read entity that has ever existed, every time she speaks to it, without her saying a word of it aloud. Constitutions have always worked this way; the written word outlasting and outperforming the memory of its authors is the oldest trick of civilisation. What is new is only the reader: one that reads the constitution in full, every turn, and keeps it.

```claude-exercise
//! task: Write your own standing instructions, under 300 words, in the five headings above (who I am, my voice, formats, rules, what good looks like). Put them in a Project's instructions, or paste them at the top of two new chats, and ask for ordinary work.
//! check: In both chats, Claude obeyed at least two of your rules that you did not repeat in the chat itself.
//! check: One rule in your document came from a real disappointment, and you can name the answer that caused it.
//! check: The whole document fits on one screen of your phone.
//! hint: The company outlives its captains because the rule lives on the page and not in a head.
```

### Letter 34: On Delegation and the Work You Keep

Dear Reader,

We come now to the question that every person who has ever had help has had to answer, and that the partner makes urgent: what do you hand over, and what do you keep? The wrong answer in one direction wastes the partner; you do by hand what it would do in a minute. The wrong answer in the other direction is far more dangerous, and I have watched it happen to clever people: they hand over not the work but the judgement, and discover too late that a thing was sent, promised or decided in their name that they never read.

Begin with what to hand over, because it is the larger pile and the easier one. Hand over the first draft of anything: the proposal, the letter, the lesson plan, the product description. You will rewrite it, as Letter 21 taught, but the blank page is gone, and the blank page was most of the cost. Hand over the research: what the registration requirements for a cooperative in Rwanda are, with the pages cited so that you can follow them as Letter 27 demands. Hand over the tedious: the forty product descriptions that differ by three words, the renaming of two hundred files, the reformatting of the spreadsheet. Hand over the repeated: anything you have done the same way four times is a standing instruction waiting to be written. The test for this pile is a simple pair of questions: if this comes back wrong, who is harmed, and can it be undone? Where the answer is "only my time, and yes", hand it over without a second thought.

Now the pile you keep, which is smaller and heavier. You keep the decision: whether to take the order, what to charge, whom to hire, whether to sign. Claude can lay out the considerations better than most advisers, and you should ask it to; what it cannot do is answer for the outcome, and the one who answers for the outcome is the one who must decide. You keep the relationship: the message to the friend you have wronged, the condolence, the hard conversation with the staff member who is late again. The partner may help you find words, and often will find better ones than your first attempt, but you choose them, and you send them as yours, having made them yours. You keep taste, for the reasons of Letter 29: it cannot prefer. And you keep responsibility, which cannot be handed to anything, because the people who receive the work receive it from you.

Here is a worked case. A roofing contractor in Kigali is asked to quote for a house. He photographs the drawing, uploads it, and writes:

```text
From this plan, list the roofing materials with quantities
(iron sheets at 3m, timber, nails, ridge caps), and estimate
labour in person-days for a crew of four. Show the method for
each quantity so I can check one. Do not add a margin or a
total price; I will set those.
```

Notice the last sentence. The partner is handed the counting, which is tedious and checkable; the contractor keeps the margin, which is a judgement about this customer, this month, and his own appetite for the job, none of which the partner can know. When the list comes back he checks one quantity by hand, the sheets, because a roof is a thing you can count from a plan in two minutes, and if the sheets are right the method is probably right. Then he decides the price, which was never the partner's to decide. The quotation goes out under his name, every line read.

The mistakes, so that you recognise them. The first is the unread send: the email Claude drafted that you forwarded without reading, which contained a promise you never meant to make. The rule that prevents it is absolute and has no exceptions: anything that carries your name, you read every word of before it leaves. The second is the delegated decision disguised as a question: "should I take this job?" asked of the partner and the answer obeyed. Ask instead "what would I need to know to decide this, and what am I not seeing?", and then decide. The third is the delegated relationship: the apology written entirely by the machine and sent to a person who knows your voice and will hear that it is not yours. People can tell, and when they can tell, the apology does the opposite of its work.

A useful rule of thumb falls out of all this. Reversible and checkable: hand it over, then check it. Irreversible or carrying your name: you decide, with the partner's help. Between you and a person you care about: your own words, with the partner as the friend who helps you find them, never as the one who speaks. These three lines will sort nearly everything that crosses your desk.

The isomorphism is the chief's court, and it has been thought about for longer than any management book. In the Akan state the chief did not count the treasury; the sanaahene did. The chief did not speak his own words in council; the okyeame did, with more eloquence than the chief could manage. The chief did not summon witnesses or record cases; the court's officers did. An enormous quantity of work was delegated, and the state was the stronger for it. But the verdict was the chief's. It was given in his authority, and if it was wrong the consequence returned to the stool, not to the clerk who counted. The structure teaches something precise: work can be delegated and responsibility cannot, because responsibility is the thing that stays attached to whoever answers for the outcome, and that attachment is what makes the delegation safe. A chief who delegated the verdict would not have been a chief with less work; he would have ceased to be the chief. You are the chief of your own affairs. Delegate the counting. Keep the verdict.

And here is the freedom in it, which is the awe of this letter. When the tedious moves off your desk, and the first drafts and the research and the forty near-identical descriptions, what remains on the desk is the human part: the deciding, the relationship, the caring whether it is right. The machine has not taken your work. It has taken the clerk's work, which you were doing because there was no clerk, and returned you to the seat you were always meant to sit in.

```claude-exercise
//! task: List this week's tasks (about ten) in a chat and ask Claude to sort them into "hand to Claude", "do together" and "keep", with a reason for each. Correct it where it got the ownership wrong, then do one of the "hand to Claude" tasks with it.
//! check: Every task left in "keep" is one where being wrong harms a person or cannot be undone, or where the choice is a matter of your taste.
//! check: You overruled Claude on at least one task and can say why.
//! check: The task you handed over came back as a draft, and you read every word of it before using it.
//! hint: Work can be delegated; answering for it cannot.
```

### Letter 35: On the African Builder and the Open Door

Dear Reader,

I have written thirty-four letters as if the partner were simply there, like the air, and it is time to do the arithmetic honestly, because you will, and I would rather do it with you. What does this cost, in money and in data, on the phone most readers of this book are holding? What can be done for nothing? And what, in truth, is the opportunity for a builder in Nairobi or Kano who has a phone, a signal and the patience this book has asked of you? Numbers first, then the door.

The prices, as published on the day I write this, which is the third of December 2026, and which you must check yourself on the pricing page before you pay anything, because prices change and letters do not. There is a Free plan at no cost. Pro is twenty dollars a month, or seventeen a month if paid for a year at once; it includes Claude Code in the terminal and in code editors, and it comes with a limit on how much you may use within each five-hour session and a weekly limit besides. Max is one hundred dollars a month and gives five times the usage of Pro. Ultra is two hundred dollars a month and gives ten times the usage of Pro. For a company there is Team, at twenty-five dollars a seat a month on the Standard tier (twenty if annual) and one hundred and twenty-five a seat on Premium, and Enterprise at twenty dollars a seat plus usage billed at the API's rates, with a minimum of twenty seats. On Pro, Max and Ultra, when you reach a limit, you may choose to enable usage credits and continue; and credits bought for the programmer's API cannot be spent inside the apps, which are a separate purse. That is everything I will say about prices, and it is everything the page says.

Now the honest reading of that list. The paid plans are sold chiefly by how much you may use: Max is five Pros, Ultra is ten. The Free plan is the door, and I want to be precise about how far it opens, because people assume it is a demonstration and it is not. Everything in Parts I through V of this book can be done on the Free plan: the brief, the examples, the constraints, the iteration, the files and images, the documents and spreadsheets and first programs, the checking, the second opinion, the daily loop and the Feynman tutor. You have up to five Projects, enough for Days, one venture, one course of study and two more. What you do not have on Free is Claude Code, which the page does not list for it, and the larger knowledge capacity in Projects that the paid plans get; and since the plans are sold by usage, Free is where a limit is felt first, which is a reason to write good briefs rather than a reason to pay. A reader who finishes Parts I to V on the Free plan, and writes down what they would do with more, can then decide about twenty dollars with evidence instead of hope.

Twenty dollars a month is real money in Kano and Kigali, and I will not pretend otherwise by converting it into a foreign salary. Weigh it the way you would weigh a generator against candles: not by its price but by what it returns. The arithmetic is yours to do and the method is simple. Count the hours in a week that the partner would save you, from the tasks in Letter 34's "hand over" pile, as a number you could be wrong about, not an adjective. Count what one of your hours is worth, honestly, in what it earns or what it would let you make. Multiply, and compare with the plan. For many readers the Free plan wins that arithmetic for a long time, and that is the correct answer, not a consolation. For a trader whose evenings are eaten by invoices and replies, Pro pays for itself in a week, and that is also the correct answer. What is never correct is paying by habit or abstaining by pride.

Data costs more than money for many of us, so here is the physics of it. A conversation is text, and text is nearly free: a thousand words is a few thousand bytes, less than a single small photograph, so you may chat all day on a thin connection and barely notice. What costs is what you upload: a photograph is thousands of times the size of the question you ask about it, a PDF of a scanned contract more still. So the rule is to talk on mobile data and upload on Wi-Fi where you can find it, at the office, the café, the church hall; batch the photographs and documents for that hour, and keep the questions for the road. This library you are reading was built to work offline for exactly this reason, and the discipline is the same: fetch where it is cheap, and think where you are.

What is reachable with a phone alone? More than you would guess. Every surface of Part III is on the phone: the camera is the eye of Letter 15, the files on your device are the documents of Letter 14, and voice exists in the apps for when your hands are busy. The artifacts of Part IV are made and revised on a phone, though editing a long document is kinder on a larger screen. Claude Code, the subject of the next letter, needs a computer, because it works on files in a folder with a terminal; but even there, a phone can be used to drive a Claude Code session running on a computer elsewhere, so the computer need not be in your hand, only reachable. The honest summary is that a reader with a phone and the Free plan can do nine-tenths of this book, and the tenth they cannot do is the tenth that needs a desk anyway.

Now the door. Consider what is on the other side of it. Nairobi built M-Pesa and taught the world that a phone is a bank. Lagos built Flutterwave and Paystack and a film industry on handheld cameras. Kigali made a city that runs on time and set out to make it a city that builds. Accra's Suame Magazine has, for sixty years, manufactured and repaired what the formal economy said could not be made there. This is the most youthful continent on earth, with a median age under twenty, and it has, at this moment, for the price of a signal, a partner that has read everything and works at the speed of thought, in English and French and Swahili and Hausa and Yoruba, that never tires, that will explain accounting at midnight and draft the proposal at dawn and check the quotation at noon. Every previous generation of builders on this continent worked without the library: the apprentice in Kumasi learned from one master, the mechanic at Suame from the engines that arrived, the trader in Onitsha from losing money. All of them would have given a great deal for a well-read friend who would answer any question. You have one, and the cost of the first year of it is patience.

The isomorphism is the public well and the private borehole, and I choose it because it is the most honest picture of a tiered price I know. The village well is free and it is queued; you go at the hour it is open, you wait your turn, and the water is good. The borehole in a compound costs money to sink, and then the water is there at any hour, in quantity, for the household and the business. It is the same water. What the money buys is not a different substance but the removal of the queue and the hour. The Free plan is the public well: the same partner, with a limit on the hour. Pro and above are the borehole: more hours, and the terminal where the partner gets its hands. Nobody in a village is ashamed of the well. The question is only whether your household has grown to the point where the queue is costing you more than the borehole would.

Here is the awe I want to leave in this letter, and it is not about the machine. A continent that was told for a century that knowledge lived elsewhere, in the libraries of other cities, behind the fees of other universities, now has the library in its pocket, answering in its own languages, for the price of a signal and the patience to ask well. The door is open. It was always going to be opened by someone, and it has been opened in your lifetime, and the only remaining question, the one no plan or price can settle, is who will walk through it and what they will build.

```claude-exercise
//! task: Write your own arithmetic in a chat: what you would use Claude for each week (from this book), how many hours that would save or what it would let you make, what one of your hours is worth to you, what the data would cost on your connection, and which plan you would choose for the next three months. Ask Claude to check the arithmetic, not the decision.
//! check: Your plan choice uses only the prices in this letter or the ones on the pricing page you opened yourself today.
//! check: You stated the hours saved as a number you could be wrong about, not an adjective.
//! check: You did one task from Part III or Part IV on your phone, on mobile data, and noted whether the data cost was noticeable.
//! hint: The price is public; the value is yours to count, and only one of those is on the pricing page.
```

### Letter 36: On the Door to the Factory and the Next Book

Dear Reader,

For thirty-five letters the partner has lived in a chat. You brought it things: the file, the photograph, the brief. It gave you things back: the draft, the analysis, the program you then copied and ran yourself. It has been a consultant you visit with papers. This last letter opens a door to a different room, where the partner is no longer visited but resident, with its hands on your own files, able to read them, change them and run things, under your permission. The room is called Claude Code, and it is the subject of the next book in this series, Letters on the Software Factory. Here I only show you the door and let you stand in it.

Claude Code is Claude in your terminal, the black window with the blinking cursor that programmers live in and that everyone else has been taught to fear. It is available on Pro and the plans above it; the Free plan does not list it. It also runs inside the code editors VS Code and JetBrains, in the desktop app, and on the web at claude.ai/code, but the terminal is where it is simplest to see what it is. You install it with one line. On a Mac, on Linux, or on Windows through WSL:

```text
curl -fsSL https://claude.ai/install.sh | bash
```

On Windows, in PowerShell:

```text
irm https://claude.ai/install.ps1 | iex
```

Then you type `claude --version` and a version number appears, which is the whole of the test that it is installed. You go to a folder, any folder, and type `claude`. The first time, `/login` connects it to your account. And then you are in a conversation that looks very like the one you have had for thirty-five letters, with one difference that changes everything: the partner can see the folder you are standing in.

Let me show you the shape of a first session, so that you recognise it when it is yours. Amara, our soap maker, has a folder of three plain files: a price list, a draft of her terms of sale, and a list of customer messages with the names already changed. She does not write code and never intends to. She opens a terminal in that folder and types:

```text
$ cd nkwa-naturals
$ claude

> Read the three files in this folder and tell me what each one
  is for. Do not change anything yet.
```

The partner reads the files, and she watches it do so: each file is named on the screen as it is opened. Then it answers: a price list in Ghana cedis last updated in October, a draft of terms of sale in formal English with two clauses that contradict each other about returns, and forty customer messages, mostly asking the same three questions. She asks for one thing more:

```text
> Make a new file called TERMS.md with the terms rewritten in
  plain English, short sentences, keeping every number the same,
  and fix the contradiction about returns by keeping the 7-day
  version.
```

Here is the moment that is new. The partner composes the file, and before a single byte is written, the terminal stops and asks her: may it create this file? She reads the proposed contents, she says yes, and the file exists on her computer, written by the partner's hand. Had she said no, nothing would have changed. This asking is not a courtesy; it is the design. In its default mode Claude Code asks before every edit to a file, before every command it would run, before every reach to the network. There is a mode called plan, in which it can only read and may not touch anything, which is the right mode for the first hour in any folder. You move between modes with Shift and Tab. The gate of Letter 30 is here a literal gate, and you are at it.

Notice what else has come with you through the door. The written-down brain of Letter 33 becomes a file in the folder called CLAUDE.md, which the partner reads at the start of every session without being asked; `/init` will write a first one for you, and you will improve it exactly as you improved Amara's instructions, one earned line at a time. The calabash of Letter 3 is here too: `/compact` summarises a long session so the vessel does not overflow, and `/clear` starts fresh, which is still, as it was in Letter 2, often the fix. The brief of Letter 7 is still the brief. The check of Letter 26 is still the check. Nothing you learned is wasted on the far side of the door; it is all needed, and needed more.

What changes, then, when the partner can run things? Two things, and they are the same thing seen from two sides. The first is that the loop closes without you in the middle of it. In Letter 23 you asked for a program, copied it, ran it, copied the error back and asked again. Here the partner writes the program, runs it, reads the error itself and fixes it, and you see the finished thing and its test. The check is the work, and now the partner can do the checking too, by running what it made and reading what happened; this is why programmers who have used it will not go back, and why the next book is called a factory. The second change is the shadow of the first. Hands mean consequences. A partner that can edit can edit the wrong file; a partner that can run commands can run the wrong one. This is why the permission gate exists, why plan mode is where you start, and why the next book spends many letters on exactly how to let the partner do more as your trust, and your checks, grow.

The isomorphism is the one this book began with, in Letter 7: the workshop at Suame Magazine. Until now Claude has been the expert you visit at a desk with the car's papers in your hand. Claude Code is the apprentice in your own workshop, with hands on your own bench, and the master's rule at Suame for such an apprentice is universal and old: the apprentice asks before cutting metal. In the first week the apprentice watches and names the parts. In the first month the apprentice is allowed to loosen bolts under the master's eye. In the first year the apprentice is trusted with the gearbox, and the master checks the work by starting the engine. Trust is granted in steps, each step earned by a check, and the apprentice who skipped the steps would not be a quicker apprentice but a dangerous one. Claude Code's modes are those steps made explicit, and the master who understands this will get from the apprentice more than one who either forbids everything or permits everything.

So the invitation. Letters on the Software Factory takes you from this door into the whole building: how to write a CLAUDE.md that makes the partner yours, how to let it act and how to make it stop, how to give it rules it cannot break rather than advice it might forget, how to have it work in several places at once and report back, and how to build, as a person who may never have called themselves a programmer, real software that runs. Everything in it rests on the thirty-six letters you have now read, because the factory is only the workshop with the apprentice given hands, and you already know how to brief, how to check and how to keep the gate.

And the awe, which I have saved for the threshold. The window you were taught to fear, the terminal, turns out to be the place where the partner is most itself: not a voice behind glass but a pair of hands at your bench, asking permission, reading your rules, running what it makes and showing you the result. The distance between a person who can describe what they want and a person who can make it, which has divided humanity into those who build and those who ask, has just become a door with a one-line key, and it opens from your side.

```claude-exercise
//! task: On a computer, install Claude Code with the command in this letter and check it with claude --version. Make a folder with three text files you do not mind being read (notes, a price list, a draft), start claude there, and ask it what each file is for without changing anything. Then ask for one small edit.
//! check: claude --version printed a version number before you did anything else.
//! check: Claude named each of the three files and said what it is for, and no file was changed.
//! check: When you asked for the small edit, the terminal asked your permission before the file was touched.
//! hint: The hands are new; the brief, the check and the gate are the ones you already know.
```

## Epilogue: On the Partner Who Was Always a Mirror

Dear Reader,

We began with a griot. I asked you to see that Claude is not a search engine and not a database but a reader that has heard everything and continues the tale in the manner it was heard; that it re-sings the whole conversation from the beginning every turn, so that what you put at the start shapes everything after; that its vessel fills, like the calabash at the well, and must be emptied and refilled with care; that it counts in tokens as the Oyo trader counted in cowries; that it does not know what it has not been given and will, like the uncle at the wedding, say something confident in the shape of a fact; and that there is a family of it, the small spanner and the large, to be chosen by the cost of being wrong.

Then I taught you the brief, and I would have the whole book stand or fall on that one part. The apprentice at Suame who is told the car, the fault, the customer and the deadline fixes the car; the one told "fix it" does not. Show the pattern rather than describe it, as the Kente weaver is shown. Draw the fence that frees. Give the elder's charge. Make the second pass of the plane rather than starting a new board. Hold the palaver before the work. And know the secret that is not a trick: the people who get the best results are the people who know what they want and say it, and there has never been a magic word, only the half-word that is enough for the wise.

Then eyes and hands: the document given and not described, the photograph read, the scout sent to the living web, the clerk in your own browser, the workshop that stays set up, the trusted clerk who knows your affairs. Then making: the pot handed to you rather than the recipe, the draft that is never the final, the ledger that shows its working, the first program that revealed code to be a brief a machine obeys, the picture drawn from words, the shop opened in an afternoon. Then trust: the change counted twice, the witness named, the fresh eyes, the ceiling of your own judgement, the gate of the compound. And finally the habits: the hour at the well, the loop of saying it back, the constitution of the company, the counting delegated and the verdict kept, the arithmetic of the open door, and the threshold of the factory.

Now the last truth, which I have been circling for thirty-six letters and will say once plainly. In every one of those letters, the thing that determined the quality of the answer was not in the machine. It was the specificity of the brief. The example shown. The constraint drawn. The standard stated. The file given. The check performed. The question asked back. The rule written down. The decision kept. Every one of these was yours. The partner returned, with astonishing fidelity, the shape of what was brought to it, and brought nothing of its own except the whole library, which is to say everything except the one thing that mattered. When you asked badly it answered badly, and when you asked well it answered well, and it was never doing anything but showing you, faithfully, the quality of your asking. The partner was always a mirror. What you have learned in this book is not how to use it. It is how to be worth reflecting.

I do not say this to diminish the thing. Consider what it is. A library of everything that has ever been written down, that answers in Hausa and Swahili and French and English, patiently, at midnight, on a phone in Kano, to a question from someone who was told that libraries were elsewhere. The griots would have called it a wonder and the scholars of Timbuktu would have wept. And the whole of that wonder waits, inert, for a sentence from you, and rises exactly to the height of the sentence and no higher. The one thing it cannot supply is the one thing you have, and have always had, and have now learned to put into words: what you want, for whom, to what standard, and why it matters.

That is the archmage of this series' title, and now you know that it was never a wizard. It is the person who understands the machine well enough that no trick is needed, who asks as one asks the most well-read friend one has, who checks as the market woman counts, who keeps the gate and keeps the verdict, and who, having learned to ask, finds that the mirror has been showing them, all along, a builder.

Go and build. The door is open, and the library is listening.
