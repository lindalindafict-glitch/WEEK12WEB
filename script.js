document.body.innerHTML = `
    <h2>Animasi JavaScript</h2>
    <div id="kotak"></div>
    <br>
    <div id="lingkaran"></div>
`;

document.body.style.cssText = `
    text-align: center;
    font-family: Arial;
`;

document.getElementById("kotak").style.cssText =
    "width:70px;height:70px;background:blue;margin:50px auto;";

document.getElementById("lingkaran").style.cssText =
    "width:70px;height:70px;background:red;border-radius:50%;margin:50px auto;";

// Animasi 1: Bergerak naik turun
gsap.to("#kotak", {
    y: 80,
    duration: 1,
   repeat: -1,
    yoyo: true
});

// Animasi 2: Berputar
gsap.to("#lingkaran", {
     x: 100,
    duration: 1,
    repeat: -1,
    yoyo: true
});