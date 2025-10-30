import { Alert } from "react-native";

const calcuations = () => {
    
function evaluateExpression(expr : string) {
  
  // Replace brackets with parentheses
  expr = expr.replace(/\[/g, '(').replace(/\]/g, ')');

  // Allow only valid characters: digits, operators, dots, spaces, parentheses
  if (!/^[\d+\-*/().\s]+$/.test(expr)) {
    Alert.alert('Invalid characters in expression');
  }

  // Check for divide by zero using a regex that looks for "/0" or "/ (expression)" that resolves to 0
  const zeroDivisionCheck = /\/\s*0+(?![.\d])/g;
  if (zeroDivisionCheck.test(expr)) {
    throw new Error('Division by zero detected');
  }

  try {
    // Evaluate using Function constructor
    const result = Function(`"use strict"; return (${expr})`)();

    // Handle cases like 10 / (5 - 5)
    if (!isFinite(result)) {
      throw new Error('Division by zero detected');
    }

    return result;
  } catch (error) {
    Alert.alert('Invalid mathematical expression');
  }
}

    return { evaluateExpression }
}

export default calcuations;