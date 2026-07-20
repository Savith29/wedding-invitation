const CONFIG = {

  // ╔══════════════════════════════════════════════════════╗
  // ║          ✏️  මෙතැන් සිට customize කරන්න            ║
  // ╚══════════════════════════════════════════════════════╝

  // ── 1. යුවළගේ නම් ─────────────────────────────────────
  groomName:  "Kasun",            // මල්ලාගේ නම (short)
  brideName:  "Nimasha",          // නෙත්සරාගේ නම (short)
  groomFull:  "Kasun Perera",     // full නම
  brideFull:  "Nimasha Silva",    // full නම

  // ── 2. යුවළගේ ඡායාරූපය ──────────────────────────────
  // Direct image URL (https://...) හෝ "" placeholder සඳහා
  couplePhoto: "https://imgur.com/E0TmVoP.jpg",

  // ── 3. Default Guest නම (URL ?name= නැත්නම්) ─────────
  defaultGuestName: "ගෞරවනීය අමුත්තා",

  // ── 4. උත්සවයේ විස්තර ───────────────────────────────
  weddingDate:   "2026-11-15",    // YYYY-MM-DD format
  weddingTime:   "10:00 AM",
  weddingVenue:  "Grand Ballroom, Hotel Shangri-La, Colombo",
  googleMapsURL: "https://maps.google.com/?q=Shangri-La+Hotel+Colombo",

  // ── 5. RSVP — Formspree ID ───────────────────────────
  //  Step 1: formspree.io → Sign up (free)
  //  Step 2: New Form → email දාන්න → ID copy කරන්න
  //  Step 3: පහලින් "xAbCdEfG" වෙනුවට ඔයාගේ ID දාන්න
  formspreeID: "mykvggyg",        // ✅ ඔයාගේ Formspree ID

  // ── 6. Background Music MP3 URL ──────────────────────
  //  Free music: https://pixabay.com/music/ (search: wedding)
  //  Direct .mp3 link paste කරන්න (https:// වලින් පටන් ගත යුතු)
  musicURL: "https://github.com/Savith29/Demo1/raw/refs/heads/main/mathakaida-ada-wage-meena-prasadini.mp3",

  // ── 7. VOICE MESSAGE MP3 URL (NEW!) ──────────────────
  // Direct .mp3 link මෙතැන් දාන්න - "Listen to Our Invitation" සඳහා
  // Free audio: https://pixabay.com/music/ හෝ වෙනත් MP3 source
  voiceMessageURL: "https://github.com/Savith29/Demo1/raw/refs/heads/main/AUD-20260518-WA0028.m4a", // ⚠️ ඔයාගේ voice message MP3 URL දාන්න

  // ── 8. Dress Code ─────────────────────────────────────
  dressCodes: [
    { color:"#C49A6C", name:"Gold"      },
    { color:"#F0DDD4", name:"Blush"     },
    { color:"#FFFFFF", name:"White"     },
    { color:"#8B7355", name:"Champagne" },
    { color:"#E8D5B0", name:"Ivory"     },
  ],
  dresscodeNote: "Kindly avoid red and black. Smart casuals or traditional attire are most welcome.",

  // ── 9. Agenda / Timeline ─────────────────────────────
  agenda: [
    { time:"9:00 AM",  eventSi:"ආගමනය",           eventEn:"Arrival & Welcome",  desc:"Wedding procession & guests welcome" },
    { time:"10:00 AM", eventSi:"පොහොය ශාන්තිය",   eventEn:"Religious Ceremony",  desc:"Sacred religious ceremony" },
    { time:"11:30 AM", eventSi:"විවාහ ශාසනය",     eventEn:"Exchange of Vows",    desc:"Exchange of vows & rings" },
    { time:"12:30 PM", eventSi:"ආශිර්වාද",         eventEn:"Blessings",           desc:"Family & guests blessings" },
    { time:"1:30 PM",  eventSi:"ආහාර ගැනීම",      eventEn:"Lunch Reception",     desc:"Lunch reception" },
    { time:"3:00 PM",  eventSi:"ඡායාරූප ත්‍රාසය", eventEn:"Photo Session",       desc:"Photography session" },
    { time:"5:00 PM",  eventSi:"සමාප්තිය",         eventEn:"Farewell",            desc:"Vote of thanks & farewell" },
  ],

  // ── 10. Gallery Photos ────────────────────────────────
  // Direct image URLs දාන්න. "" = placeholder
  photos: ["https://imgur.com/txPdIcj.jpg","https://imgur.com/JNb4a84.jpg","https://imgur.com/0F3cEFd.jpg","https://imgur.com/g8IcheS.jpg","https://imgur.com/1isjgSh.jpg","https://imgur.com/E0TmVoP.jpg"],

  // ── 11. RSVP Popup Messages ──────────────────────────
  rsvpConfirmMsg: "Thank you! We can't wait to see you! 🎉",
  rsvpDeclineMsg: "We'll miss you dearly. Thank you for letting us know.",

  // ── 12. WhatsApp Share Message ───────────────────────
  whatsappShareMsg: (groom, bride, date, venue, url) =>
    `🌸 *${groom} & ${bride} Wedding Invitation* 🌸\n\nYou are cordially invited!\n\n📅 ${date}\n📍 ${venue}\n\n👉 ${url}\n\nPlease RSVP via the link above 🙏`,

};
