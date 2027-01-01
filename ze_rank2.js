/* CsDarkZone - Top 15 / Rank Stats window for ze_top15.amxx
   Light version, also for the old Internet Explorer engine of the game window.
   Keep ze_art.png in the same folder as this file. */
(function () {
var s = document.getElementsByTagName('script'), me = s[s.length - 1].src || '', DIR = me.replace(/[^\/]*$/, '');
var FLAGS = "adaeafagaialamaoaqarasatauawaxazbabbbdbebfbgbhbibjblbmbnbobqbrbsbtbvbwbybzcacccdcfcgchcickclcmcncocpcrcucvcwcxcyczdedgdjdkdmdodzeceeegeheresetfifjfkfmfofrgagbgdgegfggghgiglgmgngpgqgrgsgtgugwgyhkhmhnhrhthuicidieiliminioiqirisitjejmjojpkekgkhkikmknkpkrkwkykzlalblclilklrlsltlulvlymamcmdmemfmgmhmkmlmmmnmompmqmrmsmtmumvmwmxmymznancnenfngninlnonpnrnunzompapcpepfpgphpkplpmpnprpsptpwpyqarerorsrurwsasbscsdsesgshsisjskslsmsnsosrssstsvsxsysztctdtftgthtjtktltmtntotrtttvtwtzuaugumusuyuzvavcvevgvivnvuwfwsxkyeytzazmzw", NAMES = "Andorra|United Arab Emirates|Afghanistan|Antigua & Barbuda|Anguilla|Albania|Armenia|Angola|Antarctica|Argentina|American Samoa|Austria|Australia|Aruba|Åland Islands|Azerbaijan|Bosnia & Herzegovina|Barbados|Bangladesh|Belgium|Burkina Faso|Bulgaria|Bahrain|Burundi|Benin|St. Barthélemy|Bermuda|Brunei|Bolivia|Caribbean Netherlands|Brazil|Bahamas|Bhutan|Bouvet Island|Botswana|Belarus|Belize|Canada|Cocos (Keeling) Islands|Congo - Kinshasa|Central African Republic|Congo - Brazzaville|Switzerland|Côte d’Ivoire|Cook Islands|Chile|Cameroon|China|Colombia|Clipperton Island|Costa Rica|Cuba|Cape Verde|Curaçao|Christmas Island|Cyprus|Czechia|Germany|Diego Garcia|Djibouti|Denmark|Dominica|Dominican Republic|Algeria|Ecuador|Estonia|Egypt|Western Sahara|Eritrea|Spain|Ethiopia|Finland|Fiji|Falkland Islands|Micronesia|Faroe Islands|France|Gabon|United Kingdom|Grenada|Georgia|French Guiana|Guernsey|Ghana|Gibraltar|Greenland|Gambia|Guinea|Guadeloupe|Equatorial Guinea|Greece|South Georgia & South Sandwich Islands|Guatemala|Guam|Guinea-Bissau|Guyana|Hong Kong SAR China|Heard & McDonald Islands|Honduras|Croatia|Haiti|Hungary|Canary Islands|Indonesia|Ireland|Israel|Isle of Man|India|British Indian Ocean Territory|Iraq|Iran|Iceland|Italy|Jersey|Jamaica|Jordan|Japan|Kenya|Kyrgyzstan|Cambodia|Kiribati|Comoros|St. Kitts & Nevis|North Korea|South Korea|Kuwait|Cayman Islands|Kazakhstan|Laos|Lebanon|St. Lucia|Liechtenstein|Sri Lanka|Liberia|Lesotho|Lithuania|Luxembourg|Latvia|Libya|Morocco|Monaco|Moldova|Montenegro|St. Martin|Madagascar|Marshall Islands|North Macedonia|Mali|Myanmar (Burma)|Mongolia|Macao SAR China|Northern Mariana Islands|Martinique|Mauritania|Montserrat|Malta|Mauritius|Maldives|Malawi|Mexico|Malaysia|Mozambique|Namibia|New Caledonia|Niger|Norfolk Island|Nigeria|Nicaragua|Netherlands|Norway|Nepal|Nauru|Niue|New Zealand|Oman|Panama|PC|Peru|French Polynesia|Papua New Guinea|Philippines|Pakistan|Poland|St. Pierre & Miquelon|Pitcairn Islands|Puerto Rico|Palestinian Territories|Portugal|Palau|Paraguay|Qatar|Réunion|Romania|Serbia|Russia|Rwanda|Saudi Arabia|Solomon Islands|Seychelles|Sudan|Sweden|Singapore|St. Helena|Slovenia|Svalbard & Jan Mayen|Slovakia|Sierra Leone|San Marino|Senegal|Somalia|Suriname|South Sudan|São Tomé & Príncipe|El Salvador|Sint Maarten|Syria|Eswatini|Turks & Caicos Islands|Chad|French Southern Territories|Togo|Thailand|Tajikistan|Tokelau|Timor-Leste|Turkmenistan|Tunisia|Tonga|Türkiye|Trinidad & Tobago|Tuvalu|Taiwan|Tanzania|Ukraine|Uganda|U.S. Outlying Islands|United States|Uruguay|Uzbekistan|Vatican City|St. Vincent & Grenadines|Venezuela|British Virgin Islands|U.S. Virgin Islands|Vietnam|Vanuatu|Wallis & Futuna|Samoa|Kosovo|Yemen|Mayotte|South Africa|Zambia|Zimbabwe".split('|'), GUNS = "AK47,M4A1,AWP,Scout,G3SG1,SG550,SG552,AUG,Famas,Galil,M249,MP5,TMP,MAC-10,UMP45,P90,M3,XM1014,USP,Glock,Deagle,P228,Five-Seven,Elites,Knife,HE Grenade".split(','), BADGES = "11,12,13,14,15,16,21,22,23,24,31,32,33,34,41,42,51,52".split(','), Y = [120,396,486,600];
var DM = !!window.M;      // server without Zombie Escape

/* ---- pictures, all cut from ze_art.png ---- */
function pic(x, y, w, h, c) { return '<i class="sp ' + (c || '') + '" style="width:' + w + 'px;height:' + h + 'px;background-position:-' + x + 'px -' + y + 'px"></i>'; }
function idx(a, v) { for (var i = 0; i < a.length; i++) if (a[i] == v) return i; return -1; }
function gun(n) { var i = idx(GUNS, n); return i < 0 ? '' : pic(i % 5 * 130, Y[0] + Math.floor(i / 5) * 46, 130, 46); }
function badge(c, big) { var i = Math.max(0, idx(BADGES, c)); return big ? pic(i % 6 * 100, Y[2] + Math.floor(i / 6) * 38, 100, 38) : pic(i % 8 * 80, Y[1] + Math.floor(i / 8) * 30, 80, 30); }
function cc(c) { c = String(c).toLowerCase(); for (var i = 0; i < FLAGS.length; i += 2) if (FLAGS.substr(i, 2) == c) return i / 2; return -1; }
function flag(c) { var i = cc(c); return i < 0 ? '<i class=nofl></i>' : pic(i % 32 * 21, Math.floor(i / 32) * 15, 21, 15, 'fl'); }
function country(c) { var i = cc(c); return i < 0 ? 'Unknown' : NAMES[i]; }

/* ---- small things ---- */
function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function xp(p) { var t = p < 900 ? 0 : p < 3000 ? 1 : p < 8000 ? 2 : p < 12500 ? 3 : 4; return '<span class="xp x' + t + '" style="background-position:-' + t * 82 + 'px -' + Y[3] + 'px">' + num(p) + '</span>'; }
function bar(p, c) { return '<div class="bar ' + c + '"><div style="width:' + p + '%"></div></div>'; }
/* skill from K/D and headshots */
function skill(k, d, hs) {
  var s = Math.min(255, Math.round(60 * k / Math.max(1, d) + +hs)), l = [[210, 'G'], [195, 'P+'], [180, 'P'], [165, 'P-'], [150, 'H+'], [140, 'H'], [130, 'H-'], [115, 'M+'], [100, 'M'], [85, 'M-'], [75, 'L+'], [60, 'L'], [0, 'L-']], i = 0;
  while (s < l[i][0]) i++;
  return '<span class="sk s' + l[i][1].charAt(0) + '"><b>' + l[i][1] + '</b><span>' + s + '</span></span>';
}
var ICO = { Infections: '\u2623#3fd15a', MVP: '\u2605#ffd23c', Escapes: '\u2691#58b7ff', 'Rounds Won': '\u2691#58b7ff', Rounds: '\u25c9#c98bff', Level: '\u265b#ffae42',
  Kills: '\u2716#ff7a7a', Deaths: '\u2620#eeeeee', Assists: '\u271a#f3c9b0', Headshots: '\u25ce#ff4040', 'K/D Ratio': '\u25d0#cccccc', Shots: '\u2022#e8c44a', Hits: '\u2295#7f8cff',
  Damage: '\u2739#ff5a3c', Accuracy: '\u25c9#ff5a6a', 'First Login': '\u25b6#4cc3ff', 'Last Login': '\u25a0#6fd6a8', 'Played Time': '\u25f7#ff8a8a' };
function row(n, v) { var i = ICO[n]; return '<div class=row><em style="color:' + i.substr(1) + '">' + i.charAt(0) + '</em>' + n + ': <b>' + v + '</b></div>'; }

/* ---- pages ---- */
function top15(d) {
  var me = +d.shift(), h = '<table class=top cellspacing=0><tr><th>#</th><th>XP</th><th></th><th>Name</th><th>Kills</th><th>' + (DM ? 'Deaths' : 'Infections') + '</th><th>HS %</th><th>' + pic(410, Y[3] + 3, 44, 16) + '</th><th>Skill</th><th>Rank</th></tr>', i, r;
  for (i = 0; i < d.length; i++) {
    r = d[i].split('|');   // country|name|points|kills|deaths|infections|hs|knife|badge|online
    if (r.length < 10) continue;
    h += '<tr class=' + (i == me ? 'me' : i % 2 ? 'r1' : 'r0') + '><td>' + (i < 3 ? '<span class="cup k' + i + '">' + (i + 1) + '</span>' : i + 1) + '</td><td>' + xp(r[2]) + '</td><td class=fc>' + flag(r[0]) +
      '<u class=' + (+r[9] ? 'on' : 'off') + '></u></td><td class=nm>' + r[1] + '</td><td>' + num(r[3]) + '</td><td>' + num(DM ? r[4] : r[5]) + '</td><td class=hs>' + r[6] + '%' + bar(r[6], 'b1') + '</td><td class=g>' + num(r[7]) +
      '</td><td>' + skill(r[3], r[4], r[6]) + '</td><td>' + badge(r[8]) + '</td></tr>';
  }
  return h + '</table>';
}
function card(d) {
  var v = d[0].split('|'), h, i, x, hs = +v[16] ? v[19] * 100 / v[16] : 0;
  // 0 name 1 cc 2 place 3 of 4 level 5 badge 6 rank 7 pct 8 points 9 left 10 next badge 11 next rank 12 mvp 13 esc 14 rounds 15 inf
  // 16 kills 17 deaths 18 assists 19 hs 20 shots 21 hits 22 damage 23 first 24 last 25 played
  h = '<table class=cols cellspacing=0><tr><td style="width:34%"><div class="box red"><table cellspacing=0><tr><td class=ava>' + badge(v[5], 1) + '</td><td class=who>' + flag(v[1]) + ' <small>' + country(v[1]) + '</small><div class=name><u class=on></u>' + v[0] + '</div><div class=g>Rank ' + num(v[2]) + ' From ' + num(v[3]) + '</div>' + skill(v[16], v[17], hs) + '</td></tr></table></div>' +
    '<div class=box><table class=prog cellspacing=0><tr><td>' + badge(v[5]) + '<br><small>Rank</small></td><td class=mid>' + v[6] + bar(v[7], 'b2') + xp(v[8]) + (+v[9] ? ' +' + num(v[9]) : '') + '</td><td>' + (+v[9] ? badge(v[10]) + '<br><small>Next</small>' : '<small>Highest<br>rank</small>') + '</td></tr></table></div>' +
    '<div class="box big">' + (DM ? '' : row('Infections', num(v[15]))) + row('MVP', num(v[12])) + row(DM ? 'Rounds Won' : 'Escapes', num(v[13])) + row('Rounds', num(v[14])) + (+v[4] ? row('Level', v[4]) : '') + '</div></td>' +
    '<td style="width:38%"><div class="box red head">Statistics</div><div class=box>' + row('Kills', num(v[16])) + row('Deaths', num(v[17])) + row('Assists', num(v[18])) + row('Headshots', num(v[19]) + ' (' + hs.toFixed(1) + '%)') + row('K/D Ratio', (v[16] / Math.max(1, v[17])).toFixed(1)) + '</div>' +
    '<div class=box>' + row('Shots', num(v[20])) + row('Hits', num(v[21])) + row('Damage', num(v[22])) + row('Accuracy', (+v[20] ? v[21] * 100 / v[20] : 0).toFixed(2) + '%') + '</div>' +
    '<div class=box>' + row('First Login', v[23]) + row('Last Login', v[24]) + row('Played Time', v[25]) + '</div></td><td style="width:28%;padding-right:0"><div class="box red head">Top Weapons</div>';
  for (i = 1; i < d.length; i++) { x = d[i].split('|'); if (x[1]) h += '<div class="box wpn">' + gun(x[0]) + '<div>' + x[0] + '</div><div class=g>' + num(x[1]) + ' Kills</div></div>'; }
  if (d.length < 2 || !d[1]) h += '<div class=box>No kills yet</div>';
  return h + '</td></tr></table>';
}

var CSS = "html{background:#1a0a10}body{margin:0;padding:6px;background:transparent}body,td,th{font:bold 14px Segoe UI,Tahoma,sans-serif;color:#c9a9a6}table{width:100%;border-collapse:collapse}td{padding:0}i,em{font-style:normal}small{font-size:12px;font-weight:normal}" +
"#bg{position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1}.sp{display:inline-block;background:url(" + DIR + "ze_art.png) no-repeat;vertical-align:middle}.nofl{display:inline-block;width:21px;height:15px}.fl{vertical-align:-2px}.g{color:#6fb36b!important}" +
"u{display:inline-block;width:8px;height:8px;border-radius:4px;margin-left:7px;vertical-align:1px}.on{background:#7be02c}.off{background:#e03636}" +
".top td,.top th{text-align:center;height:32px;padding:0 4px;color:#b98f8d}.top th{color:#6fb36b;background:#3a2128}.r0 td{background:#1f0c13}.r1 td{background:#150a0e}.me td{background:#4a5b35}.top .fc{width:44px;white-space:nowrap}.top .nm{text-align:left;color:#fff;padding-left:10px}.top .hs{font-size:11px;line-height:13px}" +
".xp{display:inline-block;width:80px;height:22px;line-height:22px;text-align:center;background:url(" + DIR + "ze_art.png) no-repeat;font-weight:bold;text-indent:4px}.x0{color:#c4d2e0}.x1{color:#8fc2ee}.x2{color:#929fff}.x3{color:#ee6bfb}.x4{color:#ffe11a}" +
".bar{width:62px;height:6px;margin:0 auto;background:#ddd;font-size:0;line-height:0;text-align:left}.bar div{height:100%;background:#58a854}.b2{width:100%;height:10px;margin:4px 0 6px;background:#1a1d24}.b2 div{background:#ff5a5f}" +
".cup{display:inline-block;width:22px;height:22px;line-height:22px;border-radius:4px 4px 11px 11px;color:#2a1a00}.k0{background:#f0b92c}.k1{background:#c3ccd4}.k2{background:#d08a4a}" +
".sk{display:inline-block;width:58px;height:19px;line-height:19px;border-radius:4px;background:#fbeeee;color:#222;font-size:12px;text-align:center;overflow:hidden}.sk b{float:left;width:27px;color:#fff}.sk span{font-weight:normal}.sL b{background:#e0c060;color:#111}.sM b{background:#4f9fe0}.sH b{background:#ef8d1c;color:#111}.sP b{background:#f0393f}.sG b{background:#111}" +
".cols>tbody>tr>td{vertical-align:top;padding-right:14px}.box{margin-bottom:5px;padding:7px 12px;background:#130a0d;border-bottom:2px solid #6fb36b}.red{border-color:#ff5a5f}.head{font-size:17px;line-height:26px;color:#eee}.row{line-height:25px}.row b{color:#6fb36b}.row em{display:inline-block;width:26px;font:17px/20px Segoe UI Symbol,Segoe UI,sans-serif}.big .row{line-height:31px;font-size:15px}" +
".ava{width:104px;height:104px;background:#26282d;text-align:center}.who{padding-left:14px!important;line-height:22px}.name{font-size:18px;color:#ffae1a;line-height:26px}.name u{margin:0 8px 0 0}.prog td{width:80px;text-align:center;vertical-align:middle}.prog .mid{width:auto;padding:0 8px;text-align:left;color:#ff5a5f;font-size:13px}.wpn{height:57px;padding-top:9px;padding-bottom:0;overflow:hidden;line-height:22px}.wpn .sp{float:right}";

var D = String(window.D || '').split(';'), kind = D.shift(), st = document.createElement('style');
st.type = 'text/css';
document.getElementsByTagName('head')[0].appendChild(st);
if (st.styleSheet) st.styleSheet.cssText = CSS; else st.appendChild(document.createTextNode(CSS));
document.body.innerHTML = '<img id=bg src=' + "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCABEAIgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD8x6KKKDtCiiigAoooAzQAUU7FKBQOw3bS7aeFpwSgpRItvtS7alCU7Z7Ui1Ah20ban2e1L5ftQPkK+yjbVjyz6Cjy/agfIV9tFTlPaigXIVKKKKZgFFAGacBigYAUoGaULUirSLURoWnhKcq1IqUGygRhKeI6lVM1II6RsoEASniP2qdY/aniKg1VMrCOl8r/ADirQipfK9qC1TKvlUnlVc8n2pPK9qB+yKZjoq2YqKCfZmBR1opwFUeQAGKeBSAVIopGiQqrUirmkUZqVRQdEYgq1KqUqLj61KiZ+lI6IxEVM1IsdPVM1MiUjrjAjWKpFi9qmWOpVioOmNMriKneTVtYvaniGg2VIpeR9aTyav8Ak+1IYaCvZGeYqKutF7UUEOkcPT6YOtPqz5NDlHSpVHFRr1qUdqRvFEiCpUHNRp2qaPoaR0xJFFTqKiTqKnSkdcESotTotRJ1qxH1oO2CJESp0jpkfWrMYoO6ERUiqVYadGKsxqKR3QgmVvI+tNaGtHyxioXUCi5o6SRnvFRViQCimczgrnmY60+iirPgEPHWpF7UUUjeJMnapUoopHTEmTqKnSiig7IFhOtTx9aKKR2wLEZ5qxGaKKDugWIyasIxoopHdAfvPrTHY0UUGrIJCaKKKZzPc//Z" + '>' + (kind == 'top' ? top15(D) : card(D));
})();
