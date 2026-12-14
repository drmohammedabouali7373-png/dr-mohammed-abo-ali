/* ============================================================
   صفحة الحجز — تبني رسالة واتساب من الحقول.
   لا تُرسل شيئًا إلى أي جهة، ولا تحفظ شيئًا: كل شيء يبقى في
   الصفحة حتى يضغط الزائر زر الإرسال فينتقل إلى واتساب.
   ============================================================ */
(function () {
  "use strict";

  var WA = "201023659868";
  var form = document.getElementById("booking-form");
  if (!form) return;

  var lang = (document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";

  var T = {
    ar: {
      greeting: "السلام عليكم،",
      opening: "أريد حجز حصة تجريبية.",
      name: "الاسم",
      track: "المسار",
      level: "المستوى",
      days: "الأيام المفضّلة",
      time: "الوقت المناسب",
      zone: "المنطقة الزمنية",
      flexible: "مرنة",
      none: "غير محدد",
      sep: "، "
    },
    en: {
      greeting: "Hello,",
      opening: "I would like to book a free trial lesson.",
      name: "Name",
      track: "Track",
      level: "Level",
      days: "Preferred days",
      time: "Preferred time",
      zone: "Time zone",
      flexible: "flexible",
      none: "not set",
      sep: ", "
    }
  }[lang];

  /* المناطق الزمنية: القيمة المعيارية + الاسم المعروض */
  var ZONES = [
    ["Africa/Cairo", "القاهرة", "Cairo"],
    ["Asia/Riyadh", "الرياض", "Riyadh"],
    ["Asia/Dubai", "دبي", "Dubai"],
    ["Asia/Qatar", "الدوحة", "Doha"],
    ["Asia/Kuwait", "الكويت", "Kuwait"],
    ["Asia/Bahrain", "المنامة", "Manama"],
    ["Asia/Muscat", "مسقط", "Muscat"],
    ["Asia/Amman", "عمّان", "Amman"],
    ["Asia/Beirut", "بيروت", "Beirut"],
    ["Asia/Baghdad", "بغداد", "Baghdad"],
    ["Asia/Aden", "عدن", "Aden"],
    ["Africa/Khartoum", "الخرطوم", "Khartoum"],
    ["Africa/Casablanca", "الدار البيضاء", "Casablanca"],
    ["Africa/Algiers", "الجزائر", "Algiers"],
    ["Africa/Tunis", "تونس", "Tunis"],
    ["Africa/Tripoli", "طرابلس", "Tripoli"],
    ["Europe/Istanbul", "إستنبول", "Istanbul"],
    ["Europe/London", "لندن", "London"],
    ["Europe/Paris", "باريس", "Paris"],
    ["Europe/Berlin", "برلين", "Berlin"],
    ["Europe/Amsterdam", "أمستردام", "Amsterdam"],
    ["Europe/Stockholm", "ستوكهولم", "Stockholm"],
    ["Europe/Moscow", "موسكو", "Moscow"],
    ["Asia/Karachi", "كراتشي", "Karachi"],
    ["Asia/Kolkata", "دلهي", "Delhi"],
    ["Asia/Dhaka", "دكا", "Dhaka"],
    ["Asia/Jakarta", "جاكرتا", "Jakarta"],
    ["Asia/Kuala_Lumpur", "كوالالمبور", "Kuala Lumpur"],
    ["Asia/Singapore", "سنغافورة", "Singapore"],
    ["Asia/Tokyo", "طوكيو", "Tokyo"],
    ["Australia/Sydney", "سيدني", "Sydney"],
    ["America/New_York", "نيويورك", "New York"],
    ["America/Chicago", "شيكاغو", "Chicago"],
    ["America/Denver", "دنفر", "Denver"],
    ["America/Los_Angeles", "لوس أنجلوس", "Los Angeles"],
    ["America/Toronto", "تورونتو", "Toronto"],
    ["America/Sao_Paulo", "ساو باولو", "São Paulo"]
  ];

  var zoneSelect = document.getElementById("booking-tz");
  var preview = document.getElementById("booking-preview-text");
  var trackSelect = document.getElementById("booking-track");
  var trackOtherWrap = document.getElementById("booking-track-other-wrap");
  var trackOther = document.getElementById("booking-track-other");
  var timeInput = document.getElementById("booking-time");

  /* ---- المنطقة الزمنية ---- */
  function zoneLabel(entry) {
    return lang === "en"
      ? entry[2] + " (" + entry[0] + ")"
      : entry[1] + " — " + entry[0];
  }

  function buildZones() {
    if (!zoneSelect) return;
    var detected = "";
    try {
      detected = (Intl.DateTimeFormat().resolvedOptions().timeZone || "");
    } catch (e) {
      detected = "";
    }
    var frag = document.createDocumentFragment();
    var known = false;
    ZONES.forEach(function (entry) {
      var opt = document.createElement("option");
      opt.value = entry[0];
      opt.textContent = zoneLabel(entry);
      if (detected && entry[0] === detected) known = true;
      frag.appendChild(opt);
    });
    if (detected && !known) {
      var extra = document.createElement("option");
      extra.value = detected;
      extra.textContent = detected;
      frag.insertBefore(extra, frag.firstChild);
    }
    zoneSelect.appendChild(frag);
    if (detected) zoneSelect.value = detected;
  }

  /* ---- المسار: «شيء آخر» يفتح حقلًا نصيًا ---- */
  function syncOther() {
    if (!trackSelect || !trackOtherWrap || !trackOther) return;
    var isOther = trackSelect.value === "other";
    trackOtherWrap.hidden = !isOther;
    if (isOther) {
      trackOther.setAttribute("required", "required");
    } else {
      trackOther.removeAttribute("required");
      trackOther.value = "";
    }
  }

  /* ---- نص الرسالة ---- */
  function val(id) {
    var el = document.getElementById(id);
    return el ? (el.value || "").trim() : "";
  }

  function chosenDays() {
    var boxes = form.querySelectorAll('input[name="days"]:checked');
    var names = [];
    for (var i = 0; i < boxes.length; i++) names.push(boxes[i].value);
    return names.join(T.sep);
  }

  function trackValue() {
    var v = val("booking-track");
    if (v === "other") return val("booking-track-other") || T.none;
    return v || T.none;
  }

  function zoneValue() {
    if (!zoneSelect || !zoneSelect.value) return T.none;
    var tz = zoneSelect.value;
    for (var i = 0; i < ZONES.length; i++) {
      if (ZONES[i][0] === tz) return lang === "en" ? ZONES[i][2] + " (" + tz + ")" : ZONES[i][1] + " — " + tz;
    }
    return tz;
  }

  function buildMessage() {
    var lines = [
      T.greeting,
      T.opening,
      T.name + ": " + (val("booking-name") || T.none),
      T.track + ": " + trackValue(),
      T.level + ": " + (val("booking-level") || T.none),
      T.days + ": " + (chosenDays() || T.flexible),
      T.time + ": " + (val("booking-time") || T.flexible),
      T.zone + ": " + zoneValue()
    ];
    return lines.join("\n");
  }

  function refresh() {
    if (preview) preview.textContent = buildMessage();
  }

  /* ---- الإرسال ---- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (typeof form.reportValidity === "function" && !form.reportValidity()) return;
    if (!form.checkValidity()) return;
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(buildMessage());
    window.location.href = url;
  });

  form.addEventListener("input", refresh);
  form.addEventListener("change", function () {
    syncOther();
    refresh();
  });

  if (timeInput) timeInput.addEventListener("input", refresh);

  buildZones();
  syncOther();
  refresh();
})();
