 function appendValue(val) {
  document.form1.answer.value += val;
}

function calculate() {
  try {
    document.form1.answer.value = eval(document.form1.answer.value);
  } catch (err) {
    document.form1.answer.value = "Error";
  }
}

function clearScreen() {
  document.form1.answer.value = '';
}
