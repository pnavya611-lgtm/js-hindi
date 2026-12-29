# JavaScript Hindi - A code repo for javascript series

- [1. JavaScript fundamentals](#1-javascript-fundamentals)
- [2. Arrays and objects](#2-arrays-and-objects)
- [3. Functions and scope](#3-functions-and-scope)
- [Practice questions](#practice-questions)

## 1. JavaScript fundamentals

### Variable declarations

| Keyword | Scope | Can you reassign it? |
| --- | --- | --- |
| `let` | Block | Yes |
| `const` | Block | No |
| `var` | Function when declared inside one | Yes |

A **block** is a section of code enclosed in braces, such as the body of an `if` statement. An inner declaration can **shadow** an outer variable with the same name.

```js
let points = 10;
if (true) {
  let points = 50;
  console.log(points); // 50
}
console.log(points); // 10
```

Source: [Variables](01_basics/01_variables.js)

### Data types and assignment

JavaScript has seven primitive types: **string, number, bigint, boolean, undefined, symbol, and null**. JavaScript is dynamically typed, so a variable declared with `let` can hold values of different types over time.

| Expression | Result | Why |
| --- | --- | --- |
| `typeof 18` | `"number"` | Whole numbers and decimals can both be numbers. |
| `typeof 123n` | `"bigint"` | The `n` suffix creates a BigInt. |
| `typeof undefined` | `"undefined"` | An uninitialized `let` variable has the value `undefined` after its declaration. |
| `typeof null` | `"object"` | This is a historical quirk. `null` is a primitive. |
| `typeof []` | `"object"` | Arrays are objects. Use `Array.isArray()` to identify them. |
| `typeof function () {}` | `"function"` | `typeof` gives callable functions a distinct result. |
| `Symbol("id") === Symbol("id")` | `false` | Each call to `Symbol()` creates a unique value. |

Assigning a primitive copies its value. Assigning an object to another variable copies the reference to that object, so both variables can access the same properties.

```js
let first = "JavaScript";
let second = first;
second = "HTML";
console.log(first); // "JavaScript"

const user = { name: "Sam" };
const alias = user;
alias.name = "Navya";
console.log(user.name); // "Navya"
```

Sources: [Data types](01_basics/02_datatypes.js) · [Data types summary](01_basics/datatypes-summary.js)

### Type conversion and operators

| Expression | Result |
| --- | --- |
| `Number("33")` | `33` |
| `Number("33abc")` | `NaN` |
| `typeof NaN` | `"number"` |
| `Number(null)` | `0` |
| `Number(undefined)` | `NaN` |
| `Number(true)` | `1` |
| `Boolean(0)` | `false` |
| `Boolean("")` | `false` |
| `Boolean(" ")` | `true` |
| `String(33)` | `"33"` |

For a chain of `+` operations, work from left to right. If either operand at a step is a string, `+` concatenates in these examples.

```js
"1" + 2 + 2; // "12" + 2 → "122"
1 + 2 + "2"; // 3 + "2" → "32"

let count = 100;
console.log(++count); // 101, increment first
console.log(count++); // 101, use the old value first
console.log(count);   // 102
```

### Equality and comparison

| Expression | Result | Why |
| --- | --- | --- |
| `"2" > 1` | `true` | The string converts to the number `2`. |
| `"2" == 2` | `true` | Loose equality can convert operands. |
| `"2" === 2` | `false` | Strict equality compares without converting types. |
| `3 !== "3"` | `true` | The operands have different types. |
| `null > 0` | `false` | The relational comparison treats `null` as `0` here. |
| `null >= 0` | `true` | The comparison becomes `0 >= 0`. |
| `null == 0` | `false` | Loose equality has a special rule for `null` and `undefined`. |

Sources: [Conversion and operators](01_basics/03_conversionOperations.js) · [Comparison](01_basics/04_comparison.js)

### Strings

A **template literal** uses backticks and inserts expression values with `${expression}`. For example, with `const name = "Sam"`, the expression `` `Hello, ${name}` `` evaluates to `"Hello, Sam"`.

| Expression | Result |
| --- | --- |
| `"hitesh"[0]` | `"h"` |
| `"hitesh".charAt(2)` | `"t"` |
| `"hitesh".indexOf("t")` | `2` |
| `"hitesh".substring(0, 4)` | `"hite"` |
| `"hitesh-hc".slice(-2)` | `"hc"` |
| `"  hitesh  ".trim()` | `"hitesh"` |
| `"a%20b".replace("%20", "-")` | `"a-b"` |
| `"hitesh".includes("sam")` | `false` |
| `"hitesh-hc".split("-")` | `["hitesh", "hc"]` |

Both `substring()` and `slice()` exclude the end index. `slice()` counts negative indexes from the end. `substring()` treats them as zero.

Source: [Strings](01_basics/05_strings.js)

### Numbers and Math

- `new Number(100)` creates an object wrapper. The literal `100` is a primitive.
- `(100).toFixed(2)` returns `"100.00"`. The argument counts decimal places.
- `(23.8966).toPrecision(3)` returns `"23.9"`. The argument counts significant digits.
- `(100000).toLocaleString("en-IN")` returns `"1,00,000"`.
- `Math.round(4.6)` gives `5`, `Math.floor(4.9)` gives `4`, and `Math.ceil(4.2)` gives `5`. `Math.abs(-4)` gives `4`, and `Math.min()` and `Math.max()` select the smallest and largest inputs.
- `Math.random()` returns a number from 0 inclusive to 1 exclusive. For an integer from `min` through `max`, use `Math.floor(Math.random() * (max - min + 1)) + min`.

Sources: [Numbers and Math](01_basics/06_nums_and_math.js) · [Dates file (empty)](01_basics/07_dates.js) · [Console output example](01_basics/test.js)

## 2. Arrays and objects

### Arrays

Arrays are ordered collections with indexes starting at `0`.

| Method | What it does |
| --- | --- |
| `push(value)` / `pop()` | Adds an item at the end / removes and returns the last item. |
| `unshift(value)` / `shift()` | Adds an item at the front / removes and returns the first item. |
| `includes(value)` | Returns a boolean indicating whether the array contains the value. |
| `indexOf(value)` | Returns the first matching index, or `-1` if absent. |
| `join(separator)` | Combines the items into a string. The default separator is a comma. |
| `slice(start, end)` | Returns a shallow copy of the selected items, excluding the end index. |
| `splice(start, count)` | Removes `count` items from the original array and returns them. |

```js
const numbers = [1, 2, 3, 4, 6];
console.log(numbers.slice(1, 3));  // [2, 3]
console.log(numbers);             // [1, 2, 3, 4, 6]
console.log(numbers.splice(1, 3)); // [2, 3, 4]
console.log(numbers);             // [1, 6]
```

**Combining arrays.** With `first = [1, 2]` and `second = [3, 4]`, both `first.concat(second)` and `[...first, ...second]` create `[1, 2, 3, 4]`. Calling `first.push(second)` instead appends the entire second array as one item, changing `first` to `[1, 2, [3, 4]]`. Array spread and `slice()` make shallow copies, so nested objects can still be shared.

**Creating and checking arrays.** `Array.isArray([])` is `true`, `Array.from("abc")` gives `["a", "b", "c"]`, and `Array.of("abc")` gives `["abc"]`. Use `flat(Infinity)` to flatten all levels of nested arrays.

Sources: [Array basics](02_basics/01_arrays.js) · [Combining arrays](02_basics/02_arrays.js)

### Objects

Objects store values under property keys. Use dot notation for ordinary names, as in `user.name`, and bracket notation for keys with spaces, computed keys, or symbols, as in `user["full name"]` or `user[mySymbol]`.

```js
const user = {
  name: "Sam",
  "full name": "Sam Rao",
  greet() {
    return `Hello, ${this.name}`;
  },
};

user.name = "Navya";
console.log(user.greet());      // "Hello, Navya"
console.log(user["full name"]); // "Sam Rao"
```

When you call a regular method as `user.greet()`, `this` refers to `user`. The `const` declaration prevents reassignment of `user`, and its properties remain editable. `Object.freeze(user)` prevents top-level property changes.

| Task | Example |
| --- | --- |
| Read nested data | `regularUser.fullname.userfullname.lastname` |
| Read an object inside an array | `users[0].email` |
| Merge objects into a new object | `{ ...first, ...second }` or `Object.assign({}, first, second)` |
| List own enumerable string keys | `Object.keys(user)` |
| List corresponding values | `Object.values(user)` |
| List corresponding key-value pairs | `Object.entries(user)` |
| Check for an own property | `user.hasOwnProperty("name")` |
| Destructure and rename a property | `const { courseInstructor: instructor } = course` |

When merged objects contain the same key, the later object's value wins. Object spread copies properties shallowly.

Sources: [Object literals and methods](02_basics/03_objects.js) · [Object operations and destructuring](02_basics/04_objects.js)

## 3. Functions and scope

### Parameters, arguments, and return values

**Parameters** are names in a function definition. **Arguments** are the values passed in a call. A `return` statement ends execution and sends a value back to the caller. A function that only calls `console.log()` returns `undefined` unless it has an explicit return value.

```js
function add(first, second) {
  return first + second;
}

const result = add(3, 4); // 3 and 4 are arguments
console.log(result);     // 7
```

A missing argument becomes `undefined`. The login example checks `username === undefined`, which catches an omitted argument. Passing `""` skips that check. A condition such as `!username` would catch both an omitted argument and an empty string.

### Rest parameters and inputs

A **rest parameter** collects the remaining arguments into an array and goes last in the parameter list. Spread syntax uses the same three dots to expand values, as in the array examples.

```js
function remainingPrices(first, second, ...prices) {
  return prices;
}

console.log(remainingPrices(200, 300, 400, 500)); // [400, 500]
```

Functions can receive objects and arrays as arguments. Read an object property with `item.price`, or read an array's second element with `items[1]`.

### Block scope

An inner declaration with the same name creates a separate variable for that block. In the scope example, `let c = 30` inside the `if` block shadows the outer `let c = 100`. The final `console.log(c)` prints `100`. Accessing the block's `let a` or `const b` outside the block would raise a `ReferenceError`.

Sources: [Functions](03_folder/1functions.js) · [Scope](03_folder/2scope.js)

## Give it a try.

1. What do `typeof null`, `Number("33abc")`, and `Boolean(" ")` return?
2. What are the values of `"1" + 2 + 2` and `1 + 2 + "2"`?
3. Why do `null == 0` and `null >= 0` give different results?
4. Starting with a fresh `[10, 20, 30, 40]` each time, what do `slice(1, 3)` and `splice(1, 3)` return? What remains in each original array?
5. What happens to `user.name` after `const alias = user` and `alias.name = "Sam"`?
6. What does `remainingPrices(10, 20, 30)` return in the example above?
7. What does the outer `c` print after the scope example's `if` block?

