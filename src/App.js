import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// ✅ REMPLACE ICI TES VALEURS
const supabase = createClient(
  "https://houishxupbdydpashvqa.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvdWlzaHh1cGJkeWRwYXNodnFhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3MTgyODcsImV4cCI6MjA3NzI5NDI4N30.CyX2EgXbQ3pKyLMs-UtG4naeYBA2H0eui5vyK1kzVSo"
);

export default function App() {
  const [view, setView] = useState("site");
  const [step, setStep] = useState(1);
  const [paid, setPaid] = useState(false);
  const [product, setProduct] = useState("Robe Wax Classique");

  const [nom, setNom] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [poitrine, setPoitrine] = useState("");
  const [taille, setTaille] = useState("");
  const [hanche, setHanche] = useState("");
  const [longueur, setLongueur] = useState("");
  const [details, setDetails] = useState("");

  const products = {
    "Robe Wax Classique": 25000,
    "Boubou Homme Brodé": 28000,
    "Chemise Homme Sur mesure": 18000,
    "Costume 2 pièces": 95000
  };

  const handlePayment = async () => {
    const ref = "DS-" + Math.floor(Math.random() * 90000 + 10000);
    setPaid(true);

    await supabase.from("orders").insert({
      reference: ref,
      product,
      price: products[product],
      customer_name: nom,
      customer_phone: phone,
      customer_city: city,
      poitrine,
      taille,
      hanche,
      longueur,
      details,
      status: "En production"
    });
  };

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20 }}>
      {/* NAV */}
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <button style={btnOutline} onClick={() => setView("site")}>👗 Site</button>
        <button style={btnOutline} onClick={() => setView("admin")}>🛠️ Admin</button>
      </div>

      {view === "site" && (
        <>
          <h1>👗 DataSense Fashion Hub</h1>
          <p>Couture moderne gérée par la donnée — sur mesure & livraison.</p>

          {/* ✅ FORMULAIRE PROSPECT */}
          <div style={{ padding: 16, border: "1px solid #ccc", borderRadius: 8, marginBottom: 20 }}>
            <h3>📌 Vous voulez un devis gratuit ?</h3>
            <p>Laissez votre nom & numéro WhatsApp. Nous vous contacterons.</p>

            <input placeholder="Votre nom" style={input} onChange={e=>setNom(e.target.value)} />
            <input placeholder="Votre WhatsApp (ex: 77xxxxxxx)" style={input} onChange={e=>setPhone(e.target.value)} />

            <button
              style={btn}
              onClick={async () => {
                await supabase.from("prospects").insert({ name: nom, phone });
                alert("✅ Merci ! Nous vous contacterons très vite.");
              }}
            >
              Recevoir un Devis 📩
            </button>

            <a
              href={`https://wa.me/221${phone.replace(/\D/g, "")}?text=Bonjour%2C+je+souhaite+des+informations+sur+vos+tenues+sur+mesure`}
              target="_blank"
              rel="noopener noreferrer"
              style={btnWhatsApp}
            >
              📱 Discuter sur WhatsApp
            </a>
          </div>

          {/* PROCESSUS COMMANDE */}
          {step === 1 && (
            <div>
              <h2>1️⃣ Choisissez votre modèle</h2>
              <select value={product} style={input} onChange={e=>setProduct(e.target.value)}>
                {Object.keys(products).map((p) => <option key={p}>{p}</option>)}
              </select>
              <p>💰 Prix : <b>{products[product].toLocaleString()} FCFA</b></p>
              <button style={btn} onClick={() => setStep(2)}>Continuer →</button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2>2️⃣ Vos informations</h2>
              <input placeholder="Nom" style={input} onChange={e=>setNom(e.target.value)} />
              <input placeholder="Téléphone WhatsApp" style={input} onChange={e=>setPhone(e.target.value)} />
              <input placeholder="Ville" style={input} onChange={e=>setCity(e.target.value)} />

              <h3>Mesures</h3>
              <input placeholder="Poitrine" style={input} onChange={e=>setPoitrine(e.target.value)} />
              <input placeholder="Taille" style={input} onChange={e=>setTaille(e.target.value)} />
              <input placeholder="Hanche" style={input} onChange={e=>setHanche(e.target.value)} />
              <input placeholder="Longueur" style={input} onChange={e=>setLongueur(e.target.value)} />
              <textarea placeholder="Style / détails" style={input} onChange={e=>setDetails(e.target.value)} />

              <button style={btn} onClick={() => setStep(3)}>Continuer →</button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2>3️⃣ Paiement</h2>
              <p>Montant : <b>{products[product].toLocaleString()} FCFA</b></p>
              {!paid ?
                <button style={btn} onClick={handlePayment}>✅ Simuler Paiement</button>
              :
                <p style={{ color: "green" }}>✅ Commande enregistrée</p>
              }
            </div>
          )}
        </>
      )}

      {view === "admin" && <Admin />}
    </div>
  );
}

function Admin() {
  const [rows, setRows] = useState([]);

  const load = async () => {
    const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    setRows(data || []);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    load();
  };

  return (
    <div>
      <h2>🛠️ Admin — Commandes</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th>Réf</th><th>Client</th><th>Produit</th><th>Statut</th><th>Action</th></tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.reference}</td>
              <td>{r.customer_name}</td>
              <td>{r.product}</td>
              <td>{r.status}</td>
              <td>
                <button style={btnMini} onClick={() => updateStatus(r.id, "En production")}>Production</button>
                <button style={btnMini} onClick={() => updateStatus(r.id, "Finition")}>Finition</button>
                <button style={btnMini} onClick={() => updateStatus(r.id, "Prête")}>Prête</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Styles
const btn = { background: "#0057B8", color: "white", padding: "8px 16px", borderRadius: 6, border: "none", marginTop: 10 };
const btnOutline = { background: "white", color: "#0057B8", padding: "8px 16px", borderRadius: 6, border: "1px solid #0057B8" };
const btnWhatsApp = { display: "inline-block", background: "#25D366", color: "white", padding: "10px 16px", borderRadius: 6, textDecoration: "none", marginTop: 10 };
const btnMini = { background: "#ddd", padding: "5px 10px", border: "none", borderRadius: 6, marginRight: 4 };
const input = { width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: 6, marginTop: 8 };
