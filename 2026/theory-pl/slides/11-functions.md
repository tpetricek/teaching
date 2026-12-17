- title: Theory of Programming Languages

****************************************************************************************************
- template: title
- style: h1 { font-size:36pt; letter-spacing:-1px } h2 { font-size:32pt; margin-top:-35px; }

# NPRG085: **Theory of Programming Languages**
## Adding functions to a small imperative language

---

**Tomáš Petříček** and **Vít Šefl**  

_<i class="fa fa-envelope"></i>_ [petricek@d3s.mff.cuni.cz](mailto:petricek@d3s.mff.cuni.cz) | [sefl@ksvi.mff.cuni.cz](mailto:sefl@ksvi.mff.cuni.cz)  
_<i class="fa fa-globe"></i>_ [@tomasp.net](https://bsky.app/profile/tomasp.net) &nbsp;|&nbsp; [https://tomasp.net](https://tomasp.net)  

****************************************************************************************************
- template: subtitle

# Demo
## Why worry about functions

----------------------------------------------------------------------------------------------------
- template: code
- style: .hljs-string { color:#a0a000 !important; }

```js
// Collect print operations
// and run them all later
function demo1() {
  let ops = []
  for(var i = 0; i < 10; i++)
    ops.push(() =>
      console.log("OP "+i));
  for(var j = 0; j < 10; j++)
    ops[j]();
}

// Variable in second loop renamed
function demo2() {
  let ops = []
  for(var i = 0; i < 10; i++)
    ops.push(() =>
      console.log("OP "+i));
  for(var i = 0; i < 10; i++)
    ops[i]();
}
```

# Subtle interactions

Variable scoping  
rules in JavaScript

Difference between `var`, `let` and `const`

Mutable variables captured by lambda

**Renaming a variable changes meaning!**

****************************************************************************************************
- template: subtitle

# Review
## What we have so far

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { margin-bottom:20px; font-size:34pt; }

# Simple imperative language - Syntax

![](img/functions/l1syntax.png)

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { margin-bottom:20px; font-size:34pt; }

# Simple imperative language - Reduction

![](img/functions/l1reduction.png)

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { margin-bottom:20px; font-size:34pt; }

# Simple imperative language - Types

![](img/functions/l1typing.png)

----------------------------------------------------------------------------------------------------
- template: icons

# Limitations
## Simple imperative language

- *fa-arrow-right* Needs support for first-class functions!
- *fa-regular fa-square* Simpler with evaluation contexts
- *fa-pen-to-square* Declare new mutable references
- *fa-square-check* Type check functions and references

****************************************************************************************************
- template: subtitle

# Functions
## Syntax and variables

----------------------------------------------------------------------------------------------------
- template: code

```fsharp
// Add 2 and apply function
(fun (x:int) -> x + 2)
(fun (x:int) -> x + 2) 40

// Add two numbers
(fun (x:int) ->
  fun (y:int) -> x + y)

// Apply function once
(fun (f:int -> int) ->
  fun (x:int) -> f x)

// Apply function twice
(fun (f:int -> int) ->
  fun (x:int) -> f (f x))
```

# Example functions

**Church style notation**  
Simpler type checking  
Simpler preservation

**Types and contexts**    
Add function type  
Variables in scope

**First-class**    
Arguments and results

----------------------------------------------------------------------------------------------------
- template: image

![](img/functions/defs.png)

# Definition
## Adding functions

**Expressions:** lambda, application, variable

**Types:** function  
type constructor

**Context:** maps variables to types, ignoring references

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { margin-bottom:20px; font-size:34pt; } img { max-width:600px; }

# Which of the three are the same? (1/2)

![](img/functions/subtle0.png)

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { margin-bottom:20px; font-size:34pt; } img { max-width:600px; }

# Which of the three are the same? (2/2)

![](img/functions/subtle1.png)

----------------------------------------------------------------------------------------------------
- template: image

![](img/functions/subst.png)

# Free variables<br> & substitution

**Free variable**  
Not bound by any   
`fn (x:T) => ..`

**Substitution**  
Replace free variable with an expression

Capture-avoiding!

****************************************************************************************************
- template: subtitle

# Functions
## Operational semantics

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { margin-bottom:20px; font-size:34pt; } img { max-width:650px; max-height:1000px;}

# What is the result of this expression? (1/2)

![](img/functions/eval0.png)

----------------------------------------------------------------------------------------------------
- template: content
- style: h1 { margin-bottom:20px; font-size:34pt; } img { max-width:650px; max-height:1000px; }

# What is the result of this expression? (2/2)

![](img/functions/eval1.png)

----------------------------------------------------------------------------------------------------
- template: lists

# Evaluation strategies

![](img/functions/eval1.png)

## Call by value

- Evaluate function and argument
- Substitute value for variable!

## Call by name

- Evaluate function to a value
- Substitute expression for variable!

## Full beta reduction

- Substitute anywhere in the expression
- Even inside the body of a lambda

----------------------------------------------------------------------------------------------------
- template: image

![](img/functions/cbv.png)

# Call by value

**Eager languages**  
OCaml, ML, F# and most non-functional

**Easier to think about**  
Performance

**Some programs  
may not reduce**  
Loop in an unused argument


----------------------------------------------------------------------------------------------------
- template: image

![](img/functions/cbn.png)

# Call by name

**Lazy languages**  
Haskell... except that  
it evaluates just once

**Harder for thinking**  
When exactly  
what evaluates

**Elegant patterns**  
Lazy functional tricks!

****************************************************************************************************
- template: subtitle

# Functions
## Type system

----------------------------------------------------------------------------------------------------
- template: image

![](img/functions/fntypes.png)

# Typing functions

**Variable context**

Variables in scope  
Lambda adds variable  
Shared in application

---

**Possible variants**

Context split between sub-expressions

Control variable use!

----------------------------------------------------------------------------------------------------
- template: content

# Revisiting the properties

### Theorem (Progress)

If $\Gamma \vdash e : \tau$ and $dom(\Gamma)\subseteq dom(s)$ then either $e$ is a  
value or there exist $e', s'$ such that $\langle e, s \rangle \rightarrow \langle e', s'\rangle$.

<br>

---

### Theorem (Preservation)

If $\Gamma \vdash e : \tau$ and $dom(\Gamma) \subseteq dom(s)$ and
$\langle e, s \rangle \rightarrow \langle e', s'\rangle$  
then $\Gamma \vdash e' : \tau$
and $dom(\Gamma) \subseteq dom(s')$.

****************************************************************************************************
- template: subtitle

# References
## Revisiting references

----------------------------------------------------------------------------------------------------
- template: code

```fsharp
// Values of type 'T ref'
let a = ref 0
a := 10
!a + !a

// Evaluation strategy
let a = ref 0
(fun x -> a := 10; x)
   (a := 20; 5)
```

# References

Three primitives

- Create reference
- Set value
- Read value

Value of a type `T ref`

----------------------------------------------------------------------------------------------------
- template: image

![](img/functions/refdef.png)

# References

Three primitives

- Create reference
- Set value
- Read value

Value of a type `T ref`

New kind of value $l$ created by `ref e`

----------------------------------------------------------------------------------------------------
- template: image
- class: bigger

![](img/functions/refeval.png)

# Evaluation

**Evaluation context**  

To simplify the rules

**Handling locations**

Create a fresh name  

Assignment and read as before

----------------------------------------------------------------------------------------------------
- template: image

![](img/functions/refty.png)

# Type system

**First-class value**

Compatible with functions

Create references  
to references!

****************************************************************************************************
- template: subtitle

# Conclusions
## Functions and references

----------------------------------------------------------------------------------------------------
- template: image
- class: smaller

![](img/functions/strategies.png)

# Evaluation strategies

**Capturing the essence of  
working with functions!**

Not useful as an imple&shy;mentation strategy

Three main strategies  
fit on one slide!

----------------------------------------------------------------------------------------------------
- template: code

```fsharp
// List of operations
let ops = ref []
let add f = ops := f :: !ops

// Mutable index variable
let i = ref 0
while !i < 10 do
  add (fun () -> print !i)

// Immutable index variable
for j in 0 .. 9 do
  add (fun () -> print j)
```

# Original problem

Similar example in F#

**Our tiny language has  
almost all we need!**

How lambda functions interact with refs?

----------------------------------------------------------------------------------------------------
- template: icons

# Conclusions
## Small imperative language

- *fa-hammer* Methodology rather than specific theory!
- *fa-table* Model concurrency, dataviz, spreadsheets
- *fa-gears* Explain subtle details of how things work
- *fa-bug-slash* Proofs helpful for finding bugs
