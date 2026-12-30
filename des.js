$(`<style>
  #color-picker-icon {
    position: fixed;
    top: 80%;
    right: 20px;
    transform: translateY(-50%);
    width: 60px;
    height: 60px;
    z-index: 10000;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.4s ease-in-out;
  }
  #color-picker-icon img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
    transition: transform 0.4s ease-in-out;
  }
  #color-picker-icon:hover img {
    transform: scale(1.1);
  }
  #color-picker-panel {
    position: fixed;
    top: 50%;
    right: 50%;
    transform: translate(50%, -50%);
    background: linear-gradient(135deg, #ffffff, #f3f4f6);
    border-radius: 16px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    padding: 20px;
    display: none;
    z-index: 9999;
    width: 300px;
    font-family: 'Arial', sans-serif;
    color: #ccc;
    animation: panelFadeIn 0.5s ease-in-out;
  }
  #color-picker-panel h4 {
    margin: 0 0 10px 0;
    font-size: 16px;
    font-weight: bold;
    text-align: center;
    color: #aaa;
  }
  #color-picker-panel input[type="color"] {
    width: 100%;
    height: 40px;
    border: none;
    cursor: pointer;
    margin-bottom: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    background-color: #333;
    color: #fff;
  }
  #color-picker-panel button {
    width: 100%;
    padding: 12px;
    background: linear-gradient(135deg, #6a11cb, #2575fc);
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease-in-out;
  }
  #color-picker-panel button:hover {
    background: linear-gradient(135deg, #2575fc, #6a11cb);
    transform: scale(1.05);
  }
  #color-picker-panel button:active {
    transform: scale(0.95);
  }
  #color-picker-panel .custom-color {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin-bottom: 20px;
  }
  #color-picker-panel .custom-color div {
    width: 40px;
    height: 40px;
    border-radius: 4px;
    cursor: pointer;
    border: 2px solid #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  }
  #color-picker-panel .custom-color div:hover {
    border-color: #aaa;
  }
  #designer-rights {
    margin-top: 20px;
    font-size: 14px;
    text-align: center;
    color: #777;
  }
  #designer-rights a {
    color: #2575fc;
    text-decoration: none;
    font-weight: bold;
  }
  #designer-rights a:hover {
    text-decoration: underline;
  }
  @keyframes panelFadeIn {
    from {
      opacity: 0;
      transform: translate(50%, -55%);
    }
    to {
      opacity: 1;
      transform: translate(50%, -50%);
    }
  }
</style>`).appendTo("head");

$(`<div id="color-picker-icon">
  <img src="https://i.postimg.cc/LX5h8yyY/173536664225611.gif" alt="Color Picker Icon">
</div>`).appendTo("body");

$(`<div id="color-picker-panel">
  <h4>اختر لون الخلفية</h4>
  <div class="custom-color">
    <div style="background-color: #a41e54;" data-color="#a41e54"></div>
    <div style="background-color: #982072;" data-color="#982072"></div>
    <div style="background-color: #98278f;" data-color="#98278f"></div>
    <div style="background-color: #62007a;" data-color="#62007a"></div>
    <div style="background-color: #3c007a;" data-color="#3c007a"></div>
    <div style="background-color: #0d1c4d;" data-color="#0d1c4d"></div>
    <div style="background-color: #6f6f6f;" data-color="#6f6f6f"></div>
    <div style="background-color: #212121;" data-color="#212121"></div>
  </div>

  <h4>اختر لون العناصر</h4>
  <div class="custom-color">
    <div style="background-color: #821d46;" data-color="#821d46"></div>
    <div style="background-color: #7b215e;" data-color="#7b215e"></div>
    <div style="background-color: #70276a;" data-color="#70276a"></div>
    <div style="background-color: #4f0462;" data-color="#4f0462"></div>
    <div style="background-color: #320561;" data-color="#320561"></div>
    <div style="background-color: #081337;" data-color="#081337"></div>
    <div style="background-color: #5c5c5c;" data-color="#5c5c5c"></div>
    <div style="background-color: #111111;" data-color="#111111"></div>
  </div>

  <input type="color" id="bg-color-picker" value="#333333">
  <input type="color" id="btn-primary-color-picker" value="#000000">
  <button id="apply-colors">تطبيق الألوان</button>

  <div id="designer-rights">
    <span>: <a href="#">شات قلوب</a></span><br>
    <span>خاص لـ <a href="https://chatjawaly.com/" target="_blank">شات قلوب</a></span>
  </div>
</div>`).appendTo("body");

$("#color-picker-icon").on("click", function () {
  alert("خاص لـ شات قلوب: https://chatjawaly.com/");
  $("#color-picker-panel").fadeToggle();
});

let shouldApplyColors = false;

$("#apply-colors").on("click", function () {
  shouldApplyColors = true;
  const bgColor = $("#bg-color-picker").val();
  const primaryColor = $("#btn-primary-color-picker").val();

  if (shouldApplyColors) {
    $(".bg").css("background-color", bgColor);
    $(".label-primary, .btn-primary, .bg-primary").each(function () {
      const originalStyles = $(this).data("original-styles") || $(this).attr("style") || "";
      $(this).data("original-styles", originalStyles);
      $(this).attr("style", originalStyles + "; background-color: " + primaryColor + " !important; color: #fff !important;");
    });
    $("#color-picker-panel").fadeOut();
  }
});

const observerColors = new MutationObserver(() => {
  if (shouldApplyColors) {
    const primaryColor = $("#btn-primary-color-picker").val();
    $(".label-primary, .btn-primary, .bg-primary").each(function () {
      const originalStyles = $(this).data("original-styles") || $(this).attr("style") || "";
      $(this).data("original-styles", originalStyles);
      $(this).attr("style", originalStyles + "; background-color: " + primaryColor + " !important; color: #fff !important;");
    });
  }
});

observerColors.observe(document.body, {
  childList: true,
  subtree: true
});

const observerVisibility = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $("#color-picker-icon").fadeOut();
    }
  });
}, {
  threshold: 0.1
});

if ($("#d2").length) {
  observerVisibility.observe(document.querySelector("#d2"));
} else {
  console.error("العنصر #d2 غير موجود في الصفحة.");
}

$("#color-picker-panel .custom-color div").on("click", function () {
  const selectedColor = $(this).data("color");
  if ($(this).parent().prev("h4").text().includes("لون الخلفية")) {
    $("#bg-color-picker").val(selectedColor);
    $(".bg").css("background-color", selectedColor);
  } else {
    $("#btn-primary-color-picker").val(selectedColor);
    $(".label-primary, .btn-primary, .bg-primary").css({
      "background-color": selectedColor
    });
  }
});



$("style").last().append(`
  #welcome-message {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 9999;
    width: 350px;
    padding: 20px;
    border-radius: 15px;
    text-align: center;
    font-size: 20px;
    line-height: 1.5;
    color: #fff;
    background: rgb(0 0 0 / .8);
    box-shadow: 0 0 20px rgb(216 68 72 / .8);
    font-family: 'Tajawal', sans-serif;
    animation: welcomeFadeIn 1s forwards;
    opacity: 0;
    background-image: url(https://i.postimg.cc/DyLQhZ4v/173809479894781.png);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }
  @keyframes welcomeFadeIn {
    0% {
      opacity: 0;
      transform: translate(-50%, -60%);
    }
    100% {
      opacity: 1;
      transform: translate(-50%, -50%);
    }
  }
  @keyframes welcomeFadeOut {
    0% {
      opacity: 1;
      transform: translate(-50%, -50%);
    }
    100% {
      opacity: 0;
      transform: translate(-50%, -60%);
    }
  }
  #welcome-message .close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 30px;
    height: 30px;
    background: rgb(216 68 72 / .8);
    color: #000;
    font-size: 16px;
    font-weight: 700;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    transition: background 0.3s ease, color 0.3s ease;
  }
  #welcome-message .close-btn:hover {
    background: #d84448;
  }
  .golden-drop {
    position: fixed;
    top: -10px;
    width: 8px;
    height: 8px;
    background: #d84448;
    border-radius: 50%;
    opacity: .8;
    z-index: 9999;
    animation: golden-fall linear infinite;
  }
  @keyframes golden-fall {
    0% {
      transform: translateY(0);
      opacity: 1;
    }
    100% {
      transform: translateY(100vh);
      opacity: 0;
    }
  }
`);

let welcomeShown = false;

$(document).ready(function () {
  const preloadImage = new Image();
  preloadImage.src = "https://i.postimg.cc/TP7g05Fm/173628778204351.jpg";

  preloadImage.onload = function () {
    const chatContainer = document.querySelector("#d2");
    if (chatContainer && !welcomeShown) {
      const welcomeObserver = new MutationObserver(() => {
        if (!welcomeShown && $("#d2").length) {
          welcomeShown = true;
          $("body").append(`
            <div id="welcome-message">
              <button class="close-btn">×</button>
              مرحبًا بكم زوارنا واعضائنا الكرام في موقعنا!<br>
              نتمنى لكم وقت ممتع وتجربة مفيدة في شات قلوب
            </div>
          `);
          launchGoldenRain();

          const closeBtn = $("#welcome-message .close-btn");
          closeBtn.on("click", function () {
            closeMessage();
          });

          setTimeout(closeMessage, 8000);
          welcomeObserver.disconnect();
        }
      });

      welcomeObserver.observe(chatContainer, {
        childList: true,
        subtree: true
      });
    }
  };
});

function launchGoldenRain() {
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const drop = $(`<div class="golden-drop"></div>`);
      $("body").append(drop);
      const leftPos = Math.random() * 100;
      drop.css({
        left: leftPos + "vw",
        animationDuration: Math.random() * 2 + 3 + "s"
      });
      setTimeout(() => drop.remove(), 5000);
    }, i * 100);
  }
}

function closeMessage() {
  $("#welcome-message").css({
    animation: "welcomeFadeOut 0.5s forwards"
  });
  $(".golden-drop").fadeOut(500);
  setTimeout(() => {
    $("#welcome-message").remove();
    $(".golden-drop").remove();
  }, 500);
}
