# Letters on the Moving Picture

### A Treatise on Animation and Visual Work with Claude, from the First Frame to the Finished Film

*In the manner of Euler's Letters to a German Princess*

---

## Preface

Dear Reader,

The first two books of this series taught you to work with Claude in conversation and then in the workshop of your own code. This third one is about something that looks, at first, like a different art altogether: pictures, and pictures that move. A logo that unfolds when a tailor's website opens. A tick that lands when a mobile money payment goes through. A ninety-second film that shows a savings group what compound interest does to their contributions over ten years. A night sky in which every star is a book. These are the things a studio used to make, with a room of people and a rack of machines, and they are the things one person with a laptop can now make in an afternoon, provided they understand one fact about the partner they are working with.

The fact is this. Claude does not paint. It will never hand you a picture the way a camera or a brush does; the official word is that it is an image understanding model only, and the whole of this book begins from taking that word seriously. What Claude does instead is write the picture: the SVG that describes a drawing in words, the stylesheet that gives it motion, the program that drives a canvas or a three-dimensional scene, the script that tells Blender what to build and light and render while you make tea, the mathematics scene, the film composition, the ffmpeg command that assembles frames into a video the world's phones can play. And then, because Claude can look at an image, it can look at what its own text produced and tell you what is wrong with it. Write the picture as text, look at the picture as an image, revise the text. That pair is the entire secret, and every letter in this book is an application of it.

The shape I have chosen for the book is the masquerade. Across the continent, from the Egungun and Gelede of Yorubaland to the Bwa and Dogon masks of the Sahel and the Makishi of Zambia, a mask is carved once, in wood, and is still. It becomes alive when a dancer gives it time, a drummer gives it a beat, and a crowd in a courtyard gives it a budget: what can be seen from the back row, in the dust, at dusk. Animation is exactly this and nothing else. There is an asset, which is the mask. There is a timeline, which is the dancer. There is a rate and an easing, which is the drummer. There is a device and a viewer, which is the courtyard. Each Part of this book takes up one of these, and when you have read them all you will find that a shader running in a browser in Kano and a mask carved in Oyo three centuries ago obey the same law.

I assume you have read Letters on the Familiar or Letters on the Software Factory, or have used Claude enough to be at ease with it; that you have a terminal and a browser; and that your laptop is of modest means, because the pictures in this book are judged on modest screens and slow connections, which is where most of the world looks at them. I do not assume you can draw. Every command in these letters was checked against the official documentation on the day of writing, and where I could not verify a thing I have left it out or said so. One more rule, which is the rule of the whole library: you make everything. Each letter ends with something to go and build with Claude and a short list of things that will be true when you have built it. Read the letter, make the thing, and the picture will stay with you in the only place pictures live, which is the eye that has learned to see.

## Part I: Light and Time

### Letter 1: On the Still Made to Move and the Mask the Dancer Wears

Dear Reader,

Let us begin with the thing itself, because almost everyone who sets out to make moving pictures has never asked what they are. Nothing in a film moves. A film is a sequence of still pictures shown one after another, quickly, and the motion you see is not on the screen at all. It is made in you. Your eye holds each picture for a fraction of a second after it has gone, and your mind, offered two stills a little different from one another, supplies the motion that would carry one to the other. This is called the persistence of vision, and the honest word for what it produces is illusion, though I prefer collaboration: the maker supplies the stills and the viewer supplies the life. It was not invented; it was found, in the spinning toys of the nineteenth century and in the flicker of firelight on a carved face long before that. Once you know it, you know the first principle of the whole craft. To animate is to make stills and show them at a rate.

That principle tells you what you need in order to make an animation of anything: a way to produce many stills that differ a little, and a way to show them in order at a steady pace. Everything in this book is one of those two things. The SVG and the stylesheet of Part II let the browser produce the stills for you, sixty a second, from a description of where things start, where they end and how long they take. The canvas of Part III has you draw each still yourself in a program. The three-dimensional scene of Part IV has the graphics card draw them. Blender in Part V draws them slowly and beautifully, one at a time, into files. Manim and Remotion in Part VI are two more ways of describing stills in code. And ffmpeg, which runs through all of it, is the machine that takes a folder of stills and shows them in order, which is to say turns them into a video.

Now to the partner. I shall state the fact plainly, because the official documentation states it plainly and because every mistake I have seen people make with Claude and pictures comes from not believing it. Claude is an image understanding model only. It cannot generate, produce, edit, manipulate or create images. If you ask it for a picture of a market in Kejetia it will not hand you a photograph or a painting, and anyone who tells you it can has confused it with a different kind of tool. What Claude does, and does remarkably, is three things that together make it the finest animation partner a single builder has ever had. First, it writes the instructions that produce pictures: an SVG, which is a drawing written as text; HTML and CSS, which is a page and its motion written as text; a program for a canvas or a scene; a Python script for Blender; a composition for a film. Second, on claude.ai, it can make those instructions into things you can see at once, through artifacts, which are the documents, slides, designs, charts, diagrams and single-page websites it builds in a pane beside the chat, and through a template called Motion, in beta on Team and Enterprise plans, which turns a description into a short animation built as code that animates text, charts, shapes and images and can be exported as an MP4. Third, it can look at an image you give it and tell you what is there, which means it can look at the result of its own instructions. Letter 4 is about that eye. For now, hold the consequence: because every picture Claude makes is a text, every picture can be revised by conversation. You do not redraw. You say what is wrong, and the text changes.

Let me show you the smallest instance, so that this is not a claim but a thing you have seen. In a fresh chat I asked: "Draw me, as SVG, a single red circle on a dark square, and make the circle breathe: grow a little and shrink back, over four seconds, forever." Claude returned this:

```html
<svg viewBox="0 0 200 200" width="200" height="200" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" fill="#14121a"/>
  <circle cx="100" cy="100" r="40" fill="#c0392b">
    <animate attributeName="r" values="40;48;40" dur="4s" repeatCount="indefinite"/>
  </circle>
</svg>
```

Read it as a text, because it is one. A square of dark colour. A circle at the centre, radius forty. Inside the circle, an instruction to the browser: change the attribute `r` through the values forty, forty-eight and back to forty, over four seconds, and repeat without end. The browser does the rest: it computes the still for every instant and shows them at the rate of your screen. There are no frames in the file. There is a description of how the frames differ, and the viewer's machine manufactures them. When I said "slower, and a warmer red", the two numbers changed and nothing else did. That is the whole of the working relationship in miniature, and it will not change when the picture is a three-dimensional city or a ninety-second film: a text, a look, a sentence of correction, a text.

Here is the isomorphism, and it is the one that organises this entire book. In Yorubaland the Egungun mask is carved once. A carver in Abeokuta or Oyo takes a block of wood and, over weeks, makes a face, a headdress, perhaps a whole figure, and when he puts down his tools the mask is finished and it is still. It has no time in it. On the day of the festival a dancer puts it on, and the mask that had no time acquires it: the head turns, the cloth swings, the figure bows to the elders and leaps toward the children, and the carved face, which did not change at all, appears to grieve and laugh and threaten. The carver made the still. The dancer made the frames. The structural principle is exact. In an SVG the shapes are the carving: fixed, described once, in words. The `<animate>` element is the dancer: it takes the still and gives it time, without altering what was carved. And the life that the crowd sees is in neither the carving nor the dance but in the eye that persists from one instant to the next. When you understand that the mask does not move and the dancer does not carve, you have understood the division of labour in every animation tool you will ever use, and you will stop asking a carving to dance.

There is a second lesson in the courtyard, and it is about Claude. The carver is a specialist; he does not dance. Claude is a carver of texts, and it will never be the eye in the courtyard; the eye is yours. People are disappointed by Claude when they ask it to be a camera. They are astonished by it when they ask it to be a carver who can also, when handed a photograph of the dance, say what the dancer did wrong. That second thing, the carver who looks, is the gift, and the rest of this book is about using it well.

So let us name the work ahead. You will learn to brief a picture so the first carving is close. You will learn the frame and the rate, which is the drummer, and easing, which is the weight the dancer gives to a step. You will learn to show Claude what it made. Then you will take up each medium in turn, from the living page to the render farm to the finished film, and at the end you will train the only instrument that was never going to be automated, which is your own taste. The mask is carved. The drum is being tuned. The courtyard is filling.

I find it a quiet marvel that the oldest trick in the world's visual culture, a still face given life by a moving body, should turn out to be the exact architecture of the newest. The persistence of vision was in the viewer all along, waiting to be found. Every screen in Lagos and Nairobi is a courtyard; every file in this book is a mask; and the dance, as it always was, is supplied by time.

```claude-exercise
//! task: In a chat with Claude, ask for a single SVG of a shape of your choosing on a dark background that breathes (grows and shrinks) over four seconds forever, then revise it twice by sentence only: change the colour, then the speed.
//! check: The SVG renders in your browser and the shape visibly grows and shrinks, completing one breath in about four seconds and repeating without end.
//! check: Each of your two revisions changed only the number or colour you named, and you can point to the changed attribute in the text.
//! check: You can say which element in the file is the carving (the still) and which is the dancer (the time).
//! hint: Nothing in the file is a frame; the file describes how the stills differ and the browser manufactures them.
```

### Letter 2: On the Frame, the Rate and the Drummer's Beat

Dear Reader,

The last letter established that an animation is stills shown at a rate. This one is about the rate, because the rate is the first number in every brief, every tool and every file you will make, and because almost all the feelings a moving picture gives you, smoothness, weight, dreaminess, urgency, are decided by it before a single shape is drawn. The rate has a name, frames per second, and three values you will meet again and again: twenty-four, thirty and sixty.

Twenty-four is cinema. For a century films have been shot and shown at twenty-four frames each second, and the eye has learned to associate that cadence with story: a slight softness in motion, a blur across fast movement, a sense that what is seen has been made rather than merely recorded. Thirty is television and most video on the web, a little smoother and more present. Sixty is the rate of the screen itself; nearly every phone and laptop redraws sixty times a second, and an animation that produces a new still for every redraw looks like glass, like the thing is really there behind the screen, which is why interface motion, the swipe, the tick, the sliding panel, is made at sixty. Nothing is wrong with any of these. They are vocabularies. A film about a Kente weaver at Bonwire wants twenty-four, because you want it to feel like cinema. A payment confirmation wants sixty, because you want the user to feel the device respond. Choose the rate as you would choose a drum.

Now the arithmetic, because a builder must be able to do it in the head. At sixty frames a second each frame has one sixtieth of a second, and one sixtieth of a second is 16.7 milliseconds. That is the budget. Whatever your program must do to produce a still, computing positions, drawing shapes, reading the clock, must finish inside 16.7 milliseconds, or the screen redraws before the still is ready and shows the previous one again, and the eye, which is merciless about this, notices the stutter. At thirty you have 33.3 milliseconds; at twenty-four, 41.7. The browser gives you this clock directly. The function `requestAnimationFrame` calls your code once before each redraw, hands it a high-resolution timestamp, and runs, as the documentation says, at a frequency that will generally match the display refresh rate, sixty hertz on most screens and seventy-five, a hundred and twenty or a hundred and forty-four on some. That last clause teaches the other half of the lesson: you cannot know the rate of the screen that will show your work, so a well-made animation measures time, not frames. It asks the clock how many milliseconds have passed and moves things by that amount. Then the dancer's step is the same length on a slow screen and a fast one; only the smoothness differs.

Every tool of this book declares its rate at the door, and it is worth seeing the same number wearing five costumes. In Blender the scene carries `render.fps`, which defaults to twenty-four, and `frame_start` and `frame_end`, which default to one and two hundred and fifty, so a fresh scene is a little over ten seconds of cinema. In Remotion a composition is registered with `fps={30}` and `durationInFrames={150}`, which is five seconds, and every component asks `useCurrentFrame()` for the frame it is drawing. In Manim the quality flags set both resolution and rate at once: `-ql` renders at 854 by 480 at fifteen frames a second for quick looking, `-qm` at 1280 by 720 at thirty, `-qh` at 1920 by 1080 at sixty. In ffmpeg, when you assemble a folder of stills, `-framerate 30` tells it how fast to show them, and if you omit it the default is twenty-five. In CSS you do not set a rate at all; you set a duration, `animation-duration: 3s`, and the browser produces as many frames as the screen can take. Five costumes, one idea: a timeline is a count of frames, and a frame is a slice of time whose width is one over the rate.

Let me make that concrete with the kind of calculation you will do weekly. A savings group in Tamale wants a ten-second explainer of their contributions growing, to be rendered in Blender and posted on WhatsApp. At twenty-four frames a second, ten seconds is two hundred and forty frames, so `frame_start = 1` and `frame_end = 240`. If the coins rise from the floor to the table in the first two seconds, that is frames one to forty-eight. If a number counts up across the middle six seconds, that begins at frame forty-nine and ends at frame one hundred and ninety-two. If Blender takes three seconds to render each frame on your laptop, the whole film takes twelve minutes, which is the number that tells you to render ten frames first and judge them before you commit the hour. When I asked Claude to set this up it wrote exactly these numbers into the script, because I had given it the rate and the durations in seconds, and the conversion is arithmetic it does not get wrong. What it cannot do is choose the rate for you. That is a decision about feeling.

Here is the isomorphism. In the courtyard the drummer sets a beat, and the Egungun dancer cannot move between beats. I mean this exactly. A step lands on a stroke of the drum or it does not land; a turn takes four strokes or eight, never five and a half; the whole dance is a sequence of positions occupied on the beat, and what the crowd sees as flowing motion is the body carrying itself from one position to the next while the drum is silent. The drum is the frame rate. The dancer's positions on the beat are the frames. The carrying between them is what the eye supplies. A slow drum, say the deep rhythm under a solemn ancestral dance, gives the body long intervals and a weighty, cinematic feel; that is twenty-four. A fast drum, the quick talking drum under a Gelede display, gives short intervals and a glittering, immediate motion in which every gesture is caught; that is sixty. And the drummer's budget is the dancer's: whatever the dancer means to do between two strokes must be finished before the next one, or he is late, and a crowd that cannot name a frame rate can name a dancer who is late. The structural principle is that time is quantised by a rate chosen in advance, that the positions must be ready at each tick, and that the rate itself, more than any single position, decides the character of what is seen.

There is a consequence of this for the viewer's device that the courtyard also knows. A drummer plays for the dancer in front of him, not for a dancer in another town, and he does not know how fast that other dancer's drum will be. You do not know whether your animation will be shown on a laptop that redraws sixty times a second or a cheap phone that drops to thirty when it is warm. So you promise durations, not frame counts: this tick lands in three hundred milliseconds. The browser keeps the promise with as many stills as it can afford. A film, which carries its own frames, is different: there the rate is baked in, and you choose it once for the drum you want the viewer to hear.

What I find beautiful here is that the frame rate is not a technical detail at all. It is a decision about the texture of time, and the dancer's body knew it before any camera did. Twenty-four strokes a second and the world turns to story. Sixty and it turns to glass. Between them there is nothing but the drummer's choice, and the choice is yours.

```claude-exercise
//! task: Write down a six-second animation in words (a MoMo balance counting up, a logo unfolding, anything) and ask Claude to give you its timeline in frames at 24, 30 and 60 frames per second, with the frame at which each event begins and ends, and the per-frame time budget at each rate.
//! check: Claude's three timelines agree with your own arithmetic (6 s is 144, 180 and 360 frames) and the budgets are about 41.7, 33.3 and 16.7 ms.
//! check: You can name the rate you would choose for this piece and say in one sentence why, in terms of how it should feel.
//! check: You can say which of the tools named above would carry that rate as `fps`, which as `-framerate`, and which would take only a duration.
//! hint: The dancer cannot move between beats; a frame is the width of one beat, and the drum you choose decides whether the piece feels like cinema or like glass.
```

### Letter 3: On Easing and the Weight of Things

Dear Reader,

Make a circle cross the screen in one second at a constant speed and look at it. It is dead. It does not look like anything that has ever moved in the world, because nothing in the world moves at a constant speed: everything that starts must accelerate from rest, and everything that stops must slow before it arrives. The eye knows this with a knowledge older than thought, and it reads the acceleration of a thing as its mass. A thing that leaps to full speed at once is weightless, a ghost; a thing that gathers speed slowly is heavy; a thing that overshoots its mark and settles back is springy and alive. The craft of giving motion a shape in time is called easing, and it is the single most important thing that separates animation that feels made by a person from animation that feels made by a machine.

The names are plain. Easing in means starting slowly and gaining speed. Easing out means arriving slowly, losing speed as the destination nears. Easing in and out does both, with the fastest motion in the middle, and it is the default feel of most interface motion because it is how a hand moves a cup across a table. Linear means no easing at all, and it has exactly one honest use, which is for things that truly move at constant speed, a clock's hand, a scrolling ticker, a conveyor. The web expresses these as timing functions. The CSS transition shorthand, in its documented order, is property name, duration, easing function and delay, so `transition: margin-right 4s ease-in-out 1s` moves the right margin over four seconds with ease in and out after a one-second wait, and `animation-timing-function` does the same work for keyframe animations. Behind the keywords lies a curve, a cubic Bézier, drawn in a unit square from the corner that means "start, time zero" to the corner that means "end, time one", with two control points that bend it. Where the curve is flat, the motion is slow; where it is steep, the motion is fast. Four numbers, the coordinates of the two control points, describe any such curve, and you will meet them in SVG as `keySplines`, where a value like `0.5 0 0.5 1` bends the line into a gentle in-and-out, and in every animation tool in some costume or another.

There is a second family, and the finest animators prefer it: the spring. Instead of a curve drawn in advance, a spring is a small piece of physics. A thing has mass, a spring pulls it toward its destination with a stiffness, and a damping resists its motion so that it settles instead of oscillating forever. Remotion makes this a function: `spring({ frame, fps, config: { stiffness: 100 } })`, with mass one, damping ten and stiffness one hundred as the defaults, returns, for each frame, how far along the thing has come, and because it is physics the result overshoots a little and settles, which is exactly what a real object does when it arrives. Manim names its curves as rate functions, and the names are a small education in themselves: `linear`, `smooth`, `there_and_back`, `rush_into`, `ease_in_sine`, `ease_in_out_sine`. Read `rush_into` and you can already see the motion it makes. The thing to carry is that easing is not decoration applied after the motion is designed. It is the motion. Two animations with the same start, end and duration and different easing are two different things, and the eye will call one of them alive.

Two refinements come from the hand-drawn tradition, and they are worth knowing by name because Claude knows them by name and will apply them when asked. Anticipation is the small movement in the opposite direction before the main one: the figure crouches before it leaps, the drawer pulls back a hair before it slides open. It tells the eye that something is about to happen and makes the main motion read as intended rather than accidental. Follow-through is the continuation after the main motion has stopped: the cloth keeps swinging after the body halts, the number that counts up overshoots by one and drops back. Together they turn a position change into a gesture. When I asked Claude for "a MoMo confirmation tick that lands with weight, with anticipation and follow-through", it wrote keyframes in which the circle first shrank slightly, then grew past its final size, then settled, and the tick inside it drew itself and bounced once, and the whole lasted six hundred milliseconds. I had used three words of the craft's vocabulary and received the craft. That is the practical value of knowing the names.

Let me show you the difference in a form you can run. Here is a prompt and what came back, which you may paste into any page:

```text
Two circles side by side moving left to right across 300 px over 1.5 s,
repeating. The first with no easing. The second with ease in and out and a
slight overshoot. Plain CSS, no library.
```

```css
.dead  { animation: 1.5s infinite alternate slide; animation-timing-function: linear; }
.alive { animation: 1.5s infinite alternate slide; animation-timing-function: ease-in-out; }
@keyframes slide {
  from { transform: translateX(0); }
  to   { transform: translateX(300px); }
}
```

Watch the two for ten seconds. The first is a point sliding on a rail. The second is a thing. Nothing differs between them but the shape of time, and your eye assigns a mass to the second and none to the first without being asked. Claude added the overshoot as an intermediate keyframe at ninety percent that went to 312 pixels before returning, and when I said "less bounce" it changed one number.

Here is the isomorphism, and it is in the dancer's foot. Watch a Gelede dancer in Ketu, or an Egungun in Ibadan, and watch only the feet. A foot that is going to land does not descend at constant speed; it lifts fast, hangs for an instant at the top, and slows as it comes down, so that it arrives at the earth softly, and the ankle gives a little, and the weight settles. That slowing before the landing is ease out, and the eye of everyone in the courtyard reads it as weight, as a body with mass under cloth and wood. Now watch the mask. The head turns, and the headdress, which is heavy and on a pole, does not stop when the head stops; it swings past the point of rest and comes back, and the crowd, which could not tell you the word, feels the mass of the carving in that overshoot and return. That is follow-through, and it is a spring: a mass, a restoring force, a damping. Before the leap the dancer crouches, and that is anticipation. None of this was taught by a studio. The dancer's body found it because the body is a physical thing and physics has easing built in; the animator's studio in California later wrote the same discoveries down as principles. The structural fact is that the eye infers mass from the second derivative of position, from how velocity changes, and that any medium in which you control velocity over time, a foot, a headdress, a tick on a phone, must shape that change or be read as weightless.

There is a discipline hidden in this that will serve you with Claude. Because easing is a vocabulary, you can brief it. Do not say "make it nicer". Say "ease out, three hundred milliseconds, slight overshoot, no bounce", or "it should feel heavy, like a drawer", or "it should arrive like a foot landing". The first kind of sentence Claude can act on; the second and third it can translate into the first, because it knows the mapping from weight to curve. Letter 5 makes a whole method of this, but you have its heart already: motion is briefed in time and weight, not in movement.

I never tire of the fact that the shape of a Bézier curve in a unit square is also the shape of a foot landing in the dust of a courtyard in Ketu. The dancer did not learn it from the mathematician, nor the mathematician from the dancer. They both found the same thing, because weight is real and the eye was made to see it.

```claude-exercise
//! task: Ask Claude for a plain CSS page with three identical shapes moving the same distance in the same time: one linear, one eased in and out, and one with a visible overshoot and settle. Then ask it to add anticipation (a small reverse movement before the main one) to the third.
//! check: All three complete the movement in the same time, and you can see with your own eyes which one is linear.
//! check: The third shape passes its destination and returns before coming to rest, and after your second request it moves slightly backwards before starting.
//! check: You can point to the keyframe or timing function in the CSS that produces the overshoot.
//! hint: The eye reads acceleration as mass; the dancer's foot slows before it lands and the headdress swings past its rest.
```

### Letter 4: On the Eye of Claude and the Picture Described Back

Dear Reader,

Now to the half of the secret that makes the other half usable. A partner that writes pictures as text but could never see them would be a blind carver, able to follow instructions but not to judge the result, and you would have to be its eyes for every curve. Claude can look. Give it an image and it will tell you what is there: the layout, the colours, the composition, the text if the text is of reasonable size, the thing that is off-centre, the label that overlaps the bar. This letter is about how to hand it an image, what it sees well and badly, what the looking costs, and the loop that the rest of the book is built on: render, screenshot, show, correct.

Handing over the image is simple in both of Claude's homes. On claude.ai you attach it to a message, as a JPEG, PNG, GIF or WebP, up to twenty images in one message; an animated GIF is read by its first frame only, which is worth knowing before you send one to show motion. In Claude Code there are three ways, and you will use all of them. Paste from the clipboard with Ctrl+V (Alt+V on Windows and WSL). Drag the file into the terminal window. Or, best of all for our work, name the file in the prompt, "Analyze this image: /path/to/render.png", and Claude reads it with its Read tool, which returns PNG, JPEG, GIF and WebP files as visual content Claude can see, resizing or recompressing large ones before they are sent. That third way is the one that lets Claude look at its own work without you in the middle: it runs the render in Bash, the render writes a PNG, it reads the PNG. The documentation's own advice for fine detail is to ask Claude to crop the region in question, for example with ImageMagick through Bash, and read the crop, and you will find that one sentence, "crop the top-left quarter and look again", solves most cases where the first look was not enough.

What it sees well is what a designer sees from across the room: where things are, what colour they are, whether the balance is right, whether a shape is the shape you asked for, whether text is legible, what a chart shows. What it sees badly is documented, and you should take the documentation at its word. Counting is approximate, and worse with many small objects; do not ask how many stars are in the sky you rendered, ask whether the sky looks evenly filled. Small or blurred text is hard, and heavy JPEG compression makes it harder, so screenshot as PNG and keep labels at a readable size or crop to them. Positions are approximate: it can tell you the circle is left of centre but not that it is at pixel 412, and when you do need coordinates the documentation says Claude works best with absolute pixel coordinates, not normalised ones, so ask in pixels and crop small targets. It does not read metadata; the EXIF in a photograph is invisible to it. And it cannot tell you whether a picture was made by a machine, which you should remember when you are tempted to ask.

Looking has a price, and the price has a formula that you should know by heart because it decides how you screenshot. Each image is cut into patches of twenty-eight by twenty-eight pixels, and each patch is one visual token: tokens equal the ceiling of width over twenty-eight times the ceiling of height over twenty-eight. A square screenshot of a thousand pixels a side is thirty-six by thirty-six patches, 1,296 tokens, about the cost of a page of prose. Larger images are not sent in full. On the standard tier the long edge is brought down to 1,568 pixels and the whole to at most 1,568 tokens, so a 1920 by 1080 screenshot is quietly downsized to 1456 by 819 and costs 1,560 tokens; the high-resolution tier of the newest models allows 2,576 pixels and 4,784 tokens, which is what you want for reading a dense design and not what you want for a glance. Two lessons fall out. First, a screenshot of about a thousand pixels on its long edge costs little and loses nothing, since anything bigger will be shrunk anyway; render small to judge, large once to ship, which is a rule you will meet again in Blender. Second, if you need detail, do not send a bigger picture; send a crop, which spends the same tokens on fewer pixels. At the current price of a mid-sized model a thousand such looks cost a few dollars, which is to say the eye is cheap enough to use after every change.

Now the loop, which is the method of the whole book. You ask for a picture; Claude writes it; something renders it; a screenshot is taken; Claude reads the screenshot; Claude corrects the text; again. The question is who takes the screenshot, and there are three honest answers. The first is you: open the page, screenshot it, paste it. For a quick judgement in chat this is fine. The second is Claude itself, through two documented doors. Start Claude Code with `claude --chrome` and it can drive a Chrome browser, take screenshots and save them to disk, record GIFs and read the console and DOM; this needs a direct Anthropic plan and `/login`, and is not supported on WSL. Or type `/mcp` and enable computer use, on macOS or Windows, after which Claude can launch an application, click through it and screenshot the result, with screenshots downscaled automatically. The documentation's own example of this loop is worth quoting: it resizes the window, reproduces the bug, screenshots it, patches the CSS and verifies the fix. The third answer, and the one I use most for this library because it needs no plan and runs the same on a server, is a script of your own. Puppeteer is installed with `npm i puppeteer`, and ten lines open a page and write a PNG:

```typescript
import puppeteer from "puppeteer";
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 1000, height: 700, deviceScaleFactor: 1 });
await page.goto("http://localhost:8080/tick.html");
await page.screenshot({ path: "shot.png" });
await browser.close();
```

Save that as `shot.mjs`, and the loop becomes a single sentence to Claude Code: "run `node shot.mjs`, read shot.png, and tell me the three things most wrong with the tick." It runs the script in Bash, reads the file, and answers. Playwright does the same with `await page.screenshot({ path: 'screenshot.png' })`, and either can take the whole page with `fullPage: true`. I want to be precise about what this script is: it is your tool, which Claude runs because you asked, not a feature of Claude Code; the built-in doors are Chrome and computer use. The official best-practices guidance puts the principle in one line: give Claude a check it can run that comes back pass or fail, and lists "a browser screenshot next to the mockup" among the checks; and when Claude reports success, ask for evidence, the command it ran and its output, or the screenshot.

Here is the isomorphism, and it belongs to the master carver. In Oyo a carver works on a mask at arm's length for days, and a mask looked at from arm's length is a different object from the one the crowd will see from the far side of a courtyard at dusk. So the master does a thing the apprentice forgets: he stands the mask on a post, walks to the far wall, and looks. From there the fine chisel work vanishes and the big decisions appear: is the brow heavy enough to read as anger at thirty paces, do the eyes catch the light, is the whole thing too narrow for the headdress. He walks back and cuts, and walks away and looks, many times, and the mask that results was judged throughout by the eye that will actually see it. The screenshot is the far wall. Claude at arm's length is a writer of SVG and CSS, close to every number; Claude handed a thousand-pixel screenshot is standing at the far wall, seeing the picture as a viewer sees it, blind to the pixel and clear about the whole. The structural principle is that judgement requires a change of distance, that the maker's position is the wrong one for judging, and that a craft matures when the walk to the far wall becomes a habit rather than an event. The token formula even tells you how far to walk: a thousand pixels, no more, because beyond that the far wall shows you nothing you could not see from here.

A last discipline. Claude's description of an image is a description, and like any description it can be wrong, most often in the ways the documentation lists: a count, a tiny label, an exact position. So the loop has a fourth step that is yours: look at the screenshot yourself before you accept the correction. You are training two eyes at once, Claude's on your work and your own on Claude's, and the second one is the one you keep.

I confess I find it moving that the first thing a master does with a new eye is walk away from the work. We have built a reader of pictures and the right way to use it is the oldest way: put the thing on a post, cross the courtyard, and ask what can be seen from there.

```claude-exercise
//! task: Make any small page with an animated SVG or CSS shape, then have Claude Code screenshot it (with your own Puppeteer or Playwright script run in Bash, or with Claude in Chrome or computer use if you have them), read the PNG and name the three things most wrong with it; fix one by conversation and look again.
//! check: A PNG of about 1,000 px on its long edge exists on disk and Claude's transcript shows it reading that file.
//! check: Claude's three faults include at least one you agree with on looking at the screenshot yourself, and after the fix a second screenshot shows the change.
//! check: You can state, from the formula, roughly how many visual tokens your screenshot cost.
//! hint: The carver judges from the far wall; a thousand pixels is as far as it is worth walking, and a crop is how you walk closer.
```

### Letter 5: On the Visual Brief and the Reference Board

Dear Reader,

You now know what Claude is in this craft and how it sees. The question that decides whether an afternoon with it is a joy or a quarrel is how you ask. Letters on the Familiar taught the brief in general; this letter is about the brief for a picture, which has its own anatomy, because a picture has qualities that ordinary language handles badly. "Make it elegant" means forty things to forty people. "Make it move nicely" means nothing at all. The practitioners' secret, and it is the one I would keep if I could keep only one from this book, is that the reference beats the adjective. Show, and say what to take from what you show, and the first render will be close. Describe in adjectives, and you will spend the afternoon correcting a picture that was never going to be yours.

Here is the anatomy, and I shall give it as the parts of a brief rather than a list, because a brief is a short document and not a form. It opens with the purpose in one sentence: what this picture is for and who will see it where. It names the subject plainly. It gives references: two or three images, attached or described, each with a sentence saying what to take from it and, just as important, what to leave. It fixes the palette as hex values, because "warm earth tones" is an adjective and `#c8742b` is a fact. It fixes size and aspect, in pixels or ratio, and the device it will be seen on. It describes motion in verbs and durations, "unfolds over 1.2 s, eases out, holds 2 s, fades over 0.4 s", never in adjectives. It states the mood in one sentence, which is the one place an adjective is allowed, because the mood sentence tells Claude how to resolve everything you did not specify. It lists constraints: file size, motion sensitivity, the fact that it must read at 360 pixels wide on a cheap phone in sunlight. And it ends with what good looks like: two or three things that will be true of the picture when it is right, which is to say the checks, in the sense the Software Factory taught. Claude can act on every clause of this. The adjective brief gives it nothing to act on and everything to guess.

Let me write one in full, so you see the weight of it, for a real kind of job. A tailor in Kumasi, trading as Adom Stitches near Adum, wants a logo reveal for the opening of her website and for WhatsApp. This is the brief I gave Claude, in chat, with three images attached.

```text
Purpose: a 3-second logo reveal for Adom Stitches, a Kumasi tailoring shop,
for the top of the website and as a short video on WhatsApp.

Subject: the wordmark "Adom Stitches" with a needle-and-thread motif. Nothing else.

References (attached):
1. The shop's sign, photographed. Take: the exact lettering and the gold on
   deep green. Leave: the shadow and the rust.
2. A Kente strip in the Adweneasa pattern. Take: one thin band of its colours
   as an underline beneath the wordmark. Leave: everything else; no pattern
   fill, no texture.
3. A screenshot of a simple logo animation I like. Take: the idea of the
   thread drawing the letters before they fill. Leave: its colours and its
   bounce.

Palette: green #0e3b2e, gold #d4a63a, Kente band #b5321f #e0a81b #1f5a3a #f2e9d8.
Size: 1200 x 400 SVG for the site; also a 1080 x 1080 version for WhatsApp.
Motion: the thread draws the needle's path and the underline over 1.2 s, ease
out; the letters fade in over 0.5 s as the thread completes; everything holds
still from 1.7 s. Nothing loops. No bounce.
Mood: an old family shop that is proud and calm.
Constraints: must read at 360 px wide on a phone in sunlight; green
background, nothing moving after 1.7 s; honour prefers-reduced-motion by
showing the finished logo at once.
Good looks like: the name is legible at a glance at 360 px; the thread's
drawing is one continuous line; the Kente band is a thin accent, not a stripe.
Give me the SVG with inline SMIL animation first, then we will do the video.
```

What came back was close enough that the afternoon was spent on taste rather than on repair. The SVG had a dark green field, the wordmark in a serif that Claude named and I accepted, a single `<path>` for needle and thread that drew itself over 1.2 seconds using the dash technique the next Part teaches, the four-colour band as four narrow rectangles revealed under the same timing, and the letters fading in with `begin="1.2s"`. The reduced-motion clause produced a `<style>` block inside the SVG that set everything to its final state when the viewer had asked for less motion. The first screenshot, taken at 360 pixels wide as the brief required, showed one real fault: the band was too tall, a stripe rather than an accent, exactly the thing the brief had warned against; and one matter of taste, that the gold was a shade too yellow against the green. Two sentences fixed both. Compare this with the brief I did not write, "an elegant animated logo for a tailor in Kumasi", which in a test produced a perfectly competent reveal in purple and white with a bouncing needle, none of which was wrong and none of which was hers.

Notice what each clause bought. The references bought the lettering and the colours without a paragraph of description; the "take" and "leave" sentences bought the fact that the Kente became a band and not a wallpaper, which left to itself it would have become, because Kente is beautiful and Claude, like any eager assistant, gives you more of a beautiful thing. The hex palette bought colours that matched the sign rather than a notion of green. The motion sentence, in verbs and seconds, bought a timeline that needed no correction. The mood sentence bought the serif and the stillness. The constraint about 360 pixels bought letter sizes that worked on the phone the customers actually own. And "good looks like" gave me three things to check in the screenshot instead of a feeling to have about it.

Here is the isomorphism, and it is in Bonwire. A merchant who wants a cloth from a master weaver does not describe it. He brings a cloth. He lays a strip across the weaver's bench and says: this pattern, but in my family's colours, which are these, and the border from that other cloth, and wider, because it is for a funeral and must be seen across the ground. The weaver looks and nods and asks two questions, and what comes off the loom weeks later is what the merchant wanted, because the merchant showed instead of saying. Try to order a Kente by words alone, "something traditional and rich", and you will receive the weaver's idea of traditional and rich, which is a fine cloth and not yours. The structural principle is this: visual qualities live in a space that language indexes badly, and a reference is a coordinate in that space while an adjective is a region. The merchant's strip is three images with take-and-leave sentences; his family's colours are the hex palette; "for a funeral, seen across the ground" is the mood and the constraint; and the weaver's two questions are the first screenshot and your two sentences of correction. The weaver's craft did not change when the merchant learned to bring a cloth; the merchant's results did.

Two habits complete the method. Keep a reference board, a folder of images you admire with a line each on why, so that briefs are assembled rather than composed; Letter 40 makes this a discipline of taste, but start the folder today. And write the brief before the first prompt, not as the first prompt: a brief that has been read back once by its author is twice as good, because the author notices the adjective and replaces it.

There is a kind of respect in the brief that I have come to love. It treats the partner as a master weaver who deserves to be shown the cloth, and it treats your own idea as something real enough to have coordinates. Vagueness is not freedom; it is the merchant going home with someone else's cloth. Bring the strip.

```claude-exercise
//! task: Write a full visual brief, in the shape of this letter, for a short logo reveal or title card for a real business or school you know, with at least two references and take-and-leave sentences, a hex palette, motion in verbs and seconds, a mood sentence, constraints and "good looks like"; give it to Claude and screenshot the first render at 360 px wide.
//! check: The brief contains no adjective describing the picture except in its one mood sentence.
//! check: Every colour in the first render is one of your hex values, and the motion's timings match the seconds you wrote.
//! check: Each of your "good looks like" statements can be answered yes or no from the 360 px screenshot, and you have answered them.
//! hint: The merchant brings a strip of cloth to Bonwire; show, and say what to take from what you show.
```

### Letter 6: On the Pipeline and the Nollywood Set

Dear Reader,

Before we take up the first medium I want to show you the whole shape of making a moving picture, because a single person at a laptop is most likely to fail not from lacking a skill but from not knowing which skill the moment calls for. Every studio that has survived, from Burbank to Cape Town to Surulere, has arrived at the same sequence of stations, and the sequence is not a convention. It is the order in which decisions must be made so that no decision is made twice. The stations are script, storyboard, assets, animation, render, edit, sound and delivery, and this letter walks them once, saying at each what Claude does there and which tool of this book serves it.

The script is the words: what happens, in order, for whom, and how long. For a three-second logo reveal the script is three sentences; for a ninety-second explainer for a savings group it is a page. Claude is an excellent partner here, in chat, as Letters on the Familiar taught, and the brief of the last letter is the script's visual half. The storyboard turns the script into pictures of the key moments, one still per beat, with the camera and the motion noted beneath. Here a thing has changed in the last two years. Claude draws storyboards as SVG, quickly and revisably, so you can ask for "six frames, 16 by 9, of the compound-interest explainer, stick figures and labels, with the camera move written under each" and have a storyboard in a minute that you refine by conversation. Blender has its own drawing tool, Grease Pencil, which its manual describes as usable for traditional two-dimensional animation, cut-out animation, motion graphics and as a storyboard tool, for the day you want to storyboard inside the scene itself. At the design station proper, where the look of a product or a page is decided before anything moves, there is also Claude Design, a research preview on paid plans, and you should check your own plan: it produces interactive prototypes, slides and one-pagers, exports them as PDF, PowerPoint or standalone HTML, and packages everything into a handoff bundle you can pass to Claude Code with a single instruction. It is a tool for deciding what the frame looks like; the motion is made at the next stations, with the tools of this book.

Assets are the things that will appear: the wordmark, the coins, the mask, the chart, the three-dimensional mannequin. In this book an asset is a text. An SVG is a drawing you can read; a Blender script that builds a sphere and a lamp is a model you can read; a three.js scene is geometry you can read. Claude writes all of these, and Part II, IV and V are about the writing. Animation is the station where assets are given time, and it is where the drummer and the dancer of the first letters live: CSS keyframes and SMIL on the page, keyframes in Blender, `useCurrentFrame` in Remotion, `self.play` in Manim. Render is where the frames are actually produced. In the browser the render is free and continuous; in Blender it is a command, `-b` for background, `-P` for the script, and a wait; in Manim and Remotion it is a render command that writes a video. Claude Code is the hand at this station, because the render is a shell command with a long duration and an image at the end, and Claude Code runs commands, reads images and corrects scripts, which is the loop of Letter 4 made into a workday. The edit assembles: frames into clips, clips into a film, and that is ffmpeg, the editor's bench, which Part III teaches: `ffmpeg -framerate 30 -i frame_%04d.png -c:v libx264 -pix_fmt yuv420p out.mp4` is the single most useful line in the book, and Claude will write and explain every variant of it. Sound is laid under the picture at the same bench, a second input and a flag or two. Delivery is the station almost everyone forgets until the file will not send: the sizes and formats that YouTube recommends, the dimensions that keep a GIF under a megabyte, the MP4 that plays in a WhatsApp group in a village on a slow line, all of which Part VI settles.

Now, where does Claude sit? Not at one station. It is a different worker at each. At script and storyboard it is a writer and a quick sketcher in chat. At assets and animation it is a carver of texts, in chat for a single SVG and in Claude Code for anything with files. At render and edit it is a hand that runs commands and reads results. At sound and delivery it is the one who knows the flags. And at every station it is the eye of Letter 4, judging the output against the brief. A reader who keeps this map will know, at any moment, which tool to open and what to ask for, and will not try to fix a storyboard problem at the render station, which is the commonest way to lose a week.

Here is the isomorphism, and it is in Asaba. A Nollywood production arrives in Asaba, where so many films are shot, and in a fortnight it leaves with a feature. The crew is not large and the equipment is not grand, and the reason the film gets made is that every role on the set is known and every station has its order. The screenwriter has delivered; the director has broken the script into scenes and shots; the production designer has dressed the locations and the costumier the actors; the camera shoots, the sound records, the editor cuts each night what was shot each day, and the colourist and the mixer finish, and the distributor already knows the formats he needs for the cinema in Lagos and the stream abroad. Nobody on an Asaba set tries to decide what the story is on the day of the shoot, and nobody asks the editor to fix a costume. The structural principle is that a pipeline is a set of stations whose order is fixed by what each needs from the one before, and that a production's speed comes not from working faster at any station but from never having to go back two stations to change a decision. The one-person studio has exactly the same stations and the same order; what has changed is that one person, with Claude, can staff them all in turn, and the discipline of the set is what lets that person leave in a fortnight with a film.

Let me give you the shape of a small production, so that this is more than a diagram. A clinic in Kigali wants a thirty-second loop for the screen in its waiting room, showing how the queue works. Script, in chat, four sentences. Storyboard, in chat, five SVG frames, revised twice. Assets: the ticket, the chair, the counter, drawn as SVG in Claude Code and saved as files. Animation: CSS, because it will play in a browser on the waiting-room screen and need never be a video. Render: the browser; screenshot with a script, read, corrected. Edit and sound: none, because it is a page. Delivery: a single HTML file and its SVGs, tested on the actual screen, with the still fallback for anyone who asks for less motion. Six of the eight stations were visited, two were skipped by decision, and the whole took an afternoon. Then the clinic asked for a version to post on their WhatsApp, and the two skipped stations were visited in an hour: frames captured from the page, assembled by ffmpeg, a sound of a bell under the ticket's arrival, exported at the size a phone can carry. The pipeline told us what to do and in what order, and Claude did the work at each station in the tool that station required.

I find in the Asaba set the same lesson the courtyard taught: that a living thing is made by a sequence of specialists, each handing a still to the next, and that the life appears only at the end, in the viewer, when the last hand has done its part. The carver, the dancer, the drummer, the crowd. The writer, the artist, the animator, the editor, the audience. The order has been found, by every studio that lasted. You are now a studio.

```claude-exercise
//! task: Choose a short piece you want to make this month (a loop for a screen, a logo reveal, a ninety-second explainer) and, with Claude in chat, write its production plan as the eight stations of this letter: what is made at each, which tool of this book makes it, and which stations you will skip by decision.
//! check: Each of the eight stations has either a named deliverable and tool or a one-line reason it is skipped.
//! check: Claude produced an SVG storyboard of at least four frames for the piece, and you revised it at least once by conversation.
//! check: You can name the station at which a problem you expect (a colour, a timing, a file size) must be fixed, and why fixing it later would cost more.
//! hint: The Asaba set finishes in a fortnight because nobody has to go back two stations; fix the thing at the station that owns it.
```

## Part II: The Living Page

### Letter 7: On SVG and the Drawing Made of Words

Dear Reader,

We come to the first medium, and I have chosen it first because it is the one in which the central fact of this book is visible to the naked eye. SVG, Scalable Vector Graphics, is a drawing written as text. Open one in an editor and you will read it: here is a circle, at this centre, with this radius, filled with this colour; here is a rectangle; here is a line from this point to that. The browser reads the same words and draws the picture. There is no file of pixels anywhere. The picture exists as a description, and it is drawn afresh, at whatever size is asked, every time it is shown. For a partner that can write but cannot paint, this is the native tongue, and Claude speaks it with a fluency that will surprise you.

The document begins with a `viewBox`, and the `viewBox` is the one idea you must truly understand, because everything else in SVG is a shape placed inside it. It is four numbers: the minimum x, the minimum y, the width and the height of the coordinate space you will draw in. `viewBox="0 0 400 200"` says: I shall describe my picture in a space four hundred units wide and two hundred high, with the origin at the top left. The units are not pixels. They are your units, and when the picture is displayed at any size, in a two-hundred-pixel box on a cheap phone or across a four-thousand-pixel projector in a hall, the browser scales your space to fit, by default preserving the aspect ratio and centring, which is what `preserveAspectRatio` means at its default of `xMidYMid meet`. This is why SVG matters on every African screen at once. A logo drawn once as SVG is crisp on a 360-pixel-wide Tecno and crisp on a billboard screen in Victoria Island, with no second file, no blur and no bandwidth spent on pixels that one of those screens does not have. A photograph is a fixed number of pixels and is the wrong size for every screen but one; a drawing in words is the right size for all of them.

The shapes are few and plain: `<rect>` with position, width and height; `<circle>` with centre and radius; `<ellipse>`; `<line>`; `<polyline>` and `<polygon>` through a list of points; `<text>`; and `<path>`, which can be any of the others and is the subject of the next letter. Each takes a `fill`, the colour inside, and a `stroke`, the colour of its outline, with `stroke-width` for its thickness, and `fill="none"` for a shape that is only an outline. Shapes are collected in groups with `<g>`, and a group can carry a `transform` that moves, rotates or scales everything inside it at once, which is how a drawing becomes a thing with parts. A shape given an `id` can be stamped again elsewhere with `<use href="#thatId" x="..." y="...">`, so that a motif drawn once appears many times. That is the whole grammar. Everything you will see in this Part, from a self-drawing line to a payment tick, is these elements with time added.

Let me show you Claude at the drawing board, with a subject that belongs to the ground this library stands on. Adinkra symbols are the visual proverbs of the Akan, stamped onto cloth in Ghana with carved calabash stamps, and the chief of them is Adinkrahene, three concentric circles, which stands for greatness and leadership and is said to be the symbol from which the others were designed. I asked: "Draw Adinkrahene as SVG: three concentric rings, stroke only, in a warm ink on no background, in a 200 by 200 viewBox, and let the rings breathe very slowly, one after another, as if the stamp were being pressed." This is what came back, and I then asked for the breathing to be gentler and the strokes a little thicker, which changed four numbers:

<figure class="art"><svg viewBox="0 0 400 200" width="400" height="200" role="img" aria-label="Adinkrahene: three concentric rings that breathe one after another" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#d4a63a" stroke-width="7" stroke-linecap="round">
    <circle cx="200" cy="100" r="30">
      <animate attributeName="r" values="30;34;30" dur="4s" repeatCount="indefinite"/>
    </circle>
    <circle cx="200" cy="100" r="55">
      <animate attributeName="r" values="55;60;55" dur="4s" begin="0.4s" repeatCount="indefinite"/>
    </circle>
    <circle cx="200" cy="100" r="80">
      <animate attributeName="r" values="80;86;80" dur="4s" begin="0.8s" repeatCount="indefinite"/>
    </circle>
  </g>
</svg><figcaption>Adinkrahene, the chief of the Adinkra symbols, drawn in words: three circles, one stroke colour, and three lines of time.</figcaption></figure>

```html
<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#d4a63a" stroke-width="7">
    <circle cx="200" cy="100" r="30">
      <animate attributeName="r" values="30;34;30" dur="4s" repeatCount="indefinite"/>
    </circle>
    <circle cx="200" cy="100" r="55">
      <animate attributeName="r" values="55;60;55" dur="4s" begin="0.4s" repeatCount="indefinite"/>
    </circle>
    <circle cx="200" cy="100" r="80">
      <animate attributeName="r" values="80;86;80" dur="4s" begin="0.8s" repeatCount="indefinite"/>
    </circle>
  </g>
</svg>
```

Read the two together. The group `<g>` carries the properties the three circles share, so that a change of ink is one edit, not three. Each circle is a sentence: centre at two hundred and one hundred, radius so much. Inside each, the dancer: the radius moves through three values over four seconds and repeats, and each ring begins a little after the one inside it, which is what makes the symbol seem to be pressed rather than merely to pulse. There is no background rectangle, so the figure sits on whatever page it is placed on, dark or light. And because it is text, every revision I made was a sentence: "warmer gold", "thicker", "slower", "start the outer ring later". Compare the labour of the same revisions on a painted image, where each is a new painting.

Here is the isomorphism, and it is the calabash stamp itself. In Ntonso, near Kumasi, the Adinkra printer carves a symbol into a piece of calabash gourd, and that carving is the symbol's description: not a picture of Adinkrahene but the instruction for making one, held in the shape of the cut. He dips it in the black dye boiled from badie bark and presses it to the cloth, and a symbol appears. He presses again, and another, and a hundred times across the cloth, each one the same symbol realised afresh, and if the cloth is for a chief he may carve a larger stamp of the same design and the symbol appears larger, every curve in proportion, with no loss of crispness, because the design was never a fixed number of marks but a shape that can be realised at any size. The structural principle is exact. The carved stamp is the SVG: a description, not a picture. The pressing is rendering: the description realised onto a surface. The `<use>` element is the hundredth pressing. And scaling the viewBox to a new screen is the larger stamp cut for the chief, the same design at a new size with nothing blurred. The printer discovered that a symbol is a rule for marks rather than a set of marks; SVG wrote that discovery down.

A practical word on the two homes. On claude.ai Claude will show an SVG it writes in the artifact pane beside the chat, where you see it at once and can ask for changes while looking at it, which is the fastest drawing board I know. In Claude Code, ask for the SVG as a file, open it in the browser, and use the loop of Letter 4; this is the way when the drawing belongs to a project. In either, read the text Claude wrote, at least once per drawing. You will find that you can, and that when you can read a drawing you can also tell its author, exactly, what to change.

That the chief of the symbols should be three circles, and that three circles should be three lines of text, and that the text should scale from a phone to a wall as the stamp scaled from a strip to a chief's cloth, is the kind of correspondence that makes me believe the Ntonso printer and the authors of SVG were reading the same book. The symbol was always a description. The cloth was always the screen.

```claude-exercise
//! task: Ask Claude for an Adinkra symbol you choose (or any emblem of your place) as an SVG with a 200 by 200 viewBox, stroke only, no background, using a `<g>` for the shared stroke, and at least one shape stamped twice with `<use>`; revise it three times by sentence and then display it at 100 px and at 800 px wide.
//! check: The SVG looks identical in shape at 100 px and 800 px with no blurring, and the file did not change between the two sizes.
//! check: Changing the stroke colour in the `<g>` once changes every shape in the drawing.
//! check: You can point to the `<use>` element and the `id` it refers to, and to the four numbers of the `viewBox` and say what each one means.
//! hint: The calabash stamp is a rule for marks, not a set of marks; the drawing is the rule, and the screen is the cloth.
```

### Letter 8: On the Path and the Carver's Line

Dear Reader,

Of all the shapes in SVG one is not a shape but a language, and once you can read it you can read any drawing that was ever written. It is `<path>`, and its attribute `d` holds a sequence of commands, each a letter followed by numbers, that steer a pen across the coordinate space. The pen can move without drawing, draw straight lines, draw curves of two kinds, draw arcs of ellipses, and close what it has drawn. That is all. Every logo, every icon, every letterform in every font you have ever seen on a screen is a `<path>` or a collection of them, and Claude writes them as readily as it writes sentences.

The commands are few. `M` moves the pen to a point without drawing, and every path begins with one. `L` draws a straight line to a point; `H` and `V` are the same for horizontal and vertical lines, taking one number. `C` draws a cubic Bézier curve, taking two control points and an end point; the curve leaves the start heading toward the first control point and arrives at the end coming from the second, so the control points are handles that bend the curve without lying on it. `S` continues a cubic smoothly, inferring the first handle from the last. `Q` draws a quadratic Bézier with one control point, and `T` continues it smoothly. `A` draws an elliptical arc, which is how circles and rounded corners are written. `Z` closes the path with a straight line back to its start. And every command has two spellings: the capital letter takes absolute coordinates, the small letter takes coordinates relative to where the pen is now. So `M 60 100 C 60 30 200 30 200 100` says: start at sixty, one hundred; curve away upward, bend toward the top, and land at two hundred, one hundred. A path is a text you can trace with your finger, and you should, the first few times.

You will notice that the cubic Bézier of the last Part's easing curves has returned as a line on the page. It is the same mathematics. In easing, the curve shaped speed over time; here it shapes a line through space; and the handles work identically, as the direction and the eagerness with which the curve leaves and arrives. A reader who understands one has understood the other, which is why I taught the dancer's foot before the carver's line.

Now the trick that makes a path into an animation, and it is one of the loveliest in the craft. A stroke may be dashed: `stroke-dasharray` takes a list of lengths, dash then gap, repeating, so `5,3` draws five units and skips three along the whole path. `stroke-dashoffset` slides that pattern along the path by a distance. Here is the thought. Set the dash to a single value as long as the whole path, so that the pattern is one dash the length of the line followed by one gap the length of the line. Then offset by the full length, and the visible dash is pushed entirely off the end: the line is invisible. Animate the offset from the full length down to zero, and the dash slides into view from the start, and the line appears to draw itself, following its own curve, at whatever speed you give the animation. Nothing is drawn; a gap is moved. The one number you need is the path's length, and since Claude wrote the path it can estimate the length, or you can set the dash a little over and accept a short pause before the drawing begins. Here is a figure drawn this way, and the words that make it:

<figure class="art"><svg viewBox="0 0 400 200" width="400" height="200" role="img" aria-label="A sona-style figure drawn in one unbroken line around four dots, drawing itself over and over" xmlns="http://www.w3.org/2000/svg">
  <g fill="#8fa3b8">
    <circle cx="130" cy="65" r="4"/><circle cx="270" cy="65" r="4"/>
    <circle cx="130" cy="135" r="4"/><circle cx="270" cy="135" r="4"/>
  </g>
  <path d="M 60 100 C 60 30 200 30 200 100 C 200 170 340 170 340 100 C 340 30 200 30 200 100 C 200 170 60 170 60 100 Z"
        fill="none" stroke="#d4a63a" stroke-width="4" stroke-linecap="round"
        stroke-dasharray="790" stroke-dashoffset="790">
    <animate attributeName="stroke-dashoffset" values="790;0;0" keyTimes="0;0.8;1" dur="5s" repeatCount="indefinite"/>
  </path>
</svg><figcaption>A line of about 781 units, hidden behind a dash of 790 and a gap of 790, slides into view as its offset falls to zero.</figcaption></figure>

```html
<path d="M 60 100 C 60 30 200 30 200 100 C 200 170 340 170 340 100
         C 340 30 200 30 200 100 C 200 170 60 170 60 100 Z"
      fill="none" stroke="#d4a63a" stroke-width="4"
      stroke-dasharray="790" stroke-dashoffset="790">
  <animate attributeName="stroke-dashoffset" values="790;0;0"
           keyTimes="0;0.8;1" dur="5s" repeatCount="indefinite"/>
</path>
```

Read the `d` with your finger. Start at the left. Four cubic curves, each bending up or down toward a handle at thirty or a hundred and seventy, each landing on the midline, crossing at the centre twice, and `Z` to close. The path is one continuous line that weaves around four dots. The animation moves the offset from 790 to 0 over the first four seconds and holds for one, then repeats. The prompt that produced it was: "Draw, as a single SVG path, a line that loops around four dots in a figure like a Chokwe sona, crossing itself at the centre, and make it draw itself over five seconds and repeat. Tell me the path's approximate length." Claude wrote the path, estimated the length at about 780 units, and chose 790 for the dash. When I asked it to read the path back, it described each of the four curves in a sentence, which is how I knew it was the figure I had asked for before I rendered it, and it is a habit you should borrow: ask for the path to be read back. The length matters, and when the figure matters you check it; a quick script that samples the curve confirmed 781.

Here is the isomorphism, and it is in the sand of the Chokwe. Among the Chokwe of Angola and the Congo, a storyteller sits in the sand, presses a grid of dots with his fingertips, and then, as he tells a story, draws a single line that weaves between and around the dots without lifting his finger and without retracing, until the line closes on itself and the figure, a sona, is complete: an antelope, a bird, the path of the sun. The dots are fixed before the line begins. The line is one unbroken motion with a definite length, and the figure appears progressively, in the order the finger travels, so that the listeners see the drawing happen rather than receive it finished. If you have been attentive you will see every element of the self-drawing path in this. The grid of dots is the coordinate space, set before any drawing. The unbroken line is the `d` attribute, a sequence of pen movements from a single `M`. The finger's progress along the line is the `stroke-dashoffset` falling from the full length to zero, so that the figure is revealed in its own order. And the storyteller's rule, never lift, never retrace, is the discipline of a path that can be drawn with the dash trick: one continuous stroke whose every point has a distance from the start. The structural principle is that a drawing is a route, and a route has a length, and anything with a length can be revealed by travelling it. The Chokwe found this in sand; SVG found it in a dash and a gap.

A word about asking. Paths are where Claude's fluency shows most and where your reading matters most, because a path that is almost right looks right in a thumbnail and wrong at full size. Ask for paths with round numbers while you are designing, because round numbers can be read. Ask for the path to be described back. Ask for the length. And when a path is complex, ask Claude to break it into several `<path>` elements in a `<g>`, one per stroke of the design, each drawn in turn with a `begin` a little after the last, which is how a logo of several letters draws itself letter by letter.

What I find quietly astonishing is that the sona storyteller and the font designer in a studio in Lagos are doing the same thing, laying down a route of definite length through a space of fixed points, and that a line of text can hold the route so exactly that a machine can travel it at any speed and reveal the figure as the storyteller's listeners saw it, in the order it was made. The drawing was always a journey. Now the journey is written down.

```claude-exercise
//! task: Ask Claude for an SVG in which a single `<path>` of at least four curve commands draws itself over four seconds with the dash technique and then holds, with the path read back to you in words and its approximate length stated; then have it split the design into two paths that draw one after the other.
//! check: The line appears progressively from its start along its own curve, finishes in about four seconds and holds still; nothing is visible before it starts.
//! check: Claude's reading of the path matches what you see curve by curve, and the dash value is at or a little above the stated length.
//! check: In the two-path version the second begins only after the first has finished.
//! hint: The sona line has a length; hide it behind a dash as long as itself and let the offset travel to zero.
```

### Letter 9: On SMIL and the Picture That Moves Itself

Dear Reader,

You have been using it since the first letter without my naming it, and now I shall name it and teach it properly. The `<animate>` elements inside the SVGs so far belong to a language called SMIL, the Synchronized Multimedia Integration Language, which SVG adopted so that a drawing could carry its own time, in the same text as its shapes, with no stylesheet and no script. An SVG with SMIL in it is a picture that moves itself. Put it on any page and it moves; save it as a file and open it and it moves; there is nothing to load and nothing to run. For the purposes of this book that makes it the first and purest instance of the masquerade: the mask and the dancer written in a single document.

There are three animating elements, and each answers a different question. `<animate>` changes one attribute of its parent over time: a radius, a colour, a dash offset, an opacity. `<animateTransform>` changes the parent's `transform`, which is how a thing rotates, scales or slides; it takes a `type` and the from and to values that type needs, as in `type="rotate" from="0 60 60" to="360 60 60"`, where the two trailing numbers are the centre of rotation. `<animateMotion>` moves the parent along a path, written in the same `d` language as the last letter, and with `rotate="auto"` turns the thing to face along the path as it goes, which is how a leaf follows a stream and a satellite an orbit. Every one of these takes the same handful of timing attributes, and the handful is the whole of SMIL's grammar of time. `dur` is how long one run lasts. `begin` is when it starts, and it may be an offset like `2s`, or a reference to another animation like `first.end`, so that one movement begins when another finishes, or an event like `startButton.click`, so that a picture answers a tap, or `indefinite`, meaning it waits to be started from script. `repeatCount` is how many times, with `indefinite` for forever. And `fill="freeze"` holds the final value when the animation ends instead of snapping back to the start, which is what you want for a tick that should stay ticked.

Then there is easing, which SMIL does with two attributes that you met in Letter 3. `calcMode` chooses how to travel between the values: `linear` is the default and is the dead motion of that letter, `discrete` jumps, `paced` moves at even speed along the whole route and is the default for `<animateMotion>`, and `spline` lets you shape the speed with Bézier curves. With `spline` you supply `keyTimes`, the fraction of the duration at which each value in `values` is reached, and `keySplines`, one set of four Bézier numbers for each interval, so that `values="0;100" keyTimes="0;1" keySplines="0.5 0 0.5 1"` moves from nought to a hundred with an ease in and out. `keySplines` is ignored unless `calcMode` is `spline`, which is the single commonest reason a reader's easing "does nothing". Here is a figure that uses most of this at once, and the words that make it:

<figure class="art"><svg viewBox="0 0 400 200" width="400" height="200" role="img" aria-label="A small body orbits a glowing centre once every six seconds, slowing on the far side" xmlns="http://www.w3.org/2000/svg">
  <circle cx="200" cy="100" r="80" fill="none" stroke="#8fa3b8" stroke-width="1" stroke-dasharray="3 5"/>
  <circle cx="200" cy="100" r="16" fill="#d4a63a">
    <animate attributeName="r" values="16;19;16" dur="3s" repeatCount="indefinite"/>
  </circle>
  <circle r="7" fill="#d98ab0">
    <animateMotion dur="6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.4 0 0.6 1;0.4 0 0.6 1"
      path="M 280 100 A 80 80 0 1 1 120 100 A 80 80 0 1 1 280 100"/>
  </circle>
</svg><figcaption>One orbit every six seconds along a path written as two arcs; the spline makes the body hurry on one side and linger on the other.</figcaption></figure>

```html
<circle r="7" fill="#d98ab0">
  <animateMotion dur="6s" repeatCount="indefinite"
    calcMode="spline" keyTimes="0;0.5;1"
    keySplines="0.4 0 0.6 1;0.4 0 0.6 1"
    path="M 280 100 A 80 80 0 1 1 120 100 A 80 80 0 1 1 280 100"/>
</circle>
```

Read it. The orbiting body is a circle with no position of its own; `<animateMotion>` gives it one, along a path that is a full circle written as two arcs of radius eighty, starting at the right. The journey takes six seconds and repeats forever. `calcMode="spline"` with two `keySplines`, one for each half of the journey, makes the body ease in and out twice per orbit, so that it seems to swing, which a `paced` orbit would not do. The centre breathes with a plain `<animate>` on its radius, on a different rhythm, three seconds, so the two motions never quite align and the figure does not feel mechanical. The prompt was: "An SVG of a small rose-coloured body orbiting a gold centre once every six seconds along a circular path, easing so it lingers on the far side, with the centre breathing slowly. SMIL only, no CSS, no script." Claude produced it with the path as two arcs, which is the standard way to write a circle as a path, since a single arc from a point to itself has no definite direction.

Now the question every reader asks, and I shall answer it with the record. SMIL is widely supported: Chrome since version 5, Edge since 79, Firefox since 4, Safari since 6 and iOS since 6, which amounts to about ninety-seven percent of browsers in use, and the documentation marks it as widely available since January 2020. The old Internet Explorer never supported it, and the old Internet Explorer is gone. There was a scare: in 2015 the Chrome team announced an intention to deprecate SMIL, and in 2016 they said they had decided to suspend that intent and take smaller steps toward other options, and there has been no deprecation notice since. So you may use it, and in this library we do. What I will not tell you is how SMIL behaves when the SVG is loaded through an `<img>` tag rather than placed inline, because the documentation I checked says nothing either way; put your animated SVGs inline in the page, as this one is, and you are on documented ground. The remaining honest limit is that SMIL animates an SVG and nothing else; the moment you want to move a paragraph of HTML, or respond to scrolling, you are in the territory of the next two letters.

Here is the isomorphism, and it is the zoetrope, the drum of life. Before film there was a slotted drum, open at the top, with a strip of pictures pasted around the inside, each a little different from the last, a horse at twelve moments of its gallop. Spin the drum and look through the slots and the horse runs. Nothing is projected; nothing is computed; the drum carries both the pictures and the mechanism of their timing in a single object, and anyone who spins it sees the motion, with no equipment but their eye and their hand. An SVG with SMIL is a zoetrope. The shapes are the pictures on the strip. The `<animate>` elements are the slots and the spindle, the device by which the still pictures are given time. And the fact that it needs nothing from outside, no projector, no script, no stylesheet, is precisely the drum's virtue: hand it to anyone and it plays. The structural principle is that the asset and its timing are one artefact, and that an artefact which carries its own time can travel anywhere and play. The zoetrope found this in a tin drum; SMIL wrote it into the drawing.

Practically, this is why I reach for SMIL first when a picture is small and self-contained: an icon that spins, a tick that lands, a diagram that builds itself, a figure in a book like this one. It travels with the drawing. It is read as text by Claude and by you. It needs no library and no build. And when the picture outgrows it, which it will when the animation must coordinate with the rest of a page, you will have lost nothing, because the vocabulary of `dur`, `begin`, `repeat` and spline easing is the vocabulary of every tool that follows.

The drum of life was a toy, and it contained the whole principle: pictures and their timing bound into one object that anyone can spin. We have been spinning it for a hundred and fifty years, and now the drum is a few lines of text and the slots are an attribute. The horse still runs.

```claude-exercise
//! task: Ask Claude for a self-contained SVG, SMIL only, in which something travels a closed path with `<animateMotion>` once every 3 s forever with spline easing so it slows at one point, something else rotates with `<animateTransform>` about its own centre, and a third thing begins only when a click happens on a named element and then freezes.
//! check: The travelling shape completes exactly one circuit every 3 s and visibly slows at one part of the route; removing `calcMode="spline"` makes the slowing disappear.
//! check: The rotating shape turns about its own centre and does not wander.
//! check: The third animation does nothing until you click the named element, then runs once and holds its final state.
//! hint: The zoetrope carries pictures and timing in one object; `dur`, `begin`, `repeatCount`, `fill="freeze"` and `keySplines` are its slots and spindle.
```

### Letter 10: On CSS Animation and the Choreographer's Notation

Dear Reader,

The drawing now moves itself. But a page is more than one drawing. It has headings and buttons and panels and cards, and these are HTML, which SMIL cannot touch. For the whole page the browser has a second notation of time, written in the stylesheet, and it is the one you will use most in the end because it governs everything on the page and because it is the one the browser can run cheapest. It is CSS animation, and it has two forms: the transition, which answers a change, and the keyframe animation, which runs on its own.

The keyframe form is a small score. You write `@keyframes` with a name, and under it the positions at moments of the run, `from` and `to`, or percentages, and at each a set of properties. Then you attach the score to an element with the `animation` properties: `animation-name` to say which score, `animation-duration` for how long, `animation-timing-function` for easing, `animation-delay`, `animation-iteration-count` for how many times with `infinite` for forever, `animation-direction` with `alternate` to run back and forth, `animation-fill-mode` to hold the final state, and `animation-play-state` to pause. Most of these fit in the shorthand: `animation: 3s infinite alternate slide-in` reads as duration, count, direction, name. The documentation's own small example is worth seeing whole, because it uses the two properties you should animate above all others:

```css
p { animation-duration: 3s; animation-name: slide-in; }
@keyframes slide-in {
  from { translate: 150vw 0; scale: 200% 1; }
  to   { translate: 0 0;     scale: 100% 1; }
}
```

A paragraph slides in from off the right edge, shrinking from double width to its own, over three seconds. Two things moved, and neither was the paragraph's position in the document.

That is the first secret of CSS motion, and it is the one practitioners check in every pull request. Some properties are cheap to animate and some are ruinous, and the difference is what the browser must redo when they change. Changing `left`, `max-width`, `border-width`, `margin-left` or `font-size` changes layout: the browser must work out where everything on the page now sits, then repaint, sixty times a second. Changing `color` skips layout but still repaints. Changing `transform` or `opacity`, however, changes neither: elements with those properties animating are, as the documentation puts it, rendered in their own layer and do not even trigger a repaint; the compositor, which is the part of the browser that stacks finished layers into the final picture, simply places the layer somewhere else or at a different transparency, and this it can do on the graphics chip in a fraction of the budget. So the rule, which Claude knows and which you should say in every brief: move with `transform`, fade with `opacity`, and do not animate size or position. `transform` takes `translate(12px, 50%)` to move, `scale(2, 0.5)` to resize, `rotate(0.5turn)` to turn, and these can be combined, and nearly any motion you want is one of them. There is a property, `will-change: transform, opacity`, that tells the browser in advance which properties will animate so it can prepare the layer; use it on the one or two elements that need it, because the documentation warns plainly that applying it to too many elements slows the page down.

The transition form is for motion that answers a change rather than running on its own: a button that lifts when hovered, a panel that slides when opened, a colour that shifts when a state changes. You name the property, the duration, the easing and the delay, in that order: `transition: transform 0.3s ease-in-out 0s`, and thereafter whenever `transform` changes, by hover, by a class added from script, by any cause, the browser interpolates from old to new over the time you gave. Transitions are the most used motion on the web and the least noticed, which is as it should be.

Let me show the whole thing on the piece of motion most people in this library's countries see several times a day: the tick that lands when a MoMo payment goes through. The brief, after Letter 5: a circle scales up with a slight overshoot over 400 ms, then a tick draws inside it over 300 ms, then the amount fades in; transform and opacity only; honours reduced motion; feels like a stamp landing. Claude wrote the HTML and this stylesheet:

```css
.tick-ring { transform: scale(0); animation: 0.4s ease-in-out forwards ring-in; }
.tick-mark { stroke-dasharray: 104; stroke-dashoffset: 104;
  animation: 0.3s 0.35s ease-in-out forwards draw; }
.amount    { opacity: 0; animation: 0.4s 0.6s ease-in-out forwards fade-in; }
@keyframes ring-in { 0% { transform: scale(0); } 70% { transform: scale(1.08); } 100% { transform: scale(1); } }
@keyframes draw    { to { stroke-dashoffset: 0; } }
@keyframes fade-in { to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .tick-ring, .tick-mark, .amount { animation: none; transform: none; stroke-dashoffset: 0; opacity: 1; }
}
```

Read the score. The ring, drawn at the origin of a group translated to the centre so that it scales about its own middle, begins at nothing, grows past its size at seventy percent of the run and settles, which is the overshoot of Letter 3 written as a keyframe. The tick is the dash trick of Letter 8 written in CSS, with a delay so it begins as the ring settles. The amount fades in last. `forwards` holds every final state. And the last rule says: for a viewer who has asked their device for less motion, show the finished confirmation at once. Here is the same choreography carried out by SMIL, so that the figure can play on this page alone:

<figure class="art"><svg viewBox="0 0 400 200" width="400" height="200" role="img" aria-label="A payment confirmation: a ring stamps in with a slight overshoot, a tick draws inside it, then it resets and repeats" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(200 100)">
    <circle r="60" fill="none" stroke="#3fae7a" stroke-width="8" transform="scale(0)">
      <animateTransform attributeName="transform" type="scale" values="0;1.08;1;1;0" keyTimes="0;0.07;0.1;0.9;1" dur="4s" repeatCount="indefinite"/>
    </circle>
    <path d="M -30 0 L -5 25 L 40 -25" fill="none" stroke="#3fae7a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="104" stroke-dashoffset="104">
      <animate attributeName="stroke-dashoffset" values="104;104;0;0;104" keyTimes="0;0.09;0.17;0.9;1" dur="4s" repeatCount="indefinite"/>
    </path>
  </g>
</svg><figcaption>The MoMo tick: a ring that stamps in with an overshoot and a tick of 104 units that draws itself, on a four-second cycle so you can watch it land again.</figcaption></figure>

Here is the isomorphism, and it is a sheet of paper in a rehearsal yard. When a dance is to be taught to a troupe that will perform it without its maker, the choreographer writes it down, and the notation does not describe the dance as a viewer would. It names each dancer, and for each it gives positions at counts: at one, here; at five, there, having risen; at eight, still, facing the drum. The travel between the counts is the dancer's own, shaped by the quality the notation specifies in a word or two, sharp or soft, heavy or light. The score is separate from the dancers; the same dancers can be given a new sheet, and the same sheet given to a new troupe. A stylesheet of `@keyframes` is exactly this notation. The keyframes are the positions at counts; `animation-duration` and `animation-delay` are the counts; `animation-timing-function` is the word for the quality of the travel; and the `animation-name` attached to an element is the dancer's name at the head of the column. The structural principle is that motion can be written as positions at moments plus a quality of transit, separately from the body that performs it, so that the writing can be kept, copied, revised and handed on. The choreographer found it because troupes outlive their makers; CSS found it because pages outlive their authors.

There is a last practical matter, and it connects to the eye of Letter 4. When a page's motion stutters, the cause is almost always a property that triggers layout, and Claude will find it if you ask the right question: "which animated properties in this stylesheet trigger layout or paint, and rewrite them as transform and opacity." That sentence has repaired more pages than any tool I own. A screenshot cannot show a stutter, so this is one place where your own eye, on your own phone, is the instrument, and a cheap phone is a better instrument than an expensive one, because it tells the truth sooner.

What moves me is that the choreographer's sheet, which exists so that a dance can be performed by bodies its maker will never meet, is also the form in which a page's motion must be written so that it can be performed by machines its author will never see. Positions at counts, and a word for the quality of the travel. Everything else is the dancer's.

```claude-exercise
//! task: Ask Claude for a payment-confirmation page in plain HTML and CSS in which a ring stamps in with an overshoot, a tick draws inside it, and an amount fades in, in that order, using only transform, opacity and stroke-dashoffset in the keyframes, with a prefers-reduced-motion rule that shows the finished state at once.
//! check: The three movements happen in sequence and the final state holds; no keyframe animates width, height, left, top or margin.
//! check: With reduced motion enabled on your device, the page shows the finished confirmation immediately with nothing moving.
//! check: You can point to the `animation-delay` (or the delay in the shorthand) that makes the tick wait for the ring.
//! hint: Positions at counts and a word for the quality of the travel; move with transform, fade with opacity, and leave layout alone.
```

### Letter 11: On Interaction, Scroll and the Motion That Answers

Dear Reader,

Everything so far has moved on its own clock. The ring stamps when the page loads; the orbit runs whether or not anyone watches. But much of the finest motion on a page is not autonomous. It answers. A card lifts because a finger hovers over it; a price on a market board flashes because a new figure arrived; a diagram builds itself because the reader scrolled to it. Motion that answers tells the viewer that the page is listening, and it is also, as you will see, the motion most easily made cheap, because it runs only when something has happened. This letter is about the three ways a page's motion can answer: a state, a script, and the scroll.

The first is the transition of the last letter, and it answers a change of state. Give an element `transition: transform 0.25s ease-in-out`, and whenever its `transform` changes, the browser animates the change. The change can come from a pseudo-class like hover or focus, from a class added by script when a payment arrives or a tab is chosen, from anything at all; the transition does not care what caused the change, only that it happened. This is the deepest and most useful idea in interactive motion: you describe the states, and the browser animates the transitions between them, so you never write the motion for a particular event, you write the states and let every event find its own path between them. A market price board in Mile 12 that I built with Claude works exactly so. Each price has two states, settled and just-changed, and a class toggled by script when a new figure comes in; the stylesheet gives the just-changed state a slightly larger scale and a brighter colour and transitions on both, and the result is that every price that changes, however it changed, swells for a quarter second and settles, with four lines of CSS and no motion code at all.

The second way is script, when the motion must be computed at the moment rather than written in advance. The Web Animations API gives every element a method, `animate`, that takes the same keyframes a stylesheet would and the same timing, and returns an object you can pause, reverse and finish. The documentation's example is a newspaper that spins away:

```typescript
newspaper.animate(
  [{ transform: "rotate(0) scale(1)" }, { transform: "rotate(360deg) scale(0)" }],
  { duration: 2000, iterations: 1 }
);
```

The keyframes are an array of states; the options are the duration in milliseconds and the count, or a fuller timing object with easing and delay. This is what you reach for when a value comes from the moment: the tick of Letter 10 must travel from wherever the finger tapped, or the duration depends on how far a card must fly. The same vocabulary, keyframes, duration, easing, iterations, because it is the same drummer; only the hand that writes the score has moved from the stylesheet into the program, where it can read the moment first.

The third way is the newest, and it answers the scroll. Until recently a diagram that built itself as the reader scrolled to it needed script that listened to the scroll position and wrote styles sixty times a second, which was heavy and often jerky. Now CSS can drive an animation from the scroll itself. You write a `@keyframes` as before and attach it as before, and then, instead of letting time drive the animation, you set `animation-timeline: scroll()`, and the animation's progress becomes the scroll position of the nearest scrolling ancestor: at the top the animation is at its start, at the bottom at its end, and the reader's thumb is the playhead. `view()` does the same with the element's own passage through the viewport, so that a chart draws itself as it comes into view and undraws as it leaves, and `animation-range` says over which part of that passage. The documentation's own example attaches a rotation to the scroll of the page, and it carries a line you must keep: `animation-duration: 1ms; /* Firefox requires this to apply the animation */`, because an animation with no duration is treated as having none to drive.

```css
#square {
  animation-name: rotateAnimation;
  animation-duration: 1ms; /* Firefox requires this to apply the animation */
  animation-direction: alternate;
  animation-timeline: scroll(block nearest);
}
```

Now the honesty, because this is the one tool in this Part that has not been everywhere for a decade. Scroll-driven animations reached Baseline, the point at which all major browsers support them, in October 2026, with Chrome from version 115, Firefox from 159 and Safari from 26, and at the time of writing they are available to about eighty-nine percent of browsers in use. That is most of your readers and not all of them, and the right response is the oldest discipline of the web, progressive enhancement: build the page so it is complete and correct without the motion, then add the motion for browsers that have it. The documentation gives the test in the form of a feature query: `@supports not (scroll-timeline: --main-timeline) { ... }` is true in browsers that lack the feature, and inside it you may show the diagram already built, or a caption, or nothing special at all, because the content was never behind the motion. The results reveal I built for a school in Jos works this way: each subject's bar grows as the reader scrolls it into view, and in a browser without scroll timelines the bars are simply there, full-length, readable, and the reader who never knew there was a motion to miss has missed nothing.

Here is the isomorphism, and it is in the courtyard at the moment the drum changes. Watch an Egungun performance long enough and you will see that the dance is not a fixed sequence performed at the drummer. It is a conversation. The drummer shifts the rhythm and the masquerade turns toward him and answers with a new step; a child darts too close and the figure wheels on him and the crowd scatters, laughing; an elder raises a hand and the dance slows to a walk of greeting. The dancer has a repertoire of states, the greeting, the threat, the whirl, and transitions between them that are his own, and what he performs on the day is decided by what the drum and the courtyard do. A page with motion that answers is this dancer. The states are written in advance, in the stylesheet; the transitions between them are the dancer's own; and the events, hover, data, scroll, are the drum and the crowd, choosing which transition is danced and when. The structural principle is that a performer who owns a set of states and the passages between them can answer any sequence of prompts without having rehearsed that sequence, and that this is far more alive than a fixed routine, because the viewer's own action is part of the picture. The masquerade found it in the courtyard; the browser found it in the transition.

A practical close. Ask Claude for motion that answers in these terms: "two states, settled and changed, transitions on transform and opacity only, 250 ms, ease in and out", or "draw this chart's bars with a view timeline as it scrolls into view, with a `@supports` fallback that shows them full". Say what the states are and what the events are, and leave the passages to the dancer. And test the answer with your own hand: hover it, tap it, scroll it, on the phone you own, because answering motion can only be judged by the one who asks.

The dancer turns toward the drummer, and the crowd feels that the mask is alive, because it has noticed them. That is all interaction is: a still that has been given not only time but attention. The page that lifts a card under your finger has noticed you, and the whole art of this letter is making that noticing honest and cheap.

```claude-exercise
//! task: Ask Claude for a page with a market price board of at least four items in which a price that changes swells and brightens for 250 ms by transition between two classes, a button that uses `element.animate()` to spin something away when clicked, and a chart whose bars draw as they scroll into view with `animation-timeline`, wrapped in a `@supports` fallback.
//! check: Changing any price (by the page's own script or a simulated update) produces the swell, and the stylesheet contains no per-event motion code, only the two states and a transition.
//! check: Clicking the button runs an animation created by `animate()` in script, and the chart's bars are full-length in a browser or mode without scroll-driven animations.
//! check: In a browser with scroll-driven animations, the bars' progress follows your thumb and reverses when you scroll back.
//! hint: Write the states and let the events choose the passage; the masquerade answers the drum, it does not rehearse the night.
```

### Letter 12: On Reduced Motion and the Guest Who Is Easily Dizzied

Dear Reader,

Everything in this Part so far has been about giving the page life, and I must now spend a letter on taking some of it away, deliberately, for particular people, and I ask you not to read it as a letter about rules. It is a letter about hospitality. Some of the people who will open your page are made ill by motion. A vestibular disorder, a migraine that lives behind the eyes, certain forms of epilepsy, or simply the ordinary nausea of a tro-tro on the Kumasi road: for these readers a background that drifts as they scroll, a hero image that zooms, a card that slides in from the side, is not delight but a lurch in the stomach, and a flashing element can be a danger rather than a discomfort. They are not few, and they are not strangers; they are your aunt and your colleague. And they have already told their devices so, which means they have already told you, if you are listening.

The telling is a setting. On a Mac it lives under System Settings, then Accessibility, then Motion, where it is called "Reduce motion"; on an iPhone under Settings, Accessibility, Motion; on Android, since version 9, it is called "Remove animations". The browser reads that setting and offers it to your stylesheet as a media query named `prefers-reduced-motion`, whose two values are `no-preference` and `reduce`, and writing `@media (prefers-reduced-motion)` with no value at all is the same as asking for `reduce`. So the whole mechanism by which a guest tells every host in the world that they would rather not be spun is one line, and the host's answer is a block of CSS beneath it. The same question can be asked from JavaScript, as this library's own front door does, with `matchMedia('(prefers-reduced-motion: reduce)').matches`.

Let me show the answer on the MoMo confirmation tick from the letter on CSS animation. The ordinary version draws the circle, pops the tick with a small overshoot, and lifts the amount up from below. Under reduced motion we do not want nothing. A payment confirmation that gives no sign at all is worse than one that bounces, because the sign is the point. We want the designed still: the circle and the tick simply present, the amount simply there, and a short change of opacity to say "this just happened", because a fade is a motion the dizzy can bear. I asked Claude for exactly that, in those words: "Add a reduced-motion block that replaces every translation and scale with a single opacity fade, and leaves all three elements visible at the end." It wrote:

```css
.tick   { animation: pop  420ms cubic-bezier(.2, .9, .3, 1.3) both; }
.amount { animation: rise 500ms 200ms ease-out both; }

@media (prefers-reduced-motion: reduce) {
  .tick, .amount { animation: appear 300ms ease-out both; }
  @keyframes appear { from { opacity: 0; } to { opacity: 1; } }
}
```

Read what the block does and does not do. It does not set `animation: none`, which would leave the elements wherever their first keyframe put them, sometimes invisible. It replaces the choreography with a different, calmer choreography that ends in the same place. Both audiences receive the same information: a payment went through, this amount, to this person. One receives it with a flourish, the other with a nod. That is the whole discipline, and you can hold it in a sentence: the still is a design, not an absence.

This library practises what it preaches, and you can read the practice. The front door at `docs/index.html` is a night sky drawn live in three.js, every star a book, and it is a heavy thing to run. The page decides whether to run it with one expression, which I quote as it stands:

```javascript
const cheap = still || (matchMedia('(pointer: fine) and (min-width: 761px)').matches
  && !matchMedia('(prefers-reduced-motion: reduce)').matches
  && !net.saveData && !/(^|-)(2g|3g)$/.test(net.effectiveType || '')
  && !!document.createElement('canvas').getContext('webgl2'));
```

A fine pointer and a wide screen, no request for reduced motion, no data saver, no 2G or 3G connection, and a browser that can give us WebGL2: only then is the live sky mounted. Everyone else sees a photograph, `art/sky-960.webp` on a phone, and the photograph was taken of the very same scene by the very same code, through a small Puppeteer script that opens the page with `?still=1` and screenshots one frame. The reader who asked for calm does not get a blank banner. They get the sky, still. We shall take that photograph ourselves in the letter on the screenshot loop; for now notice only that the fallback was made on purpose, and made first.

There are written standards for this, and you should know them by name because clients and governments will ask. The Web Content Accessibility Guidelines, version 2.2, have three criteria that touch motion. Criterion 2.2.2, "Pause, Stop, Hide", at Level A, says that anything moving, blinking or scrolling which starts automatically, lasts more than five seconds, and is presented alongside other content must have a mechanism for the user to pause, stop or hide it, unless the movement is essential; and anything that updates itself automatically must have the same, or a way to control how often it updates. A market price board that refreshes every few seconds falls squarely under that second clause: give it a pause. Criterion 2.3.1, "Three Flashes or Below Threshold", also Level A, is the one about flashing, and it is not negotiable. Criterion 2.3.3, "Animation from Interactions", at Level AAA, says that motion triggered by interaction can be disabled unless it is essential to the function or the information, and the media query is precisely how you honour it. Browsers have their own, shifting policies about video that starts itself, especially with sound; the rule you can design against and be judged by is the one above: if it starts by itself and runs for more than five seconds, the viewer must be able to stop it.

Here is the isomorphism, and it is older than any stylesheet. At a wedding in a compound in Kumasi the drummers play and the young people dance, and a good host, moving among the guests, notices the grandmother who closes her eyes when the circle whirls past her. He does not stop the drumming; the celebration is for everyone and she would be the first to say so. He does not send her home. He leads her to a seat against the wall, where the whole dance is still in view and the ground does not move under her, and he brings her the same food on the same plate. Notice the structure, because it is exactly the structure of the media query. The guest's need is declared once, at the gate, to the host, and not argued over; the device setting is declared once, to the operating system, and no page asks the reader to prove their illness. Every host in the compound reads the same declaration; every page reads the same query. And the answer is a prepared place, part of the plan of the evening, not a gap in it: the seat was by the wall before she arrived, as the still was in the design before the first reader asked. Hospitality is not the absence of the feast. It is the feast, plated for the guest who is there.

What I find beautiful in this is how small the courtesy is and how far it reaches. One line of CSS, read by every browser on earth, carries a message from a grandmother in Kumasi to a stylesheet written in Kigali by someone who will never meet her, and the stylesheet answers her by name. The dancers lose nothing. The drums do not stop. And the picture, which was always a text, turns out to have room in it for a sentence that says: you are welcome here, sit where it is still.

```claude-exercise
//! task: Take an animation you made in this Part (the MoMo confirmation tick will do) and ask Claude for a prefers-reduced-motion block that replaces every translation, rotation and scale with a single opacity fade. Then turn on Reduce motion on your own device and reload.
//! check: With the setting on, nothing on the page moves, grows or turns; the only change is opacity.
//! check: The same information is visible at the end in both modes: the tick, the amount and the recipient are all present.
//! check: Anything on the page that starts by itself and runs longer than five seconds beside other content has a visible pause or stop control.
//! hint: The host does not cancel the dance for the dizzy guest; he leads her to a seat by the wall that was there before she arrived.
```

### Letter 13: On Lottie, GSAP, Motion and the Hired Troupe

Dear Reader,

For twelve letters we have animated with what the browser gives away: SVG, SMIL, CSS, the Web Animations API. I want to be clear before this letter begins that those are enough for most of what you will ever make, and that the strongest animators I know reach for a library late and reluctantly. But there is work for which the free hands are not enough, and there are three names you will meet the moment you ask Claude for anything ambitious, so you should know what each one is, what it costs, and how to speak to it. They are Lottie, GSAP and Motion, and they are three different kinds of thing.

Lottie is a file format and a player. A designer draws an animation in a design tool, and the animation is exported as JSON that describes the shapes, their paths and their keyframes; classically this was After Effects with the Bodymovin plugin, and today LottieFiles' Figma plugin exports frames, prototypes and Figma Motion work as Lottie and dotLottie files too, as well as GIF, MP4, WebM and MOV. The player, `lottie-web`, is MIT-licensed, currently at version 5.13, and is installed with `npm install lottie-web`. Loading an animation is one call:

```javascript
lottie.loadAnimation({
  container: element,
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: 'data.json'
});
```

Its younger sibling is dotLottie, a `.lottie` file that is "one open, compressed file" able to bundle several animations, themes, state machines and embedded assets together, also MIT; its web player is `@lottiefiles/dotlottie-web`, and the call is `new DotLottie({ canvas: document.getElementById('canvas'), src: 'confirm.lottie', autoplay: true })`, with `@lottiefiles/dotlottie-react` for React. Nearby stands Rive, a different tool with a free tier whose exports carry a Rive splash screen, paid seats above it, and runtimes that are open source under MIT. Understand what Claude can and cannot do here. It cannot draw the Lottie, because the Lottie is a designer's drawing exported from a designer's tool. It can write the page that loads it, decide when it plays (on payment success, not on page load), wire its loop and its container, and, because the file is JSON, read it and tell you why the tick is the wrong green. The hired drawing arrives; Claude builds the stage for it.

GSAP is a different animal: a JavaScript animation engine that will move anything with a numeric property, in sequence, with easing, on a timeline, and since version 3.13 it is, in its own words, "100% free for all users, thanks to Webflow's support", including all the plugins that used to be paid, SplitText and MorphSVG among them, and including commercial use. The one prohibition in its Standard "No Charge" licence is building a tool that competes with Webflow's visual animation builder, which you are not doing. You install it with `npm install gsap` and import `{ gsap }` from `"gsap"`. The verb is `gsap.to(targets, vars)`: `gsap.to(".box", { rotation: 27, x: 100, duration: 1 })` turns and slides every `.box`. The noun that makes it worth the weight is the timeline. Here is the logo reveal for a tailoring shop on Adum's cloth row in Kumasi, which I had asked Claude to write first in CSS and then again in GSAP so I could compare:

```javascript
import { gsap } from "gsap";

const tl = gsap.timeline();
tl.to("#needle", { duration: 1, x: 220, rotation: 12 })
  .to("#name",   { duration: 0.6, opacity: 1, y: 0 })
  .to("#slogan", { duration: 0.6, opacity: 1 }, "+=0.3");
```

The needle crosses the cloth, the name follows, and the slogan waits three tenths of a second after the name has finished before it fades in. That last argument, `"+=0.3"`, is the position parameter, and it is the reason to hire GSAP: relative timing. In CSS the slogan's delay is an absolute number you must recompute whenever the needle's duration changes; on the timeline it is "a little after the thing before", and it stays true when everything else moves. GSAP's ScrollTrigger plugin, registered with `gsap.registerPlugin(ScrollTrigger)` and imported separately from the core, ties a tween to the scroll position (`gsap.to(".box", { scrollTrigger: ".box", x: 500 })`, with `trigger`, `start: "top top"`, `end: "+=1000"` and `scrub: 1` for finer control) in browsers that do not yet have the scroll-driven animations of the letter before last.

Motion is the third kind of thing: an animation library for React, formerly Framer Motion, and its README says so in one line, "Framer Motion is now Motion. Import from motion/react instead of framer-motion." It is MIT-licensed, installed with `npm install motion`, and it animates components by props: `import { motion } from "motion/react"` and then `<motion.ul animate={{ rotate: 360 }} />`. If your product is a React application, a clinic's queue display say, in which the numbers are state and the state changes, Motion lets the motion live where the state lives, in the component, and that is its whole argument.

Now the question that matters more than any API: when do you hire, and when do you drum with your own hands? Plain CSS is enough for a hover, a fade, a single looping pulse, a transition between two states, and every reduced-motion fallback; it costs nothing to load and it never breaks when a package is updated. Hire GSAP when you are sequencing many elements with timing that must stay relative, or when you need scrub-on-scroll across browsers today. Hire Lottie when a designer has drawn something you could not describe to Claude in a thousand words, and the drawing is the asset. Hire Motion when your interface is React and its motion is state. And in every case tell Claude which troupe you have hired, because it writes well against all three but cannot guess, and will cheerfully give you GSAP for a fade that wanted two lines of CSS.

Here is the isomorphism. For a naming ceremony in the Ashanti region the family's own young men can drum: they have hands, the family has a drum, the rhythm is one everyone knows, and nothing is owed to anyone. For the Akwasidae, or a great funeral, the family hires a fontomfrom ensemble. The troupe brings its own drums, heavy things carried in on heads, which is the bundle you now load on every visit; it knows a repertoire the household does not, which is the plugin, the morphing path, the scrubbing scroll; it has terms, whether a fee or an understanding, which is the licence you must read before the festival and not after; and it must be addressed in its own idiom, which is the API, so that you do not say "play nicely" but name the rhythm and give the entrance cue. The structural point is that hiring buys capability at the price of weight and terms, and that the wise family hires for the great day and drums for itself the rest of the year. A page that loads a troupe for a hover is a household that hires fontomfrom to put the children to bed.

What moves me, looking at the three, is how the old economy of the festival reproduces itself exactly in a package registry. Some things are common property, learned by every hand; some things are a specialist's, carried in, paid for or freely given, spoken to in their own tongue. The browser is the courtyard, free to all who enter. The troupe comes when it is called, and the drumming is finer for it, and still the finest thing in the courtyard is the dancer, and the dancer is yours.

```claude-exercise
//! task: Rebuild the Kumasi tailor's logo reveal from the CSS letter as a GSAP timeline: the needle crosses, the name follows, the slogan arrives a little after. Keep the CSS version beside it.
//! check: GSAP was installed from npm at version 3.13 or later and the page imports it with `import { gsap } from "gsap"`.
//! check: The three elements enter in sequence and the slogan's gap after the name is set with a position parameter such as "+=0.3", not a hard-coded delay.
//! check: Under prefers-reduced-motion the page shows the finished logo with no movement.
//! hint: The troupe is hired for relative timing; if you change the needle's duration and the slogan still waits its gap, you hired for the right reason.
```

## Part III: The Canvas and the Captured Frame

### Letter 14: On the Canvas and the Sand Drawing

Dear Reader,

Until now every picture in this book has been made of things: a circle, a path, a group, each with a name, each waiting in the document to be found and moved. The browser remembers them. Change a circle's radius and the browser redraws the circle, and you never think about the pixels. We now enter a different country, where there are no things, only pixels, and nothing is remembered at all. It is called the canvas, and its poverty is its power, because when nothing is remembered, nothing is too expensive to draw.

A canvas is an element, `<canvas>`, with a width and a height in pixels and no contents. You ask it for a drawing context, and the kind you ask for decides the whole craft: `getContext("2d")` gives you a painter's toolkit of rectangles, arcs, paths, text and images; `"webgl"` and `"webgl2"` give you the graphics card, which is the Part after this one; `"webgpu"` is the newest door to the same card; and `"bitmaprenderer"` only displays a prepared image. If your picture has no transparent regions, `getContext("2d", { alpha: false })` tells the browser not to bother compositing what is behind it. With the context in hand you draw, and whatever you draw stays as pixels until something paints over it. That is the entire memory of the canvas: the current colour of every pixel. It does not know that a rectangle was ever there.

So an animation on the canvas is a loop with three verbs, clear, compute, draw, run once per frame, and the frame is given to you by `requestAnimationFrame(callback)`. The browser calls your function just before it paints, at the display's own rate, commonly 60 times a second and on better screens 75, 120 or 144, and hands it a high-resolution timestamp in milliseconds. You clear with `clearRect(x, y, width, height)`, which sets a region to transparent black; you compute where everything now is; you draw it; and you ask for the next frame. There is one trap on every modern screen, and I will show you the mending before the program, because every reader who skips it writes a blurry canvas and blames the font. A phone's screen has more physical pixels than CSS pixels, the ratio being `window.devicePixelRatio`, and a canvas whose attribute width equals its CSS width is drawn at half resolution and stretched. The repair, in the words of the documentation:

```javascript
const dpr = window.devicePixelRatio;
const rect = canvas.getBoundingClientRect();
canvas.width = rect.width * dpr;
canvas.height = rect.height * dpr;
ctx.scale(dpr, dpr);
canvas.style.width = `${rect.width}px`;
canvas.style.height = `${rect.height}px`;
```

Now the program. A cooperative in Tamale keeps a price board for maize, millet, groundnut and shea, and wants the bars to glide to each new price rather than jump, because a glide draws the eye to what changed. I asked Claude: "A 2D canvas price board, four bars, the bar heights ease toward the true prices, text label on each, crisp on a phone, time-based so that it looks the same at 60 and 120 Hz." The result, after the pixel-ratio lines above:

```javascript
const goods = [
  { name: 'maize', price: 520, shown: 0 },
  { name: 'millet', price: 610, shown: 0 },
  { name: 'groundnut', price: 980, shown: 0 },
  { name: 'shea', price: 740, shown: 0 },
];
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;   // seconds, clamped
  ctx.clearRect(0, 0, rect.width, rect.height);
  goods.forEach((g, i) => {
    g.shown += (g.price - g.shown) * Math.min(1, dt * 5);        // ease toward the price
    const h = g.shown / 1200 * (rect.height - 40);
    ctx.fillStyle = '#c9a96e';
    ctx.fillRect(40 + i * 140, rect.height - 20 - h, 100, h);
    ctx.fillStyle = '#eeeeee'; ctx.font = '16px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${g.name} ${Math.round(g.shown)}`, 90 + i * 140, rect.height - 28 - h);
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

Two lines deserve your attention, because they are where beginners' canvases go wrong. The first is `dt`. The naive version eases by a fixed fraction every frame, `g.shown += (g.price - g.shown) * 0.08`, and on a 120 Hz phone the bars settle in half the time they take on a 60 Hz laptop, because they are paid per frame and the phone pays twice as often. Multiplying by the elapsed seconds makes the motion a function of time, as the drummer's beat is a function of time and not of how often the dancer blinks. The clamp at 0.05 seconds matters too: when a tab is hidden the browser stops calling you, and when it returns the first `dt` may be forty seconds, which would hurl every bar to its target in one frame. The second line is `clearRect`. Forget it and every frame paints over the last, the bars smear into a solid block, and you discover in the most direct way possible that the canvas remembers nothing but pixels.

Here is the isomorphism, and it is drawn in the sand of eastern Angola and north-western Zambia. The Chokwe sona are drawn by a storyteller who first smooths the sand with the side of the hand, then presses a grid of dots with the fingertips, then draws one line that weaves round every dot without lifting, and tells the story as the line travels. At dusk the sand is smoothed again, and in the morning nothing remains; the drawing never existed in the sand, it existed in the drawer's hands and memory, in the rule that generated it, and the sand merely showed it for an hour. The canvas is this sand and nothing more. `clearRect` is the smoothing hand; your array of goods is the grid of dots, the state that persists; the drawing code is the line, re-run entire each frame; and the pixels are only what the sand shows between one smoothing and the next. SVG, by contrast, is a carved board that remembers each figure cut into it, so that you may ask for the circle and move it. Two media, two memories: the carved board keeps the things and forgets nothing, and so grows heavy with ten thousand things; the sand keeps nothing, and so can show ten thousand grains of dust at sixty frames a second without ever having to find one of them.

A word on what I have not taught. The art that lives on the canvas, noise fields and particles, L-systems, flocking, the easing curves drawn as curves, is the subject of the whole of Letters on the Generative Canvas, and I will not retrace it; read it when the loop above feels like home. What this letter wanted was the loop itself, and the two memories, so that when Claude writes a canvas program for you, you can see at a glance whether the clearing hand, the dots and the line are all present and in their order.

I confess the sand moves me more than the board. There is a modesty in a picture that must be redrawn every sixteen milliseconds or vanish, and a kind of faith in it: the storyteller trusts the rule in his hand more than the mark in the sand, and the canvas trusts your loop more than its own pixels. Nothing is kept, and so everything can be shown.

```claude-exercise
//! task: Build the Tamale price board on a 2D canvas with Claude: four bars that ease toward their prices, labelled, time-based, with the device-pixel-ratio repair.
//! check: In the console, canvas.width equals the canvas's CSS width multiplied by window.devicePixelRatio, and the text is crisp on a phone.
//! check: Changing a price in the array and reloading makes the bar glide to the new value rather than jump.
//! check: The motion is computed from the timestamp requestAnimationFrame passes in, with dt clamped, so switching to another tab and back does not make the bars leap.
//! hint: The sand is smoothed every frame; the drawing lives in the dots and the rule, not in the pixels.
```

### Letter 15: On Particles, Sprites and the Dust in the Harmattan

Dear Reader,

Now that the sand is in your hands, I want to show you the first thing the canvas does that the carved board cannot: show a great many small things at once. A particle system is the name for it, and the word is grander than the mechanism. A particle is a record with a position, a velocity and a life. A system is an array of them and a loop that, every frame, ages each one, moves it by its velocity scaled by the elapsed time, kills it when its life is spent and spawns a new one in its place, and draws a dot. That is all. Fire, smoke, rain, sparks, confetti at a school's results reveal, the electrons in a transistor, and the dust of the Harmattan are the same twenty lines with different numbers.

I will show you the real thing before the toy, because this library contains one you can read. In Letters on the Thinking Sand there is a lab, marked in the markdown as `<!-- LAB:silicon-mosfet -->`, which `docs/js/labs.js` turns into a live panel by importing `docs/js/silicon-labs.js` and calling its `initMosfetLab`. The lab draws a transistor on a 640 by 320 canvas and lets the reader turn a gate voltage with a slider; the point of the picture is to show current, which is invisible, and the lab shows it with twenty-six particles. They are born as `Array.from({ length: 26 }, (_, i) => ({ t: i / 26, y: Math.random() }))`, each with a position `t` along the channel from 0 to 1 and a `y` that jitters it off the centre line. The loop clamps its timestep as we did in the last letter, `const dt = Math.min(0.05, (now - last) / 1000)`, and the speed of the electrons is a function of the current the transistor model computes: `speed = 0.02 + (I / current(3)) * 0.5`. Above the threshold voltage each electron runs, `e.t += speed * dt * 4; if (e.t > 1) e.t -= 1`, wrapping back to the source when it leaves the drain; below the threshold the same electrons "mill about in the source", nudged by a random walk and clamped to the first quarter of the track. Those in the channel are drawn at full opacity and those outside at 0.6, each one a tiny filled arc, `ctx.arc(x, y, 2.4, 0, 7)`, where the 7 is a radian count a little past a full turn, the author's shorthand for "all the way round". And the loop ends with `if (panel.isConnected) requestAnimationFrame(draw)`, so that when the reader scrolls on and the panel is removed from the page, the dust stops falling and the phone's battery is left alone.

Everything a particle system needs is in that one function: a population with state, a clamped `dt`, a velocity that comes from the thing being taught rather than from an artist's guess, a visual encoding of where each particle is (brighter in the channel), and a reason to stop. The wafer lab in the same file scatters a different kind of particle, defects on a 300 mm wafer, their count drawn from a Poisson distribution, `let n = 0; const L = Math.exp(-D * areaCm2); let p = 1; do { n++; p *= rnd(); } while (p > L); n--;`, and because the author wanted the same scatter every time the page loads, `rnd` is not `Math.random` but a seeded linear congruential generator, `seed = (seed * 1664525 + 1013904223) >>> 0`. Remember that trick when we come to recording: a picture you can reproduce exactly is a picture you can film.

Now the toy, which is the Harmattan. From December to February the dry wind carries Sahara dust south across Kano and Niamey and Ouagadougou, the sun is a pale disc at noon, and in a dark room a shaft of light through a doorway is suddenly visible, because the air itself has become something you can see. I asked Claude for it: "A canvas, dark, with a pale wedge of light from a doorway at the top; three hundred dust motes drifting slowly to the right and a little downward, each living four to ten seconds, fading in and out, bright inside the wedge and almost invisible outside it; time-based, dt clamped." Its heart:

```javascript
const spawn = () => ({ x: Math.random() * W, y: Math.random() * H,
  vx: 8 + Math.random() * 12, vy: -4 + Math.random() * 8,
  life: 4 + Math.random() * 6, age: 0 });
const motes = Array.from({ length: 300 }, spawn);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  ctx.fillStyle = '#0b0a08'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255, 214, 150, 0.06)';                         // the shaft
  ctx.beginPath(); ctx.moveTo(W * 0.3, 0); ctx.lineTo(W * 0.5, 0);
  ctx.lineTo(W * 0.9, H); ctx.lineTo(W * 0.4, H); ctx.fill();
  for (const m of motes) {
    m.age += dt; if (m.age > m.life) Object.assign(m, spawn());
    m.x += m.vx * dt; m.y += m.vy * dt;
    const left = W * 0.3 + (m.y / H) * W * 0.1, right = W * 0.5 + (m.y / H) * W * 0.4;
    const inShaft = m.x > left && m.x < right;
    const fade = Math.sin(Math.PI * m.age / m.life);                   // in, then out
    ctx.globalAlpha = (inShaft ? 0.9 : 0.12) * fade;
    ctx.fillStyle = '#ffe2b0';
    ctx.beginPath(); ctx.arc(m.x, m.y, 1.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
```

Look at `fade`. A mote that appeared at full brightness and vanished at full brightness would pop, and the eye would see three hundred small events a second instead of weather; the half sine makes each one arrive from nothing and return to nothing, and the population, though every member is being born and dying, looks eternal. Look too at how little the shaft costs: it is one filled polygon at six percent opacity, and the dust does the rest, because the eye infers the light from the dust and not from the polygon.

The other way to put many pictures on the canvas is the sprite sheet, and it is the canvas's version of the zoetrope strip. A designer draws the eight poses of a dancing Egungun mask in a row on one image, each in a 64 by 64 cell, and `drawImage` has a nine-argument form made for exactly this: `drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)` copies the source rectangle at `sx, sy` of size `sWidth, sHeight` to the destination rectangle. With `const cell = Math.floor(t * 12) % 8` the sheet plays at twelve poses a second, and because the whole strip is one image decoded once, a hundred dancers cost a hundred copies and no further decoding. Particles are many identical dots with different states; sprites are one image with many faces; the two are often combined, each particle carrying a sprite cell, which is how a confetti burst at a results reveal gets squares and stars and ribbons from one small PNG.

Here is the isomorphism, and you already saw it in the doorway. Nobody looks at a mote of Harmattan dust; it is too small to see and too dull to care about. Yet stand in a dark room in Kano in January and the shaft from the door is a solid thing, and a breath of wind through it is a visible current. The light has not changed and the wind has not changed; they were always there, invisible. What you see is a field, the geometry of the light and the vector of the wind, sampled by ten thousand ignorant particles, each of which knows only its own position and drifts only by its own velocity. That is precisely what a particle system is for: not to show particles, but to show the field they move in. The electrons in the transistor lab are not the point; the current is, and the current has no picture until twenty-six dots agree about which way to run. The structure is identical in both media: a great many simple, independent bodies, each obeying a local rule, together reveal a global thing that none of them contains.

I find it a fine instance of how the world teaches us to draw. The Harmattan did not set out to make light visible; it only carried dust. And the carver who first scattered sawdust in a sunbeam to show a child where the light fell was running a particle system a thousand years before the canvas, and understood the same truth: that the invisible is made of the visible when the visible is small enough and numerous enough to go wherever the invisible goes.

```claude-exercise
//! task: Make the Harmattan shaft with Claude: a dark canvas, a pale wedge of light, at least two hundred motes with position, velocity and life, brighter inside the wedge than outside, time-based.
//! check: Each mote fades in and out over its life and is respawned when its life ends; no mote pops into view at full brightness.
//! check: dt is clamped, so a tab brought back from the background does not teleport the dust.
//! check: The loop stops (no requestAnimationFrame is requested) when the canvas is removed from the page or the tab is hidden.
//! hint: You are not drawing dust; you are drawing the light and the wind, and the dust is how the eye finds them.
```

### Letter 16: On Recording the Canvas and the Frame Caught in Flight

Dear Reader,

A canvas animation lives only while the tab is open, and the moment you want to send it to anyone, put it in a WhatsApp group or a presentation or a film, you must catch it. There are two ways to catch a moving thing, and they are as different as a cine camera from a still camera: you can record the performance as it runs, or you can ask for each instant separately and photograph it at leisure. The browser gives you both, and the second is a power no photographer ever had.

The first way is the live recording. A canvas can be turned into a video stream, `const stream = canvas.captureStream(25)`, where the 25 is the frames per second the stream will carry, and a `MediaRecorder` will encode that stream into a file. Before you build the recorder, ask the browser what it can write: `MediaRecorder.isTypeSupported("video/webm;codecs=vp8")` answers true or false, as does `"video/mp4"`, and a recorder constructed for a type the browser cannot write throws a `NotSupportedError`. The documentation is silent on whether Safari records WebM, so this check is not politeness but the only way to know. Here is the recorder Claude wrote for the price board, which I give in full because the shape is always this shape:

```javascript
const stream = canvas.captureStream(25);                      // 25 FPS
const type = 'video/webm;codecs=vp8';
if (!MediaRecorder.isTypeSupported(type)) throw new Error(`this browser will not record ${type}`);
const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4_000_000 });
const chunks = [];
recorder.ondataavailable = (e) => chunks.push(e.data);
recorder.onstop = () => {
  const blob = new Blob(chunks, { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'board.webm'; a.click();
};
recorder.start();
setTimeout(() => recorder.stop(), 6000);                      // six seconds of the board
```

Six seconds later a WebM file is in your downloads, and it plays in a browser. The recording is honest in a way you should understand: it captured what the screen showed, at the rate the screen showed it, including the hitch when your mail client fetched in the background. If the animation stuttered, the film stutters. It is a cine camera pointed at a live performance, and like all such films it is the performance of that night.

The second way is the frame-exact export, and it depends on a discipline I have pressed on you since the letter on the canvas: make the picture a function of time. If your drawing routine is `draw(t)`, taking seconds and producing the picture at that instant, then nothing obliges you to call it at the screen's pace. You may call it for `t = 0`, then `t = 1/24`, then `t = 2/24`, and photograph the canvas after each, and no frame is ever dropped, because the frames are not being caught, they are being requested. The photograph is `canvas.toBlob(callback, type, quality)`, which hands you the pixels as a PNG by default, or `toDataURL` for a string. The loop is small:

```javascript
async function exportFrames(seconds, fps) {
  for (let k = 0; k < seconds * fps; k++) {
    draw(k / fps);                                            // the picture at exactly this instant
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
    await save(`frame_${String(k).padStart(4, '0')}.png`, blob);
  }
}
```

`save` is yours to write once: in a page, a download link per frame, which is tedious past a few dozen, or a tiny local server that accepts them; from a headless browser, as we shall see, the screenshot does the saving for you. The output is a folder of numbered PNGs, `frame_0000.png` onward, and that folder is the raw material of the next two letters, where ffmpeg turns it into an MP4 or a GIF. Notice what the discipline bought you. The animation can take ten seconds per frame to compute if it wants to; the film will still play at a perfect twenty-four. And if your random numbers come from a seeded generator, as the wafer lab's did, two exports produce byte-identical frames, and a correction to frame forty can be re-rendered alone.

If you draw in p5.js, which Letters on the Generative Canvas uses, the library has both cameras built in. `saveGif(filename, duration)` has been a native p5 function since version 1.5.0, and records the sketch for the given seconds into a GIF; `saveFrames(filename, extension, duration, framerate)` saves a sequence of images, with the honest limits that "the maximum duration is 15 seconds" and the "maximum frame rate value is 22". Those limits tell you which camera it is: `saveFrames` is the live recording, bounded by what the page can hold, and for anything longer you want the frame-exact loop above or the headless browser.

The headless browser is the fourth camera, and it belongs to this Part's last letter, but I will name it now so you see where the frames come from in a pipeline. This library's own front door is photographed by a Puppeteer script, `tools/sky/still.mjs`, which opens the page with `?still=1`, a flag the page reads to render one fixed frame with no words, waits for the canvas to settle, and calls `page.screenshot({ path, clip })`. The trick to notice is the flag: rather than reach into the page and drive its clock, the script asks the page for the instant it wants in the URL, and the page, being a function of time, obliges. `?still=1` could as easily be `?t=2.5`, and a loop over `t` in the script becomes a frame-exact film shot from outside the page, with no `save` function to write at all.

Here is the isomorphism. At the Sallah durbar in Kano, when the emir's horsemen charge the stand and rein in at the last stride, every photographer in the square wants the same picture: the lead horse with all four hooves off the ground. The old way is the cine camera, running at its fixed rate, which catches the leap if the leap happens to fall on a frame, and catches with it the dust and the shaking of the photographer's hands. The better way is the burst, many stills in a second, from which one is chosen. But no photographer has ever had the third way, which is ours: to say to the horse, leap again, exactly as before, and hold at the instant I name. That is what `draw(t)` is. The frame-exact export is not a photograph of a performance; it is the performance summoned to the instant, as many times as you like, and the stutter of the night is not in it because the night is not in it. The structural principle is the difference between sampling a process you do not control and evaluating a function you do, and a canvas animation written as a function of time belongs to the second kind, which is why it can be filmed perfectly by a machine that is not even fast.

I am struck, as often in this book, that the discipline which makes a thing recordable is the same one that made it good. We wrote `draw(t)` so that the bars would ease at the same pace on every screen, out of care for the viewer; and it turned out that the same line made the picture a thing that could be caught in flight, frame by frame, without a single blur. Care for the viewer and power for the maker were one line of code.

```claude-exercise
//! task: With Claude, record six seconds of your canvas to a WebM with captureStream and MediaRecorder, and separately export seventy-two PNG frames at 12 fps with the frame-exact loop.
//! check: MediaRecorder.isTypeSupported was checked for the type before the recorder was built, and the WebM plays in a browser.
//! check: The frames are named frame_0000.png to frame_0071.png and every frame is a picture of the animation at k/12 seconds.
//! check: Running the export twice produces identical frames (compare any two with cmp or a checksum), because the drawing is a function of time and any randomness is seeded.
//! hint: The horse cannot be asked to leap again at the same instant; draw(t) can.
```

### Letter 17: On ffmpeg and the Editor's Bench

Dear Reader,

You have a folder of frames. The world does not watch folders of frames; it watches MP4 files, and between the two stands one program, free, a quarter of a century deep in the craft, and famously unfriendly in its manual: ffmpeg. Every video tool you have ever used, including the ones with pretty buttons, is at some level a hand on ffmpeg's levers. I want you to meet the levers directly, with Claude beside you to name them, because a builder who can assemble a film from the terminal in one line is a builder who never again waits on an export dialog.

Installing it is the easy part. On a Mac, `brew install ffmpeg` brings the current release, 9.1 at the time I write; on Debian and Ubuntu the distribution's own package does it, usually with `sudo apt install ffmpeg`, since the project itself ships only source. With it comes `ffprobe`, its companion that reads a file and reports what is inside, which you will use more than you expect. Then the one command that makes a film from frames, which I asked Claude for in plain words: "I have 144 PNGs named frame_0000.png to frame_0143.png, 1280 by 720, meant to play at 24 frames a second. One ffmpeg command for an MP4 that plays everywhere, and one line explaining each flag." It answered:

```bash
ffmpeg -framerate 24 -i frame_%04d.png -c:v libx264 -pix_fmt yuv420p -y board.mp4
```

```text
-framerate 24      the rate at which the input frames are read; it must come before -i,
                   because it describes the input (the image demuxer's default is 25)
-i frame_%04d.png  the input: a pattern, %04d meaning a four-digit zero-padded number
-c:v libx264       encode the video stream with the H.264 encoder, which every player knows
-pix_fmt yuv420p   store colour in the 4:2:0 layout; most players and phones expect it
-y                 overwrite board.mp4 without asking
board.mp4          the output, whose extension chooses the container
```

Read the explanation as a document, because the order of flags is the grammar of ffmpeg and the thing beginners never grasp: options before an `-i` describe that input, options after it describe the output, and the output file comes last. The documentation itself adds a warning worth memorising, "if in doubt use `-framerate` instead of the input option `-r`". If your frames are not numbered neatly, `-pattern_type glob -i "*.png"` takes them in name order, and `-start_number 100` begins a numbered pattern at a hundred. The pixel format line is the one people omit and then wonder why the file plays in Chrome and not on a phone; the 4:2:0 layout stores colour for each two-by-two block of pixels, which has a consequence we will meet in a moment.

Now the bench's other tools, each one flag. Quality on `libx264` is set with `-crf`, which the encoder documents as the quality for constant quality mode, and `-preset` trades encoding time for file size. Scaling is a filter, `-vf "scale=720:-2"`, and the `-2` is not a typo: the documentation says that when one dimension is given as `-n` the filter keeps the aspect ratio and makes the computed dimension divisible by `n`, so `-2` guarantees an even height, which the two-by-two colour layout wants. Trimming is `-ss` for where to start, `-t` for how long, or `-to` for where to end, so `-ss 2 -t 5` takes five seconds beginning at two. `-an` drops the audio; `-shortest` ends the output when its shortest stream ends, which matters when you lay music under a picture, as we shall in a later letter. ffmpeg can also join clips, through a concat demuxer whose `safe` option refuses unusual paths by default; have Claude write that invocation for your files and read the formats documentation beside it before you trust it with a path list.

And then you check, because the bench has an eye as well as hands. `ffprobe board.mp4` prints the container, the duration, and for each stream its codec, pixel format, dimensions and frame rate. When Claude tells you the film is 1280 by 720, yuv420p, 24 frames a second, you do not take its word; you run ffprobe and read the line, which is the same discipline as the test in Letters on the Software Factory, applied to a film. I make a habit of asking Claude to run ffprobe itself at the end of any ffmpeg task and paste the stream line, so the evidence arrives with the claim.

Here is the isomorphism, and it is in Surulere, the Lagos district where Nollywood's editors have their suites. The editor's bench has a fixed vocabulary, learned by every apprentice: the rushes come in, an in-point and an out-point are marked, a cut joins two shots, a shot is resized to the frame it must fill, the finished cut is printed to the stock the cinema or the station demands. The editor does not reinvent these verbs for each film; the verbs are the craft, and the film is a sentence made of them. ffmpeg's flags are that vocabulary written down. `-ss` is the in-point and `-t` the duration to the out-point; the concat demuxer is the splice; `scale` is the resize to the delivery frame; `-c:v libx264 -pix_fmt yuv420p` is the choice of stock, the format the venue will accept; and `ffprobe` is the editor holding the strip to the light to read what is on it. The structural principle is that a mature craft reduces an infinity of films to a small, fixed set of operations on a timeline, and that the mastery is not in inventing operations but in composing them. What Claude gives you is a colleague who knows every verb and its spelling; what you give the bench is the sentence.

There is a particular joy in the first time the command runs and the player opens and the bars glide exactly as they did in the browser, at the pace you chose, in a file you can send anywhere. The picture you wrote as text became frames, and the frames became a film, and at no point did anyone paint anything. The whole chain is words.

```claude-exercise
//! task: Turn your seventy-two frames into an MP4 with Claude: one ffmpeg command with -framerate, libx264 and yuv420p, then a second file scaled to 480 wide with scale=480:-2, and run ffprobe on both.
//! check: The MP4 plays in a browser and ffprobe reports h264 and yuv420p for its video stream.
//! check: ffprobe reports a frame rate of 12 for the first file, matching the rate the frames were exported at.
//! check: The scaled file's height is even, as scale=480:-2 promises.
//! hint: Options before -i describe the input, options after it describe the output, and the output comes last.
```

### Letter 18: On the GIF, the WebP and the Picture That Crosses a 2G Bridge

Dear Reader,

The MP4 of the last letter is a fine film, and it is the wrong file for most of the places your picture must actually go. A WhatsApp group of forty traders in Onitsha, a message to a savings group whose members are on the cheapest data bundles, a product page that must open on a phone in a village where the signal shows one bar and the letter E: these are not venues for a video player. They want a picture that moves by itself, small enough to arrive, and the two formats that do this are the GIF, which is ancient and everywhere, and the WebP, which is young and lean. This letter is about making both well, and the lesson under it is about weight.

The GIF is a format with 256 colours. Not 256 per frame chosen freely from millions; a palette of 256, and every pixel of every frame is one of them. Hand ffmpeg an MP4 and ask for a `.gif` with no further instruction and it will choose a palette badly and your tailor's logo will come out banded and speckled. The craft is to let ffmpeg look at the whole film first and choose the 256 colours that serve it best, and then to paint with them. These are two filters, `palettegen` and `paletteuse`, and two commands, which I give you in the documentation's own form:

```bash
ffmpeg -i small.mp4 -vf palettegen palette.png
ffmpeg -i small.mp4 -i palette.png -lavfi paletteuse board.gif
```

The first pass reads every frame and writes a palette, an image of exactly 256 pixels, one per colour; the documentation notes that the palette "will still contain 256 colors" however few the film used. The second pass reads the film again, and the palette as a second input, and `paletteuse` maps each pixel to its nearest colour, spreading the error by dithering so that two palette colours side by side read as a third; `paletteuse=dither=bayer` chooses the ordered dither that keeps file sizes small on flat designs. The output loops by default, since the GIF muxer's `-loop` option documents that `0` means looping indefinitely and is the default, and `-loop -1` makes a GIF that plays once. One more fact from the muxer worth knowing: a GIF's frame delay cannot be shorter than one centisecond, which is the format telling you that it was never meant to be a cinema.

You noticed the input was `small.mp4`, not `board.mp4`, and that is the other half of the craft. The GIF's weight is frames times pixels, and the way to a small GIF is to make a small film first, with the verbs of the last letter: `ffmpeg -i board.mp4 -vf "fps=12,scale=480:-2" -c:v libx264 -pix_fmt yuv420p small.mp4`, where the `fps` filter drops the rate to twelve frames a second and `scale` brings the width to 480 with an even height. Twelve frames a second is plenty for a logo reveal or a confirmation tick; the eye forgives a low rate in a small picture and does not forgive a two-megabyte download. Keep the clip to a few seconds, keep the design flat, since gradients and photographs fight a 256-colour palette and flat shapes do not, and make the loop seamless so that three seconds feel endless. I asked Claude for the whole chain in one breath, "a GIF of board.mp4 for WhatsApp: 480 wide, 12 fps, two-pass palette, looping, as small as you can", and it produced the three commands above and, unprompted, ran `ls -l` on the result so I could see the bytes. Ask for that; the bytes are the point.

The WebP is the modern answer, and it is two answers. As a still it replaces PNG and JPEG with a smaller file at the same quality, and this library ships every illustration as WebP for exactly that reason. Google's `cwebp` tool is the simplest way to make one: `cwebp -q 74 shot.png -o shot.webp`, with `-q` from 0 to 100 and a default of 75, `-lossless` for a file that loses nothing, and `-resize width height` to shrink on the way; the script that photographs this library's sky uses `cwebp` with `-q 74` for the wide still and `-resize 704 880` for the phone one. ffmpeg has the same encoder under the name `libwebp`, with `-lossless 0|1`, `-quality` from 0 to 100 and `-compression_level` from 0 to 6, and the documentation notes that its lossy mode stores colour in the 4:2:0 layout, like our MP4. WebP can also be animated, and an animated WebP is far smaller than the same GIF; whether your particular build of ffmpeg writes one directly is something to test on your machine rather than assume, and the still is the case I can promise you.

What WhatsApp will do with your file is WhatsApp's business, and it changes. It carries GIFs and videos and may recompress what you send; there is no published rule I can quote you for sizes or lengths, and I will not invent one. The test is the one the traders themselves would use: send it to yourself, on the worst phone in the house, on mobile data, and watch whether it arrives, whether it plays, and whether it still looks like your logo after the service has had its way with it. A small, flat, short, looping GIF survives this almost always; a long, photographic one almost never.

Here is the isomorphism. Picture a messenger who must carry a picture from Kano to a village on the far side of a rope bridge that sways over a gorge and will bear only so much. She does not set out with everything. She first walks the whole route once, looking, and decides which 256 things are worth carrying; that is `palettegen`, which reads every frame before choosing a single colour. Then she packs, and where two things she left behind were needed, she lays two she kept side by side so that the eye blends them; that is `paletteuse` and its dither, and it is exactly what the Kente weaver does when the dye for a colour does not exist and two threads must make it. She leaves behind every second step she might have recorded, which is the `fps` filter; she folds the picture to half its size, which is `scale`. And when she arrives, the picture is small and a little coarse and entirely recognisable, and it crossed. The structural principle is that bandwidth is a bridge with a load limit, and that the only way across is to decide, before you pack, what the picture is for, and to carry that and nothing else.

I like that the ancient format wins here. The GIF is older than the web and poorer than every rival, and it still crosses bridges the MP4 cannot, because it asks nothing of the far side: no player, no codec, no decision. There is a lesson in it for every builder on this continent, where the far side of the bridge is where the people are. The picture that reaches them is better than the picture that would have been beautiful.

```claude-exercise
//! task: Make a GIF of your board for WhatsApp with Claude: a small MP4 first at 480 wide and 12 fps, then the two-pass palette, looping; and a WebP still of one frame with cwebp.
//! check: The GIF is under 1 MB (ls -l), plays in a browser, and loops without a visible seam.
//! check: palette.png exists and was made by palettegen before paletteuse was run.
//! check: The WebP still is smaller than the PNG it was made from and opens in a browser.
//! hint: Walk the whole route once before you choose what to carry; the palette is chosen from every frame, not the first.
```

### Letter 19: On the Screenshot Loop and the Mirror Held Up

Dear Reader,

We arrive at the letter the whole book has been circling since its fourth: the loop in which Claude writes a picture, looks at it, and corrects it, without you carrying the picture from screen to prompt by hand. Everything before this was one half of the loop. Claude writes the SVG, the CSS, the canvas program; you open it; you look. Now we give Claude the looking, by means of a tool that is yours, a short script that opens a page in a real browser with no window and photographs it, and the correction loop closes inside a single Claude Code session.

The tool is a headless browser driven from Node, and there are two good ones. Puppeteer, from the Chrome team, is installed with `npm i puppeteer`, which downloads a browser to drive; its sibling `puppeteer-core` downloads nothing and is for when you point it at a browser you already have, with `puppeteer.launch({ executablePath })` or `channel` to find an installed Chrome. Playwright is the other, and its screenshot is `await page.screenshot({ path: 'screenshot.png' })`, with `{ fullPage: true }` for the whole scrollable page and `page.locator('.header').screenshot(...)` for one element. I will use Puppeteer because this library does. Here is the script Claude and I wrote for the Tamale price board, and it is short enough to keep whole in your head:

```javascript
// shoot.mjs: photograph the board as a phone sees it
import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.goto('http://localhost:8080/board.html', { waitUntil: 'networkidle0' });
await page.screenshot({ path: 'shots/board-phone.png' });
await browser.close();
```

`setViewport` is the whole art of the phone shot: 390 by 844 CSS pixels is a common phone, and `deviceScaleFactor: 2` tells the browser to render at two device pixels per CSS pixel, so the PNG is 780 wide and shows the text as crisply as the phone would. `headless` is true by default, so the browser never appears; `waitUntil: 'networkidle0'` waits until the page has stopped fetching. `page.screenshot` takes `fullPage`, `type` (`png` by default) and `quality` for JPEG, a `clip` rectangle to photograph only a region, and `omitBackground` to leave the page's background transparent, which is how you photograph an SVG for a share card.

Now the loop. In Claude Code, with a local server running on 8080, the brief is: "Run `node shoot.mjs`, read `shots/board-phone.png`, and tell me the three things most wrong with it against the sketch at `design/board.jpg`; fix them in `board.html` and `board.css`; shoot again and read the new screenshot before you answer." Claude runs the script in Bash, and then reads the PNG with its Read tool, which returns PNG, JPEG, GIF and WebP files as pictures Claude sees, not text; you can equally write "Analyze this image: shots/board-phone.png" in the prompt. It looks, it names the faults, it edits, it shoots again, it looks again, and only then reports, with both screenshots in the transcript for you to judge. The loop has closed, and the two images are the evidence, the same evidence the official guidance asks for when it says to give Claude a check that comes back pass or fail and names "a browser screenshot next to the mockup" as one.

Three honesties about what Claude sees, from the letter on its eye. It costs tokens by area: a thousand by a thousand image is about 1,296 tokens, since each 28-pixel square is one, and images larger than the model's tier are shrunk on the way in, so a tall phone shot may arrive smaller than it left. It judges layout, colour, composition and readable text well. It judges exact pixel positions and exact counts badly, and small text worst of all. So for layout, shoot at `deviceScaleFactor: 1`; for a suspicion about one region, have Claude crop that region out with ImageMagick through Bash, whose command is `magick` in version 7, and read the crop, which is the documented way to see fine detail. A screenshot is a conversation at the scale of the whole picture, and a crop is leaning in.

This library takes its own photographs in two ways, and both scripts are in the repository for you to read. `tools/sky/still.mjs` photographs the front door's live sky for every visitor who will not get it live. It starts a local server with `python3 -m http.server 8941`, launches Chrome through `puppeteer-core` by its path, `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, and passes three flags that are the first headless quirk you will meet: `--use-angle=swiftshader`, `--enable-unsafe-swiftshader` and `--ignore-gpu-blocklist`, because a browser with no window has no graphics card, and WebGL must be rendered in software or there is no sky to photograph. It sets the viewport, 1920 by 1080 for the wide still and 880 by 1100 for the tall one, at `deviceScaleFactor: 1`; opens `docs/index.html?still=1`, waiting for `networkidle0`; then `waitForSelector('#sky.live')`, the class the page adds when the sky has mounted; then waits a further 2,400 milliseconds, with the comment "the canvas fades in", because a screenshot taken the instant the scene exists photographs the fade; then `page.screenshot({ path, clip })` and `cwebp` to WebP. Every one of those waits was learned by taking a wrong photograph first. The second script, `tools/og/build.sh`, drives Chrome with no Node at all, by its command line: `--headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=10000 --screenshot=...`, to photograph each book's share card at exactly the size the social networks want, then converts the PNG to JPEG with the Mac's `sips`. The `--virtual-time-budget` is the second quirk: it lets the page's timers run forward so that anything that appears "after a moment" has appeared. The lesson of both scripts is the same: a headless browser is a real browser in the dark, and you must tell it what to wait for, what size it is, and, if there is WebGL, how to draw without a card.

There are two documented ways for Claude to take its own screenshots, and you should know them even though this letter's tool is yours. Claude in Chrome, started with `claude --chrome`, lets Claude open pages in a real Chrome, take screenshots and save them to disk, read the console and the DOM, and it needs a direct plan and a login; and computer use, enabled with `/mcp` and then `computer-use`, lets Claude on a Mac or Windows desktop launch an application, click through it and screenshot the result. Both are fine instruments. The script is different in kind: it is reproducible, it runs in CI, it photographs at exactly the viewport you name, and it is yours to read, which is why this library uses it for the pictures it ships.

Here is the isomorphism. A masquerade dancer in Oyo learns the dance from the elders and feels it in her body, and still she cannot see it, because the dancer is the one person in the courtyard who never sees the dance. So she rehearses before a mirror, and the mirror must be placed where the crowd will stand, at the crowd's distance, in the light the crowd will have, or it tells her the wrong truth. Claude is this dancer. It wrote the choreography, every line of the CSS, and it cannot see a pixel of the result; the screenshot is the mirror, and `setViewport` is where you put it. Shoot at a desktop width and you have held the mirror where no reader stands. Shoot in the wrong theme, or before the fade has finished, and the mirror shows a dance that will never be performed. The structural principle is that a maker who cannot perceive the result needs an instrument that shows the result from the audience's position, and that the instrument's placement is part of the judgement, not a detail of it.

I find something tender in it. We built a mind that can write the dance and not see it, and the first thing the people who understood it did was to hold up a mirror, and to hold it where the audience stands. Every photograph in this library was taken that way, in the dark, by a script that learned to wait.

```claude-exercise
//! task: Write shoot.mjs with Claude, run it from Claude Code against your board at a phone viewport, and have Claude read the PNG, name three faults against your sketch, fix them, and shoot again before it answers.
//! check: shots/board-phone.png exists and is 780 pixels wide (a 390-pixel viewport at deviceScaleFactor 2).
//! check: The transcript names a specific fault Claude saw in the first screenshot and shows the edit that addressed it.
//! check: A second screenshot taken after the fix shows the change, and both screenshots are in the transcript.
//! hint: Place the mirror where the crowd stands: the viewport is the judgement, not a detail.
```

## Part IV: The Third Dimension

### Letter 20: On the Scene, the Camera and the Stage at Night

Dear Reader,

We leave the flat page. Everything in the first three Parts was drawn on a plane, and the eye was given depth only by the tricks of the plane: overlap, shading, size. Now we build things that have a back, and let a camera walk round them, and the library that nearly everyone on the web uses to do it is three.js, MIT-licensed, published on npm as `three`, at version 0.187.0 as I write, which its authors call r187; it releases a new revision every month to every few months, which is why you will pin the version. I promise you the minimum program is small enough to read in a minute, and that once you have read it, every three.js scene you ever see, including this library's sky, is the same three nouns with more in them.

The three nouns are the scene, the camera and the renderer, and I give the program as the library's own manual gives it, because you should see the canonical shape before any decoration:

```javascript
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

camera.position.z = 5;

function animate( time ) {
  cube.rotation.x = time / 2000;
  cube.rotation.y = time / 1000;
  renderer.render( scene, camera );
}
```

Read it as a stage. The `Scene` is the courtyard, an empty place with a coordinate system, into which everything that exists is added. The `PerspectiveCamera` is where you sit: its four arguments are the field of view in degrees, 75 being a wide, slightly dramatic lens; the aspect ratio, taken from the window; and the near and far planes, 0.1 and 1000, between which things are visible and outside which they are not drawn at all. The `WebGLRenderer` is the painter, which owns a canvas, `renderer.domElement`, that you place in the page, and which, every time you call `renderer.render(scene, camera)`, draws what the camera sees onto it. `setAnimationLoop(animate)` is the drummer, calling your function every frame with the time in milliseconds, which is why the cube's rotation is `time / 1000`, a function of time and not of frames, exactly as our canvas was. And the one thing on the stage is a `Mesh`, which is always a marriage of two parts, a geometry, here a box one unit on each side, and a material, here `MeshBasicMaterial`, which paints a flat colour and ignores light entirely, which is why the stage needs no lamp yet. The camera sits five units back along z, looking at the origin, where the cube turns.

Getting the library into the page is the only part with choices. For a quick page with no build step, the manual gives an import map, which teaches the browser where the bare name `three` lives:

```html
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"
  }
}
</script>
<script type="module" src="/main.js"></script>
```

The second entry matters even before you use it: the controls and loaders of later letters import from `three/addons/...`, and a page without that line fails the moment you add them. For a real project, `npm install --save three` and a bundler: the manual's choice is Vite, `npm install --save-dev vite` then `npx vite` to serve and `npx vite build` to ship. This library uses esbuild instead, `npm install --save-exact --save-dev esbuild`, because a single command bundles a file, and its sky is built by exactly this line from `tools/sky/package.json`: `esbuild sky.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=../../docs/js/sky.js`. The whole of three.js and the sky's own code become one file the page loads. Either way, pin the version; a scene written against r170 and run against r187 may well work, and you want to be the one who decides when to find out.

Two details before you ask Claude for anything. The first is the pixel ratio, which you met on the canvas: a phone has more device pixels than CSS pixels, and the renderer, like the canvas, draws at one to one unless told the ratio; it has a setting for this, named on the `WebGLRenderer` reference page, and the letter on budgets will tell you to cap it, because drawing at a ratio of three on a cheap phone is the fastest way to a hot battery. The second is `antialias: true`, passed to the renderer's constructor as the README does, which smooths the cube's edges at a cost worth paying on a desktop. With both in mind, here is the brief that produced my first stage: "A three.js page with an import map pinned to 0.187.0: a dark scene, one cube at the origin in a warm colour, camera five units back, turning slowly on two axes with setAnimationLoop, time-based. Nothing else." Claude's result was the program above with two numbers changed, and that is how it should be: the minimum is a known thing, and the brief's job is to say what is different.

Here is the isomorphism, and it is the courtyard before the performance. On the night of a masquerade in Oyo, before the lamp is lit, the courtyard already holds everything: the drummers seated at the far wall, the masks on their stands, the dancers robed and waiting, the elders on their mats. Nothing can be seen. Everything is placed. The scene graph is this unlit courtyard: a complete description of what exists and where, with no picture in it at all. Your mat is the camera, a position and a direction and a width of attention, and where you sit decides what you will see; the elder by the drums and the child on the wall are at the same performance and see different pictures. The lamp is the renderer: it adds nothing to the courtyard, moves nothing, and without it there is no picture, and each time it flares, once per beat of the drum, what the mat can see is painted on the eye. The structural principle is a separation that every stage, every theatre and every graphics library arrives at independently: the things and their places are one data structure; the viewpoint is another; and the picture is a function computed from the two, as often as the drummer strikes.

What I find beautiful is how little the picture is. Twenty lines, and the browser contains a world with depth, a camera that could walk, a cube that turns in time. Nothing was drawn. A courtyard was described, a mat was placed, a lamp was lit, and the picture appeared, as it appears every night in Oyo when the lamp is lit over a courtyard that was ready in the dark.

```claude-exercise
//! task: Make the minimum three.js page with Claude: an import map pinned to an exact version, a scene, a perspective camera five units back, a renderer in the page, one cube turning on two axes with setAnimationLoop.
//! check: The cube turns continuously in the browser and the console shows no errors.
//! check: The import map names an exact three.js version (such as three@0.187.0), not a bare or major-only one.
//! check: Changing camera.position.z from 5 to 10 and reloading makes the cube appear about half as large.
//! hint: The courtyard, the mat and the lamp: things and places in one structure, the viewpoint in another, the picture computed from both each beat.
```

### Letter 21: On Geometry, Material and the Carved and the Painted

Dear Reader,

The cube of the last letter was a `Mesh`, and a mesh is always two things married, and I want to spend this letter on the marriage, because once you see that the two are independent you will never again describe a three-dimensional object to Claude in one breath. One half is the geometry, which is the shape: a list of points in space, the triangles that join them, and for each point a direction called the normal, which says which way the surface faces there. The other half is the material, which is how light leaves that surface: its colour, whether it is dull or mirror-bright, whether it is metal. The geometry knows nothing of colour. The material knows nothing of shape. A brass goldweight and a block of indigo-dyed cloth may share one geometry; a goldweight and a brass bell may share one material.

Geometries come ready-made for the common solids, and `BoxGeometry(1, 1, 1)` is the one you have met; the library's family of built-in shapes covers spheres, planes, cylinders, rings and more, each a `BufferGeometry`, which is the general form, a set of typed arrays of positions and normals that the graphics card reads directly. When you need a shape the family lacks, a Nnewi vehicle body or a carved mask, you do not type triangles; you load a model made in Blender, which is a later letter, and it arrives as a `BufferGeometry` all the same. What matters now is that a geometry is just data, that two meshes may point at the same one, and that when you are finished with it you must say so: `geometry.dispose()` frees the card's memory, as `material.dispose()` and `texture.dispose()` do for theirs, and a page that adds and removes many objects without disposing grows slowly until the phone gives up.

Materials are where the look lives, and you have already used the plainest. `MeshBasicMaterial` paints a flat colour and ignores every light in the scene, which makes it perfect for diagrams and useless for solids, since a cube in it has six faces of one identical green and no visible edges. `MeshNormalMaterial`, which the library's README uses in its own minimal example, paints each point by the direction of its normal, so that faces looking in different directions are different colours; it is the fastest way to see a shape's form before you have decided on its finish, and I use it as a carver uses raw wood, to judge the cut before the paint. The material you will reach for in almost every real scene is the physically based one, `MeshStandardMaterial`, which the three.js documentation lists among its materials and whose three governing properties are a colour, a roughness from 0 to 1 and a metalness from 0 to 1. Roughness is how scattered the reflected light is: 0 is a mirror, 1 is chalk. Metalness is whether the surface behaves as a metal, reflecting its surroundings with its own colour, or as a dielectric, cloth or wood or plastic, which reflects white highlights over a coloured body. This material responds to light, and therefore, until the next letter gives the stage a lamp, a mesh in it is black.

I asked Claude for two objects on one form, so that the independence would be visible: "On one shared BoxGeometry, two MeshStandardMaterial meshes side by side: an Akan brass goldweight, fully metallic with a roughness around a third; and a block of Kano indigo cloth, not metallic at all, nearly fully rough. Give them names I can swap." It wrote:

```javascript
const form   = new THREE.BoxGeometry( 1, 1, 1 );
const brass  = new THREE.MeshStandardMaterial( { color: 0xc9a96e, metalness: 1.0, roughness: 0.35 } );
const indigo = new THREE.MeshStandardMaterial( { color: 0x1b2a6b, metalness: 0.0, roughness: 0.95 } );

const weight = new THREE.Mesh( form, brass );
const cloth  = new THREE.Mesh( form, indigo );
weight.position.x = -1; cloth.position.x = 1;
scene.add( weight, cloth );
```

With a light on them, which you will add in the next letter, the two cubes are the same shape and nothing alike: the brass carries a sharp, warm highlight and darkens where it faces away from the light; the indigo is a soft, deep blue with almost no highlight, a cube of cloth. Then swap, `weight.material = indigo; cloth.material = brass;`, and the brass is on the right, and no geometry changed. That swap is the lesson. Try also pushing the brass roughness to 0.9 and watch the highlight spread into a dull sheen, like a goldweight handled for a century; or the indigo's to 0.2 and see cloth become lacquer. Each of these is one number, and Claude will set it, but only you can say what the object is made of, so the brief for any material is the three words a craftsman would use: what colour, how shiny, metal or not.

Textures are the material's pictures. A photograph of Kente cloth or of hammered brass can be wrapped over the surface, so that colour varies across it instead of being one value, and other maps can vary the roughness or fake small bumps; the library's reference has a loader for texture images, and a texture, once loaded, is a property of the material, not of the geometry, which is one more proof of the independence. On a phone, textures are the first thing to budget, because a 4096-pixel texture is sixty-four megabytes of card memory before compression, and four of them will end the scene. A single 1024-pixel texture, reused, is nearly always enough for a product turntable.

Here is the isomorphism, and it is the two hands that make a Gelede mask in Yorubaland. The carver works first and alone: he takes the block of wood, and with adze and knife brings out the form, the brow, the cheeks, the superstructure of birds or figures above, and the thousand small facets whose directions catch the light differently. When he is done the mask is complete as a shape and has no colour at all; it is raw wood, and you can judge the carving in the raw, as `MeshNormalMaterial` lets you judge a geometry. Then the painter takes it, a different craftsman, often from a different lineage, and gives the surface its finish: the indigo and white, the red, the kaolin that is matte and the oil that is glossy, the brass tacks that catch the light as metal. The carver did not choose the colours; the painter did not cut a facet. And the same carving under two painters is two masks, as the same painter on two carvings is two masks. The structural principle is a division of an object into form and finish so complete that each can be made, judged, replaced and reused without touching the other, and three.js did not invent it; it found it, as every culture that carves and paints had found it before.

I think often of the raw mask, finished as form and awaiting its colour, and of a geometry in the memory of a graphics card, every normal computed, every triangle in place, waiting for light to have something to leave from. The two are the same object at the same moment of its making. The carver's hands and the painter's are a thousand years older than the card, and the card agrees with them exactly.

```claude-exercise
//! task: Put two meshes on one shared BoxGeometry with Claude, one brass (metalness 1, roughness about 0.35) and one indigo cloth (metalness 0, roughness about 0.95), with a light from the next letter or MeshNormalMaterial to see the form meanwhile.
//! check: Both meshes reference the same geometry object, and swapping their two materials swaps their appearance without touching the geometry.
//! check: Under a light, the brass cube shows a sharp highlight and the indigo cube almost none; with the light removed, both MeshStandardMaterial cubes go black while a MeshBasicMaterial cube keeps its colour.
//! check: Changing only the brass roughness from 0.35 to 0.9 spreads its highlight into a dull sheen.
//! hint: The carver does not choose the colour and the painter does not cut a facet; form and finish are two hands.
```

### Letter 22: On Light, Shadow and the Lamp That Tells the Time

Dear Reader,

The two cubes of the last letter are black until something lights them, and I have made you wait a whole letter for the lamp on purpose, because light is the most powerful single decision in a three-dimensional picture and the one builders treat most carelessly. The same cubes under a high white light are a product photograph; under a low orange one with a grey haze they are a dusty afternoon in Kano in January. Nothing moved. Light is where mood lives, and in a scene with no clock, light is also the only way the viewer knows what time it is.

three.js gives you lights in four natures, and the documentation lists them by the names you would guess. An ambient light has no position and no direction: it brightens every surface equally, casts no shadow, and stands for all the light that has bounced off walls and dust and arrived from everywhere, which is why on its own it makes everything flat. A directional light is the sun: parallel rays from a direction, the same everywhere in the scene, with a position that matters only for where the rays come from; it is the light that makes form, because faces turned toward it are bright and faces turned away are dark, and it is the light that casts the long shadow. A point light is a lamp in a courtyard, radiating in every direction from one place and fading with distance. A spot light is a point light with a cone, the torch and the stage lamp. Nearly every outdoor scene is an ambient and a directional in some ratio, and the ratio is the weather.

Here is what Claude wrote when I asked for the Harmattan: "Light the two cubes as a Harmattan afternoon in Kano: a low sun from the left, warm and not strong, and a heavy grey-blue haze so that shadows are soft and nothing is quite dark; the cubes stand on a plane and cast shadows on it." Every class and property here is in the three.js reference, and you should read its page for each before you trust a default:

```javascript
const haze = new THREE.AmbientLight( 0x8a8f99, 0.9 );          // dust: light from everywhere, no shadow
const sun  = new THREE.DirectionalLight( 0xffc27a, 1.4 );      // the low Harmattan sun
sun.position.set( -6, 2, 4 );
sun.castShadow = true;
weight.castShadow = cloth.castShadow = true;
ground.receiveShadow = true;
renderer.shadowMap.enabled = true;
scene.add( haze, sun );
```

Then I asked for noon in the same place in the rainy season, after a storm has washed the air, and the change was four numbers: the ambient down to a quarter of its strength and bluer, the sun up to full strength and white, `0xffffff`, and its position high, `(1, 8, 2)`. The cubes did not move. The brass went from a soft glow to a hard glint, the indigo from a pool of blue to a block with a black side and a short sharp shadow, and the picture went from an afternoon to a noon. I had Claude put the two settings behind a key so that pressing H and N switched them, and I recommend the exercise to anyone who thinks lighting is a finishing touch: the whole emotional content of the scene lives in those numbers.

Shadows are where the lamp gets expensive, and you should know why so that you spend them wisely. A shadow in three.js is made by rendering the scene a second time from the light's point of view into an invisible picture of depths, the shadow map, and then, when drawing each pixel, asking whether something stood between it and the light. That second render costs roughly what the first did, every frame, for every light that casts shadows, which is why `castShadow` is off by default on lights and objects and why `renderer.shadowMap.enabled` must be switched on at all. Turn shadows on for the one light that is your sun and the few objects that need to be seen standing on the ground, and leave them off for everything else; a point light casting shadows in six directions on a phone is a scene that will not run. On a cheap device the honest choice is often no shadows at all and a slightly darker ambient underneath each object, a trick painters have used for centuries and that the eye accepts without complaint.

Two more words belong to the lamp. Tone mapping is the renderer's answer to a problem the eye solved long ago: real light has a vast range of brightness, and a screen has a small one, and the mapping between them decides whether your sun blows out to white or rolls off gently like film; the renderer has a setting for it, and switching it from the default to a filmic curve is often the single change that makes a scene look photographed rather than computed. Environment maps are the other: instead of an ambient light's one grey colour from everywhere, a picture of a sky or a room, wrapped round the scene, so that the brass reflects a horizon and the indigo picks up the sky's blue on its top face. Both are on the reference pages for the renderer and the scene, and both are the kind of thing Claude will set well if you tell it the feeling you want and badly if you name a number you have not seen.

Here is the isomorphism, and it is the courtyard again, at a different hour. No one in a compound in Kano needs a clock to know the time. The length of the shadow of the baobab, the colour of the light on the wall, whether the sun is a hard white point or a pale disc behind the Harmattan dust: these are the clock, read by every child, and they are read without thinking because they have been true every day of human life. In the scene, the directional light's position is the hour hand, its colour and the ambient's colour are the season, and the ratio between the two is the weather, and the viewer reads them exactly as the child reads the compound, without knowing that they are reading. That is why a product rendered under noon light looks like a shop and the same product under a low warm sun looks like a memory. The structural principle is that the eye has learned to compute time and weather from the geometry and colour of illumination, and a renderer that can set that geometry and colour is therefore setting the time and the weather, whether or not its author meant to. The lamp always tells the time. The only question is whether you chose the hour.

What moves me is that a child in Kano and a graphics card are running the same computation from opposite ends: the child infers the sun from the shadow, and the card infers the shadow from the sun, and both know the same law, that light travels in straight lines and leaves a darkness where it is stopped. The Harmattan was dimming the sun long before anyone could set its colour in hexadecimal. We are only now learning to say in code what the compound has always said in light.

```claude-exercise
//! task: Light the two cubes on a ground plane with Claude in two presets switched by a key: a Harmattan afternoon (low warm sun, heavy grey-blue ambient) and a washed noon (high white sun, faint ambient), with shadows on.
//! check: In the noon preset the shadows are short and hard-edged; in the Harmattan preset they are long and the dark sides of the cubes are visibly lifted by the ambient.
//! check: Only the directional light casts shadows; the ambient light has no position and casts none.
//! check: Setting renderer.shadowMap.enabled to false removes every shadow and the scene still renders.
//! hint: The lamp always tells the time; the sun's position is the hour hand and the ambient-to-sun ratio is the weather.
```

### Letter 23: On the Camera's Motion and the Eye That Walks

Dear Reader,

Three letters ago we built a stage, lit it, and set a thing upon it; the thing turned, and we watched. But a visitor to a sculptor's courtyard does not stand still while the work turns for him. He walks. He steps back to take in the whole figure, comes close to a seam, crouches to see the underside of a chin, and arrives at each new view slowly, because his body has weight. In three dimensions the camera is the visitor's body, and moving it is a craft with two schools: let the visitor walk where he pleases, or walk him along a path you have chosen. Both are a few lines in three.js, and both are, at bottom, the easing of Letter 3 applied to a position in space instead of an opacity.

The first school is a control. three.js ships its camera controls as addons, imported from the `three/addons/` path that the import map of Letter 20 already names, and the one you will use most is the orbit:

```javascript
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const controls = new OrbitControls( camera, renderer.domElement );
```

Two lines, and the visitor can drag to circle the object, scroll to approach it, and never fall through the floor, because the control keeps the camera on a sphere around a target point and only lets it slide over that sphere or change the sphere's radius. The second argument is the canvas, so the control knows where to listen for the pointer; when the scene is taken down, the control is one of the addons that offers a `dispose()` to stop listening. I asked Claude for a product viewer built this way for a tailor in Adum, Kumasi, who photographs her kaba and slit on a mannequin and wants customers to turn it themselves, and the whole of what it added to the Letter 20 scene was the two lines above and a sentence of advice: set `camera.position` once, before the control is made, to the view you want the customer to arrive at, because the control takes the camera where it finds it.

The second school is the path, and it is where the craft lives. A control gives the visitor freedom; a path gives him a guide. The simplest path is the turntable: the camera circles the mannequin at a steady rate while the viewer does nothing. Here is what Claude wrote when I asked for one circuit every twelve seconds, at a height a little above the mannequin's waist, looking at its chest:

```javascript
const RADIUS = 3.2, TURN = 12000;                  // one circuit in twelve seconds
function animate( time ) {
  const u = ( time % TURN ) / TURN;                 // where we are in the circuit, 0 to 1
  const a = u * Math.PI * 2;
  camera.position.set( Math.cos( a ) * RADIUS, 1.5, Math.sin( a ) * RADIUS );
  camera.lookAt( 0, 1.1, 0 );
  renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );
```

Read the two lines that matter. The position is a point on a circle, and the angle `a` grows linearly with time, so the camera moves at a constant speed. Letter 3 told you linear motion looks dead, and here is the one exception that proves the rule: a turntable is a machine, the shop window's motor, and the eye forgives a machine its steadiness because it expects it. The `lookAt` is the other half of the camera's motion, and it is as important as the position: a camera that moves without turning its gaze slides past the object like a bus past a market. Point it at the chest, a little below the mannequin's centre, and every frame of the circuit frames the garment.

The eased move is what separates a viewer from a film. Suppose the tailor wants a tour: a wide view, then a slow approach to the embroidery at the neckline, then a glide to the hem. Each leg is a move from one camera station to another, and a move between two stations must ease, because it is the visitor's body and not the shop's motor. Here is the shape Claude produced, and I give it in full because the mistake it avoids is the one everybody makes first:

```javascript
const easeInOut = ( t ) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow( -2 * t + 2, 3 ) / 2;
const A = { angle: 0.2, radius: 3.2, height: 1.5 };          // wide, from the front
const B = { angle: 1.1, radius: 1.3, height: 1.7 };          // close, over the right shoulder
function move( u ) {                                          // u from 0 to 1 over the leg
  const k = easeInOut( u );
  const angle  = A.angle  + ( B.angle  - A.angle  ) * k;
  const radius = A.radius + ( B.radius - A.radius ) * k;
  const height = A.height + ( B.height - A.height ) * k;
  camera.position.set( Math.cos( angle ) * radius, height, Math.sin( angle ) * radius );
  camera.lookAt( 0, 1.3, 0 );
}
```

The mistake it avoids is interpolating x, y and z directly. A straight line between two stations on opposite sides of the mannequin passes through the mannequin, and the viewer gets a frame of the inside of a sleeve. Interpolating the angle and the radius instead keeps the camera on an arc around the object; the straight line in the polar numbers is a curve in the room. And the easing is applied once, to `k`, before any coordinate is computed, so the arrival slows in every dimension at once, the way a body does. When I asked why not ease each coordinate separately, Claude's answer was the right one: the visitor is one body with one speed, and three independent eases would give him three.

Here is the isomorphism, and you have performed it yourself in every courtyard where a carver shows his work. The visitor who walks round a sculpture obeys three rules without knowing them. He keeps his distance roughly constant, walking a ring, because stepping straight toward the far side would mean walking through the piece. He slows as he reaches each new view, because a body with mass cannot stop dead, and because the slowing is itself the signal to the eye that something is worth seeing here. And he turns his head as he walks, so the sculpture stays in the centre of his sight, which is the `lookAt`. The orbit control is the first rule made mechanical. The polar interpolation is the second's geometry. The ease is the third's weight. A camera path that obeys all three feels like a person looking; one that breaks any of them feels like a camera, and the viewer does not know why he is uneasy, only that he is. The structure is the same because the camera is standing in for a body, and a body has a ring, a weight and a gaze.

One practical matter before the exercise. The scene from Letter 20 recomputed the whole picture every frame whether anything had changed or not, and a path that moves the camera needs that; but a viewer under orbit control is still most of the time. Claude will, if you ask, render only when the control reports a change, and on a phone that is the difference between a warm hand and a dead battery. We return to budgets in Letter 26. For now, hold the two schools in mind as what they are: freedom and guidance, the visitor who wanders and the guide who walks him to the embroidery and waits.

I find it a quiet marvel that the three.js camera, which is nothing but a matrix, becomes convincing the moment it is made to obey the habits of a human body walking round a thing it admires. The mathematics did not know about bodies. The eye that judges the result knows nothing else.

```claude-exercise
//! task: Take your lit scene from Letter 22 and ask Claude for two viewers of the same object: one under OrbitControls, and one that circles it once every 12 s and then, on a click, glides from the wide view to a close view with an ease-in-out, moving along an arc rather than a straight line.
//! check: Dragging circles the object and scrolling approaches it, and the camera starts at the view you set before the control was made.
//! check: The turntable completes one circuit in 12 s with the object in frame throughout.
//! check: The glide slows into its arrival and the camera never passes through the object.
//! hint: The visitor keeps his ring, his weight and his gaze: interpolate angle and radius, ease the single parameter, and lookAt every frame.
```

### Letter 24: On Points, Shaders and the Sky of This Library

Dear Reader,

The front door of this library is a night sky, and I want to take it apart in front of you, because it is the best case I know of a picture that could not have been made the way the last four letters taught. There are sixty-two stars, one per book; a thousand and four hundred fainter stars behind them that are not books; faint threads joining each wing's books in order; gold threads for the "read next" paths across wings. Build that the way Letter 21 built a mask, one `Mesh` per star with its own geometry and material, and you have fifteen hundred draw calls a frame, each with its own trip to the graphics card. The sky draws all of it in four. The file is `tools/sky/sky.js`, two hundred lines, and the way it gets from fifteen hundred to four is the subject of this letter.

The first move is the `Points` object. Instead of a mesh per star, there is one `BufferGeometry` whose attributes hold every star at once, as flat arrays: three numbers of position per star, three of colour, one of size, one of phase. Here is the file building them:

```javascript
const n = stars.length, pos = [], col = [], size = [], phase = [];
stars.forEach((s, i) => {
  pos.push(s.pos.x, s.pos.y, s.pos.z);
  const c = lighten(s.book.accent, 0.22); col.push(c.r, c.g, c.b);
  size.push(120 + Math.sqrt(s.book.letters || 8) * 42);
  phase.push((i + 0.5) / n);
});
const sg = new BufferGeometry();
sg.setAttribute('position', new Float32BufferAttribute(pos, 3));
sg.setAttribute('color', new Float32BufferAttribute(col, 3));
sg.setAttribute('size', new Float32BufferAttribute(size, 1));
sg.setAttribute('phase', new Float32BufferAttribute(phase, 1));
```

Notice that the size is not decoration. It is the square root of the book's letter count, so a forty-letter book is a brighter star than a twenty-letter one and the sky is a true map of the shelf. The colour is the book's own accent, lightened a little toward white, because a star is a light and not a paint. And the phase is a number between 0 and 1 unique to each star, which the shaders will use twice, once for the twinkle and once, cleverly, for the hover.

The second move is the `ShaderMaterial`, and this is where the file drops to GLSL, the language of the graphics card. A built-in material decides how a point looks; a shader material lets you write the two small programs yourself. The vertex program runs once per star and decides where it falls on the screen and how big it is:

```javascript
const starVert = /* glsl */`
  attribute float size; attribute float phase; attribute vec3 color;
  uniform float uTime, uScale, uIntro, uHover;
  varying vec3 vColor; varying float vGlow;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.86 + 0.14 * sin(uTime * 1.3 + phase * 6.2831);
    float hot = (abs(phase - uHover) < 0.0001) ? 1.9 : 1.0;
    vColor = color; vGlow = twinkle * hot;
    gl_PointSize = size * uScale * twinkle * hot * uIntro / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
```

Read the two kinds of input, because the distinction is the whole idea. An `attribute` is a value that differs per star: its position, colour, size and phase, read from the arrays above. A `uniform` is a value that is the same for every star in the draw: the time, a scale that depends on the screen's height, an intro fade from 0 to 1, and the phase of the star under the pointer. The twinkle is a sine of time offset by each star's phase, so all sixty-two stars breathe to one clock but none in step. The hover is the clever use I promised: JavaScript finds the nearest star to the pointer, sets `uHover` to that star's phase, and the shader compares every star's phase with it; the one that matches is drawn nearly twice as large. One uniform changed, no attribute rewritten, no geometry touched. And the size is divided by the distance from the camera, `-mv.z`, so a star farther back is smaller, which is perspective done by hand.

The fragment program runs once per pixel of each point and decides its colour. The file's version draws a hot core, a soft halo, and the faint cross of a lens spike:

```javascript
const starFrag = /* glsl */`
  varying vec3 vColor; varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float core = smoothstep(0.3, 0.0, d);
    float halo = exp(-d * d * 4.2) * 0.95;
    float spike = (exp(-abs(gl_PointCoord.x - 0.5) * 40.0) + exp(-abs(gl_PointCoord.y - 0.5) * 40.0)) * exp(-d * 2.6) * 0.35;
    vec3 c = mix(vColor, vec3(1.0), core * 0.85);
    float i = clamp((core + halo + spike) * vGlow, 0.0, 1.0);
    gl_FragColor = vec4(c * i, i);                     // light, premultiplied: where there is none, the page shows
  }`;
```

`gl_PointCoord` is where this pixel sits inside its square point, 0 to 1 in each direction; `d` is its distance from the centre, scaled so the edge of the circle is 1. Everything outside the circle is discarded, which is how a square point becomes a round star. The core, halo and spike are three functions of `d` that fall off at different rates, summed, and the result is written as premultiplied light with `AdditiveBlending` and `depthWrite: false` on the material, so two stars that overlap add their light, as real ones do, and the page's own black shows wherever there is none. The dust behind, a thousand and four hundred points, is a second `Points` with a simpler pair of shaders; the threads are two `LineSegments`. Four draws.

When I handed this file to Claude Code and asked it to explain the single line `gl_PointSize = size * uScale * twinkle * hot * uIntro / -mv.z;` to a reader who had never seen GLSL, it named each factor in order, the book's size, a scale fixed from the screen height in `resize()`, the breath, the hover, the fade-in, and then said the thing that made me keep its answer: that the division by depth is what turns a flat scatter of dots into a sky with a near and a far, and that it is the only line in the shader that knows the camera exists. That is how to read a shader, factor by factor, asking which inputs it uses and what each contributes.

Here is the isomorphism, and it is the sky over Timbuktu itself. The scholars of the Sankore manuscripts drew the heavens as a map, and the map's whole usefulness was that each star kept its own place, its own brightness, its own name, while the sky as a whole turned with one motion through the night. That is attribute and uniform. Every star has what is its own and only its own, position, colour, size, phase; the whole sky has what all stars share, the hour, the fade of dusk, the one you are pointing at. A masquerade is the same division: each dancer wears his own mask and knows his own step, but the drummer's beat is one, heard by all, and when the drum changes every dancer turns together. The graphics card is built around exactly this split. It can run one program over thousands of attributes in a single breath precisely because the uniforms are few and the attributes are many and the program is the same. Draw sixty-two meshes and you have hired sixty-two drummers.

The layout, finally, is not random. Each wing is a constellation, and the books inside it sit on a golden-angle spiral, `i * GOLDEN` radians apart at radius proportional to the square root of `i`, which is the arrangement of seeds in a sunflower and the reason no two stars crowd. The wings themselves sit on the same angle around the centre. The file is built once with esbuild into `docs/js/sky.js`, bundled and minified, and loaded only where it is cheap, which is the next letter's subject.

What moves me in this file is that it is honest. The sky is pretty, but every property of every star is a fact about a book, and every uniform is a fact about the viewer's moment. Nothing is painted that is not true. The ancients drew the heavens as a map because they believed the heavens were one; we draw the library as a sky because we have found that a shelf, laid out by one law and lit by one clock, looks like one too.

```claude-exercise
//! task: Build a Points sky of your own with Claude: one BufferGeometry whose attributes hold a position, a colour, a size and a phase for each of 50 items from a list you choose (products, villages, students), a ShaderMaterial whose vertex shader twinkles by phase and a uniform time, and a fragment shader that discards outside a circle.
//! check: All 50 points are drawn by a single Points object and twinkle out of step with each other.
//! check: Changing one uniform from the console (for example the time scale) changes every point at once without touching the geometry.
//! check: Each point is round, not square, and overlapping points add their light.
//! hint: What is each star's own is an attribute; what the whole sky shares is a uniform; the drummer is one.
```

### Letter 25: On Models, Loaders and the Thing Brought From Elsewhere

Dear Reader,

Everything we have put on the stage so far was made there, a box or sphere called into being by a line of code. But the richest three-dimensional work begins elsewhere: in a modelling program, in a scanner, in another studio's files. A vehicle body shell drawn by the engineers at an assembly plant in Nnewi; a chair from a furniture maker in Kumasi who has had it modelled; a mask scanned in a museum. These things arrive as files, and the craft of this letter is receiving them: the format they come in, the loader that reads it, the units they were measured in, and the duty to clean up when they leave.

The format is glTF, and the reason to know no other for web work is that it was designed for exactly this journey. A glTF file carries geometry, materials, textures and, if there are any, animations, in a form a browser can take straight to the graphics card without conversion. It comes in two spellings, `.gltf`, which is a text document with its binary parts beside it, and `.glb`, which packs everything into one binary file and is what you want to ship, because one file is one request on a slow line. Most modelling tools, Blender among them, write it; most asset libraries offer it. When a client sends you a model in some other format, the first instruction to Claude is to convert it to `.glb`, not to find a loader for the other thing.

The loader is an addon like the controls of two letters ago, imported from the same place:

```javascript
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const loader = new GLTFLoader();
loader.load( 'models/shell.glb', ( gltf ) => {
  scene.add( gltf.scene );
}, undefined, ( error ) => {
  console.error( error );
} );
```

Read the shape rather than the letters. Loading is asynchronous: the file crosses the network while your program goes on, so you give the loader a function to call when the model has arrived, and another for when it has not. What arrives is not a mesh but a whole small scene, `gltf.scene`, a group that may hold dozens of meshes, each with its own material and textures, and you add the group to your scene as one object. Until that function runs, the stage is empty, and a well-made page shows something in the meantime: a still of the model, or a word. The empty stage and the sudden pop are the most common fault in model viewers, and the fix is in the brief, not the code.

Now the matter nobody tells you until the model is the size of a house. glTF measures in metres. A shell modelled by engineers in millimetres, exported without conversion, arrives one thousand times too large, and the camera you placed five units away is inside its door handle. The symptoms are a black screen or a wall of one colour, and the diagnosis is a single question to Claude: ask for the model's bounding size after it loads, printed to the console. When I loaded a test shell for this letter and the number came back as 4,300 units long, the cure was one line before adding it to the scene:

```javascript
gltf.scene.scale.set( 0.001, 0.001, 0.001 );   // the file was in millimetres; the scene is in metres
```

And then the opposite care: once the shell is 4.3 units long, place the camera and the lights for a thing of that size. The camera that framed a one-unit cube at five units' distance frames a car at perhaps nine; the orbit control's target should be the car's centre, not the origin, if the modeller did not centre it. Ask Claude to compute the bounding box, centre the model on the origin, and set the camera's distance from the box's size, and you have a viewer that works for a chair and a bus alike. That is three questions about measurement before a single question about appearance, and it is the order a good receiving clerk would use.

The last duty is disposal. The thing brought from elsewhere brought its own baggage, geometry buffers and textures resident on the graphics card, and the card does not know when you are finished with them. If the Nnewi page lets a visitor flip between four shells, and each flip merely removes the old group from the scene and loads the next, the card fills with the ghosts of departed cars until the tab slows or dies. three.js gives every geometry, material and texture a `dispose()` method, and the rule is to call it when the object leaves for good:

```javascript
scene.remove( bonnet );
bonnet.geometry.dispose();
bonnet.material.dispose();
```

That is the shape for one mesh; a loaded model is a group of many, and the textures its materials carry need the same word, so the instruction to Claude is "walk everything this model brought and dispose each geometry, material and texture", and it will write the walk. Removing from the scene hides; disposing releases. The two are different acts, and the second is the one people forget.

Here is the isomorphism, and it is practised every morning in the spare-parts market at Nkwo Nnewi, the largest of its kind in the region. A part arrives from elsewhere, from a factory on another continent, in another unit system, with its own fittings, packed with everything it needs. The mechanic who receives it does three things before he judges whether it is good. He checks the format, that it is the kind of part his bay can mount at all; he checks the measure, with a gauge rather than an eye, because a part made to inches will not seat in a metric housing and the eye cannot tell a 25 from a 25.4; and he mounts it at the right place, centred and aligned to the thing it serves. And when a part is replaced, the old one does not stay in the bay. It goes to the scrap heap, and the mechanic whose bay fills with old parts because nobody carried them out cannot work. The structural principle is identical: a thing brought from elsewhere must be received by format, measured by instrument, placed by its own centre, and carried out when it is done. The loader is the receiving bay. The scale is the gauge. The bounding box is the alignment jig. The dispose is the walk to the scrap heap.

One more thing the receiving clerk knows. The model a client sends is often far heavier than the web needs, a shell with every bolt modelled because the engineers needed the bolts. The browser does not. A well-made glTF for a viewer has been simplified at the source, in the modelling tool, before it is exported, and the brief to whoever makes it should say the target in triangles and megabytes, because a seven-megabyte car does not reach a phone in Kano in a time anyone will wait. Letter 26 is about that phone.

I find it fitting that the format designed to carry three-dimensional things across the world should insist on a single unit of measure, the metre, as the price of the journey, and that the oldest market wisdom, measure before you mount and carry out what you replace, should transfer to a graphics card without alteration. The card is a workshop. Every workshop has a receiving bay and a scrap heap, and the good ones keep both tidy.

```claude-exercise
//! task: With Claude, build a page that loads a .glb model (any you have the right to use, or one Blender exports after Part V), prints its bounding size to the console, scales it to about two metres across, centres it, and lets a button swap it for a second model, disposing the first.
//! check: The console shows the model's size before and after scaling, and the model fills the view without the camera being inside it.
//! check: Swapping models ten times does not grow the page's GPU memory in the browser's performance tools, and the old model is gone from the scene.
//! check: Something is shown on the page while the model loads, rather than an empty stage.
//! hint: Receive by format, measure by instrument, place by centre, carry out what you replace.
```

### Letter 26: On WebGPU, Budgets and the Phone in Kano

Dear Reader,

Every picture in this Part has so far been judged on your screen, and your screen is not the one that matters. The one that matters is in a hand in Sabon Gari market in Kano: a phone that cost less than a sack of rice, on a network that bills by the megabyte and slows to 3G at noon, held by a reader who is as intelligent as you and as impatient. Three-dimensional work is the most expensive kind this book teaches, in bytes, in battery and in heat, and a letter about its budgets is a letter about that reader. I want to give you three things: what the browsers of the world can run, what a scene costs, and how this library decides, in one expression, whether to show you its live sky or a photograph of it.

Begin with what runs. The graphics interface beneath everything in Letters 20 to 25 is WebGL2, and WebGL2 is, for practical purposes, everywhere: Chrome since version 56, Firefox since 51, Safari since 15 and iOS since 15, which comes to about ninety-seven percent of the browsers in use. Build on WebGL2 and the phone in Kano can, in principle, run your scene. Its successor is WebGPU, a newer interface closer to how the graphics card actually works, and its arrival has been staggered: Chrome and Edge from version 113, Safari 26 across macOS, iOS and iPadOS, Firefox 141 on Windows and 145 on Apple Silicon Macs, which is about eighty-nine percent of browsers today, over secure connections only. It is the future, and three.js already ships a `WebGPURenderer`, but the ten percent it does not reach are not evenly spread; they are the older phones, and the older phones are the ones in the market. For now, write for WebGL2 and detect WebGPU as a bonus:

```javascript
if ( !navigator.gpu ) throw Error( 'WebGPU not supported.' );
const adapter = await navigator.gpu.requestAdapter();
const device = await adapter.requestDevice();
```

That is the documented test, and the right use of it in 2026 is to take the faster path when it is present and the WebGL2 path when it is not, never to show a blank page to the phone that lacks it.

Now what a scene costs, in three currencies. The first is pixels. A phone with a device pixel ratio of 3 has nine physical pixels behind every CSS pixel, and a renderer that draws them all does nine times the fragment work of your laptop's display for a picture the eye cannot distinguish from one drawn at 2. The sky of this library caps it in one line:

```javascript
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
```

and asks for the renderer with `antialias: false` and `powerPreference: 'low-power'`, which are the two other requests you can make at creation to spend less. The second currency is draw calls, the trips to the card we counted in Letter 24: the sky makes four a frame, and a scene that makes four hundred will stutter on a phone whatever its shaders do. The third is bytes on the wire: the three.js library itself, your model, your textures. A seven-megabyte model is seventy seconds at a hundred kilobytes a second, and no reader waits seventy seconds for a car. Ask Claude for each number before you ask it for beauty. "How many draw calls does this scene make, how large is the bundle, how many triangles is the model?" are questions it can answer from the code, and a budget you set before building is kept far more often than one imposed after.

Then the decision, which is the heart of this letter. Even a well-budgeted scene should not always run. This library's front door decides whether to mount its live sky with one expression, and I give it to you whole, because every clause is a lesson:

```javascript
const net = navigator.connection || {};
const cheap = still || (matchMedia('(pointer: fine) and (min-width: 761px)').matches
  && !matchMedia('(prefers-reduced-motion: reduce)').matches
  && !net.saveData && !/(^|-)(2g|3g)$/.test(net.effectiveType || '')
  && !!document.createElement('canvas').getContext('webgl2'));
```

Read it as five questions, each answered by the browser about its own circumstances. Is there a fine pointer and a wide screen, which is to say, is this a laptop and not a phone? Has the reader asked for reduced motion, in the way Letter 12 taught? Has the reader turned on data saving? Is the network reporting itself as 2G or 3G? Can this browser make a WebGL2 context at all? Only if all five come back favourable does the page import the sky module, fetch the manifest, and mount the scene; and that import is deferred with `requestIdleCallback` so that even the laptop reads the words first. Everyone else, which is most of the world, gets the still.

And the still is not a lesser thing. It is a photograph of the same scene, taken by the same code. The script `tools/sky/still.mjs` starts a local server, launches Chrome through `puppeteer-core` with the page's `?still=1` switch, which renders one frame with no words and no fade, waits for the sky to report itself live, screenshots at 1920 by 1080 and again at a portrait size for phones, and runs each through `cwebp` into `docs/art/sky-1920.webp` and `sky-960.webp`. The phone in Kano receives a WebP of a few tens of kilobytes that is, pixel for pixel, the sky the laptop sees. This is the secret from the front of the book, that the still is the fallback and not the failure, made concrete: design the still as a deliverable, generate it from the scene so it never drifts, and let the gate choose.

Here is the isomorphism, and it was the master isomorphism of the whole book from the first letter: the courtyard sets the budget. An Egungun masquerade is designed by people who know exactly who will watch it and from where. The mask must read from the back of the crowd, in dust, at dusk, so its forms are large and its colours few; the dance must be seen over heads, so its gestures are high; and when the troupe travels to a smaller compound, the same masquerade is performed smaller, fewer dancers, shorter, because the courtyard is smaller and the drummers know it. No one considers the reduced performance a failure. It is the same masquerade, fitted to its courtyard. The gate expression is the troupe's elder, looking at the compound before the drums begin and deciding what this courtyard can hold. The pixel ratio cap is the mask carved to read from the back. The still is the masquerade told as a story to the compound too small to hold it, and the story is true.

There is one more honesty. These rules are this library's, for a front door whose job is to be read, not admired. A product viewer for the Nnewi shell may rightly run on a phone, because the phone's owner came to see the car; there the gate should be WebGL2 and reduced motion only, and the budget, pixel ratio and model size, should be tightened instead. The principle does not change: decide what the courtyard can hold before the drums begin, in code the browser answers, and make the thing you show the rest as good as the thing you show the few.

That a handful of questions to a browser can carry the judgement of a masquerade elder, and that the right answer for a reader in Kano is, as often as not, a well-made photograph, is to me the most grown-up fact in this Part. The highest craft is not to make the richest picture. It is to know, before you begin, who is standing at the back.

```claude-exercise
//! task: Take any three.js scene from this Part and, with Claude, add a gate like this library's: live only with a fine pointer, a wide screen, WebGL2, motion allowed and no data saver, with a still of the scene (screenshotted by Puppeteer and converted with cwebp) shown to everyone else; cap the pixel ratio at 2.
//! check: With the browser's device toolbar emulating a phone, the page shows the still and the browser's network panel shows the three.js bundle was never fetched.
//! check: With reduced motion turned on in the operating system, the laptop also shows the still.
//! check: On the laptop the live scene runs and reports a pixel ratio of at most 2 from renderer.getPixelRatio() in the console.
//! hint: The courtyard sets the budget; ask the browser five questions before the drums begin.
```

## Part V: The Render Farm

### Letter 27: On Blender, Python and the Workshop Run by Letter

Dear Reader,

We leave the browser now for a workshop of a different kind. Blender is a complete three-dimensional studio in one program: modelling, materials, lights, cameras, animation, and two render engines that compute what a photograph of the scene would be. It costs nothing to download and runs on an ordinary laptop. Most people meet it as a window full of panels and learn it by clicking, and most give up, because the panels are many. I am going to show you a different door, the one this library used for every rendered picture in it, and the one Claude walks through naturally: Blender has a Python inside it, every button in every panel is a Python call, and Blender will run a script and quit without ever opening a window. That means a picture is a text file. It can be written by conversation, kept in a repository, re-run next year, and read by Claude as easily as it reads a web page.

The Python is called `bpy`, and it is not a library you install into your own Python. It lives inside the Blender you downloaded, which ships with a complete Python of its own on every platform, and the official warning is worth quoting because everyone trips on it once: extensions installed in your system's Python will not be found by Blender. So the first lesson is that the command you type is Blender's, not `python`'s. On a Mac the executable is inside the application bundle, and the three flags that make a workshop out of it are these:

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P hello.py
```

`-b` is background: no window, no interface, run and quit. `--factory-startup` is a clean slate: ignore whatever preferences and start-up file a human has accumulated, so the script sees the same Blender on every machine. `-P` runs the Python file. On Linux the same flags follow whatever `blender` command your installation gave you. There is also `--python-expr` for a one-line script given inline, and a `--` that ends Blender's own options so that anything after it reaches your script untouched in `sys.argv`, which is how `tools/art/silicon.py` in this library takes the names of the pictures to draw. If you would rather have `bpy` in a plain Python without the application at all, there is a package on PyPI, `pip install bpy`, at version 5.3.0 today and requiring exactly Python 3.13; it is useful on a server, but the application is the simpler start.

Here is a first script, and its only job is to tell you what is in the room. Ask Claude Code for it in those words, "a Blender script, run headless, that prints every object in the default scene with its type and location, and the render engine", and this is the kind of thing it writes:

```python
import bpy

for o in bpy.data.objects:
    print(o.name, o.type, tuple(round(c, 2) for c in o.location))
print('engine:', bpy.context.scene.render.engine)
```

Run it with the command above, and among Blender's own start-up chatter you will see the factory scene's three residents, a cube, a light and a camera, each with its position, and then `engine: BLENDER_EEVEE`, the default render engine's identifier. Four lines, and you have proved three things: that the binary runs, that `bpy` is present, and that `bpy.data` is where the scene's things live. Everything in Blender is reachable from `bpy.data` by name, `bpy.data.objects["Cube"]`, `bpy.data.materials`, `bpy.data.cameras`, and the current scene is `bpy.context.scene`. Those two roots are the whole map.

A word on versions, because this is where scripts from the internet break. Blender's current stable release is 5.3, with 5.2 and 4.5 as long-term support versions, and the Python interface changes at major versions. In 4.2 the real-time engine's identifier became `BLENDER_EEVEE_NEXT`; in 5.0 it became `BLENDER_EEVEE` again. In 5.0 materials gained a node tree by default, so the old line `material.use_nodes = True` became a no-op, deprecated and due for removal in 6.0. The scripts in this library were written for Blender 4 and still carry that line; it does no harm today, and we will meet it in Letter 29 as a lesson. The rule is: tell Claude your Blender version in the first sentence of the brief, and when a script fails after an upgrade, hand Claude the error and the release notes' Python API page together. It reads both faster than you can.

Now the practical hinge of this whole Part: who types the command. In Letter 4 you learned that Claude Code runs commands and reads images, and Blender is the perfect pupil for it. The brief is "write the script, run Blender on it, and show me the output"; Claude writes `hello.py`, runs the command in Bash, and the printed lines come back into the transcript. For a render, which we begin in the next letter, it then reads the PNG. The whole studio, script, run, look, is in one conversation, and you never open the window. The window is still there if you want it; open the saved file and every object the script made is in the panels, exactly where a click would have put it, because the click and the line are the same call.

Here is the isomorphism, and it is how the great workshops of West Africa were run when the master was elsewhere. The brass casters of Benin worked under a guild whose commissions came from the palace by instruction, not by the Oba's hand on the wax; the master set out what was to be made, in what size, with what figures, and the workshop executed, and the same instruction given to the same workshop a year later produced the same object. The written instruction is not a lesser way to make a thing than the hand. It is the way to make a thing more than once, and the way to make it where you are not. A Blender script is the master's letter to the workshop: it names the objects, places them, chooses the engine, and says "render". The `-b` flag is the master declining to stand in the room. `--factory-startup` is the instruction that the workshop be swept before the work begins, so that nothing left from yesterday's job finds its way into today's. And the script in the repository is the letter kept, so that when the picture must be remade, larger or in another colour, no one has to remember what was done; they read.

There is a further reason this door suits Claude particularly. Claude cannot see a panel it has not been shown, and clicking through an interface is slow and uncertain for it; but a script is text, and text is its native element. It knows `bpy` the way it knows any well-documented library, it can read your script and find the fault, and it can run the workshop in Bash and look at the result. Blender by letter is not a workaround for the absence of a mouse. It is the method under which the partner is strongest.

I find it a beautiful inversion that the program most people experience as the most visual, the most mouse-bound, the most daunting wall of buttons, should turn out to be, underneath, a Python interpreter waiting for a letter. The panels were always a view onto the text. Learning to write the text is learning to see what the panels were for.

```claude-exercise
//! task: Install Blender and ask Claude Code to write and run, headless with -b --factory-startup -P, a script that prints every object in the factory scene with its type and location and the render engine's identifier.
//! check: The transcript shows the command Claude ran and the printed lines, including a cube, a light and a camera.
//! check: The engine printed is the identifier your Blender version uses, and you can say which version you have.
//! check: Running the same command a second time prints exactly the same lines.
//! hint: Blender's own Python, not yours; the letter to the workshop is the script, and -b is the master not in the room.
```

### Letter 28: On the Scene Built From Code and the Clay Remade Each Morning

Dear Reader,

The first script only looked. This one builds, and I want you to feel how little it takes. A complete scene, an object on a floor, a camera, a light, an output file and a rendered picture, is fifteen lines of Python, and because every one of those lines is a statement rather than a click, the scene is rebuilt from nothing on every run. Here is the script, close to what Claude Code wrote when I asked for "a glowing ball on a transparent background, rendered to a PNG, headless, for Blender 5":

```python
import bpy, os
OUT = os.path.join(os.getcwd(), 'out'); os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, location=(0.0, 0.0, 0.0))
ball = bpy.context.object
mat = bpy.data.materials.new("Glow")          # 5.x: node tree created by default
ball.data.materials.append(mat)
cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam")); cam.location = (0, -6, 2)
scene.collection.objects.link(cam); scene.camera = cam
sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", 'SUN')); scene.collection.objects.link(sun)
scene.render.engine = 'BLENDER_EEVEE'; scene.render.resolution_x, scene.render.resolution_y = 1280, 720
scene.render.film_transparent = True; scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = os.path.join(OUT, 'ball.png')
bpy.ops.render.render(write_still=True)
```

Let me walk it as a builder would walk a site. The first real line, `read_factory_settings(use_empty=True)`, is the sweeping of the floor: it resets Blender to its factory state and then removes everything except scenes, windows and workspaces, so there is no default cube, no default light, nothing but an empty scene. Everything that appears afterwards, you put there. This is the single most important habit in the Part, and the scripts in this library open with it every time; a script that relies on the default cube being present breaks the moment someone's start-up file differs.

The next three lines show the two ways things come to exist. `bpy.ops.mesh.primitive_uv_sphere_add` is an operator, the same call the menu makes when you add a sphere, and like the menu it acts on the current context, so the new object is afterwards `bpy.context.object`. The other primitives have the same shape: `primitive_cube_add`, `primitive_plane_add`, `primitive_cylinder_add`, and the famous `primitive_monkey_add`, each taking `size` or `radius`, `location`, `rotation`, `scale`. The camera and the light show the second way, which is lower and more honest: a data block is created, `bpy.data.cameras.new`, `bpy.data.lights.new("Sun", 'SUN')` (the types are `POINT`, `SUN`, `SPOT`, `AREA`), then an object is made to carry it with `bpy.data.objects.new`, and the object is linked into the scene's collection. Nothing is in the scene until it is linked, and a camera is not the camera until `scene.camera` names it. Operators are convenient; data blocks are explicit. Claude uses both, and when something is mysteriously absent from a render, the question to ask is whether it was linked.

Then the render settings, which are the brief for the photographer. The engine is EEVEE, the real-time one, right for a first look. The resolution is 1280 by 720. `film_transparent` makes the world's background transparent, so the PNG holds the ball on nothing and can sit on any page, which is how every silicon picture in this library was made. The output format is PNG. The file path is built as an absolute path with ordinary Python, which is what this library's scripts do, because a headless run has no saved blend file for Blender's own `//` notation, meaning "relative to the blend file", to stand on. Finally `render(write_still=True)`, where the `write_still` matters: without it Blender renders into memory and writes nothing, and the beginner's first render produces no file and no error.

Run it from Claude Code with the command of the last letter, and ask, in the same breath, for the result to be looked at:

```text
Write the script above to ball.py, run it headless with Blender, and when it finishes read
out/ball.png and tell me: is the ball centred, is the background transparent, is it lit from above?
```

The transcript shows the command, Blender's lines ending with the saved path, and then Claude's reading of the picture: a grey sphere, lit from the sun's default direction, on a transparent ground, a little low in the frame. That last observation is the start of the correction loop that Letter 33 makes a discipline of. For now, notice the economy: a scene, a render and a critique in one turn, with no window opened.

Two more facts about running, both from the command line. If you would rather set the output on the command line than in the script, `-o` takes a path and `-f` renders a frame, but the order of Blender's arguments is the order they are executed, and the manual's rule is to put `-f` or `-a` last, because an output path given after the render has happened is ignored. And the engine can be chosen from outside with `-E CYCLES`, with `-E help` listing what your build offers; the next-but-one letter is about that choice.

Here is the isomorphism, and it is the clay. In the courts of Ife and Benin the brass figure began as a clay core, and the clay was not precious; the drawing, the measure, the intention were precious, and a core that cracked was remade from them the next morning without grief. In every sculptor's studio since, the same division holds: the maquette is remade, the design is kept. A Blender scene built from code is a scene whose clay is remade on every run from a drawing that is the script. There is no saved `.blend` file holding a thousand small adjustments nobody remembers making; there is a text, and the scene is exactly and only what the text says. If the ball should be higher, the drawing changes by one number and the clay is remade. If a colleague in Kigali wants the same picture at twice the size, she changes two numbers and the clay is remade there. The sweep of `use_empty=True` is the studio floor cleared each morning. It is a discipline that feels wasteful to someone used to saving files, and it is the whole reason the picture can be trusted, versioned and handed to a partner who reads text.

I will say plainly what this buys you with Claude. A `.blend` file is opaque to it; a script is transparent. When the render is wrong, Claude can read the drawing and find the line. When you want a variation, it edits the drawing. When you want to know why the picture looks as it does a year from now, the drawing says. Nothing in the clay is hidden from the one who reads.

What I find lovely is how old the discipline is. The Ife sculptors did not keep the clay; they kept what the clay was for. A hundred and fifty lines of Python that remake the Letterverse's nebula from nothing every time are the same wisdom in a new hand: keep the drawing, and let the material be remade.

```claude-exercise
//! task: Ask Claude Code to write and run a headless Blender script that starts from read_factory_settings(use_empty=True), builds one primitive of your choice with a material, a camera and a sun, and renders a 1280 by 720 PNG with a transparent background, then reads the PNG back and describes it.
//! check: The PNG exists at the path the script set and has a transparent background when opened in an image viewer.
//! check: The transcript shows Claude's description of the render, including where the object sits in the frame.
//! check: Deleting the PNG and running the same command again produces an identical picture.
//! hint: Sweep the floor with use_empty, link what you make, name the camera, and write_still=True or nothing is written.
```

### Letter 29: On Materials, Nodes and the Dye Pits of Kofar Mata

Dear Reader,

A grey ball is a ball; a picture begins when the surface is given a character. In Blender a surface is a material, and since the version in which materials gained a node tree by default, a material is a small graph: boxes called nodes, each computing one thing, joined by links from an output socket of one to an input socket of another, ending at a single output node that the renderer reads. The panel for this is a visual programming language, and Blender users spend years dragging wires in it. From Python, the same graph is built by naming nodes and linking sockets, and I want to show you how the nebula behind this library's front door, `tools/art/nebula.py`, builds a sky from nothing but noise, colour ramps and multiplication.

The ordinary case first, because most materials are ordinary. A new material carries a node tree already, with a Principled BSDF node, the universal surface shader, wired to the output. Setting its inputs is the whole job, and the library's silicon script does it in a function worth reading:

```python
def mat(name, color, metallic=0.0, rough=0.4, emit=None, strength=0.0, coat=0.0, aniso=0.0, alpha=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = lin(color)
    p.inputs['Metallic'].default_value = metallic
    p.inputs['Roughness'].default_value = rough
    ...
    if emit: p.inputs['Emission Color'].default_value = lin(emit); p.inputs['Emission Strength'].default_value = strength
    return m
```

Two things here are the lesson. First, `m.use_nodes = True`: the script was written for Blender 4, where that line was required; in Blender 5 the node tree exists from birth and the line is deprecated, doing nothing, due for removal in 6.0. It is harmless today and a reminder that a script carries the version it was born in. Second, `lin(color)`. The colours in the script are written as hex, `'#8fb8de'`, the way a designer writes them, but a renderer computes in linear light and hex is in sRGB, a curve bent for screens. The script converts, with the standard formula, before setting any socket, and if you skip the conversion every colour comes out too bright and too pale. Ask Claude to "linearise hex colours for Blender" and it writes the same six lines.

Now the nebula, which is not ordinary. It is a flat plane filling an orthographic camera, and its material is an emission, light rather than surface, whose colour is computed by a graph of about thirty nodes. The script does not draw the graph; it writes three helpers and composes them. Here is the first, which makes any node and sets its inputs by name:

```python
def node(kind, **kw):
    n = N.new(kind)
    for k, v in kw.items():
        if k.startswith('i_'): n.inputs[k[2:].replace('_', ' ')].default_value = v
        else: setattr(n, k, v)
    return n

def noise(scale, detail, rough, distort, w):
    n = node('ShaderNodeTexNoise', noise_dimensions='4D', i_Scale=scale, i_Detail=detail, i_Roughness=rough, i_Distortion=distort, i_W=w)
    L.new(tc.outputs['Object'], n.inputs['Vector']); return n
```

`N` is the tree's node collection and `L` its links. A node is made by its class name, `ShaderNodeTexNoise`, `ShaderNodeValToRGB` for a colour ramp, `ShaderNodeMath`, `ShaderNodeEmission`; a link is made with `L.new(from_socket, to_socket)`. The `noise` helper makes a four-dimensional noise texture fed by the plane's own coordinates, and the fourth dimension, `W`, is the trick: four noises with the same shape but a different `W` are four unrelated clouds. The script makes exactly four:

```python
gas = noise(2.0, 14, 0.64, 1.05, 0.3)                       # the body of the cloud
fil = noise(6.5, 10, 0.70, 1.20, 4.1)                       # filaments
dust = noise(3.4, 12, 0.66, 0.35, 9.7)                      # dark lanes
hue = noise(1.1, 3, 0.5, 0.2, 2.2)                          # colour drifts across it
```

The second helper is the colour ramp, which is how a noise becomes a decision. A noise outputs a number from 0 to 1 at every point; a ramp maps that number to a colour or a brightness by a few stops. The script's `ramp(src, stops)` sets the stops from a list, and look at how it is used to make the cloud's density, its hot heart and its dark lanes:

```python
dens = ramp(density.outputs[0], [(0.05, 0.0), (0.18, 0.3), (0.34, 1.0)])
core = ramp(density.outputs[0], [(0.24, '#000000'), (0.42, '#c27a3e'), (0.55, '#f2c58a')])   # the hot heart
lanes = ramp(dust.outputs['Fac'], [(0.40, 0.08), (0.58, 1.0)])
cold = ramp(hue.outputs['Fac'], [(0.2, '#22307a'), (0.42, '#6a2a8a'), (0.6, '#8a2a5a'), (0.8, '#1a6a78')])   # indigo, violet, rose, teal
```

The density ramp says: below 0.05 of the gas noise there is nothing; by 0.34 it is fully there. The core ramp says: where the density is high, go from black through amber to a pale gold. The lanes ramp says: where the dust noise is low, darken to eight percent. And the cold ramp is the palette, four hex colours laid along the slow `hue` noise so that the colour drifts across the sky from indigo to teal without a seam.

The third helper, and the heart of the matter, is multiplication. The final colour is built by `mix` nodes in `MULTIPLY` mode: the palette times the density, then times the dark lanes, then added to the hot core and to an emission of the page's own black, `#06060e`, so the cloud fades to exactly the page at every edge and has no border. The script's comment on the `mix` helper is itself a version lesson: in Blender 4 the Mix node has a float, a vector and a colour socket all named `A` and `B`, so the helper finds the colour ones by type rather than by name. Claude, given that comment and the 5.x API page, can tell you in a minute whether the socket layout changed.

Here is the isomorphism, and it is in the dye pits of Kofar Mata in Kano, which have coloured cloth with indigo for some five hundred years. The depth of an indigo is not chosen; it is accumulated. The dyer dips the cloth, lifts it, lets the air turn the dye blue, and dips again, and each dip multiplies the last: a cloth dipped once is a pale sky, dipped many times a blue so deep it is nearly black with a sheen of bronze. The dyer controls the result not by mixing a darker dye but by the count of dips, and by where he ties the cloth so that some parts take fewer. That is the node graph exactly. A noise is one dip's unevenness. A ramp is the dyer's decision about how many dips a given darkness is worth. A multiply is the dip itself, each layer thinning the light a little more where the previous layer already did. The nebula's gold does not come from a gold paint; it comes from a density ramp multiplied through a filament ramp multiplied through a dust ramp, and the parts that are dark are dark because every layer agreed to darken them. Depth, in cloth and in light, is the product of thin layers, never the choice of a thick one.

A practical closing. You will not write thirty nodes by hand, and you should not. The brief to Claude is in the dyer's language: "an emission material whose colour is a palette of these four hexes along a slow noise, multiplied by a density from a finer noise through a ramp that is empty below 0.05 and full by 0.34, darkened by lanes from a third noise, fading to this background colour at the edges." It writes the helpers and the graph; you render small and judge; you change a stop on a ramp and render again. The ramps are where the taste lives, and a stop is a number.

That the richest sky this library owns is four noises, five ramps and a handful of multiplications still astonishes me a little. The dyers knew. Nothing deep was ever one layer.

```claude-exercise
//! task: Ask Claude Code for a headless Blender script in which a plane's material is an Emission whose colour is a colour ramp of two hex colours of your choosing, linearised, driven by a Noise texture, with a second noise through a ramp multiplied in as dark lanes; render it at 640 by 360 and read the result.
//! check: The two hex colours you chose are visibly present in the render, and the dark lanes cross the brighter areas.
//! check: Changing one stop's position on the density ramp and re-rendering visibly changes how much of the plane is lit.
//! check: The script converts the hex colours to linear before setting any socket, and Claude can point to the lines that do it.
//! hint: A noise is a dip, a ramp is how many dips a darkness is worth, and a multiply is the dip itself.
```

### Letter 30: On Cycles, Eevee and the Price of Light

Dear Reader,

Two render engines live inside Blender, and the choice between them is the first economic decision of every picture. EEVEE is a rasteriser like the browser's graphics card: it draws surfaces and approximates how light reaches them, in a fraction of a second. Cycles is a path tracer: it fires rays from the camera into the scene, bounces them off surfaces, follows them to the lights, and averages what they bring back, and because it is following the physics of light rather than approximating it, it gives you soft shadows, reflections in reflections, light bleeding from a coloured wall onto a white one, and it takes seconds to minutes to do so. Every picture in this library's art folder was rendered with Cycles. Every quick look during their making was not.

The identifiers are two strings on `scene.render.engine`, and they have a history you must know because scripts from the internet carry the wrong one. Cycles has always been `'CYCLES'`. The real-time engine was `'BLENDER_EEVEE'`, became `'BLENDER_EEVEE_NEXT'` in 4.2 when it was rewritten, and became `'BLENDER_EEVEE'` again in 5.0, which is the current name and the default. From the command line, `-E CYCLES` chooses, and `-E help` lists what your build offers. Claude knows this history, but it does not know your version until you say it; say it.

The price of Cycles is paid in samples. Each pixel's colour is the average of many rays, and `scene.cycles.samples` is how many; too few and the picture is grainy, like a photograph taken in the dark. The default is 4,096, which is a studio's number and a day's rendering for a complex scene. This library's nebula uses 48, and its silicon pictures 96 and 128, and they are clean, because the second price-saver is on: `scene.cycles.use_denoising`, which runs a filter over the finished render to remove the grain that remains, trading a little sharpness for a great deal of time. The scripts set both in two lines, and set the third thing that governs the price, the device:

```python
s.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'; prefs.get_devices()
for d in prefs.devices: d.use = True
s.cycles.device = 'CPU' if os.environ.get('OBI_CPU') else 'GPU'
s.cycles.samples = 48
s.cycles.use_denoising = True
```

The device is the graphics card, and Cycles can use it through one of several interfaces named by `compute_device_type`: `CUDA` and `OPTIX` for NVIDIA cards on Windows and Linux, `HIP` for AMD, `ONEAPI` for Intel Arc, `METAL` on a Mac running macOS 13 or newer, where Apple Silicon also accelerates ray tracing and denoising. The scripts above choose Metal because this library is made on a Mac; on another machine the line changes. The same can be set from outside with `-- --cycles-device METAL` after the script's arguments. And notice the small escape hatch the scripts leave: an environment variable, `OBI_CPU`, that forces the processor, because there are days when the card is busy or absent and a render that takes four times longer is better than one that fails. A render on the processor is not wrong; it is slow.

Now the discipline, which is the secret this Part exists to give you: render small to judge, and large once. A render's cost is roughly pixels times samples, so a picture at a quarter of the final width with a quarter of the final samples costs a sixty-fourth of the final render. Blender gives you the knob directly: `scene.render.resolution_percentage`, 100 by default, set to 25 for a look. A good script reads these from the environment or the command line so that the same file serves both:

```python
quick = os.environ.get('QUICK')
s.render.resolution_percentage = 25 if quick else 100
s.cycles.samples = 16 if quick else 128
```

The loop then is this. Claude writes the scene; you run it quick, in a few seconds; Claude reads the small PNG and you both judge the composition, the light's direction, whether the subject sits where it should; you adjust; quick again. Only when the small picture is right do you pay for the large one, once, and the large one is the small one with less grain. A builder who renders at full size to judge where a lamp should go is paying for a thousand rays per pixel to learn that the lamp is on the wrong side, which the first sixteen would have told him.

Resolution itself is set in two numbers, `resolution_x` and `resolution_y`, and the question of how large is the question of where the picture will live. The nebula is rendered at 2560 by 1440 and shipped at 1920 and 960 wide; the silicon pictures at 1600 wide and shipped at 1400 and 700. Render somewhat larger than the largest size you will ship, so the downscale sharpens rather than the upscale blurs, and no larger, because every doubling of width is four times the price.

Here is the isomorphism, and it is the two ways a picture of a face has always been made. The sketch is quick: a few lines of charcoal, done in the time the subject can hold still, and it tells the artist and the sitter everything that matters about the pose, the light, the likeness. The long exposure is slow: the durbar photographer in Kano at dusk, when the horses have stopped and the light is going, opens his shutter for as long as the scene will allow, because the longer the plate gathers light the less grain it carries and the deeper the shadows resolve. No photographer composes with the long exposure. He composes with his eye and a quick frame, moves the subject, tries again, and only when the arrangement is right does he spend the long seconds that make the picture fine. Cycles at 16 samples and a quarter size is the charcoal sketch. Cycles at 128 samples and full size is the plate left open. EEVEE is the photographer's eye, nearly free and nearly right, good for every decision except the final one. The structural principle is that the cost of a picture should be spent on the picture you have already decided to make, and never on the decision.

One honest limit. Low samples with denoising can smooth away detail you wanted, a fine texture or a thin wire, so the last check before the final render is to compare a crop of the quick picture against a crop of a medium one, and ask Claude whether anything disappeared. Letter 33 makes that comparison a routine.

The ray tracer is a remarkable thing: a machine that follows light the way light actually travels, and a picture that is, in a real sense, measured rather than drawn. The wisdom of using it is older than it is. Decide with the sketch; spend on the plate.

```claude-exercise
//! task: Take your scene from Letter 28 or 29 and, with Claude Code, make it render with Cycles on your machine's device, with a QUICK environment variable that sets resolution_percentage to 25 and samples to 16; render it quick, judge it, change one thing, then render it at 100 percent and 128 samples with denoising.
//! check: The transcript shows the quick render finishing in a small fraction of the full render's time, and both PNGs exist.
//! check: The full render shows less grain than a quick render made with denoising off.
//! check: Claude can state which compute_device_type the script set and why it suits your machine, or that it fell back to the CPU.
//! hint: Pixels times samples is the price; pay it once, for the picture you have already decided to make.
```

### Letter 31: On Keyframes and the Dancer's Marks on the Floor

Dear Reader,

Everything in this Part has so far been a still. Now the still moves, and the way it moves in Blender is the way it has moved in every animation studio since the craft was found: the animator sets the important positions, the keys, and the machine fills the frames between. In Blender a key is one line of Python, and an animation is a handful of them followed by a render that writes one picture per frame. I will show you the lines, then the two ways to turn the pictures into a film, and then the thing the lines do not say, which is how the in-between is shaped.

A key is set by telling an object what its value is and then recording it at a frame. The quickstart's own example is the clearest:

```python
obj.location[2] = 0.0
obj.keyframe_insert(data_path="location", frame=10.0, index=2)
```

`data_path` names the property, `index` picks the component, here the third, z, and `frame` is when. Set the value, record; move to another value, record again. Here is a one-second rise, the kind of thing a MoMo confirmation might use, a coin lifting into place, adapted from the ball of Letter 28:

```python
ball.location[2] = 0.0; ball.keyframe_insert(data_path="location", frame=1, index=2)
ball.location[2] = 2.0; ball.keyframe_insert(data_path="location", frame=24, index=2)
scene.frame_start, scene.frame_end, scene.render.fps = 1, 24, 24
scene.render.filepath = os.path.join(OUT, 'frame_####')
bpy.ops.render.render(animation=True)
```

Two keys, at frame 1 and frame 24; the scene's range set to run from the first to the last; a frame rate of 24, the film rate that Letter 2 taught; and a render with `animation=True` instead of `write_still`. The `####` in the path is the frame number's place and padding, so the output is `frame_0001.png` to `frame_0024.png`. From the command line the same can be driven with `-a` to render the animation and `-s` and `-e` to bound it, always last among the arguments, as the manual insists.

Now the in-between. Between two keys Blender interpolates, and here is the fact that every animator learns in the first week: it does not interpolate in a straight line unless told to. Like most animation tools it eases, slowing into and out of each key, so the ball of our two keys leaves the floor gently and arrives gently, which is right for a coin and wrong for a conveyor belt. The way to know what you have is not to read the documentation but to look: render frames 2, 12 and 23 and compare how far the ball has moved in each step. If the steps are unequal, it is easing. If you want the machine's steadiness of a turntable or the pulse of a market board, tell Claude "linear interpolation between these keys" and it will set it; if you want a bounce or an overshoot, the follow-through of Letter 3, add a third key past the target and a fourth back, and let the easing do the rest. The keys are yours; the shape between them is a choice you make by looking at three frames.

The twenty-four pictures become a film in one of two ways. The first is the ffmpeg of Letter 17, and it is what this book recommends, because the frames remain on disk to be inspected, re-timed or recut:

```bash
ffmpeg -framerate 24 -i frame_%04d.png -c:v libx264 -pix_fmt yuv420p rise.mp4
```

The frame rate given to ffmpeg must be the one the scene was rendered at, or the second is no longer a second. The second way is Blender's own: set `scene.render.image_settings.file_format = 'FFMPEG'`, and Blender writes a video directly, with `scene.render.ffmpeg.format` choosing the container, `MPEG4` among them, and the codec defaulting to H.264. It is convenient for a quick look and poor for a pipeline, because a video is a sealed thing and twenty-four PNGs are not: with the frames you can drop one, hold one, or hand the sequence to another tool. Render frames. Assemble with ffmpeg. Keep the frames until the film is delivered.

And the price. An animation is a still multiplied by its frame count, so the discipline of the last letter applies with a vengeance: a twenty-four-frame test at a quarter size and sixteen samples is a few seconds, and a ten-second final at 1080 and 128 samples is an evening. Judge the motion on the small test. The eye reads timing and easing perfectly well in a 320-pixel film; what it cannot read in a small film is texture, and texture does not move. Only when the keys are right, which you can see small, do you spend the evening.

Here is the isomorphism, and it is drawn in chalk on the floor of every dance rehearsal from Lagos to Lusaka. The choreographer does not describe every instant of a dancer's path. She chalks marks on the floor, here on the first beat, there on the eighth, and the dancer's own body fills the beats between. The marks are the keys. The body is the interpolation, and a body eases: it cannot be in one mark and then instantly at the next, so it leaves the first slowly, travels, and settles into the second, which is why dance looks like dance and not like a slide show. When the choreographer wants a different quality of movement between the same marks, sharper, mechanical, she does not add a hundred marks; she tells the dancer how to travel. Blender's keyframe is the chalk mark; `frame_start` and `frame_end` are the first and last beats; the frame rate is the drummer; and the interpolation is the body between, which does what a body does unless it is told to do otherwise. Both crafts discovered the same economy: say where, say when, and let the medium supply the how, correcting only when the how is wrong.

Let me close the loop with Claude Code, since this is a book about working with it. The brief is "key the ball from the floor to two units up over one second at 24 frames, render the frames quick, assemble them with ffmpeg at 24, and tell me whether the motion eases or is linear by comparing frames 2, 12 and 23". Claude writes the keys, runs Blender, runs ffmpeg, reads three PNGs and reports the displacements. A choreographer who could ask her floor what the dancer did between the marks would have exactly this.

That a figure's whole life on screen can be two chalk marks and a body's own sense of weight is, I think, the most elegant economy in this book. The animators did not invent it. They found it on the rehearsal floor, where it had always been.

```claude-exercise
//! task: With Claude Code, key an object's height at frame 1 and frame 24 in your Blender scene, render the 24 frames quick (resolution_percentage 25), assemble them with ffmpeg at 24 frames per second, and have Claude compare the object's position in frames 2, 12 and 23 to say whether the motion eases.
//! check: Twenty-four PNGs named frame_0001 to frame_0024 exist and the MP4 plays for one second in a browser.
//! check: Claude's report names the object's displacement between the three frames, and you can say whether the motion is eased or linear.
//! check: Changing the second key's frame to 12 and re-rendering makes the MP4's motion finish in half a second.
//! hint: Chalk the marks and let the body travel; look at three frames to learn how it travelled.
```

### Letter 32: On the Silicon Renders and the Picture That Teaches

Dear Reader,

The four pictures in this library's book on chips were not drawn. They were built, from the geometry of the things they teach, by one script, `tools/art/silicon.py`, and rendered by Blender in the manner of the last five letters. I want to take you through that script as a case, because it shows the whole Part at work on a real job, and because it embodies a rule I would like you to carry: a picture that teaches is strongest when it is constructed from the same facts the text asserts, so that the picture cannot lie where the text tells the truth.

The script's header says what it makes and how to run it:

```python
# Four pictures for "Letters on the Thinking Sand", built from geometry and rendered once by Blender:
#   lattice  the diamond-cubic crystal of silicon, every atom holding four hands   (Letter 2)
#   mosfet   a transistor cut open: source, drain, gate, oxide, the lit channel      (Letter 6)
#   wafer    a polished 300 mm wafer with its grid of dies                            (Letter 16)
#   stack    the metal layers rising over the transistors like a city                (Letter 21)
#
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/art/silicon.py [-- lattice mosfet ...]
#   sh tools/art/silicon-ship.sh          → docs/art/silicon/<name>.webp (1400 and 700 wide, with alpha)
```

The `--` is the Letter 27 trick: `WANT = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [...]`, so one script draws all four or any one by name, and the correction loop of the next letter can re-render the wafer alone without paying for the stack.

Each picture begins with a function `fresh(name, w, h, samples)` that sweeps the floor with `read_factory_settings(use_empty=True)`, chooses Cycles on Metal with denoising, sets the resolution, and then three settings this Part has not yet named together: `film_transparent = True`, `image_settings.color_mode = 'RGBA'`, and `view_settings.view_transform = 'AgX'`. The first two together give a PNG with a real alpha channel, so the picture sits on the page's own colour in both the dark and the light theme, with no rectangle of background behind it. The view transform is the curve that maps the renderer's wide range of light to the file's narrow one; AgX is the modern one and it keeps bright emissions from turning to white paste. The world is still given a soft gradient, by a function `sky()`, because a world lights and reflects even when the film does not show it; a metal wafer with no sky to reflect is a grey disc.

Now the geometry, and this is the part I most want you to see. The lattice picture is a crystal of silicon, and the script does not place atoms where they look nice. It places them where silicon puts them:

```python
a = 2.0
fcc = [(0, 0, 0), (0, .5, .5), (.5, 0, .5), (.5, .5, 0)]
for f in fcc:
    for basis in ((0, 0, 0), (.25, .25, .25)):
        p = Vector(((i + f[0] + basis[0]) * a, (j + f[1] + basis[1]) * a, (k + f[2] + basis[2]) * a))
bond = a * math.sqrt(3) / 4
```

A face-centred cubic lattice, doubled by a second copy shifted a quarter of the way along the diagonal, is the diamond-cubic structure, and `a * sqrt(3) / 4` is the true distance between bonded neighbours in it. Bonds are then drawn only between atoms at exactly that distance, and atoms at the cut edge with fewer than two neighbours are dropped, "a crystal, not a scatter". The picture in Letter 2 of the silicon book shows every atom holding four hands because the geometry makes it so; an illustrator working by eye would have drawn a pleasing web with a wrong count somewhere. The transistor is the same honesty in boxes: a p-type body, two n-type wells at the ends, a thin lit channel between, an oxide a few atoms thick, "here, not to scale", and a gate above, with contacts rising to the metal. The wafer is dies on a pitch inside a radius, each a box, with a tiny noise on their roughness so that each glints differently. The stack is seven metal layers whose wire width grows as `0.05 * 1.42 ** k`, wider as they rise, as real interconnect does, with vias dropped only where a wire of one layer actually crosses one of the layer below.

A craftsman's trick holds the whole thing together. Thousands of boxes, balls and rods would be thousands of meshes, and Blender would groan. The script makes exactly three:

```python
def unit(kind):
    """one shared mesh per primitive; every box, ball and rod is an instance of it"""
```

Every placed object is a new object sharing one of those three meshes, scaled and rotated into place, with its material set on the object rather than the mesh so that instances can differ in colour. This is the `Points` lesson of Letter 24 in another studio: what is the same for all should exist once.

Then the shipping, which is a separate script because rendering and publishing are different stations. `tools/art/silicon-ship.sh` takes each render and does four things:

```bash
magick "$f" -trim +repage -bordercolor none -border 24 "out/_$n.png"
cwebp -quiet -q 80 -alpha_q 90 -resize 1400 0 "out/_$n.png" -o "../../docs/art/silicon/$n.webp"
cwebp -quiet -q 76 -alpha_q 90 -resize 700 0 "out/_$n.png" -o "../../docs/art/silicon/$n-700.webp"
```

ImageMagick trims the empty transparent margin the film leaves, so the picture sits close to the text, and gives it back a small even border; then `cwebp` writes two WebPs, one at 1400 pixels wide for large screens and one at 700 for phones, each with a quality for the colour and a separate, higher quality for the alpha, so the edges stay clean. In the book's markdown the pair is offered to the browser as a `srcset` inside a `<figure class="art">` with a caption, and the browser picks the size it needs. The phone in Kano downloads the 700. Nobody downloads both.

Here is the isomorphism, and it is in the manuscripts of Timbuktu. Among the hundreds of thousands of pages kept in the city's family libraries are works of astronomy and mathematics whose diagrams were not ornament: a drawing of the planets' circles was constructed with compass and rule from the same numbers the text beside it argued, so that a reader could check the text against the figure and the figure against the text. The illustration was an argument in a second medium. That is what `silicon.py` does. The picture of the lattice is not a picture of what a lattice looks like; it is a lattice, built from the lattice's own constants, and then photographed. If the text says four bonds per atom and the picture showed three, one of them would be wrong, and because the picture is built from the fact, it is never the picture. A teaching picture made this way has a property no drawing has: it can be regenerated when the fact is refined, and it can be read, as geometry, by the partner who will help you revise it.

A note on versions before you run it. This script, like the nebula's, was written for Blender 4: it sets `use_nodes = True`, which 5.x ignores, and it names Principled BSDF sockets by the labels that version used. Run it under 5.3 and expect to touch a line or two; hand Claude the error and the release notes and it will tell you which. A script that is a year old is a letter in last year's hand, still legible, needing a word or two brought up to date.

That a reader in Zaria studying the transistor sees a picture whose every box is placed by the transistor's own anatomy, rendered by a machine following light, shipped at two sizes so that her phone is not punished, and regenerable by one command when the text improves, is the whole Part in one file. The scholars who drew their diagrams with the compass would have understood every line of it.

```claude-exercise
//! task: Choose a thing you can teach that has a true geometry (a loom's warp and weft, a water tank's inlet and outlet, a staircase, a solar panel's cells) and, with Claude Code, build it in Blender from its real proportions, render it with a transparent film, and ship it with cwebp at two widths.
//! check: The render's PNG has a transparent background and the two WebPs are 1400 and 700 pixels wide (or two widths you chose).
//! check: At least one measurement in the picture is computed from a stated fact about the thing, and Claude can point to the line that computes it.
//! check: Objects that repeat (cells, steps, threads) share one mesh, and the script builds the picture in a single headless run.
//! hint: Build the picture from the fact, as the manuscript drew the circles from the numbers; then it cannot lie where the text tells the truth.
```

### Letter 33: On the Correction Loop and the Carver Who Looks Twice

Dear Reader,

We have the whole render farm now: a script that builds the scene, an engine that computes the light, a shipping step that fits the picture to its screens. What remains is the loop that turns the farm into a studio, and it is the loop this book promised in its fourth letter: render, look, correct, again. With Blender the loop has a particular shape, because renders are slow and the eye that looks is Claude's as well as yours, and this letter is about running it well in Claude Code.

Begin with time, because a render is the first command in this book that may outlive the tool's patience. Claude Code's Bash tool waits two minutes for a foreground command by default, set by `BASH_DEFAULT_TIMEOUT_MS`, which is 120000 milliseconds, and can wait up to ten minutes, `BASH_MAX_TIMEOUT_MS`, 600000, if asked. A quick render at a quarter size fits in that easily. A final render does not, and for that the tool runs commands in the background, `run_in_background: true`, so Claude keeps working while Blender works; `/tasks` lists and stops them, and in a local terminal session there is no time limit on a background command. There is also the Monitor tool, which runs a command and hands Claude each line of its output as it appears, for up to thirty minutes, which is the right way to watch a render log for the line that names the saved file. So the brief for a final render says it plainly: "run this in the background and tell me when the file exists". For the quick renders of the loop, the foreground is fine, and the loop should be built of quick renders.

Then the look. When Claude reads a PNG, JPEG, GIF or WebP file with its Read tool, the picture comes back as something it sees, not a string of bytes; large files are resized before sending. The cost is counted in visual tokens, and the formula from Letter 4 tells you what a render costs to look at: the width divided by 28, times the height divided by 28, each rounded up. A quick render at 400 by 225 is 135 tokens, less than a paragraph. A 1000 by 1000 picture is 1,296. A full 1920 by 1080 frame is downsized before it is read, on the standard tier to 1456 by 819, so there is no reason to read the final render at full size to judge it; read the quick render, and read a crop of the final. For fine detail the official advice is to crop the region with ImageMagick through Bash and read the crop, and that is the right way to check a thin wire or a small label: "crop the top-right quarter of out/stack.png and read it".

Now the asking, which is the craft. Claude sees layout, colour, composition and clear text well. It counts badly, worse with many small things; it reads small or blurred text badly; and its sense of exact pixel position is approximate. So do not ask it how many dies are on the wafer; the script knows that, and you can print it. Ask it the questions a master asks an apprentice's work from across the courtyard, and ask them in a fixed order so that nothing is skipped. Here is the one I use, and you may take it:

```text
Read out/quick.png and answer in order:
1. Where does the subject sit in the frame (centred, high, low, left, right), and is anything cut by the edge?
2. From which direction does the main light come, and is there a side of the subject in shadow with no detail?
3. Is any region blown to white or crushed to black?
4. Is the background transparent (no rectangle of colour behind the subject)?
5. Name the three strongest faults, worst first, and for each the line of the script you would change.
```

The fifth question is the one that moves the work. A list of faults is a brief for the next turn, and a fault tied to a line is a brief Claude can act on immediately: it edits the script, runs the quick render, reads the result, and reports what changed. When I ran this on the first render of the wafer picture in the last letter, the answer was that the disc was cut at the bottom edge, that the light came from the right and left the near edge dark, and that the dies were too uniform to read as circuitry; the three script lines it named were the camera's position, the first area light's location, and the die material's roughness. Three edits, one quick render, and two of the three were gone. The third, the uniformity, became the noise on the roughness that the shipped picture carries.

Two disciplines keep the loop honest. The first is evidence, which the official best practices put in a sentence: ask for the command it ran and its output, or the screenshot. A report that the render "looks better now" is not a result; the PNG read into the transcript is. The second is the fresh eye. After three rounds of correction, Claude has praised its own last change, and so have you. Open a new conversation that has seen neither the script nor the praise, give it only the final render and the brief from Letter 5, and ask for the three strongest faults. Letter 41 makes this a method; here it is enough to know that the carver who has been looking at one mask all afternoon no longer sees it.

Here is the isomorphism, and it is the oldest gesture in the carver's craft. Watch a master carver at work on a Gelede mask in Ketu or a stool in Kumasi and you will see him do something that looks like waste: he cuts a little, then stands, walks to the far side of the yard, and looks, sometimes for longer than he cut. Then he comes back and cuts a little more. He does not finish the brow and then look. He looks after every few strokes, because wood removed does not return, and because the eye that is close enough to cut is too close to judge. The structure of the render loop is exactly this. The cut is the edit to the script. The walk to the far side is the quick render, small and cheap, made only to be looked at. The look is the five questions, asked from the far side where composition and light are visible and grain is not. And the discipline of cutting a little is the discipline of changing one thing between renders, because a carver who changes the brow, the eye and the mouth at once and then looks cannot tell which stroke made the face wrong. Both crafts arrive at the same rhythm: small change, step back, look, return. The master is not the one who cuts best. He is the one who looks most often.

A last word on what to do when Claude is wrong about a picture, because it will be. It may say the ball is centred when it sits a little low; it may miss a thin wire. Its eye is a good eye, not a perfect one, and yours is the court of appeal. Open the PNG yourself at each round, and when you disagree, say what you see and where, in the absolute pixel terms Claude works best with: "the ball's centre is at about 640 by 420 in a 1280 by 720 frame; the frame's centre is 360". It will take the correction and learn the frame. Two eyes, one of them yours, are the loop.

What stays with me is that the most advanced step in this Part, a machine reading a machine's rendering and naming its faults by line number, should be, in its shape, the carver's walk to the far side of the yard. Cut a little. Step back. Look. The yard has become a transcript, and the mask a file, and the looking has not changed at all.

```claude-exercise
//! task: With Claude Code, take any scene from this Part, render it quick, have Claude read the PNG and answer the five questions above, apply its three faults one at a time with a quick render after each, then run the final render in the background and have Claude read a crop of it.
//! check: The transcript shows at least three quick renders read by Claude, each after a single change to the script, with the fault that change addressed named.
//! check: The final render ran as a background task and its finished file was read, in part, by a crop made with ImageMagick.
//! check: You disagreed with Claude's reading at least once and corrected it with a position in pixels, or can say that every reading matched your own.
//! hint: Cut a little, walk to the far side, look, return; the quick render is the walk.
```

## Part VI: The Explainer and the Film

### Letter 34: On Manim and the Mathematics That Draws Itself

Dear Reader,

We leave the render farm now and come to a smaller, older art: the explanation. Everything we have made so far was a picture of a thing, a wafer or a mask or a sky. This Part is about pictures of an idea, and the first tool for it is Manim, a Python library whose only purpose is to make mathematics move. It began as the private instrument of one teacher who wanted his viewers to watch a proof happen rather than read that it had happened, and it was taken up by a community who kept it alive, documented it and gave it the name under which you will install it. There are three packages with similar names and you must know which you want: `manim` is the community edition, documented and stable, and it is the one this book uses; `manimgl` is the original author's current version, which the community's own docs describe as more experimental with breaking changes and undocumented; `manimlib` is the old pre-OpenGL version. Install the first and ignore the others.

The installation is lighter than it was. Manim once required ffmpeg on your machine; since version 0.19.0 it has carried its own video writer and the docs say plainly that users no longer have to install ffmpeg. LaTeX is optional: you can skip it entirely if you do not need typeset formulas, because the `Text` class draws ordinary text with Pango, while `MathTex` compiles a string with LaTeX in math mode and so needs a LaTeX installation. On a Mac the docs ask for `brew install cairo pkg-config` first; on Debian, `sudo apt install build-essential python3-dev libcairo2-dev libpango1.0-dev`. Then either `pip install manim` or, as the docs now recommend, a project of its own: `uv init manimations && cd manimations && uv add manim`, followed by `uv run manim checkhealth`, which tells you what is present and what is missing. Ask Claude Code to do all this for you and to show you the output of `checkhealth`; the health check is the gauge, and you do not proceed until it is green.

A Manim program is a class. It extends `Scene`, it has one method named `construct`, and inside that method you build objects and hand them to `self.play` with an animation wrapped around them. The docs' own first scene is five lines: a `Circle()`, a `set_fill(PINK, opacity=0.5)`, and `self.play(Create(circle))`, which draws the circle's outline as if by a pen. You render it with `manim -pql main.py CreateCircle`, where `-p` plays the result when it is done and `-ql` renders in low quality, 854 by 480 at 15 frames per second, which is exactly the "render small to judge" discipline of the Blender letters arriving in a single flag. The output lands under `media/videos/<file>/480p15/`. When you are satisfied, `-qm` gives 1280 by 720 at 30 frames, `-qh` 1920 by 1080 at 60, and `-qk` the full 3840 by 2160. There is also `--format` for `gif`, `png`, `webm` and the rest, and `-s` to save only the last frame as a PNG, which is how you hand Claude a still of your scene for critique without rendering a video at all.

Let me show you a real one. Across West Africa the savings group has a hundred names, susu in Ghana, esusu and ajo in Nigeria, tontine in Cameroon and Senegal, and in most of them the members know perfectly well how contributions add but have never seen what compounding does, because nobody drew it for them. The brief to Claude was this:

```text
Write a Manim Community scene, class Susu, for a savings group. One
idea only: money left alone grows on itself. Show the words "One cedi,
left alone" large, then transform them into the formula A = P(1 + r)^n,
then transform the formula into the worked case 1000 × 1.02^12 =
1268.24. Hold two seconds at the end. Use Text for words and MathTex
for mathematics. Dark background. Nothing else on screen.
```

And this is what came back, which I have trimmed by nothing:

```python
from manim import *

class Susu(Scene):
    def construct(self):
        words = Text("One cedi, left alone").scale(1.2)
        self.play(Write(words))
        self.wait(1)
        formula = MathTex(r"A = P(1 + r)^n")
        self.play(Transform(words, formula))
        self.wait(1)
        worked = MathTex(r"1000 \times 1.02^{12} = 1268.24")
        self.play(Transform(words, worked))
        self.wait(2)
```

Run `manim -pql susu.py Susu` and watch. `Write` draws the sentence stroke by stroke, as a hand would. `Transform` does the thing no slide can do: the letters of the sentence migrate, stretch and settle into the symbols of the formula, so that the viewer sees with their eyes that the sentence and the formula are the same statement. Then the formula becomes the worked case, and the number 1268.24 arrives not as a fact announced but as a conclusion reached. Note the Manim idiom in the code: after `Transform(words, formula)`, it is still the object called `words` that stands on the screen wearing the formula's shape, which is why the second transform again names `words`. Claude knows this idiom; if you edit the file by hand and name `formula` instead, nothing will appear to move, and you will have learned the idiom the way everyone does.

The timing of each `self.play` has a speed curve, and the docs call these rate functions: `linear`, `smooth` (the default feel), `there_and_back`, `rush_into`, `ease_in_sine`, `ease_in_out_sine` and more, passed as `rate_func=rate_functions.ease_in_sine`. Everything the drummer's letter taught about easing applies without change. The transform from sentence to formula should ease out, slowing as it settles, because a thought arriving should land like a foot and not like a dropped stone. Ask Claude for it in those words and it will add the argument. Ask it, too, for the still: `manim -s susu.py Susu` writes the last frame under `media/images/`, and that PNG, read by Claude Code or pasted into the chat, begins the critique loop you know. Is the formula too small for a phone? Is the worked case cramped? You will see it, and so will Claude.

Here is the isomorphism, and it is the oldest explainer in the Sahel. When a griot recites a lineage at a naming or a wedding, the best of them do not merely speak. They kneel and draw in the sand as they sing: a line for the founder, a branch for each son, a mark where a marriage joined two houses, and the drawing grows at the pace of the song so that the listeners see the family take shape in time with hearing it named. The structural principle is exact and it is Manim's whole design. The line in the sand is the stroke of `Write`; the branch that grows from a name is `Create`; the moment the griot smooths one part of the drawing and reshapes it into another, because this grandson is also that cousin, is `Transform`. Above all, nothing appears at once. Every mark arrives while the voice is on it, so the eye and the ear hold the same idea at the same instant, and the listener leaves with a picture they watched being made rather than one they were shown. A slide is a drawing finished before you arrived. A Manim scene is the griot's hand, and that is why a savings group that has nodded politely at a formula for years will lean forward when they watch one cedi become one thousand two hundred and sixty-eight.

I find it a quiet marvel that a Python class with one method should carry the griot's art so faithfully. The griot found, without a theorem, that understanding has a rate, that an idea must be drawn no faster than it can be seen, and that the truest way to show two things are the same is to turn one into the other before the viewer's eyes. Manim is that discovery written down.

```claude-exercise
//! task: With Claude, install Manim Community in a fresh project (uv or pip), run checkhealth, and render the Susu scene above at low quality, then change the worked case to your own group's contribution and rate and render it again.
//! check: `manim checkhealth` (or `uv run manim checkhealth`) reports no missing dependency, or names only LaTeX as missing and your scene uses Text instead of MathTex.
//! check: An MP4 exists under media/videos/ in a 480p15 folder and plays, with the words visibly turning into the formula and the formula into the worked case.
//! check: Your own numbers appear in the last frame, and the arithmetic in them is correct to two decimal places.
//! hint: The griot draws no faster than he sings; every mark arrives inside a self.play.
```

### Letter 35: On the Explainer and the Lesson in Ninety Seconds

Dear Reader,

You have the instrument; this letter is about the lesson, and I begin with a rule that sounds severe and is in fact a kindness: an explainer teaches one idea. Not a topic, not a chapter, one idea, stated in a sentence you could say to a child, and the whole ninety seconds exists to make that one sentence land. The savings-group scene of the last letter had one: money left alone grows on itself. Everything on the screen either built toward that sentence or paid it off, and nothing else was allowed in. If you find yourself wanting to add a second idea, you have found the subject of your second explainer.

The shape that follows from the rule is build-up and payoff. The build-up puts the pieces in front of the viewer one at a time, each one named, each one still visible when the next arrives, so that when the payoff comes the viewer already owns every part of it and only the arrangement is new. The payoff is the moment the pieces move into their final relation, and it should be the one moment of the film with real motion, because motion spent earlier is motion the payoff cannot have. Then a hold: two or three seconds in which nothing moves and the viewer looks. Beginners cut this hold because it feels like dead air. It is the opposite. It is the only time the viewer is allowed to think.

Here is the discipline that makes this cheap: storyboard with Claude before any code. Not a sketch, a numbered list of shots with seconds, in a chat, with the one idea at the top. For a growth curve for the same savings group, mine looked like this after two rounds of revision:

```text
IDEA: the same deposit, left longer, grows faster near the end than near
the beginning. Ninety seconds.

1. (0–8 s) Axes: months 0 to 36 across, cedis up. Empty. Label the axes.
2. (8–20 s) A single point appears at month 0, 1000 cedis. Label it
   "what the group put in".
3. (20–55 s) A counter of months runs from 0 to 36. As it runs, the
   point moves along the growth curve and a label beside it shows the
   cedis, always redrawn from the current month.
4. (55–70 s) At month 36 the counter stops. The label reads 2039.89.
   Hold.
5. (70–85 s) The gap between the first year's growth and the last
   year's growth is drawn as two brackets. The last is bigger.
6. (85–90 s) Hold on the one sentence: "Time is the larger deposit."
```

Notice what the storyboard has already decided. The payoff is shot 5, so shots 1 to 4 are build-up and must be calm. The counter in shot 3 is the heart of the film, so it must be a true number driven by a true formula, not a fake typed in. And there are two holds. Only now do we write code, and the storyboard becomes the brief, pasted whole into Claude Code with one more line: "Implement this in Manim Community as class Growth. Use a ValueTracker for the months, always_redraw for the label, Axes for the plane. Show me the file."

The three names in that line are the three tools of every quantitative explainer, and I shall teach them as they appear in the docs. A `ValueTracker(0)` is a number that lives inside the scene and can be animated like anything else: `self.play(tracker.animate.set_value(36))` moves it from its current value to 36 over the duration of the play, with whatever rate function you give, and `tracker.animate.increment_value(-2)` nudges it. By itself it draws nothing. Its purpose is to be read by other things. `always_redraw(func)` is the second tool: you give it a function that builds an object, and the docs say exactly what it does, it redraws the object constructed by that function every frame. So a label built by a function that reads the tracker is rebuilt sixty times a second, and when the tracker moves, the label follows without a single line of animation code addressed to the label itself. The third is `Axes`, built with ranges such as `Axes(x_range=[0, 36, 12])`, which gives the plane everything else is placed on. Claude's file had this skeleton, and I show you the skeleton rather than the whole because the shape is the lesson:

```python
from manim import *

class Growth(Scene):
    def construct(self):
        months = ValueTracker(0)
        axes = Axes(x_range=[0, 36, 12])
        self.play(Create(axes))
        self.wait(2)

        def label():
            # read the tracker's present value here (the ValueTracker
            # reference names the method), compute 1000 * 1.02 ** m,
            # and return a Text of it placed beside the moving point
            ...

        tag = always_redraw(label)
        self.play(FadeIn(tag))
        # Claude gave this play a duration of 35 s, as the storyboard asked
        self.play(months.animate.set_value(36), rate_func=rate_functions.ease_in_out_sine)
        self.wait(3)
        sentence = Text("Time is the larger deposit.")
        self.play(Write(sentence))
        self.wait(4)
```

The cedi axis, the point that rides the curve and the two brackets of shot 5 were in Claude's file too, written against the Manim reference; I have cut them so you can see the bones. What I want you to see is the single `self.play` that runs for thirty-five seconds. One tracker moves, and because the label is an `always_redraw`, the whole middle of the film is driven by one number changing, exactly as the storyboard asked. When you render it with `-ql` and watch, you will probably find, as I did, that thirty-five seconds of a rising counter is too long by ten, and that the brackets of shot 5 need a hold before them as well as after. Change the storyboard first, then the code. The storyboard is the contract; the code only honours it.

Here is the isomorphism, and I saw it in a secondary school in Zaria. There is a kind of mathematics teacher, and you will have had one or wished you had, who never erases. He begins the lesson at the top left of the board and writes small, because he knows the whole board must hold the whole argument. He writes the given. Below it the first step, and he says it aloud as he writes, and the given stays above it. Below that the second step, with the first still there. When he reaches the conclusion he draws a box around it and then he puts the chalk down and says nothing, and the class looks at a board on which every step of the way from the given to the boxed answer is still visible, and anyone who lost the thread at step three can find it with their eyes. Only when the class has seen it does he clean the board. The structural principle is identical to the explainer's. Build-up is writing without erasing: each object, once created, stays while the next arrives, so that the payoff is drawn onto a board the viewer already understands. The payoff is the box. The hold is the chalk put down. And the reason he writes small at the start is the reason your storyboard allots eight seconds to the empty axes and thirty-five to the counter: the board is a budget, and the teacher who fills it with the easy part has nothing left for the hard one. Manim is a blackboard whose chalk moves on its own; the teacher in Zaria would recognise `always_redraw` as the thing he does with his voice when he says "and as the months pass, this number grows."

The reward of working this way is that your films get shorter and your viewers remember more, which feels like a paradox until you have done it twice. The explainer is not a smaller film. It is a lesson with the erasing taken out, and it was found at a blackboard long before anyone had a frame rate.

```claude-exercise
//! task: Storyboard a ninety-second explainer with Claude for one idea your community needs (a fare, a yield, a dose, a rate), as a numbered list of shots with seconds, then have Claude Code implement it as a Manim scene using ValueTracker, always_redraw and Axes, and render it at low quality.
//! check: The storyboard names exactly one idea in one sentence at the top, and every shot either builds toward it or pays it off.
//! check: The rendered MP4 has a number on screen that is computed from a ValueTracker, not typed, and it changes continuously during a single self.play.
//! check: There is a hold of at least two seconds with no motion after the payoff.
//! hint: The teacher in Zaria erases nothing until the class has seen it; every object you create stays until the payoff is understood.
```

### Letter 36: On Remotion and the Film Written in React

Dear Reader,

Manim draws mathematics. For everything else that a film needs, titles, lower thirds, a product's name arriving with weight, a price board that counts up, the tool that has become the practitioner's choice is Remotion, and its idea is so simple that once you have heard it you will wonder why film was ever made any other way. A Remotion film is a React component. The component asks what frame it is, and it draws that frame. There is no timeline you scrub, no keyframe you drag. There is a function from the frame number to the picture, and the renderer calls it once per frame and photographs the result. Every piece of your knowledge of HTML and CSS, every letter of Part II, applies without translation, because a Remotion frame is a web page.

You begin with `npx create-video@latest`, which asks a few questions and leaves you a project. Inside it, two things matter. The first is a component. The docs' smallest one is this:

```typescript
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>The current frame is {frame}.</AbsoluteFill>;
};
```

`useCurrentFrame()` is the question "what frame is it?" and `AbsoluteFill` is an absolutely positioned div that fills its parent, laid out as a flex column, so that stacking several of them is how you layer a film. The second thing that matters is the registration, inside the root component that `registerRoot()` is given in `src/Root.tsx`:

```typescript
<Composition id="MyComposition" component={MyComposition} durationInFrames={150} fps={30} width={1920} height={1080} />
```

Read the numbers as a drummer would. Thirty frames per second, one hundred and fifty frames, so a five-second film, at full HD. Inside any component, `useVideoConfig()` hands you `{fps, durationInFrames, width, height}` so that nothing is hard-coded twice. Run `npx remotion studio` and a browser opens on your film with a scrubber; this is where you look. When it is right, `npx remotion render src/index.ts MyComposition out/film.mp4` writes the file, where the first argument is the entry file that calls `registerRoot` in your project, and the codec is H.264 unless you ask `--codec` for another; the list includes `h265`, `vp9`, `prores` and even `gif`.

Two functions turn the frame number into motion, and they are the easing letter made into code. `interpolate(frame, [0, 20], [0, 1])` maps frames 0 to 20 onto the range 0 to 1, so an opacity set to its result fades in over two-thirds of a second at 30 fps; add `{ extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }` and it holds at 0 before and 1 after instead of running past. `spring({ frame, fps, config: { stiffness: 100 } })` is the physical one: it returns the position of a mass on a spring released at frame 0, with mass 1, damping 10 and stiffness 100 by default, and because it is a real spring it overshoots and settles the way the dancer's mask does. Give it to a translate and the title lands with weight. Then `<Sequence from={30} durationInFrames={30}>` is how you place things in time: the docs put it exactly, every child that calls `useCurrentFrame()` inside a Sequence receives a value shifted by `from`, so a component written to animate from frame 0 can be dropped at frame 90 and will begin there, unchanged.

Now the Nollywood short. A friend in Asaba had a twelve-minute film called The Night Market and no title sequence, so this was the brief, into Claude Code inside the fresh Remotion project:

```text
In this Remotion project make a composition NightMarket, 1920x1080,
30 fps, 7 seconds. Dark indigo background #0b0a12. Two cards in
sequence: "Asaba Pictures presents" for the first 3 seconds, then
"The Night Market" for 4 seconds. Each title fades in over 20 frames
with interpolate (clamped) and rises into place on a spring, settling
with a slight overshoot. Serif, cream #f3e9d2, very large. Register it
in Root.tsx. Show me the component and the render command.
```

The component Claude wrote:

```typescript
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const Card = ({ text }: { text: string }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame, fps, config: { stiffness: 100 } });
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", backgroundColor: "#0b0a12" }}>
      <h1 style={{ fontFamily: "Georgia, serif", color: "#f3e9d2", fontSize: 150, opacity, transform: `translateY(${(1 - rise) * 80}px)` }}>
        {text}
      </h1>
    </AbsoluteFill>
  );
};

export const NightMarket = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={90}><Card text="Asaba Pictures presents" /></Sequence>
    <Sequence from={90} durationInFrames={120}><Card text="The Night Market" /></Sequence>
  </AbsoluteFill>
);
```

with `<Composition id="NightMarket" component={NightMarket} durationInFrames={210} fps={30} width={1920} height={1080} />` in Root.tsx. Read the one line of motion: `(1 - rise) * 80`. At frame 0 the spring is at 0, so the title sits 80 pixels low; as the spring rises to 1 the offset falls to 0, overshooting a little above its mark and settling, because that is what a spring with damping 10 does. The same `Card` is used twice at different times, and neither copy knows about the other; each simply asks what frame it is and is told a number that begins at 0 when its Sequence does. In the Studio I scrubbed to frame 95 and saw the second title low and faint, exactly as the arithmetic predicts, which is the pleasure of this tool: there is no mystery in a Remotion frame, because you can compute it on paper.

Before you render for a client, the licence, stated exactly. Remotion is free to use for individuals and companies up to three people. A company that does not qualify for that free licence needs a company licence, which the pricing page offers as Remotion for Creators at $25 per month per seat, or Remotion for Automators at $0.01 per render with a $100 per month minimum. The friend in Asaba is one person; the small studio that hires you may not be. Read the page before the invoice.

Here is the isomorphism, and it is in the courtyard of this book. When a masquerade with a dozen dancers performs, there is no dancer who keeps the troupe's time. The drummer keeps it, and every dancer hears the same beat and knows, from the count alone, where she must be. The one who enters at the twelfth bar does not count from the first bar of the night; she counts from her own entrance, and her steps are the same whether the elders called her in early or late. A dancer who kept her own clock would drift, and two who kept their own clocks would collide. Remotion is built on this principle and on nothing else. The frame number is the drum. `useCurrentFrame` is a dancer listening. `Sequence` is the entrance: it tells its children that their count begins now, so that a `Card` written to rise from frame 0 rises at frame 90 without knowing the number 90 exists. And because no component holds any state of its own between frames, the renderer can photograph frame 95 without having drawn frame 94, exactly as a dancer can be told "the twelfth bar" and take her place without dancing the first eleven. Film editors spent a century building timelines so that things would happen at the right moment. The courtyard had the answer all along: give everyone the same count and let each one listen.

What moves me is how little there is. A function from a number to a picture, a spring, a shifted count, and the whole vocabulary of the title sequence is yours, with every CSS skill you own carried across intact. The film was always a sequence of pages; Remotion is only the first tool honest enough to say so.

```claude-exercise
//! task: With Claude Code in a fresh `npx create-video@latest` project, build a two-card title sequence for a film, product or school event of your own: each card fades in with a clamped interpolate and settles on a spring, placed in time with Sequence, and render it with `npx remotion render`.
//! check: Scrubbing in `npx remotion studio` to the first frame of the second Sequence shows that card at the start of its own motion, low and faint, not already settled.
//! check: An MP4 exists in out/ whose length equals durationInFrames divided by fps, and it plays in a browser.
//! check: You can state which Remotion licence applies to you and why, in one sentence.
//! hint: Every dancer hears the same drum and counts from her own entrance; a component only ever asks what frame it is.
```

### Letter 37: On Sound, Subtitles and the Voice Under the Picture

Dear Reader,

A film without sound is a film the viewer has to work at, and a film without captions is a film some viewers cannot watch at all. Both are solved on the editor's bench with the tool you already know from Part III, and both are solved late, after the picture is locked, which is why they come here and not earlier. I shall give you the two operations, adding a voice or music under a picture and burning words onto it, and then the discipline that practitioners use to make sound and picture feel like one thing, which they call cutting to the beat.

First the mixing. You have `titles.mp4` from the last letter with no audio track, and `drums.mp3`, forty seconds of talking drum your cousin recorded. ffmpeg takes any number of inputs with repeated `-i`, and it has an option, `-shortest`, that the docs define exactly: finish encoding when the shortest output stream ends. So the shape of the command is a second input, the video copied through untouched, the audio encoded, and `-shortest` so the seven-second film does not become a forty-second one with a black screen. Claude Code wrote it so, and I pass it to you as the common form rather than a quoted one; each flag is documented, and you should run it on your own machine and check the result:

```bash
ffmpeg -i titles.mp4 -i drums.mp3 -c:v copy -c:a aac -shortest titled.mp4
```

`-c:v copy` is worth a sentence, because it is the editor's most valuable habit. Re-encoding video costs minutes and loses a little quality every time. Copying the stream costs seconds and loses nothing, and it is possible here because we are not changing a single pixel, only placing a sound beside them. Whenever an ffmpeg operation touches audio, trimming or subtitles aside, ask whether the video can be copied, and ask Claude the same: "can `-c:v copy` be used here, and if not, why not?" The answer teaches you where the boundary between the container and the picture lies.

Now the words. Captions can be carried two ways, as a separate track the player may show or hide, or burned into the pixels so that every player on earth shows them. For WhatsApp and the village hall's borrowed projector, burn them. The source is an SRT file, which is plain text you can write by hand or have Claude write from your script: a number, a time range with a comma before the milliseconds, the words, a blank line.

```text
1
00:00:00,500 --> 00:00:02,800
Asaba Pictures presents

2
00:00:03,200 --> 00:00:06,500
The Night Market
```

ffmpeg draws these onto the picture with the `subtitles` filter, which the docs describe as drawing subtitles on top of the input video using the libass library, and they note that your ffmpeg must have been configured with `--enable-libass` for it to exist; if yours was not, the filter's absence is the first thing the error will say, and Claude will tell you how to get a build that has it. The filter takes the file and, optionally, a style:

```bash
ffmpeg -i titled.mp4 -vf "subtitles=night.srt:force_style='Fontname=DejaVu Serif,PrimaryColour=&HCCFF0000'" captioned.mp4
```

The `force_style` string is in the style language of ASS subtitles, and the colour is written backwards, blue-green-red with an alpha in front, which is why that cream-looking value is `&HCCFF0000`; ask Claude to translate your hex into it rather than doing the reversal in your head. Because the filter changes pixels, `-c:v copy` is impossible here, and the video is re-encoded; do this step once, last, on the finished cut.

Now the discipline. Sound has a grid, and the grid is the beat. If your cousin's drumming is at 120 beats per minute, a beat lasts half a second, which at 30 frames per second is 15 frames and at 24 is 12. Every cut, every title's arrival, every spring's release that lands on a multiple of that number will feel inevitable, and every one that lands between beats will feel slightly wrong for a reason the viewer cannot name. So the editor works backwards from the sound: find the tempo, compute the frames per beat, and place events on beats. In Remotion this is one constant, `const beat = Math.round(fps * 60 / 120)`, and `Sequence from={beat * 6}`; in a Manim scene it is each play's duration chosen in beats; on the bench it is `-ss` and `-t` chosen in half-seconds. Trimming, since we are here: `-ss` on the input seeks to a position, `-t` sets a duration, `-to` an end position, so `ffmpeg -ss 00:00:04 -t 00:00:08 -i drums.mp3 -c copy eight-seconds.mp3` lifts eight seconds of drum beginning at the fourth. Ask Claude to find the first downbeat in the recording for you; it cannot hear, but it can write you a small Python script that finds the loudest onsets, and you can listen to confirm.

Captions as access deserves its own paragraph, because it is not a courtesy. A viewer who is deaf cannot hear your drums or your narrator; a viewer on a trotro with the phone on silent will not; a viewer whose first language is Hausa, watching your Yoruba narration, may follow the words better than the voice. Captions serve all three with one file. The rule of thumb practitioners use is that a caption should carry what a viewer would miss with the sound off, which includes the narration, the words of any song that carries meaning, and a bracketed note for a sound that matters: [talking drum rises]. Write the SRT at the same time as the script, not after the film; it is the same text in a different shape, and Claude will convert one into the other in a sentence if you give it the timings.

Here is the isomorphism, and it is the talking drum itself. At an Egungun outing the dancer is what the crowd watches, but the drum is what the dancer obeys, and the crowd, without knowing it, obeys it too. The drum is under the dance in two senses. It is under it in time: the dancer's foot lands on the drum's stroke, and a foot that landed between strokes would look, to everyone present, like a stumble. And it is under it in meaning: the dundun speaks the tonal language, and its phrases praise, warn, name and instruct, so that a listener who knows the tongue hears a text under the picture. The structural principle carries entire. The audio track is under the film in time, and the editor cuts to its beat as the dancer steps to the drum's stroke, because the grid is the sound's and the picture joins it. And the caption is under the film in meaning: the words the drum would have spoken, written where the deaf and the silent and the foreigner can read them. The talking drum was captions for a courtyard before there were screens, a second channel carrying the same meaning in another medium, for those who could receive it.

Picture and sound were married in the courtyard long before the cinema managed it, and the terms were the same: the sound keeps time, the picture keeps step, and the meaning travels on both at once so no one who came is left out. An editor's bench with two inputs and a filter is only that marriage written as a command.

```claude-exercise
//! task: Take any short MP4 you have made in this book, add a music or voice track under it with ffmpeg using -shortest, write a two-cue SRT for it with Claude, and burn the captions in with the subtitles filter.
//! check: The output plays with sound, and its length equals the shorter of the picture and the audio, not the longer.
//! check: The captions are visible in the pixels when the file is opened in a player with subtitles turned off.
//! check: At least one event in the picture (a cut, a title's arrival) falls on a beat of the music, and you can name the frames-per-beat you used.
//! hint: The drum is under the dance in time and in meaning; the audio sets the grid and the caption carries the words.
```
### Letter 38: On Delivery and the Many Screens

Dear Reader,

The film is finished and nobody has seen it, because a finished film is a file on your laptop, and the whole of this letter is about the distance between that file and a viewer's eye. The distance is longer than it looks. The same film must play on a projector in a village hall, on a phone held upright in a palm in a tro-tro, on a laptop in a Lagos office and inside a WhatsApp chat on a connection that drops every minute, and each of these is a different screen with a different shape, a different appetite for bytes, and a different set of rules about what it will accept. Delivery is the craft of making one film into the several files those screens need, and it is done, as ever, on the editor's bench with ffmpeg, with Claude writing and explaining the commands.

Begin with shape. A screen's shape is its aspect ratio, and three of them cover nearly everything: 16:9, the landscape of television and YouTube; 9:16, the portrait of a phone held as phones are held; and 1:1, the square. A film composed for one does not become the other by stretching; it becomes the other by cropping, which loses the sides or the top, or by padding, which adds bars, or, best, by composing again. YouTube's own guidance says, of vertical video, that the player adds the padding itself and that you should avoid adding padding or black bars directly to your video. The honest rule is this: if the film matters, compose it twice. In Remotion that is a second `Composition` at 1080 by 1920 reusing the same components with the layout changed, and the whole of the last three letters' work is a few lines different. In Blender it is `resolution_x` and `resolution_y` swapped and the camera moved. A film that was composed for the phone looks like it belongs there; a film that was cropped for it looks like what it is.

Now the words that every platform agrees on, and I take them from YouTube's published recommendations because they are the ones I could verify and because they are a good description of what plays everywhere: the container is MP4, the video codec is H.264, the audio codec is AAC-LC (YouTube also accepts Opus), and you upload at the frame rate you recorded, 24, 25 or 30 for standard, 48, 50 or 60 for high frame rate. YouTube lists its 16:9 sizes as 3840 by 2160 for 2160p, 2560 by 1440, 1920 by 1080, 1280 by 720, 854 by 480, 640 by 360 and 426 by 240, and recommends bitrates for standard frame rates of about 8 megabits per second at 1080p, 5 at 720p, and 35 to 45 at 2160p, with higher figures for high frame rate. Those numbers do a thing for you beyond YouTube: they tell you how large a file honestly needs to be. A ninety-second film at 1080p and 8 megabits per second is about 90 megabytes. At 720p and 5 megabits, about 56. That is the arithmetic of the next paragraph.

Because the phone in Kano does not want 90 megabytes, and the WhatsApp group will not thank you for it. I cannot give you WhatsApp's limits, because the company does not publish them where I could check, and they change; what I can tell you is the shape of a file that has played everywhere I have sent it, which is an H.264 MP4 with AAC audio and the `yuv420p` pixel format, at 720 pixels wide or less, and small. Test your own. The command that makes such a file from the master is the scale filter and the encoder's quality dial together, and Claude wrote it so:

```bash
ffmpeg -i film-master.mp4 -vf "scale=720:-2" -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -c:a aac film-720.mp4
```

Read it as the editor does. `scale=720:-2` sets the width to 720 and asks ffmpeg to compute the height to keep the aspect ratio, and the `-2` rather than `-1` is deliberate: the docs say that with `-n` the filter makes sure the computed dimension is divisible by n, and because video encoders are commonly unhappy with odd dimensions, `-2` is how you never hit an odd height by accident. `-crf` is libx264's constant-quality mode, which the docs define as setting the quality for constant quality mode; lower is better and bigger, and 28 is a fair trade for a phone. `-preset slow` spends more of your time to spend fewer of the viewer's bytes, which is the right trade for a file sent once and watched a thousand times. `-pix_fmt yuv420p` is the pixel format that, in practice, the widest range of players accept. Make the 1080p master with a lower `crf` and the same shape of command, and keep it; everything else is derived from it.

Then look at what you made before you send it. `ffprobe`, which ships alongside ffmpeg, prints a file's streams: the codec, the pixel format, the dimensions, the frame rate, the duration and the bitrate. Ask Claude Code to run `ffprobe film-720.mp4` and to read the output back to you in a sentence: "H.264, yuv420p, 720 by 1280, 30 frames per second, 8.9 seconds, 1.2 megabits per second, AAC audio." If any word of that sentence is not what you intended, you have caught it before the village did. This is the gauge of the delivery step, and it is the same gauge the Software Factory book taught for code: a command whose output is the proof.

A word about frame rate and sizes that keep files small, because the question comes up whenever a connection is slow. Halving the width quarters the pixels, so 720 wide costs a quarter of 1440 wide and looks nearly as good in a palm. Dropping the frame rate from 30 to 24 saves a fifth and looks like film. Shortening the film saves in proportion, and is usually the honest answer. What does not work is squeezing a 1080p film to a tiny bitrate at full size; the encoder will give you blocks and smears, and the viewer will blame your film rather than your arithmetic. Make the picture smaller before you make it cheaper.

Here is the isomorphism. When a Nollywood feature finished its run of screenings in the halls of Asaba and Onitsha, it went out again as discs sold from stalls at Idumota market and under the bridge at Upper Iweka, and the same film reached the viewer three ways: on the hall's projector, on the family's television and on a tiny screen in a tailor's shop between customers. The distributor did not send the hall's reel to the tailor. He made the film three times, in three shapes, each fitted to the screen it would meet and the money its viewer had, and a distributor who sent one shape to all three would have lost the hall to blur or the tailor to a disc that would not play. Delivery today is this same craft exactly, with ffmpeg as the duplicating house: one master, kept; several derived files, each composed or scaled and encoded for a screen and a connection; and a check on each before it leaves. The projector in the village hall wants the 1080p master or near it. The palm in the tro-tro wants 720 wide, portrait, small. The WhatsApp group wants the smallest thing that still looks like your film. Nothing in the film changes between them except its clothes, and the distributor at Upper Iweka would have understood every flag.

The pleasure of delivery is that it is the last step and the most measurable. Everything before it was judgement. This is arithmetic: a screen's shape, a connection's appetite, an encoder's dial, and a probe that tells you the truth. When the film plays in the hall and in the palm, the same frames reached two worlds, and you fitted it to both.

```claude-exercise
//! task: Take a finished film from this book and, with Claude Code and ffmpeg, make a 1080p H.264 master and a 720-wide version for phones using scale=720:-2, crf and yuv420p, then probe both.
//! check: `ffprobe` on each file reports H.264 video, yuv420p, even width and height, and AAC audio if the film has sound.
//! check: The 720-wide file is less than a third the size of the master and plays in a browser and on a phone.
//! check: You can say, from YouTube's published settings, what bitrate your master's resolution calls for and whether your file is near it.
//! hint: One master, several clothes; the distributor sends the hall a reel and the tailor a disc, and checks each before it leaves.
```

### Letter 39: On the Short Film and the Fortnight Shoot

Dear Reader,

Every tool of this book has now been placed in your hands one at a time, and a tool held alone teaches you its shape but not its use. This letter is the use. We shall make a short film from nothing to delivery with Claude Code, and I shall move quickly, because the point is not any one step but the passage between them: how a script becomes boards, boards become scenes, scenes become clips, and clips become a file that plays in a palm, with one person at the bench and a partner that never tires. The film is ninety seconds, for a tailoring shop in Kumasi that wants something to post before the Christmas rush. Call it The Last Stitch.

The project begins as a folder and a brief. `mkdir last-stitch && cd last-stitch`, and then, in Claude Code, a CLAUDE.md that the Software Factory book taught you to write: what the film is, who it is for, its length, its screens (16:9 for the shop's screen, 9:16 for WhatsApp), the tools of each station, and the rule that every render is first made small and looked at. Then the script, written in the chat in five minutes as six shots with seconds, exactly as the explainer letter taught, and saved as `script.md`. Shot 1, a dark workshop and a single bulb over a sewing machine. Shot 2, cloth unrolls across the table. Shot 3, the needle's rhythm, close. Shot 4, the finished kaftan turning. Shot 5, the shop's name arriving on a spring. Shot 6, the address and WhatsApp number, held. Six shots, ninety seconds, one idea: a thing made with care, by hand, in this city.

Storyboards next, and here the SVG letters of Part II earn their place in an unexpected way. Each shot gets one SVG, drawn by Claude from the script, a rectangle of the film's aspect with simple shapes placed where the subject will be, and these six files in `boards/` are the whole plan of the film at a cost of a minute each. They are not pretty and should not be; they answer only where things are and how large. Open them in a browser, screenshot the six together, and show Claude the sheet with the one question that matters at this stage: does the eye move through these six frames in a line, or does it jump? Fix the two that jump. You have now done, in a quarter of an hour, the work that saves a day of rendering, because every scene you build from here is built to a board that was already judged.

Now the stations, and the partner's role at each. Shots 1 and 4 are three-dimensional, the workshop and the turning kaftan, so they are Blender scenes written as Python and run headless, as Part V taught. For shot 1, Claude wrote a script in the shape you know: `read_factory_settings(use_empty=True)`, a plane for the table and a cube for the machine's body, a camera placed low and close, a single point light above where the bulb hangs, `scene.render.engine = 'BLENDER_EEVEE'`, and a `film_transparent` of `False` because this scene wants its own darkness. The animation is the bulb's slow swing, two keyframes with `keyframe_insert`, and the output `scene.render.filepath = "//out/shot1_####"` with `bpy.ops.render.render(animation=True)`. The run is the long command of this book:

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P shots/shot1.py
```

and because 360 frames of even a simple Eevee scene take longer than the Bash tool's default two-minute patience, Claude ran it with `run_in_background` and kept working on shot 5 while it rendered, checking `/tasks` for its progress. Before that, though, the smaller discipline: the first run had `resolution_percentage` at 25 and `frame_end` at 24, one second at a quarter size, and Claude read the first frame's PNG and reported that the bulb was out of frame. The camera was moved; the quarter-size second was rendered again; then and only then the full run. The frames became a clip on the bench:

```bash
ffmpeg -framerate 24 -i out/shot1_%04d.png -c:v libx264 -pix_fmt yuv420p clips/shot1.mp4
```

Shot 2 and shot 3 were CSS and canvas, the unrolling cloth a `transform` animation on a Kente pattern drawn as SVG, the needle a small canvas program with a `requestAnimationFrame` loop, each captured to frames by the Puppeteer script of Part III and assembled with the same ffmpeg line. Shots 5 and 6 were a Remotion composition, `LastStitchTitles`, 1920 by 1080 at 24 frames per second, with the shop's name on a `spring` and the address fading in by a clamped `interpolate`, rendered by `npx remotion render`. Each station produced a clip in `clips/`, and at each station the loop was the same: render small, look, correct, render full, probe.

Then assembly, and a confession about the bench. Joining clips in ffmpeg can be done more than one way, and the right way depends on whether the clips share a codec, size, frame rate and pixel format, which is exactly why every clip above was made with the same `libx264`, `yuv420p` and 24 frames per second. Claude wrote the join; I have not printed it, because I will not put a command in front of you that I have not checked letter by letter, and this is one where the form varies. Read Claude's command, ask it to explain each part, test it on the two shortest clips first, and probe the result: one video stream, 90 seconds, 24 frames per second, even dimensions. Then the sound, drums recorded in the shop, mixed under with the second input and `-shortest`; then the captions burned from an SRT written from the script; then delivery, a 1080p master and a 720-wide portrait cut from the second Remotion composition and a second set of boards composed for the phone. Twelve files in `deliver/`, each probed. The whole took an afternoon and an evening, most of it waiting for renders, and the tailor posted the portrait cut the next morning.

Here is the isomorphism, and it is the thing that made Nollywood possible. A feature shot at Asaba in a fortnight is not a miracle of haste; it is a miracle of stations. The script is locked before the first day. The production manager has the locations and the days on a sheet. Every role is known, the director of photography, the sound recordist, the continuity person with her notebook, the editor who begins cutting on day three while the shoot continues, and no one asks on the morning what they are for. The reason a fortnight suffices is that nothing is invented on set; everything was decided at the previous station, and each station hands the next a thing it can begin on at once. The structural principle is the pipeline of letter 6, now lived through rather than listed. Your script locked the shots. Your boards locked the frames. Each tool received a board and returned a clip of agreed shape. The bench received clips that already matched and had only to join them. And the partner at your side played, by turns, the production manager keeping the sheet, the operator running the long render in the background, the continuity person who noticed the bulb had left the frame, and the editor who began on shot 5 while shot 1 was still rendering. A studio is not a building. It is an order of stations, and one person can hold the order if the partner holds the tools.

I began this book saying that one person with a laptop in Kumasi could do what used to take a studio, and I did not mean it as encouragement. I meant it as a description of an afternoon, which you have now read. The mask was carved in Blender, the dancer was a frame counter in React, the drummer was a recording from the shop floor, and the courtyard was a WhatsApp group that watched it the next morning.

```claude-exercise
//! task: Make a short film of 30 to 90 seconds end to end with Claude Code for a real person or shop you know: script as shots with seconds, one SVG board per shot, at least two shots from different tools of this book (Blender, canvas or CSS captured, Remotion, Manim), clips assembled, sound under, captions burned, and a 720-wide delivery cut.
//! check: A `boards/` folder holds one SVG per shot and the clips match the boards in composition when viewed side by side.
//! check: Every clip was first rendered small or short and looked at before the full render, and the transcript shows at least one correction made from a still.
//! check: `ffprobe` on the delivery file reports a single H.264 yuv420p video stream of the scripted length, with audio, and the file plays on a phone.
//! hint: Nothing is invented on set; each station hands the next a thing of agreed shape, and the partner holds the sheet.
```
## Part VII: The Master's Eye

### Letter 40: On Taste, Reference and the Eye That Was Trained

Dear Reader,

We have reached the Part that cannot be installed. Everything before it was a tool, and a tool can be learned in a week. This Part is about the eye, which takes years, and I would be lying to you if I said Claude shortens the years. What it does is stranger and more useful: it makes the eye you already have act at once, and it makes every hour you spend training the eye pay twice, because an eye that can name what it sees can brief a partner that can make it. Taste, in this trade, is not a feeling. It is a vocabulary with a memory attached, and both can be built deliberately.

Begin with the memory, which practitioners call the reference board, and which is nothing more than a folder. Every time a picture stops you, a title card, a poster at Kejetia, a frame from Iwájú, a market stall's hand-painted sign, a stretch of animation in which something lands with exactly the right weight, you save it to the folder and you write one line beside it in a text file: what it is, and what it does that stopped you. Not "nice colours." The line is "two colours only, indigo and a cream that is almost yellow; the cream is used for less than a tenth of the area, so it reads as light falling on indigo rather than a second colour." That line is taste being built. The picture is the memory; the sentence is the vocabulary; and a board of a hundred such pairs is an education that no course sells. Keep the folder under version control with the rest of the project, so that it travels, and so that the project's history includes what it was looking at.

Now the vocabulary, because you cannot name what you have no words for, and the words of visual critique are few enough to learn in an afternoon. For the still: hierarchy, which element the eye finds first, second, third, and whether that order is the order you intend; contrast, of value more than of hue, because a picture that reads in greyscale reads everywhere; negative space, the emptiness that gives the full parts their weight; alignment, the invisible lines things sit on; scale, the difference in size that tells the eye what matters; and legibility, which is not a style but a duty. For motion, the drummer's letters gave you the rest: timing, the number of frames a thing takes; easing, the shape of its acceleration; anticipation and follow-through; weight; hold; and rhythm, the pattern of durations across a sequence, which is the difference between a film that breathes and one that pants. Twelve words. Learn to see each in the pictures on your board, and you will find that you can now say what is wrong with your own.

Here is where Claude enters, and it enters as a student first. Give it three pictures from your board, the ones you saved for the same reason, and ask the question a teacher asks: what do these three share? The brief is short:

```text
Here are three title cards I keep returning to. [Image #1] [Image #2]
[Image #3]. Do not describe them. Tell me what the three have in
common in hierarchy, contrast, negative space and type, in the
vocabulary of design critique, and tell me which one does it least
well and why.
```

What comes back is usually sharper than your own line in the text file, not because Claude has better taste but because it has read more critique and does not flatter itself. Read it against the pictures. Where you agree, you have a new sentence for the board. Where you disagree, you have found the edge of your own taste, and that is worth more than the agreement. Then turn the sentence into a brief for the next thing you make: "like the three cards in references/titles, two values only, the light colour under a tenth of the area, type aligned to the left third." That is the reference board working as the Kente weaver's cloth did in letter 5, with the difference that now you can say why the cloth is right.

Study the best deliberately, which means from more than one tradition. Watch the opening of a film from Triggerfish and ask where the eye is sent in the first second. Freeze a frame of Tinga Tinga Tales and count the colours. Look at Bruce Onobrakpeya's prints for how a dense surface still has hierarchy. Look at the Adinkra cloth of the Asante for how a grid of symbols is made to breathe by varying the spacing. Look at the Ndebele painted houses for contrast that reads from the road. Look, too, at the hand-painted barber's signs of Accra and Lagos, which solve legibility at distance with nothing but value and scale, and solve it better than most apps. Every one of these is a solution, and a solution named is a brief ready to be given.

Here is the isomorphism, and it is in the dye pits of Kofar Mata in Kano, which have been working for centuries. The indigo there is not a colour but a depth, and the depth is made by dipping the cloth, drying it, and dipping it again, as many times as the dyer judges it needs; the famous shimmering near-black is many dips, the sky blue is few. A young dyer sees indigo. The master dyer sees eleven dips or fourteen, sees that this cloth was pulled before its last immersion had taken, sees that the pit itself has gone weak and wants feeding. He did not acquire that eye by looking at a great deal of cloth. He acquired it by looking at a great deal of cloth while being told what he was looking at, by a master who stood beside him and said "that is twelve; feel how it sits," so that the seeing and the naming grew together. The structural principle is exact: taste is perception bound to vocabulary by repetition, and neither half alone will do. A board full of pictures without sentences is a dyer who has seen much and can say nothing, and so cannot teach, cannot brief, cannot correct. A head full of critique words without pictures is a dyer who has read about indigo. The reference board with its one-line notes is the apprenticeship at the pit's edge, and Claude, asked what three pictures share, is the master's voice saying "that is twelve."

I used to think taste was a gift given unevenly and withheld from most of us. I now think it is a pit that anyone may stand beside, if they will dip the cloth and say the number each time, and that we have been handed a companion who will say the number back until we hear it ourselves.

```claude-exercise
//! task: Start a reference board for your project: a `references/` folder with at least nine pictures you admire and a notes file with one sentence per picture saying what it does, in critique vocabulary; then give Claude three of them and ask what they share and which does it least well.
//! check: Every note names at least one of hierarchy, contrast, negative space, alignment, scale, legibility, timing, easing, weight, hold or rhythm, and none says only that it is nice or clean.
//! check: Claude's answer named a shared property you had not written, and you added it to the notes, or you can say why you rejected it.
//! check: The board is committed with the project so that it travels with it.
//! hint: Taste is seeing bound to naming by repetition; dip the cloth and say the number each time.
```

### Letter 41: On Critique and the Picture Judged From Across the Courtyard

Dear Reader,

The last letter built the eye. This one puts it to work on your own pictures, which is the hardest place to use it, because the maker is the one person who cannot see the work. You know what you meant, and you see what you meant, and the gap between the two is invisible to you alone. Critique is the craft of borrowing another eye, and the whole of this letter is the method practitioners have arrived at for borrowing Claude's, which is better than you expect in some ways and worse in others, and which must be arranged carefully so that it tells you the truth.

First, the mechanics, which you know from letter 4 and I only sharpen here. Claude sees a still. Paste the render into the chat, or in Claude Code write its path in the prompt or let the Read tool open the PNG, or let Claude take the screenshot itself through Claude in Chrome if you have it set up. A still of about a thousand pixels on a side is the right size: the token formula is the ceiling of the width over 28 times the ceiling of the height over 28, so a 1000 by 1000 image costs 1,296 tokens and is not resized, while a larger one is scaled down to the tier's limit anyway. Send the thousand-pixel still and keep the rest of your context for words. Know the limits too: counts are approximate, worse with many small things, and small or blurred text is read poorly, so when you want Claude to judge a caption, crop the caption and send the crop large, and when you want it to count the stars in a sky, do not.

Now the method, in four moves. The first is to ask for faults and only faults, numbered and few. The brief that works:

```text
[Image #1] is the title card for a tailor's film, meant to be read on a
phone in three seconds. Name the three strongest faults, in order of
harm, each in one sentence, using the vocabulary of hierarchy, contrast,
negative space, alignment, scale and legibility. No praise. No fixes
yet.
```

Three, not ten, because a list of ten faults is a list in which the important one is hidden. In order of harm, because you will fix the first and re-render, and the second may vanish with it. No praise, because praise is cheap and crowds out the sentence you need. No fixes, because a fix proposed before the fault is agreed anchors you on that fix. Read the three. If you agree with the first, you have your next change. If you disagree, say why, and you will usually find either that Claude saw something you had stopped seeing, or that it misread a detail, in which case the crop will settle it.

The second move is A against B. Make two versions that differ in one thing, the type size, the hold's length, the colour of the light, render both, and show both:

```text
[Image #1] and [Image #2] differ only in the size of the shop's name.
Which reads better on a phone from arm's length, and what does the
other one lose? One paragraph.
```

The one-thing rule is the whole value of this. Two versions that differ in three things produce an opinion; two that differ in one produce a finding. It is the experimental method of the sciences carried into the courtyard, and Claude is a good judge of it because it has no attachment to either version. For motion, the still will not do, and here the practitioner's trick is a contact sheet: five or six frames from the clip, pulled by ffmpeg at chosen seconds and placed side by side in one image, so that the arc of the motion is visible at a glance. Ask for the frames at the start of the move, a third of the way, the overshoot, the settle and the hold, and the sheet shows whether the easing is right better than the clip does, because the clip is gone in a second and the sheet stays.

The third move is the one that costs nothing and is most often skipped: a fresh chat. The chat in which you made the picture has heard you say what you wanted, has watched you approve the earlier version, and has produced the thing it is now asked to judge. It will judge it kindly, not from flattery but from context; it knows what you meant and sees what you meant, exactly as you do. So open a new conversation that knows nothing, give it the still and the brief above, and let it be the stranger. The difference in what comes back will teach you how much the first chat had been agreeing with you.

The fourth is to turn the critique back into a brief, and to close the loop by re-rendering and showing the result beside the version criticised. "Fault 1 was that the address competed with the name. [Image #1] is the new render; [Image #2] is the old. Is fault 1 fixed, and has anything got worse?" The second question is the one beginners omit. Every fix moves something, and the only way to know what it moved is to ask.

Here is the isomorphism, and it is the way a masquerade is actually judged. When the Egungun come out and the dancers fill the courtyard, the young men crowd close to see the carving and the cloth, and they see them well. But the elders sit on the far side, against the wall, and it is the elders whose verdict carries. They sit far for a reason. From across the courtyard the carving is invisible; what remains is what matters, whether the figure reads as a spirit from a distance, whether it moves with weight, whether the entrance lands on the drum, whether the eye of the whole crowd was led where it should go. The elders also judge as a council and not as kin: the carver's own family does not sit on that wall, because a father cannot see his son's mask. The structural principle is the whole of this letter. The thousand-pixel still is the far side of the courtyard, where the detail falls away and the composition is all that remains. The three faults in order of harm are the council's verdict, few and ranked. A against B is the two dancers sent out in turn so that the difference can be seen. And the fresh chat is the rule that kin do not sit on the wall, because the eye that watched the thing being made cannot judge it, however honest it means to be.

What the elders knew, and what this method only writes down, is that judgement is a matter of distance and of standing. Stand too close and you see the work; stand across the courtyard and you see the picture. We have been given a judge who will sit against the far wall whenever we ask, and who has not met the carver.

```claude-exercise
//! task: Take a render you are fond of and run the four moves on it: three faults in order of harm from a fresh chat, an A/B that differs in one thing, a re-render, and the before-and-after check.
//! check: The fresh chat's first fault differs from, or is more severe than, what the original chat said about the same still.
//! check: Your A and B differ in exactly one property and you can name it.
//! check: After the fix, Claude confirmed the first fault is gone and you asked, and recorded, whether anything got worse.
//! hint: The elders sit across the courtyard and are not the carver's kin; the thousand-pixel still and the fresh chat are that wall.
```

### Letter 42: On Performance, Access and the Picture That Costs the Viewer Nothing

Dear Reader,

A moving picture is a gift, and like every gift it has a cost that falls on the receiver. It costs bytes on a connection the viewer pays for by the megabyte. It costs frames the viewer's phone must draw, and battery the phone must spend to draw them. It costs attention, which the viewer may not have to spare, and for some viewers it costs their balance, because motion on a screen can make a person ill. The master's eye sees the viewer as well as the picture, and this letter is about making the picture cost the viewer nothing they did not agree to pay. I shall use this library's own front door as the case throughout, because it was built on exactly these rules and you can read every line of it.

Begin with bytes. The sky on the Letterverse's front page is a three.js scene, several hundred stars and the lines between them, and its script and the data behind it are not small. Nobody on a slow connection should receive it unasked. So the page does not load it unasked; it loads a photograph of the same sky, `art/sky-960.webp` or the 1920 version depending on the screen, and the live scene only where it is cheap. The rule is written in the page itself, and I quote it:

```javascript
const net = navigator.connection || {};
const cheap = still || (matchMedia('(pointer: fine) and (min-width: 761px)').matches
  && !matchMedia('(prefers-reduced-motion: reduce)').matches
  && !net.saveData && !/(^|-)(2g|3g)$/.test(net.effectiveType || '')
  && !!document.createElement('canvas').getContext('webgl2'));
```

Read the conditions as a list of guests. A fine pointer and a wide screen: this is a laptop, not a phone, so the pixels are worth the draw calls. No request for reduced motion: the viewer has not asked to be spared movement. No data saver, and no connection reporting itself as 2G or 3G: the viewer is not paying dearly for every byte. And WebGL2 present, so the scene can be drawn at all. Fail any one of these and the viewer keeps the photograph, which is the same sky, taken from the same scene, and which costs a few tens of kilobytes. The viewer who sees the still has not been given less. They have been given the picture in the form that costs them nothing, and the live version was never the point; the map of the library was.

Then frames, which are the second currency. A page that animates `transform` and `opacity` is cheap, because the browser can move those on the compositor, in their own layer, without repainting the page beneath; a page that animates `width` or `margin-left` or `font-size` forces a layout on every frame and will stutter on a phone that was bought for its price. This you know from Part II, and the discipline here is only to insist on it in the brief: "animate only transform and opacity." Use `will-change` sparingly; the documentation's own warning is not to apply it to too many elements, because overusing it can cause the page to slow down, which is the opposite of its purpose. And load the heavy thing late: the interactive labs in this library's silicon book are not started when the page opens but when the reader scrolls to them, so that a reader who stops at letter three never pays for the wafer in letter twenty. Ask Claude to build every heavy figure that way, started on arrival in view, stopped when it leaves.

Then the viewer's body, which no budget measures but every host respects. The rules exist and have names. WCAG 2.2's criterion 2.2.2, Pause, Stop, Hide, at Level A, says that any moving, blinking or scrolling content that starts automatically, lasts more than five seconds and is presented in parallel with other content must have a mechanism for the user to pause, stop or hide it, unless the movement is essential. Criterion 2.3.1, Three Flashes or Below Threshold, also Level A, forbids content that flashes more than three times a second. And the operating systems give every viewer a switch, on macOS under System Settings, Accessibility, Motion, Reduce motion, on iOS under Settings, Accessibility, Motion, on Android under Remove animations, which the page receives as `@media (prefers-reduced-motion: reduce)`. The right response to that switch is the one the sky makes: not a slower animation but the still, which is why letter 12 called the still the designed fallback and not the failure. Every animation in your brief should carry the sentence "and under prefers-reduced-motion, show the final frame."

Then the viewer who cannot see the picture, or cannot see it well. A canvas is nothing to a screen reader. The sky's canvas carries `aria-hidden="true"`, and the meaning of the page is in a heading that reads "The Letterverse" and a sentence that says every star is a book and the lines are the paths between them, so a blind reader learns what the picture says without the picture. Every `<img>` should carry alt text that says what the picture is for, not what it contains, "the library's books drawn as stars, grouped by wing" rather than "a dark image with dots." Every film carries captions, as the sound letter taught. And the Blender figures in the silicon book sit in a `<figure>` with a `<figcaption>` that states the point of the picture, so that the reader who skips the picture still receives the sentence it was drawn to make.

Here is the isomorphism, and it is the first duty of a host anywhere between Dakar and Dar es Salaam. When guests come to a compound for a naming or a funeral, the host does not serve one dish. The host knows that an elder's teeth will not manage the tough meat and makes sure there is something soft; knows that a guest from the north will not eat what a guest from the coast relishes; knows that a child must be fed before the speeches and a nursing mother given water first; knows, without being told, which guest has the illness that forbids sugar. A host who served one dish to all and said "this is what we eat" would not be a host but a cook, and the guests who left hungry would remember it. The structural principle is identical to the page's. The viewer on 2G, the viewer who gets dizzy, the viewer on a cheap phone, the viewer who cannot see: each is a guest, and the picture that serves them all is not one picture but one meaning served several ways, the live sky and the photograph of it, the animation and its final frame, the figure and its caption. The gating code at the top of this letter is the host standing at the door, looking at each guest, and choosing the dish before the guest has to ask. And notice the deepest part of the principle: the guest with the soft dish has not been given less. The host's purpose was that every guest should eat, and every guest did.

I find it a good thing that the most technical letter of this Part should end at a feast. Performance and access are usually taught as constraints, as the price of the picture. They are not. They are the picture's manners, and a picture with manners reaches the village and the palm and the reader who cannot see it, which is more than the cleverest shader ever did alone.

```claude-exercise
//! task: Take an animated page or figure you have built in this book and, with Claude, give it manners: a still or final frame under prefers-reduced-motion, a load that waits until the figure is in view, only transform and opacity animated, and alt text or a caption that states the figure's point.
//! check: With Reduce motion switched on in your operating system, the page shows a still or final frame and nothing moves for more than five seconds.
//! check: The figure's script does not load or start until it is scrolled into view, confirmed in the browser's network or console view.
//! check: Every animated property in the CSS or code is transform or opacity, and every image or canvas has alt text or a caption that says what it is for.
//! hint: The host serves one meaning several ways and chooses the dish at the door; the still is a dish, not a failure.
```

### Letter 43: On the African Studio and the Pictures Not Yet Made

Dear Reader,

I want to speak plainly in this letter, because the subject deserves it and because the moment does. Africa has always had its animators; what it has not had, until roughly now, is the means for one of them to work alone. Consider what exists, at the level everyone knows. Iwájú, the series set in a future Lagos, was made by Kugali, a pan-African studio, together with Disney. Triggerfish in Cape Town has made features and series that travelled the world. Tinga Tinga Tales came out of Nairobi and took the folktales of East Africa, in the painting style of the Tanzanian Tingatinga school, to children on several continents. Magic Carpet Studios in Lagos makes animation for the Nigerian market and beyond. Bino and Fino, the series about two Nigerian children, was made because its creator wanted African children to see themselves. These are real, they are good, and every one of them was made the way animation has always been made: by a studio, with many hands, over a long time, at a cost that only a studio could meet.

Now consider what this book has shown you. One person, with Claude Code open and a laptop of modest means, made a ninety-second film in an afternoon and an evening. The mask came from Blender, the titles from Remotion, the explainer from Manim, the motion on the page from CSS and the canvas, the sound and the delivery from ffmpeg, and the eye from a reference board and a fresh chat. None of those tools is new. What is new is that the instructions for all of them can be written by a partner that knows them better than most practitioners, and that the partner can look at the result. The studio did not become unnecessary. It became optional for a whole class of work that used to require it: the product film, the explainer, the title sequence, the market board, the school's results reveal, the logo that lands with weight, the thirty-second story for a WhatsApp group. This is the class of work that African businesses and teachers and storytellers need in the thousands and have mostly done without.

Let me do the arithmetic honestly, because enthusiasm without numbers is how projects fail. A ninety-second film at 24 frames per second is 2,160 frames. If a frame of a simple Eevee scene renders in two seconds on your laptop, the full render is a little over an hour; a Cycles scene at thirty seconds a frame is eighteen hours, which is why the render letters taught you to judge at a quarter of the resolution and a fraction of the frames before committing the night. Remotion and Manim render far faster for their kind of picture, minutes rather than hours for a title sequence or an explainer. The critique loop has a cost too, and it is smaller than people fear: a 1000 by 1000 still costs 1,296 tokens, and at Opus 5.5's published input price that is about half a cent per image, so fifty rounds of looking cost about a quarter of a dollar in image tokens; on Haiku 5.5, a fraction of that. The text around the images costs more than the images. As for the tools, Blender has been free to download for as long as most of its users have been alive; Manim is installed with pip; GSAP, since version 3.13, is free including all its plugins and for commercial use; the Motion library is MIT; Remotion is free for individuals and companies of up to three people, and above that has the licence of letter 36. Your laptop is the studio's only capital expense, and you already own it.

I will not pretend the arithmetic is all. The eye takes years, as the last three letters said, and the story takes a storyteller, and no partner supplies either. What the partner supplies is the removal of the wall between having an eye and a story and being able to show them. For sixty years that wall was the studio: the software licences, the render farm, the specialists, the months. A teacher in Zaria with an idea for a lesson could not make the film. A tailor in Kumasi with a beautiful shop could not have a title sequence. A griot's grandson in Bamako with the lineages in his head could not draw them in moving sand for the world. Each of these can now be made in an afternoon by the person who has the idea, and that is not a small change in who gets to make pictures. It is a change in who the pictures are about.

So let me say what is waiting, because the stories are not the problem and never were. The epics stand unanimated: Sundiata and the founding of Mali, the Kingdom of Kongo, the migration of the Zulu, the walls of Benin, Queen Amina of Zazzau, Yaa Asantewaa and the golden stool. The trickster cycle of Anansi could fill a thousand shorts and has filled perhaps a dozen. The Dogon cosmology is a sky waiting for a shader. And beside the epics, the present: the MoMo agent whose kiosk is the bank of a whole street, the okada rider who knows the city as a map, the market women who set a price without a screen, the Suame mechanic who rebuilds an engine from memory, the children who learn under a mango tree. Every one of these is a ninety-second film that a single person can now make, and the explainers that African life needs are a longer list still: compound interest for the susu, the dose on the clinic's wall, the fare, the yield, the vote. There are not too few stories. There have been too few hands, and the hands have just been multiplied.

Here is the isomorphism, stated without ornament because the plan of this letter asks for plainness. When the Nollywood pioneers in the early years took up the video camera, the industry that resulted was not a worse Hollywood. It was a different thing, made possible by one fact: the camera and the editing deck had become cheap enough that a producer in Surulere could own them, and so the stories that got made were the stories of Surulere, told to Surulere, in its own tongues and at its own pace, and they travelled because they were true. The structural principle repeats exactly now. The means of making moving pictures has crossed the threshold from institution to individual, as the camera did, and what follows the threshold is not imitation but a new body of work about the people who now hold the means. The Nollywood editor of letter 17 who was curious about code is standing where the first video producers stood, and the pictures not yet made are the same kind of pictures theirs were: local, urgent, abundant, and unlike anything the studios would have chosen.

I have no awe to offer at the end of this letter but the plain fact itself, which is awe enough. The tools are on your laptop. The partner is in your terminal. The stories are in your head and your grandmother's. Nothing between them remains but the afternoon.

```claude-exercise
//! task: Write a one-page plan with Claude for a short film you could make with this book's tools about a story or a need from your own town: the idea in one sentence, six shots, the tool for each, and the render arithmetic (frames, seconds per frame, total hours) done honestly.
//! check: The arithmetic shows the total render time in hours for the final quality and for a quarter-resolution preview, and the preview is under ten minutes.
//! check: Every tool named is one you have already run in an earlier exercise of this book.
//! check: The plan names who will watch the film and on what screen, and that screen's delivery shape appears in it.
//! hint: The camera crossed from institution to individual once before, in Surulere; the stories that followed were about the people who held it.
```

### Letter 44: On the Door to the Written Word and the Next Book

Dear Reader,

Every book in this series ends at a door, and the door at the end of this one opens onto the oldest craft of all. We have spent forty-three letters on pictures, and I want to end by observing something that was true the whole time and that you may not have noticed: every picture in this book began as writing. The brief was writing. The storyboard was writing. The SVG, the stylesheet, the Blender script, the Manim scene, the Remotion component, the ffmpeg command, every one of them was a text, and the critique that improved them was a conversation. The moving picture, in the hands of a partner that writes, is a branch of the written word, and the next book of this series, Letters on the Written Word, is about the trunk.

Let me give you a glimpse of what that book teaches, so that you can see where this one has been leading. The first subject is voice, which is to writing what easing is to motion: the shape of the thing rather than its content. A partner that writes can write in any voice, and so the question is no longer whether it can produce prose but whether you can describe the voice you want precisely enough to recognise it when it arrives and to say what is wrong when it does not. That description, a page of principles with examples, is the written equivalent of the reference board, and the next book spends several letters on building one. The second subject is structure: the plan of a long work, laid out before a sentence is written, as the storyboard was laid out before a frame, so that each part knows what came before it and what it must hand on. The third is sources, which is the hardest and the one most often done badly. A partner that writes fluently will write fluently about things that are not so, and the discipline that answers this is the one the Software Factory book taught for code: a gauge set before the work, in writing, a sheet of verified facts drawn from the primary sources on the day of writing, against which every claim in the finished text is checked, with anything unverified left out rather than hedged into plausibility.

You are holding the case. This library is sixty-one books and more than two thousand letters, every one of them written in the voice you have been reading, and it was made by the method I have just sketched. There is a document that states the voice in five principles with examples of each. There is, for every book, a plan that gives each letter a line: its title in the pattern that becomes a recall question, its concept, its isomorphism, its grounding. There is, for books that make claims about tools, a fact sheet built against the official pages before writing begins, marking each claim verified, supported or unknown, and the rule that only the first may be stated. Several writers take the plan and write their parts in parallel, as the stations of a shoot work in parallel, and a verifier script runs over the result and refuses any letter whose exercise is malformed, as the formatter hook of the Software Factory book refuses an unparsable file. Then the critique loop: a fresh reader that has not seen the plan, asked for the three strongest faults in a letter, in order of harm. Nothing in that method is special to books. It is the method of this book, with words where the pictures were.

What should you expect of a partner in writing, having worked with one in pictures? Expect the same strengths and the same limits translated. It is excellent at structure, at consistency across a long work, at carrying a voice once the voice is described, at drafting a hundred variations of a paragraph so you can choose. It is weak exactly where it was weak in pictures: at knowing what is true without being given the means to check, at judging its own work from inside the conversation that made it, and at wanting anything, which is your part. The reference board becomes the voice document. The storyboard becomes the outline. The thousand-pixel still becomes the page read in a fresh chat. The gauge becomes the fact sheet and the verifier. And the awe is the same, because a book, like a film, is a thing that moves in time inside the reader, one page at a time, at a rate the writer sets.

Here is the isomorphism, and it is in the libraries of Timbuktu. The manuscripts that survive there, hundreds of thousands of them, on law, astronomy, medicine, mathematics, poetry and faith, were not the work of lone authors. They were the work of a chain. A scholar composed. A copyist, trained for years in a hand that anyone across the Sahel could read, copied, and the copy's beauty was part of its authority. A commentator wrote in the margins, extending and correcting, so that a single page carries the voices of three centuries. And binding the whole was the isnad, the chain of transmission, which named each person through whom a text or a saying had passed, so that a reader in Djenné could judge how far to trust a line by knowing who had carried it and from whom. The structural principle is the method of the written word with a partner. The voice document is the copyist's training, the hand that makes the work recognisable and trusted. The plan is the scholar's composition, laid down first. The critique in the margin is the fresh reader. And the fact sheet with its sources is the isnad, the chain that says of each claim where it came from and who verified it, without which fluency is only fluency. Timbuktu knew that a text's authority is not in its eloquence but in its chain, and the next book is about forging that chain for every page you make with a partner who has eloquence to spare.

So I leave you at the door with a sentence for the other side of it. Every picture you made in this book was a text that could be read, and the eye that judged it was yours. Every text you will make in the next was always a picture, a shape in time that moves inside a reader, and the eye that judges it will be yours as well. Go through; the room is the same.

```claude-exercise
//! task: Before the next book, write one page with Claude about the film or figure you made in letter 39 or 43, in a voice you describe first in five principles with an example each, with every factual claim in it checked against a source you name.
//! check: The voice description exists as a separate text with five principles and five examples, written before the page.
//! check: Every claim of fact in the page carries a source you opened yourself, and at least one claim was removed because you could not verify it.
//! check: A fresh chat that saw neither the voice description nor the drafting was asked for the page's three strongest faults, and you changed at least one thing because of it.
//! hint: The isnad names who carried each line; a page with a partner needs the same chain for every claim.
```

## Epilogue: On the Picture That Was Always a Text

Dear Reader,

Let me draw the whole arc once, in a page, the way the griot smooths the sand at the end and draws the lineage again in a few strokes so that the listeners carry the shape home.

We began with light and time: a still, shown again and again at a rate, becomes a life in the eye of the one who watches, and the drummer's beat, the easing of the dancer's foot, the weight that the eye infers from acceleration, were found in the courtyard long before they were found in a studio. We learned that Claude does not paint, and that this is the whole of its power: it writes the picture as a text and it can look at the result, so that every picture it makes can be read, revised and argued with. Then the living page, where SVG is a drawing made of words, where the carver's line is a path, where SMIL and CSS let the picture move itself with nothing but a few attributes, and where the guest who is easily dizzied is given the still as a kindness designed and not a failure endured. Then the captured frame: the canvas, the particles in the Harmattan light, the recorder that catches the frame in flight, the editor's bench where ffmpeg turns frames into films and films into the small pictures that cross a slow bridge. Then the third dimension, a stage lit by one lamp, the carved and the painted, the eye that walks, the sky of this library drawn as points and shaders, and the budget of the phone in Kano. Then the render farm, a workshop run entirely by letter, where a scene is clay remade every morning from a script, where materials are dyed in nodes and light is priced in samples, and where the carver looks twice. Then the explainer and the film: the griot's sand in Manim, the drummer's count in Remotion, the talking drum under the dance, the film fitted to the hall and to the palm, the fortnight shoot done in an afternoon. And last the master's eye: taste as seeing bound to naming, critique from across the courtyard, the host who feeds every guest, the studio that one person can now be, and the door to the written word.

Here is the truth I asked you to carry, and I state it once more, bare. The picture Claude makes is a text. You can read it; you can read every line of it; and so the picture is never a mystery delivered to you but an argument you can follow, correct and own. And the eye that judges that picture is yours. No partner supplies it, no tool replaces it, and every letter of the last Part was a way of making it see better. Between the text you can read and the eye that judges it there is no third thing. That is the whole method, and it is a very old one.

Because consider the mask. In a compound in Oyo, three centuries ago, a carver took a block of wood and gave it a face, and the face did not move. It was a still. Then a dancer put it on and a drummer gave him a beat and the still became a spirit for the length of a song, in the eyes of a crowd who knew, every one of them, that it was wood, and were moved anyway. In a browser in Kano tonight a shader is drawing a sky, a few hundred points placed by a golden angle, and the points do not move either; the frame moves, sixty times a second, and the eye does the rest, and the reader who knows perfectly well that it is arithmetic is moved anyway. The same law governs both, and it was not invented by either. Time given to a still makes a life. The carver found it, the drummer found it, the first person to spin a zoetrope found it, the shader finds it again every sixteen milliseconds. A law that shows itself in wood and in light, in a courtyard and in a graphics card, in a tongue three centuries old and in one not three years old, is not a trick of either medium. It is a property of time and of the eye, there to be found by anyone who looks, and the One who arranged that a still should live when given time is, I think, worthy of love for that alone.

Go and make the pictures. They are texts, and you can read them; and they will move, because you gave them time.
