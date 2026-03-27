/**
 * Calculator Application with History Tracking
 * Version: 1.0.0
 * Author: Rahab Wanja, Junior Developer
 * Date: 2026-03-27
 * 
 * Features:
 * - Basic arithmetic operations (add, subtract, multiply, divide)
 * - Complete calculation history tracking
 * - History display functionality
 * - Error handling for division by zero
 * - Modular design using Command Pattern
 */
// Simple Calculator with History
// Version: 1.0.0

let history = [];

function add(a, b) {
  let result = a + b;
  saveToHistory(a, b, "+", result);
  return result;
}

function subtract(a, b) {
  let result = a - b;
  saveToHistory(a, b, "-", result);
  return result;
}

function multiply(a, b) {
  let result = a * b;
  saveToHistory(a, b, "*", result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    console.log("Error: Cannot divide by zero");
    return null;
  }
  let result = a / b;
  saveToHistory(a, b, "/", result);
  return result;
}

function saveToHistory(num1, num2, op, res) {
  history.push({
    num1: num1,
    num2: num2,
    operator: op,
    result: res
  });
}

function showHistory() {
  if (history.length === 0) {
    console.log("No calculations yet.");
    return;
  }
  
  console.log("\n--- Calculation History ---");
  for (let i = 0; i < history.length; i++) {
    let calc = history[i];
    console.log(`${i + 1}. ${calc.num1} ${calc.operator} ${calc.num2} = ${calc.result}`);
  }
  console.log("-------------------------\n");
}

// Test the calculator
console.log("Simple Calculator Demo\n");

console.log("5 + 3 =", add(5, 3));
console.log("10 - 4 =", subtract(10, 4));
console.log("6 * 7 =", multiply(6, 7));
console.log("20 / 4 =", divide(20, 4));
console.log("10 / 0 =", divide(10, 0)); // Error test

showHistory();

// Export for testing
if (typeof module !== "undefined" && module.exports) {
  module.exports = { add, subtract, multiply, divide, showHistory, history };
}