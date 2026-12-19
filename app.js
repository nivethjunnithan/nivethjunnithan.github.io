"use strict";
const GH = "https://github.com/nivethjunnithan/";
const projects = [
 ["Business Admin Application","Web","web","React client and Java/Spring Boot REST API connecting customers and small businesses in arts and recreation.","business-admin-application"],
 ["RAG From Scratch","AI & data","ai","Jupyter experiments in document indexing, retrieval and context-aware generation with LLMs.","ai-rag"],
 ["ClassApp","Mobile","mobile","A Flutter student app for attendance, timetables, marks and assignments.","ClassApp"],
 ["Flutter + Flask Login","Mobile","mobile","A Flutter client and Python/Flask backend with login and registration flows.","Flutter-flask-login"],
 ["Custom Hooks in React","Web","web","Examples of reusable React hooks for component state and side effects.","custom-hooks-react"],
 ["Android Kernel · MSM8953","Systems","systems","Android kernel work for Xiaomi devices based on Qualcomm’s Snapdragon 625 platform. C, Linux.","android_kernel_xiaomi_msm8953"],
 ["Bike Demand Forecasting","Coursework","coursework ai","Graduate coursework exploring a time-series forecasting workflow with daily bike rental data.","#experience"],
 ["Field Robotics with ROS 2","Coursework","coursework systems","Practical work with ROS 2 Jazzy, including teleoperation and mapping exercises.","#experience"],
 ["JavaScript Applications","Web","web","A collection of small projects built in JavaScript.","Javascript-Applications"],
 ["Spotify React Web Client","Web","web","A React web client inspired by Spotify.","spotify-react-web-client"],
 ["Spotify UI Clone","Web","web","A front-end exercise recreating the Spotify interface with HTML and CSS.","spotify-clone"],
 ["Spring Boot Sandbox","Web","web","A Java repository for experimenting with Spring Boot.","spring-boot"],
 ["Array Functions","Web","web","JavaScript exercises on array manipulation.","array-functions"],
 ["Machine Learning Specialization","Coursework","coursework ai","Notebook work accompanying University of Washington machine-learning coursework.","coursera-university-of-washington"],
 ["Compiler Design Lab","Coursework","coursework systems","Python coursework repository for compiler design lab exercises.","cdlab"],
 ["AI II Exercises","Coursework · Fork","coursework ai","Fork of the HSWT Digital Farming AI II exercise repository.","AI2-exercise-tasks"],
 ["Wander Nest","Web · Fork","web","Fork of a travel website from Hacktoberfest 2024.","Wander-nest"],
 ["Portfolio · Previous Edition","Web","web","Source for the earlier portfolio that informed this redesign.","https://github.com/nivethjunnithan/nivethjunnithan.github.io/tree/0eb7f1ece3a85a521787d8e82a237371343ad16f"]
];
const list=document.querySelector("#project-list");
if(list){
 const count=document.querySelector("#results");
 const field=document.querySelector("#project-search");
 const buttons=[...document.querySelectorAll("[data-filter]")];
 let active="all";
 document.querySelector(".archive-tools").hidden=false;
 count.hidden=false;
 const draw=()=>{
   const query=field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
   const picked=projects.filter(p=>(active==="all"||p[2].split(" ").includes(active))&&query.every(q=>p.join(" ").toLowerCase().includes(q)));
   const frag=document.createDocumentFragment();
   for(const [title,kind,,description,route] of picked){
     const card=document.createElement("article");card.className="project-card";
     const tag=document.createElement("p");tag.className="eyebrow";tag.textContent=kind;
     const heading=document.createElement("h3");const a=document.createElement("a");a.textContent=title;
     a.href=route.startsWith("#")||route.startsWith("https://")?route:GH+route;
     heading.append(a);const d=document.createElement("p");d.textContent=description;card.append(tag,heading,d);frag.append(card);
   }
   if(!picked.length){const message=document.createElement("p");message.className="empty";message.textContent="No matching projects. Try another search or choose All.";frag.append(message);}
   list.replaceChildren(frag);count.textContent=picked.length+" "+(picked.length===1?"project":"projects");
 };
 for(const button of buttons) button.addEventListener("click",()=>{
   active=button.dataset.filter;for(const b of buttons)b.setAttribute("aria-pressed",String(b===button));draw();
 });
 field.addEventListener("input",draw);draw();
 const tabs=[...document.querySelectorAll("[data-region]")];
 document.querySelector(".map-buttons").hidden=false;
 for(const tab of tabs) tab.addEventListener("click",()=>{
   for(const t of tabs){const active=t===tab;t.setAttribute("aria-pressed",String(active));document.getElementById(t.dataset.region).hidden=!active;}
 });
}
document.querySelector("#print-resume")?.addEventListener("click",()=>window.print());
const cvControls=document.querySelector(".cv-controls");
if(cvControls){
  const buttons=[...cvControls.querySelectorAll("button")];
  const box=document.querySelector("#cv-box"), mask=document.querySelector("#cv-mask"), status=document.querySelector("#cv-layer-status");
  const messages={original:"Original photo shown with no overlays.",box:"Detection box shown.",mask:"Segmentation mask and detection box shown."};
  cvControls.hidden=false;
  for(const button of buttons) button.addEventListener("click",()=>{
    const active=button.dataset.cvLayer;
    for(const c of buttons)c.setAttribute("aria-pressed",String(c===button));
    box.hidden=active==="original";
    mask.hidden=active!=="mask";
    status.textContent=messages[active];
  });
}
