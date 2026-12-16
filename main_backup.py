from fastapi import FastAPI, Depends, HTTPException, Query
from database import get_db

app = FastAPI(
    title="Tourist Place Search and Ranking System",
    description="Engine 3 Backend API",
    version="1.0"
)


@app.get("/")
def home():
    return {
        "message": "Tourist Place Search and Ranking System Backend is Running"
    }


@app.get("/health/db")
def check_database(db=Depends(get_db)):
    cursor = db.cursor()

    try:
        cursor.execute("SELECT 1")
        result = cursor.fetchone()

        return {
            "message": "MySQL Connected Successfully",
            "result": result[0]
        }

    finally:
        cursor.close()
        

@app.get("/places")

def get_places(db=Depends(get_db)):

    cursor = db.cursor(dictionary=True)

    try:

        cursor.execute("SELECT * FROM tourist_places")

        return cursor.fetchall()

    except Exception as e:

        raise HTTPException(status_code=500, detail=str(e))

    finally:

        cursor.close()

@app.get("/categories")

def get_categories(db=Depends(get_db)):

    cursor = db.cursor(dictionary=True)

    try:

        cursor.execute("SELECT * FROM categories")

        return cursor.fetchall()

    except Exception as e:

        raise HTTPException(status_code=500, detail=str(e))

    finally:

        cursor.close()

@app.get("/search")

def search_places(

    keyword: str = Query(default=""),

    location: str = Query(default=""),

    category_id: int = Query(default=None),

    min_rating: float = Query(default=None, ge=0, le=5),

    max_budget: float = Query(default=None, ge=0),

    db=Depends(get_db)

):

    cursor = db.cursor(dictionary=True)

    try:

        query = """

            SELECT *

            FROM tourist_places

            WHERE 1=1

        """

        values = []

        if keyword:

            query += " AND (place_name LIKE %s OR location LIKE %s)"

            values.extend([f"%{keyword}%", f"%{keyword}%"])

        if location:

            query += " AND location LIKE %s"

            values.append(f"%{location}%")

        if category_id is not None:

            query += " AND category_id = %s"

            values.append(category_id)

        if min_rating is not None:

            query += " AND rating >= %s"

            values.append(min_rating)

        if max_budget is not None:

            query += " AND estimated_budget <= %s"

            values.append(max_budget)

        query += " ORDER BY rating DESC"

        cursor.execute(query, values)

        return cursor.fetchall()

    except Exception as e:

        raise HTTPException(status_code=500, detail=str(e))

    finally:

        cursor.close()