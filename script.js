/**
 * OFFLINE NOTES APPLICATION
 * Pure Vanilla JavaScript (Offline-first, LocalStorage, Multi-language, Dark/Light mode)
 * Developer: Hamza Gamal (https://hamza-gamal.github.io)
 */

// --- Translation Dictionary (English default, Arabic, Chinese, Spanish, French, German, Russian, Japanese) ---
const TRANSLATIONS = {
  en: {
    appName: "Codev Axis",
    appTitle: "Codev Axis — Your All-in-One Personal Workspace",
    mediaSaverNav: "Media Saver",
    phoneLinkNav: "Phone Link",
    remindersNav: "Reminders",
    remindersNotesTitle: "Scheduled Reminders",
    remindersNotesSubtitle: "Your active notes & media with scheduled notifications.",
    searchSettings: "Search settings",
    settingsPreferences: "PREFERENCES",
    settingsGeneral: "General",
    accountTabLabel: "Account",
    savedLinksFilter: "Links",
    saveMediaShort: "Save Link",
    axisLibUrlPlaceholder: "Paste YouTube, TikTok, Instagram, or media link...",
    settingsFeaturesGroup: "WORKSPACE MODULES",
    settingsFeaturesTitle: "Features & Sidebar Modules",
    settingsFeaturesDesc: "Toggle any workspace module on or off to keep your sidebar clean and focused.",
    settingsSystemGroup: "SYSTEM",
    featureMediaSaving: "Media Saving",
    featureMediaSavingDesc: "Save videos, reels, audio, and direct links straight into Collections & Library.",
    featurePhoneLink: "Phone Link",
    featurePhoneLinkDesc: "Send files, links, and quick notes instantly between mobile and desktop.",
    featureFiles: "File Management",
    featureFilesDesc: "Show Library & unified media manager in your sidebar.",
    featureReminders: "Reminders",
    featureRemindersDesc: "Schedule browser notifications and alarms for notes and saved media.",
    featureCollections: "Collections",
    featureCollectionsDesc: "Organize folders, collections, and recent items.",
    mediaBackendUrl: "Media Backend Server URL",
    mediaBackendDesc: "Optional local engine URL for extracting YouTube/TikTok/Instagram videos.",
    migrateSaveBtn: "Import from CodevSave",
    mediaSaverTitle: "Media Saver",
    mediaSaverSub: "Paste any YouTube, TikTok, Instagram, video, or audio link to save into Collections & Reminders.",
    mediaUrlLabel: "Media URL",
    collectionLabel: "Collection / Folder",
    extractDownloadBtn: "Extract & Download",
    saveToAxisBtn: "Save to Axis",
    phoneLinkSub: "Send text, links, or files from your phone straight into Codev Axis.",
    phoneLinkOpenPhone: "Open on Phone",
    phoneDropLabel: "Quick Drop (creates an instant synced Note & File)",
    sendFileToAxis: "Send File / Photo",
    syncToWorkspaceBtn: "Sync to Workspace",
    newNote: "New Note",
    views: "Views",
    allNotes: "All Notes",
    starredNotes: "Starred",
    pinnedNotes: "Pinned",
    pinnedNotesTitle: "Pinned Notes",
    pinnedNotesSubtitle: "Your pinned notes in one place.",
    reminderLabel: "Reminder",
    in1Hour: "+1 hour",
    tomorrowMorning: "Tomorrow 9 AM",
    clear: "Clear",
    enableNotificationsHint: "Notifications enabled for reminders!",
    reminderDueTitle: "Note Reminder",
    insertBlockTitle: "Insert",
    uploadMedia: "Upload",
    addToNewPlaylist: "Add to new playlist",
    categories: "Folders",
    actions: "Actions",
    exportBackup: "Backup Notes (JSON)",
    importBackup: "Restore Notes",
    mainWebsite: "Hamza Portfolio",
    privacyBadge: "Guest notes stay here. Sign in to sync across devices.",
    cloudSavedBadge: "Synced with your Google account",
    cloudSyncing: "Syncing with your Google account...",
    cloudSyncFailed: "Cloud sync failed. Your notes are still saved on this device.",
    cloudSyncUnavailable: "Cloud sync is unavailable in this browser context. Your notes are still saved locally.",
    cloudSyncTimeout: "Cloud sync timed out. Check your connection and try again.",
    cloudSdkUnavailable: "Firebase did not load. Reload this page while online to resume syncing.",
    authDomainError: "Google sign-in is blocked for this website. Add hamza-gamal.github.io in Firebase Authentication > Settings > Authorized domains.",
    authPopupBlocked: "Allow pop-ups for this website, then try Google sign-in again.",
    authPopupClosed: "Google sign-in was closed before it finished. Try again.",
    firestoreRulesError: "Google sign-in worked, but Firestore blocked note sync. Publish the per-user rules in Firestore > Rules.",
    cloudMediaLocalOnly: "This attachment is saved on the original device. File sync needs cloud storage.",
    searchPlaceholder: "Search notes by title or content...",
    searchNotes: "Search notes",
    searchRecent: "Recent notes",
    searchResults: "Search results",
    searchNoResults: "No notes found.",
    renameCategory: "Rename folder",
    deleteCategory: "Delete folder",
    categoryOptions: "Folder options",
    allNotesTitle: "All Notes",
    allNotesSubtitle: "Sign in anytime to sync and access your notes across all your devices.",
    starredNotesTitle: "Starred Notes",
    starredNotesSubtitle: "Your pinned favorite thoughts and tasks.",
    noNotesTitle: "What would you like to keep?",
    noNotesDesc: "Your notes everywhere — real-time cloud sync across devices, Matrix built-in, and fast access anytime.",
    emptySearchTitle: "No matching notes",
    emptySearchDesc: "Try a different search, or create a new note.",
    createFirstNote: "Create a Note",
    library: "Library",
    librarySubtitle: "Photos and files saved in your notes.",
    recent: "Recents",
    recentEmpty: "Your recent notes will show up here.",
    showMore: "Show more",
    showLess: "Show less",
    mediaAll: "All",
    images: "Images",
    videos: "Videos",
    audio: "Audio",
    files: "Files",
    mediaEmpty: "Media you add to notes will appear here.",
    localGuest: "Local guest",
    localStorageOnly: "Guest · saved here; sign in to sync",
    localAccount: "Local account",
    cloudAccount: "Connected account",
    profile: "Profile",
    settings: "Settings",
    settingsSubtitle: "Make Codev Axis work the way you like.",
    settingsAppearance: "Appearance",
    settingsTheme: "Theme",
    settingsThemeDesc: "Choose a comfortable look for your workspace.",
    settingsLanguage: "Language",
    settingsLanguageDesc: "Choose English or Arabic. Layout direction updates automatically.",
    settingsData: "Your data",
    cloudSyncStatusLabel: "Sync status",
    settingsLocalTitle: "Local storage",
    settingsLocalDesc: "Your notes stay safely saved in this browser and sync automatically when signed in.",
    noteTitlePlaceholder: "Note Title...",
    chatTitlePlaceholder: "Conversation title (generated if blank)",
    category: "Category",
    color: "Color",
    noteColor: "Note color",
    backgroundTheme: "Background",
    noteContentPlaceholder: "Start typing your note here...",
    cancel: "Cancel",
    saveNote: "Save Note",
    changeDisplayName: "Change name in the app",
    profileNameLabel: "Name in the app",
    saveDisplayName: "Save name",
    changePhoto: "Change photo in the app",
    profileNameSaved: "Your display name was updated.",
    profilePhotoSaved: "Your photo in the app was updated.",
    edit: "Edit",
    copy: "Copy",
    downloadTxt: "Download as .txt",
    delete: "Delete",
    confirmDelete: "Are you sure you want to delete this note?",
    copiedSuccess: "Note copied to clipboard!",
    copyFailed: "Could not copy this note.",
    savedSuccess: "Note saved successfully!",
    deletedSuccess: "Note deleted",
    undo: "Undo",
    restoredSuccess: "Notes restored successfully!",
    invalidBackupFile: "Invalid backup file format.",
    chars: "characters",
    words: "words",
    storedCount: "notes",
    emptyCategory: "No notes in this category",
    addCategoryPrompt: "New Folder",
    editCategoryPrompt: "Edit Folder",
    folderNameLabel: "Folder Name:",
    folderPlaceholder: "Enter folder name...",
    save: "Save",
    confirmDeleteCategory: "Delete folder '{cat}'? Notes in this folder will be moved to General.",
    categoryExists: "This folder already exists!",
    categoryNameEmpty: "Folder name cannot be empty.",
    passwordLabel: "Password",
    passwordPlaceholder: "Optional password...",
    lockedNoteTitle: "Protected Note",
    lockedNoteDesc: "Enter the password to view and edit this note.",
    unlockPlaceholder: "Enter password...",
    unlockBtn: "Unlock",
    wrongPassword: "Incorrect password! Try again.",
    noteUnlocked: "Note unlocked successfully!",
    lockedFolder: "Passwords",
    lockedNotesTitle: "Password Protected Notes",
    switchAccount: "Switch Account",
    shortcutsTitle: "Keyboard shortcuts",
    trashTitle: "Recently deleted",
    trashNotesLabel: "Deleted notes",
    trashDesc: "Restore deleted notes or remove them permanently. Media stays deferred until restored.",
    trashViewBtn: "View",
    trashHideBtn: "Hide",
    trashEmptyMsg: "Trash is empty.",
    trashRestore: "Restore",
    trashDeleteForever: "Delete forever",
    trashEmptyAll: "Empty Trash",
    trashConfirmTitle: "Delete permanently?",
    trashConfirmSingle: "This deleted note cannot be recovered.",
    trashConfirmAll: "All notes in Trash will be permanently deleted.",
    savedAccountsTitle: "Saved accounts on this device",
    selectNotes: "Select",
    selectAll: "Select all",
    deleteSelected: "Delete",
    fmtText: "Text",
    fmtH1: "Heading 1",
    fmtH2: "Heading 2",
    fmtH3: "Heading 3",
    fmtBullet: "Bulleted list",
    fmtNumbered: "Numbered list",
    fmtQuote: "Quote",
    fmtCodeBlock: "Code block",
    fmtTable: "Insert Table",
    pinnedBottomLabel: "Pinned",
    favoritesFilter: "Favorites",
    allFolders: "All Folders",
    viewNote: "View",
    openNote: "Open Note",
    addToFavorites: "Add to Favorites",
    removeFromFavorites: "Remove from Favorites",
    resetDefaults: "Reset",
    shortcutReserved: "This key is reserved by browser/Windows.",
    shortcutInUse: "This shortcut is already assigned.",
    unselectNote: "Unselect",
    chatWelcomeGreeting: "What would you like to note, {name}?",
    aiImprove: "Improve writing",
    aiFix: "Fix spelling & grammar",
    aiSummarize: "Summarize",
    aiExplain: "Explain",
    aiTranslate: "Translate (AR / EN)",
    editingNote: "Editing note",
    aiPromptPlaceholder: "Ask Matrix anything about this note...",
    aiCustomShort: "Ask Matrix...",
    aiReplace: "Replace",
    aiInsertBelow: "Insert below",
    pictureInPicture: "Picture-in-Picture (Overlay)",
    playbackSpeed: "Speed",
    loopLabel: "Loop",
    onLabel: "On",
    offLabel: "Off",
    playlistsFilter: "Playlists",
    newPlaylist: "New Playlist",
    addToPlaylist: "Add to Playlist",
    playlistNamePlaceholder: "Playlist name...",
    create: "Create",
    playAll: "Play All",
    addMedia: "Add items",
    backLabel: "Back",
    copyLink: "Copy Link",
    installApp: "Install App",
    addContextTitle: "Add Context",
    syncAvailableGuest: "Cloud sync available — Sign in",
    syncActiveCloud: "Synced across devices",
    itemsCountLabel: "items",
    removeFromPlaylist: "Remove from playlist",
    addNewAccount: "+ Add another account",
    aiThinking: "Matrix is thinking...",
    aiErrorToast: "Matrix needs internet connection right now.",
    starredBulkToast: "Updated star on {n} notes",
    movedBulkToast: "Moved {n} notes to {cat}",
    lockedNotesSubtitle: "Notes secured with personal passwords.",
    lockedNoteHiddenTitle: "Locked Note",
    clickToUnlock: "Click to unlock and view content",
    protectedBadge: "Protected",
    signIn: "Sign in",
    signOut: "Sign Out",
    signedInAs: "Signed in as",
    signedOutSuccess: "Signed out successfully",
    signedInSuccess: "Signed in successfully!",
    authTitle: "Sign in to Codev Axis",
    authTitleSignUp: "Create an Account",
    authSubtitle: "Choose how you'd like to sign in or create an account.",
    authMethodsTitle: "Use phone or email",
    authMethodsSubtitle: "Choose your preferred sign-in method.",
    authEmailAccountHint: "If this account was created with Google, sign in with Google first, then add an email password from your profile menu.",
    signInGoogle: "Continue with Google",
    phoneEmailChoice: "Use phone or email",
    authOr: "or",
    authBack: "Back",
    authEmailTab: "Email",
    authPhoneTab: "Phone",
    authPhoneHint: "Enter your number with its country code, for example +20. We'll text you a verification code.",
    authPhoneAccountHint: "To use the same notes as Google or email, sign in to that account and link your phone from the profile menu first.",
    authPhoneLabel: "Phone number",
    authSendCode: "Send verification code",
    authCodeLabel: "Verification code",
    authVerifyCode: "Verify and continue",
    authPhoneInvalid: "Enter a valid phone number in international format, such as +201012345678.",
    authCodeSent: "Verification code sent by SMS.",
    authEmailVerificationSent: "We sent a verification link to {email}. Open it, then sign in. Check your spam folder if needed.",
    authEmailNotVerified: "Please verify your email before signing in. We sent another link to {email}.",
    authCodeInvalid: "Enter the verification code you received.",
    authPhoneRateLimited: "Too many verification attempts. Wait a while before requesting another code.",
    phoneAuthNotEnabled: "Phone sign-in is disabled in Firebase. Enable Authentication > Sign-in method > Phone, then allow SMS for your country.",
    phoneAlreadyLinked: "This phone number is already linked to an account.",
    phoneLinkHint: "Verify your number to add it as another way to sign in to this account.",
    phoneUser: "Phone user",
    linkPhone: "Add phone sign-in",
    phoneLinked: "Phone sign-in was added to this account.",
    authResendCode: "Resend verification code",
    orEmail: "or sign in with email",
    nameLabel: "Full Name",
    emailLabel: "Email Address",
    submitSignIn: "Sign In",
    submitSignUp: "Create Account",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    createAccount: "Create an account",
    loginPrompt: "Sign In",
    authSuccessToast: "Welcome, {name}! Your notes are syncing across devices.",
    authSignedOutToast: "Signed out successfully",
    googleSignInHeading: "Sign in with Google",
    googleSignInSub: "Choose an account to continue to Codev Axis",
    googleEmailLabel: "Email address",
    googleNameLabel: "Full Name",
    googleConsent: "To continue, Google will share your name, email address, language preference, and profile picture with Codev Axis.",
    cancelBtn: "Cancel",
    googleContinueBtn: "Continue",
    errInvalidEmail: "Please enter a valid email address.",
    errShortPassword: "Password must be at least 6 characters.",
    errNameRequired: "Please enter your full name.",
    errEmailExists: "An account with this email already exists.",
    errInvalidCredentials: "The email/password is incorrect, or this account uses Google only. If you signed up with Google, sign in with Google first, then add an email password from your profile menu.",
    authLinkEmail: "Add email and password",
    authLinkEmailHint: "Set an email password for this signed-in account. Your notes will stay on the same account.",
    authLinkEmailSuccess: "Email and password were added to this account.",
    authEmailAlreadyLinked: "This account already has email/password sign-in enabled.",
    authLinkEmailConflict: "That email belongs to another account. Sign in to that account first; accounts cannot be merged automatically.",
    googleProvider: "Google",
    emailProvider: "Email",
    phoneProvider: "Phone",
    langName: "English",
    cloudSync: "Cloud Sync",
    syncModalTitle: "Cloud Sync and Link Devices",
    syncModalSubtitle: "Keep your notes seamlessly synced across mobile, laptop, and all your devices.",
    yourSyncCode: "Your Device Link Code:",
    syncCodeHint: "Enter this 6-character code on your phone or other device to link them instantly.",
    syncQrHint: "Scan with your phone camera to open and sync all notes on mobile immediately!",
    orLinkOther: "or link with another device",
    enterCodeFromOther: "Enter Sync Code from your other device:",
    linkBtn: "Link and Sync",
    syncNow: "Sync Now",
    addPhoto: "Photo",
    recordVoice: "Voice",
    addVideo: "Video",
    attachFile: "File",
    done: "Done",
    download: "Download",
    syncSuccess: "Synced with cloud successfully!",
    profileSubtitle: "Manage your account details.",
    emailLabel: "Email",
    chatModeTitle: "Chat Mode",
    chatModeDesc: "View your notes and folders as a continuous interactive conversation.",
    chatPlaceholder: "Write a note...",
    chatWelcomeTitle: "What would you like to note?",
    chatWelcomeDescription: "Your notes everywhere — real-time cloud sync, Matrix built-in, and fast access anytime.",
    chatAddTitle: "Add title",
    chatAddLock: "Password",
    copyImg: "Copy Image",
    copyTitle: "Copy Title",
    copyContentOnly: "Copy Content",
    copyTitleAndContent: "Copy Title & Content",
    firstNoteTitle: "Keep your notes with you",
    firstNoteDescription: "Sign in to sync and keep your notes across devices, or continue as a guest on this device.",
    firstNoteSignIn: "Sign in to save and sync",
    firstNoteGuest: "Continue as guest",
    signInToSaveNotes: "Sign in to save notes",
    noNotesYet: "No notes yet",
    imageCopied: "Image copied!",
    imageCopyFailed: "Could not copy image.",
    syncLinked: "Device linked! All notes synced.",
    syncError: "Sync error. Please try again.",
  },
  ar: {
    appName: "Codev Axis",
    appTitle: "Codev Axis — محورك الشخصي المتكامل",
    mediaSaverNav: "حفظ الميديا",
    phoneLinkNav: "ربط الهاتف",
    remindersNav: "التذكيرات",
    remindersNotesTitle: "التذكيرات المجدولة",
    remindersNotesSubtitle: "ملاحظاتك ومقاطعك المرتبطة بمنبهات وإشعارات.",
    searchSettings: "ابحث في الإعدادات",
    settingsPreferences: "التفضيلات",
    settingsGeneral: "عام",
    settingsFeaturesGroup: "وحدات مساحة العمل",
    settingsFeaturesTitle: "المزايا وأقسام القائمة",
    settingsFeaturesDesc: "فعّل أو أوقف أي ميزة لإبقاء القائمة الجانبية مرتبة حسب احتياجك.",
    settingsSystemGroup: "النظام",
    featureMediaSaving: "حفظ وتحميل الميديا",
    featureMediaSavingDesc: "حفظ الفيديوهات والريلز والصوتيات والروابط مباشرة داخل المجموعات والمكتبة.",
    featurePhoneLink: "ربط الهاتف",
    featurePhoneLinkDesc: "إرسال الملفات والروابط والملاحظات السريعة فورياً بين الموبايل والكمبيوتر.",
    featureFiles: "إدارة الملفات",
    featureFilesDesc: "عرض المكتبة وإدارة الملفات الموحدة في القائمة الجانبية.",
    featureReminders: "التذكيرات",
    featureRemindersDesc: "جدولة تنبيهات وإشعارات المتصفح للملاحظات والميديا المحفوظة.",
    featureCollections: "المجموعات والمجلدات",
    featureCollectionsDesc: "تنظيم المجلدات والمجموعات والعناصر الأخيرة.",
    mediaBackendUrl: "رابط محرك تحميل الميديا",
    mediaBackendDesc: "رابط الخادم المحلي لاستخراج فيديوهات يوتيوب وتيك توك وإنستغرام (اختياري).",
    migrateSaveBtn: "استيراد بيانات CodevSave",
    mediaSaverTitle: "حفظ الميديا من رابط",
    mediaSaverSub: "ألصق أي رابط يوتيوب أو تيك توك أو إنستغرام أو صوت لحفظه في المجموعات مع تذكير.",
    mediaUrlLabel: "رابط الميديا",
    collectionLabel: "المجموعة / المجلد",
    extractDownloadBtn: "استخراج وتحميل",
    saveToAxisBtn: "حفظ في Axis",
    phoneLinkSub: "أرسل نصوص أو روابط أو ملفات من موبايلك مباشرة إلى Codev Axis.",
    phoneLinkOpenPhone: "افتح على الهاتف",
    phoneDropLabel: "إرسال سريع (ينشئ ملاحظة/ملف متزامن فوراً)",
    sendFileToAxis: "إرسال ملف / صورة",
    syncToWorkspaceBtn: "مزامنة إلى المساحة",
    newNote: "ملاحظة جديدة",
    views: "طرق العرض",
    allNotes: "كل الملاحظات",
    starredNotes: "المميزة بنجمة",
    pinnedNotes: "المثبتة",
    pinnedNotesTitle: "الملاحظات المثبتة",
    pinnedNotesSubtitle: "كل ملاحظاتك المثبتة في مكان واحد.",
    reminderLabel: "تذكير وإشعار",
    in1Hour: "بعد ساعة",
    tomorrowMorning: "بكرة 9 ص",
    clear: "مسح",
    enableNotificationsHint: "تم تفعيل إشعارات التذكير بنجاح!",
    reminderDueTitle: "تذكير بملاحظة",
    insertBlockTitle: "إدراج",
    uploadMedia: "رفع ملف",
    addToNewPlaylist: "إضافة لقائمة جديدة",
    categories: "المجلدات",
    actions: "الإجراءات",
    exportBackup: "نسخ احتياطي (JSON)",
    importBackup: "استعادة الملاحظات",
    mainWebsite: "موقع حمزة الرئيسي",
    privacyBadge: "الضيف يحفظ هنا؛ سجّل الدخول لمزامنة ملاحظاتك بين أجهزتك",
    cloudSavedBadge: "مزامنة مع حساب Google",
    cloudSyncing: "جارٍ مزامنة الملاحظات مع حساب Google...",
    cloudSyncFailed: "فشلت المزامنة السحابية. ملاحظاتك ما زالت محفوظة على هذا الجهاز.",
    cloudSyncUnavailable: "المزامنة السحابية غير متاحة في بيئة المتصفح الحالية. ملاحظاتك ما زالت محفوظة محليًا.",
    cloudSyncTimeout: "انتهت مهلة المزامنة. تحقق من الاتصال وحاول مرة أخرى.",
    cloudSdkUnavailable: "تعذر تحميل Firebase. أعد تحميل الصفحة مع اتصال الإنترنت لاستئناف المزامنة.",
    authDomainError: "Firebase لم يسمح بتسجيل الدخول من هذا الموقع. أضف hamza-gamal.github.io إلى Authentication ثم Settings ثم Authorized domains.",
    authPopupBlocked: "اسمح بالنوافذ المنبثقة لهذا الموقع، ثم جرّب تسجيل الدخول بجوجل مرة أخرى.",
    authPopupClosed: "أُغلقت نافذة جوجل قبل اكتمال تسجيل الدخول. جرّب مرة أخرى.",
    firestoreRulesError: "تم تسجيل الدخول بجوجل، لكن Firestore منع مزامنة الملاحظات. انشر قواعد الأمان من Firestore ثم Rules.",
    cloudMediaLocalOnly: "هذا الملف محفوظ على الجهاز الأصلي. مزامنة الملفات تحتاج تخزينًا سحابيًا.",
    searchPlaceholder: "ابحث في العنوان أو المحتوى...",
    searchNotes: "البحث في الملاحظات",
    searchRecent: "الملاحظات الأخيرة",
    searchResults: "نتائج البحث",
    searchNoResults: "مفيش ملاحظات هنا.",
    renameCategory: "إعادة تسمية المجلد",
    deleteCategory: "حذف المجلد",
    categoryOptions: "خيارات المجلد",
    allNotesTitle: "كل الملاحظات",
    allNotesSubtitle: "سجّل الدخول في أي وقت لمزامنة ملاحظاتك والوصول إليها من كل أجهزتك.",
    starredNotesTitle: "الملاحظات المميزة بنجمة",
    starredNotesSubtitle: "ملاحظاتك وأفكارك المفضلة التي اخترت تمييزها.",
    noNotesTitle: "إيه اللي تحب تحتفظ بيه؟",
    noNotesDesc: "ملاحظاتك معك في كل مكان — مزامنة سحابية لحظية بين أجهزتك، مدعومة بـ Matrix وسريعة الوصول.",
    emptySearchTitle: "مفيش ملاحظات مطابقة",
    emptySearchDesc: "جرّب كلمة بحث مختلفة أو اكتب ملاحظة جديدة.",
    createFirstNote: "إضافة ملاحظة جديدة",
    library: "المكتبة",
    librarySubtitle: "الصور والملفات المحفوظة داخل ملاحظاتك.",
    recent: "الأخيرة",
    recentEmpty: "ملاحظاتك الأخيرة هتظهر هنا.",
    showMore: "عرض المزيد",
    showLess: "عرض أقل",
    mediaAll: "الكل",
    images: "الصور",
    videos: "الفيديوهات",
    audio: "الصوتيات",
    files: "الملفات",
    mediaEmpty: "الوسائط اللي تضيفها لملاحظاتك هتظهر هنا.",
    localGuest: "ضيف على الجهاز",
    localStorageOnly: "ضيف · محفوظة هنا؛ سجّل للمزامنة",
    localAccount: "حساب محلي",
    cloudAccount: "حساب متصل",
    profile: "الملف الشخصي",
    settings: "الإعدادات",
    settingsSubtitle: "خصص Codev Axis بالطريقة اللي تناسبك.",
    settingsAppearance: "المظهر",
    settingsTheme: "السمة",
    settingsThemeDesc: "اختار المظهر المريح لمساحة ملاحظاتك.",
    settingsLanguage: "اللغة",
    settingsLanguageDesc: "اختار العربية أو الإنجليزية، واتجاه الواجهة هيتغير تلقائيًا.",
    settingsData: "بياناتك",
    cloudSyncStatusLabel: "حالة المزامنة",
    settingsLocalTitle: "التخزين المحلي",
    settingsLocalDesc: "ملاحظاتك محفوظة بأمان في المتصفح وتتم مزامنتها تلقائيًا عند تسجيل الدخول.",
    noteTitlePlaceholder: "عنوان الملاحظة...",
    chatTitlePlaceholder: "عنوان المحادثة (يُنشأ تلقائياً إذا تُرك فارغاً)",
    category: "التصنيف",
    color: "اللون",
    noteColor: "لون الملاحظة",
    backgroundTheme: "الخلفية",
    noteContentPlaceholder: "ابدأ بكتابة ملاحظتك وأفكارك هنا...",
    cancel: "إلغاء",
    saveNote: "حفظ الملاحظة",
    changeDisplayName: "تغيير الاسم في الموقع",
    profileNameLabel: "الاسم الظاهر في الموقع",
    saveDisplayName: "حفظ الاسم",
    changePhoto: "تغيير الصورة في الموقع",
    profileNameSaved: "تم تحديث الاسم الظاهر.",
    profilePhotoSaved: "تم تحديث الصورة داخل الموقع.",
    edit: "تعديل",
    copy: "نسخ",
    downloadTxt: "تحميل كملف نصي (.txt)",
    delete: "حذف",
    confirmDelete: "هل أنت متأكد من رغبتك في حذف هذه الملاحظة؟",
    copiedSuccess: "تم نسخ محتوى الملاحظة بنجاح!",
    copyFailed: "تعذر نسخ هذه الملاحظة.",
    savedSuccess: "تم حفظ الملاحظة بنجاح!",
    deletedSuccess: "تم حذف الملاحظة",
    undo: "تراجع",
    restoredSuccess: "تمت استعادة الملاحظات بنجاح!",
    invalidBackupFile: "ملف النسخ الاحتياطي غير صالح.",
    chars: "حرف",
    words: "كلمة",
    storedCount: "ملاحظات",
    emptyCategory: "لا توجد ملاحظات في هذا التصنيف",
    addCategoryPrompt: "مجلد جديد",
    editCategoryPrompt: "تعديل المجلد",
    folderNameLabel: "اسم المجلد:",
    folderPlaceholder: "أدخل اسم المجلد...",
    save: "حفظ",
    confirmDeleteCategory: "هل تريد بالتأكيد حذف المجلد '{cat}'؟ سيتم نقل ملاحظاته إلى عام (General).",
    categoryExists: "هذا المجلد موجود بالفعل!",
    categoryNameEmpty: "لا يمكن أن يكون اسم المجلد فارغاً.",
    passwordLabel: "كلمة المرور",
    passwordPlaceholder: "اختياري...",
    lockedNoteTitle: "ملاحظة محمية بكلمة سر",
    lockedNoteDesc: "أدخل كلمة المرور لعرض وتعديل هذه الملاحظة.",
    unlockPlaceholder: "أدخل كلمة المرور...",
    unlockBtn: "فتح الملاحظة",
    wrongPassword: "كلمة المرور غير صحيحة! حاول مجدداً.",
    noteUnlocked: "تم فتح الملاحظة بنجاح!",
    lockedFolder: "كلمات المرور",
    lockedNotesTitle: "الملاحظات المحمية بكلمة سر",
    switchAccount: "تبديل الحساب",
    shortcutsTitle: "اختصارات لوحة المفاتيح",
    trashTitle: "المحذوفات مؤخراً",
    trashNotesLabel: "الملاحظات المحذوفة",
    trashDesc: "استعد الملاحظات المحذوفة أو احذفها نهائياً. الوسائط تبقى مؤجلة حتى الاستعادة.",
    trashViewBtn: "عرض",
    trashHideBtn: "إخفاء",
    trashEmptyMsg: "سلة المحذوفات فارغة.",
    trashRestore: "استعادة",
    trashDeleteForever: "حذف نهائي",
    trashEmptyAll: "إفراغ السلة",
    trashConfirmTitle: "حذف نهائي؟",
    trashConfirmSingle: "لن تتمكن من استرجاع هذه الملاحظة بعد الحذف النهائي.",
    trashConfirmAll: "سيتم حذف جميع الملاحظات في السلة نهائياً.",
    savedAccountsTitle: "الحسابات المحفوظة على هذا الجهاز",
    accountTabLabel: "الحساب",
    savedLinksFilter: "الروابط",
    saveMediaShort: "حفظ الرابط",
    axisLibUrlPlaceholder: "الصق رابط يوتيوب أو تيك توك أو إنستغرام أو ميديا...",
    searchSettings: "ابحث في الإعدادات",
    settingsPreferences: "التفضيلات",
    settingsGeneral: "عام",
    settingsFeaturesGroup: "مزايا مساحة العمل",
    settingsFeaturesTitle: "المزايا وأقسام الشريط الجانبي",
    settingsFeaturesDesc: "فعّل أو أوقف أي ميزة لإبقاء الشريط الجانبي مرتباً ومركزاً.",
    settingsSystemGroup: "النظام",
    mediaSaverNav: "حفظ الميديا",
    phoneLinkNav: "ربط الهاتف",
    remindersNav: "التذكيرات",
    selectNotes: "تحديد",
    selectAll: "تحديد الكل",
    deleteSelected: "حذف المحدد",
    fmtText: "نص عادي",
    fmtH1: "عنوان 1",
    fmtH2: "عنوان 2",
    fmtH3: "عنوان 3",
    fmtBullet: "قائمة نقطية",
    fmtNumbered: "قائمة مرقمة",
    fmtQuote: "اقتباس",
    fmtCodeBlock: "مربع كود",
    fmtTable: "إدراج جدول",
    pinnedBottomLabel: "مثبت",
    favoritesFilter: "المفضلة",
    allFolders: "كل المجلدات",
    viewNote: "عرض",
    openNote: "فتح الملاحظة",
    addToFavorites: "إضافة للمفضلة",
    removeFromFavorites: "إزالة من المفضلة",
    resetDefaults: "استعادة الافتراضي",
    shortcutReserved: "هذا الاختصار محجوز للمتصفح أو ويندوز.",
    shortcutInUse: "هذا الاختصار مستخدم بالفعل.",
    unselectNote: "إلغاء التحديد",
    chatWelcomeGreeting: "بم تفكر يا {name}؟",
    aiImprove: "تحسين الكتابة",
    aiFix: "التدقيق اللغوي",
    aiSummarize: "تلخيص",
    aiExplain: "شرح",
    aiTranslate: "ترجمة (عربي ↔ إنجليزي)",
    editingNote: "تعديل الملاحظة",
    aiPromptPlaceholder: "اطلب من Matrix أي شيء لهذه الملاحظة...",
    aiCustomShort: "اسأل Matrix...",
    aiReplace: "استبدال",
    aiInsertBelow: "إدراج أسفل",
    pictureInPicture: "نافذة عائمة فوق التطبيقات",
    playbackSpeed: "السرعة",
    loopLabel: "تكرار",
    onLabel: "مفعل",
    offLabel: "متوقف",
    playlistsFilter: "قوائم التشغيل",
    newPlaylist: "قائمة جديدة",
    addToPlaylist: "إضافة لقائمة تشغيل",
    playlistNamePlaceholder: "اسم القائمة...",
    create: "إنشاء",
    playAll: "تشغيل الكل",
    addMedia: "إضافة عناصر",
    backLabel: "رجوع",
    copyLink: "نسخ الرابط",
    installApp: "تثبيت التطبيق",
    addContextTitle: "إضافة خيارات",
    syncAvailableGuest: "المزامنة السحابية متاحة — سجّل دخول",
    syncActiveCloud: "متزامن سحابياً",
    itemsCountLabel: "عنصر",
    removeFromPlaylist: "إزالة من القائمة",
    addNewAccount: "+ إضافة حساب آخر",
    aiThinking: "Matrix جاري التفكير...",
    aiErrorToast: "Matrix يحتاج اتصال إنترنت حالياً.",
    starredBulkToast: "تم تحديث النجمة لـ {n} ملاحظات",
    movedBulkToast: "تم نقل {n} ملاحظات إلى {cat}",
    lockedNotesSubtitle: "ملاحظاتك الخاصة والمشفرة بكلمات مرور شخصية.",
    lockedNoteHiddenTitle: "ملاحظة مغلقة ومحمية",
    clickToUnlock: "اضغط لإدخال كلمة السر وعرض الملاحظة",
    protectedBadge: "محمية",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    signedInAs: "تم تسجيل الدخول كـ",
    signedOutSuccess: "تم تسجيل الخروج بنجاح",
    signedInSuccess: "تم تسجيل الدخول بنجاح!",
    authTitle: "تسجيل الدخول إلى ملاحظاتي",
    authTitleSignUp: "إنشاء حساب جديد",
    authSubtitle: "اختر طريقة تسجيل الدخول أو إنشاء الحساب.",
    authMethodsTitle: "استخدم الهاتف أو البريد الإلكتروني",
    authMethodsSubtitle: "اختر طريقة تسجيل الدخول المناسبة لك.",
    authEmailAccountHint: "إذا أنشأت الحساب عبر Google، سجّل الدخول به أولًا ثم أضف كلمة مرور للبريد من قائمة حسابك.",
    signInGoogle: "المتابعة باستخدام Google",
    phoneEmailChoice: "استخدم الهاتف أو البريد الإلكتروني",
    authOr: "أو",
    authBack: "رجوع",
    authEmailTab: "البريد الإلكتروني",
    authPhoneTab: "الهاتف",
    authPhoneHint: "اكتب رقمك مع رمز الدولة، مثل ‎+20. هنبعت لك رسالة نصية عليها كود التحقق.",
    authPhoneAccountHint: "لمزامنة نفس ملاحظات Google أو البريد، سجّل الدخول بذلك الحساب أولًا ثم اربط رقمك من قائمة الملف الشخصي.",
    authPhoneLabel: "رقم الهاتف",
    authSendCode: "إرسال رمز التحقق",
    authCodeLabel: "رمز التحقق",
    authVerifyCode: "تحقق وتابع",
    authPhoneInvalid: "اكتب رقم هاتف صحيحًا بالصيغة الدولية، مثل ‎+201012345678.",
    authCodeSent: "تم إرسال رمز التحقق برسالة SMS.",
    authEmailVerificationSent: "أرسلنا رابط تأكيد إلى {email}. افتحه ثم سجّل الدخول. راجع مجلد الرسائل غير المرغوب فيها إن لم تجده.",
    authEmailNotVerified: "أكد بريدك الإلكتروني قبل تسجيل الدخول. أرسلنا رابطًا جديدًا إلى {email}.",
    authCodeInvalid: "اكتب رمز التحقق الذي وصلك.",
    authPhoneRateLimited: "محاولات تحقق كثيرة. انتظر قليلًا قبل طلب رمز جديد.",
    phoneAuthNotEnabled: "تسجيل الهاتف معطّل في Firebase. فعّل Authentication ثم Sign-in method ثم Phone، واسمح برسائل SMS لبلدك.",
    phoneAlreadyLinked: "رقم الهاتف مرتبط بالفعل بحساب.",
    phoneLinkHint: "تحقق من رقمك لإضافته كطريقة أخرى لتسجيل الدخول إلى هذا الحساب.",
    phoneUser: "مستخدم الهاتف",
    linkPhone: "إضافة الهاتف لتسجيل الدخول",
    phoneLinked: "تمت إضافة الهاتف إلى هذا الحساب.",
    authResendCode: "إعادة إرسال رمز التحقق",
    orEmail: "أو تسجيل الدخول بالبريد الإلكتروني",
    nameLabel: "الاسم الكامل",
    emailLabel: "البريد الإلكتروني",
    submitSignIn: "دخول",
    submitSignUp: "إنشاء الحساب",
    noAccount: "ليس لديك حساب؟",
    haveAccount: "لديك حساب بالفعل؟",
    createAccount: "إنشاء حساب",
    loginPrompt: "تسجيل الدخول",
    authSuccessToast: "أهلاً بك يا {name}! تتم الآن مزامنة ملاحظاتك بين أجهزتك.",
    authSignedOutToast: "تم تسجيل الخروج بنجاح",
    googleSignInHeading: "تسجيل الدخول باستخدام Google",
    googleSignInSub: "اختيار حساب للمتابعة إلى ملاحظاتي",
    googleEmailLabel: "البريد الإلكتروني",
    googleNameLabel: "الاسم الكامل",
    googleConsent: "للمتابعة، ستشارك Google اسمك وعنوان بريدك الإلكتروني ولغتك المفضلة وصورة ملفك الشخصي مع Codev Axis.",
    cancelBtn: "إلغاء",
    googleContinueBtn: "متابعة",
    errInvalidEmail: "يرجى إدخال بريد إلكتروني صالح.",
    errShortPassword: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
    errNameRequired: "يرجى كتابة اسمك الكامل.",
    errEmailExists: "يوجد حساب مسجل بهذا البريد الإلكتروني بالفعل.",
    errInvalidCredentials: "البريد أو كلمة المرور غير صحيحين، أو أن الحساب يستخدم Google فقط. إذا أنشأت الحساب عبر Google، سجّل الدخول به أولًا ثم أضف كلمة مرور للبريد من قائمة حسابك.",
    authLinkEmail: "إضافة بريد وكلمة مرور",
    authLinkEmailHint: "أضف كلمة مرور لهذا الحساب الحالي؛ ستظل ملاحظاتك مرتبطة بالحساب نفسه.",
    authLinkEmailSuccess: "تمت إضافة البريد وكلمة المرور إلى هذا الحساب.",
    authEmailAlreadyLinked: "تسجيل الدخول بالبريد وكلمة المرور مضاف بالفعل لهذا الحساب.",
    authLinkEmailConflict: "هذا البريد مرتبط بحساب آخر. سجّل الدخول إلى ذلك الحساب أولًا؛ لا يمكن دمج الحسابات تلقائيًا.",
    googleProvider: "حساب Google",
    emailProvider: "حساب محلي",
    phoneProvider: "الهاتف",
    langName: "العربية",
    cloudSync: "مزامنة السحابة",
    syncModalTitle: "مزامنة السحابة وربط الأجهزة",
    syncModalSubtitle: "احتفظ بملاحظاتك متزامنة بسلاسة بين الموبايل واللابتوب وكافة أجهزتك.",
    yourSyncCode: "رمز ربط جهازك:",
    syncCodeHint: "أدخل هذا الرمز على الموبايل أو أي جهاز آخر لربط الأجهزة فوراً.",
    syncQrHint: "امسح الكود بكاميرا الموبايل لفتح ومزامنة كافة ملاحظاتك فوراً!",
    orLinkOther: "أو اربط مع جهاز آخر",
    enterCodeFromOther: "أدخل رمز المزامنة من جهازك الآخر:",
    linkBtn: "ربط ومزامنة",
    syncNow: "مزامنة فورية",
    addPhoto: "صورة",
    recordVoice: "صوت",
    addVideo: "فيديو",
    attachFile: "ملف",
    done: "تم",
    download: "تحميل",
    syncSuccess: "تمت المزامنة مع السحابة بنجاح!",
    profileSubtitle: "إدارة بيانات حسابك.",
    emailLabel: "البريد الإلكتروني",
    chatModeTitle: "وضع المحادثة",
    chatModeDesc: "اعرض ملاحظاتك ومجلداتك كمحادثة تفاعلية متصلة.",
    chatPlaceholder: "اكتب ملاحظة...",
    chatWelcomeTitle: "ما الذي تود تدوينه؟",
    chatWelcomeDescription: "ملاحظاتك معك في كل مكان — مزامنة سحابية لحظية، مدعومة بـ Matrix، وسريعة الوصول دائمًا.",
    chatAddTitle: "إضافة عنوان",
    chatAddLock: "كلمة مرور",
    copyImg: "نسخ الصورة",
    copyTitle: "نسخ العنوان",
    copyContentOnly: "نسخ المحتوى",
    copyTitleAndContent: "نسخ العنوان والمحتوى",
    firstNoteTitle: "احتفظ بملاحظاتك معك",
    firstNoteDescription: "سجّل الدخول لمزامنة ملاحظاتك بين أجهزتك، أو تابع كضيف على هذا الجهاز.",
    firstNoteSignIn: "سجّل الدخول للحفظ والمزامنة",
    firstNoteGuest: "المتابعة كضيف",
    signInToSaveNotes: "سجّل الدخول لحفظ الملاحظات",
    noNotesYet: "لا توجد ملاحظات بعد",
    imageCopied: "تم نسخ الصورة!",
    imageCopyFailed: "تعذر نسخ الصورة.",
    syncLinked: "تم ربط الجهاز بنجاح ومزامنة كافة الملاحظات!",
    syncError: "حدث خطأ أثناء المزامنة، يرجى المحاولة لاحقاً.",
  }

};

// --- Storage & State Management ---
const CLOUD_OPERATION_TIMEOUT_MS = 15000;

class NoteApp {
  constructor() {
    this.localNotesOwnerUid = localStorage.getItem("codev_notes_owner_uid") || null;
    this.notes = this.loadNotes();
    this.categories = this.loadCategories(this.localNotesOwnerUid);
    this.categoriesExpanded = false;
    this.deletedNoteTombstones = this.loadDeletedNoteTombstones(this.localNotesOwnerUid);
    this.categoriesUpdatedAt = Number(localStorage.getItem(
      this.localNotesOwnerUid ? `codev_categories_updated_at_${this.localNotesOwnerUid}` : "codev_categories_updated_at"
    ) || 0);
    this.noteSnapshot = new Map(this.notes.map(note => [String(note.id), this.noteSnapshotValue(note)]));
    this.noteUpdatedAtMap = new Map(this.notes.map(note => [String(note.id), this.timestampMillis(note.updatedAt || note.createdAt)]));
    this.categorySnapshot = JSON.stringify(this.categories);
    this.cloudSyncTimer = null;
    this.cloudPushTimer = null;
    this.isCloudSyncing = false;
    this.isPushingCloud = false;
    this.cloudSyncPending = false;
    this.pendingCloudNoteIds = new Set();
    this.pendingCloudSettings = false;
    this.firebaseSyncUid = null;
    this.accountWatchUid = null;
    this.accountWatchUnsubscribe = null;
    this.pendingEmailAuth = false;
    this.isCloudConnected = false;
    this.lastCloudSyncErrorAt = 0;
    this.lastCloudSyncError = null;
    this.currentLanguage = localStorage.getItem("note_lang") || "en";
    this.currentTheme = localStorage.getItem("note_theme") || "dark";
    this.chatMode = localStorage.getItem("note_chat_mode") === "true";
    this.chatPendingAttachments = [];
    this.chatCategoryOverride = null;
    this.chatMediaRecorder = null;
    this.chatAudioChunks = [];
    const savedFilter = localStorage.getItem("note_current_filter") || "all";
    this.currentFilter = (["all", "starred", "locked", "library"].includes(savedFilter) || this.categories.includes(savedFilter))
      ? savedFilter
      : "all";
    this.searchQuery = "";
    this.mediaFilter = localStorage.getItem("note_media_filter") || "all";
    this.editingNoteId = null;
    this.editingChatNoteId = null;
    this.pendingReminderAt = null;
    this.pendingChatReminderAt = null;
    this._mediaBlobCache = new Map();
    this._videoThumbCache = new Map();
    this._videoThumbPending = new Map();
    this.pendingFirstNoteAction = null;
    this.selectedColor = "default";
    this.isPinned = false;
    this.isStarred = false;
    this.activeContextMenuNoteId = null;
    this.currentUser = this.loadCurrentUser();
    this.authMode = "signin";
    this.trashedNotes = this.loadTrashedNotes(this.localNotesOwnerUid);
    this.selectedNoteIds = new Set();
    this.isMultiSelectMode = false;
    this._forceChatScroll = true;
    this._confirmResolve = null;
    this.customShortcuts = this.loadShortcuts();
    this.favoriteMediaIds = this.loadFavoriteMediaIds();
    this.playlists = this.loadPlaylists();
    this.activePlaylistId = null;
    this._activePlaylistQueue = null;
    this._deferredInstallPrompt = null;
    this.libraryFolderFilter = "all";
    this.recordingShortcutAction = null;
    this._miniPlayerMedia = null;
    this._miniPlayerEl = null;

    // Media & Voice Recorder State
    this.currentAttachments = [];
    this.mediaDB = null;
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.recordStartTime = null;
    this.recordInterval = null;
    this.voiceStream = null;
    this.activeAudio = null;

    // Google Keep Background Theme State
    this.selectedBg = "none";
    this.customBgData = null;

    // Automatic Account Cloud Sync State
    this.isSyncing = false;

    this.initElements();
    this.initAxisModules();
    [this.authEmailInput, this.authPasswordInput].forEach(input => {
      if (!input) return;
      ["pointerdown", "focus"].forEach(eventName => {
        input.addEventListener(eventName, () => input.removeAttribute("readonly"), { once: true });
      });
    });
    this._mediaDbReady = this.initMediaDB();
    this.setupAutoFormatting();
    if (localStorage.getItem("note_sidebar_collapsed") === "true" && window.innerWidth > 730) {
      document.body.classList.add("sidebar-collapsed");
    }
    this.initEvents();
    window.addEventListener("beforeunload", () => this.saveEditorDraft());
    window.addEventListener("codev:firebase-auth", event => {
      this.handleFirebaseAuthState(event.detail).catch(error => this.handleCloudSyncError(error));
    });
    window.addEventListener("online", async () => {
      try {
        const bridge = window.CodevFirebase;
        const user = bridge?.auth.currentUser || await bridge?.authReady;
        if (user) await this.handleFirebaseAuthState(user);
      } catch (error) {
        this.handleCloudSyncError(error);
      }
    });
    window.addEventListener("focus", () => {
      const uid = this.currentUser?.firebaseUid;
      if (!uid) return;
      this.ensureRealtimeWatch(uid);
      if (this.pendingCloudNoteIds.size || this.pendingCloudSettings) {
        this.flushDirtyCloudChanges();
      } else if (!this.isCloudConnected) {
        this.scheduleCloudSync(80);
      }
    });
    document.addEventListener("visibilitychange", () => {
      const uid = this.currentUser?.firebaseUid;
      if (!uid) return;
      if (document.hidden) {
        if (this.pendingCloudNoteIds.size || this.pendingCloudSettings) {
          this.flushDirtyCloudChanges();
        }
        return;
      }
      this.ensureRealtimeWatch(uid);
      if (this.pendingCloudNoteIds.size || this.pendingCloudSettings) {
        this.flushDirtyCloudChanges();
      } else if (!this.isCloudConnected) {
        this.scheduleCloudSync(80);
      }
    });
    window.addEventListener("pagehide", () => {
      if (this.currentUser?.firebaseUid && (this.pendingCloudNoteIds.size || this.pendingCloudSettings)) {
        this.flushDirtyCloudChanges();
      }
    });
    window.addEventListener("storage", event => {
      if (event.key === "offline_notes_data" || event.key?.startsWith("offline_notes_data_")) {
        if (this.currentUser?.firebaseUid) this.scheduleCloudSync(300);
      }
    });
    this.cloudPollTimer = setInterval(() => {
      const uid = this.currentUser?.firebaseUid;
      if (!document.hidden && navigator.onLine && uid && !this.isCloudSyncing && !this.isPushingCloud) {
        this.ensureRealtimeWatch(uid);
        if (this.pendingCloudNoteIds.size || this.pendingCloudSettings) {
          this.scheduleFastPush(30);
        } else if (!this.isCloudConnected) {
          this.scheduleCloudSync(80);
        }
      }
    }, 15000);
    window.addEventListener("offline", () => {
      this.isCloudConnected = false;
      this.updateSyncUI();
    });
    this.autoSyncAccount();
    this.applyTheme(this.currentTheme);
    this.applyLanguage(this.currentLanguage);
    this.updateAuthUI();

    this.restoreSectionCollapseState();
    this.applyInitialRoute();
    window.addEventListener("popstate", (e) => this.handlePopState(e));
    this.syncSavedFilterUI();
    this.renderShortcutUI();
    this.render();
    if (this._pendingRouteNoteId) {
      const targetNote = this.notes.find(n => String(n.id) === String(this._pendingRouteNoteId));
      this._pendingRouteNoteId = null;
      if (targetNote) this.openEditor(targetNote.id, false, { fullPage: true });
    }
    this.restoreEditorDraft();
    this.renderSavedAccounts();
    this.renderTrashList();
    this.startReminderEngine();
  }

  getDefaultShortcuts() {
    return { newNote: ".", chatMode: "]", search: "/", settings: ",", language: "alt+l" };
  }

  migrateLegacyShortcutKey(combo) {
    if (!combo || typeof combo !== "string") return "";
    const arMap = {
      "ض": "q", "ص": "w", "ث": "e", "ق": "r", "ف": "t", "غ": "y", "ع": "u", "ه": "i", "خ": "o", "ح": "p",
      "ج": "[", "د": "]", "ش": "a", "س": "s", "ي": "d", "ب": "f", "ل": "g", "ا": "h", "ت": "j", "ن": "k",
      "م": "l", "ك": ";", "ط": "'", "ئ": "z", "ء": "x", "ؤ": "c", "ر": "v", "لا": "b", "ى": "n", "ة": "m",
      "و": ",", "ز": ".", "ظ": "/", "ذ": "`"
    };
    const parts = combo.split("+").map(p => arMap[p] || p);
    return parts.join("+");
  }

  codeToShortcutKey(code) {
    if (!code) return null;
    if (/^Key([A-Z])$/.test(code)) return code.slice(3).toLowerCase();
    if (/^Digit([0-9])$/.test(code)) return code.slice(5);
    if (/^Numpad([0-9])$/.test(code)) return code.slice(6);
    const codeMap = {
      Period: ".",
      NumpadDecimal: ".",
      Comma: ",",
      Slash: "/",
      NumpadDivide: "/",
      Backslash: "\\",
      BracketLeft: "[",
      BracketRight: "]",
      Backquote: "`",
      Minus: "-",
      NumpadSubtract: "-",
      Equal: "=",
      Semicolon: ";",
      Quote: "'",
      Space: "Space"
    };
    return codeMap[code] || null;
  }

  loadShortcuts() {
    try {
      const saved = JSON.parse(localStorage.getItem("codev_custom_shortcuts") || "null");
      const merged = { ...this.getDefaultShortcuts(), ...(saved && typeof saved === "object" ? saved : {}) };
      Object.keys(merged).forEach(k => {
        merged[k] = this.migrateLegacyShortcutKey(merged[k]) || this.getDefaultShortcuts()[k];
      });
      return merged;
    } catch {
      return this.getDefaultShortcuts();
    }
  }

  saveShortcuts() {
    try {
      localStorage.setItem("codev_custom_shortcuts", JSON.stringify(this.customShortcuts));
    } catch {}
    this.markSettingsDirty?.();
  }

  formatShortcutLabel(combo) {
    if (!combo) return ".";
    return combo.split("+").map(p => (p.length === 1 ? p.toUpperCase() : p[0].toUpperCase() + p.slice(1))).join(" + ");
  }

  renderShortcutUI() {
    document.querySelectorAll(".shortcut-recorder-btn").forEach(btn => {
      const act = btn.dataset.shortcutAction;
      const val = this.customShortcuts[act] || this.getDefaultShortcuts()[act];
      btn.textContent = this.formatShortcutLabel(val);
      btn.classList.toggle("is-recording", this.recordingShortcutAction === act);
    });
    const newHint = this.formatShortcutLabel(this.customShortcuts.newNote);
    if (this.newNoteShortcutHint) this.newNoteShortcutHint.textContent = newHint;
    if (this.newNoteBtn) this.newNoteBtn.title = `${this.t("newNote")} (${newHint})`;
    if (this.railNewNoteBtn) this.railNewNoteBtn.title = `${this.t("newNote")} (${newHint})`;
    if (this.mobileNewNoteBtn) this.mobileNewNoteBtn.title = `${this.t("newNote")} (${newHint})`;
  }

  normalizeShortcutFromEvent(e) {
    const rawKey = e.key;
    if (["Control", "Shift", "Alt", "Meta", "CapsLock", "NumLock"].includes(rawKey)) return null;
    const fromCode = this.codeToShortcutKey(e.code);
    const migratedRaw = this.migrateLegacyShortcutKey(rawKey === " " ? "Space" : (rawKey?.length === 1 ? rawKey.toLowerCase() : rawKey));
    const lower = fromCode || migratedRaw;
    if (!lower) return null;
    const parts = [];
    if (e.ctrlKey || e.metaKey) parts.push("ctrl");
    if (e.altKey) parts.push("alt");
    if (e.shiftKey && (lower.length > 1 || e.ctrlKey || e.altKey)) parts.push("shift");
    parts.push(lower);
    return parts.join("+");
  }

  isReservedSystemShortcut(combo, e) {
    if (!combo) return true;
    const key = (e.key || "").toLowerCase();
    if (e.metaKey) return true;
    if (/^f([1-9]|1[0-2])$/.test(key)) return true;
    if (["escape", "tab", "enter", "backspace", "delete", " "].includes(key) && !e.ctrlKey && !e.altKey) return true;
    const blockedCombos = new Set([
      "ctrl+c", "ctrl+v", "ctrl+x", "ctrl+z", "ctrl+y", "ctrl+a", "ctrl+s",
      "ctrl+r", "ctrl+w", "ctrl+t", "ctrl+n", "ctrl+f", "ctrl+p", "ctrl+l",
      "ctrl+h", "ctrl+j", "alt+tab", "alt+f4"
    ]);
    return blockedCombos.has(combo.toLowerCase());
  }

  loadFavoriteMediaIds() {
    try {
      const saved = JSON.parse(localStorage.getItem("codev_favorite_media") || "[]");
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  }

  saveFavoriteMediaIds() {
    try {
      localStorage.setItem("codev_favorite_media", JSON.stringify([...this.favoriteMediaIds]));
    } catch {}
    this.markSettingsDirty?.();
  }

  loadPlaylists() {
    try {
      const saved = JSON.parse(localStorage.getItem("codev_media_playlists") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  savePlaylists() {
    try {
      localStorage.setItem("codev_media_playlists", JSON.stringify(this.playlists));
    } catch {}
    this.markSettingsDirty?.();
  }

  // Saved Accounts & Trash Persistence Helpers
  loadSavedAccounts() {
    try {
      const list = JSON.parse(localStorage.getItem("codev_saved_accounts") || "[]");
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  saveSavedAccounts(list) {
    try {
      localStorage.setItem("codev_saved_accounts", JSON.stringify(list));
    } catch {}
  }

  rememberSavedAccount(user) {
    if (!user || (!user.email && !user.firebaseUid)) return;
    const list = this.loadSavedAccounts().filter(
      acc => acc.uid !== (user.firebaseUid || user.uid) && (!user.email || acc.email !== user.email)
    );
    list.unshift({
      uid: user.firebaseUid || user.uid,
      name: user.name || user.email?.split("@")[0] || "User",
      email: user.email || "",
      picture: user.picture && user.picture.length < 150000 ? user.picture : "avatar.png",
      provider: user.provider || "google"
    });
    this.saveSavedAccounts(list.slice(0, 6));
  }

  removeSavedAccount(uidOrEmail) {
    const list = this.loadSavedAccounts().filter(acc => acc.uid !== uidOrEmail && acc.email !== uidOrEmail);
    this.saveSavedAccounts(list);
    this.renderSavedAccounts();
  }

  loadTrashedNotes(uid = null) {
    try {
      const key = uid ? `offline_notes_trash_${uid}` : "offline_notes_trash_guest";
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  saveTrashedNotes() {
    try {
      const key = this.localNotesOwnerUid ? `offline_notes_trash_${this.localNotesOwnerUid}` : "offline_notes_trash_guest";
      localStorage.setItem(key, JSON.stringify(this.trashedNotes));
    } catch {}
  }

  // Auth Storage Helpers
  loadCurrentUser() {
    try {
      const data = localStorage.getItem("offline_notes_user");
      if (data) {
        const u = JSON.parse(data);
        if (u) {
          // The old app silently signed everyone in to this demo account.
          if (u.id === "hg_owner" || u.provider === "email" || (u.provider === "google" && (!u.firebaseUid || typeof u.id !== "string")) || (u.email?.toLowerCase() === "thehamzagamal@gmail.com" && u.picture === "avatar.png" && u.provider === "google")) {
            localStorage.removeItem("offline_notes_user");
            return null;
          }
          if (!u.picture || u.email?.toLowerCase().includes("hamza")) {
            u.picture = u.picture || "avatar.png";
          }
          return u;
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  saveCurrentUser(user) {
    try {
      if (user) {
        localStorage.setItem("offline_notes_user", JSON.stringify(user));
        this.rememberSavedAccount(user);
      } else {
        localStorage.removeItem("offline_notes_user");
      }
      this.renderSavedAccounts?.();
    } catch (e) {
      console.error("Failed to save user:", e);
    }
  }

  // LocalStorage Helpers
  loadNotes() {
    try {
      let data = null;
      if (this.localNotesOwnerUid) {
        data = localStorage.getItem(`offline_notes_data_${this.localNotesOwnerUid}`);
      } else {
        data = localStorage.getItem("offline_notes_data_guest");
        if (data === null && !localStorage.getItem("codev_guest_notes_initialized")) {
          const legacy = localStorage.getItem("offline_notes_data");
          if (legacy) data = legacy;
          localStorage.setItem("codev_guest_notes_initialized", "1");
        }
      }
      let list = data ? JSON.parse(data) : [];
      // Clean out any test dummy notes
      list = list.filter(n => n.id !== "n1" && n.title !== "Hamza important note");
      // Ensure all password protected notes are locked on startup
      list.forEach(n => {
        delete n._unlocked;
      });
      return list;
    } catch (e) {
      console.error("Failed to parse notes from localStorage:", e);
      return [];
    }
  }

  loadCategories(uid = null) {
    try {
      const accountData = uid ? localStorage.getItem(`offline_notes_categories_${uid}`) : null;
      const data = accountData || localStorage.getItem("offline_notes_categories");
      return data ? JSON.parse(data) : ["Personal", "Work", "Ideas", "Important", "Study"];
    } catch (e) {
      return ["Personal", "Work", "Ideas", "Important", "Study"];
    }
  }

  touchCategory(catName) {
    if (!catName) return;
    const idx = this.categories.indexOf(catName);
    if (idx > 0) {
      this.categories.splice(idx, 1);
      this.categories.unshift(catName);
      this.saveCategories();
    }
  }

  saveCategories(syncToCloud = true) {
    try {
      const nextSnapshot = JSON.stringify(this.categories);
      const changed = nextSnapshot !== this.categorySnapshot;
      if (changed) {
        this.categoriesUpdatedAt = Math.max(this.nowMillis(), this.categoriesUpdatedAt + 1);
      }
      this.categorySnapshot = nextSnapshot;
      localStorage.setItem("offline_notes_categories", JSON.stringify(this.categories));
      localStorage.setItem("codev_categories_updated_at", String(this.categoriesUpdatedAt));
      if (this.localNotesOwnerUid) {
        localStorage.setItem(`offline_notes_categories_${this.localNotesOwnerUid}`, JSON.stringify(this.categories));
        localStorage.setItem(`codev_categories_updated_at_${this.localNotesOwnerUid}`, String(this.categoriesUpdatedAt));
      }
      if (syncToCloud && changed) {
        this.pendingCloudSettings = true;
        this.scheduleFastPush(30);
      }
    } catch (e) {
      console.error("Failed to save categories:", e);
    }
  }

  saveNotes(syncToCloud = true) {
    try {
      const previousIds = new Set(this.noteSnapshot.keys());
      const nextSnapshot = new Map();
      const nextUpdatedAtMap = new Map();
      const now = this.nowMillis();
      let hasChanges = false;
      this.notes.forEach(note => {
        const id = String(note.id);
        const previous = this.noteSnapshot.get(id);
        const current = this.noteSnapshotValue(note);
        const prevTs = Math.max(
          this.noteUpdatedAtMap.get(id) || 0,
          this.timestampMillis(note.updatedAt || note.createdAt),
          this.timestampMillis(this.deletedNoteTombstones[id])
        );
        if (previous === undefined || previous !== current) {
          note.updatedAt = Math.max(now, prevTs + 1);
          delete this.deletedNoteTombstones[id];
          if (syncToCloud) {
            this.pendingCloudNoteIds.add(id);
            hasChanges = true;
          }
        }
        nextSnapshot.set(id, this.noteSnapshotValue(note));
        nextUpdatedAtMap.set(id, this.timestampMillis(note.updatedAt || note.createdAt));
        previousIds.delete(id);
      });
      previousIds.forEach(id => {
        const prevTs = Math.max(
          this.noteUpdatedAtMap.get(id) || 0,
          this.timestampMillis(this.deletedNoteTombstones[id])
        );
        this.deletedNoteTombstones[id] = Math.max(now, prevTs + 1);
        if (syncToCloud) {
          this.pendingCloudNoteIds.add(id);
          hasChanges = true;
        }
      });
      this.noteSnapshot = nextSnapshot;
      this.noteUpdatedAtMap = nextUpdatedAtMap;
      // Ensure all heavy attachment binaries stay in IndexedDB while preserving tiny <4KB thumbs so cards never break
      const lightweightNotes = this.notes.map(note => {
        if (!Array.isArray(note.attachments) || !note.attachments.length) return note;
        const lightAtts = note.attachments.map(att => {
          if (att?.dataUrl && att.dataUrl.length > 4096) {
            this.saveMediaBlob(att.id, att.dataUrl).catch(() => {});
            const copy = { ...att };
            if (!copy.thumbDataUrl && copy.type === "image" && copy.dataUrl.length <= 24000) {
              copy.thumbDataUrl = copy.dataUrl;
            }
            delete copy.dataUrl;
            return copy;
          }
          return att;
        });
        return { ...note, attachments: lightAtts };
      });
      const serializedNotes = JSON.stringify(lightweightNotes);
      localStorage.setItem("offline_notes_data", serializedNotes);
      try {
        localStorage.setItem("offline_notes_permanent_vault", serializedNotes);
      } catch {}
      if (this.localNotesOwnerUid) {
        localStorage.setItem(`offline_notes_data_${this.localNotesOwnerUid}`, serializedNotes);
        localStorage.setItem(`offline_notes_deleted_${this.localNotesOwnerUid}`, JSON.stringify(this.deletedNoteTombstones));
      } else {
        localStorage.setItem("codev_guest_notes_initialized", "1");
        localStorage.setItem("offline_notes_data_guest", serializedNotes);
      }
      if (syncToCloud && hasChanges) {
        this.scheduleFastPush(30);
      }
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
    }
  }

  noteSnapshotValue(note) {
    const snapshot = { ...note };
    delete snapshot._unlocked;
    if (Array.isArray(snapshot.attachments) && snapshot.attachments.length) {
      snapshot.attachments = snapshot.attachments.map(att => {
        const len = att.dataUrl ? att.dataUrl.length : 0;
        if (len <= 1024) return att;
        return { ...att, dataUrl: `__len_${len}_${att.dataUrl.slice(-24)}` };
      });
    }
    return JSON.stringify(snapshot);
  }

  loadDeletedNoteTombstones(uid) {
    try {
      const key = uid ? `offline_notes_deleted_${uid}` : "offline_notes_deleted";
      return JSON.parse(localStorage.getItem(key) || "{}");
    } catch (error) {
      return {};
    }
  }

  persistDeletedNoteTombstones() {
    const key = this.localNotesOwnerUid
      ? `offline_notes_deleted_${this.localNotesOwnerUid}`
      : "offline_notes_deleted";
    localStorage.setItem(key, JSON.stringify(this.deletedNoteTombstones));
  }

  // Initialize DOM References
  initElements() {
    // Sidebar & Navigation
    this.sidebar = document.getElementById("sidebar");
    this.sidebarResizeHandle = document.getElementById("sidebarResizeHandle");
    this.sidebarOverlay = document.getElementById("sidebarOverlay");
    this.openSearchBtn = document.getElementById("openSearchBtn");
    this.searchModal = document.getElementById("searchModal");
    this.clearSearchBtn = document.getElementById("clearSearchBtn");
    this.closeSearchBtn = document.getElementById("closeSearchBtn");
    this.searchResults = document.getElementById("searchResults");
    this.searchResultsTitle = document.getElementById("searchResultsTitle");
    this.toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
    this.closeSidebarBtn = document.getElementById("closeSidebarBtn");
    this.sidebarRail = document.getElementById("sidebarRail");
    this.railToggleBtn = document.getElementById("railToggleBtn");
    this.railNewNoteBtn = document.getElementById("railNewNoteBtn");
    this.railSearchBtn = document.getElementById("railSearchBtn");
    this.railAllNotesBtn = document.getElementById("railAllNotesBtn");
    this.railCategoriesBtn = document.getElementById("railCategoriesBtn");
    this.railRecentBtn = document.getElementById("railRecentBtn");
    this.railPopover = document.getElementById("railPopover");
    this.railLibraryBtn = document.getElementById("railLibraryBtn");
    this.railAuthBtn = document.getElementById("railAuthBtn");
    this.newNoteBtn = document.getElementById("newNoteBtn");
    this.emptyNewNoteBtn = document.getElementById("emptyNewNoteBtn");
    this.libraryBtn = document.getElementById("libraryBtn");
    this.recentNotesNav = document.getElementById("recentNotesNav");
    this.navItems = document.querySelectorAll(".nav-item[data-filter]");
    this.categoriesNav = document.getElementById("categoriesNav");
    this.addCategoryBtn = document.getElementById("addCategoryBtn");
    this.toggleCategoriesBtn = document.getElementById("toggleCategoriesBtn");
    this.toggleRecentBtn = document.getElementById("toggleRecentBtn");
    this.countAll = document.getElementById("countAll");
    this.countStarred = document.getElementById("countStarred");
    this.countLocked = document.getElementById("countLocked");

    // Topbar
    this.searchInput = document.getElementById("searchInput");
    this.themeToggleBtn = document.getElementById("themeToggleBtn");
    this.themeIcon = document.getElementById("themeIcon");
    this.langSelectorBtn = document.getElementById("langSelectorBtn");
    this.langMenu = document.getElementById("langMenu");
    this.currentLangLabel = document.getElementById("currentLangLabel");

    // Main View
    this.contentBody = document.querySelector(".content-body");
    this.currentViewTitle = document.getElementById("currentViewTitle");
    this.currentViewSubtitle = document.getElementById("currentViewSubtitle");
    this.storageStatsText = document.getElementById("storageStatsText");
    this.storageStatsIcon = document.getElementById("storageStatsIcon");
    this.storageStatsPill = this.storageStatsText?.closest(".stats-pill");
    this.storageStatsIcon = this.storageStatsPill?.querySelector("i");
    this.notesGrid = document.getElementById("notesGrid");
    this.emptyState = document.getElementById("emptyState");
    this.mediaLibrary = document.getElementById("mediaLibrary");
    this.mediaLibraryGrid = document.getElementById("mediaLibraryGrid");
    this.mediaLibraryEmpty = document.getElementById("mediaLibraryEmpty");
    this.libraryFilters = document.querySelectorAll(".library-filter[data-media-filter]");

    // Editor Modal
    this.editorModal = document.getElementById("editorModal");
    this.noteTitleInput = document.getElementById("noteTitleInput");
    this.noteContentInput = document.getElementById("noteContentInput");
    this.noteCategorySelect = document.getElementById("noteCategorySelect");
    this.categoryPicker = document.getElementById("categoryPicker");
    this.categoryPickerTrigger = document.getElementById("categoryPickerTrigger");
    this.categoryPickerValue = document.getElementById("categoryPickerValue");
    this.categoryPickerMenu = document.getElementById("categoryPickerMenu");
    this.modalStarBtn = document.getElementById("modalStarBtn");
    this.modalStarIcon = document.getElementById("modalStarIcon");
    this.modalPinBtn = document.getElementById("modalPinBtn");
    this.modalOptionsBtn = document.getElementById("modalOptionsBtn");
    this.modalPinIcon = document.getElementById("modalPinIcon");
    this.modalCloseBtn = document.getElementById("modalCloseBtn");
    this.modalCancelBtn = document.getElementById("modalCancelBtn");
    this.modalSaveBtn = document.getElementById("modalSaveBtn");
    this.colorDots = document.querySelectorAll(".color-dot");
    this.charCount = document.getElementById("charCount");
    this.wordCount = document.getElementById("wordCount");
    this.notePasswordInput = document.getElementById("notePasswordInput");
    this.togglePwdVisibilityBtn = document.getElementById("togglePwdVisibilityBtn");

    // Unlock Modal
    this.unlockModal = document.getElementById("unlockModal");
    this.unlockForm = document.getElementById("unlockForm");
    this.unlockPasswordInput = document.getElementById("unlockPasswordInput");
    this.unlockCancelBtn = document.getElementById("unlockCancelBtn");
    this.pendingUnlockNoteId = null;

    // Folder Modal (Custom UI for Add & Edit)
    this.folderModal = document.getElementById("folderModal");
    this.folderForm = document.getElementById("folderForm");
    this.folderModalTitle = document.getElementById("folderModalTitle");
    this.folderInputLabel = document.getElementById("folderInputLabel");
    this.folderNameInput = document.getElementById("folderNameInput");
    this.folderModalCloseBtn = document.getElementById("folderModalCloseBtn");
    this.folderModalCancelBtn = document.getElementById("folderModalCancelBtn");
    this.folderModalSaveBtn = document.getElementById("folderModalSaveBtn");
    this.folderModalSaveText = document.getElementById("folderModalSaveText");
    this.folderEditingOriginalName = null;

    // Context Menu
    this.noteMenu = document.getElementById("noteMenu");
    this.noteMenu.addEventListener("click", event => event.stopPropagation());
    this.noteMenuMain = document.getElementById("noteMenuMain");
    this.menuEdit = document.getElementById("menuEdit");
    this.menuCopy = document.getElementById("menuCopy");
    this.menuCopyImg = document.getElementById("menuCopyImg");
    this.copySubmenuPanel = document.getElementById("copySubmenuPanel");
    this.copyMenuBack = document.getElementById("copyMenuBack");
    this.menuDownload = document.getElementById("menuDownload");
    this.menuSelectNote = document.getElementById("menuSelectNote");
    this.menuDelete = document.getElementById("menuDelete");

    // Multi-Select, Trash & Confirm Modal
    this.toggleSelectModeBtn = document.getElementById("toggleSelectModeBtn");
    this.bulkSelectBar = document.getElementById("bulkSelectBar");
    this.bulkSelectedCount = document.getElementById("bulkSelectedCount");
    this.bulkSelectAllBtn = document.getElementById("bulkSelectAllBtn");
    this.bulkDeleteBtn = document.getElementById("bulkDeleteBtn");
    this.bulkCancelBtn = document.getElementById("bulkCancelBtn");
    this.bulkStarBtn = document.getElementById("bulkStarBtn");
    this.bulkCopyBtn = document.getElementById("bulkCopyBtn");
    this.bulkMoveFolderBtn = document.getElementById("bulkMoveFolderBtn");
    this.bulkFolderMenu = document.getElementById("bulkFolderMenu");
    this.trashCountBadge = document.getElementById("trashCountBadge");
    this.trashToggleBtn = document.getElementById("trashToggleBtn");
    this.settingsTrashList = document.getElementById("settingsTrashList");
    this.confirmModal = document.getElementById("confirmModal");
    this.confirmModalTitle = document.getElementById("confirmModalTitle");
    this.confirmModalMessage = document.getElementById("confirmModalMessage");
    this.confirmCancelBtn = document.getElementById("confirmCancelBtn");
    this.confirmOkBtn = document.getElementById("confirmOkBtn");

    // Saved Accounts Containers
    this.dropdownSwitchAccountBtn = document.getElementById("dropdownSwitchAccountBtn");
    this.dropdownSavedAccounts = document.getElementById("dropdownSavedAccounts");
    this.authSavedAccountsWrap = document.getElementById("authSavedAccountsWrap");
    this.authSavedAccountsList = document.getElementById("authSavedAccountsList");
    this.settingsSavedAccountsWrap = document.getElementById("settingsSavedAccountsWrap");
    this.settingsSavedAccountsList = document.getElementById("settingsSavedAccountsList");

    // Toast & Undo
    this.toast = document.getElementById("toast");
    this.toastMessage = document.getElementById("toastMessage");
    this.toastUndoBtn = document.getElementById("toastUndoBtn");
    this.toastUndoText = document.getElementById("toastUndoText");
    this.toastIcon = document.getElementById("toastIcon");
    this.toastTimer = null;
    this.lastDeletedNote = null;
    this.lastDeletedCategory = null;

    // Import / Export
    this.exportDataBtn = document.getElementById("exportDataBtn");
    this.importDataInput = document.getElementById("importDataInput");

    // Settings
    this.settingsModal = document.getElementById("settingsModal");
    this.settingsOpenBtn = document.getElementById("settingsOpenBtn");
    this.settingsCloseBtn = document.getElementById("settingsCloseBtn");

    // Auth Elements (Table-Style Luxury)
    this.authBtn = document.getElementById("authBtn");
    this.accountTriggerAvatar = document.getElementById("accountTriggerAvatar");
    this.accountTriggerName = document.getElementById("accountTriggerName");
    this.accountTriggerStatus = document.getElementById("accountTriggerStatus");
    this.dropdownSignInBtn = document.getElementById("dropdownSignInBtn");
    this.userProfileDropdown = document.getElementById("userProfileDropdown");
    this.dropdownAvatar = document.getElementById("dropdownAvatar");
    this.dropdownName = document.getElementById("dropdownName");
    this.dropdownEmail = document.getElementById("dropdownEmail");
    this.dropdownBadge = document.getElementById("dropdownBadge");
    this.dropdownSignOutBtn = document.getElementById("dropdownSignOutBtn");
    this.linkPhoneBtn = document.getElementById("linkPhoneBtn");
    this.linkEmailBtn = document.getElementById("linkEmailBtn");

    // Auth Modals
    this.authModal = document.getElementById("authModal");
    this.firstNotePrompt = document.getElementById("firstNotePrompt");
    this.firstNotePromptClose = document.getElementById("firstNotePromptClose");
    this.firstNoteSignIn = document.getElementById("firstNoteSignIn");
    this.firstNoteGuest = document.getElementById("firstNoteGuest");
    this.authCloseBtn = document.getElementById("authCloseBtn");
    this.authModalTitle = document.getElementById("authModalTitle");
    this.authSubtitle = this.authModal?.querySelector(".auth-subtitle");
    this.authChoicePanel = document.getElementById("authChoicePanel");
    this.phoneEmailChoiceBtn = document.getElementById("phoneEmailChoiceBtn");
    this.authMethodsPanel = document.getElementById("authMethodsPanel");
    this.authBackBtn = document.getElementById("authBackBtn");
    this.authEmailTab = document.getElementById("authEmailTab");
    this.authPhoneTab = document.getElementById("authPhoneTab");
    this.authEmailPane = document.getElementById("authEmailPane");
    this.authPhonePane = document.getElementById("authPhonePane");
    this.authEmailAccountHint = document.getElementById("authEmailAccountHint");
    this.authSubmitBtn = document.getElementById("authSubmitBtn");
    this.authToggleText = document.getElementById("authToggleText");
    this.authSwitchModeBtn = document.getElementById("authSwitchModeBtn");
    this.authNameGroup = document.getElementById("authNameGroup");
    this.authNameInput = document.getElementById("authNameInput");
    this.authEmailInput = document.getElementById("authEmailInput");
    this.authPasswordInput = document.getElementById("authPasswordInput");
    this.authErrorBox = document.getElementById("authErrorBox");
    this.emailAuthForm = document.getElementById("emailAuthForm");
    this.authPhoneInput = document.getElementById("authPhoneInput");
    this.authPhoneAccountHint = document.querySelector(".auth-phone-account-hint");
    this.authPhoneCodeInput = document.getElementById("authPhoneCodeInput");
    this.authPhoneCodeGroup = document.getElementById("authPhoneCodeGroup");
    this.phoneSendCodeBtn = document.getElementById("phoneSendCodeBtn");
    this.phoneVerifyCodeBtn = document.getElementById("phoneVerifyCodeBtn");
    this.phoneRecaptchaContainer = document.getElementById("phoneRecaptchaContainer");
    this.isLinkingPhone = false;
    this.isLinkingEmail = false;
    this.googleOfficialBtnWrap = document.getElementById("googleOfficialBtnWrap");
    this.googleOfficialBtn = document.getElementById("googleOfficialBtn");
    this.googleSignInBtn = document.getElementById("googleSignInBtn");

    // Google OAuth Chooser Modal
    this.googleOAuthModal = document.getElementById("googleOAuthModal");
    this.googleAccountList = document.getElementById("googleAccountList");
    this.googleEmailInput = document.getElementById("googleEmailInput");
    this.googleNameInput = document.getElementById("googleNameInput");
    this.googleOAuthCancelBtn = document.getElementById("googleOAuthCancelBtn");
    this.googleOAuthConfirmBtn = document.getElementById("googleOAuthConfirmBtn");

    // Google Keep Background Elements
    this.paletteTriggerBtn = document.getElementById("paletteTriggerBtn");
    this.palettePopover = document.getElementById("palettePopover");
    this.editorPwdBanner = document.getElementById("editorPwdBanner");
    this.bgPalette = document.getElementById("bgPalette");
    this.bgDots = document.querySelectorAll(".bg-pill[data-bg]");
    this.togglePasswordBarBtn = document.getElementById("togglePasswordBarBtn");
    this.profileModal = document.getElementById("profileModal");
    this.profileModalCloseBtn = document.getElementById("profileModalCloseBtn");
    this.profileModalAvatar = document.getElementById("profileModalAvatar");
    this.profileModalDisplayName = document.getElementById("profileModalDisplayName");
    this.profileModalEmail = document.getElementById("profileModalEmail");
    this.changeAvatarBtn = document.getElementById("changeAvatarBtn");
    this.chatWorkspace = document.getElementById("chatWorkspace");
    this.chatMessages = document.getElementById("chatMessages");
    this.chatComposerForm = document.getElementById("chatComposerForm");
    this.chatInput = document.getElementById("chatInput");
    this.chatSendBtn = document.getElementById("chatSendBtn");
    this.mobileNewNoteBtn = document.getElementById("mobileNewNoteBtn");
    this.textFormatToolbar = document.getElementById("textFormatToolbar");
    this.tftTextTypeBtn = document.getElementById("tftTextTypeBtn");
    this.tftDropdown = document.getElementById("tftDropdown");
    this.tftLinkWrap = document.getElementById("tftLinkWrap");
    this.tftLinkInput = document.getElementById("tftLinkInput");
    this.tftLinkApplyBtn = document.getElementById("tftLinkApplyBtn");
    this.tftLinkCancelBtn = document.getElementById("tftLinkCancelBtn");
    this.chatModeToggle = document.getElementById("chatModeToggle");
    this.chatAttachBtn = document.getElementById("chatAttachBtn");
    this.chatAttachMenu = document.getElementById("chatAttachMenu");
    this.chatAddPhotoBtn = document.getElementById("chatAddPhotoBtn");
    this.chatAddFileBtn = document.getElementById("chatAddFileBtn");
    this.chatToggleTitleBtn = document.getElementById("chatToggleTitleBtn");
    this.chatMediaInput = document.getElementById("chatMediaInput");
    this.chatTitleWrap = document.getElementById("chatTitleWrap");
    this.chatTitleInput = document.getElementById("chatTitleInput");
    this.chatAttachmentsPreview = document.getElementById("chatAttachmentsPreview");
    this.chatEditBanner = document.getElementById("chatEditBanner");
    this.chatEditPreview = document.getElementById("chatEditPreview");
    this.chatEditCancelBtn = document.getElementById("chatEditCancelBtn");
    this.chatTargetBadge = document.getElementById("chatTargetBadge");
    this.chatCategoryWrap = document.getElementById("chatCategoryWrap");
    this.chatCategoryMenu = document.getElementById("chatCategoryMenu");
    this.chatToggleLockBtn = document.getElementById("chatToggleLockBtn");
    this.chatPasswordWrap = document.getElementById("chatPasswordWrap");
    this.chatPasswordInput = document.getElementById("chatPasswordInput");
    this.chatPasswordCloseBtn = document.getElementById("chatPasswordCloseBtn");
    this.chatVoiceBtn = document.getElementById("chatVoiceBtn");
    this.chatComposerRow = document.querySelector(".chat-composer-row");
    this.chatRecordingBar = document.getElementById("chatRecordingBar");
    this.chatVoiceWave = document.getElementById("chatVoiceWave");
    this.chatVoiceCancelBtn = document.getElementById("chatVoiceCancelBtn");
    this.chatVoiceStopBtn = document.getElementById("chatVoiceStopBtn");
    this.chatVoiceSendBtn = document.getElementById("chatVoiceSendBtn");
    this.userAvatarFileInput = document.getElementById("userAvatarFileInput");
    this.changeNameBtn = document.getElementById("changeNameBtn");
    this.profileNameEditor = document.getElementById("profileNameEditor");
    this.profileNameInput = document.getElementById("profileNameInput");
    this.saveProfileNameBtn = document.getElementById("saveProfileNameBtn");
    this.cancelProfileNameBtn = document.getElementById("cancelProfileNameBtn");
    this.bgCustomUploadBtn = document.getElementById("bgCustomUploadBtn");
    this.bgCustomInput = document.getElementById("bgCustomInput");
    this.bgSolidColorBtn = document.getElementById("bgSolidColorBtn");
    this.bgSolidColorInput = document.getElementById("bgSolidColorInput");

    // Media & Voice Recorder Elements
    this.recordVoiceBtn = document.getElementById("recordVoiceBtn");
    this.addImageBtn = document.getElementById("addImageBtn");
    this.mediaImageInput = document.getElementById("mediaImageInput");
    this.addFileBtn = document.getElementById("addFileBtn");
    this.mediaFileInput = document.getElementById("mediaFileInput");
    this.voiceRecorderBar = document.getElementById("voiceRecorderBar");
    this.recordTimer = document.getElementById("recordTimer");
    this.cancelVoiceBtn = document.getElementById("cancelVoiceBtn");
    this.stopVoiceBtn = document.getElementById("stopVoiceBtn");
    this.editorAttachmentsStrip = document.getElementById("editorAttachmentsStrip");

    // Media Lightbox Modal Elements
    this.mediaLightboxModal = document.getElementById("mediaLightboxModal");
    this.lightboxOverlay = document.getElementById("lightboxOverlay");
    this.lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
    this.lightboxBody = document.getElementById("lightboxBody");
    this.lightboxFilename = document.getElementById("lightboxFilename");
    this.lightboxMinimizeBtn = document.getElementById("lightboxMinimizeBtn");
    this.lightboxLoopBtn = document.getElementById("lightboxLoopBtn");
    this.lightboxEditImgBtn = document.getElementById("lightboxEditImgBtn");
    this.lightboxCopyBtn = document.getElementById("lightboxCopyBtn");
    this.lightboxDownloadBtn = document.getElementById("lightboxDownloadBtn");
    this.lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
    this.lightboxNextBtn = document.getElementById("lightboxNextBtn");
    this.lightboxCounter = document.getElementById("lightboxCounter");
    this.modalExpandPageBtn = document.getElementById("modalExpandPageBtn");
    this.modalSwitchChatBtn = document.getElementById("modalSwitchChatBtn");
    this._lightboxGalleryList = [];
    this._lightboxGalleryIdx = -1;

    // Rich Link Preview + Canvas Image Editor
    this.chatLinkPreviewCard = document.getElementById("chatLinkPreviewCard");
    this.chatLinkThumbWrap = document.getElementById("chatLinkThumbWrap");
    this.chatLinkThumb = document.getElementById("chatLinkThumb");
    this.chatLinkPlayBadge = document.getElementById("chatLinkPlayBadge");
    this.chatLinkTitle = document.getElementById("chatLinkTitle");
    this.chatLinkDesc = document.getElementById("chatLinkDesc");
    this.chatLinkDomain = document.getElementById("chatLinkDomain");
    this.chatLinkCloseBtn = document.getElementById("chatLinkCloseBtn");
    this._linkMetaCache = new Map();
    this.pendingChatLinkPreview = null;
    this._dismissedPreviewUrl = null;

    this.imageEditorModal = document.getElementById("imageEditorModal");
    this.imageEditorCanvas = document.getElementById("imageEditorCanvas");
    this.imgEditCancelBtn = document.getElementById("imgEditCancelBtn");
    this.imgEditUndoBtn = document.getElementById("imgEditUndoBtn");
    this.imgEditCropBtn = document.getElementById("imgEditCropBtn");
    this.imgEditRotateBtn = document.getElementById("imgEditRotateBtn");
    this.imgEditFilterBtn = document.getElementById("imgEditFilterBtn");
    this.imgEditDrawBtn = document.getElementById("imgEditDrawBtn");
    this.imgEditTextBtn = document.getElementById("imgEditTextBtn");
    this.imgEditCopyBtn = document.getElementById("imgEditCopyBtn");
    this.imgEditDownloadBtn = document.getElementById("imgEditDownloadBtn");
    this.imgEditBrushBar = document.getElementById("imgEditBrushBar");
    this.imgEditFilterBadge = document.getElementById("imgEditFilterBadge");
    this.imgEditOverlayTextInput = document.getElementById("imgEditOverlayTextInput");
    this.imgEditApplyBtn = document.getElementById("imgEditApplyBtn");

    // Library Enhancements, Mini-Player, Chat Context & Shortcuts
    this.libraryFolderBtn = document.getElementById("libraryFolderBtn");
    this.libraryFolderLabel = document.getElementById("libraryFolderLabel");
    this.libraryFolderMenu = document.getElementById("libraryFolderMenu");
    this.chatAiBtn = document.getElementById("chatAiBtn");
    this.editorAiBtn = document.getElementById("editorAiBtn");
    this.editorAiPopover = document.getElementById("editorAiPopover");
    this.editorAiCloseBtn = document.getElementById("editorAiCloseBtn");
    this.editorAiPromptInput = document.getElementById("editorAiPromptInput");
    this.editorAiSendBtn = document.getElementById("editorAiSendBtn");
    this.editorAiSkills = document.getElementById("editorAiSkills");
    this.editorAiResultWrap = document.getElementById("editorAiResultWrap");
    this.editorAiResultBody = document.getElementById("editorAiResultBody");
    this.editorAiReplaceBtn = document.getElementById("editorAiReplaceBtn");
    this.editorAiInsertBtn = document.getElementById("editorAiInsertBtn");
    this.editorAiDiscardBtn = document.getElementById("editorAiDiscardBtn");
    this.tftAiBtn = document.getElementById("tftAiBtn");
    this.tftAiMenu = document.getElementById("tftAiMenu");
    this.tftAiCustomInput = document.getElementById("tftAiCustomInput");
    this.tftAiCustomGo = document.getElementById("tftAiCustomGo");
    this.libraryItemMenu = document.getElementById("libraryItemMenu");
    this.libMenuOpen = document.getElementById("libMenuOpen");
    this.libMenuOpenNote = document.getElementById("libMenuOpenNote");
    this.libMenuDownload = document.getElementById("libMenuDownload");
    this.libMenuCopy = document.getElementById("libMenuCopy");
    this.libMenuFav = document.getElementById("libMenuFav");
    this.libMenuFavLabel = document.getElementById("libMenuFavLabel");
    this.miniMediaPlayer = document.getElementById("miniMediaPlayer");
    this.miniPlayerThumb = document.getElementById("miniPlayerThumb");
    this.miniPlayerTitle = document.getElementById("miniPlayerTitle");
    this.miniPlayerSeek = document.getElementById("miniPlayerSeek");
    this.miniPlayerPrevBtn = document.getElementById("miniPlayerPrevBtn");
    this.miniPlayerPlayBtn = document.getElementById("miniPlayerPlayBtn");
    this.miniPlayerNextBtn = document.getElementById("miniPlayerNextBtn");
    this.miniPlayerExpandBtn = document.getElementById("miniPlayerExpandBtn");
    this.miniPlayerCloseBtn = document.getElementById("miniPlayerCloseBtn");
    this.resetShortcutsBtn = document.getElementById("resetShortcutsBtn");
    this.newNoteShortcutHint = document.getElementById("newNoteShortcutHint");
    this.railPinnedBtn = document.getElementById("railPinnedBtn");
    this.navPinnedBtn = document.getElementById("navPinnedBtn");
    this.countPinned = document.getElementById("countPinned");
    this.editorInsertBtn = document.getElementById("editorInsertBtn");
    this.editorInsertMenu = document.getElementById("editorInsertMenu");
    this.editorReminderBtn = document.getElementById("editorReminderBtn");
    this.editorReminderPopover = document.getElementById("editorReminderPopover");
    this.editorReminderInput = document.getElementById("editorReminderInput");
    this.editorReminderSaveBtn = document.getElementById("editorReminderSaveBtn");
    this.editorReminderClearBtn = document.getElementById("editorReminderClearBtn");
    this.chatReminderBtn = document.getElementById("chatReminderBtn");
    this.chatReminderModal = document.getElementById("chatReminderModal");
    this.chatReminderCloseBtn = document.getElementById("chatReminderCloseBtn");
    this.chatReminderInput = document.getElementById("chatReminderInput");
    this.chatReminderSaveBtn = document.getElementById("chatReminderSaveBtn");
    this.chatReminderClearBtn = document.getElementById("chatReminderClearBtn");
    this.reminderBeaconWrap = document.getElementById("reminderBeaconWrap");
    this.reminderBeaconBtn = document.getElementById("reminderBeaconBtn");
    this.reminderBeaconBadge = document.getElementById("reminderBeaconBadge");
    this.reminderBeaconPanel = document.getElementById("reminderBeaconPanel");
    this.chatInsertTableBtn = document.getElementById("chatInsertTableBtn");
    this.chatInsertListBtn = document.getElementById("chatInsertListBtn");
    this.chatInsertCodeBtn = document.getElementById("chatInsertCodeBtn");
    this.installAppBtn = document.getElementById("installAppBtn");
    this.libraryFolderWrap = document.getElementById("libraryFolderWrap");
    this.libraryPlaylistBar = document.getElementById("libraryPlaylistBar");
    this.playlistBackBtn = document.getElementById("playlistBackBtn");
    this.playlistBarTitle = document.getElementById("playlistBarTitle");
    this.playlistPlayAllBtn = document.getElementById("playlistPlayAllBtn");
    this.playlistUploadBtn = document.getElementById("playlistUploadBtn");
    this.playlistUploadInput = document.getElementById("playlistUploadInput");
    this.playlistAddItemsBtn = document.getElementById("playlistAddItemsBtn");
    this.playlistShareBtn = document.getElementById("playlistShareBtn");
    this.playlistDeleteBtn = document.getElementById("playlistDeleteBtn");
    this.libMenuPlaylist = document.getElementById("libMenuPlaylist");
    this.lightboxPlaylistBtn = document.getElementById("lightboxPlaylistBtn");
    this.playlistModal = document.getElementById("playlistModal");
    this.playlistModalCloseBtn = document.getElementById("playlistModalCloseBtn");
    this.playlistCreateForm = document.getElementById("playlistCreateForm");
    this.playlistNewToggleBtn = document.getElementById("playlistNewToggleBtn");
    this.playlistNameInput = document.getElementById("playlistNameInput");
    this.playlistPickerList = document.getElementById("playlistPickerList");
  }

  // Bind Event Listeners
  initEvents() {
    // Sidebar navigation and quick actions
    this.toggleSidebarBtn.addEventListener("click", () => {
      const isOpen = window.innerWidth <= 730
        ? this.sidebar.classList.contains("open")
        : !document.body.classList.contains("sidebar-collapsed");
      this.toggleSidebar(!isOpen);
    });
    this.closeSidebarBtn.addEventListener("click", () => this.toggleSidebar(false));
    this.initSidebarResize();
    this.sidebarOverlay.addEventListener("click", () => this.toggleSidebar(false));
    this.railToggleBtn.addEventListener("click", () => this.toggleSidebar(true));
    this.railNewNoteBtn.addEventListener("click", () => this.openEditor());
    this.railSearchBtn.addEventListener("click", () => {
      this.openSearch();
    });
    this.openSearchBtn.addEventListener("click", () => this.openSearch());
    this.clearSearchBtn?.addEventListener("click", () => {
      this.searchQuery = "";
      if (this.searchInput) this.searchInput.value = "";
      if (this.clearSearchBtn) this.clearSearchBtn.hidden = true;
      this.renderSearchResults();
      this.renderNotes();
      this.searchInput?.focus();
    });
    this.closeSearchBtn.addEventListener("click", () => this.closeSearch(true));
    this.searchModal.addEventListener("click", event => {
      if (event.target === this.searchModal) this.closeSearch(false);
    });
    this.railPinnedBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.openRailPopover("pinned", this.railPinnedBtn);
    });
    this.railCategoriesBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.openRailPopover("categories", this.railCategoriesBtn);
    });
    this.railRecentBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.openRailPopover("recents", this.railRecentBtn);
    });
    document.addEventListener("click", (e) => {
      if (this.railPopover && !this.railPopover.hidden && !this.railPopover.contains(e.target) && !e.target.closest("#railCategoriesBtn, #railRecentBtn, #railPinnedBtn")) {
        this.closeRailPopover();
      }
      if (this.editorInsertMenu && !this.editorInsertMenu.hidden && !e.target.closest(".editor-insert-wrap")) {
        this.editorInsertMenu.hidden = true;
        this.editorInsertBtn?.setAttribute("aria-expanded", "false");
      }
      if (this.editorReminderPopover && !this.editorReminderPopover.hidden && !e.target.closest(".editor-reminder-wrap")) {
        this.editorReminderPopover.hidden = true;
        this.editorReminderBtn?.setAttribute("aria-expanded", "false");
      }
      if (this.reminderBeaconPanel && !this.reminderBeaconPanel.hidden && !e.target.closest("#reminderBeaconWrap")) {
        this.reminderBeaconPanel.hidden = true;
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.railPopover && !this.railPopover.hidden) {
        this.closeRailPopover();
      }
    });
    this.railAllNotesBtn?.addEventListener("click", () => {
      this.setFilter("all");
    });
    this.railLibraryBtn.addEventListener("click", () => this.openLibrary());
    this.railAuthBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.closeRailPopover();
      if (!this.userProfileDropdown) return;
      const isOpen = this.userProfileDropdown.style.display === "block";
      if (isOpen) {
        this.userProfileDropdown.style.display = "none";
        this.userProfileDropdown.classList.remove("rail-anchored");
        this.authBtn?.parentElement?.appendChild(this.userProfileDropdown);
        this.authBtn?.setAttribute("aria-expanded", "false");
      } else {
        document.body.appendChild(this.userProfileDropdown);
        this.userProfileDropdown.classList.add("rail-anchored");
        this.userProfileDropdown.style.display = "block";
        this.authBtn?.setAttribute("aria-expanded", "true");
      }
    });
    document.addEventListener("click", (e) => {
      if (this.userProfileDropdown?.classList.contains("rail-anchored")
        && this.userProfileDropdown.style.display === "block"
        && !this.userProfileDropdown.contains(e.target)
        && !e.target.closest("#railAuthBtn")) {
        this.userProfileDropdown.style.display = "none";
        this.userProfileDropdown.classList.remove("rail-anchored");
        this.authBtn?.parentElement?.appendChild(this.userProfileDropdown);
        this.authBtn?.setAttribute("aria-expanded", "false");
      }
    });
    if (this.chatModeToggle) {
      this.chatModeToggle.checked = this.chatMode;
      this.chatModeToggle.addEventListener("change", () => {
        this.chatMode = this.chatModeToggle.checked;
        localStorage.setItem("note_chat_mode", String(this.chatMode));
        this.markSettingsDirty();
        this._forceChatScroll = true;
        this.renderNotes();
      });
    }
    this.chatComposerForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      this.sendChatMessage();
    });
    this.chatInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        const sel = window.getSelection();
        const anchor = sel?.anchorNode;
        const inList = anchor && (anchor.nodeType === 1 ? anchor : anchor.parentElement)?.closest("li");
        if (inList) return;
        e.preventDefault();
        this.sendChatMessage();
      }
    });
    this.chatInput?.addEventListener("input", () => {
      if (this.chatInput.textContent === "" && !this.chatInput.querySelector("hr, ul, ol, table, pre, blockquote, h1, h2, h3")) {
        this.chatInput.innerHTML = "";
      }
      this.chatInput.style.height = "auto";
      this.chatInput.style.height = `${Math.min(this.chatInput.scrollHeight, 160)}px`;
      this.chatInput.style.overflowY = this.chatInput.scrollHeight > 160 ? "auto" : "hidden";
      this.updateChatSendButtonState();
      this.scheduleChatLinkPreview();
    });
    this.chatLinkCloseBtn?.addEventListener("click", () => {
      if (this.pendingChatLinkPreview?.url) this._dismissedPreviewUrl = this.pendingChatLinkPreview.url;
      this.clearChatLinkPreview();
    });
    this.chatInput?.addEventListener("paste", (e) => {
      const items = (e.clipboardData || e.originalEvent?.clipboardData)?.items;
      let pastedImage = false;
      if (items) {
        for (let i = 0; i < items.length; i++) {
          if (items[i].type && items[i].type.startsWith("image/")) {
            const blob = items[i].getAsFile();
            if (blob) {
              pastedImage = true;
              this.handleFileAttachment(blob, "image", "chat");
            }
          }
        }
      }
      if (pastedImage) {
        e.preventDefault();
        return;
      }
      const text = (e.clipboardData || window.clipboardData)?.getData("text/plain");
      if (typeof text === "string") {
        e.preventDefault();
        document.execCommand("insertText", false, text);
      }
    });
    this.chatTitleInput?.addEventListener("input", () => this.updateChatSendButtonState());
    this.chatAttachBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.chatAttachMenu) return;
      const open = this.chatAttachMenu.hidden;
      if (open && this.chatCategoryMenu) this.chatCategoryMenu.hidden = true;
      this.chatAttachMenu.hidden = !open;
      this.chatAttachBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (this.chatAttachMenu && !this.chatAttachMenu.hidden && !e.target.closest(".chat-attach-wrap")) {
        this.chatAttachMenu.hidden = true;
        this.chatAttachBtn?.setAttribute("aria-expanded", "false");
      }
    });
    this.chatAddPhotoBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      if (this.chatMediaInput) {
        this.chatMediaInput.accept = "image/*";
        this.chatMediaInput.click();
      }
    });
    this.chatAddFileBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      if (this.chatMediaInput) {
        this.chatMediaInput.accept = "image/*,video/*,audio/*,.pdf,.txt,.doc,.docx,.xls,.xlsx,.zip";
        this.chatMediaInput.click();
      }
    });
    this.chatToggleTitleBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      if (this.chatTitleWrap) {
        this.chatTitleWrap.hidden = false;
        this.chatTitleInput?.focus();
      }
    });
    this.chatMediaInput?.addEventListener("change", (e) => this.handleChatMediaInput(e));
    this.chatToggleLockBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      if (this.chatPasswordWrap) {
        this.chatPasswordWrap.hidden = false;
        this.chatPasswordInput?.focus();
      }
    });
    this.chatPasswordCloseBtn?.addEventListener("click", () => {
      if (this.chatPasswordWrap) this.chatPasswordWrap.hidden = true;
      if (this.chatPasswordInput) this.chatPasswordInput.value = "";
    });
    this.chatTargetBadge?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.chatCategoryMenu) return;
      const open = this.chatCategoryMenu.hidden;
      if (open && this.chatAttachMenu) {
        this.chatAttachMenu.hidden = true;
        this.chatAttachBtn?.setAttribute("aria-expanded", "false");
      }
      if (open) this.renderChatCategoryMenu();
      this.chatCategoryMenu.hidden = !open;
    });
    document.addEventListener("click", (e) => {
      if (this.chatCategoryMenu && !this.chatCategoryMenu.hidden && !e.target.closest("#chatCategoryWrap")) {
        this.chatCategoryMenu.hidden = true;
      }
    });
    this.chatVoiceBtn?.addEventListener("click", () => this.toggleChatVoiceRecording());
    this.chatVoiceCancelBtn?.addEventListener("click", () => this.finishChatVoiceRecording("cancel"));
    this.chatVoiceStopBtn?.addEventListener("click", () => this.finishChatVoiceRecording("attach"));
    this.chatVoiceSendBtn?.addEventListener("click", () => this.finishChatVoiceRecording("send"));
    this.setupSelectionToolbar();
    window.addEventListener("resize", () => {
      if (window.innerWidth > 730) this.sidebar.classList.remove("open");
      this.sidebarOverlay.classList.remove("active");
    });

    // Filter clicks
    this.navItems.forEach(btn => {
      btn.addEventListener("click", () => {
        this.setFilter(btn.dataset.filter);
        if (window.innerWidth <= 730) this.toggleSidebar(false);
      });
    });

    // Multi-Select & Bulk Action Events
    this.toggleSelectModeBtn?.addEventListener("click", () => this.toggleMultiSelect());
    this.bulkSelectAllBtn?.addEventListener("click", () => this.selectAllFilteredNotes());
    this.bulkStarBtn?.addEventListener("click", () => this.starSelectedNotes());
    this.bulkCopyBtn?.addEventListener("click", () => this.copySelectedNotes());
    this.bulkMoveFolderBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.openBulkFolderMenu();
    });
    this.bulkDeleteBtn?.addEventListener("click", () => this.deleteSelectedNotes());
    this.bulkCancelBtn?.addEventListener("click", () => this.toggleMultiSelect(false));
    document.addEventListener("click", (e) => {
      if (this.bulkFolderMenu && !this.bulkFolderMenu.hidden && !e.target.closest(".bulk-move-wrap")) {
        this.bulkFolderMenu.hidden = true;
      }
      if (this.libraryFolderMenu && !this.libraryFolderMenu.hidden && !e.target.closest("#libraryFolderWrap")) {
        this.libraryFolderMenu.hidden = true;
        this.libraryFolderBtn?.setAttribute("aria-expanded", "false");
      }
    });
    this.menuSelectNote?.addEventListener("click", () => {
      const id = this.activeContextMenuNoteId;
      this.closeContextMenu();
      if (!id) return;
      if (this.isMultiSelectMode && this.selectedNoteIds.has(id)) {
        this.toggleNoteSelection(id);
        if (this.selectedNoteIds.size === 0) this.toggleMultiSelect(false);
      } else {
        this.toggleMultiSelect(true, id);
      }
    });

    // Trash & Confirm Modal Events
    this.trashToggleBtn?.addEventListener("click", () => {
      if (!this.settingsTrashList) return;
      const open = this.settingsTrashList.hidden;
      this.settingsTrashList.hidden = !open;
      this.trashToggleBtn.setAttribute("aria-expanded", String(open));
      this.trashToggleBtn.textContent = this.t(open ? "trashHideBtn" : "trashViewBtn");
      if (open) this.renderTrashList();
    });
    this.confirmCancelBtn?.addEventListener("click", () => this.closeConfirmDialog(false));
    this.confirmOkBtn?.addEventListener("click", () => this.closeConfirmDialog(true));
    this.confirmModal?.addEventListener("click", (e) => {
      if (e.target === this.confirmModal) this.closeConfirmDialog(false);
    });

    // Switch Account inline toggle
    this.dropdownSwitchAccountBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.dropdownSavedAccounts) return;
      this.dropdownSavedAccounts.hidden = !this.dropdownSavedAccounts.hidden;
      if (!this.dropdownSavedAccounts.hidden) this.renderSavedAccounts();
    });

    // Click dropdown header to open Profile
    this.userProfileDropdown?.querySelector(".user-dropdown-header")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.closeProfileDropdown();
      this.openProfileModal();
    });

    // Library Custom Folder Dropdown & Codev AI Actions
    this.libraryFolderBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!this.libraryFolderMenu) return;
      const wasHidden = this.libraryFolderMenu.hidden;
      this.libraryFolderMenu.hidden = !wasHidden;
      this.libraryFolderBtn.setAttribute("aria-expanded", String(wasHidden));
    });
    this.chatEditCancelBtn?.addEventListener("click", () => this.cancelChatEdit());
    this.chatAiBtn?.addEventListener("click", () => this.handleChatAiClick());
    this.editorAiBtn?.addEventListener("click", () => this.toggleEditorAiPopover());
    this.editorAiCloseBtn?.addEventListener("click", () => this.closeEditorAiPopover());
    this.editorAiDiscardBtn?.addEventListener("click", () => this.closeEditorAiPopover());
    this.editorAiSendBtn?.addEventListener("click", () => this.runEditorAiAction("custom", this.editorAiPromptInput?.value || ""));
    this.editorAiPromptInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        this.runEditorAiAction("custom", this.editorAiPromptInput.value);
      } else if (e.key === "Escape") {
        e.preventDefault();
        this.closeEditorAiPopover();
      }
    });
    this.editorAiSkills?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-editor-ai-skill]");
      if (btn) this.runEditorAiAction(btn.dataset.editorAiSkill);
    });
    this.editorAiReplaceBtn?.addEventListener("click", () => this.applyEditorAiResult("replace"));
    this.editorAiInsertBtn?.addEventListener("click", () => this.applyEditorAiResult("insert"));
    document.addEventListener("click", (e) => {
      if (this.libraryItemMenu && !this.libraryItemMenu.hidden && !this.libraryItemMenu.contains(e.target) && !e.target.closest(".library-dots-btn")) {
        this.libraryItemMenu.hidden = true;
      }
    });
    this.libMenuOpen?.addEventListener("click", () => {
      const ctx = this._activeLibMenuItem;
      if (this.libraryItemMenu) this.libraryItemMenu.hidden = true;
      if (ctx) this.openAttachmentLightbox(ctx.attachment, ctx.note);
    });
    this.libMenuOpenNote?.addEventListener("click", () => {
      const ctx = this._activeLibMenuItem;
      if (this.libraryItemMenu) this.libraryItemMenu.hidden = true;
      if (ctx?.note) {
        this.openEditor(ctx.note.id);
      }
    });
    this.libMenuDownload?.addEventListener("click", async () => {
      const ctx = this._activeLibMenuItem;
      if (this.libraryItemMenu) this.libraryItemMenu.hidden = true;
      if (!ctx) return;
      await this.downloadAttachmentItem(ctx.attachment);
    });
    this.libMenuCopy?.addEventListener("click", async () => {
      const ctx = this._activeLibMenuItem;
      if (this.libraryItemMenu) this.libraryItemMenu.hidden = true;
      if (!ctx) return;
      if (ctx.attachment.type === "image") {
        const src = ctx.attachment.dataUrl || await this.getMediaBlob(ctx.attachment.id);
        await this.copyImageToClipboard(src);
      } else {
        try {
          await navigator.clipboard?.writeText(ctx.attachment.name || ctx.note?.title || "");
          this.showToast(this.currentLanguage === "ar" ? "تم النسخ!" : "Copied!");
        } catch {}
      }
    });
    this.libMenuFav?.addEventListener("click", () => {
      const ctx = this._activeLibMenuItem;
      if (this.libraryItemMenu) this.libraryItemMenu.hidden = true;
      if (!ctx?.attachment) return;
      const attId = String(ctx.attachment.id);
      if (this.favoriteMediaIds.has(attId)) this.favoriteMediaIds.delete(attId);
      else this.favoriteMediaIds.add(attId);
      this.saveFavoriteMediaIds();
      this.renderMediaLibrary();
    });

    // Mini-Player Controls
    this.miniPlayerPlayBtn?.addEventListener("click", () => this.toggleMiniPlayerPlayback());
    this.miniPlayerPrevBtn?.addEventListener("click", () => this.stepMiniPlayerTrack(-1));
    this.miniPlayerNextBtn?.addEventListener("click", () => this.stepMiniPlayerTrack(1));
    this.miniPlayerExpandBtn?.addEventListener("click", () => this.expandMiniPlayer());
    this.miniPlayerCloseBtn?.addEventListener("click", () => this.closeMiniPlayer());
    this.miniPlayerSeek?.addEventListener("input", () => {
      const el = this._miniPlayerEl;
      if (el && Number.isFinite(el.duration) && el.duration > 0) {
        el.currentTime = (Number(this.miniPlayerSeek.value) / 100) * el.duration;
      }
    });
    this.setupMiniPlayerDrag();
    this.lightboxMinimizeBtn?.addEventListener("click", () => this.minimizeLightboxToMiniPlayer());

    // Rich Insert Menus (+ inside Editor & Chat Mode)
    this.editorInsertBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.editorInsertMenu) return;
      const open = this.editorInsertMenu.hidden;
      this.editorInsertMenu.hidden = !open;
      this.editorInsertBtn.setAttribute("aria-expanded", String(open));
    });
    this.editorInsertMenu?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-editor-insert]");
      if (!btn || !this.noteContentInput) return;
      this.editorInsertMenu.hidden = true;
      this.editorInsertBtn?.setAttribute("aria-expanded", "false");
      this.insertBlockAtCursor(this.noteContentInput, btn.dataset.editorInsert);
    });
    this.chatInsertTableBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      this.insertBlockAtCursor(this.chatInput, "table");
    });
    this.chatInsertListBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      this.insertBlockAtCursor(this.chatInput, "ul");
    });
    this.chatInsertCodeBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      this.insertBlockAtCursor(this.chatInput, "codeblock");
    });

    // Playlist Upload & Toggle New Row
    this.playlistUploadBtn?.addEventListener("click", () => this.playlistUploadInput?.click());
    this.playlistUploadInput?.addEventListener("change", (e) => this.handlePlaylistUpload(e));
    this.playlistNewToggleBtn?.addEventListener("click", () => {
      if (!this.playlistCreateForm) return;
      const show = this.playlistCreateForm.hidden;
      this.playlistCreateForm.hidden = !show;
      if (show) this.playlistNameInput?.focus();
    });

    // PWA Install Prompt
    const isStandalonePwa = window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      this._deferredInstallPrompt = e;
      if (this.installAppBtn && !isStandalonePwa) this.installAppBtn.hidden = false;
    });
    window.addEventListener("appinstalled", () => {
      this._deferredInstallPrompt = null;
      if (this.installAppBtn) this.installAppBtn.hidden = true;
    });
    if (!isStandalonePwa && this.installAppBtn) {
      this.installAppBtn.hidden = false;
    }
    this.installAppBtn?.addEventListener("click", async () => {
      if (this._deferredInstallPrompt) {
        this._deferredInstallPrompt.prompt();
        const choice = await this._deferredInstallPrompt.userChoice.catch(() => null);
        if (choice?.outcome === "accepted") {
          this._deferredInstallPrompt = null;
          this.installAppBtn.hidden = true;
        }
      } else {
        this.showToast(this.currentLanguage === "ar"
          ? "لتثبيت التطبيق: من قائمة المتصفح اختر 'تثبيت التطبيق' أو 'إضافة للشاشة الرئيسية'."
          : "To install: click Install icon in your browser address bar or Add to Home Screen.");
      }
    });

    // Playlist & Reminder Listeners
    this.libMenuPlaylist?.addEventListener("click", () => {
      const ctx = this._activeLibMenuItem;
      if (this.libraryItemMenu) this.libraryItemMenu.hidden = true;
      if (ctx?.attachment) this.openPlaylistModal(ctx.attachment.id);
    });
    this.lightboxPlaylistBtn?.addEventListener("click", () => {
      if (this._lightboxCurrentAttId) this.openPlaylistModal(this._lightboxCurrentAttId);
    });
    this.playlistModalCloseBtn?.addEventListener("click", () => {
      if (this.playlistModal) this.playlistModal.classList.remove("active");
    });
    this.playlistModal?.addEventListener("click", (e) => {
      if (e.target === this.playlistModal) this.playlistModal.classList.remove("active");
    });
    this.playlistCreateForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = this.playlistNameInput?.value.trim();
      if (!name) return;
      const pl = {
        id: "pl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        name,
        items: this._playlistTargetAttId ? [String(this._playlistTargetAttId)] : [],
        createdAt: new Date().toISOString()
      };
      this.playlists.unshift(pl);
      this.savePlaylists();
      if (this.playlistNameInput) this.playlistNameInput.value = "";
      if (this.playlistCreateForm) this.playlistCreateForm.hidden = true;
      if (this._playlistModalPickingMode) {
        this.renderPlaylistPickerList();
      } else {
        if (this.playlistModal) this.playlistModal.classList.remove("active");
        this.mediaFilter = "playlists";
        this.renderMediaLibrary();
      }
    });
    this.playlistBackBtn?.addEventListener("click", () => {
      this.activePlaylistId = null;
      this.pushRouteForFilter("library");
      this.renderMediaLibrary();
    });
    this.playlistPlayAllBtn?.addEventListener("click", () => this.playActivePlaylist());
    this.playlistAddItemsBtn?.addEventListener("click", () => this.openPlaylistAddMediaPicker());
    this.playlistShareBtn?.addEventListener("click", async () => {
      const pl = this.playlists.find(p => p.id === this.activePlaylistId);
      if (!pl) return;
      const shareUrl = `${window.location.origin}${this.getBasePath()}/#playlist=${encodeURIComponent(pl.id)}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        this.showToast(this.currentLanguage === "ar" ? "تم نسخ رابط القائمة!" : "Playlist link copied!");
      } catch {}
    });
    this.playlistDeleteBtn?.addEventListener("click", async () => {
      const pl = this.playlists.find(p => p.id === this.activePlaylistId);
      if (!pl) return;
      const ok = await this.openConfirmDialog(
        this.t("delete"),
        this.currentLanguage === "ar" ? `حذف قائمة "${pl.name}"؟ لن يتم مسح الملفات من ملاحظاتك.` : `Delete playlist "${pl.name}"? Your note attachments stay safe.`
      );
      if (!ok) return;
      this.playlists = this.playlists.filter(p => p.id !== pl.id);
      this.activePlaylistId = null;
      this.savePlaylists();
      this.renderMediaLibrary();
    });

    // Settings Shortcut Recorder (CapCut-style fast capture + conflict validator)
    document.querySelectorAll(".shortcut-recorder-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.shortcutAction;
        clearTimeout(this._shortcutCaptureTimer);
        if (this.recordingShortcutAction === action) {
          this.recordingShortcutAction = null;
          this.renderShortcutUI();
          return;
        }
        this.recordingShortcutAction = action;
        this.renderShortcutUI();
        btn.textContent = this.currentLanguage === "ar" ? "اضغط مفتاحاً..." : "Press key...";
        this._shortcutCaptureTimer = setTimeout(() => {
          this.recordingShortcutAction = null;
          this.renderShortcutUI();
        }, 2800);
      });
    });
    this.resetShortcutsBtn?.addEventListener("click", () => {
      this.customShortcuts = this.getDefaultShortcuts();
      this.recordingShortcutAction = null;
      this.saveShortcuts();
      this.renderShortcutUI();
    });

    // Intercept Lightbox Download for native Save As picker
    this.lightboxDownloadBtn?.addEventListener("click", (e) => {
      const src = this._lightboxCurrentSrc || this.lightboxDownloadBtn.getAttribute("href");
      if (!src || src === "#") return;
      e.preventDefault();
      this.downloadFileWithPicker(src, this._lightboxCurrentName || this.lightboxDownloadBtn.getAttribute("download") || "media");
    });
    this.libraryBtn.addEventListener("click", () => {
      this.openLibrary();
      if (window.innerWidth <= 730) this.toggleSidebar(false);
    });
    this.libraryFilters.forEach(button => {
      button.addEventListener("click", () => {
        this.mediaFilter = button.dataset.mediaFilter;
        this.activePlaylistId = null;
        this.libraryFilters.forEach(filter => filter.classList.toggle("active", filter === button));
        this.renderMediaLibrary();
      });
    });

    // New Note & Category
    this.newNoteBtn.addEventListener("click", () => this.openEditor());
    this.mobileNewNoteBtn?.addEventListener("click", () => this.openEditor());
    this.emptyNewNoteBtn.addEventListener("click", () => this.openEditor());
    this.addCategoryBtn.addEventListener("click", () => this.promptAddCategory());
    (this.toggleCategoriesBtn?.closest(".category-title-group") || this.toggleCategoriesBtn)?.addEventListener("click", () => {
      const expanded = this.toggleCategoriesBtn.getAttribute("aria-expanded") === "true";
      this.toggleCategoriesBtn.setAttribute("aria-expanded", String(!expanded));
      this.categoriesNav.hidden = expanded;
      localStorage.setItem("note_categories_collapsed", String(expanded));
      this.markSettingsDirty();
    });
    (this.toggleRecentBtn?.closest(".recent-section-title") || this.toggleRecentBtn)?.addEventListener("click", () => {
      const expanded = this.toggleRecentBtn.getAttribute("aria-expanded") === "true";
      this.toggleRecentBtn.setAttribute("aria-expanded", String(!expanded));
      this.recentNotesNav.hidden = expanded;
      localStorage.setItem("note_recent_collapsed", String(expanded));
      this.markSettingsDirty();
    });
    this.categoryPickerTrigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = this.categoryPicker.classList.toggle("open");
      this.categoryPickerMenu.hidden = !isOpen;
      this.categoryPickerTrigger.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) this.updateCategoryPickerHeight();
    });
    window.addEventListener("resize", () => {
      if (this.categoryPicker?.classList.contains("open")) {
        this.updateCategoryPickerHeight();
      }
    });
    this.categoryPickerMenu.addEventListener("click", (event) => {
      const option = event.target.closest("[data-category-option]");
      if (!option) return;
      this.noteCategorySelect.value = option.dataset.categoryOption;
      this.renderCategoryPicker();
      this.closeCategoryPicker();
    });

    // Search
    this.searchInput.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      if (this.clearSearchBtn) this.clearSearchBtn.hidden = !this.searchQuery;
      this.renderNotes();
      this.renderSearchResults();
    });

    // Theme Toggle
    this.themeToggleBtn.addEventListener("click", () => {
      const nextTheme = this.currentTheme === "dark" ? "light" : "dark";
      this.applyTheme(nextTheme, true);
    });

    // Language direct toggle (English <-> Arabic)
    this.langSelectorBtn.addEventListener("click", () => {
      const nextLang = this.currentLanguage === "en" ? "ar" : "en";
      this.applyLanguage(nextLang, true);
    });

    this.settingsOpenBtn.addEventListener("click", () => {
      this.openSettingsModal("general");
    });
    this.settingsCloseBtn.addEventListener("click", () => this.settingsModal.classList.remove("active"));

    // Close menus on outside click
    window.addEventListener("click", () => {
      this.langMenu?.classList.remove("show");
      this.closeContextMenu();
      this.closeCategoryPicker();
      this.categoriesNav.querySelectorAll(".category-nav-item").forEach(item => {
        item.classList.remove("category-menu-open");
        item.querySelector(".cat-menu-toggle")?.setAttribute("aria-expanded", "false");
        const menu = item.querySelector(".cat-actions-menu");
        if (menu) menu.hidden = true;
      });
    });

    // Editor Modal Controls
    this.modalCloseBtn.addEventListener("click", () => this.closeEditor());
    this.modalCancelBtn.addEventListener("click", () => this.closeEditor());
    this.modalExpandPageBtn?.addEventListener("click", () => {
      const next = !this.editorModal?.classList.contains("is-full-page");
      this.setEditorFullPage(next);
    });
    this.modalSwitchChatBtn?.addEventListener("click", () => {
      const targetCat = this.noteCategorySelect?.value || (this.categories[0] || "Personal");
      this.closeEditor(false);
      this.chatMode = true;
      localStorage.setItem("note_chat_mode", "true");
      if (this.chatModeToggle) this.chatModeToggle.checked = true;
      this.setFilter(targetCat);
    });
    this.lightboxEditImgBtn?.addEventListener("click", () => {
      if (!this._lightboxCurrentSrc) return;
      const att = (this._lightboxGalleryList || []).find(a => String(a.id) === String(this._lightboxCurrentAttId))
        || { id: this._lightboxCurrentAttId, type: "image", name: this._lightboxCurrentName, dataUrl: this._lightboxCurrentSrc };
      this.openImageEditor(att);
    });
    this.bindImageEditorEvents();
    this.bindGlobalFileDrop();
    this.modalSaveBtn.addEventListener("click", () => this.saveCurrentNote());
    this.updateChatSendButtonState();
    this.storageStatsPill?.addEventListener("click", () => {
      if (this.storageStatsPill.classList.contains("stats-pill-signin")) {
        this.openAuthModal();
      }
    });
    this.storageStatsText?.addEventListener("click", (e) => {
      if (!this.notes.length && !this.currentUser?.firebaseUid) {
        e.stopPropagation();
        this.openAuthModal();
      }
    });
    this.storageStatsText?.addEventListener("keydown", event => {
      if ((event.key === "Enter" || event.key === " ") && !this.notes.length && !this.currentUser?.firebaseUid) {
        event.preventDefault();
        this.openAuthModal();
      }
    });

    this.modalStarBtn.addEventListener("click", () => {
      this.isStarred = !this.isStarred;
      this.updateModalBadges();
      this.saveEditorDraft();
    });

    this.modalPinBtn.addEventListener("click", () => {
      this.isPinned = !this.isPinned;
      this.updateModalBadges();
      this.saveEditorDraft();
    });
    this.modalOptionsBtn?.addEventListener("click", event => {
      event.stopPropagation();
      const id = this.editingNoteId;
      if (!id) return;
      this.openContextMenu(event, id, this.modalOptionsBtn);
    });

    this.noteTitleInput?.addEventListener("input", () => this.saveEditorDraft());
    this.notePasswordInput?.addEventListener("input", () => this.saveEditorDraft());

    // Color picker
    this.colorDots.forEach(dot => {
      dot.addEventListener("click", () => {
        this.colorDots.forEach(d => d.classList.remove("active"));
        dot.classList.add("active");
        this.selectedColor = dot.dataset.color;
        this.updateEditorPreview();
      });
    });

    if (this.paletteTriggerBtn && this.palettePopover) {
      this.paletteTriggerBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = this.palettePopover.classList.toggle("active");
        this.paletteTriggerBtn.setAttribute("aria-expanded", String(isOpen));
      });
      this.palettePopover.addEventListener("click", (event) => event.stopPropagation());
      window.addEventListener("click", () => {
        this.palettePopover.classList.remove("active");
        this.paletteTriggerBtn.setAttribute("aria-expanded", "false");
      });
    }

    // Character & Word Counter
    this.noteContentInput.addEventListener("input", () => this.updateTextStats());

    // Password Visibility Toggle in Editor
    if (this.togglePwdVisibilityBtn && this.notePasswordInput) {
      this.togglePwdVisibilityBtn.addEventListener("click", () => {
        const isPwd = this.notePasswordInput.type === "password";
        this.notePasswordInput.type = isPwd ? "text" : "password";
        const icon = this.togglePwdVisibilityBtn.querySelector("i");
        if (icon) icon.className = isPwd ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
      });
    }

    // Unlock Modal Events
    this.unlockCancelBtn.addEventListener("click", () => this.closeUnlockModal());
    this.unlockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleUnlockSubmit();
    });

    // Folder Modal Events (Modern in-app modal instead of browser prompt)
    this.folderModalCloseBtn.addEventListener("click", () => this.closeFolderModal());
    this.folderModalCancelBtn.addEventListener("click", () => this.closeFolderModal());
    this.folderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleFolderSubmit();
    });

    // Context Menu Actions
    this.menuEdit.addEventListener("click", () => {
      if (this.activeContextMenuNoteId) {
        const note = this.notes.find(n => n.id === this.activeContextMenuNoteId);
        const targetId = this.activeContextMenuNoteId;
        this.closeContextMenu();
        if (note && note.password && !note._unlocked) {
          this.openUnlockModal(targetId, "edit");
        } else if (this.chatMode) {
          this.startChatEdit(targetId);
        } else if (this.editorModal?.classList.contains("active") && targetId === this.editingNoteId) {
          return;
        } else {
          this.openEditor(targetId);
        }
      }
    });

    this.menuCopy.addEventListener("click", () => {
      this.noteMenu.dataset.view = "copy";
      this.menuCopy.setAttribute("aria-expanded", "true");
      this.clampContextMenuToViewport();
    });
    this.copyMenuBack.addEventListener("click", () => {
      this.noteMenu.dataset.view = "main";
      this.menuCopy.setAttribute("aria-expanded", "false");
      this.clampContextMenuToViewport();
    });
    this.copySubmenuPanel.addEventListener("click", event => {
      const option = event.target.closest("[data-copy-mode]");
      if (!option) return;
      if (option.dataset.copyMode === "image") {
        this.copyContextImage();
        this.closeContextMenu();
      } else {
        this.copyNoteField(option.dataset.copyMode);
      }
    });

    this.menuDownload.addEventListener("click", () => {
      if (this.activeContextMenuNoteId) {
        const note = this.notes.find(n => n.id === this.activeContextMenuNoteId);
        const targetId = this.activeContextMenuNoteId;
        this.closeContextMenu();
        if (note) {
          if (note.password && !note._unlocked) {
            this.openUnlockModal(targetId, "download");
          } else {
            this.downloadNoteTxt(note);
          }
        }
      }
    });

    this.menuDelete.addEventListener("click", () => {
      if (this.activeContextMenuNoteId) {
        const targetId = this.activeContextMenuNoteId;
        if (this.editingNoteId === targetId) this.closeEditor();
        this.deleteNote(targetId);
      }
    });

    // Backup & Restore
    this.exportDataBtn.addEventListener("click", () => this.exportBackup());
    this.importDataInput.addEventListener("change", (e) => this.importBackup(e));

    // Toast Undo Action
    this.toastUndoBtn.addEventListener("click", () => this.undoDelete());

    // Auth Event Listeners (Table-Style Luxury)
    if (this.authBtn) {
      this.authBtn.addEventListener("click", (e) => this.handleAuthBtnClick(e));
    }
    this.firstNoteSignIn?.addEventListener("click", () => {
      this.closeFirstNotePrompt(true);
      this.openAuthModal();
    });
    this.firstNoteGuest?.addEventListener("click", () => this.continueFirstNoteAsGuest());
    this.firstNotePromptClose?.addEventListener("click", () => this.closeFirstNotePrompt());
    if (this.dropdownSignInBtn) {
      this.dropdownSignInBtn.addEventListener("click", () => {
        this.userProfileDropdown.style.display = "none";
        this.authBtn.setAttribute("aria-expanded", "false");
        this.openAuthModal();
      });
    }
    if (this.dropdownSignOutBtn) {
      this.dropdownSignOutBtn.addEventListener("click", () => this.signOut());
    }
    if (this.linkPhoneBtn) {
      this.linkPhoneBtn.addEventListener("click", () => this.openPhoneLinkFlow());
    }
    if (this.linkEmailBtn) {
      this.linkEmailBtn.addEventListener("click", () => this.openEmailLinkFlow());
    }
    if (this.authCloseBtn) {
      this.authCloseBtn.addEventListener("click", () => this.closeAuthModal());
    }
    if (this.phoneEmailChoiceBtn) {
      this.phoneEmailChoiceBtn.addEventListener("click", () => this.showAuthMethods("email"));
    }
    if (this.authBackBtn) {
      this.authBackBtn.addEventListener("click", () => {
        const wasLinking = this.isLinkingPhone || this.isLinkingEmail;
        this.isLinkingPhone = false;
        this.isLinkingEmail = false;
        if (wasLinking) this.closeAuthModal();
        else this.showAuthChoice();
      });
    }
    if (this.authEmailTab) {
      this.authEmailTab.addEventListener("click", () => this.selectAuthMethod("email"));
    }
    if (this.authPhoneTab) {
      this.authPhoneTab.addEventListener("click", () => this.selectAuthMethod("phone"));
    }
    if (this.googleSignInBtn) {
      this.googleSignInBtn.disabled = true;
      const enableGoogleButton = () => { this.googleSignInBtn.disabled = false; };
      if (window.CodevFirebase?.persistenceReady) {
        window.CodevFirebase.persistenceReady.then(enableGoogleButton, error => {
          console.warn("Firebase persistence setup failed:", error);
          enableGoogleButton();
        });
      } else {
        enableGoogleButton();
      }
      this.googleSignInBtn.addEventListener("click", () => this.handleGoogleSignInClick());
    }
    if (this.authSwitchModeBtn) {
      this.authSwitchModeBtn.addEventListener("click", () => this.toggleAuthMode());
    }
    if (this.emailAuthForm) {
      this.emailAuthForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleFormAuthSubmit();
      });
    }
    if (this.phoneSendCodeBtn) {
      this.phoneSendCodeBtn.addEventListener("click", () => this.handlePhoneCodeRequest());
    }
    if (this.phoneVerifyCodeBtn) {
      this.phoneVerifyCodeBtn.addEventListener("click", () => this.handlePhoneCodeConfirm());
    }
    if (this.googleOAuthCancelBtn) {
      this.googleOAuthCancelBtn.addEventListener("click", () => this.closeGoogleOAuthModal());
    }
    if (this.googleOAuthConfirmBtn) {
      this.googleOAuthConfirmBtn.addEventListener("click", () => this.handleGoogleConfirm());
    }

    // Google Keep Background Theme Events
    if (this.bgDots) {
      this.bgDots.forEach(dot => {
        dot.addEventListener("click", () => {
          this.bgDots.forEach(d => d.classList.remove("active"));
          if (this.bgCustomUploadBtn) this.bgCustomUploadBtn.classList.remove("active");
          if (this.bgSolidColorBtn) this.bgSolidColorBtn.classList.remove("active");
          dot.classList.add("active");
          this.selectedBg = dot.dataset.bg;
          this.customBgData = null;
          this.updateEditorPreview();
        });
      });
    }
    if (this.togglePasswordBarBtn && this.notePasswordInput && this.editorPwdBanner) {
      this.togglePasswordBarBtn.addEventListener("click", () => {
        const isOpen = this.editorPwdBanner.classList.toggle("active");
        this.togglePasswordBarBtn.classList.toggle("active", isOpen);
        if (isOpen) this.notePasswordInput.focus();
      });
    }

    if (this.changeAvatarBtn && this.userAvatarFileInput) {
      this.changeAvatarBtn.addEventListener("click", () => this.userAvatarFileInput.click());
      if (this.userAvatarFileInput) this.userAvatarFileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (this.currentUser) {
            this.currentUser.picture = reader.result;
            this.saveCurrentUser(this.currentUser);
            this.updateAuthUI();
            this.syncProfileModalUI();
            this.markSettingsDirty();
            this.autoSaveToCloud();
            this.showToast(this.t("profilePhotoSaved"));
          } else {
            this.showToast(this.currentLanguage === "ar" ? "سجّل الدخول لتغيير صورة الحساب." : "Sign in first to save your profile photo.");
          }
        };
        reader.readAsDataURL(file);
      });
    }
    if (this.changeNameBtn && this.profileNameInput) {
      this.changeNameBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.closeProfileDropdown();
        if (window.innerWidth <= 730) this.toggleSidebar(false);
        this.openProfileModal();
      });
    }
    if (this.saveProfileNameBtn && this.profileNameInput) {
      this.saveProfileNameBtn.addEventListener("click", () => {
        const name = this.profileNameInput.value.trim();
        if (!name) return;
        if (!this.currentUser) {
          this.showToast(this.currentLanguage === "ar" ? "سجّل الدخول لحفظ الاسم في حسابك." : "Sign in first to save your account name.");
          return;
        }
        this.currentUser.name = name;
        this.saveCurrentUser(this.currentUser);
        this.updateAuthUI();
        this.syncProfileModalUI();
        this.markSettingsDirty();
        this.scheduleCloudSync();
        this.showToast(this.t("profileNameSaved"));
      });
    }

    if (this.bgCustomUploadBtn && this.bgCustomInput) {
      this.bgCustomUploadBtn.addEventListener("click", () => this.bgCustomInput.click());
      if (this.bgCustomInput) this.bgCustomInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const applyDataUrl = (dataUrl) => {
            this.selectedBg = "custom";
            this.customBgData = dataUrl;
            this.bgDots.forEach(d => d.classList.remove("active"));
            this.bgCustomUploadBtn.classList.add("active");
            if (this.bgSolidColorBtn) this.bgSolidColorBtn.classList.remove("active");
            this.updateEditorPreview();
          };
          if (reader.result && reader.result.length > 350000) {
            const img = new Image();
            img.onload = () => {
              const maxDim = 1400;
              let w = img.width, h = img.height;
              if (w > maxDim || h > maxDim) {
                const scale = maxDim / Math.max(w, h);
                w = Math.round(w * scale);
                h = Math.round(h * scale);
              }
              const canvas = document.createElement("canvas");
              canvas.width = w;
              canvas.height = h;
              canvas.getContext("2d")?.drawImage(img, 0, 0, w, h);
              applyDataUrl(canvas.toDataURL("image/jpeg", 0.78));
            };
            img.onerror = () => applyDataUrl(reader.result);
            img.src = reader.result;
          } else {
            applyDataUrl(reader.result);
          }
        };
        reader.readAsDataURL(file);
      });
    }

    // Media & Voice Recorder Events
    if (this.bgSolidColorBtn && this.bgSolidColorInput) {
      this.bgSolidColorBtn.addEventListener("click", () => this.bgSolidColorInput.click());
      const applySolidColor = (color) => {
        this.selectedBg = "solid";
        this.customBgData = color;
        this.bgDots.forEach(d => d.classList.remove("active"));
        if (this.bgCustomUploadBtn) this.bgCustomUploadBtn.classList.remove("active");
        this.bgSolidColorBtn.classList.add("active");
        const thumb = this.bgSolidColorBtn.querySelector(".bg-thumb");
        if (thumb) thumb.style.background = color;
        this.updateEditorPreview();
      };
      this.bgSolidColorInput.addEventListener("input", (e) => applySolidColor(e.target.value));
      this.bgSolidColorInput.addEventListener("change", (e) => applySolidColor(e.target.value));
    }
    if (this.addImageBtn && this.mediaImageInput) {
      this.addImageBtn.addEventListener("click", () => this.mediaImageInput.click());
      this.mediaImageInput.addEventListener("change", (e) => this.handleMediaInputChange(e, "image"));
    }
    if (this.addFileBtn && this.mediaFileInput) {
      this.addFileBtn.addEventListener("click", () => this.mediaFileInput.click());
      if (this.mediaFileInput) this.mediaFileInput.addEventListener("change", (e) => this.handleMediaInputChange(e, "file"));
    }
    if (this.recordVoiceBtn) {
      this.recordVoiceBtn.addEventListener("click", () => this.startVoiceRecording());
    }
    if (this.cancelVoiceBtn) {
      this.cancelVoiceBtn.addEventListener("click", () => this.stopVoiceRecording(false));
    }
    if (this.stopVoiceBtn) {
      this.stopVoiceBtn.addEventListener("click", () => this.stopVoiceRecording(true));
    }

    // Clipboard Paste for Images & plain text inside editor
    if (this.noteContentInput) {
      this.noteContentInput.addEventListener("paste", (e) => {
        const items = (e.clipboardData || e.originalEvent?.clipboardData)?.items;
        let hasImage = false;
        if (items) {
          for (let i = 0; i < items.length; i++) {
            if (items[i].type && items[i].type.startsWith("image/")) {
              hasImage = true;
              const blob = items[i].getAsFile();
              if (blob) {
                this.handleFileAttachment(blob, "image");
              }
            }
          }
        }
        if (hasImage) {
          e.preventDefault();
          return;
        }
        const text = (e.clipboardData || window.clipboardData)?.getData("text/plain");
        if (typeof text === "string") {
          e.preventDefault();
          document.execCommand("insertText", false, text);
        }
      });
    }

    // Lightbox Events
    if (this.lightboxCloseBtn) {
      this.lightboxCloseBtn.addEventListener("click", () => this.closeLightbox());
    }
    this.lightboxPrevBtn?.addEventListener("click", () => this.stepLightbox(-1));
    this.lightboxNextBtn?.addEventListener("click", () => this.stepLightbox(1));
    window.addEventListener("keydown", (e) => {
      if (this.mediaLightboxModal?.style.display !== "flex") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        this.stepLightbox(document.documentElement.dir === "rtl" ? 1 : -1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        this.stepLightbox(document.documentElement.dir === "rtl" ? -1 : 1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        this.closeLightbox();
      }
    });
    if (this.lightboxOverlay) {
      this.lightboxOverlay.addEventListener("click", () => this.closeLightbox());
    }
    if (this.lightboxLoopBtn) {
      this.lightboxLoopBtn.addEventListener("click", () => {
        const video = this.lightboxBody?.querySelector("video");
        if (!video) return;
        video.loop = !video.loop;
        this.lightboxLoopBtn.classList.toggle("active", video.loop);
        this.lightboxLoopBtn.setAttribute("aria-pressed", String(video.loop));
      });
    }
    if (this.lightboxCopyBtn) {
      this.lightboxCopyBtn.addEventListener("click", async () => {
        const img = this.lightboxBody?.querySelector("img");
        if (img && img.src) {
          await this.copyImageToClipboard(img.src);
        } else if (this.lightboxDownloadBtn?.href) {
          try {
            await navigator.clipboard.writeText(this.lightboxFilename?.textContent || this.lightboxDownloadBtn.href);
            this.showToast(this.currentLanguage === "ar" ? "تم النسخ!" : "Copied!");
          } catch {}
        }
      });
    }

    // Close auth dropdown on outside click or Esc (supports BOTH sidebar & rail triggers)
    window.addEventListener("click", (e) => {
      if (this.userProfileDropdown
        && !this.userProfileDropdown.contains(e.target)
        && !this.authBtn?.contains(e.target)
        && !this.railAuthBtn?.contains(e.target)) {
        this.closeProfileDropdown();
      }
      if (e.target === this.authModal) {
        this.closeAuthModal();
      }
      if (e.target === this.firstNotePrompt) {
        this.closeFirstNotePrompt();
      }
      if (e.target === this.settingsModal) {
        this.settingsModal.classList.remove("active");
      }
      if (e.target === this.googleOAuthModal) {
        this.closeGoogleOAuthModal();
        this.closeSyncModal();
        this.closeLightbox();
      }
      if (e.target === this.syncModal) {
        this.closeSyncModal();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (this.recordingShortcutAction) {
        e.preventDefault();
        e.stopPropagation();
        if (e.key === "Escape") {
          this.recordingShortcutAction = null;
          clearTimeout(this._shortcutCaptureTimer);
          this.renderShortcutUI();
          return;
        }
        const combo = this.normalizeShortcutFromEvent(e);
        if (!combo) return;
        if (this.isReservedSystemShortcut(combo, e)) {
          this.showToast(this.t("shortcutReserved"));
          return;
        }
        const conflict = Object.entries(this.customShortcuts).find(([act, keyVal]) => act !== this.recordingShortcutAction && keyVal === combo);
        if (conflict) {
          this.showToast(this.t("shortcutInUse"));
          return;
        }
        this.customShortcuts[this.recordingShortcutAction] = combo;
        this.recordingShortcutAction = null;
        clearTimeout(this._shortcutCaptureTimer);
        this.saveShortcuts();
        this.renderShortcutUI();
        return;
      }

      if (e.key === "Escape") {
        this.closeSearch();
        this.closeProfileDropdown();
        this.settingsModal.classList.remove("active");
        this.profileModal?.classList.remove("active");
        this.closeAuthModal();
        this.closeGoogleOAuthModal();
        this.closeCategoryPicker();
        return;
      }

      const target = e.target;
      const isTypingTarget = target instanceof HTMLElement
        && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.code === "Period" || e.key === ".")) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.editorModal?.classList.contains("active")) this.openEditor();
        return;
      }

      const combo = this.normalizeShortcutFromEvent(e);
      if (!combo) return;
      const hasModifier = combo.includes("+");
      if (isTypingTarget && !hasModifier) return;

      if (combo === this.customShortcuts.newNote || (!isTypingTarget && !e.ctrlKey && !e.metaKey && !e.altKey && e.key === ".")) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.editorModal?.classList.contains("active")) this.openEditor();
        return;
      }
      if (combo === this.customShortcuts.chatMode) {
        e.preventDefault();
        e.stopPropagation();
        this.chatMode = !this.chatMode;
        localStorage.setItem("note_chat_mode", String(this.chatMode));
        if (this.chatModeToggle) this.chatModeToggle.checked = this.chatMode;
        this.markSettingsDirty();
        this._forceChatScroll = true;
        this.renderNotes();
        return;
      }
      if (combo === this.customShortcuts.search) {
        e.preventDefault();
        e.stopPropagation();
        this.openSearch();
        return;
      }
      if (combo === this.customShortcuts.settings) {
        e.preventDefault();
        e.stopPropagation();
        this.settingsModal?.classList.toggle("active");
        return;
      }
      if (combo === this.customShortcuts.language) {
        e.preventDefault();
        e.stopPropagation();
        const nextLang = this.currentLanguage === "ar" ? "en" : "ar";
        this.applyLanguage(nextLang, true);
        return;
      }
    }, true);
  }

  // ── Authentication Management (Table-Style Luxury) ──
  getAvatarGradient(name) {
    let hash = 0;
    const str = name && name.trim() ? name.trim() : "User";
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue1 = Math.abs(hash % 360);
    const hue2 = (hue1 + 45) % 360;
    return `linear-gradient(135deg, hsl(${hue1}, 75%, 48%), hsl(${hue2}, 85%, 38%))`;
  }

  getRegisteredUsers() {
    const users = localStorage.getItem("offline_notes_registered_users");
    if (!users) {
      const initialUsers = [
        {
          id: 1,
          name: "Hamza Gamal",
          email: "thehamzagamal@gmail.com",
          password: "password123",
          provider: "google"
        }
      ];
      localStorage.setItem("offline_notes_registered_users", JSON.stringify(initialUsers));
      return initialUsers;
    }
    try {
      return JSON.parse(users);
    } catch (e) {
      return [];
    }
  }

  saveRegisteredUsers(users) {
    localStorage.setItem("offline_notes_registered_users", JSON.stringify(users));
  }

  showAuthError(msg) {
    if (this.authErrorBox) {
      this.authErrorBox.textContent = msg;
      this.authErrorBox.style.display = "block";
    }
  }

  clearAuthError() {
    if (this.authErrorBox) {
      this.authErrorBox.textContent = "";
      this.authErrorBox.style.display = "none";
    }
  }

  closeProfileDropdown() {
    if (!this.userProfileDropdown) return;
    this.userProfileDropdown.style.display = "none";
    if (this.dropdownSavedAccounts) this.dropdownSavedAccounts.hidden = true;
    if (this.userProfileDropdown.classList.contains("rail-anchored")) {
      this.userProfileDropdown.classList.remove("rail-anchored");
      this.authBtn?.parentElement?.appendChild(this.userProfileDropdown);
    }
    this.authBtn?.setAttribute("aria-expanded", "false");
  }

  openSettingsModal(initialTab = "general") {
    this.userProfileDropdown.style.display = "none";
    this.authBtn?.setAttribute("aria-expanded", "false");
    if (window.innerWidth <= 730) this.toggleSidebar(false);
    this.syncProfileModalUI();
    this.settingsModal?.classList.add("active");
    this.selectSettingsTab?.(initialTab);
  }

  openProfileModal() {
    this.openSettingsModal("account");
    setTimeout(() => {
      this.profileNameInput?.focus();
    }, 80);
  }

  handleAuthBtnClick(e) {
    e.stopPropagation();
    if (!this.userProfileDropdown) return;
    if (this.userProfileDropdown.classList.contains("rail-anchored")) {
      this.userProfileDropdown.classList.remove("rail-anchored");
      this.authBtn?.parentElement?.appendChild(this.userProfileDropdown);
    }
    const isHidden = this.userProfileDropdown.style.display === "none" || !this.userProfileDropdown.style.display;
    this.userProfileDropdown.style.display = isHidden ? "block" : "none";
    this.authBtn.setAttribute("aria-expanded", String(isHidden));
  }

  openSearch() {
    if (window.innerWidth <= 730) this.toggleSidebar(false);
    this.searchModal.classList.add("active");
    this.searchModal.setAttribute("aria-hidden", "false");
    this.searchInput.value = this.searchQuery;
    if (this.clearSearchBtn) this.clearSearchBtn.hidden = !this.searchQuery;
    this.renderSearchResults();
    requestAnimationFrame(() => this.searchInput.focus());
  }

  closeSearch(clearQuery = false) {
    if (clearQuery) {
      this.searchQuery = "";
      if (this.searchInput) this.searchInput.value = "";
      if (this.clearSearchBtn) this.clearSearchBtn.hidden = true;
      this.renderNotes();
    }
    if (!this.searchModal?.classList.contains("active")) return;
    this.searchModal.classList.remove("active");
    this.searchModal.setAttribute("aria-hidden", "true");
  }

  openAuthModal() {
    this.isLinkingPhone = false;
    this.isLinkingEmail = false;
    this.authMode = "signup";
    this.toggleAuthMode();
    if (this.authEmailInput) {
      this.authEmailInput.value = "";
      this.authEmailInput.setAttribute("readonly", "");
    }
    if (this.authPasswordInput) {
      this.authPasswordInput.value = "";
      this.authPasswordInput.setAttribute("readonly", "");
    }
    if (this.authNameInput) this.authNameInput.value = "";
    this.clearAuthError();
    this.showAuthChoice();
    if (this.authModal) this.authModal.style.display = "flex";
  }

  closeAuthModal() {
    if (!this.currentUser?.firebaseUid) this.pendingFirstNoteAction = null;
    this.clearAuthError();
    window.CodevFirebase?.cancelPhoneVerification();
    this.resetPhoneFormState();
    if (this.authModal) this.authModal.style.display = "none";
  }

  requestFirstNoteChoice(action) {
    if (this.currentUser?.firebaseUid || this.notes.length > 0) return false;
    this.pendingFirstNoteAction = action;
    if (this.firstNotePrompt) this.firstNotePrompt.style.display = "flex";
    return true;
  }

  closeFirstNotePrompt(keepPendingAction = false) {
    if (this.firstNotePrompt) this.firstNotePrompt.style.display = "none";
    if (!keepPendingAction) this.pendingFirstNoteAction = null;
  }

  continueFirstNoteAsGuest() {
    const action = this.pendingFirstNoteAction;
    this.pendingFirstNoteAction = null;
    this.closeFirstNotePrompt(true);
    action?.();
  }

  resetPhoneFormState() {
    if (this.authPhoneCodeGroup) this.authPhoneCodeGroup.hidden = true;
    if (this.authPhoneCodeInput) this.authPhoneCodeInput.value = "";
    if (this.phoneSendCodeBtn) {
      this.phoneSendCodeBtn.textContent = this.t("authSendCode");
      this.phoneSendCodeBtn.style.display = "";
    }
  }

  showAuthChoice() {
    this.isLinkingPhone = false;
    this.isLinkingEmail = false;
    window.CodevFirebase?.cancelPhoneVerification();
    this.resetPhoneFormState();
    if (this.authChoicePanel) this.authChoicePanel.style.display = "grid";
    if (this.authMethodsPanel) this.authMethodsPanel.hidden = true;
    if (this.authModalTitle) this.authModalTitle.textContent = this.t("authTitle");
    if (this.authSubtitle) this.authSubtitle.textContent = this.t("authSubtitle");
  }

  showAuthMethods(method = "email") {
    if (this.authChoicePanel) this.authChoicePanel.style.display = "none";
    if (this.authMethodsPanel) this.authMethodsPanel.hidden = false;
    if (this.authModalTitle) {
      this.authModalTitle.textContent = this.isLinkingEmail
        ? this.t("authLinkEmail")
        : this.isLinkingPhone ? this.t("linkPhone")
        : this.t("authMethodsTitle");
    }
    if (this.authSubtitle) {
      this.authSubtitle.textContent = this.isLinkingEmail
        ? this.t("authLinkEmailHint")
        : this.isLinkingPhone ? this.t("phoneLinkHint")
        : this.t("authMethodsSubtitle");
    }
    if (this.authPhoneAccountHint) {
      this.authPhoneAccountHint.style.display = this.isLinkingPhone ? "none" : "block";
    }
    const tabs = this.authMethodsPanel?.querySelector(".auth-method-tabs");
    if (tabs) tabs.hidden = this.isLinkingPhone || this.isLinkingEmail;
    const switchRow = this.emailAuthForm?.querySelector(".auth-switch-row");
    if (switchRow) switchRow.hidden = this.isLinkingEmail;
    if (this.authSubmitBtn && this.isLinkingEmail) {
      this.authSubmitBtn.textContent = this.t("authLinkEmail");
    }
    if (this.authEmailAccountHint) {
      this.authEmailAccountHint.style.display = this.isLinkingEmail || this.authMode === "signup" ? "none" : "block";
    }
    this.selectAuthMethod(method);
  }

  selectAuthMethod(method) {
    const isEmail = method === "email";
    if (this.authEmailPane) this.authEmailPane.hidden = !isEmail;
    if (this.authPhonePane) this.authPhonePane.hidden = isEmail;
    if (this.authEmailTab) {
      this.authEmailTab.classList.toggle("active", isEmail);
      this.authEmailTab.setAttribute("aria-selected", String(isEmail));
    }
    if (this.authPhoneTab) {
      this.authPhoneTab.classList.toggle("active", !isEmail);
      this.authPhoneTab.setAttribute("aria-selected", String(!isEmail));
    }
    this.clearAuthError();
  }

  openPhoneLinkFlow() {
    this.isLinkingPhone = true;
    this.openAuthModal();
    this.isLinkingPhone = true;
    this.showAuthMethods("phone");
  }

  openEmailLinkFlow() {
    this.isLinkingEmail = true;
    this.openAuthModal();
    this.isLinkingEmail = true;
    this.authMode = "signup";
    if (this.authEmailInput) {
      this.authEmailInput.value = window.CodevFirebase?.auth.currentUser?.email || "";
    }
    if (this.authNameGroup) this.authNameGroup.style.display = "none";
    if (this.authToggleText) this.authToggleText.textContent = "";
    if (this.authSwitchModeBtn) this.authSwitchModeBtn.textContent = "";
    this.showAuthMethods("email");
  }

  toggleAuthMode() {
    this.authMode = this.authMode === "signin" ? "signup" : "signin";
    const isSignIn = this.authMode === "signin";

    this.clearAuthError();

    if (this.authModalTitle) {
      this.authModalTitle.textContent = isSignIn ? this.t("authTitle") : this.t("authTitleSignUp");
    }
    if (this.authSubmitBtn) {
      this.authSubmitBtn.textContent = isSignIn ? this.t("submitSignIn") : this.t("submitSignUp");
    }
    if (this.authToggleText) {
      this.authToggleText.textContent = isSignIn ? this.t("noAccount") : this.t("haveAccount");
    }
    if (this.authSwitchModeBtn) {
      this.authSwitchModeBtn.textContent = isSignIn ? this.t("createAccount") : this.t("loginPrompt");
    }
    if (this.authNameGroup) {
      this.authNameGroup.style.display = isSignIn ? "none" : "grid";
    }
    if (this.authEmailAccountHint) {
      this.authEmailAccountHint.style.display = isSignIn && !this.isLinkingEmail ? "block" : "none";
    }
    if (this.authPasswordInput) {
      this.authPasswordInput.autocomplete = "new-password";
    }
    if (!this.isLinkingEmail) {
      const switchRow = this.emailAuthForm?.querySelector(".auth-switch-row");
      if (switchRow) switchRow.hidden = false;
    }
  }

  normalizePhoneNumber(value) {
    return value.replace(/[\s()-]/g, "");
  }

  async handlePhoneCodeRequest() {
    this.clearAuthError();
    const phoneNumber = this.normalizePhoneNumber(this.authPhoneInput?.value.trim() || "");
    if (!/^\+[1-9]\d{7,14}$/.test(phoneNumber)) {
      this.showAuthError(this.t("authPhoneInvalid"));
      this.authPhoneInput?.focus();
      return;
    }
    if (!window.CodevFirebase) {
      this.showAuthError(this.t("cloudSyncFailed"));
      return;
    }

    this.phoneSendCodeBtn.disabled = true;
    this.phoneSendCodeBtn.classList.add("is-loading");
    try {
      await window.CodevFirebase.requestPhoneVerification(phoneNumber, this.isLinkingPhone);
      this.authPhoneCodeGroup.hidden = false;
      this.phoneSendCodeBtn.textContent = this.t("authResendCode");
      this.authPhoneCodeInput?.focus();
      this.showToast(this.t("authCodeSent"));
    } catch (error) {
      console.error("Firebase phone verification request failed:", error);
      this.showAuthError(this.firebaseErrorMessage(error));
    } finally {
      this.phoneSendCodeBtn.disabled = false;
      this.phoneSendCodeBtn.classList.remove("is-loading");
    }
  }

  async handlePhoneCodeConfirm() {
    this.clearAuthError();
    const code = this.authPhoneCodeInput?.value.trim() || "";
    if (!code) {
      this.showAuthError(this.t("authCodeInvalid"));
      this.authPhoneCodeInput?.focus();
      return;
    }

    this.phoneVerifyCodeBtn.disabled = true;
    this.phoneVerifyCodeBtn.classList.add("is-loading");
    try {
      const firebaseUser = await window.CodevFirebase.verifyPhoneCode(code);
      await this.handleFirebaseAuthState(firebaseUser);
      this.closeAuthModal();
      this.showToast(this.isLinkingPhone
        ? this.t("phoneLinked")
        : this.t("authSuccessToast").replace("{name}", firebaseUser.displayName || this.t("phoneUser")));
    } catch (error) {
      console.error("Firebase phone verification failed:", error);
      this.showAuthError(this.firebaseErrorMessage(error));
    } finally {
      this.phoneVerifyCodeBtn.disabled = false;
      this.phoneVerifyCodeBtn.classList.remove("is-loading");
    }
  }

  async handleGoogleSignInClick() {
    if (!window.CodevFirebase) {
      this.showToast(this.t("cloudSyncFailed"));
      return;
    }
    this.googleSignInBtn.disabled = true;
    this.googleSignInBtn.classList.add("is-loading");
    try {
      const firebaseUser = await window.CodevFirebase.signInWithGooglePopup();
      await this.handleFirebaseAuthState(firebaseUser);
      this.closeAuthModal();
    } catch (error) {
      console.error("Firebase Google sign-in failed:", error);
      if (error?.code === "auth/popup-blocked" || error?.code === "auth/operation-not-supported-in-this-environment") {
        try {
          await window.CodevFirebase.signInWithGoogleRedirect();
          return;
        } catch (redirectError) {
          console.error("Firebase Google redirect sign-in failed:", redirectError);
          this.showToast(this.firebaseErrorMessage(redirectError));
        }
      } else {
        this.showToast(this.firebaseErrorMessage(error));
      }
    } finally {
      this.googleSignInBtn.disabled = false;
      this.googleSignInBtn.classList.remove("is-loading");
    }
  }

  firebaseErrorMessage(error) {
    const code = error?.code || "";
    if (code === "auth/operation-not-supported-in-this-environment") return this.t("cloudSyncUnavailable");
    if (code === "cloud/sdk-unavailable") return this.t("cloudSdkUnavailable");
    if (code === "cloud/timeout") return this.t("cloudSyncTimeout");
    if (code === "auth/unauthorized-domain") return this.t("authDomainError");
    if (code === "auth/popup-blocked") return this.t("authPopupBlocked");
    if (code === "auth/popup-closed-by-user") return this.t("authPopupClosed");
    if (code === "auth/operation-not-allowed") return this.t("phoneAuthNotEnabled");
    if (code === "auth/invalid-phone-number") return this.t("authPhoneInvalid");
    if (code === "auth/invalid-verification-code" || code === "auth/missing-verification-code") return this.t("authCodeInvalid");
    if (code === "auth/credential-already-in-use" || code === "auth/provider-already-linked") return this.t("phoneAlreadyLinked");
    if (code === "auth/quota-exceeded" || code === "auth/too-many-requests") return this.t("authPhoneRateLimited");
    if (code === "permission-denied" || code === "firestore/permission-denied") return this.t("firestoreRulesError");
    return `${this.t("cloudSyncFailed")} (${code || "unknown"})`;
  }

  openGoogleOAuthModal() {
    this.closeAuthModal();
    if (!this.googleOAuthModal) return;

    const users = this.getRegisteredUsers().filter(u => u.provider === "google");
    if (this.googleAccountList) {
      this.googleAccountList.innerHTML = "";
      if (users.length > 0) {
        users.forEach(u => {
          const item = document.createElement("div");
          item.className = "google-account-item";
          const initial = (u.name || "G")[0].toUpperCase();
          const gradient = this.getAvatarGradient(u.name);
          item.innerHTML = `
            <div class="google-account-avatar" style="background:${gradient};">${this.escapeHtml(initial)}</div>
            <div class="google-account-text">
              <span class="google-account-name">${this.escapeHtml(u.name)}</span>
              <span class="google-account-email">${this.escapeHtml(u.email)}</span>
            </div>
          `;
          item.addEventListener("click", () => {
            this.completeGoogleLogin(u);
          });
          this.googleAccountList.appendChild(item);
        });
      }
    }

    if (this.googleEmailInput) this.googleEmailInput.value = "";
    if (this.googleNameInput) this.googleNameInput.value = "";

    this.googleOAuthModal.style.display = "flex";
  }

  closeGoogleOAuthModal() {
    if (this.googleOAuthModal) this.googleOAuthModal.style.display = "none";
  }

  handleGoogleConfirm() {
    const email = this.googleEmailInput ? this.googleEmailInput.value.trim().toLowerCase() : "";
    let name = this.googleNameInput ? this.googleNameInput.value.trim() : "";

    if (!email || !email.includes("@") || !email.includes(".")) {
      this.showToast(this.t("errInvalidEmail"));
      if (this.googleEmailInput) this.googleEmailInput.focus();
      return;
    }

    if (!name) {
      const raw = email.split("@")[0];
      name = raw.charAt(0).toUpperCase() + raw.slice(1);
    }

    const users = this.getRegisteredUsers();
    let existingUser = users.find(u => u.email.toLowerCase() === email);

    if (!existingUser) {
      existingUser = {
        id: Date.now(),
        name: name,
        email: email,
        provider: "google",
        createdAt: new Date().toISOString()
      };
      users.push(existingUser);
      this.saveRegisteredUsers(users);
    } else {
      existingUser.name = name;
      this.saveRegisteredUsers(users);
    }

    this.completeGoogleLogin(existingUser);
  }

  async handleFormAuthSubmit() {
    this.clearAuthError();
    const isLinkingEmail = this.isLinkingEmail;
    const email = this.authEmailInput ? this.authEmailInput.value.trim().toLowerCase() : "";
    const password = this.authPasswordInput ? this.authPasswordInput.value : "";
    const name = this.authNameInput ? this.authNameInput.value.trim() : "";

    if (!email || !email.includes("@") || !email.includes(".")) {
      this.showAuthError(this.t("errInvalidEmail"));
      return;
    }

    if (password.length < 6) {
      this.showAuthError(this.t("errShortPassword"));
      return;
    }

    if (!window.CodevFirebase) {
      this.showAuthError(this.t("cloudSyncFailed"));
      return;
    }

    this.authSubmitBtn.disabled = true;
    this.authSubmitBtn.classList.add("is-loading");
    this.pendingEmailAuth = true;
    try {
      let firebaseUser;
      if (isLinkingEmail) {
        firebaseUser = await window.CodevFirebase.linkEmailPassword(email, password);
      } else if (this.authMode === "signup") {
        if (!name) {
          this.showAuthError(this.t("errNameRequired"));
          return;
        }
        firebaseUser = await window.CodevFirebase.createEmailAccount(email, password, name);
        await window.CodevFirebase.sendEmailVerification(firebaseUser);
        await window.CodevFirebase.signOut();
        this.closeAuthModal();
        this.showToast(this.t("authEmailVerificationSent").replace("{email}", email));
        return;
      } else {
        firebaseUser = await window.CodevFirebase.signInWithEmail(email, password);
        if (!firebaseUser.emailVerified) {
          await window.CodevFirebase.sendEmailVerification(firebaseUser);
          await window.CodevFirebase.signOut();
          this.showAuthError(this.t("authEmailNotVerified").replace("{email}", email));
          return;
        }
      }
      await this.handleFirebaseAuthState(firebaseUser);
      this.closeAuthModal();
      this.showToast(isLinkingEmail
        ? this.t("authLinkEmailSuccess")
        : this.t("authSuccessToast").replace("{name}", firebaseUser.displayName || name || email.split("@")[0]));
    } catch (error) {
      console.error("Firebase email authentication failed:", error);
      const code = error?.code || "";
      if (!isLinkingEmail && window.CodevFirebase?.auth.currentUser?.emailVerified === false) {
        try {
          await window.CodevFirebase.signOut();
        } catch (signOutError) {
          console.error("Could not sign out an unverified email account:", signOutError);
        }
      }
      if (code === "auth/email-already-in-use") this.showAuthError(this.t("errEmailExists"));
      else if (code === "auth/provider-already-linked") this.showAuthError(this.t("authEmailAlreadyLinked"));
      else if (code === "auth/credential-already-in-use" || code === "auth/account-exists-with-different-credential") this.showAuthError(this.t("authLinkEmailConflict"));
      else if (code === "auth/invalid-credential" || code === "auth/user-not-found" || code === "auth/wrong-password") this.showAuthError(this.t("errInvalidCredentials"));
      else this.showAuthError(this.firebaseErrorMessage(error));
    } finally {
      this.pendingEmailAuth = false;
      this.authSubmitBtn.disabled = false;
      this.authSubmitBtn.classList.remove("is-loading");
    }
  }

  completeLogin(user) {
    this.currentUser = {
      id: user.id,
      firebaseUid: user.firebaseUid || null,
      name: user.name,
      email: user.email,
      provider: user.provider || "email",
      picture: user.picture
    };
    this.saveCurrentUser(this.currentUser);
    this.updateAuthUI();
    this.closeAuthModal();
    this.showToast(this.t("authSuccessToast").replace("{name}", this.currentUser.name));
  }

  completeGoogleLogin(user) {
    this.completeLogin({
      id: user.uid || user.firebaseUid || user.id,
      firebaseUid: user.uid || user.firebaseUid || user.id,
      name: user.displayName || user.name,
      email: user.email,
      provider: "google",
      picture: user.photoURL || user.picture
    });
    this.closeGoogleOAuthModal();
  }

  updateAuthUI() {
    if (!this.authBtn) return;

    if (this.currentUser) {
      const fullName = this.currentUser.name || this.t("localGuest");
      const avatarSrc = this.currentUser.picture || "avatar.png";
      this.accountTriggerName.textContent = fullName;
      this.accountTriggerStatus.textContent = this.t("cloudAccount");
      this.authBtn.title = fullName;

      this.renderAccountAvatar(this.accountTriggerAvatar, avatarSrc, fullName);
      this.renderAccountAvatar(this.dropdownAvatar, avatarSrc, fullName);
      this.syncAxisSettingsAccount(fullName, this.currentUser.email || "", avatarSrc);
      if (this.dropdownName) this.dropdownName.textContent = fullName;
      if (this.dropdownEmail) this.dropdownEmail.textContent = this.currentUser.email;
      if (this.dropdownBadge) {
        const providerLabel = this.currentUser.provider === "google"
          ? "googleProvider"
          : this.currentUser.provider === "phone" ? "phoneProvider" : "emailProvider";
        this.dropdownBadge.textContent = this.t(providerLabel);
      }
      if (this.linkPhoneBtn) {
        const providers = window.CodevFirebase?.auth.currentUser?.providerData || [];
        const hasPhone = providers.some(provider => provider.providerId === "phone");
        this.linkPhoneBtn.style.display = hasPhone ? "none" : "flex";
      }
      if (this.linkEmailBtn) {
        const providers = window.CodevFirebase?.auth.currentUser?.providerData || [];
        const hasPassword = providers.some(provider => provider.providerId === "password");
        this.linkEmailBtn.style.display = hasPassword ? "none" : "flex";
      }
      if (this.changeNameBtn) this.changeNameBtn.style.display = "flex";
      this.syncProfileModalUI();
      if (this.dropdownSwitchAccountBtn) {
        const hasMultiple = this.loadSavedAccounts().length > 0;
        this.dropdownSwitchAccountBtn.style.display = hasMultiple ? "flex" : "none";
      }
      this.dropdownSignInBtn.style.display = "none";
      this.dropdownSignOutBtn.style.display = "flex";
    } else {
      this.accountTriggerName.textContent = this.t("localGuest");
      this.accountTriggerStatus.textContent = this.t("localStorageOnly");
      this.authBtn.title = this.t("localGuest");
      this.renderAccountAvatar(this.accountTriggerAvatar, null, this.t("localGuest"));
      this.renderAccountAvatar(this.dropdownAvatar, null, this.t("localGuest"));
      this.syncAxisSettingsAccount(this.t("localGuest"), this.t("localStorageOnly"), null);
      if (this.dropdownName) this.dropdownName.textContent = this.t("localGuest");
      if (this.dropdownEmail) this.dropdownEmail.textContent = this.t("localStorageOnly");
      if (this.dropdownBadge) this.dropdownBadge.textContent = this.t("localAccount");
      if (this.userProfileDropdown) this.userProfileDropdown.style.display = "none";
      this.authBtn.setAttribute("aria-expanded", "false");
      if (this.changeNameBtn) this.changeNameBtn.style.display = "flex";
      if (this.dropdownSwitchAccountBtn) {
        const hasSaved = this.loadSavedAccounts().length > 0;
        this.dropdownSwitchAccountBtn.style.display = hasSaved ? "flex" : "none";
      }
      this.syncProfileModalUI();
      if (this.dropdownSignInBtn) this.dropdownSignInBtn.style.display = "flex";
      if (this.dropdownSignOutBtn) this.dropdownSignOutBtn.style.display = "none";
      if (this.linkPhoneBtn) this.linkPhoneBtn.style.display = "none";
      if (this.linkEmailBtn) this.linkEmailBtn.style.display = "none";
    }
    this.renderSavedAccounts();

    if (this.railAuthBtn) {
      if (this.currentUser) this.renderAccountAvatar(this.railAuthBtn, this.currentUser.picture || "avatar.png", this.currentUser.name || this.t("account"));
      else this.renderAccountAvatar(this.railAuthBtn, null, this.t("localGuest"));
    }
    this.renderCounts();
  }

  syncProfileModalUI() {
    const name = this.currentUser?.name || this.t("localGuest");
    const email = this.currentUser?.email || this.t("localStorageOnly");
    if (this.profileModalDisplayName) this.profileModalDisplayName.textContent = name;
    if (this.profileModalEmail) this.profileModalEmail.value = email;
    if (this.profileNameInput) this.profileNameInput.value = this.currentUser?.name || "";
    const hint = document.getElementById("profileInlineStatusHint");
    if (hint) {
      hint.textContent = this.currentUser
        ? (this.currentLanguage === "ar" ? "اضغط على الصورة لتغييرها" : "Tap avatar to change photo")
        : (this.currentLanguage === "ar" ? "سجّل الدخول للمزامنة بين الأجهزة" : "Sign in to sync across devices");
    }
    const authBtn = document.getElementById("agAccountAuthBtn");
    if (authBtn) {
      authBtn.textContent = this.currentUser ? this.t("signOut") : this.t("signIn");
    }
    if (this.profileModalAvatar) {
      this.renderAccountAvatar(this.profileModalAvatar, this.currentUser?.picture || null, name);
    }
  }

  renderAccountAvatar(container, src, alt) {
    if (!container) return;
    container.innerHTML = "";
    if (!src) {
      const icon = document.createElement("i");
      icon.className = "fa-solid fa-user";
      icon.setAttribute("aria-hidden", "true");
      container.appendChild(icon);
      return;
    }

    const image = document.createElement("img");
    image.src = src;
    image.alt = alt;
    image.onerror = () => {
      image.onerror = null;
      image.src = "avatar.png";
    };
    container.appendChild(image);
  }

  async signOut() {
    const prevUid = this.localNotesOwnerUid || this.currentUser?.firebaseUid || null;
    if (prevUid) {
      try {
        localStorage.setItem(`offline_notes_data_${prevUid}`, JSON.stringify(this.notes));
        localStorage.setItem(`offline_notes_categories_${prevUid}`, JSON.stringify(this.categories));
        localStorage.setItem(`offline_notes_deleted_${prevUid}`, JSON.stringify(this.deletedNoteTombstones));
      } catch {}
    }
    try {
      if (window.CodevFirebase) await window.CodevFirebase.signOut();
    } catch (error) {
      console.error("Firebase sign-out failed:", error);
      this.showToast(this.t("cloudSyncFailed"));
      return;
    }
    this.stopAccountWatch();
    this.currentUser = null;
    this.localNotesOwnerUid = null;
    localStorage.removeItem("codev_notes_owner_uid");
    localStorage.setItem("codev_guest_notes_initialized", "1");
    let guestNotes = [];
    try { guestNotes = JSON.parse(localStorage.getItem("offline_notes_data_guest") || "[]"); } catch {}
    this.notes = Array.isArray(guestNotes) ? guestNotes : [];
    this.trashedNotes = this.loadTrashedNotes(null);
    this.selectedNoteIds.clear();
    this.isMultiSelectMode = false;
    document.body.classList.remove("multi-select-active");
    this.categories = ["Personal", "Work", "Ideas", "Important", "Study"];
    this.deletedNoteTombstones = {};
    this.categoriesUpdatedAt = 0;
    this.activeNote = null;
    this.editingNoteId = null;
    this.editingChatNoteId = null;
    this.pendingReminderAt = null;
    this.pendingChatReminderAt = null;
    this._mediaBlobCache = new Map();
    this._videoThumbCache = new Map();
    this._videoThumbPending = new Map();
    this.noteSnapshot = new Map(this.notes.map(note => [String(note.id), this.noteSnapshotValue(note)]));
    this.noteUpdatedAtMap = new Map(this.notes.map(note => [String(note.id), this.timestampMillis(note.updatedAt || note.createdAt)]));
    this.categorySnapshot = JSON.stringify(this.categories);
    try {
      localStorage.setItem("offline_notes_data", JSON.stringify(this.notes));
      localStorage.setItem("offline_notes_permanent_vault", JSON.stringify(this.notes));
      localStorage.setItem("offline_notes_categories", JSON.stringify(this.categories));
    } catch {}
    this.saveCurrentUser(null);
    this.updateAuthUI();
    this.updateSyncUI();
    this.renderCategories();
    this.renderNotes();
    this.renderTrashList();
    this.showToast(this.t("authSignedOutToast"));
  }

  renderSavedAccounts() {
    const accounts = this.loadSavedAccounts();
    if (this.authSavedAccountsWrap && this.authSavedAccountsList) {
      this.authSavedAccountsList.innerHTML = "";
      this.authSavedAccountsWrap.hidden = accounts.length === 0;
      accounts.forEach(acc => {
        const row = document.createElement("div");
        row.className = "saved-account-pill";
        row.innerHTML = `
          <img src="${this.escapeHtml(acc.picture || "avatar.png")}" alt="" />
          <div class="saved-account-meta">
            <strong>${this.escapeHtml(acc.name || acc.email || "Account")}</strong>
            <small>${this.escapeHtml(acc.email || acc.provider || "")}</small>
          </div>
          <button type="button" class="saved-account-remove" title="Remove"><i class="fa-solid fa-xmark"></i></button>
        `;
        row.addEventListener("click", (e) => {
          if (e.target.closest(".saved-account-remove")) return;
          this.quickSignInAccount(acc);
        });
        row.querySelector(".saved-account-remove").addEventListener("click", (e) => {
          e.stopPropagation();
          this.removeSavedAccount(acc.uid || acc.email);
        });
        this.authSavedAccountsList.appendChild(row);
      });
    }
    if (this.dropdownSavedAccounts) {
      this.dropdownSavedAccounts.innerHTML = "";
      accounts.forEach(acc => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dropdown-saved-acc-btn";
        btn.innerHTML = `
          <img class="dropdown-saved-acc-avatar" src="${this.escapeHtml(acc.picture || "avatar.png")}" alt="" />
          <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${this.escapeHtml(acc.name || acc.email)}</span>
        `;
        btn.addEventListener("click", () => {
          this.closeProfileDropdown();
          this.quickSignInAccount(acc);
        });
        this.dropdownSavedAccounts.appendChild(btn);
      });
      const addAccBtn = document.createElement("button");
      addAccBtn.type = "button";
      addAccBtn.className = "dropdown-add-account-btn";
      addAccBtn.textContent = this.t("addNewAccount");
      addAccBtn.addEventListener("click", () => {
        this.closeProfileDropdown();
        this.openAuthModal();
      });
      this.dropdownSavedAccounts.appendChild(addAccBtn);
    }
    if (this.settingsSavedAccountsWrap && this.settingsSavedAccountsList) {
      this.settingsSavedAccountsList.innerHTML = "";
      this.settingsSavedAccountsWrap.hidden = accounts.length === 0;
      accounts.forEach(acc => {
        const pill = document.createElement("div");
        pill.className = "saved-account-pill";
        pill.innerHTML = `
          <img src="${this.escapeHtml(acc.picture || "avatar.png")}" alt="" />
          <div class="saved-account-meta">
            <strong>${this.escapeHtml(acc.name || acc.email || "Account")}</strong>
            <small>${this.escapeHtml(acc.email || acc.provider || "")}</small>
          </div>
          <button type="button" class="saved-account-remove" title="Remove"><i class="fa-solid fa-xmark"></i></button>
        `;
        pill.addEventListener("click", (e) => {
          if (e.target.closest(".saved-account-remove")) return;
          this.settingsModal?.classList.remove("active");
          this.quickSignInAccount(acc);
        });
        pill.querySelector(".saved-account-remove").addEventListener("click", (e) => {
          e.stopPropagation();
          this.removeSavedAccount(acc.uid || acc.email);
        });
        this.settingsSavedAccountsList.appendChild(pill);
      });
    }
  }

  quickSignInAccount(acc) {
    if (!acc) return;
    if (acc.provider === "google" && window.CodevFirebase?.signInWithGooglePopup) {
      this.handleGoogleSignInClick();
    } else {
      this.openAuthModal();
      this.showAuthMethods("email");
      this.authMode = "signin";
      this.toggleAuthMode();
      if (this.authEmailInput && acc.email) {
        this.authEmailInput.removeAttribute("readonly");
        this.authEmailInput.value = acc.email;
      }
      this.authPasswordInput?.focus();
    }
  }

  showConfirmDialog(title, message) {
    return new Promise((resolve) => {
      if (!this.confirmModal) {
        resolve(false);
        return;
      }
      this._confirmResolve = resolve;
      if (this.confirmModalTitle) this.confirmModalTitle.textContent = title;
      if (this.confirmModalMessage) this.confirmModalMessage.textContent = message;
      this.confirmModal.classList.add("active");
    });
  }

  closeConfirmDialog(result) {
    if (this.confirmModal) this.confirmModal.classList.remove("active");
    const resolve = this._confirmResolve;
    this._confirmResolve = null;
    if (resolve) resolve(Boolean(result));
  }

  async downloadFileWithPicker(srcOrBlob, filename = "download") {
    try {
      let blob;
      if (srcOrBlob instanceof Blob) {
        blob = srcOrBlob;
      } else if (typeof srcOrBlob === "string") {
        const resp = await fetch(srcOrBlob);
        blob = await resp.blob();
      }
      if (!blob) return;

      if (typeof window.showSaveFilePicker === "function") {
        try {
          const extMatch = (filename || "").match(/\.([a-z0-9]+)$/i);
          const ext = extMatch ? `.${extMatch[1].toLowerCase()}` : "";
          const opts = { suggestedName: filename || "download" };
          if (ext && blob.type) {
            opts.types = [{ description: "File", accept: { [blob.type]: [ext] } }];
          }
          const handle = await window.showSaveFilePicker(opts);
          const writable = await handle.createWritable();
          await writable.write(blob);
          await writable.close();
          this.showToast(this.currentLanguage === "ar" ? "تم الحفظ بنجاح!" : "Saved successfully!");
          return;
        } catch (err) {
          if (err?.name === "AbortError") return;
        }
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "download";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      this.showToast(this.currentLanguage === "ar" ? "تعذر حفظ الملف" : "Could not download file");
    }
  }

  initSidebarResize() {
    if (!this.sidebarResizeHandle) return;
    const saved = Number(localStorage.getItem("note_sidebar_width"));
    const minimum = 248;
    const collapseThreshold = 130;
    const initialWidth = Number.isFinite(saved) && saved >= minimum ? saved : 260;
    this.sidebar.style.width = `${initialWidth}px`;
    this.sidebar.style.flexBasis = `${initialWidth}px`;
    const collapsedWidth = 54;
    const getMaxWidth = () => Math.min(480, window.innerWidth * 0.6);
    const updateHandlePosition = () => {
      const edge = document.body.classList.contains("sidebar-collapsed")
        ? collapsedWidth
        : this.sidebar.getBoundingClientRect().width;
      this.sidebarResizeHandle.style.insetInlineStart = `${edge}px`;
    };
    updateHandlePosition();
    let startX = 0, startWidth = initialWidth, lastValidWidth = initialWidth, dragging = false, startedCollapsed = false;
    const directionDelta = (event, origin) => document.documentElement.dir === "rtl"
      ? origin - event.clientX
      : event.clientX - origin;
    this.sidebarResizeHandle.addEventListener("pointerdown", event => {
      if (window.innerWidth <= 730) return;
      startedCollapsed = document.body.classList.contains("sidebar-collapsed");
      startX = event.clientX;
      startWidth = startedCollapsed ? collapsedWidth : this.sidebar.getBoundingClientRect().width;
      lastValidWidth = Math.max(minimum, parseFloat(this.sidebar.style.width) || initialWidth);
      dragging = true;
      this.sidebarResizeHandle.setPointerCapture(event.pointerId);
      document.body.classList.add("sidebar-resizing");
      event.preventDefault();
    });
    this.sidebarResizeHandle.addEventListener("pointermove", event => {
      if (!dragging) return;
      const width = startWidth + directionDelta(event, startX);
      const maxWidth = getMaxWidth();
      if (startedCollapsed) {
        if (width < collapseThreshold) return;
        if (document.body.classList.contains("sidebar-collapsed")) this.toggleSidebar(true);
        const clamped = Math.max(minimum, Math.min(width, maxWidth));
        lastValidWidth = clamped;
        this.sidebar.style.width = `${clamped}px`;
        this.sidebar.style.flexBasis = `${clamped}px`;
        updateHandlePosition();
        return;
      }
      if (width < collapseThreshold) {
        dragging = false;
        document.body.classList.remove("sidebar-resizing");
        this.sidebar.style.width = `${lastValidWidth}px`;
        this.sidebar.style.flexBasis = `${lastValidWidth}px`;
        this.toggleSidebar(false);
        updateHandlePosition();
        return;
      }
      const clamped = Math.max(minimum, Math.min(width, maxWidth));
      lastValidWidth = clamped;
      this.sidebar.style.width = `${clamped}px`;
      this.sidebar.style.flexBasis = `${clamped}px`;
      updateHandlePosition();
    });
    const finish = () => {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove("sidebar-resizing");
      if (document.body.classList.contains("sidebar-collapsed")) return;
      const width = Math.max(minimum, Math.round(this.sidebar.getBoundingClientRect().width));
      this.sidebar.style.width = `${width}px`;
      this.sidebar.style.flexBasis = `${width}px`;
      localStorage.setItem("note_sidebar_width", String(width));
      updateHandlePosition();
    };
    this.sidebarResizeHandle.addEventListener("pointerup", finish);
    this.sidebarResizeHandle.addEventListener("pointercancel", finish);
    window.addEventListener("resize", updateHandlePosition);
    this.sidebar.addEventListener("transitionend", updateHandlePosition);
  }

  toggleSidebar(open) {
    if (open) {
      this.closeRailPopover();
      if (this.userProfileDropdown?.classList.contains("rail-anchored")) {
        this.userProfileDropdown.style.display = "none";
        this.userProfileDropdown.classList.remove("rail-anchored");
        this.authBtn?.parentElement?.appendChild(this.userProfileDropdown);
      }
    }
    if (window.innerWidth <= 730) {
      this.sidebar.classList.toggle("open", open);
      this.sidebarOverlay.classList.toggle("active", open);
    } else {
      this.sidebar.style.flexBasis = open ? (this.sidebar.style.width || "260px") : "0px";
      document.body.classList.toggle("sidebar-collapsed", !open);
      localStorage.setItem("note_sidebar_collapsed", String(!open));
      this.sidebar.classList.remove("open");
      this.sidebarOverlay.classList.remove("active");
      if (this.sidebarResizeHandle) {
        const edge = open ? this.sidebar.getBoundingClientRect().width : 54;
        this.sidebarResizeHandle.style.insetInlineStart = `${edge}px`;
      }
    }
  }
  // --- Themes ---
  applyTheme(theme, userInitiated = false) {
    this.currentTheme = theme;
    localStorage.setItem("note_theme", theme);
    document.body.setAttribute("data-theme", theme);
    if (userInitiated) this.markSettingsDirty();

    if (theme === "light") {
      this.themeIcon.className = "fa-solid fa-moon";
      this.themeToggleBtn.title = "Switch to Dark Mode";
    } else {
      this.themeIcon.className = "fa-solid fa-sun";
      this.themeToggleBtn.title = "Switch to Light Mode";
    }

  }

  // --- Multi-Language & RTL/LTR ---
  t(key) {
    const dict = TRANSLATIONS[this.currentLanguage] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  applyLanguage(lang, userInitiated = false) {
    this.currentLanguage = lang;
    localStorage.setItem("note_lang", lang);
    if (userInitiated) this.markSettingsDirty();

    const isRtl = lang === "ar";
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
    document.body.setAttribute("data-lang", lang);
    document.title = this.t("appTitle");

    // Active state in dropdown
    document.querySelectorAll(".dropdown-item[data-lang]").forEach(item => {
      item.classList.toggle("active", item.dataset.lang === lang);
    });

    // Update current lang label
    if (this.currentLangLabel) {
      this.currentLangLabel.textContent = lang === "ar" ? "العربية" : "English";
    }

    // Translate DOM elements with data-i18n
    document.querySelectorAll("[data-i18n]").forEach(elem => {
      const key = elem.getAttribute("data-i18n");
      elem.textContent = this.t(key);
    });

    // Translate Placeholders with data-i18n-placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach(elem => {
      const key = elem.getAttribute("data-i18n-placeholder");
      const translated = this.t(key);
      if ("placeholder" in elem) {
        elem.placeholder = translated;
      } else {
        elem.setAttribute("data-placeholder", translated);
      }
    });

    this.updateAuthUI();
    this.render();
    this.updateSyncUI();
  }

  // --- Render System ---
  render() {
    this.renderCounts();
    this.renderCategoriesNav();
    this.renderRecentNotes();
    this.renderNotes();
    this.renderSearchResults();
  }

  renderCounts() {
    const total = this.notes.length;
    const starred = this.notes.filter(n => n.starred).length;
    const pinned = this.notes.filter(n => Boolean(n.pinned)).length;
    const locked = this.notes.filter(n => Boolean(n.password)).length;
    this.countAll.textContent = total;
    this.countStarred.textContent = starred;
    if (this.countPinned) this.countPinned.textContent = pinned;
    const countRem = document.getElementById("countReminders");
    if (countRem) countRem.textContent = String(this.notes.filter(n => Boolean(n.reminderAt)).length);
    if (this.countLocked) {
      this.countLocked.textContent = locked;
    }
    const showSignIn = total === 0 && !this.currentUser?.firebaseUid;
    this.storageStatsText.textContent = total
      ? `${total} ${this.t("storedCount")}`
      : this.t(showSignIn ? "signIn" : "noNotesYet");
    this.storageStatsPill?.classList.toggle("stats-pill-signin", showSignIn);
    if (this.storageStatsIcon) {
      this.storageStatsIcon.hidden = false;
      this.storageStatsIcon.className = showSignIn ? "fa-regular fa-user" : "fa-solid fa-database";
    }
    this.storageStatsText.classList.toggle("storage-stats-action", showSignIn);
    this.storageStatsText.setAttribute("role", showSignIn ? "button" : "status");
    this.storageStatsText.tabIndex = showSignIn ? 0 : -1;
  }

  updateHeaderSyncBadge() {}

  closeRailPopover() {
    if (!this.railPopover) return;
    this.railPopover.hidden = true;
    this.railPopover.dataset.mode = "";
    this.railCategoriesBtn?.setAttribute("aria-expanded", "false");
    this.railRecentBtn?.setAttribute("aria-expanded", "false");
    this.railPinnedBtn?.setAttribute("aria-expanded", "false");
    this.navPinnedBtn?.setAttribute("aria-expanded", "false");
  }

  openRailPopover(mode, triggerEl) {
    if (!this.railPopover) return;
    const isSameOpen = !this.railPopover.hidden && this.railPopover.dataset.mode === mode;
    if (isSameOpen) {
      this.closeRailPopover();
      return;
    }

    this.railPopover.innerHTML = "";
    this.railPopover.dataset.mode = mode;

    const title = document.createElement("div");
    title.className = "rail-popover-title";
    title.textContent = this.t(mode === "categories" ? "categories" : mode === "pinned" ? "pinnedNotes" : "recent");

    const list = document.createElement("div");
    list.className = "rail-popover-list";

    if (mode === "pinned") {
      const pinnedNotes = [...this.notes]
        .filter(n => n.pinned)
        .sort((a, b) => this.timestampMillis(b.updatedAt || b.createdAt) - this.timestampMillis(a.updatedAt || a.createdAt));
      if (!pinnedNotes.length) {
        const empty = document.createElement("div");
        empty.className = "rail-popover-empty";
        empty.textContent = this.currentLanguage === "ar" ? "لا توجد ملاحظات مثبتة" : "No pinned notes";
        list.appendChild(empty);
      } else {
        pinnedNotes.forEach(note => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "rail-popover-item";
          const txt = note.password && !note._unlocked
            ? this.t("lockedNoteHiddenTitle")
            : ((note.title && note.title !== "Untitled" ? note.title : note.content) || this.t("noteTitlePlaceholder")).trim().slice(0, 44);
          btn.innerHTML = `<svg class="codev-ui-svg" style="color:var(--primary);width:16px;height:16px;flex:0 0 16px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg><span class="rail-popover-label">${this.escapeHtml(txt)}</span>`;
          btn.addEventListener("click", () => {
            this.closeRailPopover();
            this.scrollToAndHighlightNote(note.id);
          });
          list.appendChild(btn);
        });
      }
    } else if (mode === "categories") {
      if (this.categories.length === 0) {
        const empty = document.createElement("div");
        empty.className = "rail-popover-empty";
        empty.textContent = this.t("noCategories") || "No categories";
        list.appendChild(empty);
      } else {
        this.categories.forEach(cat => {
          const count = this.notes.filter(n => n.category === cat).length;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `rail-popover-item${this.currentFilter === cat ? " active" : ""}`;
          btn.innerHTML = `<i class="${this.chatMode ? "fa-regular fa-comment" : "fa-regular fa-folder"}" aria-hidden="true"></i><span class="rail-popover-label">${this.escapeHtml(cat)}</span><span class="rail-popover-count">${count}</span>`;
          btn.addEventListener("click", () => {
            this.setFilter(cat);
            this.closeRailPopover();
          });
          list.appendChild(btn);
        });
      }
    } else {
      const recentOrder = this.getRecentNotesOrder();
      const recentNotes = [...this.notes]
        .sort((a, b) => this.timestampMillis(b.updatedAt || b.createdAt) - this.timestampMillis(a.updatedAt || a.createdAt))
        .slice(0, 8)
        .sort((a, b) => {
          const ia = recentOrder.indexOf(a.id);
          const ib = recentOrder.indexOf(b.id);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return 1;
          if (ib !== -1) return -1;
          return this.timestampMillis(b.updatedAt || b.createdAt) - this.timestampMillis(a.updatedAt || a.createdAt);
        });

      if (recentNotes.length === 0) {
        const empty = document.createElement("div");
        empty.className = "rail-popover-empty";
        empty.textContent = this.t("recentEmpty");
        list.appendChild(empty);
      } else {
        recentNotes.forEach(note => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "rail-popover-item";
          const label = document.createElement("span");
          label.className = "rail-popover-label";
          label.textContent = note.password && !note._unlocked
            ? this.t("lockedNoteHiddenTitle")
            : (note.title || this.t("noteTitlePlaceholder"));
          btn.appendChild(label);
          btn.addEventListener("click", () => {
            this.closeRailPopover();
            if (note.password && !note._unlocked) this.openUnlockModal(note.id);
            else this.openEditor(note.id, true, { fullPage: true });
          });
          list.appendChild(btn);
        });
      }
    }

    this.railPopover.append(title, list);
    this.railPopover.hidden = false;

    this.railCategoriesBtn?.setAttribute("aria-expanded", String(mode === "categories"));
    this.railRecentBtn?.setAttribute("aria-expanded", String(mode === "recents"));
    this.railPinnedBtn?.setAttribute("aria-expanded", String(mode === "pinned"));
    this.navPinnedBtn?.setAttribute("aria-expanded", String(mode === "pinned"));

    const rect = triggerEl?.getBoundingClientRect();
    if (rect) {
      const maxTop = Math.max(12, window.innerHeight - this.railPopover.offsetHeight - 12);
      const top = Math.min(Math.max(12, rect.top - 8), maxTop);
      this.railPopover.style.top = `${top}px`;
    }
  }

  insertBlockAtCursor(editorEl, type) {
    if (!editorEl) return;
    editorEl.focus();
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || !editorEl.contains(sel.getRangeAt(0).commonAncestorContainer)) {
      const range = document.createRange();
      range.selectNodeContents(editorEl);
      range.collapse(false);
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    const existing = this.getEditorText(editorEl);
    const prefix = existing && !existing.endsWith("\n") ? "\n" : "";
    let snippet = "";
    if (type === "table") {
      snippet = `${prefix}| Column 1 | Column 2 |\n| --- | --- |\n| Item 1 | Value 1 |\n`;
    } else if (type === "ul") {
      snippet = `${prefix}- `;
    } else if (type === "ol") {
      snippet = `${prefix}1. `;
    } else if (type === "quote") {
      snippet = `${prefix}> `;
    } else if (type === "codeblock") {
      snippet = `${prefix}\`\`\`\n\n\`\`\`\n`;
    }
    if (!snippet) return;
    document.execCommand("insertText", false, snippet);
    editorEl.dispatchEvent(new Event("input", { bubbles: true }));
  }

  getRecentNotesOrder() {
    try {
      const saved = JSON.parse(localStorage.getItem("note_recent_order") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  saveRecentNotesOrder(ids) {
    localStorage.setItem("note_recent_order", JSON.stringify(ids));
    this.markSettingsDirty();
  }

  bindDragReorder(container, selector, onReorder) {
    if (!container || container.dataset.dragReorderBound === "true") return;
    container.dataset.dragReorderBound = "true";
    let dragFromIndex = -1;

    const clearMarkers = () => {
      container.querySelectorAll(selector).forEach(el => {
        el.classList.remove("drag-over-top", "drag-over-bottom", "is-dragging");
      });
    };

    container.addEventListener("dragstart", (e) => {
      const item = e.target.closest(selector);
      if (!item || e.target.closest(".cat-menu-toggle, .cat-actions-menu")) {
        e.preventDefault();
        return;
      }
      dragFromIndex = Number(item.dataset.reorderIndex);
      item.classList.add("is-dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(dragFromIndex));
      }
    });

    container.addEventListener("dragover", (e) => {
      if (dragFromIndex < 0) return;
      const target = e.target.closest(selector);
      if (!target) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
      const rect = target.getBoundingClientRect();
      const placeAfter = e.clientY > rect.top + rect.height / 2;
      container.querySelectorAll(selector).forEach(el => {
        el.classList.remove("drag-over-top", "drag-over-bottom");
      });
      if (Number(target.dataset.reorderIndex) !== dragFromIndex) {
        target.classList.add(placeAfter ? "drag-over-bottom" : "drag-over-top");
      }
    });

    container.addEventListener("dragleave", (e) => {
      const target = e.target.closest(selector);
      if (target && !target.contains(e.relatedTarget)) {
        target.classList.remove("drag-over-top", "drag-over-bottom");
      }
    });

    container.addEventListener("drop", (e) => {
      if (dragFromIndex < 0) return;
      const target = e.target.closest(selector);
      e.preventDefault();
      if (!target) {
        clearMarkers();
        dragFromIndex = -1;
        return;
      }
      const rect = target.getBoundingClientRect();
      const placeAfter = e.clientY > rect.top + rect.height / 2;
      let toIndex = Number(target.dataset.reorderIndex);
      if (dragFromIndex < toIndex && !placeAfter) toIndex -= 1;
      if (dragFromIndex > toIndex && placeAfter) toIndex += 1;
      const fromIndex = dragFromIndex;
      clearMarkers();
      dragFromIndex = -1;
      if (fromIndex !== toIndex && toIndex >= 0) {
        onReorder(fromIndex, toIndex);
      }
    });

    container.addEventListener("dragend", () => {
      clearMarkers();
      dragFromIndex = -1;
    });
  }

  renderRecentNotes() {
    if (!this.recentNotesNav) return;
    this.recentNotesNav.innerHTML = "";

    this.bindDragReorder(this.recentNotesNav, ".recent-note-item", (fromIndex, toIndex) => {
      const ids = Array.from(this.recentNotesNav.querySelectorAll(".recent-note-item")).map(el => el.dataset.noteId);
      const [moved] = ids.splice(fromIndex, 1);
      if (!moved) return;
      ids.splice(toIndex, 0, moved);
      this.saveRecentNotesOrder(ids);
      this.renderRecentNotes();
    });
    const recentOrder = this.getRecentNotesOrder();
    const recentNotes = [...this.notes]
      .sort((a, b) => this.timestampMillis(b.updatedAt || b.createdAt) - this.timestampMillis(a.updatedAt || a.createdAt))
      .slice(0, 5)
      .sort((a, b) => {
        const ia = recentOrder.indexOf(a.id);
        const ib = recentOrder.indexOf(b.id);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return 1;
        if (ib !== -1) return -1;
        return this.timestampMillis(b.updatedAt || b.createdAt) - this.timestampMillis(a.updatedAt || a.createdAt);
      });



    if (recentNotes.length === 0) {
      const empty = document.createElement("div");
      empty.className = "recent-notes-empty";
      empty.textContent = this.t("recentEmpty");
      this.recentNotesNav.appendChild(empty);
      return;
    }

    recentNotes.forEach((note, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "recent-note-item";
      button.draggable = true;
      button.dataset.noteId = note.id;
      button.dataset.reorderIndex = String(index);

      button.title = note.password && !note._unlocked
        ? this.t("lockedNoteHiddenTitle")
        : (note.title || this.t("noteTitlePlaceholder"));

      const title = document.createElement("span");
      title.textContent = note.password && !note._unlocked
        ? this.t("lockedNoteHiddenTitle")
        : (note.title || this.t("noteTitlePlaceholder"));
      button.append(title);
      button.addEventListener("click", () => {
        if (note.password && !note._unlocked) this.openUnlockModal(note.id);
        else this.openEditor(note.id, true, { fullPage: true });
        if (window.innerWidth <= 730) this.toggleSidebar(false);
      });
      this.recentNotesNav.appendChild(button);
    });
  }

  renderSearchResults() {
    if (!this.searchResults || !this.searchResultsTitle) return;
    const query = this.searchQuery;
    this.searchResultsTitle.textContent = query ? this.t("searchResults") : this.t("searchRecent");

    const candidates = [...this.notes]

      .filter(note => {
        if (!query) return true;
        if (note.password && !note._unlocked) return false;
        return (note.title || "").toLowerCase().includes(query)
          || (note.content || "").toLowerCase().includes(query);
      })
      .slice(0, 8);

    this.searchResults.innerHTML = "";
    if (candidates.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-results-empty";
      empty.textContent = this.t("searchNoResults");
      this.searchResults.appendChild(empty);
      return;
    }

    candidates.forEach(note => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "search-result-item";
      button.setAttribute("role", "option");

      let icon;
      if (note.password && !note._unlocked) {
        icon = document.createElement("i");
        icon.className = "fa-solid fa-lock";
        icon.setAttribute("aria-hidden", "true");
      } else {
        const ns = document.createElement("span");
        ns.innerHTML = '<svg class="codev-ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
        icon = ns.firstElementChild;
      }

      const mainWrap = document.createElement("span");
      mainWrap.className = "search-result-main";
      const title = document.createElement("span");
      title.className = "search-result-title";
      const fallbackTitle = (note.content || "").split("\n")[0].trim().slice(0, 50);
      title.textContent = note.password && !note._unlocked
        ? this.t("lockedNoteHiddenTitle")
        : (note.title || fallbackTitle || this.t("noteTitlePlaceholder"));
      mainWrap.appendChild(title);

      if (query && !(note.password && !note._unlocked) && note.content) {
        const lines = note.content.split("\n").map(l => l.trim()).filter(Boolean);
        const matchLine = lines.find(l => l.toLowerCase().includes(query)) || lines[0];
        if (matchLine) {
          const snip = document.createElement("span");
          snip.className = "search-result-snippet";
          snip.textContent = matchLine.slice(0, 90);
          mainWrap.appendChild(snip);
        }
      }

      const dateSpan = document.createElement("span");
      dateSpan.className = "search-result-date";
      const dt = new Date(note.updatedAt || note.createdAt || Date.now());
      dateSpan.textContent = Number.isNaN(dt.getTime())
        ? ""
        : dt.toLocaleDateString(this.currentLanguage === "ar" ? "ar-EG" : "en-US", { month: "short", day: "numeric" });

      button.append(icon, mainWrap, dateSpan);
      button.addEventListener("click", () => {
        this.closeSearch(false);
        if (note.password && !note._unlocked) this.openUnlockModal(note.id);
        else this.openEditor(note.id);
      });
      this.searchResults.appendChild(button);
    });
  }

  getBasePath() {
    if (typeof window === "undefined") return "";
    if (window.location.hostname.endsWith("github.io")) {
      const parts = window.location.pathname.split("/").filter(Boolean);
      return parts.length > 0 ? `/${parts[0]}` : "/note";
    }
    return "";
  }

  applyInitialRoute() {
    try {
      const spaRedirect = sessionStorage.getItem("codev_spa_redirect");
      if (spaRedirect) {
        sessionStorage.removeItem("codev_spa_redirect");
        history.replaceState(null, "", spaRedirect);
      }
    } catch {}
    const base = this.getBasePath();
    let relPath = window.location.pathname || "/";
    if (base && relPath.toLowerCase().startsWith(base.toLowerCase())) {
      relPath = relPath.slice(base.length) || "/";
    }
    const cleanRel = relPath.replace(/\/+$/, "") || "/";
    const hash = window.location.hash || "";

    if (cleanRel.toLowerCase() === "/library" || hash === "#/library" || hash === "#library") {
      this.currentFilter = "library";
      return;
    }
    if (hash.startsWith("#playlist=") || cleanRel.startsWith("/playlist/")) {
      const pid = decodeURIComponent(hash.startsWith("#playlist=") ? hash.slice(10) : cleanRel.slice(10));
      this.currentFilter = "library";
      this.mediaFilter = "playlists";
      this.activePlaylistId = pid || null;
      return;
    }
    if (cleanRel.startsWith("/f/")) {
      const cat = decodeURIComponent(cleanRel.slice(3));
      if (["all", "starred", "pinned", "locked"].includes(cat) || this.categories.includes(cat)) {
        this.currentFilter = cat;
      }
      return;
    }
    if (cleanRel.startsWith("/n/") || cleanRel.startsWith("/c/")) {
      this._pendingRouteNoteId = decodeURIComponent(cleanRel.slice(3));
      return;
    }
    const cleanSlug = cleanRel.replace(/^\/+/, "");
    if (cleanSlug && !cleanSlug.includes("/") && !["index.html", "404.html", "library"].includes(cleanSlug.toLowerCase())) {
      this._pendingRouteNoteId = decodeURIComponent(cleanSlug);
      return;
    }
    if (hash.startsWith("#cat=")) {
      const cat = decodeURIComponent(hash.slice(5));
      if (["all", "starred", "pinned", "locked"].includes(cat) || this.categories.includes(cat)) {
        this.currentFilter = cat;
      }
    } else if (hash === "#all") {
      this.currentFilter = "all";
    }
  }

  handlePopState(event) {
    const targetFilter = event?.state?.filter;
    if (event?.state?.noteId) {
      this.openEditor(event.state.noteId, false);
      return;
    }
    if (this.editorModal?.classList.contains("active")) {
      this.closeEditor(false);
    }
    if (targetFilter) {
      this.setFilter(targetFilter, false);
    } else {
      this.applyInitialRoute();
      this.syncSavedFilterUI();
      this.renderCategoriesNav();
      this.renderNotes();
      if (this._pendingRouteNoteId) {
        const nid = this._pendingRouteNoteId;
        this._pendingRouteNoteId = null;
        this.openEditor(nid, false);
      }
    }
  }

  pushRouteForFilter(filter) {
    try {
      const base = this.getBasePath();
      const nextUrl = filter === "library"
        ? `${base}/library`
        : filter === "all"
          ? `${base}/`
          : `${base}/f/${encodeURIComponent(filter)}`;
      if (window.location.pathname !== nextUrl || window.location.hash) {
        history.pushState({ filter }, "", nextUrl);
      }
    } catch {}
  }

  pushRouteForNote(noteId) {
    try {
      const base = this.getBasePath();
      const nextUrl = `${base}/${encodeURIComponent(noteId)}`;
      if (window.location.pathname !== nextUrl || window.location.hash) {
        history.pushState({ filter: this.currentFilter, noteId }, "", nextUrl);
      }
    } catch {}
  }

  setFilter(filter, pushRoute = true) {
    if (this.editorModal?.classList.contains("active")) this.closeEditor(false);
    this.currentFilter = filter;
    this.chatCategoryOverride = null;
    this._forceChatScroll = true;
    this.syncSavedFilterUI();
    this.renderCategoriesNav();
    if (pushRoute) this.pushRouteForFilter(filter);
    this.renderNotes();
  }

  openLibrary(pushRoute = true) {
    if (this.editorModal?.classList.contains("active")) this.closeEditor(false);
    this.currentFilter = "library";
    this.navItems.forEach(button => button.classList.remove("active"));
    this.libraryBtn.classList.add("active");
    this.libraryBtn.setAttribute("aria-pressed", "true");
    this.railLibraryBtn?.classList.add("active");
    this.railAllNotesBtn?.classList.remove("active");
    this.railCategoriesBtn?.classList.remove("active");
    if (window.innerWidth > 730) this.toggleSidebar(false);
    if (pushRoute) this.pushRouteForFilter("library");
    this.renderNotes();
  }

  // --- Folder Management with Custom Modal (No window.prompt) ---
  openFolderModal(editName = null) {
    this.folderEditingOriginalName = editName;
    const isEdit = Boolean(editName);

    this.folderModalTitle.textContent = isEdit ? this.t("editCategoryPrompt") : this.t("addCategoryPrompt");
    this.folderInputLabel.textContent = this.t("folderNameLabel");
    this.folderNameInput.placeholder = this.t("folderPlaceholder");
    this.folderModalSaveText.textContent = this.t("save");
    this.folderNameInput.value = isEdit ? editName : "";

    this.folderModal.classList.add("active");
    setTimeout(() => {
      this.folderNameInput.focus();
      this.folderNameInput.select();
    }, 120);
  }

  closeFolderModal() {
    this.folderModal.classList.remove("active");
    this.folderEditingOriginalName = null;
    this.folderNameInput.value = "";
  }

  handleFolderSubmit() {
    const rawVal = this.folderNameInput.value.trim();
    if (!rawVal) {
      this.showToast(this.t("categoryNameEmpty"));
      return;
    }

    const isEdit = Boolean(this.folderEditingOriginalName);

    if (isEdit) {
      const oldName = this.folderEditingOriginalName;
      if (rawVal === oldName) {
        this.closeFolderModal();
        return;
      }

      if (this.categories.some(c => c.toLowerCase() === rawVal.toLowerCase() && c.toLowerCase() !== oldName.toLowerCase())) {
        this.showToast(this.t("categoryExists"));
        return;
      }

      const index = this.categories.indexOf(oldName);
      if (index !== -1) {
        this.categories[index] = rawVal;
        // Update notes
        this.notes.forEach(n => {
          if (n.category === oldName) n.category = rawVal;
        });
        if (this.currentFilter === oldName) {
          this.currentFilter = rawVal;
        }
        this.saveCategories();
        this.saveNotes();
    this.render();
        this.updateModalCategories();
        this.closeFolderModal();
        this.showToast(`Folder renamed to "${rawVal}"`);
      }
    } else {
      // Create new folder
      if (this.categories.some(c => c.toLowerCase() === rawVal.toLowerCase())) {
        this.showToast(this.t("categoryExists"));
        return;
      }

      this.categories.push(rawVal);
      this.saveCategories();
      this.renderCategoriesNav();
      this.updateModalCategories();
      this.closeFolderModal();
      this.showToast(`Folder "${rawVal}" added!`);
    }
  }

  promptAddCategory() {
    this.openFolderModal(null);
  }

  renameCategory(oldName) {
    this.openFolderModal(oldName);
  }

  deleteCategory(catName) {
    const index = this.categories.indexOf(catName);
    if (index === -1) return;

    // Track notes that were originally in this category to restore them accurately if undone
    const affectedNotes = this.notes
      .filter(n => n.category === catName)
      .map(n => n.id);

    this.lastDeletedCategory = {
      name: catName,
      index: index,
      affectedNotes: affectedNotes
    };
    this.lastDeletedNote = null; // Clear note undo to avoid conflict

    this.categories = this.categories.filter(c => c !== catName);
    // Re-assign notes to "General" or first category
    const fallbackCategory = this.categories[0] || "General";
    this.notes.forEach(n => {
      if (n.category === catName) n.category = fallbackCategory;
    });

    if (this.currentFilter === catName) {
      this.currentFilter = "all";
      this.chatCategoryOverride = null;
      document.querySelectorAll(".sidebar-nav .nav-item").forEach(b => b.classList.remove("active"));
      document.querySelector('.sidebar-nav .nav-item[data-filter="all"]')?.classList.add("active");
    }

    this.saveCategories();
    this.saveNotes();
    this.render();
    this.updateModalCategories();
    this.showToast(`Folder "${catName}" deleted`, true);
  }

  updateModalCategories() {
    this.noteCategorySelect.innerHTML = "";
    this.categories.forEach(cat => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      this.noteCategorySelect.appendChild(opt);
    });
    this.renderCategoryPicker();
  }

  renderCategoryPicker() {
    if (!this.categoryPickerMenu || !this.noteCategorySelect) return;
    const selected = this.noteCategorySelect.value || this.categories[0] || "General";
    this.categoryPickerValue.textContent = selected;
    this.categoryPickerTrigger.setAttribute("aria-label", `${this.t("category")}: ${selected}`);
    this.categoryPickerMenu.innerHTML = this.categories.map(category => {
      const isSelected = category === selected;
      return `<button type="button" class="category-picker-option${isSelected ? " selected" : ""}" role="option" aria-selected="${isSelected}" data-category-option="${this.escapeHtml(category)}">
        <span class="category-picker-option-icon"><i class="fa-solid fa-folder" aria-hidden="true"></i></span>
        <span class="category-picker-option-label">${this.escapeHtml(category)}</span>
        ${isSelected ? '<i class="fa-solid fa-check category-picker-check" aria-hidden="true"></i>' : ""}
      </button>`;
    }).join("");
  }

  updateCategoryPickerHeight() {
    if (!this.categoryPickerMenu || !this.categoryPickerTrigger) return;
    const triggerRect = this.categoryPickerTrigger.getBoundingClientRect();
    const footer = this.editorModal?.querySelector(".editor-modal-footer");
    const bottomLimit = footer
      ? footer.getBoundingClientRect().top - 14
      : window.innerHeight - 24;
    const available = Math.floor(bottomLimit - triggerRect.bottom - 10);
    const clamped = Math.max(135, Math.min(available, 360));
    this.categoryPickerMenu.style.maxHeight = `${clamped}px`;
  }

  closeCategoryPicker() {
    if (!this.categoryPicker) return;
    this.categoryPicker.classList.remove("open");
    this.categoryPickerMenu.hidden = true;
    this.categoryPickerTrigger.setAttribute("aria-expanded", "false");
  }

  renderCategoriesNav() {
    this.categoriesNav.innerHTML = "";
    this.bindDragReorder(this.categoriesNav, ".category-nav-item", (fromIndex, toIndex) => {
      const [moved] = this.categories.splice(fromIndex, 1);
      if (!moved) return;
      this.categories.splice(toIndex, 0, moved);
      this.saveCategories();
      this.renderCategoriesNav();
      this.renderCategoryPicker();
    });

    if (this.categories.length <= 5) this.categoriesExpanded = false;
    const visibleCategories = this.categoriesExpanded
      ? this.categories
      : this.categories.slice(0, 5);

    visibleCategories.forEach((cat, index) => {
      const count = this.notes.filter(n => n.category === cat).length;
      const btn = document.createElement("div");
      btn.className = `nav-item category-nav-item ${this.currentFilter === cat ? "active" : ""}`;
      btn.dataset.category = cat;
      btn.draggable = true;
      btn.dataset.reorderIndex = String(index);


      btn.innerHTML = `
        <div class="category-nav-left" title="${this.escapeHtml(cat)}">
          <svg class="codev-ui-svg category-folder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span>${this.escapeHtml(cat)}</span>
        </div>
        <div class="category-nav-right">
          <div class="category-nav-tools">
            <span class="counter category-count">${count}</span>
            <button type="button" class="cat-menu-toggle" title="${this.t("categoryOptions")}" aria-label="${this.t("categoryOptions")}" aria-expanded="false">
              <i class="fa-solid fa-ellipsis-vertical" aria-hidden="true"></i>
            </button>
          </div>
          <div class="cat-actions-menu" hidden>
            <button type="button" class="cat-action-btn edit-cat">
              <i class="fa-solid fa-pen" aria-hidden="true"></i><span>${this.t("renameCategory")}</span>
            </button>
            <button type="button" class="cat-action-btn delete-cat">
              <i class="fa-solid fa-trash-can" aria-hidden="true"></i><span>${this.t("deleteCategory")}</span>
            </button>
          </div>
        </div>
      `;

      // Select category filter (clicking anywhere on the category row)
      btn.addEventListener("click", (e) => {
        if (e.target.closest(".cat-menu-toggle, .cat-actions-menu")) return;
        this.setFilter(cat);
        if (window.innerWidth <= 730) this.toggleSidebar(false);
      });

      btn.querySelector(".cat-menu-toggle").addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = btn.classList.toggle("category-menu-open");
        btn.querySelector(".cat-menu-toggle").setAttribute("aria-expanded", String(isOpen));
        btn.querySelector(".cat-actions-menu").hidden = !isOpen;
      });

      btn.querySelector(".edit-cat").addEventListener("click", (e) => {
        e.stopPropagation();
        btn.querySelector(".cat-actions-menu").hidden = true;
        this.renameCategory(cat);
      });

      btn.querySelector(".delete-cat").addEventListener("click", (e) => {
        e.stopPropagation();
        btn.querySelector(".cat-actions-menu").hidden = true;
        this.deleteCategory(cat);
      });

      this.categoriesNav.appendChild(btn);
    });

    if (this.categories.length > 5) {
      const remaining = this.categories.length - 5;
      const showMoreButton = document.createElement("button");
      showMoreButton.type = "button";
      showMoreButton.className = "category-show-more";
      showMoreButton.setAttribute("aria-expanded", String(this.categoriesExpanded));
      showMoreButton.textContent = this.categoriesExpanded
        ? this.t("showLess")
        : (this.currentLanguage === "ar" ? `عرض ${remaining} المزيد` : `Show ${remaining} more`);
      showMoreButton.addEventListener("click", () => {
        this.categoriesExpanded = !this.categoriesExpanded;
        this.renderCategoriesNav();
      });
      this.categoriesNav.appendChild(showMoreButton);
    }
  }

  renderChatAttachmentsPreview() {
    this.updateChatSendButtonState();
    if (!this.chatAttachmentsPreview) return;
    this.chatAttachmentsPreview.innerHTML = "";
    this.chatAttachmentsPreview.hidden = this.chatPendingAttachments.length === 0;
    this.bindHorizontalWheel(this.chatAttachmentsPreview);
    this.chatPendingAttachments.forEach((att, idx) => {
      if (att.type === "image" && att.dataUrl) {
        const tile = document.createElement("div");
        tile.className = "att-thumb-tile";
        tile.innerHTML = `<img src="${att.dataUrl}" alt="${this.escapeHtml(att.name || "image")}" /><button type="button" class="att-thumb-copy" title="${this.t("copyImg") || "Copy"}" aria-label="Copy"><i class="fa-regular fa-copy"></i></button><button type="button" class="att-thumb-edit" title="Edit" aria-label="Edit"><i class="fa-solid fa-pen"></i></button><button type="button" class="att-thumb-remove" aria-label="Remove"><i class="fa-solid fa-xmark"></i></button>`;
        tile.querySelector(".att-thumb-copy").addEventListener("click", (e) => {
          e.stopPropagation();
          this.copyImageToClipboard(att.dataUrl || `media:${att.id}`);
        });
        tile.querySelector(".att-thumb-edit").addEventListener("click", (e) => {
          e.stopPropagation();
          this.openImageEditor(att, "chat");
        });
        tile.querySelector(".att-thumb-remove").addEventListener("click", (e) => {
          e.stopPropagation();
          this.chatPendingAttachments.splice(idx, 1);
          this.renderChatAttachmentsPreview();
        });
        tile.addEventListener("click", () => this.openAttachmentLightbox(att, { attachments: this.chatPendingAttachments }));
        this.chatAttachmentsPreview.appendChild(tile);
        return;
      }
      const chip = document.createElement("span");
      chip.className = "chat-att-chip";
      const label = document.createElement("span");
      label.textContent = att.name || att.type;
      const rm = document.createElement("button");
      rm.type = "button";
      rm.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      rm.addEventListener("click", () => {
        this.chatPendingAttachments.splice(idx, 1);
        this.renderChatAttachmentsPreview();
      });
      chip.append(label, rm);
      this.chatAttachmentsPreview.appendChild(chip);
    });
  }

  updateChatSendButtonState() {
    if (!this.chatSendBtn) return;
    const hasContent = Boolean(
      this.getEditorText(this.chatInput).trim()
      || this.chatTitleInput?.value.trim()
      || this.chatPendingAttachments.length
    );
    this.chatSendBtn.classList.toggle("has-content", hasContent);
  }

  compressImageDataUrl(dataUrl, maxDim = 1280, quality = 0.78) {
    return new Promise((resolve) => {
      if (!dataUrl || typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/") || dataUrl.length <= 95000) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          const scale = maxDim / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d")?.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }

  makeTinyThumbDataUrl(dataUrl, maxDim = 180) {
    return new Promise((resolve) => {
      if (!dataUrl || typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) {
        resolve("");
        return;
      }
      if (dataUrl.length <= 16000) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        let w = img.width || 180, h = img.height || 180;
        const scale = Math.min(1, maxDim / Math.max(w, h));
        w = Math.max(1, Math.round(w * scale));
        h = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d")?.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.65));
      };
      img.onerror = () => resolve("");
      img.src = dataUrl;
    });
  }

  handleChatMediaInput(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = async () => {
        const type = file.type.startsWith("image/") ? "image"
          : file.type.startsWith("video/") ? "video"
          : file.type.startsWith("audio/") ? "audio" : "file";
        const dataUrl = type === "image" ? await this.compressImageDataUrl(reader.result) : reader.result;
        this.chatPendingAttachments.push({
          id: "att_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
          type,
          name: file.name,
          mimeType: file.type,
          size: file.size,
          dataUrl
        });
        this.renderChatAttachmentsPreview();
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  renderChatCategoryMenu() {
    if (!this.chatCategoryMenu) return;
    this.chatCategoryMenu.innerHTML = "";
    const activeCat = this.chatCategoryOverride
      || (this.categories.includes(this.currentFilter) ? this.currentFilter : (this.categories[0] || "Personal"));
    this.categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chat-attach-item${cat === activeCat ? " active" : ""}`;
      btn.innerHTML = `<i class="fa-regular fa-folder"></i><span>${this.escapeHtml(cat)}</span>`;
      btn.addEventListener("click", () => {
        this.chatCategoryOverride = cat;
        this.chatCategoryMenu.hidden = true;
        if (this.chatTargetBadge) {
          this.chatTargetBadge.title = `${this.t("category")}: ${cat}`;
          this.chatTargetBadge.setAttribute("aria-label", `${this.t("category")}: ${cat}`);
        }
      });
      this.chatCategoryMenu.appendChild(btn);
    });
  }

  finishChatVoiceRecording(mode = "attach") {
    this.chatVoiceFinishMode = mode;
    if (this.chatVoiceAnimFrame) {
      cancelAnimationFrame(this.chatVoiceAnimFrame);
      this.chatVoiceAnimFrame = null;
    }
    if (this.chatVoiceAudioCtx) {
      this.chatVoiceAudioCtx.close().catch(() => {});
      this.chatVoiceAudioCtx = null;
    }
    if (this.chatMediaRecorder && this.chatMediaRecorder.state === "recording") {
      this.chatMediaRecorder.stop();
    } else {
      if (this.chatRecordingBar) this.chatRecordingBar.hidden = true;
      if (this.chatComposerRow) this.chatComposerRow.hidden = false;
    }
  }

  async toggleChatVoiceRecording() {
    if (this.chatMediaRecorder && this.chatMediaRecorder.state === "recording") {
      this.finishChatVoiceRecording("attach");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chatAudioChunks = [];
      this.chatVoiceFinishMode = "attach";
      const recorder = new MediaRecorder(stream);
      this.chatMediaRecorder = recorder;

      if (this.chatComposerRow) this.chatComposerRow.hidden = true;
      if (this.chatRecordingBar) this.chatRecordingBar.hidden = false;

      if (this.chatVoiceWave) {
        this.chatVoiceWave.innerHTML = "";
        const barCount = Math.max(40, Math.floor((this.chatVoiceWave.clientWidth || 640) / 5.5));
        const bars = [];
        for (let i = 0; i < barCount; i++) {
          const bar = document.createElement("span");
          bar.className = "chat-rec-bar";
          bar.style.height = "3px";
          this.chatVoiceWave.appendChild(bar);
          bars.push(bar);
        }
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const ctx = new AudioCtx();
          this.chatVoiceAudioCtx = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          const data = new Uint8Array(analyser.frequencyBinCount);
          const levels = new Array(barCount).fill(3);
          let tick = 0;
          const renderWave = () => {
            if (!this.chatMediaRecorder || this.chatMediaRecorder.state !== "recording") return;
            tick++;
            if (tick % 3 === 0) {
              analyser.getByteFrequencyData(data);
              const avg = data.reduce((a, b) => a + b, 0) / (data.length || 1);
              const h = Math.max(3, Math.min(26, Math.round((avg / 140) * 26)));
              levels.shift();
              levels.push(h);
              bars.forEach((b, idx) => {
                b.style.height = `${levels[idx]}px`;
              });
            }
            this.chatVoiceAnimFrame = requestAnimationFrame(renderWave);
          };
          this.chatVoiceAnimFrame = requestAnimationFrame(renderWave);
        } catch {}
      }

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) this.chatAudioChunks.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        if (this.chatVoiceAnimFrame) {
          cancelAnimationFrame(this.chatVoiceAnimFrame);
          this.chatVoiceAnimFrame = null;
        }
        if (this.chatVoiceAudioCtx) {
          this.chatVoiceAudioCtx.close().catch(() => {});
          this.chatVoiceAudioCtx = null;
        }
        if (this.chatRecordingBar) this.chatRecordingBar.hidden = true;
        if (this.chatComposerRow) this.chatComposerRow.hidden = false;

        if (this.chatVoiceFinishMode === "cancel") {
          this.chatAudioChunks = [];
          return;
        }
        const blob = new Blob(this.chatAudioChunks, { type: recorder.mimeType || "audio/webm" });
        const mode = this.chatVoiceFinishMode;
        const reader = new FileReader();
        reader.onload = () => {
          this.chatPendingAttachments.push({
            id: "att_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
            type: "audio",
            name: "Voice note.webm",
            mimeType: blob.type,
            size: blob.size,
            dataUrl: reader.result
          });
          if (mode === "send") {
            this.sendChatMessage();
          } else {
            this.renderChatAttachmentsPreview();
          }
        };
        reader.readAsDataURL(blob);
      };
      recorder.start();
    } catch {
      if (this.chatRecordingBar) this.chatRecordingBar.hidden = true;
      if (this.chatComposerRow) this.chatComposerRow.hidden = false;
      this.showToast(this.t("micDenied") || "Microphone access denied");
    }
  }

  createChatBubble(note) {
    const wrap = document.createElement("div");
    wrap.className = "chat-bubble-row-wrap";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.dataset.id = note.id;
    if (this.selectedNoteIds?.has(note.id)) bubble.classList.add("is-selected");
    const isLocked = Boolean(note.password && !note._unlocked);

    const selInd = document.createElement("span");
    selInd.className = "note-select-indicator";
    selInd.innerHTML = '<i class="fa-solid fa-check"></i>';
    bubble.appendChild(selInd);

    if (note.title && note.title !== "Untitled") {
      const titleEl = document.createElement("div");
      titleEl.className = "chat-bubble-title";
      titleEl.textContent = isLocked ? this.t("lockedNoteHiddenTitle") : note.title;
      bubble.appendChild(titleEl);
    }

    const bodyEl = document.createElement("div");
    bodyEl.className = "chat-bubble-body";
    if (isLocked) {
      bodyEl.textContent = "🔒 " + this.t("lockedNoteTitle");
    } else if (note.content) {
      bodyEl.innerHTML = this.formatNoteContent(note.content || "");
    }
    if (bodyEl.textContent || bodyEl.innerHTML) bubble.appendChild(bodyEl);

    if (!isLocked && note.linkPreview) {
      const lpWrap = document.createElement("div");
      lpWrap.innerHTML = this.renderNoteLinkPreviewHtml(note.linkPreview);
      if (lpWrap.firstElementChild) bubble.appendChild(lpWrap.firstElementChild);
    }

    if (!isLocked && note.attachments && note.attachments.length) {
      const attWrap = document.createElement("div");
      const imgs = note.attachments.filter(a => a.type === "image");
      const otherAtts = note.attachments.filter(a => a.type !== "image");
      let html = "";
      if (imgs.length) {
        html += `<div class="chat-bubble-gallery">${imgs.map(img => `
          <button type="button" class="chat-bubble-gallery-item" data-action="view-image" data-att-id="${this.escapeHtml(img.id)}" title="${this.escapeHtml(img.name || "Image")}">
            <img ${img.dataUrl ? `src="${img.dataUrl}"` : `data-lazy-att-id="${this.escapeHtml(img.id)}" data-lazy-note-id="${this.escapeHtml(note.id)}" class="att-img-loading"`} alt="${this.escapeHtml(img.name || "")}" loading="lazy" />
          </button>
        `).join("")}</div>`;
      }
      if (otherAtts.length) {
        html += this.renderCardAttachments({ ...note, attachments: otherAtts });
      }
      attWrap.innerHTML = html;
      bubble.appendChild(attWrap);
    }

    const timeStr = new Date(note.createdAt || note.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const editedTag = note.updatedAt && note.createdAt && (this.timestampMillis(note.updatedAt) - this.timestampMillis(note.createdAt) > 2000)
      ? `<span style="opacity:0.65;">(${this.currentLanguage === "ar" ? "معدل" : "edited"})</span>` : "";

    wrap.appendChild(bubble);

    const belowMeta = document.createElement("div");
    belowMeta.className = "chat-bubble-below-meta";
    belowMeta.innerHTML = `
      ${note.pinned ? '<svg class="codev-ui-svg" style="color:var(--primary);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>' : ''}
      ${note.reminderAt ? `<span class="note-reminder-chip" title="Reminder"><i class="fa-regular fa-bell"></i> ${new Date(note.reminderAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>` : ''}
      <span>${timeStr}</span>
      ${editedTag}
      <button type="button" class="chat-bubble-action-btn" data-chat-action="copy" title="${this.t("copy")}"><svg class="codev-copy-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M4 16c-1.1 0-2-.9-2-2V5c0-1.66 1.34-3 3-3h9c1.1 0 2 .9 2 2"/></svg></button>
      <button type="button" class="chat-bubble-action-btn" data-chat-action="edit" title="${this.t("edit")}"><svg class="codev-ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg></button>
    `;
    wrap.appendChild(belowMeta);

    wrap.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const imgEl = e.target.closest('[data-action="view-image"]')?.querySelector("img") || (e.target.tagName === "IMG" ? e.target : null);
      this.openContextMenu(e, note.id, null, imgEl?.src || null);
    });

    wrap.addEventListener("click", async (e) => {
      if (this.isMultiSelectMode) {
        e.stopPropagation();
        this.toggleNoteSelection(note.id);
        return;
      }
      const chatActBtn = e.target.closest("[data-chat-action]");
      if (chatActBtn) {
        e.stopPropagation();
        const act = chatActBtn.dataset.chatAction;
        if (act === "edit") {
          if (isLocked) this.openUnlockModal(note.id, "edit");
          else this.startChatEdit(note.id);
        } else if (act === "copy") {
          if (isLocked) {
            this.openUnlockModal(note.id, "copy");
            return;
          }
          const copyText = (note.title && note.title !== "Untitled" ? `${note.title}\n` : "") + (note.content || "");
          try {
            await navigator.clipboard.writeText(copyText.trim());
            this.showToast(this.t("copiedSuccess"));
          } catch {
            this.showToast(this.t("copyFailed"));
          }
        }
        return;
      }
      if (e.target.closest("a.note-inline-link, a.note-link-preview-card")) {
        e.stopPropagation();
        return;
      }
      const actionEl = e.target.closest("[data-action]");
      if (actionEl?.dataset.action === "play-voice") {
        e.stopPropagation();
        this.playVoiceNote(actionEl, actionEl.dataset.attId);
        return;
      }
      if (actionEl?.dataset.action === "view-image") {
        e.stopPropagation();
        const att = note.attachments?.find(a => a.id === actionEl.dataset.attId);
        if (att) this.openAttachmentLightbox(att, note);
        return;
      }
      if (!e.target.closest(".chat-bubble")) return;
      if (note.password && !note._unlocked) this.openUnlockModal(note.id);
      else this.openEditor(note.id);
    });

    return wrap;
  }

  renderChatWorkspace(notesList) {
    if (!this.chatMessages) return;
    const prevDistFromBottom = this.contentBody
      ? (this.contentBody.scrollHeight - this.contentBody.scrollTop - this.contentBody.clientHeight)
      : 0;
    const wasNearBottom = prevDistFromBottom < 130;

    this.chatMessages.innerHTML = "";
    const inCategoryThread = this.categories.includes(this.currentFilter);
    const targetCategory = this.chatCategoryOverride && this.categories.includes(this.chatCategoryOverride)
      ? this.chatCategoryOverride
      : (inCategoryThread ? this.currentFilter : (this.categories[0] || "Personal"));
    if (this.chatCategoryWrap) this.chatCategoryWrap.hidden = false;
    if (this.chatTargetBadge) {
      this.chatTargetBadge.hidden = false;
      this.chatTargetBadge.title = `${this.t("category")}: ${targetCategory}`;
      this.chatTargetBadge.setAttribute("aria-label", `${this.t("category")}: ${targetCategory}`);
    }

    const chronological = [...(notesList || [])].sort(
      (a, b) => this.timestampMillis(a.createdAt || a.updatedAt) - this.timestampMillis(b.createdAt || b.updatedAt)
    );

    this.chatWorkspace?.classList.toggle("is-chat-empty", chronological.length === 0);
    if (chronological.length === 0) {
      const empty = document.createElement("div");
      empty.className = "chat-empty-state";
      const title = document.createElement("h2");
      const userName = this.currentUser?.name?.trim();
      title.textContent = userName
        ? this.t("chatWelcomeGreeting").replace("{name}", userName)
        : this.t("chatWelcomeTitle");
      const description = document.createElement("p");
      description.textContent = this.t("chatWelcomeDescription");
      empty.append(title, description);
      this.chatMessages.appendChild(empty);
      this._forceChatScroll = false;
      return;
    }

    if (inCategoryThread) {
      chronological.forEach(note => {
        this.chatMessages.appendChild(this.createChatBubble(note));
      });
    } else {
      chronological.forEach(note => {
        const bubbleWrap = this.createChatBubble(note);
        if (note.category) {
          const catTag = document.createElement("span");
          catTag.className = "chat-bubble-cat-tag";
          catTag.innerHTML = `<i class="fa-regular fa-folder" aria-hidden="true"></i>${this.escapeHtml(note.category)}`;
          bubbleWrap.querySelector(".chat-bubble")?.prepend(catTag);
        }
        this.chatMessages.appendChild(bubbleWrap);
      });
    }

    if (this._forceChatScroll || wasNearBottom) {
      requestAnimationFrame(() => {
        if (this.chatMessages) this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        if (this.contentBody) this.contentBody.scrollTop = this.contentBody.scrollHeight;
      });
    }
    this._forceChatScroll = false;
    this.hydrateLazyMedia(this.chatMessages);
    this.chatMessages?.querySelectorAll(".chat-bubble-gallery").forEach(g => this.bindHorizontalWheel(g));
  }

  jumpToChatBubble(noteId) {
    const bubble = this.chatMessages?.querySelector(`.chat-bubble[data-id="${CSS.escape(String(noteId))}"]`);
    if (!bubble) return;
    bubble.scrollIntoView({ behavior: "smooth", block: "center" });
    bubble.classList.remove("is-jump-highlight");
    void bubble.offsetWidth;
    bubble.classList.add("is-jump-highlight");
    clearTimeout(bubble._jumpTimer);
    bubble._jumpTimer = setTimeout(() => bubble.classList.remove("is-jump-highlight"), 2100);
  }

  generateChatNoteTitle(content, attachments = []) {
    const firstLine = String(content || "")
      .split(/\r?\n/)
      .map(line => line.replace(/^\s*(?:#{1,6}\s*|[-*]\s+)/, "").trim())
      .find(Boolean);
    if (firstLine) return firstLine.replace(/\s+/g, " ").slice(0, 80);
    if (attachments.length) return this.currentLanguage === "ar" ? "مرفق جديد" : "New attachment";
    return this.currentLanguage === "ar" ? "ملاحظة جديدة" : "New note";
  }

  startChatEdit(noteId) {
    const note = this.notes.find(n => n.id === noteId);
    if (!note || !this.chatInput) return;
    this.editingChatNoteId = note.id;
    this.setEditorText(this.chatInput, note.content || "");
    this.chatInput.style.height = "auto";
    this.chatInput.style.height = `${Math.min(this.chatInput.scrollHeight, 160)}px`;
    this.chatInput.style.overflowY = this.chatInput.scrollHeight > 160 ? "auto" : "hidden";

    if (this.chatTitleInput && this.chatTitleWrap) {
      this.chatTitleInput.value = note.title && note.title !== "Untitled"
        ? note.title
        : this.generateChatNoteTitle(note.content, note.attachments);
      this.chatTitleWrap.hidden = false;
    }
    if (this.chatPasswordInput && this.chatPasswordWrap) {
      if (note.password) {
        this.chatPasswordInput.value = note.password;
        this.chatPasswordWrap.hidden = false;
      } else {
        this.chatPasswordInput.value = "";
        this.chatPasswordWrap.hidden = true;
      }
    }
    this.chatCategoryOverride = note.category || null;
    if (this.chatTargetBadge && note.category) {
      this.chatTargetBadge.title = `${this.t("category")}: ${note.category}`;
      this.chatTargetBadge.setAttribute("aria-label", `${this.t("category")}: ${note.category}`);
    }
    this.chatPendingAttachments = Array.isArray(note.attachments)
      ? note.attachments.map(a => ({ ...a }))
      : [];
    this.renderChatAttachmentsPreview();

    if (this.chatEditBanner && this.chatEditPreview) {
      const preview = (note.title && note.title !== "Untitled" ? note.title : note.content || "").trim().slice(0, 60);
      this.chatEditPreview.textContent = preview || this.t("editingNote");
      this.chatEditBanner.hidden = false;
    }
    this.updateChatSendButtonState();
    this.chatInput.focus();
  }

  cancelChatEdit() {
    this.editingChatNoteId = null;
    if (this.chatEditBanner) this.chatEditBanner.hidden = true;
    if (this.chatInput) {
      this.setEditorText(this.chatInput, "");
      this.chatInput.style.height = "auto";
    }
    if (this.chatTitleInput) this.chatTitleInput.value = "";
    if (this.chatTitleWrap) this.chatTitleWrap.hidden = false;
    if (this.chatPasswordInput) this.chatPasswordInput.value = "";
    if (this.chatPasswordWrap) this.chatPasswordWrap.hidden = true;
    this.chatPendingAttachments = [];
    this.renderChatAttachmentsPreview();
    this.clearChatLinkPreview();
  }

  sendChatMessage(skipFirstNotePrompt = false) {
    if (!this.chatInput) return;
    const text = this.getEditorText(this.chatInput).trim();
    const title = this.chatTitleInput ? this.chatTitleInput.value.trim() : "";
    const password = this.chatPasswordInput ? this.chatPasswordInput.value.trim() : "";
    const attachments = [...this.chatPendingAttachments];
    if (!text && !title && attachments.length === 0) return;
    const noteTitle = title || this.generateChatNoteTitle(text, attachments);

    const firstUrl = this.extractFirstUrl(text);
    const linkPreview = this.pendingChatLinkPreview && firstUrl && this.pendingChatLinkPreview.url === firstUrl
      ? { ...this.pendingChatLinkPreview }
      : (firstUrl && this._linkMetaCache?.get(firstUrl) ? { ...this._linkMetaCache.get(firstUrl) } : null);

    if (this.editingChatNoteId) {
      const existing = this.notes.find(n => n.id === this.editingChatNoteId);
      if (existing) {
        existing.title = noteTitle;
        existing.content = text;
        existing.password = password || null;
        existing.attachments = attachments;
        existing.linkPreview = linkPreview || null;
        if (this.chatCategoryOverride && this.categories.includes(this.chatCategoryOverride)) {
          existing.category = this.chatCategoryOverride;
        }
        existing.updatedAt = new Date().toISOString();
        this.cancelChatEdit();
        this.saveNotes();
        this.render();
        return;
      }
      this.editingChatNoteId = null;
      if (this.chatEditBanner) this.chatEditBanner.hidden = true;
    }

    if (!skipFirstNotePrompt && this.requestFirstNoteChoice(() => this.sendChatMessage(true))) return;

    const now = new Date().toISOString();
    const targetCategory = this.chatCategoryOverride && this.categories.includes(this.chatCategoryOverride)
      ? this.chatCategoryOverride
      : (this.categories.includes(this.currentFilter) ? this.currentFilter : (this.categories[0] || "Personal"));
    const newNote = {
      id: "note_" + Date.now() + "_" + Math.random().toString(36).substr(2, 6),
      title: noteTitle,
      content: text,
      category: targetCategory,
      color: "default",
      starred: this.currentFilter === "starred",
      pinned: this.currentFilter === "pinned",
      reminderAt: this.pendingChatReminderAt || null,
      reminderFired: false,
      password: password || null,
      attachments,
      linkPreview,
      bgImage: "none",
      bgCustom: null,
      createdAt: now,
      updatedAt: now
    };
    this.pendingChatReminderAt = null;
    this.notes.unshift(newNote);
    this.setEditorText(this.chatInput, "");
    this.chatInput.style.height = "auto";
    if (this.chatTitleInput) this.chatTitleInput.value = "";
    if (this.chatTitleWrap) this.chatTitleWrap.hidden = false;
    if (this.chatPasswordInput) this.chatPasswordInput.value = "";
    if (this.chatPasswordWrap) this.chatPasswordWrap.hidden = true;
    this.chatPendingAttachments = [];
    this.renderChatAttachmentsPreview();
    this.clearChatLinkPreview();
    this._dismissedPreviewUrl = null;
    this.touchCategory(targetCategory);
    this._forceChatScroll = true;
    this.saveNotes();
    this.render();
  }

  getFilteredNotes() {
    let list = [...this.notes];

    // Filter by view/category
    if (this.chatWorkspace) this.chatWorkspace.hidden = true;
    const libraryMode = this.currentFilter === "library";
    const isChatView = Boolean(this.chatMode && !libraryMode);
    document.body.classList.toggle("library-active", libraryMode);
    document.body.classList.toggle("chat-mode-active", isChatView);
    const railCatSvg = this.railCategoriesBtn?.querySelector(".category-folder-icon");
    if (railCatSvg) {
      railCatSvg.innerHTML = '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>';
    }
    if (libraryMode) {
      list = [];
    } else if (this.currentFilter === "starred") {
      list = list.filter(n => n.starred);
    } else if (this.currentFilter === "pinned") {
      list = list.filter(n => Boolean(n.pinned));
    } else if (this.currentFilter === "locked") {
      list = list.filter(n => Boolean(n.password));
    } else if (this.currentFilter === "reminders") {
      list = list.filter(n => Boolean(n.reminderAt));
    } else if (this.currentFilter !== "all") {
      list = list.filter(n => n.category === this.currentFilter);
    }

    // Filter by search query
    if (this.searchQuery) {
      list = list.filter(n => 
        (n.title && n.title.toLowerCase().includes(this.searchQuery)) ||
        (n.content && n.content.toLowerCase().includes(this.searchQuery))
      );
    }

    // Sort: Pinned first, then newest updated
    list.sort((a, b) => {
      if (a.pinned !== b.pinned) return b.pinned ? 1 : -1;
      return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
    });

    return list;
  }

  renderNotes() {
    localStorage.setItem("note_current_filter", this.currentFilter);
    localStorage.setItem("note_media_filter", this.mediaFilter);
    if (this.chatWorkspace) this.chatWorkspace.hidden = true;
    const libraryMode = this.currentFilter === "library";
    const isChatView = Boolean(this.chatMode && !libraryMode);
    document.body.classList.toggle("library-active", libraryMode);
    document.body.classList.toggle("chat-mode-active", isChatView);
    const railCatSvg = this.railCategoriesBtn?.querySelector(".category-folder-icon");
    if (railCatSvg) {
      railCatSvg.innerHTML = '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>';
    }
    if (libraryMode) {
      this.contentBody?.classList.remove("is-empty");
      this.notesGrid.hidden = true;
      this.emptyState.style.display = "none";
      this.mediaLibrary.hidden = false;
      this.renderMediaLibrary();
      return;
    }

    this.mediaLibrary.hidden = true;
    this.railLibraryBtn?.classList.remove("active");
    this.railAllNotesBtn?.classList.toggle("active", this.currentFilter === "all");
    this.railCategoriesBtn?.classList.toggle("active", this.categories.includes(this.currentFilter));
    this.notesGrid.hidden = false;

    // Update View Header title
    if (this.currentFilter === "starred") {
      this.currentViewTitle.textContent = this.t("starredNotesTitle");
      this.currentViewSubtitle.textContent = this.t("starredNotesSubtitle");
    } else if (this.currentFilter === "pinned") {
      this.currentViewTitle.textContent = this.t("pinnedNotesTitle");
      this.currentViewSubtitle.textContent = this.t("pinnedNotesSubtitle");
    } else if (this.currentFilter === "locked") {
      this.currentViewTitle.textContent = this.t("lockedNotesTitle");
      this.currentViewSubtitle.textContent = this.t("lockedNotesSubtitle");
    } else if (this.currentFilter === "reminders") {
      this.currentViewTitle.textContent = this.t("remindersNotesTitle");
      this.currentViewSubtitle.textContent = this.t("remindersNotesSubtitle");
    } else if (this.currentFilter === "all") {
      this.currentViewTitle.textContent = this.t("allNotesTitle");
      this.currentViewSubtitle.textContent = this.t("allNotesSubtitle");
    } else {
      this.currentViewTitle.textContent = `${this.currentFilter} Notes`;
      this.currentViewSubtitle.textContent = `${this.t("category")}: ${this.currentFilter}`;
    }

    const filtered = this.getFilteredNotes();
    if (this.toggleSelectModeBtn) {
      this.toggleSelectModeBtn.hidden = libraryMode || filtered.length === 0;
      this.toggleSelectModeBtn.classList.toggle("active", this.isMultiSelectMode);
    }
    this.updateBulkSelectBar();

    if (this.chatMode && this.chatWorkspace) {
      this.contentBody?.classList.remove("is-empty");
      this.notesGrid.hidden = true;
      this.emptyState.style.display = "none";
      this.chatWorkspace.hidden = false;
      this.renderChatWorkspace(filtered);
      return;
    }

    if (filtered.length === 0) {
      this.notesGrid.innerHTML = "";
      this.contentBody?.classList.add("is-empty");
      const title = this.emptyState.querySelector("h3");
      const description = this.emptyState.querySelector("p");
      if (title) title.textContent = this.searchQuery ? this.t("emptySearchTitle") : this.t("noNotesTitle");
      if (description) description.textContent = this.searchQuery ? this.t("emptySearchDesc") : this.t("noNotesDesc");
      this.emptyState.style.display = "flex";
      return;
    }

    this.contentBody?.classList.remove("is-empty");
    this.emptyState.style.display = "none";
    this.notesGrid.innerHTML = "";

    filtered.forEach(note => {
      const card = this.createNoteCard(note);
      this.notesGrid.appendChild(card);
    });
    this.hydrateLazyMedia(this.notesGrid);
    requestAnimationFrame(() => {
      const updates = [];
      this.notesGrid?.querySelectorAll(".note-card").forEach(card => {
        const body = card.querySelector(".note-card-body");
        if (!body) return;
        const textEl = body.querySelector(".note-card-text");
        const overflowing = (body.scrollHeight > body.clientHeight + 2)
          || Boolean(textEl && textEl.scrollHeight > textEl.clientHeight + 2);
        updates.push({ card, overflowing });
      });
      updates.forEach(({ card, overflowing }) => {
        let hint = card.querySelector(".note-card-more-hint");
        if (overflowing && !hint) {
          const footer = card.querySelector(".note-card-footer");
          if (footer) {
            hint = document.createElement("div");
            hint.className = "note-card-more-hint";
            hint.setAttribute("aria-hidden", "true");
            hint.textContent = "...";
            footer.before(hint);
          }
        } else if (!overflowing && hint) {
          hint.remove();
        }
      });
    });
  }

  async downloadAttachmentItem(attachment) {
    if (!attachment) return;
    let source = attachment.dataUrl || await this.getMediaBlob(attachment.id);
    if (!source && attachment.cloudChunked && attachment.chunkCount && this.currentUser?.firebaseUid && window.CodevFirebase?.loadMediaChunks) {
      this.showToast(this.currentLanguage === "ar" ? "جاري تحضير الملف للحفظ..." : "Preparing file...");
      try {
        source = await window.CodevFirebase.loadMediaChunks(this.currentUser.firebaseUid, attachment.id, attachment.chunkCount);
        if (source) {
          attachment.dataUrl = source;
          await this.saveMediaBlob(attachment.id, source);
        }
      } catch {}
    }
    if (!source) {
      this.showToast(this.t("cloudMediaLocalOnly"));
      return;
    }
    await this.downloadFileWithPicker(source, attachment.name || "media");
  }

  detectMediaPlatform(url = "") {
    const u = String(url || "").toLowerCase();
    if (/youtube\.com|youtu\.be/.test(u)) return "youtube";
    if (/tiktok\.com/.test(u)) return "tiktok";
    if (/instagram\.com|instagr\.am/.test(u)) return "instagram";
    if (/twitter\.com|x\.com|facebook\.com|fb\.watch|soundcloud\.com|github\.com/.test(u)) return "web";
    return u ? "web" : "";
  }

  renderMediaLibrary() {
    if (!this.mediaLibraryGrid || !this.mediaLibraryEmpty) return;
    this.mediaLibraryGrid.innerHTML = "";

    const isPlaylistsView = this.mediaFilter === "playlists";
    const isLinksView = this.mediaFilter === "links";
    const activePlatform = this.libraryPlatformFilter || "all";
    document.querySelectorAll("#libraryPlatformPills .library-platform-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.platform === activePlatform);
    });
    if (this.libraryNewPlaylistBtn) this.libraryNewPlaylistBtn.hidden = !isPlaylistsView;
    if (this.libraryFolderWrap) this.libraryFolderWrap.hidden = isPlaylistsView;
    if (this.libraryPlaylistBar) {
      this.libraryPlaylistBar.hidden = !(isPlaylistsView && this.activePlaylistId);
    }

    if (this.libraryFolderMenu && this.libraryFolderLabel) {
      const activeCat = this.categories.includes(this.libraryFolderFilter) ? this.libraryFolderFilter : "all";
      this.libraryFolderFilter = activeCat;
      this.libraryFolderLabel.textContent = activeCat === "all" ? this.t("allFolders") : activeCat;
      this.libraryFolderMenu.innerHTML = "";
      const mkOpt = (val, label) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `context-item library-folder-option${val === activeCat ? " active" : ""}`;
        b.innerHTML = `<i class="${val === "all" ? "fa-solid fa-layer-group" : "fa-regular fa-folder"}"></i><span>${this.escapeHtml(label)}</span>`;
        b.addEventListener("click", () => {
          this.libraryFolderFilter = val;
          this.libraryFolderMenu.hidden = true;
          this.libraryFolderBtn?.setAttribute("aria-expanded", "false");
          this.renderMediaLibrary();
        });
        return b;
      };
      this.libraryFolderMenu.appendChild(mkOpt("all", this.t("allFolders")));
      this.categories.forEach(cat => this.libraryFolderMenu.appendChild(mkOpt(cat, cat)));
    }

    const allAccessibleMedia = this.notes
      .filter(note => !note.password || note._unlocked)
      .flatMap(note => (note.attachments || []).map(attachment => ({ note, attachment })));

    const savedLinkEntries = (this.notes || [])
      .filter(note => (!note.password || note._unlocked))
      .map(note => {
        const url = note.linkPreview?.url || this.extractFirstUrl?.(note.content || "");
        if (!url) return null;
        return {
          note,
          url,
          platform: this.detectMediaPlatform(url),
          thumb: note.linkPreview?.image || (this.parseYouTubeId(url) ? `https://i.ytimg.com/vi/${this.parseYouTubeId(url)}/hqdefault.jpg` : ""),
          title: note.linkPreview?.title || note.title || url
        };
      })
      .filter(Boolean);

    if (isPlaylistsView && !this.activePlaylistId) {
      const query = this.searchQuery;
      const visiblePlaylists = this.playlists.filter(p => !query || (p.name || "").toLowerCase().includes(query));
      this.mediaLibraryEmpty.hidden = true;

      visiblePlaylists.forEach(pl => {
        const card = document.createElement("article");
        card.className = "library-playlist-card";
        const firstAtt = allAccessibleMedia.find(m => pl.items.includes(String(m.attachment.id)));
        const cover = document.createElement("div");
        cover.className = "library-playlist-cover";
        if (firstAtt?.attachment?.type === "image" && firstAtt.attachment.dataUrl) {
          const img = document.createElement("img");
          img.src = firstAtt.attachment.dataUrl;
          img.alt = pl.name;
          cover.appendChild(img);
        } else if (firstAtt?.attachment?.type === "video" && this._videoThumbCache.get(String(firstAtt.attachment.id))) {
          const img = document.createElement("img");
          img.src = this._videoThumbCache.get(String(firstAtt.attachment.id));
          img.alt = pl.name;
          cover.appendChild(img);
        } else {
          cover.innerHTML = `<i class="fa-solid ${firstAtt ? "fa-play-circle" : "fa-folder-open"}" aria-hidden="true"></i>`;
          if (firstAtt?.attachment?.type === "image") {
            cover.dataset.lazyImgContainerId = firstAtt.attachment.id;
            cover.dataset.lazyNoteId = firstAtt.note.id;
          } else if (firstAtt?.attachment?.type === "video") {
            cover.dataset.lazyVideoThumbId = firstAtt.attachment.id;
            cover.dataset.lazyNoteId = firstAtt.note.id;
          }
        }
        const info = document.createElement("div");
        info.className = "library-playlist-info";
        info.innerHTML = `
          <div class="library-playlist-meta">
            <strong>${this.escapeHtml(pl.name)}</strong>
            <small>${pl.items.length} ${this.t("itemsCountLabel")}</small>
          </div>
          <i class="fa-solid fa-chevron-right" style="opacity:0.6;font-size:0.8rem;" aria-hidden="true"></i>
        `;
        card.addEventListener("click", () => {
          this.activePlaylistId = pl.id;
          try { history.pushState({ filter: "library", playlistId: pl.id }, "", `${this.getBasePath()}/#playlist=${encodeURIComponent(pl.id)}`); } catch {}
          this.renderMediaLibrary();
        });
        card.append(cover, info);
        this.mediaLibraryGrid.appendChild(card);
      });

      const addTile = document.createElement("button");
      addTile.type = "button";
      addTile.className = "library-playlist-new-card";
      addTile.innerHTML = `<i class="fa-solid fa-plus" aria-hidden="true"></i><span>${this.t("newPlaylist")}</span>`;
      addTile.addEventListener("click", () => this.openPlaylistModal(null));
      this.mediaLibraryGrid.appendChild(addTile);

      this.hydrateLazyMedia(this.mediaLibraryGrid);
      return;
    }

    if (isLinksView || (activePlatform !== "all" && this.mediaFilter === "all")) {
      const linkFiltered = savedLinkEntries
        .filter(({ note }) => !this.libraryFolderFilter || this.libraryFolderFilter === "all" || note.category === this.libraryFolderFilter)
        .filter(({ platform }) => activePlatform === "all" || platform === activePlatform)
        .filter(({ title, url }) => !this.searchQuery || (title || "").toLowerCase().includes(this.searchQuery) || (url || "").toLowerCase().includes(this.searchQuery));
      if (isLinksView || activePlatform !== "all") {
        this.mediaLibraryEmpty.hidden = linkFiltered.length > 0;
        linkFiltered.forEach(({ note, url, platform, thumb, title }) => {
          const card = document.createElement("article");
          card.className = "library-media-card";
          const preview = document.createElement("a");
          preview.className = "library-media-preview";
          preview.href = url;
          preview.target = "_blank";
          preview.rel = "noopener noreferrer";
          if (thumb) {
            const img = document.createElement("img");
            img.src = thumb;
            img.alt = title;
            img.loading = "lazy";
            preview.appendChild(img);
          } else {
            preview.innerHTML = `<i class="fa-solid fa-link" aria-hidden="true"></i>`;
          }
          const badge = document.createElement("span");
          badge.className = "library-platform-badge";
          badge.textContent = (platform || "WEB").toUpperCase();
          preview.appendChild(badge);
          const details = document.createElement("div");
          details.className = "library-media-details";
          const filename = document.createElement("span");
          filename.className = "library-media-name";
          filename.textContent = title;
          const noteTitle = document.createElement("span");
          noteTitle.className = "library-media-note";
          noteTitle.textContent = note.category || "Saved Media";
          details.append(filename, noteTitle);
          card.append(preview, details);
          this.mediaLibraryGrid.appendChild(card);
        });
        return;
      }
    }

    let mediaItems;
    if (isPlaylistsView && this.activePlaylistId) {
      const pl = this.playlists.find(p => p.id === this.activePlaylistId);
      if (!pl) {
        this.activePlaylistId = null;
        this.renderMediaLibrary();
        return;
      }
      if (this.playlistBarTitle) this.playlistBarTitle.textContent = `${pl.name} (${pl.items.length})`;
      mediaItems = pl.items
        .map(id => allAccessibleMedia.find(m => String(m.attachment.id) === String(id)))
        .filter(Boolean);
    } else {
      mediaItems = allAccessibleMedia
        .filter(({ note }) => !this.libraryFolderFilter || this.libraryFolderFilter === "all" || note.category === this.libraryFolderFilter)
        .filter(({ note, attachment }) => {
          const type = ["image", "video", "audio"].includes(attachment.type) ? attachment.type : "file";
          const isFav = this.favoriteMediaIds.has(String(attachment.id));
          const matchesType = this.mediaFilter === "all"
            || (this.mediaFilter === "favorites" ? isFav : this.mediaFilter === type);
          const linkPlat = this.detectMediaPlatform(note.content || "");
          const matchesPlatform = activePlatform === "all" || linkPlat === activePlatform;
          const query = this.searchQuery;
          const matchesSearch = !query
            || (attachment.name || "").toLowerCase().includes(query)
            || (note.title || "").toLowerCase().includes(query);
          return matchesType && matchesPlatform && matchesSearch;
        })
        .sort((a, b) => this.timestampMillis(b.note.updatedAt || b.note.createdAt) - this.timestampMillis(a.note.updatedAt || a.note.createdAt));
    }

    this.mediaLibraryEmpty.hidden = mediaItems.length > 0;
    if (mediaItems.length === 0) return;

    mediaItems.forEach(({ note, attachment }) => {
      const card = document.createElement("article");
      card.className = "library-media-card";

      const preview = document.createElement("button");
      preview.type = "button";
      preview.className = "library-media-preview";
      preview.setAttribute("aria-label", attachment.name || this.t("library"));

      if (attachment.type === "image") {
        const image = document.createElement("img");
        if (attachment.dataUrl) {
          image.src = attachment.dataUrl;
        } else {
          image.dataset.lazyAttId = attachment.id;
          image.dataset.lazyNoteId = note.id;
          image.className = "att-img-loading";
        }
        image.alt = attachment.name || "";
        image.loading = "lazy";
        preview.appendChild(image);
      } else if (attachment.type === "video") {
        const cachedThumb = this._videoThumbCache.get(String(attachment.id));
        if (cachedThumb) {
          const thumbImg = document.createElement("img");
          thumbImg.src = cachedThumb;
          thumbImg.alt = attachment.name || "Video";
          preview.appendChild(thumbImg);
          const playBadge = document.createElement("span");
          playBadge.className = "library-video-thumb-badge";
          playBadge.innerHTML = '<i class="fa-solid fa-play"></i>';
          preview.appendChild(playBadge);
        } else {
          const icon = document.createElement("i");
          icon.className = "fa-solid fa-film";
          icon.setAttribute("aria-hidden", "true");
          preview.appendChild(icon);
          preview.dataset.lazyVideoThumbId = attachment.id;
          preview.dataset.lazyNoteId = note.id;
        }

        // YouTube-style hover auto-preview for saved Axis Library videos
        let hoverTimer = null;
        let hoverVid = null;
        card.addEventListener("mouseenter", () => {
          if (window.matchMedia?.("(hover: none)").matches) return;
          hoverTimer = setTimeout(async () => {
            if (!card.matches(":hover")) return;
            const src = attachment.dataUrl || await this.getMediaBlob(attachment.id);
            if (!src || !card.matches(":hover")) return;
            hoverVid = document.createElement("video");
            hoverVid.className = "axis-lib-hover-video";
            hoverVid.muted = true;
            hoverVid.loop = true;
            hoverVid.playsInline = true;
            hoverVid.autoplay = true;
            hoverVid.src = src;
            hoverVid.addEventListener("canplay", () => hoverVid?.classList.add("is-playing"), { once: true });
            preview.appendChild(hoverVid);
            hoverVid.play().catch(() => {});
          }, 200);
        });
        card.addEventListener("mouseleave", () => {
          clearTimeout(hoverTimer);
          if (hoverVid) {
            hoverVid.pause();
            hoverVid.removeAttribute("src");
            hoverVid.remove();
            hoverVid = null;
          }
        });
      } else {
        const icon = document.createElement("i");
        icon.className = attachment.type === "audio"
          ? "fa-solid fa-music"
          : "fa-regular fa-file-lines";
        icon.setAttribute("aria-hidden", "true");
        preview.appendChild(icon);
      }

      if (this.favoriteMediaIds.has(String(attachment.id))) {
        const favBadge = document.createElement("span");
        favBadge.className = "library-fav-badge";
        favBadge.innerHTML = '<i class="fa-solid fa-star"></i>';
        preview.appendChild(favBadge);
      }

      preview.addEventListener("click", (e) => {
        if (e.target.closest(".library-media-actions")) return;
        this.openAttachmentLightbox(attachment, note);
      });

      card.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.openLibraryItemMenu(e, note, attachment);
      });

      const actionsOverlay = document.createElement("div");
      actionsOverlay.className = "library-media-actions";

      const dotsBtn = document.createElement("button");
      dotsBtn.type = "button";
      dotsBtn.className = "library-action-btn library-dots-btn";
      dotsBtn.title = this.t("actions");
      dotsBtn.setAttribute("aria-label", this.t("actions"));
      dotsBtn.innerHTML = '<i class="fa-solid fa-ellipsis"></i>';
      dotsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openLibraryItemMenu(dotsBtn, note, attachment);
      });

      actionsOverlay.appendChild(dotsBtn);
      preview.appendChild(actionsOverlay);

      const details = document.createElement("div");
      details.className = "library-media-details";
      const filename = document.createElement("span");
      filename.className = "library-media-name";
      filename.textContent = attachment.name || this.t("files");
      const noteTitle = document.createElement("span");
      noteTitle.className = "library-media-note";
      noteTitle.textContent = note.title || this.t("noteTitlePlaceholder");
      details.append(filename, noteTitle);
      card.append(preview, details);
      this.mediaLibraryGrid.appendChild(card);
    });
    this.hydrateLazyMedia(this.mediaLibraryGrid);
  }

  openLibraryItemMenu(anchorOrEvent, note, attachment) {
    if (!this.libraryItemMenu) return;
    this._activeLibMenuItem = { note, attachment };
    const isFav = this.favoriteMediaIds.has(String(attachment.id));
    if (this.libMenuFavLabel) {
      this.libMenuFavLabel.textContent = this.t(isFav ? "removeFromFavorites" : "addToFavorites");
    }
    this.libraryItemMenu.hidden = false;
    const mw = this.libraryItemMenu.offsetWidth || 195;
    const mh = this.libraryItemMenu.offsetHeight || 190;
    let x, y;
    if (anchorOrEvent && typeof anchorOrEvent.getBoundingClientRect === "function") {
      const rect = anchorOrEvent.getBoundingClientRect();
      x = rect.right - mw;
      y = rect.bottom + 6;
    } else {
      x = anchorOrEvent?.clientX || 120;
      y = anchorOrEvent?.clientY || 120;
    }
    const left = Math.min(Math.max(8, x), window.innerWidth - mw - 8);
    const top = Math.min(Math.max(8, y), window.innerHeight - mh - 8);
    this.libraryItemMenu.style.left = `${left}px`;
    this.libraryItemMenu.style.top = `${top}px`;
  }

  openPlaylistModal(attId = null) {
    if (!this.playlistModal) return;
    this._playlistTargetAttId = attId ? String(attId) : null;
    this._playlistModalPickingMode = Boolean(attId);
    if (this.playlistPickerList) this.playlistPickerList.hidden = !this._playlistModalPickingMode;
    if (this.playlistNewToggleBtn) this.playlistNewToggleBtn.hidden = !this._playlistModalPickingMode;
    if (this.playlistCreateForm) this.playlistCreateForm.hidden = this._playlistModalPickingMode;
    this.renderPlaylistPickerList();
    this.playlistModal.classList.add("active");
    if (!this._playlistModalPickingMode) this.playlistNameInput?.focus();
  }

  handlePlaylistUpload(e) {
    const pl = this.playlists.find(p => p.id === this.activePlaylistId);
    const files = Array.from(e.target.files || []);
    if (!pl || !files.length) return;
    let hostNote = this.notes.find(n => n.title === pl.name && !n.password) || null;
    if (!hostNote) {
      hostNote = {
        id: "note_pl_" + Date.now(),
        title: pl.name,
        content: "",
        category: this.categories[0] || "Personal",
        color: "default",
        starred: false,
        pinned: false,
        password: null,
        attachments: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      this.notes.unshift(hostNote);
    }
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = async () => {
        const type = file.type.startsWith("image/") ? "image"
          : file.type.startsWith("video/") ? "video"
          : file.type.startsWith("audio/") ? "audio" : "file";
        const dataUrl = type === "image" ? await this.compressImageDataUrl(reader.result) : reader.result;
        const attId = "att_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        await this.saveMediaBlob(attId, dataUrl);
        hostNote.attachments = hostNote.attachments || [];
        hostNote.attachments.push({ id: attId, type, name: file.name, size: file.size, dataUrl });
        if (!pl.items.includes(attId)) pl.items.push(attId);
        this.saveNotes();
        this.savePlaylists();
        this.renderMediaLibrary();
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  renderPlaylistPickerList() {
    if (!this.playlistPickerList) return;
    this.playlistPickerList.innerHTML = "";
    const targetId = this._playlistTargetAttId;
    if (!targetId) return;
    this.playlists.forEach(pl => {
      const isMember = pl.items.includes(targetId);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `playlist-picker-item${isMember ? " is-member" : ""}`;
      btn.innerHTML = `
        <span><i class="fa-solid ${isMember ? "fa-check-square" : "fa-square"}" style="margin-inline-end:8px;color:${isMember ? "#fb7185" : "var(--text-subtle)"};"></i>${this.escapeHtml(pl.name)}</span>
        <small style="opacity:0.7;">${pl.items.length}</small>
      `;
      btn.addEventListener("click", () => {
        if (isMember) pl.items = pl.items.filter(id => id !== targetId);
        else pl.items.push(targetId);
        this.savePlaylists();
        this.renderPlaylistPickerList();
        if (this.mediaFilter === "playlists") this.renderMediaLibrary();
      });
      this.playlistPickerList.appendChild(btn);
    });
  }

  openPlaylistAddMediaPicker() {
    const pl = this.playlists.find(p => p.id === this.activePlaylistId);
    if (!pl || !this.playlistModal || !this.playlistPickerList) return;
    this._playlistModalPickingMode = true;
    this._playlistTargetAttId = null;
    this.playlistPickerList.hidden = false;
    this.playlistPickerList.innerHTML = "";
    const allAccessible = this.notes
      .filter(n => !n.password || n._unlocked)
      .flatMap(n => (n.attachments || []).map(a => ({ note: n, attachment: a })));
    if (!allAccessible.length) {
      this.playlistPickerList.innerHTML = `<p style="opacity:0.7;font-size:0.84rem;text-align:center;padding:12px;">${this.t("mediaEmpty")}</p>`;
    } else {
      allAccessible.forEach(({ attachment }) => {
        const aid = String(attachment.id);
        const isMember = pl.items.includes(aid);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `playlist-picker-item${isMember ? " is-member" : ""}`;
        btn.innerHTML = `<span><i class="fa-solid ${isMember ? "fa-check-square" : "fa-square"}" style="margin-inline-end:8px;color:${isMember ? "#fb7185" : "var(--text-subtle)"};"></i>${this.escapeHtml(attachment.name || attachment.type)}</span><small style="opacity:0.65;">${attachment.type}</small>`;
        btn.addEventListener("click", () => {
          const nowIn = pl.items.includes(aid);
          if (nowIn) pl.items = pl.items.filter(id => id !== aid);
          else pl.items.push(aid);
          this.savePlaylists();
          this.openPlaylistAddMediaPicker();
          this.renderMediaLibrary();
        });
        this.playlistPickerList.appendChild(btn);
      });
    }
    this.playlistModal.classList.add("active");
  }

  async playActivePlaylist() {
    const pl = this.playlists.find(p => p.id === this.activePlaylistId);
    if (!pl || !pl.items.length) return;
    const allAtts = this.notes
      .filter(n => !n.password || n._unlocked)
      .flatMap(n => n.attachments || []);
    const queue = pl.items.map(id => allAtts.find(a => String(a.id) === String(id))).filter(Boolean);
    const firstPlayable = queue.find(a => a.type === "video" || a.type === "audio") || queue[0];
    if (!firstPlayable) return;
    this._activePlaylistQueue = queue.map(a => String(a.id));
    await this.openAttachmentLightbox(firstPlayable);
  }

  createNoteCard(note) {
    const card = document.createElement("div");
    card.className = `note-card ${note.pinned ? "pinned" : ""} ${this.selectedNoteIds?.has(note.id) ? "is-selected" : ""}`;
    card.setAttribute("data-color", note.color || "default");
    card.setAttribute("data-id", note.id);

    // Apply Google Keep-style Background Theme
    if (note.bgImage && note.bgImage !== "none") {
      if (note.bgImage === "solid" && note.bgCustom) {
        card.classList.add("has-custom-bg");
        card.style.setProperty("background", note.bgCustom, "important");
      } else if (note.bgImage === "custom" && note.bgCustom) {
        card.classList.add("has-custom-bg");
        card.style.backgroundImage = `linear-gradient(0deg, rgba(5, 6, 8, .82), rgba(5, 6, 8, .48)), url("${note.bgCustom}")`;
      } else {
        card.setAttribute("data-bg", note.bgImage);
      }
    }

    // Format date nicely
    const dateObj = new Date(note.updatedAt || note.createdAt);
    const dateString = dateObj.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const isStarred = note.starred;
    const starIconClass = isStarred ? "fa-solid fa-star starred" : "fa-regular fa-star";
    const hasPassword = Boolean(note.password);
    const isUnlocked = Boolean(note._unlocked);
    const isLocked = hasPassword && !isUnlocked;

    if (isLocked) {
      card.classList.add("is-locked");
      card.innerHTML = `
        <span class="note-select-indicator"><i class="fa-solid fa-check"></i></span>
        <div class="locked-card-secret">
          <div class="locked-secret-icon">
            <i class="fa-solid fa-lock"></i>
          </div>
          <h3 class="locked-secret-title">${this.t("lockedNoteHiddenTitle")}</h3>
          <p class="locked-secret-subtitle">${this.t("clickToUnlock")}</p>
        </div>
        <div class="note-card-footer locked-footer">
          <span class="note-locked-badge"><i class="fa-solid fa-shield-halved"></i> ${this.t("protectedBadge")}</span>
          <button class="note-menu-btn" title="Options" data-action="menu">
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </button>
        </div>
      `;
    } else {
      card.innerHTML = `
        <span class="note-select-indicator"><i class="fa-solid fa-check"></i></span>
        <div class="note-card-header">
          <div class="note-title-wrap">
            <h3 class="note-card-title">${this.escapeHtml(note.title || "Untitled")}</h3>
            ${note.category ? `<span class="note-badge">${note.category}</span>` : ""}
            ${hasPassword ? `<span class="note-locked-badge"><i class="fa-solid fa-lock-open"></i> ${this.t("noteUnlocked")}</span>` : ""}
          </div>
          <div class="note-actions-inline">
            <button type="button" class="note-card-copy-btn" title="${this.t("copy")}" data-action="copy" aria-label="${this.t("copy")}">
              <svg class="codev-copy-svg" style="width:14px;height:14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M4 16c-1.1 0-2-.9-2-2V5c0-1.66 1.34-3 3-3h9c1.1 0 2 .9 2 2"/></svg>
            </button>
            <button class="note-star-btn ${isStarred ? "starred" : ""}" title="Star" data-action="star">
              <i class="${starIconClass}"></i>
            </button>
            <button class="note-menu-btn" title="Options" data-action="menu">
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </button>
          </div>
        </div>
        <div class="note-card-body">
          ${this.renderNoteLinkPreviewHtml(note.linkPreview)}
          ${this.renderCardAttachments(note)}
          <div class="note-card-text">${this.formatNoteContent(note.content || "")}</div>
        </div>
        ${(() => {
          const raw = note.content || "";
          const lines = raw.split("\n").length;
          const hasAtt = Array.isArray(note.attachments) && note.attachments.length > 0;
          const isTrunc = hasAtt ? (raw.length > 75 || lines > 3) : (raw.length > 155 || lines > 5);
          return isTrunc ? '<div class="note-card-more-hint" aria-hidden="true">...</div>' : "";
        })()}
        <div class="note-card-footer">
          <span>${dateString}</span>
          ${note.pinned ? `<span title="Pinned" style="color:var(--primary);display:inline-flex;align-items:center;"><svg class="codev-ui-svg" style="width:14px;height:14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg></span>` : ""}
        </div>
      `;
    }

    card.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const imgEl = e.target.closest('[data-action="view-image"]')?.querySelector("img") || (e.target.tagName === "IMG" ? e.target : null);
      this.openContextMenu(e, note.id, null, imgEl?.src || null);
    });

    // Click on card opens editor (or toggles selection in multi-select mode)
    card.addEventListener("click", (e) => {
      if (this.isMultiSelectMode) {
        e.stopPropagation();
        this.toggleNoteSelection(note.id);
        return;
      }
      if (e.target.closest("a.note-inline-link, a.note-link-preview-card")) {
        e.stopPropagation();
        return;
      }
      const actionEl = e.target.closest("[data-action]");
      const action = actionEl?.dataset.action;
      if (action === "star") {
        e.stopPropagation();
        this.toggleStar(note.id);
      } else if (action === "copy") {
        e.stopPropagation();
        if (isLocked) {
          this.openUnlockModal(note.id, "copy-all");
          return;
        }
        const txt = `${note.title && note.title !== "Untitled" ? note.title + "\n\n" : ""}${note.content || ""}`.trim();
        if (txt) {
          navigator.clipboard?.writeText(txt).then(() => this.showToast(this.t("copiedSuccess"))).catch(() => this.showToast(this.t("copyFailed")));
        } else {
          const firstImg = note.attachments?.find(a => a.type === "image");
          if (firstImg) this.copyImageToClipboard(firstImg.dataUrl || `media:${firstImg.id}`);
        }
      } else if (action === "copy-image") {
        e.stopPropagation();
        const attId = actionEl.dataset.attId;
        const att = note.attachments?.find(a => a.id === attId);
        if (att) this.copyImageToClipboard(att.dataUrl || `media:${att.id}`);
      } else if (action === "menu") {
        e.stopPropagation();
        const menuBtn = e.target.closest(".note-menu-btn");
        this.openContextMenu(e, note.id, menuBtn);
      } else if (action === "play-voice") {
        e.stopPropagation();
        const attId = actionEl.dataset.attId;
        this.playVoiceNote(actionEl, attId);
      } else if (action === "view-image") {
        e.stopPropagation();
        const attId = actionEl.dataset.attId;
        const att = note.attachments?.find(a => a.id === attId);
        if (att) this.openAttachmentLightbox(att, note);
      } else {
        if (isLocked) {
          this.openUnlockModal(note.id);
        } else {
          this.openEditor(note.id);
        }
      }
    });

    return card;
  }

  // --- Context Menu Settings (Edit, Copy, Delete, Download) ---
  openContextMenu(event, noteId, triggerBtn = null, imgSrc = null) {
    this.activeContextMenuNoteId = noteId;
    this.noteMenu.dataset.view = "main";
    this.menuCopy.setAttribute("aria-expanded", "false");
    const isSel = Boolean(this.isMultiSelectMode && this.selectedNoteIds.has(noteId));
    if (this.menuSelectNote) {
      this.menuSelectNote.classList.toggle("active", isSel);
      this.menuSelectNote.title = this.t(isSel ? "unselectNote" : "selectNotes");
      const ico = this.menuSelectNote.querySelector("i");
      if (ico) ico.className = isSel ? "fa-solid fa-circle-check" : "fa-regular fa-circle-check";
    }
    const noteImage = this.notes.find(note => note.id === noteId)?.attachments?.find(item => item.type === "image");
    this.activeContextMenuImgSrc = imgSrc || noteImage?.dataUrl || (noteImage ? `media:${noteImage.id}` : null);
    if (this.menuCopyImg) this.menuCopyImg.hidden = !this.activeContextMenuImgSrc;
    if (triggerBtn) {
      const rect = triggerBtn.getBoundingClientRect();
      const isRtl = this.currentLanguage === "ar";
      if (isRtl) {
        this.noteMenu.style.left = `${rect.left}px`;
        this.noteMenu.style.right = "auto";
      } else {
        this.noteMenu.style.right = `${window.innerWidth - rect.right}px`;
        this.noteMenu.style.left = "auto";
      }
      this.noteMenu.style.top = `${rect.bottom + 6}px`;
    } else {
      const menuW = 190;
      const menuH = 180;
      const x = Math.min(event.clientX, window.innerWidth - menuW - 12);
      const y = Math.min(event.clientY, window.innerHeight - menuH - 12);
      this.noteMenu.style.left = `${Math.max(12, x)}px`;
      this.noteMenu.style.right = "auto";
      this.noteMenu.style.top = `${Math.max(12, y)}px`;
    }
    this.noteMenu.classList.add("show");
    this.clampContextMenuToViewport();
  }

  clampContextMenuToViewport() {
    const menuRect = this.noteMenu.getBoundingClientRect();
    if (menuRect.right > window.innerWidth - 8) {
      this.noteMenu.style.left = `${Math.max(8, window.innerWidth - menuRect.width - 8)}px`;
      this.noteMenu.style.right = "auto";
    } else if (menuRect.left < 8) {
      this.noteMenu.style.left = "8px";
      this.noteMenu.style.right = "auto";
    }
    if (menuRect.bottom > window.innerHeight - 8) {
      this.noteMenu.style.top = `${Math.max(8, window.innerHeight - menuRect.height - 8)}px`;
    } else if (menuRect.top < 8) {
      this.noteMenu.style.top = "8px";
    }
  }

  closeContextMenu() {
    this.noteMenu.classList.remove("show");
    this.noteMenu.dataset.view = "main";
    this.menuCopy.setAttribute("aria-expanded", "false");
    this.activeContextMenuNoteId = null;
    this.activeContextMenuImgSrc = null;
  }

  copyNoteField(mode) {
    const noteId = this.activeContextMenuNoteId;
    const note = this.notes.find(item => item.id === noteId);
    if (!note) return;
    this.closeContextMenu();
    if (note.password && !note._unlocked) {
      this.openUnlockModal(noteId, `copy-${mode}`);
      return;
    }
    const text = mode === "title" ? note.title || "" : mode === "content" ? note.content || "" : `${note.title || ""}\n\n${note.content || ""}`;
    navigator.clipboard.writeText(text).then(() => this.showToast(this.t("copiedSuccess"))).catch(() => this.showToast(this.t("copyFailed")));
  }

  async copyImageToClipboard(src) {
    let objectUrl = null;
    try {
      if (src?.startsWith("media:")) {
        const stored = await this.getMediaBlob(src.slice(6));
        if (typeof stored === "string") {
          src = stored;
        } else if (stored) {
          objectUrl = URL.createObjectURL(stored);
          src = objectUrl;
        }
      }
      if (!src || !navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
        this.showToast(this.t("imageCopyFailed"));
        return false;
      }
      let imgSrc = src;
      if (/^https?:/i.test(src)) {
        try {
          const resp = await fetch(src);
          if (resp.ok) {
            const rawBlob = await resp.blob();
            objectUrl = URL.createObjectURL(rawBlob);
            imgSrc = objectUrl;
          }
        } catch {}
      }
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imgSrc;
      });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      canvas.getContext("2d")?.drawImage(img, 0, 0);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("No blob");
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      this.showToast(this.t("imageCopied"));
      return true;
    } catch {
      this.showToast(this.t("imageCopyFailed"));
      return false;
    } finally {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    }
  }

  async copyContextImage() {
    await this.copyImageToClipboard(this.activeContextMenuImgSrc);
  }

  // --- Note Operations ---
  toggleStar(noteId) {
    const note = this.notes.find(n => n.id === noteId);
    if (note) {
      note.starred = !note.starred;
      this.saveNotes();
    this.render();
    }
  }

  toLightweightTrashEntry(note) {
    const slimAttachments = (note.attachments || []).map(att => {
      const keepInline = att.dataUrl && att.dataUrl.length <= 45000 ? att.dataUrl : "";
      return { ...att, dataUrl: keepInline };
    });
    const clone = { ...note, attachments: slimAttachments, trashedAt: new Date().toISOString() };
    delete clone._unlocked;
    return clone;
  }

  deleteNote(noteId) {
    const noteToDelete = this.notes.find(n => n.id === noteId);
    if (!noteToDelete) return;

    const noteIndex = this.notes.findIndex(n => n.id === noteId);
    this.lastDeletedNote = { note: { ...noteToDelete }, index: noteIndex };

    this.trashedNotes.unshift(this.toLightweightTrashEntry(noteToDelete));
    this.trashedNotes = this.trashedNotes.slice(0, 60);
    this.saveTrashedNotes();
    this.renderTrashList();

    this.notes = this.notes.filter(n => n.id !== noteId);
    this.selectedNoteIds.delete(noteId);
    this.saveNotes();
    this.render();
    this.closeContextMenu();

    this.showToast(this.t("deletedSuccess"), true);
  }

  toggleMultiSelect(forceState = null, initialNoteId = null) {
    const next = typeof forceState === "boolean" ? forceState : !this.isMultiSelectMode;
    this.isMultiSelectMode = next;
    if (!next) {
      this.selectedNoteIds.clear();
    } else if (initialNoteId) {
      this.selectedNoteIds.add(initialNoteId);
    }
    document.body.classList.toggle("multi-select-active", next);
    this.renderNotes();
  }

  toggleNoteSelection(noteId) {
    if (this.selectedNoteIds.has(noteId)) this.selectedNoteIds.delete(noteId);
    else this.selectedNoteIds.add(noteId);
    document.querySelectorAll(`[data-id="${noteId}"]`).forEach(el => {
      el.classList.toggle("is-selected", this.selectedNoteIds.has(noteId));
    });
    this.updateBulkSelectBar();
  }

  selectAllFilteredNotes() {
    const filtered = this.getFilteredNotes();
    const allSelected = filtered.length > 0 && filtered.every(n => this.selectedNoteIds.has(n.id));
    if (allSelected) this.selectedNoteIds.clear();
    else filtered.forEach(n => this.selectedNoteIds.add(n.id));
    this.renderNotes();
  }

  updateBulkSelectBar() {
    if (!this.bulkSelectBar) return;
    this.bulkSelectBar.hidden = !this.isMultiSelectMode;
    const count = this.selectedNoteIds.size;
    if (this.bulkSelectedCount) {
      this.bulkSelectedCount.textContent = this.currentLanguage === "ar" ? `تم تحديد ${count}` : `${count} selected`;
    }
    const disabled = count === 0;
    if (this.bulkDeleteBtn) this.bulkDeleteBtn.disabled = disabled;
    if (this.bulkStarBtn) this.bulkStarBtn.disabled = disabled;
    if (this.bulkCopyBtn) this.bulkCopyBtn.disabled = disabled;
    if (this.bulkMoveFolderBtn) this.bulkMoveFolderBtn.disabled = disabled;
  }

  starSelectedNotes() {
    if (!this.selectedNoteIds.size) return;
    const targetNotes = this.notes.filter(n => this.selectedNoteIds.has(n.id));
    const allStarred = targetNotes.every(n => n.starred);
    targetNotes.forEach(n => { n.starred = !allStarred; });
    this.saveNotes();
    this.render();
    this.showToast(this.t("starredBulkToast").replace("{n}", String(targetNotes.length)));
  }

  async copySelectedNotes() {
    if (!this.selectedNoteIds.size) return;
    const targetNotes = this.notes.filter(n => this.selectedNoteIds.has(n.id));
    const text = targetNotes
      .filter(n => !n.password || n._unlocked)
      .map(n => `${n.title && n.title !== "Untitled" ? n.title + "\n" : ""}${n.content || ""}`.trim())
      .filter(Boolean)
      .join("\n\n---\n\n");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      this.showToast(this.t("copiedSuccess"));
    } catch {
      this.showToast(this.t("copyFailed"));
    }
  }

  openBulkFolderMenu() {
    if (!this.bulkFolderMenu || !this.selectedNoteIds.size) return;
    const next = this.bulkFolderMenu.hidden;
    this.bulkFolderMenu.innerHTML = "";
    this.categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "context-item";
      btn.innerHTML = `<i class="fa-regular fa-folder"></i><span>${this.escapeHtml(cat)}</span>`;
      btn.addEventListener("click", () => {
        const count = this.selectedNoteIds.size;
        this.notes.forEach(n => {
          if (this.selectedNoteIds.has(n.id)) n.category = cat;
        });
        this.bulkFolderMenu.hidden = true;
        this.toggleMultiSelect(false);
        this.saveNotes();
        this.render();
        this.showToast(this.t("movedBulkToast").replace("{n}", String(count)).replace("{cat}", cat));
      });
      this.bulkFolderMenu.appendChild(btn);
    });
    this.bulkFolderMenu.hidden = !next;
  }

  deleteSelectedNotes() {
    if (!this.selectedNoteIds.size) return;
    const ids = new Set(this.selectedNoteIds);
    const removed = [];
    this.notes.forEach((n, idx) => {
      if (ids.has(n.id)) {
        removed.push({ note: { ...n }, index: idx });
        this.trashedNotes.unshift(this.toLightweightTrashEntry(n));
      }
    });
    this.trashedNotes = this.trashedNotes.slice(0, 60);
    this.saveTrashedNotes();
    this.renderTrashList();

    this.lastDeletedBulk = removed;
    this.lastDeletedNote = null;
    this.notes = this.notes.filter(n => !ids.has(n.id));
    this.selectedNoteIds.clear();
    this.isMultiSelectMode = false;
    document.body.classList.remove("multi-select-active");
    this.saveNotes();
    this.render();
    this.showToast(
      this.currentLanguage === "ar" ? `تم حذف ${removed.length} ملاحظات` : `Deleted ${removed.length} notes`,
      true
    );
  }

  async restoreTrashedNote(trashId) {
    const idx = this.trashedNotes.findIndex(t => t.id === trashId);
    if (idx === -1) return;
    const item = { ...this.trashedNotes[idx] };
    delete item.trashedAt;
    if (Array.isArray(item.attachments)) {
      for (const att of item.attachments) {
        if (!att.dataUrl) {
          const blob = await this.getMediaBlob(att.id);
          if (blob) att.dataUrl = blob;
        }
      }
    }
    this.trashedNotes.splice(idx, 1);
    this.saveTrashedNotes();
    this.notes.unshift(item);
    this.saveNotes();
    this.render();
    this.renderTrashList();
    this.showToast(this.t("restoredSuccess"));
  }

  async permanentlyDeleteTrashedNote(trashId) {
    const ok = await this.showConfirmDialog(this.t("trashConfirmTitle"), this.t("trashConfirmSingle"));
    if (!ok) return;
    this.trashedNotes = this.trashedNotes.filter(t => t.id !== trashId);
    this.saveTrashedNotes();
    this.renderTrashList();
  }

  async emptyTrash() {
    if (!this.trashedNotes.length) return;
    const ok = await this.showConfirmDialog(this.t("trashConfirmTitle"), this.t("trashConfirmAll"));
    if (!ok) return;
    this.trashedNotes = [];
    this.saveTrashedNotes();
    this.renderTrashList();
  }

  renderTrashList() {
    if (this.trashCountBadge) this.trashCountBadge.textContent = String(this.trashedNotes.length);
    if (!this.settingsTrashList) return;
    this.settingsTrashList.innerHTML = "";
    if (this.trashedNotes.length === 0) {
      const msg = document.createElement("div");
      msg.className = "trash-empty-msg";
      msg.textContent = this.t("trashEmptyMsg");
      this.settingsTrashList.appendChild(msg);
      return;
    }
    const headerBar = document.createElement("div");
    headerBar.style.cssText = "display:flex;justify-content:flex-end;margin-bottom:4px;";
    const emptyBtn = document.createElement("button");
    emptyBtn.type = "button";
    emptyBtn.className = "btn btn-danger btn-sm";
    emptyBtn.textContent = this.t("trashEmptyAll");
    emptyBtn.addEventListener("click", () => this.emptyTrash());
    headerBar.appendChild(emptyBtn);
    this.settingsTrashList.appendChild(headerBar);

    this.trashedNotes.forEach(item => {
      const row = document.createElement("div");
      row.className = "trash-item-card";
      const snippet = (item.content || "").replace(/\s+/g, " ").slice(0, 60) || item.category || "";
      row.innerHTML = `
        <div class="trash-item-info">
          <strong>${this.escapeHtml(item.title || this.t("noteTitlePlaceholder"))}</strong>
          <small>${this.escapeHtml(snippet)}</small>
        </div>
        <div class="trash-item-actions">
          <button type="button" class="btn btn-secondary btn-sm trash-restore-btn">${this.t("trashRestore")}</button>
          <button type="button" class="btn btn-danger btn-sm trash-perm-btn" title="${this.t("trashDeleteForever")}"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      `;
      row.querySelector(".trash-restore-btn").addEventListener("click", () => this.restoreTrashedNote(item.id));
      row.querySelector(".trash-perm-btn").addEventListener("click", () => this.permanentlyDeleteTrashedNote(item.id));
      this.settingsTrashList.appendChild(row);
    });
  }

  undoDelete() {
    // 0. If bulk notes were deleted
    if (Array.isArray(this.lastDeletedBulk) && this.lastDeletedBulk.length) {
      const restoredIds = new Set();
      this.lastDeletedBulk.sort((a, b) => a.index - b.index).forEach(({ note, index }) => {
        restoredIds.add(note.id);
        this.notes.splice(Math.min(index, this.notes.length), 0, note);
      });
      this.trashedNotes = this.trashedNotes.filter(t => !restoredIds.has(t.id));
      this.saveTrashedNotes();
      this.renderTrashList();
      this.lastDeletedBulk = null;
      this.saveNotes();
      this.render();
      this.hideToast();
      this.showToast(this.t("restoredSuccess"), false);
      return;
    }

    // 1. If what was deleted is a folder
    if (this.lastDeletedCategory) {
      const { name, index, affectedNotes } = this.lastDeletedCategory;

      if (index >= 0 && index <= this.categories.length) {
        this.categories.splice(index, 0, name);
      } else {
        this.categories.push(name);
      }

      // Restore original folder assignment on affected notes
      if (Array.isArray(affectedNotes)) {
        this.notes.forEach(n => {
          if (affectedNotes.includes(n.id)) {
            n.category = name;
          }
        });
      }

      this.lastDeletedCategory = null;
      this.saveCategories();
      this.saveNotes();
      this.render();
      this.updateModalCategories();
      this.hideToast();
      this.showToast(this.t("restoredSuccess"), false);
      return;
    }

    // 2. If what was deleted is a note
    if (this.lastDeletedNote) {
      const { note, index } = this.lastDeletedNote;
      this.trashedNotes = this.trashedNotes.filter(t => t.id !== note.id);
      this.saveTrashedNotes();
      this.renderTrashList();

      // Restore note at its previous position
      if (index >= 0 && index <= this.notes.length) {
        this.notes.splice(index, 0, note);
      } else {
        this.notes.unshift(note);
      }

      this.lastDeletedNote = null;
      this.saveNotes();
      this.render();
      this.hideToast();
      this.showToast(this.t("restoredSuccess"), false);
    }
  }

  downloadNoteTxt(note) {
    const text = `${note.title}\n\nCategory: ${note.category}\nDate: ${new Date(note.createdAt).toLocaleString()}\n\n${note.content}`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const filename = `${(note.title || "note").replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, "_")}.txt`;
    this.downloadFileWithPicker(blob, filename);
    this.closeContextMenu();
  }

  // --- Editor Modal ---
  setEditorFullPage(enabled) {
    const isFull = Boolean(enabled);
    this.editorModal?.classList.toggle("is-full-page", isFull);
    document.body.classList.toggle("note-page-active", isFull);
    if (this.modalExpandPageBtn) {
      const ico = this.modalExpandPageBtn.querySelector("i");
      if (ico) ico.className = isFull ? "fa-solid fa-down-left-and-up-right-to-center" : "fa-solid fa-up-right-and-down-left-from-center";
      this.modalExpandPageBtn.title = isFull
        ? (this.currentLanguage === "ar" ? "فتح كنافذة" : "Open as modal")
        : (this.currentLanguage === "ar" ? "فتح في صفحة مستقلة" : "Open as page");
    }
  }

  openEditor(noteId = null, pushRoute = true, opts = {}) {
    this.closeContextMenu();
    this.updateModalCategories();
    this.editingNoteId = noteId;
    this.setEditorFullPage(opts?.fullPage !== false);
    if (this.modalOptionsBtn) this.modalOptionsBtn.hidden = !noteId;
    if (noteId && pushRoute) this.pushRouteForNote(noteId);

    // Reset password field to password type
    if (this.notePasswordInput) {
      this.notePasswordInput.type = "password";
      this.notePasswordInput.style.display = "";
    }
    if (this.togglePwdVisibilityBtn) {
      this.togglePwdVisibilityBtn.style.display = "";
      const icon = this.togglePwdVisibilityBtn.querySelector("i");
      if (icon) icon.className = "fa-regular fa-eye";
    }
    this.editorPwdBanner?.classList.remove("active");
    this.togglePasswordBarBtn?.classList.remove("active");

    if (noteId) {
      const note = this.notes.find(n => n.id === noteId);
      if (!note) return;
      this.noteTitleInput.value = note.title || "";
      this.setEditorText(this.noteContentInput, note.content || "");
      this.noteCategorySelect.value = note.category || (this.categories[0] || "General");
      this.selectedColor = note.color || "default";
      this.isStarred = !!note.starred;
      this.isPinned = !!note.pinned;
      this.notePasswordInput.value = note.password || "";
      this.currentAttachments = Array.isArray(note.attachments) ? [...note.attachments] : [];
      this.selectedBg = note.bgImage || "none";
      this.customBgData = note.bgCustom || null;
    } else {
      this.noteTitleInput.value = "";
      this.setEditorText(this.noteContentInput, "");
      this.noteCategorySelect.value = this.categories.includes(this.currentFilter) ? this.currentFilter : (this.categories[0] || "General");
      this.selectedColor = "default";
      this.isStarred = false;
      this.isPinned = false;
      this.notePasswordInput.value = "";
      this.currentAttachments = [];
      this.selectedBg = "none";
      this.customBgData = null;
    }
    this.renderCategoryPicker();
    // Update active bg dot
    if (this.bgDots) {
      this.bgDots.forEach(dot => {
        dot.classList.toggle("active", dot.dataset.bg === this.selectedBg);
      });
    }
    if (this.bgCustomUploadBtn) {
      this.bgCustomUploadBtn.classList.toggle("active", this.selectedBg === "custom");
      if (this.bgSolidColorBtn) {
        const isSolid = this.selectedBg === "solid" && this.customBgData;
        this.bgSolidColorBtn.classList.toggle("active", Boolean(isSolid));
        const thumb = this.bgSolidColorBtn.querySelector(".bg-thumb");
        if (thumb) thumb.style.background = isSolid ? this.customBgData : "";
        if (isSolid && this.bgSolidColorInput) this.bgSolidColorInput.value = this.customBgData;
      }
    }
    const noteHasPassword = Boolean(noteId && this.notePasswordInput?.value);
    this.editorPwdBanner?.classList.toggle("active", noteHasPassword);
    this.togglePasswordBarBtn?.classList.toggle("active", noteHasPassword);
    this.renderEditorAttachments();

    // Set color dots
    this.colorDots.forEach(dot => {
      dot.classList.toggle("active", dot.dataset.color === this.selectedColor);
    });
    this.updateEditorPreview();
    this.palettePopover?.classList.remove("active");
    this.paletteTriggerBtn?.setAttribute("aria-expanded", "false");
    const openNoteObj = noteId ? this.notes.find(n => n.id === noteId) : null;
    this.pendingReminderAt = openNoteObj?.reminderAt || null;
    if (this.editorReminderInput) {
      this.editorReminderInput.value = this.pendingReminderAt ? this.toLocalDatetimeInput(this.pendingReminderAt) : "";
    }
    if (this.editorReminderPopover) this.editorReminderPopover.hidden = true;
    this.editorReminderBtn?.classList.toggle("has-reminder", Boolean(this.pendingReminderAt));

    this.updateModalBadges();
    this.updateTextStats();
    this.editorModal.classList.add("active");
    this.saveEditorDraft();
    setTimeout(() => this.noteTitleInput.focus(), 100);
  }

  updateEditorPreview() {
    const card = this.editorModal?.querySelector(".editor-modal-card");
    if (!card) return;
    card.dataset.color = this.selectedColor || "default";

    if (this.selectedBg === "solid" && this.customBgData) {
      card.removeAttribute("data-bg");
      card.classList.add("has-custom-editor-bg");
      card.style.setProperty("background", this.customBgData, "important");
      this.saveEditorDraft();
      return;
    }
    if (this.selectedBg === "custom" && this.customBgData) {
      card.removeAttribute("data-bg");
      card.classList.add("has-custom-editor-bg");
      card.style.setProperty(
        "background",
        `linear-gradient(rgba(16, 20, 25, 0.62), rgba(16, 20, 25, 0.76)), url(${JSON.stringify(this.customBgData)}) center / cover no-repeat`,
        "important"
      );
      this.saveEditorDraft();
      return;
    }

    card.classList.remove("has-custom-editor-bg");
    card.style.removeProperty("background");
    if (this.selectedBg && this.selectedBg !== "none") {
      card.dataset.bg = this.selectedBg;
    } else {
      card.removeAttribute("data-bg");
    }
    this.saveEditorDraft();
  }

  updateModalBadges() {
    this.modalStarIcon.className = this.isStarred ? "fa-solid fa-star text-warning" : "fa-regular fa-star";
    this.modalStarBtn.classList.toggle("active", this.isStarred);

    this.modalPinIcon.style.color = this.isPinned ? "var(--primary)" : "";
    this.modalPinBtn.classList.toggle("active", this.isPinned);
  }

  updateTextStats() {
    if (this.noteContentInput && this.noteContentInput.textContent === "" && !this.noteContentInput.querySelector("hr, ul, ol, table, pre, blockquote, h1, h2, h3")) {
      this.noteContentInput.innerHTML = "";
    }
    const text = this.getEditorText(this.noteContentInput) || "";
    const charCount = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    this.charCount.textContent = `${charCount} ${this.t("chars")}`;
    this.wordCount.textContent = `${words} ${this.t("words")}`;
    clearTimeout(this._draftSaveTimer);
    this._draftSaveTimer = setTimeout(() => this.saveEditorDraft(), 250);
  }

  closeEditor(restoreRoute = true) {
    // If a note with a password was opened/unlocked, relock it when closing editor
    if (this.editingNoteId) {
      const note = this.notes.find(n => n.id === this.editingNoteId);
      if (note && note.password) {
        delete note._unlocked;
        this.renderNotes();
      }
      if (restoreRoute) this.pushRouteForFilter(this.currentFilter);
    }
    this.stopVoiceRecording(false);
    this.closeEditorAiPopover();
    this.setEditorFullPage(false);
    this.editorModal.classList.remove("active");
    this.editingNoteId = null;
    this.editingChatNoteId = null;
    this.pendingReminderAt = null;
    this.pendingChatReminderAt = null;
    this._mediaBlobCache = new Map();
    this._videoThumbCache = new Map();
    this._videoThumbPending = new Map();
    this.currentAttachments = [];
    this.clearEditorDraft();
  }

  restoreSectionCollapseState() {
    const catCollapsed = localStorage.getItem("note_categories_collapsed") === "true";
    if (this.toggleCategoriesBtn && this.categoriesNav) {
      this.toggleCategoriesBtn.setAttribute("aria-expanded", String(!catCollapsed));
      this.categoriesNav.hidden = catCollapsed;
    }
    const recentCollapsed = localStorage.getItem("note_recent_collapsed") === "true";
    if (this.toggleRecentBtn && this.recentNotesNav) {
      this.toggleRecentBtn.setAttribute("aria-expanded", String(!recentCollapsed));
      this.recentNotesNav.hidden = recentCollapsed;
    }
  }

  syncSavedFilterUI() {
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(b => b.classList.remove("active"));
    if (this.currentFilter === "library") {
      this.libraryBtn?.classList.add("active");
      this.libraryBtn?.setAttribute("aria-pressed", "true");
    } else {
      this.libraryBtn?.classList.remove("active");
      this.libraryBtn?.setAttribute("aria-pressed", "false");
      if (["all", "starred", "pinned", "locked"].includes(this.currentFilter)) {
        document.querySelector(`.sidebar-nav .nav-item[data-filter="${this.currentFilter}"]`)?.classList.add("active");
      }
    }
    this.libraryFilters?.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mediaFilter === this.mediaFilter);
    });
  }

  saveEditorDraft() {
    if (this.isRestoringDraft || !this.editorModal?.classList.contains("active")) return;
    try {
      const draft = {
        editingNoteId: this.editingNoteId || null,
        title: this.noteTitleInput?.value || "",
        content: this.getEditorText(this.noteContentInput) || "",
        category: this.noteCategorySelect?.value || "",
        color: this.selectedColor || "default",
        bgImage: this.selectedBg || "none",
        bgCustom: this.customBgData || null,
        starred: Boolean(this.isStarred),
        pinned: Boolean(this.isPinned),
        password: this.notePasswordInput?.value || "",
        attachments: Array.isArray(this.currentAttachments) ? this.currentAttachments : []
      };
      localStorage.setItem("note_editor_draft", JSON.stringify(draft));
    } catch {
      try {
        const minimalDraft = {
          editingNoteId: this.editingNoteId || null,
          title: this.noteTitleInput?.value || "",
          content: this.getEditorText(this.noteContentInput) || "",
          category: this.noteCategorySelect?.value || "",
          color: this.selectedColor || "default",
          bgImage: this.selectedBg === "custom" ? "none" : (this.selectedBg || "none"),
          bgCustom: this.selectedBg === "solid" ? (this.customBgData || null) : null,
          starred: Boolean(this.isStarred),
          pinned: Boolean(this.isPinned),
          password: this.notePasswordInput?.value || "",
          attachments: []
        };
        localStorage.setItem("note_editor_draft", JSON.stringify(minimalDraft));
      } catch {}
    }
  }

  clearEditorDraft() {
    localStorage.removeItem("note_editor_draft");
  }

  restoreEditorDraft() {
    try {
      const raw = localStorage.getItem("note_editor_draft");
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (!draft || typeof draft !== "object") return;
      this.isRestoringDraft = true;
      try {
        this.openEditor(draft.editingNoteId || null);
      } finally {
        this.isRestoringDraft = false;
      }
      this.noteTitleInput.value = draft.title || "";
      this.setEditorText(this.noteContentInput, draft.content || "");
      if (draft.category && this.categories.includes(draft.category)) {
        this.noteCategorySelect.value = draft.category;
        this.renderCategoryPicker();
      }
      this.selectedColor = draft.color || "default";
      this.selectedBg = draft.bgImage || "none";
      this.customBgData = draft.bgCustom || null;
      this.isStarred = Boolean(draft.starred);
      this.isPinned = Boolean(draft.pinned);
      this.notePasswordInput.value = draft.password || "";
      this.currentAttachments = Array.isArray(draft.attachments) ? draft.attachments : [];
      this.colorDots.forEach(dot => dot.classList.toggle("active", dot.dataset.color === this.selectedColor));
      this.bgDots?.forEach(dot => dot.classList.toggle("active", dot.dataset.bg === this.selectedBg));
      if (this.bgCustomUploadBtn) this.bgCustomUploadBtn.classList.toggle("active", this.selectedBg === "custom");
      if (this.bgSolidColorBtn) {
        const isSolid = this.selectedBg === "solid" && this.customBgData;
        this.bgSolidColorBtn.classList.toggle("active", Boolean(isSolid));
        const thumb = this.bgSolidColorBtn.querySelector(".bg-thumb");
        if (thumb) thumb.style.background = isSolid ? this.customBgData : "";
        if (isSolid && this.bgSolidColorInput) this.bgSolidColorInput.value = this.customBgData;
      }
      const hasPwd = Boolean(draft.password);
      this.editorPwdBanner?.classList.toggle("active", hasPwd);
      this.togglePasswordBarBtn?.classList.toggle("active", hasPwd);
      this.renderEditorAttachments();
      this.updateEditorPreview();
      this.updateModalBadges();
      this.updateTextStats();
    } catch {
      this.clearEditorDraft();
    }
  }

  saveCurrentNote(skipFirstNotePrompt = false) {
    const title = this.noteTitleInput.value.trim();
    const content = this.getEditorText(this.noteContentInput).trim();
    const password = this.notePasswordInput.value.trim();

    if (!title && !content && !(this.currentAttachments && this.currentAttachments.length)) {
      this.closeEditor();
      return;
    }
    if (!skipFirstNotePrompt && !this.editingNoteId && this.requestFirstNoteChoice(() => this.saveCurrentNote(true))) return;

    const now = new Date().toISOString();

    if (this.editingNoteId) {
      // Update
      const index = this.notes.findIndex(n => n.id === this.editingNoteId);
      if (index !== -1) {
        this.notes[index] = {
          ...this.notes[index],
          title: title || "Untitled",
          content,
          category: this.noteCategorySelect.value,
          color: this.selectedColor,
          starred: this.isStarred,
          pinned: this.isPinned,
          reminderAt: this.pendingReminderAt || null,
          reminderFired: this.pendingReminderAt && this.pendingReminderAt === this.notes[index].reminderAt
            ? Boolean(this.notes[index].reminderFired)
            : false,
          password: password || null,
          attachments: this.currentAttachments || [],
          bgImage: this.selectedBg,
          bgCustom: this.customBgData,
          updatedAt: now
        };
        // Always ensure protected notes lock immediately on save
        delete this.notes[index]._unlocked;
      }
    } else {
      // Create new
      const newNote = {
        id: "note_" + Date.now() + "_" + Math.random().toString(36).substr(2, 6),
        title: title || "Untitled",
        content,
        category: this.noteCategorySelect.value,
        color: this.selectedColor,
        starred: this.isStarred,
        pinned: this.isPinned,
        reminderAt: this.pendingReminderAt || null,
        reminderFired: false,
        password: password || null,
        attachments: this.currentAttachments || [],
        bgImage: this.selectedBg,
        bgCustom: this.customBgData,
        createdAt: now,
        updatedAt: now
      };
      // Locked by default
      delete newNote._unlocked;
      this.notes.unshift(newNote);
    }

    this.touchCategory(this.noteCategorySelect.value);
    this._forceChatScroll = true;
    this.saveNotes();
    this.updateReminderBeacon?.();
    this.closeEditor();
    this.render();
    this.showToast(this.t("savedSuccess"));
  }

  toLocalDatetimeInput(iso) {
    try {
      const d = new Date(iso);
      const off = d.getTimezoneOffset();
      return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
    } catch {
      return "";
    }
  }

  scrollToAndHighlightNote(noteId) {
    const note = this.notes.find(n => String(n.id) === String(noteId));
    if (!note) return;
    if (this.currentFilter === "library" || (this.currentFilter !== "all" && this.currentFilter !== "pinned" && note.category !== this.currentFilter)) {
      this.currentFilter = "all";
      this.syncSavedFilterUI();
      this.renderCategoriesNav();
      this.renderNotes();
    }
    requestAnimationFrame(() => {
      if (this.chatMode) {
        this.jumpToChatBubble(note.id);
      } else {
        const card = this.notesGrid?.querySelector(`.note-card[data-id="${CSS.escape(String(note.id))}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.remove("is-jump-highlight");
          void card.offsetWidth;
          card.classList.add("is-jump-highlight");
          setTimeout(() => card.classList.remove("is-jump-highlight"), 2100);
        }
      }
    });
  }

  async requestReminderPermission(silent = false) {
    if (!("Notification" in window)) return "unsupported";
    if (Notification.permission === "granted") return "granted";
    if (Notification.permission === "denied") return "denied";
    try {
      const perm = await Notification.requestPermission();
      if (perm === "granted" && !silent) this.showToast(this.t("enableNotificationsHint"));
      return perm;
    } catch {
      return "default";
    }
  }

  startReminderEngine() {
    this.editorReminderBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.editorReminderPopover) return;
      const next = this.editorReminderPopover.hidden;
      this.editorReminderPopover.hidden = !next;
      this.editorReminderBtn.setAttribute("aria-expanded", String(next));
      if (next && this.editorReminderInput && !this.editorReminderInput.value) {
        this.editorReminderInput.value = this.toLocalDatetimeInput(Date.now() + 3600000);
      }
    });
    document.querySelectorAll("[data-rem-offset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mins = Number(btn.dataset.remOffset) || 60;
        if (this.editorReminderInput) this.editorReminderInput.value = this.toLocalDatetimeInput(Date.now() + mins * 60000);
      });
    });
    document.querySelector("[data-rem-preset='tomorrow9']")?.addEventListener("click", () => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
      if (this.editorReminderInput) this.editorReminderInput.value = this.toLocalDatetimeInput(d.toISOString());
    });
    this.editorReminderSaveBtn?.addEventListener("click", async () => {
      const val = this.editorReminderInput?.value;
      if (val) {
        this.pendingReminderAt = new Date(val).toISOString();
        this.editorReminderBtn?.classList.add("has-reminder");
        await this.requestReminderPermission();
      }
      if (this.editorReminderPopover) this.editorReminderPopover.hidden = true;
    });
    this.editorReminderClearBtn?.addEventListener("click", () => {
      this.pendingReminderAt = null;
      if (this.editorReminderInput) this.editorReminderInput.value = "";
      this.editorReminderBtn?.classList.remove("has-reminder");
      if (this.editorReminderPopover) this.editorReminderPopover.hidden = true;
    });

    // Chat Reminder Modal
    this.chatReminderBtn?.addEventListener("click", () => {
      if (this.chatAttachMenu) this.chatAttachMenu.hidden = true;
      if (this.chatReminderInput && !this.chatReminderInput.value) {
        this.chatReminderInput.value = this.toLocalDatetimeInput(Date.now() + 3600000);
      }
      this.chatReminderModal?.classList.add("active");
    });
    this.chatReminderCloseBtn?.addEventListener("click", () => this.chatReminderModal?.classList.remove("active"));
    document.querySelectorAll("[data-chat-rem-offset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mins = Number(btn.dataset.chatRemOffset) || 60;
        if (this.chatReminderInput) this.chatReminderInput.value = this.toLocalDatetimeInput(Date.now() + mins * 60000);
      });
    });
    document.querySelector("[data-chat-rem-preset='tomorrow9']")?.addEventListener("click", () => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
      if (this.chatReminderInput) this.chatReminderInput.value = this.toLocalDatetimeInput(d.toISOString());
    });
    this.chatReminderSaveBtn?.addEventListener("click", async () => {
      const val = this.chatReminderInput?.value;
      if (val) {
        this.pendingChatReminderAt = new Date(val).toISOString();
        await this.requestReminderPermission();
      }
      this.chatReminderModal?.classList.remove("active");
    });
    this.chatReminderClearBtn?.addEventListener("click", () => {
      this.pendingChatReminderAt = null;
      if (this.chatReminderInput) this.chatReminderInput.value = "";
      this.chatReminderModal?.classList.remove("active");
    });

    this.reminderBeaconBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.reminderBeaconPanel) return;
      this.reminderBeaconPanel.hidden = !this.reminderBeaconPanel.hidden;
    });

    // Re-prompt politely on visit if user previously left permission undecided and has active reminders
    const hasActiveReminders = this.notes.some(n => n.reminderAt);
    if (hasActiveReminders && "Notification" in window && Notification.permission === "default") {
      setTimeout(() => this.requestReminderPermission(true), 2200);
    }

    this.checkDueReminders();
    setInterval(() => this.checkDueReminders(), 20000);
  }

  checkDueReminders() {
    const now = Date.now();
    let changed = false;
    this.notes.forEach(note => {
      if (!note.reminderAt || note.reminderFired) return;
      const ts = new Date(note.reminderAt).getTime();
      if (Number.isFinite(ts) && ts <= now) {
        note.reminderFired = true;
        changed = true;
        const body = (note.content || note.title || this.t("reminderLabel")).slice(0, 120);
        const title = note.title && note.title !== "Untitled" ? note.title : this.t("reminderDueTitle");
        this.showToast(`🔔 ${title}: ${body}`);
        if ("Notification" in window && Notification.permission === "granted") {
          navigator.serviceWorker?.ready?.then(reg => {
            reg.showNotification(title, { body, icon: "./logo.svg", tag: note.id });
          }).catch(() => {
            try { new Notification(title, { body, icon: "./logo.svg" }); } catch {}
          });
        }
      }
    });
    if (changed) this.saveNotes();
    this.updateReminderBeacon();
  }

  updateReminderBeacon() {
    if (!this.reminderBeaconWrap || !this.reminderBeaconPanel || !this.reminderBeaconBadge) return;
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    const active = this.notes.filter(n => n.reminderAt && new Date(n.reminderAt).getTime() <= endOfToday.getTime());
    this.reminderBeaconWrap.hidden = active.length === 0;
    if (active.length === 0) return;
    this.reminderBeaconBadge.textContent = String(active.length);
    this.reminderBeaconPanel.innerHTML = "";
    active.forEach(note => {
      const row = document.createElement("div");
      row.className = "reminder-panel-item";
      const label = (note.title && note.title !== "Untitled" ? note.title : note.content || this.t("reminderLabel")).slice(0, 42);
      const timeTxt = new Date(note.reminderAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
      row.innerHTML = `<div><strong>${this.escapeHtml(label)}</strong><small>${timeTxt}</small></div><button type="button" class="btn btn-secondary btn-sm" data-dismiss-rem="${this.escapeHtml(note.id)}"><i class="fa-solid fa-check"></i></button>`;
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-dismiss-rem]")) {
          e.stopPropagation();
          note.reminderAt = null;
          note.reminderFired = false;
          this.saveNotes();
          this.render();
          this.updateReminderBeacon();
          return;
        }
        this.reminderBeaconPanel.hidden = true;
        this.scrollToAndHighlightNote(note.id);
      });
      this.reminderBeaconPanel.appendChild(row);
    });
  }

  // --- Password Unlock System ---
  openUnlockModal(noteId, action = "edit") {
    this.pendingUnlockNoteId = noteId;
    this.pendingUnlockAction = action; // 'edit', 'copy', 'download'
    this.unlockPasswordInput.value = "";
    this.unlockModal.classList.add("active");
    setTimeout(() => this.unlockPasswordInput.focus(), 150);
  }

  closeUnlockModal() {
    this.unlockModal.classList.remove("active");
    this.pendingUnlockNoteId = null;
    this.pendingUnlockAction = null;
  }

  handleUnlockSubmit() {
    if (!this.pendingUnlockNoteId) return;

    const note = this.notes.find(n => n.id === this.pendingUnlockNoteId);
    if (!note) {
      this.closeUnlockModal();
      return;
    }

    const entered = this.unlockPasswordInput.value.trim();
    if (entered === note.password) {
      const targetNoteId = this.pendingUnlockNoteId;
      const action = this.pendingUnlockAction || "edit";
      this.closeUnlockModal();

      if (action.startsWith("copy-")) {
        const mode = action.slice(5);
        const text = mode === "title" ? note.title || "" : mode === "content" ? note.content || "" : `${note.title || ""}\n\n${note.content || ""}`;
        navigator.clipboard.writeText(text).then(() => this.showToast(this.t("copiedSuccess"))).catch(() => this.showToast(this.t("copyFailed")));
      } else if (action === "download") {
        this.downloadNoteTxt(note);
      } else {
        // Edit action
        note._unlocked = true;
    this.render();
        this.showToast(this.t("noteUnlocked"));
        this.openEditor(targetNoteId);
      }
    } else {
      this.showToast(this.t("wrongPassword"));
      this.unlockPasswordInput.value = "";
      this.unlockPasswordInput.focus();
    }
  }

  // --- Backup & Restore (JSON Export/Import) ---
  exportBackup() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.notes, null, 2));
    const downloadAnchor = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `CodevNotes_Backup_${date}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    this.showToast("Backup exported successfully!");
  }

  importBackup(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          this.notes = imported;
          this.saveNotes();
    this.render();
          this.showToast(this.t("restoredSuccess"));
        } else {
          this.showToast(this.t("invalidBackupFile"));
        }
      } catch (err) {
        this.showToast(this.t("invalidBackupFile"));
      }
    };
    reader.readAsText(file);
    event.target.value = ""; // Reset input
  }

  // --- Toast Notification with Undo ---
  showToast(message, showUndo = false) {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }

    this.toastMessage.textContent = message;

    if (showUndo) {
      this.toastUndoBtn.style.display = "inline-flex";
      this.toastUndoText.textContent = this.t("undo");
      this.toastIcon.className = "fa-solid fa-trash-can text-danger";
    } else {
      this.toastUndoBtn.style.display = "none";
      this.toastIcon.className = "fa-solid fa-circle-check text-success";
    }

    // Give 5 seconds if Undo is enabled, otherwise 3 seconds
    const duration = showUndo ? 5000 : 3000;
    this.toast.style.setProperty("--toast-dur", `${duration}ms`);
    this.toast.classList.remove("show");
    void this.toast.offsetWidth;
    this.toast.classList.add("show");
    this.toastTimer = setTimeout(() => {
      this.hideToast();
    }, duration);
  }

  hideToast() {
    this.toast.classList.remove("show");
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }

  // Helper Escape HTML
  escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // FEATURE 1: SMART LISTS & AUTO-BULLETS
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  setupAutoFormatting() {
    if (this.noteContentInput) {
      this.attachAutoFormatting(this.noteContentInput, () => this.updateTextStats());
    }
    if (this.chatInput) {
      this.attachAutoFormatting(this.chatInput, () => {
        this.chatInput.style.height = "auto";
        this.chatInput.style.height = `${Math.min(this.chatInput.scrollHeight, 160)}px`;
      });
    }
  }

  getEditorText(el) {
    if (!el) return "";
    if ("value" in el && !el.isContentEditable) return el.value || "";
    return this.editorHtmlToMarkdown(el);
  }

  setEditorText(el, md) {
    if (!el) return;
    if ("value" in el && !el.isContentEditable) {
      el.value = md || "";
      return;
    }
    el.innerHTML = this.markdownToEditorHtml(md || "");
    if (el === this.chatInput) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
      el.style.overflowY = el.scrollHeight > 160 ? "auto" : "hidden";
      this.updateChatSendButtonState();
    }
  }

  inlineNodesToMd(node) {
    if (!node) return "";
    if (node.nodeType === 3) {
      return node.textContent.replace(/\u00A0/g, " ");
    }
    if (node.nodeType !== 1) return "";
    const tag = node.tagName.toUpperCase();
    if (tag === "BR") return "\n";
    let inner = "";
    node.childNodes.forEach(child => {
      inner += this.inlineNodesToMd(child);
    });
    if (tag === "STRONG" || tag === "B") {
      if (!inner.trim()) return inner;
      if (inner.startsWith("*") && inner.endsWith("*") && !inner.startsWith("**")) {
        return `***${inner.slice(1, -1)}***`;
      }
      return `**${inner}**`;
    }
    if (tag === "EM" || tag === "I") {
      if (!inner.trim()) return inner;
      if (inner.startsWith("**") && inner.endsWith("**")) {
        return `***${inner.slice(2, -2)}***`;
      }
      return `*${inner}*`;
    }
    if (tag === "U" && inner.trim()) {
      return `<u>${inner}</u>`;
    }
    if ((tag === "S" || tag === "STRIKE" || tag === "DEL") && inner.trim()) {
      return `~~${inner}~~`;
    }
    if (tag === "CODE" && inner.trim()) {
      return `\`${inner.replace(/`/g, "")}\``;
    }
    if (tag === "A") {
      const href = node.getAttribute("href") || "";
      if (href && inner.trim() && inner.trim() !== href) {
        return `[${inner}](${href})`;
      }
      return inner || href;
    }
    return inner;
  }

  tableToMarkdown(tableEl) {
    const rows = Array.from(tableEl.querySelectorAll("tr"));
    if (!rows.length) return "";
    const mdRows = rows.map(tr => {
      const cells = Array.from(tr.querySelectorAll("th, td")).map(c => {
        let txt = "";
        c.childNodes.forEach(ch => { txt += this.inlineNodesToMd(ch); });
        return txt.replace(/\n+/g, " ").replace(/\|/g, "\\|").trim() || " ";
      });
      return `| ${cells.join(" | ")} |`;
    });
    const colCount = Math.max(1, rows[0].querySelectorAll("th, td").length);
    const sep = `| ${Array(colCount).fill("---").join(" | ")} |`;
    return [mdRows[0], sep, ...mdRows.slice(1)].join("\n");
  }

  editorHtmlToMarkdown(el) {
    if (!el) return "";
    const lines = [];
    let inlineBuffer = "";
    const flushInline = () => {
      if (inlineBuffer !== "") {
        lines.push(inlineBuffer.replace(/\n+$/, ""));
        inlineBuffer = "";
      }
    };

    el.childNodes.forEach(node => {
      if (node.nodeType === 3) {
        inlineBuffer += node.textContent.replace(/\u00A0/g, " ");
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (tag === "TABLE" || (tag === "DIV" && node.classList.contains("note-table-wrap") && node.querySelector("table"))) {
        flushInline();
        const tbl = tag === "TABLE" ? node : node.querySelector("table");
        if (tbl) lines.push(this.tableToMarkdown(tbl));
      } else if (tag === "PRE") {
        flushInline();
        const codeTxt = (node.textContent || "").replace(/\u00A0/g, " ").replace(/\n+$/, "");
        lines.push("```\n" + codeTxt + "\n```");
      } else if (tag === "BLOCKQUOTE") {
        flushInline();
        let txt = "";
        node.childNodes.forEach(c => { txt += this.inlineNodesToMd(c); });
        txt.split("\n").forEach(l => lines.push("> " + l));
      } else if (tag === "H1" || tag === "H2" || tag === "H3") {
        flushInline();
        const prefix = tag === "H1" ? "# " : (tag === "H2" ? "## " : "### ");
        let txt = "";
        node.childNodes.forEach(c => { txt += this.inlineNodesToMd(c); });
        lines.push(prefix + txt.replace(/\n+$/, ""));
      } else if (tag === "HR") {
        flushInline();
        lines.push("---");
      } else if (tag === "UL") {
        flushInline();
        node.querySelectorAll(":scope > li").forEach(li => {
          let txt = "";
          li.childNodes.forEach(c => { txt += this.inlineNodesToMd(c); });
          lines.push("• " + txt.replace(/\n+$/, ""));
        });
      } else if (tag === "OL") {
        flushInline();
        let idx = 1;
        node.querySelectorAll(":scope > li").forEach(li => {
          let txt = "";
          li.childNodes.forEach(c => { txt += this.inlineNodesToMd(c); });
          lines.push(`${idx}. ` + txt.replace(/\n+$/, ""));
          idx++;
        });
      } else if (tag === "DIV" || tag === "P") {
        flushInline();
        let txt = "";
        node.childNodes.forEach(c => { txt += this.inlineNodesToMd(c); });
        lines.push(txt.replace(/\n+$/, ""));
      } else if (tag === "BR") {
        if (inlineBuffer !== "") {
          flushInline();
        } else {
          lines.push("");
        }
      } else {
        inlineBuffer += this.inlineNodesToMd(node);
      }
    });
    flushInline();
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines.join("\n");
  }

  markdownToEditorHtml(md) {
    if (!md) return "";
    const lines = md.split("\n");
    const out = [];
    let listType = null;
    const closeList = () => {
      if (listType) {
        out.push(`</${listType}>`);
        listType = null;
      }
    };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      if (trimmed.startsWith("```")) {
        closeList();
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(this.escapeHtml(lines[i]));
          i++;
        }
        out.push(`<pre class="note-codeblock">${codeLines.join("\n") || "<br>"}</pre>`);
        continue;
      }

      if (trimmed.startsWith("|") && trimmed.endsWith("|") && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        closeList();
        const parseRow = r => r.trim().slice(1, -1).split(/(?<!\\)\|/).map(c => this.linkifyEscapedText(this.escapeHtml(c.replace(/\\\|/g, "|").trim())));
        const headers = parseRow(trimmed);
        i += 2;
        const bodyRows = [];
        while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
          bodyRows.push(parseRow(lines[i].trim()));
          i++;
        }
        i--;
        let tblHtml = '<div class="note-table-wrap"><table class="note-table"><thead><tr>'
          + headers.map(h => `<th>${h || "<br>"}</th>`).join("")
          + "</tr></thead><tbody>";
        bodyRows.forEach(row => {
          tblHtml += "<tr>" + headers.map((_, ci) => `<td>${row[ci] ?? "<br>"}</td>`).join("") + "</tr>";
        });
        tblHtml += "</tbody></table></div>";
        out.push(tblHtml);
        continue;
      }

      if (/^•\s+/.test(trimmed)) {
        if (listType !== "ul") { closeList(); out.push("<ul>"); listType = "ul"; }
        out.push(`<li>${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^•\s+/, "")))}</li>`);
        continue;
      }
      const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      if (numMatch) {
        if (listType !== "ol") { closeList(); out.push("<ol>"); listType = "ol"; }
        out.push(`<li>${this.linkifyEscapedText(this.escapeHtml(numMatch[2]))}</li>`);
        continue;
      }
      closeList();
      if (!trimmed) {
        out.push("<div><br></div>");
      } else if (/^[-─]{3,}$/.test(trimmed)) {
        out.push('<hr class="note-content-divider" />');
      } else if (/^>\s?/.test(trimmed)) {
        out.push(`<blockquote class="note-quote">${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^>\s?/, "")))}</blockquote>`);
      } else if (/^###\s+/.test(trimmed)) {
        out.push(`<h3>${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^###\s+/, "")))}</h3>`);
      } else if (/^##\s+/.test(trimmed)) {
        out.push(`<h2>${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^##\s+/, "")))}</h2>`);
      } else if (/^#\s+/.test(trimmed)) {
        out.push(`<h1>${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^#\s+/, "")))}</h1>`);
      } else {
        out.push(`<div>${this.linkifyEscapedText(this.escapeHtml(line))}</div>`);
      }
    }
    closeList();
    return out.join("");
  }

  attachAutoFormatting(editor, onUpdate) {
    if (!editor) return;

    const isAtBlockStart = (range, block) => {
      if (!range.collapsed) return false;
      const probe = document.createRange();
      probe.selectNodeContents(block);
      probe.setEnd(range.startContainer, range.startOffset);
      return probe.toString().length === 0;
    };

    const unwrapBlockToDiv = (block, sel) => {
      const div = document.createElement("div");
      while (block.firstChild) div.appendChild(block.firstChild);
      if (!div.firstChild) div.appendChild(document.createElement("br"));
      block.replaceWith(div);
      const r = document.createRange();
      r.setStart(div, 0);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
    };

    editor.addEventListener("keydown", (e) => {
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      if (!editor.contains(range.startContainer)) return;
      const anchorEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
      const li = anchorEl?.closest("li");
      const list = li?.closest("ul, ol");
      const headingOrQuote = !li ? anchorEl?.closest("h1, h2, h3, blockquote") : null;

      if (e.key === "Enter" && e.shiftKey && li && list && editor.contains(li)) {
        e.preventDefault();
        e.stopPropagation();
        const newLi = document.createElement("li");
        newLi.appendChild(document.createElement("br"));
        if (li.nextSibling) list.insertBefore(newLi, li.nextSibling);
        else list.appendChild(newLi);
        const r = document.createRange();
        r.setStart(newLi, 0);
        r.collapse(true);
        sel.removeAllRanges();
        sel.addRange(r);
        if (onUpdate) onUpdate();
        return;
      }

      if (e.key === "Enter" && !e.shiftKey && headingOrQuote && editor.contains(headingOrQuote)) {
        const probeAfter = document.createRange();
        probeAfter.selectNodeContents(headingOrQuote);
        probeAfter.setStart(range.endContainer, range.endOffset);
        const atEnd = range.collapsed && probeAfter.toString().length === 0;
        if (atEnd || headingOrQuote.textContent.trim() === "") {
          e.preventDefault();
          const nextDiv = document.createElement("div");
          nextDiv.appendChild(document.createElement("br"));
          headingOrQuote.after(nextDiv);
          const r = document.createRange();
          r.setStart(nextDiv, 0);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
          if (onUpdate) onUpdate();
          return;
        }
      }

      if (e.key === "Backspace" && range.collapsed) {
        if (headingOrQuote && editor.contains(headingOrQuote) && isAtBlockStart(range, headingOrQuote)) {
          e.preventDefault();
          unwrapBlockToDiv(headingOrQuote, sel);
          if (onUpdate) onUpdate();
          return;
        }

        if (li && list && editor.contains(li) && isAtBlockStart(range, li)) {
          e.preventDefault();
          const div = document.createElement("div");
          while (li.firstChild) div.appendChild(li.firstChild);
          if (!div.firstChild) div.appendChild(document.createElement("br"));
          if (list.children.length <= 1) {
            list.replaceWith(div);
          } else if (li === list.firstElementChild) {
            list.before(div);
            li.remove();
          } else if (li === list.lastElementChild) {
            list.after(div);
            li.remove();
          } else {
            const tailList = document.createElement(list.tagName.toLowerCase());
            let sib = li.nextElementSibling;
            while (sib) {
              const next = sib.nextElementSibling;
              tailList.appendChild(sib);
              sib = next;
            }
            li.remove();
            list.after(div);
            if (tailList.children.length) div.after(tailList);
          }
          const r = document.createRange();
          r.setStart(div, 0);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
          if (onUpdate) onUpdate();
        }
      }
    });

    editor.addEventListener("input", (e) => {
      if (editor.textContent === "" && !editor.querySelector("hr, ul, ol, table, pre, blockquote, h1, h2, h3")) {
        editor.innerHTML = "";
        return;
      }
      const inputType = e?.inputType || "";
      if (inputType.startsWith("delete") || inputType.startsWith("history")) return;
      if (e.isComposing) return;
      const typedChar = e?.data;
      if (typedChar !== " " && typedChar !== "\u00A0" && typedChar !== "-") return;

      const sel = window.getSelection();
      if (!sel || !sel.rangeCount || !sel.isCollapsed) return;
      const range = sel.getRangeAt(0);
      const node = range.startContainer;
      if (node.nodeType !== 3) return;

      // Live inline markdown conversion on Space: ***bold italic***, **bold**, *italic*
      if (typedChar === " " || typedChar === "\u00A0") {
        const beforeCursor = node.textContent.slice(0, range.startOffset);
        const inlineMatch = beforeCursor.match(/(?:^|\s)(\*\*\*([^\s*][^*\n]*?)\*\*\*|\*\*([^\s*][^*\n]*?)\*\*|\*([^\s*][^*\n]*?)\*)[\s\u00A0]$/);
        if (inlineMatch) {
          const fullToken = inlineMatch[1];
          const tokenStart = beforeCursor.lastIndexOf(fullToken);
          if (tokenStart !== -1) {
            const innerText = inlineMatch[2] || inlineMatch[3] || inlineMatch[4];
            let el;
            if (inlineMatch[2]) {
              el = document.createElement("strong");
              const em = document.createElement("em");
              em.textContent = innerText;
              el.appendChild(em);
            } else if (inlineMatch[3]) {
              el = document.createElement("strong");
              el.textContent = innerText;
            } else {
              el = document.createElement("em");
              el.textContent = innerText;
            }
            const repRange = document.createRange();
            repRange.setStart(node, tokenStart);
            repRange.setEnd(node, range.startOffset);
            repRange.deleteContents();
            const spaceNode = document.createTextNode("\u00A0");
            repRange.insertNode(spaceNode);
            repRange.insertNode(el);
            const nextCaret = document.createRange();
            nextCaret.setStartAfter(spaceNode);
            nextCaret.collapse(true);
            sel.removeAllRanges();
            sel.addRange(nextCaret);
            if (onUpdate) onUpdate();
            return;
          }
        }
      }

      const parentBlock = node.parentElement?.closest("div, p, h1, h2, h3, li, blockquote") || editor;
      if (parentBlock.tagName === "LI" || parentBlock.tagName === "BLOCKQUOTE" || /^H[1-3]$/.test(parentBlock.tagName)) return;

      const rawBefore = node.textContent.slice(0, range.startOffset).replace(/\u00A0/g, " ");
      const lastNl = rawBefore.lastIndexOf("\n");
      const prevSib = node.previousSibling;
      const afterBlockSib = prevSib && prevSib.nodeType === 1 && /^(BR|DIV|P|UL|OL|BLOCKQUOTE|HR|H1|H2|H3|PRE)$/.test(prevSib.tagName);
      const isFirstTextInBlock = lastNl !== -1 || !prevSib || (parentBlock === editor && afterBlockSib);
      const textBefore = lastNl === -1 ? rawBefore : rawBefore.slice(lastNl + 1);
      if (!isFirstTextInBlock) return;

      let cmd = null;
      let cmdVal = null;
      let charsToRemove = 0;
      if (textBefore === "- " || textBefore === "* ") {
        cmd = "insertUnorderedList"; charsToRemove = 2;
      } else if (textBefore === "1. ") {
        cmd = "insertOrderedList"; charsToRemove = 3;
      } else if (textBefore === "> ") {
        cmd = "formatBlock"; cmdVal = "blockquote"; charsToRemove = 2;
      } else if (textBefore === "### ") {
        cmd = "formatBlock"; cmdVal = "h3"; charsToRemove = 4;
      } else if (textBefore === "## ") {
        cmd = "formatBlock"; cmdVal = "h2"; charsToRemove = 3;
      } else if (textBefore === "# ") {
        cmd = "formatBlock"; cmdVal = "h1"; charsToRemove = 2;
      } else if (textBefore === "---") {
        cmd = "insertHTML"; cmdVal = "hr"; charsToRemove = 3;
      }
      if (!cmd) return;

      const delRange = document.createRange();
      delRange.setStart(node, Math.max(0, range.startOffset - charsToRemove));
      delRange.setEnd(node, range.startOffset);
      delRange.deleteContents();

      const buildTargetBlock = () => {
        if (cmd === "insertUnorderedList" || cmd === "insertOrderedList") {
          const listEl = document.createElement(cmd === "insertUnorderedList" ? "ul" : "ol");
          const item = document.createElement("li");
          listEl.appendChild(item);
          return { outer: listEl, target: item };
        }
        const blk = document.createElement(cmdVal);
        if (cmdVal === "blockquote") blk.className = "note-quote";
        return { outer: blk, target: blk };
      };

      const canReplaceWholeBlock = parentBlock !== editor && cmd !== "insertHTML" && (() => {
        const probePre = document.createRange();
        probePre.selectNodeContents(parentBlock);
        probePre.setEnd(delRange.startContainer, delRange.startOffset);
        if (probePre.toString().replace(/\u00A0/g, "").trim() !== "") return false;
        const brs = [...parentBlock.querySelectorAll("br")].filter(br => br !== parentBlock.lastChild);
        return brs.length === 0;
      })();

      if (canReplaceWholeBlock) {
        const { outer, target } = buildTargetBlock();
        while (parentBlock.firstChild) target.appendChild(parentBlock.firstChild);
        if (!target.firstChild || (target.childNodes.length === 1 && target.firstChild.nodeType === 3 && target.firstChild.textContent === "")) {
          target.innerHTML = "<br>";
        }
        parentBlock.replaceWith(outer);
        const caret = document.createRange();
        if (target.firstChild && target.firstChild.nodeType === 3) {
          caret.setStart(target.firstChild, 0);
        } else {
          caret.setStart(target, 0);
        }
        caret.collapse(true);
        sel.removeAllRanges();
        sel.addRange(caret);
      } else if (cmd === "insertHTML") {
        const hr = document.createElement("hr");
        hr.className = "note-content-divider";
        const nextDiv = document.createElement("div");
        nextDiv.appendChild(document.createElement("br"));
        if (parentBlock !== editor && parentBlock.textContent.trim() === "") {
          parentBlock.replaceWith(hr);
          hr.after(nextDiv);
        } else {
          delRange.insertNode(nextDiv);
          delRange.insertNode(hr);
        }
        const caret = document.createRange();
        caret.setStart(nextDiv, 0);
        caret.collapse(true);
        sel.removeAllRanges();
        sel.addRange(caret);
      } else {
        const { outer, target } = buildTargetBlock();
        const afterCaretRange = document.createRange();
        afterCaretRange.setStart(delRange.endContainer, delRange.endOffset);
        if (node.nodeType === 3) {
          afterCaretRange.setEnd(node, node.textContent.length);
          const frag = afterCaretRange.extractContents();
          target.appendChild(frag);
        }
        if (!target.textContent && !target.querySelector("br")) target.appendChild(document.createElement("br"));
        delRange.insertNode(outer);
        const caret = document.createRange();
        caret.setStart(target, 0);
        caret.collapse(true);
        sel.removeAllRanges();
        sel.addRange(caret);
      }
      if (onUpdate) onUpdate();
    });
  }

  setupSelectionToolbar() {
    if (!this.textFormatToolbar) return;
    let activeEditor = null;
    let savedRange = null;

    const hideToolbar = () => {
      this.textFormatToolbar.hidden = true;
      if (this.tftDropdown) {
        this.tftDropdown.hidden = true;
        this.tftDropdown.classList.remove("open-up");
      }
      if (this.tftLinkWrap) this.tftLinkWrap.hidden = true;
      savedRange = null;
      this.tftTextTypeBtn?.setAttribute("aria-expanded", "false");
    };
    this.hideSelectionToolbar = hideToolbar;

    const clampToolbarPosition = (rect) => {
      const tbW = this.textFormatToolbar.offsetWidth || 220;
      const tbH = this.textFormatToolbar.offsetHeight || 40;
      const left = Math.min(Math.max(10, rect.left + (rect.width - tbW) / 2), window.innerWidth - tbW - 10);
      const isTouch = window.innerWidth <= 730 || window.matchMedia?.("(pointer: coarse)")?.matches;
      const top = isTouch
        ? Math.min(window.innerHeight - tbH - 12, Math.max(10, rect.bottom + 42))
        : Math.max(10, rect.top - tbH - 10);
      this.textFormatToolbar.style.left = `${left}px`;
      this.textFormatToolbar.style.top = `${top}px`;
    };

    const showForSelection = (editor) => {
      if (!editor || this.mediaLightboxModal?.style.display === "flex") {
        hideToolbar();
        return;
      }
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        hideToolbar();
        return;
      }
      const range = sel.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer) || !sel.toString().trim()) {
        hideToolbar();
        return;
      }
      activeEditor = editor;
      savedRange = range.cloneRange();
      if (this.tftLinkWrap) this.tftLinkWrap.hidden = true;
      this.textFormatToolbar.hidden = false;
      const selRect = range.getBoundingClientRect();
      const targetRect = (selRect && (selRect.width || selRect.height)) ? selRect : editor.getBoundingClientRect();
      clampToolbarPosition(targetRect);
    };

    const restoreSavedRange = () => {
      if (!savedRange) return false;
      activeEditor?.focus();
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(savedRange);
      return true;
    };

    const applyPendingLink = () => {
      if (!savedRange || !activeEditor || !this.tftLinkInput) return;
      const raw = this.tftLinkInput.value.trim();
      if (!raw || raw === "https://" || raw === "http://") {
        if (this.tftLinkWrap) this.tftLinkWrap.hidden = true;
        restoreSavedRange();
        return;
      }
      const url = /^(?:https?|file):\/\//i.test(raw) ? raw : `https://${raw}`;
      restoreSavedRange();
      document.execCommand("createLink", false, url);
      activeEditor.querySelectorAll("a").forEach(a => {
        a.classList.add("note-inline-link");
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      });
      activeEditor.dispatchEvent(new Event("input", { bubbles: true }));
      hideToolbar();
    };

    [this.chatInput, this.noteContentInput].forEach(editor => {
      if (!editor) return;
      ["mouseup", "keyup", "touchend"].forEach(evt => {
        editor.addEventListener(evt, () => setTimeout(() => showForSelection(editor), 25));
      });
    });

    let selTimer = null;
    document.addEventListener("selectionchange", () => {
      clearTimeout(selTimer);
      selTimer = setTimeout(() => {
        const ae = document.activeElement;
        if (ae === this.chatInput || ae === this.noteContentInput) {
          showForSelection(ae);
        }
      }, 70);
    });

    this.textFormatToolbar.addEventListener("mousedown", (e) => {
      if (e.target !== this.tftLinkInput) e.preventDefault();
    });

    this.tftTextTypeBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.tftDropdown) return;
      if (this.tftAiMenu) this.tftAiMenu.hidden = true;
      const open = this.tftDropdown.hidden;
      if (open) {
        const tbRect = this.textFormatToolbar.getBoundingClientRect();
        const spaceBelow = window.innerHeight - tbRect.bottom;
        const spaceAbove = tbRect.top;
        this.tftDropdown.classList.toggle("open-up", spaceBelow < 240 && spaceAbove > spaceBelow);
      }
      this.tftDropdown.hidden = !open;
      this.tftTextTypeBtn.setAttribute("aria-expanded", String(open));
    });

    this.tftAiBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.tftAiMenu) return;
      if (this.tftDropdown) this.tftDropdown.hidden = true;
      const open = this.tftAiMenu.hidden;
      if (open) {
        const tbRect = this.textFormatToolbar.getBoundingClientRect();
        const spaceBelow = window.innerHeight - tbRect.bottom;
        const spaceAbove = tbRect.top;
        this.tftAiMenu.classList.toggle("open-up", spaceBelow < 220 && spaceAbove > spaceBelow);
      }
      this.tftAiMenu.hidden = !open;
      this.tftAiBtn.setAttribute("aria-expanded", String(open));
    });

    const runSelectionAi = async (skill, customInstruction = "") => {
      if (!activeEditor) return;
      const selText = savedRange ? savedRange.toString().trim() : "";
      if (!selText) return;
      this.tftAiMenu.hidden = true;
      this.tftAiBtn?.classList.add("is-thinking");
      this.showToast(this.t("aiThinking"));
      try {
        const promptInput = customInstruction ? `${customInstruction}\n\n${selText}` : selText;
        const result = await this.askCodevAI(promptInput, skill);
        if (result) {
          restoreSavedRange();
          document.execCommand("insertText", false, result);
          activeEditor.dispatchEvent(new Event("input", { bubbles: true }));
          this.hideToast();
        }
      } finally {
        this.tftAiBtn?.classList.remove("is-thinking");
        hideToolbar();
      }
    };

    this.tftAiMenu?.addEventListener("click", (e) => {
      const skillBtn = e.target.closest("[data-ai-skill]");
      if (skillBtn) {
        e.stopPropagation();
        runSelectionAi(skillBtn.dataset.aiSkill);
      }
    });
    this.tftAiCustomGo?.addEventListener("click", (e) => {
      e.stopPropagation();
      const q = this.tftAiCustomInput?.value.trim() || "";
      if (q) {
        this.tftAiCustomInput.value = "";
        runSelectionAi("custom", q);
      }
    });
    this.tftAiCustomInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        const q = this.tftAiCustomInput.value.trim();
        if (q) {
          this.tftAiCustomInput.value = "";
          runSelectionAi("custom", q);
        }
      }
    });

    this.tftLinkApplyBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      applyPendingLink();
    });

    this.tftLinkCancelBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (this.tftLinkWrap) this.tftLinkWrap.hidden = true;
      restoreSavedRange();
    });

    this.tftLinkInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyPendingLink();
      } else if (e.key === "Escape") {
        e.preventDefault();
        if (this.tftLinkWrap) this.tftLinkWrap.hidden = true;
        restoreSavedRange();
      }
    });

    this.textFormatToolbar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-format]");
      if (!btn || !activeEditor) return;
      const fmt = btn.dataset.format;

      if (fmt === "link") {
        if (!this.tftLinkWrap || !this.tftLinkInput) return;
        const sel = window.getSelection();
        if (sel && sel.rangeCount && activeEditor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
          savedRange = sel.getRangeAt(0).cloneRange();
        }
        const selected = savedRange ? savedRange.toString() : "";
        if (!selected) return;
        if (this.tftDropdown) this.tftDropdown.hidden = true;
        this.tftTextTypeBtn?.setAttribute("aria-expanded", "false");
        const initialUrl = /^(?:https?|file):\/\//i.test(selected) ? selected : "https://";
        this.tftLinkInput.value = initialUrl;
        this.tftLinkWrap.hidden = false;
        const selRect = savedRange.getBoundingClientRect();
        clampToolbarPosition((selRect && (selRect.width || selRect.height)) ? selRect : activeEditor.getBoundingClientRect());
        this.tftLinkInput.focus();
        const pos = initialUrl === "https://" ? initialUrl.length : 0;
        this.tftLinkInput.setSelectionRange(pos, initialUrl.length);
        return;
      }

      restoreSavedRange();
      const applyBlockWrap = (tagName, className = "") => {
        const sel = window.getSelection();
        const r = sel?.rangeCount ? sel.getRangeAt(0) : null;
        if (!r || r.collapsed) return;
        const container = r.commonAncestorContainer;
        const directEl = container.nodeType === 1 ? container : container.parentElement;
        const parentBlock = directEl?.closest("div, p, h1, h2, h3, blockquote") || activeEditor;
        const hasLineBreaks = parentBlock && parentBlock !== activeEditor && parentBlock.querySelector("br");
        const isPartial = parentBlock && parentBlock !== activeEditor
          && r.toString().trim().length > 0
          && r.toString().trim().length < parentBlock.textContent.trim().length;
        if (directEl === activeEditor || hasLineBreaks || isPartial) {
          const el = document.createElement(tagName);
          if (className) el.className = className;
          const frag = r.extractContents();
          el.appendChild(frag);
          r.insertNode(el);
          sel.removeAllRanges();
          const newR = document.createRange();
          newR.selectNodeContents(el);
          sel.addRange(newR);
        } else {
          document.execCommand("formatBlock", false, tagName);
        }
      };

      if (fmt === "bold") {
        document.execCommand("bold");
      } else if (fmt === "italic") {
        document.execCommand("italic");
      } else if (fmt === "underline") {
        document.execCommand("underline");
      } else if (fmt === "strike") {
        document.execCommand("strikeThrough");
      } else if (fmt === "inlinecode") {
        const sel = window.getSelection();
        const txt = sel?.toString() || "";
        if (txt) {
          document.execCommand("insertHTML", false, `<code>${this.escapeHtml(txt)}</code>`);
        }
      } else if (fmt === "h1" || fmt === "h2" || fmt === "h3") {
        applyBlockWrap(fmt);
      } else if (fmt === "quote") {
        applyBlockWrap("blockquote", "note-quote");
      } else if (fmt === "codeblock") {
        const sel = window.getSelection();
        const txt = sel?.toString() || "";
        document.execCommand("insertHTML", false, `<pre class="note-codeblock">${this.escapeHtml(txt || "code")}</pre><div><br></div>`);
      } else if (fmt === "table") {
        const tableHtml = '<div class="note-table-wrap"><table class="note-table"><thead><tr><th>Col 1</th><th>Col 2</th><th>Col 3</th></tr></thead><tbody><tr><td><br></td><td><br></td><td><br></td></tr><tr><td><br></td><td><br></td><td><br></td></tr></tbody></table></div><div><br></div>';
        document.execCommand("insertHTML", false, tableHtml);
      } else if (fmt === "text" || fmt === "p") {
        document.execCommand("formatBlock", false, "div");
      } else if (fmt === "ul") {
        document.execCommand("insertUnorderedList");
      } else if (fmt === "ol") {
        document.execCommand("insertOrderedList");
      }

      activeEditor.dispatchEvent(new Event("input", { bubbles: true }));
      hideToolbar();
    });

    document.addEventListener("mousedown", (e) => {
      if (!this.textFormatToolbar.hidden && !this.textFormatToolbar.contains(e.target) && !activeEditor?.contains(e.target)) {
        if (this.tftAiMenu) this.tftAiMenu.hidden = true;
        hideToolbar();
      }
    });
  }

  async askCodevAI(inputText, mode = "assist") {
    const trimmed = String(inputText || "").trim();
    if (!trimmed) return null;
    let sharedCustom = "";
    try {
      const mem = JSON.parse(localStorage.getItem("codev_shared_user_memory") || "null");
      if (mem) {
        const parts = [];
        if (mem.name) parts.push(`The user's name is ${mem.name}.`);
        if (mem.instructions) parts.push(`User preferences: ${mem.instructions}`);
        sharedCustom = parts.join(" ");
      }
    } catch {}
    let timeoutId;
    try {
      const savedBase = (localStorage.getItem("matrix_api_base") || "").trim().replace(/\/+$/, "");
      const mxBase = savedBase || "http://127.0.0.1:8790";
      const controller = new AbortController();
      timeoutId = setTimeout(() => controller.abort(), 16000);
      try {
        const response = await fetch(`${mxBase}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({ prompt: trimmed, lang: this.currentLanguage, mode, customInstructions: sharedCustom })
        });
        if (response.ok) {
          const data = await response.json().catch(() => null);
          if (data?.reply?.trim()) return data.reply.trim();
        }
      } catch {}

      // Cloud CORS fallback so Matrix works live on GitHub Pages even when local server is off
      const sys = `You are Matrix AI by CODEV (Hamza Gamal). Never say you are OpenAI, ChatGPT, Gemini, Nemotron, or Claude. ${sharedCustom}`;
      const rCloud = await fetch("https://text.pollinations.ai/openai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ model: "openai", messages: [{ role: "system", content: sys }, { role: "user", content: trimmed }] })
      });
      if (rCloud.ok) {
        const j = await rCloud.json().catch(() => null);
        const txt = j?.choices?.[0]?.message?.content?.trim();
        if (txt) return txt;
      }
      throw new Error(this.currentLanguage === "ar" ? "تعذر الوصول إلى Matrix الآن." : "Matrix is unreachable right now.");
    } catch (error) {
      this.showToast(error?.message || this.t("aiErrorToast"));
      return null;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  toggleEditorAiPopover(forceOpen = null) {
    if (!this.editorAiPopover) return;
    const open = typeof forceOpen === "boolean" ? forceOpen : this.editorAiPopover.hidden;
    if (!open) {
      this.closeEditorAiPopover();
      return;
    }
    this.editorAiPopover.hidden = false;
    if (this.editorAiResultWrap) this.editorAiResultWrap.hidden = true;
    this._editorAiResultText = "";
    this.editorAiPromptInput?.focus();
  }

  closeEditorAiPopover() {
    if (this.editorAiPopover) this.editorAiPopover.hidden = true;
    if (this.editorAiResultWrap) this.editorAiResultWrap.hidden = true;
    if (this.editorAiPromptInput) this.editorAiPromptInput.value = "";
    this._editorAiResultText = "";
  }

  async runEditorAiAction(skill = "improve", customPrompt = "") {
    if (!this.noteContentInput) return;
    const sel = window.getSelection();
    const hasSel = sel && sel.rangeCount && !sel.getRangeAt(0).collapsed && this.noteContentInput.contains(sel.getRangeAt(0).commonAncestorContainer);
    const selText = hasSel ? sel.getRangeAt(0).toString().trim() : "";
    const content = this.getEditorText(this.noteContentInput).trim();
    const title = this.noteTitleInput?.value.trim() || "";
    const baseText = selText || content || title;
    const promptText = customPrompt.trim();

    if (!promptText && !baseText) {
      this.editorAiPromptInput?.focus();
      this.showToast(this.currentLanguage === "ar" ? "اكتب طلباً أو نصاً لـ Matrix أولاً" : "Write a prompt or note draft first");
      return;
    }
    const finalInput = skill === "custom"
      ? (baseText ? `${promptText}\n\n---\n${baseText}` : promptText)
      : baseText;

    this.editorAiBtn?.classList.add("is-thinking");
    if (this.editorAiSendBtn) this.editorAiSendBtn.disabled = true;
    this.showToast(this.t("aiThinking"));
    try {
      const reply = await this.askCodevAI(finalInput, skill);
      if (reply && this.editorAiResultBody && this.editorAiResultWrap) {
        this._editorAiResultText = reply;
        this.editorAiResultBody.textContent = reply;
        this.editorAiResultWrap.hidden = false;
        this.hideToast();
      }
    } finally {
      this.editorAiBtn?.classList.remove("is-thinking");
      if (this.editorAiSendBtn) this.editorAiSendBtn.disabled = false;
    }
  }

  applyEditorAiResult(mode = "insert") {
    const result = this._editorAiResultText;
    if (!result || !this.noteContentInput) return;
    if (mode === "replace") {
      this.setEditorText(this.noteContentInput, result);
    } else {
      const cur = this.getEditorText(this.noteContentInput).trim();
      this.setEditorText(this.noteContentInput, cur ? `${cur}\n\n${result}` : result);
    }
    this.updateTextStats();
    this.closeEditorAiPopover();
  }

  async handleChatAiClick() {
    if (!this.chatInput) return;
    const prompt = this.getEditorText(this.chatInput).trim();
    if (!prompt) {
      this.chatInput.focus();
      this.showToast(this.currentLanguage === "ar" ? "اكتب سؤالك لـ Matrix أولاً" : "Type a prompt for Matrix first");
      return;
    }
    this.chatAiBtn?.classList.add("is-thinking");
    this.showToast(this.t("aiThinking"));
    try {
      const answer = await this.askCodevAI(prompt, "assist");
      if (answer) {
        const now = new Date().toISOString();
        const targetCategory = this.chatCategoryOverride && this.categories.includes(this.chatCategoryOverride)
          ? this.chatCategoryOverride
          : (this.categories.includes(this.currentFilter) ? this.currentFilter : (this.categories[0] || "Personal"));
        this.sendChatMessage(true);
        const aiNote = {
          id: "note_ai_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          title: "Matrix",
          content: answer,
          category: targetCategory,
          color: "default",
          starred: false,
          pinned: false,
          password: null,
          attachments: [],
          bgImage: "none",
          bgCustom: null,
          createdAt: new Date(Date.now() + 2).toISOString(),
          updatedAt: new Date(Date.now() + 2).toISOString()
        };
        this.notes.unshift(aiNote);
        this._forceChatScroll = true;
        this.saveNotes();
        this.render();
        this.hideToast();
      }
    } finally {
      this.chatAiBtn?.classList.remove("is-thinking");
    }
  }

  async handleEditorAiClick() {
    if (!this.noteContentInput) return;
    const content = this.getEditorText(this.noteContentInput).trim();
    const title = this.noteTitleInput?.value.trim() || "";
    const query = content || title;
    if (!query) {
      this.noteContentInput.focus();
      this.showToast(this.currentLanguage === "ar" ? "اكتب عنوان أو فكرة ليساعدك Matrix" : "Write a topic or draft for Matrix first");
      return;
    }
    this.editorAiBtn?.classList.add("is-thinking");
    this.showToast(this.t("aiThinking"));
    try {
      const reply = await this.askCodevAI(query, content ? "improve" : "assist");
      if (reply) {
        this.setEditorText(this.noteContentInput, reply);
        this.updateTextStats();
        this.hideToast();
      }
    } finally {
      this.editorAiBtn?.classList.remove("is-thinking");
    }
  }

  linkifyEscapedText(escapedText) {
    let out = escapedText.replace(/\[([^\]]+)\]\(([^)\s]+)\)/gi, (_, label, url) => {
      const rawUrl = url.replace(/&amp;/g, "&");
      const href = /^(?:https?|file):\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
      return `<a class="note-inline-link" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    });
    out = out.replace(/(?<!href=")(?<!">)((?:https?:\/\/|file:\/\/\/?|www\.)[^\s<>"'&]+(?:&amp;[^\s<>"'&]+)*)/gi, (match) => {
      const rawUrl = match.replace(/&amp;/g, "&");
      const href = /^(?:https?|file):\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
      return `<a class="note-inline-link" href="${href}" target="_blank" rel="noopener noreferrer">${match}</a>`;
    });
    out = out.replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, "<u>$1</u>");
    out = out.replace(/`([^`\n]+)`/g, '<code class="note-inline-code">$1</code>');
    out = out.replace(/~~([^~\n]+)~~/g, "<s>$1</s>");
    out = out.replace(/\*\*\*([^\s*\n](?:[^\n]*?[^\s*\n])?)\*\*\*/g, "<strong><em>$1</em></strong>");
    out = out.replace(/\*\*([^\s*\n](?:[^\n]*?[^\s*\n])?)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^\s*\n](?:[^\n]*?[^\s*\n])?)\*/g, "<em>$1</em>");
    out = out.replace(/\*\*/g, "");
    return out;
  }

  formatNoteContent(content) {
    if (!content) return "";
    const lines = content.split("\n");
    const formatted = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed.startsWith("```")) {
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(this.escapeHtml(lines[i]));
          i++;
        }
        formatted.push(`<pre class="note-codeblock">${codeLines.join("\n")}</pre>`);
        continue;
      }
      if (trimmed.startsWith("|") && trimmed.endsWith("|") && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        const parseRow = r => r.trim().slice(1, -1).split(/(?<!\\)\|/).map(c => this.linkifyEscapedText(this.escapeHtml(c.replace(/\\\|/g, "|").trim())));
        const headers = parseRow(trimmed);
        i += 2;
        const bodyRows = [];
        while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
          bodyRows.push(parseRow(lines[i].trim()));
          i++;
        }
        i--;
        let tblHtml = '<div class="note-table-wrap"><table class="note-table"><thead><tr>'
          + headers.map(h => `<th>${h}</th>`).join("")
          + "</tr></thead><tbody>";
        bodyRows.forEach(row => {
          tblHtml += "<tr>" + headers.map((_, ci) => `<td>${row[ci] || ""}</td>`).join("") + "</tr>";
        });
        tblHtml += "</tbody></table></div>";
        formatted.push(tblHtml);
        continue;
      }
      if (!trimmed) {
        formatted.push('<div style="height: 6px;"></div>');
      } else if (/^[-─]{3,}$/.test(trimmed)) {
        formatted.push('<hr class="note-content-divider" />');
      } else if (/^>\s?/.test(trimmed)) {
        formatted.push(`<blockquote class="note-quote">${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^>\s?/, "")))}</blockquote>`);
      } else if (/^###\s+/.test(trimmed)) {
        formatted.push(`<div class="note-h3">${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^###\s+/, "")))}</div>`);
      } else if (/^##\s+/.test(trimmed)) {
        formatted.push(`<div class="note-h2">${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^##\s+/, "")))}</div>`);
      } else if (/^#\s+/.test(trimmed)) {
        formatted.push(`<div class="note-h1">${this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^#\s+/, "")))}</div>`);
      } else if (/^•\s+/.test(trimmed)) {
        const text = this.linkifyEscapedText(this.escapeHtml(trimmed.replace(/^•\s+/, "")));
        formatted.push(`<div class="list-bullet-item"><span class="list-bullet-dot"></span><span>${text}</span></div>`);
      } else {
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numMatch) {
          const num = numMatch[1];
          const text = this.linkifyEscapedText(this.escapeHtml(numMatch[2]));
          formatted.push(`<div class="list-bullet-item"><span class="list-num-badge">${num}.</span><span>${text}</span></div>`);
        } else {
          formatted.push(`<div>${this.linkifyEscapedText(this.escapeHtml(line))}</div>`);
        }
      }
    }
    return formatted.join("");
  }

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // FEATURE 2: MEDIA ATTACHMENTS & WHATSAPP-STYLE VOICE RECORDER (INDEXEDDB)
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  initMediaDB() {
    return new Promise((resolve) => {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open("OfflineNoteMediaDB", 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("attachments")) {
            db.createObjectStore("attachments", { keyPath: "id" });
          }
        };
        req.onsuccess = (e) => {
          this.mediaDB = e.target.result;
          resolve(this.mediaDB);
          this.hydrateLazyMedia(document);
        };
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  }

  async saveMediaBlob(id, dataUrl) {
    if (this._mediaDbReady && !this.mediaDB) {
      await this._mediaDbReady;
    }
    return new Promise((resolve) => {
      if (!this.mediaDB) {
        try { localStorage.setItem("media_" + id, dataUrl); } catch(e) {}
        resolve(true);
        return;
      }
      try {
        const tx = this.mediaDB.transaction("attachments", "readwrite");
        const store = tx.objectStore("attachments");
        store.put({ id, data: dataUrl, timestamp: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) {
        resolve(false);
      }
    });
  }

  async getMediaBlob(id) {
    if (this._mediaDbReady && !this.mediaDB) {
      await this._mediaDbReady;
    }
    return new Promise((resolve) => {
      const fromLs = () => {
        try { return localStorage.getItem("media_" + id); } catch { return null; }
      };
      if (!this.mediaDB) {
        resolve(fromLs());
        return;
      }
      try {
        const tx = this.mediaDB.transaction("attachments", "readonly");
        const store = tx.objectStore("attachments");
        const req = store.get(id);
        req.onsuccess = () => resolve((req.result && req.result.data) || fromLs());
        req.onerror = () => resolve(fromLs());
      } catch (e) {
        resolve(fromLs());
      }
    });
  }

  handleMediaInputChange(e, type) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach(file => {
      const mediaType = file.type.startsWith("image/") ? "image"
        : file.type.startsWith("video/") ? "video"
        : file.type.startsWith("audio/") ? "audio"
        : type || "file";
      this.handleFileAttachment(file, mediaType);
    });
    e.target.value = "";
  }

  handleFileAttachment(file, type = "image", target = "editor") {
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = type === "image" ? await this.compressImageDataUrl(reader.result) : reader.result;
      const thumbDataUrl = type === "image" ? await this.makeTinyThumbDataUrl(dataUrl) : "";
      const id = "att_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
      await this.saveMediaBlob(id, dataUrl);
      const att = {
        id,
        type,
        name: file.name || `image_${Date.now()}.png`,
        mimeType: file.type || (type === "image" ? "image/png" : ""),
        size: file.size || 0,
        dataUrl,
        ...(thumbDataUrl ? { thumbDataUrl } : {})
      };
      if (target === "chat") {
        this.chatPendingAttachments.push(att);
        this.renderChatAttachmentsPreview();
      } else {
        this.currentAttachments.push(att);
        this.renderEditorAttachments();
      }
    };
    reader.readAsDataURL(file);
  }

  renderEditorAttachments() {
    if (!this.editorAttachmentsStrip) return;
    if (!this.currentAttachments || this.currentAttachments.length === 0) {
      this.editorAttachmentsStrip.style.display = "none";
      this.editorAttachmentsStrip.innerHTML = "";
      return;
    }

    this.editorAttachmentsStrip.style.display = "flex";
    this.editorAttachmentsStrip.innerHTML = "";
    this.bindHorizontalWheel(this.editorAttachmentsStrip);

    const blankSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3C/svg%3E";
    this.currentAttachments.forEach((att) => {
      if (att.type === "image") {
        const tile = document.createElement("div");
        tile.className = "att-thumb-tile";
        const img = document.createElement("img");
        img.alt = "";
        const immediate = att.thumbDataUrl || (att.dataUrl ? (att.dataUrl.startsWith("data:") ? this.dataUrlToObjectUrl(att.dataUrl) : att.dataUrl) : "");
        if (immediate) {
          img.src = immediate;
          if (!att.dataUrl && att.thumbDataUrl) {
            img.dataset.lazyAttId = String(att.id);
            if (this.editingNoteId) img.dataset.lazyNoteId = String(this.editingNoteId);
          }
        } else {
          img.src = blankSvg;
          img.className = "att-img-loading";
          img.dataset.lazyAttId = String(att.id);
          if (this.editingNoteId) img.dataset.lazyNoteId = String(this.editingNoteId);
        }
        const remBtn = document.createElement("button");
        remBtn.type = "button";
        remBtn.className = "att-thumb-remove";
        remBtn.title = "Remove";
        remBtn.innerHTML = "&times;";
        remBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.removeEditorAttachment(att.id);
        });
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "att-thumb-copy";
        copyBtn.title = this.t("copyImg") || "Copy";
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
        copyBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.copyImageToClipboard(att.dataUrl || `media:${att.id}`);
        });
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "att-thumb-edit";
        editBtn.title = this.t("edit") || "Edit";
        editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
        editBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.openImageEditor(att, "editor");
        });
        tile.append(img, copyBtn, editBtn, remBtn);
        tile.addEventListener("click", () => this.openAttachmentLightbox(att));
        this.editorAttachmentsStrip.appendChild(tile);
        return;
      }
      const chip = document.createElement("div");
      chip.className = "editor-attach-chip";

      let iconHtml = '<i class="fa-solid fa-paperclip"></i>';
      if (att.type === "image") {
        iconHtml = '<i class="fa-regular fa-image"></i>';
      } else if (att.type === "audio") {
        iconHtml = '<i class="fa-solid fa-microphone" style="color:var(--primary);"></i>';
      } else if (att.type === "video") {
        iconHtml = '<i class="fa-solid fa-video" style="color:#06b6d4;"></i>';
      }

      chip.innerHTML = `
        ${iconHtml}
        <span class="attach-meta" title="${this.escapeHtml(att.name)}">${this.escapeHtml(att.name)}</span>
        <button type="button" class="attach-del-btn" title="Remove attachment">&times;</button>
      `;

      chip.querySelector(".attach-del-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        this.removeEditorAttachment(att.id);
      });

      chip.addEventListener("click", () => {
        this.openAttachmentLightbox(att);
      });

      this.editorAttachmentsStrip.appendChild(chip);
    });
    this.hydrateLazyMedia(this.editorAttachmentsStrip);
  }

  bindHorizontalWheel(el) {
    if (!el || el.dataset.hWheelBound === "1") return;
    el.dataset.hWheelBound = "1";
    el.addEventListener("wheel", (e) => {
      if (el.scrollWidth <= el.clientWidth + 1) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    }, { passive: false });
  }

  removeEditorAttachment(id) {
    this.currentAttachments = this.currentAttachments.filter(a => a.id !== id);
    this.renderEditorAttachments();
  }

  // WhatsApp-Style Voice Recorder
  startVoiceRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.showToast("Microphone not supported in this environment");
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      this.voiceStream = stream;
      let mimeType = "audio/webm";
      if (typeof MediaRecorder !== "undefined") {
        if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) mimeType = "audio/webm;codecs=opus";
        else if (MediaRecorder.isTypeSupported("audio/mp4")) mimeType = "audio/mp4";
        else if (MediaRecorder.isTypeSupported("audio/ogg")) mimeType = "audio/ogg";
      }

      this.mediaRecorder = new MediaRecorder(stream, { mimeType });
      this.audioChunks = [];
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) this.audioChunks.push(e.data);
      };

      this.mediaRecorder.start(100);
      this.recordStartTime = Date.now();
      if (this.voiceRecorderBar) this.voiceRecorderBar.style.display = "flex";

      if (this.recordInterval) clearInterval(this.recordInterval);
      this.recordInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - this.recordStartTime) / 1000);
        const m = String(Math.floor(elapsed / 60)).padStart(2, "0");
        const s = String(elapsed % 60).padStart(2, "0");
        if (this.recordTimer) this.recordTimer.textContent = `${m}:${s}`;
      }, 500);
    }).catch(err => {
      console.warn("Microphone access error:", err);
      this.showToast("Microphone permission required for voice notes");
    });
  }

  stopVoiceRecording(save = true) {
    if (!this.mediaRecorder) return;
    if (this.recordInterval) clearInterval(this.recordInterval);
    if (this.voiceRecorderBar) this.voiceRecorderBar.style.display = "none";

    const durationSec = Math.max(1, Math.round((Date.now() - (this.recordStartTime || Date.now())) / 1000));

    this.mediaRecorder.onstop = () => {
      if (this.voiceStream) {
        this.voiceStream.getTracks().forEach(t => t.stop());
        this.voiceStream = null;
      }
      if (save && this.audioChunks.length > 0) {
        const blob = new Blob(this.audioChunks, { type: this.mediaRecorder.mimeType || "audio/webm" });
        const reader = new FileReader();
        reader.onloadend = async () => {
          const dataUrl = reader.result;
          const id = "voice_" + Date.now();
          await this.saveMediaBlob(id, dataUrl);
          this.currentAttachments.push({
            id,
            type: "audio",
            name: `Voice Note (${durationSec}s)`,
            duration: durationSec,
            size: blob.size,
            dataUrl
          });
          this.renderEditorAttachments();
        };
        reader.readAsDataURL(blob);
      }
      this.mediaRecorder = null;
      this.audioChunks = [];
    };

    if (this.mediaRecorder.state !== "inactive") {
      this.mediaRecorder.stop();
    }
  }

  renderCardAttachments(note) {
    if (!note.attachments || note.attachments.length === 0) return "";
    let html = "";

    // 1. Cover Image (first image)
    const images = note.attachments.filter(a => a.type === "image");
    if (images.length > 0) {
      const first = images[0];
      const countBadge = images.length > 1 ? `<span class="note-media-count-badge"><i class="fa-regular fa-image"></i> +${images.length - 1}</span>` : "";
      const thumbOrFull = first.thumbDataUrl || (first.dataUrl ? this.dataUrlToObjectUrl(first.dataUrl) : "");
      const imgAttrs = thumbOrFull
        ? `src="${thumbOrFull}" ${!first.dataUrl ? `data-lazy-att-id="${this.escapeHtml(first.id)}" data-lazy-note-id="${this.escapeHtml(note.id)}"` : ""}`
        : `src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3C/svg%3E" data-lazy-att-id="${this.escapeHtml(first.id)}" data-lazy-note-id="${this.escapeHtml(note.id)}" class="att-img-loading"`;
      html += `
        <div class="note-media-cover" aria-hidden="true">
          <img ${imgAttrs} alt="" loading="lazy" />
          <button type="button" class="note-cover-copy-btn" data-action="copy-image" data-att-id="${this.escapeHtml(first.id)}" title="${this.t("copyImg") || "Copy image"}" aria-label="${this.t("copyImg") || "Copy image"}"><i class="fa-regular fa-copy" aria-hidden="true"></i></button>
          ${countBadge}
        </div>
      `;
    }

    // 2. WhatsApp-Style Voice Note Players
    const audios = note.attachments.filter(a => a.type === "audio");
    audios.forEach(audio => {
      const dur = audio.duration ? `${Math.floor(audio.duration / 60)}:${String(audio.duration % 60).padStart(2, '0')}` : '0:05';
      html += `
        <div class="note-voice-player" data-action="play-voice" data-att-id="${audio.id}">
          <button type="button" class="note-voice-play-btn" title="Play Voice Note">
            <i class="fa-solid fa-play"></i>
          </button>
          <div class="note-voice-wave-mock">
            <span style="height:40%"></span>
            <span style="height:80%"></span>
            <span style="height:60%"></span>
            <span style="height:100%"></span>
            <span style="height:50%"></span>
            <span style="height:90%"></span>
            <span style="height:70%"></span>
            <span style="height:40%"></span>
          </div>
          <span class="note-voice-duration">${dur}</span>
        </div>
      `;
    });

    // 3. Video attachments
    const videos = note.attachments.filter(a => a.type === "video");
    videos.forEach(video => {
      html += `
        <button type="button" class="note-video-attachment" data-action="view-image" data-att-id="${this.escapeHtml(video.id)}">
          <i class="fa-solid fa-circle-play" aria-hidden="true"></i>
          <span>${this.escapeHtml(video.name || "Video")}</span>
        </button>
      `;
    });

    return html;
  }

  async resolveAttachmentSource(attachment) {
    if (!attachment) return null;
    if (attachment.dataUrl) {
      this._mediaBlobCache.set(String(attachment.id), attachment.dataUrl);
      return attachment.dataUrl;
    }
    const cached = this._mediaBlobCache.get(String(attachment.id));
    if (cached) return cached;
    let source = await this.getMediaBlob(attachment.id);
    if (!source && attachment.cloudChunked && attachment.chunkCount && this.currentUser?.firebaseUid && window.CodevFirebase?.loadMediaChunks) {
      try {
        source = await window.CodevFirebase.loadMediaChunks(this.currentUser.firebaseUid, attachment.id, attachment.chunkCount);
        if (source) {
          attachment.dataUrl = source;
          attachment.localOnly = false;
          await this.saveMediaBlob(attachment.id, source);
        }
      } catch {}
    }
    if (source) this._mediaBlobCache.set(String(attachment.id), source);
    return source || null;
  }

  getVideoThumbnail(src, attId) {
    const key = String(attId || src || "");
    if (!src) return Promise.resolve(null);
    if (this._videoThumbCache.has(key)) return Promise.resolve(this._videoThumbCache.get(key));
    if (this._videoThumbPending.has(key)) return this._videoThumbPending.get(key);

    const promise = (async () => {
      if (attId) {
        const stored = await this.getMediaBlob(`thumb_${attId}`).catch(() => null);
        if (stored) {
          this._videoThumbCache.set(key, stored);
          return stored;
        }
      }
      const mediaSrc = src.startsWith("data:") ? this.dataUrlToObjectUrl(src) : src;
      const shouldRevoke = mediaSrc !== src && mediaSrc.startsWith("blob:");
      return await new Promise((resolve) => {
        const video = document.createElement("video");
        video.muted = true;
        video.playsInline = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";
        let settled = false;
        const finish = (dataUrl) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          video.src = "";
          if (shouldRevoke) {
            try { URL.revokeObjectURL(mediaSrc); } catch {}
          }
          if (dataUrl) {
            this._videoThumbCache.set(key, dataUrl);
            if (attId) this.saveMediaBlob(`thumb_${attId}`, dataUrl).catch(() => {});
          }
          resolve(dataUrl || null);
        };
        const drawFrame = () => {
          try {
            const vw = video.videoWidth || 320;
            const vh = video.videoHeight || 180;
            if (!vw || !vh) return null;
            const w = Math.min(480, vw);
            const h = Math.max(120, Math.round((w / vw) * vh));
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            canvas.getContext("2d")?.drawImage(video, 0, 0, w, h);
            return canvas.toDataURL("image/jpeg", 0.72);
          } catch {
            return null;
          }
        };
        const timer = setTimeout(() => finish(drawFrame()), 4000);
        video.addEventListener("loadeddata", () => {
          if (!Number.isFinite(video.duration) || video.duration <= 0.6) {
            finish(drawFrame());
            return;
          }
          try {
            video.currentTime = Math.min(0.35, video.duration * 0.2);
          } catch {
            finish(drawFrame());
          }
        }, { once: true });
        video.addEventListener("seeked", () => {
          finish(drawFrame());
        }, { once: true });
        video.addEventListener("error", () => finish(null), { once: true });
        video.src = mediaSrc;
      });
    })().finally(() => {
      this._videoThumbPending.delete(key);
    });

    this._videoThumbPending.set(key, promise);
    return promise;
  }

  hydrateLazyMedia(rootEl) {
    if (!rootEl) return;
    const findAtt = (noteId, attId) => {
      const fromCurrent = (this.currentAttachments || []).find(a => String(a.id) === String(attId));
      if (fromCurrent) return fromCurrent;
      const note = noteId ? this.notes.find(n => String(n.id) === String(noteId)) : null;
      return note?.attachments?.find(a => String(a.id) === String(attId)) || null;
    };

    rootEl.querySelectorAll("img[data-lazy-att-id]").forEach(async (img) => {
      const att = findAtt(img.dataset.lazyNoteId, img.dataset.lazyAttId);
      const src = await this.resolveAttachmentSource(att);
      if (!img.isConnected) return;
      if (src) {
        const displayUrl = src.startsWith("data:") ? this.dataUrlToObjectUrl(src) : src;
        img.src = displayUrl;
        img.classList.remove("att-img-loading");
        img.removeAttribute("data-lazy-att-id");
      } else if (!att?.thumbDataUrl) {
        const fallback = document.createElement("div");
        fallback.className = "att-thumb-fallback";
        fallback.innerHTML = '<i class="fa-regular fa-image" aria-hidden="true"></i>';
        img.replaceWith(fallback);
      }
    });

    rootEl.querySelectorAll("[data-lazy-img-container-id]").forEach(async (wrapEl) => {
      const att = findAtt(wrapEl.dataset.lazyNoteId, wrapEl.dataset.lazyImgContainerId);
      const src = await this.resolveAttachmentSource(att);
      if (src && wrapEl.isConnected) {
        wrapEl.innerHTML = `<img src="${src}" alt="${this.escapeHtml(att?.name || "")}" />`;
        wrapEl.removeAttribute("data-lazy-img-container-id");
      }
    });

    rootEl.querySelectorAll("[data-lazy-video-thumb-id]").forEach(async (previewBtn) => {
      const attId = previewBtn.dataset.lazyVideoThumbId;
      const att = findAtt(previewBtn.dataset.lazyNoteId, attId);
      const src = await this.resolveAttachmentSource(att);
      if (!src || !previewBtn.isConnected) return;
      const thumb = await this.getVideoThumbnail(src, attId);
      if (!thumb || !previewBtn.isConnected) return;
      const iconEl = previewBtn.querySelector("i.fa-film");
      if (iconEl) iconEl.remove();
      if (!previewBtn.querySelector("img")) {
        const thumbImg = document.createElement("img");
        thumbImg.src = thumb;
        thumbImg.alt = att?.name || "Video";
        previewBtn.prepend(thumbImg);
        const playBadge = document.createElement("span");
        playBadge.className = "library-video-thumb-badge";
        playBadge.innerHTML = '<i class="fa-solid fa-play"></i>';
        previewBtn.appendChild(playBadge);
      }
      previewBtn.removeAttribute("data-lazy-video-thumb-id");
    });
  }

  async openAttachmentLightbox(attachment, noteContext = null) {
    let galleryList = [];
    if (noteContext && Array.isArray(noteContext.attachments) && noteContext.attachments.length > 1) {
      galleryList = noteContext.attachments;
    } else if (this.editingNoteId && Array.isArray(this.currentAttachments) && this.currentAttachments.length > 1 && this.currentAttachments.some(a => a.id === attachment.id)) {
      galleryList = this.currentAttachments;
    } else if (this.currentFilter === "library") {
      galleryList = this.notes
        .filter(n => !n.password || n._unlocked)
        .filter(n => !this.libraryFolderFilter || this.libraryFolderFilter === "all" || n.category === this.libraryFolderFilter)
        .flatMap(n => (n.attachments || []).filter(a => {
          if (this.mediaFilter === "favorites") return this.favoriteMediaIds.has(String(a.id));
          if (this.mediaFilter && this.mediaFilter !== "all" && this.mediaFilter !== "playlists") return a.type === this.mediaFilter;
          return true;
        }));
    } else {
      const ownerNote = noteContext || this.notes.find(n => (n.attachments || []).some(a => a.id === attachment.id));
      galleryList = ownerNote?.attachments || [attachment];
    }
    this._lightboxGalleryList = galleryList.length ? galleryList : [attachment];
    this._lightboxGalleryIdx = Math.max(0, this._lightboxGalleryList.findIndex(a => String(a.id) === String(attachment.id)));

    let source = await this.resolveAttachmentSource(attachment);
    if (!source) {
      this.openLightboxSkeleton(attachment.name);
      source = await this.resolveAttachmentSource(attachment);
      if (!this.mediaLightboxModal || this.mediaLightboxModal.style.display === "none") return;
      if (!source) {
        this.closeLightbox();
        this.showToast(this.t("cloudMediaLocalOnly"));
        return;
      }
    }
    this.openLightbox(source, attachment.type, attachment.name, attachment.id);
  }

  async stepLightbox(delta = 1) {
    if (!Array.isArray(this._lightboxGalleryList) || this._lightboxGalleryList.length <= 1) return;
    const len = this._lightboxGalleryList.length;
    const nextIdx = (this._lightboxGalleryIdx + delta + len) % len;
    this._lightboxGalleryIdx = nextIdx;
    const nextAtt = this._lightboxGalleryList[nextIdx];
    if (!nextAtt) return;
    const source = await this.resolveAttachmentSource(nextAtt);
    if (source) this.openLightbox(source, nextAtt.type, nextAtt.name, nextAtt.id, true);
  }

  openLightboxSkeleton(filename) {
    if (!this.mediaLightboxModal) return;
    this.hideSelectionToolbar?.();
    try { window.getSelection()?.removeAllRanges(); } catch {}
    this.mediaLightboxModal.querySelector(".lightbox-content-box")?.classList.add("is-loading");
    if (this.lightboxFilename) this.lightboxFilename.textContent = filename || "media";
    this.lightboxBody.innerHTML = '<div class="codev-orb-loader" role="status" aria-label="Loading"><div class="codev-top-bar"></div><div class="codev-orb-pair"><span class="codev-orb orb-a"></span><span class="codev-orb orb-b"></span></div></div>';
    this.mediaLightboxModal.style.display = "flex";
  }

  async playVoiceNote(playerEl, attId) {
    let foundAtt = null;
    for (const note of this.notes) {
      if (note.attachments) {
        foundAtt = note.attachments.find(a => a.id === attId);
        if (foundAtt) break;
      }
    }
    if (!foundAtt) return;
    const src = await this.resolveAttachmentSource(foundAtt);
    if (!src) {
      this.showToast(this.t("cloudMediaLocalOnly"));
      return;
    }

    const playBtn = playerEl?.querySelector(".note-voice-play-btn i");

    if (this.activeAudio && this.activeAudio._playerEl === playerEl) {
      if (this.activeAudio.paused) {
        this.activeAudio.play().catch(() => {});
        if (playBtn) playBtn.className = "fa-solid fa-pause";
      } else {
        this.activeAudio.pause();
        if (playBtn) playBtn.className = "fa-solid fa-play";
      }
      this.syncMiniPlayerState();
      return;
    }

    if (this.activeAudio) {
      this.activeAudio.pause();
      if (this.activeAudio._playBtn) this.activeAudio._playBtn.className = "fa-solid fa-play";
    }

    const audio = new Audio(src.startsWith("data:") ? this.dataUrlToObjectUrl(src) : src);
    audio._playerEl = playerEl;
    audio._playBtn = playBtn;
    this.activeAudio = audio;
    this._miniPlayerMedia = { rawSrc: src, src, type: "audio", name: foundAtt.name || "Voice Note", attId };
    this._miniPlayerEl = audio;
    this.showMiniPlayer(audio, this._miniPlayerMedia);

    if (playBtn) playBtn.className = "fa-solid fa-pause";
    audio.play().catch(() => {});

    audio.onended = () => {
      if (playBtn) playBtn.className = "fa-solid fa-play";
      this.syncMiniPlayerState();
    };
  }

  formatPlayerTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  setupMiniPlayerDrag() {
    const el = this.miniMediaPlayer;
    if (!el) return;
    try {
      const savedPos = JSON.parse(localStorage.getItem("codev_mini_player_pos") || "null");
      if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
        el.style.left = `${Math.max(8, Math.min(window.innerWidth - 260, savedPos.left))}px`;
        el.style.top = `${Math.max(8, Math.min(window.innerHeight - 90, savedPos.top))}px`;
        el.style.right = "auto";
        el.style.bottom = "auto";
      }
    } catch {}

    let startX = 0, startY = 0, origLeft = 0, origTop = 0, dragging = false;
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, input")) return;
      dragging = true;
      el.classList.add("is-dragging");
      const rect = el.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      el.setPointerCapture?.(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const w = el.offsetWidth || 320;
      const h = el.offsetHeight || 68;
      const nextLeft = Math.max(8, Math.min(window.innerWidth - w - 8, origLeft + (e.clientX - startX)));
      const nextTop = Math.max(8, Math.min(window.innerHeight - h - 8, origTop + (e.clientY - startY)));
      el.style.left = `${nextLeft}px`;
      el.style.top = `${nextTop}px`;
      el.style.right = "auto";
      el.style.bottom = "auto";
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-dragging");
      const rect = el.getBoundingClientRect();
      try {
        localStorage.setItem("codev_mini_player_pos", JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) }));
      } catch {}
    };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  }

  showMiniPlayer(mediaEl, meta) {
    if (!this.miniMediaPlayer || !mediaEl) return;
    this._miniPlayerEl = mediaEl;
    this._miniPlayerMedia = meta;
    if (this.miniPlayerTitle) this.miniPlayerTitle.textContent = meta?.name || "Media";
    if (this.miniPlayerThumb) {
      this.miniPlayerThumb.innerHTML = meta?.type === "video"
        ? '<i class="fa-solid fa-film"></i>'
        : '<i class="fa-solid fa-music"></i>';
      if (meta?.type === "video" && meta?.src) {
        this.getVideoThumbnail(meta.src, meta.attId).then((thumb) => {
          if (thumb && this.miniPlayerThumb && this._miniPlayerMedia?.attId === meta?.attId) {
            this.miniPlayerThumb.innerHTML = `<img src="${thumb}" alt="" />`;
          }
        });
      }
    }
    this.miniMediaPlayer.hidden = false;
    const onTime = () => {
      if (!this.miniPlayerSeek || !Number.isFinite(mediaEl.duration) || mediaEl.duration <= 0) return;
      this.miniPlayerSeek.value = String((mediaEl.currentTime / mediaEl.duration) * 100);
    };
    mediaEl.addEventListener("timeupdate", onTime);
    mediaEl.addEventListener("play", () => this.syncMiniPlayerState());
    mediaEl.addEventListener("pause", () => this.syncMiniPlayerState());
    this.syncMiniPlayerState();
  }

  syncMiniPlayerState() {
    if (!this.miniPlayerPlayBtn || !this._miniPlayerEl) return;
    const ico = this.miniPlayerPlayBtn.querySelector("i");
    if (ico) ico.className = this._miniPlayerEl.paused ? "fa-solid fa-play" : "fa-solid fa-pause";
  }

  toggleMiniPlayerPlayback() {
    const el = this._miniPlayerEl;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
    this.syncMiniPlayerState();
  }

  stepMiniPlayerTrack(dir = 1) {
    const allPlayable = this.notes
      .filter(n => !n.password || n._unlocked)
      .flatMap(n => (n.attachments || []).filter(a => a.type === "audio" || a.type === "video"));
    const playable = (Array.isArray(this._activePlaylistQueue) && this._activePlaylistQueue.length)
      ? this._activePlaylistQueue.map(id => allPlayable.find(a => String(a.id) === String(id))).filter(Boolean)
      : allPlayable;
    if (!playable.length) return;
    const curIdx = playable.findIndex(a => a.id === this._miniPlayerMedia?.attId);
    const nextIdx = (curIdx === -1 ? 0 : (curIdx + dir + playable.length) % playable.length);
    const next = playable[nextIdx];
    if (!next) return;
    this.resolveAttachmentSource(next).then((src) => {
      if (!src) {
        this.openAttachmentLightbox(next);
        return;
      }
      if (this._miniPlayerEl) {
        try { this._miniPlayerEl.pause(); } catch {}
      }
      const el = next.type === "video" ? document.createElement("video") : new Audio();
      el.src = next.type === "video" && src.startsWith("data:") ? this.dataUrlToObjectUrl(src) : src;
      this._miniPlayerEl = el;
      this.activeAudio = el;
      this.showMiniPlayer(el, { src, type: next.type, name: next.name || next.type, attId: next.id });
      el.play().catch(() => {});
    });
  }

  minimizeLightboxToMiniPlayer() {
    const video = this.lightboxBody?.querySelector("video");
    const audio = this.lightboxBody?.querySelector("audio");
    const mediaEl = video || audio;
    if (!mediaEl) return;
    const rawSrc = this._lightboxRawSrc || this._lightboxCurrentSrc || mediaEl.src;
    const name = this._lightboxCurrentName || this.lightboxFilename?.textContent || "Media";
    this._detachedMediaEl = mediaEl;
    this._miniPlayerMedia = {
      rawSrc,
      src: rawSrc,
      objectUrl: this._lightboxObjectUrl || null,
      type: video ? "video" : "audio",
      name,
      attId: this._lightboxCurrentAttId || null
    };
    this.showMiniPlayer(mediaEl, this._miniPlayerMedia);
    mediaEl.play?.().catch(() => {});
    if (this.mediaLightboxModal) this.mediaLightboxModal.style.display = "none";
  }

  async expandMiniPlayer() {
    if (!this._miniPlayerMedia) return;
    const { rawSrc, src, type, name, attId } = this._miniPlayerMedia;
    const prevEl = this._miniPlayerEl;
    const time = prevEl?.currentTime || 0;
    const wasPlaying = prevEl && !prevEl.paused;
    let resolvedSrc = rawSrc || src;
    if (attId) {
      let found = this.currentAttachments?.find(a => String(a.id) === String(attId))
        || this.chatPendingAttachments?.find(a => String(a.id) === String(attId));
      if (!found) {
        for (const n of this.notes) {
          found = n.attachments?.find(a => String(a.id) === String(attId));
          if (found) break;
        }
      }
      if (found) {
        const fetched = await this.resolveAttachmentSource(found);
        if (fetched) resolvedSrc = fetched;
      }
    }
    if (!resolvedSrc) return;
    if (prevEl) {
      try { prevEl.pause(); } catch {}
    }
    this.openLightbox(resolvedSrc, type, name, attId);
    const newMedia = this.lightboxBody?.querySelector("video, audio");
    if (newMedia) {
      const seekAndResume = () => {
        try { if (Number.isFinite(time) && time > 0) newMedia.currentTime = time; } catch {}
        if (wasPlaying) newMedia.play?.().catch(() => {});
      };
      if (newMedia.readyState >= 1) seekAndResume();
      else newMedia.addEventListener("loadedmetadata", seekAndResume, { once: true });
      this._miniPlayerEl = newMedia;
    }
  }

  closeMiniPlayer() {
    if (this._miniPlayerEl) {
      try { this._miniPlayerEl.pause(); } catch {}
    }
    if (this.activeAudio && this.activeAudio === this._miniPlayerEl) {
      if (this.activeAudio._playBtn) this.activeAudio._playBtn.className = "fa-solid fa-play";
      this.activeAudio = null;
    }
    this._miniPlayerEl = null;
    this._miniPlayerMedia = null;
    if (this.miniMediaPlayer) this.miniMediaPlayer.hidden = true;
  }

  // Lightbox
  dataUrlToObjectUrl(dataUrl) {
    try {
      const [meta, b64] = dataUrl.split(",");
      if (!b64) return dataUrl;
      const mime = (meta.match(/data:([^;]+)/) || [])[1] || "application/octet-stream";
      const bin = atob(b64);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([arr], { type: mime }));
    } catch {
      return dataUrl;
    }
  }

  openLightbox(src, type, filename, attId = null, keepGallery = false) {
    if (!this.mediaLightboxModal) return;
    this._lightboxCurrentAttId = attId;
    if (!keepGallery) {
      const idx = (this._lightboxGalleryList || []).findIndex(a => String(a.id) === String(attId));
      if (idx === -1) {
        this._lightboxGalleryList = [{ id: attId, type, name: filename, dataUrl: src }];
        this._lightboxGalleryIdx = 0;
      } else {
        this._lightboxGalleryIdx = idx;
      }
    }
    const galleryLen = (this._lightboxGalleryList || []).length;
    const showNav = galleryLen > 1;
    if (this.lightboxPrevBtn) this.lightboxPrevBtn.hidden = !showNav;
    if (this.lightboxNextBtn) this.lightboxNextBtn.hidden = !showNav;
    if (this.lightboxCounter) {
      this.lightboxCounter.hidden = !showNav;
      if (showNav) this.lightboxCounter.textContent = `${this._lightboxGalleryIdx + 1} / ${galleryLen}`;
    }
    this.mediaLightboxModal.querySelector(".lightbox-content-box")?.classList.remove("is-loading");
    this.hideSelectionToolbar?.();
    try { window.getSelection()?.removeAllRanges(); } catch {}
    if (!src) {
      this.showToast(this.t("cloudMediaLocalOnly"));
      return;
    }
    if (this._lightboxObjectUrl && this._lightboxObjectUrl !== this._miniPlayerMedia?.objectUrl) {
      URL.revokeObjectURL(this._lightboxObjectUrl);
    }
    this._lightboxObjectUrl = null;
    this._lightboxRawSrc = src;
    this.lightboxBody.innerHTML = "";
    const mediaSrc = (type === "video" || type === "audio") && src.startsWith("data:")
      ? (this._lightboxObjectUrl = this.dataUrlToObjectUrl(src))
      : src;

    if (type === "video") {
      const wrap = document.createElement("div");
      wrap.className = "custom-video-player is-paused";

      const video = document.createElement("video");
      video.src = mediaSrc;
      video.controls = false;
      video.playsInline = true;
      video.preload = "metadata";
      video.loop = false;

      const centerPlay = document.createElement("button");
      centerPlay.type = "button";
      centerPlay.className = "cvp-center-play";
      centerPlay.innerHTML = '<i class="fa-solid fa-play"></i>';
      centerPlay.setAttribute("aria-label", "Play / Pause");

      const controls = document.createElement("div");
      controls.className = "cvp-controls";
      controls.innerHTML = `
        <input type="range" class="cvp-seek" min="0" max="100" step="0.1" value="0" aria-label="Seek video" />
        <div class="cvp-row">
          <div class="cvp-left">
            <button type="button" class="cvp-btn cvp-play" title="Play / Pause"><i class="fa-solid fa-play"></i></button>
            <button type="button" class="cvp-btn cvp-rew" title="-10s"><i class="fa-solid fa-rotate-left"></i></button>
            <button type="button" class="cvp-btn cvp-fwd" title="+10s"><i class="fa-solid fa-rotate-right"></i></button>
            <div class="cvp-vol-wrap">
              <button type="button" class="cvp-btn cvp-mute" title="Mute"><i class="fa-solid fa-volume-high"></i></button>
              <input type="range" class="cvp-vol-slider" min="0" max="1" step="0.05" value="1" aria-label="Volume" />
            </div>
            <span class="cvp-time">0:00 / 0:00</span>
          </div>
          <div class="cvp-right">
            <div class="cvp-settings-menu" hidden>
              <div class="cvp-settings-section">
                <span class="cvp-settings-label">${this.t("playbackSpeed")}</span>
                <div class="cvp-speed-pills">
                  ${[0.5, 0.75, 1, 1.25, 1.5, 2].map(s => `<button type="button" class="cvp-speed-pill${s === 1 ? " active" : ""}" data-cvp-speed="${s}">${s}x</button>`).join("")}
                </div>
              </div>
              <button type="button" class="cvp-loop-row">
                <span>${this.t("loopLabel")}</span>
                <span class="cvp-loop-state">${this.t("offLabel")}</span>
              </button>
            </div>
            <button type="button" class="cvp-btn cvp-settings-btn" title="${this.t("settings")}"><svg class="codev-gear-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg></button>
            <button type="button" class="cvp-btn cvp-pip" title="${this.t("pictureInPicture")}"><i class="fa-solid fa-up-right-from-square"></i></button>
            <button type="button" class="cvp-btn cvp-mini" title="Mini player"><i class="fa-solid fa-down-left-and-up-right-to-center"></i></button>
            <button type="button" class="cvp-btn cvp-fs" title="Fullscreen"><i class="fa-solid fa-expand"></i></button>
          </div>
        </div>
      `;

      const seek = controls.querySelector(".cvp-seek");
      const playBtn = controls.querySelector(".cvp-play");
      const rewBtn = controls.querySelector(".cvp-rew");
      const fwdBtn = controls.querySelector(".cvp-fwd");
      const muteBtn = controls.querySelector(".cvp-mute");
      const volSlider = controls.querySelector(".cvp-vol-slider");
      const timeSpan = controls.querySelector(".cvp-time");
      const settingsBtn = controls.querySelector(".cvp-settings-btn");
      const settingsMenu = controls.querySelector(".cvp-settings-menu");
      const loopRow = controls.querySelector(".cvp-loop-row");
      const loopState = controls.querySelector(".cvp-loop-state");
      const pipBtn = controls.querySelector(".cvp-pip");
      const miniBtn = controls.querySelector(".cvp-mini");
      const fsBtn = controls.querySelector(".cvp-fs");

      const togglePlay = () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      };
      video.addEventListener("click", togglePlay);
      centerPlay.addEventListener("click", togglePlay);
      playBtn.addEventListener("click", togglePlay);
      rewBtn.addEventListener("click", () => { video.currentTime = Math.max(0, video.currentTime - 10); });
      fwdBtn.addEventListener("click", () => { video.currentTime = Math.min(video.duration || 0, video.currentTime + 10); });

      video.addEventListener("play", () => {
        wrap.classList.remove("is-paused");
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        centerPlay.innerHTML = '<i class="fa-solid fa-pause"></i>';
      });
      video.addEventListener("pause", () => {
        wrap.classList.add("is-paused");
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        centerPlay.innerHTML = '<i class="fa-solid fa-play"></i>';
      });
      video.addEventListener("timeupdate", () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          seek.value = String((video.currentTime / video.duration) * 100);
          timeSpan.textContent = `${this.formatPlayerTime(video.currentTime)} / ${this.formatPlayerTime(video.duration)}`;
        }
      });
      video.addEventListener("loadedmetadata", () => {
        wrap.classList.add("is-ready");
        timeSpan.textContent = `0:00 / ${this.formatPlayerTime(video.duration)}`;
      });
      video.addEventListener("error", () => {
        this.showToast(this.currentLanguage === "ar" ? "تعذر تشغيل صيغة الفيديو في المتصفح — يمكنك حفظه مباشرة." : "Unsupported browser video codec — use Download to save.");
      });
      seek.addEventListener("input", () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          video.currentTime = (Number(seek.value) / 100) * video.duration;
        }
      });
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        muteBtn.innerHTML = video.muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
        if (volSlider) volSlider.value = video.muted ? "0" : String(video.volume);
      });
      volSlider?.addEventListener("input", () => {
        const val = Number(volSlider.value);
        video.volume = val;
        video.muted = val === 0;
        muteBtn.innerHTML = video.muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
      });
      settingsBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (settingsMenu) settingsMenu.hidden = !settingsMenu.hidden;
      });
      settingsMenu?.querySelectorAll("[data-cvp-speed]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const spd = Number(btn.dataset.cvpSpeed) || 1;
          video.playbackRate = spd;
          settingsMenu.querySelectorAll("[data-cvp-speed]").forEach(b => b.classList.toggle("active", b === btn));
        });
      });
      loopRow?.addEventListener("click", (e) => {
        e.stopPropagation();
        video.loop = !video.loop;
        if (loopState) loopState.textContent = this.t(video.loop ? "onLabel" : "offLabel");
        this.lightboxLoopBtn?.classList.toggle("active", video.loop);
      });
      pipBtn?.addEventListener("click", async () => {
        try {
          if (document.pictureInPictureElement) {
            await document.exitPictureInPicture();
          } else if (document.pictureInPictureEnabled && video.requestPictureInPicture) {
            await video.requestPictureInPicture();
          } else {
            this.minimizeLightboxToMiniPlayer();
          }
        } catch {
          this.minimizeLightboxToMiniPlayer();
        }
      });
      miniBtn?.addEventListener("click", () => this.minimizeLightboxToMiniPlayer());
      fsBtn.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else wrap.requestFullscreen?.().catch(() => {});
      });

      wrap.append(video, centerPlay, controls);
      this.lightboxBody.appendChild(wrap);
    } else if (type === "audio") {
      const audio = document.createElement("audio");
      audio.src = mediaSrc;
      audio.controls = true;
      this.lightboxBody.appendChild(audio);
    } else if (type === "image") {
      const img = document.createElement("img");
      img.src = src;
      img.alt = filename || "Media Preview";
      this.lightboxBody.appendChild(img);
    } else {
      const filePreview = document.createElement("div");
      filePreview.className = "lightbox-file-preview";
      filePreview.innerHTML = '<i class="fa-solid fa-file-lines"></i>';
      const fileName = document.createElement("span");
      fileName.textContent = filename || "Attachment";
      filePreview.appendChild(fileName);
      this.lightboxBody.appendChild(filePreview);
    }

    if (this.lightboxFilename) this.lightboxFilename.textContent = filename || "media";
    if (this.lightboxMinimizeBtn) {
      this.lightboxMinimizeBtn.style.display = (type === "video" || type === "audio") ? "inline-flex" : "none";
    }
    if (this.lightboxPlaylistBtn) {
      this.lightboxPlaylistBtn.style.display = attId ? "inline-flex" : "none";
    }
    if (this.lightboxLoopBtn) {
      this.lightboxLoopBtn.style.display = type === "video" ? "inline-flex" : "none";
      this.lightboxLoopBtn.classList.remove("active");
      this.lightboxLoopBtn.setAttribute("aria-pressed", "false");
      this.lightboxLoopBtn.title = this.currentLanguage === "ar" ? "تكرار الفيديو" : "Loop video";
    }
    if (this.lightboxEditImgBtn) {
      this.lightboxEditImgBtn.style.display = type === "image" ? "inline-flex" : "none";
    }
    if (this.lightboxCopyBtn) {
      this.lightboxCopyBtn.style.display = type === "image" ? "inline-flex" : "none";
    }
    if (this.lightboxDownloadBtn) {
      this._lightboxCurrentSrc = mediaSrc;
      this._lightboxCurrentName = filename || "media";
      this.lightboxDownloadBtn.style.display = "inline-flex";
      this.lightboxDownloadBtn.href = mediaSrc;
      this.lightboxDownloadBtn.download = filename || "media";
    }

    this.mediaLightboxModal.style.display = "flex";
  }

  closeLightbox() {
    if (this.mediaLightboxModal) {
      this.mediaLightboxModal.style.display = "none";
      if (this.lightboxBody) this.lightboxBody.innerHTML = "";
    }
    if (this._lightboxObjectUrl && this._lightboxObjectUrl !== this._miniPlayerMedia?.objectUrl) {
      URL.revokeObjectURL(this._lightboxObjectUrl);
    }
    this._lightboxObjectUrl = null;
  }

  // WhatsApp-Style Rich Link Card Preview
  extractFirstUrl(text) {
    const m = String(text || "").match(/https?:\/\/[^\s<>"')]+/i);
    return m ? m[0].replace(/[.,;!?]+$/, "") : "";
  }

  parseYouTubeId(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtu.be")) return u.pathname.replace(/^\/+/, "").split("/")[0] || null;
      if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] || null;
      return u.searchParams.get("v");
    } catch {
      return null;
    }
  }

  scheduleChatLinkPreview() {
    const url = this.extractFirstUrl(this.getEditorText(this.chatInput));
    if (!url) {
      this._dismissedPreviewUrl = null;
      this.clearChatLinkPreview();
      return;
    }
    if (url === this._dismissedPreviewUrl) return;
    if (this.pendingChatLinkPreview?.url === url) return;
    clearTimeout(this._linkPreviewTimer);
    this._linkPreviewTimer = setTimeout(() => this.fetchLinkMetadata(url), 260);
  }

  clearChatLinkPreview() {
    clearTimeout(this._linkPreviewTimer);
    this.pendingChatLinkPreview = null;
    if (this.chatLinkPreviewCard) this.chatLinkPreviewCard.hidden = true;
  }

  async fetchLinkMetadata(url) {
    if (!url) return;
    if (this._linkMetaCache.has(url)) {
      this.applyChatLinkPreview(this._linkMetaCache.get(url));
      return;
    }
    let host = url;
    try { host = new URL(url).hostname.replace(/^www\./, ""); } catch {}
    const ytId = this.parseYouTubeId(url);
    const meta = {
      url,
      domain: host,
      title: host,
      description: "",
      image: ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : `https://www.google.com/s2/favicons?sz=128&domain=${encodeURIComponent(host)}`,
      isVideo: Boolean(ytId || /tiktok\.com|instagram\.com\/reel|youtube\.com|youtu\.be|fb\.watch/i.test(url))
    };
    this.applyChatLinkPreview(meta);
    try {
      let resolved = false;
      if (ytId || /tiktok\.com/i.test(url)) {
        const endpoint = ytId
          ? `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`
          : `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`;
        const res = await fetch(endpoint);
        if (res.ok) {
          const data = await res.json();
          if (data?.title) meta.title = data.title;
          if (data?.author_name) meta.description = data.author_name;
          if (data?.thumbnail_url) meta.image = data.thumbnail_url;
          resolved = Boolean(data?.title || data?.thumbnail_url);
        }
      }
      if (!resolved) {
        const microRes = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(url)}`);
        if (microRes.ok) {
          const json = await microRes.json();
          const d = json?.data;
          if (d) {
            if (d.title) meta.title = d.title;
            if (d.description) meta.description = d.description.slice(0, 140);
            else if (d.author) meta.description = d.author;
            if (d.image?.url) meta.image = d.image.url;
            else if (d.logo?.url) meta.image = d.logo.url;
            resolved = true;
          }
        }
      }
      if (!resolved) {
        const noembedRes = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(url)}`);
        if (noembedRes.ok) {
          const data = await noembedRes.json();
          if (data?.title) meta.title = data.title;
          if (data?.author_name) meta.description = data.author_name;
          if (data?.thumbnail_url) meta.image = data.thumbnail_url;
        }
      }
    } catch {}
    this._linkMetaCache.set(url, meta);
    if (this.extractFirstUrl(this.getEditorText(this.chatInput)) === url && this._dismissedPreviewUrl !== url) {
      this.applyChatLinkPreview(meta);
    }
  }

  applyChatLinkPreview(meta) {
    if (!meta || !this.chatLinkPreviewCard) return;
    this.pendingChatLinkPreview = meta;
    if (this.chatLinkTitle) this.chatLinkTitle.textContent = meta.title || meta.domain;
    if (this.chatLinkDesc) {
      this.chatLinkDesc.textContent = meta.description || "";
      this.chatLinkDesc.hidden = !meta.description;
    }
    if (this.chatLinkDomain) this.chatLinkDomain.textContent = meta.domain || "";
    if (this.chatLinkThumb && meta.image) {
      this.chatLinkThumb.src = meta.image;
      if (this.chatLinkThumbWrap) this.chatLinkThumbWrap.hidden = false;
    } else if (this.chatLinkThumbWrap) {
      this.chatLinkThumbWrap.hidden = true;
    }
    if (this.chatLinkPlayBadge) this.chatLinkPlayBadge.hidden = !meta.isVideo;
    this.chatLinkPreviewCard.hidden = false;
  }

  renderNoteLinkPreviewHtml(lp) {
    if (!lp?.url) return "";
    const thumb = lp.image
      ? `<div class="link-preview-thumb-wrap"><img src="${this.escapeHtml(lp.image)}" alt="" loading="lazy" />${lp.isVideo ? '<span class="link-preview-play"><i class="fa-solid fa-play"></i></span>' : ""}</div>`
      : "";
    return `<a href="${this.escapeHtml(lp.url)}" target="_blank" rel="noopener noreferrer" class="note-link-preview-card">
      ${thumb}
      <div class="link-preview-meta">
        <div class="link-preview-title">${this.escapeHtml(lp.title || lp.domain || lp.url)}</div>
        ${lp.description ? `<div class="link-preview-desc">${this.escapeHtml(lp.description)}</div>` : ""}
        <div class="link-preview-domain">${this.escapeHtml(lp.domain || "")}</div>
      </div>
    </a>`;
  }

  // WhatsApp-Style Canvas Image Editor
  bindImageEditorEvents() {
    if (!this.imageEditorModal || this.imageEditorModal.dataset.bound === "1") return;
    this.imageEditorModal.dataset.bound = "1";
    this._imgFilterIndex = 0;
    this._imgDrawActive = false;
    this._imgBrushColor = "#ef4444";
    this._imgHistory = [];

    const filters = [
      { name: "Original", css: "none" },
      { name: "Vivid", css: "saturate(1.45) contrast(1.08)" },
      { name: "B&W", css: "grayscale(1) contrast(1.12)" },
      { name: "Warm", css: "sepia(0.32) saturate(1.2)" },
      { name: "Dramatic", css: "contrast(1.28) brightness(0.95)" }
    ];

    const pushHistory = () => {
      const c = this.imageEditorCanvas;
      if (!c || !c.width) return;
      this._imgHistory.push(c.toDataURL("image/png"));
      if (this._imgHistory.length > 12) this._imgHistory.shift();
    };

    this.imgEditCancelBtn?.addEventListener("click", () => {
      this.imageEditorModal.hidden = true;
      if (this.imgEditOverlayTextInput) this.imgEditOverlayTextInput.hidden = true;
    });

    this.imgEditUndoBtn?.addEventListener("click", () => {
      const prev = this._imgHistory.pop();
      if (!prev) return;
      this.loadSrcIntoImageCanvas(prev, false);
    });

    this.imgEditRotateBtn?.addEventListener("click", () => {
      const c = this.imageEditorCanvas;
      if (!c?.width) return;
      pushHistory();
      const tmp = document.createElement("canvas");
      tmp.width = c.height;
      tmp.height = c.width;
      const tctx = tmp.getContext("2d");
      tctx.translate(tmp.width / 2, tmp.height / 2);
      tctx.rotate(Math.PI / 2);
      tctx.drawImage(c, -c.width / 2, -c.height / 2);
      c.width = tmp.width;
      c.height = tmp.height;
      c.getContext("2d").drawImage(tmp, 0, 0);
    });

    this.imgEditCropBtn?.addEventListener("click", () => {
      const c = this.imageEditorCanvas;
      if (!c?.width) return;
      const size = Math.min(c.width, c.height);
      if (c.width === c.height) return;
      pushHistory();
      const sx = Math.floor((c.width - size) / 2);
      const sy = Math.floor((c.height - size) / 2);
      const tmp = document.createElement("canvas");
      tmp.width = size;
      tmp.height = size;
      tmp.getContext("2d").drawImage(c, sx, sy, size, size, 0, 0, size, size);
      c.width = size;
      c.height = size;
      c.getContext("2d").drawImage(tmp, 0, 0);
    });

    this.imgEditFilterBtn?.addEventListener("click", () => {
      const c = this.imageEditorCanvas;
      if (!c?.width) return;
      pushHistory();
      this._imgFilterIndex = (this._imgFilterIndex + 1) % filters.length;
      const f = filters[this._imgFilterIndex];
      const tmp = document.createElement("canvas");
      tmp.width = c.width;
      tmp.height = c.height;
      const tctx = tmp.getContext("2d");
      tctx.filter = f.css;
      tctx.drawImage(c, 0, 0);
      c.getContext("2d").clearRect(0, 0, c.width, c.height);
      c.getContext("2d").drawImage(tmp, 0, 0);
      if (this.imgEditFilterBadge) {
        this.imgEditFilterBadge.textContent = f.name;
        this.imgEditFilterBadge.hidden = false;
      }
      if (this.imgEditBrushBar) this.imgEditBrushBar.hidden = false;
    });

    this.imgEditDrawBtn?.addEventListener("click", () => {
      this._imgDrawActive = !this._imgDrawActive;
      this.imgEditDrawBtn.classList.toggle("active", this._imgDrawActive);
      if (this.imgEditBrushBar) this.imgEditBrushBar.hidden = !this._imgDrawActive && this.imgEditFilterBadge?.hidden;
    });

    this.imgEditBrushBar?.addEventListener("click", (e) => {
      const sw = e.target.closest(".brush-swatch");
      if (!sw) return;
      this._imgBrushColor = sw.dataset.brush || "#ef4444";
      this.imgEditBrushBar.querySelectorAll(".brush-swatch").forEach(b => b.classList.remove("active"));
      sw.classList.add("active");
    });

    this.imgEditTextBtn?.addEventListener("click", () => {
      if (!this.imgEditOverlayTextInput) return;
      this.imgEditOverlayTextInput.hidden = !this.imgEditOverlayTextInput.hidden;
      if (!this.imgEditOverlayTextInput.hidden) this.imgEditOverlayTextInput.focus();
    });

    this.imgEditOverlayTextInput?.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      const txt = this.imgEditOverlayTextInput.value.trim();
      const c = this.imageEditorCanvas;
      if (txt && c?.width) {
        pushHistory();
        const ctx = c.getContext("2d");
        const fs = Math.max(22, Math.round(c.width * 0.055));
        ctx.font = `700 ${fs}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(0,0,0,0.65)";
        ctx.fillText(txt, c.width / 2 + 2, c.height - fs + 2);
        ctx.fillStyle = this._imgBrushColor || "#ffffff";
        ctx.fillText(txt, c.width / 2, c.height - fs);
        this.imgEditOverlayTextInput.value = "";
      }
      this.imgEditOverlayTextInput.hidden = true;
    });

    let drawing = false;
    const canvasPos = (e) => {
      const c = this.imageEditorCanvas;
      const r = c.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
    };
    this.imageEditorCanvas?.addEventListener("pointerdown", (e) => {
      if (!this._imgDrawActive) return;
      drawing = true;
      pushHistory();
      const p = canvasPos(e);
      const ctx = this.imageEditorCanvas.getContext("2d");
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.strokeStyle = this._imgBrushColor || "#ef4444";
      ctx.lineWidth = Math.max(4, Math.round(this.imageEditorCanvas.width * 0.008));
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      this.imageEditorCanvas.setPointerCapture?.(e.pointerId);
    });
    this.imageEditorCanvas?.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = canvasPos(e);
      const ctx = this.imageEditorCanvas.getContext("2d");
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const endDraw = () => { drawing = false; };
    this.imageEditorCanvas?.addEventListener("pointerup", endDraw);
    this.imageEditorCanvas?.addEventListener("pointercancel", endDraw);

    this.imgEditCopyBtn?.addEventListener("click", () => {
      if (!this.imageEditorCanvas?.width) return;
      this.copyImageToClipboard(this.imageEditorCanvas.toDataURL("image/png"));
    });

    this.imgEditDownloadBtn?.addEventListener("click", () => {
      if (!this.imageEditorCanvas?.width) return;
      const a = document.createElement("a");
      a.href = this.imageEditorCanvas.toDataURL("image/png");
      a.download = this._imgEditTarget?.att?.name || `edited_${Date.now()}.png`;
      a.click();
    });

    this.imgEditApplyBtn?.addEventListener("click", async () => {
      if (!this.imageEditorCanvas?.width || !this._imgEditTarget) return;
      const outUrl = this.imageEditorCanvas.toDataURL("image/jpeg", 0.9);
      const { att, source } = this._imgEditTarget;
      att.dataUrl = outUrl;
      try { await this.saveMediaBlob(att.id, outUrl); } catch {}
      this._mediaBlobCache?.set(String(att.id), outUrl);
      for (const n of this.notes) {
        const match = n.attachments?.find(a => String(a.id) === String(att.id));
        if (match) { match.dataUrl = outUrl; n.updatedAt = new Date().toISOString(); }
      }
      if (source === "chat") this.renderChatAttachmentsPreview();
      if (source === "editor") { this.renderEditorAttachments(); this.saveEditorDraft(); }
      this.saveNotes();
      this.render();
      if (this.mediaLightboxModal?.style.display === "flex") {
        const lbImg = this.lightboxBody?.querySelector("img");
        if (lbImg) lbImg.src = outUrl;
        this._lightboxCurrentSrc = outUrl;
      }
      this.imageEditorModal.hidden = true;
      this.showToast(this.t("savedSuccess"));
    });
  }

  loadSrcIntoImageCanvas(src, resetHistory = true) {
    if (!this.imageEditorCanvas || !src) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const c = this.imageEditorCanvas;
      const maxDim = 1280;
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      if (resetHistory) this._imgHistory = [];
    };
    img.src = src;
  }

  async openImageEditor(att, source = "lightbox") {
    if (!this.imageEditorModal || !att) return;
    const src = att.dataUrl || await this.resolveAttachmentSource(att);
    if (!src) {
      this.showToast(this.t("cloudMediaLocalOnly"));
      return;
    }
    this._imgEditTarget = { att, source };
    this._imgDrawActive = false;
    this._imgFilterIndex = 0;
    this.imgEditDrawBtn?.classList.remove("active");
    if (this.imgEditBrushBar) this.imgEditBrushBar.hidden = true;
    if (this.imgEditFilterBadge) this.imgEditFilterBadge.hidden = true;
    if (this.imgEditOverlayTextInput) this.imgEditOverlayTextInput.hidden = true;
    this.imageEditorModal.hidden = false;
    this.loadSrcIntoImageCanvas(src, true);
  }

  bindGlobalFileDrop() {
    const dropOverlay = document.getElementById("codevDropOverlay");
    if (!dropOverlay || document.body.dataset.dropBound === "1") return;
    document.body.dataset.dropBound = "1";
    let dragDepth = 0;
    const hasFiles = (e) => Array.from(e.dataTransfer?.types || []).includes("Files");
    window.addEventListener("dragenter", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepth += 1;
      dropOverlay.hidden = false;
    });
    window.addEventListener("dragover", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
    });
    window.addEventListener("dragleave", (e) => {
      if (!hasFiles(e)) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) dropOverlay.hidden = true;
    });
    window.addEventListener("drop", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepth = 0;
      dropOverlay.hidden = true;
      const files = e.dataTransfer?.files;
      if (!files || !files.length) return;
      if (this.editorModal?.classList.contains("active")) {
        this.handleFileUpload({ target: { files, value: "" } });
      } else {
        this.handleChatMediaInput({ target: { files, value: "" } });
      }
    });
  }

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // FEATURE 3: AUTOMATIC ACCOUNT-KEYED CLOUD SYNC (NO MANUAL MODALS)
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // FEATURE 3: DETERMINISTIC MASTER CLOUD SYNC ACROSS ALL DEVICES
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  async autoSyncAccount() {
    if (window.location.protocol === "file:") return;
    const bridge = window.CodevFirebase;
    if (!bridge) {
      if (this.currentUser?.firebaseUid) {
        this.handleCloudSyncError({ code: "cloud/sdk-unavailable" });
      }
      return;
    }
    try {
      const redirectResult = await this.withCloudTimeout(bridge.getRedirectResult(), "redirect");
      if (redirectResult?.user) await this.handleFirebaseAuthState(redirectResult.user);
      const user = bridge.auth.currentUser || await this.withCloudTimeout(bridge.authReady, "authentication");
      if (user) await this.handleFirebaseAuthState(user);
      else if (!bridge.auth.currentUser && this.currentUser?.firebaseUid) {
        this.currentUser = null;
        this.saveCurrentUser(null);
        this.updateAuthUI();
      }
    } catch (error) {
      this.handleCloudSyncError(error);
    }
  }

  stopAccountWatch() {
    if (this.accountWatchUnsubscribe) {
      try {
        this.accountWatchUnsubscribe();
      } catch (e) {
        console.warn("Error stopping account watch:", e);
      }
      this.accountWatchUnsubscribe = null;
    }
    this.accountWatchUid = null;
    this.isCloudConnected = false;
    this.pendingCloudNoteIds.clear();
    this.pendingCloudSettings = false;
    clearTimeout(this.cloudPushTimer);
    clearTimeout(this.cloudSyncTimer);
  }

  async handleFirebaseAuthState(user) {
    if (!user) {
      this.stopAccountWatch();
      if (this.currentUser?.firebaseUid) {
        this.currentUser = null;
        this.saveCurrentUser(null);
        this.updateAuthUI();
      }
      this.updateSyncUI();
      return;
    }

    const providerIds = (user.providerData || []).map(item => item.providerId);
    if (providerIds.includes("password") && !user.emailVerified) {
      if (this.pendingEmailAuth) return;
      this.stopAccountWatch();
      if (this.currentUser?.firebaseUid) {
        this.currentUser = null;
        this.saveCurrentUser(null);
        this.updateAuthUI();
      }
      if (window.CodevFirebase?.auth.currentUser?.uid === user.uid) {
        await window.CodevFirebase.signOut();
      }
      this.showToast(this.t("authEmailNotVerified").replace("{email}", user.email || ""));
      return;
    }

    const uid = user.uid;
    if (!uid || this.firebaseSyncUid === uid) return;
    this.firebaseSyncUid = uid;

    const provider = providerIds.includes("google.com")
      ? "google"
      : providerIds.includes("password") ? "email" : "phone";
    const currentUser = {
      uid,
      id: uid,
      firebaseUid: uid,
      name: user.displayName || user.email?.split("@")[0] || this.t("phoneUser"),
      email: user.email || "",
      picture: user.photoURL || "avatar.png",
      provider
    };
    const isNewSession = this.currentUser?.firebaseUid !== uid;
    const showWelcome = isNewSession && this.authModal?.style.display === "flex";
    this.currentUser = currentUser;
    this.isCloudConnected = false;
    this.saveCurrentUser(currentUser);
    this.updateAuthUI();
    if (showWelcome) this.closeAuthModal();

    try {
      if (this.localNotesOwnerUid !== uid) {
        if (this.localNotesOwnerUid) {
          localStorage.setItem(`offline_notes_data_${this.localNotesOwnerUid}`, JSON.stringify(this.notes));
          localStorage.setItem(`offline_notes_categories_${this.localNotesOwnerUid}`, JSON.stringify(this.categories));
          localStorage.setItem(`offline_notes_deleted_${this.localNotesOwnerUid}`, JSON.stringify(this.deletedNoteTombstones));
        }
        const accountNotes = localStorage.getItem(`offline_notes_data_${uid}`);
        const accountCategories = localStorage.getItem(`offline_notes_categories_${uid}`);
        this.notes = accountNotes ? JSON.parse(accountNotes) : [];
        this.trashedNotes = this.loadTrashedNotes(uid);
        this.categories = accountCategories ? JSON.parse(accountCategories) : ["Personal", "Work", "Ideas", "Important", "Study"];
        this.deletedNoteTombstones = this.loadDeletedNoteTombstones(uid);
        this.categoriesUpdatedAt = Number(localStorage.getItem(`codev_categories_updated_at_${uid}`) || 0);
        this.activeNote = null;
      }
      this.localNotesOwnerUid = uid;
      localStorage.setItem("codev_notes_owner_uid", uid);
      this.noteSnapshot = new Map(this.notes.map(note => [String(note.id), this.noteSnapshotValue(note)]));
      this.noteUpdatedAtMap = new Map(this.notes.map(note => [String(note.id), this.timestampMillis(note.updatedAt || note.createdAt)]));
      this.categorySnapshot = JSON.stringify(this.categories);
      this.saveNotes(false);
      this.saveCategories(false);
      this.renderCategories();
      this.renderNotes();
      this.renderTrashList();

      this.ensureRealtimeWatch(uid);

      await this.syncAccountData(uid);
      if (this.pendingFirstNoteAction) {
        const pendingAction = this.pendingFirstNoteAction;
        this.pendingFirstNoteAction = null;
        this.closeFirstNotePrompt(true);
        pendingAction();
      }
      if (showWelcome) this.showToast(this.t("authSuccessToast").replace("{name}", currentUser.name));
    } finally {
      this.firebaseSyncUid = null;
    }
  }

  mergeNotesWithRemoteRecords(remoteRecords = []) {
    const candidates = new Map();
    const timestamp = value => this.timestampMillis(value);
    const addCandidate = (record, source) => {
      if (!record || record.id == null) return;
      const id = String(record.id);
      const current = candidates.get(id);
      const time = timestamp(record.updatedAt);
      if (!current || time > current.time) {
        candidates.set(id, { record, time, source });
      } else if (time === current.time) {
        if (record.deleted && !current.record.deleted) {
          candidates.set(id, { record, time, source });
        } else if (record.deleted === current.record.deleted && source === "remote") {
          candidates.set(id, { record, time, source });
        }
      }
    };

    this.notes.forEach(note => addCandidate({
      id: note.id,
      deleted: false,
      updatedAt: timestamp(note.updatedAt || note.createdAt),
      note
    }, "local"));
    Object.entries(this.deletedNoteTombstones).forEach(([id, updatedAt]) => addCandidate({ id, deleted: true, updatedAt }, "local"));
    remoteRecords.forEach(record => addCandidate(record, "remote"));

    const mergedNotes = [];
    const mergedTombstones = {};
    const localWinsIds = [];
    const remoteById = new Map(remoteRecords.map(r => [String(r.id), r]));

    candidates.forEach(({ record, source }, id) => {
      if (record.deleted) {
        mergedTombstones[id] = timestamp(record.updatedAt);
        const rem = remoteById.get(id);
        if (!rem || !rem.deleted || timestamp(rem.updatedAt) < mergedTombstones[id]) {
          localWinsIds.push(id);
        }
        return;
      }
      let note = { ...record.note, id: record.note?.id || id };
      const localVersion = this.notes.find(item => String(item.id) === id);
      if (source === "remote" && localVersion) note = this.keepLocalMedia(note, localVersion);
      delete note._unlocked;
      mergedNotes.push(note);
      if (source === "local") {
        const rem = remoteById.get(id);
        if (!rem || rem.deleted || timestamp(rem.updatedAt) < timestamp(note.updatedAt || note.createdAt)) {
          localWinsIds.push(id);
        }
      }
    });

    mergedNotes.sort((a, b) => timestamp(b.updatedAt || b.createdAt) - timestamp(a.updatedAt || a.createdAt));

    const prevSig = this.canonicalStringify({
      notes: this.notes.map(n => { const c = { ...n }; delete c._unlocked; return c; }),
      tombstones: this.deletedNoteTombstones
    });
    const nextSig = this.canonicalStringify({
      notes: mergedNotes,
      tombstones: mergedTombstones
    });

    return {
      mergedNotes,
      mergedTombstones,
      changed: prevSig !== nextSig,
      localWinsIds
    };
  }

  applyRemoteNotesSnapshot(uid, remoteRecords, meta = {}) {
    if (!uid || this.currentUser?.firebaseUid !== uid) return;
    if (!Array.isArray(remoteRecords)) return;

    const { mergedNotes, mergedTombstones, changed, localWinsIds } = this.mergeNotesWithRemoteRecords(remoteRecords);

    if (changed) {
      this.notes = mergedNotes;
      this.deletedNoteTombstones = mergedTombstones;

      let addedNoteCategories = false;
      this.notes.forEach(note => {
        if (note.category && !this.categories.includes(note.category)) {
          this.categories.push(note.category);
          addedNoteCategories = true;
        }
      });
      if (addedNoteCategories) {
        this.categoriesUpdatedAt = Math.max(Date.now(), this.categoriesUpdatedAt + 1);
        this.saveCategories(false);
        this.updateModalCategories?.();
      }

      this.noteSnapshot = new Map(this.notes.map(note => [String(note.id), this.noteSnapshotValue(note)]));
      this.noteUpdatedAtMap = new Map(this.notes.map(note => [String(note.id), this.timestampMillis(note.updatedAt || note.createdAt)]));
      this.persistDeletedNoteTombstones();
      this.saveNotes(false);
    this.render();
    }

    if (!meta.fromCache) {
      this.isCloudConnected = true;
      this.lastCloudSyncError = null;
      this.updateSyncUI();

      if (localWinsIds.length && !this.isCloudSyncing && !this.isPushingCloud) {
        localWinsIds.forEach(id => this.pendingCloudNoteIds.add(id));
        this.scheduleFastPush(150);
      }
    }
  }

  markSettingsDirty() {
    localStorage.setItem("note_settings_updated_at", String(this.nowMillis()));
    if (this.currentUser?.firebaseUid) {
      this.pendingCloudSettings = true;
      this.scheduleFastPush(30);
    }
  }

  nowMillis() {
    const offset = Number(localStorage.getItem("codev_server_time_offset") || 0);
    return Date.now() + (Number.isFinite(offset) ? offset : 0);
  }

  getDeviceId() {
    let id = localStorage.getItem("codev_device_id");
    if (!id) {
      id = "dev_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
      localStorage.setItem("codev_device_id", id);
    }
    return id;
  }

  ensureRealtimeWatch(uid) {
    if (!uid || !window.CodevFirebase?.watchAccount) return;
    if (this.accountWatchUid === uid && this.accountWatchUnsubscribe) return;
    if (this.accountWatchUnsubscribe) {
      try { this.accountWatchUnsubscribe(); } catch {}
    }
    this.accountWatchUid = uid;
    this.accountWatchUnsubscribe = window.CodevFirebase.watchAccount(uid, {
      onNotes: (records, meta) => this.applyRemoteNotesSnapshot(uid, records, meta),
      onSettings: (settings, meta) => this.applyRemoteSettingsSnapshot(uid, settings, meta)
    }, error => {
      this.accountWatchUnsubscribe = null;
      this.accountWatchUid = null;
      this.handleCloudSyncError(error);
    }) || null;
  }

  buildCloudSettings() {
    if (!this.categoriesUpdatedAt) this.categoriesUpdatedAt = Date.now();
    const settingsUpdatedAt = Number(localStorage.getItem("note_settings_updated_at") || 0) || Date.now();
    const pic = this.currentUser?.picture || "";
    const safePicture = pic.length <= 150000 ? pic : "";
    return {
      categories: this.categories,
      categoriesUpdatedAt: this.categoriesUpdatedAt,
      displayName: this.currentUser?.name || "",
      picture: safePicture,
      theme: this.currentTheme,
      language: this.currentLanguage,
      chatMode: Boolean(this.chatMode),
      recentOrder: this.getRecentNotesOrder(),
      categoriesCollapsed: localStorage.getItem("note_categories_collapsed") === "true",
      recentCollapsed: localStorage.getItem("note_recent_collapsed") === "true",
      customShortcuts: this.customShortcuts,
      favoriteMediaIds: [...this.favoriteMediaIds],
      playlists: this.playlists,
      settingsUpdatedAt,
      lastDeviceId: this.getDeviceId()
    };
  }

  applyRemoteAppPreferences(remoteSettings, meta = {}) {
    if (!remoteSettings || typeof remoteSettings !== "object") return false;
    const remoteTs = this.timestampMillis(remoteSettings.settingsUpdatedAt);
    const localTs = Number(localStorage.getItem("note_settings_updated_at") || 0);
    const lastRemoteTs = Number(localStorage.getItem("note_last_remote_settings_ts") || 0);
    const fromOtherDevice = Boolean(remoteSettings.lastDeviceId && remoteSettings.lastDeviceId !== this.getDeviceId() && !meta.fromCache && !meta.hasPendingWrites);
    if (!remoteTs || (remoteTs <= localTs && !(fromOtherDevice && remoteTs !== lastRemoteTs))) return false;
    localStorage.setItem("note_last_remote_settings_ts", String(remoteTs));

    let uiChanged = false;
    localStorage.setItem("note_settings_updated_at", String(remoteTs));

    if (remoteSettings.customShortcuts && typeof remoteSettings.customShortcuts === "object") {
      this.customShortcuts = { ...this.getDefaultShortcuts(), ...remoteSettings.customShortcuts };
      localStorage.setItem("codev_custom_shortcuts", JSON.stringify(this.customShortcuts));
      this.renderShortcutUI?.();
    }
    if (Array.isArray(remoteSettings.favoriteMediaIds)) {
      this.favoriteMediaIds = new Set(remoteSettings.favoriteMediaIds);
      localStorage.setItem("codev_favorite_media", JSON.stringify(remoteSettings.favoriteMediaIds));
      uiChanged = true;
    }
    if (Array.isArray(remoteSettings.playlists)) {
      this.playlists = remoteSettings.playlists;
      localStorage.setItem("codev_media_playlists", JSON.stringify(this.playlists));
      uiChanged = true;
    }

    if (remoteSettings.theme && remoteSettings.theme !== this.currentTheme) {
      this.applyTheme(remoteSettings.theme, false);
      uiChanged = true;
    }
    if (remoteSettings.language && remoteSettings.language !== this.currentLanguage) {
      this.applyLanguage(remoteSettings.language, false);
      uiChanged = true;
    }
    if (typeof remoteSettings.chatMode === "boolean" && remoteSettings.chatMode !== this.chatMode) {
      this.chatMode = remoteSettings.chatMode;
      localStorage.setItem("note_chat_mode", String(this.chatMode));
      if (this.chatModeToggle) this.chatModeToggle.checked = this.chatMode;
      uiChanged = true;
    }
    if (Array.isArray(remoteSettings.recentOrder)) {
      const prev = JSON.stringify(this.getRecentNotesOrder());
      const next = JSON.stringify(remoteSettings.recentOrder);
      if (prev !== next) {
        localStorage.setItem("note_recent_order", next);
        uiChanged = true;
      }
    }
    if (typeof remoteSettings.categoriesCollapsed === "boolean") {
      localStorage.setItem("note_categories_collapsed", String(remoteSettings.categoriesCollapsed));
      this.restoreSectionCollapseState();
    }
    if (typeof remoteSettings.recentCollapsed === "boolean") {
      localStorage.setItem("note_recent_collapsed", String(remoteSettings.recentCollapsed));
      this.restoreSectionCollapseState();
    }
    if (remoteSettings.picture && this.currentUser && this.currentUser.picture !== remoteSettings.picture) {
      this.currentUser.picture = remoteSettings.picture;
      this.saveCurrentUser(this.currentUser);
      this.updateAuthUI();
    }
    return uiChanged;
  }

  applyRemoteSettingsSnapshot(uid, remoteSettings, meta = {}) {
    if (!uid || this.currentUser?.firebaseUid !== uid) return;
    if (!remoteSettings || typeof remoteSettings !== "object") return;
    if (meta.serverTimeMs && !meta.fromCache && !meta.hasPendingWrites) {
      localStorage.setItem("codev_server_time_offset", String(meta.serverTimeMs - Date.now()));
    }

    const timestamp = value => this.timestampMillis(value);
    const remoteCategories = Array.isArray(remoteSettings.categories) ? remoteSettings.categories : null;
    const remoteCategoryTime = timestamp(remoteSettings.categoriesUpdatedAt);
    let categoriesChanged = false;

    const fromOtherDevice = Boolean(remoteSettings.lastDeviceId && remoteSettings.lastDeviceId !== this.getDeviceId() && !meta.fromCache && !meta.hasPendingWrites);
    const lastRemoteCatTs = Number(localStorage.getItem("note_last_remote_cat_ts") || 0);

    if (remoteCategories && (remoteCategoryTime > this.categoriesUpdatedAt || (fromOtherDevice && remoteCategoryTime && remoteCategoryTime !== lastRemoteCatTs))) {
      localStorage.setItem("note_last_remote_cat_ts", String(remoteCategoryTime));
      if (JSON.stringify(this.categories) !== JSON.stringify(remoteCategories)) {
        this.categories = [...remoteCategories];
        categoriesChanged = true;
      }
      this.categoriesUpdatedAt = Math.max(this.categoriesUpdatedAt, remoteCategoryTime);
    }

    if (remoteSettings.displayName && this.currentUser && this.currentUser.name !== remoteSettings.displayName) {
      this.currentUser.name = remoteSettings.displayName;
      this.saveCurrentUser(this.currentUser);
      this.updateAuthUI();
    }

    const prefsChanged = this.applyRemoteAppPreferences(remoteSettings, meta);

    if (categoriesChanged || prefsChanged) {
      this.categorySnapshot = JSON.stringify(this.categories);
      this.saveCategories(false);
      this.render();
      this.updateModalCategories?.();
    }

    if (!meta.fromCache) {
      this.isCloudConnected = true;
      this.lastCloudSyncError = null;
      this.updateSyncUI();
    }
  }

  async syncAccountData(uid) {
    if (!window.CodevFirebase || this.isCloudSyncing) {
      if (this.isCloudSyncing) this.cloudSyncPending = true;
      return;
    }
    this.isCloudSyncing = true;
    this.updateSyncUI();
    try {
      const remote = await this.withCloudTimeout(
        window.CodevFirebase.loadAccount(uid),
        "account read"
      );
      const timestamp = value => this.timestampMillis(value);
      const { mergedNotes, mergedTombstones } = this.mergeNotesWithRemoteRecords(remote.records || []);
      this.notes = mergedNotes;
      this.deletedNoteTombstones = mergedTombstones;

      const remoteCategories = Array.isArray(remote.settings?.categories) ? remote.settings.categories : null;
      const remoteCategoryTime = timestamp(remote.settings?.categoriesUpdatedAt);
      if (remoteCategories && remoteCategoryTime > this.categoriesUpdatedAt) {
        this.categories = remoteCategories;
        this.categoriesUpdatedAt = remoteCategoryTime;
      } else if (remoteCategories && remoteCategoryTime === this.categoriesUpdatedAt) {
        const mergedCategories = [];
        [...this.categories, ...remoteCategories].forEach(category => {
          if (!mergedCategories.includes(category)) mergedCategories.push(category);
        });
        this.categories = mergedCategories;
      } else if (remoteCategories && remoteCategoryTime === 0 && this.categoriesUpdatedAt === 0) {
        const mergedCategories = [];
        [...this.categories, ...remoteCategories].forEach(category => {
          if (!mergedCategories.includes(category)) mergedCategories.push(category);
        });
        this.categories = mergedCategories;
      }
      let addedNoteCategories = false;
      this.notes.forEach(note => {
        if (note.category && !this.categories.includes(note.category)) {
          this.categories.push(note.category);
          addedNoteCategories = true;
        }
      });
      if (addedNoteCategories) {
        this.categoriesUpdatedAt = Math.max(Date.now(), this.categoriesUpdatedAt + 1);
      }
      if (remote.settings?.displayName && this.currentUser) {
        this.currentUser.name = remote.settings.displayName;
        this.saveCurrentUser(this.currentUser);
        this.updateAuthUI();
      }
      this.applyRemoteAppPreferences(remote.settings);
      this.categorySnapshot = JSON.stringify(this.categories);
      this.noteSnapshot = new Map(this.notes.map(note => [String(note.id), this.noteSnapshotValue(note)]));
      this.noteUpdatedAtMap = new Map(this.notes.map(note => [String(note.id), this.timestampMillis(note.updatedAt || note.createdAt)]));
      this.persistDeletedNoteTombstones();
      this.saveCategories(false);
      this.saveNotes(false);

      for (const note of this.notes) {
        if (!Array.isArray(note.attachments)) continue;
        let backfilled = false;
        for (const att of note.attachments) {
          if ((att.localOnly || !att.dataUrl) && !att.cloudChunked) {
            const localBlob = att.dataUrl || await this.getMediaBlob(att.id);
            if (localBlob && localBlob.length <= 30 * 1024 * 1024) {
              att.dataUrl = localBlob;
              att.localOnly = false;
              backfilled = true;
            }
          }
        }
        if (backfilled) note.updatedAt = this.nowMillis();
      }

      const records = this.notes.map(note => this.cloudRecordForNote(note));
      Object.entries(this.deletedNoteTombstones).forEach(([id, updatedAt]) => {
        records.push({ id, deleted: true, updatedAt });
      });
      const remoteMap = new Map((remote.records || []).map(item => [String(item.id), item]));
      const changedRecords = records.filter(record => {
        const previous = remoteMap.get(String(record.id));
        return !previous || this.canonicalStringify(previous) !== this.canonicalStringify(record);
      });
      const settings = this.buildCloudSettings();
      const settingsChanged = this.canonicalStringify(remote.settings || {}) !== this.canonicalStringify(settings);
      if (this._pendingMediaChunks?.length && window.CodevFirebase.saveMediaChunks) {
        const chunksToPush = [...this._pendingMediaChunks];
        this._pendingMediaChunks = [];
        for (const item of chunksToPush) {
          await window.CodevFirebase.saveMediaChunks(uid, item.id, item.dataUrl);
        }
      }
      if (changedRecords.length || settingsChanged) {
        await this.withCloudTimeout(
          window.CodevFirebase.saveAccount(uid, changedRecords, settingsChanged ? settings : null),
          "account write"
        );
      }

      this.pendingCloudNoteIds.clear();
      this.pendingCloudSettings = false;
    this.render();
      this.isCloudConnected = true;
      this.lastCloudSyncError = null;
      this.updateSyncUI();
    } catch (error) {
      throw error;
    } finally {
      this.isCloudSyncing = false;
      this.updateSyncUI();
      if (this.cloudSyncPending) {
        this.cloudSyncPending = false;
        this.scheduleCloudSync(100);
      } else if (this.pendingCloudNoteIds.size || this.pendingCloudSettings) {
        this.scheduleFastPush(100);
      }
    }
  }

  scheduleFastPush(delay = 30) {
    if (!this.currentUser?.firebaseUid) return;
    if (!window.CodevFirebase) {
      this.handleCloudSyncError({ code: "cloud/sdk-unavailable" });
      return;
    }
    clearTimeout(this.cloudPushTimer);
    this.cloudPushTimer = setTimeout(() => this.flushDirtyCloudChanges(), delay);
  }

  async flushDirtyCloudChanges() {
    const uid = this.currentUser?.firebaseUid;
    if (!uid || !window.CodevFirebase) return;
    if (this.isPushingCloud) return;
    if (!this.pendingCloudNoteIds.size && !this.pendingCloudSettings) return;

    const idsToPush = [...this.pendingCloudNoteIds];
    const pushSettings = this.pendingCloudSettings;
    idsToPush.forEach(id => this.pendingCloudNoteIds.delete(id));
    this.pendingCloudSettings = false;

    this.isPushingCloud = true;
    try {
      const recordsToPush = [];
      idsToPush.forEach(id => {
        const note = this.notes.find(n => String(n.id) === id);
        if (note) {
          recordsToPush.push(this.cloudRecordForNote(note));
        } else if (this.deletedNoteTombstones[id]) {
          recordsToPush.push({
            id: String(id),
            deleted: true,
            updatedAt: this.timestampMillis(this.deletedNoteTombstones[id]) || Date.now()
          });
        }
      });

      if (this._pendingMediaChunks?.length && window.CodevFirebase.saveMediaChunks) {
        const chunksToPush = [...this._pendingMediaChunks];
        this._pendingMediaChunks = [];
        for (const item of chunksToPush) {
          await window.CodevFirebase.saveMediaChunks(uid, item.id, item.dataUrl);
        }
      }

      const ops = [];
      if (recordsToPush.length) {
        ops.push(window.CodevFirebase.saveRecords(uid, recordsToPush));
      }
      if (pushSettings) {
        ops.push(window.CodevFirebase.saveSettings(uid, this.buildCloudSettings()));
      }

      if (ops.length) {
        await this.withCloudTimeout(Promise.all(ops), "instant sync write");
      }

      this.isCloudConnected = true;
      this.lastCloudSyncError = null;
      this.updateSyncUI();
    } catch (error) {
      idsToPush.forEach(id => this.pendingCloudNoteIds.add(id));
      if (pushSettings) this.pendingCloudSettings = true;
      this.handleCloudSyncError(error);
    } finally {
      this.isPushingCloud = false;
      if (this.pendingCloudNoteIds.size || this.pendingCloudSettings) {
        this.scheduleFastPush(150);
      }
    }
  }

  canonicalStringify(value) {
    if (value === null || typeof value !== "object") return JSON.stringify(value);
    if (Array.isArray(value)) return `[${value.map(item => this.canonicalStringify(item)).join(",")}]`;
    const keys = Object.keys(value).filter(k => value[k] !== undefined).sort();
    return `{${keys.map(k => `${JSON.stringify(k)}:${this.canonicalStringify(value[k])}`).join(",")}}`;
  }

  keepLocalMedia(remoteNote, localNote) {
    const localAttachments = new Map((localNote.attachments || []).map(item => [String(item.id), item]));
    remoteNote.attachments = (remoteNote.attachments || []).map(item => {
      const local = localAttachments.get(String(item.id));
      return local?.dataUrl && !item.dataUrl ? { ...item, dataUrl: local.dataUrl, localOnly: false } : item;
    });
    if (localNote.bgCustom && !remoteNote.bgCustom && remoteNote.bgImage === "custom") {
      remoteNote.bgCustom = localNote.bgCustom;
      remoteNote.bgImage = localNote.bgImage;
    }
    return remoteNote;
  }

  cloudRecordForNote(note) {
    const cloudNote = { ...note };
    delete cloudNote._unlocked;
    let omittedMedia = false;
    const serializedSize = value => new Blob([JSON.stringify(value)]).size;

    if (serializedSize(cloudNote) > 750000) {
      if (!this._pendingMediaChunks) this._pendingMediaChunks = [];
      cloudNote.attachments = (cloudNote.attachments || []).map(attachment => {
        if (attachment.dataUrl) {
          if (attachment.dataUrl.length <= 30 * 1024 * 1024) {
            const chunkCount = Math.ceil(attachment.dataUrl.length / 400000);
            this._pendingMediaChunks.push({ id: attachment.id, dataUrl: attachment.dataUrl });
            return { ...attachment, dataUrl: "", cloudChunked: true, chunkCount, localOnly: false };
          }
          omittedMedia = true;
          return { ...attachment, dataUrl: "", localOnly: true };
        }
        return attachment;
      });
      if (cloudNote.bgCustom) {
        cloudNote.bgCustom = null;
        if (cloudNote.bgImage === "custom") cloudNote.bgImage = "none";
        omittedMedia = true;
      }
    }

    if (serializedSize(cloudNote) > 950000) {
      throw new Error("This note is too large for a Firestore document.");
    }
    if (omittedMedia) cloudNote.cloudMediaOmitted = true;
    const sanitizedNote = JSON.parse(JSON.stringify(cloudNote));
    return {
      id: String(note.id),
      deleted: false,
      updatedAt: this.timestampMillis(note.updatedAt || note.createdAt) || Date.now(),
      note: sanitizedNote
    };
  }

  timestampMillis(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    const parsed = Date.parse(value || "");
    return Number.isFinite(parsed) ? parsed : 0;
  }

  async withCloudTimeout(operation, name) {
    let timeoutId;
    try {
      return await Promise.race([
        operation,
        new Promise((_, reject) => {
          timeoutId = setTimeout(() => {
            const error = new Error(`Firebase ${name} timed out.`);
            error.code = "cloud/timeout";
            reject(error);
          }, CLOUD_OPERATION_TIMEOUT_MS);
        })
      ]);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  scheduleCloudSync(delay = 700) {
    if (!this.currentUser?.firebaseUid) return;
    if (!window.CodevFirebase) {
      this.handleCloudSyncError({ code: "cloud/sdk-unavailable" });
      return;
    }
    if (this.isCloudSyncing) {
      this.cloudSyncPending = true;
      return;
    }
    clearTimeout(this.cloudSyncTimer);
    this.cloudSyncTimer = setTimeout(() => this.autoSaveToCloud(), delay);
  }

  handleCloudSyncError(error) {
    console.error("Cloud sync error:", error);
    this.isCloudConnected = false;
    this.lastCloudSyncError = error;
    this.updateSyncUI();
    if (error?.code === "auth/operation-not-supported-in-this-environment") return;
    const now = Date.now();
    if (now - this.lastCloudSyncErrorAt > 30000) {
      this.lastCloudSyncErrorAt = now;
      this.showToast(this.firebaseErrorMessage(error));
    }
  }

  async autoSaveToCloud() {
    const uid = this.currentUser?.firebaseUid;
    if (!uid) return;
    try {
      await this.syncAccountData(uid);
    } catch (error) {
      this.handleCloudSyncError(error);
    }
  }

  syncAxisSettingsAccount(name, email, picture) {
    const pinName = document.getElementById("settingsPinName");
    const pinEmail = document.getElementById("settingsPinEmail");
    const pinAvatar = document.getElementById("settingsPinAvatar");
    if (pinName) pinName.textContent = name || this.t("localGuest");
    if (pinEmail) pinEmail.textContent = email || this.t("localStorageOnly");
    if (pinAvatar) this.renderAccountAvatar(pinAvatar, picture, name || "U");
  }

  initAxisModules() {
    // 1. Modular Sidebar Features toggles
    const defFeatures = { mediaSaving: true, phoneLink: true, files: true, reminders: true, collections: true };
    let features = defFeatures;
    try {
      features = { ...defFeatures, ...JSON.parse(localStorage.getItem("axis_features_v1") || "{}") };
    } catch {}
    const applyFeatures = () => {
      document.querySelectorAll("[data-axis-feature]").forEach(el => {
        const k = el.dataset.axisFeature;
        el.hidden = features[k] === false;
      });
    };
    applyFeatures();
    document.querySelectorAll("[data-feature-toggle]").forEach(inp => {
      const k = inp.dataset.featureToggle;
      inp.checked = features[k] !== false;
      inp.addEventListener("change", () => {
        features[k] = inp.checked;
        try { localStorage.setItem("axis_features_v1", JSON.stringify(features)); } catch {}
        applyFeatures();
      });
    });

    // 2. Antigravity Split Settings Navigation, Search & Inline Account Tab
    const tabBtns = [...document.querySelectorAll("[data-settings-tab]")];
    const sections = [...document.querySelectorAll("[data-settings-section]")];
    const searchInp = document.getElementById("settingsSearchInput");
    const titleEl = document.getElementById("settingsTitle");
    const selectSettingsTab = (tabId) => {
      tabBtns.forEach(b => b.classList.toggle("active", b.dataset.settingsTab === tabId));
      sections.forEach(s => { s.hidden = s.dataset.settingsSection !== tabId; });
      const activeBtn = tabBtns.find(b => b.dataset.settingsTab === tabId);
      if (titleEl && activeBtn) titleEl.textContent = activeBtn.textContent.trim();
      if (tabId === "account") this.syncProfileModalUI();
    };
    this.selectSettingsTab = selectSettingsTab;
    tabBtns.forEach(btn => btn.addEventListener("click", () => {
      if (searchInp) searchInp.value = "";
      selectSettingsTab(btn.dataset.settingsTab);
    }));
    selectSettingsTab("general");

    searchInp?.addEventListener("input", () => {
      const q = (searchInp.value || "").trim().toLowerCase();
      if (!q) {
        const cur = tabBtns.find(b => b.classList.contains("active"))?.dataset.settingsTab || "general";
        selectSettingsTab(cur);
        return;
      }
      if (titleEl) titleEl.textContent = this.t("searchSettings");
      sections.forEach(s => {
        s.hidden = !s.textContent.toLowerCase().includes(q);
      });
    });

    document.getElementById("settingsPinnedAccountBtn")?.addEventListener("click", () => {
      if (searchInp) searchInp.value = "";
      selectSettingsTab("account");
    });

    document.getElementById("agAccountAuthBtn")?.addEventListener("click", () => {
      this.settingsModal?.classList.remove("active");
      if (this.currentUser) this.signOut();
      else this.openAuthModal();
    });

    // Platform filter pills & inline Quick Save inside Axis Library
    this.libraryPlatformFilter = "all";
    document.querySelectorAll("#libraryPlatformPills .library-platform-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        this.libraryPlatformFilter = btn.dataset.platform || "all";
        this.renderMediaLibrary();
      });
    });
    document.getElementById("axisLibQuickSaveForm")?.addEventListener("submit", async e => {
      e.preventDefault();
      const inp = document.getElementById("axisLibQuickUrl");
      const rawUrl = (inp?.value || "").trim();
      if (!rawUrl) return;
      const folder = "Saved Media";
      this.touchCategory?.(folder);
      const id = "note_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      const ytId = this.parseYouTubeId(rawUrl);
      let meta = {
        url: rawUrl,
        domain: rawUrl.replace(/^https?:\/\/(www\.)?/, "").split("/")[0],
        title: rawUrl,
        image: ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : ""
      };
      try {
        const res = await fetch(ytId
          ? `https://www.youtube.com/oembed?url=${encodeURIComponent(rawUrl)}&format=json`
          : (/tiktok\.com/i.test(rawUrl) ? `https://www.tiktok.com/oembed?url=${encodeURIComponent(rawUrl)}` : `https://api.microlink.io/?url=${encodeURIComponent(rawUrl)}`));
        if (res.ok) {
          const j = await res.json();
          const d = j.data || j;
          if (d?.title) meta.title = d.title;
          if (d?.thumbnail_url) meta.image = d.thumbnail_url;
          else if (d?.image?.url) meta.image = d.image.url;
        }
      } catch {}
      this.notes.unshift({
        id,
        title: (meta.title || "Saved Media").slice(0, 80),
        content: rawUrl,
        category: folder,
        color: "default",
        starred: false,
        pinned: false,
        linkPreview: meta,
        attachments: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      this.saveNotes();
      if (inp) inp.value = "";
      this.render();
      this.renderMediaLibrary();
      this.showToast(this.currentLanguage === "ar" ? "تم حفظ الرابط في مكتبة Axis!" : "Link saved into Axis Library!");
    });

    // 3. Auto-Migrate existing CodevSave items & collections into Axis once (or via Settings button)
    const migrateFromCodevSave = (showFeedback = false) => {
      try {
        const raw = localStorage.getItem("codevsave_items");
        if (!raw) {
          if (showFeedback) this.showToast(this.currentLanguage === "ar" ? "لا توجد عناصر محفوظة في CodevSave للنقل." : "No saved CodevSave items found on this device.");
          return;
        }
        const items = JSON.parse(raw);
        if (!Array.isArray(items) || !items.length) {
          if (showFeedback) this.showToast(this.currentLanguage === "ar" ? "لا توجد عناصر محفوظة في CodevSave للنقل." : "No saved CodevSave items found on this device.");
          return;
        }
        if (localStorage.getItem("axis_migrated_save_v1") && !showFeedback) return;
        const catName = "Saved Media";
        this.touchCategory?.(catName);
        let imported = 0;
        items.forEach(item => {
          const url = item.sourceUrl || item.url || "";
          const exist = this.notes.some(n => (n.content || "").includes(url) && url);
          if (exist) return;
          const id = "note_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
          this.notes.unshift({
            id,
            title: item.title || "Saved Media",
            content: `${item.title || ""}\n\n${url}`.trim(),
            category: item.collection || catName,
            color: "default",
            starred: Boolean(item.starred),
            pinned: false,
            attachments: item.mediaUrl ? [{
              id: "att_" + id,
              type: item.mediaType === "audio" ? "audio" : "video",
              name: item.title || "Media",
              dataUrl: item.mediaUrl
            }] : [],
            createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
          imported++;
        });
        localStorage.setItem("axis_migrated_save_v1", "1");
        if (imported > 0) {
          this.saveNotes();
          this.render();
        }
        if (showFeedback || imported > 0) {
          this.showToast(this.currentLanguage === "ar" ? `تم نقل ${imported} عنصر من CodevSave إلى Axis!` : `Imported ${imported} items from CodevSave!`);
        }
      } catch {}
    };
    migrateFromCodevSave(false);
    document.getElementById("axisMigrateSaveBtn")?.addEventListener("click", () => migrateFromCodevSave(true));

    // 4. Media Saver Modal + Backend Config
    const backendInput = document.getElementById("axisMediaBackendInput");
    if (backendInput) {
      backendInput.value = localStorage.getItem("codevsave_backend_url") || "http://127.0.0.1:8787";
      backendInput.addEventListener("change", () => {
        try { localStorage.setItem("codevsave_backend_url", backendInput.value.trim()); } catch {}
      });
    }
    const mediaModal = document.getElementById("mediaSaverModal");
    const openMediaModal = () => {
      if (!mediaModal) return;
      mediaModal.classList.add("active");
      const status = document.getElementById("axisMediaSaverStatus");
      if (status) { status.hidden = true; status.textContent = ""; }
    };
    document.getElementById("navMediaSaverBtn")?.addEventListener("click", openMediaModal);
    document.getElementById("mediaSaverCloseBtn")?.addEventListener("click", () => mediaModal?.classList.remove("active"));
    mediaModal?.addEventListener("click", e => { if (e.target === mediaModal) mediaModal.classList.remove("active"); });

    const saveLinkToAxis = (extraMediaUrl = "", extraTitle = "", extraType = "video") => {
      const urlInp = document.getElementById("axisSaveUrlInput");
      const colInp = document.getElementById("axisSaveCollectionInput");
      const remInp = document.getElementById("axisSaveReminderInput");
      const rawUrl = (urlInp?.value || "").trim();
      if (!rawUrl) { this.showToast(this.currentLanguage === "ar" ? "أدخل رابط الميديا أولاً" : "Paste a media URL first"); return; }
      const folder = (colInp?.value || "Saved Media").trim() || "Saved Media";
      this.touchCategory?.(folder);
      const id = "note_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      const reminderAt = remInp?.value ? new Date(remInp.value).toISOString() : null;
      if (reminderAt && "Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().catch(() => {});
      }
      this.notes.unshift({
        id,
        title: extraTitle || rawUrl.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] || "Saved Link",
        content: rawUrl,
        category: folder,
        color: "default",
        starred: false,
        pinned: false,
        reminderAt,
        attachments: extraMediaUrl ? [{ id: "att_" + id, type: extraType, name: extraTitle || "Media", dataUrl: extraMediaUrl }] : [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      this.saveNotes();
      this.render();
      if (urlInp) urlInp.value = "";
      mediaModal?.classList.remove("active");
      this.showToast(this.currentLanguage === "ar" ? "تم حفظ الرابط في Axis بنجاح!" : "Saved link to Codev Axis!");
    };
    document.getElementById("axisSaveToAxisBtn")?.addEventListener("click", () => saveLinkToAxis());
    document.getElementById("axisExtractMediaBtn")?.addEventListener("click", async () => {
      const urlVal = (document.getElementById("axisSaveUrlInput")?.value || "").trim();
      const status = document.getElementById("axisMediaSaverStatus");
      if (!urlVal) return;
      if (status) { status.hidden = false; status.textContent = this.currentLanguage === "ar" ? "جارٍ الاستخراج..." : "Extracting media..."; }
      const apiBase = (localStorage.getItem("codevsave_backend_url") || "http://127.0.0.1:8787").replace(/\/+$/, "");
      try {
        const res = await fetch(`${apiBase}/api/inspect`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: urlVal })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.detail || "Extraction failed");
        const streamUrl = data?.bestVideoUrl || data?.bestAudioUrl || data?.streamUrl || "";
        saveLinkToAxis(streamUrl, data?.title || "Extracted Media", streamUrl && data?.bestAudioUrl && !data?.bestVideoUrl ? "audio" : "video");
      } catch {
        if (status) {
          status.textContent = this.currentLanguage === "ar"
            ? "تعذر الاتصال بمحرك التحميل المحلي — يمكنك حفظ الرابط مباشرة بضغط \"حفظ في Axis\"."
            : "Local media engine offline — click \"Save to Axis\" to keep the link in your collection.";
        }
      }
    });

    // 5. Phone Link Modal
    const phoneModal = document.getElementById("phoneLinkModal");
    document.getElementById("navPhoneLinkBtn")?.addEventListener("click", () => phoneModal?.classList.add("active"));
    document.getElementById("phoneLinkCloseBtn")?.addEventListener("click", () => phoneModal?.classList.remove("active"));
    phoneModal?.addEventListener("click", e => { if (e.target === phoneModal) phoneModal.classList.remove("active"); });
    document.getElementById("copyPhoneLinkUrlBtn")?.addEventListener("click", () => {
      const link = document.getElementById("phoneLinkUrlText")?.textContent || "https://hamza-gamal.github.io/note/";
      navigator.clipboard?.writeText(link).then(() => this.showToast(this.t("copiedSuccess")));
    });
    document.getElementById("phoneQuickFileInput")?.addEventListener("change", e => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      this.touchCategory?.("Phone Link");
      this.openEditor(null, false, { fullPage: true });
      if (this.noteCategorySelect) {
        this.updateModalCategories();
        this.noteCategorySelect.value = "Phone Link";
        this.renderCategoryPicker();
      }
      files.forEach(f => {
        const tp = f.type.startsWith("image/") ? "image" : f.type.startsWith("video/") ? "video" : f.type.startsWith("audio/") ? "audio" : "file";
        this.handleFileAttachment(f, tp, "editor");
      });
      e.target.value = "";
      phoneModal?.classList.remove("active");
    });
    document.getElementById("phoneQuickSendBtn")?.addEventListener("click", () => {
      const txtEl = document.getElementById("phoneQuickDropInput");
      const val = (txtEl?.value || "").trim();
      if (!val) return;
      this.touchCategory?.("Phone Link");
      this.notes.unshift({
        id: "note_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        title: val.split("\n")[0].slice(0, 48) || "Phone Drop",
        content: val,
        category: "Phone Link",
        color: "default",
        starred: false,
        pinned: false,
        attachments: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      if (txtEl) txtEl.value = "";
      this.saveNotes();
      this.render();
      phoneModal?.classList.remove("active");
      this.showToast(this.currentLanguage === "ar" ? "تم الإرسال والمزامنة مع جهازك!" : "Synced straight to Codev Axis!");
    });
  }

  // Safe stubs
  initCloudSync() {}
  updateSyncUI() {
    const statusText = this.isCloudSyncing
      ? this.t("cloudSyncing")
      : this.isCloudConnected
        ? this.t("cloudSavedBadge")
        : this.lastCloudSyncError
          ? this.firebaseErrorMessage(this.lastCloudSyncError)
          : this.t("privacyBadge");
    const syncStatus = document.getElementById("settingsSyncStatus");
    if (syncStatus) {
      syncStatus.textContent = statusText;
      syncStatus.dataset.state = this.isCloudSyncing
        ? "syncing"
        : this.isCloudConnected
          ? "connected"
          : this.lastCloudSyncError ? "error" : "local";
    }
    this.updateHeaderSyncBadge?.();
  }
  openSyncModal() {}
  closeSyncModal() {}
  syncWithCloud() { return this.autoSaveToCloud(); }
  copySyncCode() {}
  handleLinkDeviceSubmit() {}
  linkDevice() {}
}

// Instantiate application once DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.app = new NoteApp();
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  const hadCtrl = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then(reg => {
    if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
    reg.update().catch(() => {});
  }).catch(error => {
    console.error("Offline support could not be enabled:", error);
  });
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadCtrl && !sessionStorage.getItem("note_sw_reloaded")) {
      sessionStorage.setItem("note_sw_reloaded", "1");
      window.location.reload();
    }
  });
}
