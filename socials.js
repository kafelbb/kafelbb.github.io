document.addEventListener('DOMContentLoaded', () => {
  const urlMap = {

    'more about me': 'more.html',
    'my works': 'hobbies.html',
    'back': 'index.html',

    'github' : 'https://github.com/kafelbb',
    'tiktok' :'https://www.tiktok.com/@rosinfluxx',
    'youtube' : 'https://www.youtube.com/@kafelbb',
    'soundcloud' : 'https://on.soundcloud.com/0MQzL7n0pa5H7TNmtp',
    'music playlist' : 'https://youtube.com/playlist?list=PLR5_tz9kRn6A&si=qgNiQqrf7YFtKH1j'
  };

  document.addEventListener('click', (event) => {

    const button = event.target.closest('.btn, .linkbtn');
    if (!button) return;

    event.preventDefault();


    const buttonText = button.textContent.trim().toLowerCase();
    const targetUrl = urlMap[buttonText];

    if (targetUrl) {

      if (targetUrl.startsWith('http')) {
        window.open(targetUrl, '_blank');
      } else {

        window.location.href = targetUrl;
      }
    }
  });
});