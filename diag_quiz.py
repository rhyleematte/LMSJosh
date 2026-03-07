import docx
import os
import re

file_path = r'c:\LMS\questionnaire123.docx'
if os.path.exists(file_path):
    doc = docx.Document(file_path)
    text_content = ""
    for para in doc.paragraphs:
        if para.text:
            text_content += para.text + "\n"
    for table in doc.tables:
        for row in table.rows:
            for cell in row.cells:
                if cell.text:
                    text_content += cell.text + "\n"

    print("--- RAW TEXT CONTENT (First 500 chars) ---")
    print(text_content[:500])
    print("--- ... ---")
    print(text_content[-500:])
    
    # MCQ
    mcq_pattern = re.compile(r'(\d+)\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*Answer:\s*([A-Za-z])', re.DOTALL | re.IGNORECASE)
    mcqs = list(mcq_pattern.finditer(text_content))
    print(f"\nMCQs found: {len(mcqs)}")
    for m in mcqs: print(f"  {m.group(1)}: {m.group(2)[:30]}...")

    # TF
    tf_pattern = re.compile(r'(\d+)\.\s*([^\n]+)\n\s*Answer:\s*(True|False)', re.IGNORECASE)
    tfs = list(tf_pattern.finditer(text_content))
    print(f"TFs found: {len(tfs)}")
    for m in tfs: print(f"  {m.group(1)}: {m.group(2)[:30]}...")

    # Matching
    # Check for any line with number and separator in answers section
    answers_section = text_content.split('Answers:')[-1] if 'Answers:' in text_content else text_content
    print(f"\nAnswers section first 200 chars: {repr(answers_section[:200])}")
    
    id_pattern = re.compile(r'\s*(\d+)\s*[^0-9A-Za-z\s]\s*(.*)') # Changed to match any non-alphanumeric separator
    matches = list(id_pattern.finditer(answers_section))
    print(f"Matching pairs found in Answers list: {len(matches)}")
    for m in matches:
        if len(m.group(2)) < 100:
            print(f"  {m.group(1)}: {m.group(2)}")

    # Identification
    ident_pattern = re.compile(r'(?:(\d+)\.\s*)?([^\n:]+?)\s*Answer:\s*(.*?)(?=\n\s*(?:\d+\.|$)|$)', re.DOTALL | re.IGNORECASE)
    idents = []
    for match in ident_pattern.finditer(text_content):
        q_num, q_text, ans_text = match.groups()
        ans_clean = ans_text.strip().lower()
        if ans_clean not in ['true', 'false'] and not re.match(r'^[A-D](\.|$)', ans_clean, re.IGNORECASE):
            idents.append(match)
    print(f"\nIdentification found: {len(idents)}")
    for m in idents: print(f"  {m.group(1)}: {m.group(2)[:30]}...")

else:
    print(f"File not found: {file_path}")
