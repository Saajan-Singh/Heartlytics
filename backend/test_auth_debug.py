"""Debug script to test the authentication system."""
import sys
import traceback

print("=== TESTING AUTH SYSTEM ===\n")

# Test 1: Import passlib
print("1. Testing passlib import...")
try:
    from passlib.context import CryptContext
    print("   OK: passlib imported successfully")
except ImportError as e:
    print(f"   FAIL: {e}")
    sys.exit(1)

# Test 2: Test bcrypt backend
print("2. Testing bcrypt backend...")
try:
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    hashed = pwd_context.hash("testpassword")
    print(f"   OK: Password hashed: {hashed[:30]}...")
    verified = pwd_context.verify("testpassword", hashed)
    print(f"   OK: Password verified: {verified}")
    wrong = pwd_context.verify("wrongpassword", hashed)
    print(f"   OK: Wrong password rejected: {not wrong}")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 3: Test jose JWT
print("3. Testing python-jose JWT...")
try:
    from jose import jwt
    token = jwt.encode({"sub": "test@test.com"}, "secret", algorithm="HS256")
    print(f"   OK: Token created: {token[:30]}...")
    decoded = jwt.decode(token, "secret", algorithms=["HS256"])
    print(f"   OK: Token decoded: {decoded}")
except ImportError as e:
    print(f"   FAIL: {e}")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 4: Test database connection
print("4. Testing database connection...")
try:
    from app.database import engine
    conn = engine.connect()
    conn.close()
    print("   OK: Database connection successful")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 5: Test model imports
print("5. Testing SQLAlchemy models...")
try:
    from models.user import User
    from models.prediction import Prediction
    print(f"   OK: User table: {User.__tablename__}")
    print(f"   OK: Prediction table: {Prediction.__tablename__}")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 6: Test table creation
print("6. Testing table creation...")
try:
    from app.database import Base, engine
    Base.metadata.create_all(bind=engine)
    print("   OK: Tables created/verified")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 7: Test auth module
print("7. Testing auth module...")
try:
    from app.auth import hash_password, verify_password
    h = hash_password("mypassword")
    v = verify_password("mypassword", h)
    print(f"   OK: hash_password works: {h[:30]}...")
    print(f"   OK: verify_password works: {v}")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 8: Test security module
print("8. Testing security module...")
try:
    from app.security import create_access_token, SECRET_KEY, ALGORITHM
    token = create_access_token({"sub": "test@example.com"})
    print(f"   OK: Token created: {token[:30]}...")
    print(f"   OK: SECRET_KEY loaded: {SECRET_KEY[:15]}...")
    print(f"   OK: ALGORITHM: {ALGORITHM}")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 9: Test auth schemas
print("9. Testing auth schemas...")
try:
    from app.auth_schemas import UserCreate, UserLogin
    uc = UserCreate(name="Test", email="test@test.com", password="password123")
    ul = UserLogin(email="test@test.com", password="password123")
    print(f"   OK: UserCreate schema works: {uc.model_dump()}")
    print(f"   OK: UserLogin schema works: {ul.model_dump()}")
except Exception as e:
    print(f"   FAIL: {e}")
    traceback.print_exc()

# Test 10: Test pydantic email validation
print("10. Testing pydantic email validation...")
try:
    from pydantic import EmailStr
    print(f"   OK: EmailStr imported successfully")
except ImportError as e:
    print(f"   FAIL: Cannot import EmailStr. Need pydantic[email]: {e}")

print("\n=== ALL TESTS COMPLETE ===")
