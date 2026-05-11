// Завдання 1
// Створити таймер, який буде починати відлік з 1 години та зменшувати час кожну хвилину. При досягненні 30 хвилин, таймер повинен відправляти повідомлення екран про те, що залишилось менше половини часу.
const timeEl = document.querySelector(".time");
let seconds = 3600;
let alertShown = false;
const id = setInterval(()=>{
    seconds -= 60;
    timeEl.textContent = seconds;
    if (seconds <= 1800 && !alertShown) {
        alert("\u0417\u0430\u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C \u043C\u0435\u043D\u0448\u0435 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0438 \u0447\u0430\u0441\u0443!");
        alertShown = true;
    }
    if (seconds <= 0) {
        clearInterval(id);
        timeEl.textContent = 0;
    }
}, 100);

//# sourceMappingURL=goit-tema11.816e7b21.js.map
