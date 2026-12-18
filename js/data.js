// ================================
// BOOM - Données mockées
// ================================

const currentUser = {
  id: 1,
  username: "boom",
  fullName: "Boom",
  avatar: "https://i.pravatar.cc/150?img=12",
  bio: "🔥 Créateur de contenu | Musique & Vibes
📍 Abidjan, Côte d'Ivoire
🎶 #BOOM",
  postsCount: 24,
  followers: 12840,
  following: 312,
  isVerified: true
};

const stories = [
  { id: 1, username: "boom", avatar: "https://i.pravatar.cc/150?img=12", hasNew: false, isOwn: true },
  { id: 2, username: "aya_nakamura", avatar: "https://i.pravatar.cc/150?img=5", hasNew: true },
  { id: 3, username: "damso_off", avatar: "https://i.pravatar.cc/150?img=33", hasNew: true },
  { id: 4, username: "niska_officiel", avatar: "https://i.pravatar.cc/150?img=15", hasNew: true },
  { id: 5, username: "gims", avatar: "https://i.pravatar.cc/150?img=68", hasNew: false },
  { id: 6, username: "sferaebbasta", avatar: "https://i.pravatar.cc/150?img=25", hasNew: true },
  { id: 7, username: "burnaboy", avatar: "https://i.pravatar.cc/150?img=60", hasNew: true },
  { id: 8, username: "tiakola", avatar: "https://i.pravatar.cc/150?img=42", hasNew: false },
];

const posts = [
  {
    id: 1,
    username: "aya_nakamura",
    avatar: "https://i.pravatar.cc/150?img=5",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    caption: "Nouveau projet en approche 🔥 Qui est prêt ? #newera",
    likes: 45230,
    comments: 1284,
    time: "2h",
    liked: false,
    saved: false
  },
  {
    id: 2,
    username: "damso_off",
    avatar: "https://i.pravatar.cc/150?img=33",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    caption: "Studio session. Patience. 🎹",
    likes: 28910,
    comments: 876,
    time: "5h",
    liked: true,
    saved: false
  },
  {
    id: 3,
    username: "niska_officiel",
    avatar: "https://i.pravatar.cc/150?img=15",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    caption: "Abidjan forever 🇨🇮 #BOOM vibes",
    likes: 15670,
    comments: 432,
    time: "8h",
    liked: false,
    saved: true
  },
  {
    id: 4,
    username: "gims",
    avatar: "https://i.pravatar.cc/150?img=68",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
    caption: "Merci pour tout l’amour ❤️",
    likes: 98450,
    comments: 3210,
    time: "12h",
    liked: false,
    saved: false
  },
  {
    id: 5,
    username: "burnaboy",
    avatar: "https://i.pravatar.cc/150?img=60",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
    caption: "African Giant still standing 🌍",
    likes: 67200,
    comments: 1890,
    time: "1j",
    liked: true,
    saved: false
  }
];

const suggestions = [
  { id: 10, username: "sdm_officiel", avatar: "https://i.pravatar.cc/150?img=20", fullName: "SDM", mutual: "Suivi par aya_nakamura + 12 autres" },
  { id: 11, username: "plyzski", avatar: "https://i.pravatar.cc/150?img=28", fullName: "Plyzski", mutual: "Suivi par damso_off" },
  { id: 12, username: "letodj", avatar: "https://i.pravatar.cc/150?img=45", fullName: "Leto", mutual: "Nouveau sur BOOM" },
  { id: 13, username: "ronisia", avatar: "https://i.pravatar.cc/150?img=9", fullName: "Ronisia", mutual: "Suivi par niska_officiel + 8 autres" },
  { id: 14, username: "ninho", avatar: "https://i.pravatar.cc/150?img=52", fullName: "Ninho", mutual: "Populaire" },
];

const explorePosts = [
  { id: 101, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", likes: 164000, views: 164000 },
  { id: 102, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80", likes: 2400000, views: 2400000 },
  { id: 103, image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80", likes: 141000, views: 141000 },
  { id: 104, image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80", likes: 126000, views: 126000 },
  { id: 105, image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80", likes: 71900, views: 71900 },
  { id: 106, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80", likes: 4800000, views: 4800000 },
  { id: 107, image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&q=80", likes: 216000, views: 216000 },
  { id: 108, image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80", likes: 1200000, views: 1200000 },
  { id: 109, image: "https://images.unsplash.com/photo-1426604966848-d7adac402b0f?w=600&q=80", likes: 107000, views: 107000 },
  { id: 110, image: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=600&q=80", likes: 4500000, views: 4500000 },
  { id: 111, image: "https://picsum.photos/id/201/600/600", likes: 345000, views: 345000 },
  { id: 112, image: "https://picsum.photos/id/202/600/600", likes: 197000, views: 197000 },
  { id: 113, image: "https://picsum.photos/id/203/600/600", likes: 89000, views: 89000 },
  { id: 114, image: "https://picsum.photos/id/204/600/600", likes: 512000, views: 512000 },
  { id: 115, image: "https://picsum.photos/id/205/600/600", likes: 78000, views: 78000 },
];

const profilePosts = [
  { id: 201, image: "https://picsum.photos/id/201/600/600", likes: 3400 },
  { id: 202, image: "https://picsum.photos/id/202/600/600", likes: 5100 },
  { id: 203, image: "https://picsum.photos/id/203/600/600", likes: 2800 },
  { id: 204, image: "https://picsum.photos/id/204/600/600", likes: 7200 },
  { id: 205, image: "https://picsum.photos/id/205/600/600", likes: 1900 },
  { id: 206, image: "https://picsum.photos/id/206/600/600", likes: 4500 },
  { id: 207, image: "https://picsum.photos/id/207/600/600", likes: 6100 },
  { id: 208, image: "https://picsum.photos/id/208/600/600", likes: 3300 },
  { id: 209, image: "https://picsum.photos/id/209/600/600", likes: 8700 },
];

// ----- MESSAGES -----
const conversations = [
  {
    id: 1,
    username: "aya_nakamura",
    avatar: "https://i.pravatar.cc/150?img=5",
    lastMessage: "Le clip est trop fort 🔥",
    time: "12min",
    unread: 2,
    messages: [
      { from: "them", text: "Salut ! T’as vu le nouveau son ?", time: "10:42" },
      { from: "me", text: "Ouais il tape trop fort 🔥", time: "10:45" },
      { from: "them", text: "Le clip est trop fort 🔥", time: "10:48" },
    ]
  },
  {
    id: 2,
    username: "damso_off",
    avatar: "https://i.pravatar.cc/150?img=33",
    lastMessage: "On se retrouve en studio ?",
    time: "1h",
    unread: 0,
    messages: [
      { from: "them", text: "Wesh ça va ?", time: "09:15" },
      { from: "me", text: "Tranquille et toi ?", time: "09:20" },
      { from: "them", text: "On se retrouve en studio ?", time: "09:22" },
    ]
  },
  {
    id: 3,
    username: "niska_officiel",
    avatar: "https://i.pravatar.cc/150?img=15",
    lastMessage: "Abidjan ce weekend 🇨🇮",
    time: "3h",
    unread: 1,
    messages: [
      { from: "them", text: "Abidjan ce weekend 🇨🇮", time: "08:01" },
    ]
  },
  {
    id: 4,
    username: "gims",
    avatar: "https://i.pravatar.cc/150?img=68",
    lastMessage: "Merci pour le support frère",
    time: "1j",
    unread: 0,
    messages: [
      { from: "me", text: "Le projet est trop fort !", time: "Hier" },
      { from: "them", text: "Merci pour le support frère", time: "Hier" },
    ]
  },
  {
    id: 5,
    username: "burnaboy",
    avatar: "https://i.pravatar.cc/150?img=60",
    lastMessage: "African Giant 🌍",
    time: "2j",
    unread: 0,
    messages: [
      { from: "them", text: "African Giant 🌍", time: "2j" },
    ]
  }
];

// ----- REELS -----
const reels = [
  {
    id: 1,
    username: "aya_nakamura",
    avatar: "https://i.pravatar.cc/150?img=5",
    video: "https://picsum.photos/id/1015/600/900",
    caption: "Nouveau flow 🔥 #BOOM",
    likes: 45200,
    comments: 1203
  },
  {
    id: 2,
    username: "damso_off",
    avatar: "https://i.pravatar.cc/150?img=33",
    video: "https://picsum.photos/id/1016/600/900",
    caption: "Studio vibes only",
    likes: 28900,
    comments: 876
  },
  {
    id: 3,
    username: "niska_officiel",
    avatar: "https://i.pravatar.cc/150?img=15",
    video: "https://picsum.photos/id/1025/600/900",
    caption: "Côte d’Ivoire 🇨🇮",
    likes: 15600,
    comments: 432
  },
  {
    id: 4,
    username: "boom",
    avatar: "https://i.pravatar.cc/150?img=12",
    video: "https://picsum.photos/id/1035/600/900",
    caption: "Premier reel officiel 🚀",
    likes: 8700,
    comments: 210
  }
];

// ----- NOTIFICATIONS -----
const notifications = [
  { id: 1, type: "like", user: "aya_nakamura", avatar: "https://i.pravatar.cc/150?img=5", text: "a aimé votre publication", time: "2min", postImage: "https://picsum.photos/id/201/100/100", unread: true },
  { id: 2, type: "follow", user: "damso_off", avatar: "https://i.pravatar.cc/150?img=33", text: "a commencé à vous suivre", time: "15min", unread: true },
  { id: 3, type: "comment", user: "niska_officiel", avatar: "https://i.pravatar.cc/150?img=15", text: "a commenté : Trop fort 🔥", time: "1h", postImage: "https://picsum.photos/id/202/100/100", unread: true },
  { id: 4, type: "like", user: "gims", avatar: "https://i.pravatar.cc/150?img=68", text: "a aimé votre publication", time: "3h", postImage: "https://picsum.photos/id/203/100/100", unread: false },
  { id: 5, type: "mention", user: "burnaboy", avatar: "https://i.pravatar.cc/150?img=60", text: "vous a mentionné dans un commentaire", time: "5h", unread: false },
  { id: 6, type: "follow", user: "sdm_officiel", avatar: "https://i.pravatar.cc/150?img=20", text: "a commencé à vous suivre", time: "1j", unread: false },
  { id: 7, type: "like", user: "ronisia", avatar: "https://i.pravatar.cc/150?img=9", text: "et 12 autres ont aimé votre story", time: "1j", unread: false },
  { id: 8, type: "comment", user: "ninho", avatar: "https://i.pravatar.cc/150?img=52", text: "a commenté : On attend la suite 👀", time: "2j", postImage: "https://picsum.photos/id/204/100/100", unread: false },
];

// ----- SAVED POSTS -----
const savedPosts = [
  { id: 301, image: "https://picsum.photos/id/301/600/600", likes: 4200 },
  { id: 302, image: "https://picsum.photos/id/302/600/600", likes: 1800 },
  { id: 303, image: "https://picsum.photos/id/303/600/600", likes: 6700 },
  { id: 304, image: "https://picsum.photos/id/304/600/600", likes: 2900 },
  { id: 305, image: "https://picsum.photos/id/305/600/600", likes: 5100 },
  { id: 306, image: "https://picsum.photos/id/306/600/600", likes: 3400 },
];

// ----- COMMENTS -----
const commentsData = {
  1: [
    { user: "damso_off", avatar: "https://i.pravatar.cc/150?img=33", text: "Trop chaud 🔥", time: "1h" },
    { user: "niska_officiel", avatar: "https://i.pravatar.cc/150?img=15", text: "On attend la suite", time: "45min" },
    { user: "gims", avatar: "https://i.pravatar.cc/150?img=68", text: "Classique", time: "20min" }
  ],
  2: [
    { user: "aya_nakamura", avatar: "https://i.pravatar.cc/150?img=5", text: "Studio king 🎹", time: "3h" },
    { user: "boom", avatar: "https://i.pravatar.cc/150?img=12", text: "Respect 🫡", time: "2h" }
  ],
  3: [
    { user: "burnaboy", avatar: "https://i.pravatar.cc/150?img=60", text: "Abidjan energy 🇨🇮", time: "5h" }
  ],
  4: [
    { user: "ninho", avatar: "https://i.pravatar.cc/150?img=52", text: "Merci pour tout l’amour ❤️", time: "8h" },
    { user: "ronisia", avatar: "https://i.pravatar.cc/150?img=9", text: "Trop fort", time: "6h" }
  ],
  5: [
    { user: "sdm_officiel", avatar: "https://i.pravatar.cc/150?img=20", text: "African Giant 🌍", time: "10h" }
  ]
};

// Extra posts for infinite scroll
const morePosts = [
  {
    id: 6,
    username: "tiakola",
    avatar: "https://i.pravatar.cc/150?img=42",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    caption: "Nouveau son bientôt 🎵",
    likes: 9800,
    comments: 340,
    time: "2j",
    liked: false,
    saved: false
  },
  {
    id: 7,
    username: "plyzski",
    avatar: "https://i.pravatar.cc/150?img=28",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
    caption: "Vibes only",
    likes: 5400,
    comments: 190,
    time: "2j",
    liked: false,
    saved: false
  },
  {
    id: 8,
    username: "letodj",
    avatar: "https://i.pravatar.cc/150?img=45",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    caption: "Paris nights 🌃",
    likes: 11200,
    comments: 410,
    time: "3j",
    liked: true,
    saved: false
  },
  {
    id: 9,
    username: "ronisia",
    avatar: "https://i.pravatar.cc/150?img=9",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402b0f?w=800&q=80",
    caption: "Merci pour le soutien ❤️",
    likes: 18700,
    comments: 620,
    time: "3j",
    liked: false,
    saved: true
  },
  {
    id: 10,
    username: "ninho",
    avatar: "https://i.pravatar.cc/150?img=52",
    image: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&q=80",
    caption: "Jefe mode activé",
    likes: 25600,
    comments: 890,
    time: "4j",
    liked: false,
    saved: false
  }
];
