const rawQuestions = [
  {
    topic: "urllib",
    stem: "次のコードを実行した結果として正しいものを選べ",
    code: `from urllib import parse\ndata = {'key1': ['value1', 'value2'], 'key2': 'value3'}\nprint(parse.urlencode(data, doseq=True))`,
    correct: "key1=value1&key1=value2&key2=value3",
    wrong: ["key1=value1,value2&key2=value3", "key1=['value1', 'value2']&key2=value3", "key1=value1&key2=value3"],
    explanation: "doseq=Trueでは、リストの各要素が同じキーを使った個別のペアとしてエンコードされます。"
  },
  {
    topic: "関数",
    stem: "次のコードを実行して True が表示されるとき、【1】に入る正しいものを選べ",
    code: `def age_check(age, *, skip):\n    if skip:\n        return True\n    if age < 20:\n        raise ValueError('未成年です')\n\n【1】`,
    correct: "print(age_check(20, skip=True))",
    wrong: ["print(age_check(19, skip=False))", "print(age_check(20, True))", "print(age_check(20))"],
    explanation: "skipは * より後にあるキーワード専用引数です。skip=Trueなら最初のreturnでTrueを返します。"
  },
  {
    topic: "I/O",
    stem: "以下のコードの実行結果として正しいものを選べ",
    code: `import io\ns = io.StringIO('Hello, world!')\ns.close()\nresult = s.getvalue()\nprint(result)`,
    correct: "ValueError: I/O operation on closed file.",
    wrong: ["Hello, world!", "None", "空の文字列"],
    explanation: "StringIOをcloseした後はgetvalue()で内容を取得できず、ValueErrorが発生します。"
  },
  {
    topic: "例外",
    stem: "次のコードですべての通常のエラーを捕捉するため、【1】に入るものを選べ",
    code: `try:\n    skip\nexcept 【1】 as e:\n    print(e)`,
    correct: "Exception",
    wrong: ["ValueError", "TypeError", "NotImplemented"],
    explanation: "Exceptionは、通常の多くの組み込み例外の基底クラスです。ValueErrorやTypeErrorだけでは他の種類を捕捉できません。"
  },
  {
    topic: "ジェネレーター",
    stem: "以下のコードの実行結果として正しいものを選べ",
    code: `result = (x ** 2 for x in range(5))\nprint(type(result))`,
    correct: "<class 'generator'>",
    wrong: ["<class 'dict'>", "<class 'tuple'>", "<class 'list'>"],
    explanation: "丸括弧を使った内包表記はジェネレーター式です。値を一度に作らず、必要なときに順番に生成します。"
  },
  {
    topic: "コンテキスト管理",
    stem: "コンテキストマネージャーを満たす独自クラスをwith文で使ったとき、ブロック内で発生した例外を受け取るメソッドを選べ",
    correct: "__exit__",
    wrong: ["__enter__", "__init__", "受け取れない"],
    explanation: "withブロックを抜けるときに__exit__が呼ばれ、例外の型・値・トレースバックを引数として受け取れます。"
  },
  {
    topic: "例外とファイル",
    stem: "コンテキストマネージャーの代わりにtry・except・finally・elseを使う場合、ファイルを開いた後の読み取り処理はどこに置くのが適切か選べ",
    correct: "tryセクション内",
    wrong: ["exceptセクション内", "finallyセクション内", "elseセクション内"],
    explanation: "読み取りで発生する可能性のある例外を捕捉するため、処理本体はtryに置きます。closeなどの後片付けはfinallyに置きます。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が ['APPLE'] になるとき、【1】に入る正しいものを選べ",
    code: `【1】`,
    correct: "[s.upper() for s in ['apple', 'banana', 'cherry'] if s[0] == 'a']",
    wrong: ["[s.upper() for s in ['apple', 'banana', 'cherry'] if s[1] == 'a']", "[s.upper() for s in ['apple', 'banana', 'cherry'] if s[-1] == 'a']", "[s.upper() for s in ['apple', 'banana', 'cherry'] if s[:] == 'a']"],
    explanation: "s[0]は先頭文字です。先頭がaなのはappleだけで、upper()によってAPPLEになります。"
  },
  {
    topic: "日時",
    stem: "以下のコードの実行結果の説明として正しいものを選べ",
    code: `from datetime import datetime\nfrom zoneinfo import ZoneInfo\nnow = datetime.now(ZoneInfo('Asia/Tokyo'))\nprint(now.astimezone(ZoneInfo('America/New_York')))`,
    correct: "ニューヨーク時間で現在の日時が表示される",
    wrong: ["日本時間で現在の日時が表示される", "エラーが発生する", "タイムゾーン情報が失われた現在の日時が表示される"],
    explanation: "astimezone()は同じ時点を指定したタイムゾーンへ変換します。表示時刻はAmerica/New_Yorkになります。"
  },
  {
    topic: "secrets",
    stem: "secretsモジュールを使用して、安全な乱数の16進数表現を生成する関数を選べ",
    correct: "token_hex",
    wrong: ["token_bytes", "hex_token", "token_string"],
    explanation: "secrets.token_hex()は、安全なランダムバイトを16進数文字列として返します。"
  },
  {
    topic: "関数",
    stem: "実行結果が {'name': 'taro', 'age': 20, 'email': 'taro@example.com'} になるとき、【1】に入るものを選べ",
    code: `def user_information(name, age, email):\n    return {\n        'name': name,\n        'age': age,\n        'email': email\n    }\n\n【1】`,
    correct: `print(user_information("taro", 20, "taro@example.com"))`,
    wrong: [`print(user_information("taro", "taro@example.com", 20))`, `print(user_information("taro@example.com", 20, "taro"))`, `print(user_information("taro", 20, "taro@example.com", "tokyo"))`],
    explanation: "位置引数は定義されたname、age、emailの順番で対応します。引数の個数も3個でなければなりません。"
  },
  {
    topic: "文字列",
    stem: "以下のコードの実行結果として正しいものを選べ",
    code: `target = "any text"\nprint(" ".join(target))`,
    correct: "a n y   t e x t",
    wrong: ["any text", "anytext", "a n y t e x t"],
    explanation: "joinは文字列を1文字ずつ取り出し、その間に空白を挿入します。元の空白の前後にも区切りの空白が入ります。"
  },
  {
    topic: "計測",
    stem: "次のコードの実行結果として正しい説明を選べ",
    code: `import timeit\ndef my_function():\n    return [x * 2 for x in range(1000)]\n\ntimeit.timeit('my_function()', globals=globals())`,
    correct: "my_functionの1,000,000回実行にかかった時間を示す",
    wrong: ["エラーが発生する", "globals関数は存在しないためエラーになる", "'my_function()'という文字列そのものの処理時間を示す"],
    explanation: "timeit.timeitの既定のnumberは1,000,000です。globalsを渡すことで、その名前空間のmy_functionを実行できます。"
  },
  {
    topic: "計測",
    stem: "Python関数my_functionの実行時間を正確に計測するのに最適なコードを選べ",
    code: `def my_function():\n    return [x * 2 for x in range(1000)]`,
    correct: `import timeit\nduration = timeit.timeit("my_function()", globals=globals())`,
    wrong: [`import datetime\nstart = datetime.datetime.now()\nmy_function()\nend = datetime.datetime.now()\nduration = end - start`, `import time\nstart = time.time()\nmy_function()\nend = time.time()\nduration = end - start`, `import os\nstart = os.times()\nmy_function()\nend = os.times()\nduration = end[4] - start[4]`],
    explanation: "timeitは繰り返し実行などにより短いコードの実行時間を計測するために設計されています。"
  },
  {
    topic: "例外",
    stem: "次のコードを実行した結果として正しいものを選べ",
    code: `def func2():\n    try:\n        num = 10 / 0.2\n    except ZeroDivisionError:\n        print('0でわることはできません')\n    else:\n        print(f'結果 {num}')\n\nfunc2()`,
    correct: "結果 50.0",
    wrong: ["結果 5", "NameError: name 'num' is not defined", "ZeroDivisionError: division by zero"],
    explanation: "0.2はゼロではないため例外は発生せず、elseが実行されます。10 ÷ 0.2は50.0です。"
  },
  {
    topic: "関数",
    stem: "キーワード引数を使い、指定された辞書を表示する正しい呼び出しを選べ",
    code: `def user_information(name, age, email):\n    return {'name': name, 'age': age, 'email': email}`,
    correct: `print(user_information(name='taro', email='taro@example.com', age=20))`,
    wrong: [`print(user_information(username='taro', email='taro@example.com', age=20))`, `print(user_information(name='taro', email=20, age='taro@example.com'))`, `print(user_information("taro", 20, "taro@example.com", "tokyo"))`],
    explanation: "キーワード引数は順不同ですが、関数定義にあるname・age・emailという名前を正しく指定する必要があります。"
  },
  {
    topic: "例外",
    stem: "try文で使用する各節の正しい順番を選べ",
    correct: "try → except → else → finally",
    wrong: ["try → else → except → finally", "try → else → finally → except", "try → except → finally → else"],
    explanation: "elseはexceptの後、finallyは最後に置きます。elseとfinallyは必要な場合だけ記述します。"
  },
  {
    topic: "コード品質",
    stem: "Blackを実行したとき、自動的に修正されるコードを選べ",
    correct: "不適切なインデントを含むコード",
    wrong: ["文法的に間違ったコード", "未使用の変数を含むコード", "未使用のモジュールを含むコード"],
    explanation: "Blackはコードフォーマッターで、インデントや空白などの書式を統一します。構文エラーや未使用コードの意味的な修正は行いません。"
  },
  {
    topic: "shutil",
    stem: "ソースとコピー先を指定し、最終アクセス時刻や最終変更時刻などのメタデータもコピーする関数を選べ",
    correct: "shutil.copy2(src, dst)",
    wrong: ["shutil.move(src, dst)", "shutil.copy(src, dst)", "shutil.copyfile(src, dst)"],
    explanation: "copy2はcopyの処理に加えて、copystatを使って可能な限りメタデータも保持します。"
  },
  {
    topic: "itertools",
    stem: "itertools.chain()を正しく利用しているものを選べ",
    correct: "itertools.chain([1, 2, 3], (4, 5, 6), '789')",
    wrong: ["itertools.chain([1, 2, 3], 456, '789')", "itertools.chain([1, 2, 3], [4, 5, 6], 789)", "itertools.chain(123, (4, 5, 6), '789')"],
    explanation: "chainへ渡す各引数は反復可能オブジェクトである必要があります。リスト、タプル、文字列は反復できますが整数は反復できません。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が [0, 2, 8, 18] になるとき、【1】に入る正しいものを選べ",
    correct: "[x * 2 for x in [i ** 2 for i in range(4)]]",
    wrong: ["[i * 2 for x in [i ** 2 for i in range(4)]]", "[x * 2 for x in [i ** 2 for i in range(3)]]", "[x2 for x in [i2 for i in range(4)]]"],
    explanation: "内側で[0, 1, 4, 9]を作り、外側で各要素を2倍して[0, 2, 8, 18]にします。"
  },
  {
    topic: "secrets",
    stem: "安全な乱数生成向けに設計され、トークンやパスワードリセットリンクなどに使われるモジュールを選べ",
    correct: "secrets",
    wrong: ["random", "hashlib", "os"],
    explanation: "secretsは暗号学的に安全な乱数を生成するための標準モジュールです。randomはセキュリティ用途に適しません。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が [0, 2, 4] になるとき、【1】に入る正しいものを選べ",
    correct: "[x for x in range(5) if x % 2 == 0]",
    wrong: ["[x for x in range(5) if x % 2 == 1]", "(x for x in range(5) if x % 2 == 0)", "[x for x in range(5)]"],
    explanation: "x % 2 == 0は偶数の条件です。角括弧なので結果はリストになります。"
  },
  {
    topic: "os",
    stem: "os.renamesを使ってold.txtをnew.txtへ変更するとき、引数の正しい順番を選べ",
    correct: "os.renames('old.txt', 'new.txt')",
    wrong: ["os.renames('new.txt', 'old.txt')", "os.renames(['old.txt', 'new.txt'])", "os.renames(from='old.txt', to='new.txt')"],
    explanation: "第1引数に現在の名前、第2引数に新しい名前を指定します。"
  },
  {
    topic: "仮想環境",
    stem: "Pythonのvenvは何をするためのツールか、正しいものを選べ",
    correct: "特定のPythonプロジェクトのために独立した環境を作成する",
    wrong: ["Pythonのバージョンをアップグレードする", "Pythonプログラムをコンパイルする", "Pythonのソースコードを分析する"],
    explanation: "venvはプロジェクトごとにパッケージなどを分離した仮想環境を作ります。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が [0, 0, 0, 0, 1, 2, 0, 2, 4] になるとき、【1】に入る正しいものを選べ",
    correct: "[i * j for i in range(3) for j in range(3)]",
    wrong: ["[i + j for i in range(3) for j in range(3)]", "[j ** i for i in range(3) for j in range(3)]", "[j // i for i in range(3) for j in range(3)]"],
    explanation: "iを0、1、2と進め、それぞれについてjを0、1、2と進めて積を並べます。"
  },
  {
    topic: "関数",
    stem: "次のコードを実行した結果として正しいものを選べ",
    code: `def func():\n    a, b, c = 1, 2, 3\n    return a, b, c\n\nprint(func())`,
    correct: "(1, 2, 3)",
    wrong: ["[1, 2, 3]", "('1', '2', '3')", "None"],
    explanation: "複数の値をカンマでreturnすると、1つのタプルにまとめて返されます。"
  },
  {
    topic: "例外",
    stem: "次のPythonコードが実行された場合に出力されるメッセージを選べ",
    code: `try:\n    x = 1 / 0\n    y = undefined_variable\nexcept (ZeroDivisionError, NameError) as e:\n    print(str(e))`,
    correct: "division by zero",
    wrong: ["name 'undefined_variable' is not defined", "何も出力されない", "両方のメッセージが出力される"],
    explanation: "1 / 0で最初の例外が発生すると直ちにexceptへ移るため、次のundefined_variableの行は実行されません。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が [0, 1, 4, 9, 16] になるとき、【1】に入る正しいものを選べ",
    correct: "[x ** 2 for x in range(5)]",
    wrong: ["[i ** 2 for x in range(5)]", "[for x in range(5): x ** 2]", "(x ** 2 for x in range(5))"],
    explanation: "range(5)の0〜4を順にxへ入れ、x ** 2で二乗した値をリストにします。"
  },
  {
    topic: "shutil",
    stem: "ソースディレクトリと、その中のサブディレクトリ・ファイルをすべて新しい場所へコピーする関数を選べ",
    correct: "shutil.copytree(src, dst)",
    wrong: ["shutil.copy2(src, dst)", "shutil.copyfile(src, dst)", "shutil.copy(src, dst)"],
    explanation: "copytreeはディレクトリツリー全体を再帰的にコピーします。その他は主に単一ファイル用です。"
  },
  {
    topic: "pathlib",
    stem: "以下のコードの実行結果の説明として正しいものを選べ",
    code: `from pathlib import Path\np = Path('.')\nlist(p.glob('*.log'))`,
    correct: "現在のディレクトリにある'.log'拡張子のファイルのリストを返す",
    wrong: ["現在のディレクトリにある'.log'拡張子のファイル数を返す", "現在のディレクトリにあるすべてのファイルのリストを返す", "エラーが発生する"],
    explanation: "glob('*.log')は現在のディレクトリ直下で.logに一致するPathを生成し、list()が一覧にします。"
  },
  {
    topic: "辞書",
    stem: "次のコードを実行した結果として正しいものを選べ",
    code: `def unpacked_dict():\n    a, b = {'a': 1, 'b': 2}\n    return a, b\n\nprint(unpacked_dict())`,
    correct: "('a', 'b')",
    wrong: ["['a', 'b']", "({'a': 1}, {'b': 2})", "('a', 'b', 1, 2)"],
    explanation: "辞書をそのまま反復・アンパックするとキーが取り出されます。return a, bはタプルを返します。"
  },
  {
    topic: "I/O",
    stem: "以下のコードの実行結果として正しいものを選べ",
    code: `import io\nwith io.StringIO('Hello, world!') as stream:\n    stream.write('\\nBye!')\n    result = stream.getvalue()\nprint(result)`,
    correct: "\\nBye!, world!",
    wrong: ["Hello, world!", "\\nBye!", "Hello, world!\\nBye!"],
    explanation: "StringIOのカーソルは先頭にあるため、writeは冒頭の5文字を上書きします。改行・Bye!の後ろに元の', world!'が残ります。"
  },
  {
    topic: "辞書",
    stem: "Pythonの辞書からキーと値のペアを取り出すための正しいメソッドを選べ",
    correct: "items()",
    wrong: ["keys()", "values()", "pairs()"],
    explanation: "items()は(key, value)のペアを返します。keys()はキー、values()は値だけです。"
  },
  {
    topic: "関数",
    stem: "次の【1】に入れるとエラーになる関数呼び出しを選べ",
    code: `def user_information(name, age, email):\n    return {\n        'name': name,\n        'age': age,\n        'email': email\n    }\n\n【1】`,
    correct: `print(user_information(name='taro', 'taro@example.com', age=20))`,
    wrong: [`print(user_information("taro", 20, email="taro@example.com"))`, `print(user_information("taro", 20, "taro@example.com"))`, `print(user_information("taro", age=20, email="taro@example.com"))`],
    explanation: "キーワード引数name='taro'の後ろに位置引数'taro@example.com'を書いているため、SyntaxErrorになります。"
  },
  {
    topic: "反復処理",
    stem: "以下のコードの実行結果として正しいものを選べ",
    code: `list1 = [1, 2, 3]\nlist2 = [4, 5, 6, 7]\nresult = []\nfor i, j in zip(list1, list2):\n    result.append((i, j))\nprint(result)`,
    correct: "[(1, 4), (2, 5), (3, 6)]",
    wrong: ["[(1, 4), (2, 5), (3, 6), (None, 7)]", "[(1, 4), (2, 5), (3, 6), (7)]", "[(1, 4), (2, 5), (3, 6), (7, 7)]"],
    explanation: "zipは最も短い反復可能オブジェクトが終わった時点で停止するため、list2の7は使われません。"
  },
  {
    topic: "ジェネレーター",
    stem: "以下のコードを対話的に実行した場合の結果として、問題集が正解としているものを選べ",
    code: `def my_generator():\n    yield 1\n    yield 2\n    yield 3\n\ng = my_generator()\nnext(g)\nnext(g)\nnext(g)\nnext(g)`,
    correct: "1\n2\n3\nStopIteration",
    wrong: ["1\n2\n3\n4", "1\n2\n3\nNone", "StopIteration"],
    explanation: "nextを3回呼ぶと1、2、3を順に受け取り、4回目は生成する値がないためStopIterationになります。※通常の.pyファイルではprintがない戻り値は表示されず、対話環境での表示を前提とした設問です。"
  },
  {
    topic: "引数展開",
    stem: "実行結果が abc になるとき、【1】に入る正しいものを選べ",
    code: `def join_char(*args):\n    word = ""\n    for i in args:\n        word += i\n    return word\n\nt_word = ("a", "b", "c")\n【1】`,
    correct: "print(join_char(*t_word))",
    wrong: ["print(join_char(t_word))", "print(join_char(**t_word))", "print(join_char(+t_word))"],
    explanation: "*t_wordはタプルを3つの位置引数'a'、'b'、'c'へ展開します。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が ['a', 'b', 'c'] になるとき、【1】に入る正しいものを選べ",
    correct: "[x for x in 'abc' for y in '123' if y == '1']",
    wrong: ["[x for x in 'abc' for y in '123' if y == 'a']", "[x for x in 'abc' for y in '123' if y == 'a']", "[x for x in 'abc' for y in '123' if y == '0']"],
    explanation: "各xについてyは'1'、'2'、'3'と動き、yが'1'のときだけxを1回追加するため、a・b・cが1回ずつ入ります。"
  },
  {
    topic: "PEP 8",
    stem: "PEP 8に従ったPythonコードで、1段階のインデントに使う正しいスペース数を選べ",
    correct: "4スペース",
    wrong: ["3スペース", "2スペース", "タブ文字"],
    explanation: "PEP 8では、インデント1段につき4個のスペースを使用することが推奨されています。"
  }
];

// PDFの解答レビューでは正解が常に先頭表示されるため、暗記にならないよう
// 正解位置を問題ごとに分散させる。並びは毎回同じなので復習時に混乱しない。
const answerPositions = [1, 3, 0, 2];
const questions = rawQuestions.map((question, index) => {
  const answer = answerPositions[index % answerPositions.length];
  const choices = [...question.wrong];
  choices.splice(answer, 0, question.correct);
  return { ...question, choices, answer };
});
