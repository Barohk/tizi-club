"use strict";

/* TRADUCTIONS. La clé est le texte français, suivi de [anglais, arabe].
   Si on change un texte français dans la page, il faut changer sa clé ici. */
const TRADUCTIONS = {
  // En-tête et menu
  "Aller au contenu": ["Skip to content", "انتقل إلى المحتوى"],
  "Site de démonstration. Ce club est fictif.": ["Demo website. This club is fictional.", "موقع تجريبي. هذا النادي خيالي."],
  "Menu": ["Menu", "القائمة"],
  "Menu principal": ["Main menu", "القائمة الرئيسية"],
  "Espaces": ["Spaces", "الفضاءات"],
  "Planning": ["Schedule", "البرنامج"],
  "Coachs": ["Coaches", "المدربون"],
  "Tarifs": ["Pricing", "الأسعار"],
  "Accès": ["Visit", "الموقع"],

  // Accueil
  "Le sommet commence ici": ["The summit starts here", "القمة تبدأ من هنا"],
  "Force, boxe, pilates et yoga au cœur de Casablanca. Un club de 400 membres, où chaque coach connaît votre prénom.": ["Strength, boxing, pilates and yoga in the heart of Casablanca. A 400-member club where every coach knows your name.", "القوة والملاكمة والبيلاتس واليوغا في قلب الدار البيضاء. نادٍ من 400 عضو، يعرف فيه كل مدرب اسمك."],
  "Réserver une séance d'essai": ["Book a trial session", "احجز حصة تجريبية"],
  "Voir le planning": ["See the schedule", "اطّلع على البرنامج"],
  "Mettre en pause": ["Pause", "إيقاف مؤقت"],
  "Relancer": ["Play", "تشغيل"],

  // Activités
  "Force": ["Strength", "القوة"],
  "Boxe": ["Boxing", "الملاكمة"],
  "Cardio": ["Cardio", "الكارديو"],
  "Pilates": ["Pilates", "البيلاتس"],
  "Yoga": ["Yoga", "اليوغا"],
  "Mobilité": ["Mobility", "المرونة"],
  "Musculation": ["Weight training", "كمال الأجسام"],

  // Chiffres
  "Le club en chiffres": ["The club in numbers", "النادي بالأرقام"],
  "En amazigh, tizi désigne le col : le passage vers l'autre versant. C'est l'idée du club. On y vient pour franchir quelque chose.": ["In Amazigh, tizi means a mountain pass: the way to the other side. That is the idea of the club. You come here to get past something.", "في الأمازيغية، «تيزي» تعني الممر الجبلي: الطريق إلى السفح الآخر. تلك هي فكرة النادي: نأتي إليه لنتجاوز شيئًا ما."],
  "membres, pas un de plus": ["members, not one more", "عضو، ولا واحد أكثر"],
  "espaces dans un seul abonnement": ["spaces in one membership", "فضاءات باشتراك واحد"],
  "personnes maximum par cours": ["people maximum per class", "شخصًا كحد أقصى في كل حصة"],
  "jours d'ouverture par semaine": ["days a week open", "أيام عمل في الأسبوع"],

  // Espaces
  "Cinq espaces, un seul abonnement": ["Five spaces, one membership", "خمسة فضاءات، اشتراك واحد"],
  "Espace précédent": ["Previous space", "الفضاء السابق"],
  "Espace suivant": ["Next space", "الفضاء التالي"],
  "Les espaces du club": ["The club's spaces", "فضاءات النادي"],
  "Femme soulevant une barre devant un mur d'haltères": ["Woman lifting a barbell in front of a wall of dumbbells", "امرأة ترفع قضيب أثقال أمام جدار من الدمبلز"],
  "Boxeur en garde à côté d'un sac de frappe": ["Boxer on guard next to a punching bag", "ملاكم في وضعية الدفاع بجانب كيس الملاكمة"],
  "Cours de pilates sur machines": ["Pilates class on machines", "حصة بيلاتس على الأجهزة"],
  "Deux personnes courant sur des tapis": ["Two people running on treadmills", "شخصان يجريان على جهاز المشي"],
  "Cours de yoga dans une salle ouverte sur un jardin": ["Yoga class in a room opening onto a garden", "حصة يوغا في قاعة مطلة على حديقة"],
  "Charges libres, racks et plateformes, sans attendre son tour.": ["Free weights, racks and platforms, with no waiting for your turn.", "أوزان حرة وحوامل ومنصات، دون انتظار دورك."],
  "Sacs, pattes d'ours et technique, dès le premier cours.": ["Bags, focus mitts and technique from the very first class.", "أكياس الملاكمة وواقيات اللكم والتقنية منذ الحصة الأولى."],
  "Des machines reformer et des petits groupes, pour le dos et la posture.": ["Reformer machines and small groups, for your back and posture.", "أجهزة الريفورمر ومجموعات صغيرة، للظهر ووضعية الجسم."],
  "Tapis, vélos et rameurs, face à la lumière du jour.": ["Treadmills, bikes and rowers, facing the daylight.", "أجهزة المشي والدراجات والتجديف، في ضوء النهار."],
  "Une salle calme, ouverte sur le jardin.": ["A quiet room opening onto the garden.", "قاعة هادئة مطلة على الحديقة."],

  // Planning
  "Le planning de la semaine": ["This week's schedule", "برنامج الأسبوع"],
  "Choisir un jour": ["Choose a day", "اختر يومًا"],
  "Activez JavaScript pour afficher le planning.": ["Enable JavaScript to see the schedule.", "فعّل جافاسكريبت لعرض البرنامج."],
  "avec": ["with", "مع"],
  "Lundi": ["Monday", "الاثنين"],
  "Mardi": ["Tuesday", "الثلاثاء"],
  "Mercredi": ["Wednesday", "الأربعاء"],
  "Jeudi": ["Thursday", "الخميس"],
  "Vendredi": ["Friday", "الجمعة"],
  "Samedi": ["Saturday", "السبت"],
  "Dimanche": ["Sunday", "الأحد"],

  // Coachs
  "Ils vous accompagnent": ["Your coaches", "مدربوك"],
  "Salma": ["Salma", "سلمى"],
  "Youssef": ["Youssef", "يوسف"],
  "Inès": ["Inès", "إيناس"],
  "Salma soulevant une barre": ["Salma lifting a barbell", "سلمى ترفع قضيب أثقال"],
  "Youssef tenant une patte d'ours": ["Youssef holding a focus mitt", "يوسف يمسك واقي اللكم"],
  "Inès pendant un cours de pilates": ["Inès during a pilates class", "إيناس خلال حصة بيلاتس"],
  "Force. Elle construit votre programme et le revoit chaque mois.": ["Strength. She builds your programme and reviews it every month.", "القوة. تُعدّ برنامجك وتراجعه كل شهر."],
  "Boxe et cardio. Technique, exigeant, accessible aux débutants.": ["Boxing and cardio. Technical, demanding, beginner-friendly.", "الملاكمة والكارديو. تقني وصارم ومناسب للمبتدئين."],
  "Pilates, yoga et mobilité. Idéal après une longue pause.": ["Pilates, yoga and mobility. Ideal after a long break.", "البيلاتس واليوغا والمرونة. مثالي بعد توقف طويل."],

  // Tarifs
  "Des tarifs affichés, sans surprise": ["Clear prices, no surprises", "أسعار واضحة، دون مفاجآت"],
  "Mensuel": ["Monthly", "شهري"],
  "Annuel": ["Annual", "سنوي"],
  "Coaching": ["Personal coaching", "تدريب خاص"],
  "900 DH": ["900 DH", "900 درهم"],
  "750 DH": ["750 DH", "750 درهم"],
  "350 DH": ["350 DH", "350 درهم"],
  "par mois": ["per month", "في الشهر"],
  "par séance": ["per session", "للحصة"],
  "Accès aux cinq espaces": ["Access to all five spaces", "الولوج إلى الفضاءات الخمسة"],
  "Cours collectifs inclus": ["Group classes included", "الحصص الجماعية مشمولة"],
  "Sans engagement": ["No commitment", "دون التزام"],
  "Un bilan avec un coach chaque trimestre": ["A review with a coach every quarter", "تقييم مع مدرب كل ثلاثة أشهر"],
  "Engagement de 12 mois, soit 9 000 DH": ["12-month commitment, 9,000 DH in total", "التزام لمدة 12 شهرًا، أي 9000 درهم"],
  "Une heure en individuel": ["One hour one-to-one", "ساعة تدريب فردي"],
  "Programme personnalisé": ["Personalised programme", "برنامج مخصص"],
  "Réservé aux membres": ["Members only", "خاص بالأعضاء"],

  // Avis
  "Ce qu'en disent les membres": ["What members say", "ماذا يقول الأعضاء"],
  "Exemples d'avis, rédigés pour la démonstration.": ["Sample reviews, written for this demo.", "آراء نموذجية كُتبت لهذا العرض."],
  "Je n'avais jamais tenu trois mois dans une salle. Ici, on remarque quand je manque une séance.": ["I had never lasted three months at a gym. Here, people notice when I miss a session.", "لم يسبق لي أن واظبت ثلاثة أشهر في قاعة رياضية. هنا يلاحظون حين أتغيب عن حصة."],
  "Le pilates à 7 h avant le bureau a changé mes semaines, et mon dos.": ["Pilates at 7 a.m. before work has changed my weeks, and my back.", "البيلاتس في السابعة صباحًا قبل العمل غيّر أسبوعي وظهري."],
  "On vous apprend à boxer, pas seulement à taper dans un sac.": ["They teach you to box, not just to hit a bag.", "يعلمونك الملاكمة، لا مجرد ضرب الكيس."],

  // Séance d'essai
  "Venez essayer, c'est offert": ["Come and try it, for free", "تعال وجرّب مجانًا"],
  "Dites-nous ce qui vous intéresse. WhatsApp s'ouvre avec votre message déjà écrit : il ne reste qu'à l'envoyer.": ["Tell us what interests you. WhatsApp opens with your message already written: just send it.", "أخبرنا بما يهمك. يُفتح واتساب ورسالتك مكتوبة مسبقًا: يكفي أن ترسلها."],
  "Votre prénom": ["Your first name", "اسمك الشخصي"],
  "Activité": ["Activity", "النشاط"],
  "Moment préféré": ["Preferred time", "الوقت المفضل"],
  "Le matin": ["Morning", "الصباح"],
  "À midi": ["Lunchtime", "الظهيرة"],
  "Le soir": ["Evening", "المساء"],
  "Le week-end": ["Weekend", "نهاية الأسبوع"],
  "Continuer sur WhatsApp": ["Continue on WhatsApp", "المتابعة عبر واتساب"],
  "Bonjour, je m'appelle {prenom}. Je voudrais une séance d'essai ({activite}), de préférence : {moment}.": ["Hello, my name is {prenom}. I would like a trial session ({activite}), preferred time: {moment}.", "مرحبًا، اسمي {prenom}. أرغب في حصة تجريبية ({activite})، والوقت المفضل: {moment}."],

  // Accès et pied de page
  "Nous trouver": ["Find us", "موقعنا"],
  "Adresse fictive": ["Fictional address", "عنوان خيالي"],
  "Quartier Gauthier, Casablanca": ["Gauthier district, Casablanca", "حي غوتييه، الدار البيضاء"],
  "Lundi au vendredi : 6 h à 23 h": ["Monday to Friday: 6 a.m. to 11 p.m.", "من الاثنين إلى الجمعة: من 6:00 إلى 23:00"],
  "Samedi et dimanche : 8 h à 20 h": ["Saturday and Sunday: 8 a.m. to 8 p.m.", "السبت والأحد: من 8:00 إلى 20:00"],
  "Tizi Club est une salle fictive, créée pour présenter un exemple de site web. Images : Mixkit.": ["Tizi Club is a fictional gym, created to show an example website. Images: Mixkit.", "«تيزي كلوب» قاعة خيالية أُنشئت لعرض نموذج لموقع إلكتروني. الصور: Mixkit."],

  // Onglet du navigateur
  "Tizi Club, salle de sport à Casablanca (démo)": ["Tizi Club, gym in Casablanca (demo)", "تيزي كلوب، قاعة رياضية بالدار البيضاء (نسخة تجريبية)"],
  "Site de démonstration d'une salle de sport fictive : espaces, planning, coachs, tarifs et séance d'essai sur WhatsApp.": ["Demo website for a fictional gym: spaces, schedule, coaches, pricing and trial session on WhatsApp.", "موقع تجريبي لقاعة رياضية خيالية: الفضاءات والبرنامج والمدربون والأسعار وحصة تجريبية عبر واتساب."],
};
