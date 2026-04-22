# 🔢 Number Analysis Toolkit (JavaScript)
https://antef-sys.github.io/Antef_Task14/

This project is a **multi-functional number analysis program** built using JavaScript. It performs several mathematical operations on a given number.

---

## 🚀 Project Overview

The program takes a number and performs the following operations:

* ✅ Sum of digits
* ✅ Count of digits
* ✅ Armstrong number check
* ✅ Prime number check
* ✅ Factors of the number

This is a great beginner-to-intermediate project to strengthen your understanding of **loops, conditions, and number logic**.

---

## 📁 Project Structure

```id="g1"
project-folder/
│── index.html
│── script.js
```

---

## 💻 Features Explained

### 1️⃣ Sum of Digits

Extracts each digit using `% 10` and adds them.

Example:

```id="g2"
1634 → 1 + 6 + 3 + 4 = 14
```

---

### 2️⃣ Count of Digits

Counts how many digits are present in the number using a loop.

---

### 3️⃣ Armstrong Number Check

A number is an **Armstrong number** if:

[
\text{sum of (digits ^ number of digits)} = \text{original number}
]

Example:

```id="g3"
1634 → 1⁴ + 6⁴ + 3⁴ + 4⁴ = 1634 ✔
```

---

### 4️⃣ Prime Number Check

A number is **prime** if:

* It is greater than 1
* It is divisible only by 1 and itself

✔ The program:

* Loops from `2` to `number - 1`
* Stops early if a divisor is found

---

### 5️⃣ Factors of the Number

Prints all numbers that divide the given number exactly.

Example:

```id="g4"
Factors of 10 → 1, 2, 5
```

---

## ▶️ How to Run the Project

1. Create two files:

   * `index.html`
   * `script.js`

2. Copy your HTML code into `index.html`

3. Copy your JavaScript code into `script.js`

4. Open `index.html` in your browser

5. Open Developer Console:

   * Press `F12`
   * Go to **Console tab**

---

## 📌 Example Output

```id="g5"
Number: 1634
Sum of its digits: 14
Is it an Armstrong number ? Yes
Is it a Prime number ? No
factors :
1
2
...
```

---

## ✨ Features

* Multiple number operations in one program
* Beginner-friendly implementation
* Uses loops (`while`, `for`) and conditions
* No external libraries required

---

## ⚠️ Notes / Improvements

* Digit count logic can be optimized using integer division
* Prime check can be optimized using √n method
* Factors loop can include the number itself if needed
* Output is shown only in console (no UI yet)

---

## 🔧 Future Enhancements

* Add user input (form or prompt)
* Display results on webpage (UI with HTML/CSS)
* Optimize algorithms for performance
* Add more checks (palindrome, reverse number, etc.)

---

## 📚 Learning Outcomes

By building this project, you will learn:

* Number manipulation techniques
* Loop control (`while`, `for`, `break`)
* Conditional logic (`if-else`)
* Mathematical problem solving in JavaScript

---

## 📄 License

This project is free to use for learning and practice purposes.
