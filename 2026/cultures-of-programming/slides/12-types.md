- title: Cultures of Programming - Part 12 - Different kinds of types in programming

****************************************************************************************************
- template: title
- class: blue
- style: h2 em { font-style:normal; letter-spacing:-8px; }
- background-image: img/part12/filling-blue.png

# Different kinds of types in programming
## Cultures of Programming &mdash; Part _12_

---

**Tomas Petricek**, Charles University, Prague  

_<i class="fa fa-envelope"></i>_ [tomas@tomasp.net](mailto:tomas@tomasp.net)  
_<i class="fa fa-globe"></i>_ [https:/<span style="margin:0px 0px 0px -12px">/</span>tomasp.net](https://tomasp.net)  
_<i class="fa-brands fa-bluesky"></i>_ [@tomasp.net](https://bsky.app/profile/tomasp.net)    

----------------------------------------------------------------------------------------------------
- template: image

![](img/part12/wadler.jpg)

# Are types invented or discovered?

---

**Curry Howard correspondence**

Propositional logic  
<span style="margin-left:100px;">$\Longleftrightarrow$</span>  
Types in $\lambda$-calculus

---

**Aliens would be able  
to understand Haskell**

----------------------------------------------------------------------------------------------------
- template: lists
- style: h2 { letter-spacing:-1px;} .eq {margin:30px 60px;} h1 { margin-bottom:20px;}

# Curry Howard correspondence

![](img/part12/pat.png)

## Derivation rules in logic

<div class="eq">

$\dfrac{\vdash A\quad \vdash B}{\vdash A \wedge B}
\qquad\dfrac{A \vdash B}{\vdash A \rightarrow B}$

</div>

## Tuples correspond to conjunction
Given $A$ and $B$, we can derive $A \wedge B$  
If we have $A$ and $B$ we can construct a tuple $A \times B$

## Function corresponds to implication
If we can derive $A$ from $B$,  $A$ implies $B$  
Function $A \rightarrow B$ computes $B$ from $A$

----------------------------------------------------------------------------------------------------
- template: lists

# Would aliens understand types?

![](img/part12/arrival.jpg)

----------------------------------------------------------------------------------------------------
- template: lists

# Would aliens understand types?

![](img/part12/arrival.jpg)

## Philosophy of mathematics
- Work on foundations of mathematics
- Maths $\neq$ programming language
- Embodied experience

## More interesting aliens
- **Heptapods from Arrival (2016)**  
  Circular language and lack of directionality
- **The planet from Lem's Solaris**  
  Single sentient being, lacks multiplicity

----------------------------------------------------------------------------------------------------
- template: icons

# Types
## Origins in programming

- *fa-not-equal* Types to avoid paradoxes in logic
- *fa-atom* Types in early scientific languages
- *fa-table* Data types in business oriented languages
- *fa-trowel-bricks* Abstract data types for modularity

****************************************************************************************************
- template: subtitle

# Types
## Avoiding logical paradoxes

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x
- style: ol { margin-left:440px; }

![](img/part12/types.png)

# Liar paradox in logic

Frege admits $p(x) \leftrightarrow \neg x(x)$

- If $p(p)$ then $\neg p(p)$
- If $\neg p(p)$ then $\neg\neg p(p) = p(p)$

---

**No self-application with types!**

1. Individuals
2. Classes of individuals
3. Classes of classes of ...

Arguments must  
be of a lower type

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger2x
- style: .body img { margin-top:-100px !important; }

# Typed lambda calculus

![](img/part12/simple.png)

## Untyped $\lambda$-calculus

- Foundation alternative to sets
- Admits the equivalent of $p \leftrightarrow \neg p$
- Using fixed point combinators!

## Simply typed $\lambda$-calculus
- Primitive type symbols $\iota$ and $o$
- Type of function $\alpha\beta$ greater than $\alpha$ and $\beta$
- Eliminates paradoxes, but restricts the model

----------------------------------------------------------------------------------------------------
- template: icons

# Logical origins of types

- *fa-pen-fancy* Solve the same problem in logic and $\lambda$-calculus
- *fa-computer* Before any digital programmable computers
- *fa-heart-crack* Lambda calculus failed as maths foundation
- *fa-mask* Simply typed $\lambda$-calculus initially ignored
- *fa-brain* Types are only relational &mdash; no meaning!

****************************************************************************************************
- template: subtitle

# Types
## Evaluating expressions in two modes

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part12/fortran.png)

# Types in FORTRAN

**Used in a commonsense way**

"32 types of statements"

"Two types of variable: fixed point (..) and floating point."

Fixed point variables are distin&shy;guished by the fact
that their first character is I, J, K, L, M, or N.

----------------------------------------------------------------------------------------------------
- template: image
- class: larger

![](img/part12/modes.png)

# Variables

Fixed or floating point are **modes**

Partly determined by function naming

----------------------------------------------------------------------------------------------------
- template: icons

# Modes
## Variable "types" in FORTRAN

- *fa-toggle-off* Possibly a flag in the language translator
- *fa-keyboard* Hacker trick to make the translator work
- *fa-square-binary* What the type means is essential
- *fa-calendar-days* Term 'mode' will continue to be used

----------------------------------------------------------------------------------------------------
- template: content
- style: img { float:right; }

![](img/part12/acm-gamm.png)

# IAL / Algol

**Adopts 'type' after Zurich 1968 meeting**

Integers, real numbers and Booleans

Subscripted variables for working with arrays

*No hint of link to logic*

****************************************************************************************************
- template: subtitle

# Types
## Storing business records

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger

# Alternative history of types

![](img/part12/receptacle.png)

## Scientific computing

- Floating and real numbers
- Arrays and matrices

## Business computing

- Digitizing paper records
- Electronic filing cabinet
- Data structure on tapes

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part12/univac.png)

# Business-oriented programming

**Remington Rand**  
Grace Hopper    
FLOW-MATIC (1957)

**IBM 701**    
Bob Bemer    
COMTRAN (1957)


**Inspired COBOL!**

----------------------------------------------------------------------------------------------------
- template: lists

# COMTRAN programs

![](img/part12/ps.png)

## Structured as three divisions

- Environment, Procedure, Data

## Structuring the data

The `DATA DIVISION` is concerned with information from files, data which are developed
during the program and placed into working storage...  
**The basic concept used in the data  
organisation is that of 'logical record'**

----------------------------------------------------------------------------------------------------
- template: content

![](img/part12/comtran.png)

**IBM Commercial Translator manual**     
Total payroll spending and spending per department

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger2x

# Business and scientific computing

![](img/part12/ejcc.png)

## Two distinct communities
- Association for Computing Machinery (ACM)
- SHARE user group
- Committee on Data Systems Languages (CODASYL)

## Joint Computer Conferences
- Western and Eastern (WJCC, EJCC)
- Meeting of the two communities!

----------------------------------------------------------------------------------------------------
- template: lists

# Communications of the ACM

![](img/part12/cacm.jpg)

**Letters to the editor (1960)**

Data processing publications "fail to report fundamental research in the data processing field''

Not interested in "how someone else solved his payroll problem"
"the solution is almost sure to be  
too specifically oriented to the company for which  
it was solved and [lacks] general applicability"

****************************************************************************************************
- template: subtitle

# Types
## Adding data types to Algol

----------------------------------------------------------------------------------------------------
- template: icons

# Research vision
## Towards a Universal programming language

- *fa-flask* Scientific and business applications
- *fa-briefcase* Mathematical and managerial cultures
- *fa-language* Unification through a single language?
- *fa-database* Algol is right, but lacks data structuring

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part12/spaces.png)

# Mathematical theory

(McCarthy, 1961)

**Data spaces as sets**

- Product space $A \times B$  
- Union space $A \oplus B$  
- Power set $A^B$ for  
  functions $f:B \rightarrow A$

Equality laws for reasoning  
$A \oplus 0 \cong A$ or $A \times 1 \cong A$

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part12/structured.jpg)

# Structured programming

(Dahl, Dijkstra, Hoare, 1972)

- Block-based structure (Dijkstra)
- Data structuring (Hoare)
- Object-oriented (Dahl)

---

<br>

**Extending McCarthy's model**

Adopts the term type  
Unimplemented language  
Set-theoretical model  

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger2x nologo

# Records and unions

![](img/part12/cars.png)

## Hoare's model

- Primitives, records, unions
- Pascal and other languages

## Algol 68 model

- "ALGOL 68 features an infinity of 'modes' i.e., generalisations of the concept 'type'."

## Algol W (1966), Pascal (1970) and others

****************************************************************************************************
- template: subtitle

# Types
## Rediscovering the $\lambda$-calculus

----------------------------------------------------------------------------------------------------
- template: lists

# Rediscovering the $\lambda$-calculus

![](img/part12/duke.jpg)

## Mervyn Pragnell's group

- Unofficial logic reading group
- Got to know about the $\lambda$-calculus
- Penrose $\rightarrow$ Strachey $\rightarrow$ Landin

## Landin and lambda calculus

- Formal model of the Algol language
- Mostly forgotten languages...
- Work on abstract data types

----------------------------------------------------------------------------------------------------
- template: largeicons

# Peter Landin
## Lambda calculus for semantics and design

- *fa-cogs* The mechanical evaluation of expressions (1964)
- *fa-signs-post* A correspondence between ALGOL and LC (1965)
- *fa-tag* A Generalization of Jumps and Labels (1965)  
- *fa-industry* The next 700 programming languages (1966)

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller
- style: h1 { font-size:26pt; }

![](img/part12/morris.png)

# Lambda-calculus models of prog&shy;ramming languages

(Morris, 1969)

**Model recursion and types**

Sufficiency, assignment, pairs and union types

No reference to  
Church but similar

----------------------------------------------------------------------------------------------------
- template: image
- class: larger

![](img/part12/cedar.png)

# Mesa / Cedar

Algol-inspired system at Xerox PARC

**Modules with definition file and program file**

Type checking across module boundaries

----------------------------------------------------------------------------------------------------
- template: lists
- class: smaller

# From mathematics to engineering

![](img/part12/landin.png)

## Landin and the lambda-calculus
Semantics of programming languages   
LC as the basis for language design

## Lambda-calculus models (Morris '69)
Models type checking via derivation rules

## Types are not sets (Morris '73)
Authentication and secrecy problems   
Cedar system at Xerox PARC


****************************************************************************************************
- template: subtitle

# Types
## Abstract data types

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/part12/notsets.png)

# Types are not sets

Don't "worry about what types are", "focus on type checking"

**Authentication**  
Only values of correct structure admitted for processing

**Secrecy**  
Only the given procedures  
can be applied to objects  
of a certain type

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/part12/modules.png)

# Information hiding

(Parnas, 1972)

**System decomposition**

Independent modules  
with limited interface

Hide the representation  
of the data they use

**Can this work efficiently enough in practice?**

----------------------------------------------------------------------------------------------------
- template: lists

# Abstract data types

![](img/part12/liskov.jpg)

## Clu language (1974)

- Modules as abstract data types
- Implemented by "clusters"
- Implementation details hidden

## Checking types

- Initially dynamic checks
- Morris's prototype uses seal/unseal
- Compile-time checking may be possible   
- "Theory of Type Structure" (Reynolds, 1974)

****************************************************************************************************
- template: largeicons

# In search of types

- *fa-signature* **Terminology still not settled**  
  Modes, data spaces, data types, abstract data types

- *fa-user-group* **Many cultures use types**  
  Hackers, mathematicians, engineers, managers

- *fa-water* **What is a type keeps changing**  
  Syntactic mechanism, set of possible values

- *fa-bone* **Types serve as a boundary object**  
  Exchange ideas between cultures


****************************************************************************************************
- template: subtitle

# Cultures of Programming
## [<i class="fa fa-house"></i> Home](/) &nbsp;&nbsp;  [<i class="fa fa-arrow-right"></i>Continue to Part 13](13-ml.html)
