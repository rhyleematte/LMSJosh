import docx
import os

file_path = r'c:\LMS\questionnaire123.docx'
if os.path.exists(file_path):
    doc = docx.Document(file_path)
    full_text = []
    
    # Extract from paragraphs
    for para in doc.paragraphs:
        full_text.append(para.text)
        
    # Extract from tables
    for table in doc.tables:
        for row in table.rows:
            row_text = []
            for cell in row.cells:
                row_text.append(cell.text.strip())
            full_text.append(" | ".join(row_text))
            
    print('\n'.join(full_text))
else:
    print(f"File not found: {file_path}")
