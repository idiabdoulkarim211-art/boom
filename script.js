let posts=JSON.parse(localStorage.getItem("boom")||"[]");

let stories=JSON.parse(localStorage.getItem("boomStory")||"[]");

let chats=JSON.parse(localStorage.getItem("boomChat")||"[]");

let abonnes=parseInt(localStorage.getItem("boomAbonnes")||"0");

let jeSuis=localStorage.getItem("boomSuis")=="oui";

let bio=localStorage.getItem("boomBio")||"BOOMMARLEY - Zinder, Niger";

let filtre="tout";let notif=0;let enFrancais=true;

let bloques=JSON.parse(localStorage.getItem("boomBloques")||"[]");

let prive=localStorage.getItem("boomPrive")=="oui";

let anniv=localStorage.getItem("boomAnniv")||"";

let userConnecte=localStorage.getItem("boomUser")||"";

let amis=JSON.parse(localStorage.getItem("boomAmis")||"[]");

let panier=JSON.parse(localStorage.getItem("boomPanier")||"[]");

let notifs=JSON.parse(localStorage.getItem("boomNotifs")||"[]");

let points=parseInt(localStorage.getItem("boomPoints")||"0");

if(localStorage.getItem("boomSombre")=="oui") document.body.classList.add("sombre");

function sauver(){localStorage.setItem("boom",JSON.stringify(posts));localStorage.setItem("boomStory",JSON.stringify(stories));localStorage.setItem("boomChat",JSON.stringify(chats));localStorage.setItem("boomAbonnes",abonnes);localStorage.setItem("boomSuis",jeSuis?"oui":"non");localStorage.setItem("boomBio",bio);localStorage.setItem("boomBloques",JSON.stringify(bloques));localStorage.setItem("boomPrive",prive?"oui":"non");localStorage.setItem("boomAnniv",anniv);localStorage.setItem("boomUser",userConnecte);localStorage.setItem("boomSombre",document.body.classList.contains("sombre")?"oui":"non");localStorage.setItem("boomAmis",JSON.stringify(amis));localStorage.setItem("boomPanier",JSON.stringify(panier));localStorage.setItem("boomNotifs",JSON.stringify(notifs));localStorage.setItem("boomPoints",points);}

function ajouterPoints(n){points+=n;document.getElementById("txtPoints").innerText=points;document.getElementById("txtBadge").innerText=points>100?"Legende":points>50?"Star":points>20?"Populaire":"Debutant";sauver();}

function connexion(){let n=document.getElementById("loginNom").value;let p=document.getElementById("loginPass").value;if(!n||!p){alert("Mets nom + mot de passe");return;}userConnecte=n;document.getElementById("nom").value=n;document.getElementById("nomProfil").innerText=n+" ✅";document.getElementById("bienvenue").innerText="Bienvenue "+n+" !";ajouterPoints(10);sauver();afficher();}

function modeSombre(){document.body.classList.toggle("sombre");sauver();}

function theme(c){let col=c=="bleu"?"#007bff":c=="vert"?"#28a745":c=="rose"?"#e83e8c":"#ff6a00";document.querySelectorAll(".box button, .profile button").forEach(b=>b.style.background=col);document.getElementById("maCover").style.background="linear-gradient(45deg,"+col+",#000,"+col+")";}

function tailleTexte(t){document.body.style.fontSize=t+"px";}

function changerLangue(){enFrancais=!enFrancais;alert(enFrancais?"Langue: Francais":"Language: English");}

function voirNotif(){let b=document.getElementById("notifBox");b.style.display=b.style.display=="none"?"block":"none";document.getElementById("notifList").innerHTML=notifs.map(n=>"<p>"+n+"</p>").join("")||"<p>Aucune notification</p>";notif=0;document.getElementById("nbNotif").innerText=notif;}

function exporter(){prompt("Copie ta sauvegarde:",JSON.stringify(posts));}

function imprimer(){window.print();}

function ouvrirParams(){let b=document.getElementById("paramsBox");b.style.display=b.style.display=="none"?"block":"none";document.getElementById("txtPrive").innerText=prive?"Prive":"Public";document.getElementById("txtAnniv").innerText=anniv?"Anniversaire : "+anniv:"Anniversaire : non defini";}

function togglePrive(){prive=!prive;sauver();ouvrirParams();afficher();}

function sauverAnniv(){anniv=document.getElementById("anniv").value;sauver();ouvrirParams();}

function voirAdmin(){let totalLikes=posts.reduce((s,p)=>s+p.likes,0);document.getElementById("adminBox").innerHTML="<p>Posts: "+posts.length+" | Likes: "+totalLikes+" | Abonnes: "+abonnes+" | Amis: "+amis.length+" | Points: "+points+"</p>";}

function changerPhoto(){let u=prompt("Lien photo profil:");if(u){document.getElementById("photoProfil").innerHTML="<img src='"+u+"'>";}}

function changerCover(){let u=prompt("Lien nouvelle couverture:");if(u){document.getElementById("maCover").style.backgroundImage="url("+u+")";}}

function modifierBio(){let b=prompt("Ta nouvelle bio:",bio);if(b){bio=b;sauver();afficher();}}

function suivre(){if(jeSuis){jeSuis=false;abonnes--;}else{jeSuis=true;abonnes++;ajouterPoints(5);}sauver();majSuivre();}

function majSuivre(){document.getElementById("nbAbonnes").innerText=abonnes;document.getElementById("btnSuivre").innerText=jeSuis?"Suivi":"Suivre";document.getElementById("bioText").innerText=bio;let v=posts.reduce((s,p)=>s+(p.vues||0),0);document.getElementById("totalVues").innerText=v;if(userConnecte)document.getElementById("nomProfil").innerText=userConnecte+" ✅";document.getElementById("txtPoints").innerText=points;document.getElementById("nbPanier").innerText=panier.length;document.getElementById("listeAmis").innerText=amis.length?amis.join(", "):"Aucun ami pour l'instant";}

function ouvrirChat(){let b=document.getElementById("chatBox");b.style.display=b.style.display=="none"?"block":"none";afficherChat();}

function envoyerChat(){let t=document.getElementById("chatInput").value;if(!t)return;chats.push(t);notifs.push("Nouveau message: "+t);sauver();document.getElementById("chatInput").value="";afficherChat();}

function envoyerVocal(){chats.push("Message vocal");sauver();afficherChat();}

function afficherChat(){document.getElementById("chatMsgs").innerHTML=chats.map(c=>"<p>"+c+"</p>").join("");}

function creerSondage(){let q=prompt("Question sondage:");if(q){posts.unshift({nom:"Sondage",img:"",legende:q+" (Oui / Non)",comments:[],date:new Date().toLocaleString(),likes:0,fav:false,react:"",isVideo:false,cat:"Général",vues:0,epingle:false,archive:false});sauver();afficher();}}

function creerEvent(){let e=prompt("Nom évènement:");if(e){posts.unshift({nom:"Evenement",img:"",legende:e,comments:[],date:new Date().toLocaleString(),likes:0,fav:false,react:"",isVideo:false,cat:"Général",vues:0,epingle:false,archive:false});sauver();afficher();}}

function ajouterMusique(){let m=prompt("Titre musique:");if(m){posts.unshift({nom:"Musique",img:"",legende:m,comments:[],date:new Date().toLocaleString(),likes:0,fav:false,react:"",isVideo:false,cat:"Musique",vues:0,epingle:false,archive:false});sauver();afficher();}}

function allerLive(){alert("Tu es en LIVE !");posts.unshift({nom:"LIVE",img:"",legende:"LIVE en direct - BOOMMARLEY",comments:[],date:new Date().toLocaleString(),likes:0,fav:false,react:"",isVideo:false,cat:"Général",vues:0,epingle:false,archive:false});sauver();afficher();}

function appelVideo(){alert("Appel video en cours...");ajouterPoints(5);}

function appelVocal(){alert("Appel vocal en cours...");ajouterPoints(5);}

function jouerQuiz(){let r=prompt("QUIZ: Quelle est la capitale du Niger ? a) Zinder b) Niamey c) Maradi");if(r&&r.toLowerCase()=="b"){alert("Bravo ! +20 points");ajouterPoints(20);}else{alert("C'etait Niamey ! Reessaie.");}}

function voirClassement(){alert("CLASSEMENT:\n1. BOOMMARLEY - "+points+" pts\n2. Amina - 80 pts\n3. Moussa - 65 pts\n4. Fatima - 50 pts");}

function voirCalendrier(){let d=new Date();alert("Aujourd'hui : "+d.toLocaleDateString());}

function ajouterAmi(){let n=document.getElementById("amiNom").value;if(!n){alert("Ecris un nom d'abord");return;}suggAmi(n);}

function suggAmi(n){amis.push(n);notifs.push(n+" est maintenant ton ami");sauver();majSuivre();alert(n+" ajouté !");}

function voirPanier(){let b=document.getElementById("panierBox");b.style.display=b.style.display=="none"?"block":"none";document.getElementById("panierList").innerHTML=panier.map(p=>"<p>"+p+"</p>").join("")||"<p>Panier vide</p>";}

function ajouterPanier(nom){panier.push(nom);notifs.push("Ajouté au panier: "+nom);sauver();majSuivre();alert(nom+" ajouté au panier");}

function payer(){if(!panier.length){alert("Panier vide");return;}alert("Paiement reussi ! Merci ! Total: "+panier.length+" articles");panier=[];ajouterPoints(15);sauver();majSuivre();voirPanier();}

function publier(){let n=document.getElementById("nom").value;let l=document.getElementById("legende").value;let cat=document.getElementById("categorie").value;let file=document.getElementById("imgFile").files[0];let link=document.getElementById("img").value;if(!n||!l){alert("Mets ton nom et ta legende");return;}if(bloques.includes(n)){alert("Cet utilisateur est bloque");return;}if(file){let r=new FileReader();r.onload=function(e){ajouter(n,e.target.result,l,file.type.startsWith("video"),cat);};r.readAsDataURL(file);}else{ajouter(n,link,l,link.includes(".mp4"),cat);}}

function ajouter(n,i,l,isVideo,cat){posts.unshift({nom:n,img:i,legende:l,comments:[],date:new Date().toLocaleString(),likes:0,fav:false,react:"",isVideo:isVideo,cat:cat||"Général",vues:0,epingle:false,archive:false,quiAime:[]});notif++;notifs.push(n+" a publie: "+l);document.getElementById("nbNotif").innerText=notif;ajouterPoints(10);sauver();afficher();document.getElementById("legende").value="";document.getElementById("img").value="";document.getElementById("imgFile").value="";}

function aimer(i){posts[i].likes++;posts[i].vues++;if(!posts[i].quiAime)posts[i].quiAime=[];posts[i].quiAime.push(userConnecte||"Ami");ajouterPoints(2);sauver();afficher();}

function voirQuiAime(i){alert("Aime par : "+(posts[i].quiAime||[]).join(", "));}

function doubleLike(i){posts[i].likes+=2;sauver();afficher();}

function reagir(i){let r=prompt("Reaction:");if(r){posts[i].react=r;sauver();afficher();}}

function favori(i){posts[i].fav=!posts[i].fav;sauver();afficher();}

function commenter(i){

let t=prompt("Ton commentaire:");

if(!t)return;

if(!posts[i].comments)posts[i].comments=[];

posts[i].comments.push({texte:t,likes:0});

ajouterPoints(3);

sauver();

afficher();

}
function aimerComment(i,j){posts[i].comments[j].likes++;sauver();afficher();}

function modifier(i){let t=prompt("Nouvelle legende:",posts[i].legende);if(t){posts[i].legende=t;sauver();afficher();}}

function traduire(i){alert("Traduction: "+posts[i].legende+" -> Hello, this is BOOMMARLEY!");}

function telecharger(i){let a=document.createElement("a");a.href=posts[i].img||"#";a.download="boomarley-post";if(posts[i].img)a.click();else alert("Pas d'image a telecharger");}

function qr(i){prompt("QR Code / Lien:","https://boomarley.com/post/"+i);}

function epingler(i){posts[i].epingle=!posts[i].epingle;posts.sort((a,b)=>(b.epingle?1:0)-(a.epingle?1:0));sauver();afficher();}

function archiver(i){posts[i].archive=!posts[i].archive;sauver();afficher();}

function bloquer(i){let nom=posts[i].nom;bloques.push(nom);alert(nom+" bloque");sauver();afficher();}

function signaler(i){alert("Post signale, merci");}

function partager(i){let texte=posts[i].nom+" : "+posts[i].legende;window.open("https://wa.me/?text="+encodeURIComponent(texte));}

function partagerFB(i){window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(posts[i].legende));}

function partagerInsta(i){alert("Copie pour Instagram / TikTok : "+posts[i].legende);}

function copier(i){prompt("Copie ce lien:","https://boomarley.com/post/"+i);}

function supprimer(i){if(prompt("Mot de passe admin:")=="1234"){posts.splice(i,1);sauver();afficher();}}

function ajouterStory(){let nom=prompt("Ton nom pour la story:");if(!nom)return;let img=prompt("Lien image / video story (ou vide):");stories.unshift({nom:nom,img:img||"",isVideo:(img||"").includes(".mp4")});ajouterPoints(5);sauver();afficherStory();}

function supprimerStory(i){stories.splice(i,1);sauver();afficherStory();}

function afficherStory(){let s=document.getElementById("stories");s.innerHTML="";stories.forEach((st,idx)=>{let m=st.img?(st.isVideo?"<video src='"+st.img+"' style='width:100%;height:100%'></video>":"<img src='"+st.img+"'>"):st.nom[0];s.innerHTML+="<div class='story'><div class='story-rond' onclick=\"alert('"+st.nom+"')\">"+m+"</div><small>"+st.nom+"</small><br><button onclick='supprimerStory("+idx+")'>x</button></div>";});}

function afficher(){let mot=document.getElementById("recherche")?document.getElementById("recherche").value.toLowerCase():"";let monNom=document.getElementById("nom")?document.getElementById("nom").value.toLowerCase():"";let f=document.getElementById("feed");f.innerHTML="";let liste=posts.map((p,idx)=>({p,idx}));if(filtre=="tendance")liste.sort((a,b)=>b.p.likes-a.p.likes);liste.forEach(({p,i})=>{if(bloques.includes(p.nom))return;if(mot&&!p.nom.toLowerCase().includes(mot)&&!p.legende.toLowerCase().includes(mot)&&!(p.cat||"").toLowerCase().includes(mot))return;if(filtre=="moi"&&monNom&&p.nom.toLowerCase()!==monNom)return;if(filtre=="favoris"&&!p.fav)return;if(filtre=="archive"&&!p.archive)return;if(filtre=="boutique"&&p.cat!=="Boutique")return;if(filtre=="groupes"&&p.cat!=="Groupes")return;if(filtre=="amis"&&!amis.includes(p.nom))return;if(filtre=="tout"&&p.archive)return;p.vues=(p.vues||0)+1;let media=p.img?(p.isVideo?"<video src='"+p.img+"' controls></video>":"<img src='"+p.img+"' ondblclick='doubleLike("+i+")'>"):"";let coms=p.comments.map((c,j)=>typeof c=="string"?"<p>"+c+"</p>":"<p>"+c.texte+" <button onclick='aimerComment("+i+","+j+")'>"+c.likes+"</button></p>").join("");f.innerHTML+="<div class='post "+(p.epingle?"epingle":"")+" "+(prive?"prive":"")+"'><b>"+p.nom+"</b> "+(p.react||"")+" "+(p.epingle?"PIN":"")+"<p>"+p.legende+"</p><small>"+(p.cat||"Général")+" | Vues "+p.vues+"</small>"+media+"<br><button onclick='aimer("+i+")'>Like "+p.likes+"</button><button onclick='voirQuiAime("+i+")'>Qui ?</button><button onclick='reagir("+i+")'>React</button><button onclick='commenter("+i+")'>Comment "+p.comments.length+"</button><button onclick='favori("+i+")'>"+(p.fav?"Fav":"Fav")+"</button><button onclick=\"ajouterPanier('"+p.nom+"')\">Panier</button><button onclick='epingler("+i+")'>Pin</button><button onclick='archiver("+i+")'>Archive</button><button onclick='modifier("+i+")'>Edit</button><button onclick='partager("+i+")'>WhatsApp</button><button onclick='partagerFB("+i+")'>FB</button><button onclick='partagerInsta("+i+")'>Insta</button><button onclick='copier("+i+")'>Lien</button><button onclick='qr("+i+")'>QR</button><button onclick='telecharger("+i+")'>Telecharger</button><button onclick='traduire("+i+")'>Trad</button><button onclick='bloquer("+i+")'>Bloquer</button><button onclick='signaler("+i+")'>Signaler</button><button onclick='supprimer("+i+")'>Supprimer</button><div>"+coms+"</div><small>"+p.date+"</small></div>";});afficherStory();majSuivre();sauver();}

afficher();ajouterPoints(0);
document.addEventListener('click', function(e){

  if(e.target.textContent.includes('Like')){

    let n = parseInt(e.target.textContent.replace(/[^0-9]/g,'')) || 0;

    e.target.textContent = 'Like ' + (n+1);

    e.target.style.color = 'red';

  }

});