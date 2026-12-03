/* StudentVoice Chatbot — Smart FAQ Engine */
(function () {

// ─── FAQ Knowledge Base ───────────────────────────────────────────────────────
const FAQ = [
  {
    tags: ['what is studentvoice','about','overview','purpose','system','platform','campus support','help system'],
    q: 'What is StudentVoice?',
    a: `<strong>StudentVoice</strong> is your campus's student support platform where you can:<br>
        🚨 <strong>Raise complaints</strong> about academic, hostel, infrastructure, or any campus issue<br>
        🔍 <strong>Track</strong> your complaint status in real time using your Ticket ID<br>
        💬 <strong>Give feedback</strong> on campus services and rate them<br>
        💡 <strong>Post suggestions</strong> on the Ideas Board for the community to vote on<br><br>
        Everything is transparent, trackable, and handled by college management.`,
    chips: ['Raise a complaint','Track my complaint','Give feedback']
  },
  {
    tags: ['stats','statistics','numbers','total','resolved','pending','in progress','homepage numbers','count'],
    q: 'What do the stats on the homepage mean?',
    a: `The homepage shows <strong>live statistics</strong> of all complaints:<br>
        📊 <strong>Total Submitted</strong> — All complaints ever filed on the platform<br>
        ✅ <strong>Resolved</strong> — Complaints fully resolved by the admin<br>
        ⚙️ <strong>In Progress</strong> — Complaints being actively worked on<br>
        ⏳ <strong>Pending</strong> — New complaints awaiting admin review<br><br>
        These numbers update automatically as complaints are processed.`,
    chips: ['How do I track my complaint?','What are the complaint statuses?']
  },
  {
    tags: ['register','sign up','create account','new account','join','enroll','how to join','make account'],
    q: 'How do I register an account?',
    a: `To register on StudentVoice:<br>
        1. Click <strong>Register</strong> in the top-right navbar<br>
        2. Fill in: <strong>First & Last Name</strong>, <strong>Student ID</strong>, <strong>College Email</strong>, <strong>Username</strong>, <strong>Password</strong><br>
        3. Click <strong>Create Account →</strong><br><br>
        ⚠️ Use your official <strong>college email</strong> and a password of at least <strong>8 characters</strong>.<br>
        A welcome email will be sent to confirm your registration.`,
    chips: ['How do I login?','Can I submit anonymously?']
  },
  {
    tags: ['login','sign in','log in','password','credentials','enter account','access account'],
    q: 'How do I login?',
    a: `To login:<br>
        1. Click <strong>Login</strong> in the top-right navbar<br>
        2. Enter your <strong>Username</strong> and <strong>Password</strong><br>
        3. Click <strong>Login →</strong><br><br>
        📌 If you forgot your password, contact your college administrator — there is no self-service reset currently.<br>
        Make sure to keep your login credentials saved safely.`,
    chips: ['How do I register?','I forgot my password']
  },
  {
    tags: ['forgot password','reset password','lost password','change password','cant login','cannot login'],
    q: 'I forgot my password. What do I do?',
    a: `Currently StudentVoice does not have a self-service password reset feature.<br><br>
        To regain access:<br>
        👉 Contact your <strong>college administrator</strong> or IT helpdesk and request a password reset.<br><br>
        💡 To avoid this in future, store your credentials in a secure password manager or note them safely.`,
    chips: ['How do I login?','How do I register?']
  },
  {
    tags: ['without account','no account','not logged in','guest','can i submit','do i need account'],
    q: 'Can I submit a complaint without an account?',
    a: `You need to be <strong>logged in</strong> to submit a complaint or feedback.<br><br>
        However, once logged in you can enable <strong>"Submit Anonymously"</strong> — this hides your name from the complaint while still allowing full tracking and admin processing.<br><br>
        To create an account, click <strong>Register</strong> in the navbar — it takes less than 2 minutes.`,
    chips: ['How do I register?','What is the anonymous option?']
  },
  {
    tags: ['raise','submit','complaint','file complaint','new complaint','create complaint','make complaint','write complaint'],
    q: 'How do I raise a complaint?',
    a: `To raise a complaint:<br>
        1. Click <strong>Raise Complaint</strong> in the navbar<br>
        2. Fill in the <strong>Title</strong>, <strong>Category</strong>, <strong>Priority</strong>, and <strong>Description</strong><br>
        3. Add <strong>Location</strong> (optional) and a <strong>GPS-tagged photo or video</strong> (required)<br>
        4. Choose whether to submit <strong>anonymously</strong><br>
        5. Click <strong>Submit Complaint →</strong><br><br>
        ✅ You'll get a unique <strong>Ticket ID</strong> (e.g. SV-XXXXXXXX) — save it to track your complaint!`,
    chips: ['What is the GPS image requirement?','What categories are available?','What is the Ticket ID?']
  },
  {
    tags: ['category','categories','type of complaint','academic','hostel','infrastructure','library','canteen','transport','faculty','sports','administrative','which category'],
    q: 'What complaint categories are available?',
    a: `There are <strong>10 complaint categories</strong>:<br>
        📚 <strong>Academic</strong> — Course, exams, results<br>
        🏠 <strong>Hostel/Accommodation</strong> — Rooms, facilities<br>
        🏗️ <strong>Infrastructure</strong> — Buildings, roads, electricity<br>
        📋 <strong>Administrative</strong> — Fees, documents, offices<br>
        👨‍🏫 <strong>Faculty/Teaching</strong> — Teaching quality, attendance<br>
        ⚽ <strong>Sports & Recreation</strong> — Grounds, gym, clubs<br>
        📖 <strong>Library</strong> — Books, access, hours<br>
        🍽️ <strong>Canteen/Food</strong> — Quality, hygiene, pricing<br>
        🚌 <strong>Transport</strong> — Bus, routes, timing<br>
        💬 <strong>Other</strong> — Anything that doesn't fit above`,
    chips: ['How do I raise a complaint?','What priority should I choose?']
  },
  {
    tags: ['priority','urgent','high','medium','low','how urgent','which priority','set priority','urgency'],
    q: 'What priority should I choose for my complaint?',
    a: `Choose based on how urgent and impactful the issue is:<br><br>
        🔴 <strong>Urgent</strong> — Safety risk or critical disruption → responded within <em>24 hours</em><br>
        🟠 <strong>High</strong> — Significantly affecting your studies or daily life → <em>1–3 days</em><br>
        🟡 <strong>Medium</strong> — Noticeable problem but not critical → <em>3–7 days</em><br>
        🟢 <strong>Low</strong> — Minor inconvenience → <em>7–14 days</em><br><br>
        ⚠️ Please <strong>don't mark everything as Urgent</strong> — it slows down genuinely critical cases.`,
    chips: ['How do I raise a complaint?','How long does resolution take?']
  },
  {
    tags: ['ticket','ticket id','sv-','reference number','complaint id','complaint number','my ticket','save ticket','what is ticket'],
    q: 'What is the Ticket ID?',
    a: `Your <strong>Ticket ID</strong> is a unique code like <code>SV-A3F9B2C1</code> generated when you submit a complaint.<br><br>
        📌 <strong>Save it immediately</strong> — it is the only way to track your complaint without logging in.<br><br>
        Use your Ticket ID on the <strong>Track</strong> page in the navbar to check progress, view the status, and see the admin's official response anytime.`,
    chips: ['How do I track my complaint?','I lost my Ticket ID']
  },
  {
    tags: ['lost ticket','forgot ticket','lost id','no ticket','cant find ticket','where is ticket','ticket missing'],
    q: 'I lost my Ticket ID. What do I do?',
    a: `Don't worry! Here's how to find it:<br><br>
        ✅ <strong>If you were logged in</strong> when you submitted:<br>
        → Go to <strong>Dashboard → My Complaints</strong> — all your complaints with their Ticket IDs are listed there.<br><br>
        ❌ <strong>If you submitted anonymously</strong> and didn't save the Ticket ID, unfortunately it cannot be recovered — anonymous submissions have no account link.<br><br>
        💡 Tip: Always screenshot or note your Ticket ID right after submitting.`,
    chips: ['How do I track my complaint?','What is the Ticket ID?']
  },
  {
    tags: ['anonymous','anonymously','hide name','privacy','hide identity','confidential','secret','not show name','hide my name'],
    q: 'What is the anonymous submission option?',
    a: `When submitting a complaint or feedback, toggle <strong>"Submit Anonymously"</strong> to hide your identity.<br><br>
        ✅ Your name is <strong>hidden from everyone</strong> — including other students<br>
        ✅ The complaint is still submitted and tracked normally<br>
        ✅ Admins can still process and respond to it<br>
        ✅ You keep your Ticket ID for tracking<br><br>
        Use this for sensitive issues where you don't want to be identified.`,
    chips: ['How do I raise a complaint?','Can I submit without an account?']
  },
  {
    tags: ['gps','location','metadata','exif','map data','location data','gps tag','location tag','location services','geotag'],
    q: 'What is the GPS image requirement?',
    a: `When you attach a photo to a complaint, it <strong>must contain GPS location data</strong> (EXIF geotag).<br><br>
        📍 This means the photo must be taken with <strong>location services turned ON</strong> on your camera.<br><br>
        <strong>How to enable GPS before taking a photo:</strong><br>
        📱 <strong>iPhone:</strong> Settings → Privacy → Location Services → Camera → "While Using"<br>
        🤖 <strong>Android:</strong> Camera app → Settings → Turn ON "Location tags" or "GPS tag"<br><br>
        After enabling, <strong>retake the photo</strong> and upload the fresh one.`,
    chips: ['Why was my image rejected?','What file types can I upload?']
  },
  {
    tags: ['image rejected','photo rejected','rejected','not accepted','upload failed','gps error','no gps','image error','wrong image','why rejected','cant upload'],
    q: 'Why was my image or photo rejected?',
    a: `Your image was rejected because it <strong>does not contain GPS location data</strong>.<br><br>
        Common reasons this happens:<br>
        ❌ GPS / location was <strong>turned OFF</strong> when the photo was taken<br>
        ❌ You uploaded a <strong>screenshot</strong> — screenshots never contain GPS data<br>
        ❌ The image was <strong>edited or compressed</strong> by an app that stripped GPS info<br>
        ❌ File is larger than <strong>30 MB</strong><br><br>
        ✅ <strong>Fix:</strong> Enable location in camera settings → take a fresh photo → upload that new photo.`,
    chips: ['What is the GPS image requirement?','What file types can I upload?']
  },
  {
    tags: ['file type','attachment type','what file','image format','video format','jpg','png','mp4','which file','upload type','photo or video','30mb','file size','size limit'],
    q: 'What types of files can I attach to a complaint?',
    a: `The attachment field accepts:<br>
        🖼️ <strong>Images</strong> — JPG, JPEG, PNG (must have GPS location data)<br>
        🎥 <strong>Videos</strong> — MP4 and other video formats (GPS not required for videos)<br><br>
        📏 <strong>Maximum file size: 30 MB</strong><br><br>
        ⚠️ Screenshots will be rejected because they don't have GPS data. Use your camera app directly.`,
    chips: ['Why was my image rejected?','What is the GPS requirement?']
  },
  {
    tags: ['track','check status','complaint status','progress','update','where is complaint','follow up','complaint progress','check complaint'],
    q: 'How do I track my complaint?',
    a: `There are two ways to track your complaint:<br><br>
        🔍 <strong>Using your Ticket ID</strong> (no login needed):<br>
        Click <strong>Track</strong> in the navbar → enter your Ticket ID (e.g. SV-XXXXXXXX) → click Track<br><br>
        👤 <strong>Via your Dashboard</strong> (must be logged in):<br>
        Go to <strong>Dashboard → My Complaints</strong> → click any complaint for full details, progress bar, and admin response.<br><br>
        Both methods show the current status and any official admin response.`,
    chips: ['What are the complaint statuses?','I lost my Ticket ID']
  },
  {
    tags: ['status meaning','complaint stages','what does status mean','pending status','reviewing','in progress','resolved','closed','stages'],
    q: 'What are the complaint statuses?',
    a: `Your complaint moves through these stages:<br><br>
        ⏳ <strong>Pending</strong> — Just submitted, awaiting admin review<br>
        🔎 <strong>Under Review</strong> — Admin is investigating your complaint<br>
        ⚙️ <strong>In Progress</strong> — Action is being taken to resolve it<br>
        ✅ <strong>Resolved</strong> — The issue has been fixed<br>
        🔒 <strong>Closed</strong> — Complaint has been closed by admin<br><br>
        You can see the current stage on the <strong>progress bar</strong> in the Complaint Detail page.`,
    chips: ['How do I track my complaint?','How long does resolution take?']
  },
  {
    tags: ['how long','resolution time','response time','when resolve','days to resolve','wait time','how many days','turnaround'],
    q: 'How long does it take to resolve a complaint?',
    a: `Expected resolution times based on priority:<br><br>
        🔴 <strong>Urgent</strong> — Within 24 hours<br>
        🟠 <strong>High</strong> — 1–3 business days<br>
        🟡 <strong>Medium</strong> — 3–7 business days<br>
        🟢 <strong>Low</strong> — 7–14 business days<br><br>
        These are targets, not guarantees. Complex issues may take longer.<br>
        Track your complaint anytime using your <strong>Ticket ID</strong> on the Track page.`,
    chips: ['How do I track my complaint?','What priority should I choose?']
  },
  {
    tags: ['upvote','vote','support complaint','agree','like','thumbs up','support issue','other students complaint'],
    q: 'What is the upvote button on a complaint?',
    a: `The <strong>▲ Upvote button</strong> lets other students show they support or face the same issue.<br><br>
        More upvotes signal to the admin that the issue affects many students, which can <strong>speed up resolution</strong>.<br><br>
        📌 You must be <strong>logged in</strong> to upvote.<br>
        You can only upvote each complaint once — click again to remove your vote.`,
    chips: ['How do I track my complaint?','How do I raise a complaint?']
  },
  {
    tags: ['comment','add comment','reply','message admin','communicate','respond','discussion','note'],
    q: 'Can I add comments on my complaint?',
    a: `Yes! On the <strong>Complaint Detail</strong> page, scroll down to the <strong>Comments</strong> section.<br><br>
        You must be <strong>logged in</strong> to post a comment. Use comments to:<br>
        • Add new information about the issue<br>
        • Follow up with the admin<br>
        • Provide additional evidence<br><br>
        Admins reply with a 🛡️ <strong>Admin</strong> badge so you know it's an official response.`,
    chips: ['How do I track my complaint?','What is the official response?']
  },
  {
    tags: ['official response','admin response','admin reply','admin message','what did admin say','response from admin'],
    q: 'What is the Official Response on a complaint?',
    a: `When an admin updates your complaint, they add an <strong>Official Response</strong> — a formal message explaining what action was taken or why the issue was resolved/closed.<br><br>
        📍 You'll see it in a highlighted card on the <strong>Complaint Detail</strong> page.<br>
        📍 It also appears in the <strong>Track Complaint</strong> results when you search by Ticket ID.`,
    chips: ['How do I track my complaint?','How long does resolution take?']
  },
  {
    tags: ['feedback','give feedback','rate','rating','submit feedback','campus feedback','service feedback','opinion','review'],
    q: 'How do I give feedback?',
    a: `To submit feedback:<br>
        1. Click <strong>Feedback</strong> in the navbar<br>
        2. Choose a <strong>Feedback Type</strong> (General, Academic, Facilities, Events, Staff, Digital)<br>
        3. Enter a <strong>Subject</strong> and your detailed <strong>message</strong><br>
        4. Give an optional <strong>star rating</strong> (1–5)<br>
        5. Toggle <strong>Anonymous</strong> if preferred<br>
        6. Click <strong>Submit Feedback →</strong><br><br>
        Feedback goes directly to college management and helps improve campus services.`,
    chips: ['What types of feedback can I give?','Difference between feedback and complaint']
  },
  {
    tags: ['feedback type','types of feedback','general','academic feedback','facilities','events','staff feedback','digital feedback'],
    q: 'What types of feedback can I give?',
    a: `There are <strong>6 feedback types</strong>:<br>
        💬 <strong>General Feedback</strong> — Anything not covered below<br>
        📚 <strong>Academic Quality</strong> — Course content, teaching standards, curriculum<br>
        🏢 <strong>Campus Facilities</strong> — Labs, classrooms, gym, maintenance<br>
        🎉 <strong>Events & Activities</strong> — College events, fests, clubs<br>
        👥 <strong>Staff & Faculty</strong> — Teaching and support staff<br>
        💻 <strong>Digital Services</strong> — Website, portals, IT infrastructure`,
    chips: ['How do I give feedback?','Is feedback different from a complaint?']
  },
  {
    tags: ['feedback vs complaint','difference','complaint or feedback','which to use','feedback different from complaint','when to use complaint','when to use feedback'],
    q: 'What is the difference between feedback and a complaint?',
    a: `Great question! Here's how to decide:<br><br>
        🚨 <strong>Use a Complaint</strong> when something is <strong>broken or wrong</strong> and needs to be fixed — e.g. broken equipment, safety hazard, unfair treatment. You get a Ticket ID and can track the resolution.<br><br>
        💬 <strong>Use Feedback</strong> when you want to <strong>share your opinion or rate a service</strong> — e.g. "the canteen food has improved", "the library hours are too short". No action ticket is created.<br><br>
        Rule of thumb: <em>Problem to fix → Complaint. Opinion to share → Feedback.</em>`,
    chips: ['How do I raise a complaint?','How do I give feedback?']
  },
  {
    tags: ['suggestion','ideas board','idea','suggest','improvement','post idea','community','vote idea','submit idea','suggest improvement'],
    q: 'What is the Suggestion / Ideas Board?',
    a: `The <strong>Ideas Board</strong> is a community space where students post improvement ideas for the campus.<br><br>
        💡 Anyone can <strong>post a suggestion</strong><br>
        ▲ Other students can <strong>upvote</strong> ideas they agree with<br>
        ✅ Popular ideas are reviewed by college <strong>management</strong><br>
        🏆 Implemented ideas get an <strong>"Implemented"</strong> badge<br><br>
        Go to <strong>Ideas Board</strong> in the navbar to browse or submit your own suggestions.`,
    chips: ['How do I post a suggestion?','What happens to my suggestion?']
  },
  {
    tags: ['post suggestion','how to post idea','submit suggestion','create idea','write suggestion'],
    q: 'How do I post a suggestion on the Ideas Board?',
    a: `To post a suggestion:<br>
        1. Click <strong>Ideas Board</strong> in the navbar<br>
        2. Click <strong>"+ Submit Suggestion"</strong><br>
        3. Enter a clear <strong>Title</strong> and detailed <strong>Description</strong><br>
        4. Add a <strong>Category</strong> (e.g. Library, Sports, Canteen)<br>
        5. Toggle <strong>Anonymous</strong> if preferred<br>
        6. Toggle <strong>Make Public</strong> so other students can see and upvote it<br>
        7. Click <strong>Submit Suggestion →</strong>`,
    chips: ['What is the Suggestion Board?','What happens to my suggestion?']
  },
  {
    tags: ['what happens suggestion','will idea be done','suggestion approved','idea implemented','idea voted','idea status'],
    q: 'What happens to my suggestion after submitting?',
    a: `After submitting your suggestion:<br>
        ▲ Other students can <strong>upvote</strong> it on the Ideas Board<br>
        📊 Highly voted suggestions are reviewed by <strong>college management</strong><br>
        ✅ If acted upon, it gets marked as <strong>"Implemented"</strong><br><br>
        💡 The more specific and well-described your suggestion, the better chance it has of being implemented. Include why it would benefit students!`,
    chips: ['How do I post a suggestion?','What is the Suggestion Board?']
  },
  {
    tags: ['dashboard','my dashboard','student dashboard','my complaints','my submissions','my history','view my complaints'],
    q: 'What can I see in my Dashboard?',
    a: `Your <strong>Student Dashboard</strong> is your personal control centre:<br><br>
        🎫 <strong>My Complaints</strong> — All complaints you've submitted with Ticket IDs and current status<br>
        💬 <strong>My Feedback</strong> — All feedback you've submitted<br><br>
        Click any complaint to open the <strong>full detail page</strong> with:<br>
        • A visual progress bar showing the complaint stage<br>
        • The official admin response<br>
        • The full comment thread<br><br>
        Access it by clicking <strong>Dashboard</strong> in the navbar.`,
    chips: ['How do I track my complaint?','How do I raise a complaint?']
  },
  {
    tags: ['admin','admin dashboard','staff','manage complaints','admin panel','update complaint','change status'],
    q: 'How does the admin manage complaints?',
    a: `Admin users have a special <strong>Admin Dashboard</strong> showing:<br>
        📊 Summary stats (total, pending, in-progress, resolved)<br>
        📋 A searchable, filterable table of all complaints<br>
        💬 Recent student feedback<br><br>
        On each Complaint Detail page, admins see an <strong>Admin Panel</strong> to:<br>
        • Change the complaint status (Pending → In Progress → Resolved)<br>
        • Write an official response to the student<br><br>
        Only accounts with <strong>Staff</strong> or <strong>Admin</strong> role have this access.`,
    chips: ['What are the complaint statuses?','What is the official response?']
  },
  {
    tags: ['file size','30mb','large file','file too big','size limit','maximum size','how big','upload limit'],
    q: 'What is the maximum file size for attachments?',
    a: `The maximum file size for attachments is <strong>30 MB</strong>.<br><br>
        If your photo or video is larger than 30 MB:<br>
        📱 <strong>iPhone:</strong> Use the camera in "High Efficiency" mode or reduce video resolution<br>
        🤖 <strong>Android:</strong> Use the camera's photo resolution settings to reduce size<br>
        💻 <strong>Desktop:</strong> Compress the image using free tools like TinyPNG or Squoosh<br><br>
        For videos, try trimming to just the relevant portion to reduce file size.`,
    chips: ['What types of files can I attach?','Why was my image rejected?']
  },
];

// ─── Synonym / keyword map for intelligent topic detection ────────────────────
const SYNONYMS = {
  'raise':      ['submit','file','create','make','write','lodge','report','new'],
  'complaint':  ['issue','problem','bug','error','concern','matter','case','grievance'],
  'track':      ['check','follow','status','progress','update','where','monitor','find'],
  'login':      ['sign in','log in','access','enter','open','get in'],
  'register':   ['sign up','join','create account','enroll','make account','new user'],
  'gps':        ['location','map','geotag','coordinates','exif','metadata','position'],
  'image':      ['photo','picture','attachment','file','upload','snapshot'],
  'rejected':   ['not accepted','failed','invalid','wrong','error','doesnt work','not working'],
  'feedback':   ['rate','review','opinion','rating','suggest','improve'],
  'ticket':     ['id','reference','code','number','sv-','complaint id'],
  'anonymous':  ['hide','private','secret','confidential','no name','incognito'],
  'dashboard':  ['my page','my account','my complaints','my history','profile'],
  'admin':      ['staff','management','college','authority','administrator','official'],
  'password':   ['forgot','reset','lost password','cant login','locked out'],
};

// ─── Smart reply engine ───────────────────────────────────────────────────────
function getReply(rawText) {
  const q = rawText.toLowerCase().trim();

  // ── 1. Expand synonyms ──
  let expanded = q;
  Object.entries(SYNONYMS).forEach(([canon, syns]) => {
    syns.forEach(syn => {
      if (expanded.includes(syn)) expanded += ' ' + canon;
    });
  });

  // ── 2. Score each FAQ entry ──
  let best = null, bestScore = 0;
  FAQ.forEach(item => {
    let score = 0;
    item.tags.forEach(tag => {
      if (expanded.includes(tag)) score += tag.split(' ').length * 3;
    });
    // Individual word hits
    item.tags.forEach(tag => {
      tag.split(' ').forEach(word => {
        if (word.length > 3 && expanded.includes(word)) score += 1;
      });
    });
    if (score > bestScore) { bestScore = score; best = item; }
  });

  if (best && bestScore >= 2) return best;

  // ── 3. Contextual inference — analyse what the question is about ──
  const topic = inferTopic(q);
  if (topic) return topic;

  // ── 4. Always give a helpful contextual answer ──
  return buildHelpfulFallback(q);
}

// ─── Topic inference from sentence structure ──────────────────────────────────
function inferTopic(q) {
  // Greeting
  if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|helo|hii)/.test(q)) {
    return {
      a: `👋 Hello! I'm the <strong>SV Assistant</strong>, ready to help you navigate StudentVoice.<br><br>
          You can ask me about raising complaints, tracking status, GPS photo requirements, feedback, the Ideas Board, or your account.<br><br>
          What can I help you with today?`,
      chips: ['How do I raise a complaint?','How do I track my complaint?','What is StudentVoice?']
    };
  }
  // Thank you
  if (/thank|thanks|thx|ty\b|appreciate/.test(q)) {
    return {
      a: `You're welcome! 😊 I'm always here if you have more questions.<br><br>
          Is there anything else I can help you with about StudentVoice?`,
      chips: ['Raise a complaint','Track my complaint','Ideas Board']
    };
  }
  // Help / what can you do
  if (/what can you|what do you|help me|your features|what you do|your capabilities/.test(q)) {
    return {
      a: `I can help you with anything on StudentVoice:<br><br>
          🚨 <strong>Complaints</strong> — How to raise, what category/priority to use, GPS photo requirements<br>
          🔍 <strong>Tracking</strong> — Check complaint status, understand what each stage means<br>
          💬 <strong>Feedback</strong> — How to submit, what types are available<br>
          💡 <strong>Ideas Board</strong> — How to post and vote on suggestions<br>
          👤 <strong>Account</strong> — Register, login, anonymous submissions, dashboard<br><br>
          Just type your question naturally — I'll figure it out!`,
      chips: ['Raise a complaint','Track my complaint','Give feedback']
    };
  }
  // Water / canteen / food
  if (/water|food|canteen|eating|drink|meal|lunch|dinner|mess/.test(q)) {
    return {
      a: `It sounds like you have a <strong>canteen or food-related issue</strong>. Here's how to handle it:<br><br>
          1. Click <strong>Raise Complaint</strong> in the navbar<br>
          2. Choose category: <strong>Canteen/Food</strong><br>
          3. Describe the issue (e.g. "Drinking water is not clean in Block A")<br>
          4. Set priority — use <strong>Urgent</strong> for health/safety issues like impure water<br>
          5. Attach a GPS-tagged photo as evidence<br>
          6. Submit — you'll get a Ticket ID to track the response`,
      chips: ['How do I raise a complaint?','What priority should I choose?','GPS image requirement']
    };
  }
  // Hostel / accommodation
  if (/hostel|room|accommodation|dorm|dormitory|bed|bathroom|toilet/.test(q)) {
    return {
      a: `For a <strong>hostel or accommodation issue</strong>:<br><br>
          1. Click <strong>Raise Complaint</strong><br>
          2. Choose category: <strong>Hostel/Accommodation</strong><br>
          3. Describe the problem clearly with room/block number<br>
          4. Set an appropriate priority (Urgent for safety issues)<br>
          5. Attach a GPS-tagged photo<br>
          6. Submit to get your Ticket ID<br><br>
          Hostel complaints are reviewed by the warden office.`,
      chips: ['How do I raise a complaint?','What is the GPS requirement?']
    };
  }
  // WiFi / internet / electricity / infrastructure
  if (/wifi|internet|electricity|power|light|fan|ac|network|connection/.test(q)) {
    return {
      a: `For an <strong>infrastructure issue</strong> (WiFi, electricity, etc.):<br><br>
          1. Click <strong>Raise Complaint</strong><br>
          2. Choose category: <strong>Infrastructure</strong><br>
          3. Describe the issue with exact location (building/block/floor)<br>
          4. Set priority — <strong>Urgent</strong> if it's affecting many students<br>
          5. Attach a GPS-tagged photo showing the problem<br>
          6. Submit — the facilities team will be notified`,
      chips: ['How do I raise a complaint?','What priority should I choose?']
    };
  }
  // Teacher / faculty / professor
  if (/teacher|faculty|professor|lecturer|teaching|class|lecture|attend/.test(q)) {
    return {
      a: `For a <strong>faculty or teaching quality issue</strong>:<br><br>
          1. Click <strong>Raise Complaint</strong><br>
          2. Choose category: <strong>Faculty/Teaching</strong><br>
          3. Describe the issue specifically (subject, date, what happened)<br>
          4. Set priority based on severity<br>
          5. Submit — these are reviewed by the academic committee<br><br>
          ⚠️ Be factual and specific — vague complaints are harder to act on.`,
      chips: ['How do I raise a complaint?','What categories are available?']
    };
  }
  // Not working / not functioning
  if (/not working|doesn.t work|broken|not function|issue with|problem with|trouble|error/.test(q)) {
    return {
      a: `It sounds like something isn't working on StudentVoice. Let me help:<br><br>
          🖼️ <strong>Image upload failing?</strong> → Make sure GPS is enabled and file is under 30 MB<br>
          🔐 <strong>Can't login?</strong> → Double-check username and password; contact admin to reset<br>
          📋 <strong>Form not submitting?</strong> → Fill in all required fields (marked with *)<br>
          🎫 <strong>Ticket ID not working?</strong> → Make sure you're entering it exactly as shown (e.g. SV-A1B2C3)<br><br>
          Can you describe what exactly isn't working?`,
      chips: ['Image rejected?','Forgot password','How do I raise a complaint?']
    };
  }

  return null;
}

// ─── Always-helpful contextual fallback ─────────────────────────────────────────
function buildHelpfulFallback(q) {
  // Extract the most meaningful word from the question
  const words = q.replace(/[^a-z\s]/g,'').split(' ')
    .filter(w => w.length > 3 && !['what','when','where','which','that','this','have','does','with','from','they','their','there','will','your','please','about'].includes(w));

  const keyword = words[0] || 'this topic';

  return {
    a: `I analysed your question about <strong>"${keyword}"</strong> and want to make sure I give you the right help.<br><br>
        Based on what you asked, here are the most relevant things I can help with on StudentVoice:<br><br>
        🚨 <strong>Issue to report?</strong> → <em>Raise a Complaint</em> from the navbar<br>
        🔍 <strong>Checking on a complaint?</strong> → Use your <em>Ticket ID</em> on the Track page<br>
        📸 <strong>Photo upload problem?</strong> → Enable GPS in your camera settings<br>
        💬 <strong>Want to share an opinion?</strong> → Use the <em>Feedback</em> page<br>
        💡 <strong>Have a campus idea?</strong> → Post it on the <em>Ideas Board</em><br>
        👤 <strong>Account issue?</strong> → Register or contact your admin<br><br>
        Could you rephrase or pick one of the topics below?`,
    chips: ['Raise a complaint','Track my complaint','GPS image requirement','Give feedback']
  };
}

// ─── State ───────────────────────────────────────────────────────────────────
let isOpen = false;
let hasOpened = false;

// ─── Toggle ──────────────────────────────────────────────────────────────────
window.svChatToggle = function () {
  const widget = document.getElementById('sv-chat-widget');
  const badge  = document.getElementById('sv-chat-badge');
  isOpen = !isOpen;
  widget.classList.toggle('open', isOpen);
  if (isOpen) {
    badge.style.display = 'none';
    hasOpened = true;
    document.getElementById('sv-input').focus();
    scrollMsgs();
  }
};

window.svAsk = function (text) {
  if (!isOpen) svChatToggle();
  document.getElementById('sv-input').value = text;
  svSend();
};

window.svSend = function () {
  const input = document.getElementById('sv-input');
  const text  = input.value.trim();
  if (!text) return;
  input.value = '';
  appendMsg('user', text);
  showTyping();
  setTimeout(() => {
    hideTyping();
    const reply = getReply(text);
    appendMsg('bot', reply.a, reply.chips);
    scrollMsgs();
  }, 550 + Math.random() * 400);
};

// ─── DOM helpers ─────────────────────────────────────────────────────────────
function robotAvatarSVG() {
  const d = document.createElement('div');
  d.className = 'sv-msg-avatar';
  d.innerHTML = `<svg width="18" height="18" viewBox="0 0 64 64" fill="none">
    <rect x="18" y="10" width="28" height="22" rx="7" fill="white"/>
    <rect x="13" y="16" width="5" height="8" rx="2.5" fill="white"/>
    <rect x="46" y="16" width="5" height="8" rx="2.5" fill="white"/>
    <circle cx="25" cy="20" r="3" fill="#088395"/>
    <circle cx="39" cy="20" r="3" fill="#088395"/>
    <circle cx="25" cy="20" r="1.5" fill="white"/>
    <circle cx="39" cy="20" r="1.5" fill="white"/>
    <path d="M25 28 Q32 33 39 28" stroke="#088395" stroke-width="2" stroke-linecap="round" fill="none"/>
  </svg>`;
  return d;
}

function appendMsg(role, html, chips) {
  const msgs = document.getElementById('sv-messages');
  const wrap = document.createElement('div');
  wrap.className = 'sv-msg ' + role;

  const avatar = role === 'bot' ? robotAvatarSVG() : (() => {
    const d = document.createElement('div');
    d.className = 'sv-msg-avatar';
    d.textContent = '👤';
    return d;
  })();

  const bubble = document.createElement('div');
  bubble.className = 'sv-msg-bubble';
  bubble.innerHTML = html;

  if (chips && chips.length) {
    const chipRow = document.createElement('div');
    chipRow.className = 'sv-chips';
    chips.forEach(c => {
      const btn = document.createElement('span');
      btn.className = 'sv-chip';
      btn.textContent = c;
      btn.onclick = () => svAsk(c);
      chipRow.appendChild(btn);
    });
    bubble.appendChild(chipRow);
  }

  wrap.appendChild(avatar);
  wrap.appendChild(bubble);
  msgs.appendChild(wrap);
  scrollMsgs();
}

function showTyping() {
  const t = document.getElementById('sv-typing');
  t.classList.add('show');
  document.getElementById('sv-messages').appendChild(t);
  scrollMsgs();
}
function hideTyping() {
  document.getElementById('sv-typing').classList.remove('show');
}
function scrollMsgs() {
  const msgs = document.getElementById('sv-messages');
  msgs.scrollTop = msgs.scrollHeight;
}

// ─── Auto badge after 4s ──────────────────────────────────────────────────────
setTimeout(() => {
  if (!hasOpened) {
    document.getElementById('sv-chat-badge').style.display = 'flex';
  }
}, 4000);

})();
