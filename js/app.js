// 1. APIを使うための準備
const key = ""; // ここにAPIキーを入れる
const lat = "35.661283607290535"; // 久我山の緯度
const lon = "139.61330097458665"; // 久我山の経度
const icon = "https://openweathermap.org/img/wn/";

// units=metric をつけると、気温が摂氏（℃）になる
const url = "https://api.openweathermap.org/data/2.5/forecast?lat=" + lat + "&lon=" + lon + "&appid=" + key + "&lang=ja&units=metric";

// 2. 天気のデータをもらう
if (key === "") {
  $("#status").text("app.js に APIキーを いれてね！");
} else {
  $.ajax({
    url: url,
    dataType: "json",
    type: "GET"
  })
  .done(function (data) {
    console.log(data);
    $("#area").text(data.city.name);
    $("#status").text("");
    $("#view").empty();

    // 前のカードの日付を覚えておく
    let previousDay = "";
    let dayGrid;

    // 3. 3時間ごとのデータを順番に取り出す
    for (let i = 0; i < data.list.length; i++) {
      let item = data.list[i];
      // 予報地点の時刻に合わせる（timezoneは秒単位）
      let dt = new Date((item.dt + data.city.timezone) * 1000);
      let day = (dt.getUTCMonth() + 1) + "がつ " + dt.getUTCDate() + "にち";
      let time = dt.getUTCHours() + "じ";

      // 日付が変わったら、新しい日付の箱を作る
      if (day !== previousDay) {
        let section = $('<section class="day"></section>');
        section.append($('<h3 class="day-title"></h3>').text("📅 " + day));
        dayGrid = $('<div class="day-grid"></div>');
        section.append(dayGrid);
        $("#view").append(section);
        previousDay = day;
      }

      // 4. 天気によって、言葉・色・アドバイスを変える
      let weather = item.weather[0].main;
      let name = "そのほか";
      let color = "";
      let advice = "そらの ようすを みてね";
      if (weather === "Clear") {
        name = "はれ";
        color = "sunny";
        advice = "ぼうしを わすれずに！";
      } else if (weather === "Clouds") {
        name = "くもり";
        color = "cloudy";
        advice = "そらを みてみよう！";
      } else if (weather === "Rain" || weather === "Drizzle") {
        name = "あめ";
        color = "rainy";
        advice = "かさを もっていこう！";
      } else if (weather === "Snow") {
        name = "ゆき";
        advice = "あたたかく してね！";
      } else if (weather === "Thunderstorm") {
        name = "かみなり";
        color = "rainy";
        advice = "おうちの なかに いよう！";
      }

      // 5. 画面に表示するカードを作る
      let iconUrl = icon + item.weather[0].icon + "@2x.png";
      let temp = Math.round(item.main.temp);
      let html = '<div class="weather-card ' + color + '">';
      html += '<div class="bold">' + time + '</div>';
      html += '<img src="' + iconUrl + '" alt="' + name + '">';
      html += '<p class="weather-name">' + name + '</p>';
      html += '<p class="temperature">' + temp + '℃</p>';
      html += '<p class="advice">' + advice + '</p>';
      html += '</div>';
      dayGrid.append(html);
    }
  })
  .fail(function () {
    // データがもらえなかったとき
    $("#status").text("おてんきが わからなかったよ。APIキーや インターネットを かくにんしてね。");
  });
}
