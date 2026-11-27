// After a Download click (the download itself is not blocked), show a small, optional donate note.
// No cookies, no storage, no requests.
const PAYPAL = 'https://www.paypal.com/paypalme/SuperrVenca1';

const dialog = document.createElement('dialog');
dialog.className = 'thanks';
dialog.setAttribute('aria-labelledby', 'thanks-title');
dialog.innerHTML = `
	<img class="thanks-icon" src="img/icon.png" alt="" width="56" height="56">
	<h2 id="thanks-title">Your download is on its way</h2>
	<p>Double-click the file and the Stream Deck app installs Encore.</p>
	<p>Encore is free and it stays free – no ads, no account, nothing locked. It's made by one person in their spare time.</p>
	<p>If it makes your desk a little nicer, you can chip in whatever it's worth to you. Even the price of a single song keeps the next update coming.</p>
	<div class="thanks-actions">
		<a class="cta" href="${PAYPAL}" target="_blank" rel="noopener">Donate via PayPal</a>
		<button type="button" class="thanks-close">Maybe later</button>
	</div>`;
document.body.append(dialog);

dialog.querySelector('.thanks-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // click on the backdrop

for (const link of document.querySelectorAll('a[data-download]')) {
	link.addEventListener('click', () => setTimeout(() => dialog.showModal(), 300));
}
