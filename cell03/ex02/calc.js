const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-operand");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right-operand");

function isNonNegativeInteger(value) {
  const trimmed = value.trim();
  return /^\d+$/.test(trimmed);
}

function calculate(left, operator, right) {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return left / right;
    case "%":
      return left % right;
    default:
      return NaN;
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const rawLeft = leftInput.value;
  const rawRight = rightInput.value;
  const operator = operatorSelect.value;

  // 1. ตรวจสอบว่าทั้งสองฝั่งเป็นจำนวนเต็มบวก (>= 0) หรือไม่
  if (!isNonNegativeInteger(rawLeft) || !isNonNegativeInteger(rawRight)) {
    alert("Error :(");
    return;
  }

  const left = Number(rawLeft.trim());
  const right = Number(rawRight.trim());

  // 2. ตรวจสอบการหารหรือมอดูลัสด้วย 0
  if ((operator === "/" || operator === "%") && right === 0) {
    alert("It’s over 9000!");
    return;
  }

  // 3. คำนวณ แสดง alert และแสดงบน console
  const result = calculate(left, operator, right);
  console.log(result);
  alert(result);
});

// 4. แจ้งเตือนทุกๆ 30 วินาที (30,000 มิลลิวินาที)
setInterval(function () {
  alert("Please, use me...");
}, 30000);
