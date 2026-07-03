// Premium Romantic Birthday Website Configuration

export interface MemoryItem {
  id: number;
  url: string;
  caption: string;
  date: string;
}

export interface LoveReason {
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export interface Config {
  girlfriendName: string;
  girlfriendNickname: string;
  birthdayDate: string; // Format: YYYY-MM-DD
  musicUrl: string;
  letterText: string;
  quotes: string[];
  memories: MemoryItem[];
  loveReasons: LoveReason[];
  starryMessages: string[];
  easterEggLetter: string;
  theme: {
    primary: string; // Pink/purple hex
    secondary: string; // Gold hex
    backgroundGradStart: string;
    backgroundGradEnd: string;
  };
}

export const config: Config = {
  girlfriendName: "CHIKUNDARRR",
  girlfriendNickname: "Princess",
  birthdayDate: "2026-07-04", // Change this to your loved one's actual birthday
  musicUrl: "https://www.chosic.com/wp-content/uploads/2020/07/Kevin_MacLeod_-_Canon_in_D_Major.mp3", // Soft, romantic Canon in D Major
  letterText: `My Dearest CHIKUNDARR,\n\nFrom the moment you walked into my life, everything changed. You brought color to my world where there was once only grayscale. Your laughter is my favorite symphony, and your smile is my guiding light.\n\nOn this very special day, I want to remind you of how incredibly loved and cherished you are. You deserve the absolute best today and every single day. Thank you for being my partner, my best friend, and my greatest adventure.\n\nHappy Birthday, my beautiful princess. I love you more than words can ever express.\n\nForever & Always,\nYour Love ❤️`,
  quotes: [
    "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine. — Maya Angelou",
    "I swear I couldn't love you more than I do right now, and yet I know I will tomorrow. — Leo Christopher",
    "If I had a flower for every time I thought of you... I could walk through my garden forever. — Alfred Tennyson",
    "To the world you may be one person, but to one person you are the world. — Bill Wilson",
    "You are my today and all of my tomorrows. — Leo Christopher"
  ],
  memories: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800",
      caption: "The first day we met, when my heart skipped a beat.",
      date: "October 12"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800",
      caption: "Stargazing and talking about everything and nothing.",
      date: "December 24"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1494972308805-463bc619b34e?auto=format&fit=crop&q=80&w=800",
      caption: "Our first road trip together. Endless laughter.",
      date: "April 18"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?auto=format&fit=crop&q=80&w=800",
      caption: "Watching the beautiful sunset by the beach.",
      date: "June 05"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=800",
      caption: "Cozy winter coffee dates and warm hugs.",
      date: "January 15"
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800",
      caption: "Celebrating small wins and dreaming big.",
      date: "May 29"
    }
  ],
  loveReasons: [
    {
      title: "Your Heartwarming Smile",
      description: "It instantly brightens my darkest days and fills my heart with absolute peace and warmth.",
      icon: "Smile"
    },
    {
      title: "Your Beautiful Eyes",
      description: "Every time I look into your eyes, I see my entire future and a love that knows no bounds.",
      icon: "Eye"
    },
    {
      title: "Your Unmatched Kindness",
      description: "The way you care for everyone around you makes me want to be a better person every day.",
      icon: "Heart"
    },
    {
      title: "Your Sweet Laughter",
      description: "The most beautiful sound in the world that can cure any bad mood instantly.",
      icon: "Music"
    },
    {
      title: "Your Pure Soul",
      description: "You have a heart of pure gold, and being loved by you is the greatest privilege of my life.",
      icon: "Sparkles"
    },
    {
      title: "Your Infinite Support",
      description: "You believe in me even when I doubt myself. You are my rock, my anchor, and my home.",
      icon: "Activity" // Valid Lucide icon (representing heartbeat/strength/support)
    }
  ],
  starryMessages: [
    "You are my favorite star in the night sky. ⭐",
    "My love for you reaches the moon and back. 🌙",
    "I fall in love with you more and more every single day. ❤️",
    "Your warmth makes me feel safe. 🏡",
    "You are my forever and always. ♾️",
    "Every beat of my heart belongs to you. 💓",
    "Thank you for being you, my princess. 👑",
    "You make my world complete. 🌎"
  ],
  easterEggLetter: `Welcome to our secret galaxy, my love. ✨\n\nIf you found this page, it means you've discovered the hidden key to my heart (but let's be honest, you've always held it).\n\nBeing with you is like watching a shooting star that never fades. You make every ordinary moment feel like pure magic. I promise to hold your hand through every chapter of this beautiful life, to love you in times of joy, and to cherish you in times of quiet.\n\nHappy Birthday, my forever. Here's to us, and to a love that shines brighter than a billion galaxies. ♾️`,
  theme: {
    primary: "#ec4899", // pink-500
    secondary: "#d97706", // amber-600 (gold)
    backgroundGradStart: "#0f0718", // Deep purple-black
    backgroundGradEnd: "#1a0b2e" // Dark violet-magenta
  }
};
