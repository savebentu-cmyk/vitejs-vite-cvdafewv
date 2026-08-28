import React, { useState } from "react";

type Lang =
  | "English"
  | "Hebrew"
  | "Bulgarian"
  | "Romanian"
  | "Polish"
  | "German"
  | "Croatian"
  | "Italian";

type TaskType = "text" | "quiz" | "select" | "confirm";

type Task = {
  id: number;
  reward: number;
  type: TaskType;
  title: string;
  description: string;
  prompt?: string;
  answer?: string;
  options?: string[];
};

const MAX_BALANCE = 35000;
const VERIFICATION_CODE = "368007";

const SUPPORT_EMAIL = "Supportearnbytask@gmail.com";
const SUPPORT_PHONE = "16205907427";
const SUPPORT_DISPLAY_PHONE = "+1 (620) 590-7427";
const TELEGRAM_URL = "https://t.me/lina_sieche";

const SUPPORT_MESSAGE =
  "Hello, how do I get rewards verification code.";

const languages: { name: Lang; flag: string }[] = [
  { name: "English", flag: "🇬🇧" },
  { name: "Hebrew", flag: "🇮🇱" },
  { name: "Bulgarian", flag: "🇧🇬" },
  { name: "Romanian", flag: "🇷🇴" },
  { name: "Polish", flag: "🇵🇱" },
  { name: "German", flag: "🇩🇪" },
  { name: "Croatian", flag: "🇭🇷" },
  { name: "Italian", flag: "🇮🇹" },
];
const tasks: Task[] = [
  {
    id: 1,
    reward: 4000,
    type: "text",
    title: "Daily Check-In",
    description: "Complete the check-in by entering the requested word.",
    prompt: "Enter: READY",
    answer: "READY",
  },
  {
    id: 2,
    reward: 3500,
    type: "text",
    title: "Complete Profile",
    description: "Enter a display name to complete this task.",
    prompt: "Enter your display name",
  },
  {
    id: 3,
    reward: 3500,
    type: "quiz",
    title: "Quick Quiz",
    description: "Answer the question correctly.",
    prompt: "How many days are in one week?",
    options: ["5", "6", "7", "8"],
    answer: "7",
  },
  {
    id: 4,
    reward: 4000,
    type: "confirm",
    title: "Read & Continue",
    description: "Read the instruction and confirm that you completed it.",
    prompt: "I have read the instruction.",
  },
  {
    id: 5,
    reward: 3500,
    type: "select",
    title: "Language Preference",
    description: "Select your preferred language.",
    options: languages.map((language) => language.name),
  },
  {
    id: 6,
    reward: 3500,
    type: "text",
    title: "Simple Calculation",
    description: "Enter the correct answer.",
    prompt: "What is 25 + 25?",
    answer: "50",
  },
  {
    id: 7,
    reward: 3500,
    type: "text",
    title: "Security Check",
    description: "Enter the requested word.",
    prompt: "Enter: SAFE",
    answer: "SAFE",
  },
  {
    id: 8,
    reward: 3500,
    type: "quiz",
    title: "Quick Choice",
    description: "Choose the correct option.",
    prompt: "Which one is a web browser?",
    options: ["Chrome", "Calculator", "Clock", "Gallery"],
    answer: "Chrome",
  },
  {
    id: 9,
    reward: 3500,
    type: "quiz",
    title: "Final Question",
    description: "Answer the question correctly.",
    prompt: "What is 10 × 10?",
    options: ["10", "50", "100", "1000"],
    answer: "100",
  },
  {
    id: 10,
    reward: 3000,
    type: "confirm",
    title: "Task Confirmation",
    description: "Confirm that you completed the final task.",
    prompt: "I completed this task.",
  },
];

const TOTAL_TASK_REWARDS = tasks.reduce(
  (total, task) => total + task.reward,
  0
);
const translations: Record<Lang, Record<string, string>> = {
  English: {
    choose: "Choose your language",
    continue: "Continue",
    name: "Your name",
    loginCode: "4-digit code",
    welcome: "Welcome back",
    balance: "Reward Credits Balance",
    tasks: "Tasks",
    remaining: "remaining",
    complete: "Complete Task",
    completed: "Completed",
    withdraw: "Withdraw",
    available: "Available with your balance",
    earnFirst: "Earn Reward Credits first",
    invite: "Invite",
    inviteSub: "Unlimited • No reward",
    support: "Support",
    supportText:
      "Contact support if you have questions or need your Reward Verification Code.",
    change: "Change",
    submit: "Submit Task",
    processing: "Processing",
    verify: "Reward Verification Code",
    getCode: "Get Reward Verification Code",
    verifyCode: "Verify Code",
    pending: "Reward Credits Pending",
    pendingText:
      "Reward Credits pending. Contact support for help.",
    done: "Done",
    amount: "Withdrawal Amount",
    bank: "Bank Name",
    accountName: "Account Name",
    accountNumber: "Account Number",
    continueWithdrawal: "Continue",
    availableBalance: "Available balance",
    reset: "Reset Demo",
    inviteDone:
      "Invites are optional and do not provide Reward Credits.",
    supportMsg:
      "Contact support using one of the options below.",
    invalidCode: "The Reward Verification Code is incorrect.",
    enterCode: "Please enter the Reward Verification Code.",
    answerRequired: "Please complete the task before submitting.",
    correctAnswer: "That answer is not correct. Please try again.",
    alreadyDone: "This task is already completed.",
    nameRequired: "Please enter your name.",
    loginRequired: "Please enter a valid 4-digit code.",
    validAmount:
      "Enter a valid amount that does not exceed your balance.",
    bankRequired: "Please complete all bank fields.",
    noBalance:
      "You need Reward Credits in your balance before withdrawing.",
  },

  Hebrew: {
    choose: "בחר שפה",
    continue: "המשך",
    name: "השם שלך",
    loginCode: "קוד בן 4 ספרות",
    welcome: "ברוך שובך",
    balance: "יתרת Reward Credits",
    tasks: "משימות",
    remaining: "נותרו",
    complete: "השלם משימה",
    completed: "הושלם",
    withdraw: "משיכה",
    available: "זמין עם היתרה שלך",
    earnFirst: "הרווח Reward Credits תחילה",
    invite: "הזמנה",
    inviteSub: "ללא הגבלה • ללא תגמול",
    support: "תמיכה",
    supportText:
      "פנה לתמיכה אם יש לך שאלות או אם אתה זקוק לקוד אימות תגמול.",
    change: "שינוי",
    submit: "שלח משימה",
    processing: "בעיבוד",
    verify: "Reward Verification Code",
    getCode: "קבל Reward Verification Code",
    verifyCode: "אמת קוד",
    pending: "Reward Credits בהמתנה",
    pendingText:
      "Reward Credits בהמתנה. פנה לתמיכה לעזרה.",
    done: "סיום",
    amount: "סכום משיכה",
    bank: "שם הבנק",
    accountName: "שם החשבון",
    accountNumber: "מספר החשבון",
    continueWithdrawal: "המשך",
    availableBalance: "יתרה זמינה",
    reset: "איפוס",
    inviteDone:
      "ההזמנות הן אופציונליות ואינן מעניקות Reward Credits.",
    supportMsg: "פנה לתמיכה באמצעות אחת מהאפשרויות הבאות.",
    invalidCode: "קוד האימות שגוי.",
    enterCode: "הזן את Reward Verification Code.",
    answerRequired: "השלם את המשימה לפני השליחה.",
    correctAnswer: "התשובה אינה נכונה. נסה שוב.",
    alreadyDone: "המשימה כבר הושלמה.",
    nameRequired: "הזן את שמך.",
    loginRequired: "הזן קוד תקין בן 4 ספרות.",
    validAmount: "הזן סכום תקין שאינו עולה על היתרה.",
    bankRequired: "מלא את כל פרטי הבנק.",
    noBalance: "יש צורך ב-Reward Credits ביתרה לפני משיכה.",
  },
  Bulgarian: {
    choose: "Изберете език",
    continue: "Продължи",
    name: "Вашето име",
    loginCode: "4-цифрен код",
    welcome: "Добре дошли отново",
    balance: "Баланс Reward Credits",
    tasks: "Задачи",
    remaining: "оставащи",
    complete: "Изпълни задача",
    completed: "Завършено",
    withdraw: "Теглене",
    available: "Налично при наличен баланс",
    earnFirst: "Първо спечелете Reward Credits",
    invite: "Покани",
    inviteSub: "Неограничено • Без награда",
    support: "Поддръжка",
    supportText:
      "Свържете се с поддръжката при въпроси или за Reward Verification Code.",
    change: "Промени",
    submit: "Изпрати задача",
    processing: "Обработване",
    verify: "Reward Verification Code",
    getCode: "Получете Reward Verification Code",
    verifyCode: "Потвърди код",
    pending: "Reward Credits в изчакване",
    pendingText:
      "Reward Credits са в изчакване. Свържете се с поддръжката.",
    done: "Готово",
    amount: "Сума за теглене",
    bank: "Име на банка",
    accountName: "Име на сметка",
    accountNumber: "Номер на сметка",
    continueWithdrawal: "Продължи",
    availableBalance: "Наличен баланс",
    reset: "Нулиране",
    inviteDone:
      "Поканите са по избор и не дават Reward Credits.",
    supportMsg:
      "Свържете се с поддръжката чрез една от опциите по-долу.",
    invalidCode: "Кодът за проверка е грешен.",
    enterCode: "Въведете Reward Verification Code.",
    answerRequired: "Изпълнете задачата преди изпращане.",
    correctAnswer: "Отговорът не е правилен. Опитайте отново.",
    alreadyDone: "Тази задача вече е завършена.",
    nameRequired: "Въведете името си.",
    loginRequired: "Въведете валиден 4-цифрен код.",
    validAmount: "Въведете валидна сума до наличния баланс.",
    bankRequired: "Попълнете всички банкови полета.",
    noBalance: "Необходими са Reward Credits преди теглене.",
  },

  Romanian: {
    choose: "Alege limba",
    continue: "Continuă",
    name: "Numele tău",
    loginCode: "Cod din 4 cifre",
    welcome: "Bine ai revenit",
    balance: "Sold Reward Credits",
    tasks: "Sarcini",
    remaining: "rămase",
    complete: "Finalizează sarcina",
    completed: "Finalizat",
    withdraw: "Retragere",
    available: "Disponibil când ai sold",
    earnFirst: "Câștigă mai întâi Reward Credits",
    invite: "Invită",
    inviteSub: "Nelimitat • Fără recompensă",
    support: "Asistență",
    supportText:
      "Contactează asistența dacă ai întrebări sau ai nevoie de Reward Verification Code.",
    change: "Schimbă",
    submit: "Trimite sarcina",
    processing: "Se procesează",
    verify: "Reward Verification Code",
    getCode: "Obține Reward Verification Code",
    verifyCode: "Verifică codul",
    pending: "Reward Credits în așteptare",
    pendingText:
      "Reward Credits sunt în așteptare. Contactează asistența.",
    done: "Gata",
    amount: "Sumă de retragere",
    bank: "Numele băncii",
    accountName: "Numele contului",
    accountNumber: "Numărul contului",
    continueWithdrawal: "Continuă",
    availableBalance: "Sold disponibil",
    reset: "Resetează",
    inviteDone:
      "Invitațiile sunt opționale și nu oferă Reward Credits.",
    supportMsg:
      "Contactează asistența folosind una dintre opțiunile de mai jos.",
    invalidCode: "Codul de verificare este incorect.",
    enterCode: "Introdu Reward Verification Code.",
    answerRequired: "Finalizează sarcina înainte de trimitere.",
    correctAnswer: "Răspunsul nu este corect. Încearcă din nou.",
    alreadyDone: "Această sarcină este deja finalizată.",
    nameRequired: "Introdu numele tău.",
    loginRequired: "Introdu un cod valid din 4 cifre.",
    validAmount: "Introdu o sumă validă care nu depășește soldul.",
    bankRequired: "Completează toate câmpurile bancare.",
    noBalance:
      "Ai nevoie de Reward Credits în sold înainte de retragere.",
  },
  Polish: {
    choose: "Wybierz język",
    continue: "Kontynuuj",
    name: "Twoje imię",
    loginCode: "Kod 4-cyfrowy",
    welcome: "Witaj ponownie",
    balance: "Saldo Reward Credits",
    tasks: "Zadania",
    remaining: "pozostało",
    complete: "Wykonaj zadanie",
    completed: "Ukończono",
    withdraw: "Wypłać",
    available: "Dostępne przy saldzie",
    earnFirst: "Najpierw zdobądź Reward Credits",
    invite: "Zaproś",
    inviteSub: "Bez limitu • Bez nagrody",
    support: "Wsparcie",
    supportText:
      "Skontaktuj się ze wsparciem, jeśli masz pytania lub potrzebujesz Reward Verification Code.",
    change: "Zmień",
    submit: "Wyślij zadanie",
    processing: "Przetwarzanie",
    verify: "Reward Verification Code",
    getCode: "Uzyskaj Reward Verification Code",
    verifyCode: "Zweryfikuj kod",
    pending: "Reward Credits oczekujące",
    pendingText:
      "Reward Credits oczekują. Skontaktuj się ze wsparciem.",
    done: "Gotowe",
    amount: "Kwota wypłaty",
    bank: "Nazwa banku",
    accountName: "Nazwa konta",
    accountNumber: "Numer konta",
    continueWithdrawal: "Kontynuuj",
    availableBalance: "Dostępne saldo",
    reset: "Resetuj",
    inviteDone:
      "Zaproszenia są opcjonalne i nie dają Reward Credits.",
    supportMsg:
      "Skontaktuj się ze wsparciem, korzystając z jednej z poniższych opcji.",
    invalidCode: "Kod weryfikacyjny jest nieprawidłowy.",
    enterCode: "Wpisz Reward Verification Code.",
    answerRequired: "Wykonaj zadanie przed wysłaniem.",
    correctAnswer: "Odpowiedź jest nieprawidłowa. Spróbuj ponownie.",
    alreadyDone: "To zadanie jest już ukończone.",
    nameRequired: "Wpisz swoje imię.",
    loginRequired: "Wpisz prawidłowy kod 4-cyfrowy.",
    validAmount: "Wpisz prawidłową kwotę nieprzekraczającą salda.",
    bankRequired: "Wypełnij wszystkie pola bankowe.",
    noBalance:
      "Przed wypłatą musisz mieć Reward Credits na saldzie.",
  },

  German: {
    choose: "Sprache wählen",
    continue: "Weiter",
    name: "Dein Name",
    loginCode: "4-stelliger Code",
    welcome: "Willkommen zurück",
    balance: "Reward-Credits-Guthaben",
    tasks: "Aufgaben",
    remaining: "übrig",
    complete: "Aufgabe erledigen",
    completed: "Erledigt",
    withdraw: "Auszahlen",
    available: "Mit Guthaben verfügbar",
    earnFirst: "Zuerst Reward Credits verdienen",
    invite: "Einladen",
    inviteSub: "Unbegrenzt • Keine Prämie",
    support: "Support",
    supportText:
      "Kontaktiere den Support bei Fragen oder wenn du den Reward Verification Code benötigst.",
    change: "Ändern",
    submit: "Aufgabe senden",
    processing: "Wird verarbeitet",
    verify: "Reward Verification Code",
    getCode: "Reward Verification Code erhalten",
    verifyCode: "Code prüfen",
    pending: "Reward Credits ausstehend",
    pendingText:
      "Reward Credits ausstehend. Kontaktiere den Support.",
    done: "Fertig",
    amount: "Auszahlungsbetrag",
    bank: "Bankname",
    accountName: "Kontoname",
    accountNumber: "Kontonummer",
    continueWithdrawal: "Weiter",
    availableBalance: "Verfügbares Guthaben",
    reset: "Zurücksetzen",
    inviteDone:
      "Einladungen sind optional und geben keine Reward Credits.",
    supportMsg:
      "Kontaktiere den Support über eine der folgenden Optionen.",
    invalidCode: "Der Reward Verification Code ist falsch.",
    enterCode: "Bitte Reward Verification Code eingeben.",
    answerRequired: "Bitte erledige die Aufgabe vor dem Absenden.",
    correctAnswer: "Die Antwort ist nicht korrekt. Bitte erneut versuchen.",
    alreadyDone: "Diese Aufgabe wurde bereits erledigt.",
    nameRequired: "Bitte deinen Namen eingeben.",
    loginRequired: "Bitte einen gültigen 4-stelligen Code eingeben.",
    validAmount:
      "Gib einen gültigen Betrag ein, der dein Guthaben nicht überschreitet.",
    bankRequired: "Bitte alle Bankfelder ausfüllen.",
    noBalance:
      "Du benötigst Reward Credits auf deinem Guthaben.",
  },

  Croatian: {
    choose: "Odaberite jezik",
    continue: "Nastavi",
    name: "Vaše ime",
    loginCode: "Kod od 4 znamenke",
    welcome: "Dobrodošli natrag",
    balance: "Stanje Reward Credits",
    tasks: "Zadaci",
    remaining: "preostalo",
    complete: "Dovrši zadatak",
    completed: "Dovršeno",
    withdraw: "Isplata",
    available: "Dostupno uz stanje",
    earnFirst: "Prvo zaradite Reward Credits",
    invite: "Pozovi",
    inviteSub: "Neograničeno • Bez nagrade",
    support: "Podrška",
    supportText:
      "Kontaktirajte podršku ako imate pitanja ili trebate Reward Verification Code.",
    change: "Promijeni",
    submit: "Pošalji zadatak",
    processing: "Obrada",
    verify: "Reward Verification Code",
    getCode: "Dohvati Reward Verification Code",
    verifyCode: "Potvrdi kod",
    pending: "Reward Credits na čekanju",
    pendingText:
      "Reward Credits su na čekanju. Kontaktirajte podršku.",
    done: "Gotovo",
    amount: "Iznos isplate",
    bank: "Naziv banke",
    accountName: "Ime računa",
    accountNumber: "Broj računa",
    continueWithdrawal: "Nastavi",
    availableBalance: "Dostupno stanje",
    reset: "Resetiraj",
    inviteDone:
      "Pozivi su opcionalni i ne daju Reward Credits.",
    supportMsg:
      "Kontaktirajte podršku jednom od opcija u nastavku.",
    invalidCode: "Kod za provjeru nije točan.",
    enterCode: "Unesite Reward Verification Code.",
    answerRequired: "Dovršite zadatak prije slanja.",
    correctAnswer: "Odgovor nije točan. Pokušajte ponovno.",
    alreadyDone: "Ovaj zadatak je već dovršen.",
    nameRequired: "Unesite svoje ime.",
    loginRequired: "Unesite valjani kod od 4 znamenke.",
    validAmount:
      "Unesite valjani iznos koji ne prelazi vaše stanje.",
    bankRequired: "Ispunite sva bankovna polja.",
    noBalance:
      "Prije isplate morate imati Reward Credits na računu.",
  },

  Italian: {
    choose: "Scegli la lingua",
    continue: "Continua",
    name: "Il tuo nome",
    loginCode: "Codice di 4 cifre",
    welcome: "Bentornato",
    balance: "Saldo Reward Credits",
    tasks: "Attività",
    remaining: "rimanenti",
    complete: "Completa attività",
    completed: "Completata",
    withdraw: "Preleva",
    available: "Disponibile con saldo",
    earnFirst: "Prima guadagna Reward Credits",
    invite: "Invita",
    inviteSub: "Illimitato • Nessuna ricompensa",
    support: "Assistenza",
    supportText:
      "Contatta l'assistenza se hai domande o hai bisogno del Reward Verification Code.",
    change: "Cambia",
    submit: "Invia attività",
    processing: "Elaborazione",
    verify: "Reward Verification Code",
    getCode: "Ottieni Reward Verification Code",
    verifyCode: "Verifica codice",
    pending: "Reward Credits in sospeso",
    pendingText:
      "Reward Credits in sospeso. Contatta l'assistenza.",
    done: "Fatto",
    amount: "Importo del prelievo",
    bank: "Nome banca",
    accountName: "Nome conto",
    accountNumber: "Numero conto",
    continueWithdrawal: "Continua",
    availableBalance: "Saldo disponibile",
    reset: "Reimposta",
    inviteDone:
      "Gli inviti sono facoltativi e non danno Reward Credits.",
    supportMsg:
      "Contatta l'assistenza usando una delle opzioni qui sotto.",
    invalidCode: "Il codice di verifica non è corretto.",
    enterCode: "Inserisci il Reward Verification Code.",
    answerRequired: "Completa l'attività prima dell'invio.",
    correctAnswer: "La risposta non è corretta. Riprova.",
    alreadyDone: "Questa attività è già completata.",
    nameRequired: "Inserisci il tuo nome.",
    loginRequired: "Inserisci un codice valido di 4 cifre.",
    validAmount:
      "Inserisci un importo valido che non superi il saldo.",
    bankRequired: "Compila tutti i campi bancari.",
    noBalance:
      "Devi avere Reward Credits nel saldo prima del prelievo.",
  },
};

function money(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}
function Loading({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="loading">
      <div className="spinner" />
      <span className="eyebrow">Please wait</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("English");
  const [languageScreen, setLanguageScreen] = useState(true);

  const [name, setName] = useState("");
  const [loginCode, setLoginCode] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const [balance, setBalance] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [taskValue, setTaskValue] = useState("");
  const [taskError, setTaskError] = useState("");

  const [inviteCount, setInviteCount] = useState(0);
  const [notice, setNotice] = useState("");

  const [withdrawOpen, setWithdrawOpen] = useState(false);

  const [withdrawStep, setWithdrawStep] = useState<
    "form" | "processing" | "verify" | "final" | "pending"
  >("form");

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  const [verificationInput, setVerificationInput] = useState("");
  const [verificationError, setVerificationError] = useState("");

  const [pendingAmount, setPendingAmount] = useState(0);
  const [supportOpen, setSupportOpen] = useState(false);

  const t = translations[lang];

  const openSupport = (
    method: "whatsapp" | "telegram" | "email"
  ) => {
    const message = encodeURIComponent(SUPPORT_MESSAGE);

    if (method === "whatsapp") {
      window.open(
        `https://wa.me/${SUPPORT_PHONE}?text=${message}`,
        "_blank",
        "noopener,noreferrer"
      );
    }

    if (method === "telegram") {
      window.open(
        `${TELEGRAM_URL}?text=${message}`,
        "_blank",
        "noopener,noreferrer"
      );
    }

    if (method === "email") {
      window.location.href =
        `mailto:${SUPPORT_EMAIL}` +
        `?subject=Reward%20Verification%20Code` +
        `&body=${message}`;
    }
  };

  const login = () => {
    if (!name.trim()) {
      setNotice(t.nameRequired);
      return;
    }

    if (!/^\d{4}$/.test(loginCode)) {
      setNotice(t.loginRequired);
      return;
    }

    setNotice("");
    setLoggedIn(true);
  };
  const completeTask = () => {
    if (!selectedTask) return;

    if (
      selectedTask.type !== "confirm" &&
      !taskValue.trim()
    ) {
      setTaskError(t.answerRequired);
      return;
    }

    if (
      selectedTask.type === "confirm" &&
      taskValue !== "yes"
    ) {
      setTaskError(t.answerRequired);
      return;
    }

    if (
      selectedTask.answer &&
      taskValue.trim().toLowerCase() !==
        selectedTask.answer.toLowerCase()
    ) {
      setTaskError(t.correctAnswer);
      return;
    }

    if (completedTasks.includes(selectedTask.id)) {
      setTaskError(t.alreadyDone);
      return;
    }

    const newBalance = Math.min(
      MAX_BALANCE,
      balance + selectedTask.reward
    );

    setBalance(newBalance);

    setCompletedTasks([
      ...completedTasks,
      selectedTask.id,
    ]);

    setNotice(
      `${money(selectedTask.reward)} Reward Credits added.`
    );

    setSelectedTask(null);
    setTaskValue("");
    setTaskError("");
  };

  const invite = async () => {
    setInviteCount((count) => count + 1);

    const shareText =
      "Join me on Reward Credits.";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Reward Credits",
          text: shareText,
        });
      } catch {
        // User cancelled sharing.
      }
    } else {
      try {
        await navigator.clipboard.writeText(
          shareText
        );
        setNotice("Invite message copied.");
      } catch {
        setNotice(
          "Invite sharing is available on your device."
        );
      }
    }
  };

  const openWithdraw = () => {
    if (balance <= 0) {
      setNotice(t.noBalance);
      return;
    }

    setWithdrawStep("form");
    setWithdrawAmount("");
    setBankName("");
    setAccountName("");
    setAccountNumber("");
    setVerificationInput("");
    setVerificationError("");
    setSupportOpen(false);
    setWithdrawOpen(true);
  };
  const closeWithdraw = () => {
    setWithdrawOpen(false);
    setSupportOpen(false);
    setWithdrawStep("form");
  };

  const submitWithdrawal = () => {
    const numericAmount = Number(withdrawAmount);

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      numericAmount > balance
    ) {
      setNotice(t.validAmount);
      return;
    }

    if (
      !bankName.trim() ||
      !accountName.trim() ||
      !accountNumber.trim()
    ) {
      setNotice(t.bankRequired);
      return;
    }

    setNotice("");
    setPendingAmount(numericAmount);
    setWithdrawStep("processing");

    window.setTimeout(() => {
      setWithdrawStep("verify");
    }, 1400);
  };

  const verifyWithdrawal = () => {
    if (verificationInput !== VERIFICATION_CODE) {
      setVerificationError(
        verificationInput
          ? t.invalidCode
          : t.enterCode
      );
      return;
    }

    setVerificationError("");
    setWithdrawStep("final");

    window.setTimeout(() => {
      setBalance((current) =>
        Math.max(0, current - pendingAmount)
      );

      setWithdrawStep("pending");
    }, 1400);
  };

  const resetDemo = () => {
    setBalance(0);
    setCompletedTasks([]);
    setInviteCount(0);
    setNotice("");
    setSelectedTask(null);
    setName("");
    setLoginCode("");
    setLoggedIn(false);
    setLanguageScreen(true);
    setWithdrawOpen(false);
    setWithdrawStep("form");
    setSupportOpen(false);
  };

  if (languageScreen) {
    return (
      <>
        <style>{styles}</style>

        <div className="page center">
          <div className="card language-card">
            <div className="logo">RC</div>

            <h1>Reward Credits</h1>

            <p>{t.choose}</p>

            <div className="language-grid">
              {languages.map((language) => (
                <button
                  key={language.name}
                  className="language-button"
                  onClick={() => {
                    setLang(language.name);
                    setLanguageScreen(false);
                  }}
                >
                  <span>{language.flag}</span>
                  {language.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }
  if (!loggedIn) {
    return (
      <>
        <style>{styles}</style>

        <div className="page center">
          <div className="card login-card">
            <div className="logo">RC</div>

            <h1>Reward Credits</h1>

            <p>{t.welcome}</p>

            <div className="selected-language">
              <span>
                {
                  languages.find(
                    (item) => item.name === lang
                  )?.flag
                }{" "}
                {lang}
              </span>

              <button
                onClick={() =>
                  setLanguageScreen(true)
                }
              >
                {t.change}
              </button>
            </div>

            <label>{t.name}</label>

            <input
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder={t.name}
            />

            <label>{t.loginCode}</label>

            <input
              value={loginCode}
              onChange={(event) =>
                setLoginCode(
                  event.target.value
                    .replace(/\D/g, "")
                    .slice(0, 4)
                )
              }
              inputMode="numeric"
              maxLength={4}
              placeholder="••••"
            />

            {notice && (
              <div className="error">
                {notice}
              </div>
            )}

            <button
              className="primary-button"
              onClick={login}
            >
              {t.continue}
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="mini-logo">RC</div>

            <div>
              <b>Reward Credits</b>
              <small>{name}</small>
            </div>
          </div>

          <span className="language-pill">
            {
              languages.find(
                (item) => item.name === lang
              )?.flag
            }{" "}
            {lang}
          </span>
        </div>
      </header>

      <main className="main">
        <div className="hero">
          <span className="eyebrow">
            {t.welcome}
          </span>

          <h2>{name}</h2>
        </div>

        <section className="balance-card">
          <div>
            <span>{t.balance}</span>

            <strong>
              {money(balance)}
            </strong>
          </div>

          <div className="dollar-icon">$</div>

          <footer>
            <span>
              {completedTasks.length}/10{" "}
              {t.completed}
            </span>

            <span>
              Max {money(MAX_BALANCE)}
            </span>
          </footer>
        </section>

        <div className="action-grid">
          <button
            className={
              balance > 0
                ? "action-card"
                : "action-card disabled"
            }
            disabled={balance <= 0}
            onClick={openWithdraw}
          >
            <b>↑ {t.withdraw}</b>

            <small>
              {balance > 0
                ? t.available
                : t.earnFirst}
            </small>
          </button>

          <button
            className="action-card"
            onClick={invite}
          >
            <b>↗ {t.invite}</b>

            <small>{t.inviteSub}</small>
          </button>
        </div>

        {inviteCount > 0 && (
          <div className="info-box">
            {inviteCount} invite
            {inviteCount === 1 ? "" : "s"} shared.
            <br />
            {t.inviteDone}
          </div>
        )}

        {notice && (
          <div className="success-box">
            <span>{notice}</span>

            <button
              onClick={() => setNotice("")}
            >
              ×
            </button>
          </div>
        )}

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                Today
              </span>

              <h3>{t.tasks}</h3>
            </div>

            <span className="remaining-pill">
              {tasks.length -
                completedTasks.length}{" "}
              {t.remaining}
            </span>
          </div>

          {tasks.map((item) => {
            const isCompleted =
              completedTasks.includes(item.id);

            return (
              <div
                className={
                  isCompleted
                    ? "task-card completed-task"
                    : "task-card"
                }
                key={item.id}
              >
                <div className="task-number">
                  {isCompleted
                    ? "✓"
                    : item.id}
                </div>

                <div className="task-content">
                  <div className="task-top">
                    <b>{item.title}</b>

                    <em>
                      +{money(item.reward)}
                    </em>
                  </div>

                  <p>{item.description}</p>

                  {isCompleted ? (
                    <small className="green-text">
                      {t.completed}
                    </small>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedTask(item);
                        setTaskValue("");
                        setTaskError("");
                      }}
                    >
                      {t.complete}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </section>
        <section className="support-card">
          <div>
            <span className="eyebrow">
              {t.support}
            </span>

            <h3>{t.support}</h3>

            <p>{t.supportText}</p>
          </div>

          <div className="support-buttons">
            <button
              onClick={() =>
                openSupport("whatsapp")
              }
            >
              WhatsApp
            </button>

            <button
              onClick={() =>
                openSupport("telegram")
              }
            >
              Telegram
            </button>

            <button
              onClick={() =>
                openSupport("email")
              }
            >
              Email
            </button>
          </div>
        </section>

        <button
          className="reset-button"
          onClick={resetDemo}
        >
          {t.reset}
        </button>
      </main>

      {selectedTask && (
        <div
          className="overlay"
          onClick={() => setSelectedTask(null)}
        >
          <div
            className="modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <button
              className="close-button"
              onClick={() =>
                setSelectedTask(null)
              }
            >
              ×
            </button>

            <span className="eyebrow">
              Task {selectedTask.id}
            </span>

            <h2>{selectedTask.title}</h2>

            <p>
              {selectedTask.description}
            </p>

            {selectedTask.prompt && (
              <div className="prompt-box">
                {selectedTask.prompt}
              </div>
            )}

            {selectedTask.type === "text" && (
              <input
                autoFocus
                value={taskValue}
                onChange={(event) =>
                  setTaskValue(event.target.value)
                }
                placeholder="Enter your answer"
              />
            )}

            {(selectedTask.type === "quiz" ||
              selectedTask.type === "select") && (
              <div className="options">
                {selectedTask.options?.map(
                  (option) => (
                    <button
                      className={
                        taskValue === option
                          ? "option selected"
                          : "option"
                      }
                      key={option}
                      onClick={() =>
                        setTaskValue(option)
                      }
                    >
                      {taskValue === option
                        ? "✓"
                        : "○"}{" "}
                      {option}
                    </button>
                  )
                )}
              </div>
            )}

            {selectedTask.type === "confirm" && (
              <button
                className={
                  taskValue === "yes"
                    ? "confirm selected"
                    : "confirm"
                }
                onClick={() =>
                  setTaskValue(
                    taskValue === "yes"
                      ? ""
                      : "yes"
                  )
                }
              >
                {taskValue === "yes"
                  ? "✓"
                  : "□"}{" "}
                {selectedTask.prompt}
              </button>
            )}

            {taskError && (
              <div className="error">
                {taskError}
              </div>
            )}

            <button
              className="primary-button"
              onClick={completeTask}
            >
              {t.submit}
            </button>
          </div>
        </div>
      )}

      {withdrawOpen && (
        <div className="overlay">
          <div className="modal">
            {withdrawStep === "form" && (
              <>
                <button
                  className="close-button"
                  onClick={closeWithdraw}
                >
                  ×
                </button>

                <span className="eyebrow">
                  {t.withdraw}
                </span>

                <h2>{t.withdraw}</h2>

                <div className="available-box">
                  {t.availableBalance}:{" "}
                  <b>{money(balance)}</b>
                </div>

                <label>{t.amount}</label>

                <input
                  type="number"
                  min="1"
                  max={balance}
                  value={withdrawAmount}
                  onChange={(event) =>
                    setWithdrawAmount(
                      event.target.value
                    )
                  }
                  placeholder="0"
                />

                <label>{t.bank}</label>

                <input
                  value={bankName}
                  onChange={(event) =>
                    setBankName(event.target.value)
                  }
                  placeholder={t.bank}
                />

                <label>{t.accountName}</label>

                <input
                  value={accountName}
                  onChange={(event) =>
                    setAccountName(
                      event.target.value
                    )
                  }
                  placeholder={t.accountName}
                />

                <label>{t.accountNumber}</label>

                <input
                  value={accountNumber}
                  onChange={(event) =>
                    setAccountNumber(
                      event.target.value.replace(
                        /\D/g,
                        ""
                      )
                    )
                  }
                  inputMode="numeric"
                  placeholder={t.accountNumber}
                />

                <button
                  className="primary-button"
                  onClick={submitWithdrawal}
                >
                  {t.continueWithdrawal}
                </button>
              </>
            )}

            {withdrawStep === "processing" && (
              <Loading
                title={t.processing}
                text="Please wait while the simulated request is being processed."
              />
            )}

            {withdrawStep === "verify" && (
              <>
                <button
                  className="close-button"
                  onClick={closeWithdraw}
                >
                  ×
                </button>

                <span className="eyebrow">
                  {t.verify}
                </span>

                <h2>{t.verify}</h2>

                <p>
                  Enter the verification code
                  to continue.
                </p>

                <input
                  className="verification-input"
                  value={verificationInput}
                  onChange={(event) =>
                    setVerificationInput(
                      event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6)
                    )
                  }
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="••••••"
                  autoFocus
                />

                {verificationError && (
                  <div className="error">
                    {verificationError}
                  </div>
                )}

                <button
                  className="primary-button"
                  onClick={verifyWithdrawal}
                >
                  {t.verifyCode}
                </button>

                <button
                  className="get-code-button"
                  onClick={() =>
                    setSupportOpen(true)
                  }
                >
                  {t.getCode}
                </button>
              </>
            )}

            {withdrawStep === "final" && (
              <Loading
                title={t.processing}
                text="The verification code was accepted. Processing the simulated request."
              />
            )}

            {withdrawStep === "pending" && (
              <>
                <div className="pending-icon">
                  !
                </div>

                <span className="eyebrow">
                  {t.withdraw}
                </span>

                <h2>{t.pending}</h2>

                <div className="pending-box">
                  {t.pendingText}
                </div>

                <button
                  className="primary-button"
                  onClick={closeWithdraw}
                >
                  {t.done}
                </button>
              </>
            )}

            {supportOpen && (
              <div className="support-overlay">
                <div className="support-modal">
                  <button
                    className="close-button"
                    onClick={() =>
                      setSupportOpen(false)
                    }
                  >
                    ×
                  </button>

                  <span className="eyebrow">
                    {t.support}
                  </span>

                  <h2>{t.getCode}</h2>

                  <p>{t.supportMsg}</p>

                  <div className="prefilled-message">
                    {SUPPORT_MESSAGE}
                  </div>

                  <button
                    className="contact-button"
                    onClick={() =>
                      openSupport("whatsapp")
                    }
                  >
                    <span>WhatsApp</span>
                    <small>
                      {SUPPORT_DISPLAY_PHONE}
                    </small>
                    <b>→</b>
                  </button>

                  <button
                    className="contact-button"
                    onClick={() =>
                      openSupport("telegram")
                    }
                  >
                    <span>Telegram</span>
                    <small>
                      @lina_sieche
                    </small>
                    <b>→</b>
                  </button>

                  <button
                    className="contact-button"
                    onClick={() =>
                      openSupport("email")
                    }
                  >
                    <span>Email</span>
                    <small>
                      {SUPPORT_EMAIL}
                    </small>
                    <b>→</b>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const styles = `
* {
  box-sizing: border-box;
}

html {
  min-height: 100%;
}

body {
  margin: 0;
  min-width: 320px;
  font-family:
    Inter,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  background: #f5f7fb;
  color: #182033;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}

.page {
  min-height: 100vh;
  background: #f5f7fb;
}

.center {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.card {
  width: min(100%, 520px);
  background: #ffffff;
  border: 1px solid #e3e7ef;
  border-radius: 22px;
  padding: 28px;
  box-shadow:
    0 18px 55px rgba(30, 40, 70, 0.08);
}

.language-card {
  text-align: center;
}

.logo,
.mini-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: linear-gradient(
    135deg,
    #4f46e5,
    #7c3aed
  );
  font-weight: 900;
}

.logo {
  width: 58px;
  height: 58px;
  border-radius: 17px;
  margin: 0 auto 16px;
}

.card h1 {
  margin: 0;
  font-size: 29px;
}

.card > p {
  color: #737d91;
  margin: 8px 0 22px;
}

.language-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.language-button {
  padding: 13px;
  text-align: left;
  border: 1px solid #e0e5ee;
  background: #ffffff;
  border-radius: 12px;
  font-weight: 700;
}

.language-button span {
  font-size: 21px;
  margin-right: 8px;
}

.selected-language {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 12px;
  background: #f6f7ff;
  border: 1px solid #e2e3ff;
  border-radius: 11px;
  margin-bottom: 18px;
}

.selected-language button {
  border: 0;
  background: none;
  color: #5147d4;
  font-weight: 700;
}

.login-card label,
.modal label {
  display: block;
  margin: 12px 0 6px;
  font-size: 13px;
  font-weight: 700;
}

.login-card input,
.modal input {
  width: 100%;
  padding: 12px;
  border: 1px solid #dce2ec;
  border-radius: 11px;
  outline: none;
}

.primary-button {
  width: 100%;
  border: 0;
  border-radius: 11px;
  padding: 13px;
  background: linear-gradient(
    135deg,
    #4f46e5,
    #6d28d9
  );
  color: #ffffff;
  font-weight: 800;
  margin-top: 15px;
}

.error {
  margin-top: 10px;
  padding: 10px;
  border-radius: 9px;
  background: #fff1f1;
  color: #b42318;
  font-size: 13px;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.96);
  border-bottom: 1px solid #e6e9f0;
  backdrop-filter: blur(10px);
}

.topbar-inner {
  width: min(1100px, calc(100% - 28px));
  min-height: 68px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mini-logo {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  font-size: 13px;
}

.brand b {
  display: block;
  font-size: 14px;
}

.brand small {
  display: block;
  color: #7c8598;
  font-size: 11px;
}

.language-pill {
  border: 1px solid #e1e5ee;
  border-radius: 999px;
  padding: 7px 10px;
  font-size: 12px;
}

.main {
  width: min(1100px, calc(100% - 28px));
  margin: auto;
  padding: 30px 0 55px;
}

.hero {
  margin-bottom: 18px;
}

.eyebrow {
  display: block;
  color: #5b52dc;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 10px;
  font-weight: 900;
}

.hero h2 {
  margin: 3px 0;
  font-size: 30px;
}

.balance-card {
  position: relative;
  padding: 23px;
  border-radius: 21px;
  color: #ffffff;
  background: linear-gradient(
    135deg,
    #202a52,
    #5148a4
  );
}

.balance-card span {
  display: block;
  opacity: 0.78;
  font-size: 12px;
}

.balance-card strong {
  display: block;
  font-size: 44px;
  margin-top: 4px;
}

.dollar-icon {
  position: absolute;
  right: 23px;
  top: 23px;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 22px;
}

.balance-card footer {
  display: flex;
  justify-content: space-between;
  margin-top: 18px;
  padding-top: 13px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  font-size: 11px;
}

.action-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 14px;
}

.action-card {
  min-height: 72px;
  border: 1px solid #e0e5ee;
  background: #ffffff;
  border-radius: 15px;
  text-align: left;
  padding: 14px;
}

.action-card b {
  display: block;
}

.action-card small {
  display: block;
  color: #7b8496;
  margin-top: 4px;
}

.action-card.disabled {
  opacity: 0.5;
}

.info-box,
.success-box {
  margin-top: 12px;
  padding: 11px 13px;
  border-radius: 10px;
  font-size: 12px;
}

.info-box {
  background: #f2f8f4;
  color: #42634e;
}

.success-box {
  display: flex;
  justify-content: space-between;
  background: #effaf3;
  color: #257542;
}

.success-box button {
  border: 0;
  background: none;
  color: inherit;
  font-size: 18px;
}

.tasks-section {
  margin-top: 34px;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 13px;
}

.section-heading h3 {
  margin: 2px 0;
  font-size: 24px;
}

.remaining-pill {
  font-size: 11px;
  color: #6d778a;
  background: #ffffff;
  border: 1px solid #e1e5ed;
  border-radius: 999px;
  padding: 6px 9px;
}

.task-card {
  display: flex;
  gap: 13px;
  padding: 16px;
  margin-top: 10px;
  background: #ffffff;
  border: 1px solid #e2e6ee;
  border-radius: 15px;
}

.completed-task {
  border-color: #d9e9df;
}

.task-number {
  width: 36px;
  height: 36px;
  flex: 0 0 36px;
  border-radius: 11px;
  background: #f0f1ff;
  color: #4f46e5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
}

.task-content {
  flex: 1;
}

.task-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.task-top em {
  font-style: normal;
  color: #267948;
  font-size: 12px;
  font-weight: 800;
}

.task-content p {
  margin: 5px 0 10px;
  color: #737d90;
  font-size: 12px;
  line-height: 1.45;
}

.task-content > button {
  border: 1px solid #d8dafc;
  background: #f8f7ff;
  color: #5147cf;
  border-radius: 9px;
  padding: 7px 10px;
  font-size: 11px;
  font-weight: 800;
}

.green-text {
  color: #287849;
  font-weight: 800;
}

.support-card {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  margin-top: 36px;
  padding: 19px;
  background: #ffffff;
  border: 1px solid #e2e6ee;
  border-radius: 16px;
}

.support-card h3 {
  margin: 2px 0;
}

.support-card p {
  margin: 5px 0;
  color: #737d90;
  font-size: 12px;
}

.support-buttons {
  display: flex;
  gap: 7px;
  align-items: center;
}

.support-buttons button,
.get-code-button {
  border: 1px solid #dfe4ed;
  background: #ffffff;
  border-radius: 9px;
  padding: 8px 10px;
  font-size: 11px;
  font-weight: 750;
}

.reset-button {
  display: block;
  margin: 20px auto 0;
  border: 0;
  background: none;
  color: #8b93a3;
  font-size: 11px;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(13, 18, 32, 0.58);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow: auto;
}

.modal {
  position: relative;
  width: min(100%, 500px);
  max-height: calc(100vh - 36px);
  overflow: auto;
  background: #ffffff;
  border-radius: 20px;
  padding: 25px;
}

.modal h2 {
  margin: 4px 0;
}

.modal > p {
  color: #707a8d;
  font-size: 13px;
  line-height: 1.5;
}

.close-button {
  position: absolute;
  right: 14px;
  top: 13px;
  border: 0;
  background: #f2f4f8;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  font-size: 20px;
}

.prompt-box,
.prefilled-message,
.available-box {
  padding: 12px;
  border-radius: 10px;
  background: #f6f7fa;
  border: 1px solid #e5e8ef;
  margin: 13px 0;
  font-size: 13px;
}

.options {
  display: grid;
  gap: 8px;
  margin-top: 13px;
}

.option,
.confirm {
  width: 100%;
  text-align: left;
  border: 1px solid #dfe4ec;
  background: #ffffff;
  border-radius: 10px;
  padding: 11px;
}

.option.selected,
.confirm.selected {
  border-color: #8b88ff;
  background: #f6f5ff;
  color: #443bc3;
}

.confirm {
  margin-top: 12px;
}

.loading {
  min-height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.spinner {
  width: 52px;
  height: 52px;
  border: 4px solid #e7e8ff;
  border-top-color: #5a52dc;
  border-radius: 50%;
  animation: spin 0.85s linear infinite;
}

.loading h2 {
  margin-top: 8px;
}

.loading p {
  max-width: 360px;
  color: #707a8d;
}

.verification-input {
  text-align: center;
  font-size: 22px;
  letter-spacing: 0.3em;
}

.get-code-button {
  width: 100%;
  margin-top: 10px;
  color: #5046ca;
  background: #f8f7ff;
}

.pending-icon {
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background: #fff4df;
  color: #a36700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 900;
}

.pending-box {
  padding: 14px;
  border-radius: 10px;
  background: #fff8e9;
  color: #805d1b;
  border: 1px solid #f1dfb8;
  margin: 15px 0;
  font-weight: 750;
}

.support-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(13, 18, 32, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
}

.support-modal {
  position: relative;
  width: min(100%, 460px);
  background: #ffffff;
  border-radius: 20px;
  padding: 25px;
}

.support-modal h2 {
  margin: 4px 0;
}

.support-modal > p {
  color: #707a8d;
  font-size: 13px;
}

.contact-button {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 3px 8px;
  text-align: left;
  margin-top: 8px;
  padding: 12px;
  border: 1px solid #e0e4ec;
  background: #ffffff;
  border-radius: 10px;
}

.contact-button small {
  grid-column: 1;
  color: #7b8496;
  font-size: 10px;
}

.contact-button b {
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: center;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 650px) {
  .language-grid,
  .action-grid {
    grid-template-columns: 1fr;
  }

  .support-card {
    flex-direction: column;
  }

  .support-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
  }

  .main,
  .topbar-inner {
    width: calc(100% - 18px);
  }

  .balance-card strong {
    font-size: 35px;
  }

  .task-top {
    flex-direction: column;
    gap: 4px;
  }
}
`;