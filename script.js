var pics = [
  "https://raw.githubusercontent.com/YEN20622/12-17-pic/main/1.png",
  "https://raw.githubusercontent.com/YEN20622/12-17-pic/main/2.png",
  "https://raw.githubusercontent.com/YEN20622/12-17-pic/main/3.png",
  "https://raw.githubusercontent.com/YEN20622/12-17-pic/main/4.png",
  "https://raw.githubusercontent.com/YEN20622/12-17-pic/main/5.png",
  "https://raw.githubusercontent.com/YEN20622/12-17-pic/main/6.png",
  "https://raw.githubusercontent.com/YEN20622/12-17-pic/main/7.png"
];

var i = 0;

function go(step) {
  i = (i + step + pics.length) % pics.length;
  var img = document.getElementById("p");
  if (img) {
    img.src = pics[i];
  }
}
