const taskinput = document.getElementById("taskinput");
const listcontainer = document.getElementById("listcontainer");

function addtask(){
    if(taskinput.value === ''){
        alert(youmustwritesomething);
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = taskinput.value;
        listcontainer.appendChild(li);
        let span = document.createElement("span")
        span.innerHTML = "\u00d7";
        li.appendChild(span)
    }
    taskinput.value = "";

}
