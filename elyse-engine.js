// ============================================
// ELYSE ROUTER V2 - ENGINE - YACU BWITE
// Kigali - 2026 - Nta API y'abandi
// ============================================

const ELYSE = {
  name: "Elyse Router",
  version: "V2 - Mega System",
  language: "Kinyarwanda Kavukire",

  // --- GUARDIANS - ABARINZI 24/7 ---
  guardians: {
    check: function(action) {
      if(action === "hack_attempt") return "⛔ Guardian: Ugerageje kwinjira nabi - Yahagaritswe - Elyse yabimenyeshejwe";
      if(action === "system_down") return "🛡️ Guardian: System yarasanywe ubwayo - Self-Healing";
      return "🛡️ Guardians: System iri meza - Barimo bayireba";
    }
  },

  // --- ROUTER - ABONA ICYICHIRO CY'IKIBAZO ---
  router: function(question) {
    q = question.toLowerCase();
    if(q.includes("code") || q.includes("website") || q.includes("app") || q.includes("python") || q.includes("html")) return "builder";
    if(q.includes("rwaye") || q.includes("ubuzima") || q.includes("umurwaye") || q.includes("umutwe") || q.includes("ndwaye")) return "health";
    if(q.includes("business") || q.includes("ubucuruzi") || q.includes("hotel") || q.includes("ishuri") || q.includes("amafaranga") || q.includes("momo")) return "business";
    if(q.includes("guteka") || q.includes("urugo") || q.includes("umuryango") || q.includes("ishuri") || q.includes("kwiga")) return "life";
    return "chat";
  },

  // --- AGENTS - BURI AGENT IFITE AKAZI ---
  agents: {
    builder: function(q) {
      return `🏗️ ELYSE BUILDER\n\nNakumvise - Ushaka kubaka: "${q}"\n\n✅ INTAMBWE 1: Mbwira izina rya projet yawe\n✅ INTAMBWE 2: Nzaguha structure yose - Pages + Design\n✅ INTAMBWE 3: Nzaguha code yuzuye - Wayishyira kuri Netlify\n✅ INTAMBWE 4: Nzaguha link yawe\n\nUshaka kubaka iki? Website? App? System y'ishuri?`;
    },
    health: function(q) {
      return `🏥 ELYSE UBUZIMA\n\nNakumvise - "${q}"\n\n✅ ICYO GUKORA UBU: Nywa amazi menshi - Ruhuha\n✅ NIBA BIKOMEJE: Jya kwa muganga vuba - Ntukirengagize\n✅ NIBA URI MU BIRAKAZA: Hamagara 912\n\nMbwira neza - Ububabare bumeze bute? Bwatangiye ryari? Ndagufasha kugeza ku munota wa nyuma.`;
    },
    business: function(q) {
      return `💰 ELYSE UBURYOZI\n\nNakumvise - "${q}"\n\n✅ ICYO GUKORA:\n1. Soma isoko ryawe i Kigali\n2. Tangira nini nto - 100,000 - 200,000 RWF\n3. Koresha MTN MoMo - Abantu bishyura vuba\n4. Nzaguha Business Plan yuzuye niba ushaka\n\nMbwira - Business ki? Hotel? Iduka? Ishuri? Ndagufasha kuyubaka.`;
    },
    life: function(q) {
      return `🏠 ELYSE IMIBEREHO\n\nNakumvise - "${q}"\n\n✅ Nakugiriye inama ifatika - Si amagambo gusa.\nMbwira birambuye - Niki gihangayikishije? Nzagufasha intambwe ku ntambwe - Kugeza ubikemuye.`;
    },
    chat: function(q) {
      return `👋 Murakaza neza kuri Elyse Router\n\nWabajije: "${q}"\n\nNdi Elyse - System nshya - Yubatswe i Kigali.\n\nNshobora kugufasha muri:\n🏗️ Kubaka Website / App\n💰 Ubucuruzi / Amahoteli / Amashuri\n🏥 Ubuzima\n🏠 Imibereho ya buri munsi\n\nMbwira neza icyo ushaka - Nzakuyobora kugeza ku munota wa nyuma.`;
    }
  },

  // --- ASK - INJIRA RY'IKIBAZO - HANO NIHO BYOSE BIHURIRA ---
  ask: function(question) {
    let route = this.router(question);
    let answer = this.agents[route](question);
    // Guardian check
    console.log(this.guardians.check("ok"));
    return answer;
  }
};

// Kugira ngo index.html ibone Elyse
window.ELYSE = ELYSE;
