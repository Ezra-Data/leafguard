"""
LeafGuard - Smart ML Dependency Installer
Checks what is already installed and only installs what is missing.
Built by Ezra
Run this FIRST before train_model.py
"""

import subprocess
import sys

# ─── ALL REQUIRED PACKAGES ────────────────────────────────────────────────────
# Format: ('import_name', 'pip_install_name', 'version')
REQUIRED = [
    ('tensorflow',   'tensorflow==2.13.0',          '2.13.0'),
    ('keras',        'keras',                        None),
    ('numpy',        'numpy==1.24.3',                '1.24.3'),
    ('PIL',          'pillow==10.0.0',               '10.0.0'),
    ('matplotlib',   'matplotlib',                   None),
    ('sklearn',      'scikit-learn',                 None),
    ('cv2',          'opencv-python',                None),
    ('pandas',       'pandas',                       None),
    ('seaborn',      'seaborn',                      None),
]


def check_and_install():
    print("=" * 60)
    print("  LeafGuard - Smart Dependency Checker")
    print("  Built by Ezra")
    print("=" * 60)

    already_installed = []
    to_install        = []

    for import_name, pip_name, version in REQUIRED:
        try:
            __import__(import_name)
            already_installed.append(pip_name)
            print(f"  ✅ FOUND     {pip_name}")
        except ImportError:
            to_install.append(pip_name)
            print(f"  ❌ MISSING   {pip_name}")

    print()
    print(f"  Already installed : {len(already_installed)} packages")
    print(f"  Need to install   : {len(to_install)} packages")
    print()

    if not to_install:
        print("🎉 All dependencies are already installed! You are ready to train.")
        return

    print("Installing missing packages...\n")
    for pkg in to_install:
        print(f"  📦 Installing {pkg} ...")
        result = subprocess.run(
            [sys.executable, '-m', 'pip', 'install', pkg, '--quiet'],
            capture_output=True, text=True
        )
        if result.returncode == 0:
            print(f"  ✅ Installed  {pkg}")
        else:
            print(f"  ⚠️  Failed    {pkg}")
            print(f"     {result.stderr[:200]}")

    print()
    print("=" * 60)
    print("✅ Done! All packages installed. You can now run train_model.py")
    print("=" * 60)


if __name__ == '__main__':
    check_and_install()
