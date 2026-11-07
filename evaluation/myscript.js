function add(a, b) {
    let total = a + b;
    return total;
}

function output() {

    document.getElementById("out2").innerHTML = "4+6=" + add(4, 6);

}
document.getElementById("btn").addEventListener("click", output)