- title: Cultures of Programming - Part 15 - The enterprise age of object-orientation

****************************************************************************************************
- template: title
- class: blue
- style: h2 em { font-style:normal; letter-spacing:-8px; }
- background-image: img/part15/tektronix-blue.jpg

# The enterprise age of object-orientation
## Cultures of Programming &mdash; Part _15_

---

**Tomas Petricek**, Charles University, Prague  

_<i class="fa fa-envelope"></i>_ [tomas@tomasp.net](mailto:tomas@tomasp.net)  
_<i class="fa fa-globe"></i>_ [https:/<span style="margin:0px 0px 0px -12px">/</span>tomasp.net](https://tomasp.net)  
_<i class="fa-brands fa-bluesky"></i>_ [@tomasp.net](https://bsky.app/profile/tomasp.net)    

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { font-size:34pt; letter-spacing:-1px; } h2 { font-size:30pt; margin-top:-30px; }
    img { float:right; max-width:400px; margin:-40px 0px 60px 20px; } p { letter-spacing:-0.5px;}

# The Computer Revolution has not Happened Yet
## Alan Kay, OOPSLA 1997

![](img/part15/kay.jpg)

---

I've been shown some very strange-looking pieces of code over the years by various people, that they have said is OOP code, and actually, I made up the term object-oriented, and I can tell you I did not have C++ in mind.

_[Laughter and applause]_

----------------------------------------------------------------------------------------------------
- template: icons

# Alan Kay
## The Computer Revolution has not Happened Yet

- *fa-mug-hot* C++ and emerging Java reshaped the concept
- *fa-floppy-disk* "Many of the same feelings about Smalltalk"
- *fa-globe* How to build complex systems that evolve
- *fa-dna* Biological systems and ARPANET

****************************************************************************************************
- template: subtitle

# Object-orientation
## Establishing the concept

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x
- style: p { line-height:1.25em; }

![](img/part15/businessweek.jpg)

# What is object oriented programming?

(Rentsch, 1982)

"Everyone will be in favour of it. Every
manufacturer will promote his products as supporting it. Every manager will pay lip service to it.
Every programmer will practice it (differently). And no one will know just what it is."

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part15/ecoop88.jpg)

# Three schools of OO

**Scandinavian school**   
Theoretical footing by making analogies with physics

**American school**  
Pragmatic - does it work and how to make it better?

**British school**  
Struggles to treat programs as mathematical entities

----------------------------------------------------------------------------------------------------
- template: lists
- style: ul { margin-bottom:25px; }

# Objects and abstract data types

![](img/part15/liskov.jpg)

## Two SIMULA follow-ups (Kay)
- **Abstract data types** &mdash; better old thing
- **Messaging** &mdash; new thing

## Abstract data types in Clu
- "Defines a class of abstract objects"
- Entities defined by their operations

## Establishing terminology
- Simula, Clu, Alphard, Lisp (late 1970s)
- Ada claims "object-orientation" without inheritance

****************************************************************************************************
- template: subtitle

# Object-orientation
## Engineering perspectives

----------------------------------------------------------------------------------------------------
- template: content
- style: img { float:right; max-width:270px; margin-left:30px; }

# Ada and object-orientation

![](img/part15/ada.gif)

During the eighties the use of the “object-oriented” buzzword changed; one
now implies “object-oriented programming” features such as “inheritance,”
which are even dangerous in high-integrity systems.

<br>

**Rooted in engineering culture**  
Flexibility needs to be controlled  
Ada loses to C++ and others in 1990s

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x
- style: pre code { color:#2C68AC; } pre { background:inherit; }

![](img/part15/eiffel.jpg)

# Eiffel (Meyer, 1986)

**Assertions to build "industrial grade" software components**

```text
put(v:like first; i:INTEGER) is
  require
    idx_large_enough : i >= 1;
    idx_small_enough : i <= count;
  deferred
  ensure
    not empty
end
```

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part15/cpp.jpg)

# C++ language

**Bjarne Stroustrup**  

Impressed by SIMULA concepts during his PhD in Cambridge

Reimplemented in BCPL for performance reasons

---

**Never again to attack a problem with unsuitable tools!**

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger

# From C with Classes to C++

![](img/part15/bell.png)

## C with Classes (1979)

- Classes with single inheritance
- All calls resolved statically
- Implemented via translation to C

## C++ language (1983)

- Virtual function support
- C programmers won't accept slow language!
- Zero overhead for unused features

----------------------------------------------------------------------------------------------------
- template: content
- class: two-column nologo
- style: img { max-height:300px; margin-left:30px !important; } p { font-size:24pt; line-height:1.2em; } h1 { font-size:40pt; margin-bottom:40px; }

# Changing culture of C++

**C++ in the 1980s**
![](img/part15/release.png)


*Adding engineering prin-  
ciples to hacker language*

"There never was  
a C++ paper design"

---

**C++ after 1986**

![](img/part15/iso.png)

*Engineering focus with managerial structure*

Standard governed by JTC1/SC22/WG21 committee

****************************************************************************************************
- template: subtitle

# Object-orientation
## Enterprise Smalltalk

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part15/blue.jpg)

# Blue book (1983)

Adele Goldberg convinces Xerox to release Smalltalk

**First trusted partners**  
HP, DEC, Intel, Tektronix

Companies that can build  
a machine to run it

Uses Xerox Alto's clever microcoded processor

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger

# Smalltalk at Tektronix

![](img/part15/tektronix.jpg)

## Tektronix company

- Electronics manufacturer   
- Implemented on regular machines
- "1 hour to render welcome screen"

## Magnolia workstation

- Not implemented  
  "according to the book"
- Marketed as AI workstation in 1984

----------------------------------------------------------------------------------------------------
- template: icons

# Tektronix
## Engineering with Smalltalk

- *fa-computer* Powerful software development system
- *fa-building* Maths, expert systems, CAD, 3D
- *fa-user-group* Ward Cunningham, Kent Beck collaboration
- *fa-brands fa-wikipedia-w* Ideas on XP, design patterns, wiki

----------------------------------------------------------------------------------------------------
- template: lists

# The rise of commercial Smalltalk

![](img/part15/visualage.jpg)

## ParcPlace Systems
- Goldberg and L Peter Deutsch
- Later becomes VisualWork

## Digitalk
- Run Smalltalk on 8086 DOS
- Later Visual Smalltalk Enterprise

## IBM VisualAge Smalltalk
- Natural successor to COBOL for many

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part15/java.gif)

# Java (1995)

Sun failed to agree on licensing terms with ParcPlace Systems

**Oak programming system**

- Portable virtual machine
- Applets for the web

**The Better Way is Here Now**

----------------------------------------------------------------------------------------------------
- template: content
- class: two-column nologo
- style: .body img { max-width:180px; margin-left:30px; }

# Object-oriented methodology

**How do you design   
software using objects?**

Objects as active actors   
Responsibilities of objects

![](img/part15/doos.png)

---

**From objects to software development processes**

Objects support requirements analysis, team structuring

![](img/part15/uml.png)

****************************************************************************************************
- template: largeicons

# Struggle for control over a concept

- *fa-subscript* **Mathematical origins of objects**  
  SIMULA's roots in Algol and mathematical modelling

- *fa-child-reaching* **Humanistic era of Smalltalk**  
  Personal dynamic media and new kind of literacy

- *fa-jet-fighter* **Engineering view of Ada and C++**  
  Reliability needs control, not malleability

- *fa-chart-diagram* **Managerial team structuring mechanism**  
  UML and new development methodologies

****************************************************************************************************
- template: subtitle

# Cultures of Programming
## [<i class="fa fa-house"></i> Home](/) &nbsp;&nbsp;  [<i class="fa fa-arrow-right"></i>Continue to Part 16](16-aesthetics.html)
