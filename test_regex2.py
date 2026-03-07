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
3. Which programming language is mainly used for iOS app development?
 A. Java
 B. Swift
 C. Kotlin
 D. PHP
 Answer: B. Swift
4. Which language is considered the foundation of many modern programming languages?
 A. C
 B. HTML
 C. SQL
 D. Ruby
 Answer: A. C
5. Which language is used to style web pages?
 A. HTML
 B. CSS
 C. Java
 D. Python
 Answer: B. CSS
6. Which language is mainly used for Android app development?
 A. Swift
 B. Kotlin
 C. Ruby
 D. C#
 Answer: B. Kotlin
7. Which language runs on the Java Virtual Machine (JVM)?
 A. Java
 B. C
 C. Go
 D. Perl
 Answer: A. Java
8. Which programming language was developed by Microsoft for the .NET framework?
 A. C#
 B. Python
 C. JavaScript
 D. Kotlin
 Answer: A. C#
9. Which language is often used for system programming?
 A. C
 B. PHP
 C. HTML
 D. Scratch
 Answer: A. C
10. Which language is used for database queries?
 A. SQL
 B. Java
 C. Python
 D. Ruby
 Answer: A. SQL
11. Which programming language is known for its readability?
 A. Python
 B. Assembly
 C. C
 D. Fortran
 Answer: A. Python
12. Which language structures web pages?
 A. CSS
 B. HTML
 C. JavaScript
 D. Python
 Answer: B. HTML
13. Which language is commonly used in Unity game development?
 A. C#
 B. Java
 C. PHP
 D. Kotlin
 Answer: A. C#
14. Which language is a low-level programming language?
 A. Assembly
 B. Python
 C. JavaScript
 D. Ruby
 Answer: A. Assembly
15. Which language adds interactivity to websites?
 A. HTML
 B. CSS
 C. JavaScript
 D. SQL
 Answer: C. JavaScript

II. True or False (16–25)
16. Python is an interpreted programming language.
 Answer: True
17. HTML is a programming language used to create algorithms.
 Answer: False
18. Java and JavaScript are the same language.
 Answer: False
19. C++ supports object-oriented programming.
 Answer: True
20. SQL is used to manage databases.
 Answer: True
21. CSS is used for designing web pages.
 Answer: True
22. Assembly language is easier to read than Python.
 Answer: False
23. Kotlin can be used for Android development.
 Answer: True
24. Java programs run on the Java Virtual Machine.
 Answer: True
25. PHP is mainly used for server-side web development.
 Answer: True

III. Matching Type (26–35)
Match Column A with Column B.
Column A
Column B
26. Python
Data Science
27. HTML
Web Page Structure
28. CSS
Web Page Styling
29. SQL
Database Queries
30. JavaScript
Website Interactivity

Answers:
 26 – Data Science
 27 – Web Page Structure
 28 – Web Page Styling
 29 – Database Queries
 30 – Website Interactivity"""

questions = []

mcq_pattern = re.compile(r'(\d+)\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*[A-Z]\.\s*(.*?)\n\s*Answer:\s*([A-Z])', re.DOTALL)
for match in mcq_pattern.finditer(text_content):
    q_num, q_text, opt_a, opt_b, opt_c, opt_d, answer_letter = match.groups()
    options = [opt_a.strip(), opt_b.strip(), opt_c.strip(), opt_d.strip()]
    correct_idx = ord(answer_letter) - ord('A')
    
    questions.append({
        'type': 'multiple-choice',
        'text': q_text.strip(),
        'options': options,
        'correct_answer': correct_idx
    })
    
tf_pattern = re.compile(r'(\d+)\.\s*([^\n]+)\n\s*Answer:\s*(True|False)')
for match in tf_pattern.finditer(text_content):
    q_num, q_text, answer_bool = match.groups()
    questions.append({
        'type': 'true-false',
        'text': q_text.strip(),
        'correct_answer': answer_bool.strip()
    })
    
id_pattern = re.compile(r'\s*(\d+)\s*[–-]\s*(.*)')
answers_section = text_content.split('Answers:')[-1] if 'Answers:' in text_content else ''
for match in id_pattern.finditer(answers_section):
    q_num, answer_text = match.groups()
    
    q_text_match = re.search(fr'{q_num}\.\s*(.*?)\n', text_content)
    if q_text_match:
        questions.append({
            'type': 'identification',
            'text': q_text_match.group(1).strip(),
            'correct_answer': answer_text.strip()
        })

print(f"Total questions found: {len(questions)}")
print(f"Multiple Choice: {len([q for q in questions if q['type'] == 'multiple-choice'])}")
print(f"True/False: {len([q for q in questions if q['type'] == 'true-false'])}")
print(f"Identification: {len([q for q in questions if q['type'] == 'identification'])}")
