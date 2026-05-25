// setting colors palette
let cores = ["LightGreen", "SaddleBrown", "RosyBrown", "MediumPurple", "DeepPink", "DarkRed", "Snow", "blue"];

// startin i as 0 so it can iterate through the array
let i = 0;

function mudarCor(){ 
    document.body.style.backgroundColor = cores[i];

    
    // iterating the array
    i = i + 1;

    // restarts array when it gets to the end
    if (i >= cores.length) {
        i =0;
    }
   

}
