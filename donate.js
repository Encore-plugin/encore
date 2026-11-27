// After a Download click (the download itself is not blocked), show a small, optional tip jar.
// No cookies, no storage, no requests.
const PAYPAL = 'https://www.paypal.com/paypalme/SuperrVenca1';
const TIPS = [['€1', 'a song', '1EUR'], ['€5', 'an EP', '5EUR'], ['€10', 'an album', '10EUR']];

const dialog = document.createElement('dialog');
dialog.className = 'thanks';
dialog.setAttribute('aria-labelledby', 'thanks-title');
dialog.innerHTML = `
	<button type="button" class="thanks-x" aria-label="Close">×</button>
	<div class="thanks-deck" aria-hidden="true">
		<div class="keys">
			${[0, 1, 2].map((x) => `<span class="key" style="--i:${x}"><img src="img/keys/dark-grid-${x}-1.svg" alt=""></span>`).join('')}
		</div>
		<p class="thanks-file">Encore-for-Apple-Music.streamDeckPlugin</p>
		<div class="thanks-bar"><span></span></div>
	</div>
	<div class="thanks-body">
		<h2 id="thanks-title">Now playing: Encore</h2>
		<p>Your download has started. Double-click the file and the Stream Deck app does the rest.</p>
		<p class="thanks-ask">Encore is free and always will be – made by one person, with no ads and nothing locked. If it earns a spot on your desk, leave a tip. Pick a track:</p>
		<div class="tips">
			${TIPS.map(([amount, label, path]) => `<a class="tip" href="${PAYPAL}/${path}" target="_blank" rel="noopener"><b>${amount}</b><span>${label}</span></a>`).join('')}
		</div>
		<p class="thanks-foot"><a href="${PAYPAL}" target="_blank" rel="noopener">Any amount via PayPal</a><button type="button" class="thanks-close">Maybe later</button></p>
	</div>`;
document.body.append(dialog);

for (const b of dialog.querySelectorAll('.thanks-x, .thanks-close')) b.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // click on the backdrop

for (const link of document.querySelectorAll('a[data-download]')) {
	link.addEventListener('click', () => setTimeout(() => dialog.showModal(), 300));
}
