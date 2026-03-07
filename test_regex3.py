import re
import json

text_content = """Programming Languages Quiz (40 Items)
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

IV. Identification (36-40)
36. What language is this?
 Answer: Python
37. And this one?
 Answer: HTML"""

questions = []

# Section-based extraction
lines = text_content.split('\n')
current_section = None
section_text = {
    'multiple-choice': '',
    'true-false': '',
    'matching': '',
    'identification': ''
}

for line in lines:
    lower_line = line.lower()
    if 'multiple choice' in lower_line:
        current_section = 'multiple-choice'
    elif 'true or false' in lower_line or 'true/false' in lower_line:
        current_section = 'true-false'
    elif 'matching type' in lower_line:
        current_section = 'matching'
    elif 'identification' in lower_line:
        current_section = 'identification'
    
    if current_section:
        section_text[current_section] += line + '\n'
        
# 1. Multiple Choice Regex
mcq_pattern = re.compile(r'(\d+)\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*Answer:\s*([A-Z])', re.DOTALL)
for match in mcq_pattern.finditer(section_text['multiple-choice']):
    q_num, q_text, opt_a, opt_b, opt_c, opt_d, answer_letter = match.groups()
    options = [opt_a.strip(), opt_b.strip(), opt_c.strip(), opt_d.strip()]
    correct_idx = ord(answer_letter) - ord('A')
    
    questions.append({
        'type': 'multiple-choice',
        'text': q_text.strip(),
        'options': options,
        'correct_answer': correct_idx
    })
    
# 2. True/False Regex
tf_pattern = re.compile(r'(\d+)\.\s*([^\n]+)\n\s*Answer:\s*(True|False)', re.IGNORECASE)
for match in tf_pattern.finditer(section_text['true-false']):
    q_num, q_text, answer_bool = match.groups()
    questions.append({
        'type': 'true-false',
        'text': q_text.strip(),
        'options': ['True', 'False'],
        'correct_answer': answer_bool.strip().capitalize()
    })
    
# 3. Matching Regex
id_pattern = re.compile(r'\s*(\d+)\s*[–-]\s*(.*)')
answers_section = section_text['matching'].split('Answers:')[-1] if 'Answers:' in section_text['matching'] else ''

matching_pairs = []
for match in id_pattern.finditer(answers_section):
    matching_pairs.append((match.group(1), match.group(2).strip()))
    
matching_options = [pair[1] for pair in matching_pairs]

for q_num, answer_text in matching_pairs:
    q_text_match = re.search(fr'{q_num}\.\s*(.*?)\n', section_text['matching'])
    if q_text_match:
        questions.append({
            'type': 'matching',
            'text': q_text_match.group(1).strip(),
            'options': matching_options,
            'correct_answer': answer_text.strip()
        })
        
# 4. Identification Regex 
ident_pattern = re.compile(r'(\d+)\.\s*([^\n]+)\n\s*Answer:\s*(.*?)(?=\n\d+\.|$)', re.DOTALL)
for match in ident_pattern.finditer(section_text['identification']):
    q_num, q_text, ans_text = match.groups()
    questions.append({
        'type': 'identification',
        'text': q_text.strip(),
        'correct_answer': ans_text.strip()
    })

print(json.dumps(questions, indent=2))
