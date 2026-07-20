import sys
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.database import engine, SessionLocal
from models.user import User
from models.password_reset import PasswordResetToken
from app.auth import hash_password, verify_password
from app.auth_schemas import ForgotPasswordRequest, ResetPasswordRequest
from app.main import forgot_password, reset_password
import secrets

print("=== STARTING FORGOT/RESET PASSWORD FUNCTIONAL TESTS ===")

db = SessionLocal()

# Ensure we have a test user
test_email = "test_reset@heartlytics.ai"
user = db.query(User).filter(User.email == test_email).first()
if not user:
    print(f"Creating test user {test_email}...")
    user = User(
        name="Test Reset User",
        email=test_email,
        password=hash_password("old_password_123")
    )
    db.add(user)
    db.commit()
    db.refresh(user)
else:
    # Reset password back to original for clean test
    user.password = hash_password("old_password_123")
    db.commit()
    print(f"Found existing test user {test_email}, reset password to old_password_123.")

# Verify old password works
assert verify_password("old_password_123", user.password) == True
print("Verified old password works.")

# 1. Test forgot-password
req_forgot = ForgotPasswordRequest(email=test_email)
response_forgot = forgot_password(req_forgot, db)
print("Forgot password endpoint response:", response_forgot)

# Retrieve generated token from DB
token_record = db.query(PasswordResetToken).filter(
    PasswordResetToken.user_id == user.id,
    PasswordResetToken.used == False
).order_by(PasswordResetToken.created_at.desc()).first()

assert token_record is not None
print("Found stored reset token in DB:", token_record.reset_token)
assert token_record.used == False
assert token_record.expires_at > datetime.now(timezone.utc)

# 2. Test reset-password with invalid token
print("Testing invalid token rejection...")
req_invalid_reset = ResetPasswordRequest(token="invalid_token", new_password="new_password_123")
try:
    reset_password(req_invalid_reset, db)
    print("FAIL: Reset password allowed invalid token!")
    sys.exit(1)
except Exception as e:
    print("OK: Invalid token successfully rejected:", str(e))

# 3. Test reset-password with valid token
print("Testing valid password reset...")
req_reset = ResetPasswordRequest(token=token_record.reset_token, new_password="new_password_123")
response_reset = reset_password(req_reset, db)
print("Reset password endpoint response:", response_reset)

# Verify token marked as used
db.refresh(token_record)
assert token_record.used == True
print("Token marked as used in DB successfully.")

# Verify password changed
db.refresh(user)
assert verify_password("new_password_123", user.password) == True
assert verify_password("old_password_123", user.password) == False
print("SUCCESS: Password verified updated in database! Old password no longer works.")

# 4. Test reuse of same token
print("Testing reuse of token...")
try:
    reset_password(req_reset, db)
    print("FAIL: Allowed reuse of token!")
    sys.exit(1)
except Exception as e:
    print("OK: Reusing token rejected successfully:", str(e))

# 5. Clean up
db.delete(token_record)
db.delete(user)
db.commit()
print("Cleaned up test data.")

print("=== ALL FORGOT/RESET PASSWORD TESTS PASSED SUCCESSFULLY ===")
