const labels={
  algorithms:['Algorithms','Algorithmes','الخوارزميات'],
  sorting:['Sorting','Tri','الترتيب'],
  bubble:['Bubble Sort','Tri à bulles','الترتيب بالفقاعات'],
  selection:['Selection Sort','Tri par sélection','الترتيب بالاختيار'],
  insertion:['Insertion Sort','Tri par insertion','الترتيب بالإدراج'],
  search:['Binary Search','Recherche dichotomique','البحث الثنائي'],
  structures:['Data Structures','Structures de données','هياكل البيانات'],
  list:['Linked List','Liste chaînée','القائمة المرتبطة'],
  stack:['Stack','Pile','المكدس'],
  queue:['Queue','File','الطابور'],
  tree:['Binary Search Tree','Arbre binaire de recherche','شجرة البحث الثنائية'],
  more:['More topics','Autres thèmes','مواضيع أخرى'],
  pointer:['C Pointers','Pointeurs en C','المؤشرات في C'],
  lp:['Simplex Method','Méthode du simplexe','طريقة السمبلكس']
};
const descriptions={
  bubble:['Compare adjacent elements and swap them if they’re in the wrong order.','Comparer deux voisins et les échanger s’ils sont dans le mauvais ordre.','قارن كل عنصرين متجاورين وبدّل موضعيهما إذا كان ترتيبهما خاطئًا.'],
  insertion:['Build a sorted prefix by moving each new value to the left.','Insérer chaque élément à sa place dans la partie déjà triée.','حرّك كل قيمة جديدة نحو اليسار حتى تجد مكانها في الجزء المرتب.'],
  selection:['Find the smallest remaining value and move it to the next free position.','Placer le minimum restant au début de la partie non triée.','ابحث عن أصغر قيمة متبقية وضعها في أول موضع غير مرتب.'],
  search:['Halve the search interval at each step in a sorted array.','Réduire de moitié la zone de recherche dans un tableau trié.','قلّص مجال البحث في مصفوفة مرتبة إلى النصف في كل خطوة.'],
  list:['Append nodes and follow the links from the head to NULL.','Ajouter des nœuds et suivre les liens de la tête à NULL.','أضف عقدًا وتتبّع الروابط من الرأس إلى NULL.'],
  stack:['Push values, then pop them in reverse order. Last in, first out.','Empiler puis dépiler les valeurs. Le dernier entré sort en premier.','أضف القيم ثم اسحبها بترتيب عكسي. آخر من يدخل يخرج أولًا.'],
  queue:['Enqueue values, then remove them in arrival order. First in, first out.','Enfiler puis défiler les valeurs. Le premier entré sort en premier.','أضف القيم ثم اسحبها حسب ترتيب الوصول. أول من يدخل يخرج أولًا.'],
  tree:['Insert smaller keys on the left and all other keys on the right.','Insérer les clés plus petites à gauche et les autres à droite.','أدرج القيم الأصغر يسارًا والبقية يمينًا.'],
  pointer:['Follow a pointer as it reads and writes two integers at simulated addresses.','Suivre un pointeur qui manipule deux entiers à des adresses simulées.','تتبّع مؤشرًا يقرأ ويكتب عددين في عناوين افتراضية.'],
  lp:['Solve a two-variable linear program using simplex and symbolic Big M.','Résoudre un programme linéaire à deux variables par le simplexe et le grand M symbolique.','حلّ برنامج خطي بمتغيرين باستخدام السمبلكس وطريقة M الكبيرة الرمزية.']
};
const snippets={
bubble:{
 C:`void bubbleSort(int a[], int n) {
  for (int i = n-1; i > 0; i--) {
    int changed = 0;
    for (int j = 0; j < i; j++) {
      if (a[j] > a[j+1]) {
        int tmp = a[j];
        a[j] = a[j+1];
        a[j+1] = tmp;
        changed = 1;
      }
    }
    if (!changed) break;
  }
}`,
 Python:`def bubble_sort(a):
    for i in range(len(a)-1, 0, -1):
        changed = False
        for j in range(i):
            if a[j] > a[j+1]:
                a[j], a[j+1] = a[j+1], a[j]
                changed = True
        if not changed:
            break`,
 JavaScript:`function bubbleSort(a) {
  for (let i = a.length-1; i > 0; i--) {
    let changed = false;
    for (let j = 0; j < i; j++) {
      if (a[j] > a[j+1]) {
        [a[j], a[j+1]] = [a[j+1], a[j]];
        changed = true;
      }
    }
    if (!changed) break;
  }
}`},
selection:{
 C:`void selectionSort(int a[], int n) {
  for (int i = 0; i < n-1; i++) {
    int m = i;
    for (int j = i+1; j < n; j++) {
      if (a[j] < a[m])
        m = j;
    }
    int tmp = a[i];
    a[i] = a[m];
    a[m] = tmp;
  }
}`,
 Python:`def selection_sort(a):
    for i in range(len(a)-1):
        m = i
        for j in range(i+1, len(a)):
            if a[j] < a[m]:
                m = j

        a[i], a[m] = a[m], a[i]`,
 JavaScript:`function selectionSort(a) {
  for (let i = 0; i < a.length-1; i++) {
    let m = i;
    for (let j = i+1; j < a.length; j++) {
      if (a[j] < a[m])
        m = j;
    }
    [a[i], a[m]] = [a[m], a[i]];
  }
}`},
insertion:{
 C:`void insertionSort(int a[], int n) {
  for (int i = 1; i < n; i++) {
    int j = i;
    while (j > 0 && a[j-1] > a[j]) {
      int tmp = a[j-1];
      a[j-1] = a[j];
      a[j] = tmp;
      j--;
    }
  }
}`,
 Python:`def insertion_sort(a):
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j-1] > a[j]:
            a[j-1], a[j] = a[j], a[j-1]
            j -= 1`,
 JavaScript:`function insertionSort(a) {
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0 && a[j-1] > a[j]) {
      [a[j-1], a[j]] = [a[j], a[j-1]];
      j--;
    }
  }
}`},
search:{C:`int search(int a[], int n, int x) {
  int lo = 0, hi = n - 1;
  while (lo <= hi) {
    int m = lo + (hi - lo) / 2;
    if (a[m] == x) return m;
    if (a[m] < x) lo = m + 1;
    else hi = m - 1;
  }
  return -1;
}`},
pointer:{C:`int a = A_VAL, b = B_VAL;
int *p = &a;
*p = *p + 1;
p = &b;
*p = a;
p = 0;`},
list:{Pseudo:`list = emptyList()
for x in values:
    list.append(x)

append(x):
    node = Node(x, NULL)
    if tail == NULL:
        head = node
    else:
        tail.next = node
    tail = node`},
stack:{Pseudo:`stack = emptyStack()
for x in values:
    stack.push(x)
while not stack.empty():
    x = stack.pop()`},
queue:{Pseudo:`queue = emptyQueue()
for x in values:
    queue.enqueue(x)
while not queue.empty():
    x = queue.dequeue()`},
tree:{Pseudo:`insert(root, x):
    if root == NULL: return Node(x)
    if x < root.value:
        root.left = insert(root.left, x)
    else:
        root.right = insert(root.right, x)
    return root`},
lp:{Pseudo:`basis = initialBasis()
cost = signedCost - M * artificial
while improvingColumn():
    col = firstPositive(Cj - Zj)
    row = minRatioOrStop(col)
    pivot(row, col)
checkFeasibilityAndReport()`}
};
function explain(f) {
 const {a,i,j,x,action,target}=f, v=a?.[i], w=a?.[j];
 switch(action){
 case 'compare':case 'insertCompare':
 return L(`Compare ${v} and ${w}. ` ,`Comparer ${v} et ${w}. `,`قارن ${v} و${w}. `)+(v>w?
 L(`${v} is larger, so swap them in the next step.`,`${v} est plus grand. On les échange à l’étape suivante.`,`${v} أكبر، لذا سنبدّل موضعيهما في الخطوة التالية.`):
 L('They’re in the correct order, so no swap is needed.','Ils sont dans le bon ordre. Aucun échange nécessaire.','القيمتان مرتبتان، فلا حاجة إلى التبديل.'));
 case 'swap':return L(`Swapped ${w} and ${v}. Index ${i} now holds ${v} and index ${j} holds ${w}.`,`Échange de ${w} et ${v}. Les indices ${i} et ${j} contiennent maintenant ${v} et ${w}.`,`بعد التبديل أصبح العنصر في الموضع ${i} هو ${v} وفي الموضع ${j} هو ${w}.`);
 case 'fixed':return L(`${v} is in its final position at index ${i}.`,`${v} est à sa place définitive à l’indice ${i}.`,`وصلت القيمة ${v} إلى موضعها النهائي ${i}.`);
 case 'prefix':return L(`The first ${i+1} values are now ordered.`,`Les ${i+1} premières valeurs sont triées.`,`تم ترتيب أول ${i+1} عناصر.`);
 case 'minimum':return L(`Compare the current minimum ${v} with ${w}. Keep the smaller one for position ${f.mark}.`,`Comparer le minimum actuel ${v} avec ${w}. Garder le plus petit pour la position ${f.mark}.`,`قارن الحد الأدنى الحالي ${v} مع ${w} واحتفظ بالأصغر للموضع ${f.mark}.`);
 case 'foundMin':return L(`${v} is the new minimum so far.`,`${v} devient le minimum provisoire.`,`أصغر قيمة حتى الآن هي ${v}.`);
 case 'sorted':return L('Complete! Every value is in ascending order.','Terminé ! Le tableau est trié par ordre croissant.','اكتمل الترتيب التصاعدي.');
 case 'inspect':return L(`Check the middle index ${i}. Compare ${v} with the target ${target}.`,`À l’indice central ${i}, comparer ${v} à la cible ${target}.`,`قارن القيمة الوسطى ${v} في الموضع ${i} بالهدف ${target}.`);
 case 'right':return L(`${v} is too small. Search to the right.`,`${v} est trop petit. Chercher à droite.`,`${v} أصغر من الهدف. ابحث يمينًا.`);
 case 'left':return L(`${v} is too large. Search to the left.`,`${v} est trop grand. Chercher à gauche.`,`${v} أكبر من الهدف. ابحث يسارًا.`);
 case 'hit':return L(`Found ${target} at index ${i}.`,`${target} trouvé à l’indice ${i}.`,`تم العثور على ${target} في الموضع ${i}.`);
 case 'miss':return L(`No values remain. ${target} is absent.`,`Intervalle vide. ${target} est absent.`,`انتهى البحث. ${target} غير موجود.`);
 case 'empty':return L('Start with an empty structure. Advance to insert the first value.','La structure est vide. Avancer pour insérer la première valeur.','البنية فارغة. تقدّم لإضافة أول قيمة.');
 case 'list':return L(`Append ${x} as the tail. Its next pointer is NULL.`,`Ajouter ${x} en queue. Son pointeur suivant vaut NULL.`,`أضف ${x} في النهاية. المؤشر التالي يساوي NULL.`);
 case 'stack':return L(`Push ${x} onto the top of the stack.`,`Empiler ${x} au sommet de la pile.`,`ضع ${x} في أعلى المكدس.`);
 case 'queue':return L(`Enqueue ${x} at the back of the queue.`,`Ajouter ${x} à la fin de la file.`,`أضف ${x} في آخر الطابور.`);
 case 'pop':return L(`Pop ${x} from the top.`,`Dépiler ${x} du sommet.`,`اسحب ${x} من أعلى المكدس.`);
 case 'dequeue':return L(`Remove ${x} from the front.`,`Retirer ${x} en tête de file.`,`أزل ${x} من أول الطابور.`);
 case 'tree':return L(`Insert ${x} at the empty position.`,`Insérer ${x} à la place libre.`,`أدرج ${x} في المكان الفارغ.`);
 case 'branchL':return L(`${x} is less than ${v}. Follow the left branch.`,`${x} est inférieur à ${v}. Descendre à gauche.`,`${x} أصغر من ${v}. اتبع الفرع الأيسر.`);
 case 'branchR':return L(`${x} is at least ${v}. Follow the right branch.`,`${x} est supérieur ou égal à ${v}. Descendre à droite.`,`${x} أكبر من أو يساوي ${v}. اتبع الفرع الأيمن.`);
 case 'ptr0':return L('Allocate two integers at distinct example addresses.','Allouer deux entiers à des adresses distinctes.','خزّن عددين صحيحين في عنوانين منفصلين.');
 case 'ptr1':return L('The address operator & gives p the address of a.','L’opérateur & donne à p l’adresse de a.','يضع المعامل & عنوان a داخل p.');
 case 'ptr2':return L(`Writing through *p changes a to ${a}.`,`Écrire via *p modifie a, qui vaut maintenant ${a}.`,`الكتابة عبر ‎*p تغيّر قيمة a إلى ${a}.`);
 case 'ptr3':return L('Redirect p to b without changing either value.','Faire pointer p sur b sans modifier les valeurs.','وجّه p إلى b دون تغيير القيمتين.');
 case 'ptr4':return L(`Copy the value of a into b through *p. Both now hold ${a}.`,`Copier a dans b via *p. Les deux valent ${a}.`,`انسخ قيمة a إلى b عبر ‎*p. كلاهما يساوي ${a}.`);
 case 'ptr5':return L('p is now a null pointer. Do not dereference it.','p est maintenant nul. Ne pas le déréférencer.','أصبح المؤشر فارغًا. لا تحاول الوصول إلى قيمة عبره.');
 case 'pivot':{
   const enter=f.names[f.col],leave=f.names[f.basis[f.row]],p=fmt(f.table[f.row][f.col]);
   return L(`${enter} enters and ${leave} leaves. Divide the highlighted row by ${p}, then eliminate ${enter} from the other rows.`,`${enter} entre et ${leave} sort. Diviser la ligne colorée par ${p}, puis éliminer ${enter} des autres lignes.`,`يدخل ${enter} ويخرج ${leave}. اقسم الصف المميز على ${p} ثم صفّر باقي عناصر عمود ${enter}.`);
 }
 case 'optimal':return L('Optimal solution','Solution optimale','الحل الأمثل')+' · '+resultText(f);
 case 'infeasible':return L('No feasible solution. A positive artificial variable remains.','Aucune solution réalisable. Une variable artificielle reste positive.','لا يوجد حل ممكن. بقي متغير اصطناعي موجب.');
 case 'unbounded':return L('Unbounded objective. No positive pivot limits the improving direction.','Objectif non borné. Aucun pivot positif ne limite la progression.','الدالة غير محدودة. لا يوجد محور موجب يحد التحسن.');
 case 'limit':return L('Numerical or iteration limit reached.','Limite numérique ou d’itérations atteinte.','تم بلوغ حد الحساب أو التكرار.');
 }
}
