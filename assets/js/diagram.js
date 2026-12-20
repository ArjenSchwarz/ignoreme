// Sizes diagram iframes (see layouts/shortcodes/diagram.html) to their content,
// and keeps them sized when the diagram grows or shrinks, e.g. a details panel opening.
(function () {
	function fit(frame) {
		var doc;
		try {
			doc = frame.contentDocument;
		} catch (e) {
			return; // not same-origin, keep the default height
		}
		if (!doc || !doc.documentElement || !doc.body) {
			return;
		}
		var resize = function () {
			var height = Math.max(doc.documentElement.offsetHeight, doc.body.scrollHeight);
			if (height > 0) {
				frame.style.height = height + 'px';
			}
		};
		resize();
		if (window.ResizeObserver) {
			new ResizeObserver(resize).observe(doc.documentElement);
			new ResizeObserver(resize).observe(doc.body);
		}
	}

	function init() {
		var frames = document.querySelectorAll('iframe.diagram-frame[data-autosize]');
		Array.prototype.forEach.call(frames, function (frame) {
			frame.addEventListener('load', function () { fit(frame); });
			if (frame.contentDocument && frame.contentDocument.readyState === 'complete') {
				fit(frame);
			}
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
