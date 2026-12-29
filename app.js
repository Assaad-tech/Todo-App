const input=document.querySelector("#todo");
const add=document.querySelector("#add-todo");
const list=document.querySelector("#list-2");
const check=document.querySelector("#check");
let items = JSON.parse(localStorage.getItem("myItems")) || [];
items.forEach((item, index) => {
    const li =document.createElement("li");
    li.textContent=item.text;
    list.appendChild(li);
    const btnRemove=document.createElement("button");
    li.appendChild(btnRemove);
    btnRemove.textContent="×";
    btnRemove.classList.toggle("btn-remove");
    if(item.done===true){
        li.classList.toggle("done");
    }
    btnRemove.addEventListener("click",function(){
        li.remove();
        items = items.filter(it => it !== item);
        localStorage.setItem("myItems",JSON.stringify(items));
    });
    li.addEventListener("click", function(){
        li.classList.toggle("done");
        item.done = !item.done;
        localStorage.setItem("myItems", JSON.stringify(items));
    });
});
add.addEventListener("click",function(){
    if(input.value===""){
        check.textContent="Please Enter your To-Do";
        check.style.color="red";
    }
    else{
        check.textContent="";
        const newItem={
            text:input.value,
            done:false
        };
        input.value="";
        const li =document.createElement("li");
        li.textContent=newItem.text;
        items.push(newItem);
        localStorage.setItem("myItems", JSON.stringify(items));
        list.appendChild(li);
        const btnRemove=document.createElement("button");
        li.appendChild(btnRemove);
        btnRemove.textContent="×";
        btnRemove.classList.toggle("btn-remove");
        btnRemove.addEventListener("click",function(){
            li.remove();
            items = items.filter(item => item !== newItem);
            localStorage.setItem("myItems",JSON.stringify(items));
        });
        li.addEventListener("click", function(){
            li.classList.toggle("done");
            newItem.done = !newItem.done;
            localStorage.setItem("myItems", JSON.stringify(items));

        });

    }
});


