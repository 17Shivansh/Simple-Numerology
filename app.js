const data = {
  1: {planet:"Sun", traits:"Leadership, confidence, creativity"},
  2: {planet:"Moon", traits:"Emotional, intuitive, gentle"},
  3: {planet:"Jupiter", traits:"Optimistic, expressive, social"},
  4: {planet:"Rahu", traits:"Practical, disciplined, hardworking"},
  5: {planet:"Mercury", traits:"Smart, adaptable, communicative"},
  6: {planet:"Venus", traits:"Loving, caring, artistic"},
  7: {planet:"Ketu", traits:"Spiritual, analytical, calm"},
  8: {planet:"Saturn", traits:"Strong, responsible, ambitious"},
  9: {planet:"Mars", traits:"Energetic, bold, passionate"},
};


function reduceNum(n){
  while(n > 9){
    n = String(n).split("").reduce((a,b)=>a+Number(b),0);
  }
  return n;
}

function calc(){
  let d = Number(document.getElementById("day").value);
  if(d < 1 || d > 31){
    alert("Enter a valid day 1–31");
    return;
  }

  let num = reduceNum(d);
  let info = data[num];

  document.getElementById("result").innerText =
    "Your numerology number is " + num + " — ruled by " + info.planet;

  document.getElementById("traits").innerText =
    "Personality traits: " + info.traits;
}