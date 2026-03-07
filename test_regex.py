import re
import json

text = """
Programming Languages Quiz (40 Items)
I. Multiple Choice (1–15)
1. Which programming language is commonly used for web development and runs in the browser?
 A. Python
 B. JavaScript
 C. C++
 D. Swift
 Answer: B. JavaScript
2. Which programming language is known for data science and machine learning?
 A. Python
 B. Pascal
 C. COBOL
 D. Assembly
 Answer: A. Python

II. True or False (16–25)
16. Python is an interpreted programming language.
 Answer: True
17. HTML is a programming language used to create algorithms.
 Answer: False

III. Matching Type (26–35)
Match Column A with Column B.
Column A
Column B
26. Python
Data Science
27. HTML
Web Page Structure

Answers:
 26 – Data Science
 27 – Web Page Structure
"""

questions = []

# Multiple Choice Regex
# Matches: "1. Question text\n A. Opt1\n B. Opt2\n C. Opt3\n D. Opt4\n Answer: X. Text"
mcq_pattern = re.compile(r'(\d+)\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*Answer:\s*([A-Z])', re.DOTALL)
for match in mcq_pattern.finditer(text):
    q_num, q_text, opt_a, opt_b, opt_c, opt_d, answer_letter = match.groups()
    options = [opt_a.strip(), opt_b.strip(), opt_c.strip(), opt_d.strip()]
    correct_idx = ord(answer_letter) - ord('A')
    
    questions.append({
        'type': 'multiple-choice',
        'text': q_text.strip(),
        'options': options,
        'correct_answer': correct_idx
    })
    
# True/False Regex
# Matches: "16. Statement\n Answer: True"
tf_pattern = re.compile(r'(\d+)\.\s*([^\n]+)\n\s*Answer:\s*(True|False)')
for match in tf_pattern.finditer(text):
    q_num, q_text, answer_bool = match.groups()
    questions.append({
        'type': 'true-false',
        'text': q_text.strip(),
        'correct_answer': answer_bool.strip()
    })
    
# Matching/Identification Regex
# Matches " 26 – Data Science"
id_pattern = re.compile(r'\s*(\d+)\s*[–-]\s*(.*)')
# We only want to search the "Answers:" section for the identification pairs to avoid matching the choices above
answers_section = text.split('Answers:')[-1] if 'Answers:' in text else ''
for match in id_pattern.finditer(answers_section):
    q_num, answer_text = match.groups()
    
    # We need the question string for this number.
    # The document format separates the questions from the answers at the bottom.
    # Let's just find "26. X" in the text
    q_text_match = re.search(fr'{q_num}\.\s*(.*?)\n', text)
    if q_text_match:
        questions.append({
            'type': 'identification',
            'text': q_text_match.group(1).strip(),
            'correct_answer': answer_text.strip()
        })

print(json.dumps(questions, indent=2))
