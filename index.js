const list = document.getElementById('list_container');
const input = document.getElementById('in');

let name = "Arquimedes";

const clicar = () =>{
    if(input.value == '')
        console.log(`digite alguma coisa ${name}`);
    else{
        let li = document.createElement("li");
        li.innerHTML = input.value;
        list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    input.value = '';
}

list.addEventListener("click", (e) => {
    if(e.target.tagName === "SPAN")
        e.target.parentElement.remove();
})