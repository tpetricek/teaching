- title: Cultures of Programming - Part 14 - Origins of object-oriented programming

****************************************************************************************************
- template: title
- class: blue
- style: h2 em { font-style:normal; letter-spacing:-8px; } h1 { letter-spacing:-1px;}
- background-image: img/part14/nygaarddahl-blue.jpg

# Origins of object-oriented programming
## Cultures of Programming &mdash; Part _14_

---

**Tomas Petricek**, Charles University, Prague  

_<i class="fa fa-envelope"></i>_ [tomas@tomasp.net](mailto:tomas@tomasp.net)  
_<i class="fa fa-globe"></i>_ [https:/<span style="margin:0px 0px 0px -12px">/</span>tomasp.net](https://tomasp.net)  
_<i class="fa-brands fa-bluesky"></i>_ [@tomasp.net](https://bsky.app/profile/tomasp.net)    

****************************************************************************************************
- template: subtitle

# Simula
## Origins of objects

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { font-size:38pt; letter-spacing:-1px; }
    img { float:right; margin:0px 0px 0px 20px; max-height:380px; }
    li { color:#2C68AC; margin-bottom:10px;}

# Programming Languages (Sammet, 1969)

![](img/part14/sammet.jpg)

**IX Specialized Languages**

---

1. **Scope of Chapter**
2. **Languages for Special Application Areas**
   (Machine tool control, Civil engineering, Logical design, Digital simulation of block diagrams, Compiler)
3. **Specialized Languages across Application Areas** -
   Discrete simulation (DYNAMO, GPSS, SIMSCRIPT, OPS,<br>
   SOL, MILITRAN, <span style="color:#153374;font-weight:400;">SIMULA</span>, SIMSCRIPT)

----------------------------------------------------------------------------------------------------
- template: image
- style: h1 { font-size:28pt; margin-top:20px; }

![](img/part14/reactor.jpg)

# Kristen Nygaard

Nuclear reactor compu&shy;tations, Monte Carlo, opetations research

# Ole-John Dahl

"Expert programmer" working on an Algol-like programming language

----------------------------------------------------------------------------------------------------
- template: icons
- style: li { margin-bottom:5px !important; margin-top:5px !important; }

# Simula
## Origins of the language

- *fa-clock* First ideas in 1960, started in 1963
- *fa-computer* Support from Univac in 1962
- *fa-earth-europe* Algol favored by Dahl and Europe
- *fa-puzzle-piece* "Elegant and powerful" concepts of Algol
- *fa-shoe-prints* From SIMULA "I" (1961-65) to SIMULA 67

----------------------------------------------------------------------------------------------------
- template: code
- class: simulademo
- style: pre code { font-weight:200; } { font-weight:900; } p strong { letter-spacing:-0.5px; }

```text
system Airport Departure :=
  arrivals, counter,
  fee collector, control, lobby;

customer passenger (fee paid) [500];
  Boolean fee paid;

station counter;
  begin accept (passenger)
    select: (first)
    iff none: (exit);
  hold (normal (2, 0.2));
  route (passenger) to:
    (if fee paid then control
     else fee collector)
end;
```

# SIMULA before "I"

<script>
window.onload = function() {
document.querySelectorAll(".simulademo pre code").forEach(el => {
  const esc = el.textContent.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const esc2 = esc.replace(/\b(class|ref|virtual|procedure|activate|delay|go to|system|customer|Boolean|station|begin|end|if|then|else)\b/g, "<strong>$1</strong>");
  el.innerHTML = esc2.replace("iff", "if");
});
}
</script>

**Discrete event simulation**

Network of stations managing customers

Primitives like `hold` control event timing

----------------------------------------------------------------------------------------------------
- template: lists

# SIMULA I (1965)

![](img/part14/nygaard-dahl.jpg)

## More general model
- **Activity** "is a class of processes described by the same declaration"
- **Process** "is one dynamic instance of activity declaration"

## Remote accessing problem

- Safe access to remote process state
- `inspect <proc> when <passanger> do ...`  
  `when <staff> do ... otherwise ...`

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x nologo
- style: .body1 img { max-width:360px !important; }

![](img/part14/simula67.png)

# Towards objects

**Activities outlive the call**

- Call creates an instance
- Replace stack-based block allocation with dynamic

**Record handling**

- Access using the `.` operator
- Inspired by Hoare

**Prefixing and virtual quantities**

----------------------------------------------------------------------------------------------------
- template: code
- class: simulademo
- style: pre code { font-size:16pt; font-weight:200; } p strong { letter-spacing:-0.5px; }

```text
Process class machine
    (inq. outq. own crane);
  ref(head)inq. outq;
  ref(crane)own crane;
  virtual: procedure service:
  begin
  ref (order) served; real setup time;
  procedure service;
      hold (setup time +
        served.processing time);
work:
  if inq. empty then passivate
  else begin served: - inq. first;
  served. out; service;
  served. into(outq);
  activate own crane
    delay message time end;
  go to work
  end machine;
```

# SIMULA 67

Concepts renamed!

Activities $\rightarrow$ **classes**   
Processes $\rightarrow$ **objects**

**Prefixing "builds pro&shy;perties into the new  
class declaration"**

Prefixing and virtual methods "last minute extensions"

----------------------------------------------------------------------------------------------------
- template: icons

# Simula
## Inventing objects and classes

- *fa-circle-radiation* Rooted in mathematical simulation problems
- *fa-file-lines* Links to Algol and mathematical culture
- *fa-arrow-up* Concepts evolve from concrete to abstract
- *fa-layer-group* Stack frame becomes stand-alone object
- *fa-shapes* Procedure becomes a class

****************************************************************************************************
- template: subtitle

# Smalltalk
## Rethinking objects

----------------------------------------------------------------------------------------------------
- template: image
- style: h1 em { font-style:normal; font-weight:200; }

![](img/part14/bisociation.png)

# Origin story<br> _As told by Kay_

**The Act of Creation** (Arthur Koestler, 1964)
Theory of creativity

Tension when two ways of thinking intersect

---

**Simula rooted in Algol**  
vs. **Kay's grand visions**

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger2x
- style: img { margin-top:-20px !important; }

# Flex language and system

![](img/part14/flex.png)

## Personal computer (MSc)

- Inspired by LINC project
- "Simple yet powerful" notation inspired by Algol tradition

## ARPA influence (PhD)

- Tablet-based GRAIL system
- Objects in philosophy
- User interaction and<br> graphical interfaces

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part14/babel.png)

# Mathematical influences

**The idea of one universal language has failed**  

Extensible languages with fixed core and extension facilities?

---

**Shaped thinking about Flex**

Object as a syntax-directed interpreter of messages

----------------------------------------------------------------------------------------------------
- template: lists
- style: h1 { font-size:38pt; letter-spacing:-1px; }
- class: nologo

# Personal Computer for Children of All Ages

![](img/part14/dynabook.png)

## Dynabook project at PARC

- Personal computer vision
- Manage all personal information needs
- Accommodate diverse ideas

## Air Force reports (1965)

[We] will be able to build a machine the size of a cigarette package.
The individual may .. use communication satellites ..
graphical communications, allowing widely separated Air Force elements
to discuss plans, documents, maps, etc.

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part14/smalltalk72.png)

# Smalltalk 72

**Extensible language**

Object as a message parser  
Problem with conditionals  
`if (> a 10) (setq a 0)`


---

**Glimpse of the future**

- Objects and classes
- Interactive environment

----------------------------------------------------------------------------------------------------
- template: content
- class: noborder nologo
- style: img { float:right; }

# Smalltalk 72 principles (1976)

![](img/part14/principles.png)

Every entity in Smalltalk’s world is called an object. Objects can remember
things and communicate with each other by sending and receiving messages.

---

Every object belongs to a class (which is also an object).
The class handles all
communication (...) for every
object which belongs to it.

----------------------------------------------------------------------------------------------------
- template: lists

# Smalltalk 74

![](img/part14/ooze.png)

## Things not quite right

- Smalltalk 72 does not support inheritance (prefixing)
- Classes and activation   
  records not real objects

## Revisions in Smalltalk 74

- Simpler model, but harder to implement
- Object Oriented Zoned Environment  
  virtual memory (OOZE)

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part14/smalltalk76.png)

# Smalltalk 76

Implemented in Smalltalk 74  
Inheritance and subclasses   
Modern Smalltalk syntax

---

**Led by Dan Ingalls**

Compiled for "true commercial speed"

Kay "not completely thrilled"

****************************************************************************************************
- template: subtitle

# Cultures
## Early cultures of Smalltalk

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller
- style: h1 { letter-spacing:-1px; font-size:30pt; }

![](img/part14/pdm.png)

# Personal Dynamic Media

(Kay and Goldberg, 1977)

**Humanistic culture**

Focus on children  
and education

**Media theory**

Framed as an adap-  
table meta-medium

----------------------------------------------------------------------------------------------------
- template: image

![](img/part14/turtle.png)

# Smalltalk 72

**Humanistic culture**

- Inspired by LOGO
- Turtle graphics
- "Accessible" notation

----------------------------------------------------------------------------------------------------
- template: content
- style: pre { padding:20px; margin:40px 80px 40px 0px;}

# Smalltalk SYSDEFS (circa 1975)

```text
HEREWITH A SOMEWHAT WHIMSICAL ANNOTATED VERSION OF
SYSDEFS. ANNOTATIONS ARE IN ITALICS. WHILE IT IS
HOPED THAT THIS WILL PROVIDE SOME ELUCIDATION OF
THE CODE ESCAPES, OBSCURITIES WILL NO DOUBT PERSIST.
THE ANNOTATIONS ARE INTENDED TO BE BUT DIMLY LIGHTED
MARKERS ON THE ROAD TO TRUE ILLUMINATION.
```

**Bootstrap file to setup the system**  
Written in Smalltalk language itself  
Hacker writing style akin to HACKMEM

----------------------------------------------------------------------------------------------------
- template: lists

# Three cultures of Smalltalk

![](img/part14/byte.jpg)

## Humanistic (early 70s)
"Computer for Children of All Ages"  
Learning and educational focus

## Hacker (late 70s)
Experimentation tool at Xerox PARC

## Engineering (80s-90s)
From Tektronix to IBM Visual Age  
Test-driven development, design patterns

****************************************************************************************************
- template: largeicons
- style: h1 { letter-spacing:-1px; font-size:41pt; }

# Origins of object-oriented programming

- *fa-chart-line* **Mathematical culture and applications**  
  Simulation domain and direct Algol links

- *fa-handshake-angle* **Idea of objects allows collaboration**  
  Interpreted differently by different cultures

- *fa-gauge-high* **Struggles about central values**  
  Correctness vs. usability vs. efficiency

****************************************************************************************************
- template: subtitle

# Cultures of Programming
## [<i class="fa fa-house"></i> Home](/) &nbsp;&nbsp;  [<i class="fa fa-arrow-right"></i>Continue to Part 13](13-enterprise.html)
