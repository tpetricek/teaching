- title: Functions, trees, processes (NPRG086)

****************************************************************************************************
- template: title
- style: h1 { font-size:42pt; } h2 { font-size:35pt; margin-top:-30px; }

# NPRG086: **Functions, trees, processes**
## Representing data and computations as trees

---

**Tomáš Petříček**, 204 (2nd floor)  
_<i class="fa fa-envelope"></i>_ [petricek@d3s.mff.cuni.cz](mailto:petricek@d3s.mff.cuni.cz)  
_<i class="fa-brands fa-bluesky"></i>_ [@tomasp.net](https://bsky.app/profile/tomasp.net)   
_<i class="fa fa-globe"></i>_ [https://tomasp.net](https://tomasp.net)  

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/trees/wirth.jpg)

# Data + Computation

**Modelling computation**

Functions, subroutines, monads, effects

**Modelling data**

File systems, database structures, documents

_Vectors, matrices,  
trees, graphs?_

****************************************************************************************************
- template: subtitle

# Caveat
## When Data = Computation

----------------------------------------------------------------------------------------------------
- template: icons

# Caveat
## Data = Computation

- *fa-list-ol* Foundations of mathematics (1931)
- *fa-mobile-retro* Universal Turing machine & function (1936)
- *fa-right-long* Church numerals and data as functions (1935)
- *fa-tape* Stored programs on EDVAC/ENIAC (1945)
- *fa-cogs* LISP and the eval function (1959)

----------------------------------------------------------------------------------------------------
- template: image

![](img/trees/goedel.png)

# Kurt Gödel

**Incompleteness**

There is a sentence the system can neither prove nor refute

Formulas and proofs encoded as numbers

----------------------------------------------------------------------------------------------------
- template: image

![](img/trees/kleene.png)

# Church and Kleene

Everything is a function in the $\lambda$-calculus

How to encode arithmetic in it?

**Enables proof of undecidability**

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger

# Stored program machines

![](img/trees/eniac.gif)

## Programming the ENIAC

- New configuration for each program

## Architecture for the EDVAC

- John von Neumann's report
- Store program in the memory!
- Knew of Turing but likely no influence

## Stored program machines

- Reprogramming the ENIAC
- EDSAC (Cambridge) and EDVAC (US)

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/trees/turing.png)

# Universal Machine

**Turing machine (1936)**

- Encode table that defines the Turing machine as a number

- Universal machine runs according to the number

**Used to prove undecidability**

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/trees/eval.png)

# Eval function in LISP

Universal function as  
in recursion theory

**m-expressions notation**

`UPPER CASE` for data  
`lower case` for code   

**Inserts `QUOTE` during trans&shy;lation to s-expressions**

----------------------------------------------------------------------------------------------------
- template: icons

# Data = Computation
## Are they monsters?

- *fa-ban* Type theory tries to prohibit self-referential use
- *fa-trash-can* "Gödel's theorems have had absolutely no use"
- *fa-lightbulb* Usefulness a surprise for McCarthy
- *fa-microchip* Intentional feature in EDVAC design
- *fa-memory* "no-execute" memory page flag
- *fa-database* SQL injection and cross-site scripting

****************************************************************************************************
- template: subtitle

# Expressions
## Representing computation

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x nologo

![](img/trees/burroughs.png)

# Truth function evaluator

(Burroughs, mid-1950s)

**Evaluates truth functions** (negation, conjunction, disjunction, implication, ...)

"The formula must be expressed in Lukasiewicz' parenthesis-free notation.
Its advantages are that no parentheses are needed and that it can be mechanized."

_Stack-based evaluator_

----------------------------------------------------------------------------------------------------
- template: lists

# Early parsing techniques

![](img/trees/schluss.png)

## Heinz Rutishauer (1951)

- Z4 at ETH Zurich, later Algol
- Algebraic language like Short Code
- Match outer-most parentheses...

## Corrado Böhm (1951)

- Also ETH but independent!
- Process expression in a single pass
- Parenthesized vs. priority-based
- Store nodes with reference to parent

<!--
c.f. knuth-trabb-pardo-1976.pdf
-->

----------------------------------------------------------------------------------------------------
- template: content
- style: img { max-width:750px; } h1 { margin-bottom:10px; }

# Knuth & Trabb Pardo

![](img/trees/ktp.png)

**Written with 1976 hindsight**

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/trees/lt.png)

# Logic Theory Machine
(Newell & Simon, 1956)

_"System capable of discovering proofs for theorems in symbolic logic"_

**Formula as a "tree"**

Symbolic AI system, inspired work on LISP

----------------------------------------------------------------------------------------------------
- template: lists
- style: ol { margin:-30px 0px 0px 0px; }

# Expression (trees) in LISP

![](img/trees/lisp.jpg)

## Recursive functions (1960)

S-expressions are then defined as follows:   

1. Atomic symbols are S-expressions.  
2. If $e_1$ and $e_2$ are S-expres, so is $(e_1 \cdot e_2)$.   

We can represent lists using S-expres.

## Mathematical basis (1963)

Another useful recursive construction is:  
&nbsp;&nbsp;&nbsp;&nbsp;$S = A \oplus S \times S$  
Thus we have the set of S-expressions on the  
alphabet $A$ which we may denote by $sexp(A)$.

----------------------------------------------------------------------------------------------------
- template: content

# Algol - Zurich meeting (1958)

**Perlis (1978) on Algol history**

"Several suggestions could not be taken up during the meeting period, either because of
their peripheral importance or because no acceptably precise syntax and semantics for
them could be found. Trees, lists, and recursion fall in these categories."

_IAL / Algol 60 only had numerical types,  
Booleans and subscripted variables_

----------------------------------------------------------------------------------------------------
- template: lists
- class: nologo

# Developing terminology (1960s)

![](img/trees/tower.jpg)

## Sequential formula translation

"The syntax of Algol is .. a sequence of states indicated
by an element called  
**cellar** [_stack_]. Transitions are controlled by admissible
state-symbol pairs which may be represented by a transition matrix."

## Syntax directed compiler (1961)

- "The process is to diagram the string of symbols according to syntax"
- To **diagram** [_build a parse tree_] from linguistics

<!--
https://dl.acm.org/doi/pdf/10.1145/366959.366968
Samelson & Bauer, "Sequential formula translation"
and
https://dl.acm.org/doi/pdf/10.1145/366062.366083
Irons, "A syntax directed compiler for ALGOL 60"
chomsky - diagram
-->

----------------------------------------------------------------------------------------------------
- template: lists
- style: p { font-size:23pt; } h2 { margin:5px; font-size:26pt; }

# Developing terminology (1960s)

![](img/trees/apl.jpg)

## Iverson (1962)
_A Programming Language_ - "Ordered trees"

## McCarthy (1962)
_Towards a mathematical science of computation_  
"Abstract Syntax of Programming Languages"

## Landin (1966)
_The next 700 programming languages_  
"Abstract ISWIM is a "tree language" of  
which logical ISWIM is one linearization"

----------------------------------------------------------------------------------------------------
- template: icons

# Expression trees
## Representing code as data

- *fa-pen-nib* The term _tree_ comes after the fact
- *fa-robot* Origins in theory and symbolic AI
- *fa-tree* Trees avoided for efficiency reasons
- *fa-memory* Expression trees do not fit in memory!

****************************************************************************************************
- template: subtitle

# Data
## Tree-structured information

----------------------------------------------------------------------------------------------------
- template: content

![](img/trees/comtran.png)

**Structured data representation (1950s)**  
Computerizing physical records  
Example COMTRAN data format card  

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/trees/ge645.jpg)

# Time-sharing

**CTSS (1961)**

Early prototype, retrofitted on top of existing system

**Multics (1969)**

Data management  
and protection  
Inspiration for UNIX

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger

# From flat directories to trees

![](img/trees/multics.png)

## CTSS file system

- One directory per user
- Contained in a master directory
- Groups given common directory

## Multics file system

- _"The file structure consists of a basic tree hierarchy of files,
  across which links may be added to facilitate simple access to
  files elsewhere in the hierarchy."_  
- Tree as an uncredited metaphor
- Technically a graph!

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/trees/codd.png)

# Relational databases
(Codd, 1970)

Many of the existing
formatted data systems provide users with tree-structured
files (...).

Programs developed to work with these
systems tend to be logically impaired if the trees or
networks are changed in structure.

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/trees/normalized.png)

# From trees to relations

**Data as collection of datbles**

Records linked by primary and foreign keys

**Implementing the model**

_"Implementations of systems to support the relational model are not discussed."_

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller2x

![](img/trees/drums.jpg)

# Storage systems

**Core storage**   
Electronic memory (1MB)

**Drum storage**  
Magnetic cylinder (4MB)

**Disk storage**  
Removable, one head (7MB)

**Data cell storage**  
Archival storage (400MB)

----------------------------------------------------------------------------------------------------
- template: lists
- class: bigger

# Data storage algorithms

![](img/trees/btree.png)

## Search trees (Hibbard, 1962)

- Cites Logic Theory Machine (Newell and Simon)
- _"...introduces an abstract entity, the binary search tree"_

## B-trees (Boeing, 1970)

- Index for a dynamic random access file
- Must be kept on some pseudo random access  
  backup store like a disc or a drum
- _Same time as Codd, no reference either way_

<!-- TODO: adding knowledge graphs would be nice -->

----------------------------------------------------------------------------------------------------
- template: icons

# Trees
## Hierarchical data representation

- *fa-tree* Hierarchical trees as a successful metaphor?
- *fa-hexagon-nodes* With links, they are actually graphs!
- *fa-lock* Other aspects like access control
- *fa-shuffle* Import algorithms for working with trees


****************************************************************************************************
- template: subtitle

# Documents
## Tree-structured information

----------------------------------------------------------------------------------------------------
- template: image

![](img/trees/engelbart.jpg)

# Augmenting Human Intellect

(Engelbart, 1962)

*The Mother of All Demos* conference presentation (1969)

----------------------------------------------------------------------------------------------------
- template: lists

# For and against hierarchy

![](img/trees/nls.png)

## Engelbart (1962)

- All of the process capabilities ... rest upon basic capabilities ... and the entire repertoire represents an inter-knit, hierarchical structure.

## Engelbart, English (1968)

- User files are organized as hierarchical structures ... composed of arbitrary combinations of text and figures.
- _Same community as developers of Multics!_

----------------------------------------------------------------------------------------------------
- template: image

![](img/trees/nelson.png)

# For and against hierarchy

**Ted Nelson (1965)**  
Writers do not  
follow outlines!  
Categories change!

**Better direction**  
Entries, links  
Zippered lists

<!--
Goldfarb, Mosher & Peterson (1970), "An online system for integrated text processing" (ASIS)
  "present languages deal with the appearance of the text, not with the purpose which motivated it"
Goldfarb (1996), "The roots of SGML"
  "my chief motivation was information retrieval, not typesetting"; 1971 Mosher writes first production DTD
Goldfarb (1981), "A generalized approach to document markup"
  "GML markup reduces a document to a regular expression in a known grammar"
  models use "a notation derived from the BNF notation used for formal grammars"
RFC 1866 (1995), HTML 2.0
-->

----------------------------------------------------------------------------------------------------
- template: largeicons

# Evolution of the document concept

* *fa-print* **Procedural markup** (1960s)  
   Commands for the typesetter, describing appearance
<!--
RUNOFF (CTSS, 1964 °), IBM SCRIPT (1967-68 °): commands like ".sp 2", ".ce" say what to DO.
A heading is just "whatever is centred and bold". Macros hide the commands; Tunnicliffe's
"generic coding" (1967) proposes separating content from format.
Difference: markup is a program for a device; no structure of its own.
-->
* *fa-tags* **Generalized Markup Language** (Goldfarb, et al. 1969)  
   Tags for purpose motivated by retrieval, not typesetting
<!--
Goldfarb, Mosher & Lorie (G-M-L), IBM, for law-office systems. Tags (:h1. :p.) name what text
IS; formatting is mapped separately (implemented as SCRIPT macros). "My chief motivation was
information retrieval, not typesetting" (Goldfarb 1996).
Difference: markup becomes description - but only a vocabulary, no rules of arrangement.
-->
* *fa-diagram-project* **Document type definitions** (Mosher, 1971)  
   Document structure as "models and FSM"
<!--
Mosher's "first production quality DTD" (IBM TCAM manuals). A model states which elements may
follow which: each element's content is a regular language, so documents can be validated.
Difference: from a tag vocabulary to checkable rules - the document type is a formal object.
-->
* *fa-code* **A generalized approach to markup** (Goldfarb, 1981)  
   Grammar describes hierarchy, a document is a parse tree
<!--
Tags express hierarchy "in classical left list order" (Iverson's phrase); models use a
BNF-derived notation, so omitted end tags can be inferred. Markup "reduces a document to a
regular expression in a known grammar". Says "hierarchy", never "tree".
Difference: hierarchy is derived from a grammar - document = sentence, nesting = parse.
-->
* *fa-sitemap* **SGML (1986) and HTML 2.0** (1995)  
   "An HTML document is a tree of elements"
<!--
SGML: a meta-language for writing your own DTD. Early HTML (1991/92) is loosely SGML, with flat
headings and links; HTML 2.0 (RFC 1866) adds a formal DTD and first says "tree". XML (1998)
drops the required DTD; DOM is "very much like a tree" but need not be one.
Difference: the tree becomes an explicit data structure, then detaches from the grammar.
-->

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/trees/www.png)

# World Wide Web
(Berners-Lee, 1990)

**The problem with trees**

Many systems are organised hierarchically. A tree has the practical advantage of giving every node a unique name. However, it does not allow the system to model the real world.

----------------------------------------------------------------------------------------------------
- template: image

![](img/trees/yahoo.png)

# Yahoo! (1994+)

**Trees and links return**

_Individual pages_  
Document trees

_Web directories_  
Trees with links

_The World Wide Web_  
Stays a graph

****************************************************************************************************
- template: subtitle

# Trees
## Data and computation

----------------------------------------------------------------------------------------------------
- template: largeicons

# Data and computation as trees

- *fa-sailboat* **The term often arrives later**  
  Expressions, data structures, hierarchies

- *fa-tree* **Trees is a common metaphor**  
  But reality often has back links!

- *fa-project-diagram* **Many argue for graphs instead**  
  Codd's model, Nelson's problem with trees

- *fa-file* **Stable on theoretical level**  
  Tree algorithms and formal models
