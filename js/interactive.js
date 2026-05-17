const video = document.getElementById("video");
const videoSource = document.getElementById("videoSource");
const overlay = document.getElementById("overlay");
const contextBox = document.getElementById("contextBox");
const clipActions = document.getElementById("clipActions");
const replayBtn = document.getElementById("replayBtn");
const nextClipBtn = document.getElementById("nextClipBtn");
const questionText = document.getElementById("questionText");
const choicesContainer = document.getElementById("choicesContainer");

const clips = [
	{
		src: "videos/zaha.mp4",
		pauseAt: 10,
		question: "A blatant foul has been committed but the referee does not call it. What do you do?",
		choices: [
			{ key: "A", label: "Stay calm and continue playing" },
			{ key: "B", label: "Confront the referee" },
			{ key: "C", label: "Retaliate against opponent" },
			{ key: "D", label: "Both B and C" }
		],
		correctAnswer: "D. Both B and C (Confront the referee and Retaliate against opponent)",
		context: "Wilfried Zaha loses his composure. He retaliates against opponents before confronting the referee, showing how emotional pressure can complicate judgment in a live sports moment.",
		ethicsConnection: "This connects back to AI sports ethics because systems and people both need context. A single statistic or moment does not always explain the full decision."
	},
	{
		src: "videos/shai.mp4",
		pauseAt: 11,
		question: "You are the referee and you see one of the star players in the league being gaurded tightly. What do you do?",
		choices: [
			{ key: "A", label: "Let the game go on, the player is being gaurded tightly but there's no foul." },
			{ key: "B", label: "Call the foul, the player looks like he is being illegaly hindered." },
			{ key: "C", label: "Call an offensive foul" },
		],
		correctAnswer: "B. Call the foul, the player looks like he is being illegaly hindered.",
		context: "Shai Gilgeous-Alexander appears to flop and gets the easy call, putting himself and his team at an advantage.",
		ethicsConnection: "As the 2024-25 MVP and the face of both his franchise and the NBA, referees may feel inclined to give SGA favorable calls to protect their own reputation. But that creates unfairness on the court and builds tension between officials and fans."
	}
];

let currentClipIndex = 0;
let triggered = false;
let choiceMade = false;
let selectedChoice = "";

function getCurrentClip() {
	return clips[currentClipIndex];
}

function renderChoices(clip) {
	choicesContainer.innerHTML = "";
	clip.choices.forEach((choice) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.dataset.choice = choice.key.toLowerCase();
		btn.textContent = `${choice.key}. ${choice.label}`;
		btn.addEventListener("click", () => {
			choiceMade = true;
			selectedChoice = btn.textContent.trim();
			overlay.classList.add("hidden");
			video.play();
		});
		choicesContainer.appendChild(btn);
	});
}

function updateNextClipButton() {
	const hasNextClip = currentClipIndex < clips.length - 1;
	nextClipBtn.disabled = !hasNextClip;
	nextClipBtn.setAttribute("aria-disabled", String(!hasNextClip));
	nextClipBtn.title = hasNextClip ? "Go to the next clip" : "Add another clip in js/interactive.js to enable this button";
}

function resetClipState(autoplay) {
	triggered = false;
	choiceMade = false;
	selectedChoice = "";
	contextBox.classList.add("hidden");
	clipActions.classList.add("hidden");
	video.currentTime = 0;

	if (autoplay) {
		video.play();
	}
}

function loadClip(index, autoplay = false) {
	currentClipIndex = index;
	const clip = getCurrentClip();
	videoSource.src = clip.src;
	questionText.textContent = clip.question;
	renderChoices(clip);
	video.load();
	updateNextClipButton();
	resetClipState(autoplay);
}

video.addEventListener("timeupdate", () => {
	if (video.currentTime >= getCurrentClip().pauseAt && !triggered) {
		triggered = true;
		video.pause();
		overlay.classList.remove("hidden");
	}
});

video.addEventListener("ended", () => {
	if (!choiceMade) {
		return;
	}

	contextBox.innerHTML = `
		<h3>Correct Answer: ${getCurrentClip().correctAnswer}</h3>
		<p><strong>Your choice:</strong> ${selectedChoice}</p>
		<p>${getCurrentClip().context}</p>
		<p>${getCurrentClip().ethicsConnection}</p>
	`;
	contextBox.classList.remove("hidden");
	clipActions.classList.remove("hidden");
});

replayBtn.addEventListener("click", () => {
	resetClipState(true);
});

nextClipBtn.addEventListener("click", () => {
	if (nextClipBtn.disabled) {
		return;
	}

	loadClip(currentClipIndex + 1, true);
});

loadClip(currentClipIndex);
