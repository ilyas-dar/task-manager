import time
import sys
import mysql.connector
from mysql.connector import Error

def wait_for_db():
    db_config = {
        'host': 'db',
        'user': 'root',
        'password': 'password',
        'database': 'taskdb',
        'port': 3306
    }
    
    max_retries = 30
    retry_count = 0
    
    while retry_count < max_retries:
        try:
            conn = mysql.connector.connect(**db_config)
            conn.close()
            print("✅ Database is ready!")
            return True
        except Error as e:
            retry_count += 1
            print(f"⏳ Waiting for database... ({retry_count}/{max_retries})")
            time.sleep(2)
    
    print("❌ Could not connect to database")
    return False

if __name__ == "__main__":
    if wait_for_db():
        sys.exit(0)
    else:
        sys.exit(1)
