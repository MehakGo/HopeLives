/* ========== Quotes ========== */
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const shareQuoteBtn = document.getElementById('shareQuoteBtn');

async function fetchRandomQuote() {
  const targetUrl = 'https://zenquotes.io/api/random';
  const cacheBust = '?timestamp=' + new Date().getTime(); // prevent caching
  const proxyUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent(targetUrl + cacheBust);

  const res = await fetch(proxyUrl);
  if (!res.ok) throw new Error('Failed to fetch');
  const data = await res.json();

  const parsed = JSON.parse(data.contents);
  return { q: parsed[0].q, a: parsed[0].a };
}



  
async function showRandomQuote() {
  quoteText.textContent = 'Loading message...';
  quoteAuthor.textContent = '';
  try {
    const q = await fetchRandomQuote();
    // fade-out then set then fade-in
    quoteText.style.opacity = 0;
    quoteAuthor.style.opacity = 0;
    setTimeout(() => {
      quoteText.textContent = `"${q.q}"`;
      quoteAuthor.textContent = `— ${q.a}`;
      quoteText.style.opacity = 1;
      quoteAuthor.style.opacity = 1;
    }, 350);
  } catch (err) {
    console.error(err);
    quoteText.textContent = 'Unable to load quote. Please try again.';
    quoteAuthor.textContent = '';
  }
}

function showHeartAnimation() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '💖';
  document.body.appendChild(heart);

  // remove heart after animation ends
  setTimeout(() => {
    heart.remove();
  }, 1500);
}


newQuoteBtn?.addEventListener('click', showRandomQuote);
shareQuoteBtn?.addEventListener('click', () => {
  const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
  navigator.clipboard?.writeText(text).then(() => {
    alert('Quote copied! Share it to inspire someone 💖');
  }).catch(()=> alert('Unable to copy on this device.'));
});

showRandomQuote();

/* ========== Contact Form ========== */
const contactForm = document.getElementById('contactForm');
const previewBtn = document.getElementById('previewBtn');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!message) {
    alert('Please write a message to share 🌷');
    return;
  }

  const displayName = name || 'Friend';
  alert(`💖 Thank you, ${displayName}. Your message means a lot!`);
  showHeartAnimation(); // <--- 🎉 heart pops here!
  contactForm.reset();
});


// preview message
previewBtn?.addEventListener('click', () => {
  const name = document.getElementById('name').value.trim() || 'Friend';
  const msg = document.getElementById('message').value.trim();
  if (!msg) { alert('Write a message to preview 🌷'); return; }
  // simple preview window
  const previewHTML = `${name} writes:\n\n"${msg}"`;
  alert(previewHTML);
});

/* ========== Smooth scroll for Learn More ========== */
document.getElementById('learnMoreBtn')?.addEventListener('click', () => {
  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


