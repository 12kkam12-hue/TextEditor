# Text Editor | دليل الربط بين React و C++

**الإصدار المقترح 1.0.0** · مشروع هياكل البيانات · مستخدم محلي واحد وتبويب واحد ومستند واحد في الذاكرة.

## أول تجربة للتيم

1. بعد تنفيذ السيرفر، شغّله على `http://127.0.0.1:8080`. استورد ملف المجموعة في Postman وعدّل المتغير `baseUrl` لو المنفذ مختلف.
2. استخدم بيئة تجريبية. طلب New بيمسح التعديلات غير المحفوظة، وطلب Save بينشئ ملفًا. ابدأ من غير ملف اسمه `lecture1.txt` أو غيّر الاسم في Save وOpen.
3. شغّل الطلبات بالترتيب. اكتب `Hello World Hello`، احذف آخر ٦ وحدات، اتراجع وأعد التنفيذ، ثم استبدل Hello بـ Hi. المتوقع بعد الحفظ والفتح هو `Hi World` وسجل فارغ.
4. المجموعة بتفحص كود 200 وقيمة success في سيناريو النجاح. قارن محتوى الرد بالأمثلة هنا. ملف OpenAPI هو المرجع لأسماء الحقول وأنواعها.

## مين بيسلّم إيه؟

| المسؤول | المطلوب | نقطة الربط |
|---|---|---|
| مطوّر React | الواجهة والاختصارات وطابور الطلبات | api.js ومكوّن Editor |
| حازم | السيرفر والمسارات والتحقق من المدخلات والملفات وتنسيق التعديلات | Editor وFileManager وRoutes |
| مسؤول القائمة | تنفيذ Doubly Linked List وحفظ النص | LinkedList.h وLinkedList.cpp |
| مسؤول السجل | تنفيذ مكدسين يدويًا ونقل العمليات بينهما | Stack.h وHistory.h وHistory.cpp |
| مسؤول التحليل | البحث والاستبدال والإحصائيات وجدول التكرار | TextUtils وHashTable |

## قواعد الاتفاق

- استخدم C++17 مع `cpp-httplib` للمسارات و`nlohmann/json` للـJSON و`fstream` و`filesystem` للملفات. احمِ حالة المحرر المشتركة باستخدام `std::mutex` طوال كل عملية قراءة أو تعديل مركبة.
- الطلبات والردود بصيغة JSON بترميز UTF-8. كل POST لازم يتبعت مع `Content-Type: application/json` حتى لو الجسم `{}`. كل GET من غير جسم. الحقول إلزامية إلا لو مذكور غير كده.
- المواضع تبدأ من صفر. اتفقوا على وحدات UTF-16 في position وlength وcursor ونتائج البحث وطول القائمة. مثال `A😀ب` يبدأ فيه حرف ب عند 3. ممنوع تقسيم زوج UTF-16 في نص الإيموجي. افحص الحدود قبل أي تعديل. لا تستخدم حجم std::string بالبايت كموضع للمؤشر.
- استخدموا UTF-8 في std::string والملفات. ممكن تخزّنوا كل نقطة Unicode في عقدة char32_t مع حساب عرضها بوحدات UTF-16 عند التنقل. وحّدوا نهاية السطر إلى LF عند الفتح.
- characters بيعدّ نقاط Unicode شاملة المسافات والأسطر. المستند الفارغ فيه صفر أسطر، وغير الفارغ عدد أسطره يساوي عدد LF زائد واحد. افصل الكلمات بالمسافات والتبويب والأسطر، واحتفظ بعلامات الترقيم وبحالة الحروف في التكرار. البحث غير الحساس للحالة يدعم حروف ASCII في أول نسخة.
- أسماء الملفات المقترحة من ١ إلى ٦٤ حرف إنجليزي أو رقم أو شرطة أو شرطة سفلية ثم `.txt`. ارفض المسارات والأسماء المحجوزة في النظام والروابط المؤدية خارج documents. خلي الفولدر خارج مجلد الواجهة العام.
- النص والـStacks في ذاكرة السيرفر. تحديث الصفحة يسترجع الحالة عبر GET /api/text. إعادة تشغيل السيرفر تفقد السجل والتعديلات غير المحفوظة. الحفظ يكتب النص فقط. React يتابع اسم الملف والتعديلات غير المحفوظة، ويطلب تأكيد قبل New وOpen.
- التعديل الفعلي الجديد يمسح Redo. البحث والحفظ والقراءة ما يغيّروش السجل. عند الخطأ ما تغيّرش المحتوى أو السجل. عطّل أزرار التراجع والإعادة حسب canUndo وcanRedo.

## خريطة المسارات

| Method | Path | الوظيفة | دالة السيرفر |
|---|---|---|---|
| GET | `/api/health` | اختبار الاتصال | `health` |
| POST | `/api/new` | مستند جديد | `newEditor` |
| POST | `/api/insert` | إضافة نص أو الكتابة فوق تحديد | `insert` |
| GET | `/api/text` | قراءة حالة المحرر | `text` |
| POST | `/api/delete` | حذف جزء من النص | `deleteEditor` |
| POST | `/api/undo` | التراجع | `undo` |
| POST | `/api/redo` | إعادة التنفيذ | `redo` |
| POST | `/api/search` | البحث | `search` |
| POST | `/api/replace` | الاستبدال | `replace` |
| GET | `/api/stats` | إحصائيات النص | `stats` |
| GET | `/api/frequency` | تكرار الكلمات | `frequency` |
| POST | `/api/save` | حفظ المستند | `save` |
| GET | `/api/files` | قائمة الملفات | `files` |
| POST | `/api/open` | فتح ملف | `open` |

## الطلبات والردود بالترتيب

### 01 · اختبار الاتصال

`GET /api/health`

ابدأ بالطلب ده للتأكد إن السيرفر بيرد.

**تنفيذ C++** — يرجع السيرفر رسالة ثابتة.

الطلب من غير Body.

**Response · 200**

```json
{
  "success": true,
  "message": "Server is running"
}
```

**أكواد الخطأ المحتملة** — 500

### 02 · مستند جديد

`POST /api/new`

امسح النص والسجل وافصل اسم الملف الحالي بعد تأكيد المستخدم. الملفات المحفوظة تفضل موجودة.

**تنفيذ C++** — فضّي القائمة والسجل باستخدام clear في كل كلاس.

**Request**

```json
{}
```

**Response · 200**

```json
{
  "success": true,
  "text": "",
  "cursor": 0,
  "canUndo": false,
  "canRedo": false
}
```

**أكواد الخطأ المحتملة** — 400, 500

### 03 · إضافة نص أو الكتابة فوق تحديد

`POST /api/insert`

أرسل موضع البداية والنص. الحقل deleteLength اختياري وبيحدد طول التحديد المراد استبداله. المؤشر ينتقل لنهاية النص المضاف.

**تنفيذ C++** — احذف التحديد إن وجد، ثم استدعِ insert وسجّل التعديل كعملية واحدة.

**Request**

```json
{
  "position": 0,
  "text": "Hello World Hello",
  "deleteLength": 0
}
```

**Response · 200**

```json
{
  "success": true,
  "text": "Hello World Hello",
  "cursor": 17,
  "canUndo": true,
  "canRedo": false
}
```

**أكواد الخطأ المحتملة** — 400, 500

### 04 · قراءة حالة المحرر

`GET /api/text`

استرجع آخر حالة مؤكدة بعد تحديث الصفحة. تحريك المؤشر وحده محلي، لذلك cursor هنا هو موضع آخر عملية على السيرفر.

**تنفيذ C++** — اقرأ getText وcanUndo وcanRedo.

الطلب من غير Body.

**Response · 200**

```json
{
  "success": true,
  "text": "Hello World Hello",
  "cursor": 17,
  "canUndo": true,
  "canRedo": false
}
```

**أكواد الخطأ المحتملة** — 500

### 05 · حذف جزء من النص

`POST /api/delete`

احذف المسافة والكلمة الأخيرة. المؤشر يرجع لبداية الجزء المحذوف.

**تنفيذ C++** — احتفظ بنتيجة remove في oldText وسجّل newText فارغًا.

**Request**

```json
{
  "position": 11,
  "length": 6
}
```

**Response · 200**

```json
{
  "success": true,
  "text": "Hello World",
  "cursor": 11,
  "canUndo": true,
  "canRedo": false
}
```

**أكواد الخطأ المحتملة** — 400, 500

### 06 · التراجع

`POST /api/undo`

استرجع الجزء المحذوف. لو السجل فاضي رجّع 409 مع NOTHING_TO_UNDO.

**تنفيذ C++** — تحقق من canUndo ثم اعكس العملية بدون استدعاء saveAction.

**Request**

```json
{}
```

**Response · 200**

```json
{
  "success": true,
  "text": "Hello World Hello",
  "cursor": 17,
  "canUndo": true,
  "canRedo": true
}
```

**أكواد الخطأ المحتملة** — 400, 409, 500

### 07 · إعادة التنفيذ

`POST /api/redo`

أعد حذف الجزء الأخير. لو مفيش عملية متاحة رجّع 409 مع NOTHING_TO_REDO.

**تنفيذ C++** — تحقق من canRedo وطبّق العملية الأصلية بدون تسجيل جديد.

**Request**

```json
{}
```

**Response · 200**

```json
{
  "success": true,
  "text": "Hello World",
  "cursor": 11,
  "canUndo": true,
  "canRedo": false
}
```

**أكواد الخطأ المحتملة** — 400, 409, 500

### 08 · البحث

`POST /api/search`

النتائج مرتبة وغير متداخلة. لو الكلمة مش موجودة يرجع 200 مع count يساوي صفر وpositions فارغة.

**تنفيذ C++** — استدعِ TextUtils::search واحسب عدد النتائج.

**Request**

```json
{
  "query": "Hello",
  "caseSensitive": true
}
```

**Response · 200**

```json
{
  "success": true,
  "count": 1,
  "positions": [
    0
  ]
}
```

**أكواد الخطأ المحتملة** — 400, 500

### 09 · الاستبدال

`POST /api/replace`

لو replaceAll بقيمة false غيّر أول نتيجة فقط. النص البديل ممكن يكون فاضي. بعد التغيير المؤشر في نهاية المستند. لو مفيش نتائج رجّع صفر من غير تغيير السجل.

**تنفيذ C++** — احسب عدد المطابقات قبل replace. سجّل النص الكامل قبل وبعد كعملية واحدة عند التغيير.

**Request**

```json
{
  "oldText": "Hello",
  "newText": "Hi",
  "replaceAll": true,
  "caseSensitive": true
}
```

**Response · 200**

```json
{
  "success": true,
  "text": "Hi World",
  "cursor": 8,
  "canUndo": true,
  "canRedo": false,
  "replacedCount": 1
}
```

**أكواد الخطأ المحتملة** — 400, 500

### 10 · إحصائيات النص

`GET /api/stats`

النص الحالي هو Hi World. احسب المسافات العادية فقط في spaces.

**تنفيذ C++** — استدعِ دوال العد في TextUtils.

الطلب من غير Body.

**Response · 200**

```json
{
  "success": true,
  "characters": 8,
  "words": 2,
  "lines": 1,
  "spaces": 1
}
```

**أكواد الخطأ المحتملة** — 500

### 11 · تكرار الكلمات

`GET /api/frequency`

كل كلمة مفتاح وعدد مرات ظهورها هو القيمة. ترتيب المفاتيح غير مهم.

**تنفيذ C++** — حوّل عناصر HashTable إلى JSON object.

الطلب من غير Body.

**Response · 200**

```json
{
  "success": true,
  "frequency": {
    "Hi": 1,
    "World": 1
  }
}
```

**أكواد الخطأ المحتملة** — 500

### 12 · حفظ المستند

`POST /api/save`

احفظ النص الحالي. لو الاسم موجود وoverwrite بقيمة false، أرجع 409 مع FILE_EXISTS. أعد الطلب بقيمة true بعد موافقة المستخدم.

**تنفيذ C++** — مرّر getText إلى saveFile وتحقق من نجاح الكتابة.

**Request**

```json
{
  "filename": "lecture1.txt",
  "overwrite": false
}
```

**Response · 200**

```json
{
  "success": true,
  "filename": "lecture1.txt",
  "message": "File saved successfully"
}
```

**أكواد الخطأ المحتملة** — 400, 409, 500

### 13 · قائمة الملفات

`GET /api/files`

اعرض أسماء الملفات المتاحة داخل documents. المثال يفترض إن ده الملف الوحيد.

**تنفيذ C++** — استدعِ listFiles ورتّب الأسماء.

الطلب من غير Body.

**Response · 200**

```json
{
  "success": true,
  "files": [
    "lecture1.txt"
  ]
}
```

**أكواد الخطأ المحتملة** — 500

### 14 · فتح ملف

`POST /api/open`

اقرأ الملف كاملًا الأول. عند النجاح استبدل محتوى القائمة وصفّر السجل والمؤشر. عند الفشل احتفظ بالمستند الحالي.

**تنفيذ C++** — استدعِ openFile وميّز بين ملف فارغ وملف غير موجود.

**Request**

```json
{
  "filename": "lecture1.txt"
}
```

**Response · 200**

```json
{
  "success": true,
  "text": "Hi World",
  "cursor": 0,
  "canUndo": false,
  "canRedo": false,
  "filename": "lecture1.txt"
}
```

**أكواد الخطأ المحتملة** — 400, 404, 500
## التعامل مع الأخطاء

```json
{
  "success": false,
  "error": "INVALID_POSITION",
  "message": "Position is out of range"
}
```

| HTTP | error | تصرف الواجهة |
|---|---|---|
| 400 | INVALID_INPUT أو INVALID_FILENAME | راجع الحقول والاسم ونوع البيانات |
| 400 | INVALID_POSITION | وقف إرسال التعديلات واعرض آخر حالة مؤكدة مع الاحتفاظ بمسودة المستخدم |
| 404 | FILE_NOT_FOUND | حدّث قائمة الملفات |
| 409 | FILE_EXISTS | اطلب تأكيد الاستبدال |
| 409 | NOTHING_TO_UNDO أو NOTHING_TO_REDO | عطّل الزر المناسب |
| 500 | INTERNAL_ERROR | اعرض فشل العملية واحتفظ بالمسودة |

## الربط في React

استخدم المسار النسبي لو السيرفر بيقدّم ملفات React بعد البناء أو عند ضبط proxy في التطوير يوجّه /api لسيرفر C++. المثال التالي لطلب واحد، ويتطلب تعريف setEditor وsetError داخل المكوّن.

```js
async function api(path, body) {
  const res = await fetch('/api/' + path, body === undefined ? {} : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw Object.assign(new Error(data.message), { code: data.error });
  }
  return data;
}

async function onUndo() {
  try {
    setEditor(await api('undo', {}));
  } catch (err) {
    setError(err.message);
  }
}
```

- عند لصق نص فوق تحديد، ابعت position بقيمة selectionStart وdeleteLength بالفرق بين selectionEnd وselectionStart. النسخ وتحديد الكل محليان. القص ينسخ ثم يحذف. استرجع المؤشر بعد تحديث العرض.
- رتّب التعديلات في طابور واحد واستنى التأكيد قبل Save وUndo وRedo. امنع تنفيذ التراجع الافتراضي مرتين عند استخدام اختصار الكيبورد. لو الاتصال انقطع بعد إرسال تعديل، راجع GET /api/text قبل إعادة الطلب لتجنب تكرار الإدخال.

## اتفاق الكلاسات في C++

دي تصريحات للدوال العامة داخل الكلاسات. لكل عضو حرية تنفيذ التفاصيل الداخلية واختبارها على الـConsole. أضف ملفات الترويسات المناسبة وعرّف HashTable قبل استخدامها.

```cpp
struct Action {
    int position;
    std::string oldText;
    std::string newText;
};

class LinkedList {
public:
    void insert(int position, const std::string& text);
    std::string remove(int position, int length);
    std::string getText() const;
    int getLength() const;
    void clear();
};

class History {
public:
    void saveAction(const Action& action);
    Action undo();
    Action redo();
    bool canUndo() const;
    bool canRedo() const;
    void clear();
};

class TextUtils {
public:
    std::vector<int> search(const std::string& text,
        const std::string& query, bool caseSensitive);
    std::string replace(const std::string& text,
        const std::string& oldText, const std::string& newText,
        bool replaceAll, bool caseSensitive);
    int countWords(const std::string& text);
    int countCharacters(const std::string& text);
    int countLines(const std::string& text);
    int countSpaces(const std::string& text);
    HashTable wordFrequency(const std::string& text);
};
```

### مثال من الطلب لحد السجل

لو النص `Hello` وطلب الإضافة فيه position يساوي 5 وtext يساوي ` World`، حازم هينادي على الدالتين بعد التحقق من المدخلات.

```cpp
editor.insert(5, " World");
history.saveAction(Action{5, "", " World"});
```

في `const Action& action`، النوع Action والاسم action، وعلامة & بتمرر مرجع للقراءة. لازم المكدس يحتفظ بنسخة من بيانات العملية، لأن المتغير المؤقت بينتهي بعد الاستدعاء.

| العملية | خطوة الحذف عند position | خطوة الإضافة عند نفس الموضع |
|---|---|---|
| Undo | احذف طول newText بوحدات UTF-16 | أعد oldText |
| Redo | احذف طول oldText بوحدات UTF-16 | طبّق newText |

بعد كل خطوة المؤشر يكون بعد النص المضاف. اتخطّ الحذف لو الطول صفر. عند Replace All خزن نسخة النص قبل وبعد بموضع صفر لتبسيط التنفيذ في الملفات الصغيرة.

### اختبارات إضافية قبل الدمج

| جرّب | المتوقع |
|---|---|
| Undo بعد New | 409 والسجل يفضل فاضي |
| إدخال في موضع 500 والمستند فاضي | 400 والنص يفضل فاضي |
| كتابة «سلم» ثم إضافة «ا» عند 2 | «سلام» والمؤشر عند 3 |
| حذف الإيموجي من A😀ب عند 1 بطول 2 | Aب ثم Undo يرجّع النص الأصلي |
| Undo ثم كتابة حرف مختلف | canRedo بقيمة false |
| Replace All في Hello Hello ثم Undo مرة واحدة | رجوع الكلمتين |
| فتح ملف مش موجود | 404 مع بقاء النص الحالي |
| الحفظ مرتين بنفس الاسم بدون موافقة | 409 في المرة التانية مع بقاء الملف الأول |
