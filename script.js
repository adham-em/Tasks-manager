

function addTask()  {

let input = document.getElementById("taskInput");
let text = input.value;



    let item = document.createElement("li");

    let box = document.createElement("details");


    let title = document.createElement("summary");
title.innerText = text;


let progressText = document.createElement("p");
progressText.innerText = "progress:";

let bar = document.createElement("progress");

bar.max = 100;
bar.value  =    0;
progressText.appendChild(bar);

let meterText = document.createElement("p");
meterText.innerText = "completion:";


let meter = document.createElement("meter");


meter.min = 0;
meter.max = 100;
meter.value = 0;

meterText.appendChild(meter);


    let note = document.createElement("p");
    note.innerHTML = "note: <mark>important task</mark>";


    let btn = document.createElement("button");

    btn.innerText = "increase";
btn.onclick = function()
{
bar.value =  bar.value  +  10;
meter.value =   meter.value  +   10;

if(bar.value > 100){

bar.value =  100;
}

if(meter.value  >  100){
meter.value = 100;
}};


box.appendChild(title);
box.appendChild(progressText);
box.appendChild(meterText);
box.appendChild(note);
box.appendChild(btn);
item.appendChild(box);

    document.getElementById("list").appendChild(item);

input.value = "";}

// If you read this i want to thank you for taking the time to read my code, have a great day :)
//made with love❤️❤️
