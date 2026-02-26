export type Language = 'english' | 'hindi' | 'kannada' | 'tamil' | 'telugu' | 'marathi';

export const translations: Record<Language, any> = {
    english: {
        nav: {
            browse: 'Browse Equipment',
            howItWorks: 'How It Works',
            dashboard: 'Dashboard',
            settings: 'Settings',
            login: 'Login / Register',
            logout: 'Logout',
            profile: 'My Profile',
            bookings: 'Booking History',
            payments: 'Payment Methods'
        },
        hero: {
            title: 'Rent Farm Equipment at Affordable Prices',
            subtitle: 'Access tractors, harvesters, and modern farming equipment near you. Save costs, increase productivity, and grow your farm business.',
            feature1: '1000+ Equipment Available',
            feature2: 'AI-Powered Recommendations',
            feature3: 'Verified Equipment Owners'
        },
        filters: {
            title: 'Filters',
            search: 'Search Equipment',
            category: 'Category',
            allEquipment: 'All Equipment',
            cropType: 'Crop Type',
            allCrops: 'All Crops',
            state: 'State',
            allStates: 'All States',
            priceRange: 'Price Range (per day)',
            availableOnly: 'Available Only',
            results: 'equipment found'
        },
        settings: {
            title: 'Settings',
            subtitle: 'Manage your account settings and preferences',
            notifications: 'Notifications',
            appearance: 'Appearance',
            language: 'Language & Region',
            security: 'Security',
            payments: 'Payment Preferences',
            privacy: 'Privacy',
            dangerZone: 'Danger Zone',
            saveAll: 'Save All Settings'
        },
        common: {
            welcome: 'Welcome',
            demoMode: 'Demo Mode',
            loading: 'Loading...',
            noResults: 'No equipment found',
            tryAdjusting: 'Try adjusting your filters to see more results',
            bookNow: 'Book Now',
            viewDetails: 'View Details',
            available: 'Available',
            unavailable: 'Unavailable'
        }
    },
    hindi: {
        nav: {
            browse: 'उपकरण देखें',
            howItWorks: 'यह कैसे काम करता है',
            dashboard: 'डैशबोर्ड',
            settings: 'सेटिंग्स',
            login: 'लॉगिन / रजिस्टर',
            logout: 'लॉगआउट',
            profile: 'मेरी प्रोफाइल',
            bookings: 'बुकिंग इतिहास',
            payments: 'भुगतान के तरीके'
        },
        hero: {
            title: 'किफायती कीमतों पर कृषि उपकरण किराए पर लें',
            subtitle: 'अपने पास के ट्रैक्टर, हार्वेस्टर और आधुनिक खेती के उपकरण प्राप्त करें। लागत बचाएं, उत्पादकता बढ़ाएं और अपना कृषि व्यवसाय बढ़ाएं।',
            feature1: '1000+ उपकरण उपलब्ध',
            feature2: 'AI-संचालित सिफारिशें',
            feature3: 'सत्यापित उपकरण मालिक'
        },
        filters: {
            title: 'फ़िल्टर',
            search: 'उपकरण खोजें',
            category: 'श्रेणी',
            allEquipment: 'सभी उपकरण',
            cropType: 'फसल का प्रकार',
            allCrops: 'सभी फसलें',
            state: 'राज्य',
            allStates: 'सभी राज्य',
            priceRange: 'मूल्य सीमा (प्रति दिन)',
            availableOnly: 'केवल उपलब्ध',
            results: 'उपकरण मिले'
        },
        settings: {
            title: 'सेटिंग्स',
            subtitle: 'अपने खाता सेटिंग प्रबंधित करें',
            notifications: 'सूचनाएं',
            appearance: 'दिखावट',
            language: 'भाषा और क्षेत्र',
            security: 'सुरक्षा',
            payments: 'भुगतान प्राथमिकताएं',
            privacy: 'गोपनीयता',
            dangerZone: 'खतरा क्षेत्र',
            saveAll: 'सभी सेटिंग्स सहेजें'
        },
        common: {
            welcome: 'स्वागत है',
            demoMode: 'डेमो मोड',
            loading: 'लोड हो रहा है...',
            noResults: 'कोई उपकरण नहीं मिला',
            tryAdjusting: 'अधिक परिणाम देखने के लिए अपने फ़िल्टर को समायोजित करने का प्रयास करें',
            bookNow: 'अभी बुक करें',
            viewDetails: 'विवरण देखें',
            available: 'उपलब्ध',
            unavailable: 'अनुपलब्ध'
        }
    },
    kannada: {
        nav: {
            browse: 'ಉಪಕರಣಗಳನ್ನು ಹುಡುಕಿ',
            howItWorks: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
            dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
            settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
            login: 'ಲಾಗಿನ್ / ನೋಂದಣಿ',
            logout: 'ಲಾಗ್ ಔಟ್',
            profile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
            bookings: 'ಬುಕಿಂಗ್ ಇತಿಹಾಸ',
            payments: 'ಪಾವತಿ ವಿಧಾನಗಳು'
        },
        hero: {
            title: 'ಕೈಗೆಟುಕುವ ಬೆಲೆಯಲ್ಲಿ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ಬಾಡಿಗೆಗೆ ಪಡೆಯಿರಿ',
            subtitle: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಟ್ರಾಕ್ಟರುಗಳು, ಹಾರ್ವೆಸ್ಟರ್ಗಳು ಮತ್ತು ಆಧುನಿಕ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ಪ್ರವೇಶಿಸಿ. ವೆಚ್ಚ ಉಳಿಸಿ, ಉತ್ಪಾದಕತೆ ಹೆಚ್ಚಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಕೃಷಿ ಉದ್ಯಮವನ್ನು ಬೆಳೆಸಿಕೊಳ್ಳಿ.',
            feature1: '1000+ ಉಪಕರಣಗಳು ಲಭ್ಯವಿದೆ',
            feature2: 'AI-ಚಾಲಿತ ಶಿಫಾರಸುಗಳು',
            feature3: 'ಪರಿಶೀಲಿಸಿದ ಉಪಕರಣ ಮಾಲೀಕರು'
        },
        filters: {
            title: 'ಫಿಲ್ಟರ್‌ಗಳು',
            search: 'ಉಪಕರಣಗಳನ್ನು ಹುಡುಕಿ',
            category: 'ವರ್ಗ',
            allEquipment: 'ಎಲ್ಲಾ ಉಪಕರಣಗಳು',
            cropType: 'ಬೆಳೆ ಪ್ರಕಾರ',
            allCrops: 'ಎಲ್ಲಾ ಬೆಳೆಗಳು',
            state: 'ರಾಜ್ಯ',
            allStates: 'ಎಲ್ಲಾ ರಾಜ್ಯಗಳು',
            priceRange: 'ಬೆಲೆ ಶ್ರೇಣಿ (ಪ್ರತಿ ದಿನ)',
            availableOnly: 'ಲಭ್ಯವಿರುವುದು ಮಾತ್ರ',
            results: 'ಉಪಕರಣಗಳು ಕಂಡುಬಂದಿವೆ'
        },
        settings: {
            title: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
            subtitle: 'ನಿಮ್ಮ ಖಾತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
            notifications: 'ಅಧಿಸೂಚನೆಗಳು',
            appearance: 'ಗೋಚರತೆ',
            language: 'ಭಾಷೆ ಮತ್ತು ಪ್ರದೇಶ',
            security: 'ಭದ್ರತೆ',
            payments: 'ಪಾವತಿ ಆದ್ಯತೆಗಳು',
            privacy: 'ಗೌಪ್ಯತೆ',
            dangerZone: 'ಅಪಾಯಕಾರಿ ವಲಯ',
            saveAll: 'ಎಲ್ಲಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಿ'
        },
        common: {
            welcome: 'ಸ್ವಾಗತ',
            demoMode: 'ಡೆಮೊ ಮೋಡ್',
            loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
            noResults: 'ಯಾವುದೇ ಉಪಕರಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
            tryAdjusting: 'ಹೆಚ್ಚಿನ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಲು ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಸರಿಹೊಂದಿಸಲು ಪ್ರಯತ್ನಿಸಿ',
            bookNow: 'ಈಗಲೇ ಬುಕ್ ಮಾಡಿ',
            viewDetails: 'ವಿವರಗಳನ್ನು ನೋಡಿ',
            available: 'ಲಭ್ಯವಿದೆ',
            unavailable: 'ಲಭ್ಯವಿಲ್ಲ'
        }
    },
    tamil: {
        nav: {
            browse: 'கருவிகளைத் தேடுக',
            howItWorks: 'இது எப்படி வேலை செய்கிறது',
            dashboard: 'டேஷ்போர்டு',
            settings: 'அமைப்புகள்',
            login: 'உள்நுழைவு / பதிவு',
            logout: 'வெளியேறு',
            profile: 'எனது சுயவிவரம்',
            bookings: 'முன்பதிவு வரலாறு',
            payments: 'கட்டண முறைகள்'
        },
        hero: {
            title: 'குறைந்த விலையில் விவசாய உபகரணங்களை வாடகைக்கு எடுக்கவும்',
            subtitle: 'உங்களுக்கு அருகிலுள்ள டிராக்டர்கள், அறுவடை இயந்திரங்கள் மற்றும் நவீன விவசாய உபகரணங்களை அணுகவும். செலவைச் சேமிக்கவும், உற்பத்தித்திறனை அதிகரிக்கவும் மற்றும் உங்கள் விவசாய வணிகத்தை வளர்க்கவும்.',
            feature1: '1000+ உபகரணங்கள் கிடைக்கின்றன',
            feature2: 'AI-மூலம் இயங்கும் பரிந்துரைகள்',
            feature3: 'சரிபார்க்கப்பட்ட உபகரண உரிமையாளர்கள்'
        },
        filters: {
            title: 'வடிகட்டிகள்',
            search: 'உபகரணங்களைத் தேடுக',
            category: 'வகை',
            allEquipment: 'அனைத்து உபகரணங்களும்',
            cropType: 'பயிர் வகை',
            allCrops: 'அனைத்து பயிர்களும்',
            state: 'மாநிலம்',
            allStates: 'அனைத்து மாநிலங்களும்',
            priceRange: 'விலை வரம்பு (ஒரு நாளைக்கு)',
            availableOnly: 'கிடைப்பவை மட்டும்',
            results: 'உபகரணங்கள் கண்டறியப்பட்டன'
        },
        settings: {
            title: 'அமைப்புகள்',
            subtitle: 'உங்கள் கணக்கு அமைப்புகளை நிர்வகிக்கவும்',
            notifications: 'அறிவிப்புகள்',
            appearance: 'தோற்றம்',
            language: 'மொழி மற்றும் பிராந்தியம்',
            security: 'பாதுகாப்பு',
            payments: 'கட்டண விருப்பத்தேர்வுகள்',
            privacy: 'தனியுரிமை',
            dangerZone: 'ஆபத்தான மண்டலம்',
            saveAll: 'அனைத்து அமைப்புகளையும் சேமிக்கவும்'
        },
        common: {
            welcome: 'வரவேற்கிறோம்',
            demoMode: 'டெமோ பயன்முறை',
            loading: 'ஏற்றப்படுகிறது...',
            noResults: 'உபகரணங்கள் எதுவும் இல்லை',
            tryAdjusting: 'கூடுதல் முடிவுகளைப் பார்க்க உங்கள் வடிகட்டிகளை மாற்றவும்',
            bookNow: 'இப்போதே முன்பதிவு செய்யுங்கள்',
            viewDetails: 'விவரங்களைக் காண்க',
            available: 'கிடைக்கும்',
            unavailable: 'கிடைக்காது'
        }
    },
    telugu: {
        nav: {
            browse: 'పరికరాలను చూడండి',
            howItWorks: 'ఇది ఎలా పనిచేస్తుంది',
            dashboard: 'డ్యాష్‌బోర్డ్',
            settings: 'సెట్టింగ్లు',
            login: 'లాగిన్ / రిజిస్టర్',
            logout: 'లాగ్ అవుట్',
            profile: 'నా ప్రొఫైల్',
            bookings: 'బుకింగ్ చరిత్ర',
            payments: 'చెల్లింపు పద్ధతులు'
        },
        hero: {
            title: 'సరసమైన ధరలలో వ్యవసాయ పరికరాలను అద్దెకు తీసుకోండి',
            subtitle: 'మీకు సమీపంలోని ట్రాక్టర్లు, హార్వెస్టర్లు మరియు ఆధునిక వ్యవసాయ పరికరాలను పొందండి. ఖర్చులను ఆదా చేయండి, ఉత్పాదకతను పెంచండి మరియు మీ వ్యవసాయ వ్యాపారాన్ని వృద్ధి చేయండి.',
            feature1: '1000+ పరికరాలు అందుబాటులో ఉన్నాయి',
            feature2: 'AI-ఆధారిత సిఫార్సులు',
            feature3: 'ధృవీకరించబడిన పరికర యజమానులు'
        },
        filters: {
            title: 'ఫిల్టర్లు',
            search: 'పరికరాల కోసం వెతకండి',
            category: 'వర్గం',
            allEquipment: 'అన్ని పరికరాలు',
            cropType: 'పంట రకం',
            allCrops: 'అన్ని పంటలు',
            state: 'రాష్ట్రం',
            allStates: 'అన్ని రాష్ట్రాలు',
            priceRange: 'ధర పరిధి (రోజుకు)',
            availableOnly: 'అందుబాటులో ఉన్నవి మాత్రమే',
            results: 'పరికరాలు కనుగొనబడ్డాయి'
        },
        settings: {
            title: 'సెట్టింగ్లు',
            subtitle: 'మీ ఖాతా సెట్టింగులను నిర్వహించండి',
            notifications: 'అధుసూచనలు',
            appearance: 'రూపం',
            language: 'భాష మరియు ప్రాంతం',
            security: 'భద్రత',
            payments: 'చెల్లింపు ప్రాధాన్యతలు',
            privacy: 'గోప్యత',
            dangerZone: 'ప్రమాదకర విభాగం',
            saveAll: 'అన్ని సెట్టింగులను సేవ్ చేయండి'
        },
        common: {
            welcome: 'స్వాగతం',
            demoMode: 'డెమో మోడ్',
            loading: 'లోడ్ అవుతోంది...',
            noResults: 'పరికరాలు ఏవీ కనుగొనబడలేదు',
            tryAdjusting: 'మరిన్ని ఫలితాల కోసం మీ ఫిల్టర్లను సర్దుబాటు చేయండి',
            bookNow: 'ఇప్పుడే బుక్ చేయండి',
            viewDetails: 'వివరాలు చూడండి',
            available: 'అందుబాటులో ఉంది',
            unavailable: 'అందుబాటులో లేదు'
        }
    },
    marathi: {
        nav: {
            browse: 'उपकरणे शोधा',
            howItWorks: 'हे कसे कार्य करते',
            dashboard: 'डॅशबोर्ड',
            settings: 'सेटिंग्ज',
            login: 'लॉगिन / नोंदणी',
            logout: 'लॉगआउट',
            profile: 'माझी प्रोफाइल',
            bookings: 'बुकिंग इतिहास',
            payments: 'पेमेंट पद्धती'
        },
        hero: {
            title: 'परवडणाऱ्या दरात शेतीची उपकरणे भाड्याने घ्या',
            subtitle: 'तुमच्या जवळचे ट्रॅक्टर, हार्वेस्टर आणि आधुनिक शेती उपकरणे मिळवा. खर्च वाचवा, उत्पादकता वाढवा आणि तुमचा शेती व्यवसाय वाढवा.',
            feature1: '1000+ उपकरणे उपलब्ध',
            feature2: 'AI-आधारित शिफारसी',
            feature3: 'सत्यापित उपकरण मालक'
        },
        filters: {
            title: 'फिल्टर',
            search: 'उपकरणे शोधा',
            category: 'वर्ग',
            allEquipment: 'सर्व उपकरणे',
            cropType: 'पिकाचा प्रकार',
            allCrops: 'सर्व पिके',
            state: 'राज्य',
            allStates: 'सर्व राज्ये',
            priceRange: 'किंमत श्रेणी (प्रति दिवस)',
            availableOnly: 'फक्त उपलब्ध',
            results: 'उपकरणे सापडली'
        },
        settings: {
            title: 'सेटिंग्ज',
            subtitle: 'तुमची खाते सेटिंग्ज व्यवस्थापित करा',
            notifications: 'सूचना',
            appearance: 'स्वरूप',
            language: 'भाषा आणि प्रदेश',
            security: 'सुरक्षा',
            payments: 'पेमेंट पसंती',
            privacy: 'गोपनीयता',
            dangerZone: 'धोकादायक क्षेत्र',
            saveAll: 'सर्व सेटिंग्ज जतन करा'
        },
        common: {
            welcome: 'स्वागत आहे',
            demoMode: 'डेमो मोड',
            loading: 'लोड होत आहे...',
            noResults: 'कोणतीही उपकरणे सापडली नाहीत',
            tryAdjusting: 'अधिक परिणाम पाहण्यासाठी तुमचे फिल्टर समायोजित करण्याचा प्रयत्न करा',
            bookNow: 'आता बुक करा',
            viewDetails: 'तपशील पहा',
            available: 'उपलब्ध',
            unavailable: 'अनुपलब्ध'
        }
    }
};
