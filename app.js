const itemPlaceMap = {
  // ペットボトル飲料
  "お茶": "petdrink",
  "緑茶": "petdrink",
  "水": "petdrink",
  "ミネラルウォーター": "petdrink",
  "スポーツドリンク": "petdrink",
  "コーラ": "petdrink",
  "ジュース": "petdrink",
  "コーヒー": "petdrink",

  // 紙パック飲料
  "牛乳": "drink-pack",
  "カフェオレ": "drink-pack",
  "野菜ジュース": "drink-pack",
  "紙パックジュース": "drink-pack",

  // パン
  "パン": "bread",
  "食パン": "bread",
  "メロンパン": "bread",
  "クロワッサン": "bread",
  "あんパン": "bread",
  "クリームパン": "bread",

  // サンドイッチ
  "サンドイッチ": "bread",
  "たまごサンド": "bread",
  "ハムサンド": "bread",
  "ミックスサンド": "bread",

  // おにぎり
  "おにぎり": "rice",
  "鮭おにぎり": "rice",
  "ツナマヨおにぎり": "rice",

  // 弁当
  "お弁当": "bento",
  "唐揚げ弁当": "bento",
  "のり弁": "bento",
  "幕の内弁当": "bento",

  // スイーツ
  "プリン": "sweets",
  "シュークリーム": "sweets",
  "ロールケーキ": "sweets",
  "アイス": "sweets",

  // お菓子
  "ポテトチップス": "rack2",
  "チョコレート": "rack2",
  "クッキー": "rack2",
  "ガム": "rack2",
  "キャンディ": "rack2",

    // 文房具
  "シャーペン": "stationery",
  "ボールペン": "stationery",
  "消しゴム": "stationery",
  "ノート": "stationery",
  "ルーズリーフ": "stationery",
  "付箋": "stationery",

  // 雑貨
  "白衣": "goods",
  "マスク": "goods",
  "傘": "goods",
  "電池": "goods",
  "ティッシュ": "goods",
  "モバイルバッテリー": "goods",

  // 本コーナー
  "教科書": "books",
  "参考書": "books",
  "英語の本": "books",
  "小説": "books",

  // 同志社コーナー
  "同志社グッズ": "doshisha",
  "同志社ノート": "doshisha",
  "同志社クリアファイル": "doshisha",
  "同志社ボールペン": "doshisha"
};

document.getElementById("search-button").addEventListener("click", function(event) {
  event.preventDefault();

  const itemName = document.getElementById("item-input").value.trim();

  document.getElementById("item-place").textContent = "";

  const places = [
  "petdrink",
  "drink-pack",
  "bread",
  "rice",
  "bento",
  "sweets",
  "rack2",
  "stationery",
  "goods",
  "books",
  "doshisha"
];

  // 色を元に戻す
  places.forEach(function(placeId) {
    const place = document.getElementById(placeId);
    if (place) {
      place.style.backgroundColor = "";
    }
  });

  const placeId = itemPlaceMap[itemName];

  if (placeId) {
  const targetPlace = document.getElementById(placeId);

  if (targetPlace) {
    document.getElementById("item-place").textContent =
      targetPlace.textContent;

    targetPlace.style.backgroundColor = "yellow";
  } else {
    document.getElementById("item-place").textContent =
      placeId + " が見つかりません";
  }
} else {
  document.getElementById("item-place").textContent =
    "見つかりません";
}
});