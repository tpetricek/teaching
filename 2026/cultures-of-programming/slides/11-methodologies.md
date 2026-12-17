- title: Cultures of Programming - Part 11 - Software development methodologies

****************************************************************************************************
- template: title
- class: blue
- style: h2 em { font-style:normal; letter-spacing:-8px; }
- background-image: img/part11/mitre-blue.jpg

# Software development methodologies
## Cultures of Programming &mdash; Part _11_

---

**Tomas Petricek**, Charles University, Prague  

_<i class="fa fa-envelope"></i>_ [tomas@tomasp.net](mailto:tomas@tomasp.net)  
_<i class="fa fa-globe"></i>_ [https:/<span style="margin:0px 0px 0px -12px">/</span>tomasp.net](https://tomasp.net)  
_<i class="fa-brands fa-bluesky"></i>_ [@tomasp.net](https://bsky.app/profile/tomasp.net)    

****************************************************************************************************
- template: subtitle

# Management
## Industrial software production

----------------------------------------------------------------------------------------------------
- template: content

![](img/part11/sage.jpg)

**Semi-Automatic Ground Environment (SAGE)**  
Largest software system written by far (1950s)

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part11/production.png)

# Production of Large Computer Programs

(Benington, 1956)

Separate specification, coding and testing phases

Testing in isolation to  
match specifications

**Largely unknown!**

----------------------------------------------------------------------------------------------------
- template: content
- style: img { max-height:400px; }

![](img/part11/cartoon.png)

**Industry crisis and managerial response (1960s)**  
Growing demand and limited workforce  
Training, education, team structuring

----------------------------------------------------------------------------------------------------
- template: icons

# Industry crisis
## Managerial response

- *fa-industry* Industrialize the programming process
- *fa-hat-wizard* Move away from black art of programming
- *fa-cogs* Programmer as a controlled unit
- *fa-user-tie* Harlan Mills' Chief Programmer Teams

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part11/nato.jpg)

# NATO Conferences on Software Engineering

(1968, 1969)

Systems software makers  
languages, operating systems

**From formal models to programming methodology**

Disagreement on what next!

----------------------------------------------------------------------------------------------------
- template: image
- class: larger

![](img/part11/waterfall.png)

# Waterfall

Development as a series of phases

---

**Multiple origins**

Air Force hardware manuals, systems development lifecycle, MITRE

----------------------------------------------------------------------------------------------------
- template: icons
- style: h2 { letter-spacing:-1.5px; font-size:32pt; }

# Royce (1970)
## Managing the Development of Large Software Systems

- *fa-water* Waterfall misattributed and named later
- *fa-diagram-project* Typical product of managerial culture
- *fa-x-ray* Royce agrees, but suggests improvements
- *fa-file-invoice-dollar* Having to go back is too expensive!

----------------------------------------------------------------------------------------------------
- template: image
- class: larger

![](img/part11/twice.png)

# Do it twice!

**Learn from a small pilot version of critical components**

Later described by Fred Brooks as
"throw one away"

----------------------------------------------------------------------------------------------------
- template: image
- class: larger

![](img/part11/customer.png)

# Involve the customer early

**Hold project reviews throughout, not just hand off at the end**

Participatory design and Agile methods

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part11/boys.jpg)

# Contentious history of computer programmers

---

**Continual industry crisis**

...in one of the most profitable industries of all time!

Useful narrative to maintain?

Struggle for control between managers, engineers & hackers

****************************************************************************************************
- template: subtitle

# Management
## Revisiting the development process

----------------------------------------------------------------------------------------------------
- template: image
- class: nologo

![](img/part11/spiral.png)

# Spiral model

**Barry Boehm**

- Academic background
- Popularized Waterfall
- Industry expert

---

**Managerial project**

Process with diagram, milestones, deliverables

**Risk management drives the process**

----------------------------------------------------------------------------------------------------
- template: lists
- style: .body img { position:relative; top:-40px; }

# Christiane Floyd

![](img/part11/floyd.jpg)

## Scandinavian approach
- Two field trips in 1986
- Participatory design and unions
- Inspired Human-Computer Interaction

## Development process

Software Technology for Evolutionary Participative
System Development (STEPS)

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part11/outline.png)

# Paradigm change

**Product-oriented**

Following NATO conferences  
Built according to specification
Specification assumed

---

**Process-oriented**

Emerges from communication, learning, evolution

---

**Humanistic process**  
Early and unknown

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { letter-spacing:-1px; font-size:38pt; } img { float:right; max-width:500px; }

# The New New Product Development Game

![](img/part11/canon.jpg)

_Harvard Business Review,   
Takeuchi, Nonaka (1986)_

**Old sequential process won't get the job done**

New products at Fuji, Honda, Canon, Xerox

---

[Like rugby] where a team tries to go the distance  
as a unit, passing the ball back and forth.

----------------------------------------------------------------------------------------------------
- template: image

![](img/part11/scrum1.png)

# SCRUM develop&shy;ment methodology

(Schwaber, 1995)

**Adapted for software**

Compared with waterfall and spiral

- More responsive
- Flexible teams

----------------------------------------------------------------------------------------------------
- template: content
- style: img { max-width:700px; } h1 { font-size:40pt; margin-bottom:20px; }

# SCRUM development methodology

![](img/part11/scrum2.png)

**Flexible and adaptable, but managerial**  
Same problems as Floyd, but different thinking  
Process gets refined and specific in the 2000s

****************************************************************************************************
- template: subtitle

# Engineering
## Taking over the process

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part11/xp.png)

# eXtreme Programming
(Kent Beck, 1999)

**Engineering perspective**

Immediate feedback  
known from Smalltalk

Based on experience from Chrysler Comprehensive Compensation System (C3)

----------------------------------------------------------------------------------------------------
- template: icons

# eXtreme Programming
## Development practices

- *fa-code* Coding as the key activity throughout
- *fa-user-tag* "Customer" an actual employed person
- *fa-keyboard* Pair programming, refactoring, legibility
- *fa-circle-check* Write tests before any code (TDD)

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger2x

# TDD as a scientific method

![](img/part11/optics.jpg)

## Hypothesis testing loop
- Hypothesis, experiment, observation, conclusion
- Write test, let it fail,  
  implement, refactor

## Theory falsification
- Tests cannot prove correctness
- Program as the best possible hypothesis

----------------------------------------------------------------------------------------------------
- template: content
- style: img { max-height:400px; }

![](img/part11/agile.jpg)

**Agile software development (2001)**  
TDD, XP, Scrum, Agile represent a new approach  
Well-paid consultants from UK and US  
Many ideas described by Christiane Floyd

****************************************************************************************************
- template: largeicons

# Methodologies

- *fa-chart-line* **Looking for reliable and rigorous practice**  
  From industrial factories to the scientific method

- *fa-diagram-project* **Managerial team structuring diagrams**  
  Typical artifact of the culture

- *fa-microchip* **Cultures struggle for control**  
  From hackers to managers and later engineers

****************************************************************************************************
- template: subtitle

# Cultures of Programming
## [<i class="fa fa-house"></i> Home](/) &nbsp;&nbsp;  [<i class="fa fa-arrow-right"></i>Continue to Part 12](12-types.html)
