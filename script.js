const display = document.getElementById("display");

// 💡 記憶の箱は、どこのファンクションからでも見えるように「一番外側」に置きます
let memoryNumber = 0;
let memoryOperator = "";
let isNewInput = false; // 新しい数字の入力かどうかを判断するフラグ

// ① 数字が押されたときの作戦（ここで一旦お部屋が終わります）
function pressNumber(num) {
  if (isNewInput === true) {
    display.textContent = num; // 新しい数字を表示
    isNewInput = false;
  } else if (display.textContent === "0") {
    display.textContent = num;
    isNewInput = false;
  } else if (display.textContent === "0") {
    diplay.textcontent = num;
  } else {
    display.textContent = display.textContent + num; // 既存の数字に新しい数字を追加
  }
}

// ② 記号が押されたときの作戦（独立したお部屋にします）
function pressOperator(operator) {
  memoryNumber = Number(display.textContent); // 💡 Cを大文字に
  memoryOperator = operator;
  isNewInput = true; // 💡 Cを大文字に
}

// ③ ＝が押されたときの作戦（独立したお部屋にします）
function pressEquals() {
  const currentNumber = Number(display.textContent); // 💡 Cを大文字に
  let result = 0;

  if (memoryOperator === "+") {
    result = memoryNumber + currentNumber;
  } else if (memoryOperator === "-") {
    result = memoryNumber - currentNumber;
  } else if (memoryOperator === "*") {
    result = memoryNumber * currentNumber;
  } else if (memoryOperator === "/") {
    result = memoryNumber / currentNumber;
  }

  display.textContent = result; // 💡 Cを大文字に
}

function pressClear() {
  display.textContent = "0";
  memoryNumber = 0;
  memoryOperator = "";
  isNewInput = false; // 💡 Cを大文字に
}
