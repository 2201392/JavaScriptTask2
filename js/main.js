var offCount = 0;

function showDate() {
  var now = new Date();
  document.getElementById("dateResult").innerHTML = now;
}

function turnOn() {
  document.getElementById("bulb").src = "https://www.w3schools.com/js/pic_bulbon.gif";
}

function turnOff() {
  document.getElementById("bulb").src = "https://www.w3schools.com/js/pic_bulboff.gif";
  offCount++;
  document.getElementById("counter").innerHTML = offCount;
}