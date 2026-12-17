var pics = ["https://github.com/YEN20622/12-17-pic/blob/main/1.png?raw=true", "https://github.com/YEN20622/12-17-pic/blob/main/2.png?raw=true", "https://github.com/YEN20622/12-17-pic/blob/main/3.png?raw=true", "https://github.com/YEN20622/12-17-pic/blob/main/4.png?raw=true", "https://github.com/YEN20622/12-17-pic/blob/main/5.png?raw=true", "https://github.com/YEN20622/12-17-pic/blob/main/6.png?raw=true", "https://github.com/YEN20622/12-17-pic/blob/main/7.png?raw=true"];
var i = 0;

window.onload = function () {
  document.body.innerHTML +=
    '<div align="center">' +
    '<img id="p" src="' + pics[0] + '" width="90%"><br>' +
    '<button onclick="go(-1)">⬅ 上一張</button> ' +
    '<button onclick="go(1)">下一張 ➡</button>' +
    '</div>';
};

function go(step) {
  i = (i + step + pics.length) % pics.length;
  document.getElementById("p").src = pics[i];
}
