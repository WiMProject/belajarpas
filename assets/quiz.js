(function () {
  "use strict";

  var TYPES = ["visual", "auditori", "kinestetik"];

  var QUESTIONS = [
    {
      text: "Guru menjelaskan materi baru di kelas. Kamu paling cepat paham kalau...",
      options: [
        { label: "Guru menulis poin atau menggambar diagram di papan.", type: "visual" },
        { label: "Guru menjelaskan dengan suara jelas dan memberi contoh cerita.", type: "auditori" },
        { label: "Kamu langsung mencoba contoh soal atau praktik.", type: "kinestetik" }
      ]
    },
    {
      text: "Kamu punya satu jam untuk memahami bab baru. Kamu mulai dengan...",
      options: [
        { label: "Membaca, lalu membuat ringkasan atau mind map.", type: "visual" },
        { label: "Membaca dengan suara keras atau menonton video penjelasan.", type: "auditori" },
        { label: "Mengerjakan latihan soal sambil membuka buku.", type: "kinestetik" }
      ]
    },
    {
      text: "Saat mengingat materi ujian, yang paling mudah muncul di kepala...",
      options: [
        { label: "Halaman buku, warna stabilo, atau posisi catatan.", type: "visual" },
        { label: "Suara guru atau kalimat yang pernah kamu ucapkan sendiri.", type: "auditori" },
        { label: "Gerakan, langkah, atau kegiatan yang kamu lakukan saat belajar.", type: "kinestetik" }
      ]
    },
    {
      text: "Kamu harus menghafal 20 kosakata baru. Cara yang paling cepat untukmu...",
      options: [
        { label: "Menulis di kartu dan menempelkannya di meja.", type: "visual" },
        { label: "Mengulang dengan suara keras atau membuat irama.", type: "auditori" },
        { label: "Memakai kata itu dalam percakapan atau gerakan.", type: "kinestetik" }
      ]
    },
    {
      text: "Saat belajar kelompok, peran yang paling sering kamu ambil...",
      options: [
        { label: "Menggambar mind map atau merapikan catatan bersama.", type: "visual" },
        { label: "Menjelaskan ulang materi dengan kata-katamu sendiri.", type: "auditori" },
        { label: "Menyiapkan alat peraga atau mencoba langsung.", type: "kinestetik" }
      ]
    },
    {
      text: "Kamu mulai bosan dan sulit fokus. Yang biasanya membantu...",
      options: [
        { label: "Melihat video singkat atau infografis.", type: "visual" },
        { label: "Mendengarkan musik atau podcast sambil belajar.", type: "auditori" },
        { label: "Jalan sebentar, lalu belajar sambil bergerak.", type: "kinestetik" }
      ]
    },
    {
      text: "Bentuk catatanmu paling mirip...",
      options: [
        { label: "Banyak warna, garis, dan gambar.", type: "visual" },
        { label: "Singkat, karena kamu lebih banyak mendengar.", type: "auditori" },
        { label: "Coretan sambil mencoba, kadang tanpa catatan.", type: "kinestetik" }
      ]
    },
    {
      text: "Kamu punya tugas besar minggu ini. Kamu paling produktif kalau...",
      options: [
        { label: "Meja rapi dan semua bahan terlihat.", type: "visual" },
        { label: "Bisa diskusi atau menjelaskan ke teman.", type: "auditori" },
        { label: "Bisa langsung mengerjakan dan belajar sambil jalan.", type: "kinestetik" }
      ]
    }
  ];

  var STYLES = {
    visual: {
      name: "Visual",
      color: "#5b5bd6",
      tagline: "Kamu menangkap informasi lewat gambar, warna, dan tata letak.",
      desc: "Kamu cepat memahami materi saat bisa melihat bentuknya: diagram, peta konsep, warna, dan susunan catatan. Melihat hubungan antar bagian membantumu mengingat lebih lama.",
      tips: [
        "Ubah satu bab jadi mind map satu halaman sebelum menghafal.",
        "Beri satu warna untuk satu tema, jangan lebih.",
        "Tonton video atau infografis setelah membaca, lalu tutup dan gambar ulang dari ingatan.",
        "Rapikan meja belajar; barang yang terlihat mudah mengalihkan fokusmu."
      ]
    },
    auditori: {
      name: "Auditori",
      color: "#e9a23b",
      tagline: "Kamu lebih mudah mengingat apa yang kamu dengar dan ucapkan.",
      desc: "Suara dan percakapan memperkuat ingatanmu. Kamu paham lebih cepat saat ada yang menjelaskan, dan makin kuat setelah kamu mengulang materi dengan kata-katamu sendiri.",
      tips: [
        "Rekam dirimu menjelaskan satu materi dalam dua menit, lalu dengarkan saat perjalanan.",
        "Baca ringkasan dengan suara keras, bukan dalam hati.",
        "Minta teman bertanya, lalu jawab tanpa membuka buku.",
        "Ubah hafalan jadi irama atau lagu pendek."
      ]
    },
    kinestetik: {
      name: "Kinestetik",
      color: "#d9603b",
      tagline: "Kamu belajar paling baik saat bergerak dan mencoba langsung.",
      desc: "Materi yang abstrak lebih mudah masuk setelah kamu praktikkan. Kamu butuh gerakan, percobaan, dan pengalaman langsung untuk mengubah informasi jadi pemahaman.",
      tips: [
        "Belajar 25 menit, lalu berdiri dan jalan lima menit.",
        "Kerjakan soal lebih dulu, buka teori saat menemukan hambatan.",
        "Pakai alat peraga atau simulasi untuk materi yang sulit.",
        "Jelaskan sambil menunjuk atau menulis di papan, jangan duduk diam."
      ]
    }
  };

  var state = {
    screen: "intro",
    index: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    name: "",
    email: "",
    result: null
  };
  var locked = false;
  var lastFocused = null;

  var $ = function (id) { return document.getElementById(id); };

  var screens = {
    intro: $("screenIntro"),
    quiz: $("screenQuiz"),
    form: $("screenForm"),
    result: $("screenResult")
  };

  function showScreen(name, opts) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle("is-active", key === name);
    });
    state.screen = name;
    var progress = opts && typeof opts.progress === "number" ? opts.progress : 0;
    var step = opts && opts.step ? opts.step : "Kuis gaya belajar";
    var count = opts && opts.count ? opts.count : "8 pertanyaan";
    $("stepLabel").textContent = step;
    $("countLabel").textContent = count;
    $("progressFill").style.width = progress + "%";
    var bar = $("progressBar");
    bar.setAttribute("aria-valuenow", String(progress));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function announce(text) {
    var node = $("quizAnnounce");
    node.textContent = "";
    window.setTimeout(function () { node.textContent = text; }, 60);
  }

  function renderQuestion() {
    locked = false;
    var q = QUESTIONS[state.index];
    var n = state.index + 1;
    $("questionKicker").textContent = "Pertanyaan " + n + " dari " + QUESTIONS.length;
    $("questionTitle").textContent = q.text;

    var options = $("options");
    options.textContent = "";
    q.options.forEach(function (option, i) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.setAttribute("data-index", String(i));
      if (state.answers[state.index] === option.type) {
        button.classList.add("is-picked");
      }
      var letter = document.createElement("span");
      letter.className = "letter";
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = String.fromCharCode(65 + i);
      var label = document.createElement("span");
      label.className = "label";
      label.textContent = option.label;
      button.appendChild(letter);
      button.appendChild(label);
      button.addEventListener("click", function () { pick(i); });
      options.appendChild(button);
    });

    $("backBtn").disabled = state.index === 0;
    var progress = Math.round((n / QUESTIONS.length) * 100);
    showScreen("quiz", {
      progress: progress,
      step: "Kuis gaya belajar",
      count: n + " / " + QUESTIONS.length
    });
    $("questionTitle").setAttribute("tabindex", "-1");
    $("questionTitle").focus({ preventScroll: true });
    announce("Pertanyaan " + n + " dari " + QUESTIONS.length + ". " + q.text);
  }

  function pick(optionIndex) {
    if (locked || state.screen !== "quiz") return;
    locked = true;
    state.answers[state.index] = QUESTIONS[state.index].options[optionIndex].type;

    var buttons = $("options").querySelectorAll(".option");
    Array.prototype.forEach.call(buttons, function (button, i) {
      button.classList.toggle("is-picked", i === optionIndex);
    });

    window.setTimeout(function () {
      if (state.index < QUESTIONS.length - 1) {
        state.index += 1;
        renderQuestion();
      } else {
        renderForm();
      }
    }, 260);
  }

  function goBack() {
    if (locked) return;
    if (state.index === 0) {
      state.index = 0;
      showIntro();
      return;
    }
    state.index -= 1;
    renderQuestion();
  }

  function showIntro() {
    showScreen("intro", { progress: 0, step: "Kuis gaya belajar", count: "8 pertanyaan" });
    $("startBtn").focus({ preventScroll: true });
  }

  function renderForm() {
    showScreen("form", { progress: 100, step: "Kuis gaya belajar", count: "8 / 8" });
    $("nameInput").value = state.name;
    $("emailInput").value = state.email;
    clearError("nameInput", "nameError");
    clearError("emailInput", "emailError");
    $("nameInput").focus({ preventScroll: true });
    announce("Delapan pertanyaan selesai. Isi nama dan email untuk melihat hasil.");
  }

  function clearError(inputId, errorId) {
    $(inputId).setAttribute("aria-invalid", "false");
    $(errorId).classList.remove("is-on");
  }

  function setError(inputId, errorId) {
    $(inputId).setAttribute("aria-invalid", "true");
    $(errorId).classList.add("is-on");
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function submitForm(event) {
    event.preventDefault();
    var name = $("nameInput").value.trim();
    var email = $("emailInput").value.trim();
    var ok = true;

    if (name.length < 2) {
      setError("nameInput", "nameError");
      ok = false;
    } else {
      clearError("nameInput", "nameError");
    }

    if (!validEmail(email)) {
      setError("emailInput", "emailError");
      ok = false;
    } else {
      clearError("emailInput", "emailError");
    }

    if (!ok) {
      var firstInvalid = document.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      announce("Ada isian yang perlu diperbaiki.");
      return;
    }

    state.name = name;
    state.email = email;
    renderResult();
  }

  function countScores() {
    var scores = { visual: 0, auditori: 0, kinestetik: 0 };
    state.answers.forEach(function (type) {
      if (type && Object.prototype.hasOwnProperty.call(scores, type)) scores[type] += 1;
    });
    return scores;
  }

  function toPercent(scores) {
    var total = state.answers.filter(Boolean).length || 1;
    var raw = TYPES.map(function (t) { return (scores[t] / total) * 100; });
    var result = raw.map(Math.floor);
    var remainder = 100 - result.reduce(function (a, b) { return a + b; }, 0);
    var order = raw
      .map(function (value, i) { return { i: i, frac: value - Math.floor(value) }; })
      .sort(function (a, b) { return b.frac - a.frac; });
    for (var k = 0; k < remainder; k += 1) result[order[k].i] += 1;
    return {
      visual: result[0],
      auditori: result[1],
      kinestetik: result[2]
    };
  }

  function decidePrimary(scores) {
    var max = Math.max(scores.visual, scores.auditori, scores.kinestetik);
    var tied = TYPES.filter(function (t) { return scores[t] === max; });
    var last = null;
    for (var i = state.answers.length - 1; i >= 0; i -= 1) {
      if (state.answers[i]) { last = state.answers[i]; break; }
    }
    return tied.indexOf(last) !== -1 ? last : tied[0];
  }

  function renderResult() {
    var scores = countScores();
    var percents = toPercent(scores);
    var primary = decidePrimary(scores);
    var remaining = TYPES.filter(function (t) { return t !== primary; }).sort(function (a, b) {
      return scores[b] - scores[a];
    });
    var secondary = remaining[0];
    var hasSecondary = scores[secondary] >= scores[primary] - 1;
    var style = STYLES[primary];
    var firstName = state.name.split(/\s+/)[0];

    $("resultHello").textContent = "Halo, " + firstName + ".";
    $("resultTitle").textContent = style.name;
    $("resultTitle").style.setProperty("--c", style.color);
    $("resultTag").textContent = hasSecondary
      ? "Gaya utamamu, dengan " + STYLES[secondary].name.toLowerCase() + " hampir sama kuat."
      : "Gaya utamamu";
    $("resultDesc").textContent = style.desc;

    var bars = $("resultBars");
    bars.textContent = "";
    TYPES.forEach(function (type) {
      var row = document.createElement("div");
      row.className = "bar-row";
      var label = document.createElement("span");
      label.textContent = STYLES[type].name;
      var track = document.createElement("span");
      track.className = "bar-track";
      var fill = document.createElement("span");
      fill.className = "bar-fill";
      fill.style.setProperty("--w", percents[type] + "%");
      fill.style.setProperty("--c", STYLES[type].color);
      track.appendChild(fill);
      var num = document.createElement("span");
      num.className = "num";
      num.textContent = percents[type] + "%";
      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(num);
      bars.appendChild(row);
    });

    var tips = $("tipList");
    tips.textContent = "";
    style.tips.forEach(function (tip) {
      var li = document.createElement("li");
      var tick = document.createElement("span");
      tick.className = "tick";
      tick.setAttribute("aria-hidden", "true");
      tick.textContent = "✓";
      var text = document.createElement("span");
      text.textContent = tip;
      li.appendChild(tick);
      li.appendChild(text);
      tips.appendChild(li);
    });

    var secondaryBlock = $("secondaryBlock");
    secondaryBlock.textContent = "";
    if (hasSecondary) {
      var heading = document.createElement("h2");
      heading.className = "result-section-title";
      heading.textContent = "Dua tips dari sisi " + STYLES[secondary].name.toLowerCase();
      secondaryBlock.appendChild(heading);
      var list = document.createElement("ul");
      list.className = "tip-list";
      STYLES[secondary].tips.slice(0, 2).forEach(function (tip) {
        var li = document.createElement("li");
        var tick = document.createElement("span");
        tick.className = "tick";
        tick.setAttribute("aria-hidden", "true");
        tick.textContent = "✓";
        var text = document.createElement("span");
        text.textContent = tip;
        li.appendChild(tick);
        li.appendChild(text);
        list.appendChild(li);
      });
      secondaryBlock.appendChild(list);
    }

    state.result = {
      primary: style.name,
      percent: percents[primary],
      secondary: hasSecondary ? STYLES[secondary].name : null
    };

    showScreen("result", { progress: 100, step: "Kuis gaya belajar", count: "Hasil" });
    $("resultTitle").setAttribute("tabindex", "-1");
    $("resultTitle").focus({ preventScroll: true });
    announce("Hasilmu: gaya " + style.name + ". " + style.tagline);
  }

  function restart() {
    state.index = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.result = null;
    renderQuestion();
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function shareResult() {
    if (!state.result) return;
    var text = "Gaya belajarku " + state.result.primary + " (" + state.result.percent + "%). Coba kuis BelajarPas: " + window.location.href;
    var button = $("shareBtn");
    var done = function (ok) {
      button.textContent = ok ? "Tersalin" : "Salin manual";
      announce(ok ? "Hasil disalin ke papan klip." : "Penyalinan tidak didukung browser ini.");
      window.setTimeout(function () { button.textContent = "Salin hasil"; }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () {
        done(fallbackCopy(text));
      });
    } else {
      done(fallbackCopy(text));
    }
  }

  $("startBtn").addEventListener("click", function () {
    state.index = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    renderQuestion();
  });
  $("backBtn").addEventListener("click", goBack);
  $("formBackBtn").addEventListener("click", function () {
    state.index = QUESTIONS.length - 1;
    renderQuestion();
  });
  $("leadForm").addEventListener("submit", submitForm);
  $("restartBtn").addEventListener("click", restart);
  $("shareBtn").addEventListener("click", shareResult);

  ["nameInput", "emailInput"].forEach(function (id) {
    $(id).addEventListener("input", function () {
      clearError(id, id === "nameInput" ? "nameError" : "emailError");
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    var tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (state.screen !== "quiz") return;
    if (event.key === "1" || event.key === "2" || event.key === "3") {
      event.preventDefault();
      pick(Number(event.key) - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goBack();
    }
  });

  showIntro();
})();
