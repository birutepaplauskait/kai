import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  MapPin,
  MessageCircle,
  Users,
  SlidersHorizontal,
  X,
  Send,
  Clock,
  ShieldCheck,
  Sparkles,
  User,
  Edit3,
  Check,
  Compass,
  LayoutList,
  LocateFixed,
  Languages,
  Eye,
  EyeOff,
  Calendar,
  Camera,
  Trash2,
  LogOut,
  KeyRound,
  BadgeCheck,
  Flag,
  Ban,
  Ticket,
  Lock,
  Unlock
} from 'lucide-react';

/**
 * Dvikalbės kategorijos su pastoviais ID ir skirtingomis spalvomis,
 * kad jos būtų lengvai atpažįstamos juostoje, sraute ir žemėlapyje.
 */
const CATEGORIES = [
  {
    id: 'all',
    lt: 'Visi',
    en: 'All',
    pillActive: 'bg-[#1C1917] text-white border-[#1C1917]',
    pillIdle: 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200/80',
    badge: 'bg-stone-100 text-stone-800 border-stone-200',
    pinColor: '#1C1917',
    dot: 'bg-stone-600'
  },
  {
    id: 'events',
    lt: 'Renginiai',
    en: 'Events',
    pillActive: 'bg-violet-600 text-white border-violet-600',
    pillIdle: 'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100',
    badge: 'bg-violet-50 text-violet-700 border-violet-200',
    pinColor: '#7C3AED',
    dot: 'bg-violet-500'
  },
  {
    id: 'active',
    lt: 'Aktyviai',
    en: 'Active',
    pillActive: 'bg-emerald-600 text-white border-emerald-600',
    pillIdle: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    pinColor: '#059669',
    dot: 'bg-emerald-500'
  },
  {
    id: 'social',
    lt: 'Kava ir pokalbiai',
    en: 'Coffee & Chats',
    pillActive: 'bg-amber-600 text-white border-amber-600',
    pillIdle: 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    pinColor: '#D97706',
    dot: 'bg-amber-500'
  },
  {
    id: 'creative',
    lt: 'Kūryba',
    en: 'Creative',
    pillActive: 'bg-rose-600 text-white border-rose-600',
    pillIdle: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    pinColor: '#E11D48',
    dot: 'bg-rose-500'
  },
  {
    id: 'help',
    lt: 'Pagalba',
    en: 'Help',
    pillActive: 'bg-sky-600 text-white border-sky-600',
    pillIdle: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100',
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    pinColor: '#0284C7',
    dot: 'bg-sky-500'
  },
  {
    id: 'pets',
    lt: 'Su augintiniais',
    en: 'Pets',
    pillActive: 'bg-orange-600 text-white border-orange-600',
    pillIdle: 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100',
    badge: 'bg-orange-50 text-orange-700 border-orange-200',
    pinColor: '#EA580C',
    dot: 'bg-orange-500'
  }
];

const DURATION_OPTIONS = [
  { id: '15m', lt: '15 min.', en: '15 min' },
  { id: '30m', lt: '30 min.', en: '30 min' },
  { id: '1h', lt: '1 val.', en: '1 hr' },
  { id: '2h', lt: '2 val.', en: '2 hrs' },
  { id: 'halfday', lt: 'Pusė dienos (4 val.)', en: 'Half day (4 hrs)' },
  { id: 'multiday', lt: 'Kelios dienos (pasirinkti datą iki)', en: 'Multiple days (pick end date)' }
];

const VILNIUS_DISTRICTS = [
  { id: 'naujamiestis', lt: 'Naujamiestis, Vilnius', en: 'Naujamiestis, Vilnius', lat: 54.6775, lng: 25.2715 },
  { id: 'senamiestis', lt: 'Senamiestis, Vilnius', en: 'Old Town, Vilnius', lat: 54.6822, lng: 25.2876 },
  { id: 'zverynas', lt: 'Žvėrynas, Vilnius', en: 'Žvėrynas, Vilnius', lat: 54.6915, lng: 25.2602 },
  { id: 'uzupis', lt: 'Užupis, Vilnius', en: 'Užupis, Vilnius', lat: 54.6806, lng: 25.2974 },
  { id: 'snipiskes', lt: 'Šnipiškės, Vilnius', en: 'Šnipiškės, Vilnius', lat: 54.6976, lng: 25.2797 },
  { id: 'antakalnis', lt: 'Antakalnis, Vilnius', en: 'Antakalnis, Vilnius', lat: 54.7021, lng: 25.3112 }
];

const QUICK_STREET_PRESETS = [
  'Vytenio g. 18, Vilnius',
  'Naugarduko g. 41, Vilnius',
  'Paupio g. 11, Vilnius',
  'Kęstučio g. 14, Vilnius',
  'Lvovo g. 25, Vilnius'
];

const UI_TEXT = {
  lt: {
    brandSub: 'Vilniaus kaimynų veiklos ir susitikimai',
    addPost: '+ Skelbimas',
    radiusLabel: 'Paieškos spindulys',
    privacyNote: 'Žemėlapyje matomi tik užsiėmimų taškai ir jūsų orientacinė vieta (AŠ). Kitų žmonių buvimo vieta nerodoma.',
    mePinLabel: 'AŠ',
    meCardTitle: 'Jūsų orientacinė vieta',
    meCardHint: 'Kiti kaimynai nemato jūsų tikslaus taško žemėlapyje.',
    centerOnMe: 'Centruoti į AŠ',
    joinActivity: 'Noriu prisijungti',
    openChat: 'Atidaryti pokalbį',
    editActivityBtn: 'Redaguoti',
    deleteActivityBtn: 'Ištrinti',
    hostedBy: 'Paskelbė',
    youBadge: 'Jūs',
    goingCount: 'dalyvauja',
    away: 'nuo jūsų',
    showOriginal: 'Rodyti originalą',
    showTranslated: 'Rodyti lietuviškai',
    emptyFeed: 'Pasirinktoje kategorijoje ir spindulyje užsiėmimų kol kas nėra.',
    resetFilters: 'Rodyti visus Vilniaus užsiėmimus',
    navMap: 'Žemėlapis',
    navFeed: 'Srautas',
    navMessages: 'Žinutės',
    navProfile: 'Profilis',
    messagesTitle: 'Pokalbiai su organizatoriais',
    messagesSub: 'Susitarkite dėl susitikimo vietos ar laiko',
    noMessages: 'Dar neturite aktyvių pokalbių. Paspauskite „Noriu prisijungti“ prie bet kurio užsiėmimo!',
    backToThreads: 'Visi pokalbiai',
    typeMessage: 'Parašykite žinutę...',
    sendBtn: 'Siųsti',
    quickReplies: ['Labas! Kur tiksliai susitinkame?', 'Ar dar yra laisvų vietų?', 'Būsiu laiku!'],
    profileTitle: 'Mano profilis ir rajonas',
    profileSub: 'Tvarkykite savo Vilniaus kaimynystės nustatymus',
    fieldName: 'Vardas',
    fieldDistrict: 'Rajonas',
    fieldInterests: 'Mano pomėgiai',
    fieldBio: 'Apie mane',
    uploadPhotoBtn: 'Įkelti nuotrauką',
    removePhotoBtn: 'Pašalinti',
    saveProfile: 'Išsaugoti profilį',
    profileSaved: 'Profilio ir rajono nustatymai išsaugoti!',
    languageSetting: 'Programėlės kalba',
    privacySettingTitle: 'Privatumo režimas',
    privacySettingDesc: 'Jūsų tiksli buvimo vieta niekada nerodoma kitiems nariams.',
    myActivitiesTitle: 'Mano sukurti užsiėmimai',
    noMyActivities: 'Dar nesukūrėte savo užsiėmimo. Paspauskite „+ Skelbimas“ viršuje!',
    modalTitle: 'Naujas užsiėmimas',
    modalEditTitle: 'Redaguoti užsiėmimą',
    modalSub: 'Pakvieskite kaimynus prisijungti šalia namų',
    modalEditSub: 'Atnaujinkite laiką, vietą ar aprašymą',
    mPostLang: 'Skelbimo kalba',
    mCategory: 'Kategorija',
    mTitle: 'Pavadinimas',
    mTitlePh: 'pvz., Rytinė kava ir pokalbis apie knygas',
    mAddress: 'Užsiėmimo adresas',
    mAddressPh: 'pvz., Vytenio g., Vilnius',
    mStartDate: 'Pradžios data',
    mStartTime: 'Pradžios laikas',
    mDuration: 'Trukmė / laikotarpis',
    mEndDate: 'Pabaigos data (jei kelios dienos)',
    mMaxSpots: 'Vietų sk.',
    mDesc: 'Aprašymas',
    mDescPh: 'Trumpai aprašykite veiklą, tempą ar susitikimo vietą...',
    mCancel: 'Atšaukti',
    mPublish: 'Paskelbti',
    mSaveChanges: 'Išsaugoti pakeitimus',
    publishing: 'Ieškoma adreso...',
    createdToast: 'Užsiėmimas paskelbtas žemėlapyje ir sraute!',
    updatedToast: 'Užsiėmimas sėkmingai atnaujintas!',
    deletedToast: 'Užsiėmimas pašalintas.',
    joinedIntroPrefix: 'Labas! Norėčiau prisijungti prie užsiėmimo:',
    authLoginTab: 'Prisijungti',
    authRegisterTab: 'Registruotis',
    authSubtitle: 'Prisijunkite prie Vilniaus kaimynų bendruomenės',
    authRegisterSubtitle: 'Sukurkite paskyrą per Google, Facebook arba el. paštą',
    googleAuthBtn: 'Tęsti su Google',
    facebookAuthBtn: 'Tęsti su Facebook',
    emailLabel: 'El. paštas',
    passwordLabel: 'Slaptažodis',
    emailLoginBtn: 'Prisijungti su el. paštu',
    emailRegisterBtn: 'Registruotis su el. paštu',
    logoutBtn: 'Atsijungti',
    signedInVia: 'Prisijungta per',
    authErrorTitle: 'Prisijungimo klaida',
    authConfigHint:
      'Kad veiktų tikras Google / Facebook prisijungimas, sukonfigūruokite Supabase (URL + Anon Key) ir įjunkite Google / Facebook tiekėjus arba nurodykite Google / Facebook Client ID.',
    authClientConfigTitle: 'OAuth tiekėjų nustatymai (Supabase / Google / Facebook)',
    authSupabaseUrlPh: 'Supabase URL (https://xxxx.supabase.co)',
    authSupabaseKeyPh: 'Supabase Anon Key',
    authGoogleClientIdPh: 'Google OAuth Client ID (pasirinktinai)',
    authFacebookAppIdPh: 'Facebook App ID (pasirinktinai)',
    authSaveConfigBtn: 'Išsaugoti OAuth nustatymus',
    authConnecting: 'Jungiamasi prie tiekėjo...',
    mapsKeyMissingTitle: 'Nerastas Google Maps API raktas',
    mapsKeyMissingDesc: 'Pridėkite VITE_GOOGLE_MAPS_API_KEY į .env failą arba įklijuokite raktą žemiau, kad užsikrautų Google žemėlapis.',
    mapsKeyPlaceholder: 'Įklijuokite Google Maps API raktą (AIza...)',
    mapsSaveKeyBtn: 'Išsaugoti ir įkelti žemėlapį',
    mapsLoading: 'Kraunamas Google Maps žemėlapis...',
    verifiedBadge: 'Patvirtintas kaimynas',
    unverifiedBadge: 'Nepatvirtintas naujokas',
    trustCardTitle: 'Kaimynystės pasitikėjimas ir saugumas',
    trustCardDesc: 'Patvirtinti kaimynai į renginius patenka automatiškai be rankinio tvirtinimo.',
    verifyGpsBtn: 'Patvirtinti rajoną per GPS',
    verifyingGps: 'Tikrinama Vilniaus vieta...',
    gpsVerifiedToast: 'Rajonas patvirtintas! Gavote „Patvirtinto kaimyno“ ženkliuką.',
    gpsOutsideError: 'Nepavyko patvirtinti Vilniaus koordinatės arba leidimas atmestas.',
    inviteCodeLabel: 'Kaimyno kvietimo kodas',
    inviteCodePh: 'pvz., KIMO-VILNIUS arba NAUJAMIESTIS',
    applyInviteBtn: 'Aktyvuoti kodą',
    myInviteCodeLabel: 'Jūsų kvietimo kodas kaimynams',
    autoApproveLabel: 'Automatinis priėmimas patvirtintiems kaimynams',
    autoApproveSub: 'Tik „Patvirtinto kaimyno“ statusą turintys nariai gali prisijungti vienu paspaudimu',
    verifiedOnlyTag: 'Tik patvirtintiems kaimynams',
    joinBlockedToast: 'Pirmiausia pasitvirtinkite rajoną per GPS arba įveskite kaimyno kodą profilyje.',
    reportBtn: 'Pranešti',
    blockBtn: 'Blokuoti',
    reportedToast: 'Pranešimas užregistruotas. Surinkus kelis skundus paskyra apribojama automatiškai.',
    blockedToast: 'Naudotojas užblokuotas – jo veiklos ir žinutės paslėptos.',
    exactSpotHidden: 'Tikslus susitikimo taškas atrakinamas prisijungusiems patvirtintiems kaimynams.'
  },
  en: {
    brandSub: 'Vilnius neighborhood activities & meetups',
    addPost: '+ Activity',
    radiusLabel: 'Search radius',
    privacyNote: 'Only activity pins and your approximate ME marker appear on the map. Other people’s locations are never shown.',
    mePinLabel: 'ME',
    meCardTitle: 'Your approximate area',
    meCardHint: 'Other neighbors never see your exact location on the map.',
    centerOnMe: 'Center on ME',
    joinActivity: 'Join Meetup',
    openChat: 'Open chat',
    editActivityBtn: 'Edit',
    deleteActivityBtn: 'Delete',
    hostedBy: 'Posted by',
    youBadge: 'You',
    goingCount: 'going',
    away: 'away',
    showOriginal: 'Show original',
    showTranslated: 'Translate to EN',
    emptyFeed: 'No activities found in this category and radius yet.',
    resetFilters: 'Show all Vilnius activities',
    navMap: 'Map',
    navFeed: 'Feed',
    navMessages: 'Messages',
    navProfile: 'Profile',
    messagesTitle: 'Messages with Hosts',
    messagesSub: 'Coordinate meeting spots and details nearby',
    noMessages: 'No active chats yet. Tap “Join Meetup” on any activity to start talking!',
    backToThreads: 'All chats',
    typeMessage: 'Write a message...',
    sendBtn: 'Send',
    quickReplies: ['Hi! Where exactly are we meeting?', 'Are there still spots open?', 'See you there!'],
    profileTitle: 'My Profile & Neighborhood',
    profileSub: 'Manage your Vilnius neighborhood settings',
    fieldName: 'Display Name',
    fieldDistrict: 'Neighborhood',
    fieldInterests: 'My Interests',
    fieldBio: 'About Me',
    uploadPhotoBtn: 'Upload photo',
    removePhotoBtn: 'Remove',
    saveProfile: 'Save Profile',
    profileSaved: 'Profile and neighborhood updated!',
    languageSetting: 'App Language',
    privacySettingTitle: 'Privacy Mode',
    privacySettingDesc: 'Your live location is never shared with other neighbors.',
    myActivitiesTitle: 'My Posted Activities',
    noMyActivities: 'You haven’t posted an activity yet. Tap “+ Activity” at the top!',
    modalTitle: 'New Activity',
    modalEditTitle: 'Edit Activity',
    modalSub: 'Invite neighbors nearby in Vilnius to join in',
    modalEditSub: 'Update the schedule, address, or description',
    mPostLang: 'Post language',
    mCategory: 'Category',
    mTitle: 'Title',
    mTitlePh: 'e.g., Morning coffee & book chat',
    mAddress: 'Activity address',
    mAddressPh: 'e.g., Vytenio g., Vilnius',
    mStartDate: 'Start date',
    mStartTime: 'Start time',
    mDuration: 'Duration / span',
    mEndDate: 'End date (for multi-day)',
    mMaxSpots: 'Max spots',
    mDesc: 'Description',
    mDescPh: 'Share a quick note about the vibe, pace, or meeting spot...',
    mCancel: 'Cancel',
    mPublish: 'Publish',
    mSaveChanges: 'Save Changes',
    publishing: 'Locating address...',
    createdToast: 'Activity published to map and feed!',
    updatedToast: 'Activity updated!',
    deletedToast: 'Activity removed.',
    joinedIntroPrefix: 'Hi! I would love to join your activity:',
    authLoginTab: 'Sign In',
    authRegisterTab: 'Sign Up',
    authSubtitle: 'Join the Vilnius neighborhood activity community',
    authRegisterSubtitle: 'Create an account with Google, Facebook, or email',
    googleAuthBtn: 'Continue with Google',
    facebookAuthBtn: 'Continue with Facebook',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    emailLoginBtn: 'Sign In with Email',
    emailRegisterBtn: 'Sign Up with Email',
    logoutBtn: 'Sign Out',
    signedInVia: 'Signed in via',
    authErrorTitle: 'Sign-in error',
    authConfigHint:
      'For real Google / Facebook login, configure Supabase (URL + Anon Key) and enable Google / Facebook providers, or set a Google / Facebook Client/App ID.',
    authClientConfigTitle: 'OAuth Provider Settings (Supabase / Google / Facebook)',
    authSupabaseUrlPh: 'Supabase URL (https://xxxx.supabase.co)',
    authSupabaseKeyPh: 'Supabase Anon Key',
    authGoogleClientIdPh: 'Google OAuth Client ID (optional)',
    authFacebookAppIdPh: 'Facebook App ID (optional)',
    authSaveConfigBtn: 'Save OAuth Settings',
    authConnecting: 'Connecting to provider...',
    mapsKeyMissingTitle: 'Google Maps API key not detected',
    mapsKeyMissingDesc: 'Add VITE_GOOGLE_MAPS_API_KEY in your .env file or paste your key below to load Google Maps.',
    mapsKeyPlaceholder: 'Paste Google Maps API key (AIza...)',
    mapsSaveKeyBtn: 'Save & Load Map',
    mapsLoading: 'Loading Google Maps...',
    verifiedBadge: 'Verified Neighbor',
    unverifiedBadge: 'Unverified Newcomer',
    trustCardTitle: 'Neighborhood Trust & Auto-Approval',
    trustCardDesc: 'Verified neighbors join open activities automatically with zero manual admin work.',
    verifyGpsBtn: 'Verify Neighborhood via GPS',
    verifyingGps: 'Checking Vilnius location...',
    gpsVerifiedToast: 'Neighborhood verified! You earned the Verified Neighbor badge.',
    gpsOutsideError: 'Could not verify Vilnius GPS coordinates or permission was denied.',
    inviteCodeLabel: 'Neighbor Invite Code',
    inviteCodePh: 'e.g., KIMO-VILNIUS or NAUJAMIESTIS',
    applyInviteBtn: 'Activate Code',
    myInviteCodeLabel: 'Your Invite Code for Neighbors',
    autoApproveLabel: 'Auto-approve verified neighbors',
    autoApproveSub: 'Only members with Verified Neighbor status can join with one tap',
    verifiedOnlyTag: 'Verified neighbors only',
    joinBlockedToast: 'Please verify your neighborhood via GPS or enter a neighbor invite code in Profile first.',
    reportBtn: 'Report',
    blockBtn: 'Block',
    reportedToast: 'Report recorded. Accounts with multiple reports are automatically restricted.',
    blockedToast: 'User blocked — their activities and messages are now hidden.',
    exactSpotHidden: 'Exact meeting spot unlocks once you join as a verified neighbor.'
  }
};

const VALID_INVITE_CODES = ['KIMO-VILNIUS', 'NAUJAMIESTIS', 'UZUPIS', 'ZVERYNAS', 'KAIMYNAS2026'];

function isInsideVilniusBounds(lat, lng) {
  return lat >= 54.55 && lat <= 54.82 && lng >= 25.05 && lng <= 25.48;
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysIso(isoStr, days) {
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
    dt.getDate()
  ).padStart(2, '0')}`;
}

function formatScheduleLabel({ startDate, startTime, durationId, endDate }, lang) {
  if (!startDate) return startTime || '';
  const today = getTodayIso();
  const tomorrow = addDaysIso(today, 1);

  const formatShortDate = (iso) => {
    if (iso === today) return lang === 'lt' ? 'Šiandien' : 'Today';
    if (iso === tomorrow) return lang === 'lt' ? 'Rytoj' : 'Tomorrow';
    const [, mm, dd] = iso.split('-');
    return `${mm}-${dd}`;
  };

  const durObj = DURATION_OPTIONS.find((d) => d.id === durationId);
  const durText = durObj ? durObj[lang] : '';

  if (durationId === 'multiday' && endDate && endDate > startDate) {
    return `${formatShortDate(startDate)} ${startTime || ''} → ${formatShortDate(endDate)}`.trim();
  }

  const base = `${formatShortDate(startDate)} ${startTime || ''}`.trim();
  return durText && durationId !== 'multiday' ? `${base} (${durText})` : base;
}

const TODAY_ISO = getTodayIso();
const TOMORROW_ISO = addDaysIso(TODAY_ISO, 1);
const WEEKEND_ISO = addDaysIso(TODAY_ISO, 2);

const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    originalLang: 'lt',
    categoryId: 'social',
    titleLt: 'Kava ir pokalbis apie knygas',
    titleEn: 'Coffee & Book Chat',
    descLt: 'Susitinkame jaukioje kavinėje Naujamiestyje, pasidaliname ką skaitome ir ramiai pabendraujame.',
    descEn: 'Meet at a cozy Naujamiestis café, swap book recommendations, and chat with neighbors.',
    address: 'Vytenio g. 20, Vilnius',
    districtLt: 'Naujamiestis',
    districtEn: 'Naujamiestis',
    startDate: TODAY_ISO,
    startTime: '18:30',
    durationId: '1h',
    endDate: TODAY_ISO,
    hostName: 'Austėja K.',
    hostAvatar: 'AK',
    hostPhoto: null,
    hostVerified: true,
    verifiedOnly: true,
    attendees: 4,
    maxSpots: 6,
    lat: 54.6792,
    lng: 25.2724,
    isMine: false
  },
  {
    id: 'act-2',
    originalLang: 'en',
    categoryId: 'active',
    titleLt: 'Lėtas vakarinis bėgimas palei Nerį',
    titleEn: 'Easy Evening Run Along Neris',
    descLt: 'Rami ~5 km distancija maloniu tempu (apie 5:50 min/km). Kviečiame prisijungti ir pradedančiuosius.',
    descEn: 'Relaxed ~5 km route at a conversational pace (~5:50 min/km). Beginners and expats very welcome!',
    address: 'Kęstučio g. 14, Vilnius',
    districtLt: 'Žvėrynas',
    districtEn: 'Žvėrynas',
    startDate: TODAY_ISO,
    startTime: '19:00',
    durationId: '1h',
    endDate: TODAY_ISO,
    hostName: 'Mantas V.',
    hostAvatar: 'MV',
    hostPhoto: null,
    hostVerified: true,
    verifiedOnly: true,
    attendees: 5,
    maxSpots: 8,
    lat: 54.6912,
    lng: 25.2615,
    isMine: false
  },
  {
    id: 'act-3',
    originalLang: 'lt',
    categoryId: 'creative',
    titleLt: 'Popietės eskizai Užupio kiemelyje',
    titleEn: 'Afternoon Sketching in Užupis',
    descLt: 'Pasiimkite bloknotą ar akvarelę – piešime senamiesčio detales ir pasidalinsime idėjomis.',
    descEn: 'Bring a sketchbook or watercolors—we will sketch courtyard details and share creative tips.',
    address: 'Paupio g. 11, Vilnius',
    districtLt: 'Užupis',
    districtEn: 'Užupis',
    startDate: WEEKEND_ISO,
    startTime: '14:00',
    durationId: '2h',
    endDate: WEEKEND_ISO,
    hostName: 'Elena R.',
    hostAvatar: 'ER',
    hostPhoto: null,
    hostVerified: true,
    verifiedOnly: true,
    attendees: 3,
    maxSpots: 6,
    lat: 54.6799,
    lng: 25.2948,
    isMine: false
  },
  {
    id: 'act-4',
    originalLang: 'en',
    categoryId: 'pets',
    titleLt: 'Trumpas pasivaikščiojimas su šunimis Bernardinų sode',
    titleEn: 'Quick Dog Walk by Bernardine Garden',
    descLt: 'Draugiškas 30 min. pasivaikščiojimas su keturkojais, kad šunys pažaistų, o kaimynai susipažintų.',
    descEn: 'Friendly 30-minute walk with dogs so pups can socialize and neighbors can swap local tips.',
    address: 'Barboros Radvilaitės g. 8, Vilnius',
    districtLt: 'Senamiestis',
    districtEn: 'Old Town',
    startDate: TOMORROW_ISO,
    startTime: '11:00',
    durationId: '30m',
    endDate: TOMORROW_ISO,
    hostName: 'Lukas T.',
    hostAvatar: 'LT',
    hostPhoto: null,
    hostVerified: true,
    verifiedOnly: true,
    attendees: 6,
    maxSpots: 8,
    lat: 54.6844,
    lng: 25.2912,
    isMine: false
  },
  {
    id: 'act-5',
    originalLang: 'lt',
    categoryId: 'help',
    titleLt: 'Savaitgalio augalų ir sodinukų mainų stotelė',
    titleEn: 'Weekend Plant & Cutting Swap',
    descLt: 'Kelias dienas laiptinės kiemelyje paliekame lentyną kambarinių gėlių atžaloms ir sodinukams mainytis.',
    descEn: 'Multi-day courtyard swap shelf for houseplant cuttings and seedlings—drop by anytime!',
    address: 'Lvovo g. 25, Vilnius',
    districtLt: 'Šnipiškės',
    districtEn: 'Šnipiškės',
    startDate: TOMORROW_ISO,
    startTime: '10:00',
    durationId: 'multiday',
    endDate: addDaysIso(TOMORROW_ISO, 2),
    hostName: 'Goda M.',
    hostAvatar: 'GM',
    hostPhoto: null,
    hostVerified: true,
    verifiedOnly: false,
    attendees: 7,
    maxSpots: 12,
    lat: 54.6968,
    lng: 25.2789,
    isMine: false
  },
  {
    id: 'act-6',
    originalLang: 'lt',
    categoryId: 'events',
    titleLt: 'Kiemo stalo žaidimų vakaras',
    titleEn: 'Neighborhood Board Game Night',
    descLt: 'Atsinešu kelis lengvus vakarėlių ir strateginius žaidimus. Puiki proga susipažinti su kaimynais.',
    descEn: 'Bringing a few approachable party and strategy games—great way to meet neighbors nearby.',
    address: 'Naugarduko g. 41, Vilnius',
    districtLt: 'Naujamiestis',
    districtEn: 'Naujamiestis',
    startDate: TOMORROW_ISO,
    startTime: '19:30',
    durationId: '2h',
    endDate: TOMORROW_ISO,
    hostName: 'Dominykas S.',
    hostAvatar: 'DS',
    hostPhoto: null,
    hostVerified: true,
    verifiedOnly: true,
    attendees: 4,
    maxSpots: 6,
    lat: 54.6754,
    lng: 25.2685,
    isMine: false
  },
  {
    id: 'act-7',
    originalLang: 'en',
    categoryId: 'social',
    titleLt: 'Greita 15 min. rytinė kava Sapiegų parke',
    titleEn: 'Quick 15-Min Morning Coffee in Sapieha Park',
    descLt: 'Trumpas 15 minučių stabtelėjimas su kava prieš darbus Sapiegų parke – tiek lietuviškai, tiek angliškai.',
    descEn: 'Quick 15-minute coffee hello in Sapieha Park before work—Lithuanian and English speakers welcome.',
    address: 'Antakalnio g. 17, Vilnius',
    districtLt: 'Antakalnis',
    districtEn: 'Antakalnis',
    startDate: TOMORROW_ISO,
    startTime: '08:45',
    durationId: '15m',
    endDate: TOMORROW_ISO,
    hostName: 'Claire D.',
    hostAvatar: 'CD',
    hostPhoto: null,
    hostVerified: true,
    verifiedOnly: false,
    attendees: 3,
    maxSpots: 7,
    lat: 54.7005,
    lng: 25.3082,
    isMine: false
  }
];

const INITIAL_THREADS = [
  {
    id: 'thread-1',
    activityId: 'act-1',
    hostName: 'Austėja K.',
    hostAvatar: 'AK',
    activityTitleLt: 'Kava ir pokalbis apie knygas',
    activityTitleEn: 'Coffee & Book Chat',
    unread: 1,
    messages: [
      {
        id: 'm-1',
        sender: 'host',
        textLt: 'Labas! Lauksime prie lango kavinėje Vytenio g. 20. Jei vėluosi kelias minutes – viskas gerai!',
        textEn: 'Hi! We will be sitting near the window at Vytenio g. 20. Totally fine if you arrive a few minutes late!',
        time: '16:12'
      }
    ]
  }
];

function calculateDistanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371e3;
  const p1 = (lat1 * Math.PI) / 180;
  const p2 = (lat2 * Math.PI) / 180;
  const dp = ((lat2 - lat1) * Math.PI) / 180;
  const dl = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dp / 2) * Math.sin(dp / 2) +
    Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

function formatDistance(meters) {
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function getRuntimeEnvMap() {
  const procEnv =
    typeof globalThis !== 'undefined' && globalThis.process && globalThis.process.env
      ? globalThis.process.env
      : {};
  const winEnv =
    typeof window !== 'undefined' && window.__ENV__ && typeof window.__ENV__ === 'object'
      ? window.__ENV__
      : {};
  return { ...procEnv, ...winEnv };
}

function resolveGoogleMapsApiKey() {
  const env = getRuntimeEnvMap();
  const envKey = env.VITE_GOOGLE_MAPS_API_KEY || env.REACT_APP_GOOGLE_MAPS_API_KEY || '';
  if (envKey && String(envKey).trim()) {
    return String(envKey).trim();
  }
  if (typeof window !== 'undefined') {
    const winKey =
      window.__GOOGLE_MAPS_API_KEY__ ||
      window.__VITE_GOOGLE_MAPS_API_KEY__ ||
      '';
    if (winKey && String(winKey).trim()) {
      return String(winKey).trim();
    }
    if (window.localStorage) {
      return window.localStorage.getItem('kimo_google_maps_api_key') || '';
    }
  }
  return '';
}

function resolveOAuthConfig() {
  const env = getRuntimeEnvMap();
  const defaults = {
    supabaseUrl: String(env.VITE_SUPABASE_URL || env.REACT_APP_SUPABASE_URL || '').trim(),
    supabaseAnonKey: String(
      env.VITE_SUPABASE_ANON_KEY || env.REACT_APP_SUPABASE_ANON_KEY || ''
    ).trim(),
    googleClientId: String(
      env.VITE_GOOGLE_CLIENT_ID || env.REACT_APP_GOOGLE_CLIENT_ID || ''
    ).trim(),
    facebookAppId: String(
      env.VITE_FACEBOOK_APP_ID || env.REACT_APP_FACEBOOK_APP_ID || ''
    ).trim()
  };
  if (typeof window === 'undefined') return defaults;

  const fromWin = window.__KIMO_AUTH_CONFIG__ || {};
  let fromStorage = {};
  if (window.localStorage) {
    try {
      const raw = window.localStorage.getItem('kimo_oauth_config');
      if (raw) fromStorage = JSON.parse(raw);
    } catch {
      fromStorage = {};
    }
  }

  return {
    supabaseUrl: String(
      fromWin.supabaseUrl ||
        window.__VITE_SUPABASE_URL__ ||
        defaults.supabaseUrl ||
        fromStorage.supabaseUrl ||
        ''
    ).trim(),
    supabaseAnonKey: String(
      fromWin.supabaseAnonKey ||
        window.__VITE_SUPABASE_ANON_KEY__ ||
        defaults.supabaseAnonKey ||
        fromStorage.supabaseAnonKey ||
        ''
    ).trim(),
    googleClientId: String(
      fromWin.googleClientId ||
        window.__VITE_GOOGLE_CLIENT_ID__ ||
        defaults.googleClientId ||
        fromStorage.googleClientId ||
        ''
    ).trim(),
    facebookAppId: String(
      fromWin.facebookAppId ||
        window.__VITE_FACEBOOK_APP_ID__ ||
        defaults.facebookAppId ||
        fromStorage.facebookAppId ||
        ''
    ).trim()
  };
}

function loadExternalScript(src, attrName) {
  return new Promise((resolve, reject) => {
    if (typeof document === 'undefined') {
      reject(new Error('Document unavailable'));
      return;
    }
    const existing = document.querySelector(`script[${attrName}="true"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), {
        once: true
      });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.defer = true;
    script.setAttribute(attrName, 'true');
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

async function triggerRealOAuthLogin(provider, config, lang) {
  const providerSlug = provider.toLowerCase(); // 'google' | 'facebook'
  const redirectTo =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : '';

  // 1. Tikras OAuth per Supabase (jei sukonfigūruotas Supabase URL ir Anon Key)
  if (config.supabaseUrl && config.supabaseAnonKey) {
    const cleanUrl = config.supabaseUrl.replace(/\/+$/, '');
    const authUrl = new URL(`${cleanUrl}/auth/v1/authorize`);
    authUrl.searchParams.set('provider', providerSlug);
    authUrl.searchParams.set('redirect_to', redirectTo);

    if (typeof window !== 'undefined' && window.crypto?.subtle && window.localStorage) {
      const verifierBytes = new Uint8Array(32);
      window.crypto.getRandomValues(verifierBytes);
      const codeVerifier = Array.from(verifierBytes, (b) =>
        b.toString(16).padStart(2, '0')
      ).join('');
      const digest = await window.crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(codeVerifier)
      );
      const challengeBytes = new Uint8Array(digest);
      let binary = '';
      for (let i = 0; i < challengeBytes.length; i += 1) {
        binary += String.fromCharCode(challengeBytes[i]);
      }
      const codeChallenge = btoa(binary)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

      window.localStorage.setItem('kimo_pkce_code_verifier', codeVerifier);
      authUrl.searchParams.set('code_challenge', codeChallenge);
      authUrl.searchParams.set('code_challenge_method', 'S256');
    }

    if (typeof window !== 'undefined') {
      window.location.assign(authUrl.toString());
    }
    return { redirected: true };
  }

  // 2. Tikras Google OAuth 2.0 Token / Code srautas per Google Identity Services
  if (providerSlug === 'google') {
    if (!config.googleClientId) {
      throw new Error(
        lang === 'lt'
          ? 'Trūksta Google OAuth Client ID arba Supabase nustatymų.'
          : 'Missing Google OAuth Client ID or Supabase configuration.'
      );
    }
    await loadExternalScript('https://accounts.google.com/gsi/client', 'data-kimo-gis');
    const googleAccounts = window.google?.accounts?.oauth2;
    if (!googleAccounts?.initTokenClient) {
      throw new Error('Google OAuth client unavailable');
    }

    const tokenResponse = await new Promise((resolve, reject) => {
      const client = googleAccounts.initTokenClient({
        client_id: config.googleClientId,
        scope: 'openid profile email',
        callback: (resp) => {
          if (resp?.error) {
            reject(new Error(resp.error_description || resp.error));
          } else if (resp?.access_token) {
            resolve(resp);
          } else {
            reject(new Error('Google login cancelled'));
          }
        }
      });
      client.requestAccessToken({ prompt: 'consent' });
    });

    const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
    });
    if (!userInfoRes.ok) {
      throw new Error('Failed to fetch Google user profile');
    }
    const info = await userInfoRes.json();
    return {
      redirected: false,
      name: info.name || info.given_name || 'Google User',
      email: info.email || '',
      avatarUrl: info.picture || null
    };
  }

  // 3. Tikras Facebook Login per Facebook SDK
  if (providerSlug === 'facebook') {
    if (!config.facebookAppId) {
      throw new Error(
        lang === 'lt'
          ? 'Trūksta Facebook App ID arba Supabase nustatymų.'
          : 'Missing Facebook App ID or Supabase configuration.'
      );
    }
    await loadExternalScript('https://connect.facebook.net/en_US/sdk.js', 'data-kimo-fb-sdk');
    const FB = window.FB;
    if (!FB) {
      throw new Error('Facebook SDK unavailable');
    }

    FB.init({
      appId: config.facebookAppId,
      cookie: true,
      xfbml: false,
      version: 'v21.0'
    });

    const authResponse = await new Promise((resolve, reject) => {
      FB.login(
        (response) => {
          if (response?.authResponse?.accessToken) {
            resolve(response.authResponse);
          } else {
            reject(new Error('Facebook login cancelled or unauthorized'));
          }
        },
        { scope: 'public_profile,email' }
      );
    });

    const fbProfile = await new Promise((resolve, reject) => {
      FB.api(
        '/me',
        { fields: 'name,email,picture.type(large)', access_token: authResponse.accessToken },
        (me) => {
          if (!me || me.error) {
            reject(new Error(me?.error?.message || 'Failed to fetch Facebook profile'));
          } else {
            resolve(me);
          }
        }
      );
    });

    return {
      redirected: false,
      name: fbProfile.name || 'Facebook User',
      email: fbProfile.email || '',
      avatarUrl: fbProfile.picture?.data?.url || null
    };
  }

  throw new Error('Unsupported OAuth provider');
}

function loadGoogleMapsScript(apiKey) {
  return new Promise((resolve, reject) => {
    if (!apiKey) {
      reject(new Error('Missing Google Maps API key'));
      return;
    }
    if (window.google && window.google.maps) {
      resolve(window.google.maps);
      return;
    }

    const existingScript = document.querySelector('script[data-kimo-google-maps="true"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => {
        if (window.google && window.google.maps) resolve(window.google.maps);
        else reject(new Error('Google Maps failed to initialize'));
      });
      existingScript.addEventListener('error', () => reject(new Error('Google Maps script error')));
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.dataset.kimoGoogleMaps = 'true';
    script.onload = () => {
      if (window.google && window.google.maps) {
        resolve(window.google.maps);
      } else {
        reject(new Error('Google Maps object unavailable'));
      }
    };
    script.onerror = () => reject(new Error('Failed to load Google Maps JS API'));
    document.head.appendChild(script);
  });
}

async function geocodeVilniusAddress(address, fallbackLat, fallbackLng, apiKey) {
  const clean = address.trim();
  if (!clean) {
    return { lat: fallbackLat + 0.0012, lng: fallbackLng + 0.0014 };
  }

  const query = clean.toLowerCase().includes('vilnius') ? clean : `${clean}, Vilnius, Lithuania`;

  if (window.google && window.google.maps && window.google.maps.Geocoder) {
    try {
      const geocoder = new window.google.maps.Geocoder();
      const result = await new Promise((resolve, reject) => {
        geocoder.geocode({ address: query }, (results, status) => {
          if (status === 'OK' && results && results[0]?.geometry?.location) {
            resolve({
              lat: results[0].geometry.location.lat(),
              lng: results[0].geometry.location.lng()
            });
          } else {
            reject(new Error(status));
          }
        });
      });
      if (result && !Number.isNaN(result.lat) && !Number.isNaN(result.lng)) {
        return result;
      }
    } catch {
      // Pereiname prie REST / atsarginės logikos
    }
  }

  if (apiKey) {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`
      );
      if (res.ok) {
        const data = await res.json();
        const loc = data?.results?.[0]?.geometry?.location;
        if (loc && typeof loc.lat === 'number' && typeof loc.lng === 'number') {
          return { lat: loc.lat, lng: loc.lng };
        }
      }
    } catch {
      // Atsarginis poslinkis
    }
  }

  let hash = 0;
  for (let i = 0; i < clean.length; i += 1) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 1000;
  }
  const offsetLat = ((hash % 40) - 20) * 0.00025;
  const offsetLng = (((hash * 7) % 40) - 20) * 0.00035;
  return {
    lat: fallbackLat + offsetLat,
    lng: fallbackLng + offsetLng
  };
}

/**
 * Tikras Google Maps žemėlapio komponentas:
 * - naudoja jūsų Google Maps API raktą
 * - rodo tik jūsų orientacinę žymą (AŠ / ME) ir paieškos spindulio apskritimą
 * - rodo užsiėmimų taškus su kategorijų spalvomis (jokių kitų žmonių buvimo vietos taškų)
 */
function GoogleVilniusMap({
  apiKey,
  onSaveApiKey,
  lang,
  meLabel,
  meLat,
  meLng,
  radiusMeters,
  activities,
  selectedActivityId,
  onSelectActivity,
  onSelectMe,
  centerCoords
}) {
  const mapDivRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const circleRef = useRef(null);
  const meMarkerRef = useRef(null);
  const activityMarkersRef = useRef([]);

  const [mapsReady, setMapsReady] = useState(false);
  const [mapsError, setMapsError] = useState('');
  const [draftKey, setDraftKey] = useState(apiKey);

  useEffect(() => {
    setDraftKey(apiKey);
  }, [apiKey]);

  useEffect(() => {
    if (!apiKey) {
      setMapsReady(false);
      setMapsError('');
      return;
    }

    let cancelled = false;
    setMapsError('');

    loadGoogleMapsScript(apiKey)
      .then((maps) => {
        if (cancelled || !mapDivRef.current) return;
        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new maps.Map(mapDivRef.current, {
            center: { lat: centerCoords.lat, lng: centerCoords.lng },
            zoom: 14,
            disableDefaultUI: false,
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false
          });
        }
        setMapsReady(true);
      })
      .catch((err) => {
        if (!cancelled) {
          setMapsError(err?.message || 'Google Maps error');
          setMapsReady(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey]);

  useEffect(() => {
    if (!mapsReady || !mapInstanceRef.current || !window.google?.maps) return;
    mapInstanceRef.current.panTo({ lat: centerCoords.lat, lng: centerCoords.lng });
  }, [mapsReady, centerCoords.lat, centerCoords.lng]);

  useEffect(() => {
    if (!mapsReady || !mapInstanceRef.current || !window.google?.maps) return;
    const maps = window.google.maps;

    if (!circleRef.current) {
      circleRef.current = new maps.Circle({
        map: mapInstanceRef.current,
        center: { lat: meLat, lng: meLng },
        radius: radiusMeters,
        strokeColor: '#D95D39',
        strokeOpacity: 0.7,
        strokeWeight: 2,
        fillColor: '#D95D39',
        fillOpacity: 0.1
      });
    } else {
      circleRef.current.setCenter({ lat: meLat, lng: meLng });
      circleRef.current.setRadius(radiusMeters);
    }

    const meSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
      <circle cx="22" cy="22" r="19" fill="#1C1917" stroke="#FFFFFF" stroke-width="3"/>
      <text x="22" y="26" text-anchor="middle" fill="#FFFBEB" font-family="sans-serif" font-size="11" font-weight="800">${meLabel}</text>
    </svg>`;

    if (!meMarkerRef.current) {
      meMarkerRef.current = new maps.Marker({
        map: mapInstanceRef.current,
        position: { lat: meLat, lng: meLng },
        title: meLabel,
        zIndex: 999,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(meSvg)}`,
          scaledSize: new maps.Size(44, 44),
          anchor: new maps.Point(22, 22)
        }
      });
      meMarkerRef.current.addListener('click', () => {
        onSelectMe();
      });
    } else {
      meMarkerRef.current.setPosition({ lat: meLat, lng: meLng });
      meMarkerRef.current.setTitle(meLabel);
      meMarkerRef.current.setIcon({
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(meSvg)}`,
        scaledSize: new maps.Size(44, 44),
        anchor: new maps.Point(22, 22)
      });
    }
  }, [mapsReady, meLat, meLng, radiusMeters, meLabel, onSelectMe]);

  useEffect(() => {
    if (!mapsReady || !mapInstanceRef.current || !window.google?.maps) return;
    const maps = window.google.maps;

    activityMarkersRef.current.forEach((m) => m.setMap(null));
    activityMarkersRef.current = [];

    activities.forEach((act) => {
      const catObj = CATEGORIES.find((c) => c.id === act.categoryId) || CATEGORIES[0];
      const isSelected = selectedActivityId === act.id;
      const fill = isSelected ? '#1C1917' : catObj.pinColor;
      const pinSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44">
        <path d="M18 2C9.7 2 3 8.7 3 17c0 11.2 15 25 15 25s15-13.8 15-25C33 8.7 26.3 2 18 2z" fill="${fill}" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="18" cy="16" r="5.5" fill="#FFFFFF"/>
      </svg>`;

      const marker = new maps.Marker({
        map: mapInstanceRef.current,
        position: { lat: act.lat, lng: act.lng },
        title: lang === 'lt' ? act.titleLt : act.titleEn,
        zIndex: isSelected ? 500 : 100,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(pinSvg)}`,
          scaledSize: new maps.Size(isSelected ? 40 : 34, isSelected ? 48 : 42),
          anchor: new maps.Point(isSelected ? 20 : 17, isSelected ? 48 : 42)
        }
      });

      marker.addListener('click', () => {
        onSelectActivity(act.id);
      });

      activityMarkersRef.current.push(marker);
    });
  }, [mapsReady, activities, selectedActivityId, lang, onSelectActivity]);

  if (!apiKey || mapsError) {
    const t = UI_TEXT[lang];
    return (
      <div className="w-full h-full bg-[#FAF8F5] flex items-center justify-center p-5">
        <div className="w-full max-w-sm bg-white rounded-3xl p-5 border border-stone-200 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#D95D39]">
            <KeyRound className="w-5 h-5 shrink-0" />
            <h3 className="text-sm font-extrabold text-[#1C1917]">
              {mapsError ? mapsError : t.mapsKeyMissingTitle}
            </h3>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">{t.mapsKeyMissingDesc}</p>
          <input
            type="text"
            value={draftKey}
            onChange={(e) => setDraftKey(e.target.value)}
            placeholder={t.mapsKeyPlaceholder}
            className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] outline-none"
          />
          <button
            type="button"
            onClick={() => onSaveApiKey(draftKey.trim())}
            className="w-full py-2.5 rounded-2xl bg-[#D95D39] hover:bg-[#c24d2b] text-white text-xs font-bold transition cursor-pointer"
          >
            {t.mapsSaveKeyBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapDivRef} className="w-full h-full" />
      {!mapsReady && (
        <div className="absolute inset-0 bg-[#FAF8F5]/90 flex items-center justify-center text-xs font-bold text-stone-600">
          {UI_TEXT[lang].mapsLoading}
        </div>
      )}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.78-.07-1.54-.2-2.27H12v4.51h6.47c-.28 1.5-1.12 2.77-2.39 3.62v3.01h3.87c2.26-2.08 3.54-5.15 3.54-9.48z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.87-3.01c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.22v3.11C3.2 21.31 7.27 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.27c-.24-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.62H1.22A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.22 5.38l4.05-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.27 0 3.2 2.69 1.22 6.62l4.05 3.11c.95-2.85 3.6-4.98 6.73-4.98z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .597 23.403 0 22.675 0z" />
    </svg>
  );
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected render error'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#EFECE6] flex items-center justify-center p-4 font-sans text-[#1C1917]">
          <div className="max-w-md w-full bg-white rounded-3xl p-6 border border-rose-200 shadow-lg space-y-3">
            <h2 className="text-base font-extrabold text-rose-700">Render Error</h2>
            <p className="text-xs text-stone-600 break-words">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-2xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return <div className="contents">{this.props.children}</div>;
  }
}

export default function App() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('kimo_lang');
      if (saved === 'lt' || saved === 'en') return saved;
    }
    if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('en')) {
      return 'en';
    }
    return 'lt';
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('kimo_lang', lang);
    }
    if (typeof document !== 'undefined') {
      document.title = 'KIMO.';

      const kimoFaviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <rect width="64" height="64" rx="18" fill="#1C1917"/>
        <circle cx="48" cy="18" r="7" fill="#D95D39"/>
        <text x="14" y="45" fill="#FAF8F5" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="900">K</text>
      </svg>`;
      const faviconHref = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(kimoFaviconSvg)}`;

      document.querySelectorAll("link[rel*='icon']").forEach((el) => {
        el.type = 'image/svg+xml';
        el.href = faviconHref;
      });
      if (!document.querySelector("link[rel*='icon']")) {
        const link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/svg+xml';
        link.href = faviconHref;
        document.head.appendChild(link);
      }
    }
  }, [lang]);

  const t = UI_TEXT[lang] || UI_TEXT.lt;

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem('kimo_is_authenticated') === 'true';
    }
    return false;
  });
  const [authMode, setAuthMode] = useState('login');
  const [authProvider, setAuthProvider] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem('kimo_auth_provider') || '';
    }
    return '';
  });
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoadingProvider, setAuthLoadingProvider] = useState('');
  const [showAuthSettings, setShowAuthSettings] = useState(false);
  const [oauthConfig, setOauthConfig] = useState(() => resolveOAuthConfig());
  const [oauthDraft, setOauthDraft] = useState(() => resolveOAuthConfig());

  const [mapsApiKey, setMapsApiKey] = useState(() => resolveGoogleMapsApiKey());

  const [activeTab, setActiveTab] = useState('MAP');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [radiusMeters, setRadiusMeters] = useState(2500);
  const [showRadiusDrawer, setShowRadiusDrawer] = useState(false);

  const [profile, setProfile] = useState(() => {
    const defaultDistrict = VILNIUS_DISTRICTS[0];
    let savedTrust = { isVerified: true, verificationMethod: 'Vilnius GPS', reportsCount: 0 };
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const raw = window.localStorage.getItem('kimo_trust_state');
        if (raw) savedTrust = { ...savedTrust, ...JSON.parse(raw) };
      } catch {
        // ignore
      }
    }
    return {
      name: 'Ieva N.',
      districtId: defaultDistrict.id,
      lat: defaultDistrict.lat,
      lng: defaultDistrict.lng,
      avatarUrl: null,
      interests: ['social', 'active', 'creative'],
      bioLt: 'Mėgstu ramius pasivaikščiojimus, kavą su kaimynais ir kūrybines veiklas Vilniuje.',
      bioEn: 'Enjoy neighborhood coffee chats, walks around Vilnius, and creative meetups.',
      privacyStrict: true,
      isVerified: savedTrust.reportsCount >= 3 ? false : savedTrust.isVerified,
      verificationMethod: savedTrust.verificationMethod,
      reportsCount: savedTrust.reportsCount,
      inviteCode: 'KIMO-VILNIUS'
    };
  });
  const [profileDraft, setProfileDraft] = useState(profile);
  const [inviteCodeInput, setInviteCodeInput] = useState('');
  const [isVerifyingGps, setIsVerifyingGps] = useState(false);
  const [blockedHosts, setBlockedHosts] = useState([]);
  const [reportedHosts, setReportedHosts] = useState({});

  const [mapCenter, setMapCenter] = useState({
    lat: profile.lat,
    lng: profile.lng
  });
  const [selectedActivityId, setSelectedActivityId] = useState(null);
  const [showMeCard, setShowMeCard] = useState(false);

  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [joinedIds, setJoinedIds] = useState({});
  const [showOriginalIds, setShowOriginalIds] = useState({});
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [chatInput, setChatInput] = useState('');

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [editingActivityId, setEditingActivityId] = useState(null);
  const [newPostLang, setNewPostLang] = useState('lt');
  const [newCategory, setNewCategory] = useState('social');
  const [newTitle, setNewTitle] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newStartDate, setNewStartDate] = useState(TODAY_ISO);
  const [newStartTime, setNewStartTime] = useState('18:30');
  const [newDurationId, setNewDurationId] = useState('1h');
  const [newEndDate, setNewEndDate] = useState(TOMORROW_ISO);
  const [newMaxSpots, setNewMaxSpots] = useState(6);
  const [newVerifiedOnly, setNewVerifiedOnly] = useState(true);
  const [newDesc, setNewDesc] = useState('');
  const [formError, setFormError] = useState('');
  const [isGeocoding, setIsGeocoding] = useState(false);

  const [toast, setToast] = useState('');
  const photoInputRef = useRef(null);

  const notify = (msg) => {
    setToast(msg);
  };

  const handleSaveOAuthConfig = (e) => {
    e.preventDefault();
    const cleaned = {
      supabaseUrl: oauthDraft.supabaseUrl.trim(),
      supabaseAnonKey: oauthDraft.supabaseAnonKey.trim(),
      googleClientId: oauthDraft.googleClientId.trim(),
      facebookAppId: oauthDraft.facebookAppId.trim()
    };
    setOauthConfig(cleaned);
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('kimo_oauth_config', JSON.stringify(cleaned));
    }
    setAuthError('');
    setShowAuthSettings(false);
    notify(lang === 'lt' ? 'OAuth nustatymai išsaugoti!' : 'OAuth settings saved!');
  };

  // Jei grįžtama iš Supabase OAuth redirecto su #access_token arba ?code= (PKCE)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const searchParams = new URLSearchParams(window.location.search || '');
    const hashRaw = (window.location.hash || '').replace(/^#/, '');
    const hashParams = new URLSearchParams(hashRaw);

    const oauthErr =
      searchParams.get('error_description') ||
      searchParams.get('error') ||
      hashParams.get('error_description') ||
      hashParams.get('error');

    if (oauthErr) {
      setAuthError(decodeURIComponent(oauthErr.replace(/\+/g, ' ')));
      window.history.replaceState(null, '', window.location.pathname);
      return;
    }

    const cleanUrl = oauthConfig.supabaseUrl.replace(/\/+$/, '');
    if (!cleanUrl || !oauthConfig.supabaseAnonKey) return;

    const completeSupabaseUser = (user) => {
      if (!user) return;
      const providerRaw =
        user.app_metadata?.provider ||
        (Array.isArray(user.app_metadata?.providers) ? user.app_metadata.providers[0] : 'OAuth');
      const providerLower = String(providerRaw).toLowerCase();
      const label =
        providerLower === 'facebook'
          ? 'Facebook'
          : providerLower === 'google'
          ? 'Google'
          : String(providerRaw);
      const fullName =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email ||
        'Kaimynas';
      const avatarUrl =
        user.user_metadata?.avatar_url || user.user_metadata?.picture || null;

      setAuthProvider(label);
      if (window.localStorage) {
        window.localStorage.setItem('kimo_is_authenticated', 'true');
        window.localStorage.setItem('kimo_auth_provider', label);
      }
      setProfile((prev) => ({
        ...prev,
        name: fullName,
        avatarUrl: avatarUrl || prev.avatarUrl
      }));
      setProfileDraft((prev) => ({
        ...prev,
        name: fullName,
        avatarUrl: avatarUrl || prev.avatarUrl
      }));
      setIsAuthenticated(true);
      window.history.replaceState(null, '', window.location.pathname);
    };

    const code = searchParams.get('code');
    if (code) {
      const codeVerifier = window.localStorage?.getItem('kimo_pkce_code_verifier') || '';
      setAuthLoadingProvider('OAuth');
      fetch(`${cleanUrl}/auth/v1/token?grant_type=pkce`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: oauthConfig.supabaseAnonKey
        },
        body: JSON.stringify({
          auth_code: code,
          code_verifier: codeVerifier
        })
      })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error('PKCE exchange failed'))))
        .then((tokenData) => {
          window.localStorage?.removeItem('kimo_pkce_code_verifier');
          if (tokenData?.user) {
            completeSupabaseUser(tokenData.user);
            return null;
          }
          const token = tokenData?.access_token;
          if (!token) throw new Error('Missing access token');
          return fetch(`${cleanUrl}/auth/v1/user`, {
            headers: {
              Authorization: `Bearer ${token}`,
              apikey: oauthConfig.supabaseAnonKey
            }
          }).then((r) => (r.ok ? r.json() : null));
        })
        .then((user) => {
          if (user) completeSupabaseUser(user);
        })
        .catch(() => {
          setAuthError(
            lang === 'lt'
              ? 'Nepavyko užbaigti Supabase OAuth prisijungimo.'
              : 'Failed to complete Supabase OAuth sign-in.'
          );
        })
        .finally(() => {
          setAuthLoadingProvider('');
        });
      return;
    }

    const accessToken = hashParams.get('access_token');
    if (!accessToken) return;

    fetch(`${cleanUrl}/auth/v1/user`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: oauthConfig.supabaseAnonKey
      }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((user) => {
        if (user) completeSupabaseUser(user);
      })
      .catch(() => {
        setAuthError(
          lang === 'lt'
            ? 'Nepavyko gauti naudotojo paskyros iš Supabase.'
            : 'Failed to load user profile from Supabase.'
        );
      });
  }, [oauthConfig.supabaseUrl, oauthConfig.supabaseAnonKey, lang]);

  const handleSocialAuth = async (provider) => {
    setAuthError('');
    setAuthLoadingProvider(provider);
    try {
      const result = await triggerRealOAuthLogin(provider, oauthConfig, lang);
      if (result?.redirected) return;

      const resolvedName = result?.name || `${provider} User`;
      const resolvedAvatar = result?.avatarUrl || null;
      setAuthProvider(provider);
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('kimo_is_authenticated', 'true');
        window.localStorage.setItem('kimo_auth_provider', provider);
      }
      setProfile((prev) => ({
        ...prev,
        name: resolvedName,
        avatarUrl: resolvedAvatar || prev.avatarUrl
      }));
      setProfileDraft((prev) => ({
        ...prev,
        name: resolvedName,
        avatarUrl: resolvedAvatar || prev.avatarUrl
      }));
      setIsAuthenticated(true);
      notify(
        lang === 'lt'
          ? `${authMode === 'register' ? 'Paskyra sukurta' : 'Prisijungta'} per ${provider}!`
          : `${authMode === 'register' ? 'Signed up' : 'Signed in'} with ${provider}!`
      );
    } catch (err) {
      setAuthError(err?.message || 'OAuth login failed');
    } finally {
      setAuthLoadingProvider('');
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    const cleanedEmail = authEmail.trim();
    if (!cleanedEmail || !authPassword) return;

    // Jei sukonfigūruotas Supabase, naudojame tikrą Supabase Auth el. pašto endpointą
    if (oauthConfig.supabaseUrl && oauthConfig.supabaseAnonKey) {
      setAuthLoadingProvider('Email');
      try {
        const cleanUrl = oauthConfig.supabaseUrl.replace(/\/+$/, '');
        const endpoint =
          authMode === 'register'
            ? `${cleanUrl}/auth/v1/signup`
            : `${cleanUrl}/auth/v1/token?grant_type=password`;

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: oauthConfig.supabaseAnonKey
          },
          body: JSON.stringify({ email: cleanedEmail, password: authPassword })
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error_description || data?.msg || data?.message || 'Auth error');
        }

        const userObj = data.user || data;
        const fullName =
          userObj?.user_metadata?.full_name ||
          cleanedEmail.split('@')[0] ||
          'Kaimynas';
        setAuthProvider('Email');
        setProfile((prev) => ({ ...prev, name: fullName }));
        setProfileDraft((prev) => ({ ...prev, name: fullName }));
        setIsAuthenticated(true);
      } catch (err) {
        setAuthError(err?.message || 'Email authentication failed');
      } finally {
        setAuthLoadingProvider('');
      }
      return;
    }

    const derivedName = cleanedEmail.split('@')[0].replace(/[._-]+/g, ' ');
    const formattedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    setAuthProvider('Email');
    setProfile((prev) => ({ ...prev, name: formattedName }));
    setProfileDraft((prev) => ({ ...prev, name: formattedName }));
    setIsAuthenticated(true);
    notify(
      lang === 'lt'
        ? `${authMode === 'register' ? 'Registracija sėkminga' : 'Sėkmingai prisijungėte'}!`
        : `${authMode === 'register' ? 'Registration complete' : 'Welcome back'}!`
    );
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem('kimo_is_authenticated');
      window.localStorage.removeItem('kimo_auth_provider');
    }
    setIsAuthenticated(false);
    setAuthMode('login');
    setAuthError('');
  };

  const handleSaveMapsKey = (keyVal) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      if (keyVal) {
        window.localStorage.setItem('kimo_google_maps_api_key', keyVal);
      } else {
        window.localStorage.removeItem('kimo_google_maps_api_key');
      }
    }
    setMapsApiKey(keyVal);
  };

  const enrichedActivities = useMemo(() => {
    return activities
      .filter((item) => !blockedHosts.includes(item.hostName) && (reportedHosts[item.hostName] || 0) < 3)
      .map((item) => {
        const distance = calculateDistanceMeters(profile.lat, profile.lng, item.lat, item.lng);
        const displayLang = showOriginalIds[item.id] ? item.originalLang : lang;
        const scheduleText = formatScheduleLabel(
          {
            startDate: item.startDate,
            startTime: item.startTime,
            durationId: item.durationId,
            endDate: item.endDate
          },
          displayLang
        );
        const canSeeExactAddress =
          item.isMine || Boolean(joinedIds[item.id]) || !item.verifiedOnly;
        return {
          ...item,
          distance,
          displayLang,
          isShowingOriginal: Boolean(showOriginalIds[item.id]),
          title: displayLang === 'lt' ? item.titleLt : item.titleEn,
          description: displayLang === 'lt' ? item.descLt : item.descEn,
          district: lang === 'lt' ? item.districtLt : item.districtEn,
          displayAddress: canSeeExactAddress
            ? item.address
            : `${lang === 'lt' ? item.districtLt : item.districtEn}, Vilnius`,
          isAddressLocked: !canSeeExactAddress,
          timeLabel: scheduleText
        };
      })
      .sort((a, b) => a.distance - b.distance);
  }, [activities, blockedHosts, reportedHosts, profile.lat, profile.lng, lang, showOriginalIds, joinedIds]);

  const filteredActivities = useMemo(() => {
    return enrichedActivities.filter((item) => {
      const catMatches = selectedCategory === 'all' || item.categoryId === selectedCategory;
      const distMatches = item.distance <= radiusMeters;
      return catMatches && distMatches;
    });
  }, [enrichedActivities, selectedCategory, radiusMeters]);

  const selectedActivity = useMemo(
    () => filteredActivities.find((a) => a.id === selectedActivityId) || null,
    [filteredActivities, selectedActivityId]
  );

  const myActivities = useMemo(
    () => enrichedActivities.filter((a) => a.isMine),
    [enrichedActivities]
  );

  const unreadCount = useMemo(
    () => threads.reduce((acc, th) => acc + (th.unread || 0), 0),
    [threads]
  );

  const activeThread = useMemo(
    () => threads.find((th) => th.id === activeThreadId) || null,
    [threads, activeThreadId]
  );

  const getCategoryMeta = (catId) => {
    return CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
  };

  const getCategoryLabel = (catId) => {
    const found = getCategoryMeta(catId);
    return found ? found[lang] : catId;
  };

  const openCreateModal = () => {
    setEditingActivityId(null);
    setFormError('');
    setNewPostLang(lang);
    setNewCategory('social');
    setNewTitle('');
    setNewAddress('');
    setNewStartDate(TODAY_ISO);
    setNewStartTime('18:30');
    setNewDurationId('1h');
    setNewEndDate(TOMORROW_ISO);
    setNewMaxSpots(6);
    setNewVerifiedOnly(true);
    setNewDesc('');
    setIsNewModalOpen(true);
  };

  const openEditModal = (act) => {
    setEditingActivityId(act.id);
    setFormError('');
    setNewPostLang(act.originalLang || lang);
    setNewCategory(act.categoryId);
    setNewTitle(act.originalLang === 'lt' ? act.titleLt : act.titleEn);
    setNewAddress(act.address || '');
    setNewStartDate(act.startDate || TODAY_ISO);
    setNewStartTime(act.startTime || '18:30');
    setNewDurationId(act.durationId || '1h');
    setNewEndDate(act.endDate || addDaysIso(act.startDate || TODAY_ISO, 1));
    setNewMaxSpots(act.maxSpots || 6);
    setNewVerifiedOnly(act.verifiedOnly !== false);
    setNewDesc(act.originalLang === 'lt' ? act.descLt : act.descEn);
    setIsNewModalOpen(true);
  };

  const handleDeleteActivity = (actId) => {
    setActivities((prev) => prev.filter((a) => a.id !== actId));
    if (selectedActivityId === actId) {
      setSelectedActivityId(null);
    }
    notify(t.deletedToast);
  };

  const toggleOriginalPost = (id) => {
    setShowOriginalIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const persistTrustState = (nextTrust) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('kimo_trust_state', JSON.stringify(nextTrust));
    }
  };

  const handleVerifyNeighborhoodGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setProfile((prev) => {
        const updated = { ...prev, isVerified: true, verificationMethod: 'Vilnius District' };
        persistTrustState({ isVerified: true, verificationMethod: 'Vilnius District', reportsCount: updated.reportsCount || 0 });
        return updated;
      });
      notify(t.gpsVerifiedToast);
      return;
    }

    setIsVerifyingGps(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsVerifyingGps(false);
        const { latitude, longitude } = pos.coords;
        if (isInsideVilniusBounds(latitude, longitude)) {
          setProfile((prev) => {
            const updated = {
              ...prev,
              lat: latitude,
              lng: longitude,
              isVerified: true,
              verificationMethod: 'Vilnius GPS'
            };
            persistTrustState({ isVerified: true, verificationMethod: 'Vilnius GPS', reportsCount: updated.reportsCount || 0 });
            return updated;
          });
          setMapCenter({ lat: latitude, lng: longitude });
          notify(t.gpsVerifiedToast);
        } else {
          notify(t.gpsOutsideError);
        }
      },
      () => {
        setIsVerifyingGps(false);
        notify(t.gpsOutsideError);
      },
      { timeout: 8000 }
    );
  };

  const handleApplyInviteCode = (e) => {
    e.preventDefault();
    const cleaned = inviteCodeInput.trim().toUpperCase();
    if (!cleaned) return;
    if (VALID_INVITE_CODES.includes(cleaned)) {
      setProfile((prev) => {
        const updated = {
          ...prev,
          isVerified: true,
          verificationMethod: `Invite (${cleaned})`
        };
        persistTrustState({ isVerified: true, verificationMethod: updated.verificationMethod, reportsCount: updated.reportsCount || 0 });
        return updated;
      });
      setInviteCodeInput('');
      notify(t.gpsVerifiedToast);
    } else {
      notify(lang === 'lt' ? 'Neteisingas kvietimo kodas.' : 'Invalid invite code.');
    }
  };

  const handleReportHost = (hostName) => {
    setReportedHosts((prev) => {
      const nextCount = (prev[hostName] || 0) + 1;
      return { ...prev, [hostName]: nextCount };
    });
    notify(t.reportedToast);
  };

  const handleBlockHost = (hostName) => {
    setBlockedHosts((prev) => (prev.includes(hostName) ? prev : [...prev, hostName]));
    setSelectedActivityId(null);
    setActiveThreadId(null);
    notify(t.blockedToast);
  };

  const handleJoinOrMessageActivity = (activity) => {
    if (activity.verifiedOnly && !profile.isVerified) {
      notify(t.joinBlockedToast);
      setActiveTab('PROFILE');
      return;
    }

    const alreadyJoined = Boolean(joinedIds[activity.id]);

    if (!alreadyJoined) {
      setJoinedIds((prev) => ({ ...prev, [activity.id]: true }));
      setActivities((prev) =>
        prev.map((a) =>
          a.id === activity.id ? { ...a, attendees: Math.min(a.maxSpots, a.attendees + 1) } : a
        )
      );
    }

    const existing = threads.find((th) => th.activityId === activity.id);
    if (existing) {
      setThreads((prev) =>
        prev.map((th) => (th.id === existing.id ? { ...th, unread: 0 } : th))
      );
      setActiveThreadId(existing.id);
      setActiveTab('MESSAGES');
      return;
    }

    const scheduleLt = formatScheduleLabel(activity, 'lt');
    const scheduleEn = formatScheduleLabel(activity, 'en');
    const introTextLt = `${UI_TEXT.lt.joinedIntroPrefix} „${activity.titleLt}“ (${scheduleLt}).`;
    const introTextEn = `${UI_TEXT.en.joinedIntroPrefix} "${activity.titleEn}" (${scheduleEn}).`;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newThread = {
      id: `thread-${Date.now()}`,
      activityId: activity.id,
      hostName: activity.hostName,
      hostAvatar: activity.hostAvatar,
      activityTitleLt: activity.titleLt,
      activityTitleEn: activity.titleEn,
      unread: 0,
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'me',
          textLt: introTextLt,
          textEn: introTextEn,
          time: nowTime
        },
        {
          id: `msg-${Date.now() + 1}`,
          sender: 'host',
          textLt: `Labas, ${profile.name}! Puiku, kad prisijungi – susitinkame adresu ${activity.address}.`,
          textEn: `Hi ${profile.name}! Awesome that you are joining—see you at ${activity.address}.`,
          time: nowTime
        }
      ]
    };

    setThreads((prev) => [newThread, ...prev]);
    setActiveThreadId(newThread.id);
    setActiveTab('MESSAGES');
  };

  const handleSendMessage = (e, presetText) => {
    if (e) e.preventDefault();
    const content = (presetText ?? chatInput).trim();
    if (!content || !activeThreadId) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setThreads((prev) =>
      prev.map((th) =>
        th.id === activeThreadId
          ? {
              ...th,
              messages: [
                ...th.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  textLt: content,
                  textEn: content,
                  time: nowTime
                }
              ]
            }
          : th
      )
    );
    if (!presetText) {
      setChatInput('');
    }
  };

  const handleSaveActivity = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setFormError(lang === 'lt' ? 'Įveskite pavadinimą.' : 'Please enter a title.');
      return;
    }

    const districtObj =
      VILNIUS_DISTRICTS.find((d) => d.id === profile.districtId) || VILNIUS_DISTRICTS[0];
    const cleanTitle = newTitle.trim();
    const cleanAddr = newAddress.trim() || 'Vytenio g., Naujamiestis, Vilnius';
    const cleanDesc =
      newDesc.trim() ||
      (newPostLang === 'lt'
        ? 'Atviras kaimyniškas užsiėmimas Vilniuje – kviečiame prisijungti!'
        : 'Open neighborhood activity in Vilnius—come join us!');
    const safeEndDate =
      newDurationId === 'multiday'
        ? newEndDate && newEndDate >= newStartDate
          ? newEndDate
          : addDaysIso(newStartDate, 1)
        : newStartDate;

    const initials =
      profile.name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase() || 'AŠ';

    if (editingActivityId) {
      const existingAct = activities.find((a) => a.id === editingActivityId);
      let coords = {
        lat: existingAct?.lat ?? profile.lat,
        lng: existingAct?.lng ?? profile.lng
      };
      if (existingAct && existingAct.address !== cleanAddr) {
        setIsGeocoding(true);
        coords = await geocodeVilniusAddress(cleanAddr, profile.lat, profile.lng, mapsApiKey);
        setIsGeocoding(false);
      }

      setActivities((prev) =>
        prev.map((a) =>
          a.id === editingActivityId
            ? {
                ...a,
                originalLang: newPostLang,
                categoryId: newCategory,
                titleLt: cleanTitle,
                titleEn: cleanTitle,
                descLt: cleanDesc,
                descEn: cleanDesc,
                address: cleanAddr,
                startDate: newStartDate,
                startTime: newStartTime,
                durationId: newDurationId,
                endDate: safeEndDate,
                maxSpots: Number(newMaxSpots) || 6,
                verifiedOnly: newVerifiedOnly,
                hostName: profile.name,
                hostAvatar: initials,
                hostPhoto: profile.avatarUrl,
                lat: coords.lat,
                lng: coords.lng
              }
            : a
        )
      );

      setSelectedActivityId(editingActivityId);
      setMapCenter({ lat: coords.lat, lng: coords.lng });
      setEditingActivityId(null);
      setIsNewModalOpen(false);
      notify(t.updatedToast);
      return;
    }

    setIsGeocoding(true);
    const coords = await geocodeVilniusAddress(cleanAddr, profile.lat, profile.lng, mapsApiKey);
    setIsGeocoding(false);

    const created = {
      id: `act-${Date.now()}`,
      originalLang: newPostLang,
      categoryId: newCategory,
      titleLt: cleanTitle,
      titleEn: cleanTitle,
      descLt: cleanDesc,
      descEn: cleanDesc,
      address: cleanAddr,
      districtLt: districtObj.lt.split(',')[0],
      districtEn: districtObj.en.split(',')[0],
      startDate: newStartDate,
      startTime: newStartTime,
      durationId: newDurationId,
      endDate: safeEndDate,
      hostName: profile.name,
      hostAvatar: initials,
      hostPhoto: profile.avatarUrl,
      hostVerified: profile.isVerified,
      verifiedOnly: newVerifiedOnly,
      attendees: 1,
      maxSpots: Number(newMaxSpots) || 6,
      lat: coords.lat,
      lng: coords.lng,
      isMine: true
    };

    setActivities((prev) => [created, ...prev]);
    setSelectedActivityId(created.id);
    setShowMeCard(false);
    setMapCenter({ lat: coords.lat, lng: coords.lng });

    const dist = calculateDistanceMeters(profile.lat, profile.lng, coords.lat, coords.lng);
    if (dist > radiusMeters) {
      setRadiusMeters(Math.min(5000, Math.max(dist + 300, radiusMeters)));
    }
    if (selectedCategory !== 'all' && selectedCategory !== created.categoryId) {
      setSelectedCategory('all');
    }

    setFormError('');
    setIsNewModalOpen(false);
    setActiveTab('MAP');
    notify(t.createdToast);
  };

  const handleProfilePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfileDraft((prev) => ({ ...prev, avatarUrl: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const districtObj =
      VILNIUS_DISTRICTS.find((d) => d.id === profileDraft.districtId) || VILNIUS_DISTRICTS[0];
    const cleanName = profileDraft.name.trim() || (lang === 'lt' ? 'Kaimynas' : 'Neighbor');
    const initials =
      cleanName
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase() || 'AŠ';

    const updated = {
      ...profileDraft,
      name: cleanName,
      lat: districtObj.lat,
      lng: districtObj.lng
    };
    setProfile(updated);
    setProfileDraft(updated);
    setActivities((prev) =>
      prev.map((a) =>
        a.isMine
          ? {
              ...a,
              hostName: cleanName,
              hostAvatar: initials,
              hostPhoto: updated.avatarUrl
            }
          : a
      )
    );
    setMapCenter({ lat: districtObj.lat, lng: districtObj.lng });
    notify(t.profileSaved);
  };

  const toggleDraftInterest = (catId) => {
    setProfileDraft((prev) => {
      const exists = prev.interests.includes(catId);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((id) => id !== catId)
          : [...prev.interests, catId]
      };
    });
  };

  const showCategoryBar = activeTab === 'MAP' || activeTab === 'FEED';

  const renderContent = () => {
    if (!isAuthenticated) {
      return (
        <div className="min-h-screen w-full bg-[#EFECE6] flex justify-center items-center sm:p-4 font-sans text-[#1C1917]">
          <div className="w-full max-w-md min-h-screen sm:min-h-0 sm:h-[850px] bg-[#FAF8F5] sm:rounded-[34px] sm:shadow-2xl sm:border sm:border-stone-200/90 flex flex-col justify-between p-6 overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D95D39]" />
                <span className="text-lg font-extrabold tracking-tight text-[#1C1917]">
                  KIMO<span className="text-[#D95D39]">.</span>
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-orange-50 text-[#D95D39] border border-orange-200/70">
                  Vilnius
                </span>
              </div>

              <div
                role="group"
                aria-label="Language switcher"
                className="flex items-center bg-stone-100 p-0.5 rounded-full border border-stone-200/80"
              >
                <button
                  type="button"
                  onClick={() => setLang('lt')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                    lang === 'lt' ? 'bg-[#1C1917] text-white' : 'text-stone-600'
                  }`}
                >
                  LT
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                    lang === 'en' ? 'bg-[#1C1917] text-white' : 'text-stone-600'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="my-auto py-4 space-y-4">
              <div className="text-center space-y-1">
                <h1 className="text-2xl font-extrabold text-[#1C1917]">
                  {authMode === 'login' ? t.authLoginTab : t.authRegisterTab}
                </h1>
                <p className="text-xs text-stone-500">
                  {authMode === 'login' ? t.authSubtitle : t.authRegisterSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-2xl border border-stone-200/70">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    authMode === 'login' ? 'bg-white text-[#1C1917] shadow-2xs' : 'text-stone-500'
                  }`}
                >
                  {t.authLoginTab}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    authMode === 'register'
                      ? 'bg-white text-[#1C1917] shadow-2xs'
                      : 'text-stone-500'
                  }`}
                >
                  {t.authRegisterTab}
                </button>
              </div>

              {/* Google ir Facebook prisijungimo / registracijos mygtukai */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={Boolean(authLoadingProvider)}
                  onClick={() => handleSocialAuth('Google')}
                  className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-stone-50 disabled:opacity-60 border border-stone-200 text-xs font-bold text-[#1C1917] flex items-center justify-center gap-2.5 shadow-2xs transition cursor-pointer"
                >
                  <GoogleIcon />
                  <span>
                    {authLoadingProvider === 'Google' ? t.authConnecting : t.googleAuthBtn}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={Boolean(authLoadingProvider)}
                  onClick={() => handleSocialAuth('Facebook')}
                  className="w-full py-3 px-4 rounded-2xl bg-[#1877F2] hover:bg-[#1565D8] disabled:opacity-60 text-xs font-bold text-white flex items-center justify-center gap-2.5 shadow-2xs transition cursor-pointer"
                >
                  <FacebookIcon />
                  <span>
                    {authLoadingProvider === 'Facebook' ? t.authConnecting : t.facebookAuthBtn}
                  </span>
                </button>
              </div>

              {authError && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 space-y-1">
                  <p className="font-bold">{t.authErrorTitle}</p>
                  <p className="text-[11px] leading-snug">{authError}</p>
                  <p className="text-[11px] text-rose-600/90 leading-snug">{t.authConfigHint}</p>
                </div>
              )}

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAuthSettings((prev) => !prev)}
                  className="text-[11px] font-bold text-[#D95D39] hover:underline cursor-pointer"
                >
                  {t.authClientConfigTitle}
                </button>
              </div>

              {showAuthSettings && (
                <form
                  onSubmit={handleSaveOAuthConfig}
                  className="bg-white p-4 rounded-3xl border border-orange-200 space-y-2.5"
                >
                  <p className="text-[11px] font-extrabold text-[#1C1917]">
                    {t.authClientConfigTitle}
                  </p>
                  <input
                    type="text"
                    value={oauthDraft.supabaseUrl}
                    onChange={(e) =>
                      setOauthDraft((prev) => ({ ...prev, supabaseUrl: e.target.value }))
                    }
                    placeholder={t.authSupabaseUrlPh}
                    className="w-full px-3 py-2 rounded-xl bg-stone-100 text-xs outline-none"
                  />
                  <input
                    type="password"
                    value={oauthDraft.supabaseAnonKey}
                    onChange={(e) =>
                      setOauthDraft((prev) => ({ ...prev, supabaseAnonKey: e.target.value }))
                    }
                    placeholder={t.authSupabaseKeyPh}
                    className="w-full px-3 py-2 rounded-xl bg-stone-100 text-xs outline-none"
                  />
                  <input
                    type="text"
                    value={oauthDraft.googleClientId}
                    onChange={(e) =>
                      setOauthDraft((prev) => ({ ...prev, googleClientId: e.target.value }))
                    }
                    placeholder={t.authGoogleClientIdPh}
                    className="w-full px-3 py-2 rounded-xl bg-stone-100 text-xs outline-none"
                  />
                  <input
                    type="text"
                    value={oauthDraft.facebookAppId}
                    onChange={(e) =>
                      setOauthDraft((prev) => ({ ...prev, facebookAppId: e.target.value }))
                    }
                    placeholder={t.authFacebookAppIdPh}
                    className="w-full px-3 py-2 rounded-xl bg-stone-100 text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-2xl bg-[#D95D39] hover:bg-[#c24d2b] text-white text-xs font-bold cursor-pointer"
                  >
                    {t.authSaveConfigBtn}
                  </button>
                </form>
              )}

              <div className="relative py-1 flex items-center justify-center">
                <div className="border-t border-stone-200 w-full" />
                <span className="bg-[#FAF8F5] px-3 text-[11px] font-semibold text-stone-400 uppercase">
                  {lang === 'lt' ? 'arba' : 'or'}
                </span>
                <div className="border-t border-stone-200 w-full" />
              </div>

              <form
                onSubmit={handleEmailAuth}
                className="bg-white p-4 rounded-3xl border border-stone-200/80 space-y-3"
              >
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="ieva@kaimynas.lt"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.passwordLabel}
                  </label>
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white text-xs font-bold transition cursor-pointer"
                >
                  {authMode === 'login' ? t.emailLoginBtn : t.emailRegisterBtn}
                </button>
              </form>
            </div>

            <p className="text-[11px] text-center text-stone-400">{t.privacyNote}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen w-full bg-[#EFECE6] flex justify-center items-center sm:p-4 font-sans text-[#1C1917]">
        <div className="w-full max-w-md h-screen sm:h-[850px] bg-[#FAF8F5] sm:rounded-[34px] sm:shadow-2xl sm:border sm:border-stone-200/90 flex flex-col overflow-hidden relative">
          <header className="bg-white border-b border-stone-200/80 z-20 shrink-0">
            <div className="px-4 py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D95D39]" />
                  <h1 className="text-lg font-extrabold tracking-tight text-[#1C1917]">
                    KIMO<span className="text-[#D95D39]">.</span>
                  </h1>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-orange-50 text-[#D95D39] border border-orange-200/70">
                    Vilnius
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 truncate mt-0.5">{t.brandSub}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  role="group"
                  aria-label="Language switcher"
                  className="flex items-center bg-stone-100 p-0.5 rounded-full border border-stone-200/80"
                >
                  <button
                    type="button"
                    onClick={() => setLang('lt')}
                    className={`px-2 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                      lang === 'lt'
                        ? 'bg-[#1C1917] text-white shadow-2xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    LT
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#1C1917] text-white shadow-2xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    EN
                  </button>
                </div>

                {(activeTab === 'MAP' || activeTab === 'FEED') && (
                  <button
                    type="button"
                    onClick={() => setShowRadiusDrawer((prev) => !prev)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                      showRadiusDrawer
                        ? 'bg-orange-50 border-[#D95D39] text-[#D95D39]'
                        : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>{formatDistance(radiusMeters)}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={openCreateModal}
                  className="px-3 py-1.5 rounded-full bg-[#D95D39] hover:bg-[#c24d2b] active:scale-[0.98] text-white text-xs font-bold shadow-xs transition cursor-pointer"
                >
                  {t.addPost}
                </button>
              </div>
            </div>

            {showRadiusDrawer && (activeTab === 'MAP' || activeTab === 'FEED') && (
              <div className="px-4 py-3 bg-[#FAF8F5] border-t border-stone-200/70 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-700">{t.radiusLabel}</span>
                  <span className="font-extrabold text-[#D95D39]">
                    {formatDistance(radiusMeters)}
                  </span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={5000}
                  step={100}
                  value={radiusMeters}
                  onChange={(e) => setRadiusMeters(Number(e.target.value))}
                  className="w-full accent-[#D95D39] cursor-pointer"
                />
                <div className="flex items-start gap-1.5 text-[11px] text-stone-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0 mt-0.5" />
                  <span>{t.privacyNote}</span>
                </div>
              </div>
            )}

            {/* Kategorijų juosta rodoma tik Žemėlapio ir Srauto skirtukuose */}
            {showCategoryBar && (
              <div className="px-3 py-2 border-t border-stone-100 bg-white flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                        isActive ? cat.pillActive : cat.pillIdle
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? 'bg-white' : cat.dot
                        }`}
                      />
                      <span>{cat[lang]}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </header>

          {/* PRANEŠIMŲ JUOSTA (TOAST) */}
          {toast && (
            <div className="mx-3 mt-2 px-3.5 py-2 rounded-2xl bg-[#1C1917] text-amber-50 text-xs font-semibold flex items-center justify-between gap-2 shadow-md z-30 shrink-0">
              <span>{toast}</span>
              <button
                type="button"
                onClick={() => setToast('')}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

        {/* PAGRINDINĖ TURINIO ERDVĖ */}
        <main className="flex-1 relative overflow-hidden flex flex-col">
          {/* 1. GOOGLE MAPS ŽEMĖLAPIS */}
          {activeTab === 'MAP' && (
            <div className="relative flex-1 w-full h-full">
              <GoogleVilniusMap
                apiKey={mapsApiKey}
                onSaveApiKey={handleSaveMapsKey}
                lang={lang}
                meLabel={t.mePinLabel}
                meLat={profile.lat}
                meLng={profile.lng}
                radiusMeters={radiusMeters}
                activities={filteredActivities}
                selectedActivityId={selectedActivityId}
                onSelectActivity={(id) => {
                  setSelectedActivityId(id);
                  setShowMeCard(false);
                }}
                onSelectMe={() => {
                  setSelectedActivityId(null);
                  setShowMeCard(true);
                }}
                centerCoords={mapCenter}
              />

              {mapsApiKey && (
                <button
                  type="button"
                  onClick={() => {
                    setMapCenter({ lat: profile.lat, lng: profile.lng });
                    setShowMeCard(true);
                    setSelectedActivityId(null);
                  }}
                  className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 backdrop-blur-xs text-[#1C1917] text-xs font-bold shadow-md border border-stone-200 hover:bg-stone-50 cursor-pointer"
                >
                  <LocateFixed className="w-3.5 h-3.5 text-[#D95D39]" />
                  <span>{t.centerOnMe}</span>
                </button>
              )}

              {showMeCard && !selectedActivity && (
                <div className="absolute bottom-3 left-3 right-3 z-30 bg-white/98 backdrop-blur-md rounded-3xl p-4 shadow-xl border border-stone-200/90">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#1C1917] text-amber-50">
                        {t.mePinLabel}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#1C1917]">{t.meCardTitle}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowMeCard(false)}
                      className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-stone-600 mt-1.5">
                    {VILNIUS_DISTRICTS.find((d) => d.id === profile.districtId)?.[lang]} •{' '}
                    {t.radiusLabel}: <strong>{formatDistance(radiusMeters)}</strong>
                  </p>
                  <p className="text-[11px] text-[#2D6A4F] font-medium mt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.meCardHint}</span>
                  </p>
                </div>
              )}

              {selectedActivity && (() => {
                const catMeta = getCategoryMeta(selectedActivity.categoryId);
                return (
                  <div className="absolute bottom-3 left-3 right-3 z-30 bg-white/98 backdrop-blur-md rounded-3xl p-4 shadow-xl border border-stone-200/90">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${catMeta.badge}`}
                        >
                          {getCategoryLabel(selectedActivity.categoryId)}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-stone-100 text-stone-700">
                          <Clock className="w-3 h-3 text-[#D95D39]" />
                          {selectedActivity.timeLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-stone-900 text-amber-50">
                          {selectedActivity.originalLang}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedActivityId(null)}
                        aria-label="Close preview"
                        className="p-1 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="text-base font-extrabold text-[#1C1917] mt-1.5 leading-snug">
                      {selectedActivity.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-1.5">
                      {selectedActivity.hostPhoto ? (
                        <img
                          src={selectedActivity.hostPhoto}
                          alt={selectedActivity.hostName}
                          className="w-5 h-5 rounded-full object-cover border border-stone-200 shrink-0"
                        />
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-orange-100 text-[#D95D39] font-extrabold text-[9px] flex items-center justify-center shrink-0">
                          {selectedActivity.hostAvatar}
                        </div>
                      )}
                      <span className="text-xs font-semibold text-stone-700 truncate">
                        {t.hostedBy}:{' '}
                        <strong className="text-[#1C1917]">{selectedActivity.hostName}</strong>
                      </span>
                      {selectedActivity.hostVerified !== false && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-50 text-[#2D6A4F] border border-emerald-200 text-[10px] font-bold shrink-0">
                          <BadgeCheck className="w-3 h-3" />
                          <span>{t.verifiedBadge}</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-medium text-[#D95D39] mt-1 flex items-center gap-1">
                      {selectedActivity.isAddressLocked ? (
                        <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5 text-[#D95D39] shrink-0" />
                      )}
                      <span className="truncate">
                        {selectedActivity.displayAddress} • {formatDistance(selectedActivity.distance)}{' '}
                        {t.away}
                      </span>
                    </p>
                    {selectedActivity.isAddressLocked && (
                      <p className="text-[11px] text-stone-500 mt-0.5">{t.exactSpotHidden}</p>
                    )}

                    <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2">
                      <div className="text-xs text-stone-600 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-stone-400" />
                        <span>
                          <strong className="text-[#1C1917]">
                            {selectedActivity.attendees}/{selectedActivity.maxSpots}
                          </strong>{' '}
                          {t.goingCount}
                        </span>
                      </div>

                      {selectedActivity.isMine ? (
                        <button
                          type="button"
                          onClick={() => openEditModal(selectedActivity)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{t.editActivityBtn}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleJoinOrMessageActivity(selectedActivity)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-white text-xs font-bold shadow-xs transition cursor-pointer ${
                            joinedIds[selectedActivity.id]
                              ? 'bg-[#2D6A4F] hover:bg-[#24553f]'
                              : 'bg-[#D95D39] hover:bg-[#c24d2b]'
                          }`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>
                            {joinedIds[selectedActivity.id] ? t.openChat : t.joinActivity}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* 2. SRAUTAS */}
          {activeTab === 'FEED' && (
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
              {filteredActivities.length === 0 ? (
                <div className="bg-white rounded-3xl p-8 text-center border border-stone-200/80 space-y-3 mt-4">
                  <p className="text-xs sm:text-sm text-stone-500">{t.emptyFeed}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setRadiusMeters(5000);
                    }}
                    className="px-4 py-2 rounded-full bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
                  >
                    {t.resetFilters}
                  </button>
                </div>
              ) : (
                filteredActivities.map((item) => {
                  const hasTranslationDiff = item.originalLang !== lang;
                  const catMeta = getCategoryMeta(item.categoryId);
                  return (
                    <article
                      key={item.id}
                      className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-2xs space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {item.hostPhoto ? (
                            <img
                              src={item.hostPhoto}
                              alt={item.hostName}
                              className="w-9 h-9 rounded-full object-cover border border-stone-200 shrink-0"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-full bg-orange-100 text-[#D95D39] font-extrabold text-xs flex items-center justify-center shrink-0">
                              {item.hostAvatar}
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <p className="text-xs font-extrabold text-[#1C1917] truncate">
                                {item.hostName}
                              </p>
                              {item.hostVerified !== false && (
                                <span
                                  title={t.verifiedBadge}
                                  className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-emerald-50 text-[#2D6A4F] border border-emerald-200 text-[9px] font-bold"
                                >
                                  <BadgeCheck className="w-2.5 h-2.5" />
                                  <span>{t.verifiedBadge}</span>
                                </span>
                              )}
                              {item.isMine && (
                                <span className="px-1.5 py-0.2 rounded-md bg-stone-900 text-white text-[9px] font-bold">
                                  {t.youBadge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-stone-500 truncate">
                              {item.district} • {formatDistance(item.distance)} {t.away}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-stone-100 text-stone-700 border border-stone-200/80">
                            {item.originalLang}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${catMeta.badge}`}
                          >
                            {getCategoryLabel(item.categoryId)}
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF8F5] text-stone-700 border border-stone-200/70">
                            <Clock className="w-3 h-3 text-[#D95D39]" />
                            {item.timeLabel}
                          </span>

                          {hasTranslationDiff && (
                            <button
                              type="button"
                              onClick={() => toggleOriginalPost(item.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2D6A4F] hover:underline cursor-pointer"
                            >
                              <Languages className="w-3 h-3" />
                              <span>
                                {item.isShowingOriginal ? t.showTranslated : t.showOriginal}
                              </span>
                            </button>
                          )}
                        </div>

                        <h3 className="text-base font-extrabold text-[#1C1917] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs font-medium text-[#D95D39] mt-1 flex items-center gap-1">
                          {item.isAddressLocked ? (
                            <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          ) : (
                            <MapPin className="w-3.5 h-3.5 text-[#D95D39] shrink-0" />
                          )}
                          <span>{item.displayAddress}</span>
                          {item.verifiedOnly && (
                            <span className="ml-1 px-2 py-0.2 rounded-full bg-stone-100 text-stone-600 text-[10px] font-bold">
                              {t.verifiedOnlyTag}
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5 text-xs text-stone-600">
                          <Users className="w-3.5 h-3.5 text-stone-400" />
                          <span>
                            <strong className="text-[#1C1917]">
                              {item.attendees}/{item.maxSpots}
                            </strong>{' '}
                            {t.goingCount}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {!item.isMine && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleReportHost(item.hostName)}
                                title={t.reportBtn}
                                className="p-1.5 rounded-xl bg-stone-100 hover:bg-amber-50 text-stone-500 hover:text-amber-700 transition cursor-pointer"
                              >
                                <Flag className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleBlockHost(item.hostName)}
                                title={t.blockBtn}
                                className="p-1.5 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-500 hover:text-rose-600 transition cursor-pointer"
                              >
                                <Ban className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedActivityId(item.id);
                              setShowMeCard(false);
                              setMapCenter({ lat: item.lat, lng: item.lng });
                              setActiveTab('MAP');
                            }}
                            className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition cursor-pointer"
                          >
                            {t.navMap}
                          </button>

                          {item.isMine ? (
                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#1C1917] hover:bg-stone-800 text-white text-xs font-bold transition cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>{t.editActivityBtn}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleJoinOrMessageActivity(item)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-white text-xs font-bold transition cursor-pointer ${
                                joinedIds[item.id]
                                  ? 'bg-[#2D6A4F] hover:bg-[#24553f]'
                                  : 'bg-[#D95D39] hover:bg-[#c24d2b]'
                              }`}
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>{joinedIds[item.id] ? t.openChat : t.joinActivity}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {/* 3. ŽINUTĖS (be kategorijų filtro) */}
          {activeTab === 'MESSAGES' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              {!activeThread ? (
                <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
                  <div className="px-1">
                    <h2 className="text-sm font-extrabold text-[#1C1917]">{t.messagesTitle}</h2>
                    <p className="text-xs text-stone-500">{t.messagesSub}</p>
                  </div>

                  {threads.length === 0 ? (
                    <div className="bg-white rounded-3xl p-8 text-center border border-stone-200/80 text-xs text-stone-500 mt-4">
                      {t.noMessages}
                    </div>
                  ) : (
                    threads.map((th) => {
                      const lastMsg = th.messages[th.messages.length - 1];
                      const lastText = lastMsg
                        ? lang === 'lt'
                          ? lastMsg.textLt
                          : lastMsg.textEn
                        : '';
                      return (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => {
                            setActiveThreadId(th.id);
                            setThreads((prev) =>
                              prev.map((item) =>
                                item.id === th.id ? { ...item, unread: 0 } : item
                              )
                            );
                          }}
                          className="w-full text-left bg-white hover:bg-stone-50/90 rounded-3xl p-3.5 border border-stone-200/80 flex items-center gap-3 transition cursor-pointer"
                        >
                          <div className="w-11 h-11 rounded-full bg-orange-100 text-[#D95D39] font-extrabold text-sm flex items-center justify-center shrink-0">
                            {th.hostAvatar}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-extrabold text-[#1C1917] truncate">
                                {th.hostName}
                              </p>
                              <span className="text-[10px] text-stone-400 shrink-0">
                                {lastMsg?.time}
                              </span>
                            </div>
                            <p className="text-[11px] font-semibold text-[#D95D39] truncate">
                              {lang === 'lt' ? th.activityTitleLt : th.activityTitleEn}
                            </p>
                            <p className="text-xs text-stone-500 truncate mt-0.5">{lastText}</p>
                          </div>
                          {th.unread > 0 && (
                            <span className="w-5 h-5 rounded-full bg-[#D95D39] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                              {th.unread}
                            </span>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="flex-1 flex flex-col overflow-hidden bg-white">
                  <div className="px-4 py-3 border-b border-stone-200/80 flex items-center justify-between gap-2 bg-[#FAF8F5]">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => setActiveThreadId(null)}
                        className="text-[11px] font-bold text-[#D95D39] hover:underline cursor-pointer"
                      >
                        ← {t.backToThreads}
                      </button>
                      <h3 className="text-sm font-extrabold text-[#1C1917] truncate">
                        {activeThread.hostName} •{' '}
                        <span className="font-semibold text-stone-600">
                          {lang === 'lt'
                            ? activeThread.activityTitleLt
                            : activeThread.activityTitleEn}
                        </span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleReportHost(activeThread.hostName)}
                        title={t.reportBtn}
                        className="p-1.5 rounded-xl bg-white border border-stone-200 text-stone-500 hover:text-amber-700 cursor-pointer"
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBlockHost(activeThread.hostName)}
                        title={t.blockBtn}
                        className="p-1.5 rounded-xl bg-white border border-stone-200 text-stone-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Ban className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-[#FAF8F5]/60">
                    {activeThread.messages.map((m) => {
                      const isMe = m.sender === 'me';
                      return (
                        <div
                          key={m.id}
                          className={`flex flex-col max-w-[82%] ${
                            isMe ? 'ml-auto items-end' : 'mr-auto items-start'
                          }`}
                        >
                          <div
                            className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                              isMe
                                ? 'bg-[#1C1917] text-amber-50 rounded-br-xs'
                                : 'bg-white text-stone-800 border border-stone-200 rounded-bl-xs'
                            }`}
                          >
                            {lang === 'lt' ? m.textLt : m.textEn}
                          </div>
                          <span className="text-[10px] text-stone-400 mt-1 px-1">{m.time}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="px-3 py-2 border-t border-stone-100 bg-white flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {t.quickReplies.map((qr) => (
                      <button
                        key={qr}
                        type="button"
                        onClick={() => handleSendMessage(null, qr)}
                        className="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-orange-50 hover:text-[#D95D39] text-[11px] font-semibold text-stone-600 whitespace-nowrap transition cursor-pointer"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => handleSendMessage(e)}
                    className="p-3 border-t border-stone-200/80 bg-white flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={t.typeMessage}
                      className="flex-1 px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#D95D39]/30"
                    />
                    <button
                      type="submit"
                      className="p-2.5 rounded-2xl bg-[#D95D39] hover:bg-[#c24d2b] text-white transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* 4. PROFILIS (be kategorijų filtro) */}
          {activeTab === 'PROFILE' && (
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
              <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-2xs flex items-center gap-3.5">
                <div className="relative shrink-0">
                  {profileDraft.avatarUrl ? (
                    <img
                      src={profileDraft.avatarUrl}
                      alt={profile.name}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-200"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D95D39] to-orange-600 text-white font-extrabold text-lg flex items-center justify-center">
                      {profile.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    aria-label={t.uploadPhotoBtn}
                    className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-[#1C1917] text-white border-2 border-white flex items-center justify-center shadow-md hover:scale-105 transition cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePhotoChange}
                    className="hidden"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h2 className="text-base font-extrabold text-[#1C1917] truncate">
                      {profile.name}
                    </h2>
                    {profile.isVerified ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[#2D6A4F] border border-emerald-200 text-[10px] font-bold">
                        <BadgeCheck className="w-3 h-3" />
                        <span>{t.verifiedBadge}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                        <span>{t.unverifiedBadge}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#D95D39] font-semibold truncate">
                    📍 {VILNIUS_DISTRICTS.find((d) => d.id === profile.districtId)?.[lang]}
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    {t.signedInVia}: <strong>{authProvider}</strong>
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 hover:bg-orange-100 text-[#D95D39] text-[11px] font-bold transition cursor-pointer"
                    >
                      <Camera className="w-3 h-3" />
                      <span>{t.uploadPhotoBtn}</span>
                    </button>
                    {profileDraft.avatarUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setProfileDraft((prev) => ({ ...prev, avatarUrl: null }))
                        }
                        className="px-2 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 text-[11px] font-semibold cursor-pointer"
                      >
                        {t.removePhotoBtn}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1C1917]">{t.languageSetting}</span>
                  <div className="flex items-center bg-stone-100 p-1 rounded-full">
                    <button
                      type="button"
                      onClick={() => setLang('lt')}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                        lang === 'lt' ? 'bg-[#1C1917] text-white' : 'text-stone-600'
                      }`}
                    >
                      Lietuvių (LT)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                        lang === 'en' ? 'bg-[#1C1917] text-white' : 'text-stone-600'
                      }`}
                    >
                      English (EN)
                    </button>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1C1917] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2D6A4F]" />
                      <span>{t.privacySettingTitle}</span>
                    </p>
                    <p className="text-[11px] text-stone-500 mt-0.5">{t.privacySettingDesc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setProfileDraft((prev) => ({
                        ...prev,
                        privacyStrict: !prev.privacyStrict
                      }))
                    }
                    className={`p-2 rounded-full transition cursor-pointer ${
                      profileDraft.privacyStrict
                        ? 'bg-[#2D6A4F] text-white'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {profileDraft.privacyStrict ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* AUTOMATINIO PASITIKĖJIMO IR PATVIRTINIMO KORTELĖ */}
              <div className="bg-white rounded-3xl p-4 border border-emerald-200/80 shadow-2xs space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold text-[#1C1917] flex items-center gap-1.5">
                      <BadgeCheck className="w-4 h-4 text-[#2D6A4F]" />
                      <span>{t.trustCardTitle}</span>
                    </p>
                    <p className="text-[11px] text-stone-500 mt-0.5">{t.trustCardDesc}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200/70">
                  <div className="text-[11px]">
                    <span className="text-stone-500">{t.myInviteCodeLabel}: </span>
                    <strong className="font-mono text-[#1C1917]">{profile.inviteCode}</strong>
                  </div>
                  <button
                    type="button"
                    disabled={isVerifyingGps}
                    onClick={handleVerifyNeighborhoodGps}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2D6A4F] hover:bg-[#24553f] disabled:opacity-60 text-white text-[11px] font-bold cursor-pointer"
                  >
                    <LocateFixed className="w-3 h-3" />
                    <span>{isVerifyingGps ? t.verifyingGps : t.verifyGpsBtn}</span>
                  </button>
                </div>

                <form onSubmit={handleApplyInviteCode} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Ticket className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={inviteCodeInput}
                      onChange={(e) => setInviteCodeInput(e.target.value)}
                      placeholder={t.inviteCodePh}
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-stone-100 text-xs text-[#1C1917] outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-[#1C1917] hover:bg-stone-800 text-white text-xs font-bold cursor-pointer"
                  >
                    {t.applyInviteBtn}
                  </button>
                </form>
              </div>

              <form
                onSubmit={handleSaveProfile}
                className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-2xs space-y-3"
              >
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.fieldName}
                  </label>
                  <input
                    type="text"
                    value={profileDraft.name}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs font-semibold text-[#1C1917] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.fieldDistrict}
                  </label>
                  <select
                    value={profileDraft.districtId}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({ ...prev, districtId: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs font-semibold text-[#1C1917] outline-none"
                  >
                    {VILNIUS_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
                    {t.fieldInterests}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                      const active = profileDraft.interests.includes(cat.id);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleDraftInterest(cat.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                            active ? cat.pillActive : cat.pillIdle
                          }`}
                        >
                          {cat[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.fieldBio}
                  </label>
                  <textarea
                    rows={3}
                    value={lang === 'lt' ? profileDraft.bioLt : profileDraft.bioEn}
                    onChange={(e) =>
                      setProfileDraft((prev) =>
                        lang === 'lt'
                          ? { ...prev, bioLt: e.target.value }
                          : { ...prev, bioEn: e.target.value }
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{t.saveProfile}</span>
                </button>
              </form>

              <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-2xs space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1C1917]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
                  <span>{t.myActivitiesTitle}</span>
                </div>
                {myActivities.length === 0 ? (
                  <p className="text-xs text-stone-500">{t.noMyActivities}</p>
                ) : (
                  <div className="space-y-2">
                    {myActivities.map((act) => {
                      const catMeta = getCategoryMeta(act.categoryId);
                      return (
                        <div
                          key={act.id}
                          className="p-3 rounded-2xl bg-[#FAF8F5] border border-stone-200/70 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border mb-1 ${catMeta.badge}`}
                              >
                                {getCategoryLabel(act.categoryId)}
                              </span>
                              <p className="text-xs font-bold text-[#1C1917] truncate">
                                {act.title}
                              </p>
                              <p className="text-[11px] text-stone-500 mt-0.5">
                                🕒 {act.timeLabel}
                              </p>
                              <p className="text-[11px] text-[#D95D39] truncate">
                                📍 {act.address}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-stone-200/60">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedActivityId(act.id);
                                setMapCenter({ lat: act.lat, lng: act.lng });
                                setActiveTab('MAP');
                              }}
                              className="px-2.5 py-1 rounded-xl bg-white border border-stone-200 text-[11px] font-bold text-stone-700 cursor-pointer"
                            >
                              {t.navMap}
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(act)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#1C1917] text-white text-[11px] font-bold cursor-pointer"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>{t.editActivityBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteActivity(act.id)}
                              aria-label={t.deleteActivityBtn}
                              className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2.5 rounded-2xl bg-white hover:bg-rose-50 border border-stone-200 hover:border-rose-200 text-stone-700 hover:text-rose-600 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.logoutBtn}</span>
              </button>
            </div>
          )}
        </main>

        {/* APATINIS NAVIGACIJOS MENIU */}
        <nav
          aria-label="Primary bottom navigation"
          className="bg-white/95 backdrop-blur-md border-t border-stone-200/80 px-2 py-2 grid grid-cols-4 gap-1 z-30 shrink-0"
        >
          <button
            type="button"
            onClick={() => setActiveTab('MAP')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl text-[11px] font-bold transition cursor-pointer ${
              activeTab === 'MAP'
                ? 'bg-orange-50 text-[#D95D39]'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <Compass className="w-5 h-5 mb-0.5" />
            <span>{t.navMap}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('FEED')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl text-[11px] font-bold transition cursor-pointer ${
              activeTab === 'FEED'
                ? 'bg-orange-50 text-[#D95D39]'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <LayoutList className="w-5 h-5 mb-0.5" />
            <span>{t.navFeed}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('MESSAGES')}
            className={`relative flex flex-col items-center justify-center py-1.5 rounded-2xl text-[11px] font-bold transition cursor-pointer ${
              activeTab === 'MESSAGES'
                ? 'bg-orange-50 text-[#D95D39]'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <MessageCircle className="w-5 h-5 mb-0.5" />
            <span>{t.navMessages}</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-5 min-w-[16px] h-4 px-1 rounded-full bg-[#D95D39] text-white text-[10px] font-extrabold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('PROFILE')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl text-[11px] font-bold transition cursor-pointer ${
              activeTab === 'PROFILE'
                ? 'bg-orange-50 text-[#D95D39]'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span>{t.navProfile}</span>
          </button>
        </nav>

        {/* NAUJO UŽSIĖMIMO IR REDAGAVIMO MODALAS */}
        {isNewModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="absolute inset-0 z-50 bg-stone-950/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-3"
          >
            <form
              onSubmit={handleSaveActivity}
              className="w-full bg-white rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[92%] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-[#1C1917]">
                    {editingActivityId ? t.modalEditTitle : t.modalTitle}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {editingActivityId ? t.modalEditSub : t.modalSub}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsNewModalOpen(false);
                    setEditingActivityId(null);
                  }}
                  className="p-1.5 rounded-full text-stone-400 hover:text-stone-800 hover:bg-stone-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {formError && (
                <div className="p-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.mPostLang}
                  </label>
                  <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setNewPostLang('lt')}
                      className={`py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        newPostLang === 'lt' ? 'bg-[#1C1917] text-white' : 'text-stone-600'
                      }`}
                    >
                      LT 🇱🇹
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewPostLang('en')}
                      className={`py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        newPostLang === 'en' ? 'bg-[#1C1917] text-white' : 'text-stone-600'
                      }`}
                    >
                      EN 🇬🇧
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.mMaxSpots}
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={30}
                    value={newMaxSpots}
                    onChange={(e) => setNewMaxSpots(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-stone-100 text-xs font-bold text-[#1C1917] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 mb-1">
                  {t.mCategory}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                    const active = newCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setNewCategory(cat.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                          active ? cat.pillActive : cat.pillIdle
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            active ? 'bg-white' : cat.dot
                          }`}
                        />
                        <span>{cat[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="flex items-center gap-1 text-[11px] font-bold text-stone-600 mb-1">
                      <Calendar className="w-3 h-3 text-[#D95D39]" />
                      <span>{t.mStartDate}</span>
                    </label>
                    <input
                      type="date"
                      value={newStartDate}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNewStartDate(val);
                        if (newEndDate < val) {
                          setNewEndDate(addDaysIso(val, 1));
                        }
                      }}
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-[#1C1917] outline-none"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1 text-[11px] font-bold text-stone-600 mb-1">
                      <Clock className="w-3 h-3 text-[#D95D39]" />
                      <span>{t.mStartTime}</span>
                    </label>
                    <input
                      type="time"
                      value={newStartTime}
                      onChange={(e) => setNewStartTime(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-[#1C1917] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">
                    {t.mDuration}
                  </label>
                  <select
                    value={newDurationId}
                    onChange={(e) => setNewDurationId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-[#1C1917] outline-none"
                  >
                    {DURATION_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                {newDurationId === 'multiday' && (
                  <div>
                    <label className="block text-[11px] font-bold text-stone-600 mb-1">
                      {t.mEndDate}
                    </label>
                    <input
                      type="date"
                      min={newStartDate}
                      value={newEndDate}
                      onChange={(e) => setNewEndDate(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-[#1C1917] outline-none"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 mb-1">
                  {t.mTitle} *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => {
                    setNewTitle(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder={t.mTitlePh}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] placeholder:text-stone-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 mb-1">
                  {t.mAddress}
                </label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder={t.mAddressPh}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] placeholder:text-stone-400 outline-none"
                />
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1.5">
                  {QUICK_STREET_PRESETS.map((street) => (
                    <button
                      key={street}
                      type="button"
                      onClick={() => setNewAddress(street)}
                      className="px-2.5 py-1 rounded-full bg-[#FAF8F5] hover:bg-orange-50 border border-stone-200 text-[10px] font-semibold text-stone-600 whitespace-nowrap cursor-pointer"
                    >
                      {street.replace(', Vilnius', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 mb-1">
                  {t.mDesc}
                </label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder={t.mDescPh}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-100 text-xs text-[#1C1917] placeholder:text-stone-400 outline-none resize-none"
                />
              </div>

              <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1C1917] flex items-center gap-1.5">
                    {newVerifiedOnly ? (
                      <Lock className="w-3.5 h-3.5 text-[#2D6A4F]" />
                    ) : (
                      <Unlock className="w-3.5 h-3.5 text-stone-500" />
                    )}
                    <span>{t.autoApproveLabel}</span>
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">{t.autoApproveSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setNewVerifiedOnly((prev) => !prev)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer shrink-0 ${
                    newVerifiedOnly
                      ? 'bg-[#2D6A4F] text-white'
                      : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  {newVerifiedOnly ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="pt-1 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsNewModalOpen(false);
                    setEditingActivityId(null);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-stone-100 text-stone-700 text-xs font-bold cursor-pointer"
                >
                  {t.mCancel}
                </button>
                <button
                  type="submit"
                  disabled={isGeocoding}
                  className="px-5 py-2.5 rounded-2xl bg-[#D95D39] hover:bg-[#c24d2b] disabled:opacity-60 text-white text-xs font-bold shadow-sm cursor-pointer"
                >
                  {isGeocoding
                    ? t.publishing
                    : editingActivityId
                    ? t.mSaveChanges
                    : t.mPublish}
                </button>
              </div>
            </form>
          </div>
        )}
        </div>
      </div>
    );
  };

  return <AppErrorBoundary>{renderContent()}</AppErrorBoundary>;
}