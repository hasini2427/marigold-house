// harness.js
// The Python code that runs around yours. It builds the inputs, calls your
// function once for each test, and compares the answers.

export const HARNESS = `
import contextlib, io, json, traceback

class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

class Tree:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def make_list(values):
    head = None
    for value in reversed(values):
        head = Node(value, head)
    return head

def make_tree(values):
    if not values:
        return None
    top = Tree(values[0])
    row, rest = [top], list(values[1:])
    while rest:
        node = row.pop(0)
        for side in ("left", "right"):
            value = rest.pop(0) if rest else None
            if value is not None:
                child = Tree(value)
                setattr(node, side, child)
                row.append(child)
    return top

def show_list(head):
    values = []
    while head is not None:
        values.append(head.value)
        head = head.next
        if len(values) > 1000:
            raise ValueError("this linked list goes round in a circle")
    return values

MAKE = {"list": make_list, "tree": make_tree}

def same(answer, right, any_order):
    if isinstance(right, bool) or isinstance(answer, bool) or right is None:
        return answer is right
    if isinstance(answer, tuple):
        answer = list(answer)
    if any_order and isinstance(answer, list):
        try:
            return sorted(answer) == sorted(right)
        except TypeError:
            return False
    return answer == right

def problem_with(error):
    lines = [f.lineno for f in traceback.extract_tb(error.__traceback__) if f.filename == "<answer>"]
    return {"type": type(error).__name__, "message": str(error), "line": lines[-1] if lines else None}

def check(code, job):
    job = json.loads(job)
    scope = {"__name__": "answer", "Node": Node, "Tree": Tree}
    printed = io.StringIO()
    try:
        compiled = compile(code, "<answer>", "exec")
    except SyntaxError as error:
        return json.dumps({"error": {"type": "SyntaxError", "message": str(error.msg), "line": error.lineno}})
    results = []
    with contextlib.redirect_stdout(printed):
        try:
            exec(compiled, scope)
        except BaseException as error:
            return json.dumps({"error": problem_with(error), "printed": printed.getvalue()[:2000]})
        if not callable(scope.get(job["name"])):
            return json.dumps({"error": {"type": "Missing", "message": job["name"], "line": None}})
        for given, right in job["tests"]:
            # A fresh copy each time, so that one test can't spoil the next.
            given = json.loads(json.dumps(given))
            kinds = job.get("kinds") or []
            inputs = [MAKE[kinds[i]](value) if i < len(kinds) else value for i, value in enumerate(given)]
            try:
                answer = scope[job["name"]](*inputs)
                if job.get("gives") == "list" and (answer is None or isinstance(answer, Node)):
                    answer = show_list(answer)
                results.append({"good": same(answer, right, job.get("any")), "answer": repr(answer)[:300]})
            except BaseException as error:
                results.append({"good": False, "error": problem_with(error)})
    return json.dumps({"results": results, "printed": printed.getvalue()[:2000]})
`;
