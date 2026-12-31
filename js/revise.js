/* Flashcards and glossary. Format: [topic number, term, meaning]. */
const GL=[
[1, "State", "A political entity with territory, population, government and sovereignty."],
[1, "Sovereignty", "Highest authority to self-govern, free from outside control."],
[1, "Government", "The organised body through which a state is administered."],
[1, "Constitutional monarchy", "A monarch whose powers are limited by law."],
[1, "Oligarchy", "Rule by a small group of elites."],
[1, "Theocracy", "Rule by religious leaders according to religious law."],
[2, "Majlis-e-Shoora", "Pakistan's two-house Parliament."],
[2, "National Assembly", "Lower house: 336 seats, five-year term."],
[2, "Senate", "Upper house: 96 seats, six-year term, represents the provinces."],
[2, "Judicial review", "Courts check that laws and actions are constitutional."],
[2, "Federal Shariat Court", "Checks that laws agree with Islamic principles."],
[2, "Federal Constitutional Court", "Created by the 27th Amendment (2025) to hear constitutional cases."],
[2, "Local government", "District, tehsil and union council bodies."],
[3, "Civil society", "Voluntary organisations independent of government and business."],
[3, "Third sector", "UN term for civil society."],
[3, "NGO", "Non-profit, non-governmental organisation."],
[3, "CBO", "Community-based organisation for local needs."],
[3, "Trade union", "Represents workers' collective interests."],
[4, "Suffrage", "The legal right to vote."],
[4, "Direct voting", "Citizens cast their own votes."],
[4, "Indirect voting", "Representatives vote on citizens' behalf."],
[4, "ECP", "Election Commission of Pakistan."],
[4, "Legitimacy", "Public acceptance of the government's right to rule."],
[5, "Natural rights", "Inherent rights such as life, liberty and property."],
[5, "Moral rights", "Based on conscience and public opinion; not legally enforceable."],
[5, "Legal rights", "Recognised and enforced by the state."],
[5, "Civil liberties", "Freedoms that protect people from government interference."],
[5, "Civil rights", "Rights to equal treatment without discrimination."],
[5, "Article 8", "Laws against fundamental rights are void."],
[5, "Article 19", "Freedom of speech, with reasonable restrictions."],
[5, "Article 25", "Equality before law."],
[5, "Civic responsibility", "Actions citizens should take for society, without legal compulsion."],
[6, "Public discourse", "Public discussion of opinions and concerns about decisions."],
[6, "Polarization", "Society splitting into opposed camps."],
[6, "Echo chamber", "A space where people hear only views they already hold."],
[6, "Incivility", "Rude, hostile communication."],
[6, "Factionalism", "Putting group interests above the common good."],
[6, "Public opinion", "Collective attitudes and preferences of the population."],
[7, "Digital citizenship", "Responsible, ethical use of technology to take part in society."],
[7, "Digital platform", "An online system connecting groups for exchange."],
[7, "Crowdfunding", "Raising money online from many people."],
[7, "Hackathon", "An event where people build solutions together."],
[8, "Cyber ethics", "Moral principles for responsible use of technology."],
[8, "Intellectual property", "Ownership of creative work and ideas."],
[8, "Identity theft", "Someone using your personal details to pretend to be you."],
[8, "Cyberbullying", "Harassing or humiliating someone online."]
];
let fc=[],fi=0,flip=false;
function fcLoad(){const c=$("#fcCh").value;fc=GL.filter(g=>c==="all"||g[0]==+c);fi=0;flip=false;fcDraw()}
function fcDraw(){const g=fc[fi];if(!g)return;const e=$("#fcCard");e.classList.toggle("back",flip);e.innerHTML=flip?`<div>${esc(g[2])}</div>`:`<div><small style="color:var(--muted)">Topic ${g[0]}</small><br><b>${esc(g[1])}</b></div>`;$("#fcInfo").textContent=`Card ${fi+1} of ${fc.length}`}
$("#fcCard").onclick=$("#fcFlip").onclick=()=>{flip=!flip;fcDraw()};
$("#fcNext").onclick=()=>{fi=(fi+1)%fc.length;flip=false;fcDraw()};
$("#fcPrev").onclick=()=>{fi=(fi-1+fc.length)%fc.length;flip=false;fcDraw()};
$("#fcShuf").onclick=()=>{fc=shuffle(fc);fi=0;flip=false;fcDraw()};
$("#fcCh").onchange=fcLoad;
$("#fcCh").innerHTML='<option value="all">All topics</option>'+CHAPTERS.map(([id,n],i)=>`<option value="${i+1}">${i+1}. ${esc(n)}</option>`).join("");
fcLoad();
function glo(){const s=$("#gloSearch").value.toLowerCase();
 $("#gloTable").innerHTML="<tr><th>Topic</th><th>Term</th><th>Meaning</th></tr>"+GL.filter(g=>!s||(g[1]+g[2]).toLowerCase().includes(s)).map(g=>`<tr><td>${g[0]}</td><td><b>${esc(g[1])}</b></td><td>${esc(g[2])}</td></tr>`).join("")}
$("#gloSearch").oninput=glo;glo();
