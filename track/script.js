const calendar=document.getElementById("calendar");

let startDate=new Date();

/* WEB DEV TOPICS (HTML CSS DONE) */

const webTopics=[
"JavaScript Variables",
"Functions",
"Arrays",
"Objects",
"Loops",
"DOM Basics",
"Event Listeners",
"Fetch API",
"Promises",
"Async Await",
"Build ToDo App",
"React Intro",
"React Components",
"React State"
];

/* DSA TOPICS */

const dsaTopics=[
"Two Sum",
"Sort Colors",
"Majority Element ✔",
"Kadane's Algorithm",
"Stock Buy Sell",
"Merge Intervals",
"Revision"
];

/* CORE CS ORDER */

const coreTopics=[
"Operating Systems - Processes",
"Operating Systems - Threads",
"Operating Systems - Scheduling",
"DBMS - Normalization",
"DBMS - Transactions",
"Computer Networks - OSI Model",
"OOP Concepts"
];

/* CLOUD */

const cloudTopics=[
"Cloud Introduction",
"IaaS PaaS SaaS",
"AWS Basics",
"EC2",
"S3",
"Deploy Website",
"Revision"
];

for(let i=1;i<=120;i++){

let date=new Date();
date.setDate(startDate.getDate()+i-1);

let day=document.createElement("div");
day.classList.add("day");

let webTopic=webTopics[(i-1)%webTopics.length];
let dsaTopic=dsaTopics[(i-1)%dsaTopics.length];
let coreTopic=coreTopics[(i-1)%coreTopics.length];
let cloudTopic=cloudTopics[(i-1)%cloudTopics.length];

day.innerHTML=`

<h3>Day ${i}</h3>
<p>${date.toDateString()}</p>

<label class="task">
<input type="checkbox">
<strong>DSA (6–9)</strong><br>
Deadline: ${dsaTopic}
</label>

<label class="task">
<input type="checkbox">
<strong>Core CS (5–6:30)</strong><br>
Topic: ${coreTopic}
</label>

<label class="task">
<input type="checkbox">
<strong>Web Dev (7:30–12:30)</strong><br>
Topic: ${webTopic}
</label>

<label class="task">
<input type="checkbox">
<strong>Cloud (12:30–2:30)</strong><br>
Topic: ${cloudTopic}
</label>

<label class="task">
<input type="checkbox">
<strong>College (2:45–4)</strong>
</label>

`;

let checks=day.querySelectorAll("input");

checks.forEach(cb=>{
cb.addEventListener("change",()=>{

let done=true;

checks.forEach(c=>{
if(!c.checked){
done=false;
}
});

if(done){
day.classList.add("completed");
}else{
day.classList.remove("completed");
}

});
});

calendar.appendChild(day);

}