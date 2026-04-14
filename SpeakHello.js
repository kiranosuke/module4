(function (window) {
  var helloSpeaker = {}; // Создаем объект
  var speakWord = "Hello";

  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // Экспортируем объект в глобальную область (window)
  window.helloSpeaker = helloSpeaker;

})(window);
