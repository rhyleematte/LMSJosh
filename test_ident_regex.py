import re
import json

text_content = """IV. Identification (36–40)
36. A programming language commonly used for building interactive websites.
 Answer: JavaScript
37. A programming language known for simplicity and widely used in data science and artificial intelligence.
 Answer: Python
38. The markup language used to create the structure of web pages.
 Answer: HTML
39. A programming language developed by Microsoft for the .NET framework.
 Answer: C#
40. A programming language developed by Apple for iOS and macOS applications.
 Answer: Swift"""

ident_pattern = re.compile(r'(?:(\d+)\.\s*)?([^\n:]+?)\s*Answer:\s*(.*?)(?=\n(?:\d+\.|$)|$)', re.DOTALL | re.IGNORECASE)

questions = []
for match in ident_pattern.finditer(text_content):
    q_num, q_text, ans_text = match.groups()
    questions.append({
        'num': q_num,
        'text': q_text.strip(),
        'ans': ans_text.strip()
    })

print(json.dumps(questions, indent=2))
