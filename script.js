document.getElementById('calcBtn').addEventListener('click', calculate);

function calculate() {
  const n1 = parseFloat(document.getElementById('num1').value);
  const n2 = parseFloat(document.getElementById('num2').value);
  const op = document.getElementById('operation').value;

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById('result').innerText = 'Result: Please enter both numbers';
    return;
  }

  let res;
  switch (op) {
    case 'add': res = n1 + n2; break;
    case 'sub': res = n1 - n2; break;
    case 'mul': res = n1 * n2; break;
    case 'div': res = (n2 === 0) ? 'Error (divide by 0)' : n1 / n2; break;
    case 'mod': res = (n2 === 0) ? 'Error (mod by 0)' : n1 % n2; break;
    case 'pow': res = Math.pow(n1, n2); break;
    default: res = 'Invalid operation';
  }

  document.getElementById('result').innerText = 'Result: ' + res;
}
