// Knowledge base and intelligent responses for AI Health Chatbot & Voice Assistant

export const CHAT_RESPONSES = {
  en: [
    {
      keywords: ['headache', 'head', 'migraine'],
      reply: "Headaches can stem from various causes including tension, eye strain, dehydration, sinus congestion, or lack of sleep. \n\nHelpful things to observe:\n• Exact location (forehead, one side, or neck base)\n• Nature of pain (throbbing, dull pressure, or sharp)\n• Accompanying signs like light sensitivity or nausea.\n\n⚠️ Disclaimer: If you experience a sudden severe 'thunderclap' headache or headache with neck stiffness and fever, seek emergency medical care immediately."
    },
    {
      keywords: ['record', 'symptom', 'track', 'prepare', 'doctor visit'],
      reply: "To prepare effectively for your physician consultation, it is recommended to record:\n1. Onset: Exactly when the discomfort started.\n2. Severity: Grade it from 1 to 10 and note triggers.\n3. Frequency: Whether continuous or intermittent.\n4. Current medications: Including over-the-counter supplements and dosage.\n5. Personal medical history: Any known allergies or prior chronic diagnoses.\n\nYou can use our 'Health Reports' feature to generate a structured PDF summary to hand directly to your doctor!"
    },
    {
      keywords: ['warning', 'red flag', 'emergency', 'danger', 'urgent'],
      reply: "Critical red-flag symptoms that warrant emergency medical care:\n• Crushing chest discomfort or pressure radiating to arm, neck, or jaw\n• Sudden shortness of breath or inability to speak full sentences\n• Sudden facial drooping, arm weakness, or slurred speech (FAST stroke signs)\n• Uncontrollable bleeding or severe head trauma\n• High fever with neck stiffness, confusion, or non-blanching rash.\n\nIf you or someone around you has any of these, call emergency services immediately."
    },
    {
      keywords: ['cough', 'cold', 'sore throat', 'fever'],
      reply: "Respiratory symptoms like cough, fever, and sore throat are commonly viral in origin (such as influenza or common cold). \n\nGeneral supportive measures:\n• Rest and generous warm hydration\n• Steam inhalation or throat lozenges\n• Monitor body temperature twice daily\n\nConsult a doctor if fever lasts over 72 hours, or if you experience chest pain or breathlessness."
    },
    {
      keywords: ['stomach', 'abdomen', 'nausea', 'vomit', 'diarrhea'],
      reply: "Digestive discomfort often relates to dietary irritation, viral gastroenteritis, or acidity. \n\nSupportive steps:\n• Sip electrolyte solutions (ORS) to stay hydrated\n• Opt for light, bland foods (banana, rice, toast)\n• Avoid oily, spicy, or dairy items for 24-48 hours.\n\nSeek urgent care if you experience severe persistent pain in the lower right abdomen, blood in vomit/stool, or severe dehydration."
    },
    {
      keywords: ['health score', 'scorecard', 'metrics'],
      reply: "The Health Scorecard is an illustrative wellness indicator combining your hydration, sleep hours, activity level, and assessment history. It encourages healthy habits but is not a clinical metric. Check the 'Health Scorecard' page to view your breakdown and lifestyle tips!"
    },
    {
      keywords: ['shap', 'xai', 'explainable ai', 'how it works'],
      reply: "Explainable AI (XAI) breaks down the 'black box' of predictive models. In our simulated environment, it highlights which symptoms positively increase the likelihood of a condition and which symptoms reduce it, providing clear transparency into how predictions are formed."
    }
  ],
  hi: [
    {
      keywords: ['headache', 'सर दर्द', 'सिर दर्द', 'migraine'],
      reply: "सिरदर्द के कई सामान्य कारण हो सकते हैं, जैसे तनाव, आंखों पर जोर, पानी की कमी (dehydration), या नींद पूरी न होना।\n\nध्यान देने योग्य बातें:\n• दर्द का स्थान (माथा, एक तरफा, या गर्दन के पास)\n• दर्द का प्रकार (धड़कता हुआ या लगातार भारीपन)\n• क्या उल्टी या तेज रोशनी से परेशानी हो रही है?\n\n⚠️ चेतावनी: यदि अचानक अत्यंत तीव्र सिरदर्द हो या गर्दन में अकड़न के साथ बुखार हो, तो तुरंत आपातकालीन चिकित्सक से संपर्क करें।"
    },
    {
      keywords: ['doctor', 'डॉक्टर', 'तैयारी', 'record'],
      reply: "डॉक्टर के पास जाने से पहले इन जानकारियों को नोट करें:\n1. लक्षण कब शुरू हुए और कितनी तेजी से बढ़े।\n2. दर्द की तीव्रता (1 से 10 के पैमाने पर)।\n3. आप कौन-सी दवाइयां या सप्लीमेंट्स ले रहे हैं।\n4. अपनी पुरानी बीमारियों और एलर्जी की सूची।\n\nआप हमारे 'Health Reports' पेज से एक संपूर्ण डॉक्टर-रेडी रिपोर्ट PDF डाउनलोड कर सकते हैं।"
    },
    {
      keywords: ['emergency', 'खतरा', 'इमरजेंसी', 'warning'],
      reply: "आपातकालीन चेतावनी संकेत (Red Flags):\n• सीने में तेज दबाव या दर्द जो बाएं हाथ या जबड़े तक फैले\n• अचानक सांस लेने में अत्यधिक कठिनाई\n• चेहरे का टेढ़ा होना, हाथ में कमजोरी या बोली लड़खड़ाना (स्ट्रोक के लक्षण)\n• बेहोशी या भ्रम की स्थिति।\n\nयदि ये लक्षण दिखें, तो बिना देरी किए निकटतम अस्पताल या एम्बुलेंस से संपर्क करें।"
    },
    {
      keywords: ['cough', 'खांसी', 'बुखार', 'fever', 'गला खराब'],
      reply: "खांसी, बुखार और गले में खराश अक्सर वायरल संक्रमण के कारण होते हैं।\n\nघरेलू देखभाल:\n• पर्याप्त आराम और गुनगुना पानी/तरल पदार्थ पिएं\n• भाप (steam) लें और नमक के गुनगुने पानी से गरारे करें\n• तापमान की नियमित निगरानी करें\n\nयदि बुखार 3 दिन से अधिक रहे या सांस फूलने लगे, तो डॉक्टर से सलाह अवश्य लें।"
    }
  ]
};

export const DEFAULT_BOT_REPLY = {
  en: "Thank you for sharing. Based on your input, I can provide general health information and help you navigate our assessment tools, 3D body map, or explain medical terms. Please note that I provide simulated educational guidance and cannot replace an evaluation by a licensed physician. What specific symptom or health topic would you like to explore?",
  hi: "साझा करने के लिए धन्यवाद। मैं आपको सामान्य स्वास्थ्य जानकारी, 3D बॉडी मैप के उपयोग, या लक्षणों को समझने में सहायता कर सकता हूँ। कृपया ध्यान दें कि यह केवल शैक्षिक मार्गदर्शन है और डॉक्टर के परामर्श का विकल्प नहीं है। आप किस लक्षण या विषय पर जानकारी चाहते हैं?"
};
