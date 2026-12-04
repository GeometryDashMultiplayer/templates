// MEADOW's item icons: 16 x 16 pixel art drawn here (no image files), one letter per pixel. 'C' = the template colour.
(function () {
  var PAL = {
    K: '#2b1a10', W: '#b07b45', w: '#7a4f2a', S: '#d3d8de', s: '#8b929c', L: '#f2f6fa',
    B: '#5b8fd6', b: '#3d6aa8', c: '#a8cdf2', G: '#5fbf4a', g: '#3a8a34', h: '#9be07a',
    R: '#e04848', r: '#a02c38', P: '#f08fb0', O: '#f29a38', o: '#c46a1a', Y: '#ffd75e', y: '#d9a62e',
    T: '#efe0b4', t: '#c9b27a', N: '#a8723f', n: '#6e4a28', U: '#9a5ad8', u: '#6a3aa8', V: '#d4b0f5',
    X: '#a2a6ae', x: '#6a6e78', Z: '#d4d8de', F: '#fffaf0', D: '#3c2a1a', E: '#e8c070'
  };
  var G = {};
  G.hoe = ['..............K.', '.............KWK', '............KWK.', '...........KWK..', '..........KWK...', '.........KWK....',
    '........KWK.....', '.......KWK......', '......KWK.......', '.....KwK........', '..KKKKwK........', '.KSSSSKK........',
    'KSLSSSK.........', 'KsSSSK..........', '.KssK...........', '..KK............'];
  G.can = ['................', '................', '....KKKKKK......', '...K......K.....', '...K......K.....', '..KKKKKKKKKK....',
    '..KBBcBBBBBK..KK', '..KBBcBBBBBBKKcK', '..KBBBBBBBBBBBK.', '..KBBBBBBBBBBK..', '..KBBBBBBBBBK...', '..KbbbbbbbbbK...',
    '..KbbbbbbbbbK...', '...KKKKKKKKK....', '................', '................'];
  G.axe = ['................', '..........KK....', '.........KSSK...', '........KSLSSK..', '.......KWKSSSSK.', '......KWK.KSSSK.',
    '.....KWK...KsK..', '....KWK.....K...', '...KWK..........', '..KWK...........', '.KwK............', 'KwK.............',
    'KK..............', '................', '................', '................'];
  G.pick = ['................', '...KKKKKKKKKK...', '..KSSSLSSSSSSK..', '.KSsKKKKKKKKsSK.', '.KSK...KWK..KSK.', '.KK....KWK...KK.',
    '.......KWK......', '.......KWK......', '.......KWK......', '.......KWK......', '.......KWK......', '.......KWK......',
    '.......KwK......', '.......KKK......', '................', '................'];
  G.rod = ['..............K.', '.............KWK', '............KWK.', '...........KWK.Z', '..........KWK..Z', '.........KWK...Z',
    '........KWK....Z', '.......KwK.....Z', '......KrrK.....Z', '.....KrrK......Z', '....KWK.......KR', '...KWK........KR',
    '..KWK.........K.', '.KwK............', '.KK.............', '................'];
  G.packet = ['................', '...KKKKKKKKKK...', '..KTTTTTTTTTTK..', '..KtKKKKKKKKtK..', '..KTKFFFFFFKTK..', '..KTKFFCCFFKTK..',
    '..KTKFCCCCFKTK..', '..KTKFFCCFFKTK..', '..KTKFFggFFKTK..', '..KTKKKKKKKKTK..', '..KTTTTTTTTTTK..', '..KTtTtTtTtTTK..',
    '..KTTTTTTTTTTK..', '..KttttttttttK..', '...KKKKKKKKKK...', '................'];
  G.parsnip = ['.......g.g......', '......gGgGg.....', '.....gGhGGg.....', '......gGGg......', '.....KKKKKK.....', '....KTTTTTtK....',
    '....KTFTTTtK....', '....KTTTTTtK....', '.....KTTTtK.....', '.....KTTTtK.....', '......KTtK......', '......KTtK......',
    '.......KK.......', '.......K........', '................', '................'];
  G.potato = ['................', '................', '................', '....KKKKKK......', '...KNNNNNNKK....', '..KNNnNNNNNNK...',
    '..KNNNNNNnNNNK..', '.KNNNNNNNNNNNK..', '.KNnNNNNNNNNNnK.', '.KNNNNNNnNNNNNK.', '..KNNNNNNNNNNK..', '..KnNNNNNNNNnK..',
    '...KKnnnnnnKK...', '.....KKKKKK.....', '................', '................'];
  G.cauliflower = ['................', '......KKKK......', '....KKFFFFKK....', '...KFFFZFFFFK...', '..KFFZFFFFZFFK..', '..KFFFFFZFFFFK..',
    '.KgFFZFFFFFFgK..', '.KggFFFFZFFggK..', 'KgGggFFFFFggGgK.', 'KgGGgggggggGGgK.', '.KgGGgGGGGgGGK..', '..KKgGGGGGgKK...',
    '....KKKKKKK.....', '................', '................', '................'];
  G.strawberry = ['......g..g......', '.....gGggGg.....', '......gGGg......', '....KKKgKKK.....', '...KRRRRRRRK....', '..KRRYRRRYRRK...',
    '..KRRRRRRRRRK...', '..KRYRRRYRRRK...', '...KRRRRRRRK....', '...KRRRYRRRK....', '....KRRRRRK.....', '.....KRRRK......',
    '......KKK.......', '................', '................', '................'];
  G.pumpkin = ['................', '.......KK.......', '......KgK.......', '....KKKgKKK.....', '...KOOOoOOOK....', '..KOOOOoOOOOK...',
    '.KOOOoOOOoOOOK..', '.KOYOoOOOoOOOK..', '.KOOOoOOOoOOOK..', '.KOOOoOOOoOOoK..', '.KoOOoOOOoOOoK..', '..KooOoOoOooK...',
    '...KKKKKKKKK....', '................', '................', '................'];
  G.mush = ['................', '................', '.....KKKKKK.....', '...KKCCCCCCKK...', '..KCCFCCCCFCCK..', '..KCCCCCFCCCCK..',
    '.KCFCCCCCCCFCCK.', '.KKKKKKKKKKKKKK.', '......KFFK......', '......KFFK......', '......KFZK......', '.....KFFFZK.....',
    '.....KKKKKK.....', '................', '................', '................'];
  G.berry = ['................', '.......gg.......', '......gGGg......', '.......gg.......', '....KKK..KKK....', '...KPPPKKPPPK...',
    '...KPFPPKPFPK...', '...KPPPPKPPPK...', '....KKKPPKKK....', '......KPPPK.....', '.....KPFPPPK....', '.....KPPPPPK....',
    '......KKKKK.....', '................', '................', '................'];
  G.leek = ['......K..K......', '.....KgKKgK.....', '.....KgGKGgK....', '......KgGGK.....', '......KGgGK.....', '......KGhGK.....',
    '......KhFhK.....', '......KFFFK.....', '......KFZFK.....', '......KFFFK.....', '......KFFZK.....', '.....KFFFFFK....',
    '.....KZ.Z.ZK....', '......K.K.K.....', '................', '................'];
  G.fish = ['................', '................', '................', '.....KKKKK......', '...KKCCCCCKK..KK', '..KCCCCCCCCCKKCK',
    '.KCFKCCCCCCCCCCK', '.KCKKCCCCCCCCCK.', '.KCCCCCCCCCCCCCK', '..KCCCCCCCCCKKCK', '...KKCCCCCKK..KK', '.....KKKKK......',
    '................', '................', '................', '................'];
  G.wood = ['................', '................', '................', '..KKKKKKKKKKK...', '.KWWWWWWWWWKTK..', '.KwWWWwWWWKTtTK.',
    '.KWWWWWWwWKtTtK.', '.KWwWWWWWWKTtTK.', '.KWWWwWWWWKTTTK.', '..KKKKKKKKKKKK..', '................', '..KKKKKKKKKKK...',
    '.KWWWWwWWWWKTK..', '.KwWWWWWWwKTtTK.', '..KKKKKKKKKKKK..', '................'];
  G.stone = ['................', '................', '................', '................', '.....KKKKK......', '...KKXXXXXKK....',
    '..KXXZXXXXXXK...', '.KXXXXXXxXXXXK..', '.KXZXXXXXXXXXK..', '.KXXXXxXXXXXxK..', '..KxXXXXXXXxK...', '...KKxxxxxKK....',
    '.....KKKKK......', '................', '................', '................'];
  G.ore = ['................', '................', '................', '................', '.....KKKKK......', '...KKXXXXXKK....',
    '..KXXCCXXXXXK...', '.KXXXCXXxCCXXK..', '.KXZXXXXXCXXXK..', '.KXCCXxXXXXXxK..', '..KxCXXXXCCxK...', '...KKxxxxxKK....',
    '.....KKKKK......', '................', '................', '................'];
  G.crystal = ['................', '.......K........', '......KVK.......', '......KVUK..K...', '..K..KVVUK.KVK..', '.KVK.KVVUK.KVUK.',
    '.KVUKKVVUUKKVUK.', '.KVVUKVVUUKVVUK.', '..KVUKVVUUKVUK..', '..KVVUVVVUUVUK..', '...KVVVVUUUUK...', '...KuuuuuuuuK....',
    '....KKKKKKKK....', '................', '................', '................'];
  G.coin = ['................', '.....KKKKKK.....', '...KKYYYYYYKK...', '..KYYEYYYYYYyK..', '..KYEYYKKYYYyK..', '.KYYYYKYYKYYYyK.',
    '.KYYYYKYYYYYYyK.', '.KYYYYYKKYYYYyK.', '.KYYYYYYYKYYYyK.', '.KYYYYKYYKYYYyK.', '..KYYYYKKYYYyK..', '..KyYYYYYYYyyK..',
    '...KKyyyyyyKK...', '.....KKKKKK.....', '................', '................'];
  G.bag = ['................', '.....KKKKKK.....', '....KW....WK....', '....KW....WK....', '..KKKKKKKKKKKK..', '.KNNNNNNNNNNNNK.',
    '.KNNNNNNNNNNNNK.', '.KNNNKKKKKKNNNK.', '.KNNNKYYYYKNNNK.', '.KNNNKKKKKKNNNK.', '.KNNNNNNNNNNNNK.', '.KnNNNNNNNNNNnK.',
    '.KnnnnnnnnnnnnK.', '..KKKKKKKKKKKK..', '................', '................'];
  G.bolt = ['................', '.........KKK....', '........KYYK....', '.......KYYK.....', '......KYYK......', '.....KYYKKKK....',
    '....KYYYYYYK....', '....KKKKYYK.....', '.......KYYK.....', '......KYYK......', '......KYK.......', '.....KYK........',
    '.....KK.........', '................', '................', '................'];
  G.sun = ['.......Y........', '..Y....Y....Y...', '...Y.......Y....', '.....KKKKK......', '....KYYYYYK.....', '...KYYFYYYYK....',
    'YY.KYYYYYYYK.YY.', '...KYYYYYYYK....', '...KYYYYYYyK....', '....KYYYyyK.....', '.....KKKKK......', '...Y.......Y....',
    '..Y....Y....Y...', '.......Y........', '................', '................'];
  G.moon = ['................', '......KKKK......', '....KKVVVK......', '...KVVVKK.......', '..KVVVK.........', '..KVVK..........',
    '..KVVK..........', '..KVVK.......K..', '..KVVVK....KKVK.', '...KVVVKKKKVVK..', '....KKVVVVVKK...', '......KKKKK.....',
    '................', '................', '................', '................'];
  G.rain = ['................', '.....KKKK.......', '...KKZZZZKKK....', '..KZZZZZZZZZK...', '.KZZZZZZZZZZZK..', '.KZZZZZZZZZZZK..',
    '..KKKKKKKKKKK...', '................', '..c...c...c.....', '.c...c...c......', '................', '....c...c...c...',
    '...c...c...c....', '................', '................', '................'];

  var TPL = {
    seed_parsnip: ['packet', '#f2e2aa'], seed_potato: ['packet', '#b88a52'], seed_cauliflower: ['packet', '#f4f4ea'],
    seed_strawberry: ['packet', '#e84860'], seed_pumpkin: ['packet', '#f29a38'],
    mushroom: ['mush', '#e04848'], purple: ['mush', '#a05ae0'],
    sunfish: ['fish', '#f0c040'], carp: ['fish', '#9a9a70'], bream: ['fish', '#b0b4bc'], bass: ['fish', '#6a9a50'],
    catfish: ['fish', '#7a6a5a'], ghostfish: ['fish', '#dceaf4'], goldcarp: ['fish', '#ffcc33'],
    copper: ['ore', '#e2843a'], iron: ['ore', '#e8ecf4']
  };
  var cache = {};
  window.MEADOW_ICON = function (id) {
    if (cache[id]) return cache[id];
    var t = TPL[id], grid = G[t ? t[0] : id], tint = t ? t[1] : null;
    if (!grid) return '';
    var cv = document.createElement('canvas');
    cv.width = 16; cv.height = 16;
    var cx = cv.getContext('2d');
    for (var y = 0; y < 16; y++) {
      var row = grid[y] || '';
      for (var x = 0; x < 16; x++) {
        var ch = row.charAt(x);
        if (!ch || ch === '.' || ch === ' ') continue;
        cx.fillStyle = ch === 'C' ? tint : (PAL[ch] || '#ff00ff');
        cx.fillRect(x, y, 1, 1);
      }
    }
    return (cache[id] = cv.toDataURL());
  };
  window.MEADOW_NAMES = {
    hoe: 'Hoe', can: 'Watering Can', axe: 'Axe', pick: 'Pickaxe', rod: 'Fishing Rod',
    seed_parsnip: 'Parsnip Seeds', seed_potato: 'Potato Seeds', seed_cauliflower: 'Cauliflower Seeds',
    seed_strawberry: 'Strawberry Seeds', seed_pumpkin: 'Pumpkin Seeds', parsnip: 'Parsnip', potato: 'Potato',
    cauliflower: 'Cauliflower', strawberry: 'Strawberry', pumpkin: 'Pumpkin', mushroom: 'Common Mushroom',
    purple: 'Purple Mushroom', berry: 'Salmonberry', leek: 'Wild Leek', wood: 'Wood', stone: 'Stone', copper: 'Copper Ore',
    iron: 'Iron Ore', crystal: 'Amethyst', sunfish: 'Sunfish', carp: 'Carp', bream: 'Bream', bass: 'Largemouth Bass',
    catfish: 'Catfish', ghostfish: 'Ghostfish', goldcarp: 'Golden Carp'
  };
  // the page scales its design size to the view (CEF draws at the screen's own pixels)
  window.MEADOW_FIT = function (designW) {
    function fit() { document.documentElement.style.zoom = String(window.innerWidth / designW); }
    window.addEventListener('resize', fit);
    fit();
  };
  window.MEADOW_LISTEN = function (fn) {
    if (!window.gdmp || typeof gdmp.onMessage !== 'function') return;
    gdmp.onMessage(function (text) { var m; try { m = JSON.parse(text); } catch (e) { return; } fn(m); });
    gdmp.postMessage(JSON.stringify({ t: 'ready', page: document.body.getAttribute('data-page') }));
  };
  window.MEADOW_SEND = function (o) { if (window.gdmp && gdmp.postMessage) gdmp.postMessage(JSON.stringify(o)); };
})();
