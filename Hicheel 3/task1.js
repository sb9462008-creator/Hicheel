// class Counter {
//     constructor() {
//         this.value = 0;
//     }
//     increase() {
//         this.value += 1;
//         this.updateDisplay();
//     }
//     decrease() {
//         this.value -= 1;
//         this.updateDisplay();
//         if (this.value <= 0) {
//             this.value = 0;
//             this.updateDisplay();
//         }
//     }
//     reset() {
//         this.value = 0;
//         this.updateDisplay();
//     }
//     updateDisplay() {
//         document.getElementById("value").innerText = this.value;
//     }
// }

// const counter = new Counter();
// function increase() {
//     counter.increase();
// }
// function decrease() {
//     counter.decrease();
// }
// function reset() {
//     counter.reset();
// }




class Counter {
    constructor() {
        this.value = 0;
    }
    change(callback) {
        this.value = callback(this.value);
        if (this.value < 0) this.value = 0;
        this.updateDisplay();
    }
    updateDisplay() {
        document.getElementById("value").innerText = this.value;
    }
}
const counter = new Counter();
function increase() {
    counter.change(value => value + 1);
}
function decrease() {
    counter.change(value => value - 1);
}
function reset() {
    counter.change(value => 0);
}
