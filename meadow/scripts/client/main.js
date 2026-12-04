// MEADOW -- the CLIENT: this player's farm life.
//   * the world: the server's state (plots, trees, rocks, ores, forage, the bridge, the clock) shown in THIS game's level
//     with GD's own toggle / colour / move triggers (gdmp.level.spawn of the groups make_meadow.py wrote) -- re-applied
//     after any level reset; the day / night light fades with the clock; ghosts and fireflies come out at night
//   * the screen (CEF pages in ui/): the clock + gold + energy (top right), the hotbar + what E does here (bottom), item
//     toasts (top left), the panels (shop, shipping bin, backpack, bed, bridge, shrine), the fishing game, the night
//   * keys: WASD / arrows walk (GDMP's free movement), 1-9 pick a hotbar slot, E use / interact, F eat; the mouse clicks
//     the panels
//   * sound: every action, footsteps, day / night music, birds / crickets / rain, the pond, the Hollow, the mine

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

const S = k => gdmp.state.get(k);
const now = () => gdmp.time.now();
const meId = () => { const p = gdmp.players.list().find(q => q.isLocal); return p ? p.id : 0; };
const myPos = () => { const id = meId(); const p = id ? gdmp.players.get(id) : null; return p && p.position ? p.position : null; };
const hasLevel = typeof gdmp.level !== "undefined" && !!gdmp.level.spawn;
const player = typeof gdmp.player !== "undefined" ? gdmp.player : null;
gdmp.log("MEADOW client ready, api " + gdmp.version + ", movement " + (player && player.getMovement ? JSON.stringify(player.getMovement()) : "?"));

// ------------------------------------------------------------------------------------------------ sound
const SND = n => "sounds/" + n + ".ogg";
function snd(name, opts) { try { gdmp.audio.play(SND(name), opts || {}); } catch (e) { /* no audio */ } }
function sndAt(name, at, opts) { snd(name, Object.assign({ at: { x: at.x, y: at.y }, range: 520 }, opts || {})); }
let music = null, amb = null, rain = false, ambStarted = false;
function setMusic(m) {
    if (m === music) return;
    music = m;
    try { gdmp.audio.stop("music"); } catch (e) { /* */ }
    if (m) snd("music_" + m, { loop: true, id: "music", volume: m === "day" ? 0.42 : 0.5 });
}
function setAmbience(a, wet) {
    if (a !== amb) {
        amb = a;
        try { gdmp.audio.stop("amb"); } catch (e) { /* */ }
        snd("amb_" + a, { loop: true, id: "amb", volume: a === "day" ? 0.35 : 0.45 });
    }
    if (wet !== rain) {
        rain = wet;
        try { gdmp.audio.stop("rain"); } catch (e) { /* */ }
        if (wet) snd("amb_rain", { loop: true, id: "rain", volume: 0.5 });
    }
}
function startPlaces() {
    if (ambStarted) return;
    ambStarted = true;
    snd("amb_water", { loop: true, id: "pond", volume: 0.8, at: LAYOUT.pond, range: 520 });
    snd("amb_water", { loop: true, id: "river1", volume: 0.45, at: LAYOUT.mainBridge, range: 380 });
    snd("amb_water", { loop: true, id: "river2", volume: 0.45, at: { x: LAYOUT.bridge.x, y: LAYOUT.bridge.y + 60 }, range: 380 });
    snd("amb_hollow", { loop: true, id: "hollow", volume: 0.9, at: { x: LAYOUT.shrine.x, y: LAYOUT.shrine.y - 260 }, range: 760 });
    snd("amb_mine", { loop: true, id: "mine", volume: 0.9, at: { x: 285, y: LAYOUT.y0 + 37 * 30 + 105 }, range: 620 });
}

// ------------------------------------------------------------------------------------------------ the world, shown here
let world = { plots: "", trees: "", rocks: "", ores: "", forage: "", bridge: {}, shrine: {} };
function readWorld() {
    const w = S("world") || {};
    world = { plots: S("plots") || "", trees: w.trees || "", rocks: w.rocks || "", ores: w.ores || "", forage: w.forage || "",
              bridge: S("bridge") || {}, shrine: S("shrine") || {} };
}
const shown = new Map();      // key -> what is shown now ("" = nothing)
const queue = [];             // groups to spawn (paced: GDMP takes 64 per frame at most)
let lightNow = null, levelReady = false, applied = 0;
function q(g) { if (g) queue.push(g); }
function choose(key, options, name) {          // options: name -> a visual's SHOW group (its HIDE group = SHOW + 1)
    const cur = shown.has(key) ? shown.get(key) : "";
    if (cur === name) return;
    if (cur && options[cur]) q(options[cur] + 1);
    if (name && options[name]) q(options[name]);
    shown.set(key, name);
}
function onOff(key, vis, on) { choose(key, { on: vis }, on ? "on" : ""); }
function applyWorld() {
    if (!levelReady) return;
    LAYOUT.plots.forEach((p, i) => {
        const soil = world.plots[i * 2] || "0", c = cropOf(world.plots[i * 2 + 1]);
        onOff("p" + i + "t", p.g.till, soil !== "0");
        onOff("p" + i + "w", p.g.wet, soil === "2");
        choose("p" + i + "c", p.g, c ? (c.stage === 0 ? "seed" : c.stage === 1 ? "sprout" : c.stage === 2 ? "young" : c.crop) : "");
    });
    LAYOUT.trees.forEach((t, i) => choose("t" + i, t.g, world.trees[i] === "0" ? "stump" : "full"));
    LAYOUT.rocks.forEach((r, i) => onOff("r" + i, r.g.full, world.rocks[i] !== "0"));
    LAYOUT.ores.forEach((r, i) => onOff("o" + i, r.g.full, world.ores[i] !== "0"));
    LAYOUT.forage.forEach((r, i) => onOff("f" + i, r.g.full, world.forage[i] === "1"));
    const B = LAYOUT.bridge.g;
    choose("bridge", { broken: B.broken, fixed: B.fixed }, world.bridge.done ? "fixed" : "broken");
    if (world.bridge.done && !shown.get("bridgeOpen")) { q(B.open); shown.set("bridgeOpen", "on"); }
    applyLight(false);
}
function phaseOf(min) {
    if (min < 7 * 60) return "dawn";
    if (min < 18 * 60) return "day";
    if (min < 20 * 60) return "dusk";
    if (min < 24 * 60) return "night";
    return "late";
}
function applyLight(fade) {
    const c = S("clock");
    if (!c || !levelReady) return;
    const ph = phaseOf(c.min);
    const light = c.weather === "rain" && (ph === "day" || ph === "dawn") ? "rain" : ph;
    if (light !== lightNow) {
        const L = LAYOUT.light[light];
        q(lightNow === null || !fade ? L.now : L.fade);
        lightNow = light;
    }
    onOff("night", LAYOUT.nightLife, ph === "night" || ph === "late");
    setMusic(ph === "night" || ph === "late" ? "night" : ph === "dusk" ? "night" : "day");
    setAmbience(ph === "night" || ph === "late" ? "night" : "day", c.weather === "rain" && ph !== "night" && ph !== "late");
}
function resetLevel(why) {
    shown.clear();
    queue.length = 0;
    lightNow = null;
    levelReady = true;
    readWorld();
    applyWorld();
    gdmp.log(`MEADOW level state re-applied (${why}): ${queue.length} group(s) queued`);
    startPlaces();
}
gdmp.players.onSpawn(p => { if (p.isLocal) gdmp.time.after(450, () => resetLevel("joining")); });
gdmp.players.onRespawn(p => { if (p.isLocal) gdmp.time.after(150, () => resetLevel("a respawn")); });
gdmp.state.onChanged(c => {
    if (["plots", "world", "bridge", "shrine"].includes(c.key)) { readWorld(); applyWorld(); }
    if (c.key === "plots") {
        const p = world.plots;
        let t = 0, w = 0, k = 0, r = 0;
        for (let i = 0; i < p.length; i += 2) { if (p[i] !== "0") t++; if (p[i] === "2") w++; const cc = cropOf(p[i + 1]); if (cc) { k++; if (cc.stage === 3) r++; } }
        gdmp.log(`MEADOW plots: ${t} tilled, ${w} watered, ${k} crop(s), ${r} ready`);
    }
    if (c.key === "clock") { applyLight(true); post(views.top, Object.assign({ t: "clock" }, c.value)); }
    if (c.key === "sleep" && panel.mode === "sleep") postPanelData({ sleep: c.value });
    if ((c.key === "bridge" && panel.mode === "bridge") || (c.key === "shrine" && panel.mode === "shrine")) postPanelData(panelData(panel.mode));
});

// ------------------------------------------------------------------------------------------------ the screen (CEF)
// GDMP gives a game 4 web pages (one is its own diagnostic page): two stay (the top strip, the hotbar), and ONE modal
// slot holds whichever of the panel / the fishing game / the night is open (created when needed, destroyed after).
const views = {};
const modal = { kind: null, key: null, view: null, ready: false, pending: [], want: null, rect: null, tries: 0 };
let screen = null;
function post(v, o) { if (v) try { v.postMessage(JSON.stringify(o)); } catch (e) { /* */ } }
function mkView(name, x, y, w, h, quiet) {
    const v = gdmp.web.create({ url: "gdmp://experience/meadow/" + name + ".html", x: Math.round(x), y: Math.round(y), width: Math.round(w),
                                height: Math.round(h), transparent: true });
    if (!v) { if (!quiet) gdmp.log("MEADOW web view refused: " + name + " (retrying)"); return null; }
    v.onLoad(ev => gdmp.log(`MEADOW page ${name} ${ev.ok ? "loaded" : "FAILED: " + ev.error}`));
    v.onMessage(ev => onPage(name, ev.text));
    return v;
}
function buildViews() {
    if (views.top || typeof gdmp.web === "undefined" || typeof gdmp.ui === "undefined") return;
    screen = gdmp.ui.screen();
    if (!screen) return;
    const W = screen.width, H = screen.height;
    views.top = mkView("top", 0, 0, W, 90);
    views.bar = mkView("bar", (W - 330) / 2, H - 64, 330, 62);
    gdmp.log(`MEADOW screen built (${W}x${H} points)`);
}
// the modal's size: the panel by mode, the fishing rod at the side, the night over everything
const PANEL_H = { shop: 250, ship: 250, bag: 200, sleep: 136, bridge: 186, shrine: 236 };
function modalRect(kind, mode) {
    const W = screen ? screen.width : 569, H = screen ? screen.height : 320;
    if (kind === "panel") { const h = PANEL_H[mode] || 250; return [(W - 360) / 2, Math.max(4, (H - 64 - h) / 2), 360, h]; }
    if (kind === "fish") return [W / 2 + 46, (H - 212) / 2 - 10, 80, 212];
    return [0, 0, W, H];
}
function openModal(kind, mode) {          // kind: panel | fish | day; the page is created now or on a later tick
    const key = kind + "/" + (mode || "");
    if (modal.key === key) return true;
    closeModal();
    Object.assign(modal, { kind, key, want: kind, rect: modalRect(kind, mode), ready: false, pending: [], tries: 0 });
    tryModal();
    return true;
}
function tryModal() {
    if (!modal.want || modal.view) return;
    const r = modal.rect;
    modal.view = mkView(modal.want, r[0], r[1], r[2], r[3], modal.tries++ > 0);
    if (!modal.view) return;              // GDMP frees a destroyed page a moment later: the next tick tries again
    modal.want = null;
    // a page under the cursor takes the click, so the strips step aside while a clickable page is open
    if (modal.kind !== "fish") {
        for (const v of [views.top, views.bar]) if (v) gdmp.web.setVisible(v, false);
        cursor(true);                      // a page to click: the mouse shows (GD hides it during play)
    }
}
function cursor(on) { if (gdmp.ui && gdmp.ui.setCursor) gdmp.ui.setCursor(on); }
function closeModal() {
    if (modal.view) try { gdmp.web.destroy(modal.view); } catch (e) { /* */ }
    if (modal.view && modal.kind !== "fish") { for (const v of [views.top, views.bar]) if (v) gdmp.web.setVisible(v, true); cursor(false); }
    Object.assign(modal, { kind: null, key: null, view: null, ready: false, pending: [], want: null });
}
function postModal(kind, o) {
    if (modal.kind !== kind) return;
    if (modal.ready && modal.view) post(modal.view, o); else modal.pending.push(o);
}
function refreshPages() {
    post(views.bar, { t: "inv", inv: me.inv.slice(0, HOTBAR) });
    post(views.bar, { t: "sel", slot: sel });
    post(views.top, Object.assign({ t: "me" }, me));
    const c = S("clock");
    if (c) post(views.top, Object.assign({ t: "clock" }, c));
    postModal("panel", { t: "me", me });
}
function onPage(name, text) {
    let m;
    try { m = JSON.parse(text); } catch (e) { return; }
    if (m.t === "ready") {
        if (name === modal.kind) { modal.ready = true; for (const o of modal.pending) post(modal.view, o); modal.pending = []; }
        else refreshPages();
        return;
    }
    switch (m.t) {
        case "select": select(m.slot); break;
        case "bag": openPanel("bag"); break;
        case "close": closePanel(); break;
        case "buy": gdmp.net.send("buy", { id: m.id, n: m.n }); break;
        case "ship": gdmp.net.send("ship", { slot: m.slot, n: m.n, all: !!m.all }); break;
        case "swap": gdmp.net.send("swap", { a: m.a, b: m.b }); snd("select", { volume: 0.5 }); break;
        case "bridge": gdmp.net.send("bridge", { res: m.res }); break;
        case "offer": gdmp.net.send("offer", { id: m.id }); break;
        case "sleep": goToBed(!!m.on); break;
        case "morning": morning(); break;
    }
}
function toast(text, cls, ms) { post(views.top, { t: "note", text, cls, ms }); }

// ------------------------------------------------------------------------------------------------ me
let me = { inv: [], gold: 0, energy: 0, max: 120, bin: 0 }, gotMe = false, sel = 0;
function select(i) {
    if (i < 0 || i >= HOTBAR) return;
    if (i !== sel) snd("select", { volume: 0.5 });
    sel = i;
    post(views.bar, { t: "sel", slot: sel });
}

// ------------------------------------------------------------------------------------------------ panels
const panel = { mode: null, at: null, inBed: false };
function panelData(mode) {
    if (mode === "shop") return { stock: SHOP.map(id => ({ id, price: ITEMS[id].price, sell: ITEMS[ITEMS[id].crop].sell })) };
    if (mode === "ship") { const prices = {}; for (const k in ITEMS) if (ITEMS[k].sell) prices[k] = ITEMS[k].sell; return { prices }; }
    if (mode === "sleep") return { sleep: S("sleep") || {}, inBed: panel.inBed };
    if (mode === "bridge") return { bridge: S("bridge") || {}, need: { wood: LAYOUT.bridge.wood, stone: LAYOUT.bridge.stone } };
    if (mode === "shrine") return { shrine: S("shrine") || { have: {} }, wants: SHRINE_WANTS };
    return {};
}
function postPanelData(d) { postModal("panel", { t: "data", data: d }); }
function openPanel(mode) {
    if (fishing || night.summary) return;
    if (panel.mode && panel.mode !== mode) panel.mode = null;
    openModal("panel", mode);
    const was = panel.mode;
    panel.mode = mode;
    panel.at = myPos();
    postModal("panel", { t: "me", me });
    postModal("panel", { t: "open", mode, data: panelData(mode) });
    if (!was) snd(mode === "sleep" ? "door" : "open", { volume: 0.7 });
    gdmp.log("MEADOW panel " + mode);
}
function closePanel() {
    if (!panel.mode) return;
    if (panel.mode === "sleep" && panel.inBed) goToBed(false);
    panel.mode = null;
    if (modal.kind === "panel") closeModal();
    snd("close", { volume: 0.6 });
}
function goToBed(on) {
    panel.inBed = on;
    if (player && player.freeze) player.freeze(on);
    gdmp.net.send("sleep", { on });
    if (panel.mode === "sleep") postPanelData({ inBed: on, sleep: S("sleep") || {} });
    if (on) snd("sleep", { volume: 0.6 });
    gdmp.log("MEADOW in bed: " + on);
}

// ------------------------------------------------------------------------------------------------ the night
const night = { summary: null };
function startNight(summary) {
    if (panel.mode) { panel.inBed = false; panel.mode = null; }
    if (fishing) { fishing = null; try { gdmp.audio.stop("reel"); } catch (e) { /* */ } }
    night.summary = Object.assign({ t: "summary" }, summary);
    openModal("day");
    postModal("day", { t: "night" });
    gdmp.time.after(1400, () => { if (night.summary) postModal("day", night.summary); });
    if (player && player.freeze) player.freeze(true);
    setMusic(null);
    snd("sleep", { volume: 0.7 });
    gdmp.log(`MEADOW night: day ${summary.day} shipped ${summary.total}g -> ${summary.gold}g`);
}
function morning() {
    if (!night.summary) return;
    if (modal.kind === "day") closeModal();
    night.summary = null;
    panel.inBed = false;
    if (player && player.freeze) player.freeze(false);
    music = null;
    applyLight(false);
    snd("morning", { volume: 0.8 });
    toast("Good morning! Day " + ((S("clock") || {}).day || "?"), "gold", 3000);
    gdmp.log("MEADOW morning");
}

// ------------------------------------------------------------------------------------------------ fishing
let fishing = null;      // {phase: wait|bite|game, ...}
function fishStart(d) {
    fishing = { phase: "wait", fish: d.fish, diff: d.diff, biteAt: now() + d.wait, hold: false };
    if (player && player.freeze) player.freeze(true);
    if (panel.mode) panel.mode = null;
    openModal("fish");
    postModal("fish", { t: "wait" });
    gdmp.time.after(380, () => snd("plop", { volume: 0.7 }));
    gdmp.log("MEADOW cast, waiting " + d.wait + " ms");
}
function fishEnd(ok, why) {
    if (!fishing) return;
    const wasGame = fishing.phase === "game";
    fishing = null;
    try { gdmp.audio.stop("reel"); } catch (e) { /* */ }
    if (modal.kind === "fish") closeModal();
    if (player && player.freeze) player.freeze(false);
    gdmp.net.send("landed", { ok });
    if (!ok) { snd("escape", { volume: 0.7 }); toast(why || "The fish got away...", "bad"); }
    gdmp.log("MEADOW fishing over: " + (ok ? "caught" : "lost") + (wasGame ? "" : " (" + why + ")"));
}
function fishTick(dt) {
    const f = fishing;
    if (!f) return;
    const t = now();
    if (f.phase === "wait" && t >= f.biteAt) {
        f.phase = "bite";
        f.biteEnds = t + 1100;
        postModal("fish", { t: "bite" });
        snd("bite", { volume: 0.9 });
        gdmp.log("MEADOW a bite!");
    } else if (f.phase === "bite" && t >= f.biteEnds) {
        fishEnd(false, "Too slow -- it got away");
    } else if (f.phase === "game") {
        const g = f.g;
        g.vb += (f.hold ? 2.6 : -2.2) * dt;
        g.bar += g.vb * dt;
        if (g.bar < 0) { g.bar = 0; g.vb = Math.abs(g.vb) * 0.35; }
        if (g.bar > 1 - g.h) { g.bar = 1 - g.h; g.vb = -Math.abs(g.vb) * 0.35; }
        if (t >= g.next) { g.target = 0.08 + Math.random() * 0.84; g.next = t + 350 + Math.random() * (1500 - 1000 * f.diff); }
        g.fish += (g.target - g.fish) * Math.min(1, dt * (1.2 + 4 * f.diff));
        const inside = g.fish >= g.bar && g.fish <= g.bar + g.h;
        g.p += (inside ? 0.30 : -0.20 - 0.12 * f.diff) * dt;
        postModal("fish", { t: "frame", bar: g.bar, h: g.h, fish: g.fish, p: g.p, in: inside });
        if (g.p >= 1) fishEnd(true);
        else if (g.p <= 0) fishEnd(false, "The line went slack...");
    }
}
function fishBite() {
    const f = fishing;
    f.phase = "game";
    f.g = { bar: 0.35, vb: 0, h: 0.30 - 0.1 * f.diff, fish: 0.5, target: 0.5, next: 0, p: 0.3 };
    postModal("fish", { t: "start", fish: f.fish });
    snd("reel", { loop: true, id: "reel", volume: 0.35 });
    gdmp.log("MEADOW hooked: hold E to keep the fish in the green bar");
}

// ------------------------------------------------------------------------------------------------ input
function interact() {
    if (night.summary) { morning(); return; }
    if (fishing) {
        if (fishing.phase === "wait") fishEnd(false, "Too early -- the fish swam off");
        else if (fishing.phase === "bite") fishBite();
        return;
    }
    if (panel.mode) { if (!(panel.mode === "sleep" && panel.inBed)) closePanel(); return; }
    const pos = myPos();
    if (!pos) return;
    const d = decide(pos, me.inv[sel], world, face);
    if (!d) return;
    if (d.hint) { snd("error", { volume: 0.4 }); toast(d.hint, "bad", 2200); return; }
    if (["sleep", "ship", "shop", "bridge", "shrine"].includes(d.do)) { openPanel(d.do); return; }
    gdmp.net.send("act", { slot: sel, face });
    gdmp.log("MEADOW act " + d.do + (d.plot !== undefined ? " plot " + d.plot : d.i !== undefined ? " #" + d.i : ""));
}
gdmp.input.onButton(b => {
    const n = b.button;
    if (n === "interact") {
        if (fishing && fishing.phase === "game") { fishing.hold = !!b.down; return; }
        if (b.down) interact();
        return;
    }
    if (!b.down) return;
    if (n.indexOf("slot") === 0) { select(Number(n.slice(4)) - 1); return; }
    if (n === "use") {
        const s = me.inv[sel];
        if (s && ITEMS[s.id].energy) gdmp.net.send("eat", { slot: sel });
        else if (s) { snd("error", { volume: 0.4 }); toast("You can't eat that", "bad", 1800); }
    }
});

// ------------------------------------------------------------------------------------------------ the server's messages
gdmp.net.onMessage(m => {
    const d = m.data || {};
    switch (m.channel) {
        case "me": {
            me = d;
            gotMe = true;
            refreshPages();
            break;
        }
        case "gain": post(views.top, { t: "gain", id: d.id, n: d.n }); snd("pickup", { volume: 0.6 }); break;
        case "nope": toast(d.why, "bad", 2400); snd("error", { volume: 0.45 }); break;
        case "bought": toast(`Bought ${d.n} ${ITEMS[d.id].name}`, "gold"); snd("coin", { volume: 0.6 }); break;
        case "shipped": toast(`Shipped ${d.n} item(s) -- paid tonight`, "gold"); break;
        case "ate": toast(`Yum! +${d.energy} energy`, "gold"); snd("eat", { volume: 0.7 }); break;
        case "cast": fishStart(d); break;
        case "summary": startNight(Object.assign({ fame: S("fame") || [] }, d)); break;
        case "saved": toast("Your farm was saved (day " + d.day + ")", "gold", 3500); gdmp.log("MEADOW the farm was saved"); break;
        case "feed": post(views.top, { t: "news", text: d.text }); snd("bite", { volume: 0.5, speed: 0.8 }); break;
        case "fx": onFx(d); break;
    }
});
function onFx(d) {
    const mine = d.by === meId();
    const at = { x: d.x, y: d.y };
    const vol = mine ? 0.9 : 0.7;
    if (d.plot !== undefined && levelReady && LAYOUT.plots[d.plot]) gdmp.time.after(60, () => q(LAYOUT.plots[d.plot].g.flash));
    switch (d.k) {
        case "hoe": sndAt("hoe", at, { volume: vol }); break;
        case "water": sndAt("water", at, { volume: vol }); break;
        case "plant": sndAt("plant", at, { volume: vol }); break;
        case "harvest": sndAt("harvest", at, { volume: vol }); break;
        case "forage": sndAt("harvest", at, { volume: vol, speed: 1.15 }); break;
        case "chop": sndAt("chop", at, { volume: vol, speed: 0.9 + Math.random() * 0.2 }); if (levelReady) q(LAYOUT.trees[d.i].g.shake); break;
        case "treefall": sndAt("treefall", at, { volume: vol }); break;
        case "pick": sndAt("pick", at, { volume: vol, speed: 0.9 + Math.random() * 0.2 }); if (levelReady) q((d.kind === "rock" ? LAYOUT.rocks : LAYOUT.ores)[d.i].g.shake); break;
        case "rockbreak": sndAt("rockbreak", at, { volume: vol }); break;
        case "cast": sndAt("cast", at, { volume: vol }); break;
        case "caught": sndAt("caught", at, { volume: vol }); if (mine) toast("You caught a " + d.what + "!", "gold", 3200); break;
        case "escape": if (!mine) sndAt("escape", at, { volume: 0.5 }); break;
        case "ship": sndAt("coin", at, { volume: vol * 0.7, speed: 0.9 }); break;
        case "donate": sndAt("pickup", at, { volume: vol, speed: 0.8 }); break;
        case "goal": snd("goal", { volume: 0.9 }); break;
    }
}

// ------------------------------------------------------------------------------------------------ every frame batch
let face = { dx: 0, dy: -1 }, firstPosAt = 0, lastPrompt = "", lastPos = null, stepAcc = 0, stepN = 0, lastT = now(), helloAt = 0, cursorPlot = -2;
gdmp.time.every(33, () => {
    const t = now();
    const dt = Math.min(0.1, (t - lastT) / 1000);
    lastT = t;
    buildViews();
    tryModal();
    // pace the level's spawns
    if (hasLevel) for (let k = 0; k < 24 && queue.length; k++) { gdmp.level.spawn(queue.shift()); applied++; }
    if (!gotMe && t - helloAt > 2000) { helloAt = t; gdmp.net.send("hello", {}); }
    fishTick(dt);
    const pos = myPos();
    if (!pos) return;
    if (!levelReady) { if (!firstPosAt) firstPosAt = t; else if (t - firstPosAt > 900) resetLevel("start"); }
    // footsteps
    if (lastPos && !fishing && !panel.inBed && !night.summary) {
        const moved = dist(pos, lastPos);
        if (moved > 0.6) {
            stepAcc += dt;
            if (stepAcc > 0.3) { stepAcc = 0; snd("step" + (1 + (stepN++ % 2)), { volume: 0.22, speed: 0.9 + Math.random() * 0.25 }); }
        } else stepAcc = 0.22;
    }
    if (lastPos) {          // the way the player faces: the last clear step
        const mx = pos.x - lastPos.x, my = pos.y - lastPos.y;
        if (Math.abs(mx) > 0.5 || Math.abs(my) > 0.5) face = Math.abs(mx) >= Math.abs(my) ? { dx: Math.sign(mx), dy: 0 } : { dx: 0, dy: Math.sign(my) };
    }
    lastPos = { x: pos.x, y: pos.y };
    // the cursor on the field: the plot in front of the player
    const pi = plotAhead(pos, face);
    if (levelReady && pi !== cursorPlot) {
        if (cursorPlot >= 0) q(LAYOUT.plots[cursorPlot].g.cursor + 1);
        if (pi >= 0) q(LAYOUT.plots[pi].g.cursor);
        cursorPlot = pi;
    }
    // a panel closes when you walk away from it
    if (panel.mode && panel.mode !== "bag" && panel.at && dist(pos, panel.at) > 70) closePanel();
    // what E does here
    let pr = { t: "prompt", text: "" };
    if (fishing) pr = { t: "prompt", key: "E", text: fishing.phase === "game" ? "HOLD to reel in" : fishing.phase === "bite" ? "NOW!" : "Wait for a bite..." };
    else if (night.summary) pr = { t: "prompt", key: "E", text: "Good morning!" };
    else if (!panel.mode) {
        const d = decide(pos, me.inv[sel], world, face);
        const s = me.inv[sel];
        if (d && d.do) pr = { t: "prompt", key: "E", text: d.prompt };
        else if (d && d.hint) pr = { t: "prompt", text: d.hint, hint: true };
        else if (s && ITEMS[s.id] && ITEMS[s.id].energy) pr = { t: "prompt", key: "F", text: `Eat the ${ITEMS[s.id].name} (+${ITEMS[s.id].energy} energy)` };
    }
    const key = JSON.stringify(pr);
    if (key !== lastPrompt) { lastPrompt = key; post(views.bar, pr); }
});
gdmp.time.every(5000, () => gdmp.log(`MEADOW status: ${applied} spawn(s) applied, ${queue.length} queued; day ${(S("clock") || {}).day} ` +
    `${(S("clock") || {}).min}; gold ${me.gold}, energy ${me.energy}; slot ${sel + 1} ${me.inv[sel] ? me.inv[sel].id : "-"}`));
