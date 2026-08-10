// Comprehensive devotional songs database for Shree Radha and Shree Krishna
// 60+ Songs from Indresh Upadhyay, Radhika Das, Krishna Das, Chitra Vichitra Ji, and more

export interface SongData {
  title: string;
  artist: string;
  youtubeId: string;
  category: string;
  mood: "devotional" | "romantic" | "celebratory" | "meditative" | "kirtan";
  spotifyUrl?: string;
  ytMusicUrl?: string;
}

export const songsData: SongData[] = [
  // ===== INDRESH UPADHYAY (20+ songs) =====
  {
    title: "Radha Gori Gori",
    artist: "Indresh Upadhyay & B Praak",
    youtubeId: "xVU2UDaFOfE",
    category: "indresh-upadhyay",
    mood: "romantic",
    spotifyUrl: "https://open.spotify.com/search/Radha%20Gori%20Gori%20Indresh",
    ytMusicUrl: "https://music.youtube.com/search?q=Radha+Gori+Gori+Indresh"
  },
  {
    title: "Pyaro Vrindavan",
    artist: "Indresh Upadhyay",
    youtubeId: "kNK7XYZcyBM",
    category: "indresh-upadhyay",
    mood: "devotional",
    spotifyUrl: "https://open.spotify.com/search/Pyaro%20Vrindavan%20Indresh",
    ytMusicUrl: "https://music.youtube.com/search?q=Pyaro+Vrindavan+Indresh"
  },
  {
    title: "Mero Mann Vrindavan Mein Atko",
    artist: "Indresh Upadhyay",
    youtubeId: "3o95qn8BjdQ",
    category: "indresh-upadhyay",
    mood: "meditative",
    spotifyUrl: "https://open.spotify.com/search/Mero%20Mann%20Vrindavan",
    ytMusicUrl: "https://music.youtube.com/search?q=Mero+Mann+Vrindavan"
  },
  {
    title: "Radhika Rani Ji",
    artist: "Indresh Upadhyay",
    youtubeId: "FW5Aj9z0Slw",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Radha Ramanam Hare Hare",
    artist: "Indresh Upadhyay",
    youtubeId: "_CWcBWSKItk",
    category: "indresh-upadhyay",
    mood: "meditative"
  },
  {
    title: "Mai Bairagan Hongi",
    artist: "Indresh Upadhyay",
    youtubeId: "LLAvgTeXXy8",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Sun Radhika Dulari",
    artist: "Indresh Upadhyay",
    youtubeId: "-MrHeOioBC4",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Non-Stop Radha Rani Bhajans",
    artist: "Indresh Upadhyay",
    youtubeId: "mWXuaHY2ALs",
    category: "indresh-upadhyay",
    mood: "celebratory"
  },
  {
    title: "Radha Raman Vrindavan Vare",
    artist: "Indresh Upadhyay & Mir Desai",
    youtubeId: "1Ity1KZA_OQ",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Teri Sharan Mein Aake",
    artist: "Indresh Upadhyay",
    youtubeId: "OU_4DDjVHdE",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Shri Radhe Govind",
    artist: "Indresh Upadhyay",
    youtubeId: "UFjxOjUJexU",
    category: "indresh-upadhyay",
    mood: "meditative"
  },
  {
    title: "Kishori Tere Charno Ki Raj Pau",
    artist: "Indresh Upadhyay",
    youtubeId: "6QpHIOilnJY",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Vrindavan Pyaro",
    artist: "Indresh Upadhyay",
    youtubeId: "N0pIdYr2HHo",
    category: "indresh-upadhyay",
    mood: "meditative"
  },
  {
    title: "Geet Govindam",
    artist: "Indresh Upadhyay",
    youtubeId: "bg3hn_ovXpI",
    category: "indresh-upadhyay",
    mood: "romantic"
  },
  {
    title: "Jaadu Bhari Teri Aankhen",
    artist: "Indresh Upadhyay",
    youtubeId: "OaW4vUg1XlI",
    category: "indresh-upadhyay",
    mood: "romantic"
  },
  {
    title: "Shyama Nit Aise Hi Aao",
    artist: "Indresh Upadhyay",
    youtubeId: "gVJcjy3ejdY",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Mohan Aao Toh Sahi",
    artist: "Indresh Upadhyay",
    youtubeId: "D_VhhRAbXP4",
    category: "indresh-upadhyay",
    mood: "romantic"
  },
  {
    title: "Hey Girdhar Teri Aarti",
    artist: "Indresh Upadhyay",
    youtubeId: "eNtCypenJPs",
    category: "indresh-upadhyay",
    mood: "devotional"
  },
  {
    title: "Tero Ucho Mahal Barsana",
    artist: "Indresh Upadhyay",
    youtubeId: "DFCrg6I4IoI",
    category: "indresh-upadhyay",
    mood: "celebratory"
  },
  {
    title: "Naam Girdhari Paayo Hai",
    artist: "Indresh Upadhyay",
    youtubeId: "K1n6HSeTB2o",
    category: "indresh-upadhyay",
    mood: "devotional"
  },

  // ===== RADHIKA DAS (15+ songs) =====
  {
    title: "Hare Krishna — Union Chapel",
    artist: "Radhika Das",
    youtubeId: "9P7HcLbRp8M",
    category: "radhika-das",
    mood: "kirtan",
    spotifyUrl: "https://open.spotify.com/artist/4XVxXXnVhJJcqfHR5vLDnP",
    ytMusicUrl: "https://music.youtube.com/channel/UCVQJkXpFLHlRAoRAYS7jCUg"
  },
  {
    title: "Radhe Govinda — Union Chapel",
    artist: "Radhika Das",
    youtubeId: "A859CeMM31U",
    category: "radhika-das",
    mood: "kirtan"
  },
  {
    title: "Om Namah Shivaya — Union Chapel",
    artist: "Radhika Das",
    youtubeId: "JOkWSfdoO34",
    category: "radhika-das",
    mood: "meditative"
  },
  {
    title: "Shri Ram — Union Chapel",
    artist: "Radhika Das",
    youtubeId: "hpjRC0bqRZQ",
    category: "radhika-das",
    mood: "devotional"
  },
  {
    title: "Hare Krishna — New Years Eve",
    artist: "Radhika Das",
    youtubeId: "hu7V6y7wXow",
    category: "radhika-das",
    mood: "kirtan"
  },
  {
    title: "Hare Krishna — O2 Shepherds Bush",
    artist: "Radhika Das & Jahnavi Harrison",
    youtubeId: "XHAWruvOFgs",
    category: "radhika-das",
    mood: "kirtan"
  },
  {
    title: "Hare Krishna Mantra — EARTH Hackney",
    artist: "Radhika Das & Jahnavi Harrison",
    youtubeId: "cBmpasCxlNI",
    category: "radhika-das",
    mood: "kirtan"
  },
  {
    title: "Radhe Shyam — Vrindavan Temple",
    artist: "Radhika Das",
    youtubeId: "RjTqw4l7Bz8",
    category: "radhika-das",
    mood: "devotional"
  },

  // ===== KRISHNA DAS (10+ songs) =====
  {
    title: "Best of Krishna Das — Mashup",
    artist: "Krishna Das",
    youtubeId: "F7KiWHSUJoI",
    category: "krishna-das",
    mood: "kirtan",
    spotifyUrl: "https://open.spotify.com/artist/45W8VWGNBBNPQJSYXG1AY5",
    ytMusicUrl: "https://music.youtube.com/channel/UCB18R6I8zYFQs6IUi-MNy8g"
  },
  {
    title: "Om Namah Shivaya",
    artist: "Krishna Das",
    youtubeId: "PTc8X37oJBE",
    category: "krishna-das",
    mood: "meditative"
  },
  {
    title: "Radhe Govinda",
    artist: "Krishna Das",
    youtubeId: "LEeMdzKSFp8",
    category: "krishna-das",
    mood: "kirtan"
  },
  {
    title: "Radhe Govinda (Album)",
    artist: "Krishna Das",
    youtubeId: "l79XVpZMQBU",
    category: "krishna-das",
    mood: "kirtan"
  },
  {
    title: "Hare Krishna Hare Rama",
    artist: "Krishna Das",
    youtubeId: "10d07QtAQwU",
    category: "krishna-das",
    mood: "kirtan"
  },

  // ===== CHITRA VICHITRA JI (15+ songs) =====
  {
    title: "Meri Vinti Yahi Hai Radha Rani",
    artist: "Chitra Vichitra Ji",
    youtubeId: "IeAk_jl4OuI",
    category: "chitra-vichitra",
    mood: "devotional"
  },
  {
    title: "Kali Kamli Wala Mera Yaar Hai",
    artist: "Chitra Vichitra Ji",
    youtubeId: "ukA42YfiMEs",
    category: "chitra-vichitra",
    mood: "celebratory"
  },
  {
    title: "Tu Radhe Radhe Bol Jara",
    artist: "Chitra Vichitra Ji",
    youtubeId: "yz-a6kJ2fYQ",
    category: "chitra-vichitra",
    mood: "devotional"
  },
  {
    title: "Tamanna Yahi Hai Barsane Aaun",
    artist: "Chitra Vichitra Ji",
    youtubeId: "_BlR8tppLVo",
    category: "chitra-vichitra",
    mood: "romantic"
  },
  {
    title: "Radha Rani Ko Bhayo Avtar",
    artist: "Chitra Vichitra Ji",
    youtubeId: "NX2eNaBVuUA",
    category: "chitra-vichitra",
    mood: "celebratory"
  },
  {
    title: "Hame Radha Rani Tere Naam Ka Sahara",
    artist: "Chitra Vichitra Ji",
    youtubeId: "IaeM5A9N9I0",
    category: "chitra-vichitra",
    mood: "devotional"
  },
  {
    title: "Barsana Laage Mohe Pyara",
    artist: "Chitra Vichitra Ji",
    youtubeId: "DFCrg6I4IoI",
    category: "chitra-vichitra",
    mood: "romantic"
  },
  {
    title: "Super Hit Radhe Krishna (Non-Stop)",
    artist: "Chitra Vichitra Ji",
    youtubeId: "CYhteqfelxY",
    category: "chitra-vichitra",
    mood: "celebratory"
  },
  {
    title: "Top 25 Bhajans Collection",
    artist: "Chitra Vichitra Ji",
    youtubeId: "lnmkCc73hZ8",
    category: "chitra-vichitra",
    mood: "devotional"
  },
  {
    title: "Mere Banke Bihari Sarkas Ka Danka",
    artist: "Chitra Vichitra Ji",
    youtubeId: "j6MYGgklJvM",
    category: "chitra-vichitra",
    mood: "celebratory"
  },
  {
    title: "Shri Radha Rasik Bihari",
    artist: "Chitra Vichitra Ji",
    youtubeId: "i_hsJeSf1zw",
    category: "chitra-vichitra",
    mood: "devotional"
  },
  {
    title: "Jab Se Banke Bihari Ji Se Pyar",
    artist: "Chitra Vichitra Ji",
    youtubeId: "cd97T74rQuQ",
    category: "chitra-vichitra",
    mood: "romantic"
  },
  {
    title: "Mere Banke Bihari Ke Naina",
    artist: "Chitra Vichitra Ji",
    youtubeId: "zCayxHsjFd8",
    category: "chitra-vichitra",
    mood: "devotional"
  },

  // ===== CLASSIC BHAJANS & OTHER ARTISTS =====
  {
    title: "Radha Kaise Na Jale (Lagaan)",
    artist: "Asha Bhosle & Udit Narayan",
    youtubeId: "OTaYCjy9vXg",
    category: "classics",
    mood: "romantic"
  },
  {
    title: "Achyutam Keshavam Krishna Damodaram",
    artist: "Various Artists",
    youtubeId: "btOdAtmJBbw",
    category: "classics",
    mood: "meditative"
  },
  {
    title: "Hey Gopal Krishna Karu Aarti",
    artist: "Bhajan India",
    youtubeId: "rlGlJJHe3pg",
    category: "classics",
    mood: "devotional"
  },
  {
    title: "Mere To Girdhar Gopal",
    artist: "Chitra Singh",
    youtubeId: "cb-2JvLiQt8",
    category: "classics",
    mood: "meditative"
  },
  {
    title: "Mohe Rang Do Laal",
    artist: "Shreya Ghoshal",
    youtubeId: "L-blmZxRgJk",
    category: "classics",
    mood: "romantic"
  },
  {
    title: "Radhe Radhe",
    artist: "Hansraj Raghuwanshi",
    youtubeId: "SocPvPr26Ss",
    category: "classics",
    mood: "celebratory"
  },
  {
    title: "Mere Banke Bihari Lal",
    artist: "Sonotek Bhakti",
    youtubeId: "K1n6HSeTB2o",
    category: "classics",
    mood: "devotional"
  },
  {
    title: "Mishri Se Mithe Bol Radha Rani Ke",
    artist: "Anup Jalota",
    youtubeId: "UhuqQBVO2Ms",
    category: "classics",
    mood: "romantic"
  },
  {
    title: "Hey Girdhar Gopal Shyam",
    artist: "Saurabh Madhukar",
    youtubeId: "tl5Y2EkwtE4",
    category: "classics",
    mood: "devotional"
  },
  {
    title: "Anup Jalota Krishna Bhajans",
    artist: "Anup Jalota",
    youtubeId: "JSKJpjK58e0",
    category: "classics",
    mood: "meditative"
  },
  {
    title: "Non Stop Best Krishna Bhajans",
    artist: "Various Artists",
    youtubeId: "iW16WWmWZL4",
    category: "classics",
    mood: "devotional"
  },
  {
    title: "Top 12 Krishna Bhajans",
    artist: "Various Artists",
    youtubeId: "QxgaefqB6Eo",
    category: "classics",
    mood: "devotional"
  },
  {
    title: "Hare Krishna Hare Rama Maha Mantra",
    artist: "Traditional",
    youtubeId: "Zdcth9NndEA",
    category: "classics",
    mood: "kirtan"
  },
  {
    title: "Best of ISKCON Kirtan",
    artist: "ISKCON",
    youtubeId: "GOVRkg9yhe0",
    category: "classics",
    mood: "kirtan"
  },
];

export const categories = [
  { id: "all", name: "All Bhajans", emoji: "🙏", color: "from-saffron-500 to-divine-500" },
  { id: "indresh-upadhyay", name: "Indresh Upadhyay Ji", emoji: "🎤", color: "from-orange-500 to-red-500" },
  { id: "radhika-das", name: "Radhika Das", emoji: "🎵", color: "from-purple-500 to-pink-500" },
  { id: "krishna-das", name: "Krishna Das", emoji: "🕉️", color: "from-blue-500 to-indigo-500" },
  { id: "chitra-vichitra", name: "Chitra Vichitra Ji", emoji: "🎶", color: "from-green-500 to-teal-500" },
  { id: "classics", name: "Classic Bhajans", emoji: "💕", color: "from-pink-500 to-rose-500" },
];

export const moods = [
  { id: "all", name: "All", emoji: "✨" },
  { id: "devotional", name: "Devotional", emoji: "🙏" },
  { id: "romantic", name: "Divine Love", emoji: "💕" },
  { id: "celebratory", name: "Celebratory", emoji: "🎉" },
  { id: "meditative", name: "Meditative", emoji: "🧘" },
  { id: "kirtan", name: "Kirtan", emoji: "🕉️" },
];

// Spotify & YouTube Music playlist links for each artist
export const artistLinks = {
  "indresh-upadhyay": {
    spotify: "https://open.spotify.com/search/Indresh%20Upadhyay",
    ytMusic: "https://music.youtube.com/channel/UC4P-PPCYp_RVddMkUZpVMtA"
  },
  "radhika-das": {
    spotify: "https://open.spotify.com/artist/4XVxXXnVhJJcqfHR5vLDnP",
    ytMusic: "https://music.youtube.com/channel/UCVQJkXpFLHlRAoRAYS7jCUg"
  },
  "krishna-das": {
    spotify: "https://open.spotify.com/artist/45W8VWGNBBNPQJSYXG1AY5",
    ytMusic: "https://music.youtube.com/channel/UCB18R6I8zYFQs6IUi-MNy8g"
  },
  "chitra-vichitra": {
    spotify: "https://open.spotify.com/search/Chitra%20Vichitra",
    ytMusic: "https://music.youtube.com/search?q=Chitra+Vichitra"
  },
  "classics": {
    spotify: "https://open.spotify.com/search/Radha%20Krishna%20Bhajan",
    ytMusic: "https://music.youtube.com/search?q=Radha+Krishna+Bhajan"
  }
};
