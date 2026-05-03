export function initMusic(query) {
  const playerContainer = document.getElementById('music-player');

  // 尝试使用Spotify embed
  const spotifyEmbed = document.createElement('iframe');
  spotifyEmbed.style.borderRadius = '12px';
  spotifyEmbed.width = '280';
  spotifyEmbed.height = '80';
  spotifyEmbed.src = `https://open.spotify.com/embed/search/${encodeURIComponent(query)}`;
  spotifyEmbed.allow = 'autoplay; encrypted-media';
  spotifyEmbed.allowTransparency = 'true';

  playerContainer.appendChild(spotifyEmbed);
}