const calendar=document.getElementById("calendar");

let startDate=new Date();

for(let i=1;i<=120;i++){

let date=new Date();
date.setDate(startDate.getDate()+i-1);

let day=document.createElement("div");
day.classList.add("day");

day.innerHTML=`
<h3>Day ${i}</h3>
<p>${date.toDateString()}</p>

<label class="task">
<input type="checkbox" data-task="dsa"> DSA (6–9)
</label>

<label class="task">
<input type="checkbox" data-task="core"> Core CS (5–6:30)
</label>

<label class="task">
<input type="checkbox" data-task="web"> Web Dev (7:30–12:30)
</label>

<label class="task">
<input type="checkbox" data-task="cloud"> Cloud (12:30–2:30)
</label>

<label class="task">
<input type="checkbox" data-task="college"> College (2:45–4)
</label>
`;

let checkboxes=day.querySelectorAll("input");

checkboxes.forEach(cb=>{

let key="day"+i+"-"+cb.dataset.task;

if(localStorage.getItem(key)=="true"){
cb.checked=true;
}

cb.addEventListener("change",()=>{

localStorage.setItem(key,cb.checked);

checkCompletion(day,checkboxes);

});

});

checkCompletion(day,checkboxes);

calendar.appendChild(day);

}

function checkCompletion(day,checkboxes){

let done=true;

checkboxes.forEach(cb=>{
if(!cb.checked){
done=false;
}
});

if(done){
day.classList.add("completed");
}else{
day.classList.remove("completed");
}

}