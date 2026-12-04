// MEADOW -- the SERVER: one shared farm for everyone (a co-op Stardew-like day), the rules' single source of truth.
//   * the clock: 6:00 am .. 2:00 am, 10 game minutes every 7 s (a day is ~14 minutes); rain some mornings
//   * the field (50 plots: till, plant, water, grow a stage a day, harvest), trees (chop -> stump, regrow), rocks, the
//     mine's ores, the Hollow's forage (respawn in the morning)
//   * every player's backpack (18 slots, 9 on the hotbar), gold, energy; Pip's shop; the shipping bin (paid at night)
//   * the day ends when every player is in bed (or at 2:00 am): shipping, growth, the morning
//   * co-op goals: repair the OLD BRIDGE to the mine (wood + stone), the SHRINE's offering (a blessing)
// The world's look is NOT moved from here: the state goes out (gdmp.state) and every client shows it in its own level.

// @layout-begin (written by tools/levelart/make_meadow.py -- do not edit by hand)
const LAYOUT = {"block":30,"playerDy":90,"width":2160,"height":1440,"y0":1500,"door":{"x":1080,"y":2025},"spawn":{"x":1080,"y":1995},"bin":{"x":1173,"y":2025},"plots":[{"col":22,"row":7,"x":675,"y":1815,"g":{"till":6,"wet":9,"seed":12,"sprout":15,"young":18,"parsnip":21,"potato":24,"cauliflower":27,"strawberry":30,"pumpkin":33,"cursor":36,"flash":38}},{"col":23,"row":7,"x":705,"y":1815,"g":{"till":40,"wet":43,"seed":46,"sprout":49,"young":52,"parsnip":55,"potato":58,"cauliflower":61,"strawberry":64,"pumpkin":67,"cursor":70,"flash":72}},{"col":24,"row":7,"x":735,"y":1815,"g":{"till":74,"wet":77,"seed":80,"sprout":83,"young":86,"parsnip":89,"potato":92,"cauliflower":95,"strawberry":98,"pumpkin":101,"cursor":104,"flash":106}},{"col":25,"row":7,"x":765,"y":1815,"g":{"till":108,"wet":111,"seed":114,"sprout":117,"young":120,"parsnip":123,"potato":126,"cauliflower":129,"strawberry":132,"pumpkin":135,"cursor":138,"flash":140}},{"col":26,"row":7,"x":795,"y":1815,"g":{"till":142,"wet":145,"seed":148,"sprout":151,"young":154,"parsnip":157,"potato":160,"cauliflower":163,"strawberry":166,"pumpkin":169,"cursor":172,"flash":174}},{"col":27,"row":7,"x":825,"y":1815,"g":{"till":176,"wet":179,"seed":182,"sprout":185,"young":188,"parsnip":191,"potato":194,"cauliflower":197,"strawberry":200,"pumpkin":203,"cursor":206,"flash":208}},{"col":28,"row":7,"x":855,"y":1815,"g":{"till":210,"wet":213,"seed":216,"sprout":219,"young":222,"parsnip":225,"potato":228,"cauliflower":231,"strawberry":234,"pumpkin":237,"cursor":240,"flash":242}},{"col":29,"row":7,"x":885,"y":1815,"g":{"till":244,"wet":247,"seed":250,"sprout":253,"young":256,"parsnip":259,"potato":262,"cauliflower":265,"strawberry":268,"pumpkin":271,"cursor":274,"flash":276}},{"col":30,"row":7,"x":915,"y":1815,"g":{"till":278,"wet":281,"seed":284,"sprout":287,"young":290,"parsnip":293,"potato":296,"cauliflower":299,"strawberry":302,"pumpkin":305,"cursor":308,"flash":310}},{"col":31,"row":7,"x":945,"y":1815,"g":{"till":312,"wet":315,"seed":318,"sprout":321,"young":324,"parsnip":327,"potato":330,"cauliflower":333,"strawberry":336,"pumpkin":339,"cursor":342,"flash":344}},{"col":22,"row":6,"x":675,"y":1785,"g":{"till":346,"wet":349,"seed":352,"sprout":355,"young":358,"parsnip":361,"potato":364,"cauliflower":367,"strawberry":370,"pumpkin":373,"cursor":376,"flash":378}},{"col":23,"row":6,"x":705,"y":1785,"g":{"till":380,"wet":383,"seed":386,"sprout":389,"young":392,"parsnip":395,"potato":398,"cauliflower":401,"strawberry":404,"pumpkin":407,"cursor":410,"flash":412}},{"col":24,"row":6,"x":735,"y":1785,"g":{"till":414,"wet":417,"seed":420,"sprout":423,"young":426,"parsnip":429,"potato":432,"cauliflower":435,"strawberry":438,"pumpkin":441,"cursor":444,"flash":446}},{"col":25,"row":6,"x":765,"y":1785,"g":{"till":448,"wet":451,"seed":454,"sprout":457,"young":460,"parsnip":463,"potato":466,"cauliflower":469,"strawberry":472,"pumpkin":475,"cursor":478,"flash":480}},{"col":26,"row":6,"x":795,"y":1785,"g":{"till":482,"wet":485,"seed":488,"sprout":491,"young":494,"parsnip":497,"potato":500,"cauliflower":503,"strawberry":506,"pumpkin":509,"cursor":512,"flash":514}},{"col":27,"row":6,"x":825,"y":1785,"g":{"till":516,"wet":519,"seed":522,"sprout":525,"young":528,"parsnip":531,"potato":534,"cauliflower":537,"strawberry":540,"pumpkin":543,"cursor":546,"flash":548}},{"col":28,"row":6,"x":855,"y":1785,"g":{"till":550,"wet":553,"seed":556,"sprout":559,"young":562,"parsnip":565,"potato":568,"cauliflower":571,"strawberry":574,"pumpkin":577,"cursor":580,"flash":582}},{"col":29,"row":6,"x":885,"y":1785,"g":{"till":584,"wet":587,"seed":590,"sprout":593,"young":596,"parsnip":599,"potato":602,"cauliflower":605,"strawberry":608,"pumpkin":611,"cursor":614,"flash":616}},{"col":30,"row":6,"x":915,"y":1785,"g":{"till":618,"wet":621,"seed":624,"sprout":627,"young":630,"parsnip":633,"potato":636,"cauliflower":639,"strawberry":642,"pumpkin":645,"cursor":648,"flash":650}},{"col":31,"row":6,"x":945,"y":1785,"g":{"till":652,"wet":655,"seed":658,"sprout":661,"young":664,"parsnip":667,"potato":670,"cauliflower":673,"strawberry":676,"pumpkin":679,"cursor":682,"flash":684}},{"col":22,"row":5,"x":675,"y":1755,"g":{"till":686,"wet":689,"seed":692,"sprout":695,"young":698,"parsnip":701,"potato":704,"cauliflower":707,"strawberry":710,"pumpkin":713,"cursor":716,"flash":718}},{"col":23,"row":5,"x":705,"y":1755,"g":{"till":720,"wet":723,"seed":726,"sprout":729,"young":732,"parsnip":735,"potato":738,"cauliflower":741,"strawberry":744,"pumpkin":747,"cursor":750,"flash":752}},{"col":24,"row":5,"x":735,"y":1755,"g":{"till":754,"wet":757,"seed":760,"sprout":763,"young":766,"parsnip":769,"potato":772,"cauliflower":775,"strawberry":778,"pumpkin":781,"cursor":784,"flash":786}},{"col":25,"row":5,"x":765,"y":1755,"g":{"till":788,"wet":791,"seed":794,"sprout":797,"young":800,"parsnip":803,"potato":806,"cauliflower":809,"strawberry":812,"pumpkin":815,"cursor":818,"flash":820}},{"col":26,"row":5,"x":795,"y":1755,"g":{"till":822,"wet":825,"seed":828,"sprout":831,"young":834,"parsnip":837,"potato":840,"cauliflower":843,"strawberry":846,"pumpkin":849,"cursor":852,"flash":854}},{"col":27,"row":5,"x":825,"y":1755,"g":{"till":856,"wet":859,"seed":862,"sprout":865,"young":868,"parsnip":871,"potato":874,"cauliflower":877,"strawberry":880,"pumpkin":883,"cursor":886,"flash":888}},{"col":28,"row":5,"x":855,"y":1755,"g":{"till":890,"wet":893,"seed":896,"sprout":899,"young":902,"parsnip":905,"potato":908,"cauliflower":911,"strawberry":914,"pumpkin":917,"cursor":920,"flash":922}},{"col":29,"row":5,"x":885,"y":1755,"g":{"till":924,"wet":927,"seed":930,"sprout":933,"young":936,"parsnip":939,"potato":942,"cauliflower":945,"strawberry":948,"pumpkin":951,"cursor":954,"flash":956}},{"col":30,"row":5,"x":915,"y":1755,"g":{"till":958,"wet":961,"seed":964,"sprout":967,"young":970,"parsnip":973,"potato":976,"cauliflower":979,"strawberry":982,"pumpkin":985,"cursor":988,"flash":990}},{"col":31,"row":5,"x":945,"y":1755,"g":{"till":992,"wet":995,"seed":998,"sprout":1001,"young":1004,"parsnip":1007,"potato":1010,"cauliflower":1013,"strawberry":1016,"pumpkin":1019,"cursor":1022,"flash":1024}},{"col":22,"row":4,"x":675,"y":1725,"g":{"till":1026,"wet":1029,"seed":1032,"sprout":1035,"young":1038,"parsnip":1041,"potato":1044,"cauliflower":1047,"strawberry":1050,"pumpkin":1053,"cursor":1056,"flash":1058}},{"col":23,"row":4,"x":705,"y":1725,"g":{"till":1060,"wet":1063,"seed":1066,"sprout":1069,"young":1072,"parsnip":1075,"potato":1078,"cauliflower":1081,"strawberry":1084,"pumpkin":1087,"cursor":1090,"flash":1092}},{"col":24,"row":4,"x":735,"y":1725,"g":{"till":1094,"wet":1097,"seed":1100,"sprout":1103,"young":1106,"parsnip":1109,"potato":1112,"cauliflower":1115,"strawberry":1118,"pumpkin":1121,"cursor":1124,"flash":1126}},{"col":25,"row":4,"x":765,"y":1725,"g":{"till":1128,"wet":1131,"seed":1134,"sprout":1137,"young":1140,"parsnip":1143,"potato":1146,"cauliflower":1149,"strawberry":1152,"pumpkin":1155,"cursor":1158,"flash":1160}},{"col":26,"row":4,"x":795,"y":1725,"g":{"till":1162,"wet":1165,"seed":1168,"sprout":1171,"young":1174,"parsnip":1177,"potato":1180,"cauliflower":1183,"strawberry":1186,"pumpkin":1189,"cursor":1192,"flash":1194}},{"col":27,"row":4,"x":825,"y":1725,"g":{"till":1196,"wet":1199,"seed":1202,"sprout":1205,"young":1208,"parsnip":1211,"potato":1214,"cauliflower":1217,"strawberry":1220,"pumpkin":1223,"cursor":1226,"flash":1228}},{"col":28,"row":4,"x":855,"y":1725,"g":{"till":1230,"wet":1233,"seed":1236,"sprout":1239,"young":1242,"parsnip":1245,"potato":1248,"cauliflower":1251,"strawberry":1254,"pumpkin":1257,"cursor":1260,"flash":1262}},{"col":29,"row":4,"x":885,"y":1725,"g":{"till":1264,"wet":1267,"seed":1270,"sprout":1273,"young":1276,"parsnip":1279,"potato":1282,"cauliflower":1285,"strawberry":1288,"pumpkin":1291,"cursor":1294,"flash":1296}},{"col":30,"row":4,"x":915,"y":1725,"g":{"till":1298,"wet":1301,"seed":1304,"sprout":1307,"young":1310,"parsnip":1313,"potato":1316,"cauliflower":1319,"strawberry":1322,"pumpkin":1325,"cursor":1328,"flash":1330}},{"col":31,"row":4,"x":945,"y":1725,"g":{"till":1332,"wet":1335,"seed":1338,"sprout":1341,"young":1344,"parsnip":1347,"potato":1350,"cauliflower":1353,"strawberry":1356,"pumpkin":1359,"cursor":1362,"flash":1364}},{"col":22,"row":3,"x":675,"y":1695,"g":{"till":1366,"wet":1369,"seed":1372,"sprout":1375,"young":1378,"parsnip":1381,"potato":1384,"cauliflower":1387,"strawberry":1390,"pumpkin":1393,"cursor":1396,"flash":1398}},{"col":23,"row":3,"x":705,"y":1695,"g":{"till":1400,"wet":1403,"seed":1406,"sprout":1409,"young":1412,"parsnip":1415,"potato":1418,"cauliflower":1421,"strawberry":1424,"pumpkin":1427,"cursor":1430,"flash":1432}},{"col":24,"row":3,"x":735,"y":1695,"g":{"till":1434,"wet":1437,"seed":1440,"sprout":1443,"young":1446,"parsnip":1449,"potato":1452,"cauliflower":1455,"strawberry":1458,"pumpkin":1461,"cursor":1464,"flash":1466}},{"col":25,"row":3,"x":765,"y":1695,"g":{"till":1468,"wet":1471,"seed":1474,"sprout":1477,"young":1480,"parsnip":1483,"potato":1486,"cauliflower":1489,"strawberry":1492,"pumpkin":1495,"cursor":1498,"flash":1500}},{"col":26,"row":3,"x":795,"y":1695,"g":{"till":1502,"wet":1505,"seed":1508,"sprout":1511,"young":1514,"parsnip":1517,"potato":1520,"cauliflower":1523,"strawberry":1526,"pumpkin":1529,"cursor":1532,"flash":1534}},{"col":27,"row":3,"x":825,"y":1695,"g":{"till":1536,"wet":1539,"seed":1542,"sprout":1545,"young":1548,"parsnip":1551,"potato":1554,"cauliflower":1557,"strawberry":1560,"pumpkin":1563,"cursor":1566,"flash":1568}},{"col":28,"row":3,"x":855,"y":1695,"g":{"till":1570,"wet":1573,"seed":1576,"sprout":1579,"young":1582,"parsnip":1585,"potato":1588,"cauliflower":1591,"strawberry":1594,"pumpkin":1597,"cursor":1600,"flash":1602}},{"col":29,"row":3,"x":885,"y":1695,"g":{"till":1604,"wet":1607,"seed":1610,"sprout":1613,"young":1616,"parsnip":1619,"potato":1622,"cauliflower":1625,"strawberry":1628,"pumpkin":1631,"cursor":1634,"flash":1636}},{"col":30,"row":3,"x":915,"y":1695,"g":{"till":1638,"wet":1641,"seed":1644,"sprout":1647,"young":1650,"parsnip":1653,"potato":1656,"cauliflower":1659,"strawberry":1662,"pumpkin":1665,"cursor":1668,"flash":1670}},{"col":31,"row":3,"x":945,"y":1695,"g":{"till":1672,"wet":1675,"seed":1678,"sprout":1681,"young":1684,"parsnip":1687,"potato":1690,"cauliflower":1693,"strawberry":1696,"pumpkin":1699,"cursor":1702,"flash":1704}}],"field":{"col0":22,"row0":3,"cols":10,"rows":5,"x":810,"y":1755,"w":300,"h":150},"pen":{"x":1515,"y":2100},"trees":[{"x":525,"y":1725,"g":{"full":1715,"stump":1718,"shake":1720}},{"x":555,"y":1875,"g":{"full":1724,"stump":1727,"shake":1729}},{"x":525,"y":2055,"g":{"full":1733,"stump":1736,"shake":1738}},{"x":585,"y":2205,"g":{"full":1742,"stump":1745,"shake":1747}},{"x":465,"y":1965,"g":{"full":1751,"stump":1754,"shake":1756}},{"x":1635,"y":1695,"g":{"full":1760,"stump":1763,"shake":1765}},{"x":1665,"y":1845,"g":{"full":1769,"stump":1772,"shake":1774}},{"x":1605,"y":2235,"g":{"full":1778,"stump":1781,"shake":1783}},{"x":1725,"y":2175,"g":{"full":1787,"stump":1790,"shake":1792}},{"x":1815,"y":2235,"g":{"full":1796,"stump":1799,"shake":1801}},{"x":1275,"y":1785,"g":{"full":1805,"stump":1808,"shake":1810}},{"x":405,"y":1725,"g":{"full":1814,"stump":1817,"shake":1819}},{"x":765,"y":2145,"g":{"full":1823,"stump":1826,"shake":1828}},{"x":855,"y":2235,"g":{"full":1832,"stump":1835,"shake":1837}},{"x":315,"y":2235,"g":{"full":1841,"stump":1844,"shake":1846}},{"x":165,"y":1725,"g":{"full":1850,"stump":1853,"shake":1855}}],"rocks":[{"x":465,"y":1815,"g":{"full":1859,"shake":1861}},{"x":585,"y":1635,"g":{"full":1865,"shake":1867}},{"x":1215,"y":1665,"g":{"full":1871,"shake":1873}},{"x":1425,"y":1725,"g":{"full":1877,"shake":1879}},{"x":1515,"y":1875,"g":{"full":1883,"shake":1885}},{"x":1755,"y":1665,"g":{"full":1889,"shake":1891}},{"x":1905,"y":2145,"g":{"full":1895,"shake":1897}},{"x":1995,"y":2205,"g":{"full":1901,"shake":1903}},{"x":255,"y":1785,"g":{"full":1907,"shake":1909}},{"x":75,"y":1995,"g":{"full":1913,"shake":1915}},{"x":735,"y":1995,"g":{"full":1919,"shake":1921}},{"x":1575,"y":1965,"g":{"full":1925,"shake":1927}},{"x":1305,"y":2175,"g":{"full":1931,"shake":1933}},{"x":405,"y":2145,"g":{"full":1937,"shake":1939}}],"pond":{"x":1890,"y":1890,"w":378,"h":312},"dock":{"x":1755,"y":1875},"water":[1725,1815,1725,1845,1725,1875,1725,1905,1725,1935,1725,1965,1755,1785,1755,1815,1755,1845,1755,1875,1755,1905,1755,1935,1755,1965,1755,1995,1785,1785,1785,1815,1785,1845,1785,1875,1785,1905,1785,1935,1785,1965,1785,1995,1815,1755,1815,1785,1815,1815,1815,1845,1815,1875,1815,1905,1815,1935,1815,1965,1815,1995,1815,2025,1845,1755,1845,1785,1845,1815,1845,1845,1845,1875,1845,1905,1845,1935,1845,1965,1845,1995,1845,2025,1875,1755,1875,1785,1875,1815,1875,1845,1875,1875,1875,1905,1875,1935,1875,1965,1875,1995,1875,2025,1905,1755,1905,1785,1905,1815,1905,1845,1905,1875,1905,1905,1905,1935,1905,1965,1905,1995,1905,2025,1935,1755,1935,1785,1935,1815,1935,1845,1935,1875,1935,1905,1935,1935,1935,1965,1935,1995,1935,2025,1965,1755,1965,1785,1965,1815,1965,1845,1965,1875,1965,1905,1965,1935,1965,1965,1965,1995,1965,2025,1995,1785,1995,1815,1995,1845,1995,1875,1995,1905,1995,1935,1995,1965,1995,1995,2025,1785,2025,1815,2025,1845,2025,1875,2025,1905,2025,1935,2025,1965,2025,1995,2055,1815,2055,1845,2055,1875,2055,1905,2055,1935,2055,1965],"bridge":{"x":285,"y":2265,"g":{"broken":1943,"fixed":1946,"open":1949},"wood":40,"stone":25},"mainBridge":{"x":1365,"y":2355},"shop":{"x":240,"y":1935},"shrine":{"x":1410,"y":2835},"forage":[{"kind":"mushroom","x":735,"y":2505,"g":{"full":1954}},{"kind":"purple","x":885,"y":2655,"g":{"full":1957}},{"kind":"berry","x":1005,"y":2475,"g":{"full":1960}},{"kind":"leek","x":1155,"y":2835,"g":{"full":1963}},{"kind":"mushroom","x":1665,"y":2595,"g":{"full":1966}},{"kind":"purple","x":1815,"y":2475,"g":{"full":1969}},{"kind":"berry","x":1935,"y":2745,"g":{"full":1972}},{"kind":"leek","x":2055,"y":2535,"g":{"full":1975}},{"kind":"mushroom","x":795,"y":2895,"g":{"full":1978}},{"kind":"purple","x":1725,"y":2925,"g":{"full":1981}},{"kind":"berry","x":1545,"y":2505,"g":{"full":1984}},{"kind":"leek","x":1065,"y":2715,"g":{"full":1987}}],"nightLife":2005,"ores":[{"kind":"stone","x":105,"y":2595,"g":{"full":2008,"shake":2010}},{"kind":"copper","x":195,"y":2505,"g":{"full":2014,"shake":2016}},{"kind":"stone","x":345,"y":2535,"g":{"full":2020,"shake":2022}},{"kind":"iron","x":465,"y":2595,"g":{"full":2026,"shake":2028}},{"kind":"copper","x":75,"y":2775,"g":{"full":2032,"shake":2034}},{"kind":"crystal","x":285,"y":2655,"g":{"full":2038,"shake":2040}},{"kind":"stone","x":495,"y":2715,"g":{"full":2044,"shake":2046}},{"kind":"iron","x":255,"y":2925,"g":{"full":2050,"shake":2052}},{"kind":"copper","x":345,"y":2775,"g":{"full":2056,"shake":2058}},{"kind":"crystal","x":135,"y":2985,"g":{"full":2062,"shake":2064}},{"kind":"stone","x":435,"y":2955,"g":{"full":2068,"shake":2070}},{"kind":"copper","x":525,"y":2475,"g":{"full":2074,"shake":2076}}],"light":{"day":{"fade":2079,"now":2080},"rain":{"fade":2081,"now":2082},"dawn":{"fade":2083,"now":2084},"dusk":{"fade":2085,"now":2086},"night":{"fade":2087,"now":2088},"late":{"fade":2089,"now":2090}},"groupsUsed":2090};
// @layout-end

// @shared-begin (scripts/shared/logic.js, copied by tools/levelart/make_meadow.py -- edit it there)
// MEADOW -- the SHARED rules: items, crops, fish, the shop, and decide() = "what does E do here?". The SAME code runs on
// the server (which executes the action) and on every client (which shows the prompt): tools/levelart/make_meadow.py
// copies this file between the @shared markers of scripts/server/main.js and scripts/client/main.js.

const ITEMS = {
    hoe: { name: "Hoe", kind: "tool", key: "Till the soil" },
    can: { name: "Watering Can", kind: "tool", key: "Water the soil" },
    axe: { name: "Axe", kind: "tool", key: "Chop trees" },
    pick: { name: "Pickaxe", kind: "tool", key: "Break rocks and ore" },
    rod: { name: "Fishing Rod", kind: "tool", key: "Fish at the water" },
    seed_parsnip: { name: "Parsnip Seeds", kind: "seed", crop: "parsnip", price: 20 },
    seed_potato: { name: "Potato Seeds", kind: "seed", crop: "potato", price: 50 },
    seed_cauliflower: { name: "Cauliflower Seeds", kind: "seed", crop: "cauliflower", price: 80 },
    seed_strawberry: { name: "Strawberry Seeds", kind: "seed", crop: "strawberry", price: 100 },
    seed_pumpkin: { name: "Pumpkin Seeds", kind: "seed", crop: "pumpkin", price: 100 },
    parsnip: { name: "Parsnip", kind: "crop", sell: 35, energy: 25 },
    potato: { name: "Potato", kind: "crop", sell: 80, energy: 25 },
    cauliflower: { name: "Cauliflower", kind: "crop", sell: 175, energy: 45 },
    strawberry: { name: "Strawberry", kind: "crop", sell: 120, energy: 30 },
    pumpkin: { name: "Pumpkin", kind: "crop", sell: 320, energy: 50 },
    mushroom: { name: "Common Mushroom", kind: "forage", sell: 40, energy: 15 },
    purple: { name: "Purple Mushroom", kind: "forage", sell: 250, energy: 30 },
    berry: { name: "Salmonberry", kind: "forage", sell: 50, energy: 15 },
    leek: { name: "Wild Leek", kind: "forage", sell: 60, energy: 20 },
    wood: { name: "Wood", kind: "res", sell: 2 },
    stone: { name: "Stone", kind: "res", sell: 2 },
    copper: { name: "Copper Ore", kind: "res", sell: 5 },
    iron: { name: "Iron Ore", kind: "res", sell: 10 },
    crystal: { name: "Amethyst", kind: "res", sell: 100 },
    sunfish: { name: "Sunfish", kind: "fish", sell: 30 },
    carp: { name: "Carp", kind: "fish", sell: 30 },
    bream: { name: "Bream", kind: "fish", sell: 45 },
    bass: { name: "Largemouth Bass", kind: "fish", sell: 100 },
    catfish: { name: "Catfish", kind: "fish", sell: 200 },
    ghostfish: { name: "Ghostfish", kind: "fish", sell: 120 },
    goldcarp: { name: "Golden Carp", kind: "fish", sell: 500 },
};
const CROP_ORDER = ["parsnip", "potato", "cauliflower", "strawberry", "pumpkin"];
const CROPS = {
    parsnip: { days: 2 }, potato: { days: 3 }, cauliflower: { days: 4 }, strawberry: { days: 3, regrow: 2 }, pumpkin: { days: 5 },
};
const SHOP = ["seed_parsnip", "seed_potato", "seed_cauliflower", "seed_strawberry", "seed_pumpkin"];
const ENERGY = { till: 2, water: 1, chop: 3, rock: 2, ore: 3, fish: 4 };
const MAX_STACK = 99, SLOTS = 18, HOTBAR = 9;
const DAY_START = 6 * 60, DAY_END = 26 * 60;          // 6:00 am .. 2:00 am
const SHRINE_WANTS = { pumpkin: 1, crystal: 1, purple: 1, bass: 1 };

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const near = (pos, spot, r) => spot && dist(pos, spot) <= r;

// plots by grid cell (player coordinates -> the cell under the player's centre)
const PLOT_AT = {};
LAYOUT.plots.forEach((p, i) => { PLOT_AT[p.col + "," + p.row] = i; });
function cellOf(pos) {
    return { col: Math.floor(pos.x / LAYOUT.block), row: Math.floor((pos.y - LAYOUT.playerDy - LAYOUT.y0) / LAYOUT.block) };
}
function plotUnder(pos) {
    const c = cellOf(pos);
    const i = PLOT_AT[c.col + "," + c.row];
    return i === undefined ? -1 : i;
}
// the plot IN FRONT of the player (face = {dx, dy}, one of the four directions; you can't see the tile you stand on)
function plotAhead(pos, face) {
    const c = cellOf(pos), f = face || { dx: 0, dy: -1 };
    const i = PLOT_AT[(c.col + f.dx) + "," + (c.row + f.dy)];
    return i === undefined ? -1 : i;
}
function cleanFace(f) {
    const dx = f && f.dx > 0 ? 1 : f && f.dx < 0 ? -1 : 0, dy = dx ? 0 : (f && f.dy > 0 ? 1 : -1);
    return { dx, dy };
}
function nearestUp(list, up, pos, r) {
    let best = -1, bd = r;
    for (let i = 0; i < list.length; i++) {
        if (!up(i)) continue;
        const d = dist(pos, list[i]);
        if (d <= bd) { bd = d; best = i; }
    }
    return best;
}
function nearWater(pos) {      // LAYOUT.water = [x, y, x, y, ...]: the pond's and river's water cells
    const w = LAYOUT.water;
    for (let k = 0; k < w.length; k += 2) if (Math.hypot(pos.x - w[k], pos.y - w[k + 1]) <= 50) return true;
    return false;
}
// crop char: '-' = none, else 'a' + crop*4 + stage (stage 0 seed, 1 sprout, 2 young, 3 ready)
function cropOf(ch) {
    if (!ch || ch === "-") return null;
    const v = ch.charCodeAt(0) - 97;
    return { crop: CROP_ORDER[Math.floor(v / 4)], stage: v % 4 };
}
function cropChar(crop, stage) { return String.fromCharCode(97 + CROP_ORDER.indexOf(crop) * 4 + stage); }

// The world as both sides see it: {plots: "soil+crop" x N, trees, rocks, ores, forage: "1"/"0" strings, bridge, shrine}
// decide(pos, item, w) -> {do, ...target, prompt} or {hint} or null
function decide(pos, item, w, face) {
    const it = item ? ITEMS[item.id] : null;
    if (near(pos, LAYOUT.door, 42)) return { do: "sleep", prompt: "Go to bed" };
    if (near(pos, LAYOUT.bin, 40)) return { do: "ship", prompt: "Open the shipping bin" };
    if (near(pos, LAYOUT.shop, 54)) return { do: "shop", prompt: "Shop at Pip's" };
    if (!(w.bridge && w.bridge.done) && near(pos, LAYOUT.bridge, 62)) return { do: "bridge", prompt: "Repair the old bridge" };
    if (!(w.shrine && w.shrine.done) && near(pos, LAYOUT.shrine, 64)) return { do: "shrine", prompt: "Make an offering" };
    const pi = plotAhead(pos, face);
    if (pi >= 0 && w.plots) {
        const soil = w.plots[pi * 2], c = cropOf(w.plots[pi * 2 + 1]);
        if (c && c.stage === 3) return { do: "harvest", plot: pi, prompt: "Harvest " + ITEMS[c.crop].name };
        if (it && item.id === "hoe" && soil === "0") return { do: "till", plot: pi, prompt: "Till the soil" };
        if (it && item.id === "can" && soil === "1") return { do: "water", plot: pi, prompt: "Water" + (c ? " the " + ITEMS[c.crop].name.toLowerCase() : " the soil") };
        if (it && it.kind === "seed" && soil !== "0" && !c) return { do: "plant", plot: pi, prompt: "Plant " + it.name.replace(" Seeds", "") };
        if (soil === "0") return { hint: "Till this soil with the HOE (1)" };
        if (!c) return { hint: soil === "2" ? "Plant SEEDS here" : "Plant SEEDS here, then WATER it (2)" };
        if (soil === "1") return { hint: "WATER it with the can (2) to make it grow" };
        return { hint: ITEMS[c.crop].name + " -- watered today" };
    }
    const fi = nearestUp(LAYOUT.forage, i => w.forage && w.forage[i] === "1", pos, 36);
    if (fi >= 0) return { do: "forage", i: fi, prompt: "Pick up the " + ITEMS[LAYOUT.forage[fi].kind].name };
    const ti = nearestUp(LAYOUT.trees, i => w.trees && w.trees[i] === "1", pos, 50);
    if (ti >= 0) return it && item.id === "axe" ? { do: "chop", i: ti, prompt: "Chop the tree" } : { hint: "Select the AXE (3) to chop" };
    const oi = nearestUp(LAYOUT.ores, i => w.ores && w.ores[i] === "1", pos, 40);
    if (oi >= 0) return it && item.id === "pick" ? { do: "ore", i: oi, prompt: "Mine the " + (LAYOUT.ores[oi].kind === "stone" ? "rock" : ITEMS[LAYOUT.ores[oi].kind].name) }
        : { hint: "Select the PICKAXE (4) to mine" };
    const ri = nearestUp(LAYOUT.rocks, i => w.rocks && w.rocks[i] === "1", pos, 38);
    if (ri >= 0) return it && item.id === "pick" ? { do: "rock", i: ri, prompt: "Break the rock" } : { hint: "Select the PICKAXE (4) to break it" };
    if (nearWater(pos)) return it && item.id === "rod" ? { do: "fish", prompt: "Cast the line" } : { hint: "Select the FISHING ROD (5) to fish" };
    return null;
}
// @shared-end

const TICK_MS = 7000, MIN_PER_TICK = 10;
const START_GOLD = 500, MAX_ENERGY = 120;
const now = () => gdmp.time.now();
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nameOf = id => { const p = gdmp.players.get(id); return p ? p.name : "?"; };

// ------------------------------------------------------------------------------------------------ the world
const W = {
    plots: LAYOUT.plots.map(() => ({ soil: 0, crop: null, age: 0 })),   // soil 0 grass, 1 tilled, 2 watered
    trees: LAYOUT.trees.map(() => ({ up: true, hp: 3, regrow: 0 })),
    rocks: LAYOUT.rocks.map(() => ({ up: true, hp: 2 })),
    ores: LAYOUT.ores.map(() => ({ up: true, hp: 3 })),
    forage: LAYOUT.forage.map((f, i) => ({ up: i % 2 === 0 })),
    day: 1, min: DAY_START, weather: "sun", tomorrow: "sun",
    bridge: { wood: 0, stone: 0, done: false },
    shrine: { have: {}, done: false },
    blessed: false,
};
const players = new Map();       // id -> farmer
const saved = new Map();         // name -> farmer (a player who leaves keeps their farmer for this session)

function stageOf(p) {
    const days = CROPS[p.crop].days;
    if (p.age >= days) return 3;
    return Math.min(2, Math.floor(p.age * 3 / days));
}
function plotsString() {
    let s = "";
    for (const p of W.plots) s += String(p.soil) + (p.crop ? cropChar(p.crop, stageOf(p)) : "-");
    return s;
}
function worldView() {      // what decide() needs (the same strings the clients get)
    return {
        plots: plotsString(),
        trees: W.trees.map(t => (t.up ? "1" : "0")).join(""),
        rocks: W.rocks.map(t => (t.up ? "1" : "0")).join(""),
        ores: W.ores.map(t => (t.up ? "1" : "0")).join(""),
        forage: W.forage.map(t => (t.up ? "1" : "0")).join(""),
        bridge: W.bridge, shrine: W.shrine,
    };
}
function publishWorld() {
    farmDirty = true;
    const v = worldView();
    gdmp.state.set("plots", v.plots);
    gdmp.state.set("world", { trees: v.trees, rocks: v.rocks, ores: v.ores, forage: v.forage });
}
function publishClock() {
    gdmp.state.set("clock", { day: W.day, min: W.min, weather: W.weather, blessed: W.blessed });
}
function publishGoals() {
    farmDirty = true;
    gdmp.state.set("bridge", W.bridge);
    gdmp.state.set("shrine", W.shrine);
}
function publishSleep() {
    const here = [...players.values()].filter(f => f.online);
    gdmp.state.set("sleep", { sleeping: here.filter(f => f.sleeping).length, total: here.length });
}
function publishBoard() {
    const rows = [...players.values()].filter(f => f.online).map(f => ({ id: f.id, name: f.name, gold: f.gold, earned: f.earned }))
        .sort((a, b) => b.earned - a.earned).slice(0, 6);
    gdmp.state.set("board", rows);
}

// ------------------------------------------------------------------------------------------------ farmers
function newFarmer(id, name) {
    const inv = new Array(SLOTS).fill(null);
    inv[0] = { id: "hoe", n: 1 };
    inv[1] = { id: "can", n: 1 };
    inv[2] = { id: "axe", n: 1 };
    inv[3] = { id: "pick", n: 1 };
    inv[4] = { id: "rod", n: 1 };
    inv[5] = { id: "seed_parsnip", n: 15 };
    return { id, name, inv, gold: START_GOLD, energy: MAX_ENERGY, max: MAX_ENERGY, bin: [], sleeping: false, online: true,
             earned: 0, lastAct: 0, cast: null, shipped: 0 };
}
function sendMe(f) {
    f.dirty = true;                       // P93: the next autosave writes it
    if (!f.online) return;
    gdmp.net.send(f.id, "me", { inv: f.inv, gold: f.gold, energy: f.energy, max: f.max, bin: f.bin.reduce((s, b) => s + b.n, 0) });
}
function canAdd(f, id, n) {
    let room = 0;
    for (const s of f.inv) {
        if (!s) room += MAX_STACK;
        else if (s.id === id && ITEMS[id].kind !== "tool") room += MAX_STACK - s.n;
        if (room >= n) return true;
    }
    return room >= n;
}
function add(f, id, n) {
    let left = n;
    for (const s of f.inv) if (s && s.id === id && left > 0) { const k = Math.min(left, MAX_STACK - s.n); s.n += k; left -= k; }
    for (let i = 0; i < f.inv.length && left > 0; i++) if (!f.inv[i]) { const k = Math.min(left, MAX_STACK); f.inv[i] = { id, n: k }; left -= k; }
    return n - left;
}
function count(f, id) { return f.inv.reduce((s, x) => s + (x && x.id === id ? x.n : 0), 0); }
function take(f, id, n) {
    let left = n;
    for (let i = f.inv.length - 1; i >= 0 && left > 0; i--) {
        const s = f.inv[i];
        if (s && s.id === id) { const k = Math.min(left, s.n); s.n -= k; left -= k; if (s.n <= 0) f.inv[i] = null; }
    }
    return n - left;
}
function takeSlot(f, slot, n) {
    const s = f.inv[slot];
    if (!s) return 0;
    const k = Math.min(n, s.n);
    s.n -= k;
    if (s.n <= 0) f.inv[slot] = null;
    return k;
}
function nope(f, why) { gdmp.net.send(f.id, "nope", { why }); }
function gain(f, id, n, x, y) { gdmp.net.send(f.id, "gain", { id, n }); }
function fx(k, at, extra) { gdmp.net.broadcast("fx", Object.assign({ k, x: Math.round(at.x), y: Math.round(at.y) }, extra || {})); }
// ------------------------------------------------------------------------------------------------ saving (gdmp.data, P93)
// Every farmer's save (gold, energy, the backpack, the bin) and the shared farm (the day, the plots, trees, rocks, the
// bridge, the shrine) live in GDMP's data stores: on the hub for a hub server (the player's ACCOUNT is the key), on
// this machine's disk for a local server (the player's name). Saved every few seconds when something changed, every
// night (like Stardew), and when a farmer leaves. A save that could not be READ is never written over.
const DATA = typeof gdmp.data !== "undefined";
const SAVE_V = 1;
const farmersDb = DATA ? gdmp.data.getStore("farmers") : null;
const worldDb = DATA ? gdmp.data.getStore("world") : null;
const fameDb = DATA ? gdmp.data.getOrderedStore("lifetime-earnings") : null;
let farmLoaded = !DATA, farmDirty = false, dataEnv = DATA ? "?" : "none";
const intIn = (v, lo, hi, d) => (Number.isInteger(v) && v >= lo && v <= hi ? v : d);

function accountOf(id) {
    try { return gdmp.economy && gdmp.economy.accountOf ? gdmp.economy.accountOf(id) : null; } catch (e) { return null; }
}
function farmerKey(f) { return f.userId ? "u:" + f.userId : "name:" + String(f.name).replace(/[^\x20-\x7e]/g, "?").trim().slice(0, 100); }
function farmerSave(f) {
    return { v: SAVE_V, name: f.name, gold: f.gold, energy: f.energy, max: f.max, inv: f.inv, bin: f.bin, earned: f.earned, shipped: f.shipped };
}
function cleanStack(x) {
    if (!x || typeof x !== "object" || !ITEMS[x.id]) return null;
    const n = intIn(x.n, 1, MAX_STACK, 0);
    return n ? { id: x.id, n } : null;
}
function farmerLoad(f, s) {
    if (!s || s.v !== SAVE_V) return false;
    f.gold = intIn(s.gold, 0, 1e12, f.gold);
    f.max = intIn(s.max, 1, 1000, f.max);
    f.energy = intIn(s.energy, 0, f.max, f.max);
    f.earned = intIn(s.earned, 0, 1e12, 0);
    f.shipped = intIn(s.shipped, 0, 1e12, 0);
    if (Array.isArray(s.inv)) f.inv = Array.from({ length: SLOTS }, (_, i) => cleanStack(s.inv[i]));
    if (Array.isArray(s.bin)) f.bin = s.bin.map(cleanStack).filter(Boolean).slice(0, 64);
    return true;
}
function worldSave() {
    return {
        v: SAVE_V, day: W.day, min: W.min, weather: W.weather, tomorrow: W.tomorrow, blessed: W.blessed,
        plots: W.plots.map(p => [p.soil, p.crop ? CROP_ORDER.indexOf(p.crop) : -1, p.age]),
        trees: W.trees.map(t => [t.up ? 1 : 0, t.hp, t.regrow]), rocks: W.rocks.map(t => [t.up ? 1 : 0, t.hp]),
        ores: W.ores.map(t => [t.up ? 1 : 0, t.hp]), forage: W.forage.map(t => (t.up ? 1 : 0)),
        bridge: W.bridge, shrine: W.shrine,
    };
}
function worldLoad(s) {
    if (!s || s.v !== SAVE_V) return false;
    W.day = intIn(s.day, 1, 1e6, 1);
    W.min = intIn(s.min, DAY_START, DAY_END - MIN_PER_TICK, DAY_START);
    W.weather = s.weather === "rain" ? "rain" : "sun";
    W.tomorrow = s.tomorrow === "rain" ? "rain" : "sun";
    W.blessed = s.blessed === true;
    const each = (arr, list, fn) => { if (Array.isArray(arr)) arr.forEach((v, i) => { if (i < list.length && Array.isArray(v)) fn(list[i], v); }); };
    each(s.plots, W.plots, (p, v) => {
        p.soil = intIn(v[0], 0, 2, 0);
        const c = intIn(v[1], -1, CROP_ORDER.length - 1, -1);
        p.crop = c >= 0 ? CROP_ORDER[c] : null;
        p.age = p.crop ? intIn(v[2], 0, CROPS[p.crop].days, 0) : 0;
    });
    each(s.trees, W.trees, (t, v) => { t.up = v[0] !== 0; t.hp = intIn(v[1], 1, 3, 3); t.regrow = intIn(v[2], 0, 10, 0); });
    each(s.rocks, W.rocks, (t, v) => { t.up = v[0] !== 0; t.hp = intIn(v[1], 1, 2, 2); });
    each(s.ores, W.ores, (t, v) => { t.up = v[0] !== 0; t.hp = intIn(v[1], 1, 3, 3); });
    if (Array.isArray(s.forage)) s.forage.forEach((v, i) => { if (i < W.forage.length) W.forage[i].up = v === 1; });
    if (s.bridge && typeof s.bridge === "object") {
        W.bridge.wood = intIn(s.bridge.wood, 0, LAYOUT.bridge.wood, 0);
        W.bridge.stone = intIn(s.bridge.stone, 0, LAYOUT.bridge.stone, 0);
        W.bridge.done = s.bridge.done === true;
    }
    if (s.shrine && typeof s.shrine === "object") {
        W.shrine.done = s.shrine.done === true;
        W.shrine.have = {};
        for (const k in SHRINE_WANTS) W.shrine.have[k] = intIn(s.shrine.have && s.shrine.have[k], 0, SHRINE_WANTS[k], 0);
    }
    return true;
}
function retryLater(e, fn) {
    const wait = e && e.code === "RATE_LIMITED" ? (e.retryAfterMs || 1000) + 50 : 5000;
    gdmp.time.after(wait, fn);
}
function saveFarmer(f, why) {
    if (!DATA || !f.loaded) return;
    f.dirty = false;
    const key = farmerKey(f);
    farmersDb.set(key, farmerSave(f), f.userId ? { users: [f.userId] } : undefined)
        .then(w => { if (why) gdmp.log(`MEADOW saved ${f.name} (${why}): ${key} v${w.version}, ${f.gold}g`); })
        .catch(e => { f.dirty = true; gdmp.log(`MEADOW saving ${f.name} failed: ${e.code} -- retrying`); retryLater(e, () => { if (f.dirty) saveFarmer(f, why); }); });
    if (f.earned > 0) fameDb.set(key, f.earned).catch(() => { /* the leaderboard waits for the next save */ });
}
function saveWorld(why) {
    if (!DATA || !farmLoaded) return;
    farmDirty = false;
    worldDb.set("farm", worldSave())
        .then(w => { if (why) gdmp.log(`MEADOW farm saved (${why}): day ${W.day}, v${w.version}`); if (why === "night") gdmp.net.broadcast("saved", { day: W.day }); })
        .catch(e => { farmDirty = true; gdmp.log(`MEADOW saving the farm failed: ${e.code} -- retrying`); retryLater(e, () => { if (farmDirty) saveWorld(why); }); });
}
function loadFarmer(f, tries) {
    if (!DATA) { f.loaded = true; return; }
    const acc = accountOf(f.id);
    if (acc && acc.userId) f.userId = String(acc.userId);
    if (!f.userId && dataEnv === "live") {          // the hub's live data: a save needs an account
        if ((tries || 0) < 4) { gdmp.time.after(1500, () => loadFarmer(f, (tries || 0) + 1)); return; }
        f.loaded = false;
        f.unsaved = true;                           // they play; nothing of it is written
        nope(f, "Sign in to GDMP to keep your farm: this time nothing is saved");
        return;
    }
    const key = farmerKey(f);
    farmersDb.get(key).then(s => {
        if (!players.has(f.id) && !saved.has(f.name)) return;
        const restored = farmerLoad(f, s);
        f.loaded = true;
        gdmp.log(`MEADOW farmer ${f.name}: ${restored ? "save restored" : "a new save"} (${key}): ${f.gold}g, energy ${f.energy}`);
        if (restored) gdmp.net.send(f.id, "feed", { text: `Welcome back, ${f.name}! Your farm was saved.` });
        sendMe(f);
        publishBoard();
    }).catch(e => {
        gdmp.log(`MEADOW loading ${f.name} failed: ${e.code} ${e.message}`);
        if ((tries || 0) < 5) retryLater(e, () => loadFarmer(f, (tries || 0) + 1));
        else { f.unsaved = true; nope(f, "Your save could not be loaded: this time nothing is saved"); }
    });
}
function publishFame() {
    if (!DATA) return;
    fameDb.top(5).then(t => Promise.all(t.entries.map(e => farmersDb.get(e.key).then(s => ({ name: s && s.name ? String(s.name).slice(0, 24) : "?", earned: e.value })))))
        .then(rows => gdmp.state.set("fame", rows))
        .catch(e => gdmp.log(`MEADOW the hall of fame could not be read: ${e.code}`));
}
if (DATA) {
    const status = tries => gdmp.data.status().then(st => {
        dataEnv = st.environment || "?";
        gdmp.log(`MEADOW saves: ${st.backend} (${dataEnv})`);
    }).catch(e => { if (tries < 6) retryLater(e, () => status(tries + 1)); else gdmp.log(`MEADOW saves: status unknown (${e.code})`); });
    status(0);
    const loadFarm = tries => worldDb.get("farm").then(s => {
        const restored = worldLoad(s);
        farmLoaded = true;
        gdmp.log(restored ? `MEADOW farm restored: day ${W.day}, ${W.plots.filter(p => p.crop).length} crop(s), bridge ${W.bridge.done ? "repaired" : W.bridge.wood + "/" + W.bridge.stone}`
                          : "MEADOW a new farm (nothing saved yet)");
        publishWorld(); publishClock(); publishGoals(); publishBoard(); publishFame();
    }).catch(e => {
        if (tries < 6) { gdmp.log(`MEADOW the farm could not be loaded yet (${e.code}): trying again`); retryLater(e, () => loadFarm(tries + 1)); return; }
        gdmp.log(`MEADOW the farm could not be loaded (${e.code}): playing a fresh one, NOT saved over the old save`);
    });
    loadFarm(0);
    gdmp.time.every(15000, () => {
        const due = [...players.values()].filter(f => f.dirty && f.loaded);
        for (const f of due) saveFarmer(f);
        if (due.length) gdmp.log(`MEADOW autosave: ${due.map(f => f.name + " " + f.gold + "g").join(", ")}`);
    });
    gdmp.time.every(20000, () => { if (farmDirty) saveWorld(); });
}

function useEnergy(f, k) {
    const need = ENERGY[k] || 0;
    if (f.energy < need) { nope(f, "Too tired... eat something (F) or go to bed"); gdmp.audio.play({ gd: "grunt01" }, { volume: 0.6 }, f.id); return false; }
    f.energy -= need;
    return true;
}

// ------------------------------------------------------------------------------------------------ actions
function act(f, msg) {
    const p = gdmp.players.get(f.id);
    if (!p || !p.position) return;
    const t = now();
    if (t - f.lastAct < 180) return;
    f.lastAct = t;
    if (f.sleeping) return;
    const slot = Number(msg.slot) | 0;
    const item = slot >= 0 && slot < SLOTS ? f.inv[slot] : null;
    const d = decide(p.position, item, worldView(), cleanFace(msg.face));
    if (!d || !d.do) { if (d && d.hint) nope(f, d.hint); return; }
    const pos = p.position;
    switch (d.do) {
        case "till": {
            if (!useEnergy(f, "till")) return;
            W.plots[d.plot].soil = 1;
            if (W.weather === "rain") W.plots[d.plot].soil = 2;
            fx("hoe", LAYOUT.plots[d.plot], { by: f.id, plot: d.plot });
            break;
        }
        case "water": {
            if (!useEnergy(f, "water")) return;
            W.plots[d.plot].soil = 2;
            fx("water", LAYOUT.plots[d.plot], { by: f.id, plot: d.plot });
            break;
        }
        case "plant": {
            const crop = ITEMS[item.id].crop;
            takeSlot(f, slot, 1);
            Object.assign(W.plots[d.plot], { crop, age: 0 });
            fx("plant", LAYOUT.plots[d.plot], { by: f.id, plot: d.plot });
            break;
        }
        case "harvest": {
            const pl = W.plots[d.plot], crop = pl.crop;
            const n = crop === "strawberry" ? rnd(2, 3) : crop === "potato" ? rnd(1, 2) : 1;
            if (!canAdd(f, crop, n)) { nope(f, "Your backpack is full"); return; }
            add(f, crop, n);
            gain(f, crop, n);
            const c = CROPS[crop];
            if (c.regrow) pl.age = c.days - c.regrow; else { pl.crop = null; pl.age = 0; }
            fx("harvest", LAYOUT.plots[d.plot], { by: f.id, plot: d.plot, what: ITEMS[crop].name });
            gdmp.log(`MEADOW ${f.name} harvested ${n} (plot ${d.plot})`);
            break;
        }
        case "forage": {
            const kind = LAYOUT.forage[d.i].kind;
            if (!canAdd(f, kind, 1)) { nope(f, "Your backpack is full"); return; }
            W.forage[d.i].up = false;
            add(f, kind, 1);
            gain(f, kind, 1);
            fx("forage", LAYOUT.forage[d.i], { by: f.id, i: d.i });
            break;
        }
        case "chop": {
            const tr = W.trees[d.i];
            if (!canAdd(f, "wood", 9)) { nope(f, "Your backpack is full"); return; }
            if (!useEnergy(f, "chop")) return;
            tr.hp -= 1;
            if (tr.hp <= 0) {
                tr.up = false; tr.hp = 3; tr.regrow = 3;
                const n = rnd(6, 9);
                add(f, "wood", n);
                gain(f, "wood", n);
                fx("treefall", LAYOUT.trees[d.i], { by: f.id, i: d.i });
            } else fx("chop", LAYOUT.trees[d.i], { by: f.id, i: d.i });
            break;
        }
        case "rock": case "ore": {
            const list = d.do === "rock" ? W.rocks : W.ores;
            const spot = (d.do === "rock" ? LAYOUT.rocks : LAYOUT.ores)[d.i];
            if (!canAdd(f, "stone", 5)) { nope(f, "Your backpack is full"); return; }
            if (!useEnergy(f, d.do)) return;
            const r = list[d.i];
            r.hp -= 1;
            if (r.hp <= 0) {
                r.up = false; r.hp = d.do === "rock" ? 2 : 3;
                const st = rnd(2, 4);
                add(f, "stone", st);
                gain(f, "stone", st);
                if (d.do === "ore" && spot.kind !== "stone") {
                    const n = spot.kind === "crystal" ? 1 : rnd(1, 3);
                    if (canAdd(f, spot.kind, n)) { add(f, spot.kind, n); gain(f, spot.kind, n); }
                }
                fx("rockbreak", spot, { by: f.id, kind: d.do, i: d.i });
            } else fx("pick", spot, { by: f.id, kind: d.do, i: d.i });
            break;
        }
        case "fish": {
            if (f.cast) return;
            if (!useEnergy(f, "fish")) return;
            const fish = pickFish();
            f.cast = { fish, at: t, wait: 1500 + Math.random() * 3500 };
            gdmp.net.send(f.id, "cast", { wait: Math.round(f.cast.wait), fish, diff: FISH[fish].diff });
            fx("cast", pos, { by: f.id });
            break;
        }
        default:
            return;   // the panels (sleep / ship / shop / bridge / shrine) are opened by the client
    }
    gdmp.log(`MEADOW ${f.name} ${d.do}${d.plot !== undefined ? " plot " + d.plot : d.i !== undefined ? " #" + d.i : ""} (energy ${f.energy})`);
    publishWorld();
    sendMe(f);
}

// ------------------------------------------------------------------------------------------------ fishing
const FISH = {
    sunfish: { w: 30, diff: 0.25 }, carp: { w: 26, diff: 0.3 }, bream: { w: 18, diff: 0.45, night: true },
    bass: { w: 12, diff: 0.6 }, catfish: { w: 6, diff: 0.8, rain: true }, ghostfish: { w: 8, diff: 0.7, night: true, only: true },
    goldcarp: { w: 2, diff: 0.95 },
};
function pickFish() {
    const night = W.min >= 20 * 60;
    const list = Object.entries(FISH).filter(([, f]) => (!f.only || night) && (!f.rain || W.weather === "rain"));
    const total = list.reduce((s, [, f]) => s + f.w * (f.night && night ? 2 : 1), 0);
    let r = Math.random() * total;
    for (const [id, f] of list) { r -= f.w * (f.night && night ? 2 : 1); if (r < 0) return id; }
    return "sunfish";
}
function landed(f, msg) {
    const c = f.cast;
    f.cast = null;
    if (!c) return;
    const p = gdmp.players.get(f.id);
    if (!msg.ok) { fx("escape", p ? p.position : LAYOUT.dock, { by: f.id }); return; }
    if (now() - c.at < c.wait + 600) { nope(f, "The fish got away"); return; }     // faster than a bite is possible
    if (!canAdd(f, c.fish, 1)) { nope(f, "Your backpack is full"); return; }
    add(f, c.fish, 1);
    gain(f, c.fish, 1);
    fx("caught", p ? p.position : LAYOUT.dock, { by: f.id, what: ITEMS[c.fish].name });
    if (c.fish === "goldcarp" || c.fish === "catfish") gdmp.net.broadcast("feed", { text: `${f.name} caught a ${ITEMS[c.fish].name}!` });
    gdmp.log(`MEADOW ${f.name} caught a ${ITEMS[c.fish].name}`);
    sendMe(f);
}

// ------------------------------------------------------------------------------------------------ panels
function nearSpot(f, spot, r) { const p = gdmp.players.get(f.id); return p && p.position && near(p.position, spot, r); }

function buy(f, msg) {
    const id = String(msg.id), n = Math.max(1, Math.min(99, Number(msg.n) | 0));
    if (!SHOP.includes(id) || !nearSpot(f, LAYOUT.shop, 80)) return;
    const cost = ITEMS[id].price * n;
    if (f.gold < cost) { nope(f, "Not enough gold"); return; }
    if (!canAdd(f, id, n)) { nope(f, "Your backpack is full"); return; }
    f.gold -= cost;
    add(f, id, n);
    gdmp.net.send(f.id, "bought", { id, n, cost });
    gdmp.log(`MEADOW ${f.name} bought ${n} ${id} for ${cost}g -> ${f.gold}g`);
    gdmp.audio.play({ gd: "buyItem01" }, { volume: 0.7 }, f.id);
    sendMe(f);
    publishBoard();
}
function ship(f, msg) {
    if (!nearSpot(f, LAYOUT.bin, 70)) return;
    let moved = 0;
    const put = (slot) => {
        const s = f.inv[slot];
        if (!s || !ITEMS[s.id].sell) return;
        const n = msg.n === "all" || msg.all ? s.n : Math.max(1, Math.min(s.n, Number(msg.n) | 0));
        const b = f.bin.find(x => x.id === s.id);
        if (b) b.n += n; else f.bin.push({ id: s.id, n });
        takeSlot(f, slot, n);
        moved += n;
    };
    if (msg.all) for (let i = 0; i < SLOTS; i++) { const s = f.inv[i]; if (s && ["crop", "forage", "fish"].includes(ITEMS[s.id].kind)) put(i); }
    else put(Number(msg.slot) | 0);
    if (moved) {
        gdmp.net.send(f.id, "shipped", { n: moved, bin: f.bin });
        gdmp.log(`MEADOW ${f.name} shipped ${moved} item(s)`);
        fx("ship", LAYOUT.bin, { by: f.id });
        sendMe(f);
    }
}
function donateBridge(f, msg) {
    if (W.bridge.done || !nearSpot(f, LAYOUT.bridge, 90)) return;
    const res = msg.res === "stone" ? "stone" : "wood";
    const need = LAYOUT.bridge[res] - W.bridge[res];
    const n = take(f, res, Math.max(0, Math.min(need, count(f, res))));
    if (!n) { nope(f, `You have no ${res}`); return; }
    W.bridge[res] += n;
    fx("donate", LAYOUT.bridge, { by: f.id });
    if (W.bridge.wood >= LAYOUT.bridge.wood && W.bridge.stone >= LAYOUT.bridge.stone) {
        W.bridge.done = true;
        gdmp.net.broadcast("feed", { text: `The OLD BRIDGE is repaired! The MINE is open (thanks ${f.name})` });
        fx("goal", LAYOUT.bridge, { by: f.id, what: "bridge" });
        gdmp.log("MEADOW the old bridge is repaired");
    }
    publishGoals();
    sendMe(f);
}
function offerShrine(f, msg) {
    if (W.shrine.done || !nearSpot(f, LAYOUT.shrine, 90)) return;
    const id = String(msg.id);
    if (!SHRINE_WANTS[id] || (W.shrine.have[id] || 0) >= SHRINE_WANTS[id]) return;
    if (!take(f, id, 1)) { nope(f, `You have no ${ITEMS[id].name}`); return; }
    W.shrine.have[id] = (W.shrine.have[id] || 0) + 1;
    fx("donate", LAYOUT.shrine, { by: f.id });
    if (Object.keys(SHRINE_WANTS).every(k => (W.shrine.have[k] || 0) >= SHRINE_WANTS[k])) {
        W.shrine.done = true;
        W.blessed = true;
        for (const g of players.values()) { g.gold += 1000; sendMe(g); }
        gdmp.net.broadcast("feed", { text: "The Hollow is BLESSED: crops grow faster, and everyone gets 1000g!" });
        fx("goal", LAYOUT.shrine, { by: f.id, what: "shrine" });
        publishClock();
        gdmp.log("MEADOW the shrine is complete");
    }
    publishGoals();
    sendMe(f);
}
function swap(f, msg) {
    const a = Number(msg.a) | 0, b = Number(msg.b) | 0;
    if (a < 0 || b < 0 || a >= SLOTS || b >= SLOTS || a === b) return;
    const s = f.inv[a];
    f.inv[a] = f.inv[b];
    f.inv[b] = s;
    sendMe(f);
}
function eat(f, msg) {
    const slot = Number(msg.slot) | 0;
    const s = f.inv[slot];
    if (!s || !ITEMS[s.id].energy) { nope(f, "You can't eat that"); return; }
    if (f.energy >= f.max) { nope(f, "You are full of energy"); return; }
    takeSlot(f, slot, 1);
    f.energy = Math.min(f.max, f.energy + ITEMS[s.id].energy);
    gdmp.net.send(f.id, "ate", { id: s.id, energy: ITEMS[s.id].energy });
    sendMe(f);
}

// ------------------------------------------------------------------------------------------------ the day
function sleep(f, on) {
    if (on && !nearSpot(f, LAYOUT.door, 70)) return;
    f.sleeping = !!on;
    publishSleep();
    const here = [...players.values()].filter(g => g.online);
    if (here.length && here.every(g => g.sleeping)) endDay("sleep");
}
let ending = false;
function endDay(why) {
    if (ending) return;
    ending = true;
    const day = W.day;
    // the night: shipping, growth, regrowth, the next morning's weather
    for (const f of players.values()) {
        const lines = f.bin.map(b => ({ id: b.id, n: b.n, each: ITEMS[b.id].sell, total: ITEMS[b.id].sell * b.n }));
        const total = lines.reduce((s, l) => s + l.total, 0);
        f.gold += total;
        f.earned += total;
        f.shipped += total;
        f.bin = [];
        const passedOut = why === "late" && !f.sleeping;
        f.energy = passedOut ? Math.round(f.max * 0.6) : f.max;
        f.sleeping = false;
        if (f.online) gdmp.net.send(f.id, "summary", { day, lines, total, gold: f.gold, passedOut, tomorrow: W.tomorrow });
        if (total) gdmp.log(`MEADOW ${f.name} was paid ${total}g for the bin -> ${f.gold}g`);
    }
    for (const p of W.plots) {
        if (p.crop && p.soil === 2) p.age += W.blessed ? 2 : 1;
        if (p.crop && CROPS[p.crop] && p.age > CROPS[p.crop].days) p.age = CROPS[p.crop].days;
        if (p.soil === 2) p.soil = 1;
        if (!p.crop && p.soil === 1 && Math.random() < 0.08) p.soil = 0;      // untended soil turns back to grass now and then
    }
    for (const t of W.trees) if (!t.up && --t.regrow <= 0) { t.up = true; t.hp = 3; }
    for (const r of W.rocks) if (!r.up && Math.random() < 0.35) { r.up = true; r.hp = 2; }
    for (const o of W.ores) if (!o.up && Math.random() < 0.5) { o.up = true; o.hp = 3; }
    for (const fo of W.forage) fo.up = Math.random() < 0.55;
    W.day += 1;
    W.min = DAY_START;
    W.weather = W.tomorrow;
    W.tomorrow = Math.random() < 0.22 ? "rain" : "sun";
    if (W.weather === "rain") for (const p of W.plots) if (p.soil === 1) p.soil = 2;
    publishWorld();
    publishClock();
    publishSleep();
    publishBoard();
    for (const f of players.values()) sendMe(f);
    gdmp.log(`MEADOW day ${day} ended (${why}) -> day ${W.day}, ${W.weather}`);
    saveWorld("night");
    for (const f of players.values()) saveFarmer(f, "night");
    publishFame();
    ending = false;
}
gdmp.time.every(TICK_MS, () => {
    if (![...players.values()].some(f => f.online)) return;        // no one here: the clock waits
    if (ending || !farmLoaded) return;
    farmDirty = true;
    W.min += MIN_PER_TICK;
    if (W.min >= DAY_END) { gdmp.net.broadcast("feed", { text: "It's 2:00 am... everyone passed out!" }); endDay("late"); return; }
    if (W.min === 24 * 60) gdmp.net.broadcast("feed", { text: "It's getting late... go to bed (the farmhouse door)" });
    publishClock();
});

// ------------------------------------------------------------------------------------------------ players, messages
gdmp.players.onSpawn(p => {
    let f = players.get(p.id);
    if (!f) {
        const back = saved.get(p.name);
        f = back || newFarmer(p.id, p.name);
        f.id = p.id;
        f.online = true;
        saved.delete(p.name);
        players.set(p.id, f);
        gdmp.log(`MEADOW farmer ${p.name} (#${p.id}) arrived: ${f.gold}g`);
        if (!back) loadFarmer(f, 0);       // P93: their saved farm life (a farmer back in this session already has it)
    }
    f.online = true;
    sendMe(f);
    publishSleep();
    publishBoard();
});
gdmp.players.onLeave(p => {
    const f = players.get(p.id);
    if (!f) return;
    f.online = false;
    f.sleeping = false;
    f.cast = null;
    players.delete(p.id);
    saved.set(f.name, f);
    saveFarmer(f, "left");
    publishSleep();
    publishBoard();
    const here = [...players.values()].filter(g => g.online);
    if (here.length && here.every(g => g.sleeping)) endDay("sleep");
});

gdmp.net.onMessage(m => {
    const f = players.get(m.from);
    if (!f) return;
    const d = m.data || {};
    if (DATA && !f.loaded && !f.unsaved && m.channel !== "hello") { nope(f, "Loading your farm..."); return; }   // P93: the save first
    switch (m.channel) {
        case "act": act(f, d); break;
        case "eat": eat(f, d); break;
        case "landed": landed(f, d); break;
        case "buy": buy(f, d); break;
        case "ship": ship(f, d); break;
        case "bridge": donateBridge(f, d); break;
        case "offer": offerShrine(f, d); break;
        case "swap": swap(f, d); break;
        case "sleep": sleep(f, !!d.on); break;
        case "hello": sendMe(f); break;
    }
});

publishWorld();
publishClock();
publishGoals();
publishSleep();
publishBoard();
gdmp.log(`MEADOW server ready, api ${gdmp.version}: ${LAYOUT.plots.length} plots, ${LAYOUT.trees.length} trees, ${LAYOUT.rocks.length} rocks, ` +
         `${LAYOUT.ores.length} ores, ${LAYOUT.forage.length} forage spots; a day = ${((DAY_END - DAY_START) / MIN_PER_TICK) * TICK_MS / 60000} min`);
