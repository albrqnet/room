
$("style").last().append(`

  

  #users .uzr.shrrarh {
    box-shadow: inset 0 0 0 rgb(0 0 0 / .08), 0 0 3px #000;
    margin-bottom: 3px !important;
    margin-top: 2px !important;
    border-radius: 0 10px 0 10px;
    border: 1px solid #fff;
    background-image: url(https://i.postimg.cc/jS03bm8d/17195168440751.jpg);
    background-size: 100%;
  }
  #users .uzr.shrrarh img.co {
    width: 0px !important;
    height: 0px !important;
    margin-right: 1px;
  }
  #users .uzr.shrrarh span.uhash {
    -webkit-text-fill-color: #fff0;
    width: 0px !important;
    height: 0px !important;
    margin-right: 1px;
  }
  #users .uzr.shrrarh img.u-ico {
    margin-left: 5px;
  }
  #users .uzr.shrrarh img.ustat {
    width: 55px !important;
    border-radius: 100px !important;
    height: 55px !important;
    min-height: 0% !important;
    z-index: 0 !important;
    margin-left: 1px !important;
    margin-top: 1.5px !important;
    transform: rotate(46deg);
    border: 0 solid #0000;
    box-shadow: 0 0 0 #000000, inset 0 0 0 #000000, 0 0 0 0 #000;
  }
  #users .uzr.shrrarh .fitimg.u-pic {
    border: 1.5px solid #fff;
    margin-left: -54px !important;
    height: 52px !important;
    z-index: 99999 !important;
    border-radius: 100px;
    background-image: url(https://i.postimg.cc/Z5sGhVdS/171165903391321.gif);
    background-size: 100%;
    box-shadow: inset 0 0 0 rgb(0 0 0 / .08), 0 0 3px #000;
    margin-bottom: 3px !important;
    margin-top: 2.9px !important;
  }
  #users .uzr.shrrarh .u-msg {
   -webkit-background-clip: text;
    font-size: 93% !important;
    -webkit-text-fill-color: #0000;
    background-image: url(https://i.postimg.cc/W3vXRkSQ/171571547944381.gif);
    padding: 0px !important;
    margin-bottom: 7px !important;
    margin-left: 2px;
    background-size: cover;
    margin-top: 7px !important;
  }
  #users .uzr.shrrarh .d-flex.fl {
    padding-right: 0px !important;
  }
  #users .uzr.shrrarh .u-topic {
    margin-left: 200px;
    -webkit-text-fill-color: #0000;
  }
  #users .uzr.shrrarh .itarr_Sshrrarh {
  width: 85px;
  height: 85px;
  margin-top: -19px;
  margin-left: -18px;
  cursor: pointer;
}

  `);

const specialUsers = [
  {
       name: "Sshrrarh",
    deco: "َQlop | شَراره",
    cls: "shrrarh",
    icon: "https://i.postimg.cc/j2kHjwQ7/175607860400631.gif"
  
  }
];

setInterval(() => {
  if (myid != null) {
    specialUsers.forEach(user => {
      const userElement = $(users).find(".uzr:contains('" + user.deco + "')");
      if (userElement && !userElement.hasClass(user.cls)) {
        $(users).find(".uzr:contains('" + user.deco + "')").addClass(user.cls);
        $(users).find(".uzr." + user.cls + " .fitimg.u-pic").append(
          `<img class="itarr_${user.name}" title="اطاري" src="${user.icon}">`
        );
      }
    });
  }
}, 6000);



