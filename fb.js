// Lidhja me Firebase (këto vlera janë publike sipas dizajnit të Firebase;
// mbrojtja bëhet nga rregullat e Firestore).
const V = "13.5.1", B = `https://www.gstatic.com/firebasejs/${V}/`;
const { initializeApp } = await import(B + "firebase-app.js");
const A = await import(B + "firebase-auth.js");
const F = await import(B + "firebase-firestore.js");

export const config = {
  apiKey: "AIzaSyBrq-LoMnrZIzHM9S82BamBC2gLvOgDZa0",
  authDomain: "ditari-b09e3.firebaseapp.com",
  projectId: "ditari-b09e3",
  storageBucket: "ditari-b09e3.firebasestorage.app",
  messagingSenderId: "107590231053",
  appId: "1:107590231053:web:58512991cf6c12df852144",
};
export const ADMIN = "denisraufi";
export const app = initializeApp(config);
export const auth = A.getAuth(app);
export const db = F.getFirestore(app);
export { A, F, initializeApp };

const DOMAIN = "ditari.app";
export const toEmail = u => `${u.trim().toLowerCase()}@${DOMAIN}`;
export const toUser = e => (e || "").split("@")[0];
// Firebase kërkon të paktën 6 shkronja; fjalëkalimi i parë është 1957 (4 shifra),
// ndaj çdo fjalëkalim i shtohet një parashtesë e njëjtë para se t'i dërgohet Firebase.
export const FIRST_PW = "1957";
export const pw = p => "ditari-" + p;
// Hyrja: provon formatin e ri; nëse llogaria u krijua para tij, provon fjalëkalimin siç është
// dhe e kalon menjëherë në formatin e ri.
export async function signIn(a, u, p){
  try{ return await A.signInWithEmailAndPassword(a, toEmail(u), pw(p)); }
  catch(e){
    if (!/invalid-credential|wrong-password/.test(e.code||"") || p.length < 6) throw e;
    let c; try{ c = await A.signInWithEmailAndPassword(a, toEmail(u), p); }catch(_){ throw e; }
    await A.updatePassword(c.user, pw(p)); return c;
  }
}
export const validUser = u => /^[a-z0-9._-]{3,30}$/.test(u.trim().toLowerCase());

export function errMsg(e){
  const c = (e && e.code) || "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(c)) return "Emri i përdoruesit ose fjalëkalimi nuk është i saktë.";
  if (/too-many-requests/.test(c)) return "Shumë përpjekje. Provo pas pak minutash.";
  if (/network/.test(c)) return "Nuk ka lidhje me internetin.";
  if (/weak-password/.test(c)) return "Fjalëkalimi është shumë i shkurtër.";
  if (/email-already-in-use/.test(c)) return "Ky emër përdoruesi ekziston tashmë.";
  if (/requires-recent-login/.test(c)) return "Për siguri, dil dhe hyr përsëri, pastaj ndryshoje fjalëkalimin.";
  if (/permission-denied/.test(c)) return "Nuk ke leje për këtë veprim.";
  return "Gabim: " + (e && e.message || e);
}
