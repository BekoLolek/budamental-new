import { sql, initializeDatabase, getAllMembers, createMember } from '../lib/db.js';
import { getTokenFromHeader, verifyToken } from '../lib/auth.js';

// Initial data from the static file
const initialMembers = [
  {
    name: "Braun Anna",
    image: "/img/people/braunanna.jpg",
    specializations: ["Érzelmi elakadások", "Kapcsolódási nehézségek", "Trauma utáni felépülés", "Testképzavar", "Önértékelési probléma", "Önismeret fejlesztés"],
    availability: "Szerda",
    contact: { phone: "+36 20 984 3319", email: "braun.anna81@gmail.com" },
    description: "Kognitív és neuropszichológus-jelöltként az emberi érzelmeket, gondolkodást és viselkedést egy sajátos, körülményektől és adottságoktól el nem választható rendszer részeként látom és értelmezem."
  },
  {
    name: "Dr. Dudás Zoltán",
    image: "/img/people/dudaszoltan.jpg",
    specializations: ["Életvezetési nehézségek, döntési helyzetek", "Önismereti munka, önbizalom-erősítés", "Kommunikációs nehézségek", "Párkapcsolati nehézségek, elakadások", "Életszakasz váltások nehézségei", "Szorongás, stressz, belső feszültség kezelése", "Repülési, közlekedési félelmek kezelése VR támogatással"],
    availability: "Péntek, Szombat",
    contact: { phone: "+36 30 538 1575", email: "repuljszabadon@gmail.com" },
    description: "Van úgy, hogy elakad az ember. Változásra vágyik, de nem tudja, merre induljon. Dr. Dudás Zoltán okleveles pszichológus vagyok. Kognitív szemléletben dolgozom."
  },
  {
    name: "Goral Barbara",
    image: "/img/people/goralbarbara.jpg",
    specializations: ["Életvezetési nehézségek", "Stressz, szorongás kezelése", "Nevelési tanácsadás", "Veszteségek feldolgozása", "Gyermekek tanulási és koncentrációs problémái", "Krízishelyzetek feldolgozása", "Traumafeldolgozás"],
    availability: "Hétfő, Csütörtök, Péntek",
    contact: { phone: "+36 30 237 3912", email: "goral.barbara@icloud.com" },
    description: "Tanácsadó szakpszichológus, Gyászfeldolgozás Módszer® Specialista. 1996-ban szereztem diplomámat az ELTE Bölcsészettudományi Karának Pszichológia szakán."
  },
  {
    name: "Kálmán Rita",
    image: "/img/people/kalmanrita.jpg",
    specializations: ["Életvezetési problémák", "Stresszkezelés", "Szorongásos tünetek", "Munkahelyi problémák", "Kommunikációs nehézségek", "Konfliktuskezelés", "Gyászfeldolgozás", "Veszteségfeldolgozás"],
    availability: "Kedd, Péntek",
    contact: { phone: "+36 70 429 0251", email: "kalman.rita@gmail.com" },
    description: "Minden ember megérdemli azt, hogy figyeljenek rá! Munkám során elsősorban ez az empátiás odafigyelés vezérel."
  },
  {
    name: "Dr. F. Lassú Zsuzsa",
    image: "/img/people/lassuzsuzsa.jpg",
    specializations: ["Traumafeldolgozás", "Szexuális problémák", "Életvezetési elakadások", "Párkapcsolati nehézségek", "Önbizalomhiány"],
    availability: "Kedd, Csütörtök",
    contact: { phone: "", email: "flassu@gmail.com" },
    description: "Pszichológus diplomámat 1996-ban, Debrecenben szereztem. Doktori tanulmányaimat az ELTE-n végeztem, 2003-ban szereztem PhD fokozatot."
  },
  {
    name: "Tomsits Tímea",
    image: "/img/people/tomsitstimi.jpg",
    specializations: ["Érzelmi elakadások", "Kapcsolódási nehézségek", "Trauma utáni felépülés", "Testképzavar", "Önértékelési probléma", "Önismeret fejlesztés"],
    availability: "Hétfő, Szerda, Csütörtök, Péntek",
    contact: { phone: "+36 70 779 8815", email: "t.tomsits@gmail.com" },
    description: "Pszichológus diplomáimat a kolozsvári Babes-Bolyai Tudományegyetemen, illetve az ELTE Pedagógiai és Pszichológiai Karán szereztem."
  },
  {
    name: "Szepsi Bernadett",
    image: "/img/people/szepsibernadett.jpg",
    specializations: ["Viselkedéses és beilleszkedési problémák", "Önbizalom, önértékelési problémák", "Tehetséges gyerekek pszichés gondozása", "Szülő-gyerek kapcsolati problémák", "Szorongásos és hangulatzavarok", "Önismeret fejlesztése", "Életvezetési problémák", "Serdülőkori nehézségek", "Életközépi krízis", "Kiégés"],
    availability: "Hétfő, Kedd, Szombat",
    contact: { phone: "+36 30 495 2323", email: "szepsibernadettpszichologus@gmail.com" },
    description: "Klinikai és mentálhigiénés felnőtt szakpszichológus. 2001-ben lettem okleveles pszichológus."
  },
  {
    name: "Gálos Viktória",
    image: "/img/people/galosviki.jpg",
    specializations: ["Életciklus váltások", "Életvezetési problémák", "Érzelmi elakadások", "Kapcsolódási nehézségek", "Szorongásos zavarok", "Veszteségek feldolgozása"],
    availability: "Szerda, Péntek",
    contact: { phone: "+36 70 458 0879", email: "galosviki@gmail.com" },
    description: "Pszichológiai tanulmányaimat 25 évesen kezdtem, ami nagy újrakezdést és szakmaváltást jelentett az életemben."
  }
];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Require authentication
  const token = getTokenFromHeader(req.headers.authorization);
  if (!token || !verifyToken(token)) {
    return res.status(401).json({ error: 'Nincs bejelentkezve' });
  }

  try {
    await initializeDatabase();

    // Check if there's already data
    const existing = await getAllMembers();
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Az adatbázis már tartalmaz adatokat', count: existing.length });
    }

    // Seed the database
    for (const member of initialMembers) {
      await createMember(member);
    }

    const members = await getAllMembers();
    return res.status(200).json({ success: true, count: members.length, members });
  } catch (error) {
    console.error('Seed error:', error);
    return res.status(500).json({ error: 'Szerverhiba', details: error.message });
  }
}
