
// option 1
// const bodyEl = document.getElementsByTagName("body") [0];

// function changeBackground(change) {
//     bodyEl.style.backgroundColor = change;
// }
// end of option 1



// option 2
/* {<select class="button" id="bgSelect">
  <option value="black">default_black</option>
  <option value="slategrey">slategrey</option>
  <option value="#333333">very_dark_gray</option>
</select>


  const bodyEl = document.body;

  document.getElementById("bgSelect").addEventListener("change", (e) => {
    bodyEl.style.backgroundColor = e.target.value;
  }); }*/
//   end of option 2


const app = document.getElementById("changeBackground");

app.innerHTML = `
   <div class="background">
        <div class="strike"><strike>change background</strike></div>
        <select class="button" id="bgSelect">
        <option value="default_black">default black</option>
        <option value="slategrey">slategrey</option>
        <option value="very_dark_gray">very dark gray</option>
      </select>
        </div>
`;



// option 3
 const bodyEl = document.body;

  const colorMap = {
    default_black:  "#000000",
    slategrey:      "slategrey",
    very_dark_gray: "#333333"
  };

  document.getElementById("bgSelect").addEventListener("change", (e) => {
    bodyEl.style.backgroundColor = colorMap[e.target.value];
  });
// end pof option 3


