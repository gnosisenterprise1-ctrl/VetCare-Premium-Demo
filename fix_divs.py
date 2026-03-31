import os
import glob

# Correct block
correct_block = """                <div class="user-profile">
                    <div style="text-align: right;">
                        <div style="font-weight: 600; font-size: 0.9rem;">Dra. Elena Ruiz</div>
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">Directora Médica</div>
                    </div>
                    <div class="avatar">ER</div>
                </div>
            </div>"""

bad_block = """                <div class="user-profile">
                <div style="text-align: right;">
                    <div style="font-weight: 600; font-size: 0.9rem;">Dra. Elena Ruiz</div>
                    <div style="font-size: 0.8rem; color: var(--text-secondary);">Directora Médica</div>
                </div>
                </div>
                <div class="avatar">ER</div>
            </div>
            </div>"""

directory = "./admin"

for filepath in glob.glob(os.path.join(directory, "*.html")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    if bad_block in content:
        content = content.replace(bad_block, correct_block)
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Fixed {filepath}")
    else:
        print(f"Skipped {filepath} (pattern not found)")
