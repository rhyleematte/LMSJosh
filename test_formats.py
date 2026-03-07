import csv
import io
import json
import xml.etree.ElementTree as ET

# Test CSV
csv_data = """type,text,options,correct_answer
multiple-choice,What is Python?,Java|Python|C|Ruby,1
true-false,Is Django a framework?,,True
identification,What is the capital of France?,,Paris
"""

def test_csv(data):
    questions = []
    io_string = io.StringIO(data)
    reader = csv.DictReader(io_string)
    for row in reader:
        q_type = row.get('type', 'identification').lower()
        text = row.get('text', '')
        ans = row.get('correct_answer', '')
        opts = row.get('options', '').split('|') if row.get('options') else []
        
        questions.append({
            'type': q_type,
            'text': text,
            'options': opts if q_type in ['multiple-choice', 'true-false', 'matching'] else [],
            'correct_answer': int(ans) if q_type == 'multiple-choice' and ans.isdigit() else ans
        })
    return questions

# Test XML
xml_data = """<quiz>
  <question>
    <type>multiple-choice</type>
    <text>What is XML?</text>
    <options>
      <option>Markup Language</option>
      <option>Programming Language</option>
    </options>
    <correct_answer>0</correct_answer>
  </question>
  <question>
    <type>identification</type>
    <text>Who created Linux?</text>
    <correct_answer>Linus Torvalds</correct_answer>
  </question>
</quiz>"""

def test_xml(data):
    questions = []
    root = ET.fromstring(data)
    for q_node in root.findall('question'):
        q_type = q_node.find('type').text if q_node.find('type') is not None else 'identification'
        text = q_node.find('text').text if q_node.find('text') is not None else ''
        ans = q_node.find('correct_answer').text if q_node.find('correct_answer') is not None else ''
        
        opts = []
        opts_node = q_node.find('options')
        if opts_node is not None:
            for opt_node in opts_node.findall('option'):
                opts.append(opt_node.text)
        
        questions.append({
            'type': q_type.strip(),
            'text': text.strip(),
            'options': opts,
            'correct_answer': int(ans) if q_type.strip() == 'multiple-choice' and ans.strip().isdigit() else ans.strip()
        })
    return questions

print("CSV Results:")
print(json.dumps(test_csv(csv_data), indent=2))
print("\nXML Results:")
print(json.dumps(test_xml(xml_data), indent=2))
