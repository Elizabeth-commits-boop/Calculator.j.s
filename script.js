// calculator.js
// Global variables to store calculator state
     let currentInput =''; 
     let previousInput =''; 
     let operator='';
     let lastAnswer='';
     let shoildResetDisplay = false;

//Get display element 
 const display = document.getElementById('display');
/**
 * Append value to display
 * @param {string} value - The value to append (number, operator, or decimal) */  
function appendToDisplay(value){
   // if we should reset display ( after calculation), clear it first 
     if (shouldResetDisplay) {
      clearDisplay(); 
      shouldResetDisplay = false;} 
      
      //Handle different types of input 
      if (isOperator(value)) {
         handleOperator(value);
      } else if (value === '.') {
         handleDecimal();
      } else{
         handleNumber(value);
      }
       updateDisplay();
      }
    /**
     * Handle number input
     * @param {string} number - The number to add
       */  
      function handleDecimal() {
         // Only add decimal if there isn't one already 
         if (!currentInput.includes('.')) {
            currentInput = currentIput||'0' Add 0 if empty 
            currentInput += '.';
         }
      }
        /**
         * Handle decimal point input */ function handleDecimal(){//only add decimal if there isn't one already if(!currentInput.includes('.')) {currentInput = currentInput}}
/**
 * Handle operator input
 * @param {string} op - The operator (+, -, *, /) 
 */ 
function handleOperator(op) {
   //If there's a current calculation in progress, calculate it first
     if (currentInput !=='' && previousInput !== '' && operator !== '') {
      calculate();
   } 
    // Set up for the next operation
     if (currentInput !=='') {
      previousInput=currentInput;
       currentInput='';
         operator = op;
      } else if (previousInput !=='') {
         //Allow changing operator if no new number entered
           operator = op;
         }
       }
/**
 * Check if a value is an operator
 * @param {string} value - value to check
 * @returns {boolean} True if value is an operator 
 */  
function isOperator(value){ 
   return ['+', '-', '*', '/'].includes(value);
}
 /**
  * Perform the calculation
   */
   function calculate() { 
      if (previousInput === '' || currentInput ==='' || operator ==='') {
         return;}
      }  
      const prev = parseFloat(previousInput);
      const current = parseFloat(currentInput);
      lastAnswer = currentInput
      let result;

      try{
         switch (operator){
            case '+':
               result = add(prev, current);
               break;
               case '-':
                  result = subtract(prev, current);
                  break;
                  case'*':
                  result = multiply(prev, current);
                  break;
                  case'/':
                  result = 'divide'(prev, current);
                  break;
                  default:
                     throw new Error('Invalid operator');
         }
         //Handle the result
         if (type result==='string') {
            //Error message
            currentInput = result;
         } else {
            //Round to prevent floating point errors
            currentInput = parseFloat(result.toFixed(10)). toString();
         }
      } catch (error) {
         currentInput = 'Error';
      }
      //Reset for next calculation
      previousInput = '';
      operator ='';
      shouldResetDisplay = true;
      updateDisplay();
   }
   /**
    * Basic arithmetic functions
    */
   function add(a, b) {
      return a + b;
   }
   function subtract(a, b) {
      return a - b;
   }
   function multiply(a, b) {
      return a * b;
   }
   function divide(a, b){
      if (b===0) {
         return "Cannot divide by zero";
      }
      return a / b;
   }
   /**
    * Clear the enntire display and reset calculator
    */
   function clearDisplay() {
      currentInput = '';
      previousInput = '';
      operator = '';
      shouldResetDisplay = false;
      updateDisplay();
   }
   /**
    * Delete the last entered character
    */
   function deleteLast() {
      if (currentInput.length > 0) {
         currentInput = currentInput.slice(0, -1);
      }
   }
   /**
    * Update the display with current input
    */
   function updateDisplay() {
      let displayValue = currentInput ||'0';

      //Format large numbers with commas
      if (!isNaN(displayValue) && displayValue !== ''){
         const num = parseFloat(displayValue);
         if (Math.abs(num) >= 1000) {
            displayValue = num.toLocaleString();
         }
      }
      display.value = displayValue;
   }
   /**
    * Add keyboard support
    */
   document.addEventListener('keydown' , function(event) {
      event.preventDefault(); // Prevent default browser bahavior

      const key = event.key;

      // Handle number keys
      if (key >= '0' && key <='9') {
         appendToDisplay(key);
      }
      // Handle operator keys
      else if (['+', '-'; '*'; '/'].includes(key)) {
         appendToDisplay(key);
      }
      //Handle decimal point
      else if(key ==='.' || key === ',') {
         appendToDisplay('.');
      }
      //Handle enter/equals
      else if (key === 'Escape' || key ==='=') {
         calculate();
      }
      //Handle escape/clear
      else if (key=== 'Escape' || key ==='c' || key ==='C') {
         clearDisplay();
      }
      //Handle backspace
      else if (key== 'Backspace') {
         deleteLast();
      }
      function useAnswer(){
         appendToDisplay(lastAnswer);
      }
   });

   //Initialize display
   updateDisplay();
  
 