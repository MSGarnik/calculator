let on = document.querySelector('.on');
let off = document.querySelector('.off');
let main = document.querySelector('.main');
let equal = document.querySelector('.equal');
let end = document.querySelector('.end');
let back = document.querySelector('.back');
let val = document.getElementById('inp').value;
let showRes = document.querySelector('input');

on.onclick = function () {
    main.style.display = 'flex';
    on.style.display = 'none';
    showRes.value = '';
}

off.onclick = function () {
    main.style.display = 'none';
    on.style.display = 'block';
}

end.onclick = function () {
    showRes.value = showRes.value.slice(0, 0);
}

back.onclick = function () {
    showRes.value = showRes.value.slice(0, -1);
}

function f(val) {
    let last = inp.value.slice(-1);
    if ((val == '+' || val == '-' || val == '*' || val == '/' || val == '.') &&
        (last == '+' || last == '-' || last == '*' || last == '/' || last == '.')) {
        showRes.value = showRes.value.slice(0, -1);
        inp.value += val;
    } else {
        inp.value += val;
    }
}

equal.onclick = function () {
    if (showRes.value.length > 0) {
        let val = document.getElementById('inp').value;
        let result = eval(val + '');
        showRes.value = result;
    }
    else {
        showRes.value = '';
    }
}
