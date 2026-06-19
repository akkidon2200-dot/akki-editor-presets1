function getCourseId(){
  return new URLSearchParams(window.location.search).get("id") || COURSES[0].id;
}

function paidKey(course){
  return `akkiEditorPresetPaid_${course.id}`;
}

function makeUpiLink(course){
  const pa = encodeURIComponent(SITE_CONFIG.upiId || "akeefshaikh@fam");
  const pn = encodeURIComponent(SITE_CONFIG.payeeName || "Akki Editor Presets");
  return `upi://pay?pa=${pa}&pn=${pn}&am=${course.price}&cu=INR`;
}

function qrPath(course){
  return `assets/upi-qr-${course.price}.png`;
}

function openCourse(){
  const course = COURSES.find(c => c.id === getCourseId());
  const notFound = document.getElementById("courseNotFound");
  const content = document.getElementById("courseContent");

  if(!course){
    notFound.hidden = false;
    content.hidden = true;
    return;
  }

  document.title = course.title + " - Akki Editor";

  const video = document.getElementById("courseVideo");
  const image = document.getElementById("courseImage");

  if(course.mediaType === "video"){
    video.src = course.media;
    video.poster = course.poster || "";
    video.hidden = false;
    image.hidden = true;
  } else {
    image.src = course.media;
    image.hidden = false;
    video.hidden = true;
  }

  document.getElementById("courseTitle").textContent = course.title;
  document.getElementById("coursePrice").textContent = `₹${course.price} / Preset`;
  document.getElementById("courseDesc").textContent = course.description;
  document.getElementById("courseSoftware").textContent = course.software;

  const paymentBtn = document.getElementById("paymentBtn");
  const paymentBox = document.getElementById("paymentBox");
  const qrImg = document.getElementById("qrImg");
  const upiIdText = document.getElementById("upiIdText");
  const amountText = document.getElementById("amountText");
  const copyUpiBtn = document.getElementById("copyUpiBtn");
  const openUpiBtn = document.getElementById("openUpiBtn");

  const paymentCheck = document.getElementById("paymentCheck");
  const unlockBtn = document.getElementById("unlockBtn");
  const unlockBox = document.getElementById("unlockBox");
  const downloadBtn = document.getElementById("downloadBtn");
  const passwordLine = document.getElementById("passwordLine");
  const passwordText = document.getElementById("passwordText");

  const upiLink = makeUpiLink(course);

  qrImg.src = qrPath(course);
  qrImg.onerror = () => {
    qrImg.src = `assets/upi-qr-${course.price}.svg`;
  };
  upiIdText.textContent = SITE_CONFIG.upiId || "akeefshaikh@fam";
  amountText.textContent = `₹${course.price}`;
  openUpiBtn.href = upiLink;

  downloadBtn.href = course.download || course.media;
  downloadBtn.target = "_blank";
  if(course.password && passwordText){
    passwordText.textContent = course.password;
  }

  function showDownload(){
    unlockBox.hidden = false;
    paymentCheck.hidden = true;
    paymentBox.hidden = true;
    if(course.password && passwordLine && passwordText){
      passwordLine.hidden = false;
      passwordText.textContent = course.password;
    } else if(passwordLine){
      passwordLine.hidden = true;
    }
  }

  paymentBtn.addEventListener("click", () => {
    paymentBox.hidden = false;
    paymentCheck.hidden = false;
    paymentBox.scrollIntoView({behavior:"smooth", block:"center"});
  });

  copyUpiBtn.addEventListener("click", async () => {
    try{
      await navigator.clipboard.writeText(SITE_CONFIG.upiId || "akeefshaikh@fam");
      copyUpiBtn.textContent = "UPI ID Copied ✅";
    }catch(e){
      copyUpiBtn.textContent = "UPI ID: " + (SITE_CONFIG.upiId || "akeefshaikh@fam");
    }
  });

  unlockBtn.addEventListener("click", () => {
    localStorage.setItem(paidKey(course), "yes");
    showDownload();
  });

  if(localStorage.getItem(paidKey(course)) === "yes"){
    showDownload();
  }
}

openCourse();
