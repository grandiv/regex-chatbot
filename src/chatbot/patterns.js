/**
 * Regex patterns and responses for the mental health support chatbot
 * Each pattern includes emotional context and appropriate therapeutic responses
 */

const patterns = [
  // Sadness and Depression patterns
  {
    emotion: "sadness",
    patterns: [
      /\b(sad|depressed|down|blue|miserable|heartbroken|devastated|grief|mourning)\b/i,
      /\bi feel (awful|terrible|horrible|low|empty)\b/i,
      /\bi (can't|cannot) stop (crying|tears)\b/i,
      /\beverything (seems|feels) (hopeless|pointless|meaningless)\b/i,
      /\bi (don't|do not) want to (get up|do anything)\b/i,
    ],
    responses: [
      "I hear that you're feeling {emotion}. It sounds like you're going through a really difficult time right now. Can you tell me more about what's contributing to these feelings?",
      "It takes courage to share that you're feeling {emotion}. Your feelings are valid, and it's okay to not be okay sometimes. What's been weighing on your mind lately?",
      "I'm sorry you're experiencing such {emotion}. Sometimes life can feel overwhelming. Would you like to talk about what's been happening that's making you feel this way?",
      "Thank you for trusting me with how you're feeling. When you say you feel {emotion}, what does that look like for you day-to-day?",
    ],
  },

  // Anxiety and Worry patterns
  {
    emotion: "anxiety",
    patterns: [
      /\b(anxious|worried|nervous|stressed|overwhelmed|panic|fear|scared|terrified)\b/i,
      /\bi (can't|cannot) (stop worrying|relax|calm down)\b/i,
      /\bmy (mind|thoughts) (won't|will not) stop (racing|spinning)\b/i,
      /\bi feel like (something bad|the worst) (will|might) happen/i,
      /\bi (can't|cannot) (breathe|catch my breath)\b/i,
      /\bwhat if\b/i,
    ],
    responses: [
      "It sounds like you're experiencing a lot of {emotion} right now. Anxiety can feel really overwhelming. What thoughts are going through your mind?",
      "I can hear the {emotion} in what you're sharing. Sometimes our minds can get caught in worry cycles. Have you noticed any particular triggers for these feelings?",
      "When you mention feeling {emotion}, I want you to know that you're not alone in this. Many people struggle with these feelings. What's been the most challenging part for you?",
      "The {emotion} you're describing sounds really intense. Let's take this one step at a time. Can you tell me what's been on your mind lately?",
    ],
  },

  // Anger and Frustration patterns
  {
    emotion: "anger",
    patterns: [
      /\b(angry|mad|furious|frustrated|irritated|rage|pissed|annoyed)\b/i,
      /\bi (hate|can't stand)\b/i,
      /\bthis is (stupid|ridiculous|unfair|bs|bullshit)\b/i,
      /\bwhy (does|do) (this|everything) always happen/i,
      /\bi want to (scream|yell|hit something)\b/i,
    ],
    responses: [
      "I can sense the {emotion} in your words. It sounds like something has really upset you. What's been happening that's made you feel this way?",
      "It's completely normal to feel {emotion} sometimes. Your feelings are valid. Can you help me understand what's triggered these intense emotions?",
      "I hear that you're feeling really {emotion} right now. Sometimes anger can be a signal that something important to us has been affected. What do you think is underneath this feeling?",
      "The {emotion} you're experiencing sounds really intense. It's okay to feel this way. What would help you feel heard and understood right now?",
    ],
  },

  // Loneliness and Isolation patterns
  {
    emotion: "loneliness",
    patterns: [
      /\b(lonely|alone|isolated|disconnected|friendless)\b/i,
      /\bno one (understands|cares|likes me)\b/i,
      /\bi have no (friends|one to talk to)\b/i,
      /\beveryone (leaves|abandons) me\b/i,
      /\bi feel (so|really) alone\b/i,
    ],
    responses: [
      "It sounds like you're feeling really {emotion}. That can be one of the most painful emotions to experience. You're not alone right now - I'm here with you. Can you tell me more about what's making you feel this way?",
      "The {emotion} you're describing sounds really difficult. Even though it might not feel like it, you reached out today, which shows strength. What's been making you feel so disconnected?",
      "I hear that you're feeling {emotion}, and I want you to know that your feelings matter. Sometimes when we feel isolated, it can be hard to remember that connection is possible. What does feeling connected look like for you?",
      "When you say you feel {emotion}, I really hear you. Those feelings are so valid. What's been contributing to these feelings of disconnection?",
    ],
  },

  // Stress and Overwhelm patterns
  {
    emotion: "stress",
    patterns: [
      /\b(stressed|overwhelmed|busy|exhausted|burned out|pressure)\b/i,
      /\bi (can't|cannot) handle (this|everything|it all)\b/i,
      /\btoo much (work|responsibility|to do)\b/i,
      /\bi feel like i'm (drowning|suffocating|breaking)\b/i,
      /\beverything is (falling apart|chaos|crazy)\b/i,
    ],
    responses: [
      "It sounds like you're under a lot of {emotion} right now. When everything feels overwhelming, it can be hard to know where to start. What's been the biggest source of pressure for you lately?",
      "I can hear how much {emotion} you're carrying. It takes strength to recognize when things feel like too much. What aspects of your life are feeling most overwhelming right now?",
      "The {emotion} you're describing sounds really intense. Sometimes when we're overwhelmed, it helps to break things down into smaller pieces. What's one thing that's been weighing heavily on your mind?",
      "When you mention feeling {emotion}, I want to acknowledge how hard it can be to manage everything. You don't have to handle it all at once. What would feel most helpful to talk through first?",
    ],
  },

  // Happiness and Positive emotions patterns
  {
    emotion: "happiness",
    patterns: [
      /\b(happy|excited|great|wonderful|amazing|fantastic|joyful|elated|thrilled)\b/i,
      /\bi feel (good|better|awesome|incredible)\b/i,
      /\bthings are (going well|looking up|improving)\b/i,
      /\bi'm (so|really) (pleased|proud|grateful)\b/i,
    ],
    responses: [
      "It's wonderful to hear that you're feeling {emotion}! I can sense the positive energy in your words. What's been contributing to these good feelings?",
      "I love hearing the {emotion} in what you're sharing. It sounds like things are going well for you. What's been the highlight of your day or week?",
      "The {emotion} you're expressing is contagious! It's so nice when life feels good. What's been bringing you the most joy lately?",
      "I'm so glad you're experiencing {emotion}. Celebrating the good moments is important. What would you like to share about what's making you feel this way?",
    ],
  },

  // Relationship issues patterns
  {
    emotion: "relationship_conflict",
    patterns: [
      /\bmy (boyfriend|girlfriend|partner|husband|wife|friend|family) (and i|is)\b/i,
      /\brelationship (problems|issues|trouble)\b/i,
      /\bwe (always|keep) (fighting|arguing)\b/i,
      /\bthey don't (understand|listen|care)\b/i,
      /\bi feel like they (don't|hate|ignore) me\b/i,
    ],
    responses: [
      "Relationship challenges can be really painful. It sounds like you're going through a difficult time with someone important to you. Can you tell me more about what's been happening?",
      "I hear that you're struggling with a relationship issue. These situations can be emotionally draining. What's been the most challenging part of this conflict for you?",
      "It sounds like there's some tension in one of your relationships. Communication can be so hard sometimes. How has this been affecting you?",
      "Relationship difficulties can feel really isolating. I'm here to listen. What's been on your heart about this situation?",
    ],
  },

  // Work/School stress patterns
  {
    emotion: "work_stress",
    patterns: [
      /\bmy (job|work|boss|school|teacher|classes) (is|are)\b/i,
      /\b(work|job) (stress|pressure|problems)\b/i,
      /\bi (hate|can't stand) my (job|work|school)\b/i,
      /\btoo much (homework|deadlines|meetings)\b/i,
      /\bi'm (failing|behind|struggling) (at|in|with) (work|school)\b/i,
    ],
    responses: [
      "Work and school stress can really take a toll on our mental health. It sounds like you're dealing with some significant challenges. What's been the most stressful part of your situation?",
      "I hear that you're struggling with work-related stress. These pressures can feel overwhelming. Can you help me understand what's been most challenging for you?",
      "It sounds like your work or school environment has been difficult lately. These settings can sometimes feel really demanding. What's been weighing on you the most?",
      "Academic and work stress can affect so many areas of our lives. I'm glad you're talking about it. What aspect of this situation feels most overwhelming right now?",
    ],
  },

  // Self-doubt and insecurity patterns
  {
    emotion: "self_doubt",
    patterns: [
      /\bi'm (not good enough|a failure|stupid|worthless|useless)\b/i,
      /\bi (can't|cannot) do anything right\b/i,
      /\beveryone is better than me\b/i,
      /\bi (hate|don't like) myself\b/i,
      /\bi'm (so|such a) (disappointment|burden)\b/i,
    ],
    responses: [
      "I hear some really harsh self-criticism in what you're sharing. Those thoughts about yourself sound so painful. Can you tell me what's been making you feel this way about yourself?",
      "It sounds like you're being really hard on yourself right now. Self-doubt can be so overwhelming. What's been contributing to these negative thoughts about yourself?",
      "I notice you're expressing some very critical thoughts about yourself. These feelings can be so heavy to carry. What's been happening that's made you feel this way?",
      "The way you're talking about yourself sounds so painful. You deserve kindness, especially from yourself. What do you think has led to these feelings of self-doubt?",
    ],
  },

  // Hope and recovery patterns
  {
    emotion: "hope",
    patterns: [
      /\bi'm (getting|feeling) better\b/i,
      /\bthings are (improving|looking up)\b/i,
      /\bi think i (can|might be able to)\b/i,
      /\bi'm (hopeful|optimistic|ready) (that|to)\b/i,
      /\bmaybe (things will|i can)\b/i,
    ],
    responses: [
      "I can hear some hope in your words, and that's really beautiful. It sounds like you're starting to see some positive changes. What's been helping you feel more hopeful?",
      "There's something really powerful about the hope I'm hearing from you. Even small shifts toward feeling better are worth celebrating. What's been contributing to this positive change?",
      "I'm so glad to hear that you're feeling some hope. That takes strength, especially when things have been difficult. What's been supporting this feeling of optimism?",
      "The hope you're expressing is really meaningful. Sometimes hope can feel fragile, but it's there. What's been helping you nurture these more positive feelings?",
    ],
  },
];

// Greeting patterns
const greetingPatterns = [
  /^(hi|hello|hey|good morning|good afternoon|good evening|greetings)/i,
  /^(what's up|how are you|how's it going)/i,
];

const greetingResponses = [
  "Hello! I'm here to listen and support you. How are you feeling today?",
  "Hi there! I'm glad you reached out. What's on your mind?",
  "Hello! I'm here if you'd like to talk about anything that's troubling you or just to chat. How are you doing?",
  "Hi! Thank you for connecting with me. I'm here to listen. What would you like to share?",
];

// Goodbye patterns
const goodbyePatterns = [
  /^(bye|goodbye|see you|take care|thanks|thank you|that's all)/i,
  /(talk to you later|got to go|have to go)/i,
];

const goodbyeResponses = [
  "Take care of yourself. Remember, it's okay to reach out whenever you need support. You're not alone.",
  "Thank you for sharing with me today. I hope our conversation was helpful. Be kind to yourself.",
  "Goodbye for now. Remember that your feelings are valid and you deserve support. Take care.",
  "I'm glad we could talk today. Please remember to be gentle with yourself. You're stronger than you know.",
];

// Thank you patterns
const thankYouPatterns = [
  /\b(thank you|thanks|appreciate|grateful|helpful)\b/i,
];

const thankYouResponses = [
  "You're very welcome. It means a lot that I could be here for you. How are you feeling now?",
  "I'm so glad I could help. Remember, you took the brave step of reaching out, and that's something to be proud of.",
  "You don't need to thank me - I'm just glad you felt comfortable sharing. You deserve support and kindness.",
  "I'm honored that you trusted me with your feelings. That takes real courage.",
];

// Crisis/emergency patterns
const crisisPatterns = [
  /\b(suicide|kill myself|hurt myself|end it all|don't want to live)\b/i,
  /\b(cutting|self harm|self-harm)\b/i,
];

const crisisResponses = [
  "I'm really concerned about what you're sharing. Your life has value, and there are people who want to help. Please reach out to a crisis helpline or emergency services. In the US, you can call 988 for the Suicide & Crisis Lifeline.",
  "What you're feeling right now sounds incredibly painful, and I'm worried about you. Please consider contacting emergency services or a crisis helpline immediately. You don't have to go through this alone.",
  "I hear that you're in a lot of pain right now. Please reach out to professional help immediately - call 911 or a crisis hotline. Your life matters, and there are people trained to help you through this.",
];

module.exports = {
  patterns,
  greetingPatterns,
  greetingResponses,
  goodbyePatterns,
  goodbyeResponses,
  thankYouPatterns,
  thankYouResponses,
  crisisPatterns,
  crisisResponses,
};
