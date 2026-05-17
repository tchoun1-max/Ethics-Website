window.addEventListener('load', function () {
	var video = document.getElementById('heroVideo');
	var source = document.getElementById('heroVideoSource');

	if (!video || !source) {
		return;
	}

	var clips = [
		{ src: 'videos/zaha.mp4', type: 'video/mp4' },
		{ src: 'videos/shai.mp4', type: 'video/mp4' },
		
	];
	var currentClip = 0;
	var clipDuration = 12000;

	function playClip(index) {
		currentClip = index % clips.length;
		source.setAttribute('src', clips[currentClip].src);
		source.setAttribute('type', clips[currentClip].type);
		video.load();
		video.play().catch(function () {});
	}

	video.addEventListener('ended', function () {
		playClip(currentClip + 1);
	});

	setInterval(function () {
		playClip(currentClip + 1);
	}, clipDuration);
});
