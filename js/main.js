function calculater(x, y, math) {
var x = +prompt("Enter first number: ");
var y = +prompt("Enter second number: ");
var math = prompt("enter operation (+, -, *, /):");

  var result;

  if (math == "+") {
    result = x + y;
  }
  else if (math == "-") {
    result = x - y;
  }
  else if (math == "*") {
    result = x * y;
  }
  else if (math == "/") {

    result = x / y;
  }
  
  return result
}

console.log("the result is : " + calculater());