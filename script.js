(function () {
  var names = ["Yaakov", "John", "Jen", "Jason", "Paul", "Frank", "Larry", "Paula", "Laura", "Jim"];

  for (var i = 0; i < names.length; i++) {
    // 1. Извлекаем первую букву
    // 2. Переводим в нижний регистр для надежности сравнения
    var firstLetter = names[i].charAt(0).toLowerCase();

    // 3. Проверяем букву
    if (firstLetter === 'j') {
      byeSpeaker.speak(names[i]);
    } else {
      helloSpeaker.speak(names[i]);
    }
  }
})();
