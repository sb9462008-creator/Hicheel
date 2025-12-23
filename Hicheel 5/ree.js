// const state ={
//     count: 0,
// };
// function render() {
//     document.getElementById("count").textContent = state.count;
// }
// document.getElementById("btn").addEventListener("click", () => {
//     state.count++;
//     render();
// });


// const state = {
//     name: "",
// };
// function render() {
//     document.getElementById("result").textContent = state.name;
// }
// document.getElementById("nameInput").addEventListener("input", (text) => {
//     state.name = text.target.value;
//     render();
// });


// const state = {
//     names: [],
// };
// function render() {
//     const list = document.getElementById("list");
//     list.innerHTML = "";
//     state.names.forEach((name) => {
//         const ul = document.createElement("ul");
//         ul.textContent = name;
//         list.appendChild(ul);
//     });
// }
// document.getElementById("form").addEventListener("submit", (event) => {
//     event.preventDefault();
//     const name = document.getElementById("nameInput_1").value;
//     state.names.push(name);
//     render();
//     document.getElementById("nameInput_1").value = "";
// });

// const state = {
//     color: "",
// };
// function render() {
//     document.getElementById("colorResult").textContent = state.color;
// }
// document.getElementById("colorSelect").addEventListener("change", (color) => {
//     state.color = color.target.value;
//     render();
// });


// const state ={
//     NUMBER:0,
// };
// function render() {
//     document.getElementById("NUMBER").textContent = state.NUMBER;
// }
// document.addEventListener("keydown", (event) => {
//     if (event.key === "ArrowUp") {
//         state.NUMBER++;
//         render();
//     } else if (event.key === "ArrowDown") {
//         state.NUMBER--;
//         render();
//     }
// });

// const state = {
//     user:{
//         name:"ravjaa",
//         age:22,
//     },  
//     products: [
//         { id: 1, name: "Product 1", price: 10.99 },
//         { id: 2, name: "Product 2", price: 19.99 },
//         { id: 3, name: "Product 3", price: 29.99 },
//     ]
// }


// const state = {
//     user:{
//         name:"ravjaa",
//         isActive:false
//     },

// }

// function render() {
//     document.getElementById("status").textContent = state.user.isActive ? "active" : "inactive";
// }
// document.getElementById("toggle").addEventListener("click", () => {
//     state.user.isActive = !state.user.isActive;
//     render();
// });
// render();



// login 
// username 
// Id
// isactive

const state = {
    user : {
        name:null,
        id:null,
        isActive:false
    },
    login(username,id){
        state.user.name = username;
        state.user.id = id;
        state.user.isActive = true;
        return state.user
    },
    logout(){
        state.user.isActive = false;
        return state.user
    }
}

function render() {
    document.getElementById("status").textContent = state.user.isActive ? "active" : "inactive";
    document.getElementById("name").textContent = state.user.name || "-";
    document.getElementById("user-id").textContent = state.user.id || "-";
}

document.getElementById("login").addEventListener("click", () => {
    const username = document.getElementById("username").value;
    const id = document.getElementById("id").value;
    if (username && id) {
        state.login(username, id);
        render();
        document.getElementById("username").value = "";
        document.getElementById("id").value = "";
    }
});

document.getElementById("logout").addEventListener("click", () => {
    state.logout();
    render();
});
render();


