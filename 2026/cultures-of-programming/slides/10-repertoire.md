- title: Cultures of Programming - Part 10 - Disciplinary repertoire of software engineering

****************************************************************************************************
- template: title
- class: blue
- background-image: img/part10/tarpit-crop-blue.jpg

# Disciplinary repertoire<br> of software engineering
## Cultures of Programming &mdash; Part 10

---

**Tomas Petricek**, Charles University, Prague  

_<i class="fa fa-envelope"></i>_ [tomas@tomasp.net](mailto:tomas@tomasp.net)  
_<i class="fa fa-globe"></i>_ [https:/<span style="margin:0px 0px 0px -12px">/</span>tomasp.net](https://tomasp.net)  
_<i class="fa-brands fa-bluesky"></i>_ [@tomasp.net](https://bsky.app/profile/tomasp.net)    

****************************************************************************************************
- template: subtitle

# Software engineering
## Searching for a language

----------------------------------------------------------------------------------------------------
- template: content

![](img/part10/profit.jpg)
![](img/part10/manmonth.jpg)

**Managers** - How to stay in control of software?  
**Engineers** - What can reliably be built and how?

----------------------------------------------------------------------------------------------------
- template: lists

# Unlocking profit potential

![](img/part10/profit.jpg)

## McKinsey report

- Republished in trade magazines
- "A slightly ominous note for infor-<br>mation processing management"

## Computer efforts in trouble

- Paper processes automated
- Unclear what next with computers
- Managers need to be in control, not specialists!

----------------------------------------------------------------------------------------------------
- template: image

![](img/part10/ibm360.jpg)

# IBM System/360

New family of IBM computers with a single operating system

---

**Managed by F Brooks**  
Over-budget, delayed  
Many attempts failed...
Eventually success!

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller nologo

![](img/part10/manmonth.jpg)

# Fred Brooks (1975)

Reflections on software engineering & management

**Series of essays**

- Communication in teams
- Software complexity
- Conceptual integrity
- Iterative development
- Information management

What are fundamental facts about the discipline?

----------------------------------------------------------------------------------------------------
- template: icons

# Software engineering
## Disciplinary repertoire

- *fa-subscript* Mathematics gives facts about algorithms
- *fa-circle-user* Engineering involves humans and uncertainty!
- *fa-comments* Develops language and argument forms
- *fa-rocket* Debates about defense, failed systems
- *fa-brain* Rigorous informal reasoning

****************************************************************************************************
- template: subtitle

# Repertoire
## Defense systems

----------------------------------------------------------------------------------------------------
- template: image

![](img/part10/sdi.jpg)

# Missile defense

**SAGE (1950s)**  
Detecting bombers

**BMEWS (1960s)**  
Detecting ICBMs early
Known false alarm  

**Safeguard (1970s)**  
Automatic response
Can it actually work?

**SDI (1980s)**

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger2x

# Engineering discussions

![](img/part10/bmews.jpg)

## Early difficulties
- SAGE development
- BMEWS moon detection

## Political opposition
- Union of Concerned Scientists

## Technical opposition
- ICBM defense is too technically complex to work
- But what are the scientific reasons?

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { font-size:38pt; } h2 { font-size:30pt; color:#2C68AC; }
   blockquote { margin:0px; }

# Underestimates and Overexpectations
## ABM: An Evaluation of the Decision to Deploy an Antiballistic Missile System (Licklider, 1969)

**Little documented evidence on past experience**

---

> [C]omplex software subsystems can be "mastered" ... and made to provide
useful and effective service if they can be developed progressively, with the
aid of extensive testing ...and if they can be operated more or less continually
in a somewhat lenient and forgiving environment.

----------------------------------------------------------------------------------------------------
- template: lists
- style: h1 { font-size:36pt; letter-spacing:-1px }
- class: bigger

# Computer Professionals Against ABM (1971)

![](img/part10/safeguard.jpg)

## Should be abandoned

"...because its control computer  
will not be able to perform the  
complex job assigned to it."

## Pattern of development

- Task cannot be defined  
  (unknown countermeasures)
- Realistic testing impossible
- Cannot be developed through evolution

----------------------------------------------------------------------------------------------------
- template: content
- class: nologo
- style: img { float:right; max-height:480px; margin-left:40px; } p { margin-bottom:30px; }

# Joseph Weizenbaum

![](img/part10/arguments.jpg)

Computer systems can only become reliable if “the environment ... has a
change rate smaller than that of the [computer] system itself.”

Missile defence “environment is actively hostile and destabilising by intent,”
the software could not keep up with its changing requirements.

**Convergence is logically impossible.**

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger2x

# What is a sufficient argument?

![](img/part10/jw.jpg)

## Herbert Bright

- Past experience not sufficient for claims about the future
- Does not violate known physical or mathematical law  

## Joseph Weizenbaum

- Strong suspicion of a computing professional
- Not obliged to give a mathematical proof

----------------------------------------------------------------------------------------------------
- template: lists
- style: h1 { letter-spacing:-1px; font-size:36pt; }

# Software Aspects of Strategic Defence Systems

![](img/part10/sdi.jpg)

## David L. Parnas (1985)
- Member of Panel on Computing in Support of Battle Management
- Comments on his resignation

## ICBMs will remain a threat
- **Analog systems** &mdash; safety analysis
- **Discrete systems with repetition** &mdash; reduction
- **Discrete non-repetitive systems** &mdash; problem!

----------------------------------------------------------------------------------------------------
- template: icons

# Arguments
## Disciplinary repertoire

- *fa-weight-hanging* Distinct from mathematics and physics
- *fa-comment* Not just beliefs and opinions!
- *fa-indent* Logical arguments about system nature
- *fa-bullseye* Environment, evolution, complexity

****************************************************************************************************
- template: subtitle

# Repertoire
## Nature of software

----------------------------------------------------------------------------------------------------
- template: image

![](img/part10/360console.jpg)

# IBM 360

**OS/360 system**  
Multiple programs  
and time-sharing

**Project delays**  
From $40m to 500m
1000 people, 60 h/w

**What makes managing software projects hard?**

----------------------------------------------------------------------------------------------------
- template: content
- style: img { max-width:780px;}

**Adding manpower to a late software project makes it later**  

---

![](img/part10/work.png)

**Problems cannot be perfectly sub-divided**  
Communication between parts $n*(n-1)/2$  
As $n$ grows, communication dominates

----------------------------------------------------------------------------------------------------
- template: icons

# Observations
## The Mythical Man-Month

- *fa-puzzle-piece* Conceptual integrity comes from one mind
- *fa-trash-can* Throw one away & second system effect
- *fa-book* Sharing information and project workbook
- *fa-floppy-disk* Programming systems product is 10x harder

----------------------------------------------------------------------------------------------------
- template: content
- class: nologo
- style: h1 { font-size:38pt; } img { max-width:520px; float:right; margin:40px 0px 40px 20px; }

# There is No Silver Bullet

![](img/part10/bullet.svg)

**Essential complexity**  
Concepts themselves

**Accidental complexity**  
Imperfect tools

---

**No way to gain 10x**
Essential complexity already dominates

Tooling improvement  
has only small effect

----------------------------------------------------------------------------------------------------
- template: subtitle

# Repertoire
## Software evolution

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part10/lifecycles.png)

# Meir Lehman

**Empirical evidence**  
Analysis of OS/360  
How large systems evolve?

**Classification of programs**  

- S (specification)
- P (program)
- E (environment)

Hopes all systems  
will become "S".

----------------------------------------------------------------------------------------------------
- template: icons

# E-programs
## What makes them hard

- *fa-robot* Mechanize human or societal activity
- *fa-film* In doing so, they transform the activity
- *fa-seedling* Systems co-evolve with the environment
- *fa-square-check* Not "correctness" but "pleasantness" (Dijkstra)

****************************************************************************************************
- template: largeicons

# Disciplinary repertoire

- *fa-book-bible* **Limits and basic facts**  
  What is essential engineering knowledge?
- *fa-industry* **Developed through experience**  
  Missile defence, large software systems
- *fa-spell-check* **Language of engineering culture**  
  Logical arguments with informal entities

****************************************************************************************************
- template: subtitle

# Cultures of Programming
## [<i class="fa fa-house"></i> Home](/) &nbsp;&nbsp;  [<i class="fa fa-arrow-right"></i>Continue to Part 11](11-methodologies.html)
