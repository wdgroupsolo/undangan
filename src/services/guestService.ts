import { supabase } from '../lib/supabase';

export interface Guest {
  id: string;
  invitation_id: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  guest_code?: string | null;
  status?: string;
  created_at?: string;
  updated_at?: string;
}

const LOCAL_STORAGE_KEY = 'wd_guest_entries';

// Pre-seeded 329 guests for Agni & Putri
export const INITIAL_AGNI_GUESTS: string[] = [
  "aan", "adel", "adenanta", "adikagilang", "adim bukori", "adinugros", "adipati argopuro", "aditya kukuh",
  "adji", "adriansah aliief", "afandi fandi", "agung", "agus cupplis", "ahmad", "aiziway", "ajeng chindy",
  "aji ilham", "ajiz mabu", "aliapcw", "aliev chandra", "alif yudhistira", "ALIT", "alwy", "alya",
  "amri", "amri fariel", "andra cemplon", "angga", "anggun putri", "anricoalamsyah", "apped", "ari showto",
  "ari simbolon", "arif kepek", "arinda", "arini nur eka", "arnold", "ary biyangane", "astrid", "atika gumilar",
  "atmo", "azifsu", "azza", "bagus alezar", "bagus fitroh", "bandieng", "BAYU", "BAYU BENJO",
  "bayu eka", "bela surya", "BELLA", "bendot", "berley", "BIMO TARA", "birma", "bowo",
  "bramgimb", "BRIAN ARINANDA", "brillian ahmad", "buangheng", "chandra kobo", "christriya", "ciplon", "dading",
  "danan bni", "danang prayogo", "darari", "deadty", "deddy yanuar", "dekjaw", "dena angga bali", "dendi",
  "denny", "denny ok", "denny uble", "deska", "desmaya", "dewi dipsy", "dhamar", "dhiniyah",
  "diangolda", "dimas pangestu", "dio angga", "dista", "dulas", "dwangga", "dwi muhadi", "dyah junjing",
  "dyon", "edward", "eliamarga", "ellena", "elly dan anchi", "ERISYAH", "erki", "ern.isme",
  "erren", "eryn", "esa", "eva putri", "ewsa dovik", "fais mur", "faisal amblong", "fajaradhik",
  "fake paxy", "farik", "farusi yabid", "fatia", "fatima kalila", "fatrisya", "fazyaaf", "febi putri",
  "febryan kusuma", "feldy", "ferly", "figa", "fuad", "galang", "galih herlambang", "gelegar mentog",
  "geligelo", "gesa pamungkas", "ghifari", "GILANG", "gilang risky", "GISUL", "glangimani", "gusti",
  "gusti dan alia", "halilintar", "hamida", "hananta", "harlina mega", "havandhi", "helmi pier", "hendrik",
  "heri pong", "hestu", "hima wiaya brodin", "hiras", "husen", "icha", "ichi", "ida",
  "igna amy", "iis", "ikke", "imade ade", "imona", "indah indun", "INDUS", "inggrid",
  "ipang", "iqbal", "irfandisk", "izha", "jarot", "jason gregorius", "jefrani", "johnnyclash",
  "jonathan kev", "josh fllush", "kamalevi", "katon langit", "ken", "khoirul bali", "knsnbll", "koh bud",
  "komodoracer", "krim", "krisna luthfan", "kunyup", "kurniawan eko", "kurniawanap", "kusna jamil", "lamtoro",
  "lasvellas", "levi", "lia piuw", "lindanoviviya", "lintang", "llisa tul kantil", "lukas", "LULU",
  "magda", "male", "manda", "marion", "marlin", "martin", "mas ervan", "mas nur",
  "mbah tito", "mego", "meita", "melano", "melinda madiun", "melly", "michel", "mirza pradika",
  "muhzaky", "nama", "nawfal utama", "nikenprior", "NINGGAR", "novia piud", "novitawd", "nunung",
  "nur hudi", "nur tiyasan", "octa tata", "okky otong", "oky dyah", "olyn", "onesonesan", "OZI & RATNA",
  "pahlefi lepek", "paijo", "paiz kuren", "pak fanny sampurna", "panadolmerah", "panduwicak", "pape", "petus",
  "pherdy", "pipit sarkowi", "pitoy", "pradana arief", "prasmita yoga", "pratiti westi", "primaaranii", "priyo hw",
  "pupun amanda", "putra sambiyo (bodong )", "qiqi biant", "radedya", "raga taruna", "rahardian seno", "rahmat t nugraha", "RAMA",
  "rama cuplis", "rara", "rara patok", "ravi wicaksono", "ray muntan", "rayhan algazali", "REA REO", "regga pengedar",
  "rehan sepetak", "relliart", "reza basro", "reza JB", "reza reso", "rezza rez", "rifky sigkek", "rimang",
  "rindupagi ryan", "rio kamil dan istri", "riska yudianto sakun", "RISTO", "riza puri", "rizky fatoni", "rizkygvndks", "rohmawan",
  "romy batawi", "rony sajang", "ropil", "run ngk official", "salim", "sanda", "sarah nila", "sartrio gumilang",
  "sekarnndita", "septianbayu", "seviaca", "shendy nasrul", "shinta ayu kartika", "sindy", "siping", "sirga",
  "slinkybones owi", "sorayaainii", "ssstriani", "sugeng ivy", "sultan ateng", "swasti ikak", "syahnaz", "t widi",
  "T Y", "taufanlandi", "tegar", "terry", "tista", "titis", "top zero", "totok kopapi",
  "triaditha", "tyas kartika", "ukiabrori", "ully", "usrok", "uwx", "vandripw", "vendy yustian",
  "veyradinda", "victy", "vina", "vionacandra", "virga", "viya", "wah22yudi", "wahyu cuyek",
  "wahyu mony", "wahyu tantra", "wakhid", "wejang", "widha wisnu", "widi bagong", "winda devi", "wisnupratama",
  "yanuar", "yanuarf", "yasin", "yass dinda", "yola", "yoza", "yusuf cahyo", "zahra", "zhella",
  // Batch tambahan tamu baru untuk Agni & Putri
  "azar", "Azary", "Bagus", "Baron", "Wachidun", "Bekti", "Bonding", "Bory",
  "Treza", "Viaga", "Wawa", "Hendyto", "Kevin", "Irfan madit", "Jonet", "Lucky",
  "Ino", "Agung “kala”", "Indra", "Sandra tobing", "Sakti", "Segi", "Sandy syena",
  "Agung", "Alfian", "Aziz", "Azwin", "Fauziarinanda", "Kiky", "Abdu",
  "Desi", "Zuhud", "Dandy", "Risto", "Dea", "Nemo", "Udin", "Oscar",
  "Reyan tepu", "Wahyu jojo", "Wahyu ucil", "Nia isnaini", "Fajri", "Fajar asmi",
  "Firman", "Galuh", "Fredy", "Prasdian", "Benny", "Adindy", "Nanda", "Andi yogi",
  "Angga", "Adi", "Adim", "Adio", "Afel", "Aldy jidun", "Agnes", "Aiyu",
  "Ridlo", "Rico patok", "Aryak", "Guswan", "Mas kris", "Tri tera",
  // Batch 3 tambahan tamu
  "Maulana Dani Pratama", "Mega rizky agustin", "Vanny", "Angelina mayang", "Tata yunita",
  "Shilvi", "Mentari sekar", "Mbak Pipip", "Fatim", "Budhe ndut sekeluarga"
];

// Pre-seeded 212 guests for Audi & Ovyola
export const INITIAL_AUDI_OVYOLA_GUESTS: string[] = [
  "letting 51 Jatim", "Leting 51 MAGETAN", "Tim 6 Polwan Polrestabes Surabaya", "TRC POLDA JATIM",
  "TIM BELA DIRI POLRI POLRESTABES SURABAYA", "Briptu Dony Kurniawan", "Briptu Audy rizky", "AdhityaCH",
  "Mas revan", "Friska alya", "Fera salma", "53 sekar",
  "53 anjely", "51 bripda keren oktriawan", "Briptu Dona", "Briptu daniel",
  "Briptu aravat", "Briptu edo", "Kholidin 51", "Sangga",
  "Briptu seno", "Magda", "Yona", "53 vrandy",
  "50 jaza", "Bharatu yoga nur yahya", "51 satriyo", "54 azizi",
  "48 gusti wira", "51 gala", "Briptu Adika Candra", "Briptu Prasetya",
  "Briptu Renzie", "Briptu Agazhi", "51 Rafif", "51 Naufal",
  "Rista Distria", "50 ahmad april", "Zulfa fauzia", "Gita",
  "Bela bonita", "Valen molen cantik", "Clarista mbondot", "Elza",
  "Briptu dwika tim CC", "Briptu Rio", "Briptu satria dianda", "Fara",
  "54 fahmi", "Briptu Bagus budi", "Briptu M Ulpi", "56 Nadiloooo",
  "Brigadir Tifany", "Dany lucky", "Om keceng", "Sevi",
  "Briptu anasrd", "50 indrasyah", "50 rozak fanani", "Wirda comel",
  "Nabila pupus", "Alila", "Susilawati", "Dita",
  "Bu laila", "Diana mipa 6", "Cika", "Jania 51",
  "Giri", "Rojul", "Novi dhevita s", "Eka ansori mgt",
  "Jodi", "Briptu Shindy", "51 briptuToha", "Briptu Sania Rahmawati",
  "51 Rifqi", "Regi", "Bripda Enggar", "Galih suko",
  "Jepi", "Katrido", "Pandu", "Alice",
  "Lintang", "Maga", "Veza", "Zulfikar",
  "Adam", "Alfa", "Ari", "Arief",
  "Manggala", "Teguh", "Bella", "Yoga",
  "Mukafi", "Arakaf 45", "Runggu", "Adi 45",
  "Mas adi klakah", "Adi smp", "Adinda", "Agitha",
  "Agus", "Ajeng dishub", "Alan 52", "Aldi bedali",
  "Almas", "Amelia", "Andik psil", "Mas antok GPI",
  "Anzani", "Aprilia fernanda", "Arfi", "Arjun 502",
  "Aufah", "Augie", "Aurelia", "Ayik",
  "Bagas batu", "Agung bakso tok", "Bang agustian", "Bang dedi",
  "Bang fuad", "Bang herman", "Bang joe", "Bu irani",
  "Cheren", "Cece", "Coco 45", "Devi",
  "Devita", "Diana", "Dika", "Eva",
  "Evelin", "Fajar abiyoga", "Fajar", "Fajil",
  "Fandi", "Farah", "Feren", "Galang",
  "Habibi", "Icha", "Ido", "Zahwa iga",
  "Inge", "Iptu dian", "Jeny", "Kaji yusuf lmj",
  "Bang katon", "Kinan", "Maherul", "Mama alen",
  "Maulitha", "Nila", "Anjani", "Osa",
  "Pak nuril", "Pandu", "Pram 45", "Rara",
  "Rezaldy", "Ricky 527", "Ridho psil", "Sabna",
  "Miko", "Satrio", "Shasongko", "Sindy",
  "Sonya", "Tista 44", "Tusi", "Vredo",
  "Tedy", "Yiyin", "Mas yogi madura", "Yuhal",
  "Yurike", "Yusron", "Reri 44", "PRATAMA GUARD",
  "ANGKATAN ADHIGANA", "ANGKATAN MAHAMERU", "ANGKATAN GARUDA 37", "ANGKATAN 66",
  "ANGKATAN SATRIA DARMA", "ANGKATAN ARJUNA", "ANGKATAN EKA WIRA", "ANGKATAN DHAMAM CHARA",
  "ANGKATAN BIMANTARA", "ANGKATAN PANJI PRATAMA", "ANGKATAN GARUDA", "ANGKATAN CANDRA WIBAWA",
  "ANGKATAN SATYA MANDALA", "ANGKATAN GANESHA", "ANGKATAN SATYATAMA", "ANGKATAN SATRIA PRAKASA",
  "ANGKATAN WICAKSANA", "ANGKATAN INDRAYANA", "ANGKATAN ARYANDRA", "ANGKATAN WIRA DHARMA",
  "ANGKATAN PANCA DHARMA", "ANGKATAN PETARUNG", "ANGKATAN GAJAH MADA", "ANGKATAN DWI DARMA",
  "ANGKATAN BINA DHARMA", "ANGKATAN HARIMURTI", "ANGKATAN MAHAVIRA", "ANGKATAN BIRAWA ANORAGA"
];

const DEFAULT_INVITATION_ID = 'e2000000-0000-0000-0000-000000000002';
const AUDI_OVYOLA_INVITATION_ID = 'e7000000-0000-0000-0000-000000000007';
const AUDI_SEED_FLAG_KEY = 'wd_audi_guests_seeded_v1';

const buildAudiSeedGuests = (): Guest[] =>
  INITIAL_AUDI_OVYOLA_GUESTS.map((name, idx) => ({
    id: `seed-audi-${idx + 1}`,
    invitation_id: AUDI_OVYOLA_INVITATION_ID,
    name,
    guest_code: `GUEST-${String(idx + 1).padStart(3, '0')}`,
    status: 'active',
    created_at: new Date(Date.now() - (INITIAL_AUDI_OVYOLA_GUESTS.length - idx) * 60000).toISOString()
  }));

const getLocalGuests = (): Guest[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed: Guest[] = JSON.parse(raw);
      let updated = false;
      let merged = [...parsed];

      // Auto-sync missing guest seeds for Agni & Putri (scoped per invitation_id)
      const existingAgniNameSet = new Set(
        merged
          .filter(g => g.invitation_id === DEFAULT_INVITATION_ID)
          .map(g => (g.name || '').trim().toLowerCase())
      );
      const missingAgniSeeds: Guest[] = [];

      INITIAL_AGNI_GUESTS.forEach((name, idx) => {
        if (!existingAgniNameSet.has(name.trim().toLowerCase())) {
          existingAgniNameSet.add(name.trim().toLowerCase());
          missingAgniSeeds.push({
            id: `seed-guest-${merged.length + missingAgniSeeds.length + 1}`,
            invitation_id: DEFAULT_INVITATION_ID,
            name,
            guest_code: `GUEST-${String(idx + 1).padStart(3, '0')}`,
            status: 'active',
            created_at: new Date(Date.now() - (INITIAL_AGNI_GUESTS.length - idx) * 1000).toISOString()
          });
        }
      });

      if (missingAgniSeeds.length > 0) {
        merged = [...merged, ...missingAgniSeeds];
        updated = true;
      }

      // Seed Audi & Ovyola's 212 guests once per client browser
      const hasAudiFlag = localStorage.getItem(AUDI_SEED_FLAG_KEY) === String(INITIAL_AUDI_OVYOLA_GUESTS.length);
      const hasAudiGuests = merged.some(g => g.invitation_id === AUDI_OVYOLA_INVITATION_ID);
      if (!hasAudiFlag && !hasAudiGuests) {
        merged = [...merged, ...buildAudiSeedGuests()];
        localStorage.setItem(AUDI_SEED_FLAG_KEY, String(INITIAL_AUDI_OVYOLA_GUESTS.length));
        updated = true;
      }

      if (updated) {
        saveLocalGuests(merged);
      }

      return merged;
    }
  } catch (err) {
    console.warn('Gagal membaca data tamu dari localStorage:', err);
  }

  // Generate initial seeds if empty
  const agniInitial: Guest[] = INITIAL_AGNI_GUESTS.map((name, idx) => ({
    id: `seed-guest-${idx + 1}`,
    invitation_id: DEFAULT_INVITATION_ID,
    name,
    guest_code: `GUEST-${String(idx + 1).padStart(3, '0')}`,
    status: 'active',
    created_at: new Date(Date.now() - (INITIAL_AGNI_GUESTS.length - idx) * 60000).toISOString()
  }));
  const initialData: Guest[] = [...agniInitial, ...buildAudiSeedGuests()];

  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialData));
    localStorage.setItem(AUDI_SEED_FLAG_KEY, String(INITIAL_AUDI_OVYOLA_GUESTS.length));
  } catch {
    // Ignore storage quota
  }

  return initialData;
};

const saveLocalGuests = (guests: Guest[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(guests));
  } catch (err) {
    console.warn('Gagal menyimpan tamu ke localStorage:', err);
  }
};

export const guestService = {
  async getGuests(invitationId?: string): Promise<Guest[]> {
    const local = getLocalGuests();
    const filteredLocal = invitationId ? local.filter(g => g.invitation_id === invitationId) : local;

    try {
      let query = supabase
        .from('guests')
        .select('*')
        .order('created_at', { ascending: true });

      if (invitationId) {
        query = query.eq('invitation_id', invitationId);
      }

      const { data, error } = await query.limit(5000);

      if (!error && data && data.length > 0) {
        // Supabase adalah sumber data utama (source of truth).
        const dbNameSet = new Set(data.map((item: any) => (item.name || '').trim().toLowerCase()));
        
        // Pertahankan hanya tamu manual lokal yang belum tersimpan di database (abaikan seed bawaan)
        const offlineAdded = filteredLocal.filter(loc => 
          loc.id &&
          !loc.id.startsWith('seed-guest-') &&
          !loc.id.startsWith('seed-audi-') &&
          !dbNameSet.has((loc.name || '').trim().toLowerCase())
        );

        const finalGuests = [...data, ...offlineAdded] as Guest[];
        const otherInvLocal = invitationId ? local.filter(g => g.invitation_id !== invitationId) : [];
        saveLocalGuests([...finalGuests, ...otherInvLocal]);
        return finalGuests;
      }
    } catch (err) {
      console.warn('Menggunakan data tamu lokal:', err);
    }

    return filteredLocal;
  },

  async addGuest(guest: Omit<Guest, 'id'>): Promise<Guest> {
    const newGuest: Guest = {
      ...guest,
      id: `gst-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      created_at: new Date().toISOString()
    };

    // Save locally
    const current = getLocalGuests();
    current.unshift(newGuest);
    saveLocalGuests(current);

    // Try Supabase in background
    try {
      await supabase.from('guests').insert([{
        invitation_id: guest.invitation_id,
        name: guest.name,
        phone: guest.phone || null,
        email: guest.email || null,
        guest_code: guest.guest_code || null,
        status: guest.status || 'active'
      }]);
    } catch (err) {
      console.warn('Supabase insert guest fallback to local:', err);
    }

    return newGuest;
  },

  async addBatchGuests(newGuests: Omit<Guest, 'id'>[]): Promise<Guest[]> {
    const created: Guest[] = newGuests.map((g, idx) => ({
      ...g,
      id: `gst-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
      created_at: new Date(Date.now() + idx).toISOString()
    }));

    const current = getLocalGuests();
    const updated = [...created, ...current];
    saveLocalGuests(updated);

    // Try Supabase in background
    try {
      const dbPayload = newGuests.map(g => ({
        invitation_id: g.invitation_id,
        name: g.name,
        phone: g.phone || null,
        email: g.email || null,
        guest_code: g.guest_code || null,
        status: g.status || 'active'
      }));
      await supabase.from('guests').insert(dbPayload);
    } catch (err) {
      console.warn('Supabase batch insert fallback to local:', err);
    }

    return created;
  },

  async updateGuest(id: string, updates: Partial<Guest>): Promise<Guest> {
    const current = getLocalGuests();
    const idx = current.findIndex(g => g.id === id);
    if (idx !== -1) {
      current[idx] = { ...current[idx], ...updates, updated_at: new Date().toISOString() };
      saveLocalGuests(current);
    }

    try {
      await supabase.from('guests').update(updates).eq('id', id);
    } catch {
      // Ignore
    }

    return current[idx] || (updates as Guest);
  },

  async deleteGuest(id: string): Promise<void> {
    const current = getLocalGuests().filter(g => g.id !== id);
    saveLocalGuests(current);

    try {
      await supabase.from('guests').delete().eq('id', id);
    } catch {
      // Ignore
    }
  },

  async clearGuests(invitationId?: string): Promise<void> {
    if (invitationId) {
      const current = getLocalGuests().filter(g => g.invitation_id !== invitationId);
      saveLocalGuests(current);
      try {
        await supabase.from('guests').delete().eq('invitation_id', invitationId);
      } catch {
        // Ignore
      }
    } else {
      saveLocalGuests([]);
      try {
        await supabase.from('guests').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      } catch {
        // Ignore
      }
    }
  }
};
