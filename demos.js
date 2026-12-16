const cells=(a,on=[],off=[])=>'<div class="cells">'+a.map((n,i)=>'<div class="cell '+(on.includes(i)?'on':'')+' '+(off.includes(i)?'off':'')+'">'+escapeHTML(n)+'</div>').join('')+'</div>';
function steps(el,frames){let i=0;el.innerHTML='<div id="frame"></div><div class="demo-controls"><button id="prev">←</button><button id="next" class="primary">Следующий шаг</button><button id="reset">Сначала</button></div>';function draw(){el.querySelector('#frame').innerHTML=frames[i]+'<p class="notice">Шаг '+(i+1)+' / '+frames.length+'</p>';el.querySelector('#prev').disabled=i===0;el.querySelector('#next').disabled=i===frames.length-1}el.querySelector('#prev').onclick=()=>{if(i>0)i--;draw()};el.querySelector('#next').onclick=()=>{if(i<frames.length-1)i++;draw()};el.querySelector('#reset').onclick=()=>{i=0;draw()};draw()}
const demos={
complex(el){el.innerHTML='<h3>Как растёт стоимость?</h3><label>Размер n: <strong id="n"></strong></label><input id="range" type="range" min="1" max="6" step="1" value="3"><div id="numbers"></div>';function draw(){let n=10**Number(el.querySelector('#range').value);el.querySelector('#n').textContent=n.toLocaleString('ru');el.querySelector('#numbers').innerHTML=[['Сумма',n],['Максимум',n-1],['Равные пары',n*(n-1)/2],['Биты показателя',Math.floor(Math.log2(n))+1]].map(([t,v])=>'<div class="mini-grid" style="grid-template-columns:1fr 1fr;margin-top:8px"><span>'+t+'</span><strong class="accent">'+v.toLocaleString('ru')+'</strong></div>').join('')}el.querySelector('#range').oninput=draw;draw()},
stack(el){let a=[],cap=4,copies=0,mode='stack',last='Добавь элемент';el.innerHTML='<h3>Стек и динамический массив</h3><div id="stackframe"></div><div class="demo-controls"><button id="push" class="primary">Push</button><button id="pop">Pop</button><button id="front">В начало</button><button id="reset">Сброс</button></div>';let seq=1;function draw(){el.querySelector('#stackframe').innerHTML=cells([...a,...Array(cap-a.length).fill('·')],a.length?[a.length-1]:[])+'<p>'+last+'</p><div class="mini-grid"><div><span>size / capacity</span>'+a.length+' / '+cap+'</div><div><span>Копирования при росте</span>'+copies+'</div></div>';el.querySelector('#push').disabled=a.length>=16;el.querySelector('#front').disabled=a.length>=16;el.querySelector('#pop').disabled=!a.length}function grow(){if(a.length===cap){copies+=a.length;cap*=2;return ' Буфер удвоен.'}return ''}el.querySelector('#push').onclick=()=>{last='Добавлен '+seq+grow();a.push(seq++);draw()};el.querySelector('#front').onclick=()=>{let old=a.length;last='Сдвиг '+old+' элементов.'+grow();a.unshift(seq++);draw()};el.querySelector('#pop').onclick=()=>{if(a.length)last='Снят последний: '+a.pop();draw()};el.querySelector('#reset').onclick=()=>{a=[];cap=4;copies=0;seq=1;last='Сброшено';draw()};draw()},
sort(el){let a=[5,2,4,1,3],f=['<h3>Пузырьковая сортировка</h3>'+cells(a)+'<p>Сравниваем соседей, больший перемещается вправо.</p>'];for(let e=a.length-1;e>0;e--){for(let i=0;i<e;i++){let x=a[i],y=a[i+1];if(x>y)[a[i],a[i+1]]=[y,x];f.push(cells(a,[i,i+1])+ '<p>'+x+' и '+y+(x>y?' — обмен.':' — порядок верный.')+'</p>')}}f.push(cells(a,[0,1,2,3,4])+'<p>Результат отсортирован.</p>');steps(el,f)},
merge(el){let a=[1,4,8],b=[2,3,9],out=[],i=0,j=0,f=[];function frame(msg){return '<h3>Слияние двух половин</h3><p>Левая</p>'+cells(a,i<a.length?[i]:[],a.map((_,k)=>k).filter(k=>k<i))+'<p>Правая</p>'+cells(b,j<b.length?[j]:[],b.map((_,k)=>k).filter(k=>k<j))+'<p>Результат</p>'+cells(out)+'<p>'+msg+'</p>'}f.push(frame('Два указателя на первых элементах.'));while(i<a.length||j<b.length){let x=j===b.length||(i<a.length&&a[i]<=b[j])?a[i++]:b[j++];out.push(x);f.push(frame('Добавили '+x+'.'))}steps(el,f)},
tree(el){el.innerHTML='<h3>Как порядок вставки меняет дерево</h3><div class="demo-controls"><button id="balanced" class="primary">Перемешанный</button><button id="ordered">Возрастающий</button></div><div id="tree"></div>';function draw(chain){let a=chain?[1,2,3,4,5,6,7]:[4,2,6,1,3,5,7],coords=chain?a.map((_,i)=>[34+i*43,24+i*28]):[[175,25],[95,83],[255,83],[55,151],[135,151],[215,151],[295,151]];let edges=coords.slice(1).map((pt,i)=>{let p=coords[chain?i:Math.floor(i/2)];return '<line class="tree-edge" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+pt[0]+'" y2="'+pt[1]+'"/>'}).join('');el.querySelector('#tree').innerHTML='<svg viewBox="0 0 350 220" role="img" aria-label="Дерево поиска">'+edges+coords.map(([x,y],i)=>'<circle class="tree-node" cx="'+x+'" cy="'+y+'" r="13"/><text class="tree-text" x="'+x+'" y="'+y+'">'+a[i]+'</text>').join('')+'</svg><div class="mini-grid"><div><span>Высота</span><strong class="stat">'+(chain?6:2)+'</strong></div><div><span>Средняя глубина</span><strong class="stat">'+(chain?'3':'1,43')+'</strong></div></div><p>'+(chain?'Каждый следующий ключ становится правым потомком.':'Этот порядок образует сбалансированный пример, случайный порядок не гарантирует идеальное дерево.')+'</p>'}el.querySelector('#balanced').onclick=()=>draw(false);el.querySelector('#ordered').onclick=()=>draw(true);draw(false)},
search(el){el.innerHTML='<h3>Пошаговый поиск</h3><label>Алгоритм<select id="alg"><option value="binary">Бинарный</option><option value="linear">Линейный</option><option value="interp">Интерполяционный</option></select></label><label>Ключ<input id="key" type="number" value="42"></label><button id="run" class="primary">Запустить</button><div id="trace"></div>';function run(){let a=[3,7,12,18,24,31,42,56],key=Number(el.querySelector('#key').value),alg=el.querySelector('#alg').value,lo=0,hi=a.length-1,frames=[],found=-1;while(lo<=hi){if(alg==='interp'&&(key<a[lo]||key>a[hi]))break;let mid=alg==='linear'?lo:alg==='binary'?Math.floor((lo+hi)/2):a[lo]===a[hi]?lo:lo+Math.floor((key-a[lo])*(hi-lo)/(a[hi]-a[lo]));frames.push(cells(a,[mid],a.map((_,i)=>i).filter(i=>i<lo||i>hi))+'<p>Проверяем индекс '+mid+': '+a[mid]+'.</p>');if(a[mid]===key){found=mid;break}if(alg==='linear'||a[mid]<key)lo=mid+1;else hi=mid-1}frames.push(cells(a,found===-1?[]:[found])+'<p>'+(found===-1?'Не найден (−1).':'Найден: индекс '+found+'.')+' Просмотрено ячеек: '+(frames.length)+'.</p>');steps(el.querySelector('#trace'),frames)}el.querySelector('#run').onclick=run;run()},
kmp(el){let t='ABABABAC',p='ABABAC',pi=[0,0,1,2,3,0],j=0,f=[];for(let i=0;i<t.length;i++){while(j&&t[i]!==p[j]){f.push('<h3>КМП</h3>'+cells([...t],[i])+'<p>Шаблон '+p+' · π='+pi.join(', ')+'</p><p>Несовпадение: j='+j+' → '+pi[j-1]+'. Индекс текста не меняется.</p>');j=pi[j-1]}if(t[i]===p[j])j++;f.push(cells([...t],[i])+'<p>Шаблон '+p+' · совпало символов: '+j+'.</p>');if(j===p.length){f.push(cells([...t],Array.from({length:p.length},(_,k)=>i-p.length+1+k))+'<p>Вхождение с индекса '+(i-p.length+1)+'.</p>');j=pi[j-1]}}steps(el,f)},
hash(el){let keys=['apple','ant','atom','bee','bird','cat','car','dog'];el.innerHTML='<h3>Распределение ключей по бакетам</h3><label>Функция<select id="hashfn"><option>Полиномиальная</option><option>Первый символ</option></select></label><label>Бакетов: <span id="cap"></span></label><input id="caprange" type="range" min="2" max="4" value="3"><div id="buckets"></div>';function draw(){let m=2**Number(el.querySelector('#caprange').value),bad=el.querySelector('#hashfn').selectedIndex===1,b=Array.from({length:m},()=>[]);for(let k of keys){let h=0;if(bad)h=k.charCodeAt(0)%m;else for(let c of k)h=(h*31+c.charCodeAt(0))%m;b[h].push(k)}el.querySelector('#cap').textContent=m;el.querySelector('#buckets').innerHTML='<p>α = '+(keys.length/m).toFixed(2)+' · максимальная цепочка '+Math.max(...b.map(x=>x.length))+'</p>'+b.map((v,i)=>'<div style="display:flex;gap:8px;align-items:center;margin:5px 0"><code style="min-width:24px">'+i+'</code>'+v.map(k=>'<span class="cell">'+k+'</span>').join('')+(v.length?'':'<span class="muted">—</span>')+'</div>').join('')}el.querySelector('#hashfn').onchange=draw;el.querySelector('#caprange').oninput=draw;draw()},
verify(el){el.innerHTML='<h3>Найди контрпример</h3><label>Введи целые числа через пробел<input id="arr" type="text" value="2 1 2 3 2"></label><button id="test" class="primary">Проверить</button><div id="res"></div>';function quick(a,fixed){if(a.length<2)return a.slice();let p=a[fixed?Math.floor(a.length/2):0];return quick(a.filter(x=>x<p),fixed).concat(fixed?a.filter(x=>x===p):[p],quick(a.filter(x=>x>p),fixed))}function draw(){let str=el.querySelector('#arr').value.trim(),a=str?str.split(/\s+/).map(Number):[];if(a.length>40||a.some(x=>!Number.isSafeInteger(x))){el.querySelector('#res').textContent='Введи до 40 целых чисел.';return}let x=quick(a,false),y=quick(a,true),ref=a.slice().sort((x,y)=>x-y);el.querySelector('#res').innerHTML='<p>Исходная версия: '+escapeHTML(x.join(', '))+'</p><p>Исправленная: '+escapeHTML(y.join(', '))+'</p><p>Эталон: '+escapeHTML(ref.join(', '))+'</p><p class="accent">'+(x.length===a.length?'На этом примере исходная версия не потеряла элементы.':'Ошибка: потеряно '+(a.length-x.length)+' элементов.')+'</p>'}el.querySelector('#test').onclick=draw;draw()},
metrics(el){el.innerHTML='<h3>Оценка детектора</h3><div class="mini-grid">'+[['tp','TP',189],['fp','FP',2],['fn','FN',0]].map(([id,t,n])=>'<label>'+t+'<input type="number" min="0" max="1000000" id="'+id+'" value="'+n+'"></label>').join('')+'</div><div id="metrics"></div>';function draw(){let [tp,fp,fn]=['tp','fp','fn'].map(id=>Math.max(0,Number(el.querySelector('#'+id).value)||0));el.querySelector('#metrics').innerHTML=[['Precision',tp/Math.max(1,tp+fp)],['Recall',tp/Math.max(1,tp+fn)]].map(([t,v])=>'<p>'+t+' <span class="stat">'+(v*100).toFixed(2)+'%</span></p><div class="bar"><i style="width:'+v*100+'%"></i></div>').join('')}el.querySelectorAll('input').forEach(x=>x.oninput=draw);draw()},
vector(el){el.innerHTML='<h3>Косинусная близость</h3><label>Угол между векторами: <span id="angle"></span>°</label><input type="range" id="a" min="0" max="180" value="35"><div id="v"></div><h3>Эксперимент LSH из ДЗ 4</h3><label>Число гиперплоскостей<select id="m"><option value="0">4</option><option value="1">8</option><option value="2">12</option><option value="3">16</option></select></label><div id="lsh"></div>';function draw(){let a=Number(el.querySelector('#a').value),r=a*Math.PI/180;el.querySelector('#angle').textContent=a;el.querySelector('#v').innerHTML='<svg viewBox="0 0 320 180" aria-label="Два вектора"><line x1="20" y1="126" x2="300" y2="126" stroke="#424638"/><line x1="160" y1="12" x2="160" y2="165" stroke="#424638"/><line x1="160" y1="126" x2="265" y2="126" stroke="#e3ff0b" stroke-width="4"/><line x1="160" y1="126" x2="'+(160+105*Math.cos(r))+'" y2="'+(126-105*Math.sin(r))+'" stroke="#ff3d96" stroke-width="4"/><circle cx="160" cy="126" r="4" fill="white"/></svg><p>cos θ = <strong class="stat">'+Math.cos(r).toFixed(3)+'</strong></p>';let i=Number(el.querySelector('#m').value),p=[96.115,73.685,64.96,60.855][i],ms=[.049186,.040535,.02376,.022132][i];el.querySelector('#lsh').innerHTML='<div class="mini-grid"><div><span>Recall@10</span><strong class="stat">'+p.toFixed(2)+'%</strong></div><div><span>Время запроса</span><strong class="stat">'+ms.toFixed(3)+' мс</strong></div></div><div class="bar"><i style="width:'+p+'%"></i></div><p class="notice">Сравнение с exact: 100% и 0,190 мс. Это измеренные значения из отчёта, а не новый замер.</p>'}el.querySelector('#a').oninput=draw;el.querySelector('#m').onchange=draw;draw()}
};

demos.javaStack = function (element) {
  const values = [];
  element.innerHTML = `<label>Значение типа Integer <input id="stack-value" type="number" step="1" value="10"></label>
    <div class="demo-controls"><button id="push" class="primary">push</button><button id="peek">peek</button><button id="pop">pop</button></div>
    <div id="stack-view"></div><output aria-live="polite"></output>`;
  const value = element.querySelector('input');
  const output = element.querySelector('output');
  function draw() {
    $('#stack-view').innerHTML = cells(values, values.length ? [values.length - 1] : '') +
      '<p>size = ' + values.length + ' · isEmpty = ' + !values.length + '</p>';
  }
  $('#push').onclick = () => {
    const n = value.valueAsNumber;
    if (!Number.isInteger(n) || n < -2147483648 || n > 2147483647) {
      output.textContent = 'Введи целое число в диапазоне int.';
      return;
    }
    values.push(n);
    output.textContent = 'Добавлено ' + n;
    draw();
  };
  $('#peek').onclick = () => { output.textContent = values.length ? 'peek → ' + values.at(-1) : 'NoSuchElementException'; };
  $('#pop').onclick = () => {
    output.textContent = values.length ? 'pop → ' + values.pop() : 'NoSuchElementException';
    draw();
  };
  draw();
};

const streamOperations = {
  prepareWords: 'Слова · prepareWords',
  filterByStatus: 'Отбор по статусу · filterByStatus',
  normalizedLabels: 'Нормализация · normalizedLabels',
  countBySource: 'Число по источнику · countBySource',
  maxFeatures: 'Максимум · maxFeatures',
  sortedSamples: 'Два ключа сортировки · sortedSamples',
  averageFeaturesBySource: 'Среднее по источнику · averageFeaturesBySource'
};

function javaStringCompare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function readStreamSamples(text) {
  return text.split('\n').filter(line => line.trim()).map((line, i) => {
    const columns = line.split('|');
    const [id, label, source, status, rawCount] = columns;
    const features = Number(rawCount);
    if (columns.length !== 5 || !id.trim() || !label.trim() || !source.trim()
      || !['NEW', 'READY', 'REJECT'].includes(status) || !/^\d+$/.test(rawCount)
      || features < 1 || features > 2147483647) {
      throw new Error('Строка ' + (i + 1) + ': нужны ID, метка, источник, статус и положительное целое число.');
    }
    return {id, label, source, status, features};
  });
}

function javaStreamFrames(operation, input, status) {
  const view = (title, value, note) => [title, value, note];
  if (operation === 'prepareWords') {
    const kept = input.filter(word => word !== '');
    const upper = kept.map(word => word.toUpperCase());
    const sorted = upper.slice().sort((a, b) => a.length - b.length || javaStringCompare(a, b));
    return [
      view('List<String> words', input, 'Пробелы внутри значения видны в кавычках.'),
      view('filter', kept, 'isEmpty проверяет нулевую длину. Строка из пробелов проходит.'),
      view('map', upper, 'Меняем регистр. Пробелы сохраняются.'),
      view('sorted → toList()', sorted, 'Сначала длина, затем строковый порядок. toList собирает результат.')
    ];
  }
  const projects = input.map(({id, label, source, status, features}) =>
    id + ' | ' + JSON.stringify(label) + ' | ' + source + ' | ' + status + ' | ' + features);
  const frames = [view('List<DataSample> samples', projects, 'Исходный порядок наблюдений.')];
  const compare = (a, b) => Math.sign(a.features - b.features) || javaStringCompare(a.id, b.id);

  if (operation === 'filterByStatus') {
    const checks = input.map(item => item.id + ' · ' + item.status + ' == ' + status + ' → ' + (item.status === status));
    const selected = input.filter(item => item.status === status).map(item => item.id);
    frames.push(view('filter(sample → sample.status() == status)', checks, 'Предикат возвращает boolean для каждого наблюдения.'));
    frames.push(view('toList()', selected, 'Показываем ID оставшихся объектов в порядке входа.'));
  } else if (operation === 'normalizedLabels') {
    const labels = input.map(item => item.label.trim().toLowerCase());
    frames.push(view('map → strip + toLowerCase', labels, 'Каждый DataSample превращается в строку.'));
    frames.push(view('sorted → toList()', labels.slice().sort(javaStringCompare), 'Две одинаковые метки сохраняются, потому что distinct отсутствует.'));
  } else if (operation === 'countBySource' || operation === 'averageFeaturesBySource') {
    const groups = new Map();
    for (const item of input) {
      const existing = groups.get(item.source) || [];
      existing.push(item.features);
      groups.set(item.source, existing);
    }
    const show = fn => [...groups.entries()].map(([source, values]) => source + ' → ' + fn(values));
    frames.push(view('groupingBy(DataSample::source, …)', show(values => '[' + values.join(', ') + ']'),
      'Визуализируем принадлежность к группе. Коллектору не требуется создавать такие списки.'));
    const counting = operation === 'countBySource';
    const result = counting ? show(values => values.length + 'L') :
      show(values => String(values.reduce((sum, n) => sum + n, 0) / values.length));
    frames.push(view(counting ? 'counting() · Map<String, Long>' : 'averagingInt() · Map<String, Double>',
      result, 'Порядок вывода групп здесь учебный. Метод не обещает порядок ключей карты.'));
  } else if (operation === 'maxFeatures') {
    let best;
    for (const item of input) {
      const previous = best;
      if (!best || compare(item, best) > 0) best = item;
      frames.push(view('max · очередной кандидат', ['Кандидат: ' + item.id,
        'Прежний максимум: ' + (previous?.id || '∅'), 'Новый максимум: ' + best.id],
      'Сравниваем число признаков. Если они равны, сравниваем ID.'));
    }
    frames.push(view('Optional<DataSample>', [best ? 'Optional[' + best.id + ']' : 'Optional.empty'],
      'Пустой вход даёт пустой Optional.'));
  } else if (operation === 'sortedSamples') {
    frames.push(view('Ключи Comparator', input.map(item => item.id + ' → (' + item.features + ', ' + item.id + ')'),
      'Слева основной числовой ключ, справа дополнительный строковый.'));
    frames.push(view('sorted → toList()', input.slice().sort(compare).map(item => item.id),
      'ID показаны в результирующем порядке. Исходная последовательность остаётся на первом шаге.'));
  }
  return frames;
}

demos.javaStream = function (element) {
  element.innerHTML = `<label class="trace-method">Метод <select id="stream-method">${Object.entries(streamOperations)
    .map(([key, title]) => `<option value="${key}">${escapeHTML(title)}</option>`).join('')}</select></label>
    <div class="practice trace-controls" id="words-input"><label for="stream-words">Слова через запятую</label>
      <input id="stream-words" type="text" value="go,,java,git,api, js " maxlength="160"></div>
    <div class="practice trace-controls" id="samples-input" hidden>
      <label for="stream-samples">Наблюдения в формате «ID | Метка | Источник | Статус | Число признаков»</label>
      <textarea id="stream-samples" rows="4" maxlength="1600" spellcheck="false">S-103| Cat |A|READY|128
S-102|DOG|B|NEW|64
S-101|Cat|A|READY|128</textarea><button id="empty-samples">Очистить вход</button></div>
    <label class="trace-controls" id="status-input" hidden>Искомый статус <select id="stream-status">
      <option>READY</option><option>NEW</option><option>REJECT</option></select></label>
    <div class="demo-controls"><button id="stream-start" class="primary">Построить трассу</button></div>
    <p id="stream-error" role="status"></p><div id="stream-steps"></div>`;
  function run() {
    const operation = $('#stream-method').value;
    $('#words-input').hidden = operation !== 'prepareWords';
    $('#samples-input').hidden = operation === 'prepareWords';
    $('#status-input').hidden = operation !== 'filterByStatus';
    $('#stream-error').textContent = '';
    try {
      const input = operation === 'prepareWords' ? $('#stream-words').value.split(',') :
        readStreamSamples($('#stream-samples').value);
      const frames = javaStreamFrames(operation, input, $('#stream-status').value);
      steps($('#stream-steps'), frames.map(([title, values, note]) =>
        '<h3>' + escapeHTML(title) + '</h3><pre>' + escapeHTML(values.length ? values.map(v =>
          operation === 'prepareWords' ? JSON.stringify(v) : v).join('\n') : '[]') + '</pre><p>' + escapeHTML(note) + '</p>'));
    } catch (error) {
      $('#stream-steps').replaceChildren();
      $('#stream-error').textContent = error.message;
    }
  }
  $('#stream-start').onclick = run;
  $('#stream-method').onchange = run;
  $('#stream-status').onchange = run;
  $('#empty-samples').onclick = () => {
    $('#stream-samples').value = '';
    run();
  };
  run();
};

demos.javaBatch = function (element) {
  element.innerHTML = `<label><input id="bad-part" type="checkbox" checked> B содержит пустой массив</label>
    <div id="batch-steps"></div>`;
  function draw() {
    const b = $('#bad-part').checked ? 'ошибка B' : 'B = (8, 4)';
    const frames = [
      ['Отправка', ['Future<A>', 'Future<B>', 'Future<C>'], 'Читаем список futures слева направо.'],
      ['Пул запускает A и B', ['A работает', 'B работает', 'C ждёт'], 'Первое чтение get(A) ждёт завершения A.'],
      ['B завершилась', ['A работает', b, 'C работает'], 'Второй рабочий поток берёт C. В итог пока ничего не добавлено.'],
      ['C завершилась', ['A работает', b, 'C = (6, 2)'], 'Результаты B и C готовы. Порядок их чтения задаёт список.'],
      ['Сбор завершён', ['A = (6, 3)', b, 'C = (6, 2)'], 'A готова, get(A) возвращает ответ. Затем считываем B и C.']
    ];
    steps($('#batch-steps'), frames.map(([title, values, note]) =>
      '<h3>' + title + '</h3>' + cells(values) + '<p>' + note + '</p>'));
  }
  $('#bad-part').onchange = draw;
  draw();
};

demos.kmp = function (element) {
  element.innerHTML = `<label>Текст <input id="kmp-text" type="text" value="ababa" maxlength="40"></label>
    <label>Шаблон <input id="kmp-pattern" type="text" value="aba" maxlength="20"></label>
    <button id="kmp-start" class="primary">Построить шаги</button><div id="kmp-steps"></div>`;
  function run() {
    const text = [...$('#kmp-text').value];
    const pattern = [...$('#kmp-pattern').value];
    const target = $('#kmp-steps');
    if (!pattern.length) {
      target.textContent = 'По контракту ЛР пустой шаблон даёт пустой список.';
      return;
    }
    const pi = Array(pattern.length).fill(0);
    for (let i = 1; i < pattern.length; i++) {
      let j = pi[i - 1];
      while (j > 0 && pattern[i] !== pattern[j]) j = pi[j - 1];
      if (pattern[i] === pattern[j]) j++;
      pi[i] = j;
    }
    const hits = [];
    let j = 0;
    const frame = (i, note) => cells(text, [i]) + '<p>π = [' + pi.join(', ') +
      '] · j = ' + j + '</p><p>' + note + '</p><p>Вхождения [' + hits.join(', ') + ']</p>';
    const frames = [frame(-1, 'Посчитали длины границ шаблона.')];
    text.forEach((char, i) => {
      while (j > 0 && char !== pattern[j]) {
        const previous = j;
        j = pi[j - 1];
        frames.push(frame(i, 'Несовпадение. Длина границы уменьшается с ' + previous + ' до ' + j + '.'));
      }
      if (char === pattern[j]) j++;
      if (j === pattern.length) {
        hits.push(i - j + 1);
        j = pi[j - 1];
        frames.push(frame(i, 'Нашли полное совпадение, сохранили границу для перекрытий.'));
      } else {
        frames.push(frame(i, 'Обработали очередной символ текста.'));
      }
    });
    steps(target, frames);
  }
  $('#kmp-start').onclick = run;
  run();
};

const showMetrics = demos.metrics;
demos.metrics = function (element) {
  element.innerHTML = `<h3>Окно [t, t+10)</h3><label>Начало <input id="window-start" type="range" min="0" max="18" value="5"></label>
    <div id="window-view"></div><div id="quality-view"></div>`;
  const times = [1, 5, 5, 10, 15, 16, 20, 23];
  function draw() {
    const start = Number($('#window-start').value);
    const members = times.map((t, i) => t >= start && t < start + 10 ? i : -1).filter(i => i >= 0);
    $('#window-view').innerHTML = cells(times, members) + '<p>[' + start + ', ' + (start + 10) +
      ') · событий ' + members.length + ' · порог &gt; 2 ' + (members.length > 2 ? 'превышен' : 'не превышен') + '</p>';
  }
  $('#window-start').oninput = draw;
  draw();
  showMetrics($('#quality-view'));
};
