const exam2RawQuestions = [
  {
    topic: "Enum",
    stem: "enumを使った評価に関して、次の選択肢の中で正しいものを選べ",
    correct: "Enumの要素は、同じEnumクラスの同じメンバーであることが確認されるまで、他のどんなものとも等しくない",
    wrong: ["Enumの要素は、そのvalueが同じであれば常に等しいと評価される", "Enumの要素は、そのkeyが同じであれば等しいと評価される", "Enumの要素は、そのnameが同じであれば等しいと評価される"],
    explanation: "Enumのメンバーは、そのEnumクラスに属する固有のオブジェクトです。別のEnumクラスのメンバーや単なる値とは同じとは評価されません。"
  },
  {
    topic: "timeit",
    stem: "Pythonの関数my_functionの実行時間を正確に計測する場合、最適なコードを選べ",
    code: `def my_function():\n    return [x * 2 for x in range(1000)]\n\n【計測をするコード】`,
    correct: `import timeit\nduration = timeit.timeit("my_function()", globals=globals())`,
    wrong: [`import datetime\nstart = datetime.datetime.now()\nmy_function()\nend = datetime.datetime.now()\nduration = end - start`, `import time\nstart = time.time()\nmy_function()\nend = time.time()\nduration = end - start`, `import os\nstart = os.times()\nmy_function()\nend = os.times()\nduration = end[4] - start[4]`],
    explanation: "短いPythonコードの実行時間の測定にはtimeitが適しています。globals()を渡すことで、現在の名前空間にあるmy_functionを呼び出せます。"
  },
  {
    topic: "文字列",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `print("aaa bbb".title())`,
    correct: "Aaa Bbb",
    wrong: ["Aaa bbb", "aaa Bbb", "AAA BBB"],
    explanation: "str.title()は各単語の先頭文字を大文字にし、それ以外を小文字にします。"
  },
  {
    topic: "ジェネレーター",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `def my_generator():\n    yield 'a'\n    yield 'b'\n\ng = my_generator()\nprint(next(g))\nprint(next(g))\ntry:\n    next(g)\nexcept StopIteration:\n    print('No more elements')`,
    correct: "a\nb\nNo more elements",
    wrong: ["a\nb\nStopIteration", "a\nb\nc", "a\nb"],
    explanation: "最初の2回はaとbを表示します。3回目は値が尽きてStopIterationが発生しますが、exceptで捕捉され、No more elementsが表示されます。"
  },
  {
    topic: "コピー",
    stem: "次のコードの実行結果として正しいものを選べ",
    code: `import copy\nlst1 = [1, [2, 3], 4]\nlst2 = list(lst1)\nlst3 = copy.deepcopy(lst1)\nlst1[1][0] = 'X'\nprint(lst2[1][0], lst3[1][0])`,
    correct: "X 2",
    wrong: ["2 X", "X X", "2 2"],
    explanation: "list(lst1)は浅いコピーなので内側のリストを共有します。deepcopyしたlst3の内側のリストは独立しています。"
  },
  {
    topic: "例外",
    stem: "複数の例外を1つのexcept節で捕捉する正しい記述を選べ",
    correct: "except (Exception1, Exception2):",
    wrong: ["except Exception1 and Exception2:", "except Exception1 or Exception2:", "except Exception1, Exception2:"],
    explanation: "複数の例外クラスを捕捉するときは、例外クラスをタプルにまとめます。"
  },
  {
    topic: "辞書",
    stem: "Pythonの辞書からキーと値のペアを取り出すための正しいメソッドを選べ",
    correct: "items()",
    wrong: ["keys()", "values()", "pairs()"],
    explanation: "items()は辞書のキーと値を(key, value)の組として返します。"
  },
  {
    topic: "関数",
    stem: "次のコードを実行してTrueが表示されるとき、【1】に入る正しいものを選べ",
    code: `def age_check(age, skip, /):\n    if skip:\n        return True\n    if age < 20:\n        raise ValueError('未成年です')\n\n【1】`,
    correct: "print(age_check(20, True))",
    wrong: ["print(age_check(19, skip=False))", "print(age_check(age=20, True))", "print(age_check(19))"],
    explanation: "/より前のageとskipは位置専用引数です。20とTrueを位置引数で渡すと、最初のreturnでTrueが返ります。"
  },
  {
    topic: "引数展開",
    stem: "実行結果が指定された辞書になるとき、【1】に入る正しいものを選べ",
    code: `def attach_custom_dict(**kwargs):\n    default_dict = {'address': 'tokyo'}\n    for key, value in kwargs.items():\n        default_dict[key] = value\n    return default_dict\n\nuser = {'name': 'taro', 'age': 20}\n【1】`,
    note: "実行結果: {'address': 'tokyo', 'name': 'taro', 'age': 20}\n※辞書の表示順は作成・追加順です。PDFではキー順が異なりますが、辞書としては同じ内容です。",
    correct: "print(attach_custom_dict(**user))",
    wrong: ["print(attach_custom_dict(user))", "print(attach_custom_dict(*user))", "print(attach_custom_dict(+user))"],
    explanation: "**userは辞書の各要素をキーワード引数name='taro'、age=20として展開します。"
  },
  {
    topic: "urllib",
    stem: "次のコードの実行結果として正しいものを選べ",
    code: `from urllib import parse\nquery = 'key1=value1&key1=value2&key2=value3'\nprint(parse.parse_qsl(query))`,
    correct: "[('key1', 'value1'), ('key1', 'value2'), ('key2', 'value3')]",
    wrong: ["{'key1': ['value1', 'value2'], 'key2': 'value3'}", "{'key1': 'value2', 'key2': 'value3'}", "[('key1', 'value2'), ('key2', 'value3')]"],
    explanation: "parse_qsl()はクエリ文字列を、キーと値のタプルからなるリストとして返します。同じキーも個別に保持されます。"
  },
  {
    topic: "例外とファイル",
    stem: "次のコードを実行した際の出力を選べ",
    code: `try:\n    f = open('nonexistent_file.txt', 'r')\n    print(f.read())\nexcept FileNotFoundError:\n    print('File not found')\nfinally:\n    print('Finally block')`,
    correct: "File not found\nFinally block",
    wrong: ["Finally block", "何も出力されない", "File not found"],
    explanation: "存在しないファイルを開くとFileNotFoundErrorが発生してexceptが実行され、その後finallyも必ず実行されます。"
  },
  {
    topic: "文字列",
    stem: "次のPythonコードのうち、エラーが発生するものを選べ",
    correct: `"Hello !".search(" ")`,
    wrong: [`"Hello !".find(" ")`, `import re\nre.search(" ", "Hello !")`, "エラーは発生しない"],
    explanation: "strにはsearch()メソッドがないためAttributeErrorになります。find()はstrのメソッドで、re.search()も有効です。"
  },
  {
    topic: "timeit",
    stem: "次のコードの実行結果として最も適切な説明を選べ",
    code: `import timeit\ndef my_function():\n    return [x * 2 for x in range(1000)]\n\ntimeit.timeit('my_function()', globals=globals())`,
    correct: "my_functionの1,000,000回実行にかかった時間を返す",
    wrong: ["エラーが発生する", "globals関数は存在しないためエラーになる", "文字列'my_function()'を処理せず、その文字列自体の実行時間を返す"],
    explanation: "timeit.timeitの既定のnumberは1,000,000です。戻り値は秒数です。通常の.pyファイルではprintしていないため、値は画面表示されません。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が指定されたリストになるとき、正しい式を選べ",
    note: "実行結果: [0, 0, 0, 0, 1, 2, 0, 2, 4]",
    correct: "[i * j for i in range(3) for j in range(3)]",
    wrong: ["[i + j for i in range(3) for j in range(3)]", "[j ** i for i in range(3) for j in range(3)]", "[j // i for i in range(3) for j in range(3)]"],
    explanation: "iとjがそれぞれ0、1、2を取り、各組み合わせの積が順番にリストへ追加されます。"
  },
  {
    topic: "例外とファイル",
    stem: "コンテキストマネージャーの代わりにtry・except・finally・elseを使う場合、ファイルの読み取り処理を配置する適切な場所を選べ",
    correct: "tryセクション内",
    wrong: ["exceptセクション内", "finallyセクション内", "elseセクション内"],
    explanation: "読み取り中に発生する可能性がある例外を捕捉するため、読み取り処理はtryに置きます。後片付けはfinallyに置きます。"
  },
  {
    topic: "ファイル",
    stem: "テキストファイルを書き込みモードで新規作成または上書きするとき、最も適切なファイルモードを選べ",
    correct: "w",
    wrong: ["a", "r", "rb"],
    explanation: "wは書き込みモードです。ファイルがなければ作成し、存在すれば内容を切り詰めて上書きします。"
  },
  {
    topic: "アンパック",
    stem: "次の選択肢から、エラーになる記述を選べ",
    correct: `a, b, c, d = "aiu"`,
    wrong: [`a, b, c, d = 1, 2, 3, 4`, `a, b, c, d = "12ai"`, `a, b, c, d = [1, 2, 3, 4]`],
    explanation: "左辺には4個の変数がありますが、文字列'aiu'の要素は3個なので、アンパックできずValueErrorになります。"
  },
  {
    topic: "辞書",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `def unpacked_dict():\n    a, b = {'a': 1, 'b': 2}\n    return a, b\n\nprint(unpacked_dict())`,
    correct: "('a', 'b')",
    wrong: ["['a', 'b']", "({'a': 1}, {'b': 2})", "('a', 'b', 1, 2)"],
    explanation: "辞書をそのまま反復・アンパックするとキーが取り出されます。return a, bはタプルを返します。"
  },
  {
    topic: "日時",
    stem: "以下のコードの実行結果の説明で正しいものを選べ",
    code: `from datetime import datetime\nfrom zoneinfo import ZoneInfo\nnow = datetime.now(ZoneInfo('Asia/Tokyo'))\nprint(now.astimezone(ZoneInfo('America/New_York')))`,
    correct: "ニューヨーク時間で現在の日時が表示される",
    wrong: ["日本時間で現在の日時が表示される", "エラーが発生する", "タイムゾーン情報が失われた現在の日時が表示される"],
    explanation: "astimezone()は同じ時点を指定したタイムゾーンへ変換します。表示されるタイムゾーンはAmerica/New_Yorkです。"
  },
  {
    topic: "os",
    stem: "os.renamesを使用してファイル名をold.txtからnew.txtに変更する場合、引数の正しい順番を選べ",
    correct: "os.renames('old.txt', 'new.txt')",
    wrong: ["os.renames('new.txt', 'old.txt')", "os.renames(['old.txt', 'new.txt'])", "os.renames(from='old.txt', to='new.txt')"],
    explanation: "os.renames(old, new)は、第1引数に変更前、第2引数に変更後のパスを渡します。"
  },
  {
    topic: "pathlib",
    stem: "以下のコードの実行結果の説明で正しいものを選べ",
    code: `from pathlib import Path\np = Path('.')\nlist(p.glob('*.log'))`,
    correct: "現在のディレクトリにある.log拡張子のファイルのリストを返す",
    wrong: ["現在のディレクトリにある.log拡張子のファイルの数を返す", "現在のディレクトリにあるすべてのファイルのリストを返す", "エラーが発生する"],
    explanation: "glob('*.log')は現在のディレクトリで.logに一致するPathを列挙し、list()がそれをリストにします。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が[0, 1, 4, 9, 16]になる正しい式を選べ",
    correct: "[x ** 2 for x in range(5)]",
    wrong: ["[i ** 2 for x in range(5)]", "[for x in range(5): x ** 2]", "(x ** 2 for x in range(5))"],
    explanation: "range(5)の各xを2乗してリストへ追加します。丸括弧の式はジェネレーターになります。"
  },
  {
    topic: "Counter",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `from collections import Counter\ndata = ['apple', 'banana', 'apple', 'orange', 'banana', 'banana']\nc = Counter(data)\nprint(c.most_common(2))`,
    correct: "[('banana', 3), ('apple', 2)]",
    wrong: ["[('apple', 2), ('banana', 3)]", "[('orange', 1), ('apple', 2)]", "[('banana', 3), ('orange', 1)]"],
    explanation: "most_common(2)は出現回数が多い順に上位2要素とその回数を返します。"
  },
  {
    topic: "型ヒント",
    stem: "型ヒントtuple[int, ...]に適合する呼び出しを選べ",
    code: `def func(data: tuple[int, ...]):\n    pass`,
    correct: "func((1, 2, 3))",
    wrong: ["func((1, 2, 3.4))", "func([1, 2, 3])", "func(1, 2, 3)"],
    explanation: "tuple[int, ...]は、任意個のint要素からなるタプルを表します。型ヒント自体は通常、実行時の型検査を強制しません。"
  },
  {
    topic: "Black",
    stem: "Blackを実行したときに、自動的に書式が修正されるコードを選べ",
    correct: "有効なPythonコードで、インデントなどの書式が不適切なコード",
    wrong: ["文法的に間違ったコード", "未使用の変数を含むコード", "未使用のモジュールを含むコード"],
    explanation: "Blackはコードフォーマッターです。有効なPythonコードの書式を整えますが、構文エラーや未使用変数・未使用importを修正するツールではありません。"
  },
  {
    topic: "関数",
    stem: "次の関数呼び出しのうち、実行時にエラーになるものを選べ",
    code: `def user_information(name, age, email):\n    return {\n        'name': name,\n        'age': age,\n        'email': email\n    }`,
    correct: `user_information("taro", 20, "taro@example.com", "tokyo")`,
    wrong: [`user_information("taro", 20, "taro@example.com")`, `user_information("taro", "taro@example.com", 20)`, `user_information("taro@example.com", 20, "taro")`],
    explanation: "関数が受け取る位置引数は3個です。4個渡す呼び出しはTypeErrorになります。型ヒントや型検査がないため、3個の値の型・順番が違っても呼び出し自体は成立します。"
  },
  {
    topic: "例外とファイル",
    stem: "存在するexist_file.txtを対象に、次のコードを実行した際の出力を選べ",
    code: `try:\n    f = open('exist_file.txt', 'r')\n    f.read()\n    print('File content')\nexcept FileNotFoundError:\n    print('File not found')\nfinally:\n    print('Finally block')`,
    correct: "File content\nFinally block",
    wrong: ["Finally block", "何も出力されない", "File not found"],
    explanation: "ファイルが存在するためtry内のFile contentが表示され、その後finallyのFinally blockも表示されます。"
  },
  {
    topic: "例外",
    stem: "次のコードを実行した場合に出力されるメッセージを選べ",
    code: `try:\n    x = 1 / 0\n    y = undefined_variable\nexcept (ZeroDivisionError, NameError) as e:\n    print(str(e))`,
    correct: "division by zero",
    wrong: ["name 'undefined_variable' is not defined", "何も出力されない", "両方のメッセージが出力される"],
    explanation: "最初の除算でZeroDivisionErrorが発生した時点でtryを抜けるため、次の行は実行されません。"
  },
  {
    topic: "スコープ",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `example_var = "グローバル変数"\n\nclass ExampleClass:\n    example_var = "クラス変数"\n\n    def call_method(self):\n        def inner_function():\n            example_var = "ローカル変数"\n            return example_var\n        return inner_function()\n\nexample_instance = ExampleClass()\nprint(example_instance.call_method())`,
    correct: "ローカル変数",
    wrong: ["クラス変数", "グローバル変数", "None"],
    explanation: "inner_function内で代入されたローカル変数example_varが、そのままreturnされます。"
  },
  {
    topic: "文字列",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `# oの後にはスペースが1個あります\ntarget = "Hello !"\nprint(target.find(" "))`,
    correct: "5",
    wrong: ["6", "-1", "エラーが発生する"],
    explanation: "文字列の位置は0から数えます。H=0、e=1、l=2、l=3、o=4なので、その次の空白は5です。PDFでは6が正解とされていますが、Pythonの実行結果は5です。"
  },
  {
    topic: "内包表記",
    stem: "実行結果が[0, 2, 4]になる正しい式を選べ",
    correct: "[x for x in range(5) if x % 2 == 0]",
    wrong: ["[x for x in range(5) if x % 2 == 1]", "(x for x in range(5) if x % 2 == 0)", "[x for x in range(5)]"],
    explanation: "0から4までのうち、2で割った余りが0になる偶数だけをリストへ追加します。"
  },
  {
    topic: "Unicode",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `import unicodedata\nprint(unicodedata.normalize('NFC', 'Spa\\u0301m'))`,
    correct: "Spám",
    wrong: ["Spam", "Spa\\u0301m", "S p a m"],
    explanation: "NFC正規化により、aと結合アクセントU+0301が合成文字áになります。"
  },
  {
    topic: "例外",
    stem: "try文における各節の正しい順番を選べ",
    correct: "try → except → else → finally",
    wrong: ["try → else → except → finally", "try → else → finally → except", "try → except → finally → else"],
    explanation: "完全なtry文では、tryの後にexcept、else、finallyの順で記述します。"
  },
  {
    topic: "辞書",
    stem: "辞書のキーと値をタプルのリストとして取得する正しいコードを選べ",
    correct: `data = {'name': 'a', 'age': 12, 'email': 'aaa@example.com'}\nprint([(a, b) for a, b in data.items()])`,
    wrong: [`data = {'name': 'a', 'age': 12, 'email': 'aaa@example.com'}\nprint([a, b for a, b in data.items()])`, `data = {'name': 'a', 'age': 12, 'email': 'aaa@example.com'}\nprint([a, b for a, b in data])`, `data = {'name': 'a', 'age': 12, 'email': 'aaa@example.com'}\nprint([(a, b) for a, b in data])`],
    explanation: "data.items()からキーと値をa、bへアンパックし、(a, b)というタプルにしてリストへ追加します。"
  },
  {
    topic: "並べ替え",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `from operator import itemgetter\nitems = [(1, 'b', 3), (2, 'a', 1), (1, 'a', 2)]\nprint(sorted(items, key=itemgetter(0, 1)))`,
    correct: "[(1, 'a', 2), (1, 'b', 3), (2, 'a', 1)]",
    wrong: ["[(2, 'a', 1), (1, 'a', 2), (1, 'b', 3)]", "[(2, 'a', 1), (1, 'b', 3), (1, 'a', 2)]", "[(1, 'b', 3), (2, 'a', 1), (1, 'a', 2)]"],
    explanation: "itemgetter(0, 1)は各タプルの0番目を優先し、同じ場合は1番目を比較して昇順に並べます。"
  },
  {
    topic: "例外",
    stem: "次のコードで、システム終了系を除く通常の例外をまとめて捕捉するために【1】へ入るものを選べ",
    code: `try:\n    skip\nexcept 【1】 as e:\n    print(e)`,
    correct: "Exception",
    wrong: ["ValueError", "TypeError", "NotImplemented"],
    explanation: "Exceptionは、システム終了系を除く通常の組み込み例外の基底クラスです。このコードのNameErrorも捕捉できます。"
  },
  {
    topic: "secrets",
    stem: "secretsモジュールを使用して、安全な乱数の16進数表現を生成する関数を選べ",
    correct: "token_hex",
    wrong: ["token_bytes", "hex_token", "token_string"],
    explanation: "secrets.token_hex()は、安全なランダムバイトを16進数文字列として返します。"
  },
  {
    topic: "StringIO",
    stem: "以下のコードの実行結果で正しいものを選べ",
    code: `import io\ns = io.StringIO()\ns.write('ham\\n')\ns.seek(0)\ns.write('egg')\nprint(s.getvalue())`,
    correct: "egg\\n",
    wrong: ["eggham\\n", "ham\\negg", "ham\\n"],
    explanation: "ham\\nを書いた後に先頭へ戻り、先頭3文字hamをeggで上書きします。末尾の改行は残るため、内容はegg\\nです。"
  },
  {
    topic: "venv",
    stem: "Pythonのvenvは何をするためのツールか、正しい選択肢を選べ",
    correct: "特定のPythonプロジェクトのために独立した環境を作成する",
    wrong: ["Pythonのバージョンをアップグレードする", "Pythonプログラムをコンパイルする", "Pythonのソースコードを分析する"],
    explanation: "venvはプロジェクトごとに独立したPython環境とパッケージ領域を作成します。"
  },
  {
    topic: "os",
    stem: "次の中で、os.removedirsの正しい使い方を示しているものを選べ",
    correct: "os.removedirs('/path/to/dir')",
    wrong: ["os.removedirs('/path/to/dir', '/another/path/to/dir')", "os.removedirs(['/path/to/dir', '/another/path/to/dir'])", "os.removedirs(('/path/to/dir', '/another/path/to/dir'))"],
    explanation: "os.removedirs()は削除対象のディレクトリパスを1つ受け取ります。空になった親ディレクトリも順に削除します。"
  }
];

const exam2AnswerPositions = [1, 3, 0, 2];
const exam2Questions = exam2RawQuestions.map((question, index) => {
  const answer = exam2AnswerPositions[index % exam2AnswerPositions.length];
  const choices = [...question.wrong];
  choices.splice(answer, 0, question.correct);
  return { ...question, choices, answer };
});
