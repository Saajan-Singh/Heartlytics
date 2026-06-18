from pathlib import Path
from loguru import logger

# Resolve logs directory relative to this file's location
# This file is at: backend/app/logger.py
# Logs should go to: backend/logs/
LOGS_DIR = Path(__file__).resolve().parent.parent / "logs"
LOGS_DIR.mkdir(exist_ok=True)

logger.add(
    str(LOGS_DIR / "api.log"),
    rotation="10 MB",
    retention="7 days",
    level="INFO"
)