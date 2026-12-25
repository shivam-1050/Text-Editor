
let text = document.getElementById("textarea");

// 1. Bold ON / OFF
function editoroption1() {

    text.style.fontWeight =
        text.style.fontWeight === "bold" ? "normal" : "bold";

}

// 2. Italic ON / OFF
function editoroption2() {

    text.style.fontStyle =
        text.style.fontStyle === "italic" ? "normal" : "italic";

}

// 3. Left Align ON / OFF
function editoroption3() {

    text.style.textAlign =
        text.style.textAlign === "left" ? "" : "left";

}

// 4. Center Align ON / OFF
function editoroption4() {

    text.style.textAlign =
        text.style.textAlign === "center" ? "left" : "center";

}

// 5. Right Align ON / OFF
function editoroption5() {

    text.style.textAlign =
        text.style.textAlign === "right" ? "left" : "right";

}

// 6. Uppercase ON / OFF
function editoroption6() {

    text.style.textTransform =
        text.style.textTransform === "uppercase" ? "none" : "uppercase";

}

// 7. Lowercase ON / OFF
function editoroption7() {

    text.style.textTransform =
        text.style.textTransform === "lowercase" ? "none" : "lowercase";

}

// 8. Capitalize ON / OFF
function editoroption8() {

    text.style.textTransform =
        text.style.textTransform === "capitalize" ? "none" : "capitalize";

}

// 9. Clear Text and Reset Formatting
function editoroption9() {

    text.value = "";

    text.style.fontWeight = "normal";
    text.style.fontStyle = "normal";
    text.style.textAlign = "left";
    text.style.textTransform = "none";

}
