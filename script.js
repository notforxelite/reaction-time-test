const btn = document.querySelector("#box2");
let start = 0;
let timer = 0;
btn.addEventListener("pointerdown" , function() {
	if (start > 0) {
		btn.textContent = Date.now()-start+"ms - tap to retry";
		btn.style.background = "";
		start = 0;
		return;
	}
	if (timer) {
		clearTimeout(timer);
		timer = 0;
		btn.textContent = "I see what you are trying to do XD, tap";
		return;
	}
	btn.textContent = "wait for green...";
	const delay = 2000 + Math.random() * 3000;
	timer = setTimeout(function() {
		timer = 0;
		btn.style.background = "green";
		btn.textContent = "tap!!!!";
		start = Date.now();
	}, delay);
});
