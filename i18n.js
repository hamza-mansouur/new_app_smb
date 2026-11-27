/* ===== i18n prototype — FR (source) <-> EN (défaut) ===== */
(function(){
  "use strict";

  /* Règles dynamiques (regex) — appliquées avant le dictionnaire */
  var RULES = [
    [/^(\d+)\s*\/\s*15 ventes — plus que (\d+)\s*!$/, "$1 / 15 sales — only $2 to go!"],
    [/^\/ 15 ventes — plus que (\d+)\s*!$/, "/ 15 sales — only $1 to go!"],
    [/^(\d+) produits?$/, function(m){ return m[1] + (m[1] === "1" ? " product" : " products"); }],
    [/^(\d+) produits? · active$/, "$1 products · active"],
    [/^(\d+) produits? · désactivée$/, "$1 products · disabled"],
    [/^(\d+) ventes attribuées$/, "$1 attributed sales"],
    [/^(\d+) ventes$/, "$1 sales"],
    [/^(\d+) unités$/, "$1 units"],
    [/^(\d+) commandes$/, "$1 orders"],
    [/^(\d+) ventes? sur la période$/, "$1 sales in the period"],
    [/^(\d+) vente sur la période$/, "$1 sale in the period"],
    [/^(\d+) non lues?$/, "$1 unread"],
    [/^(\d+) résultats?$/, function(m){ return m[1] + (m[1] === "1" ? " result" : " results"); }],
    [/^(\d+) clients · (\d+) récurrents$/, "$1 clients · $2 returning"],
    [/^(\d+) commandes · (.+) au total$/, "$1 orders · $2 total"],
    [/^Achat il y a (\d+) j$/, "Purchase $1d ago"],
    [/^Achats? de (.+)$/, "$1's purchases"],
    [/^A cliqué il y a (\d+) j$/, "Clicked $1d ago"],
    [/^(\d+) jours$/, "$1 days"],
    [/^(\d+) j$/, "$1d ago"],
    [/^⏳ (\d+) jours restants$/, "⏳ $1 days left"],
    [/^Créée? le (\d+) (\S+) (\d{4})$/, function(m){ return "Created on " + month(m[2]) + " " + m[1] + ", " + m[3]; }],
    [/^Créée? le (\d+) (\S+) (\d{4}) · (\d+) produits?$/, function(m){ return "Created " + month(m[2]) + " " + m[1] + ", " + m[3] + " · " + m[4] + (m[4] === "1" ? " product" : " products"); }],
    [/^Cliente? depuis (\S+) (\d{4})$/, function(m){ return "Client since " + month(m[1]) + " " + m[2]; }],
    [/^Prospect depuis (\S+) (\d{4})$/, function(m){ return "Prospect since " + month(m[1]) + " " + m[2]; }],
    [/^Période du (\d+) au (\d+) (\S+) (\d{4})$/, function(m){ return "Period " + month(m[3]) + " " + m[1] + "–" + m[2] + ", " + m[4]; }],
    [/^Du (\d+) (\S+) au (\d+) (\S+)$/, function(m){ return "From " + month(m[2]) + " " + m[1] + " to " + month(m[4]) + " " + m[3]; }],
    [/^Généré le 1er (\S+) (\d{4})$/, function(m){ return "Generated on " + month(m[1]) + " 1, " + m[2]; }],
    [/^Payé le (\d+) (\S+) (\d{4}) · (.+)$/, function(m){ return "Paid on " + month(m[2]) + " " + m[1] + ", " + m[3] + " · " + m[4]; }],
    [/^Demandé le (\d+) (\S+) (\d{4})$/, function(m){ return "Requested on " + month(m[2]) + " " + m[1] + ", " + m[3]; }],
    [/^Commande de (.+)$/, "Order of $1"],
    [/^＋ Créer une prescription pour (.+)$/, "＋ Create a prescription for $1"],
    [/^Partager avec (.+)$/, "Share with $1"],
    [/^« (.+) » partagée avec (.+) ✓$/, "“$1” shared with $2 ✓"],
    [/^(.+) ajouté\(e\) à vos clients ✓$/, "$1 added to your clients ✓"],
    [/^(.+) supprimé\(e\) de vos clients$/, "$1 removed from your clients"],
    [/^Créer une prescription \((\d+) produits?\)$/, function(m){ return "Create a prescription (" + m[1] + (m[1] === "1" ? " product)" : " products)"); }],
    [/^(.+)\.\.\. ajouté aux favoris ❤️$/, "$1... added to favorites ❤️"],
    [/^Constructeur pré-rempli avec (\d+) produits? — à venir$/, "Builder pre-filled with $1 product(s) — coming soon"],
    [/^Langue : (.+)$/, "Language: $1"],
    [/^Ajouté à « (.+) » ✓$/, "Added to \u201c$1\u201d ✓"],
    [/^« (.+) » créée — produit ajouté ✓$/, "\u201c$1\u201d created — product added ✓"],
    [/^« (.+) » créée ✓ — ajoutez des produits depuis le Catalogue$/, "\u201c$1\u201d created ✓ — add products from the Catalog"],
    [/^Créer une prescription pour (.+)$/, "Create a prescription for $1"],
    [/^S(\d)$/, "W$1"]
  ];

  var MONTHS = {
    "janvier":"January","février":"February","mars":"March","avril":"April","mai":"May","juin":"June",
    "juillet":"July","août":"August","septembre":"September","octobre":"October","novembre":"November","décembre":"December",
    "janv.":"Jan.","févr.":"Feb.","avr.":"Apr.","juil.":"Jul.","sept.":"Sep.","oct.":"Oct.","nov.":"Nov.","déc.":"Dec."
  };
  function month(m){ return MONTHS[m] || MONTHS[m + "."] || m; }

  var DICT = {
    /* ===== Auth ===== */
    "Vos prescriptions ont de la valeur.":"Your prescriptions have value.",
    "Encaissez-la.":"Cash it in.",
    "Prescrivez. C'est vendu.":"Prescribe. It's sold.",
    "Composez un panier de produits et partagez votre prescription en un seul lien — code promo déjà appliqué.":"Build a product cart and share your prescription in a single link — promo code already applied.",
    "Chaque vente vous revient":"Every sale comes back to you",
    "Par lien ou par code promo, chaque commande vous est attribuée — vos stats en temps réel.":"By link or promo code, every order is attributed to you — your stats in real time.",
    "Vos clients, votre communauté":"Your clients, your community",
    "Retrouvez l'historique de chaque client et relancez-le avec une nouvelle prescription au bon moment.":"See each client's history and follow up with a new prescription at the right time.",
    "Vos gains, sans surprise":"Your earnings, no surprises",
    "Un solde toujours clair, des paiements réguliers et une transparence totale sur chaque commission.":"A clear balance, regular payouts and full transparency on every commission.",
    "Créer un compte":"Create an account",
    "OU":"OR",
    "Se connecter":"Log in",
    "Étape 1 sur 2":"Step 1 of 2",
    "Étape 2 sur 2":"Step 2 of 2",
    "Rejoignez le programme":"Join the program",
    "Choisissez votre méthode d'inscription — vous compléterez votre profil juste après.":"Choose your sign-up method — you'll complete your profile right after.",
    "Continuer avec Apple":"Continue with Apple",
    "Continuer avec Google":"Continue with Google",
    "OU AVEC MON EMAIL":"OR WITH MY EMAIL",
    "Mot de passe":"Password",
    "8 caractères minimum":"8 characters minimum",
    "Continuer":"Continue",
    "Déjà un compte ?":"Already have an account?",
    "Complétez":"Complete",
    "votre":"your",
    "profil":"profile",
    "Encore quelques informations pour activer votre compte.":"A few more details to activate your account.",
    "Connecté avec Apple":"Signed in with Apple",
    "Connecté avec Google":"Signed in with Google",
    "Prénom":"First name",
    "Nom":"Last name",
    "Téléphone":"Phone",
    "Votre réseau principal":"Your main network",
    "— là où vous êtes le plus actif":"— where you're most active",
    "votre_pseudo":"your_handle",
    "J'accepte les":"I accept the",
    "Conditions Générales d'Utilisation":"Terms of Service",
    "et la":"and the",
    "Politique de confidentialité":"Privacy Policy",
    "du programme.":"of the program.",
    "Créer mon compte":"Create my account",
    "Bon retour parmi":"Welcome back",
    "nous":"",
    "Connectez-vous pour retrouver vos prescriptions et vos gains.":"Log in to access your prescriptions and earnings.",
    "Votre mot de passe":"Your password",
    "Mot de passe oublié ?":"Forgot password?",
    "Pas encore de compte ?":"No account yet?",

    /* ===== Tabbar ===== */
    "Accueil":"Home",
    "Catalogue":"Catalog",
    "Prescriptions":"Prescriptions",
    "Stats":"Stats",
    "Clients":"Clients",

    /* ===== Home ===== */
    "Bonjour Marie 👋":"Hello Marie 👋",
    "⭐ Niveau Élite · 840 pts":"⭐ Gold level · 840 pts",
    "Vos gains ce mois-ci":"Your earnings this month",
    "💰 8% sur les ventes HT":"💰 8% on net sales",
    "▲ +18% vs juin":"▲ +18% vs June",
    "Ventes attribuées":"Attributed sales",
    "Clics générés":"Clicks generated",
    "Prochain paiement :":"Next payout:",
    "prévu le":"expected on",
    "30 juillet":"July 30",
    "CHALLENGE DU MOIS":"CHALLENGE OF THE MONTH",
    "Objectif 15 ventes en juillet":"Goal: 15 sales in July",
    "Récompense : bonus de $150 + badge exclusif":"Reward: $150 bonus + exclusive badge",
    "Solde disponible":"Available balance",
    "Mon code promo":"My promo code",
    "COPIER":"COPY",
    "Nouveautés":"New arrivals",
    "Tout voir ›":"See all ›",
    "NOUVEAU":"NEW",
    "Collections":"Collections",
    "Performance":"Performance",
    "Récupération":"Recovery",
    "Bien-être":"Wellness",
    "Petit-déj":"Breakfast",
    "Best sellers":"Best sellers",
    "Détail du challenge — à venir":"Challenge details — coming soon",
    "Choisir une prescription — à venir":"Choose a prescription — coming soon",
    "Ajouté à la wishlist ❤️":"Added to wishlist ❤️",
    "Retiré de la wishlist":"Removed from wishlist",

    /* ===== Catalogue ===== */
    "Rechercher un produit, un tag...":"Search a product, a tag...",
    "Tous":"All",
    "Prix ↑":"Price ↑",
    "Prix ↓":"Price ↓",
    "Popularité":"Popularity",
    "PROMO":"SALE",
    "RUPTURE":"OUT OF STOCK",
    "Aucun produit trouvé":"No products found",
    "Essayez un autre mot-clé ou une autre collection.":"Try another keyword or collection.",
    "Fiche produit — à venir":"Product page — coming soon",

    /* ===== Prescriptions ===== */
    "Mes prescriptions":"My prescriptions",
    "＋ Nouvelle":"＋ New",
    "Toutes":"All",
    "Actives":"Active",
    "Désactivées":"Disabled",
    "ACTIVE":"ACTIVE",
    "DÉSACTIVÉE":"DISABLED",
    "↗ Partager":"↗ Share",
    "Clics":"Clicks",
    "Ventes":"Sales",
    "CA généré":"Revenue",
    "Ajouts panier":"Add-to-carts",
    "Conversions":"Conversions",
    "PRODUITS INCLUS":"INCLUDED PRODUCTS",
    "LIEN DE PRESCRIPTION":"PRESCRIPTION LINK",
    "▦ QR code":"▦ QR code",
    "Renommer":"Rename",
    "Dupliquer":"Duplicate",
    "Désactiver":"Disable",
    "Réactiver":"Re-enable",
    "Supprimer":"Delete",
    "Lien copié ✓":"Link copied ✓",
    "Partage — à venir":"Share — coming soon",
    "QR code — à venir":"QR code — coming soon",
    "Renommer — à venir":"Rename — coming soon",
    "Prescription dupliquée ✓":"Prescription duplicated ✓",
    "Prescription réactivée ✓":"Prescription re-enabled ✓",
    "Prescription désactivée":"Prescription disabled",
    "Suppression — confirmation à venir":"Delete — confirmation coming soon",
    "Aucune prescription ici":"No prescriptions here",
    "Changez de filtre ou créez votre première prescription.":"Change the filter or create your first prescription.",

    /* ===== Stats ===== */
    "Mes stats":"My stats",
    "7 j":"7 d",
    "30 j":"30 d",
    "3 mois":"3 mo",
    "Perso":"Custom",
    "Commissions gagnées":"Commissions earned",
    "▲ +12% vs semaine passée":"▲ +12% vs last week",
    "▲ +31% vs trimestre passé":"▲ +31% vs last quarter",
    "Période personnalisée":"Custom period",
    "Bonus challenges":"Challenge bonuses",
    "Gains par jour":"Earnings per day",
    "Gains par semaine":"Earnings per week",
    "Gains par mois":"Earnings per month",
    "Tops":"Tops",
    "Produits":"Products",
    "Dernières ventes":"Latest sales",
    "CODE PROMO":"PROMO CODE",
    "VALIDÉE":"CONFIRMED",
    "EN ATTENTE":"PENDING",
    "REJETÉE":"REJECTED",
    "Détail de la vente — à venir":"Sale details — coming soon",
    "Choisissez les deux dates":"Pick both dates",
    "Du":"From",
    "Au":"To",
    "Appliquer":"Apply",
    "Toutes les ventes":"All sales",
    "Validées":"Confirmed",
    "En attente":"Pending",
    "Rejetées":"Rejected",
    "AUJOURD'HUI":"TODAY",
    "HIER":"YESTERDAY",
    "12 JUILLET":"JULY 12",
    "10 JUILLET":"JULY 10",
    "CETTE SEMAINE":"THIS WEEK",
    "Aucune vente pour ce filtre":"No sales for this filter",

    /* ===== Clients ===== */
    "Mes clients":"My clients",
    "＋ Ajouter":"＋ Add",
    "Rechercher un client...":"Search a client...",
    "Ajouté à l'instant":"Just added",
    "Ajouté manuellement en juillet 2026":"Added manually in July 2026",
    "RÉCURRENT":"RETURNING",
    "CONVERTI":"CONVERTED",
    "PROSPECT":"PROSPECT",
    "Fidèle":"Loyal",
    "Prépa marathon":"Marathon prep",
    "Muscu":"Weight training",
    "À suivre":"To follow",
    "Prospect":"Prospect",
    "Converti":"Converted",
    "Récurrent":"Returning",
    "Récurrents":"Returning",
    "Convertis":"Converted",
    "Prospects":"Prospects",
    "Valeur vie client":"Lifetime value",
    "Commandes":"Orders",
    "Panier moyen":"Avg. basket",
    "Achète en moyenne tous les":"Buys on average every",
    "— dernière commande il y a":"— last order",
    ". C'est le bon moment !":". Now is the perfect time!",
    "C'est le bon moment !":"Now is the perfect time!",
    "Relancer":"Follow up",
    "Relance envoyée ✓":"Follow-up sent ✓",
    "TAGS":"TAGS",
    "Ajout de tag — à venir":"Add tag — coming soon",
    "NOTES PRIVÉES":"PRIVATE NOTES",
    "Ajoutez une note visible uniquement par vous...":"Add a note only you can see...",
    "HISTORIQUE D'ACHATS":"PURCHASE HISTORY",
    "Aucun achat pour le moment.":"No purchases yet.",
    "Partager une prescription":"Share a prescription",
    "Modifier les infos":"Edit info",
    "Supprimer le client":"Delete client",
    "Confirmer la suppression ?":"Confirm deletion?",
    "Ajouter un client":"Add a client",
    "(optionnel)":"(optional)",
    "Ajouter le client":"Add client",
    "Prénom, nom et email sont requis":"First name, last name and email are required",
    "Enregistrer":"Save",
    "Infos mises à jour ✓":"Info updated ✓",
    "Filtres":"Filters",
    "STATUT":"STATUS",
    "Réinitialiser":"Reset",
    "Aucun tag pour le moment.":"No tags yet.",
    "Aucun client trouvé":"No clients found",
    "Essayez un autre nom ou d'autres filtres.":"Try another name or other filters.",
    "Statut mis à jour ✓":"Status updated ✓",
    "Nouvelle prescription ciblée — à venir":"New targeted prescription — coming soon",

    /* ===== Paiements ===== */
    "Mes paiements":"My payouts",
    "Généré automatiquement le 1er du mois":"Generated automatically on the 1st of the month",
    "Demander mon paiement":"Request my payout",
    "⏳ En attente de paiement — vous serez notifié dès le versement":"⏳ Payment pending — you'll be notified once it's paid",
    "Virement SEPA":"SEPA transfer",
    "INFOS COMPLÈTES ✓":"INFO COMPLETE ✓",
    "Modifier dans Mon compte ›":"Edit in My account ›",
    "Vos paiements sont générés automatiquement le 1er de chaque mois. Demandez votre versement quand vous le souhaitez — vous serez notifié dès qu'il est payé.":"Your payouts are generated automatically on the 1st of each month. Request your payout whenever you like — you'll be notified once it's paid.",
    "Historique des paiements":"Payout history",
    "Paiement de juillet":"July payout",
    "Paiement de juin":"June payout",
    "Paiement de mai":"May payout",
    "PRÊT À DEMANDER":"READY TO REQUEST",
    "EN ATTENTE DE PAIEMENT":"PAYMENT PENDING",
    "PAYÉ":"PAID",
    "Montant":"Amount",
    "DÉTAIL DU CALCUL":"CALCULATION DETAILS",
    "Commissions sur ventes":"Sales commissions",
    "Bonus challenge":"Challenge bonus",
    "Objectif parrainage atteint":"Referral goal reached",
    "Objectif 15 ventes atteint":"15-sales goal reached",
    "Ajustement":"Adjustment",
    "1 vente rejetée après vérification":"1 sale rejected after review",
    "Référence : PAY-2026-07-9120 · Généré automatiquement le 1er juillet 2026":"Reference: PAY-2026-07-9120 · Generated automatically on July 1, 2026",
    "Référence : PAY-2026-06-8841 · Demandé le 2 juin · Payé le 5 juin 2026":"Reference: PAY-2026-06-8841 · Requested June 2 · Paid June 5, 2026",
    "Référence : PAY-2026-05-7302 · Demandé le 2 mai · Payé le 4 mai 2026":"Reference: PAY-2026-05-7302 · Requested May 2 · Paid May 4, 2026",
    "⏳ Demande envoyée — le paiement est en cours de traitement. Vous serez notifié dès validation.":"⏳ Request sent — the payout is being processed. You'll be notified once validated.",
    "Télécharger le récapitulatif":"Download summary",
    "Récapitulatif PDF — à venir":"PDF summary — coming soon",
    "Demande envoyée — vous serez notifié dès le paiement ✓":"Request sent — you'll be notified once paid ✓",

    /* ===== Code promo ===== */
    "VOTRE CODE EXCLUSIF":"YOUR EXCLUSIVE CODE",
    "−10% pour vos clients, à chaque commande":"−10% for your clients, on every order",
    "⧉ Copier":"⧉ Copy",
    "✓ Copié !":"✓ Copied!",
    "Comment ça marche ?":"How does it work?",
    "Partagez votre code":"Share your code",
    "— en live, en présentiel, à l'oral… partout où un lien ne passe pas.":"— live, in person, out loud… anywhere a link can't go.",
    "Votre client":"Your client",
    "saisit le code au paiement":"enters the code at checkout",
    "et profite de sa réduction.":"and gets the discount.",
    "La vente vous est attribuée":"The sale is attributed to you",
    "automatiquement — commission visible dans vos stats.":"automatically — commission visible in your stats.",
    "Performance du code":"Code performance",
    "Utilisations totales":"Total uses",
    "Dernières utilisations":"Latest uses",
    "Code MARIE-NM10 copié dans le presse-papier":"Code MARIE-NM10 copied to clipboard",

    /* ===== Compte ===== */
    "Mon compte":"My account",
    "⭐ Niveau Élite":"⭐ Gold level",
    "840 / 1 200 pts → Légende":"840 / 1,200 pts → Platinum",
    "PROFIL":"PROFILE",
    "Infos personnelles":"Personal info",
    "Réseaux sociaux":"Social networks",
    "PAIEMENT":"PAYMENT",
    "Infos de paiement":"Payment info",
    "COMPLÈTES ✓":"COMPLETE ✓",
    "PRÉFÉRENCES":"PREFERENCES",
    "Notifications":"Notifications",
    "Langue":"Language",
    "SÉCURITÉ":"SECURITY",
    "Double authentification":"Two-factor authentication",
    "Code de vérification par SMS":"SMS verification code",
    "AIDE & SUPPORT":"HELP & SUPPORT",
    "Questions fréquentes":"FAQ",
    "Contacter la marque":"Contact the brand",
    "Contacter le support":"Contact support",
    "Se déconnecter":"Log out",
    "Chaque nouvelle vente attribuée":"Every new attributed sale",
    "Paiements":"Payouts",
    "Paiement disponible et paiement effectué":"Payout available and payout completed",
    "Bonus & challenges":"Bonuses & challenges",
    "Nouveaux challenges et récompenses":"New challenges and rewards",
    "Nouveaux produits":"New products",
    "Ajouts au catalogue de la marque":"Brand catalog additions",
    "Messages de la marque":"Brand messages",
    "Nouveaux messages dans le chat":"New chat messages",
    "Niveau Élite":"Gold level",
    "840 points":"840 points",
    "Plus que 360 pts pour atteindre le niveau Platine":"Only 360 pts left to reach Platinum",
    "MES BADGES":"MY BADGES",
    "Première vente":"First sale",
    "10 ventes en un mois":"10 sales in a month",
    "50 clients":"50 clients",
    "Challenge gagné":"Challenge won",
    "100 ventes":"100 sales",
    "Top prescripteur":"Top prescriber",
    "Double authentification activée ✓":"Two-factor authentication enabled ✓",
    "Double authentification désactivée":"Two-factor authentication disabled",
    "Édition du profil — à venir":"Profile editing — coming soon",
    "Infos personnelles — à venir":"Personal info — coming soon",
    "Réseaux sociaux — à venir":"Social networks — coming soon",
    "Formulaire infos de paiement — à venir":"Payment info form — coming soon",
    "Changement de mot de passe — à venir":"Password change — coming soon",
    "FAQ — à venir":"FAQ — coming soon",
    "Support plateforme — à venir":"Platform support — coming soon",
    "Déconnexion — à venir":"Log out — coming soon",

    /* ===== Notifications ===== */
    "Tout marquer lu":"Mark all read",
    "Tout est à jour":"All caught up",
    "Non lues":"Unread",
    "Nouvelle vente attribuée !":"New sale attributed!",
    "Coffret Vitalité 30 jours — commission de $9.80 en attente de validation.":"30-Day Vitality Box — $9.80 commission pending validation.",
    "Paiement disponible":"Payout available",
    "Votre paiement de juillet ($320.00) est prêt — demandez votre versement.":"Your July payout ($320.00) is ready — request your payment.",
    "Vente via votre code promo":"Sale via your promo code",
    "MARIE-NM10 utilisé — commande de $51.60, commission de $5.16.":"MARIE-NM10 used — $51.60 order, $5.16 commission.",
    "Vous progressez dans le challenge !":"You're progressing in the challenge!",
    "8 ventes sur 15 — plus que 7 pour remporter le bonus de $150.":"8 sales out of 15 — only 7 left to win the $150 bonus.",
    "Nouveau produit au catalogue":"New product in the catalog",
    "Mix Performance Pré-Training vient d'être ajouté par la marque.":"Pre-Training Performance Mix was just added by the brand.",
    "Paiement effectué ✓":"Payout completed ✓",
    "Votre paiement de juin ($1,158.00) a été versé sur votre compte.":"Your June payout ($1,158.00) has been sent to your account.",
    "Badge débloqué !":"Badge unlocked!",
    "Vous avez obtenu le badge « 50 clients ». Bravo !":"You earned the “50 clients” badge. Well done!",
    "Bowl Énergie — commission de $3.90 validée.":"Energy Bowl — $3.90 commission confirmed.",
    "Tout est lu !":"All read!",
    "Aucune notification non lue pour le moment.":"No unread notifications right now.",
    "Toutes les notifications sont lues ✓":"All notifications marked read ✓",
    "→ Détail du challenge":"→ Challenge details",

    /* ===== Chat ===== */
    "En ligne — répond en ~1h":"Online — replies in ~1h",
    "Rechercher dans la conversation...":"Search the conversation...",
    "Bonjour Marie ! Le nouveau Mix Performance Pré-Training vient d'arriver au catalogue 🎉":"Hi Marie! The new Pre-Training Performance Mix just landed in the catalog 🎉",
    "Super ! Il est déjà dispo pour les prescriptions ?":"Great! Is it already available for prescriptions?",
    "Oui, dès maintenant. Et il sera dans le challenge du mois — chaque vente compte double cette semaine 😉":"Yes, right now. And it's part of this month's challenge — every sale counts double this week 😉",
    "Parfait, je le mets dans ma prescription « Routine Récup' » alors. Une question : le client peut cumuler mon code promo avec les promos du site ?":"Perfect, I'll add it to my “Recovery Routine” prescription then. One question: can clients combine my promo code with site promotions?",
    "Bonne question ! Non, le code n'est pas cumulable avec les promos en cours, mais il s'applique toujours en priorité si c'est plus avantageux pour le client.":"Good question! No, the code can't be combined with ongoing promotions, but it always applies first if it's better for the client.",
    "Merci pour votre message ! Un membre de l'équipe vous répond très vite 🙌":"Thanks for your message! A team member will get back to you shortly 🙌",
    "C'est noté ! On revient vers vous rapidement.":"Noted! We'll get back to you soon.",
    "Bien reçu — l'équipe regarde ça et vous tient au courant 👍":"Received — the team is on it and will keep you posted 👍",
    "✓✓ Lu":"✓✓ Read",
    "✓ Envoyé":"✓ Sent",
    "Écrivez votre message...":"Write your message...",
    "Pièce jointe (image) — à venir":"Attachment (image) — coming soon",

    /* ===== Wishlist ===== */
    "Ma wishlist":"My wishlist",
    "Sélectionnez des produits pour créer une prescription":"Select products to create a prescription",
    "Mes favoris":"My favorites",
    "Suggérés pour vous":"Suggested for you",
    "Basé sur vos performances — vos produits les plus prescrits et les plus convertis.":"Based on your performance — your most prescribed and best-converting products.",
    "⚡ Votre produit le plus converti":"⚡ Your best-converting product",
    "📈 Le plus prescrit ce mois-ci":"📈 Most prescribed this month",
    "🔁 Souvent racheté par vos clients":"🔁 Often repurchased by your clients",
    "Créer une prescription":"Create a prescription",
    "Retiré des favoris":"Removed from favorites",

    "Ajouter à une prescription":"Add to a prescription",
    "PRODUIT":"PRODUCT",
    "PRESCRIPTION":"PRESCRIPTION",
    "Choisir une prescription":"Choose a prescription",
    "Choisissez une prescription":"Choose a prescription",
    "Ajouter":"Add",
    "＋ Créer une nouvelle prescription":"＋ Create a new prescription",
    "Nom de la prescription":"Prescription name",
    "Ex : Routine récupération":"e.g. Recovery routine",
    "Créer et ajouter":"Create and add",
    "Nouvelle prescription":"New prescription",
    "Vous pourrez ajouter des produits depuis le catalogue.":"You'll be able to add products from the catalog.",
    "Créer la prescription":"Create the prescription",
    "Donnez un nom à votre prescription":"Give your prescription a name",

    /* ===== Produits (démo) ===== */
    "Pack Découverte Protéines Vegan":"Vegan Protein Discovery Pack",
    "Bowl Énergie — Mix Petit-Déj":"Energy Bowl — Breakfast Mix",
    "Coffret Vitalité 30 jours":"30-Day Vitality Box",
    "Soupe Protéinée Récup'":"Recovery Protein Soup",
    "Salade Protéinée Prête à Manger":"Ready-to-Eat Protein Salad",
    "Salade Protéinée Prête":"Ready Protein Salad",
    "Bowl Récupération Cacao":"Cocoa Recovery Bowl",
    "Mix Performance Pré-Training":"Pre-Training Performance Mix",
    "Infusion Détente & Sommeil":"Relax & Sleep Infusion",
    "Mix Petit-Déj Fitness":"Fitness Breakfast Mix",
    "Bowl Énergie":"Energy Bowl",
    "Infusion Détente":"Relax Infusion",
    "Routine Récup' Post-Training":"Post-Training Recovery Routine",
    "Pack Petit-Déj Équilibré":"Balanced Breakfast Pack",
    "Sélection Découverte Clients":"Client Discovery Selection",
    "Offre Spéciale Juin":"June Special Offer"
  };

  /* ===== Compléments (app en anglais uniquement) ===== */
  var EXTRA = {
    /* Auth / welcome */
    "Compte créé !":"Account created!",
    "Déjà inscrit ?":"Already a member?",
    "L'écran d'accueil est en cours de design — il arrivera dans la prochaine version du prototype.":"The home screen is being designed and will come in the next version of the prototype.",
    "Rejoignez la":"Join the",
    "Votre recommandation en plus.":"Your recommendation, rewarded.",
    "30 ans d'expertise Nutrimuscle.":"30 years of Nutrimuscle expertise.",
    "↺ Recommencer le parcours":"↺ Restart the flow",
    "Prescrivez ce que vous recommandez déjà":"Prescribe what you already recommend",
    "Composez un panier Nutrimuscle pour vos clients et partagez-le en un seul lien.":"Build a Nutrimuscle cart for your clients and share it with a single link.",
    "Gagnez sur chaque vente":"Earn on every sale",
    "Touchez 8% de commission sur chaque produit prescrit, sans effort supplémentaire.":"Earn 8% commission on every prescribed product, with no extra effort.",
    "Suivez vos résultats en temps réel":"Track your results in real time",
    "Vos ventes, vos clics et vos gains, clairs et transparents à chaque instant.":"Your sales, clicks and earnings, clear and transparent at all times.",
    "Soyez payé quand vous voulez":"Get paid whenever you want",
    "Demandez votre paiement en un geste et développez votre communauté de clients.":"Request your payout in one tap and grow your client community.",

    /* Home / stats */
    "Les plus prescrits":"Most prescribed",
    "Récompense : bonus de $150 + un Pack Hyrox offert":"Reward: $150 bonus + a free Hyrox Pack",
    "💰 8 à 12 % sur les ventes HT":"💰 8 to 12% on pre-tax sales",
    "Détail du challenge":"Challenge details",
    "Évolution des gains":"Earnings trend",
    "Code performance":"Code performance",
    "Utilisations du code":"Code uses",

    /* Collections */
    "Articulations":"Joints",
    "Énergie & endurance":"Energy & endurance",
    "Santé & équilibre":"Health & balance",
    "Sommeil & stress":"Sleep & stress",

    /* Produits */
    "Bêta-Alanine Carnosyn®":"Beta-Alanine Carnosyn®",
    "Collagène Peptides Peptan®":"Peptan® Collagen Peptides",
    "Isolat de Caséine Micellaire Native":"Native Micellar Casein Isolate",
    "Citrate de Magnésium":"Magnesium Citrate",
    "Collagène 2 (Colartix®)":"Collagen 2 (Colartix®)",
    "Crème de riz":"Cream of Rice",
    "Pack Sport de combat":"Combat Sports Pack",
    "PeptoPro® Hydrolysat de Caséine":"PeptoPro® Casein Hydrolysate",
    "Pack Sommeil & Récupération":"Sleep & Recovery Pack",
    "Vitamine C Quali®-C":"Vitamin C Quali®-C",
    "Multivitamines Max":"Multivitamins Max",
    "120 gélules":"120 capsules","60 gélules":"60 capsules","30 gélules":"30 capsules",
    "Fraise":"Strawberry","Vanille":"Vanilla","Chocolat cookie":"Cookie chocolate",
    "Caramel salé pécan":"Salted caramel pecan","Nature":"Unflavored","Pêche hibiscus":"Peach hibiscus",
    "Pastèque":"Watermelon","Citron":"Lemon","Fruits des bois":"Wild berries",
    "Pêche passion":"Peach passion fruit","Myrtille":"Blueberry",

    /* Descriptions produits */
    "100 % isolat de whey native, issue du lait frais et microfiltrée à froid. La référence Nutrimuscle pour la sèche, la définition et la récupération.":"100% native whey isolate, made from fresh milk and cold microfiltered. Nutrimuscle’s go-to for cutting, definition and recovery.",
    "Le mélange 50 % whey native et 50 % caséine micellaire : une diffusion rapide puis prolongée des acides aminés. La protéine polyvalente du quotidien.":"A 50% native whey and 50% micellar casein blend: fast then sustained amino acid release. The everyday all-round protein.",
    "Une protéine à diffusion lente, pionnière chez Nutrimuscle, pour nourrir le muscle pendant la nuit.":"A slow-release protein, a Nutrimuscle pioneer, to feed muscles through the night.",
    "Un hydrolysat de caséine breveté, assimilé très rapidement, pour les sportifs d'endurance et les efforts longs.":"A patented casein hydrolysate, absorbed very quickly, for endurance athletes and long efforts.",
    "Des peptides de collagène Peptan® pour soutenir les tendons, les articulations et la peau des sportifs.":"Peptan® collagen peptides to support athletes’ tendons, joints and skin.",
    "Un collagène de type 2 associé à l'acide hyaluronique, spécifique au cartilage.":"Type 2 collagen combined with hyaluronic acid, specific to cartilage.",
    "Une boisson claire et rafraîchissante au collagène et au kombucha, à boire tout au long de la journée.":"A clear, refreshing collagen and kombucha drink to sip throughout the day.",
    "Des acides aminés branchés au ratio 4.1.1, riche en leucine, pour la récupération musculaire.":"Branched-chain amino acids in a 4.1.1 ratio, rich in leucine, for muscle recovery.",
    "La bêta-alanine brevetée Carnosyn® pour repousser la fatigue sur les efforts intenses et répétés.":"Patented Carnosyn® beta-alanine to push back fatigue during intense, repeated efforts.",
    "Un mélange d'électrolytes pour s'hydrater pendant les séances longues et par forte chaleur.":"An electrolyte blend to stay hydrated during long sessions and in hot weather.",
    "La taurine en gélules, pour l'endurance et la concentration à l'entraînement.":"Taurine capsules for endurance and focus during training.",
    "Un complexe complet de vitamines et minéraux dosé pour les besoins accrus des sportifs.":"A complete vitamin and mineral complex dosed for athletes’ higher needs.",
    "Un magnésium bien toléré pour réduire la fatigue et soutenir la fonction musculaire.":"A well-tolerated magnesium to reduce fatigue and support muscle function.",
    "Une vitamine C de qualité Quali®-C, fabriquée en Europe, pour l'immunité.":"Quali®-C grade vitamin C, made in Europe, for immunity.",
    "Un zinc hautement assimilable, pour l'immunité et la récupération.":"Highly absorbable zinc for immunity and recovery.",
    "Un peptide de lait breveté pour mieux gérer le stress et retrouver un sommeil de qualité.":"A patented milk peptide to better manage stress and get quality sleep back.",
    "Un petit-déjeuner protéiné à base d'avoine, à préparer la veille au soir.":"An oat-based protein breakfast, prepared the night before.",
    "Des glucides digestes à cuisson rapide, la base des repas autour de l'entraînement.":"Quick-cooking, easy-to-digest carbs, the base of meals around training.",
    "Une barre protéinée croustillante, idéale en collation nomade.":"A crispy protein bar, ideal as an on-the-go snack.",
    "La sélection Nutrimuscle pensée pour les exigences de l'Hyrox : énergie, endurance et récupération.":"The Nutrimuscle selection built for the demands of Hyrox: energy, endurance and recovery.",
    "Force, puissance et explosivité : le pack des athlètes de force.":"Strength, power and explosiveness: the pack for strength athletes.",
    "Le pack inspiré de la routine des combattants Nutrimuscle, pour l'explosivité et la récupération.":"The pack inspired by Nutrimuscle fighters’ routine, for explosiveness and recovery.",
    "Collagène, acides aminés et soutien articulaire pour les sportifs qui sollicitent leurs articulations.":"Collagen, amino acids and joint support for athletes who put their joints to work.",
    "Lactium®, magnésium et caséine : tout pour bien dormir et mieux récupérer.":"Lactium®, magnesium and casein: everything to sleep well and recover better.",

    /* Arguments produits */
    "Jusqu'à 24 g de protéines par portion":"Up to 24 g of protein per serving",
    "Renforcée en lactase pour une meilleure digestion":"Enriched with lactase for better digestion",
    "Fabriquée en France, dans l'usine Nutrimuscle":"Made in France, in the Nutrimuscle factory",
    "23 g de protéines par portion":"23 g of protein per serving",
    "Double diffusion : rapide et prolongée":"Dual release: fast and sustained",
    "Idéale en collation pour la satiété":"Ideal as a filling snack",
    "Diffusion lente sur plusieurs heures":"Slow release over several hours",
    "À prendre le soir, avant le coucher":"Take in the evening, before bed",
    "Texture onctueuse":"Creamy texture",
    "Assimilation ultra rapide":"Ultra-fast absorption",
    "Pendant et après l'effort":"During and after exercise",
    "Ingrédient breveté PeptoPro®":"Patented PeptoPro® ingredient",
    "Collagène breveté Peptan®":"Patented Peptan® collagen",
    "Pour tendons et articulations sollicités":"For hard-working tendons and joints",
    "Cure de 1 mois minimum":"Minimum 1-month course",
    "Cible le cartilage":"Targets cartilage",
    "Complément du collagène Peptan®":"Complements Peptan® collagen",
    "Faible dose quotidienne":"Low daily dose",
    "Texture claire, pas lactée":"Clear texture, not milky",
    "Collagène et kombucha":"Collagen and kombucha",
    "Nouveauté de la gamme":"New in the range",
    "Ratio 4.1.1 riche en leucine":"Leucine-rich 4.1.1 ratio",
    "Autour de l'entraînement":"Around training",
    "En gélules, sans arôme":"Capsules, unflavored",
    "Ingrédient breveté Carnosyn®":"Patented Carnosyn® ingredient",
    "Efforts intenses et répétés":"Intense, repeated efforts",
    "En cure de plusieurs semaines":"Taken over several weeks",
    "Sodium, potassium, magnésium":"Sodium, potassium, magnesium",
    "Pendant l'effort":"During exercise",
    "Sans sucre ajouté":"No added sugar",
    "Avant l'entraînement":"Before training",
    "Sans caféine":"Caffeine-free",
    "Format gélules":"Capsule format",
    "Dosages adaptés aux sportifs":"Doses tailored to athletes",
    "Une prise par jour":"One serving a day",
    "Formes hautement assimilables":"Highly absorbable forms",
    "Forme citrate, bien tolérée":"Citrate form, well tolerated",
    "Fatigue et crampes":"Fatigue and cramps",
    "Le soir, au dîner":"In the evening, with dinner",
    "Qualité Quali®-C":"Quali®-C quality",
    "Immunité en période chargée":"Immunity during busy periods",
    "En poudre, à doser":"Powder, to measure",
    "Forme Ultimine™ assimilable":"Absorbable Ultimine™ form",
    "Petit prix d'entrée":"Low entry price",
    "Une gélule par jour":"One capsule a day",
    "Ingrédient breveté Lactium®":"Patented Lactium® ingredient",
    "Stress et endormissement":"Stress and falling asleep",
    "Sans accoutumance":"Non-habit-forming",
    "Prêt au réveil":"Ready when you wake up",
    "Riche en protéines et en fibres":"High in protein and fiber",
    "Avoine d'origine France":"French-grown oats",
    "Glucides digestes":"Easy-to-digest carbs",
    "Cuisson en 2 minutes":"Cooks in 2 minutes",
    "Sans gluten":"Gluten-free",
    "Croustillante":"Crispy",
    "Collation nomade":"On-the-go snack",
    "Faible en sucres":"Low in sugar",
    "Soutien énergétique et musculaire":"Energy and muscle support",
    "Pour les efforts intenses et répétés":"For intense, repeated efforts",
    "Composé par les experts Nutrimuscle":"Put together by Nutrimuscle experts",
    "Force et puissance":"Strength and power",
    "Pré, intra et post training":"Pre, intra and post training",
    "Pour haltérophiles et powerlifters":"For weightlifters and powerlifters",
    "Explosivité et cardio":"Explosiveness and cardio",
    "Récupération entre les rounds":"Recovery between rounds",
    "Routine des athlètes NM":"NM athletes’ routine",
    "Tendons et cartilage":"Tendons and cartilage",
    "Cure complète":"Full course",
    "Sports à impact":"Impact sports",
    "Endormissement et qualité du sommeil":"Falling asleep and sleep quality",
    "Récupération nocturne":"Overnight recovery",
    "Routine du soir simple":"Simple evening routine",

    /* Fiche produit */
    "Argumentaire fourni par la marque":"Talking points provided by the brand",
    "DÉJÀ DANS VOS PRESCRIPTIONS":"ALREADY IN YOUR PRESCRIPTIONS",
    "POINTS CLÉS À MENTIONNER":"KEY POINTS TO MENTION",
    "Vous gagnez, par vente":"You earn, per sale",
    "＋ Nouvelle prescription avec ce produit":"＋ New prescription with this product",
    "Prescriptions avec ce produit":"Prescriptions with this product",
    "Rupture de stock":"Out of stock",
    "Indisponible pour le moment":"Currently unavailable",
    "Produit — NM Squad":"Product — NM Squad",

    /* Prescriptions / builder */
    "Modifier (nom, produits, message)":"Edit (name, products, message)",
    "Modifier la prescription":"Edit the prescription",
    "Affiché à votre client quand il ouvre le lien.":"Shown to your client when they open the link.",
    "Ajouter des produits":"Add products",
    "＋ Ajouter des produits":"＋ Add products",
    "Ajoutez ce que vous recommandez à votre client.":"Add what you recommend to your client.",
    "Aucun produit pour l'instant.":"No products yet.",
    "Créer et partager":"Create and share",
    "MESSAGE À VOTRE CLIENT":"MESSAGE TO YOUR CLIENT",
    "NOM DE LA PRESCRIPTION":"PRESCRIPTION NAME",
    "Ex : À prendre après chaque séance, pendant 4 semaines.":"e.g. Take after each session, for 4 weeks.",
    "Rechercher un produit…":"Search for a product…",
    "PRODUITS":"PRODUCTS",
    "Panier au prix public":"Cart at retail price",
    "Remise client (10 %)":"Client discount (10%)",
    "RÉCAPITULATIF":"SUMMARY",
    "Votre commission estimée":"Your estimated commission",
    "Votre client paie":"Your client pays",
    "Ajoutez au moins un produit":"Add at least one product",
    "Ajoutez au moins un produit avant de partager":"Add at least one product before sharing",
    "Prescription créée 🎉":"Prescription created 🎉",
    "Prescription enregistrée ✓":"Prescription saved ✓",
    "Réactivez la prescription pour la partager":"Reactivate the prescription to share it",
    "⚠ En rupture, retiré du panier client":"⚠ Out of stock, removed from the client cart",

    /* Partage */
    "Partager la prescription":"Share the prescription",
    "Partager mon code":"Share my code",
    "Partager…":"Share…",
    "Faites-le scanner en rendez-vous, ou imprimez-le pour votre cabinet.":"Have it scanned during appointments, or print it for your practice.",
    "LIEN DE PRESCRIPTION":"PRESCRIPTION LINK",
    "LIEN":"LINK",

    /* Code promo / paiements */
    "COPIÉ ✓":"COPIED ✓",
    "✓ Copié !":"✓ Copied!",
    "⧉ Copier":"⧉ Copy",
    "Code MARIE-NM10 copié !":"Code MARIE-NM10 copied!",
    "Code MARIE-NM10 copié dans le presse-papier":"Code MARIE-NM10 copied to clipboard",

    /* Notifications / chat */
    "Bêta-Alanine Carnosyn® vient d'être ajouté par la marque.":"Beta-Alanine Carnosyn® has just been added by the brand.",
    "Collagène Peptides Peptan® — commission de $9.80 en attente de validation.":"Peptan® Collagen Peptides — $9.80 commission pending validation.",
    "Overnight Oats — commission de $3.90 validée.":"Overnight Oats — $3.90 commission validated.",
    "Bonjour Marie ! Notre nouvelle Bêta-Alanine Carnosyn® vient d'arriver au catalogue 🎉":"Hi Marie! Our new Beta-Alanine Carnosyn® has just landed in the catalog 🎉",
    "Super ! Elle est déjà dispo pour les prescriptions ?":"Great! Is it already available for prescriptions?",
    "Parfait, je le mets dans ma prescription « Post-Training Recovery » alors. Une question : le client peut cumuler mon code promo avec les promos du site ?":"Perfect, I’ll add it to my “Post-Training Recovery” prescription then. Quick question: can the client combine my promo code with site promotions?",

    /* Wishlist */
    "Ajoutez des produits depuis le catalogue avec le cœur.":"Add products from the catalog with the heart.",
    "Aucun favori pour l'instant.":"No favorites yet.",
    "Détail de la vente (Mes stats)":"Sale details (My stats)",
    "Facultatif":"Optional",
    "Suivant":"Next",
    "Commencer":"Get started",
    "Passer":"Skip",
    "Aujourd'hui":"Today",
    "OU DIRECTEMENT":"OR DIRECTLY",
    "SAVEURS DISPONIBLES":"AVAILABLE FLAVORS"
  };
  Object.keys(EXTRA).forEach(function(k){ DICT[k] = EXTRA[k]; });

  var ORIGIN = { "taux standard du programme":"standard program rate", "commission bonifiée sur ce produit":"boosted commission on this product" };
  function origin(o){ if(ORIGIN[o]){ return ORIGIN[o]; } var m = o.match(/^taux de la collection (.+)$/); return m ? (DICT[m[1]] || m[1]) + " collection rate" : o; }
  [
    [/^Défi Hyrox : (\d+) ventes en (\S+)$/, function(m){ return "Hyrox Challenge: " + m[1] + " sales in " + month(m[2]); }],
    [/^Paiement de (\S+)$/, function(m){ return month(m[1]) + " payout"; }],
    [/^Paiement d'(\S+)$/, function(m){ return month(m[1]) + " payout"; }],
    [/^(\d+) paiements?$/, function(m){ return m[1] + (m[1] === "1" ? " payout" : " payouts"); }],
    [/^Référence : (\S+) · Demandé le (\d+) (\S+) · Payé le (\d+) (\S+) (\d{4})$/, function(m){ return "Reference: " + m[1] + " · Requested on " + month(m[3]) + " " + m[2] + " · Paid on " + month(m[5]) + " " + m[4] + ", " + m[6]; }],
    [/^(\d+(?:[.,]\d+)?) % du prix HT payé par votre client après sa remise de (\d+) % \((.+)\)\.$/, function(m){ return m[1] + "% of the pre-tax price paid by your client after their " + m[2] + "% discount (" + origin(m[3]) + ")."; }],
    [/^Calculée sur le montant HT payé par votre client, au taux de chaque produit \((\d+) % par défaut\)\. Elle vous est attribuée à chaque commande passée via ce lien\.$/, "Calculated on the pre-tax amount paid by your client, at each product’s rate ($1% by default). It’s credited to you for every order placed through this link."],
    [/^(.+?) ajouté\(e\) à vos clients ✓$/, "$1 added to your clients ✓"],
    [/^(.+?) supprimé\(e\) de vos clients$/, "$1 removed from your clients"],
    [/^Ajouté à « (.+) » ✓$/, "Added to “$1” ✓"],
    [/^Quantité augmentée dans « (.+) » ✓$/, "Quantity increased in “$1” ✓"],
    [/^« (.+) » créée — produit ajouté ✓$/, "“$1” created — product added ✓"],
    [/^« (.+) » créée ✓ — ajoutez des produits depuis le Catalogue$/, "“$1” created ✓ — add products from the Catalog"],
    [/^« (.+) » créée ✓$/, "“$1” created ✓"],
    [/^« (.+) » retiré$/, function(m){ return "“" + (DICT[m[1]] || m[1]) + "” removed"; }],
    [/^« (.+) » supprimée$/, "“$1” deleted"],
    [/^\+ (\d+) autres? · Tout voir$/, "+ $1 more · See all"],
    [/^Détail de la vente — à venir$/, "Sale details — coming soon"],
    [/^Détail de la vente \(Mes stats\)$/, "Sale details (My stats)"],
    [/^MARIE-NM10 · (\d+) dernières commandes$/, "MARIE-NM10 · last $1 orders"],
    [/^(\d+) produits?((?: · désactivée)?)((?: · déjà inclus)?)$/, function(m){ return m[1] + (m[1] === "1" ? " product" : " products") + (m[2] ? " · disabled" : "") + (m[3] ? " · already included" : ""); }],
    [/^(\d+) produits? · (\d+) références?$/, function(m){ return m[1] + (m[1] === "1" ? " product" : " products") + " · " + m[2] + (m[2] === "1" ? " item" : " items"); }],
    [/^(.+) · (\d+) prescriptions?$/, function(m){ return (DICT[m[1]] || m[1]) + " · " + m[2] + (m[2] === "1" ? " prescription" : " prescriptions"); }],
    [/^\+(.+) \/ unité · (.+)$/, "+$1 / unit · $2"],
    [/^MARIE-NM10 · −(\d+) % pour vos clients$/, "MARIE-NM10 · −$1% for your clients"],
    [/^(\d+) j$/, "$1d"],
    [/^Chocolat$/, "Chocolate"],
    [/^Ex : (.+)$/, function(m){ return DICT[m[0]] || ("e.g. " + translateEN(m[1])); }],
    [/^Double chocolat$/, "Double chocolate"]
  ].reverse().forEach(function(r){ RULES.unshift(r); });

  /* Fragments substitués à l'intérieur des chaînes dynamiques */
  var SUBSTR = [];
  Object.keys(DICT).forEach(function(k){
    if(k.length >= 8){ SUBSTR.push([k, DICT[k]]); }
  });
  [["— à venir","— coming soon"],["Auj.","Today"],["Hier","Yesterday"],["Lun.","Mon."],["Dim.","Sun."],["Sam.","Sat."],
   ["× ","× "]].forEach(function(p){ SUBSTR.push(p); });
  SUBSTR.sort(function(a, b){ return b[0].length - a[0].length; });

  var MONTH_SUB = Object.keys(MONTHS).sort(function(a, b){ return b.length - a.length; });

  function translateEN(src){
    var lead = src.match(/^\s*/)[0];
    var trail = src.match(/\s*$/)[0];
    var t = src.replace(/\u00A0/g, " ").trim();
    if(!t){ return src; }
    for(var i = 0; i < RULES.length; i++){
      var m = t.match(RULES[i][0]);
      if(m){
        var to = RULES[i][1];
        if(typeof to === "function"){ return lead + to(m) + trail; }
        return lead + t.replace(RULES[i][0], to) + trail;
      }
    }
    if(DICT.hasOwnProperty(t)){ return lead + DICT[t] + trail; }
    for(var j = 0; j < SUBSTR.length; j++){
      if(t.indexOf(SUBSTR[j][0]) !== -1){ t = t.split(SUBSTR[j][0]).join(SUBSTR[j][1]); }
    }
    for(var k = 0; k < MONTH_SUB.length; k++){
      var mo = MONTH_SUB[k];
      /* mot entier uniquement : évite « Email » → « EMayl » */
      var re = new RegExp("(^|[^A-Za-zÀ-ÿ])" + mo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-zÀ-ÿ])", "g");
      t = t.replace(re, function(_, pre){ return pre + MONTHS[mo]; });
    }
    return lead + t + trail;
  }

  /* ---------- Application au DOM ---------- */
  var lang = "en";
  /* Anglais par défaut ; une langue mémorisée n'est reprise que si elle a été choisie explicitement */
  /* App en anglais uniquement */
  lang = "en";
  try{ localStorage.setItem("proto_lang", "en"); }catch(e){}
  var muting = false;

  function processTextNode(node){
    if(!node.nodeValue || !node.nodeValue.trim()){ return; }
    if(node.__orig === undefined){ node.__orig = node.nodeValue; }
    var target = lang === "en" ? translateEN(node.__orig) : node.__orig;
    if(node.nodeValue !== target){
      muting = true;
      node.nodeValue = target;
      muting = false;
    }
  }
  function processAttrs(el){
    ["placeholder"].forEach(function(a){
      if(el.hasAttribute && el.hasAttribute(a)){
        if(el.__origAttr === undefined){ el.__origAttr = {}; }
        if(el.__origAttr[a] === undefined){ el.__origAttr[a] = el.getAttribute(a); }
        var target = lang === "en" ? translateEN(el.__origAttr[a]) : el.__origAttr[a];
        if(el.getAttribute(a) !== target){
          muting = true;
          el.setAttribute(a, target);
          muting = false;
        }
      }
    });
  }
  function walk(root){
    if(root.nodeType === 3){ processTextNode(root); return; }
    if(root.nodeType !== 1){ return; }
    if(root.tagName === "SCRIPT" || root.tagName === "STYLE"){ return; }
    processAttrs(root);
    for(var c = root.firstChild; c; c = c.nextSibling){ walk(c); }
  }
  function applyLang(l){
    lang = l;
    try{ localStorage.setItem("proto_lang", l); }catch(e){}
    walk(document.body);
    document.documentElement.setAttribute("lang", l);
  }

  var mo = new MutationObserver(function(muts){
    if(muting){ return; }
    muts.forEach(function(m){
      if(m.type === "characterData"){
        m.target.__orig = m.target.nodeValue;
        if(lang === "en"){ processTextNode(m.target); }
      } else if(m.type === "childList"){
        m.addedNodes.forEach(function(n){
          if(lang === "en"){ walk(n); }
          else if(n.nodeType === 3){ n.__orig = n.nodeValue; }
        });
      }
    });
  });

  window.addEventListener("message", function(e){
    var d = e.data || {};
    /* langue figée en anglais */
  });

  function boot(){
    mo.observe(document.body, { childList:true, subtree:true, characterData:true });
    applyLang(lang);
  }
  if(document.readyState === "loading"){ document.addEventListener("DOMContentLoaded", boot); }
  else{ boot(); }

  window.__protoLang = function(){ return lang; };

})();
