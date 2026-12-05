// רשימת השירים של "תו השעה"
//
// השיר של כל יום נקבע לפי הסדר ברשימה: היום הראשון (31.10.2026) הוא השיר הראשון,
// היום השני הוא השני, וכן הלאה. אחרי השיר האחרון הרשימה חוזרת להתחלה.
// כדי לא לשבור את הסדר של ימים שכבר היו, הוסיפו שירים חדשים רק בסוף הרשימה.
// שיר שהיום שלו עוד לא הגיע אפשר למחוק, והשירים שאחריו יזוזו יום קדימה. שיר שהיום שלו כבר היה (או שהוא
// השיר של היום) לא מוחקים, אלא מחליפים בשיר אחר באותו מקום, כדי שההיסטוריה של השחקנים לא תשתבש.
//
// שדות:
//   id         מזהה הסרטון ביוטיוב (החלק אחרי v= בקישור)
//   title      שם השיר, כפי שיוצג בסיום המשחק
//   artist     שם האמן
//   artistAlt  (לא חובה) איותים נוספים של שם האמן: באנגלית לאמנים ישראלים, ובעברית לאמנים מחו"ל
//   titleAlt   (לא חובה) איותים נוספים של שם השיר: תעתיק באנגלית לשירים בעברית, ותעתיק בעברית לשירים באנגלית
//
// ניחוש נחשב נכון כשהוא מכיל את שם השיר (או אחד מהאיותים הנוספים) יחד עם שם האמן.
// כשכותבים רק את שם השיר בלי האמן, חייבים להקליד אותו במלואו.
// הבדיקה סלחנית לטעויות איות קטנות, ובעברית גם לאותיות מלאות וחסרות (בילי / ביילי, ג'ין / גין).
// תעתיק שונה לגמרי לא יזוהה לבד, ולכן בכל שיר באנגלית כדאי להוסיף את האיות הנפוץ בעברית,
// ובכל שיר בעברית את האיות הנפוץ באנגלית. קטלוג iTunes מחזיר שמות אמנים ושירים ישראליים
// לפעמים בעברית ולפעמים באנגלית, ולכן בשירים בעברית חשוב למלא את שני השדות.
//
// לפני שמוסיפים שיר, כדאי לוודא שהסרטון ניתן להטמעה:
//   curl -s -o /dev/null -w "%{http_code}" "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=VIDEO_ID"
// קוד 200 אומר שאפשר, 401 אומר שהבעלים חסם הטמעה.
// ושהמוזיקה נשמעת כבר מהחצי שנייה הראשונה: הקטע הראשון במשחק הוא רק חצי שנייה, ושיר שמתחיל בשקט או בפתיח
// לא יישמע בו. בודקים בדף tune.html, ושם מאשרים או דוחים כל שיר.
window.SONGS = [
  { id: "7CTJcHjkq0E", title: "Billie Jean", artist: "Michael Jackson", artistAlt: ["מייקל ג'קסון", "מיכאל ג'קסון"], titleAlt: ["בילי ג'ין", "ביילי ג'ין"] },
  { id: "gP6PS-poyMg", title: "אני ואתה", artist: "אריק איינשטיין", artistAlt: ["Arik Einstein"], titleAlt: ["Ani Veata", "Ani Ve Ata", "Ani V'eAta", "אני ואתה נשנה את העולם"] },
  { id: "dLl4PZtxia8", title: "Hotel California", artist: "Eagles", artistAlt: ["איגלס", "הנשרים"], titleAlt: ["הוטל קליפורניה", "מלון קליפורניה"] },
  { id: "IOSmBOsGRMc", title: "רכבת לילה לקהיר", artist: "משינה", artistAlt: ["Mashina"], titleAlt: ["Rakevet Layla", "Rakevet Laila", "Night Train to Cairo"] },
  { id: "_dK2tDK9grQ", title: "Shape of You", artist: "Ed Sheeran", artistAlt: ["אד שירן", "אד שירין"], titleAlt: ["שייפ אוף יו", "שייפ אוב יו"] },
  { id: "IUxt7faTExY", title: "ירושלים של זהב", artist: "שולי נתן", artistAlt: ["Shuli Natan", "Shuly Nathan", "Shuli Nathan"], titleAlt: ["Yerushalayim Shel Zahav", "Jerusalem of Gold"] },
  { id: "btPJPFnesV4", title: "Eye of the Tiger", artist: "Survivor", artistAlt: ["סורבייבור", "סורוויבר", "סרוייבר"], titleAlt: ["איי אוף דה טייגר", "איי אוף דה טיגר", "עין הנמר"] },
  { id: "PctzQsrVkPs", title: "Toy", artist: "נטע ברזילי", artistAlt: ["Netta", "Netta Barzilai"], titleAlt: ["טוי"] },
  { id: "7Ya2U8XN_Zw", title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", artistAlt: ["מארק רונסון", "מרק רונסון", "ברונו מארס", "ברונו מרס"], titleAlt: ["אפטאון פאנק", "אפטאון פנק"] },
  { id: "oXFOcWfHGyc", title: "לבכות לך", artist: "אביב גפן", artistAlt: ["Aviv Geffen", "Aviv Gefen"], titleAlt: ["Livkot Lecha", "Livkot Lach", "Livkot Lekha"] },
  { id: "fJ9rUzIMcZQ", title: "Bohemian Rhapsody", artist: "Queen", artistAlt: ["קווין"], titleAlt: ["בוהמיין רפסודי", "בוהמיאן ראפסודי"] },
  { id: "MMICmo6Hj0k", title: "הללויה", artist: "גלי עטרי", artistAlt: ["Gali Atari", "Milk and Honey"], titleAlt: ["Hallelujah", "Halleluyah"] },
  { id: "MIgK3zOk0zg", title: "Take On Me", artist: "a-ha", artistAlt: ["אה-הא", "אהא"], titleAlt: ["טייק און מי"] },
  { id: "bXlk2q_kt3I", title: "All I Want for Christmas Is You", artist: "Mariah Carey", artistAlt: ["מריה קארי", "מראיה קארי"], titleAlt: ["אול איי וונט פור כריסטמס איז יו", "אול איי וואנט פור קריסמס איז יו"] },
  { id: "fHI8X4OXluQ", title: "Blinding Lights", artist: "The Weeknd", artistAlt: ["ויקנד", "דה וויקנד"], titleAlt: ["בלינדינג לייטס", "בליינדינג לייטס"] },
  { id: "ZRnzTTYk7_Q", title: "אם נין עלו", artist: "עופרה חזה", artistAlt: ["Ofra Haza"], titleAlt: ["Im Nin Alu", "Im Nin'alu", "Im Ninalu"] },
  { id: "mQER0A0ej0M", title: "Hey Jude", artist: "The Beatles", artistAlt: ["הביטלס", "ביטלס"], titleAlt: ["היי ג'וד", "הי ג'וד"] },
  { id: "WZM4iXT3-ic", title: "עטור מצחך", artist: "אריק איינשטיין", artistAlt: ["Arik Einstein"], titleAlt: ["Atur Mitzchech", "Atur Mitzhech"] },
  { id: "FVdjZYfDuLE", title: "Wonderwall", artist: "Oasis", artistAlt: ["אואזיס", "אואסיס"], titleAlt: ["וונדרוול", "וואנדרוול"] },
  { id: "r4wbdKmM3bQ", title: "Unicorn", artist: "נועה קירל", artistAlt: ["Noa Kirel"], titleAlt: ["יוניקורן"] },
  { id: "-sVB91NTa4A", title: "Dancing Queen", artist: "ABBA", artistAlt: ["אבא"], titleAlt: ["דאנסינג קווין", "דנסינג קווין"] },
  { id: "kmW2yAYhMmM", title: "ממעמקים", artist: "עידן רייכל", artistAlt: ["Idan Raichel", "Idan Rachel"], titleAlt: ["Mimaamakim", "Mima Amakim", "Mima'amakim"] },
  { id: "dvgZkm1xWPE", title: "Viva la Vida", artist: "Coldplay", artistAlt: ["קולדפליי", "קולד פליי"], titleAlt: ["ויוה לה וידה", "ויבה לה ויבה"] },
  { id: "vcpgpEUlKfk", title: "הפרח בגני", artist: "זוהר ארגוב", artistAlt: ["Zohar Argov"], titleAlt: ["Haperach Begani", "Ha Perach Be Gani", "Perach Begani"] },
  { id: "NlK9u6a69Dg", title: "Bad Romance", artist: "Lady Gaga", artistAlt: ["ליידי גאגא", "לידי גאגא"], titleAlt: ["בד רומאנס", "באד רומנס"] },
  { id: "CWkdudLsoPY", title: "ילד מזדקן", artist: "כוורת", artistAlt: ["Kaveret", "Poogy"], titleAlt: ["Yeled Mezdaken"] },
  { id: "TP_eAvRXtpM", title: "Africa", artist: "Toto", artistAlt: ["טוטו"], titleAlt: ["אפריקה"] },
  { id: "Y_OLslE3bX8", title: "טודו בום", artist: "סטטיק ובן אל תבורי", artistAlt: ["Static", "Ben El", "Static and Ben El"], titleAlt: ["Tudo Bom"] },
  { id: "hTWKbfoikeg", title: "Smells Like Teen Spirit", artist: "Nirvana", artistAlt: ["נירוונה", "נירוואנה"], titleAlt: ["סמלס לייק טין ספיריט", "סמלס לייק טין ספירט"] },
  { id: "02uV8M6XSto", title: "האהבה הישנה", artist: "שלמה ארצי", artistAlt: ["Shlomo Artzi"], titleAlt: ["Haahava Hayeshana", "Ha Ahava Ha Yeshana"] },
  { id: "4m1EFMoRFvY", title: "Single Ladies (Put a Ring on It)", artist: "Beyoncé", artistAlt: ["ביונסה", "ביונסי"], titleAlt: ["סינגל ליידיס", "סינגל לידיז"] },
  { id: "lJYn09tuPw4", title: "Hurricane", artist: "עדן גולן", artistAlt: ["Eden Golan"], titleAlt: ["הוריקן", "הוריקיין"] },
  { id: "5NV6Rdv1a3I", title: "Get Lucky", artist: "Daft Punk", artistAlt: ["דפט פאנק", "דאפט פאנק"], titleAlt: ["גט לאקי"] },
  { id: "NsPksS8QWWY", title: "Diva", artist: "דנה אינטרנשיונל", artistAlt: ["Dana International"], titleAlt: ["דיווה", "דיוה", "דיבה"] },
  { id: "QkF3oxziUI4", title: "Stairway to Heaven", artist: "Led Zeppelin", artistAlt: ["לד זפלין", "לד צפלין"], titleAlt: ["סטיירווי טו הבן", "סטירווי טו הבן", "מדרגות לשמיים"] },
  { id: "nfWlot6h_JM", title: "Shake It Off", artist: "Taylor Swift", artistAlt: ["טיילור סוויפט", "טיילור סויפט"], titleAlt: ["שייק איט אוף"] },
  { id: "fEfvTTJNeAY", title: "...Baby One More Time", artist: "Britney Spears", artistAlt: ["בריטני ספירס"], titleAlt: ["בייבי וואן מור טיים", "בייבי ואן מור טיים"] },
  { id: "-0i3mev5EvQ", title: "מחכים למשיח", artist: "שלום חנוך", artistAlt: ["Shalom Hanoch", "Shalom Chanoch"], titleAlt: ["Mechakim Lamashiach", "Mechakim LaMashiach", "Mehakim Lamashiah", "Waiting for the Messiah"] },
  { id: "ZOSr6eLEFho", title: "עיר מקלט", artist: "אהוד בנאי והפליטים", artistAlt: ["אהוד בנאי", "Ehud Banai", "Ehud Banai and the Refugees"], titleAlt: ["Ir Miklat", "City of Refuge"] },
  { id: "qeMFqkcPYcg", title: "Sweet Dreams (Are Made of This)", artist: "Eurythmics", artistAlt: ["יוריתמיקס", "יורית'מיקס"], titleAlt: ["Sweet Dreams", "סוויט דרימס", "סוויט דרימז"] },
  { id: "OMOGaugKpzs", title: "Every Breath You Take", artist: "The Police", artistAlt: ["Police", "דה פוליס", "הפוליס"], titleAlt: ["אברי ברת' יו טייק", "אברי ברט יו טייק"] },
  { id: "gVeDIpYJEpw", title: "תל אביב", artist: "עומר אדם", artistAlt: ["Omer Adam", "אריסה", "Arisa"], titleAlt: ["Tel Aviv", "תל-אביב"] },
  { id: "ujNeHIo7oTE", title: "With or Without You", artist: "U2", artistAlt: ["יו טו", "יו2"], titleAlt: ["וית' אור וית'אאוט יו", "ויד אור וידאוט יו", "איתך או בלעדייך"] },
  { id: "HNBCVM4KbUM", title: "Three Little Birds", artist: "Bob Marley & The Wailers", artistAlt: ["Bob Marley", "בוב מארלי", "בוב מרלי"], titleAlt: ["ת'רי ליטל בירדס", "תרי ליטל בירדס", "שלוש ציפורים קטנות"] },
  { id: "B4FA_4VcNIY", title: "כמו סינדרלה", artist: "שרית חדד", artistAlt: ["Sarit Hadad", "Sarit Haddad"], titleAlt: ["Kmo Sinderella", "Kmo Cinderella", "Like Cinderella"] },
  { id: "eUpb-ALfUzc", title: "(I Can't Get No) Satisfaction", artist: "The Rolling Stones", artistAlt: ["Rolling Stones", "הרולינג סטונס", "רולינג סטונס"], titleAlt: ["Satisfaction", "I Can't Get No Satisfaction", "סטיספקשן", "סאטיספקשן"] },
  { id: "Ey8gm1W-e1Y", title: "Another Brick in the Wall, Part 2", artist: "Pink Floyd", artistAlt: ["פינק פלויד"], titleAlt: ["Another Brick in the Wall", "אנאדר בריק אין דה וול", "עוד לבנה בחומה"] },
  { id: "5hQsMVpP0BQ", title: "תפוחים ותמרים", artist: "רמי קלינשטיין", artistAlt: ["רמי קליינשטיין", "Rami Kleinstein", "Rami Kleinshtein"], titleAlt: ["Tapuchim Vetmarim", "Tapuhim Ve Tmarim", "Apples and Dates"] },
  { id: "CM1-cJBpiWQ", title: "Dreams", artist: "Fleetwood Mac", artistAlt: ["פליטווד מק", "פליטוווד מק"], titleAlt: ["דרימס", "דרימז", "חלומות"] },
  { id: "6jJnRgRPb5E", title: "לונדון", artist: "חוה אלברשטיין", artistAlt: ["חווה אלברשטיין", "Chava Alberstein", "Hava Alberstein"], titleAlt: ["London"] },
  { id: "I_izvAbhExY", title: "Stayin' Alive", artist: "Bee Gees", artistAlt: ["The Bee Gees", "הבי ג'יז", "בי ג'יז", "ביג'יז"], titleAlt: ["Staying Alive", "סטיין אלייב", "סטיינג אלייב"] },
  { id: "DkNMoCZ5Dm8", title: "נשל הנחש", artist: "מאיר אריאל", artistAlt: ["Meir Ariel"], titleAlt: ["Neshal Hanachash", "Neshal HaNahash", "Neshal Ha Nachash"] },
  { id: "BMOagflhmsY", title: "I Will Survive", artist: "Gloria Gaynor", artistAlt: ["גלוריה גיינור", "גלוריה גיינר"], titleAlt: ["איי וויל סרוייב", "איי וויל סורוויב", "אני אשרוד"] },
  { id: "CS9OO0S5w2k", title: "Y.M.C.A.", artist: "Village People", artistAlt: ["The Village People", "וילג' פיפל", "ווילג' פיפל", "וילג פיפל"], titleAlt: ["YMCA", "Y M C A", "וואי אם סי איי", "ימק״א"] },
  { id: "8gNNFCo9VF4", title: "Superstition", artist: "Stevie Wonder", artistAlt: ["סטיבי וונדר", "סטיווי וונדר"], titleAlt: ["סופרסטישן", "סופרסטישיין", "אמונה תפלה"] },
  { id: "hwZNL7QVJjE", title: "Stand by Me", artist: "Ben E. King", artistAlt: ["Ben E King", "בן אי קינג", "בן אי. קינג"], titleAlt: ["סטנד ביי מי", "עמוד לצדי"] },
  { id: "BEVaFPxO5jg", title: "הלוואי", artist: "בועז שרעבי", artistAlt: ["בעז שרעבי", "Boaz Sharabi"], titleAlt: ["Halevai", "Halevay", "If Only"] },
  { id: "vGJTaP6anOU", title: "Can't Help Falling in Love", artist: "Elvis Presley", artistAlt: ["Elvis", "אלביס פרסלי", "אלוויס פרסלי", "אלביס"], titleAlt: ["קנט הלפ פולינג אין לאב", "קאנט הלפ פולינג אין לאב"] },
  { id: "g_gFnDyi2Ho", title: "עד מחר", artist: "אביתר בנאי", artistAlt: ["Eviatar Banai", "Evyatar Banai"], titleAlt: ["Ad Machar", "Ad Mahar", "Until Tomorrow"] },
  { id: "4fndeDfaWCg", title: "I Want It That Way", artist: "Backstreet Boys", artistAlt: ["The Backstreet Boys", "בקסטריט בויז", "בקסטריט בוייז"], titleAlt: ["איי וונט איט דאט וויי", "איי וואנט איט דאט וויי"] },
  { id: "i4HViPVymlo", title: "סלאם", artist: "מוש בן ארי", artistAlt: ["Mosh Ben Ari", "מוש בן ארי ולהקת שבע"], titleAlt: ["סאלאם", "Salam", "עוד יבוא שלום עלינו"] },
  { id: "DUT5rEU6pqM", title: "Hips Don't Lie", artist: "Shakira", artistAlt: ["שאקירה", "שקירה", "Wyclef Jean"], titleAlt: ["היפס דונט לאי", "הירכיים לא משקרות"] },
  { id: "WiyF9tv2ocs", title: "אבניבי", artist: "יזהר כהן והאלפבתא", artistAlt: ["יזהר כהן", "יזהר כהן ולהקת אלף בית", "Izhar Cohen", "Yizhar Cohen", "Izhar Cohen and Alphabeta"], titleAlt: ["A-Ba-Ni-Bi", "Abanibi", "A Ba Ni Bi"] },
  { id: "XFkzRNyygfk", title: "Creep", artist: "Radiohead", artistAlt: ["רדיוהד", "רדיו הד"], titleAlt: ["קריפ"] },
  { id: "238KG6mIHFw", title: "טיפת מזל", artist: "זהבה בן", artistAlt: ["Zehava Ben"], titleAlt: ["Tipat Mazal", "A Drop of Luck"] },
  { id: "bpOSxM0rNPM", title: "Do I Wanna Know?", artist: "Arctic Monkeys", artistAlt: ["ארקטיק מאנקיז", "ארקטיק מנקיז"], titleAlt: ["Do I Want to Know", "דו איי וונה נואו", "דו איי ואנה נו"] },
  { id: "l482T0yNkeo", title: "Highway to Hell", artist: "AC/DC", artistAlt: ["ACDC", "AC DC", "איי סי די סי", "אייסי דיסי"], titleAlt: ["הייוויי טו הל", "היי וויי טו הל", "כביש לגיהנום"] },
  { id: "WvzitKFHh-w", title: "גשם", artist: "מאיר בנאי", artistAlt: ["Meir Banai"], titleAlt: ["Geshem", "Rain"] },
  { id: "tAGnKpE4NCI", title: "Nothing Else Matters", artist: "Metallica", artistAlt: ["מטאליקה", "מטליקה"], titleAlt: ["נאת'ינג אלס מאטרס", "נאתינג אלס מטרס", "שום דבר אחר לא משנה"] },
  { id: "nZXRV4MezEw", title: "Believe", artist: "Cher", artistAlt: ["שר"], titleAlt: ["ביליב", "בליב", "תאמין"] },
  { id: "zlJ0Aj9y67c", title: "Lose Yourself", artist: "Eminem", artistAlt: ["אמינם", "אמינאם"], titleAlt: ["לוז יורסלף", "לוז יורסלפ"] },
  { id: "uSD4vsh1zDA", title: "I Gotta Feeling", artist: "The Black Eyed Peas", artistAlt: ["Black Eyed Peas", "בלאק איד פיז", "בלק איד פיס", "הבלאק איד פיז"], titleAlt: ["I Got a Feeling", "איי גוטה פילינג", "איי גאטה פילינג"] },
  { id: "ZuRI-aKyBIw", title: "נולדתי לשלום", artist: "עוזי חיטמן", artistAlt: ["Uzi Hitman", "Uzi Chitman"], titleAlt: ["Noladti Lashalom", "Noladeti LaShalom", "Born for Peace"] },
  { id: "c18441Eh_WE", title: "Can't Get You Out of My Head", artist: "Kylie Minogue", artistAlt: ["קיילי מינוג", "קיילי מינוג'"], titleAlt: ["קנט גט יו אאוט אוף מיי הד", "קאנט גט יו אאוט אוף מיי הד"] },
  { id: "-N4jf6rtyuw", title: "Crazy", artist: "Gnarls Barkley", artistAlt: ["נארלס בארקלי", "גנארלס בארקלי", "נרלס ברקלי"], titleAlt: ["קרייזי", "משוגע"] },
  { id: "yTeQQKNSojw", title: "יש לי סימפטיה", artist: "נורית גלרון", artistAlt: ["Nurit Galron"], titleAlt: ["Yesh Li Simpatia", "Yesh Li Sympathia", "סימפטיה"] },
  { id: "rAn-AWXtHv0", title: "Imagine", artist: "John Lennon", artistAlt: ["ג'ון לנון", "גון לנון"], titleAlt: ["אימג'ין", "אימאג'ין", "דמיין"] },
  { id: "mHONNcZbwDY", title: "Hello", artist: "Lionel Richie", artistAlt: ["ליונל ריצ'י", "ליונל ריצי"], titleAlt: ["הלו"] },
  { id: "iq6ueHbe4v0", title: "חזרת פתאום", artist: "שמוליק קראוס וג'וזי כץ", artistAlt: ["שמוליק קראוס", "ג'וזי כץ", "Shmulik Kraus", "Josie Katz"], titleAlt: ["Chazart Pitom", "Hazart Pitom"] },
  { id: "izGwDsrQ1eQ", title: "Careless Whisper", artist: "George Michael", artistAlt: ["ג'ורג' מייקל", "גורג מייקל", "Wham!"], titleAlt: ["קרלס ויספר", "קרלס וויספר", "קירלס ויספר"] },
  { id: "450p7goxZqg", title: "All of Me", artist: "John Legend", artistAlt: ["ג'ון לג'נד", "גון לגנד"], titleAlt: ["אול אוף מי", "כל כולי"] },
  { id: "_O4T_TCG5F0", title: "Cinderella Rockefella", artist: "אסתר ואבי עופרים", artistAlt: ["Esther & Abi Ofarim", "Esther and Abi Ofarim", "העופרים", "אסתר עופרים", "אבי עופרים"], titleAlt: ["סינדרלה רוקפלה", "סינדרלה רוקפלר", "Cinderella Rockafella"] },
  { id: "YuKfiH0Scao", title: "Ain't No Sunshine", artist: "Bill Withers", artistAlt: ["ביל וית'רס", "ביל ויתרס", "ביל ווית'רס"], titleAlt: ["Aint No Sunshine", "איינט נו סאנשיין", "אין שמש"] },
  { id: "dQw4w9WgXcQ", title: "Never Gonna Give You Up", artist: "Rick Astley", artistAlt: ["ריק אסטלי", "ריק אסטליי"], titleAlt: ["נבר גונה גיב יו אפ", "נבר גאנה גיב יו אפ"] },
  { id: "n4RjJKxsamQ", title: "Wind of Change", artist: "Scorpions", artistAlt: ["The Scorpions", "סקורפיונס", "הסקורפיונס", "סקורפיונז"], titleAlt: ["ווינד אוף צ'יינג'", "וינד אוף צ'ינג'", "רוח של שינוי"] },
  { id: "SwYN7mTi6HM", title: "Jump", artist: "Van Halen", artistAlt: ["ואן היילן", "ון היילן", "ואן הלן"], titleAlt: ["ג'אמפ", "ג'מפ", "קפוץ"] },
  { id: "qoGurrdtz6Q", title: "אני שוב מתאהב", artist: "גידי גוב", artistAlt: ["Gidi Gov"], titleAlt: ["Ani Shuv Mitahev", "Ani Shuv Mit'ahev", "I'm Falling in Love Again"] },
  { id: "KXw58dIBL6E", title: "ציפור מדבר", artist: "אתניקס", artistAlt: ["Ethnix", "Etnix"], titleAlt: ["Tzipor Midbar", "Tsipor Midbar", "Zipor Midbar", "Desert Bird"] },
  { id: "XZVpR3Pk-r8", title: "Tainted Love", artist: "Soft Cell", artistAlt: ["סופט סל", "סופטסל"], titleAlt: ["טיינטד לאב", "טינטד לאב"] },
  { id: "zWaymcVmJ-A", title: "Macarena", artist: "Los del Río", artistAlt: ["Los Del Rio", "לוס דל ריו", "לוס דל ריאו"], titleAlt: ["מקרנה", "מקארנה"] },
  { id: "-PY5m1qxYcw", title: "רדיו חזק", artist: "תיסלם", artistAlt: ["T-Slam", "Tislam", "Teslam"], titleAlt: ["Radio Chazak", "Radio Hazak", "Loud Radio"] },
  { id: "68ugkg9RePc", title: "Blue (Da Ba Dee)", artist: "Eiffel 65", artistAlt: ["אייפל 65", "אייפל שישים וחמש"], titleAlt: ["Blue", "Da Ba Dee", "בלו", "בלו דה בה די", "דה בה די"] },
];
