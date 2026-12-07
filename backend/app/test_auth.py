
from backend.app.services.auth_service import (
    hash_password,
    verify_password,
)


def test_password_is_hashed():
    password = "Student@123"

    hashed = hash_password(password)

    assert hashed != password


def test_correct_password_verification():
    password = "Student@123"

    hashed = hash_password(password)

    assert verify_password(password, hashed) is True


def test_wrong_password_verification():
    password = "Student@123"

    hashed = hash_password(password)

    assert verify_password("Wrong@123", hashed) is False
