import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
};

  let pronoun = ['the', 'our'];
  let adj = ['great', 'big'];
  let noun = ['jogger', 'racoon'];
  const domains = ['com', 'es', 'dev', 'io', 'net'];

  /* const web = (arr) => {
    return Math.floor(Math.random() * arr.length)
  }

  let generator = pronoun[web(pronoun)] + `` + adj[web(adj)] + `` + noun[web(noun)] + `.` + domains[web(domains)];
  console.log(generator) */

noun[0] = 'jogges';
noun[1] = 'racom';
  pronoun.forEach(i =>{
    adj.forEach(j =>{
      noun.forEach(k =>{
        domains.forEach(h =>{
          if(k.endsWith(h)){
            console.log(`${i}${j}${k.slice(0, -h.length)}.${h}`)
          } else {
            console.log(`${i}${j}${k}.${h}`)
          }
        })
      })
    })
  })