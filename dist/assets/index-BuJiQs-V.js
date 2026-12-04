import{c as o,d,e as n}from"./firebaseConfig-CTI2s1u0.js";import"./site-navbar-DUKJ58Uo.js";import{o as r}from"./authentication-HcQi5yj6.js";async function h(){const t=document.getElementById("guides-go-here");t.innerHTML=`
      <div class="col" id="helpTopics">
         <div class="card h-100">
             <div class="card-body d-flex flex-column">
                 <div class="d-flex align-items-center" style="height: 50px;">
                     <i class="bi bi-book fs-1 text-success"></i>
                 </div>
                 <h5 class="card-title">Help Topics</h5>
                 <p class="card-text"> Browse different technology topics to find the help you need.</p>
                 <a href="help-topics.html" class="btn btn-success mt-auto align-self-start">Browse Topics</a>
             </div>
          </div>
      </div>

      <div class="col" id="guides">
         <div class="card h-100">
             <div class="card-body d-flex flex-column">
                 <div class="d-flex align-items-center" style="height: 50px;">
                     <i class="bi-list-check fs-1 text-success"></i>
                 </div>
                 <h5 class="card-title">Guides</h5>
                 <p class="card-text"> Follow simple step-by-step instructions to learn how to use technology.</p>
                 <a href="construction.html" class="btn btn-success mt-auto align-self-start">View Guides</a>
             </div>
          </div>
      </div>

      <div class="col" id="askForHelp">
         <div class="card h-100">
             <div class="card-body d-flex flex-column">
                 <div class="d-flex align-items-center" style="height: 50px;">
                     <i class="bi-chat-dots fs-1 text-success"></i>
                 </div>
                 <h5 class="card-title">Ask for Help</h5>
                 <p class="card-text"> Need extra help? Send us a request and explain your problem.</p>
                 <a href="ask-for-help.html" class="btn btn-success mt-auto align-self-start">Ask for Help</a>
             </div>
          </div>
      </div>
    `;try{const c=o(d,"homeCards");(await n(c)).forEach(i=>{const s=i.data(),e=document.getElementById(i.id);if(e){e.querySelector(".card-title").textContent=s.title,e.querySelector(".card-text").textContent=s.description;const a=e.querySelector("i");a.className=`bi ${s.icon} fs-1 text-success`,e.querySelector("a").href=s.link}})}catch(c){console.error("Error loading homepage cards:",c)}}const l=document.getElementById("hero-login-btn");r(function(t){t?l.classList.add("d-none"):l.classList.remove("d-none")});h();
