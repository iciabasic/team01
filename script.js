const button = document.getElementById("greet-button");
const message = document.getElementById("message");
let count = 0;

button.addEventListener("click", () => {
  count += 1;
  message.textContent = `안녕하세요! 버튼을 ${count}번 눌렀습니다.`;
});
