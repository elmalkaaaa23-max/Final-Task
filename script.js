
function sayWelcome() {
  let msg = "أهلاً بكِ يا هاجر في صفحة البحث عن المنصات السحابية.";
  alert(msg);
  document.getElementById("welcomeMsg").innerText = msg;
}

function changeBg() {
  let body = document.body;
  if (body.className === "alt-bg") {
    body.className = "";
  } else {
    body.className = "alt-bg";
  }
}


function showAnswer1() {
  let box = document.getElementById("ans1");
  if (box.innerText === "") {
    box.innerText = "لأنه يسمح لأكثر من شخص بالعمل على نفس الملف في نفس الوقت ومتابعة التعديلات فوراً بدون إرسال نسخ متعددة.";
  } else {
    box.innerText = "";
  }
}

function showAnswer2() {
  let box = document.getElementById("ans2");
  if (box.innerText === "") {
    box.innerText = "Viewer للقراءة فقط، Commenter للقراءة وإضافة التعليقات، وEditor للتعديل الكامل على المحتوى.";
  } else {
    box.innerText = "";
  }
}

function showAnswer3() {
  let box = document.getElementById("ans3");
  if (box.innerText === "") {
    box.innerText = "من خلال التشفير، والنسخ الاحتياطي وسجل الإصدارات، وتفعيل التحقق بخطوتين (2FA).";
  } else {
    box.innerText = "";
  }
}

function showAnswer4() {
  let box = document.getElementById("ans4");
  if (box.innerText === "") {
    box.innerText = "عند التعامل مع بيانات حساسة جداً أو الرغبة في الاحتفاظ بنسخة محلية بجانب العمل اليومي على السحابة.";
  } else {
    box.innerText = "";
  }
}