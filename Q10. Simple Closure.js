function counter() {
    let count = 0;   // private variable

    return function () {
        count++;
        return count;
    };
}

const c = counter();
console.log(c()); // 1
console.log(c()); // 2
console.log(c()); // 3
