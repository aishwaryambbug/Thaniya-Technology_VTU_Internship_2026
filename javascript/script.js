document.addEventListener("click", (event) => {
    const result = document.getElementById("result");
    if (
        event.target.tagName == "BUTTON" &&
        event.target.value != "C" &&
        event.target.value != "="
    ) 
    {
        result.innerHTML += event.target.value;
    }

    if (event.target.value == "=") {
        result.innerHTML = eval(result.innerHTML);
    }

    if (event.target.value == "C") {
        result.innerHTML = "";
    }
});