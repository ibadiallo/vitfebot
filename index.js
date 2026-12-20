require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const { createClient } = require('@supabase/supabase-js');
const express = require('express');

// Initialize
const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, { 
  polling: {
    autoStart: true,
    params: { timeout: 10 }
  }
});

// Clean shutdown — prevents 409 conflicts on Render redeploy
process.on('SIGTERM', () => {
  console.log('SIGTERM received — stopping bot polling...');
  bot.stopPolling().then(() => {
    console.log('Bot polling stopped cleanly.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  bot.stopPolling().then(() => process.exit(0));
});
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
const app = express();

app.get('/', (req, res) => res.send('Kife bot is running! 🚀'));
app.listen(process.env.PORT || 3000);

// ─────────────────────────────────────────
// TRANSLATIONS
// ─────────────────────────────────────────

const MSG = {
  fr: {
    welcome_lang: `👋 *Bienvenue sur Kife!*\n\nChoisissez votre langue / Choose your language:\n\n1️⃣ Français\n2️⃣ English`,
    main_menu: `👋 *Bienvenue sur Kife!*\n\nKife connecte instantanément les clients aux meilleurs prestataires de services à Dakar.\n\nQue souhaitez-vous faire?\n\n1️⃣ J'ai besoin d'un service\n2️⃣ Je suis prestataire\n\nRépondez avec le numéro de votre choix.`,
    pick_category: `🔍 *Quel service recherchez-vous?*\n\n{categories}\n\nRépondez avec le numéro.`,
    ask_address: `📍 *{category}*\n\nQuelle est votre adresse à Dakar?\n(Ex: Plateau, Rue 10, près du marché)`,
    ask_description: `💬 Décrivez brièvement votre problème:\n(Ex: "Mon frigo ne refroidit plus depuis hier")`,
    searching: `🔍 Recherche du meilleur prestataire disponible...`,
    no_provider: `😔 *Aucun prestataire disponible pour le moment.*\n\nRéessayez dans 1 heure ou contactez-nous:\n📞 *+221779911506*\n\nTapez /start pour une nouvelle demande.`,
    request_sent: `✅ *Demande envoyée!*\n\nNous avons prévenu *{count} prestataire(s)*.\nIls vous envoient leur offre (prix et heure d'arrivée) ici, et vous choisissez.\n\n⏱️ Si personne ne répond dans 10 minutes, nous élargissons la recherche.\n\n📞 Support: +221779911506`,
    timeout: `😔 *Aucun prestataire disponible pour le moment.*\n\nTous nos prestataires sont occupés. Réessayez dans 1 heure ou contactez-nous:\n📞 *+221779911506*\n\nTapez /start pour une nouvelle demande.`,
    provider_notify: `🔔 *Nouvelle demande Kife!*\n\n📋 Service: {category}\n📍 Adresse: {address}\n{distance_line}💬 Détails: {description}\n\nVoulez-vous faire une offre (prix et heure d'arrivée)?`,
    provider_accepted_notify: `✅ *Bonne nouvelle!*\n\n{name} a accepté votre demande!\n📞 Contact: {phone}\n⭐ Note: {rating}\n\nIl/elle arrive bientôt. Bonne chance! 🙏`,
    provider_accepted: `✅ *Demande acceptée!*\n\n👤 Client: {phone}\n📍 Adresse: {address}\n{map_line}\nUne fois le travail terminé, tapez:\n*TERMINE_{id}*`,
    already_taken: `❌ *Désolé, cette demande a déjà été acceptée par un autre prestataire.*\n\nVous recevrez la prochaine! 💪`,
    declined: `👍 Demande déclinée. Vous recevrez la prochaine.`,
    job_done: `✅ Parfait! Travail marqué comme terminé. Vous êtes de nouveau disponible.`,
    rate_provider: `🌟 *Évaluez votre prestataire*\n\nComment était votre expérience avec {name}?\n\n1️⃣ ⭐ Très mauvais\n2️⃣ ⭐⭐ Mauvais\n3️⃣ ⭐⭐⭐ Correct\n4️⃣ ⭐⭐⭐⭐ Bien\n5️⃣ ⭐⭐⭐⭐⭐ Excellent`,
    rate_invalid: `Veuillez répondre avec un chiffre entre 1 et 5.`,
    ask_comment: `Voulez-vous laisser un commentaire? (Tapez votre commentaire ou *IGNORER*)`,
    rating_thanks: `⭐ *Merci pour votre avis!*\n\nVotre évaluation aide la communauté Kife.\n\nTapez /start pour une nouvelle demande.`,
    provider_space: `👷 *Espace Prestataire Kife*\n\nÊtes-vous déjà inscrit sur kifesn.com?\n\n1️⃣ Oui, j'ai déjà un compte\n2️⃣ Non, je veux m'inscrire`,
    ask_phone_link: `📱 Entrez le numéro WhatsApp utilisé lors de votre inscription:\n(Ex: +221771234567)`,
    account_not_found: `❌ Aucun compte trouvé avec ce numéro.\n\nVérifiez le numéro ou tapez /start pour vous inscrire.`,
    account_linked: `✅ *Compte lié avec succès!*\n\nBienvenue {name}! 🎉\n\n{verified}\n\n*Commandes utiles:*\n/dispo — Activer/désactiver disponibilité\n/stats — Voir vos statistiques\n/aide — Aide`,
    verified_yes: `✅ Votre compte est vérifié. Vous recevrez les demandes de clients!`,
    verified_no: `📸 Il manque encore votre selfie pour activer votre compte.`,
    register_start: `👷 *Inscription prestataire Kife*\n\nPour commencer, quel est votre *prénom*?`,
    ask_lastname: `Votre *nom de famille*?`,
    ask_phone: `Votre *numéro WhatsApp*? (Ex: +221771234567)`,
    ask_job: `Votre *métier*?\n\n{categories}\n\nRépondez avec le numéro.`,
    ask_address_provider: `Dans quel *quartier* travaillez-vous ? Choisissez dans la liste ci-dessous.`,
    ask_password: `Créez un *mot de passe* pour votre tableau de bord Kife.\n(Minimum 6 caractères)`,
    password_short: `❌ Mot de passe trop court. Minimum 6 caractères.`,
    already_registered: `❌ Ce numéro est déjà enregistré sur Kife.`,
    register_error: `❌ Erreur lors de l'inscription. Réessayez avec /start.`,
    register_success: `🎉 *Bienvenue sur Kife, {name}!*\n\n✅ Votre compte a été créé.\n⏳ En attente de validation.\n\n*Prochaine étape:*\nÉcrivez-nous sur WhatsApp pour activer votre compte:\n📞 +221779911506\n\nUne fois vérifié, vous recevrez les demandes de clients!\n\n*Commandes utiles:*\n/dispo — Activer/désactiver disponibilité\n/stats — Voir vos statistiques\n/aide — Aide`,
    not_provider: `❌ Vous n'êtes pas enregistré comme prestataire. Tapez /start pour commencer.`,
    now_available: `✅ Vous êtes maintenant *disponible*. Vous recevrez les nouvelles demandes.`,
    now_unavailable: `⏸️ Vous êtes maintenant *indisponible*. Vous ne recevrez pas de demandes.`,
    stats: `📊 *Vos statistiques Kife*\n\n👤 {name}\n🔧 {category}\n📍 {city}\n🟢 Disponible: {available}\n✅ Vérifié: {verified}\n\n📈 *Ce mois-ci:*\n🔔 Demandes reçues: {requests}\n✅ Acceptées: {accepted}\n⭐ Note moyenne: {rating}\n🗳️ Nombre d'avis: {total_ratings}`,
    stats_reviews: `\n\n⭐ *Derniers avis:*\n{reviews}`,
    yes_label: `Oui`,
    no_label: `Non`,
    help: `ℹ️ *Commandes Kife:*\n\n/start — Recommencer\n/annuler — Annuler ma demande en cours\n/dispo — Activer/désactiver disponibilité (prestataires)\n/stats — Voir vos statistiques (prestataires)\n/position — Mettre à jour votre position (prestataires)\n/supprimer — Supprimer mon compte et mes données\n/aide — Afficher cette aide\n\n📞 *Support:* +221779911506`,
    invalid_choice: `Veuillez répondre avec *1* ou *2*.`,
    invalid_category: `Veuillez choisir un numéro valide.`,
    fallback: `👋 Tapez /start pour commencer.\n\nBesoin d'aide? Contactez-nous:\n📞 +221779911506`,
    checkin: `👋 *Bonjour {name}!*\n\nÊtes-vous toujours disponible pour des missions ce mois-ci?\n\nRépondez *OUI* pour rester visible dans les résultats Kife.\n\n⏱️ Sans réponse sous 48h, votre profil sera temporairement masqué jusqu'à votre prochaine confirmation.`,
    checkin_confirmed: `✅ *Merci!* Vous restez visible dans les résultats Kife ce mois-ci. 🙌`,
    btn_location: `📍 Partager ma position`,
    ask_location: `📍 *{category}*\n\nPartagez votre position pour que le prestataire vous trouve facilement.\n\nAppuyez sur le bouton ci-dessous, ou tapez votre adresse.`,
    ask_landmark: `✅ Position reçue.\n\nAjoutez un repère pour aider le prestataire (ex: derrière l'école, près de la mosquée).`,
    ask_quartier: `📍 *{category}*\n\nDans quel *quartier* êtes-vous?\nChoisissez dans la liste ci-dessous.`,
    del_confirm: `⚠️ Supprimer votre compte Kife ?\n\nVos données personnelles (nom, téléphone, adresse, position, messages) seront effacées. Cette action est définitive.\n\nTapez SUPPRIMER pour confirmer, ou n'importe quel autre message pour annuler.`,
    del_done: `✅ Votre compte et vos données ont été supprimés. Merci d'avoir utilisé Kife. Vous pouvez revenir quand vous voulez avec /start.`,
    del_cancel: `👍 Suppression annulée. Votre compte est conservé.`,
    del_error: `❌ Impossible de supprimer le compte pour le moment. Écrivez-nous sur WhatsApp: +221779911506`,
    ask_selfie: `📸 *Dernière étape:* envoyez un *selfie* de vous (visage bien visible).\n\nLes clients verront votre photo avant de vous choisir.`,
    selfie_invalid: `📸 Envoyez une *photo* (un selfie), pas un texte.`,
    ask_business: `🏷️ Avez-vous un *nom de business* ? (ex: "Garage Ndiaye")\n\nÉcrivez-le, ou tapez *PASSER*.`,
    register_done: `🎉 *Bienvenue sur Kife, {name}!*\n\n✅ Votre compte est *actif*. Vous recevrez les demandes de clients de votre métier.\n\n*Commandes utiles:*\n/dispo — Activer/désactiver disponibilité\n/stats — Voir vos statistiques\n/position — Mettre à jour votre position\n/supprimer — Supprimer mon compte\n/aide — Aide`,
    ask_quartier_other: `Écrivez le nom de votre quartier.`,
    btn_other_quartier: `Autre quartier`,
    ask_location_provider: `📍 Partagez votre position de travail (votre atelier ou votre quartier) pour recevoir les demandes proches de vous.\n\nTapez *IGNORER* pour passer.`,
    location_saved: `✅ Position enregistrée.`,
    location_skipped: `👍 Pas de souci. Vous pourrez l'ajouter plus tard avec /position.`,
    location_failed: `❌ Impossible d'enregistrer la position. Réessayez avec /position.`,
    location_unexpected: `Je n'attendais pas de position pour le moment. Tapez /start pour commencer.`,
    distance_line: `📏 Distance: environ {km} km\n`,
    offer_btn: `💰 Faire une offre`,
    skip_btn: `Ignorer`,
    offer_ask_price: `💰 *Votre prix* en FCFA pour ce travail?\n(Ex: 5000)\n\nTapez ANNULER pour laisser tomber.`,
    offer_bad_price: `Écrivez le prix en chiffres, par exemple *5000*.`,
    offer_ask_eta: `⏱️ Dans combien de temps pouvez-vous arriver?\nTouchez un bouton, ou écrivez un nombre de *minutes*.`,
    offer_bad_eta: `Écrivez un nombre de minutes, par exemple *30*.`,
    offer_sent: `✅ Offre envoyée! Le client choisit. Vous serez prévenu(e) s'il vous retient.`,
    offer_closed: `😔 Cette demande n'est plus ouverte.`,
    offer_cancel: `👍 D'accord, offre annulée.`,
    offer_lost: `Le client a choisi un autre prestataire. Vous recevrez la prochaine demande! 💪`,
    btn_pick: `✅ Choisir`,
    btn_done: `✅ Travail terminé`,
    widened: `🔎 Personne n'a encore répondu. Nous élargissons la recherche à d'autres prestataires.`,
    stale_line: `\n\n📍 Votre position date de plus de 12 h. Tapez /position pour recevoir les demandes proches de vous.`,
    request_error: `❌ Erreur. Réessayez avec /start.`,
    ask_share_phone: `📞 Pour que {name} puisse vous appeler, partagez votre numéro.\nTouchez le bouton ci-dessous, ou tapez PASSER pour continuer sans.`,
    btn_share_phone: `📞 Partager mon numéro`,
    phone_shared: `✅ Choix confirmé. Votre numéro a été envoyé au prestataire.`,
    phone_skipped: `👍 Choix confirmé. Appelez le prestataire au numéro ci-dessus.`,
    phone_to_provider: `📞 Numéro du client: {phone}`,
    cancel_done: `✅ Votre demande est annulée. Tapez /start pour une nouvelle demande.`,
    cancel_none: `Vous n'avez aucune demande en attente.`,
    cancel_notice: `ℹ️ Le client a annulé sa demande.`,
    waiting_note: `⏳ Les prestataires ont été prévenus. Nous vous envoyons leurs offres dès qu'elles arrivent.\nTapez /annuler si vous n'en avez plus besoin.`,
    map_line: `🗺️ Position du client: {url}\n`,
  },
  en: {
    welcome_lang: `👋 *Welcome to Kife!*\n\nChoose your language / Choisissez votre langue:\n\n1️⃣ Français\n2️⃣ English`,
    main_menu: `👋 *Welcome to Kife!*\n\nKife instantly connects clients with the best service providers in Dakar.\n\nWhat would you like to do?\n\n1️⃣ I need a service\n2️⃣ I am a provider\n\nReply with the number of your choice.`,
    pick_category: `🔍 *What service are you looking for?*\n\n{categories}\n\nReply with the number.`,
    ask_address: `📍 *{category}*\n\nWhat is your address in Dakar?\n(Ex: Plateau, Street 10, near the market)`,
    ask_description: `💬 Briefly describe your problem:\n(Ex: "My fridge stopped cooling since yesterday")`,
    searching: `🔍 Searching for the best available provider...`,
    no_provider: `😔 *No provider available at the moment.*\n\nTry again in 1 hour or contact us:\n📞 *+221779911506*\n\nType /start for a new request.`,
    request_sent: `✅ *Request sent!*\n\nWe notified *{count} provider(s)*.\nThey send you their offer (price and arrival time) here, and you choose.\n\n⏱️ If nobody answers within 10 minutes, we widen the search.\n\n📞 Support: +221779911506`,
    timeout: `😔 *No provider available at the moment.*\n\nAll our providers are busy. Try again in 1 hour or contact us:\n📞 *+221779911506*\n\nType /start for a new request.`,
    provider_notify: `🔔 *New Kife Request!*\n\n📋 Service: {category}\n📍 Address: {address}\n{distance_line}💬 Details: {description}\n\nDo you want to make an offer (price and arrival time)?`,
    provider_accepted_notify: `✅ *Good news!*\n\n{name} accepted your request!\n📞 Contact: {phone}\n⭐ Rating: {rating}\n\nThey are on their way. Good luck! 🙏`,
    provider_accepted: `✅ *Request accepted!*\n\n👤 Client: {phone}\n📍 Address: {address}\n{map_line}\nOnce the job is done, type:\n*TERMINE_{id}*`,
    already_taken: `❌ *Sorry, this request has already been accepted by another provider.*\n\nYou will get the next one! 💪`,
    declined: `👍 Request declined. You will get the next one.`,
    job_done: `✅ Great! Job marked as complete. You are available again.`,
    rate_provider: `🌟 *Rate your provider*\n\nHow was your experience with {name}?\n\n1️⃣ ⭐ Very bad\n2️⃣ ⭐⭐ Bad\n3️⃣ ⭐⭐⭐ OK\n4️⃣ ⭐⭐⭐⭐ Good\n5️⃣ ⭐⭐⭐⭐⭐ Excellent`,
    rate_invalid: `Please reply with a number between 1 and 5.`,
    ask_comment: `Would you like to leave a comment? (Type your comment or *SKIP*)`,
    rating_thanks: `⭐ *Thank you for your review!*\n\nYour rating helps the Kife community.\n\nType /start for a new request.`,
    provider_space: `👷 *Kife Provider Area*\n\nAre you already registered on kifesn.com?\n\n1️⃣ Yes, I already have an account\n2️⃣ No, I want to register`,
    ask_phone_link: `📱 Enter the WhatsApp number used when you signed up:\n(Ex: +221771234567)`,
    account_not_found: `❌ No account found with this number.\n\nCheck the number or type /start to register.`,
    account_linked: `✅ *Account linked successfully!*\n\nWelcome {name}! 🎉\n\n{verified}\n\n*Useful commands:*\n/dispo — Toggle availability\n/stats — View your stats\n/aide — Help`,
    verified_yes: `✅ Your account is verified. You will receive client requests!`,
    verified_no: `📸 Your selfie is still missing to activate your account.`,
    register_start: `👷 *Kife Provider Registration*\n\nLet's start — what is your *first name*?`,
    ask_lastname: `Your *last name*?`,
    ask_phone: `Your *WhatsApp number*? (Ex: +221771234567)`,
    ask_job: `Your *profession*?\n\n{categories}\n\nReply with the number.`,
    ask_address_provider: `Which *area* do you work in? Pick from the list below.`,
    ask_password: `Create a *password* for your Kife dashboard.\n(Minimum 6 characters)`,
    password_short: `❌ Password too short. Minimum 6 characters.`,
    already_registered: `❌ This number is already registered on Kife.`,
    register_error: `❌ Registration error. Try again with /start.`,
    register_success: `🎉 *Welcome to Kife, {name}!*\n\n✅ Your account has been created.\n⏳ Waiting for approval.\n\n*Next step:*\nMessage us on WhatsApp to activate your account:\n📞 +221779911506\n\nOnce verified, you will receive client requests!\n\n*Useful commands:*\n/dispo — Toggle availability\n/stats — View your stats\n/aide — Help`,
    not_provider: `❌ You are not registered as a provider. Type /start to begin.`,
    now_available: `✅ You are now *available*. You will receive new requests.`,
    now_unavailable: `⏸️ You are now *unavailable*. You will not receive requests.`,
    stats: `📊 *Your Kife Stats*\n\n👤 {name}\n🔧 {category}\n📍 {city}\n🟢 Available: {available}\n✅ Verified: {verified}\n\n📈 *This month:*\n🔔 Requests received: {requests}\n✅ Accepted: {accepted}\n⭐ Average rating: {rating}\n🗳️ Number of reviews: {total_ratings}`,
    stats_reviews: `\n\n⭐ *Latest reviews:*\n{reviews}`,
    yes_label: `Yes`,
    no_label: `No`,
    help: `ℹ️ *Kife Commands:*\n\n/start — Restart\n/cancel — Cancel my current request\n/dispo — Toggle availability (providers)\n/stats — View your stats (providers)\n/position — Update your location (providers)\n/delete — Delete my account and data\n/aide — Show this help\n\n📞 *Support:* +221779911506`,
    invalid_choice: `Please reply with *1* or *2*.`,
    invalid_category: `Please choose a valid number.`,
    fallback: `👋 Type /start to begin.\n\nNeed help? Contact us:\n📞 +221779911506`,
    checkin: `👋 *Hello {name}!*\n\nAre you still available for jobs this month?\n\nReply *OUI* to stay visible in Kife results.\n\n⏱️ Without a response within 48h, your profile will be temporarily hidden until your next confirmation.`,
    checkin_confirmed: `✅ *Thank you!* You remain visible in Kife results this month. 🙌`,
    btn_location: `📍 Share my location`,
    ask_location: `📍 *{category}*\n\nShare your location so the provider can find you easily.\n\nTap the button below, or type your address.`,
    ask_landmark: `✅ Location received.\n\nAdd a landmark to help the provider (ex: behind the school, near the mosque).`,
    ask_quartier: `📍 *{category}*\n\nWhich *area* are you in?\nPick from the list below.`,
    del_confirm: `⚠️ Delete your Kife account?\n\nYour personal data (name, phone, address, location, messages) will be erased. This cannot be undone.\n\nType DELETE to confirm, or any other message to cancel.`,
    del_done: `✅ Your account and data have been deleted. Thank you for using Kife. You can come back anytime with /start.`,
    del_cancel: `👍 Deletion cancelled. Your account is kept.`,
    del_error: `❌ Could not delete the account right now. Message us on WhatsApp: +221779911506`,
    ask_selfie: `📸 *Last step:* send a *selfie* of yourself (face clearly visible).\n\nCustomers will see your photo before choosing you.`,
    selfie_invalid: `📸 Please send a *photo* (a selfie), not text.`,
    ask_business: `🏷️ Do you have a *business name*? (ex: "Ndiaye Garage")\n\nType it, or type *SKIP*.`,
    register_done: `🎉 *Welcome to Kife, {name}!*\n\n✅ Your account is *active*. You will receive customer requests for your trade.\n\n*Useful commands:*\n/dispo — Toggle availability\n/stats — View your stats\n/position — Update your location\n/delete — Delete my account\n/aide — Help`,
    ask_quartier_other: `Type the name of your area.`,
    btn_other_quartier: `Other area`,
    ask_location_provider: `📍 Share your work location (your workshop or your neighbourhood) to receive requests close to you.\n\nType *SKIP* to continue.`,
    location_saved: `✅ Location saved.`,
    location_skipped: `👍 No problem. You can add it later with /position.`,
    location_failed: `❌ Could not save your location. Try again with /position.`,
    location_unexpected: `I was not expecting a location right now. Type /start to begin.`,
    distance_line: `📏 Distance: about {km} km\n`,
    offer_btn: `💰 Make an offer`,
    skip_btn: `Ignore`,
    offer_ask_price: `💰 *Your price* in FCFA for this job?\n(Ex: 5000)\n\nType CANCEL to drop it.`,
    offer_bad_price: `Write the price in digits, for example *5000*.`,
    offer_ask_eta: `⏱️ How soon can you arrive?\nTap a button, or write a number of *minutes*.`,
    offer_bad_eta: `Write a number of minutes, for example *30*.`,
    offer_sent: `✅ Offer sent! The customer chooses. You will be told if they pick you.`,
    offer_closed: `😔 This request is no longer open.`,
    offer_cancel: `👍 OK, offer cancelled.`,
    offer_lost: `The customer chose another provider. You will get the next request! 💪`,
    btn_pick: `✅ Choose`,
    btn_done: `✅ Job done`,
    widened: `🔎 Nobody has answered yet. We are widening the search to more providers.`,
    stale_line: `\n\n📍 Your location is over 12 h old. Type /position to get requests near you.`,
    request_error: `❌ Error. Try again with /start.`,
    ask_share_phone: `📞 To let {name} call you, share your number.\nTap the button below, or type SKIP to continue without.`,
    btn_share_phone: `📞 Share my number`,
    phone_shared: `✅ Choice confirmed. Your number was sent to the provider.`,
    phone_skipped: `👍 Choice confirmed. Call the provider on the number above.`,
    phone_to_provider: `📞 Customer number: {phone}`,
    cancel_done: `✅ Your request is cancelled. Type /start for a new request.`,
    cancel_none: `You have no pending request.`,
    cancel_notice: `ℹ️ The customer cancelled their request.`,
    waiting_note: `⏳ Providers have been notified. We send you their offers as soon as they arrive.\nType /cancel if you no longer need it.`,
    map_line: `🗺️ Client location: {url}\n`,
  }
};

// Translation helper — replaces {placeholders} with values
function t(lang, key, vars = {}) {
  const l = lang || 'fr';
  let msg = MSG[l][key] || MSG['fr'][key] || key;
  Object.entries(vars).forEach(([k, v]) => {
    msg = msg.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
  });
  return msg;
}

// Categories — bilingual
const CATEGORIES_FR = {
  '1': '🔧 Mécanicien',
  '2': '❄️ Technicien Frigo/Clim',
  '3': '⚡ Électricien',
  '4': '🚿 Plombier',
  '5': '🪡 Couturier/Tailleur',
  '6': '📱 Réparateur Téléphone',
  '7': '🏠 Menuisier',
  '8': '🎨 Peintre',
  '9': '🍽️ Traiteur/Cuisinier',
  '10': '🛵 Livraison',
  '11': '💈 Coiffeur/Barbier',
  '12': '💇‍♀️ Coiffeuse',
  '13': '➕ Autre'
};

const CATEGORIES_EN = {
  '1': '🔧 Mechanic',
  '2': '❄️ Fridge/AC Technician',
  '3': '⚡ Electrician',
  '4': '🚿 Plumber',
  '5': '🪡 Tailor/Seamstress',
  '6': '📱 Phone Repair',
  '7': '🏠 Carpenter',
  '8': '🎨 Painter',
  '9': '🍽️ Caterer/Cook',
  '10': '🛵 Delivery',
  '11': '💈 Barber',
  '12': '💇‍♀️ Hairdresser (women)',
  '13': '➕ Other'
};

// Description prompt per trade (key = category number). Falls back to ask_description.
const DESC_FR = {
  '1': `🔧 Décrivez le problème de votre véhicule:\n• Marque, modèle et année\n• Ce qui se passe (ne démarre pas, bruit, panne...)\n(Ex: "Toyota Corolla 2012, ne démarre plus le matin")`,
  '2': `❄️ Quel appareil et quel problème ?\n• Frigo, congélateur, climatiseur...\n• La marque si vous la connaissez\n• Ce qui se passe\n(Ex: "Frigo Samsung, ne refroidit plus depuis hier")`,
  '3': `⚡ Que faut-il faire ?\n• Panne, installation, prise, compteur...\n• Dans quelle pièce\n(Ex: "Plus de courant dans la cuisine, le disjoncteur saute")`,
  '4': `🚿 Décrivez le besoin:\n• Fuite, WC, robinet, chauffe-eau, canalisation...\n• Est-ce urgent ?\n(Ex: "Fuite sous l'évier de la cuisine")`,
  '5': `🪡 De quoi avez-vous besoin ?\n• Retouche, vêtement sur mesure, réparation...\n• Type de vêtement et quantité\n• Pour quand ?\n(Ex: "Un boubou sur mesure pour la Tabaski, dans 2 semaines")`,
  '6': `📱 Quel téléphone et quel problème ?\n• Marque et modèle\n• Écran cassé, batterie, ne s'allume plus...\n(Ex: "iPhone 11, écran cassé")`,
  '7': `🏠 Que voulez-vous faire ?\n• Porte, fenêtre, meuble sur mesure, réparation...\n• Les dimensions si vous les avez\n(Ex: "Réparer une porte en bois qui ne ferme plus")`,
  '8': `🎨 Décrivez les travaux:\n• Intérieur ou extérieur\n• Nombre de pièces ou surface approximative\n(Ex: "Repeindre un salon et deux chambres")`,
  '9': `🍽️ Parlez-nous de votre événement:\n• Type (mariage, baptême, anniversaire, réunion...)\n• Nombre de personnes\n• Date et lieu\n• Menu ou budget si vous en avez un\n(Ex: "Baptême, 80 personnes, samedi 10 janvier")`,
  '10': `🛵 Que faut-il livrer ?\n• Quoi (colis, repas, courses...)\n• Où le récupérer et où le livrer\n(Ex: "Un colis à récupérer au Plateau et à livrer aux Parcelles")`,
  '11': `💈 Que souhaitez-vous ?\n• Type de coupe, barbe, soins...\n• Pour combien de personnes\n• Chez vous ou en salon ?\n(Ex: "Coupe et barbe, à domicile, ce soir")`,
  '12': `💇‍♀️ Que souhaitez-vous ?\n• Tresses, coiffure, brushing, soins...\n• Le style que vous voulez\n• Chez vous ou en salon ?\n(Ex: "Tresses collées, à domicile, samedi")`
};
const DESC_EN = {
  '1': `🔧 Describe your vehicle's problem:\n• Make, model and year\n• What is happening (won't start, noise, breakdown...)\n(Ex: "2012 Toyota Corolla, won't start in the morning")`,
  '2': `❄️ Which appliance and what problem?\n• Fridge, freezer, air conditioner...\n• The brand if you know it\n• What is happening\n(Ex: "Samsung fridge, stopped cooling yesterday")`,
  '3': `⚡ What needs to be done?\n• Outage, installation, socket, meter...\n• In which room\n(Ex: "No power in the kitchen, the breaker keeps tripping")`,
  '4': `🚿 Describe what you need:\n• Leak, toilet, tap, water heater, pipe...\n• Is it urgent?\n(Ex: "Leak under the kitchen sink")`,
  '5': `🪡 What do you need?\n• Alteration, made-to-measure clothing, repair...\n• Type of garment and how many\n• By when?\n(Ex: "A made-to-measure boubou for Tabaski, in 2 weeks")`,
  '6': `📱 Which phone and what problem?\n• Brand and model\n• Broken screen, battery, won't turn on...\n(Ex: "iPhone 11, broken screen")`,
  '7': `🏠 What would you like done?\n• Door, window, custom furniture, repair...\n• Dimensions if you have them\n(Ex: "Fix a wooden door that no longer closes")`,
  '8': `🎨 Describe the work:\n• Indoor or outdoor\n• Number of rooms or approximate surface\n(Ex: "Repaint a living room and two bedrooms")`,
  '9': `🍽️ Tell us about your event:\n• Type (wedding, baptism, birthday, meeting...)\n• Number of guests\n• Date and place\n• Menu or budget if you have one\n(Ex: "Baptism, 80 guests, Saturday January 10")`,
  '10': `🛵 What needs to be delivered?\n• What (parcel, meal, groceries...)\n• Where to pick it up and where to drop it off\n(Ex: "A parcel to pick up at Plateau and deliver to Parcelles")`,
  '11': `💈 What would you like?\n• Type of cut, beard, grooming...\n• For how many people\n• At your place or in a salon?\n(Ex: "Haircut and beard, at home, tonight")`,
  '12': `💇‍♀️ What would you like?\n• Braids, hairstyle, blow-dry, treatment...\n• The style you want\n• At your place or in a salon?\n(Ex: "Feed-in braids, at home, Saturday")`
};
function descPrompt(category, lang) {
  const num = Object.keys(CATEGORIES_FR).find(k => CATEGORIES_FR[k] === category);
  const table = lang === 'en' ? DESC_EN : DESC_FR;
  return (num && table[num]) || t(lang, 'ask_description');
}

// Keep CATEGORIES as French for backward compatibility with DB values
const CATEGORIES = CATEGORIES_FR;

function categoryMenu(lang = 'fr') {
  const cats = lang === 'en' ? CATEGORIES_EN : CATEGORIES_FR;
  return Object.entries(cats).map(([k, v]) => `${k}. ${v}`).join('\n');
}

function getCategoryName(num, lang = 'fr') {
  const cats = lang === 'en' ? CATEGORIES_EN : CATEGORIES_FR;
  return cats[num] || CATEGORIES_FR[num];
}

// ─────────────────────────────────────────
// LOCATION HELPERS
// Channel-specific parts live here, so the WhatsApp migration only has to
// replace askForLocation() and getIncomingLocation(). Everything else
// (storage, distance, maps link) is channel-independent.
// ─────────────────────────────────────────

// Telegram: native "share location" button.
// WhatsApp: send an interactive location_request_message, or a text asking the user to tap + then Location.
const QUARTIERS = [
  'Plateau', 'Médina', 'Gueule Tapée', 'Fass', 'Colobane', 'Fann',
  'Point E', 'Amitié', 'Mermoz', 'Sacré-Cœur', 'Liberté', 'Sicap Baobab',
  'Dieuppeul', 'Derklé', 'HLM', 'Grand Dakar', 'Grand Yoff', 'Parcelles Assainies',
  'Patte d\'Oie', 'Ouakam', 'Ngor', 'Almadies', 'Yoff', 'Cambérène',
  'Hann', 'Bel-Air', 'Castors', 'Biscuiterie', 'Bopp', 'Ouest Foire',
  'Pikine', 'Thiaroye', 'Guédiawaye', 'Keur Massar', 'Rufisque', 'Diamniadio'
];

function quartierKeyboard(lang) {
  const rows = [];
  for (let i = 0; i < QUARTIERS.length; i += 3) rows.push(QUARTIERS.slice(i, i + 3).map(q => ({ text: q })));
  rows.push([{ text: t(lang, 'btn_other_quartier') }]);
  return { reply_markup: { keyboard: rows, resize_keyboard: true, one_time_keyboard: true }, parse_mode: 'Markdown' };
}

// Combine the chosen quartier with what the customer typed (landmark / address)
function fullAddress(data, text) {
  return data && data.quartier ? `${data.quartier}, ${text}` : text;
}

function askForLocation(chatId, text, lang) {
  return bot.sendMessage(chatId, text, {
    parse_mode: 'Markdown',
    reply_markup: {
      keyboard: [[{ text: t(lang, 'btn_location'), request_location: true }]],
      resize_keyboard: true,
      one_time_keyboard: true
    }
  });
}

// Telegram: msg.location.{latitude, longitude}.
// WhatsApp: message.location.{latitude, longitude}.
function getIncomingLocation(msg) {
  if (msg.location && typeof msg.location.latitude === 'number') {
    return { lat: msg.location.latitude, lng: msg.location.longitude };
  }
  return null;
}

const REMOVE_KEYBOARD = { parse_mode: 'Markdown', reply_markup: { remove_keyboard: true } };

// Plain link: opens the same way from Telegram and WhatsApp
function mapsLink(lat, lng) {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

// Straight-line distance in km (haversine)
function distanceKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ─────────────────────────────────────────
// SESSION MANAGEMENT (In-Memory)
// ─────────────────────────────────────────

const requestTimeouts = {};
const memorySessions = {};

async function getSession(chatId) {
  return memorySessions[String(chatId)] || { state: 'idle', data: {}, lang: 'fr' };
}

async function setSession(chatId, state, sessionData = {}, lang = null) {
  const existing = memorySessions[String(chatId)] || { lang: 'fr' };
  const finalLang = lang || existing.lang || 'fr';
  memorySessions[String(chatId)] = { state, data: sessionData, lang: finalLang };
  console.log(`[SESSION] chatId:${chatId} state:${state} lang:${finalLang}`);
}

async function clearSession(chatId) {
  delete memorySessions[String(chatId)];
}

function setRequestTimeout(chatId, requestId, lang) {
  if (requestTimeouts[chatId]) clearTimeout(requestTimeouts[chatId]);
  requestTimeouts[chatId] = setTimeout(async () => {
    const { data: request } = await supabase.from('requests').select('status').eq('id', requestId).single();
    if (request && request.status === 'pending') {
      await supabase.from('requests').update({ status: 'expired' }).eq('id', requestId);
      bot.sendMessage(chatId, t(lang, 'timeout'), { parse_mode: 'Markdown' });
      clearSession(chatId);
    }
    delete requestTimeouts[chatId];
  }, 5 * 60 * 1000);
}

// ─────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────

const FRESH_MS = 12 * 60 * 60 * 1000; // a shared position counts for 12 h
const waitNoted = new Set();
const parseTs = (x) => new Date(/Z|[+-]\d\d(:?\d\d)?$/.test(String(x)) ? x : x + 'Z').getTime();
const isFresh = (p) => p.lat != null && p.location_updated_at && (Date.now() - parseTs(p.location_updated_at)) < FRESH_MS;
const cleanMd = (v) => String(v || '').replace(/[*_`\[\]]/g, '');

// Stage 1 = within 5 km (or same quartier if no usable position). Stage 2 = within 10 km, plus everyone without a usable position.
async function findProviders(category, req, stage) {
  const { data, error } = await supabase
    .from('providers').select('*')
    .eq('category', category).eq('is_available', true).eq('is_verified', true);
  if (error) console.error('Error finding providers:', error);
  const radius = stage === 1 ? 5 : 10;
  const out = [];
  for (const p of data || []) {
    if (!p.telegram_chat_id) continue;
    let km = null, ok = false;
    if (req.lat != null && isFresh(p)) {
      km = distanceKm(req.lat, req.lng, p.lat, p.lng);
      ok = km <= radius;
    } else if (stage === 1) {
      ok = !!(req.address && p.address && req.address.toLowerCase().includes(String(p.address).toLowerCase()));
    } else {
      ok = true;
    }
    if (ok) out.push({ ...p, km });
  }
  out.sort((a, b) => (a.km == null) - (b.km == null) || (a.km || 0) - (b.km || 0) || (b.total_ratings || 0) - (a.total_ratings || 0));
  return out;
}

async function saveRequest(userPhone, category, description, address, lat = null, lng = null) {
  const { data, error } = await supabase
    .from('requests')
    .insert([{ user_phone: userPhone, category, description, address, lat, lng, status: 'pending' }])
    .select().single();
  if (error) console.error('Error saving request:', error);
  return data;
}

async function notifyProviders(providers, request, userLang) {
  for (const provider of providers) {
    if (!provider.telegram_chat_id) continue;
    const provLang = 'fr'; // providers always get French for now
    let distanceLine = '';
    if (provider.km != null) {
      distanceLine = t(provLang, 'distance_line', { km: provider.km < 10 ? provider.km.toFixed(1) : Math.round(provider.km) });
    }
    let text = t(provLang, 'provider_notify', {
      category: request.category,
      address: request.address || (userLang === 'en' ? 'Not specified' : 'Non précisé'),
      description: request.description || (userLang === 'en' ? 'No details' : 'Aucun détail'),
      distance_line: distanceLine,
      id: request.id
    });
    if (!isFresh(provider)) text += t(provLang, 'stale_line');
    const kb = { inline_keyboard: [[
      { text: t(provLang, 'offer_btn'), callback_data: 'offer:' + request.id },
      { text: t(provLang, 'skip_btn'), callback_data: 'skip:' + request.id }
    ]] };
    try {
      await bot.sendMessage(provider.telegram_chat_id, text, { parse_mode: 'Markdown', reply_markup: kb });
    } catch (e) {
      try { await bot.sendMessage(provider.telegram_chat_id, text.replace(/[*_`]/g, ''), { reply_markup: kb }); }
      catch (e2) { console.error('Notify provider error:', e2.message); }
    }
  }
}

async function updateProviderAvailability(phone, isAvailable) {
  await supabase.from('providers').update({ is_available: isAvailable, last_active: new Date() }).eq('phone', phone);
}

async function getProviderByTelegramId(chatId) {
  const { data } = await supabase.from('providers').select('*').eq('telegram_chat_id', String(chatId)).single();
  return data;
}

async function saveRating(requestId, providerId, userPhone, score, comment) {
  await supabase.from('ratings').insert([{ request_id: requestId, provider_id: providerId, user_phone: userPhone, score, comment }]);
  const { data: ratings } = await supabase.from('ratings').select('score').eq('provider_id', providerId);
  if (ratings && ratings.length > 0) {
    const avg = ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length;
    await supabase.from('providers').update({ rating: avg.toFixed(1), total_ratings: ratings.length }).eq('id', providerId);
  }
}

// ─────────────────────────────────────────
// MONTHLY CHECK-IN
// ─────────────────────────────────────────

async function sendMonthlyCheckIns() {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const { data: providers, error } = await supabase
    .from('providers').select('*').eq('is_verified', true)
    .or(`last_checkin.is.null,last_checkin.lt.${thirtyDaysAgo.toISOString()}`);
  if (error || !providers) return;
  for (const provider of providers) {
    if (!provider.telegram_chat_id) continue;
    try {
      await bot.sendMessage(provider.telegram_chat_id,
        t('fr', 'checkin', { name: provider.first_name }),
        { parse_mode: 'Markdown' }
      );
      await supabase.from('providers').update({ checkin_sent_at: new Date() }).eq('id', provider.id);
    } catch (e) {
      console.error(`Check-in failed for provider ${provider.id}:`, e.message);
    }
  }
  console.log(`📋 Monthly check-in sent to ${providers.length} provider(s).`);
}

async function hideUnresponsiveProviders() {
  const fortyEightHoursAgo = new Date();
  fortyEightHoursAgo.setHours(fortyEightHoursAgo.getHours() - 48);
  const { data: providers, error } = await supabase
    .from('providers').select('id, first_name, checkin_sent_at, last_checkin')
    .not('checkin_sent_at', 'is', null)
    .lt('checkin_sent_at', fortyEightHoursAgo.toISOString());
  if (error || !providers) return;
  for (const provider of providers) {
    const confirmedAfterCheckin = provider.last_checkin &&
      new Date(provider.last_checkin) > new Date(provider.checkin_sent_at);
    if (!confirmedAfterCheckin) {
      await supabase.from('providers').update({ is_available: false }).eq('id', provider.id);
      console.log(`⏸️ Provider ${provider.first_name} auto-hidden — no check-in response.`);
    }
  }
}

setInterval(sendMonthlyCheckIns, 24 * 60 * 60 * 1000);
setInterval(hideUnresponsiveProviders, 60 * 60 * 1000);
setTimeout(sendMonthlyCheckIns, 60 * 1000);
setTimeout(hideUnresponsiveProviders, 90 * 1000);

// ─────────────────────────────────────────
// BOT COMMANDS
// ─────────────────────────────────────────

bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;
  await clearSession(chatId);
  await setSession(chatId, 'pick_lang', {});
  await bot.sendMessage(chatId, t('fr', 'welcome_lang'), { parse_mode: 'Markdown' });
});

bot.onText(/\/dispo/, async (msg) => {
  const chatId = msg.chat.id;
  const session = await getSession(chatId);
  const lang = session.lang || 'fr';
  const provider = await getProviderByTelegramId(chatId);
  if (!provider) return bot.sendMessage(chatId, t(lang, 'not_provider'));
  const newStatus = !provider.is_available;
  await updateProviderAvailability(provider.phone, newStatus);
  bot.sendMessage(chatId, t(lang, newStatus ? 'now_available' : 'now_unavailable'), { parse_mode: 'Markdown' });
});

bot.onText(/\/stats/, async (msg) => {
  const chatId = msg.chat.id;
  const session = await getSession(chatId);
  const lang = session.lang || 'fr';
  const provider = await getProviderByTelegramId(chatId);
  if (!provider) return bot.sendMessage(chatId, t(lang, 'not_provider'));

  const { data: ratings } = await supabase
    .from('ratings').select('score, comment').eq('provider_id', provider.id)
    .order('created_at', { ascending: false }).limit(5);

  let statsMsg = t(lang, 'stats', {
    name: `${provider.first_name} ${provider.last_name}`,
    category: provider.category,
    city: provider.city,
    available: provider.is_available ? (lang === 'en' ? 'Yes' : 'Oui') : (lang === 'en' ? 'No' : 'Non'),
    verified: provider.is_verified ? (lang === 'en' ? 'Yes' : 'Oui') : (lang === 'en' ? 'No' : 'Non'),
    requests: provider.total_requests || 0,
    accepted: provider.total_accepted || 0,
    rating: provider.rating || (lang === 'en' ? 'Not yet rated' : 'Pas encore noté'),
    total_ratings: provider.total_ratings || 0
  });

  if (ratings && ratings.length > 0) {
    const reviewLines = ratings.map(r => `${'⭐'.repeat(r.score)} ${r.comment || (lang === 'en' ? 'No comment' : 'Pas de commentaire')}`).join('\n');
    statsMsg += t(lang, 'stats_reviews', { reviews: reviewLines });
  }

  bot.sendMessage(chatId, statsMsg, { parse_mode: 'Markdown' });
});

bot.onText(/\/position/, async (msg) => {
  const chatId = msg.chat.id;
  const session = await getSession(chatId);
  const lang = session.lang || 'fr';
  const provider = await getProviderByTelegramId(chatId);
  if (!provider) return bot.sendMessage(chatId, t(lang, 'not_provider'));
  await setSession(chatId, 'provider_location', {}, lang);
  await askForLocation(chatId, t(lang, 'ask_location_provider'), lang);
});

async function deleteAccount(chatId) {
  const id = String(chatId);
  const provider = await getProviderByTelegramId(chatId);
  if (provider) {
    const { error } = await supabase.from('providers').delete().eq('id', provider.id);
    if (error) {
      // Linked to past requests/ratings: keep the history but erase the person.
      if (error.code !== '23503') { console.error('Delete provider error:', error); return false; }
      const { error: e2 } = await supabase.from('providers').update({
        first_name: 'Compte', last_name: 'supprimé', phone: `deleted-${provider.id}`,
        password: require('crypto').randomBytes(12).toString('hex'),
        address: null, lat: null, lng: null, telegram_chat_id: null, profile_photo: null,
        is_available: false, is_verified: false
      }).eq('id', provider.id);
      if (e2) { console.error('Anonymize provider error:', e2); return false; }
    }
  }
  // Customer side: cancel open requests, then erase personal details (reviews stay, anonymous).
  await supabase.from('requests').update({ status: 'cancelled', cancelled_at: new Date().toISOString(), cancel_reason: 'account_deleted' }).eq('user_phone', id).eq('status', 'pending');
  await supabase.from('requests').update({ user_phone: 'deleted', address: null, description: null, lat: null, lng: null, customer_phone: null }).eq('user_phone', id);
  await supabase.from('ratings').update({ user_phone: 'deleted' }).eq('user_phone', id);
  await supabase.from('disputes').update({ user_phone: 'deleted' }).eq('user_phone', id);
  return true;
}

bot.onText(/^\/(supprimer|delete)\b/i, async (msg) => {
  const chatId = msg.chat.id;
  const session = await getSession(chatId);
  const lang = (/^\/delete/i.test(msg.text) ? 'en' : (session.lang || 'fr'));
  await setSession(chatId, 'confirm_delete', {}, lang);
  bot.sendMessage(chatId, t(lang, 'del_confirm'));
});

bot.onText(/\/aide/, async (msg) => {
  const session = await getSession(msg.chat.id);
  bot.sendMessage(msg.chat.id, t(session.lang || 'fr', 'help'), { parse_mode: 'Markdown' });
});

// ─────────────────────────────────────────
// MAIN MESSAGE HANDLER
// ─────────────────────────────────────────

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text?.trim();
  const location = getIncomingLocation(msg);
  if (msg.photo) {
    const ps = await getSession(chatId);
    if (ps.state === 'provider_photo') return handleProviderPhoto(chatId, msg, ps.lang || 'fr');
    return;
  }
  if (msg.contact) {
    const cs = await getSession(chatId);
    if (cs.state === 'share_phone' && msg.from && msg.contact.user_id === msg.from.id) {
      const raw = String(msg.contact.phone_number);
      const phone = raw.startsWith('+') ? raw : '+' + raw;
      await confirmPick(chatId, cs.data.offerId, cs.lang || 'fr', cs.data.username, phone);
    }
    return;
  }
  if ((!text && !location) || (text && text.startsWith('/'))) return;

  const session = await getSession(chatId);
  const lang = session.lang || 'fr';

  console.log(`[DEBUG] chatId:${chatId} state:${session.state} lang:${lang} text:${text || '(location)'}`);

  // ── Location pins ──
  if (location) {
    await handleLocation(chatId, location, session, lang);
    return;
  }

  if (text.toUpperCase() === 'OUI' && session.state !== 'waiting') {
    const provider = await getProviderByTelegramId(chatId);
    if (provider) {
      await supabase.from('providers').update({ last_checkin: new Date(), is_available: true }).eq('id', provider.id);
      return bot.sendMessage(chatId, t(lang, 'checkin_confirmed'), { parse_mode: 'Markdown' });
    }
  }

  // ── Job completion (typed) ──
  if (text.startsWith('TERMINE_')) {
    return completeJob(chatId, text.split('_')[1], lang);
  }

  // ── STATE MACHINE ──
  switch (session.state) {

    // Language picker
    case 'pick_lang':
    case 'idle':
      if (text === '1') {
        await setSession(chatId, 'main_menu', {}, 'fr');
        bot.sendMessage(chatId, t('fr', 'main_menu'), { parse_mode: 'Markdown' });
      } else if (text === '2') {
        await setSession(chatId, 'main_menu', {}, 'en');
        bot.sendMessage(chatId, t('en', 'main_menu'), { parse_mode: 'Markdown' });
      } else {
        bot.sendMessage(chatId, t('fr', 'welcome_lang'), { parse_mode: 'Markdown' });
      }
      break;

    case 'main_menu':
      if (text === '1') {
        await setSession(chatId, 'select_category', {}, lang);
        bot.sendMessage(chatId, t(lang, 'pick_category', { categories: categoryMenu(lang) }), { parse_mode: 'Markdown' });
      } else if (text === '2') {
        await setSession(chatId, 'provider_new_or_existing', {}, lang);
        bot.sendMessage(chatId, t(lang, 'provider_space'), { parse_mode: 'Markdown' });
      } else {
        bot.sendMessage(chatId, t(lang, 'invalid_choice'), { parse_mode: 'Markdown' });
      }
      break;

    case 'select_category':
      if (CATEGORIES_FR[text]) {
        const categoryFR = CATEGORIES_FR[text]; // always store French in DB
        const categoryDisplay = getCategoryName(text, lang); // show in user's language
        await setSession(chatId, 'get_quartier', { category: categoryFR, categoryDisplay }, lang);
        await bot.sendMessage(chatId, t(lang, 'ask_quartier', { category: categoryDisplay }), quartierKeyboard(lang));
      } else {
        bot.sendMessage(chatId, t(lang, 'invalid_category'));
      }
      break;

    case 'get_quartier':
      if (text === t(lang, 'btn_other_quartier')) {
        await setSession(chatId, 'get_quartier_other', session.data, lang);
        bot.sendMessage(chatId, t(lang, 'ask_quartier_other'), REMOVE_KEYBOARD);
      } else if (QUARTIERS.includes(text)) {
        await setSession(chatId, 'get_location', { ...session.data, quartier: text }, lang);
        await askForLocation(chatId, t(lang, 'ask_location', { category: session.data.categoryDisplay || session.data.category }), lang);
      } else {
        bot.sendMessage(chatId, t(lang, 'ask_quartier', { category: session.data.categoryDisplay || session.data.category }), quartierKeyboard(lang));
      }
      break;

    case 'get_quartier_other':
      await setSession(chatId, 'get_location', { ...session.data, quartier: text.slice(0, 60) }, lang);
      await askForLocation(chatId, t(lang, 'ask_location', { category: session.data.categoryDisplay || session.data.category }), lang);
      break;

    case 'get_location':
      // User typed an address instead of sharing a pin
      await setSession(chatId, 'get_description', { ...session.data, address: fullAddress(session.data, text) }, lang);
      bot.sendMessage(chatId, descPrompt(session.data.category, lang), REMOVE_KEYBOARD);
      break;

    case 'get_address':
      await setSession(chatId, 'get_description', { ...session.data, address: fullAddress(session.data, text) }, lang);
      bot.sendMessage(chatId, descPrompt(session.data.category, lang));
      break;

    case 'get_description':
      await setSession(chatId, 'waiting', { ...session.data, description: text }, lang);
      await bot.sendMessage(chatId, t(lang, 'searching'));

      const request = await saveRequest(String(chatId), session.data.category, text, session.data.address, session.data.lat, session.data.lng);
      if (!request) {
        await clearSession(chatId);
        bot.sendMessage(chatId, t(lang, 'request_error'));
        break;
      }
      await setSession(chatId, 'waiting', { ...session.data, description: text, requestId: request.id }, lang);
      let found = await findProviders(session.data.category, request, 1);
      if (found.length === 0) {
        found = await findProviders(session.data.category, request, 2);
        await supabase.from('requests').update({ search_stage: 2 }).eq('id', request.id);
      }
      if (found.length === 0) {
        await supabase.from('requests').update({ status: 'expired', lat: null, lng: null }).eq('id', request.id);
        await clearSession(chatId);
        bot.sendMessage(chatId, t(lang, 'no_provider'), { parse_mode: 'Markdown' });
      } else {
        for (const p of found) {
          await supabase.from('providers').update({ total_requests: (p.total_requests || 0) + 1 }).eq('id', p.id);
        }
        await notifyProviders(found, request, lang);
        bot.sendMessage(chatId, t(lang, 'request_sent', { count: found.length }), { parse_mode: 'Markdown' });
      }
      break;

    case 'rating':
      const score = parseInt(text);
      if (score >= 1 && score <= 5) {
        await setSession(chatId, 'rating_comment', { ...session.data, score }, lang);
        bot.sendMessage(chatId, t(lang, 'ask_comment'), { parse_mode: 'Markdown' });
      } else {
        bot.sendMessage(chatId, t(lang, 'rate_invalid'));
      }
      break;

    case 'rating_comment':
      const skipWord = lang === 'en' ? 'SKIP' : 'IGNORER';
      const comment = (text.toUpperCase() === 'SKIP' || text.toUpperCase() === 'IGNORER') ? null : text;
      await saveRating(session.data.requestId, session.data.providerId, String(chatId), session.data.score, comment);
      await clearSession(chatId);
      bot.sendMessage(chatId, t(lang, 'rating_thanks'), { parse_mode: 'Markdown' });
      break;

    case 'provider_new_or_existing':
      if (text === '1') {
        await setSession(chatId, 'provider_link', {}, lang);
        bot.sendMessage(chatId, t(lang, 'ask_phone_link'), { parse_mode: 'Markdown' });
      } else if (text === '2') {
        await setSession(chatId, 'provider_register', { step: 'first_name' }, lang);
        bot.sendMessage(chatId, t(lang, 'register_start'), { parse_mode: 'Markdown' });
      } else {
        bot.sendMessage(chatId, t(lang, 'invalid_choice'), { parse_mode: 'Markdown' });
      }
      break;

    case 'provider_link':
      const { data: existingProvider } = await supabase.from('providers').select('*').eq('phone', text).single();
      if (!existingProvider) {
        bot.sendMessage(chatId, t(lang, 'account_not_found'), { parse_mode: 'Markdown' });
        await clearSession(chatId);
      } else {
        await supabase.from('providers').update({ telegram_chat_id: String(chatId) }).eq('phone', text);
        const needsPhoto = !existingProvider.profile_photo;
        const needsLocation = existingProvider.lat == null;
        if (needsPhoto) await setSession(chatId, 'provider_photo', {}, lang);
        else if (needsLocation) await setSession(chatId, 'provider_location', {}, lang);
        else await clearSession(chatId);
        await bot.sendMessage(chatId,
          t(lang, 'account_linked', {
            name: `${existingProvider.first_name} ${existingProvider.last_name}`,
            verified: t(lang, existingProvider.is_verified && !needsPhoto ? 'verified_yes' : 'verified_no')
          }),
          { parse_mode: 'Markdown' }
        );
        if (needsPhoto) await bot.sendMessage(chatId, t(lang, 'ask_selfie'), REMOVE_KEYBOARD);
        else if (needsLocation) await askForLocation(chatId, t(lang, 'ask_location_provider'), lang);
      }
      break;

    case 'provider_location':
      if (['SKIP', 'IGNORER'].includes(text.toUpperCase())) {
        await setSession(chatId, 'idle', {}, lang);
        bot.sendMessage(chatId, t(lang, 'location_skipped'), REMOVE_KEYBOARD);
      } else {
        await askForLocation(chatId, t(lang, 'ask_location_provider'), lang);
      }
      break;

    case 'provider_photo':
      bot.sendMessage(chatId, t(lang, 'selfie_invalid'), { parse_mode: 'Markdown' });
      break;

    case 'provider_business':
      if (!['SKIP', 'PASSER'].includes(text.toUpperCase())) {
        const { error: bErr } = await supabase.from('providers').update({ business_name: text.slice(0, 60) }).eq('telegram_chat_id', String(chatId));
        if (bErr) console.error('Business name error:', JSON.stringify(bErr));
      }
      await finishProviderOnboarding(chatId, lang);
      break;

    case 'confirm_delete':
      if (['SUPPRIMER', 'DELETE'].includes(text.toUpperCase())) {
        const ok = await deleteAccount(chatId);
        if (ok) { await clearSession(chatId); await bot.sendMessage(chatId, t(lang, 'del_done')); }
        else { await clearSession(chatId); await bot.sendMessage(chatId, t(lang, 'del_error')); }
      } else {
        await clearSession(chatId);
        await bot.sendMessage(chatId, t(lang, 'del_cancel'));
      }
      break;

    case 'offer_price': {
      if (['ANNULER', 'CANCEL'].includes(text.toUpperCase())) {
        await clearSession(chatId);
        return bot.sendMessage(chatId, t(lang, 'offer_cancel'));
      }
      const price = parseInt(text.replace(/[^\d]/g, ''), 10);
      if (!price || price < 100 || price > 10000000) {
        return bot.sendMessage(chatId, t(lang, 'offer_bad_price'), { parse_mode: 'Markdown' });
      }
      await setSession(chatId, 'offer_eta', { ...session.data, price }, lang);
      return bot.sendMessage(chatId, t(lang, 'offer_ask_eta'), {
        parse_mode: 'Markdown',
        reply_markup: { inline_keyboard: [[
          { text: '15 min', callback_data: 'eta:15' }, { text: '30 min', callback_data: 'eta:30' },
          { text: '1 h', callback_data: 'eta:60' }, { text: '2 h', callback_data: 'eta:120' }
        ]] }
      });
    }

    case 'offer_eta': {
      if (['ANNULER', 'CANCEL'].includes(text.toUpperCase())) {
        await clearSession(chatId);
        return bot.sendMessage(chatId, t(lang, 'offer_cancel'));
      }
      const m = text.toLowerCase().match(/(\d+)\s*(h|heure|heures|hour|hours)?/);
      const eta = m ? parseInt(m[1], 10) * (m[2] ? 60 : 1) : 0;
      if (!eta || eta > 1440) {
        return bot.sendMessage(chatId, t(lang, 'offer_bad_eta'), { parse_mode: 'Markdown' });
      }
      return submitOffer(chatId, { ...session.data, eta }, lang);
    }

    case 'share_phone':
      await confirmPick(chatId, session.data.offerId, lang, session.data.username, null);
      break;

    case 'provider_register':
      await handleProviderRegistration(chatId, text, session, lang);
      break;

    default:
      bot.sendMessage(chatId, t(lang, 'fallback'), { parse_mode: 'Markdown' });
  }
});

// ─────────────────────────────────────────
// OFFERS: provider proposes price + arrival, customer chooses
// ─────────────────────────────────────────

const fmtPrice = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

function offerCaption(lang, p, o, km) {
  const en = lang === 'en';
  const name = cleanMd(`${p.first_name} ${p.last_name}`);
  const biz = p.business_name ? `\n🏷️ ${cleanMd(p.business_name)}` : '';
  const n = p.total_ratings || 0;
  const rate = n > 0
    ? `⭐ ${Number(p.rating).toFixed(1)} (${n} ${en ? (n > 1 ? 'reviews' : 'review') : 'avis'})`
    : (en ? '🆕 New provider' : '🆕 Nouveau prestataire');
  const dist = km != null ? `\n📏 ${en ? 'About' : 'À environ'} ${km < 10 ? km.toFixed(1) : Math.round(km)} km` : '';
  const since = p.created_at
    ? `\n🗓️ ${en ? 'Member since ' : 'Membre depuis '}${new Date(parseTs(p.created_at)).toLocaleDateString(en ? 'en-US' : 'fr-FR', { month: 'short', year: 'numeric' })}`
    : '';
  return `🔔 *${en ? 'New offer' : 'Nouvelle offre'}*\n\n💼 *${name}*${biz}\n${rate}${dist}${since}\n💰 *${fmtPrice(o.price)} FCFA*\n⏱️ ${en ? 'Arrives in ~' : 'Arrive dans ~'}${o.eta_min} min`;
}

async function startOffer(chatId, requestId, lang) {
  const provider = await getProviderByTelegramId(chatId);
  if (!provider || !provider.is_verified) return;
  const { data: req } = await supabase.from('requests').select('status').eq('id', requestId).maybeSingle();
  if (!req || req.status !== 'pending') return bot.sendMessage(chatId, t(lang, 'offer_closed'));
  await setSession(chatId, 'offer_price', { requestId }, lang);
  return bot.sendMessage(chatId, t(lang, 'offer_ask_price'), { parse_mode: 'Markdown' });
}

async function submitOffer(chatId, d, lang) {
  const provider = await getProviderByTelegramId(chatId);
  const { data: req } = await supabase.from('requests').select('*').eq('id', d.requestId).maybeSingle();
  if (!provider || !req || req.status !== 'pending') {
    await clearSession(chatId);
    return bot.sendMessage(chatId, t(lang, 'offer_closed'));
  }
  const { data: offer, error } = await supabase.from('offers')
    .upsert([{ request_id: req.id, provider_id: provider.id, price: d.price, eta_min: d.eta, status: 'sent' }], { onConflict: 'request_id,provider_id' })
    .select().maybeSingle();
  if (error || !offer) {
    console.error('Save offer error:', JSON.stringify(error));
    await clearSession(chatId);
    return bot.sendMessage(chatId, t(lang, 'request_error'));
  }
  await clearSession(chatId);
  await bot.sendMessage(chatId, t(lang, 'offer_sent'));

  const custLang = (await getSession(req.user_phone)).lang || 'fr';
  const km = (req.lat != null && isFresh(provider)) ? distanceKm(req.lat, req.lng, provider.lat, provider.lng) : null;
  const caption = offerCaption(custLang, provider, offer, km);
  const kb = { inline_keyboard: [[{ text: t(custLang, 'btn_pick'), callback_data: 'pick:' + offer.id }]] };
  try {
    if (provider.profile_photo) await bot.sendPhoto(req.user_phone, provider.profile_photo, { caption, parse_mode: 'Markdown', reply_markup: kb });
    else await bot.sendMessage(req.user_phone, caption, { parse_mode: 'Markdown', reply_markup: kb });
  } catch (e) {
    console.error('Send offer card error:', e.message);
    try { await bot.sendMessage(req.user_phone, caption.replace(/[*_`]/g, ''), { reply_markup: kb }); } catch (e2) { console.error(e2.message); }
  }
}

async function pickOffer(chatId, offerId, lang, from) {
  const { data: offer } = await supabase.from('offers').select('*').eq('id', offerId).maybeSingle();
  if (!offer) return;
  const { data: req } = await supabase.from('requests').select('status,user_phone').eq('id', offer.request_id).maybeSingle();
  if (!req || String(req.user_phone) !== String(chatId)) return;
  if (req.status !== 'pending') return bot.sendMessage(chatId, t(lang, 'offer_closed'));
  const { data: prov } = await supabase.from('providers').select('first_name').eq('id', offer.provider_id).maybeSingle();
  await setSession(chatId, 'share_phone', { offerId, username: from && from.username ? from.username : null }, lang);
  await bot.sendMessage(chatId,
    t(lang, 'ask_share_phone', { name: cleanMd(prov ? prov.first_name : '') }),
    { reply_markup: { keyboard: [[{ text: t(lang, 'btn_share_phone'), request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } }
  );
}

async function confirmPick(chatId, offerId, lang, username, phone) {
  await clearSession(chatId);
  const { data: offer } = await supabase.from('offers').select('*').eq('id', offerId).maybeSingle();
  if (!offer) return;
  const { data: req } = await supabase.from('requests').select('*').eq('id', offer.request_id).maybeSingle();
  if (!req || String(req.user_phone) !== String(chatId)) return;
  const { data: upd } = await supabase.from('requests')
    .update({ provider_id: offer.provider_id, status: 'accepted', accepted_at: new Date().toISOString(), customer_phone: phone || null })
    .eq('id', req.id).eq('status', 'pending').select();
  if (!upd || !upd[0]) return bot.sendMessage(chatId, t(lang, 'offer_closed'), REMOVE_KEYBOARD);

  await supabase.from('offers').update({ status: 'chosen' }).eq('id', offer.id);
  const { data: others } = await supabase.from('offers').select('provider_id').eq('request_id', req.id).neq('id', offer.id);
  await supabase.from('offers').update({ status: 'lost' }).eq('request_id', req.id).neq('id', offer.id);
  if (others && others.length) {
    const { data: ps } = await supabase.from('providers').select('telegram_chat_id').in('id', others.map(o => o.provider_id));
    for (const p of ps || []) {
      if (p.telegram_chat_id) bot.sendMessage(p.telegram_chat_id, t('fr', 'offer_lost')).catch(() => {});
    }
  }

  const { data: provider } = await supabase.from('providers').select('*').eq('id', offer.provider_id).maybeSingle();
  if (!provider) return;
  await supabase.from('providers').update({ total_accepted: (provider.total_accepted || 0) + 1, is_available: false }).eq('id', provider.id);

  // Exact pin and number go only to the chosen provider
  const mapLine = req.lat != null ? t('fr', 'map_line', { url: mapsLink(req.lat, req.lng) }) : '';
  const who = phone || (username ? '@' + username : 'via Telegram');
  if (provider.telegram_chat_id) {
    bot.sendMessage(provider.telegram_chat_id,
      t('fr', 'provider_accepted', {
        phone: who,
        address: req.address || 'À confirmer avec le client',
        map_line: mapLine,
        id: req.id
      }) + `\n💰 ${fmtPrice(offer.price)} FCFA · ⏱️ ~${offer.eta_min} min`,
      { parse_mode: 'Markdown', reply_markup: { inline_keyboard: [[{ text: t('fr', 'btn_done'), callback_data: 'done:' + req.id }]] } }
    ).catch(e => console.error('Notify chosen provider error:', e.message));
  }

  await bot.sendMessage(chatId,
    t(lang, 'provider_accepted_notify', {
      name: cleanMd(`${provider.first_name} ${provider.last_name}`),
      phone: provider.phone,
      rating: provider.total_ratings > 0 ? Number(provider.rating).toFixed(1) : (lang === 'en' ? 'New' : 'Nouveau')
    }),
    { parse_mode: 'Markdown', reply_markup: { remove_keyboard: true } }
  );
  await bot.sendMessage(chatId, t(lang, phone ? 'phone_shared' : 'phone_skipped'));
}

bot.onText(/^\/(annuler|cancel)\b/i, async (msg) => {
  const chatId = msg.chat.id;
  const s0 = await getSession(chatId);
  const lang = s0.lang || 'fr';
  const { data: reqs } = await supabase.from('requests')
    .update({ status: 'cancelled', cancelled_at: new Date().toISOString(), cancel_reason: 'customer', lat: null, lng: null })
    .eq('user_phone', String(chatId)).eq('status', 'pending').select();
  if (!reqs || !reqs.length) return bot.sendMessage(chatId, t(lang, 'cancel_none'));
  if (['waiting', 'share_phone'].includes(s0.state)) await clearSession(chatId);
  for (const r of reqs) {
    const { data: offs } = await supabase.from('offers').select('provider_id').eq('request_id', r.id);
    if (offs && offs.length) {
      const { data: ps } = await supabase.from('providers').select('telegram_chat_id').in('id', offs.map(o => o.provider_id));
      for (const p of ps || []) if (p.telegram_chat_id) bot.sendMessage(p.telegram_chat_id, t('fr', 'cancel_notice')).catch(() => {});
    }
  }
  bot.sendMessage(chatId, t(lang, 'cancel_done'), REMOVE_KEYBOARD);
});

async function completeJob(chatId, requestId, lang) {
  const provider = await getProviderByTelegramId(chatId);
  if (!provider) return;
  const { data: request } = await supabase.from('requests').select('*').eq('id', requestId).maybeSingle();
  if (!request || request.provider_id !== provider.id || request.status !== 'accepted') {
    return bot.sendMessage(chatId, t(lang, 'offer_closed'));
  }
  // Job over: forget the customer's coordinates and number
  const { error } = await supabase.from('requests')
    .update({ status: 'completed', completed_at: new Date().toISOString(), lat: null, lng: null, customer_phone: null })
    .eq('id', requestId);
  if (error) { console.error('Complete job error:', JSON.stringify(error)); return bot.sendMessage(chatId, t(lang, 'request_error')); }
  await supabase.from('providers').update({ is_available: true }).eq('id', provider.id);
  bot.sendMessage(chatId, t(lang, 'job_done'));

  const userSession = await getSession(request.user_phone);
  const userLang = userSession.lang || 'fr';
  const pname = cleanMd(`${provider.first_name} ${provider.last_name}`);
  await setSession(request.user_phone, 'rating', { requestId, providerId: provider.id, providerName: pname }, userLang);
  bot.sendMessage(request.user_phone, t(userLang, 'rate_provider', { name: pname }), { parse_mode: 'Markdown' }).catch(() => {});
}

bot.on('callback_query', async (q) => {
  const chatId = q.message && q.message.chat.id;
  if (!chatId) return;
  bot.answerCallbackQuery(q.id).catch(() => {});
  const [act, id] = String(q.data || '').split(':');
  const lang = (await getSession(chatId)).lang || 'fr';
  try {
    if (act === 'skip') return bot.sendMessage(chatId, t(lang, 'declined'));
    if (act === 'offer') return startOffer(chatId, id, lang);
    if (act === 'eta') {
      const cs = await getSession(chatId);
      if (cs.state !== 'offer_eta') return;
      return submitOffer(chatId, { ...cs.data, eta: parseInt(id, 10) }, lang);
    }
    if (act === 'pick') return pickOffer(chatId, id, lang, q.from);
    if (act === 'done') return completeJob(chatId, id, lang);
  } catch (e) { console.error('Callback error:', e); }
});

// Every minute: widen 5 km -> 10 km after 10 min, close silent requests after 20 min, everything after 60 min
async function sweepRequests() {
  try {
    const { data: pend } = await supabase.from('requests').select('*').eq('status', 'pending');
    for (const r of pend || []) {
      const age = (Date.now() - parseTs(r.created_at)) / 60000;
      const { count } = await supabase.from('offers').select('id', { count: 'exact', head: true }).eq('request_id', r.id);
      const lang = (await getSession(r.user_phone)).lang || 'fr';
      if (age >= 60 || (age >= 20 && !count)) {
        await supabase.from('requests').update({ status: 'expired', lat: null, lng: null }).eq('id', r.id).eq('status', 'pending');
        const s = await getSession(r.user_phone);
        if (s.state === 'waiting') await clearSession(r.user_phone);
        bot.sendMessage(r.user_phone, t(lang, 'timeout'), { parse_mode: 'Markdown' }).catch(() => {});
      } else if (age >= 10 && (r.search_stage || 1) === 1 && !count) {
        const { data: upd } = await supabase.from('requests').update({ search_stage: 2 }).eq('id', r.id).eq('search_stage', 1).select();
        if (!upd || !upd[0]) continue;
        const first = new Set((await findProviders(r.category, r, 1)).map(p => p.id));
        const more = (await findProviders(r.category, r, 2)).filter(p => !first.has(p.id));
        if (more.length) {
          await notifyProviders(more, r, lang);
          bot.sendMessage(r.user_phone, t(lang, 'widened')).catch(() => {});
        }
      } else if (age >= 5 && age < 10 && !count && !waitNoted.has(r.id)) {
        waitNoted.add(r.id);
        bot.sendMessage(r.user_phone, t(lang, 'waiting_note'), { parse_mode: 'Markdown' }).catch(() => {});
      }
    }
  } catch (e) { console.error('Sweep error:', e.message); }
}
setInterval(sweepRequests, 60 * 1000);
setTimeout(sweepRequests, 30 * 1000);

// ─────────────────────────────────────────
// PROVIDER REGISTRATION
// ─────────────────────────────────────────

async function handleProviderRegistration(chatId, text, session, lang) {
  const step = session.data.step;

  if (step === 'first_name') {
    await setSession(chatId, 'provider_register', { ...session.data, first_name: text, step: 'last_name' }, lang);
    bot.sendMessage(chatId, t(lang, 'ask_lastname'), { parse_mode: 'Markdown' });

  } else if (step === 'last_name') {
    await setSession(chatId, 'provider_register', { ...session.data, last_name: text, step: 'phone' }, lang);
    bot.sendMessage(chatId, t(lang, 'ask_phone'), { parse_mode: 'Markdown' });

  } else if (step === 'phone') {
    await setSession(chatId, 'provider_register', { ...session.data, phone: text, step: 'category' }, lang);
    bot.sendMessage(chatId, t(lang, 'ask_job', { categories: categoryMenu(lang) }), { parse_mode: 'Markdown' });

  } else if (step === 'category') {
    if (!CATEGORIES_FR[text]) return bot.sendMessage(chatId, t(lang, 'invalid_category'));
    await setSession(chatId, 'provider_register', { ...session.data, category: CATEGORIES_FR[text], step: 'address' }, lang);
    bot.sendMessage(chatId, t(lang, 'ask_address_provider'), quartierKeyboard(lang));

  } else if (step === 'address') {
    if (text === t(lang, 'btn_other_quartier')) {
      await setSession(chatId, 'provider_register', { ...session.data, step: 'address_other' }, lang);
      bot.sendMessage(chatId, t(lang, 'ask_quartier_other'), REMOVE_KEYBOARD);
    } else if (QUARTIERS.includes(text)) {
      await finishProviderRegistration(chatId, { ...session.data, address: text }, lang);
    } else {
      bot.sendMessage(chatId, t(lang, 'ask_address_provider'), quartierKeyboard(lang));
    }

  } else if (step === 'address_other') {
    await finishProviderRegistration(chatId, { ...session.data, address: text.slice(0, 60) }, lang);
  }
}

async function finishProviderRegistration(chatId, d, lang) {
  await setSession(chatId, 'provider_register', { ...d, step: 'done' }, lang);

  // No dashboard exists yet: store a random password instead of asking for one.
  const { error } = await supabase.from('providers').insert([{
    first_name: d.first_name,
    last_name: d.last_name,
    phone: d.phone,
    password: require('crypto').randomBytes(12).toString('hex'),
    category: d.category,
    city: 'Dakar',
    address: d.address,
    telegram_chat_id: String(chatId),
    is_available: true,
    is_verified: false
  }]);

  if (error) {
    console.error('Registration error:', error);
    bot.sendMessage(chatId, t(lang, error.code === '23505' ? 'already_registered' : 'register_error'));
  } else {
    await setSession(chatId, 'provider_photo', {}, lang);
    await bot.sendMessage(chatId, t(lang, 'ask_selfie'), REMOVE_KEYBOARD);
  }
}

const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID ? String(process.env.ADMIN_CHAT_ID) : null;

// Selfie received: the provider is activated automatically.
async function handleProviderPhoto(chatId, msg, lang) {
  const fileId = msg.photo[msg.photo.length - 1].file_id;
  const { data: provider, error } = await supabase.from('providers')
    .update({ profile_photo: fileId, is_verified: true, is_available: true })
    .eq('telegram_chat_id', String(chatId)).select().maybeSingle();
  if (error || !provider) {
    console.error('Selfie save error:', error);
    return bot.sendMessage(chatId, t(lang, 'register_error'));
  }
  await setSession(chatId, 'provider_business', {}, lang);
  await bot.sendMessage(chatId, t(lang, 'ask_business'), REMOVE_KEYBOARD);
  if (ADMIN_CHAT_ID) {
    const caption = `🆕 Nouveau prestataire actif\n${provider.first_name} ${provider.last_name}\n${provider.category}\n${provider.address || ''}\n📞 ${provider.phone}\n\nPour le suspendre: /suspendre ${provider.phone}`;
    bot.sendPhoto(ADMIN_CHAT_ID, fileId, { caption }).catch(e => console.error('Admin notify error:', e.message));
  }
}

async function finishProviderOnboarding(chatId, lang) {
  const provider = await getProviderByTelegramId(chatId);
  await bot.sendMessage(chatId, t(lang, 'register_done', { name: provider ? provider.first_name : '' }), { parse_mode: 'Markdown' });
  if (provider && provider.lat == null) {
    await setSession(chatId, 'provider_location', {}, lang);
    await askForLocation(chatId, t(lang, 'ask_location_provider'), lang);
  } else {
    await clearSession(chatId);
  }
}

// Admin only: /suspendre +221XXXXXXXXX
bot.onText(/^\/suspendre\s+(\S+)/i, async (msg, match) => {
  const chatId = String(msg.chat.id);
  if (!ADMIN_CHAT_ID || chatId !== ADMIN_CHAT_ID) return;
  const { data, error } = await supabase.from('providers')
    .update({ is_verified: false, is_available: false }).eq('phone', match[1]).select().maybeSingle();
  if (error || !data) return bot.sendMessage(chatId, '❌ Prestataire introuvable.');
  bot.sendMessage(chatId, `⛔ ${data.first_name} ${data.last_name} suspendu.`);
});

// ─────────────────────────────────────────
// LOCATION HANDLER
// ─────────────────────────────────────────

async function handleLocation(chatId, location, session, lang) {
  // Customer sharing a pin for a request
  if (session.state === 'get_location') {
    await setSession(chatId, 'get_address', { ...session.data, lat: location.lat, lng: location.lng }, lang);
    return bot.sendMessage(chatId, t(lang, 'ask_landmark'), REMOVE_KEYBOARD);
  }

  // Provider sharing their work location
  if (session.state === 'provider_location') {
    const { error } = await supabase
      .from('providers')
      .update({ lat: location.lat, lng: location.lng, location_updated_at: new Date().toISOString() })
      .eq('telegram_chat_id', String(chatId));
    if (error) console.error('Provider location error:', JSON.stringify(error));
    await setSession(chatId, 'idle', {}, lang);
    return bot.sendMessage(chatId, t(lang, error ? 'location_failed' : 'location_saved'), REMOVE_KEYBOARD);
  }

  return bot.sendMessage(chatId, t(lang, 'location_unexpected'), REMOVE_KEYBOARD);
}

console.log('🚀 Kife bot is running...');

// Test Supabase connection on startup
(async () => {
  const { data, error } = await supabase
    .from('sessions')
    .upsert([{ chat_id: 'startup_test', state: 'test', session_data: {}, lang: 'fr', updated_at: new Date() }], { onConflict: 'chat_id' });
  if (error) console.error('❌ Supabase connection FAILED:', JSON.stringify(error));
  else console.log('✅ Supabase connection OK');
})();
