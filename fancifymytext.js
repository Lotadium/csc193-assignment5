function bigger() {
    document.getElementById("textInput").style.fontSize = "30pt";
}
 
function fancyStyle() {
    var textarea = document.getElementById("textInput");
    var isFancy = document.getElementById("fancyShmancy").checked;
 
    if (isFancy) {
        textarea.style.fontWeight = "bold";
        textarea.style.color = "blue";
        textarea.style.textDecoration = "underline";
    } else {
        textarea.style.fontWeight = "normal";
        textarea.style.color = "";
        textarea.style.textDecoration = "none";
    }
}
 
function moo() {
    var textarea = document.getElementById("textInput");
    var text = textarea.value.toUpperCase();
 
    var sentences = text.split(".");
    for (var i = 0; i < sentences.length; i++) {
        var sentence = sentences[i].trimEnd();
        if (sentence.length > 0) {
            var words = sentence.split(" ");
           
            for (var j = words.length - 1; j >= 0; j--) {
                if (words[j].trim() !== "") {
                    words[j] = words[j] + "-MOO";
                    break;
                }
            }
            sentences[i] = words.join(" ");
        }
    }
    textarea.value = sentences.join(".");
}