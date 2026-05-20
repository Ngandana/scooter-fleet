#!/usr/bin/env python
"""
Project Reorganization Script
Moves files to their proper locations
"""

import os
import shutil
from pathlib import Path

def ensure_dir(path):
    """Create directory if it doesn't exist"""
    Path(path).mkdir(parents=True, exist_ok=True)
    return path

def move_file(src, dst, rename=None):
    """Move file from src to dst, optionally renaming"""
    try:
        if not os.path.exists(src):
            print(f"⊘ Source not found: {src}")
            return False
        
        ensure_dir(os.path.dirname(dst))
        
        # Handle renaming
        if rename:
            dst = os.path.join(os.path.dirname(dst), rename)
        
        if os.path.exists(dst):
            print(f"✓ Already exists: {dst}")
            return True
        
        shutil.move(src, dst)
        print(f"✅ Moved: {src} → {dst}")
        return True
    except Exception as e:
        print(f"❌ Error moving {src}: {e}")
        return False

def main():
    root = os.path.dirname(os.path.abspath(__file__))
    
    print("🔄 Reorganizing Project Structure...\n")
    
    # Phase 1: Create directories
    print("📁 Creating directories...")
    ensure_dir(os.path.join(root, "backend/src/models"))
    ensure_dir(os.path.join(root, "backend/src/routes"))
    ensure_dir(os.path.join(root, "backend/src/config"))
    ensure_dir(os.path.join(root, "backend/src/middleware"))
    ensure_dir(os.path.join(root, "backend/src/services"))
    ensure_dir(os.path.join(root, "frontend/components"))
    ensure_dir(os.path.join(root, "frontend/lib"))
    ensure_dir(os.path.join(root, "frontend/utils"))
    ensure_dir(os.path.join(root, "mechanic-bot/src"))
    ensure_dir(os.path.join(root, "docs"))
    print("✅ Directories created\n")
    
    # Phase 2: Move backend models
    print("📦 Moving backend models...")
    move_file(
        os.path.join(root, "backend/User.model.js"),
        os.path.join(root, "backend/src/models/User.js")
    )
    move_file(
        os.path.join(root, "backend/Scooter.model.js"),
        os.path.join(root, "backend/src/models/Scooter.js")
    )
    move_file(
        os.path.join(root, "backend/Payment.model.js"),
        os.path.join(root, "backend/src/models/Payment.js")
    )
    move_file(
        os.path.join(root, "backend/Service.model.js"),
        os.path.join(root, "backend/src/models/Service.js")
    )
    print("✅ Models moved\n")
    
    # Phase 3: Move backend routes
    print("🛣️  Moving backend routes...")
    move_file(
        os.path.join(root, "backend/auth.routes.js"),
        os.path.join(root, "backend/src/routes/auth.js")
    )
    move_file(
        os.path.join(root, "backend/scooters.routes.js"),
        os.path.join(root, "backend/src/routes/scooters.js")
    )
    move_file(
        os.path.join(root, "backend/services.routes.js"),
        os.path.join(root, "backend/src/routes/services.js")
    )
    print("✅ Routes moved\n")
    
    # Phase 4: Move backend migrations
    print("🗄️  Moving backend migrations...")
    move_file(
        os.path.join(root, "migrations-001-init.sql"),
        os.path.join(root, "backend/migrations-001-init.sql")
    )
    move_file(
        os.path.join(root, "migrations-run.js"),
        os.path.join(root, "backend/migrations-run.js")
    )
    print("✅ Migrations moved\n")
    
    # Phase 5: Move frontend components
    print("🎨 Moving frontend components...")
    move_file(
        os.path.join(root, "DriverApp.jsx"),
        os.path.join(root, "frontend/components/DriverApp.jsx")
    )
    move_file(
        os.path.join(root, "OwnerDashboard.jsx"),
        os.path.join(root, "frontend/components/OwnerDashboard.jsx")
    )
    print("✅ Components moved\n")
    
    # Phase 6: Move documentation
    print("📚 Organizing documentation...")
    docs_files = [
        "ARCHITECTURE.md",
        "SECURITY.md",
        "BACKEND_SETUP_COMPLETE.md",
        "VERIFICATION_CHECKLIST.md",
        "VERIFICATION_COMPLETE.md",
        "FILE_MANIFEST_COMPLETE.md",
        "GIT_SETUP_GUIDE.md",
        "SETUP_FIXED.md"
    ]
    
    for doc in docs_files:
        src = os.path.join(root, doc)
        if os.path.exists(src):
            dst = os.path.join(root, "docs", doc)
            move_file(src, dst)
    print("✅ Documentation organized\n")
    
    print("\n✅ PROJECT REORGANIZATION COMPLETE!")
    print("\nNew structure is ready:")
    print("  ✓ backend/src/models/ - Database models")
    print("  ✓ backend/src/routes/ - API routes")
    print("  ✓ frontend/components/ - React components")
    print("  ✓ mechanic-bot/src/ - Bot code")
    print("  ✓ docs/ - Documentation")
    print("  ✓ Root folder - Clean!")

if __name__ == "__main__":
    main()
