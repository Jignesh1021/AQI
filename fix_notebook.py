import json
import os
import re

notebook_path = r'c:\Users\91775\OneDrive\Documents\Desktop\AIDS-project\SEM05_ML_project\Trial_02\aqi_predictor\aqi.ipynb'

if not os.path.exists(notebook_path):
    print(f"Error: {notebook_path} not found")
    exit(1)

with open(notebook_path, 'r', encoding='utf-8') as f:
    nb = json.load(f)

count_fillna = 0
count_syntax = 0

for cell in nb['cells']:
    if cell['cell_type'] == 'code':
        new_source = []
        for line in cell['source']:
            # 1. Fix deprecated fillna
            if re.search(r'fillna\(method=["\']ffill["\']', line):
                line = re.sub(r'fillna\(method=["\']ffill["\'],\s*', 'ffill(', line)
                line = re.sub(r'fillna\(method=["\']ffill["\']\)', 'ffill()', line)
                count_fillna += 1
            
            # 2. Fix accidental markdown code blocks
            if line.strip().startswith('```python') or line.strip() == '```':
                count_syntax += 1
                continue # Skip the backtick lines
            
            new_source.append(line)
        cell['source'] = new_source

if (count_fillna + count_syntax) > 0:
    with open(notebook_path, 'w', encoding='utf-8') as f:
        json.dump(nb, f, indent=1)
    print(f"Fixed {count_fillna} fillna calls and removed {count_syntax} backtick lines in {notebook_path}")
else:
    print("No issues found to fix.")
