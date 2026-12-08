from backend.app.db.database import test_database_connection

try:
    database_name = test_database_connection()
    print("Database connected successfully!")
    print("Connected database:", database_name)
except Exception as error:
    print("Database connection failed!")
    print(error)
