// Database with all your uploaded audio files integrated perfectly
const lessonData = [
    { 
        title: "Prayer For Difficult Times (ህይወት የከበዳቹ ሰዎች ፀልዩ ከኔጋር)", 
        desc: "A powerful guided prayer session for anyone going through hard times and seeking spiritual comfort.",
        audioSrc: "ህይወት የከበዳቹ ሰዎች ፀልዩ ከኔጋር.ogg"
    },
    { 
        title: "Spiritual Pattern & Keys (መንፈሳዎ PATERN 🔑🔑)", 
        desc: "Understanding the spiritual keys and patterns that open doors in the spiritual realm.",
        audioSrc: "መንፈሳዎ PATERN (መንፈሳዎ አለም መገብያው ቁልፍ )🔑🔑.ogg"
    },
    { 
        title: "Change Your Neighborhood (ሰፈር ቀይር)", 
        desc: "An inspiring teaching about changing your spiritual environment and surrounding for growth.",
        audioSrc: "ሰፈር ቀይር .ogg"
    },
    { 
        title: "Things You Should Never Compromise (በህይወታቹ ማስነካት የሌለባቹ ነገር)", 
        desc: "Important life lessons on boundaries and things you must protect at all costs in your spiritual life.",
        audioSrc: "በህይወታቹ ማስነካት የሌለባቹ ነገር.ogg"
    },
    { 
        title: "The Truth About Christmas (ገና እና የገና አባት🎅 ድንቅ ትምህርት)", 
        desc: "A wonderful and deep teaching exploring the spiritual insights behind Christmas.",
        audioSrc: "ገና እና የገና አባት🎅 ድንቅ ትምህርት.ogg"
    },
    { 
        title: "The Balloon Analogy (ፊኛ 😳😳😳)", 
        desc: "An eye-opening illustrative lesson using a balloon concept to teach spiritual truths.",
        audioSrc: "ፊኛ 😳😳😳.ogg"
    },
    { 
        title: "Overcoming Fear & The Demonic Realm (😢ፍርሀት እና 👹☠️የአጋንንቱ አለም)", 
        desc: "A powerful deliverance teaching on how to overcome fear and win spiritual warfare against dark forces.",
        audioSrc: "😢ፍርሀት እና 👹☠️የአጋንንቱ አለም ድንቅ ትምህርት.ogg"
    }
];

// Load into the container
const container = document.getElementById('content-container');
container.innerHTML = '';

lessonData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    
    card.innerHTML = `
        <div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </div>
        <audio controls>
            <source src="${item.audioSrc}" type="audio/ogg">
            Your browser does not support the audio element.
        </audio>
    `;
    
    container.appendChild(card);
});