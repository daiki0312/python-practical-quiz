const exam3FromExam1 = (number, overrides = {}) => ({ ...rawQuestions[number - 1], ...overrides });
const exam3FromExam2 = (number, overrides = {}) => ({ ...exam2RawQuestions[number - 1], ...overrides });

const exam3RawQuestions = [
  exam3FromExam2(27),
  exam3FromExam2(11),
  exam3FromExam1(5),
  exam3FromExam2(17),
  exam3FromExam2(34),
  exam3FromExam2(6),
  {
    topic: "itertools",
    stem: "以下のコードでitertools.chain()を正しく利用しているものを選べ",
    code: `import itertools`,
    correct: "itertools.chain([1, 2, 3], (4, 5, 6), '789')",
    wrong: ["itertools.chain([1, 2, 3], 456, '789')", "itertools.chain([1, 2, 3], [4, 5, 6], 789)", "itertools.chain(123, (4, 5, 6), '789')"],
    explanation: "chain()へ渡す各引数は反復可能オブジェクトである必要があります。リスト、タプル、文字列は反復できますが、通常の整数は反復できません。"
  },
  exam3FromExam2(25),
  {
    topic: "ファイル",
    stem: "data.txtを読み込み、すべての内容を表示するために【1】、【2】、【3】へ入る正しい組み合わせを選べ",
    code: `with open(【1】, 【2】) as f:\n    print(f.【3】())`,
    correct: "【1】'data.txt'　【2】'r'　【3】read",
    wrong: ["【1】'data.txt'　【2】'w'　【3】read", "【1】'data.txt'　【2】'r'　【3】write", "【1】'r'　【2】'data.txt'　【3】read"],
    explanation: "open()の第1引数はファイル名、第2引数のrは読み込みモードです。すべての内容はread()で取得します。"
  },
  exam3FromExam2(20),
  {
    topic: "PEP 8",
    stem: "PEP 8に従ったPythonコードで、1行の最大文字数として正しいものを選べ",
    correct: "79文字",
    wrong: ["72文字", "100文字", "120文字"],
    explanation: "PEP 8ではコード行を最大79文字に制限することが推奨されています。長いコメントやdocstringは72文字が推奨です。"
  },
  exam3FromExam1(33),
  {
    topic: "アンパック",
    stem: "実行結果が(-1, 0, 1, 2, 3, 4, 5)になるとき、【1】へ入る正しい記述を選べ",
    code: `def nested_tuple():\n    n_tp = ((-1, 0), (1, 2, 3), (4, 5))\n    【1】 = n_tp\n    return (a, b, c, d, e, f, g)\n\nprint(nested_tuple())`,
    correct: "(a, b), (c, d, e), (f, g)",
    wrong: ["(a, b, c, d, e, f, g)", "[a, b, c, d, e, f, g]", "a, b, c, d, e, f, g"],
    explanation: "右辺は2要素、3要素、2要素のタプルを持つ入れ子構造なので、左辺も同じ形にしてアンパックします。"
  },
  {
    topic: "戻り値",
    stem: "次のコードの実行結果として正しいものを選べ",
    code: `def func():\n    a, b, c = 1, 2, 3\n    return a, b, c\n\nprint(func())`,
    correct: "(1, 2, 3)",
    wrong: ["[1, 2, 3]", "('1', '2', '3')", "None"],
    explanation: "return a, b, cは3個の値をタプルにまとめて返します。"
  },
  exam3FromExam1(37),
  exam3FromExam1(1),
  {
    topic: "secrets",
    stem: "安全な乱数生成向けに設計され、トークンやパスワードリセットリンクなどに使用されるモジュールを選べ",
    correct: "secrets",
    wrong: ["random", "hashlib", "os"],
    explanation: "セキュリティ用途の乱数やトークン生成にはsecretsモジュールを使用します。randomはシミュレーション用途で、暗号学的用途には適しません。"
  },
  exam3FromExam2(12),
  exam3FromExam1(3),
  {
    topic: "型ヒント",
    stem: "関数の引数と戻り値の両方に適切な型ヒントを付けているものを選べ",
    correct: `def add(a: int, b: int) -> int:\n    return a + b`,
    wrong: [`def add(a, b) -> int:\n    return a + b`, `def add(a: int, b: int):\n    return a + b`, `def add(a, b) : -> int\n    return a + b`],
    explanation: "引数の型は引数名の後ろへ: int、戻り値の型は引数リストの後ろへ-> intと記述します。"
  },
  exam3FromExam1(35),
  exam3FromExam1(19),
  exam3FromExam1(36),
  exam3FromExam1(30),
  exam3FromExam2(23),
  exam3FromExam2(10),
  {
    topic: "関数",
    stem: "次の【1】に入る仮引数として、構文エラーになる記述を選べ",
    code: `def user_information(【1】):\n    return {\n        'name': name,\n        'age': age,\n        'email': email\n    }`,
    correct: "name=None, age=None, email",
    wrong: ["name, age, email", "name, age=None, email=None", "name, age, email=None"],
    explanation: "既定値のある位置引数の後ろに、既定値のない位置引数emailを置くことはできないため、SyntaxErrorになります。"
  },
  {
    topic: "デコレーター",
    stem: "以下のコードの実行結果として正しいものを選べ",
    code: `from functools import wraps\n\ndef my_decorator(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        print('calling decorated function')\n        return func(*args, **kwargs)\n    return wrapper\n\n@my_decorator\ndef my_decorated_func():\n    \"\"\"this is my decorated func\"\"\"\n    print('inside function')\n    print(my_decorated_func.__name__)\n    print(my_decorated_func.__doc__)\n\nmy_decorated_func()`,
    correct: "calling decorated function\ninside function\nmy_decorated_func\nthis is my decorated func",
    wrong: ["wrapper\ncalling decorated function\ninside function\nNone", "my_decorator\ncalling decorated function\ninside function\nthis is my decorated func", "this is my decorated func\nNone"],
    explanation: "デコレーターが最初の行を表示してから元の関数を呼びます。@wrapsにより、ラッパーへ元の関数名とdocstringが引き継がれます。"
  },
  {
    topic: "コンテキスト管理",
    stem: "UserRegisterContextをwith文で使用できるコンテキストマネージャーとして実装するために必要なメソッドを選べ",
    code: `with UserRegisterContext("taro", 12) as u_r:\n    print(u_r.name)`,
    correct: "__enter__ と __exit__",
    wrong: ["__enter__ と __out__", "__input__ と __exit__", "__setup__ と __exit__"],
    explanation: "with文で使用するクラスは、開始時に呼ばれる__enter__()と終了時に呼ばれる__exit__()を実装します。"
  },
  exam3FromExam2(31),
  {
    topic: "日時",
    stem: "以下のコードのうち、特定の日付から正確に1週間前を計算できないものを選べ",
    code: `from datetime import datetime, timedelta\nspecific_date = datetime.now()`,
    correct: "specific_date - timedelta(months=0.25)",
    wrong: ["specific_date - timedelta(weeks=1)", "specific_date - timedelta(days=7)", "specific_date - timedelta(seconds=604800)"],
    explanation: "timedeltaにはmonths引数がないためTypeErrorになります。1週間はweeks=1、days=7、seconds=604800のいずれでも表せます。"
  },
  exam3FromExam2(9),
  exam3FromExam2(2),
  exam3FromExam2(30),
  exam3FromExam2(35),
  exam3FromExam2(14),
  exam3FromExam1(21),
  exam3FromExam2(40),
  exam3FromExam2(3),
  exam3FromExam2(26)
];

const exam3AnswerPositions = [2, 0, 3, 1];
const exam3Questions = exam3RawQuestions.map((question, index) => {
  const answer = exam3AnswerPositions[index % exam3AnswerPositions.length];
  const choices = [...question.wrong];
  choices.splice(answer, 0, question.correct);
  return { ...question, choices, answer };
});
