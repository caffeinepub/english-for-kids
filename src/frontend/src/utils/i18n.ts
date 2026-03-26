export type Lang = "en" | "hi" | "kn" | "mr";

export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  hi: "हिंदी",
  kn: "ಕನ್ನಡ",
  mr: "मराठी",
};

export const LANG_FLAGS: Record<Lang, string> = {
  en: "🇬🇧",
  hi: "🇮🇳",
  kn: "🇮🇳",
  mr: "🇮🇳",
};

export interface Strings {
  appTagline: string;
  whatIsYourName: string;
  tellUsWhoYouAre: string;
  namePlaceholder: string;
  next: string;
  pickYourBuddy: string;
  buddyWillCheer: string;
  startLearning: string;
  chooseLanguage: string;
  languageSubtitle: string;
  tabLearn: string;
  tabShop: string;
  tabAvatar: string;
  tabFriends: string;
  tabTop: string;
  levelLabel: string;
  correct: string;
  tryAgain: string;
  theAnswerIs: string;
  hint: string;
  hintUsed: string;
  hintFree: string;
  nextArrow: string;
  streakLabel: string;
  promptWhatLetter: string;
  promptHowManyDots: string;
  promptWhatIsThis: string;
  promptWhatColor: string;
  promptWhatAnimal: string;
  promptFillBlank: string;
  promptOpposite: string;
  promptCategory: string;
  promptMissingLetter: string;
  buddyCorrect: string;
  buddyWrong: string;
  levelComplete: string;
  nextLevel: string;
  replayLevel: string;
  backToHome: string;
  shopBuy: string;
  shopEquip: string;
  shopEquipped: string;
  shopOwned: string;
  shopNeedMore: string;
  confirmPurchase: string;
  cancel: string;
  buyNow: string;
  addFriend: string;
  friendsEmpty: string;
  leaderboardTitle: string;
  changeLanguage: string;
}

export const TRANSLATIONS: Record<Lang, Strings> = {
  en: {
    appTagline: "Let's learn together! 🚀",
    whatIsYourName: "What's your name?",
    tellUsWhoYouAre: "Tell us who you are!",
    namePlaceholder: "Your name here...",
    next: "Next →",
    pickYourBuddy: "Pick your buddy!",
    buddyWillCheer: "Your buddy will cheer you on!",
    startLearning: "Start Learning! 🎉",
    chooseLanguage: "Choose your language",
    languageSubtitle: "Pick the language you understand best",
    tabLearn: "LEARN",
    tabShop: "SHOP",
    tabAvatar: "AVATAR",
    tabFriends: "FRIENDS",
    tabTop: "TOP",
    levelLabel: "Level",
    correct: "✅ Correct!",
    tryAgain: "🔁 Try Again",
    theAnswerIs: "❌ The answer is:",
    hint: "💡 Hint",
    hintUsed: "Hint Used",
    hintFree: "Hint (free!)",
    nextArrow: "Next →",
    streakLabel: "🔥 {n} streak!",
    promptWhatLetter: "What letter does {word} start with?",
    promptHowManyDots: "How many dots do you see?",
    promptWhatIsThis: "What is this?",
    promptWhatColor: "What color is this?",
    promptWhatAnimal: "What animal is this?",
    promptFillBlank: "Fill in the blank:",
    promptOpposite: "What is the opposite of {word}?",
    promptCategory: "Which one is a {category}?",
    promptMissingLetter: "Which letter is missing?",
    buddyCorrect:
      "You got this! 💪,Amazing! ⭐,Keep going! 🌟,So smart! 🧠,Brilliant! 🎉,Great job! 👏,You are a star! 🌟,Fantastic! 🎊,Perfect! 💯,Keep it up! 🏆",
    buddyWrong: "Try again! 🔁,You can do it! 💪,Don't give up! ❤️,Almost! 😅",
    levelComplete: "Level {n} Complete!",
    nextLevel: "Next Level → ({n})",
    replayLevel: "🔁 Replay Level {n}",
    backToHome: "Back to Home",
    shopBuy: "Buy",
    shopEquip: "Equip",
    shopEquipped: "Equipped",
    shopOwned: "✓ Owned",
    shopNeedMore: "Need more",
    confirmPurchase: "Confirm Purchase",
    cancel: "Cancel",
    buyNow: "Buy Now!",
    addFriend: "Add Friend",
    friendsEmpty: "No friends yet!",
    leaderboardTitle: "Top Players",
    changeLanguage: "Language",
  },
  hi: {
    appTagline: "साथ मिलकर सीखें! 🚀",
    whatIsYourName: "आपका नाम क्या है?",
    tellUsWhoYouAre: "हमें बताओ तुम कौन हो!",
    namePlaceholder: "यहाँ अपना नाम लिखो...",
    next: "आगे →",
    pickYourBuddy: "अपना दोस्त चुनो!",
    buddyWillCheer: "तुम्हारा दोस्त तुम्हारा साथ देगा!",
    startLearning: "सीखना शुरू करें! 🎉",
    chooseLanguage: "अपनी भाषा चुनें",
    languageSubtitle: "वह भाषा चुनें जो आप सबसे अच्छे समझते हैं",
    tabLearn: "सीखें",
    tabShop: "दुकान",
    tabAvatar: "अवतार",
    tabFriends: "दोस्त",
    tabTop: "टॉप",
    levelLabel: "स्तर",
    correct: "✅ सही!",
    tryAgain: "🔁 फिर कोशिश करो",
    theAnswerIs: "❌ सही उत्तर है:",
    hint: "💡 संकेत",
    hintUsed: "संकेत लिया गया",
    hintFree: "संकेत (मुफ़्त!)",
    nextArrow: "आगे →",
    streakLabel: "🔥 {n} बार सही!",
    promptWhatLetter: "{word} किस अक्षर से शुरू होता है?",
    promptHowManyDots: "आपको कितने बिंदु दिखते हैं?",
    promptWhatIsThis: "यह क्या है?",
    promptWhatColor: "यह कौन सा रंग है?",
    promptWhatAnimal: "यह कौन सा जानवर है?",
    promptFillBlank: "खाली जगह भरो:",
    promptOpposite: "{word} का विपरीत क्या है?",
    promptCategory: "कौन सा एक {category} है?",
    promptMissingLetter: "कौन सा अक्षर गायब है?",
    buddyCorrect:
      "शाबाश! 💪,बहुत बढ़िया! ⭐,चलते रहो! 🌟,बहुत होशियार! 🧠,कमाल! 🎉,बहुत अच्छे! 👏,तुम सितारे हो! 🌟,अद्भुत! 🎊",
    buddyWrong:
      "फिर कोशिश करो! 🔁,तुम कर सकते हो! 💪,हार मत मानो! ❤️,लगभग सही! 😅",
    levelComplete: "स्तर {n} पूरा!",
    nextLevel: "अगला स्तर → ({n})",
    replayLevel: "🔁 स्तर {n} दोबारा खेलें",
    backToHome: "होम पर जाएं",
    shopBuy: "खरीदें",
    shopEquip: "पहनें",
    shopEquipped: "पहना हुआ",
    shopOwned: "✓ खरीदा हुआ",
    shopNeedMore: "और चाहिए",
    confirmPurchase: "खरीदारी पक्की करें",
    cancel: "रद्द करें",
    buyNow: "अभी खरीदें!",
    addFriend: "दोस्त जोड़ें",
    friendsEmpty: "अभी कोई दोस्त नहीं!",
    leaderboardTitle: "शीर्ष खिलाड़ी",
    changeLanguage: "भाषा",
  },
  kn: {
    appTagline: "ಒಟ್ಟಿಗೆ ಕಲಿಯೋಣ! 🚀",
    whatIsYourName: "ನಿಮ್ಮ ಹೆಸರೇನು?",
    tellUsWhoYouAre: "ನೀವು ಯಾರೆಂದು ಹೇಳಿ!",
    namePlaceholder: "ಇಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ...",
    next: "ಮುಂದೆ →",
    pickYourBuddy: "ನಿಮ್ಮ ಸ್ನೇಹಿತರನ್ನು ಆರಿಸಿ!",
    buddyWillCheer: "ನಿಮ್ಮ ಸ್ನೇಹಿತ ನಿಮ್ಮನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತಾರೆ!",
    startLearning: "ಕಲಿಯಲು ಪ್ರಾರಂಭಿಸಿ! 🎉",
    chooseLanguage: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆರಿಸಿ",
    languageSubtitle: "ನಿಮಗೆ ಅತ್ಯುತ್ತಮವಾಗಿ ಅರ್ಥವಾಗುವ ಭಾಷೆ ಆರಿಸಿ",
    tabLearn: "ಕಲಿ",
    tabShop: "ಅಂಗಡಿ",
    tabAvatar: "ಅವತಾರ",
    tabFriends: "ಸ್ನೇಹಿತರು",
    tabTop: "ಟಾಪ್",
    levelLabel: "ಹಂತ",
    correct: "✅ ಸರಿ!",
    tryAgain: "🔁 ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    theAnswerIs: "❌ ಉತ್ತರ:",
    hint: "💡 ಸಂಕೇತ",
    hintUsed: "ಸಂಕೇತ ಬಳಸಲಾಗಿದೆ",
    hintFree: "ಸಂಕೇತ (ಉಚಿತ!)",
    nextArrow: "ಮುಂದೆ →",
    streakLabel: "🔥 {n} ಸರಣಿ!",
    promptWhatLetter: "{word} ಯಾವ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ?",
    promptHowManyDots: "ನೀವು ಎಷ್ಟು ಚುಕ್ಕೆಗಳನ್ನು ನೋಡುತ್ತೀರಿ?",
    promptWhatIsThis: "ಇದು ಏನು?",
    promptWhatColor: "ಇದು ಯಾವ ಬಣ್ಣ?",
    promptWhatAnimal: "ಇದು ಯಾವ ಪ್ರಾಣಿ?",
    promptFillBlank: "ಖಾಲಿ ತುಂಬಿ:",
    promptOpposite: "{word} ವಿರುದ್ಧ ಯಾವುದು?",
    promptCategory: "ಯಾವುದು {category}?",
    promptMissingLetter: "ಯಾವ ಅಕ್ಷರ ಇಲ್ಲ?",
    buddyCorrect:
      "ಅದ್ಭುತ! 💪,ಅಬ್ಬಾ! ⭐,ಮುಂದೆ ಹೋಗಿ! 🌟,ತುಂಬಾ ಚುರುಕು! 🧠,ಭಲೇ! 🎉,ಬಹಳ ಚೆನ್ನಾಗಿದೆ! 👏,ನೀವು ಸ್ಟಾರ್! 🌟,ಅದ್ಭುತ! 🎊",
    buddyWrong: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ! 🔁,ನೀವು ಮಾಡಬಲ್ಲಿರಿ! 💪,ಬಿಡಬೇಡಿ! ❤️,ಸುಮಾರು ಆಯ್ತು! 😅",
    levelComplete: "ಹಂತ {n} ಮುಗಿದಿದೆ!",
    nextLevel: "ಮುಂದಿನ ಹಂತ → ({n})",
    replayLevel: "🔁 ಹಂತ {n} ಮತ್ತೆ ಆಡಿ",
    backToHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    shopBuy: "ಕೊಳ್ಳಿ",
    shopEquip: "ಧರಿಸಿ",
    shopEquipped: "ಧರಿಸಲಾಗಿದೆ",
    shopOwned: "✓ ಇದೆ",
    shopNeedMore: "ಇನ್ನಷ್ಟು ಬೇಕು",
    confirmPurchase: "ಖರೀದಿ ಖಚಿತಪಡಿಸಿ",
    cancel: "ರದ್ದು",
    buyNow: "ಈಗ ಕೊಳ್ಳಿ!",
    addFriend: "ಸ್ನೇಹಿತರನ್ನು ಸೇರಿಸಿ",
    friendsEmpty: "ಇನ್ನೂ ಸ್ನೇಹಿತರಿಲ್ಲ!",
    leaderboardTitle: "ಅಗ್ರ ಆಟಗಾರರು",
    changeLanguage: "ಭಾಷೆ",
  },
  mr: {
    appTagline: "एकत्र शिकूया! 🚀",
    whatIsYourName: "तुमचे नाव काय आहे?",
    tellUsWhoYouAre: "आम्हाला सांगा तुम्ही कोण आहात!",
    namePlaceholder: "इथे तुमचे नाव लिहा...",
    next: "पुढे →",
    pickYourBuddy: "तुमचा मित्र निवडा!",
    buddyWillCheer: "तुमचा मित्र तुम्हाला प्रोत्साहन देईल!",
    startLearning: "शिकणे सुरू करा! 🎉",
    chooseLanguage: "तुमची भाषा निवडा",
    languageSubtitle: "तुम्हाला सर्वात चांगली समजणारी भाषा निवडा",
    tabLearn: "शिका",
    tabShop: "दुकान",
    tabAvatar: "अवतार",
    tabFriends: "मित्र",
    tabTop: "टॉप",
    levelLabel: "स्तर",
    correct: "✅ बरोबर!",
    tryAgain: "🔁 पुन्हा प्रयत्न करा",
    theAnswerIs: "❌ उत्तर आहे:",
    hint: "💡 संकेत",
    hintUsed: "संकेत वापरला",
    hintFree: "संकेत (मोफत!)",
    nextArrow: "पुढे →",
    streakLabel: "🔥 {n} सलग!",
    promptWhatLetter: "{word} कोणत्या अक्षराने सुरू होते?",
    promptHowManyDots: "तुम्हाला किती ठिपके दिसतात?",
    promptWhatIsThis: "हे काय आहे?",
    promptWhatColor: "हा कोणता रंग आहे?",
    promptWhatAnimal: "हा कोणता प्राणी आहे?",
    promptFillBlank: "रिकामी जागा भरा:",
    promptOpposite: "{word} चे विरुद्ध काय आहे?",
    promptCategory: "कोणते एक {category} आहे?",
    promptMissingLetter: "कोणते अक्षर गहाळ आहे?",
    buddyCorrect:
      "शाबास! 💪,अप्रतिम! ⭐,चालू ठेवा! 🌟,खूप हुशार! 🧠,कमाल! 🎉,खूप छान! 👏,तुम्ही स्टार आहात! 🌟,अद्भुत! 🎊",
    buddyWrong: "पुन्हा प्रयत्न करा! 🔁,तुम्ही करू शकता! 💪,हार मानू नका! ❤️,जवळजवळ! 😅",
    levelComplete: "स्तर {n} पूर्ण!",
    nextLevel: "पुढचा स्तर → ({n})",
    replayLevel: "🔁 स्तर {n} पुन्हा खेळा",
    backToHome: "होमवर जा",
    shopBuy: "खरेदी करा",
    shopEquip: "घाला",
    shopEquipped: "घातले आहे",
    shopOwned: "✓ विकत घेतले",
    shopNeedMore: "आणखी हवे",
    confirmPurchase: "खरेदी निश्चित करा",
    cancel: "रद्द करा",
    buyNow: "आता खरेदी करा!",
    addFriend: "मित्र जोडा",
    friendsEmpty: "अजून मित्र नाहीत!",
    leaderboardTitle: "अव्वल खेळाडू",
    changeLanguage: "भाषा",
  },
};
