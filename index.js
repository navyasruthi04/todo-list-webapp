const input=document.getElementById("todo");
const addBtn=document.getElementById("add");
const listContainer=document.getElementById("list-container");
const saveBtn=document.getElementById("saveTodo");

function addTask(){
    if(input.value===""){
        alert("Please enter a task");
    }
    else{
        let li=document.createElement("li");
        li.innerText=input.value;
        listContainer.appendChild(li);
        const span=document.createElement("span");
        span.innerHTML="\u00d7"; // Unicode character for multiplication sign (×)
        li.appendChild(span);   
        input.value="";
    }
}

function loadTasks(){
    const tasks=JSON.parse(localStorage.getItem("tasks"));
    if (tasks===null){
        return [];
    }
    
    else{
        tasks.forEach(function(task){
            let li=document.createElement("li");
            li.innerText=task;
            listContainer.appendChild(li);
            const span=document.createElement("span");
            span.innerHTML="\u00d7"; // Unicode character for multiplication sign (×)
            li.appendChild(span);   

        });
    }   

}   

let todoList=loadTasks();

addBtn.addEventListener("click",function(){
    addTask();
});

listContainer.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
    }
});

saveBtn.addEventListener("click",function(){
    const tasks=[];
    const listItems=document.querySelectorAll("#list-container li");
    listItems.forEach(function(item){
        tasks.push(item.childNodes[0].textContent); // Get the text content of the list item (excluding the span)
    });
    localStorage.setItem("tasks",JSON.stringify(tasks));
});